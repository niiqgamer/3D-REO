import {blow} from './helpers.mjs'
import {derive} from '../src/stats.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createGame,publicPlayer,savePlayer} from '../src/game.js'
import {catalog,power} from '../src/catalog.js'
import {makeAvatar,animate} from '../src/avatar.js'
import {strideMob} from '../src/creatures.js'
import {mountReader} from '../src/reader.js'

function setup(range=4){
  const game=createGame({...catalog,nests:[[4,-13,4,0],[5,-13,4,0]],drops:[]})
  const hero=game.add('hero'),[mob,other]=game.enemies
  hero.x=0;hero.z=-13
  for(const m of game.enemies)Object.assign(m,{x:range,homeX:range,z:-13+m.id,homeZ:-13+m.id,pause:10})
  const send=(cmd,args={})=>game.input(hero,{cmd,id:0,...args})
  return {game,hero,mob,other,send}
}

test('the reader locks the original target and fires once at 40% despite a queued attack',()=>{
  const {game,hero,mob,other,send}=setup()
  send('attack')
  game.step(.19)
  assert.equal(mob.hp,mob.max)
  assert.equal(publicPlayer(hero).aim,0)
  assert.equal(publicPlayer(hero).beam,undefined)
  send('attack',{id:other.id})
  game.step(.01)
  const state=game.snapshot()
  assert.equal(state.players[0].selected,other.id)
  assert.equal(state.players[0].beam,0)
  assert.equal(state.players[0].aim,undefined)
  assert.equal(state.players[0].pendingHit,undefined)
  assert.equal(savePlayer(hero).beam,undefined)
  assert.equal(mob.hp,mob.max-blow(hero,mob))
  assert.equal(other.hp,other.max)
  assert.equal(state.events.filter(e=>e.kind==='damage').length,1)
  game.step(.30)
  assert.equal(publicPlayer(hero).beam,undefined)
  assert.ok(Math.abs(hero.cd[0]-(catalog.skills[0].cooldown/derive(hero).aspd-.5))<1e-6)
  assert.equal(mob.hp,mob.max-blow(hero,mob))
})

test('only the reader starts shooting at 4.2 units, and a killing beam survives deselection',()=>{
  const {game,hero,mob,send}=setup(4.2)
  mob.hp=1
  send('attack')
  game.step(.2)
  game.step(.05)
  assert.equal(hero.selected,null)
  assert.equal(hero.beam,0)
  assert.equal(hero.kills,1)
  for(const mode of ['distant','fist','blade']){
    const f=setup(mode==='distant'?4.21:3)
    if(mode==='fist')f.send('gear',{id:5,equip:false})
    if(mode==='blade')f.send('job',{id:1})
    f.send('attack')
    assert.ok(f.hero.path.length)
    assert.equal(f.hero.cd[0],0)
    assert.equal(f.mob.hp,f.mob.max)
  }
})

test('cancelling, unequipping or losing the target before firing produces no beam or damage',()=>{
  for(const reason of ['move','unequip','distance','zone','dead']){
    const {game,hero,mob,send}=setup()
    send('attack')
    game.step(.1)
    if(reason==='move')send('move',{x:-1,z:0})
    if(reason==='unequip')send('gear',{id:5,equip:false})
    if(reason==='distance')mob.x+=.5
    if(reason==='zone'){hero.z=-27;mob.z=-29;mob.x=1}
    if(reason==='dead'){mob.hp=0;mob.dead=5}
    game.step(.1)
    assert.equal(hero.beam,undefined,reason)
    assert.equal(hero.pendingHit,null)
    assert.ok(hero.cd[0]>0)
    assert.equal(game.events.filter(e=>e.kind==='damage').length,0)
  }
})

test('the field beam tracks the raised lens and moving monster at close and long range',()=>{
  const scene=new T.Scene(),camera=new T.OrthographicCamera(),actor=makeAvatar({lod:2})
  const mob={group:new T.Group(),body:new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial()),legs:[],motion:0,phase:0}
  mob.group.add(mob.body)
  scene.add(actor.group,mob.group)
  actor.group.scale.setScalar(.515)
  actor.group.rotation.y=Math.PI/2
  const r=actor.reader=mountReader(actor,scene)
  const point=()=>r.device.getWorldPosition(new T.Vector3())
  const idle=point()
  for(const [u,x] of [[.32,4],[.41,4],[.55,1.4],[.81,1.35]]){
    mob.group.position.set(x,0,.1)
    strideMob(mob,{id:0,elite:1,yaw:0,hp:1,hit:.2},.03,u,.03)
    animate(actor,'attack',u,.03,u)
    r.update(u,mob,camera,u>=.4)
    if(u<.4){assert.ok(!r.shaft.visible&&!r.burst.visible);continue}
    assert.ok(r.burst.visible)
    if(u>.7){assert.ok(!r.shaft.visible);continue}
    assert.ok(point().x>idle.x+.4)
    assert.ok(r.shaft.visible)
    const target=mob.body.localToWorld(new T.Vector3(0,.84,0))
    const from=r.device.localToWorld(new T.Vector3(0,.35,.246))
    assert.ok(r.shaft.position.distanceTo(from)<1e-6)
    assert.ok(r.shaft.localToWorld(new T.Vector3(0,0,1)).distanceTo(target)<1e-6)
    assert.ok(r.device.getWorldDirection(new T.Vector3()).dot(target.sub(from).normalize())>.999)
  }
  r.update(0,null,camera,false)
  assert.ok(!r.burst.parent.visible)
  actor.dispose()
  assert.deepEqual(scene.children,[mob.group])
})
