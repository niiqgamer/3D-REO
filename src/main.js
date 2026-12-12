import {createView} from './render.js'
import {applyIcons,icon} from './icons.js'
import {connect,store,load} from './network.js'
import {dist,zoneId,safe,LAB} from './world.js'
import {pointers} from './pointers.js'
import {catalog,jobs,strike} from './catalog.js'
import {maxHP,XP} from './game.js'
import {map} from './map.js'
import {panels,$,buttons} from './panels.js'

applyIcons()
let view
try{
  view=createView($('game'))
}catch(e){
  $('load').textContent='เปิดฉาก 3D ไม่สำเร็จ โปรดใช้เบราว์เซอร์ที่รองรับ WebGL 2'
  throw e
}
const o=view.options
o.quality=load('quality',o.quality)
view.resize()
const touch=matchMedia('(pointer:coarse)').matches||innerWidth<740
let audio,enabled=load('sound',true)
function sound(hz,end=hz,duration=.137,vol=.063){
  if(!enabled||!audio)return
  const tone=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime
  tone.type='sine'
  tone.frequency.setValueAtTime(hz,now)
  tone.frequency.exponentialRampToValueAtTime(end,now+duration)
  gain.gain.setValueAtTime(.001,now)
  gain.gain.exponentialRampToValueAtTime(vol,now+.011)
  gain.gain.exponentialRampToValueAtTime(.001,now+duration)
  tone.connect(gain).connect(audio.destination)
  tone.start()
  tone.stop(now+duration)
}
function unlock(){
  if(!audio&&window.AudioContext)audio=new AudioContext()
  if(audio?.state==='suspended')audio.resume()
}
addEventListener('pointerdown',e=>{
  unlock()
  if(e.target.closest('button'))sound(480,760,.096,.036)
})
function audioIcon(){$('audio').innerHTML=icon(enabled?'audio':'mute')}
audioIcon()
$('audio').onclick=()=>{
  enabled=!enabled
  store('sound',enabled)
  audioIcon()
  sound(580,822)
}

