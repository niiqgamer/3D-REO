import './helpers.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {connect} from '../src/network.js'
import {fittingRoom,validName} from '../src/game.js'
import {starter} from '../src/catalog.js'

test('wardrobe defaults and legacy names match the explorer and the in-game name rules',()=>{
  const look=fittingRoom({name:'PHOENIX'})
  assert.equal(look.name,'REO')
  assert.deepEqual(look.gear,starter)
  assert.notEqual(look.gear,starter)
  assert.equal(validName('ลูน่า_9'),true)
  for(const value of ['A','A B','x'.repeat(15),false])assert.equal(validName(value),false)
})

test('solo preview leaves progress untouched until enter and applies only the confirmed appearance',t=>{
  const saved={name:'RARA',lv:5,xp:12,suit:2,gear:[4,7],skin:2}
  const storage=new Map([['reo.solo',JSON.stringify(saved)]])
  globalThis.location={protocol:'file:'}
  globalThis.localStorage={getItem:key=>storage.get(key),setItem:(k,v)=>storage.set(k,v)}
  globalThis.addEventListener=()=>{}
  t.after(()=>{
    delete globalThis.location
    delete globalThis.localStorage
    delete globalThis.addEventListener
  })
  const client=connect(()=>{})
  assert.equal(client.preview.suit,2)
  assert.equal(client.preview.name,'RARA')
  client.tick(.16)
  assert.equal(client.state,null)
  assert.equal(storage.size,1)
  assert.deepEqual(JSON.parse(storage.get('reo.solo')),saved)
  client.enter({name:'Sky',suit:3,skin:1,hairId:2,haircut:7,faceId:4,fashion:2,lv:1,gear:[]})
  client.enter({name:'Second'})
  const player=client.state.players[0]
  assert.equal(player.name,'Sky')
  assert.equal(player.fashion,2)
  assert.deepEqual(player.gear,saved.gear)
  assert.equal(player.lv,saved.lv)
  assert.equal(player.xp,saved.xp)
  assert.deepEqual([player.suit,player.skin,player.hairId,player.haircut,player.faceId],[3,1,2,7,4])
  assert.deepEqual(connect(()=>{}).preview,fittingRoom(player))
})
