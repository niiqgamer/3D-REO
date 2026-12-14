import './helpers.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import {mkdtempSync,unlinkSync,rmdirSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {setTimeout as delay} from 'node:timers/promises'
import WebSocket from 'ws'

async function waitFor(test){
  for(let i=0;i<130;i++){
    if(test())return
    await delay(50)
  }
  assert.fail('timed out waiting for server')
}

test('two clients see movement, loot, chat, disconnect and restored progress',async t=>{
  const db=mkdtempSync(join(tmpdir(),'reo-test-'))
  const server=spawn(process.execPath,['server.mjs'],{env:{...process.env,HOST:'127.0.0.1',PORT:'0',REO_DATA:db},windowsHide:true})
  const clients=[]
  t.after(async()=>{
    for(const c of clients)c.terminate()
    const done=once(server,'exit')
    server.kill()
    await done
    for(const path of readdirSync(db))unlinkSync(join(db,path))
    rmdirSync(db)
  })
  const [line]=await once(server.stdout,'data')
  const url=line.toString().trim().split(' ').pop()
  async function connect(token,fit){
    const ws=new WebSocket(url.replace('http','ws')+'/world')
    clients.push(ws)
    const memo={ws,players:new Map(),nodes:new Map(),events:[],send:data=>ws.send(JSON.stringify(data))}
    ws.on('message',raw=>{
      const state=JSON.parse(raw)
      if(state.preview){memo.preview=state.preview;return}
      if(state.id)return Object.assign(memo,state)
      if(state.online)for(const id of memo.players.keys())if(!state.online.includes(id))memo.players.delete(id)
      for(const p of state.players)memo.players.set(p.id,p)
      for(const n of state.nodes)memo.nodes.set(n.id,n)
      memo.events.push(...state.events)
    })
    await once(ws,'open')
    if(fit){
      memo.send({cmd:'fitting',token})
      await waitFor(()=>memo.preview)
      const look=await fit(memo)
      memo.send({cmd:'join',look})
    }else memo.send({cmd:'join',token})
    await waitFor(()=>memo.players.has(memo.id))
    return memo
  }
  const a=await connect(),b=await connect()
  await waitFor(()=>a.players.has(b.id))
  assert.notEqual(a.token,b.token)
  assert.equal(a.catalog.monsters.length,24)
  assert.equal(a.catalog.monsters[0].element,'earth')
  assert.equal(a.catalog.items[15].element,'water')
  assert.equal(a.catalog.skills[5].element,'fire')
  assert.deepEqual(b.players.get(a.id).droid,{name:'AI-Droid',shell:'Prism',color:0})
  a.send({cmd:'droid',op:'shell',value:'Classic'})
  a.send({cmd:'droid',op:'color',value:4})
  a.send({cmd:'droid',op:'name',name:'Orbit'})
  a.send({cmd:'tablet',open:true})
  a.send({cmd:'gear',id:2,equip:true})
  await waitFor(()=>b.players.get(a.id)?.tablet&&b.players.get(a.id).gear.includes(2))
  a.send({cmd:'tablet',open:false})
  a.send({cmd:'look',name:'RARA',suit:2})
  a.send({cmd:'say',text:'ดูแร่ที่สะพาน'})
  a.send({cmd:'collect',id:0})
  await waitFor(()=>b.players.get(a.id)?.mining===0)
  assert.equal(b.players.get(a.id).stone,0)
  assert.equal(b.nodes.get(0).duration,2)
  await waitFor(()=>b.players.get(a.id)?.stone===1)
  assert.equal(b.players.get(a.id).name,'RARA')
  assert.ok(b.players.get(a.id).z<-7)
  assert.ok(b.nodes.get(0).time>0)
  assert.ok(b.events.some(e=>e.kind==='chat'&&e.text==='ดูแร่ที่สะพาน'))
  assert.equal(b.players.get(a.id).config,undefined)
  assert.deepEqual(b.players.get(a.id).droid,{name:'Orbit',shell:'Classic',color:4})
  assert.ok(!b.events.some(e=>e.kind==='xp'))
  a.send({cmd:'droid',op:'dig',on:true})
  await waitFor(()=>b.players.get(a.id)?.dig)
  assert.deepEqual(Object.keys(b.players.get(a.id).dig).sort(),['area','x','z'])
  a.send({cmd:'droid',op:'dig',on:false})
  await waitFor(()=>!b.players.get(a.id)?.dig)
  a.send({cmd:'say',channel:'world',text:'first shout'})
  await waitFor(()=>b.events.some(e=>e.text==='first shout'))
  a.ws.close()
  await waitFor(()=>!b.players.has(a.id))
  const operator=(...args)=>execFileSync(process.execPath,['tools/db.mjs',...args],{env:{...process.env,REO_DATA:db},windowsHide:true})
  operator('group','RARA','party','Rangers')
  const back=await connect(a.token),p=back.players.get(back.id)
  assert.equal(back.id,a.id)
  assert.equal(p.xp,12)
  assert.equal(p.stone,1)
  assert.equal(p.suit,2)
  assert.ok(p.gear.includes(2))
  assert.ok(!p.tablet)
  assert.equal(p.name,'RARA')
  assert.equal(p.droid.color,4)
  assert.equal(p.droid.shell,'Classic')
  assert.equal(p.party,'Rangers')
  assert.ok(p.worldUntil>Date.now())
  back.send({cmd:'say',channel:'world',text:'too soon'})
  back.send({cmd:'say',channel:'party',text:'group only'})
  await waitFor(()=>back.events.some(e=>e.text==='group only'))
  operator('announce','gm','all tabs')
  await waitFor(()=>[back,b].every(c=>c.events.some(e=>e.channel==='gm'&&e.text==='all tabs')))
  assert.ok(!b.events.some(e=>['too soon','group only'].includes(e.text)))
  back.ws.close()
  await waitFor(()=>!b.players.has(a.id))
  const dressed=await connect(a.token,async room=>{
    assert.equal(room.preview.name,'RARA')
    assert.equal(room.preview.suit,2)
    assert.ok(room.preview.gear.includes(2))
    assert.equal(room.preview.party,undefined)
    room.send({cmd:'look',name:'DRAFT'})
    await delay(160)
    assert.equal(room.players.size,0)
    assert.equal(b.players.size,1)
    return {cmd:'job',id:1,name:'ลูน่า',suit:3,haircut:8,hairId:1,faceId:5,skin:2,xp:999,gear:[]}
  })
  await waitFor(()=>b.players.has(dressed.id))
  assert.equal(dressed.id,a.id)
  const actual=b.players.get(dressed.id)
  assert.equal(actual.name,'ลูน่า')
  assert.deepEqual([actual.suit,actual.haircut,actual.hairId,actual.faceId,actual.skin],[3,8,1,5,2])
  assert.equal(actual.job,0)
  assert.equal(actual.xp,12)
  assert.deepEqual(actual.gear,p.gear)
})
