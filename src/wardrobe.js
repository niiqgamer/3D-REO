import {outfits,skins,hairs} from './avatar.js'
import {cuts,faces,fashions} from './cuts.js'
import {validName} from './game.js'
import {icon} from './icons.js'

const $=id=>document.getElementById(id)
const styles=[
  ['haircut','ทรงผม',cuts],
  ['faceId','ใบหน้า',faces],
  ['fashion','แฟชั่น',fashions],
  ['hairId','สีผม',['ม่วง','กรมท่า','ส้ม'],hairs.map(c=>c[1])],
  ['skin','สีผิว',['พีช','น้ำผึ้ง','น้ำตาลเข้ม','ครีม'],skins],
  ['suit','สีชุด',['ครีม','ฟ้า','ม่วง','เหลือง'],outfits.map(([base,,trim])=>'linear-gradient(135deg,'+base+' 65%,'+trim+' 65%)')]
]
const number=n=>String(n).padStart(2,'0')

export function wardrobe(view,client){
  const form=$('dressForm'),model=$('model'),input=$('dressName'),enter=$('enterGame')
  let original=client.preview,draft={...original},drag,mode,joining=false
  const pose={angle:.22,close:false}
  const controls=[]
  for(const [key,label,names,colors] of styles){
    const row=document.createElement('div')
    row.setAttribute('role','group')
    row.setAttribute('aria-label',label)
    const title=document.createElement('span')
    title.textContent=label
    const group=document.createElement('div')
    row.append(title,group)
    $('dressOptions').append(row)
    function button(name,action){
      const b=document.createElement('button')
      b.type='button'
      b.setAttribute('aria-label',name)
      b.title=name
      b.onclick=action
      group.append(b)
      return b
    }
    if(colors){
      group.className='dyes'
      const choices=names.map((name,i)=>{
        const b=button(label+' '+name,()=>{draft[key]=i;refresh()})
        b.style.background=colors[i]
        return b
      })
      controls.push(()=>choices.forEach((b,i)=>b.setAttribute('aria-pressed',draft[key]===i)))
    }else{
      group.className='cycle'
      const step=n=>{draft[key]=(draft[key]+n+names.length)%names.length;refresh()}
      button(label+'ก่อนหน้า',()=>step(-1)).innerHTML=icon('back')
      const select=document.createElement('select')
      select.setAttribute('aria-label',label)
      names.forEach((name,i)=>select.add(new Option(number(i+1)+'  ·  '+name,i)))
      select.onchange=()=>{draft[key]=+select.value}
      group.append(select)
      button(label+'ถัดไป',()=>step(1)).innerHTML=icon('next')
      controls.push(()=>select.value=draft[key])
    }
  }
  function refresh(){for(const update of controls)update()}
  input.oninput=()=>{
    input.setCustomValidity('')
    $('nameLength').textContent=input.value.length+'/14'
  }
  function focusFace(close){
    pose.close=close
    pose.angle=close?0:.22
    model.parentElement.classList.toggle('closeup',close)
    $('detail').setAttribute('aria-pressed',close)
    $('detail').innerHTML=close?'ดูเต็มตัว':icon('inspect')+' ดูใบหน้า'
  }
  function reset(){
    draft={...original}
    input.value=original.name
    input.oninput()
    focusFace(false)
    refresh()
  }
  $('restore').onclick=reset
  $('shuffle').onclick=()=>{
    for(const [key,,names] of styles)draft[key]=Math.floor(Math.random()*names.length)
    refresh()
  }
  $('turnLeft').onclick=()=>pose.angle-=Math.PI/4
  $('turnRight').onclick=()=>pose.angle+=Math.PI/4
  $('detail').onclick=()=>focusFace(!pose.close)
  model.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    model.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,angle:pose.angle}
  }
  model.onpointermove=e=>{
    if(drag?.id===e.pointerId)pose.angle=drag.angle+(e.clientX-drag.x)*Math.PI*2/model.clientWidth
  }
  model.onlostpointercapture=()=>{drag=null}
  form.onsubmit=e=>{
    e.preventDefault()
    if(joining||client.mode==='reconnecting')return
    const name=input.value.trim()
    if(!validName(name)){
      input.setCustomValidity('ใช้ตัวอักษร ตัวเลข หรือ _ จำนวน 2 ถึง 14 ตัว')
      input.reportValidity()
      return
    }
    joining=true
    form.inert=true
    enter.textContent='กำลังเข้าเกม…'
    const look={name}
    for(const [key] of styles)look[key]=draft[key]
    client.enter(look)
  }
  reset()
  $('load').hidden=true
  $('wardrobe').hidden=false
  return dt=>{
    if(mode!==client.mode){
      mode=client.mode
      const status=$('dressMode')
      status.textContent=({online:'ออนไลน์',solo:'เล่นคนเดียว',reconnecting:'กำลังเชื่อมต่อใหม่…',entering:'กำลังเข้าเกม…'})[mode]
      status.dataset.mode=mode
      enter.disabled=mode==='reconnecting'||joining
    }
    if(original!==client.preview){
      const changed=JSON.stringify(original)!==JSON.stringify(client.preview)
      original=client.preview
      if(changed)reset()
    }
    const scale=Math.min(2,devicePixelRatio)
    const w=Math.round(model.clientWidth*scale),h=Math.round(model.clientHeight*scale)
    if(!w||!h)return
    if(model.width!==w||model.height!==h){model.width=w;model.height=h}
    view.dress(draft,dt,$('avatar'),model,pose)
  }
}
