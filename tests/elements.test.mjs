import {blow} from './helpers.mjs'
import {maxHP,derive} from '../src/stats.js'
import {mitigate} from '../src/stats.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readdirSync,unlinkSync,rmdirSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {DatabaseSync} from 'node:sqlite'
import {openWorld} from '../database.mjs'
import {elements,elementScale,elementalDamage} from '../src/elements.js'
import {catalog,attackElement,power,bonus} from '../src/catalog.js'
import {createGame} from '../src/game.js'

test('all 64 attacker/defender combinations match the eight-element chart',()=>{
  const order=['wind','water','fire','earth','spirit','holy','dark','neutral']
  const expected=[
    [1,2,1,.5,1,1,1,1],
    [.5,1,2,1,1,1,1,1],
    [1,.5,1,2,1,1,1,1],
    [2,1,.5,1,1,1,1,1],
    [1,1,1,1,1,2,0,2],
    [1,1,1,1,2,1,2,0],
    [1,1,1,1,0,2,1,2],
    [1,1,1,1,2,0,2,1]
  ]
  assert.deepEqual(new Set(Object.keys(elements)),new Set(order))
  assert.deepEqual(new Set(catalog.monsters.map(m=>m.element)),new Set(order))
  for(const [i,a] of order.entries())for(const [j,b] of order.entries()){
    assert.equal(elementScale(a,b),expected[i][j],a+' against '+b)
    assert.equal(elementalDamage(10,a,b),10*expected[i][j])
  }
})

function setup(...types){
  const monsters=catalog.monsters.map((m,i)=>({...m,element:types[i/2]??m.element,hp:200,zone:1}))
  const nests=types.map((_,i)=>[4.65+i*.3,-10.23,i,0])
  const g=createGame({...catalog,monsters,nests},()=>0)
  // Pin this formation so all targets stay in the same Nova Pulse radius.
  for(const [i,m] of g.enemies.entries()){
    m.x=m.homeX=nests[i][0]
    m.z=m.homeZ=nests[i][1]
  }
  const p=g.add(1)
  p.x=g.enemies[0].x;p.z=g.enemies[0].z+1
  const send=(cmd,id,extra={})=>g.input(p,{cmd,id,...extra})
  return {g,p,send,m:g.enemies[0]}
}

test('main hand supplies basic damage and defense, offensive skills override the weapon',()=>{
  const {g,p,m,send}=setup('fire')
  assert.equal(attackElement(p),'neutral')
  send('job',1)
  assert.equal(attackElement(p),'water')
  assert.equal(attackElement(p,1),'spirit')
  assert.equal(attackElement(p,5),'fire')
  send('attack',m.id,{element:'dark',damage:999})
  m.cool=0
  g.step(.25)
  assert.equal(m.max-m.hp,blow(p,m))
  const original=Math.round(mitigate(catalog.monsters[0].attack*1.1+4,{defPct:derive(p).defPct,def:bonus(p,'def'),pen:0}))
  assert.equal(maxHP(p)-p.hp,Math.round(original*.5))
  send('gear',14,{equip:true})
  assert.equal(attackElement(p),'dark')
  send('gear',14,{equip:false})
  assert.equal(attackElement(p),'neutral')
})

test('area damage checks each monster independently, immune hits give no credit or aggro',()=>{
  const {g,p,send}=setup('holy','dark','earth','neutral')
  send('attack',0,{skill:1})
  assert.deepEqual(g.enemies.map(m=>m.max-m.hp),g.enemies.map(m=>blow(p,m,1)))
  assert.deepEqual(g.enemies.map(m=>blow(p,m,1)>0),[true,false,true,true])
  const dark=g.enemies[1]
  assert.equal(dark.contributors.size,0)
  assert.equal(dark.target,null)
  assert.equal(dark.hit,0)
  assert.equal(g.events.filter(e=>e.kind==='immune').length,1)
})

test('0% overrides minimum damage in both directions and stops manual repeats',()=>{
  for(const [key,knife] of [['holy',false],['spirit',true]]){
    const {g,p,m,send}=setup(key)
    if(knife){send('job',1);send('gear',14,{equip:true})}
    send('attack',m.id)
    g.step(.21)
    assert.equal(m.hp,m.max)
    assert.equal(p.auto,null)
    assert.equal(m.contributors.size,0)
    m.target=p.id;m.cool=0
    g.step(.05)
    assert.equal(p.hp,maxHP(p))
    assert.equal(p.hit,0)
    assert.equal(g.events.filter(e=>e.kind==='immune').length,2)
  }
})

test('Auto bypasses immune enemies or skills, and waits for a usable skill',()=>{
  const {g,p,m,send}=setup('holy','fire')
  const start=config=>{
    send('config',null,{config})
    send('auto',null,{on:true})
    g.step(.05)
  }
  start({mode:0})
  assert.equal(p.selected,1)
  assert.equal(m.hp,m.max)
  g.enemies[1].cool=10 // isolate the holy monster's retaliation
  g.step(.5)
  start({mode:2,active:[1],all:false,targets:[0]})
  assert.equal(p.selected,0)
  assert.equal(m.max-m.hp,blow(p,m,1))
  g.step(.65)
  assert.equal(p.cd[0],0)
  // The monster can still retaliate into our immunity. Auto must not swing back for zero.
  assert.deepEqual(g.events.filter(e=>e.kind==='immune').map(e=>e.z),[p.z])
  assert.equal(p.hp,maxHP(p))
  const second=setup('dark')
  second.send('config',null,{config:{mode:1,active:[1,5]}})
  second.send('auto',null,{on:true})
  second.g.step(.05)
  assert.equal(second.p.cd[1],0)
  assert.equal(second.m.max-second.m.hp,blow(second.p,second.m,5))
})

test('SQLite v4 migration adds elements, preserves balance edits and validates new keys',t=>{
  const dir=mkdtempSync(join(tmpdir(),'reo-elements-'))
  let db=openWorld(dir)
  t.after(()=>{
    db?.close()
    for(const file of readdirSync(dir))unlinkSync(join(dir,file))
    rmdirSync(dir)
  })
  db.close()
  db=new DatabaseSync(join(dir,'reo.sqlite'))
  for(const table of ['items','skills','monsters'])db.exec('ALTER TABLE '+table+' DROP COLUMN element')
  db.exec('UPDATE monsters SET hp=123 WHERE id=0; PRAGMA user_version=4')
  db.close()
  db=openWorld(dir)
  assert.equal(db.data.monsters[0].hp,123)
  assert.equal(db.data.monsters[0].element,'earth')
  assert.equal(db.data.skills[1].element,'spirit')
  assert.equal(db.data.items[15].element,'water')
  db.close();db=null
  const edit=(...args)=>execFileSync(process.execPath,['tools/db.mjs',...args],
    {env:{...process.env,REO_DATA:dir},windowsHide:true,stdio:'pipe'})
  edit('monsters','0','element','fire')
  edit('items','15','element','wind')
  edit('skills','5','element','earth')
  assert.throws(()=>edit('monsters','0','element','invalid'))
  assert.throws(()=>edit('items','3','element','wind'))
  db=openWorld(dir)
  assert.equal(db.data.monsters[0].element,'fire')
  assert.equal(db.data.items[15].element,'wind')
  assert.equal(db.data.skills[5].element,'earth')
})
