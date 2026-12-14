import {blow} from './helpers.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {catalog,power} from '../src/catalog.js'
import {createGame} from '../src/game.js'
import {dist,nests,zoneId,allowed,clear,safe} from '../src/world.js'

function run(g,n){
  for(let i=0;i<n;i++)g.step(.05)
}

test('mining channels for 2 seconds in range, repeated clicks cannot shorten it, and movement cancels it',()=>{
  const g=createGame(),p=g.add('miner'),node=g.nodes[0]
  const mine=()=>g.input(p,{cmd:'collect',id:0,duration:0})
  mine()
  g.step(.05)
  assert.equal(p.mining,null)
  assert.ok(p.path.length)
  p.x=node.x;p.z=node.z
  mine()
  assert.equal(p.action,2)
  assert.equal(p.pose,'gather')
  run(g,20)
  mine()
  assert.equal(g.snapshot().players[0].mining,0)
  assert.ok(Math.abs(p.action-1)<1e-7)
  g.input(p,{cmd:'move',x:1,z:0})
  assert.equal(p.mining,null)
  g.step(.05)
  assert.deepEqual([node.time,p.stone,p.xp],[0,0,0])
  mine()
  run(g,39)
  assert.deepEqual([node.time,p.stone,p.xp],[0,0,0])
  g.step(.05)
  assert.deepEqual([p.mining,node.time,p.stone,p.xp],[null,18,1,12])
})

test('a slower ore and two competing miners can only award the node once',()=>{
  const g=createGame(),node=g.nodes[0]
  node.duration=3.5
  const pair=[g.add(1),g.add(2)]
  for(const p of pair){
    p.x=node.x;p.z=node.z
    g.input(p,{cmd:'collect',id:0})
  }
  run(g,69)
  assert.ok(pair.every(p=>p.mining===0&&p.stone===0))
  g.step(.05)
  assert.equal(pair[0].stone+pair[1].stone,1)
  assert.ok(pair.every(p=>p.mining===null))
})

test('all initial and subsequent monster homes stay within five cells of the original nest',()=>{
  const g=createGame()
  const previous=[]
  for(let pass=0;pass<30;pass++){
    for(const m of g.enemies){
      const [x,z]=nests[m.id]
      assert.ok(Math.abs(m.x-x)<=5.0001&&Math.abs(m.z-z)<=5.0001)
      assert.equal(zoneId(m),catalog.monsters[m.type].zone)
      assert.ok(allowed(m.x,m.z)&&!safe(m))
      assert.ok(g.nodes.every(n=>dist(n,m)>=1.1))
      assert.ok(g.enemies.every(o=>o===m||dist(o,m)>=1.65))
      assert.deepEqual([m.x,m.z],[m.homeX,m.homeZ])
      assert.notDeepEqual(previous[m.id],[m.x,m.z])
      previous[m.id]=[m.x,m.z]
      m.dead=.01;m.hp=0
    }
    g.step(.05)
  }
})

// Two guaranteed rows, both rolled only once. The last hit can greatly exceed remaining HP.
function fight(hp,clock=()=>0){
  const db={...catalog,nests:[nests[0]],drops:[13,17].map(item=>({monster:8,item,chance:100}))}
  const g=createGame(db,clock),m=g.enemies[0]
  m.x=m.homeX=4.65;m.z=m.homeZ=-10.23
  const a=g.add('first'),b=g.add('last'),other=g.add('visitor')
  for(const p of [a,b,other]){p.x=m.x;p.z=m.z}
  m.max=m.hp=typeof hp==='function'?hp(blow(a,m)):hp??blow(a,m)+1
  g.input(a,{cmd:'attack',id:0})
  run(g,4) // First contributor's beam lands before Nova Pulse.
  g.input(b,{cmd:'attack',id:0,skill:1})
  const drops=g.snapshot().ground
  assert.equal(m.hp,0)
  assert.ok(drops.length>=2)
  assert.deepEqual(new Set(drops.map(d=>d.items[0].item)),new Set([13,17]))
  for(const d of drops){
    assert.equal(d.items.length,1)
    assert.equal(d.items[0].count,1)
    assert.ok(allowed(d.x,d.z)&&clear(m,d))
    assert.ok(drops.every(other=>other===d||other.id!==d.id&&dist(other,d)>.1))
  }
  assert.ok(a.xp>0&&b.xp>0)
  assert.ok(!a.cores&&!b.cores)
  const pickup=p=>g.input(p,{cmd:'pickup',id:drops[0].id,owner:p.id,count:999})
  return {g,m,a,b,other,pickup,d:drops[0],drops}
}

