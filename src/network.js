import {syncCatalog} from './catalog.js'
import {createGame,savePlayer,resumeIdle,idleText,fittingRoom} from './game.js'
export const load=(key,def)=>{try{return JSON.parse(localStorage.getItem('reo.'+key))??def}catch{return def}}
export const store=(key,value)=>{try{localStorage.setItem('reo.'+key,JSON.stringify(value))}catch{}}
export function connect(onEvent){
  let game,socket,p,token=load('guest',null),retries=0,retryAt=0,acc=0,lastSave=''
  try{token=sessionStorage.getItem('reo.tab')||token}catch{}
  const solo=location.protocol==='file:'||location.search.includes('solo')
  let look
  const client={state:null,id:null,mode:'connecting',wallet:null,preview:null,send,tick,enter}
  function enter(draft){
    if(!client.preview||look||client.mode==='reconnecting')return
    look=draft
    client.mode='entering'
    if(!socket)offline()
    else send({cmd:'join',look})
  }
  function send(msg){
    if(game){
      game.input(p,msg)
    }else if(socket?.readyState===1)socket.send(JSON.stringify(msg))
  }
  function update(s){
    if(s.patch){
      const state=client.state
      state.sky=s.sky
      if(s.ground)state.ground=s.ground
      for(const key of ['players','enemies','nodes']){
        for(const entity of s[key]){
          const i=state[key].findIndex(v=>v.id===entity.id)
          if(i<0)state[key].push(entity)
          else state[key][i]=entity
        }
      }
      state.players=state.players.filter(p=>s.online.includes(p.id))
    }else client.state=s
    for(const e of s.events)onEvent(e)
  }
  function persist(){
    if(!game)return
    const data=savePlayer(p),raw=JSON.stringify(data)
    if(lastSave!==raw)store('solo',data)
    lastSave=raw
  }
  function soloPreview(){
    socket=null
    client.mode='solo'
    client.preview=fittingRoom(load('solo',{}))
  }
  function offline(){
    game=createGame()
    client.id='solo'
    const saved=load('solo',{}),result=resumeIdle(saved)
    client.wallet=p=game.add(client.id,saved)
    game.input(p,{...look,cmd:'look'})
    persist()
    client.mode='solo'
    update(game.snapshot())
    if(result)game.events.push({id:p.id,kind:'loot',x:0,z:0,text:idleText(result)})
    addEventListener('pagehide',()=>{if(p.config.idle)p.offlineSince=Date.now();persist()})
    addEventListener('pageshow',()=>{p.offlineSince=0})
  }
  function open(){
    socket=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/world')
    socket.onopen=()=>send(client.id||look?{cmd:'join',token,look}:{cmd:'fitting',token})
    socket.onmessage=({data})=>{
      const s=JSON.parse(data)
      if(s.preview){
        client.preview=s.preview
        client.mode='online'
        retries=0
      }else if(s.id){
        look=undefined
        syncCatalog(s.catalog)
        client.wallet=s.wallet
        client.id=s.id
        client.mode='online'
        if(!token||!load('guest',null)||token===s.token&&load('guest',null)===token)store('guest',s.token)
        try{sessionStorage.setItem('reo.tab',s.token)}catch{}
        token=s.token
        retries=0
      }else update(s)
    }
    socket.onclose=()=>{
      if(!client.preview&&!client.id&&++retries>=2){soloPreview();return}
      client.mode='reconnecting'
      retryAt=performance.now()+1500
    }
  }
  function tick(dt){
    if(game){
      acc+=dt
      while(acc>=1/60){game.step(1/60);acc-=1/60}
      update(game.snapshot())
      persist()
    }else if(retryAt&&performance.now()>retryAt){
      retryAt=0
      open()
    }
  }
  if(solo)soloPreview()
  else open()
  return client
}
