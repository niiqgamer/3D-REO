import {createView} from './render.js'
import {damageLabel} from './damage-label.js'
import {defaultZoom,snapZoom,zoomStep} from './zoom.js'
import {applyIcons} from './icons.js'
import {connect,load} from './network.js'
import {dist,safe,LAB,portals} from './world.js'
import {pointers} from './pointers.js'
import {catalog,jobs,attackElement} from './catalog.js'
import {elements,elementScale} from './elements.js'
import {maxHP,XP} from './game.js'
import {map} from './map.js'
import {gearArt} from './gear-art.js'
import {dropSeconds,privateSeconds} from './ground.js'
import {shortcuts,fieldTools,hoverNames,currency} from './hud.js'
import {maxSP,skillXP,favored} from './field.js'
import {freePoints} from './stats.js'
import {panels,$} from './panels.js'
import {droidFace} from './droid-art.js'
import {droidStatus} from './droid-app.js'
import {wardrobe} from './wardrobe.js'

applyIcons()
const updateSky=fieldTools(),updateHint=hoverNames()
let view
try{
  view=createView($('game'))
}catch(e){
  $('load').textContent='เปิดฉาก 3D ไม่สำเร็จ โปรดใช้เบราว์เซอร์ที่รองรับ WebGL 2'
  throw e
}
const o=view.options
o.weather=load('weather',true)
o.quality=load('quality',o.quality)
view.resize()
const touch=matchMedia('(pointer:coarse)').matches||innerWidth<740
let audio
const soundPrefs={enabled:load('sound',true),volume:load('volume',1)}
function sound(hz,end=hz,duration=.137,vol=.063){
  if(!soundPrefs.enabled||!soundPrefs.volume||!audio)return
  vol*=soundPrefs.volume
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
const client=connect(event)
let dressing
const send=client.send
const self=()=>client.state?.players.find(p=>p.id===client.id)
const menu=panels(view,client,self,notice,sound,soundPrefs)
const bar=shortcuts(self,send,()=>menu.app())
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
  if(e.kind==='byte'&&client.wallet)client.wallet.bytes=e.total
  if(e.kind==='droidxp'){menu.line(e);return}
  if(e.kind==='droid'){
    menu.line(e)
    // Finds carry a tier and float above the dig spot. Other droid messages are notices.
    // Tier −1 is an empty cell, 0–4 ore and 5 a piece of gear.
    if(e.tier==null){notice(e.text);return}
    const empty=e.tier<0
    if(!empty)view.effect(e)
    const key=Symbol()
    const node=label(key,'gain droid'+(empty?' empty':e.tier>=3?' rare':''),(empty?'':'+ ')+(e.label??e.text),e.x,2.4,e.z)
    setTimeout(()=>{labels.delete(key);node.remove()},1400)
    if(e.tier>=3){
      notice(e.text)
      sound(740,1180,.18);setTimeout(()=>sound(1180,1480,.22),120)
    }
    return
  }
  if(['xp','skillxp','byte','level','loot','info'].includes(e.kind))menu.line(e)
  if(e.kind==='skillxp')return
  view.effect(e)
  if(e.kind==='defeat')return
  if(['xp','byte','damage','hurt','heal','immune'].includes(e.kind)){
    const key=Symbol()
    const node=label(key,'gain '+e.kind,e.text,e.x,e.kind==='damage'?1.82:e.kind==='xp'?3.63:e.kind==='byte'?3.2:3,e.z)
    if(e.kind==='damage'||e.kind==='hurt')damageLabel(node,e)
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
  if(p.dead||p.mining!=null)return null
  if(p.sit)return {cmd:'tentApp',text:'แต่งเต็นท์'}
  const gate=portals[p.area]
  if(dist(p,gate)<5)return {cmd:'go',x:gate.x,z:gate.z,text:'ไป '+catalog.maps[1-p.area].name}
  const n=client.state.nodes.find(n=>!n.time&&dist(n,p)<2.07)
  if(n)return {cmd:'collect',id:n.id,text:'เก็บตัวอย่าง'}
  if(dist(p,LAB)<2.37&&p.stone>=catalog.quests[0].goal)return {cmd:'lab',text:'ส่งตัวอย่าง'}
  return null
}
$('action').onclick=()=>{if(action?.cmd==='tentApp')menu.app(true);else if(action)send(action)}
function combat(i,id){
  if(!self()||self().dead)return
  send(i===2?{cmd:'heal'}:{cmd:'attack',id,skill:i})
  if(i!==2&&safe(self()))notice('กำลังเดินไปหาเป้าหมาย')
}
$('sit').onclick=()=>send({cmd:'sit'})
const gameCanvas=$('game'),cursor=pointers(gameCanvas)
let mouse=null,orbit=null,hover=null,lastRight=null
function pickAt(x,y){
  if(self()?.area)return null
  let pick=null,closest=Infinity
  const check=(thing,h,r)=>{
    if(thing.hp===0||thing.time>0)return
    const a=view.place(thing.x,thing.z,h),edge=view.place(thing.x,thing.z,0)
    const size=Math.max(touch?24:12,Math.abs(edge.y-a.y)*r)
    const d=Math.hypot((a.x-x)*1.19,a.y-y)/size
    if(d<=1&&d<closest){closest=d;pick=thing}
  }
  for(const m of client.state.enemies)check(m,m.elite?1.12:.828,1.22)
  for(const n of client.state.nodes)check(n,.71,1.17)
  check(LAB,1,.78)
  return pick
}
const contacts=new Map()
let zoomTimer
function showZoom(percent){
  o.zoomPercent=snapZoom(percent)
  const badge=$('zoomBadge')
  badge.textContent='ซูม '+o.zoomPercent+'%'
  badge.hidden=false
  clearTimeout(zoomTimer)
  zoomTimer=setTimeout(()=>badge.hidden=true,1200)
}
let pinch
const span=()=>{const [a,b]=contacts.values();return Math.hypot(a.x-b.x,a.y-b.y)}
gameCanvas.oncontextmenu=e=>e.preventDefault()
gameCanvas.onpointerdown=e=>{
  if(e.pointerType==='touch'){
    contacts.set(e.pointerId,{x:e.clientX,y:e.clientY})
    if(contacts.size>=2){
      mouse=null
      pinch={size:Math.max(span(),8),zoom:o.zoomPercent}
      return
    }
  }
  if(e.button===2){
    mouse=null
    orbit={x:e.clientX,y:e.clientY,yaw:o.yaw,moved:false}
    gameCanvas.setPointerCapture(e.pointerId)
  }else if(e.button===0&&self()){
    if(e.pointerType==='mouse'){
      mouse=null
      clickWorld(e.clientX,e.clientY)
    }else mouse=[e.clientX,e.clientY]
  }
}
gameCanvas.onpointermove=e=>{
  if(contacts.has(e.pointerId))contacts.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(pinch&&contacts.size>=2){
    const percent=pinch.zoom*span()/pinch.size
    if(Math.abs(percent-o.zoomPercent)>=zoomStep/2+2)showZoom(percent)
  }
  if(orbit){
    if(Math.hypot(e.clientX-orbit.x,e.clientY-orbit.y)>5)orbit.moved=true
    if(orbit.moved)o.yaw=orbit.yaw-(e.clientX-orbit.x)*.008
  }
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
  if(orbit||e.button!==0){
    const x=e.clientX,y=e.clientY
    if(orbit&&!orbit.moved&&e.button===2){
      if(self()?.sit&&view.onTent(client.id,x,y)){lastRight=null;menu.app(true)}
      else if(lastRight&&e.timeStamp-lastRight.at<420&&Math.hypot(x-lastRight.x,y-lastRight.y)<12){
        o.yaw=0;showZoom(defaultZoom);lastRight=null
      }else lastRight={x,y,at:e.timeStamp}
    }else lastRight=null
    orbit=null;mouse=null;return
  }
  if(!mouse||!self())return
  const x=e.clientX,y=e.clientY
  if(Math.hypot(mouse[0]-x,mouse[1]-y)>20){mouse=null;return}
  mouse=null
  clickWorld(x,y)
}
function clickWorld(x,y){
  if(down.size)stop()
  const gate=portals[self().area]
  const center=view.place(gate.x,gate.z,1.35)
  const base=view.place(gate.x,gate.z)
  const point=Math.hypot(center.x-x,center.y-y)<Math.abs(base.y-center.y)*1.2?gate:view.unproject(x,y)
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
gameCanvas.onwheel=e=>{
  if(e.deltaY)showZoom(o.zoomPercent-Math.sign(e.deltaY)*zoomStep)
}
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
  if(!self()||$('panel').open||e.target.closest('input,select,textarea')||e.ctrlKey||e.altKey||e.metaKey)return
  unlock()
  if(bar.press(e)){e.preventDefault();return}
  if(moveKeys.includes(e.code)){
    e.preventDefault()
    down.add(e.code);move()
    return
  }
  if(e.repeat)return
  if(e.code==='Space'){e.preventDefault();combat(0,self().selected??undefined);return}
  if(e.code==='Escape'&&!$('chatBox').hidden){$('chat').click();return}
  if(e.code==='KeyZ'){e.preventDefault();send({cmd:'pickup'});return}
  const btn={KeyX:'sit',KeyB:'bag',KeyV:'skills',KeyN:'quest',KeyM:'party',Comma:'guild',KeyC:'character',Enter:'chat',Escape:'settings',KeyF:'action'}[e.code]
  if(btn){e.preventDefault();$(btn).click()}
})
addEventListener('keyup',e=>{if(down.delete(e.code))move()})
const text=(id,value)=>{if($(id).textContent!==value)$(id).textContent=value}
let sat=false
function droidCard(p){
  const d=p.droid,card=$('droid')
  if(!d)return
  const state=p.dig?'dig':d.battery<=0?'empty':'follow'
  if(card.dataset.state!==state||card.dataset.shell!==d.shell||card.dataset.color!==String(d.color)||!$('droidFace').firstChild){
    card.dataset.state=state
    card.dataset.shell=d.shell
    card.dataset.color=d.color
    $('droidFace').innerHTML=droidFace(state==='dig',d.shell,d.color)
  }
  text('droidName',d.name)
  text('droidModel','Model Lv. '+d.model)
  text('droidBattery',Math.ceil(d.battery)+'%')
  text('droidStatus',droidStatus(p))
  card.querySelector('.battery i').style.width=d.battery+'%'
  card.classList.toggle('low',d.battery<=d.at)
  const hint='AI-Droid Setting • '+d.name+' • Model Lv. '+d.model+' • แบต '+Math.ceil(d.battery)+'% • '+droidStatus(p)
  if(card.dataset.hint!==hint){card.dataset.hint=hint;card.setAttribute('aria-label',hint)}
}
function hud(p){
  const narrow=touch||innerWidth<740
  if(!started){
    $('load').hidden=true
    $('hud').hidden=false
    started=true
    hintTime=performance.now()
  }
  if(lastMode!==client.mode){
    if(client.mode==='reconnecting')notice('กำลังเชื่อมต่อใหม่…')
    if(client.mode==='solo'&&location.protocol!=='file:')notice('โหมดเล่นคนเดียว')
    lastMode=client.mode
  }
  if($('tip').dataset.narrow!==String(narrow)){
    $('tip').dataset.narrow=narrow
    $('tip').innerHTML=narrow?'แตะพื้นเพื่อเดิน หรือใช้จอยซ้าย':'<kbd>W A S D</kbd> เดิน &nbsp; <kbd>Shift</kbd> วิ่ง &nbsp; · &nbsp; คลิกพื้นเพื่อไปที่จุดนั้น'
  }
  $('tip').style.opacity=p.walk>.25||p.sit||performance.now()-hintTime>17000?0:1
  text('playerName',p.name)
  text('jobName',jobs[p.job])
  bar.update(p)
  const target=hover&&!orbit&&!$('panel').open&&pickAt(hover.x,hover.y)
  updateHint(target?.item!=null?catalog.items[target.item].name:null)
  if((hover||orbit)&&!$('panel').open){
    cursor(orbit?'rotate':target?.hp?'enemy':target&&target!==LAB?'loot':'hand',performance.now())
  }else cursor('hand',0)
  text('cash',currency(client.wallet?.bytes))
  droidCard(p)
  text('lv','Base Lv. '+p.lv)
  text('skillLevel','Skill Lv. '+p.skillLevel)
  text('hp',Math.ceil(p.hp)+' / '+maxHP(p))
  text('energy',Math.floor(p.energy)+' / '+maxSP(p))
  text('buffs',[p.ward?'DEF +'+p.ward+' • '+Math.ceil(p.wardTime)+'s':'',p.boost?'ATK +'+p.boost+' • '+Math.ceil(p.boostTime)+'s':''].filter(Boolean).join('   '))
  $('buffs').hidden=!(p.ward||p.boost)
  for(const [id,n,max] of [['hp',p.hp,maxHP(p)],['energy',p.energy,maxSP(p)],['xp',p.xp,XP(p.lv)],['skillExp',p.skillExp,skillXP(p.skillLevel)]]){
    const pc=100*n/max,el=$(id)
    el.parentElement.querySelector('i').style.width=pc+'%'
    if(id==='xp'||id==='skillExp')text(id,pc.toFixed(2).padStart(5,'0')+'%')
    else el.parentElement.style.setProperty('--shade',Math.max(0,1-pc/65))
  }
  const sky=client.state.sky
  const m=client.state.enemies[p.selected]
  $('target').hidden=!m?.hp
  if(m?.hp){
    const spec=catalog.monsters[m.type]
    text('monsterName',(m.elite?'★ ':'')+spec.name+' • Lv. '+m.level)
    const element=elements[m.element]??elements.neutral,factor=elementScale(attackElement(p),m.element)
    text('monsterElement',element.name)
    $('monsterElement').style.setProperty('--element',element.color)
    text('matchup','ตีปกติ '+factor*100+'%')
    $('matchup').dataset.factor=factor
    text('monsterHP',m.hp+' / '+m.max)
    text('affinity',(spec.nocturnal?'☾':'☀')+(favored(spec,sky)?' ATK +10%':' ATK −10%'))
    $('target').querySelector('i').style.width=m.hp/m.max*100+'%'
  }
  updateSky(sky)
  $('quest').classList.toggle('ready',catalog.quests.some(q=>p[q.field]>=q.goal))
  text('location',catalog.maps[p.area].name)
  $('location').dataset.zone=safe(p)?'base':'wild'
  $('sp').hidden=p.sp===0
  text('sp',String(p.sp))
  const free=freePoints(p)
  $('statPoints').hidden=free<2
  text('statPoints',String(free))
  // Badges live in the collapsible shortcuts, so flag the toggle while it is closed.
  $('more').classList.toggle('alert',$('extra').hidden&&(free>=2||p.sp>0))
  if(p.sit!==sat){
    sat=p.sit
    $('sit').setAttribute('aria-label',sat?'ออกจากเต็นท์':'กางเต็นท์พักฟื้น')
    $('sit').setAttribute('aria-pressed',sat)
  }
  action=chooseAction(p)
  $('action').hidden=!action
  if(action&&$('action').dataset.label!==action.text){
    $('action').dataset.label=action.text
    const kbd=document.createElement('kbd')
    kbd.textContent='F'
    $('action').replaceChildren(kbd,action.text)
  }
  $('respawn').hidden=!p.dead
  if(p.dead)text('respawn','กำลังกลับฐานใน '+Math.ceil(p.dead)+' วินาที')
  map($('minimap'),client.state,p,o.yaw)
  const mapRadius=$('minimap').offsetWidth*.36
  $('north').style.transform='translate('+Math.sin(o.yaw)*mapRadius+'px,'+(-Math.cos(o.yaw))*mapRadius+'px)'
  menu.update()
}
function showPile(d,p,placed){
  const key='drop'+d.id
  const node=label(key,'pile','',d.x,.05,d.z)
  let button=node.firstElementChild
  if(!button){
    button=document.createElement('button')
    const item=d.items[0].item
    button.innerHTML='<small></small><span>'+gearArt(item)+'</span>'
    button.dataset.hint=catalog.items[item].name
    button.onclick=()=>{
      if(button.dataset.state==='locked')notice('สงวนสิทธิ์ให้ผู้ทำดาเมจสูงสุด • '+button.firstChild.textContent)
      else send({cmd:'pickup',id:d.id})
    }
    node.appendChild(button)
  }
  // Move just the clickable marker when the hero or another pile obscures it.
  const pt=view.place(d.x,d.z,.05)
  let x=pt.x,y=pt.y
  // Use a second row if a small viewport cannot fit every drop side by side.
  for(const dy of [0,60,-60,120,-120]){
    const row=placed.filter(box=>pt.y+dy>=box.top&&pt.y+dy<=box.bottom)
    const free=v=>row.every(box=>Math.abs(v-box.x)>=box.gap)
    if(free(pt.x)){y=pt.y+dy;break}
    const sides=row.flatMap(box=>[box.x-box.gap-1,box.x+box.gap+1])
    const next=sides.filter(v=>v>=42&&v<=innerWidth-42&&free(v))
      .sort((a,b)=>Math.abs(a-pt.x)-Math.abs(b-pt.x))[0]
    if(next!==undefined){x=next;y=pt.y+dy;break}
  }
  placed.push({x,top:y-58,bottom:y+58,gap:82})
  node.style.translate=Math.round(x-pt.x)+'px '+Math.round(y-pt.y)+'px'
  const state=d.owner==null?'public':d.owner===p.id?'mine':'locked'
  if(button.dataset.state!==state||button.dataset.seconds!==String(d.seconds)){
    button.dataset.state=state
    button.dataset.seconds=d.seconds
    const seconds=state==='public'?d.seconds:d.seconds-dropSeconds+privateSeconds
    const status=state==='locked'?'รอ':state==='mine'?'ของเรา':'ทุกคน'
    button.firstChild.textContent=status+' · '+seconds+' วิ'
    button.setAttribute('aria-label',button.dataset.hint+' • '+status+' '+seconds+' วินาที')
  }
  return key
}
function updateLabels(p){
  const seen=new Set()
  $('gather').hidden=p.mining==null
  if(p.mining!=null){
    const node=client.state.nodes[p.mining]
    $('gatherBar').value=1-p.action/node.duration
    text('gatherTime',(Math.ceil(p.action*10)/10).toFixed(1)+' วิ')
  }
  if(!p.area&&client.state.ground?.length){
    const {x,y,z}=view.actors.get(p.id).group.position
    const feet=view.place(x,z,y),top=view.place(x,z,y+2.65).y
    const placed=[{x:feet.x,top,bottom:feet.y+52,gap:Math.min(79,38+(feet.y-top)*.2)}]
    for(const d of client.state.ground)if(dist(p,d)<16)seen.add(showPile(d,p,placed))
  }
  const gate=portals[p.area]
  if(dist(p,gate)<12&&dist(p,gate)>5){
    label('gate','portal','✦ '+catalog.maps[1-p.area].name,gate.x,3.23,gate.z)
    seen.add('gate')
  }
  const tags=[]
  for(const owner of client.state.players){
    const bot=view.companions.get(owner.id)?.group
    if(!bot?.visible)continue
    const {x,y,z}=bot.position
    const key='bot:'+owner.id
    const compact=owner.name.length+owner.droid.name.length>16
    const title=owner.name+"'s"+(compact?'\n':' ')+owner.droid.name
    const tag=label(key,'companion'+(owner.id===client.id?' local':''),title,x,y+.72,z)
    // Stack nearby names on screen even when several droids mine the same cell.
    const point=view.place(x,z,y+.72)
    const height=compact?33:19
    let bottom=point.y
    for(const other of tags){
      if(Math.abs(point.x-other.x)<132&&bottom>other.top&&bottom-height<other.bottom)bottom=other.top
    }
    tag.style.translate='0 '+Math.round(bottom-point.y)+'px'
    tags.push({x:point.x,top:bottom-height,bottom})
    tags.sort((a,b)=>b.bottom-a.bottom)
    seen.add(key)
  }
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
    if(!node.firstElementChild){
      node.appendChild(document.createElement('i'))
      node.style.setProperty('--element',(elements[m.element]??elements.neutral).color)
    }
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
  const dt=Math.max(0,Math.min(.16,(now-prev)/1000))
  prev=now
  client.tick(dt)
  const p=self()
  if(!started&&!p&&client.preview){
    dressing??=wardrobe(view,client)
    dressing(dt)
  }
  if(p){
    if(dressing){
      $('wardrobe').remove()
      dressing=null
    }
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
