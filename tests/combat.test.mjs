import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createGame} from '../src/game.js'
import {catalog,power} from '../src/catalog.js'
import {canReceive} from '../src/field.js'
import {impact} from '../src/combat.js'
import {effects} from '../src/effects.js'
import {elements} from '../src/elements.js'
import {strideMob} from '../src/creatures.js'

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
    assert.equal(mine[0].elite,m.elite)
    assert.deepEqual([mine[0].id,mine[0].x,mine[0].z],[q.id,m.x,m.z])
    assert.equal(q.kills,1)
  }
  assert.ok(!flights.some(e=>canReceive(e,spectator)))
})

function burst(element='water',elite=false){
  const scene=new T.Scene(),chest=new T.Bone(),fx=effects(scene)
  const geo=scene.children[1].geometry,ring=scene.children[2]
  const read=(attr,i=0)=>new T.Vector3().fromBufferAttribute(geo.attributes[attr],i)
  const color=i=>new T.Color().fromBufferAttribute(geo.attributes.tint,i).getHexString()
  const update=t=>fx.update(t,{x:chest.position.x,z:0},[],chest)
  fx.emit({kind:'defeat',element,elite,x:5,z:0},0)
  return {geo,ring,chest,read,color,update}
}

test('rotating chips rise and disperse before becoming lights at staggered times',()=>{
  const {geo,read,update}=burst()
  update(.01)
  const initial=read('head'),angle=geo.attributes.spin.getX(0)
  update(.4)
  assert.equal(geo.instanceCount,22)
  assert.ok(read('head').y>initial.y)
  assert.notEqual(geo.attributes.spin.getX(0),angle)
  assert.ok(read('head',1).distanceTo(read('head'))>.2)
  const flying=()=>Array.from({length:22},(_,i)=>geo.attributes.spin.getY(i)<0).filter(Boolean).length
  assert.equal(flying(),0)
  update(.6)
  assert.ok(flying()>0&&flying()<22)
  update(.76)
  assert.equal(flying(),22)
})

test('all eight elements keep their tint with white chips and Elite gold',()=>{
  for(const [key,element] of Object.entries(elements))for(const elite of [false,true]){
    const {geo,color,update}=burst(key,elite)
    update(.3)
    assert.equal(geo.instanceCount,elite?38:22)
    assert.equal(color(0),element.color.slice(1))
    assert.equal(color(2),'ffffff')
    assert.equal(color(3),elite?'ffd76a':element.color.slice(1))
  }
})

test('the short trail follows a rising arc and accelerates toward the moving chest',()=>{
  const {read,chest,update}=burst()
  update(.76)
  const start=read('head')
  update(.86)
  const middle=read('head')
  const line=new T.Line3(start,new T.Vector3(0,.62,0))
  assert.ok(line.closestPointToPoint(middle,true,new T.Vector3()).distanceTo(middle)>.02)
  const length=middle.distanceTo(read('tail'))
  assert.ok(length>0&&length<2)
  chest.position.x=-2
  update(.97)
  assert.ok(read('head').distanceTo(read('tail'))>length)
  assert.ok(read('head').x<middle.x)
})

test('the expanding foot flash tracks the player and expires with the last lights',()=>{
  for(const elite of [false,true]){
    const {geo,ring,chest,update}=burst('water',elite)
    update(.94)
    assert.ok(!ring.visible)
    chest.position.x=3
    update(1)
    assert.ok(ring.visible)
    assert.equal(ring.position.x,3)
    assert.equal(ring.material.uniforms.tint.value.getHexString(),elite?'ffd76a':'25c4ff')
    const first=ring.material.uniforms.progress.value
    update(1.2)
    assert.ok(ring.material.uniforms.progress.value>first)
    update(1.3)
    assert.equal(geo.instanceCount,0)
    assert.ok(!ring.visible)
  }
})

test('monster fades over 450 ms and recovers on respawn',()=>{
  const part=()=>new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial())
  const group=new T.Group(),body=part(),shadow=part()
  group.add(body,shadow)
  const mob={body,group,shadow,shadowOpacity:.34,legs:[],motion:0,phase:0}
  const state={id:1,yaw:0,hp:0,dead:10-.225,respawn:10}
  strideMob(mob,state,.05,1,0)
  assert.ok(Math.abs(body.material.opacity-.75)<.001)
  state.hp=50;state.dead=0
  strideMob(mob,state,.05,2,0)
  assert.equal(body.material.opacity,1)
  assert.equal(shadow.material.opacity,.34)
})

test('simultaneous defeats share a bounded trail buffer which clears on map change',()=>{
  const scene=new T.Scene(),fx=effects(scene),geo=scene.children[1].geometry
  for(let j=0;j<20;j++)fx.emit({kind:'defeat',element:'earth',elite:true,x:j,z:0},0)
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