const client=connect(event)
const send=client.send
const self=()=>client.state?.players.find(p=>p.id===client.id)
const menu=panels(view,client,self,notice,sound)
let action=null,started=false,lastMode='',hintTime=0
const labels=new Map()
function notice(text){
  const item=document.createElement('div')
  item.className='notice'
  item.textContent=text
  $('notices').appendChild(item)
  if($('notices').childElementCount>3)$('notices').firstChild.remove()
  setTimeout(()=>item.remove(),2500)
}
function label(key,cls,text,x,y,z){
  let item=labels.get(key)
  if(!item){
    item=document.createElement('div')
    item.className='label '+cls
    $('labels').appendChild(item)
    labels.set(key,item)
  }
  if(item.dataset.text!==text){item.textContent=text;item.dataset.text=text}
  const point=view.place(x,z,y)
  item.style.transform='translate('+Math.round(point.x)+'px,'+Math.round(point.y)+'px) translate(-50%,-100%)'
  item.hidden=false
  return item
}
function event(e){
  if(e.kind==='chat'){menu.line(e);return}
  if(e.id!==client.id&&e.kind!=='damage'&&e.kind!=='pulse')return
  view.effect(e)
  if(['xp','damage','hurt','heal'].includes(e.kind)){
    const key=Symbol()
    const node=label(key,'gain '+e.kind,e.text,e.x,e.kind==='damage'?1.82:e.kind==='xp'?3.63:3,e.z)
    setTimeout(()=>{labels.delete(key);node.remove()},950)
    if(e.kind==='damage')sound(234,57,.158,.114)
    if(e.kind==='hurt')sound(166,85)
    if(e.kind==='heal')sound(315,977,.39)
  }else if(e.kind==='pulse')sound(877,155,.393)
  else{
    notice(e.text)
    if(e.kind==='level'||e.kind==='loot'){
      sound(661,674)
      setTimeout(()=>sound(891,948,.2),127)
      if(e.kind==='level')setTimeout(()=>sound(1347,1350,.4),266)
    }
  }
}
function chooseAction(p){
  const n=client.state.nodes.find(n=>!n.time&&dist(n,p)<2.07)
  if(n)return {cmd:'collect',id:n.id,text:'เก็บตัวอย่าง'}
  if(dist(p,LAB)<2.37&&p.stone>=catalog.quests[0].goal)return {cmd:'lab',text:'ส่งตัวอย่าง'}
  return null
}
$('action').onclick=()=>{if(action)send(action)}
function combat(i,id){
  if(!self()||self().dead)return
  send(i===2?{cmd:'heal'}:{cmd:'attack',id,skill:i})
  if(i!==2&&safe(self()))notice('กำลังเดินไปหาเป้าหมาย')
}
buttons.forEach((id,i)=>$(id).onclick=()=>combat(i))
$('sit').onclick=()=>send({cmd:'sit'})
const gameCanvas=$('game'),cursor=pointers(gameCanvas)
let mouse=null,orbit=null,hover=null
function pickAt(x,y){
  let pick=null,closest=Infinity
  const check=(thing,h,r)=>{
    if(thing.hp===0||thing.time>0)return
    const a=view.place(thing.x,thing.z,h),edge=view.place(thing.x,thing.z,0)
    const size=Math.max(touch?30:16,Math.abs(edge.y-a.y)*r)
    const d=Math.hypot((a.x-x)*1.19,a.y-y)/size
    if(d<=1&&d<closest){closest=d;pick=thing}
  }
  for(const m of client.state.enemies)check(m,m.elite?1.12:.828,1.22)
  for(const n of client.state.nodes)check(n,.71,1.17)
  check(LAB,1,1)
  return pick
}
const contacts=new Map()
let pinch
const span=()=>{const [a,b]=contacts.values();return Math.hypot(a.x-b.x,a.y-b.y)}
gameCanvas.oncontextmenu=e=>e.preventDefault()
gameCanvas.onpointerdown=e=>{
  if(e.pointerType==='touch'){
    contacts.set(e.pointerId,{x:e.clientX,y:e.clientY})
    if(contacts.size>=2){
      mouse=null
      pinch={size:Math.max(span(),8),zoom:o.zoom}
      return
    }
  }
  if(e.button===2){
    mouse=null
    orbit={x:e.clientX,yaw:o.yaw}
    gameCanvas.setPointerCapture(e.pointerId)
  }else if(e.button===0)mouse=[e.clientX,e.clientY]
}
gameCanvas.onpointermove=e=>{
  if(contacts.has(e.pointerId))contacts.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(pinch&&contacts.size>=2)o.zoom=Math.max(.44,Math.min(1.75,pinch.zoom*span()/pinch.size))
  if(orbit)o.yaw=orbit.yaw-(e.clientX-orbit.x)*.008
  if(e.pointerType==='mouse')hover={x:e.clientX,y:e.clientY}
}
gameCanvas.onpointerleave=()=>{hover=null}
gameCanvas.onlostpointercapture=gameCanvas.onpointercancel=e=>{
  contacts.delete(e.pointerId)
  if(contacts.size<2)pinch=null
  orbit=null;mouse=null
}
gameCanvas.onpointerup=e=>{
  contacts.delete(e.pointerId)
  if(contacts.size<2)pinch=null
  if(orbit||e.button!==0){orbit=null;mouse=null;return}
  if(!mouse||!self())return
  const x=e.clientX,y=e.clientY
  if(Math.hypot(mouse[0]-x,mouse[1]-y)>20){mouse=null;return}
  mouse=null
  const point=view.unproject(x,y)
  const pick=pickAt(x,y)
  if(pick){
    if(pick===LAB){if(self().stone<catalog.quests[0].goal)$('quest').click();else send({cmd:'lab'})}
    else if(pick.hp)combat(0,pick.id)
    else send({cmd:'collect',id:pick.id})
  }else{
    send({cmd:'go',x:point.x,z:point.z})
    view.markerAt(point)
  }
}
$('game').onwheel=e=>{o.zoom=Math.max(.44,Math.min(1.75,o.zoom-Math.sign(e.deltaY)*Math.min(.11,Math.abs(e.deltaY)*.002)))}
const down=new Set(),moveKeys=['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','ShiftLeft','ShiftRight']
const pad=$('pad')
let stick=null,previous='',lastInput=0
function move(force=false){
  const key=(a,b)=>down.has(a)||down.has(b)?1:0
  const dx=stick?.x??key('KeyD','ArrowRight')-key('KeyA','ArrowLeft')
  const dz=stick?.z??key('KeyS','ArrowDown')-key('KeyW','ArrowUp')
  const run=stick?.run??!!key('ShiftLeft','ShiftRight')
  const x=dx*Math.cos(o.yaw)+dz*Math.sin(o.yaw)
  const z=dz*Math.cos(o.yaw)-dx*Math.sin(o.yaw)
  const data={cmd:'move',x,z,run},value=x||z?JSON.stringify(data):''
  if(value===previous&&(!value||performance.now()-lastInput<186))return
  if(!force&&stick&&performance.now()-lastInput<47)return
  previous=value
  lastInput=performance.now()
  send(data)
}
function stop(){
  down.clear()
  stick=null
  pad.firstElementChild.style.transform=''
  move(true)
}
function joystick(e){
  const rect=pad.getBoundingClientRect(),r=rect.width*.364
  const x=(e.clientX-rect.left-rect.width/2)/r,z=(e.clientY-rect.top-rect.height/2)/r
  const length=Math.hypot(x,z),a=Math.max(1,length)
  stick={x:x/a,z:z/a,run:length>.76}
  pad.firstElementChild.style.transform='translate('+x/a*r+'px,'+z/a*r+'px)'
  move()
}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);joystick(e)}
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))joystick(e)}
pad.onlostpointercapture=stop
addEventListener('blur',stop)
addEventListener('stopmovement',stop)
addEventListener('keydown',e=>{
  if(!self()||$('panel').open||e.ctrlKey||e.altKey||e.metaKey)return
  unlock()
  if(moveKeys.includes(e.code)){
    e.preventDefault()
    down.add(e.code);move()
    return
  }
  if(e.repeat)return
  const btn={KeyX:'sit',KeyB:'bag',KeyK:'skills',KeyM:'radar',KeyC:'profile',Enter:'chat',Escape:'settings',Space:'attack',Digit1:'pulse',Digit2:'heal',KeyF:'action'}[e.code]
  if(btn){e.preventDefault();$(btn).click()}
})
addEventListener('keyup',e=>{if(down.delete(e.code))move()})
const text=(id,value)=>{if($(id).textContent!==value)$(id).textContent=value}
let sat=false
function hud(p){
  if(!started){
    $('load').hidden=true
    $('hud').hidden=false
    $('tip').innerHTML=touch?'แตะพื้นเพื่อเดิน หรือใช้จอยซ้าย':'<kbd>W A S D</kbd> เดิน &nbsp; <kbd>Shift</kbd> วิ่ง &nbsp; · &nbsp; คลิกพื้นเพื่อไปที่จุดนั้น'
    started=true
    hintTime=performance.now()
  }
  if(lastMode!==client.mode){
    if(client.mode==='reconnecting')notice('กำลังเชื่อมต่อใหม่…')
    if(client.mode==='solo'&&location.protocol!=='file:')notice('โหมดเล่นคนเดียว')
    lastMode=client.mode
  }
  $('tip').style.opacity=p.walk>.25||p.sit||performance.now()-hintTime>17000?0:1
  text('playerName',p.name)
  text('jobName',jobs[p.job])
  const attackIcon=['slash','thrust'].includes(strike(p))?'blade':'fist'
  if($('attack').dataset.icon!==attackIcon){
    $('attack').querySelector('svg').outerHTML=icon(attackIcon)
    $('attack').dataset.icon=attackIcon
  }
  if((hover||orbit)&&!$('panel').open){
    const target=hover&&pickAt(hover.x,hover.y)
    cursor(orbit?'rotate':target?.hp?'enemy':target&&target!==LAB?'loot':'hand',performance.now())
  }else cursor('hand',0)
  text('lv','Lv. '+p.lv)
  text('hp',Math.ceil(p.hp)+' / '+maxHP(p.lv))
  text('xp',p.xp+' / '+XP(p.lv))
  document.querySelector('.health i').style.width=100*p.hp/maxHP(p.lv)+'%'
  document.querySelector('.exp i').style.width=100*p.xp/XP(p.lv)+'%'
  text('qtitle',catalog.quests[0].name)
  text('qcount',Math.min(p.stone,catalog.quests[0].goal)+'/'+catalog.quests[0].goal)
  text('qdesc',p.stone<catalog.quests[0].goal?catalog.quests[0].objective:'ส่งหินที่ศูนย์วิจัย')
  text('location',safe(p)?'Aurora Base':catalog.zones[zoneId(p)].name)
  $('location').dataset.zone=safe(p)?'base':'wild'
  $('sp').hidden=p.sp===0
  text('sp',String(p.sp))
  if(p.sit!==sat){
    sat=p.sit
    $('sit').setAttribute('aria-label',sat?'ออกจากเต็นท์':'กางเต็นท์พักฟื้น')
    $('sit').innerHTML=icon(sat?'stand':'sit')+'<kbd>X</kbd>'
  }
  action=chooseAction(p)
  $('action').hidden=!action
  if(action&&$('action').dataset.cmd!==action.cmd){
    $('action').dataset.cmd=action.cmd
    $('action').innerHTML='<kbd>F</kbd>'+action.text
  }
  buttons.forEach((id,i)=>{
    const el=$(id).querySelector('span'),cd=p.cd[i]
    el.style.background=cd>.02?'conic-gradient(#26385b96 '+cd/catalog.skills[i].cooldown*100+'%,transparent 0%)':'none'
    el.textContent=cd>.02&&i?Math.ceil(cd):''
  })
  $('respawn').hidden=!p.dead
  if(p.dead)text('respawn','กำลังกลับฐานใน '+Math.ceil(p.dead)+' วินาที')
  map($('minimap'),client.state,p,o.yaw)
  const mapRadius=$('minimap').offsetWidth*.48
  $('north').style.transform='translate('+Math.sin(o.yaw)*mapRadius+'px,'+(1-Math.cos(o.yaw))*mapRadius+'px)'
  menu.update()
}
function updateLabels(p){
  const seen=new Set()
  for(const [id,actor] of view.actors){
    const v=client.state.players.find(q=>q.id===id)
    if(!v||v.dead||!actor.group.visible)continue
    const {x,y,z}=actor.group.position
    label('p'+id,id===client.id?'mine':'other',v.name,x,y+(v.sit?3.03:2.89),z)
    seen.add('p'+id)
  }
  for(const m of client.state.enemies){
    if(!m.hp||dist(p,m)>(m.elite?8:5.4))continue
    const node=label('e'+m.id,m.elite?'enemy elite':'enemy',(m.elite?'★ Elite ':'')+catalog.monsters[m.type].name+'  Lv. '+m.level,m.x,2.07+m.elite*.69,m.z)
    if(!node.firstElementChild)node.appendChild(document.createElement('i'))
    node.style.setProperty('--pc',m.hp/m.max*100+'%')
    seen.add('e'+m.id)
  }
  for(const n of client.state.nodes){
    if(n.time||dist(p,n)>11)continue
    const node=label('n'+n.id,'stone','',n.x,1.48,n.z)
    if(!node.firstElementChild)node.innerHTML='<em>✦</em>'
    seen.add('n'+n.id)
  }
  for(const [key,item] of labels)if(typeof key==='string'&&!seen.has(key)){item.remove();labels.delete(key)}
}
let prev=performance.now(),uiTime=0
function frame(now){
  const dt=Math.min(.16,(now-prev)/1000)
  prev=now
  client.tick(dt)
  const p=self()
  if(p){
    move()
    view.draw(client.state,client.id,dt,$('avatar'),$('studio'))
    if(now-uiTime>=62||!started){
      hud(p)
      uiTime=now
    }
    updateLabels(p)
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
