import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createGame} from '../src/game.js'
import {catalog,power} from '../src/catalog.js'
import {canReceive} from '../src/field.js'
import {impact} from '../src/combat.js'
import {effects} from '../src/effects.js'
import {elements} from '../src/elements.js'
import {moteDiameter} from '../src/light.js'

function encounter(weapon){
  const g=createGame({...catalog,drops:[]}),p=g.add('hero'),m=g.enemies[0]
  g.input(p,{cmd:'job',id:1})
  g.input(p,{cmd:'gear',id:weapon,equip:true})
  m.x=m.homeX=4.65;m.z=m.homeZ=-10.23
  p.x=m.x
  p.z=m.z+1.8
  g.input(p,{cmd:'attack',id:m.id})
  return {g,p,m}
}

test('blade hits land once on contact and keep the original attack cooldown',()=>{
  for(const [weapon,seconds] of [[14,.2],[15,.25]]){
    const {g,p,m}=encounter(weapon)
    assert.equal(p.pose,'attack')
    assert.equal(g.snapshot().players[0].pendingHit,undefined)
    g.step(seconds-.01)
    assert.equal(m.hp,m.max)
    g.step(.01)
    assert.equal(m.hp,m.max-power(p,0))
    g.step(.25)
    assert.equal(g.events.filter(e=>e.kind==='damage').length,1)
    assert.ok(Math.abs(p.cd[0]-(catalog.skills[0].cooldown-seconds-.25))<1e-6)
  }
})

test('cancelling the wind-up or leaving melee range prevents a delayed hit',()=>{
  for(const cancel of ['move','gear','outOfReach']){
    const {g,p,m}=encounter(15)
    g.step(.1)
    if(cancel==='outOfReach')m.z-=2
    else g.input(p,{cmd:cancel,id:14,equip:true,x:1,z:0})
    g.step(.2)
    assert.equal(m.hp,m.max)
    assert.ok(p.cd[0]>0)
    assert.equal(p.pendingHit,null)
  }
})

test('a shared kill sends a private flight from the monster to each recipient even without loot',()=>{
  const {g,p,m}=encounter(14)
  const ally=g.add('ally'),spectator=g.add('other')
  ally.x=m.x;ally.z=m.z+1
  g.step(.2)
  assert.ok(!g.events.some(e=>e.kind==='defeat'))
  g.input(ally,{cmd:'attack',id:m.id,skill:1})
  const events=g.snapshot().events
  assert.equal(m.hp,0)
  assert.ok(!events.some(e=>e.kind==='loot'))
  const flights=events.filter(e=>e.kind==='defeat')
  assert.equal(flights.length,2)
  for(const q of [p,ally]){
    const mine=flights.filter(e=>canReceive(e,q))
    assert.equal(mine.length,1)
    assert.equal(mine[0].element,m.element)
    assert.deepEqual([mine[0].id,mine[0].x,mine[0].z],[q.id,m.x,m.z])
    assert.equal(q.kills,1)
  }
  assert.ok(!flights.some(e=>canReceive(e,spectator)))
})

test('element stars disperse, hover, streak toward a moving chest and expire',()=>{
  const scene=new T.Scene(),chest=new T.Bone(),fx=effects(scene)
  const geo=scene.children[1].geometry
  const read=(name,i=0)=>new T.Vector3().fromBufferAttribute(geo.attributes[name],i)
  const update=t=>fx.update(t,{x:0,z:20},[],chest)
  fx.emit({kind:'defeat',element:'water',x:5,z:20},0)
  chest.position.set(0,1,20)
  update(.02)
  const start=read('head')
  update(.32)
  const floating=read('head')
  assert.equal(geo.instanceCount,24)
  assert.ok(floating.y>start.y)
  assert.ok(read('head',1).distanceTo(floating)>.5)
  assert.equal(new T.Color(...read('tint').toArray()).getHexString(),elements.water.color.slice(1))
  update(.58)
  assert.ok(read('head').distanceTo(floating)<1)
  chest.position.x=-2
  let arrived=false,longest=0
  for(let t=.61;t<1.1;t+=.01){
    update(t)
    for(let i=0;i<geo.instanceCount;i++){
      const head=read('head',i)
      if(head.distanceTo(new T.Vector3(-2,1.62,20))<.01)arrived=true
      longest=Math.max(longest,head.distanceTo(read('tail',i)))
    }
  }
  assert.ok(arrived&&longest>3)
  update(1.16) // Includes the final 90 ms of fading after the last arrival.
  assert.equal(geo.instanceCount,0)
})

