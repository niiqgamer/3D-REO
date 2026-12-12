import {createServer} from 'node:http'
import {randomBytes} from 'node:crypto'
import {readFileSync,existsSync,} from 'node:fs'
import {openWorld} from './database.mjs'
import {WebSocketServer,WebSocket} from 'ws'
import {createGame,savePlayer} from './src/game.js'

const port=Number(process.env.PORT||3030),host=process.env.HOST||'127.0.0.1'
const db=openWorld(),game=createGame(db.data),sessions=new Map()
const types={png:'image/png',html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',woff2:'font/woff2',svg:'image/svg+xml',txt:'text/plain'}
const http=createServer((req,res)=>{
  const path=req.url.split('?')[0]
  const file=path==='/'||path==='/index.html'?'index.html':/^\/public\/[a-zA-Z0-9.-]+$/.test(path)?path.slice(1):''
  const mime=types[file.split('.').pop()]
  if(!mime||!file||!existsSync(file)){res.writeHead(404);res.end();return}
  res.writeHead(200,{'Content-Type':mime,'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'})
  res.end(readFileSync(file))
})
const wss=new WebSocketServer({server:http,path:'/world',maxPayload:1024,perMessageDeflate:false})
const fresh=()=>randomBytes(24).toString('hex')
function save(s){
  const json=JSON.stringify(savePlayer(s.p))
  if(s.lastSave===json)return
  db.save(s.token,s.p)
  s.lastSave=json
}
function join(socket,requested){
  let token=typeof requested==='string'&&/^[a-f0-9]{48}$/.test(requested)&&db.exists(requested)?requested:fresh()
  if([...sessions.values()].some(s=>s.token===token))token=fresh()
  const saved=db.read(token)
  const id=fresh().slice(0,12),p=game.add(id,saved)
  if(sessions.size)p.x=((sessions.size+1)>>1)*(sessions.size%2===1?-1:1)*1.07%3
  const s={p,token,socket,needsSync:true}
  sessions.set(id,s)
  save(s)
  socket.send(JSON.stringify({id,token,catalog:db.data,wallet:{scandium:p.scandium,yttrium:p.yttrium}}))
  return s
}
wss.on('connection',(ws,req)=>{
  const origin=req.headers.origin
  if((origin&&origin!=='http://'+req.headers.host&&origin!=='https://'+req.headers.host)||wss.clients.size>64){ws.close(1008);return}
  let session,quota=40,then=Date.now()
  const timer=setTimeout(()=>{if(!session)ws.close()},7000)
  ws.on('error',()=>ws.terminate())
  ws.on('message',data=>{
    const now=Date.now()
    quota=Math.min(40,quota+(now-then)*.022)-1
    then=now
    if(quota<0)return
    try{
      const msg=JSON.parse(data)
      if(!session){
        if(msg.cmd==='join')session=join(ws,msg.token)
        return
      }
      if(msg.cmd==='say'&&typeof msg.text==='string'&&now-(session.chat||0)>850){
        const text=msg.text.replace(/[\u0000-\u001f]/g,' ').trim().slice(0,100)
        if(text)game.events.push({id:session.p.id,kind:'chat',name:session.p.name,text})
        session.chat=now
      }else game.input(session.p,msg)
    }catch{ws.close(1003)}
  })
  ws.on('close',()=>{
    clearTimeout(timer)
    if(!session)return
    save(session)
    sessions.delete(session.p.id)
    game.players.delete(session.p.id)
    for(const m of game.enemies)m.contributors.delete(session.p.id)
  })
  ws.alive=true
  ws.on('pong',()=>ws.alive=true)
})
let tick=0
let last=new Map()
const encode=value=>JSON.stringify(value,(k,v)=>typeof v==='number'?Math.round(v*1000)/1000:v)
// WebSockets deliver in order. Send a keyframe on join or after backpressure,
// then only entities whose public state changed since the previous tick.
function delta(state){
  const diff={patch:true,events:state.events},next=new Map()
  for(const group of ['players','enemies','nodes']){
    diff[group]=state[group].filter(entity=>{
      const key=group+entity.id,raw=encode(entity)
      next.set(key,raw)
      return last.get(key)!==raw
    })
  }
  diff.online=state.players.map(p=>p.id)
  last=next
  return encode(diff)
}
setInterval(()=>{
  if(!sessions.size)return
  game.step(.05)
  const state=game.snapshot(),changes=delta(state)
  let full
  tick++
  for(const s of sessions.values()){
    const ws=s.socket
    if(ws.readyState===WebSocket.OPEN&&ws.bufferedAmount<128000){
      ws.send(s.needsSync?(full??=encode(state)):changes)
      s.needsSync=false
    }else s.needsSync=true
    if(tick%80===0)save(s)
    if(tick%400===0){
      if(!ws.alive)ws.terminate()
      else {ws.alive=false;ws.ping()}
    }
  }
},50)
http.listen(port,host,()=>console.log('REO running at http://'+host+':'+http.address().port))
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{
  for(const s of sessions.values())save(s)
  db.close()
  process.exit(0)
})
