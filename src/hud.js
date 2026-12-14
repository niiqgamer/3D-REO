import {catalog} from './catalog.js'
import {load,store} from './network.js'
import {gearArt,skillArt} from './gear-art.js'
import {hudIcon} from './icons.js'
import {tonics} from './field.js'

const $=id=>document.getElementById(id)
const rows=['1234567890','QWERTYUIOP[',"ASDFGHJKL;'"]
const code=k=>({'[':'BracketLeft',';':'Semicolon',"'":'Quote'}[k]??(/\d/.test(k)?'Digit':'Key')+k)
export const art=id=>id>=17?gearArt(id):skillArt(id)
export const title=id=>(id>=17?catalog.items:catalog.skills)[id].name
export function shortcuts(self,send,openAuto){
  const slots=load('bindings',{'1':1,'2':2,'3':0,'4':5,'5':3,'6':4,'7':17,'8':18,'9':19})
  let count=load('rows',1)
  const keys=$('keys'),popup=$('assign')
  const buttons=new Map()
  function cast(k){
    const id=slots[k],p=self()
    if(id==null||!p)return false
    if(id>=17||['hp','sp','buff'].includes(catalog.skills[id].role))send({cmd:'use',id,item:id>=17})
    else send({cmd:'attack',id:p.selected??undefined,skill:id})
    return true
  }
  function assign(k){
    popup.hidden=false
    popup.replaceChildren()
    const head=document.createElement('strong')
    head.textContent='เลือกคำสั่ง • '+k
    popup.append(head)
    for(const id of [...catalog.skills.map(s=>s.id),...tonics,null]){
      const button=document.createElement('button')
      if(id!==null)button.innerHTML=art(id)
      button.append(id===null?'ล้างช่อง':title(id))
      button.onclick=()=>{
        slots[k]=id
        store('bindings',slots)
        popup.hidden=true
        draw()
      }
      popup.append(button)
    }
  }
  function draw(){
    keys.replaceChildren()
    buttons.clear()
    for(const row of rows.slice(0,count).reverse()){
      for(const k of row){
        const id=slots[k],b=document.createElement('button')
        b.className='slot'
        b.dataset.key=k
        b.dataset.hint=id==null?'ลงทะเบียน • '+k:title(id)
        b.setAttribute('aria-label',b.dataset.hint+' • '+k+' • คลิกขวาเพื่อเปลี่ยน')
        b.innerHTML='<kbd>'+k+'</kbd>'+(id==null?'＋':art(id))+'<span class="cool"></span><small></small>'
        b.onclick=()=>{if(!cast(k))assign(k)}
        b.oncontextmenu=e=>{e.preventDefault();assign(k)}
        buttons.set(code(k),b)
        keys.append(b)
      }
    }
    const b=document.createElement('button')
    b.id='rows'
    b.innerHTML='TAB<br>'+(count===3?'ALL':count+'/3')
    b.onclick=()=>{count=count%3+1;store('rows',count);draw()}
    keys.append(b)
    document.documentElement.style.setProperty('--rows',count)
  }
  draw()
  addEventListener('pointerdown',e=>{if(!popup.contains(e.target))popup.hidden=true})
  $('autoPrefs').onclick=openAuto
  $('auto').onclick=()=>send({cmd:'auto',on:!self().running})
  function update(p){
    $('auto').setAttribute('aria-pressed',p.running)
    for(const b of buttons.values()){
      const id=slots[b.dataset.key]
      if(id==null)continue
      const left=id>=17?p.itemCD[id]:p.cd[id]
      const text=left>.02?String(Math.ceil(left)):''
      const overlay=b.querySelector('.cool')
      if(overlay.textContent!==text)overlay.textContent=text
      b.classList.toggle('empty',id>=17?!p.stock[id]:p.energy<catalog.skills[id].cost)
      if(id>=17)b.lastElementChild.textContent=p.stock[id]
    }
  }
  function press(e){
    const button=buttons.get(e.code)
    if(!button||slots[button.dataset.key]==null)return false
    if(!e.repeat)button.click()
    return true
  }
  return {update,press}
}

