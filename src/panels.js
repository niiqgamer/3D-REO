import {openApp} from './apps.js'
import {openDroid} from './droid-app.js'
import {defaultZoom,snapZoom,zoomStep} from './zoom.js'
import {chatDock} from './hud.js'
import {tablet} from './tablet.js'
import {swipe} from './swipe.js'
import {outfits,skins,hairs} from './avatar.js'
import {cuts,fashions,retiredCuts,eyePalette,skinOrder} from './cuts.js'
import {jobs,catalog} from './catalog.js'
import {dist,portals} from './world.js'
import {map} from './map.js'
import {icon} from './icons.js'
import {load,store} from './network.js'
import {validName} from './game.js'

export const $=id=>document.getElementById(id)
export function panels(view,client,self,notice,sound,audio){
  const dialog=$('panel'),body=$('body'),o=view.options,chat=chatDock(client,self,notice)
  const send=client.send
  let current='',updateApp
  swipe(dialog)
  function app(tent=false){updateApp=openApp(tent,client,self,show,close)}
  function droid(){updateApp=openDroid(client,self,show,close)}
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
    updateApp=null
    body.innerHTML=''
  }
  dialog.onclick=e=>{
    if(e.target.closest('#skins'))return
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
    const town=self().area
    show('mapPanel',catalog.maps[town].name,`
      <canvas id="largeMap" width="760" height="880"></canvas>
      <p>แตะบนแผนที่เพื่อเดินไปยังจุดนั้น วงสีฟ้าคือประตูเชื่อมเมืองกับฐาน</p>
      <button class="main" id="home">กลับ Gadolinium Base</button>`)
    $('home').onclick=()=>{send({cmd:'home'});close()}
    $('largeMap').onclick=e=>{
      const r=e.target.getBoundingClientRect()
      const size=Math.min(r.width/760,r.height/880)*(town?760/34:10)
      const x=(e.clientX-r.left-r.width/2)/size,z=(e.clientY-r.top-r.height/2)/size+(town?88:-13)
      const gate=portals[town]
      const point=dist({x,z},gate)<2.6?gate:{x,z}
      send({cmd:'go',...point})
      view.markerAt(point)
      close()
    }
  }
  function style(){
    const p=self()
    const colors=(key,list,order=list.map((_,i)=>i))=>order.map(i=>`<button class="swatch ${p[key]===i?'current':''}" data-field="${key}" data-choice="${i}" style="background:${list[i]}" aria-label="${key} ${i+1}"></button>`).join('')
    $('appearance').innerHTML=`<div class="col">
      <div class="row"><input id="name" maxlength="14" aria-label="ชื่อผู้เล่น"><button id="rename" class="main">ตั้งชื่อ</button></div>
      <div class="line">สีชุด<div class="row">${colors('suit',outfits.map(([a,b,c])=>'linear-gradient(135deg,'+a+' 52%,'+b+' 52%,'+b+' 78%,'+c+' 78%)'))}</div></div>
      <div class="line">สีผม<div class="row">${colors('hairId',hairs.map(c=>c[1]))}</div></div>
      <div class="line">สีผิว<div class="row">${colors('skin',skins,skinOrder)}</div></div>
      <div class="line">สีตา<div class="row">${colors('eyeColor',eyePalette.map(([hex])=>hex))}</div></div>
      ${[['haircut','ทรงผม',cuts],['fashion','แฟชั่น',fashions],['job','อาชีพ',jobs]].map(([key,label,options])=>`<div class="line picker"><label for="${key}">${label}</label><div>
        <button aria-label="${label}ก่อนหน้า" data-step="-1">${icon("back")}</button>
        <select id="${key}">${options.map((name,i)=>key==='haircut'&&retiredCuts.has(i)?'':'<option value="'+i+'" '+(i===p[key]?'selected':'')+'>'+(key==='job'?'':String(i+1).padStart(2,'0')+' · ')+name+'</option>').join('')}</select>
        <button aria-label="${label}ถัดไป" data-step="1">${icon("next")}</button></div></div>`).join('')}
      <button class="main hot" id="done">กลับสู่เกม</button></div>`
    for(const key of ['haircut','fashion','job']){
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
      if(validName(name)){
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
    show('prefs','ตั้งค่า',`
      <nav class="choices">${['ทั่วไป','ภาพ','เสียง','บัญชี'].map((t,i)=>'<button data-pref="'+i+'">'+t+'</button>').join('')}</nav>
      <section id="graphics" class="col">
      <label class="line">เอฟเฟกต์สภาพอากาศ <input id="weather" type="checkbox"></label>
      <div class="line"><b>คุณภาพภาพ</b><select id="quality"><option value="high">ละเอียด</option><option value="low">ประหยัดพลังงาน</option></select></div>
      <div class="line"><b>ระยะกล้อง</b><button class="sub" id="minus" aria-label="ซูมออก"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16"/></svg></button><b id="zoom"></b><button class="sub" id="plus" aria-label="ซูมเข้า"><svg viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="3" d="M4 12h16M12 4v16"/></svg></button></div>
      <div class="line"><b>มุมกล้อง</b><button class="sub" id="leftTurn" aria-label="หมุนซ้าย">${icon("rotate")}</button><button class="sub" id="reset">รีเซ็ต</button><button class="sub" id="rightTurn" aria-label="หมุนขวา">${icon("rotate")}</button></div>
      </section>
      <section id="sound" class="col">
      <button id="audio" class="toggle"></button>
      <label class="line">ระดับเสียง<input id="volume" type="range" min="0" max="100"></label></section>
      <section id="account" class="col">
      <div class="row"><b>Rara Earth Online</b><small id="online"></small></div>
      <p>ตัวละคร Guest ผูกกับเบราว์เซอร์นี้</p>
      <details open><summary>Styles · แต่งตัวละคร</summary><div id="appearance"></div></details>
      </section>
      <section id="general" class="col">
      <p>กด WASD หรือปุ่มลูกศรเพื่อเดิน กด Shift ค้างเพื่อวิ่ง บนมือถือใช้จอยทางซ้าย หรือแตะพื้นเพื่อวิ่งอัตโนมัติ</p>
      <p>แตะสิ่งมีชีวิตหรือกด Space เพื่อโจมตีต่อเนื่อง เดินเพื่อยกเลิก กด 1 ใช้ Nova Pulse และ 2 ฟื้นพลัง กด X เพื่อกางหรือเก็บเต็นท์ คลิกขวาที่เต็นท์เพื่อเปลี่ยนสี ดับเบิลคลิกขวาเพื่อคืนมุมกล้อง คลิกขวาลากเพื่อหมุน ซูมด้วยล้อเมาส์หรือใช้สองนิ้วบนจอสัมผัส</p>
      <p>กด Z เก็บของใกล้ตัวทีละชิ้น กด F เก็บแร่หรือโต้ตอบ แตะแผนที่ย่อเพื่อเปิดแผนที่ใหญ่</p>
      <p>B กระเป๋า · C ข้อมูลตัวละคร · V สกิล · N ภารกิจ · M แชทปาร์ตี้ · ปุ่มลูกน้ำ (,) แชทกิลด์ · Esc ตั้งค่า</p>
      <p>เปลี่ยนสีและลายแท็บเล็ตได้ที่ปุ่มตัวอย่างสีข้างคำว่า My Tablet</p>
      <p>คลิกช่องว่างเพื่อลงทะเบียนคีย์ลัด คลิกขวาเพื่อแก้ไข แถวที่เปิดและมีคำสั่งอยู่จะใช้แทนปุ่มเดิม กดลูกศรเพื่อเดินได้ตลอด</p></section>`)
    style()
    const sections=['general','graphics','sound','account']
    function tab(i){
      sections.forEach((k,j)=>$(k).hidden=j!==i)
      for(const b of body.querySelectorAll('[data-pref]'))b.setAttribute('aria-pressed',+b.dataset.pref===i)
    }
    for(const b of body.querySelectorAll('[data-pref]'))b.onclick=()=>tab(+b.dataset.pref)
    tab(0)
    $('weather').checked=o.weather
    $('weather').onchange=e=>{o.weather=e.target.checked;store('weather',o.weather)}
    function refreshSound(){
      $('audio').innerHTML=icon(audio.enabled?'audio':'mute')+' เสียงเกม <b>'+(audio.enabled?'ON':'OFF')+'</b>'
      $('audio').setAttribute('aria-pressed',audio.enabled)
    }
    refreshSound()
    $('audio').onclick=()=>{audio.enabled=!audio.enabled;store('sound',audio.enabled);refreshSound();sound(580,822)}
    $('volume').value=audio.volume*100
    $('volume').oninput=e=>{audio.volume=+e.target.value/100;store('volume',audio.volume)}
    $('quality').value=o.quality
    $('quality').onchange=e=>{o.quality=e.target.value;view.resize();store('quality',o.quality)}
    $('leftTurn').onclick=()=>o.yaw-=Math.PI/4
    $('rightTurn').onclick=()=>o.yaw+=Math.PI/4
    function setZoom(percent){
      o.zoomPercent=snapZoom(percent)
      $('zoom').textContent=o.zoomPercent+'%'
    }
    setZoom(o.zoomPercent)
    $('reset').onclick=()=>{setZoom(defaultZoom);o.yaw=0}
    $('minus').onclick=()=>setZoom(o.zoomPercent-zoomStep)
    $('plus').onclick=()=>setZoom(o.zoomPercent+zoomStep)
  }
  const handlers={bag,skills,profile:custom,character:()=>openDevice(1),quest,settings,radar:openMap,droid,
    party:()=>chat.openGroup('party'),guild:()=>chat.openGroup('guild')}
  for(const [id,fn] of Object.entries(handlers))$(id).onclick=fn
  function update(){
    chat.update()
    if(!dialog.open)return
    if(updateApp)return updateApp()
    const p=self()
    if(current==='tablet')device.update()
    if(current==='mapPanel')map($('largeMap'),client.state,p,0,true)
    if(current==='prefs'){
      $('online').textContent=client.mode==='online'?client.state.players.length+' คนออนไลน์':'โหมดเล่นคนเดียว'
    }
  }
  return {update,line:chat.line,app}
}