test('every burst has white and cream accents, with two extra gray shades for neutral',()=>{
  const scene=new T.Scene(),fx=effects(scene),chest=new T.Bone()
  const geo=scene.children[1].geometry
  for(const [element,info] of Object.entries(elements)){
    fx.emit({kind:'defeat',element,x:5,z:0},0)
    fx.update(.4,{x:0,z:0},[],chest)
    const colors=Array.from({length:geo.instanceCount},(_,i)=>
      '#'+new T.Color().fromBufferAttribute(geo.attributes.tint,i).getHexString())
    const count=hex=>colors.filter(c=>c===hex).length
    assert.equal(colors.length,24)
    assert.equal(count(info.color),element==='neutral'?8:16)
    assert.equal(count('#ffffff'),4)
    assert.equal(count('#ffedb5'),4)
    if(element==='neutral'){
      assert.equal(count('#b4bac4'),4)
      assert.equal(count('#c8cdd4'),4)
    }
    fx.update(1.2,{x:0,z:0},[],chest)
  }
})

test('star heads maintain the same visible diameter as ambient motes at every zoom',()=>{
  const scene=new T.Scene(),fx=effects(scene),chest=new T.Bone()
  const geo=scene.children[1].geometry
  fx.emit({kind:'defeat',element:'water',x:5,z:0},0)
  for(const [frame,scale] of [10/720,14/844,7/1080].entries()){
    fx.update(.3+frame*.1,{x:0,z:0},[],chest,scale)
    for(let i=0;i<geo.instanceCount;i++)
      assert.ok(Math.abs(2*geo.attributes.head.getW(i)/scale-moteDiameter*.55)<.001)
  }
})

test('curved tails pass through previous head positions as the player turns',()=>{
  const scene=new T.Scene(),fx=effects(scene),chest=new T.Bone()
  const geo=scene.children[1].geometry
  const read=(attr,i)=>new T.Vector3().fromBufferAttribute(geo.attributes[attr],i)
  const move=(time,x,z)=>{
    chest.position.set(x,1,z)
    fx.update(time,{x,z},[],chest)
    return Array.from({length:geo.instanceCount},(_,i)=>read('head',i))
  }
  fx.emit({kind:'defeat',element:'earth',x:5,z:0},0)
  move(.6,0,0)
  const ends=move(.7632,-.65,0),centers=move(.8136,-1,.2),heads=move(.864,-1,.6)
  let curved=0
  assert.equal(heads.length,24)
  for(const [i,head] of heads.entries()){
    assert.ok(read('tail',i).distanceTo(ends[i])<1e-5)
    assert.ok(read('knot4',i).distanceTo(centers[i])<1e-5)
    const chord=new T.Line3(ends[i],head)
    const nearest=chord.closestPointToPoint(centers[i],true,new T.Vector3())
    if(nearest.distanceTo(centers[i])>.06)curved++
  }
  assert.ok(curved>=12)
})

test('simultaneous defeats share a bounded trail buffer which clears on map change',()=>{
  const scene=new T.Scene(),fx=effects(scene),geo=scene.children[1].geometry
  for(let j=0;j<20;j++)fx.emit({kind:'defeat',element:'earth',x:j,z:0},0)
  fx.update(.4,{x:0,z:20},[],new T.Bone())
  assert.equal(geo.instanceCount,geo.attributes.head.count)
  fx.update(.41,{area:1,x:0,z:81},[],new T.Bone())
  assert.equal(geo.instanceCount,0)
})

test('the knife has no beam and the saber trail is attached to the moving hand',()=>{
  const hand=new T.Bone(),actor={mode:'thrust',bones:{'hand-1':hand}}
  impact(actor,'attack',.4)
  assert.equal(hand.children.length,0)
  actor.mode='slash'
  impact(actor,'attack',.25)
  assert.equal(hand.children.length,0)
  impact(actor,'attack',.5)
  assert.equal(actor.trace.parent,hand)
  assert.ok(actor.trace.visible)
  impact(actor,'idle',.5)
  assert.ok(!actor.trace.visible)
  actor.trace.material.dispose()
})
