import './helpers.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createGame,savePlayer} from '../src/game.js'
import {strike,stats,items} from '../src/catalog.js'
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
  assert.equal(cuts.length,24);assert.equal(faces.length,10)
  for(let i=0;i<cuts.length;i++){
    const faceId=i%faces.length
    g.input(p,{cmd:'look',haircut:i,faceId})
    assert.deepEqual([p.haircut,p.faceId],[i,faceId])
  }
  for(const haircut of [-1,24,11.5,'12']){
    g.input(p,{cmd:'look',haircut,faceId:10})
    assert.deepEqual([p.haircut,p.faceId],[23,3])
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
  const g=createGame(db.data),p=g.add('x')
  g.input(p,{cmd:'job',id:1})
  g.input(p,{cmd:'look',haircut:23,faceId:9})
  g.input(p,{cmd:'gear',id:14,equip:true})
  assert.equal(db.read('old').scandium,0)
  assert.equal(db.read('old').yttrium,0)
  p.scandium=1500
  p.yttrium=20
  assert.ok(!('yttrium' in g.snapshot().players[0]))
  db.save('x',p)
  db.close();db=openWorld(dir)
  assert.deepEqual(db.read('x'),savePlayer(p))
})
