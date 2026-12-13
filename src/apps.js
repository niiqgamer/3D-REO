import {catalog} from './catalog.js'
import {tabletHands,elementTag} from './gear-art.js'
import {icon} from './icons.js'
import {modes,tentColors,candidates,recoveryKeys,autoSettings} from './field.js'
import {art,title} from './hud.js'
import {load} from './network.js'

const $=id=>document.getElementById(id)
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const toggle=(key,name,on)=>`<button class="toggle" data-toggle="${key}" aria-pressed="${on}">${name}<b>${on?'ON':'OFF'}</b></button>`
const pick=(key,id)=>`<button class="pick" data-pick="${key}">${id==null?'＋ ลงทะเบียน':art(id)+escape(title(id))}</button>`

export function openApp(tent,client,self,show,close){
  const tabs=tent?['สีเต็นท์','ของตกแต่ง','อัปเกรด']:['Basic Setup','Monster Target','Recovery','VIP']
  const name=tent?'My Tent':'Auto Setting'
  const cfg=autoSettings(self().config)
  show('tablet',name,`
    ${tabletHands}
    <div class="case"><div class="screen app">
      <header><h2>${icon(tent?'sit':'settings')}${name}</h2>
      <nav>${tabs.map((t,i)=>`<button data-page="${i}">${t}</button>`).join('')}</nav>
      <button id="sleep" aria-label="ปิดแท็บเล็ต">${icon('close')}</button></header>
      <section id="appPage"></section>
      <section id="register" hidden></section>
    </div></div>`)
  $('panel').dataset.theme=load('tabletTheme',0)
  $('sleep').onclick=close
  client.send({cmd:'tablet',open:true})
  let page=0,color=self().tent
  const pane=$('appPage'),picker=$('register')
  const save=()=>{client.send({cmd:'config',config:cfg});draw()}
  function choose(key){
    const [group,pos]=key.split('-')
    const options=candidates(group)
    picker.hidden=false
    picker.innerHTML=`<div><div class="row"><h3>ลงทะเบียน</h3><button aria-label="ปิด">${icon('close')}</button></div>
      ${options.map(id=>`<button class="pick" data-id="${id}">${art(id)}${escape(title(id))}${id>=17?' × '+self().stock[id]:''}</button>`).join('')}
      <button class="sub" data-id="">ล้างช่อง</button></div>`
    picker.onclick=e=>{
      const el=e.target.closest('button')
      if(!el&&e.target!==picker)return
      picker.hidden=true
      if(!el?.hasAttribute('data-id'))return
      const id=el.dataset.id===''?null:+el.dataset.id
      if(pos===undefined)cfg.recovery[group].id=id
      else cfg[group][+pos]=id
      save()
    }
  }
  function tentPage(){
    if(page)return `<div class="preview"><h3>${tabs[page]}</h3><p>ตัวอย่าง • ยังไม่เปิดใช้งาน</p>
      <div class="row">${(page===1?['โคมไฟ','พรม','ธงประจำทีม']:['เตียงพัก','เครื่องผลิต SP','พื้นที่เก็บของ']).map(t=>'<button disabled class="sub">'+t+'</button>').join('')}</div></div>`
    return `<div class="preview"><div class="tentView" style="--fabric:${color?tentColors[color]:'#ffe3be'}">${icon('sit')}</div>
      <h3>สีผ้าเต็นท์</h3><p>เลือกสีแล้วบันทึกให้อัตโนมัติ</p>
      <div class="colors">${tentColors.map((c,i)=>`<button data-color="${i}" aria-label="สีเต็นท์ ${i+1}" style="background:${i?c:'#ffe3be'}" aria-pressed="${color===i}"></button>`).join('')}</div></div>`
  }
  function basic(){
    const row=(key,label)=>`<section><h3>${label}</h3><div class="registerRow">${cfg[key].map((id,i)=>`<button class="slot" data-pick="${key}-${i}" data-hint="${id===null?label+' '+(i+1):escape(title(id))}" aria-label="${id===null?label+' '+(i+1):escape(title(id))}"><kbd>${i+1}</kbd>${id===null?'＋':art(id)}</button>`).join('')}</div></section>`
    return `<div class="row"><h3>รูปแบบการต่อสู้</h3><button class="main" id="mode">${modes[cfg.mode]} ↻</button></div>
    ${toggle('pickup','เก็บของอัตโนมัติ',cfg.pickup)}
    ${row('active','Active Skills')}${row('buff','Buff Skills')}${row('item','Item Buff')}
    <p>แตะช่องเพื่อลงทะเบียน • วนจากซ้ายไปขวา ข้ามช่องที่ยังติดคูลดาวน์ และต่อบัฟเมื่อหมดเวลา</p>`
  }
  function targets(){
    const types=new Set(client.state.enemies.map(m=>m.type))
    const list=self().area?[]:catalog.monsters.filter(m=>types.has(m.id))
    return `<div class="choices">${['สู้มอนทุกตัวในแมพ','เลือกมอนเพื่อสู้'].map((t,i)=>`<button data-all="${1-i}" aria-pressed="${cfg.all===!i}">${t}</button>`).join('')}</div>
      ${toggle('counter','สู้กลับเมื่อโดนตี',cfg.counter)}
      <h3>${escape(catalog.maps[self().area].name)}</h3>
      <div class="mobList">${list.map(m=>`<button data-type="${m.id}" aria-pressed="${cfg.all||cfg.targets.includes(m.id)}"><span>${m.elite?'★ ':''}${escape(m.name)} <small>Lv. ${m.level} ${m.nocturnal?'☾':'☀'}</small></span>${elementTag(m.element)}</button>`).join('')||'ไม่มีมอนสเตอร์ในเมือง'}</div>`
  }
  function recovery(){
    return recoveryKeys.map((k,i)=>{
      const {id,at}=cfg.recovery[k]
      return `${i%2?'':'<h3>'+(i?'SP':'HP')+'</h3>'}<div class="recover"><b>${i%2?'ไอเท็ม':'สกิล'}</b>${pick(k,id)}
      <input type="range" data-at="${k}" min="1" max="100" value="${at}" aria-label="${k}"><output>≤ ${at}%</output></div>`
    }).join('')
  }
  function vip(){
    const vault=Object.entries(self().vault)
    return `${toggle('idle','Offline Idle',cfg.idle)}
      <p>เปิดแล้วปิดเกมได้เลย คำนวณผล Auto สูงสุด 6 ชั่วโมงเมื่อกลับเข้าเกม</p>
      ${toggle('storage','Auto storage',cfg.storage)}
      <p>ส่งของที่เก็บจากพื้นเข้าคลัง หากต้องการให้ Auto เดินเก็บ ให้เปิดเก็บของอัตโนมัติใน Basic Setup</p>
      <h3>คลังระยะไกล</h3><div class="mobList">${vault.map(([id,n])=>`<button data-withdraw="${id}">ถอน ${escape(catalog.items[id].name)} × ${n}</button>`).join('')||'ยังไม่มีไอเท็ม'}</div>`
  }
  function draw(){
    document.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.page===page))
    pane.innerHTML=tent?tentPage():[basic,targets,recovery,vip][page]()
  }
  for(const b of document.querySelectorAll('[data-page]'))b.onclick=()=>{page=+b.dataset.page;pane.scrollTop=0;draw()}
  pane.onclick=e=>{
    const b=e.target.closest('button')
    if(!b)return
    const d=b.dataset
    if(d.color!==undefined){
      color=+d.color
      client.send({cmd:'tent',id:color});draw();return
    }
    if(d.withdraw!==undefined){
      client.send({cmd:'withdraw',id:+d.withdraw})
      b.disabled=true
      return
    }
    if(d.pick)return choose(d.pick)
    if(d.toggle)cfg[d.toggle]=!cfg[d.toggle]
    else if(d.all!==undefined)cfg.all=!!+d.all
    else if(d.type!==undefined){
      const id=+d.type
      if(cfg.all){cfg.all=false;cfg.targets=[id]}
      else if(cfg.targets.includes(id))cfg.targets=cfg.targets.filter(i=>i!==id)
      else cfg.targets.push(id)
    }else if(b.id==='mode')cfg.mode=(cfg.mode+1)%3
    else return
    save()
  }
  pane.oninput=e=>{
    if(!e.target.dataset.at)return
    const at=+e.target.value
    cfg.recovery[e.target.dataset.at].at=at
    e.target.nextElementSibling.textContent='≤ '+at+'%'
  }
  pane.onchange=()=>client.send({cmd:'config',config:cfg})
  draw()
  let last=JSON.stringify(self().vault)
  return ()=>{
    if(page!==3)return
    const next=JSON.stringify(self().vault)
    if(next!==last){last=next;draw()}
  }
}
