import './helpers.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createGame,savePlayer,maxHP} from '../src/game.js'
import {allowed,north,dist,LAB,route,river} from '../src/world.js'

function until(g,test,steps=400){
  for(let i=0;i<steps;i++){
    g.step(.05)
    if(test())return
  }
  assert.fail('action timed out')
}
test('auto-route crosses river on bridge, turns in samples and upgrades',()=>{
  const g=createGame(),p=g.add(1)
  for(const id of [0,1,3]){
    const before=p.stone
    g.input(p,{cmd:'collect',id})
    until(g,()=>{
      assert.ok(allowed(p.x,p.z))
      if(Math.abs(p.z-river(p.x))<1.5)assert.ok(p.x>1.9&&p.x<4.6)
      return p.stone>before
    })
    assert.ok(north(p))
    assert.ok(g.nodes[id].time>0)
    g.input(p,{cmd:'collect',id})
    assert.equal(p.stone,before+1)
  }
  g.input(p,{cmd:'lab'})
  until(g,()=>p.research===1)
  assert.ok(dist(p,LAB)<=2.12)
  assert.equal(p.stone,0)
  assert.equal(p.lv,2)
  assert.equal(p.sp,1)
  g.input(p,{cmd:'up',id:1})
  g.input(p,{cmd:'up',id:1})
  assert.equal(p.ranks[1],2)
  assert.equal(p.sp,0)
  const restored=g.add(2,savePlayer(p))
  assert.equal(restored.xp,56)
  assert.equal(restored.research,1)
  assert.equal(restored.hp,maxHP(restored))
})
test('movement speed, collision, idle, recovery and death',()=>{
  const g=createGame(),p=g.add(1)
  g.input(p,{cmd:'move',x:999,z:0})
  g.step(.05)
  assert.ok(Math.abs(p.x-2.54*1.3*.05)<1e-8)
  until(g,()=>p.pose==='idle')
  p.hp=50
  g.input(p,{cmd:'sit'})
  g.step(.05)
  assert.ok(p.hp>50&&p.pose==='sit')
  g.input(p,{cmd:'heal'})
  assert.ok(p.hp>85)
  g.input(p,{cmd:'heal'})
  assert.ok(p.hp<100)
  p.hp=1
  p.x=g.enemies[0].x
  p.z=g.enemies[0].z
  g.step(.7)
  assert.equal(p.hp,1)
  g.input(p,{cmd:'attack',id:0})
  until(g,()=>p.dead>0)
  assert.equal(p.pose,'death')
  until(g,()=>!p.dead)
  assert.deepEqual([p.x,p.z,p.hp],[0,0,maxHP(p)])
})
test('shared PvE, contribution XP, cooldown, mob respawn',()=>{
  const g=createGame(),a=g.add(1),b=g.add(2),m=g.enemies[0]
  for(const p of [a,b]){p.x=m.x;p.z=m.z}
  g.input(a,{cmd:'attack',id:0})
  until(g,()=>m.hp<m.max)
  m.hp=Math.min(m.hp,10)
  const remaining=m.hp
  g.input(a,{cmd:'attack',id:0})
  assert.equal(m.hp,remaining)
  g.input(b,{cmd:'attack',id:0,skill:1})
  assert.equal(m.hp,0)
  assert.equal(a.xp,30)
  assert.equal(b.xp,30)
  until(g,()=>m.hp>0)
  assert.equal(m.hp,m.max)
})
test('world nodes are reachable from spawn and the field',()=>{
  for(const n of createGame().nodes){
    const path=route({x:0,z:0},n)
    assert.ok(dist(path.at(-1),n)<1.5)
    assert.ok(dist(route(n,LAB).at(-1),LAB)<2.1)
  }
})
test('network commands cannot assign XP, bypass costs or set invalid appearance',()=>{
  const g=createGame(),p=g.add(1)
  for(const a of [{cmd:'look',suit:10,name:'<img>',xp:10000},{cmd:'move',z:Infinity,x:1},{cmd:'attack',id:'constructor'},{cmd:'up',id:-1},{cmd:'lab'}])g.input(p,a)
  g.step(.05)
  assert.equal(p.suit,0)
  assert.equal(p.xp,0)
  assert.equal(p.name,'REO')
  assert.deepEqual(p.ranks,[1,1,1,1,1,1])
})