const channels={world:'โลก',area:'พื้นที่',party:'ปาร์ตี้',guild:'กิล',log:'แจ้งเตือน'}
const global={announcement:'ประกาศ',system:'ระบบ',gm:'GM'}
export function chatDock(client,self,notice){
  const log=[],messages=$('messages'),box=$('chatBox'),input=$('message')
  let tab='area',signature=''
  function refresh(){
    messages.replaceChildren()
    for(const e of log){
      if(!global[e.channel]&&e.channel!==tab)continue
      if(e.channel==='area'&&e.area!==self()?.area)continue
      const div=document.createElement('div'),b=document.createElement('b')
      b.textContent=global[e.channel]??e.name??''
      div.append(b,(b.textContent?'  ':'')+e.text)
      div.className=e.channel
      messages.append(div)
    }
    if(!messages.childElementCount)messages.textContent=tab==='log'?'EXP และไอเท็มที่ได้รับจะแสดงที่นี่':client.mode==='solo'?'โหมดเล่นคนเดียว':'ยังไม่มีข้อความ'
    messages.scrollTop=messages.scrollHeight
  }
  function render(){
    const p=self()
    if(!p)return
    const tabs=Object.keys(channels).filter(k=>!['party','guild'].includes(k)||p[k])
    if(!tabs.includes(tab))tab='area'
    $('channels').replaceChildren()
    for(const k of tabs){
      const b=document.createElement('button')
      b.textContent=channels[k]
      b.dataset.channel=k
      b.setAttribute('aria-pressed',k===tab)
      b.onclick=()=>{tab=k;render();if(tab!=='log')input.focus()}
      $('channels').append(b)
    }
    $('sendChat').hidden=tab==='log'
    refresh()
    update()
  }
  function update(){
    if(box.hidden||!self())return
    const p=self(),sig=[p.party,p.guild,p.area].join(':')
    if(signature!==sig){signature=sig;render();return}
    const left=tab==='world'?Math.max(0,Math.ceil((p.worldUntil-Date.now())/1000)):0
    input.disabled=$('sendChat').lastElementChild.disabled=!!left
    input.placeholder=left?'ตะโกนได้อีก '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):tab==='world'?'ตะโกนทั่วโลก • ทุก 5 นาที':'พิมพ์ข้อความ…'
  }
  $('chat').onclick=()=>{
    box.hidden=!box.hidden
    $('chat').setAttribute('aria-expanded',!box.hidden)
    $('chat').classList.remove('unread')
    if(!box.hidden){
      dispatchEvent(new Event('stopmovement'))
      render()
      if(tab!=='log')input.focus()
    }else input.blur()
  }
  input.onkeydown=e=>{
    if(e.key==='Escape')$('chat').click()
    e.stopPropagation()
  }
  $('sendChat').onsubmit=e=>{
    e.preventDefault()
    const text=input.value.trim()
    if(text)client.send({cmd:'say',channel:tab,text})
    input.value=''
  }
  function line(e){
    if(e.kind!=='chat')e={channel:e.kind==='info'?'system':'log',text:e.text}
    log.push(e)
    if(log.length>240)log.shift()
    if(box.hidden&&e.channel!=='log')$('chat').classList.add('unread')
    if(global[e.channel]&&e.kind==='chat')notice(global[e.channel]+' • '+e.text)
    if(!box.hidden)refresh()
  }
  function openGroup(group){
    if(!self()?.[group]){
      notice(group==='party'?'ยังไม่ได้เข้าร่วมปาร์ตี้':'ยังไม่ได้เข้าร่วมกิลด์')
      return
    }
    tab=group
    if(box.hidden)$('chat').click()
    else{render();input.focus()}
  }
  return {line,update,openGroup}
}

const weatherNames={rain:'ฝนเบา',wind:'ลมแรง',snow:'หิมะ',clear:'โปร่ง'}
export const currency=n=>(n??0).toLocaleString('en-US')

export function fieldTools(){
  const more=$('more'),extra=$('extra')
  function expand(open){
    more.setAttribute('aria-expanded',open)
    more.setAttribute('aria-label',more.dataset.hint=open?'ซ่อนทางลัด':'แสดงทางลัด')
    more.innerHTML=hudIcon(open?'hide':'show')
    extra.hidden=!open
  }
  more.onclick=()=>{
    expand(extra.hidden)
    store('shortcutsOpen',!extra.hidden)
  }
  expand(load('shortcutsOpen',false))
  document.querySelectorAll('[data-art]').forEach(b=>b.insertAdjacentHTML('afterbegin',hudIcon(b.dataset.art)))
  const orbit=$('orbitIcon'),weather=$('weatherIcon')
  function setSymbol(el,key,name){
    if(el.dataset.kind===key)return
    el.dataset.kind=key
    el.innerHTML=hudIcon(key)
    el.dataset.hint=name
  }
  let lastPhase,turns=0,previous
  return sky=>{
    if(sky.remaining===previous?.remaining&&sky.night===previous.night&&sky.weather===previous.weather)return
    previous=sky
    const phase=sky.night?'กลางคืน':'กลางวัน'
    setSymbol(orbit,sky.night?'moon':'sun',phase)
    setSymbol(weather,sky.weather,weatherNames[sky.weather])
    if(lastPhase&&lastPhase!==phase)turns++
    lastPhase=phase
    const angle=360*(turns+1-sky.remaining/1800)-90
    orbit.style.transform='rotate('+angle+'deg) translateY(calc(-1 * var(--radius))) rotate('+(-angle)+'deg)'
    $('radar').setAttribute('aria-label','แผนที่ • '+phase+' • '+weatherNames[sky.weather])
  }
}

// Popovers stay above both the world HUD and a modal tablet without stealing clicks.
export function hoverNames(){
  const tip=$('hoverName')
  let pointer,active
  const clear=()=>{
    if(active)tip.hidePopover()
    active=pointer=null
  }
  addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse'&&!e.buttons)pointer={x:e.clientX,y:e.clientY}
    else clear()
  })
  addEventListener('pointerdown',clear)
  addEventListener('blur',clear)
  document.addEventListener('pointerleave',clear)
  return ore=>{
    if(!pointer)return
    const {x,y}=pointer
    const el=document.elementFromPoint(x,y)
    const hovered=el?.closest('[data-hint],[data-art]')
    const name=hovered?.dataset.hint??hovered?.getAttribute('aria-label')??(el===$('game')?ore:null)
    if(!name){
      if(active)tip.hidePopover()
      active=null
      return
    }
    if(active!==name){
      tip.textContent=name
      if(!active)tip.showPopover()
      active=name
    }
    tip.style.left=Math.max(5,Math.min(innerWidth-tip.offsetWidth-5,x+14))+'px'
    tip.style.top=(y>tip.offsetHeight+20?y-tip.offsetHeight-12:y+19)+'px'
  }
}
