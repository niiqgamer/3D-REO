import './helpers.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createGame,savePlayer} from '../src/game.js'
import {strike,stats,items,catalog} from '../src/catalog.js'
import {cuts,faces} from '../src/cuts.js'
import {openWorld} from '../database.mjs'
import {mkdtempSync,readdirSync,unlinkSync,rmdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {DatabaseSync} from 'node:sqlite'

test('slot rules and job-specific loadouts survive switching and disposal',()=>{
  const g=createGame(),p=g.add(1),send=(cmd,id,opts)=>g.input(p,{cmd,id,...opts})
  assert.equal(strike(p),'scan')
  send('gear',5,{equip:false})
  assert.equal(strike(p),'punch')
  send('job',1)
  const def=stats(p).def
  assert.equal(strike(p),'slash')
  assert.ok(!p.gear.includes(5)&&!p.gear.includes(6))
  send('gear',5,{equip:true})
  assert.ok(!p.gear.includes(5))
  send('gear',14,{equip:true})
  assert.equal(strike(p),'thrust')
  assert.ok(!p.gear.includes(15))
  send('discard',14)
  assert.equal(strike(p),'thrust')
  send('discard',14,{confirm:true})
  assert.equal(strike(p),'punch')
  send('gear',16,{equip:false})
  assert.equal(stats(p).def,def-3)
  send('job',0)
  assert.equal(strike(p),'scan')
  send('gear',15,{equip:true})
  assert.ok(!p.gear.includes(15))
  send('job',1)
  assert.ok(!p.owned.includes(14))
  assert.equal(p.gear.length,new Set(p.gear.map(i=>items[i].slot)).size)
  assert.equal(new Set(p.owned).size,p.owned.length)
})
test('all cuts and faces, validated appearance fields and camp exit on movement',()=>{
  const g=createGame(),p=g.add(1)
  assert.equal(cuts.length,36);assert.equal(faces.length,10)
  for(let i=0;i<cuts.length;i++){
    const faceId=i%faces.length,before=p.haircut
    g.input(p,{cmd:'look',haircut:i,faceId})
    // Retired cuts (Tide, Breeze, Curtains, Cloud) are refused.
    assert.deepEqual([p.haircut,p.faceId],[[5,8,13,22].includes(i)?before:i,faceId])
  }
  for(const haircut of [-1,36,11.5,'12']){
    g.input(p,{cmd:'look',haircut,faceId:10})
    assert.deepEqual([p.haircut,p.faceId],[35,5])
  }
  g.input(p,{cmd:'sit'});g.step(.05)
  assert.ok(p.sit)
  g.input(p,{cmd:'move',x:1,z:0})
  assert.ok(!p.sit)
})
test('migrate SQLite V2 and persist advanced equipment and looks',t=>{
  const dir=mkdtempSync(join(tmpdir(),'reo3-'))
  let db
  t.after(()=>{
    db?.close()
    for(const file of readdirSync(dir))unlinkSync(join(dir,file))
    rmdirSync(dir)
  })
  const legacy=new DatabaseSync(join(dir,'reo.sqlite'))
  legacy.exec("CREATE TABLE players(token TEXT PRIMARY KEY,name TEXT,lv INTEGER,xp INTEGER,sp INTEGER,suit INTEGER,skin INTEGER,hairId INTEGER,research INTEGER,kills INTEGER,updated_at TEXT); INSERT INTO players VALUES('old','NIIQ',6,42,1,2,1,2,5,9,'2026-12-01')")
  legacy.close()
  db=openWorld(dir)
  assert.equal(db.read('old').name,'NIIQ')
  assert.equal(db.read('old').lv,6)
  assert.equal(db.read('old').job,0)
  assert.equal(db.read('old').fashion,0)
  const g=createGame(db.data),p=g.add('x')
  g.input(p,{cmd:'job',id:1})
  g.input(p,{cmd:'look',haircut:23,faceId:9,fashion:3})
  g.input(p,{cmd:'look',fashion:4})
  assert.equal(p.fashion,3)
  g.input(p,{cmd:'gear',id:14,equip:true})
  assert.equal(db.read('old').bytes,0)
  assert.equal(db.read('old').tokens,0)
  p.bytes=1500
  p.tokens=20
  assert.ok(!('tokens' in g.snapshot().players[0]))
  assert.ok(!('bytes' in g.snapshot().players[0]))
  db.save('x',p)
  db.close();db=openWorld(dir)
  assert.deepEqual(db.read('x'),savePlayer(p))
})

test('V3 Scandium and Yttrium balances carry over as Bytes and Tokens',()=>{
  const dir=mkdtempSync(join(tmpdir(),'reo-wallet-'))
  const legacy=new DatabaseSync(join(dir,'reo.sqlite'))
  legacy.exec("CREATE TABLE players(token TEXT PRIMARY KEY,name TEXT,lv INTEGER,xp INTEGER,sp INTEGER,suit INTEGER,skin INTEGER,hairId INTEGER,research INTEGER,kills INTEGER,updated_at TEXT,scandium INTEGER NOT NULL DEFAULT 0,yttrium INTEGER NOT NULL DEFAULT 0); INSERT INTO players VALUES('old','NIIQ',6,42,1,2,1,2,5,9,'2026-12-01',321,7)")
  legacy.close()
  const db=openWorld(dir)
  try{
    assert.equal(db.read('old').bytes,321)
    assert.equal(db.read('old').tokens,7)
    assert.ok(!('scandium' in db.read('old')))
  }finally{
    db.close()
    for(const file of readdirSync(dir))unlinkSync(join(dir,file))
    rmdirSync(dir)
  }
  const p=createGame().add('solo',{scandium:55,yttrium:3})
  assert.deepEqual([p.bytes,p.tokens,'scandium' in p,'yttrium' in p],[55,3,false,false])
})

test('every defeat pays level × 1–2 Bytes, or level × 3–5 for elites',()=>{
  for(const elite of [0,1])for(const [roll,factor] of elite?[[0,3],[.5,4],[.999,5]]:[[0,1],[.999,2]]){
    // Combat rolls stay at .5 so the hit lands; the Byte roll happens at 0 HP.
    const g=createGame({...catalog,drops:[]},Date.now,false,()=>m.hp?.5:roll),p=g.add('hero')
    const m=g.enemies.find(e=>e.elite===elite)
    p.x=m.x;p.z=m.z+1.2
    m.hp=1
    g.input(p,{cmd:'attack',id:m.id})
    for(let i=0;i<40&&m.hp;i++)g.step(.05)
    assert.equal(m.hp,0)
    const paid=g.snapshot().events.filter(e=>e.kind==='byte')
    assert.equal(paid.length,1)
    assert.equal(p.bytes,m.level*factor)
    assert.equal(paid[0].text,'+'+p.bytes+' Bytes')
    assert.equal(paid[0].total,p.bytes)
    assert.equal(paid[0].privateTo,p.id)
  }
})

test('retired haircuts leave the menus and fifteen hair colours are accepted',async()=>{
  const {retiredCuts,cutChoices,cuts,hairColors}=await import('../src/cuts.js')
  const {fittingRoom}=await import('../src/game.js')
  assert.deepEqual([...retiredCuts].map(i=>cuts[i]),['Tide','Breeze','Curtains','Cloud'])
  assert.equal(cutChoices.length,cuts.length-4)
  assert.equal(hairColors,15)
  assert.equal(fittingRoom({haircut:13}).haircut,0)
  assert.equal(fittingRoom({haircut:12,hairId:11}).hairId,11)
})

test('eye colour is its own saved look field and is checked like the others',async()=>{
  const {eyePalette,eyeColors}=await import('../src/cuts.js')
  const g=createGame()
  const p=g.add(1)
  assert.equal(p.eyeColor,0)
  g.input(p,{cmd:'look',eyeColor:4})
  assert.equal(p.eyeColor,4)
  g.input(p,{cmd:'look',eyeColor:eyeColors})
  assert.equal(p.eyeColor,4)
  g.input(p,{cmd:'look',eyeColor:-1})
  assert.equal(p.eyeColor,4)
  assert.equal(savePlayer(p).eyeColor,4)
  assert.equal(eyeColors,15)
  assert.ok(eyePalette.every(([hex])=>/^#[0-9a-f]{6}$/.test(hex)))
})

test('seven skin tones and seven suit colours are accepted, the first suit is cream and orange',async()=>{
  const {skins,skinOrder,outfits,outfitNames}=await import('../src/cuts.js')
  assert.equal(skins.length,7)
  assert.deepEqual([...skinOrder].sort(),[0,1,2,3,4,5,6])
  assert.equal(outfits.length,7)
  assert.equal(outfitNames[0],'ครีมส้ม')
  const g=createGame(),p=g.add(1)
  g.input(p,{cmd:'look',skin:6,suit:6})
  assert.equal(p.skin,6);assert.equal(p.suit,6)
  g.input(p,{cmd:'look',skin:7,suit:7})
  assert.equal(p.skin,6);assert.equal(p.suit,6)
})
