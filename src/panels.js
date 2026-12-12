import {tablet} from './tablet.js'
import {outfits,skins,hairs} from './avatar.js'
import {cuts,faces} from './cuts.js'
import {jobs,catalog} from './catalog.js'
import {dist} from './world.js'
import {map} from './map.js'
import {icon} from './icons.js'
import {load,store} from './network.js'

export const $=id=>document.getElementById(id)
export const buttons=['attack','pulse','heal']
export function panels(view,client,self,notice,sound){
  const dialog=$('panel'),body=$('body'),o=view.options,log=[]
  const send=client.send
  let current=''
  function close(){
    if(current!=='tablet'||matchMedia('(prefers-reduced-motion: reduce)').matches)return dialog.close()
    if(dialog.classList.contains('lowering'))return
    dialog.classList.add('lowering')
    Promise.allSettled(dialog.getAnimations().map(a=>a.finished)).then(()=>dialog.close())
  }
  dialog.oncancel=e=>{e.preventDefault();close()}
  function show(name,title,html){
    body.onpointerdown=body.onpointermove=body.onpointerup=body.onpointercancel=body.onlostpointercapture=null
    current=name
    dialog.className=name
    dialog.querySelector('h2').textContent=title
    body.innerHTML=html
    if(!dialog.open)dialog.showModal()
    window.dispatchEvent(new Event('stopmovement'))
  }
  $('close').onclick=close
  dialog.onclose=()=>{
    if(current==='tablet')send({cmd:'tablet',open:false})
    o.studio=false
    current=''
    body.innerHTML=''
  }
  dialog.onclick=e=>{
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
  }
  function navigate(){
    const p=self()
    if(p.stone>=catalog.quests[0].goal)send({cmd:'lab'})
    else{
      const nearest=client.state.nodes.filter(n=>n.time<=0).sort((a,b)=>dist(a,p)-dist(b,p))[0]
      if(nearest)send({cmd:'collect',id:nearest.id})
      else notice('ตัวอย่างกำลังก่อตัวอีกครั้ง')
    }
    close()
  }
  const device=tablet({view,client,self,close,navigate})
  function openDevice(tab){
    show('tablet','My Tablet','')
    device.open(tab)
  }
  const custom=()=>openDevice(0),bag=custom,quest=()=>openDevice(2),skills=()=>openDevice(3)
  function openMap(){
    show('mapPanel','แผนที่ดาว Rara',`
      <canvas id="largeMap" width="760" height="880"></canvas>
      <p>แตะบนแผนที่เพื่อเดินไปยังจุดนั้น จุดสีแดงคือสิ่งมีชีวิต ดาวสีทองคือ Elite ผลึกสีฟ้าคือตัวอย่างหิน</p>
      <button class="main" id="home">เดินกลับ Aurora Base</button>`)
    $('home').onclick=()=>{send({cmd:'home'});close()}
    $('largeMap').onclick=e=>{
      const r=e.target.getBoundingClientRect()
      const size=Math.min(r.width/760,r.height/880)*10
      const x=(e.clientX-r.left-r.width/2)/size,z=(e.clientY-r.top-r.height/2)/size-13
      send({cmd:'go',x,z})
      view.markerAt({x,z})
      close()
    }
  }
  function style(){
    const p=self()
    const colors=(key,list)=>list.map((c,i)=>`<button class="swatch ${p[key]===i?'current':''}" data-field="${key}" data-choice="${i}" style="background:${c}" aria-label="${key} ${i+1}"></button>`).join('')
    $('appearance').innerHTML=`<div class="col">
      <div class="row"><input id="name" maxlength="14" aria-label="ชื่อผู้เล่น"><button id="rename" class="main">ตั้งชื่อ</button></div>
      <div class="line">ชุดสำรวจ<div class="row">${colors('suit',outfits.map(c=>c[0]))}</div></div>
      <div class="line">สีผม<div class="row">${colors('hairId',hairs.map(c=>c[1]))}</div></div>
      <div class="line">สีผิว<div class="row">${colors('skin',skins)}</div></div>
      ${[['haircut','ทรงผม',cuts],['faceId','ใบหน้า',faces],['job','อาชีพ',jobs]].map(([key,label,options])=>`<div class="line picker"><label for="${key}">${label}</label><div>
        <button aria-label="${label}ก่อนหน้า" data-step="-1">${icon("back")}</button>
        <select id="${key}">${options.map((name,i)=>'<option value="'+i+'" '+(i===p[key]?'selected':'')+'>'+(key==='job'?'':String(i+1).padStart(2,'0')+' · ')+name+'</option>').join('')}</select>
        <button aria-label="${label}ถัดไป" data-step="1">${icon("next")}</button></div></div>`).join('')}
      <button class="main hot" id="done">กลับสู่เกม</button></div>`
    for(const key of ['haircut','faceId','job']){
      const sel=$(key)
      sel.onchange=()=>send(key==='job'?{cmd:key,id:+sel.value}:{cmd:'look',[key]:+sel.value})
      for(const button of sel.parentNode.querySelectorAll('button'))button.onclick=()=>{
        sel.selectedIndex=(sel.selectedIndex+ +button.dataset.step+sel.length)%sel.length
        sel.onchange()
      }
    }
    $('name').value=p.name
    $('rename').onclick=()=>{
      const name=$('name').value.trim()
      if(/^[\p{L}\p{M}0-9_]{2,14}$/u.test(name)){
        send({cmd:'look',name})
        $('rename').textContent='บันทึกแล้ว'
      }else{
        $('name').setCustomValidity('ใช้ตัวอักษร ตัวเลข หรือ _ จำนวน 2 ถึง 14 ตัว')
        $('name').reportValidity()
      }
    }
    $('name').oninput=()=>{$('name').setCustomValidity('');$('rename').textContent='ตั้งชื่อ'}
    $('done').onclick=close
    document.querySelectorAll('.swatch').forEach(btn=>btn.onclick=()=>{
      const {field,choice}=btn.dataset
      send({cmd:'look',[field]:Number(choice)})
      btn.parentElement.querySelector('.current')?.classList.remove('current')
      btn.classList.add('current')
    })
  }
  function settings(){
    const themes=['ม่วงลาเวนเดอร์','ฟ้าทะเล','เขียวมิ้นต์','ชมพูกุหลาบ','ส้มอำพัน','กรมท่า','ม่วงลายจุด','เขียวลายทาง']
    show('prefs','ตั้งค่าและวิธีเล่น',`
      <div class="line"><b>คุณภาพภาพ</b><select id="quality"><option value="high">ละเอียด</option><option value="low">ประหยัดพลังงาน</option></select></div>
      <div class="line"><b>ระยะกล้อง</b><button class="sub" id="minus" aria-label="ซูมออก"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16"/></svg></button><b id="zoom"></b><button class="sub" id="plus" aria-label="ซูมเข้า"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16M12 4v16"/></svg></button></div>
      <div class="line"><b>มุมกล้อง</b><button class="sub" id="leftTurn" aria-label="หมุนซ้าย">${icon("rotate")}</button><button class="sub" id="reset">รีเซ็ต</button><button class="sub" id="rightTurn" aria-label="หมุนขวา">${icon("rotate")}</button></div>
      <details><summary>Styles · แต่งตัวละคร</summary><div id="appearance"></div></details>
      <details><summary>สี My Tablet</summary><div class="themes">${themes.map((name,i)=>`<button data-theme="${i}" aria-pressed="${load('tabletTheme',0)===i}">${name}</button>`).join('')}</div></details>
      <p>กด WASD หรือปุ่มลูกศรเพื่อเดิน กด Shift ค้างเพื่อวิ่ง บนมือถือใช้จอยทางซ้าย หรือแตะพื้นเพื่อวิ่งอัตโนมัติ</p>
      <p>แตะสิ่งมีชีวิตหรือกด Space เพื่อโจมตีต่อเนื่อง เดินเพื่อยกเลิก กด 1 ใช้ Nova Pulse และ 2 ฟื้นพลัง กด X เพื่อกางหรือเก็บเต็นท์ คลิกขวาค้างแล้วลากเพื่อหมุนกล้อง ซูมด้วยล้อเมาส์หรือใช้สองนิ้วบนจอสัมผัส</p>
      <p>แตะภารกิจเพื่อเดินไปเก็บหินหรือส่งวิจัย แตะรูปผู้เล่นหรือกด C เพื่อเปิดแท็บเล็ตและจัดอุปกรณ์</p>
      <div class="row"><b>Rara Earth Online</b><small id="online"></small></div>`)
    style()
    let pan
    body.onpointerdown=e=>{
      if(e.pointerType!=='mouse'||e.button||e.target.closest('input,select'))return
      pan={y:e.clientY,top:dialog.scrollTop}
      e.target.setPointerCapture(e.pointerId)
    }
    body.onpointermove=e=>{
      if(!pan||Math.abs(e.clientY-pan.y)<6)return
      body.setPointerCapture(e.pointerId)
      dialog.scrollTop=pan.top+pan.y-e.clientY
    }
    body.onpointercancel=body.onpointerup=()=>{pan=null}
    for(const b of body.querySelectorAll('[data-theme]'))b.onclick=()=>{
      store('tabletTheme',+b.dataset.theme)
      for(const el of b.parentElement.children)el.setAttribute('aria-pressed',el===b)
    }
    $('quality').value=o.quality
    $('quality').onchange=e=>{o.quality=e.target.value;view.resize();store('quality',o.quality)}
    $('leftTurn').onclick=()=>o.yaw-=Math.PI/4
    $('rightTurn').onclick=()=>o.yaw+=Math.PI/4
    $('reset').onclick=()=>{o.zoom=1;o.yaw=0}
    $('minus').onclick=()=>o.zoom=Math.max(.44,o.zoom-.125)
    $('plus').onclick=()=>o.zoom=Math.min(1.75,o.zoom+.125)
  }
  function chat(){
    show('chatPanel','แชตในพื้นที่','<div id="messages"></div><form id="sendChat" class="row"><input id="message" maxlength="100" autocomplete="off" placeholder="พิมพ์ข้อความ…" aria-label="แชต"><button class="main">ส่ง</button></form>')
    function refresh(){
      const messages=$('messages')
      messages.replaceChildren()
      if(!log.length)messages.textContent=client.mode==='online'?'ผู้เล่นในพื้นที่ '+client.state.players.length+' คน':'กำลังเล่นคนเดียว'
      for(const s of log){
        const line=document.createElement('div')
        line.textContent=s
        messages.appendChild(line)
      }
      messages.scrollTop=messages.scrollHeight
    }
    refresh()
    $('message').focus()
    $('sendChat').onsubmit=e=>{
      e.preventDefault()
      const text=$('message').value.trim()
      if(text)send({cmd:'say',text})
      $('message').value=''
    }
  }
  const handlers={bag,skills,profile:custom,quest,settings,radar:openMap,chat}
  for(const [id,fn] of Object.entries(handlers))$(id).onclick=fn
  function line(e){
    const msg=e.name+'  ·  '+e.text
    log.push(msg)
    if(log.length>45)log.shift()
    if(current==='chatPanel'){
      const div=document.createElement('div')
      div.textContent=msg
      $('messages').appendChild(div)
      $('messages').scrollTop=$('messages').scrollHeight
    }else if(e.id!==client.id)notice(msg.slice(0,35))
  }
  function update(){
    if(!dialog.open)return
    const p=self()
    if(current==='tablet')device.update()
    if(current==='mapPanel')map($('largeMap'),client.state,p,0,true)
    if(current==='prefs'){
      $('zoom').textContent=Math.round(o.zoom*100)+'%'
      $('online').textContent=client.mode==='online'?client.state.players.length+' คนออนไลน์':'โหมดเล่นคนเดียว'
    }
  }
  return {update,line}
}
