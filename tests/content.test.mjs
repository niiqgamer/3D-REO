import './helpers.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readdirSync,unlinkSync,rmdirSync,writeFileSync,existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {openWorld} from '../database.mjs'
import {createGame,savePlayer} from '../src/game.js'
import {catalog,stats,slots} from '../src/catalog.js'
import {zoneId,safe,dist,allowed} from '../src/world.js'

test('each region has four species in both tiers, all sites can be reached by running from base',()=>{
  const game=createGame()
  assert.equal(game.nodes.length,28)
  assert.equal(game.enemies.length,36)
  for(const {id} of catalog.zones){
    const local=game.enemies.filter(m=>zoneId(m)===id)
    for(const lv of [0,1]){
      const rows=local.filter(m=>m.elite===lv)
      assert.equal(new Set(rows.map(m=>m.species)).size,4)
      for(const m of rows){
        assert.equal(catalog.monsters[m.type].zone,id)
        assert.equal(safe(m),false)
        assert.ok(local.some(other=>other.species===m.species&&other.elite!==lv))
      }
    }
  }
  for(const target of [...game.enemies,...game.nodes]){
    assert.ok(allowed(target.x,target.z))
    const g=createGame(),p=g.add(1,{lv:500})
    g.input(p,{cmd:'go',x:target.x,z:target.z})
    for(let i=0;i<550&&p.path.length;i++)g.step(.05)
    assert.ok(dist(p,target)<1,'target '+target.x+' / '+target.z)
  }
})

test('gear ownership, stat changes, Elite loot, repeatable quest cost and one-time unlock',()=>{
  const g=createGame(catalog,()=>0),p=g.add(1)
  assert.deepEqual(catalog.items.slice(0,12).map(i=>i.slot),slots)
  assert.equal(p.gear.length,8)
  const gear=(id,equip=true)=>g.input(p,{cmd:'gear',id,equip})
  for(const id of [11,12,-1,'1',1.5])gear(id)
  assert.equal(p.gear.length,8)
  const previous=stats(p)
  gear(4,false)
  assert.notDeepEqual(stats(p),previous)
  gear(4);gear(4)
  assert.deepEqual(stats(p),previous)
  const m=g.enemies.find(m=>m.species===0&&m.elite)
  p.x=m.x;p.z=m.z+.9
  m.hp=Math.min(m.hp,40)
  g.input(p,{cmd:'attack',id:m.id})
  for(let i=0;i<200&&m.hp;i++)g.step(.05)
  assert.equal(m.hp,0)
  assert.equal(p.cores,0)
  const drop=g.snapshot().ground.find(d=>d.items.some(row=>row.item===13))
  g.input(p,{cmd:'pickup',id:drop.id})
  for(let i=0;i<120&&!p.cores;i++)g.step(.05)
  assert.ok(p.cores>=1)
  const received=p.cores
  g.input(p,{cmd:'claim',id:2})
  assert.equal(p.cores,received-1)
  p.cores=0
  assert.equal(p.cleared[2],1)
  gear(11)
  assert.ok(p.gear.includes(11))
  const saved=JSON.stringify(savePlayer(p))
  g.input(p,{cmd:'claim',id:2})
  assert.equal(JSON.stringify(savePlayer(p)),saved)
  p.cores++
  g.input(p,{cmd:'claim',id:2})
  assert.equal(p.owned.filter(x=>x===11).length,1)
})

test('SQLite migrates a legacy guest once, persists progress and applies operator edits on restart',t=>{
  const dir=mkdtempSync(join(tmpdir(),'reo-db-'))
  let db
  t.after(()=>{
    db?.close()
    for(const file of readdirSync(dir))unlinkSync(join(dir,file))
    rmdirSync(dir)
  })
  const key='a'.repeat(48),file=join(dir,key+'.json')
  writeFileSync(file,JSON.stringify({name:'PILOT',lv:3,xp:8,sp:1,suit:1,skin:2,hairId:1,research:2,stone:5,ranks:[2,1,1]}))
  db=openWorld(dir)
  const game=createGame(db.data),p=game.add('guest',db.read(key))
  assert.deepEqual(p.cleared,[2,0,0])
  assert.equal(p.name,'PILOT')
  game.input(p,{cmd:'gear',id:0,equip:true})
  game.input(p,{cmd:'up',id:2})
  db.save(key,p)
  game.input(p,{cmd:'gear',id:7,equip:false})
  p.cores=1
  game.input(p,{cmd:'claim',id:2})
  db.save(key,p)
  db.close();db=null
  execFileSync(process.execPath,['tools/db.mjs','monsters','0','hp','64'],{env:{...process.env,REO_DATA:dir},windowsHide:true})
  db=openWorld(dir)
  assert.ok(existsSync(file))
  assert.deepEqual(db.read(key),savePlayer(p))
  assert.equal(createGame(db.data).enemies.find(e=>e.type===0).hp,64)
})