test('the largest actual damage total owns the pile, including 90%, smaller leads and a tie',()=>{
  for(const [hp,first] of [[h=>h+1,true],[h=>h+2,true],[h=>h+12,true],[h=>2*h,true],[h=>2*h+4,false]]){
    const {a,b,d,pickup,g,drops}=fight(hp)
    const owner=first?a:b
    assert.equal(d.owner,owner.id)
    assert.equal(d.seconds,45)
    pickup(first?b:a)
    assert.deepEqual(g.snapshot().ground,drops)
    pickup(owner)
    pickup(owner)
    assert.equal(owner.pose,'gather')
    assert.equal(owner.cores,0)
    run(g,14)
    assert.equal(owner.cores,1)
    assert.equal(owner.stock[17],5)
    assert.deepEqual(g.snapshot().ground.map(d=>d.id),drops.slice(1).map(d=>d.id))
  }
})

test('multiple hits count together and credit resets on the next spawn',()=>{
  const db={...catalog,nests:[nests[0]],drops:[{monster:8,item:17,chance:100}]}
  const g=createGame(db,()=>0),m=g.enemies[0],a=g.add('a'),b=g.add('b')
  const hit=blow(a,m)
  m.max=m.hp=2*hit+30
  for(const p of [a,b]){p.x=m.x;p.z=m.z}
  // Two basic hits land first. The other player lands the final hit for 30.
  g.input(a,{cmd:'attack',id:0})
  run(g,17)
  assert.equal(m.hp,30)
  g.input(b,{cmd:'attack',id:0,skill:1})
  assert.equal(g.snapshot().ground[0].owner,a.id)
  assert.equal(m.contributors.size,0)
  run(g,230)
  b.x=m.x;b.z=m.z
  g.input(b,{cmd:'attack',id:0})
  run(g,4)
  assert.deepEqual([...m.contributors.keys()],['b'])
})

test('a pile opens at 30 seconds, can only be claimed once and disappears at 45 seconds',()=>{
  const {g,other,a,pickup,d}=fight()
  run(g,599)
  pickup(other)
  assert.equal(other.cores,0)
  assert.equal(g.snapshot().ground[0].owner,a.id)
  g.step(.05)
  assert.equal(g.snapshot().ground[0].owner,null)
  pickup(other)
  pickup(a)
  run(g,14)
  assert.equal(other.cores+a.cores,d.items[0].count)
  assert.ok(!g.snapshot().ground.some(x=>x.id===d.id))
  const second=fight()
  run(second.g,899)
  assert.equal(second.g.snapshot().ground[0].seconds,1)
  second.g.step(.05)
  second.pickup(second.a)
  assert.equal(second.a.cores,0)
  assert.deepEqual(second.g.snapshot().ground,[])
})

test('pickup enforces range, area, life, expiration while away and storage on actual collection',()=>{
  let now=0
  const {g,a,d,pickup}=fight(undefined,()=>now)
  a.area=1;pickup(a);a.area=0
  a.dead=2;pickup(a);a.dead=0
  assert.equal(a.cores,0)
  a.x=0;a.z=0
  a.config.storage=true
  pickup(a)
  assert.equal(a.vault[13],undefined)
  assert.ok(a.path.length)
  run(g,200)
  assert.equal(a.vault[13],d.items[0].count)
  assert.equal(a.cores,0)
  const expiring=fight(undefined,()=>now)
  expiring.pickup(expiring.a)
  now+=45000
  run(expiring.g,8)
  assert.equal(expiring.a.cores,0)
  const paused=fight(undefined,()=>now)
  now+=45000
  paused.pickup(paused.a)
  assert.equal(paused.a.cores,0)
  assert.deepEqual(paused.g.snapshot().ground,[])
})

test('one keyboard pickup chooses a nearby eligible item and can be cancelled during the reach',()=>{
  const {g,a,other,drops}=fight()
  const press=p=>g.input(p,{cmd:'pickup'})
  press(other)
  assert.notEqual(other.pose,'gather')
  press(a)
  run(g,4)
  g.input(a,{cmd:'move',x:1,z:0})
  run(g,2)
  press(a)
  run(g,3)
  press(a)
  run(g,26)
  assert.equal(g.snapshot().ground.length,drops.length-1)
  assert.equal(a.cores+a.stock[17],6)
})

test('Auto pickup defaults off, walks to nearby drops when enabled and respects another owner',()=>{
  const {g,a,other,d,drops}=fight()
  const start=(p,pickup)=>{
    g.input(p,{cmd:'config',config:{mode:0,all:false,targets:[],pickup}})
    g.input(p,{cmd:'auto',on:true})
  }
  assert.equal(a.config.pickup,false)
  start(a,undefined)
  start(other,true)
  run(g,40)
  assert.equal(a.cores+other.cores,0)
  a.x=d.x+4
  start(a,true)
  run(g,100)
  assert.equal(a.cores,drops.filter(q=>q.items[0].item===13).length)
  assert.equal(a.cores+a.stock[17],5+drops.length)
  assert.deepEqual(g.snapshot().ground,[])
  assert.equal(other.cores,0)
  assert.ok(a.running)
})
