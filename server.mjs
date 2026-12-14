import {createServer} from 'node:http'
import {randomBytes,createHmac} from 'node:crypto'
import {readFileSync,existsSync,} from 'node:fs'
import {openWorld} from './database.mjs'
import {WebSocketServer,WebSocket} from 'ws'
import {canReceive} from './src/field.js'
import {setImmediate as pause} from 'node:timers/promises'
import {createGame,savePlayer,idleSteps,idleText,fittingRoom} from './src/game.js'

const port=Number(process.env.PORT||3030),host=process.env.HOST||'127.0.0.1'
const db=openWorld(),game=createGame(db.data),sessions=new Map()
const types={png:'image/png',webp:'image/webp',html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',woff2:'font/woff2',svg:'image/svg+xml',txt:'text/plain'}
const http=createServer((req,res)=>{
  const path=req.url.split('?')[0]
  const file=path==='/'||path==='/index.html'?'index.html':/^\/public\/[a-zA-Z0-9.-]+$/.test(path)?path.slice(1):''
  const mime=types[file.split('.').pop()]
  if(!mime||!file||!existsSync(file)){res.writeHead(404);res.end();return}
  res.writeHead(200,{'Content-Type':mime,'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'})
  res.end(readFileSync(file))
})
const wss=new WebSocketServer({server:http,path:'/world',maxPayload:4096,perMessageDeflate:false})
const fresh=()=>randomBytes(24).toString('hex')
function save(s){
  const json=JSON.stringify(savePlayer(s.p))
  if(s.lastSave===json)return
  db.save(s.token,s.p)
  s.lastSave=json
}
// Keep ownership and damage credit across a reconnect without sending guest tokens.
const identityKey=randomBytes(32)
const joining=new Set()
function reserve(requested){
  let token=typeof requested==='string'&&/^[a-f0-9]{48}$/.test(requested)&&db.exists(requested)?requested:fresh()
  if(joining.has(token)||[...sessions.values()].some(s=>s.token===token))token=fresh()
  joining.add(token)
  return token
}
async function join(socket,token,look){
  let saved,result
  try{
    saved=db.read(token)
    const steps=idleSteps(saved,db.data)
    while(!(result=steps.next()).done)await pause()
  }finally{joining.delete(token)}
  if(socket.readyState!==WebSocket.OPEN)return
  const id=createHmac('sha256',identityKey).update(token).digest('hex').slice(0,16),p=game.add(id,saved)
  if(look)game.input(p,{...look,cmd:'look'})
  if(result.value)game.events.push({kind:'loot',id,privateTo:id,text:idleText(result.value),x:0,z:0})
  if(sessions.size)p.x=((sessions.size+1)>>1)*(sessions.size%2===1?-1:1)*1.07%3
  const s={p,token,socket,needsSync:true}
  sessions.set(id,s)
  save(s)
  socket.send(JSON.stringify({id,token,catalog:db.data,wallet:{bytes:p.bytes,tokens:p.tokens}}))
  return s
}
wss.on('connection',(ws,req)=>{
  const origin=req.headers.origin
  if((origin&&origin!=='http://'+req.headers.host&&origin!=='https://'+req.headers.host)||wss.clients.size>64){ws.close(1008);return}
  let session,reserved,pending=false,quota=40,then=Date.now()
  const timer=setTimeout(()=>{if(!session)ws.close()},7000)
  ws.on('error',()=>ws.terminate())
  ws.on('message',async data=>{
    const now=Date.now()
    quota=Math.min(40,quota+(now-then)*.022)-1
    then=now
    if(quota<0)return
    try{
      const msg=JSON.parse(data)
      if(!session){
        if(!pending&&!reserved&&msg.cmd==='fitting'){
          reserved=reserve(msg.token)
          clearTimeout(timer)
          ws.send(JSON.stringify({preview:fittingRoom(db.read(reserved))}))
        }else if(!pending&&msg.cmd==='join'){
          pending=true
          session=await join(ws,reserved??reserve(msg.token),msg.look)
        }
        return
      }
      game.input(session.p,msg)
      if(msg.cmd==='config'||msg.cmd==='say'&&msg.channel==='world')save(session)
    }catch{ws.close(1003)}
  })
  ws.on('close',()=>{
    clearTimeout(timer)
    if(reserved&&!pending)joining.delete(reserved)
    if(!session)return
    if(session.p.config.idle)session.p.offlineSince=Date.now()
    save(session)
    sessions.delete(session.p.id)
    game.players.delete(session.p.id)
  })
  ws.alive=true
  ws.on('pong',()=>ws.alive=true)
})
let tick=0
// A fitting room reserves the guest even when the field is empty.
setInterval(()=>{
  for(const ws of wss.clients){
    if(!ws.alive)ws.terminate()
    else if(ws.readyState===WebSocket.OPEN){ws.alive=false;ws.ping()}
  }
},20000)
let last=new Map()
const encode=value=>JSON.stringify(value,(k,v)=>typeof v==='number'?Math.round(v*1000)/1000:v)
// WebSockets deliver in order. Send a keyframe on join or after backpressure,
// then only entities whose public state changed since the previous tick.
function delta(state){
  const diff={patch:true,events:state.events,sky:state.sky},next=new Map()
  for(const group of ['players','enemies','nodes']){
    diff[group]=state[group].filter(entity=>{
      const key=group+entity.id,raw=encode(entity)
      next.set(key,raw)
      return last.get(key)!==raw
    })
  }
  // A pile can vanish between frames. Replace the whole small list on change.
  const ground=encode(state.ground)
  if(last.get('ground')!==ground)diff.ground=state.ground
  next.set('ground',ground)
  diff.online=state.players.map(p=>p.id)
  last=next
  return diff
}
setInterval(()=>{
  if(!sessions.size)return
  if(tick%20===0)game.events.push(...db.announcements())
  game.step(.05)
  const state=game.snapshot(),changes=delta(state)
  tick++
  for(const s of sessions.values()){
    const ws=s.socket
    if(ws.readyState===WebSocket.OPEN&&ws.bufferedAmount<128000){
      const frame=s.needsSync?state:changes
      const players=frame.players.map(v=>{
        if(v.id===s.p.id)return v
        const {config,worldUntil,party,guild,stock,vault,droid,dig,...avatar}=v
        avatar.droid={shell:droid.shell,color:droid.color,name:droid.name}
        if(dig)avatar.dig={area:dig.area,x:dig.x,z:dig.z}
        return avatar
      })
      ws.send(encode({...frame,players,events:frame.events.filter(e=>canReceive(e,s.p))}))
      s.needsSync=false
    }else s.needsSync=true
    if(tick%80===0)save(s)
  }
},50)
http.listen(port,host,()=>console.log('REO running at http://'+host+':'+http.address().port))
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{
  for(const s of sessions.values()){
    if(s.p.config.idle)s.p.offlineSince=Date.now()
    save(s)
  }
  db.close()
  process.exit(0)
})
