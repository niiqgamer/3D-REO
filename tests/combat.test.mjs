import {blow} from './helpers.mjs'
import {derive} from '../src/stats.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createGame} from '../src/game.js'
import {catalog,power,punchContacts} from '../src/catalog.js'
import {canReceive} from '../src/field.js'
import {makeAvatar,animate} from '../src/avatar.js'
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
    assert.equal(m.hp,m.max-blow(p,m))
    g.step(.25)
    assert.equal(g.events.filter(e=>e.kind==='damage').length,1)
    assert.ok(Math.abs(p.cd[0]-(catalog.skills[0].cooldown/derive(p).aspd-seconds-.25))<1e-6)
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
  m.hp=Math.min(m.hp,5)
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

function boxing(){
  const g=createGame({...catalog,nests:[[4.65,-10.23,4,0]]},()=>0)
  const p=g.add('hero',{lv:2}),m=g.enemies[0]
  Object.assign(m,{x:4.65,z:-10.23,homeX:4.65,homeZ:-10.23,pause:8,hp:200,cool:8})
  p.x=m.x;p.z=m.z+1.55
  g.input(p,{cmd:'gear',id:5,equip:false})
  g.input(p,{cmd:'attack',id:m.id})
  return {g,p,m}
}

test('unarmed Beginner alternates a right-left pair and quicker jabs while keeping one basic attack budget',()=>{
  const {g,p,m}=boxing()
  const damage=blow(p,m)
  assert.equal(damage%2,1)
  const delays=punchContacts.map(([a,b])=>b-a)
  assert.ok(delays[1]<delays[0])
  for(const step of [0,1,0]){
    assert.equal(g.snapshot().players[0].punchStep,step)
    const hp=m.hp
    const [a,b]=punchContacts[step].map(t=>t*p.time)
    g.step(a-.01)
    assert.equal(m.hp,hp)
    g.step(.01)
    assert.equal(m.hp,hp-Math.ceil(damage/2))
    g.step(b-a)
    assert.equal(m.hp,hp-damage)
    assert.deepEqual(g.snapshot().events.filter(e=>e.kind==='damage').map(e=>e.hand),[0,1])
    g.step(catalog.skills[0].cooldown-b)
  }
  g.input(p,{cmd:'move',x:0,z:0})
  g.step(2)
  g.input(p,{cmd:'attack',id:0})
  assert.equal(p.punchStep,0)
  const hp=m.hp
  g.step(.5)
  assert.equal(m.hp,hp-damage)
})

test('movement, range, equipment and a first-hand kill cancel the second contact',()=>{
  for(const reason of ['move','distance','reader','kill']){
    const {g,p,m}=boxing()
    if(reason==='kill')m.hp=1
    g.step(.2)
    if(reason==='move')g.input(p,{cmd:'move',x:1,z:0})
    if(reason==='distance')m.z-=4
    if(reason==='reader')g.input(p,{cmd:'gear',id:5,equip:true})
    g.step(.3)
    assert.equal(g.events.filter(e=>e.kind==='damage').length,1,reason)
    assert.equal(p.pendingHit,null)
    assert.equal(p.kills,Number(reason==='kill'))
  }
})

test('the two fist effects follow the extending wrists, and the shared gather pose reaches the floor',()=>{
  const a=makeAvatar({gear:[],lod:2})
  const point=name=>a.bones[name].getWorldPosition(new T.Vector3())
  for(const [step,contacts] of punchContacts.entries()){
    a.punchStep=step
    for(const [index,u] of contacts.entries()){
      const s=index?1:-1
      animate(a,'attack',0,.05,u)
      impact(a,'attack',u)
      assert.equal(a.trace.parent,a.bones['hand'+s])
      assert.ok(point('grip'+s).z>point('grip'+(-s)).z+.65)
      assert.ok(Math.abs(point('foot1').y-.3)<.02)
    }
  }
  animate(a,'gather',0,.05,.53)
  const touch=point('Middle_R_Tip')
  assert.ok(touch.y>=0&&touch.y<.2)
  assert.ok(touch.z>point('foot-1').z+.55)
  assert.ok(point('hip').y<1.2)
  animate(a,'gather',0,.05,1)
  assert.ok(point('hip').y>2.65)
  a.dispose()
})
