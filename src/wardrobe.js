import {hairs} from './avatar.js'
import {cuts,fashions,cutChoices,retiredCuts,hairPalette,eyePalette,skins,skinNames,skinOrder,outfits,outfitNames} from './cuts.js'
import {moods,moodIds} from './face-paint.js'
import {validName} from './game.js'
import {icon} from './icons.js'

const $=id=>document.getElementById(id)
const el=(tag,cls,text)=>{
  const e=document.createElement(tag)
  if(cls)e.className=cls
  if(text!==undefined)e.textContent=text
  return e
}

// Colour rows: [key, label, names, swatch backgrounds, display order].
const dyes={
  hairId:['สีผม',hairPalette.map(c=>c[3]),hairs.map(([shade,base,tip])=>'linear-gradient(135deg,'+tip+','+base+' 55%,'+shade+')')],
  eyeColor:['สีตา',eyePalette.map(c=>c[1]),eyePalette.map(([hex])=>'radial-gradient(circle at 50% 46%,#22161c 21%,'+hex+' 23%,'+hex+' 62%,#fff8 64%,'+hex+' 72%)')],
  skin:['สีผิว',skinNames,skins,skinOrder],
  suit:['สีชุด',outfitNames,outfits.map(([base,trousers,boots])=>'linear-gradient(135deg,'+base+' 52%,'+trousers+' 52%,'+trousers+' 78%,'+boots+' 78%)')]
}
// Tabs: each has a grid of picture tiles and colour rows under it. Tiles
// are rendered one per frame, only on the open tab, and again when a look
// value they show changes. The face style (faceId) stays as saved; the menu
// no longer offers it.
const tabs=[
  {id:'hair',label:'ทรงผม',key:'haircut',ids:cutChoices,name:i=>cuts[i],dyes:['hairId'],
    shot:()=>({}),deps:['hairId','skin','faceId','eyeColor','suit','fashion'],look:i=>({haircut:i})},
  {id:'mood',label:'อารมณ์',key:'mood',ids:moodIds.map((_,i)=>i),name:i=>moods[moodIds[i]].name,dyes:['eyeColor'],
    shot:i=>({mood:moodIds[i],turn:0,size:1,lift:-.3}),deps:['haircut','hairId','skin','faceId','eyeColor'],look:()=>({}),close:true},
  {id:'outfit',label:'ชุด',key:'fashion',ids:fashions.map((_,i)=>i),name:i=>fashions[i],dyes:['skin','suit'],
    shot:()=>({body:true,turn:.35}),deps:['haircut','hairId','skin','faceId','eyeColor','suit'],look:i=>({fashion:i}),close:false}
]
const saved=['haircut','faceId','fashion','eyeColor','hairId','skin','suit']

export function wardrobe(view,client){
  const form=$('dressForm'),model=$('model'),input=$('dressName'),enter=$('enterGame')
  let original=client.preview,draft={...original},drag,mode,joining=false,current=tabs[0]
  const pose={angle:.22,close:false}
  const controls=[],tiles=[]
  const options=$('dressOptions')
  // Resize the page, keeping the chosen style visible on rotation.
  function paginate(tab,step=0){
    const {pages,grid,prev,next,counter,ids}=tab
    const w=pages.clientWidth,h=pages.clientHeight
    if(!w||!h)return
    const rows=tab.id==='outfit'?1:Math.max(1,Math.floor(h/(w<440?72:90)))
    const columns=width=>Math.max(3,Math.floor(width/(w<360?65:84)))
    const fits=tab.id==='outfit'||rows*columns(w)>=ids.length
    prev.hidden=next.hidden=fits
    const cols=tab.id==='outfit'?4:columns(grid.clientWidth)
    const size=rows*cols,count=Math.ceil(ids.length/size)
    const selected=Math.max(0,ids.indexOf(draft[tab.key]))
    tab.page=step?(tab.page+step+count)%count:Math.floor(selected/size)
    grid.style.setProperty('--cols',cols)
    grid.style.setProperty('--rows',Math.min(rows,Math.ceil(ids.length/cols)))
    counter.textContent=count>1?(tab.page+1)+'/'+count:''
    counter.hidden=count===1
    Array.from(grid.children).forEach((tile,i)=>tile.hidden=Math.floor(i/size)!==tab.page)
  }
  const observer=new ResizeObserver(()=>paginate(current))
  options.className='dressTabs'
  const bar=el('div','tabBar')
  bar.setAttribute('role','tablist')
  bar.setAttribute('aria-label','หมวดการแต่งตัว')
  options.append(bar)
  for(const tab of tabs){
    const button=el('button',null,tab.label)
    button.type='button'
    button.id='tab-'+tab.id
    button.setAttribute('role','tab')
    button.setAttribute('aria-controls','panel-'+tab.id)
    button.onclick=()=>open(tab)
    bar.append(button)
    const panel=el('div','tabPanel')
    panel.id='panel-'+tab.id
    panel.setAttribute('role','tabpanel')
    panel.setAttribute('aria-labelledby',button.id)
    const grid=el('div','pickGrid '+tab.id)
    const pages=el('div','pickPages'),counter=el('small')
    button.append(counter)
    function arrow(step,label,art){
      const b=el('button')
      b.type='button'
      b.setAttribute('aria-label',label)
      b.innerHTML=icon(art)
      b.onclick=()=>paginate(tab,step)
      return b
    }
    const prev=arrow(-1,'หน้าก่อนหน้า','back'),next=arrow(1,'หน้าถัดไป','next')
    pages.append(prev,grid,next)
    panel.append(pages)
    Object.assign(tab,{pages,grid,prev,next,counter,page:0})
    observer.observe(pages)
    let start
    pages.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
    pages.ontouchend=e=>{
      if(!start)return
      const end=e.changedTouches[0],dx=end.clientX-start.clientX
      if(Math.abs(dx)>34&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)){
        e.preventDefault()
        paginate(tab,dx<0?1:-1)
      }
      start=null
    }
    pages.onwheel=e=>{
      if(Math.abs(e.deltaY)<4||next.hidden)return
      const now=performance.now()
      if(now-(tab.wheelTime??-Infinity)>250)paginate(tab,e.deltaY>0?1:-1)
      tab.wheelTime=now
    }
    for(const i of tab.ids){
      const tile=el('button','pickTile')
      tile.type='button'
      tile.setAttribute('aria-label',tab.label+' '+tab.name(i))
      const art=el('canvas')
      art.width=art.height=tab.id==='outfit'?220:160
      tile.append(art,el('span',null,tab.name(i)))
      tile.onclick=()=>{draft[tab.key]=i;refresh()}
      grid.append(tile)
      tiles.push({tab,i,tile,art,key:''})
    }
    for(const key of tab.dyes){
      const [label,names,colors,order=names.map((_,i)=>i)]=dyes[key]
      const row=el('div','dyeRow')
      row.dataset.key=key
      row.setAttribute('role','group')
      row.setAttribute('aria-label',label)
      const group=el('div','dyes')
      row.append(el('span',null,label),group)
      const choices=order.map(i=>{
        const b=el('button')
        b.type='button'
        b.setAttribute('aria-label',label+' '+names[i])
        b.title=names[i]
        b.style.background=colors[i]
        b.onclick=()=>{draft[key]=i;refresh()}
        group.append(b)
        return [i,b]
      })
      controls.push(()=>choices.forEach(([i,b])=>b.setAttribute('aria-pressed',draft[key]===i)))
      panel.append(row)
    }
    tab.button=button
    tab.panel=panel
    options.append(panel)
  }
  controls.push(()=>tiles.forEach(t=>t.tile.setAttribute('aria-pressed',draft[t.tab.key]===t.i)))
  function open(tab){
    current=tab
    for(const t of tabs){
      t.button.setAttribute('aria-selected',t===tab)
      t.button.tabIndex=t===tab?0:-1
      t.panel.hidden=t!==tab
      if(t!==tab)t.counter.hidden=true
    }
    paginate(tab)
    if(tab.close!==undefined)focusFace(tab.close)
  }
  bar.onkeydown=e=>{
    const step={ArrowRight:1,ArrowLeft:-1}[e.key]
    if(!step)return
    const next=tabs[(tabs.indexOf(current)+step+tabs.length)%tabs.length]
    open(next)
    next.button.focus()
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
    draft={mood:0,eyeColor:0,...original}
    if(retiredCuts.has(draft.haircut))draft.haircut=0
    input.value=original.name
    input.oninput()
    open(current)
    focusFace(current.close??false)
    refresh()
  }
  $('restore').onclick=reset
  const pick=list=>list[Math.floor(Math.random()*list.length)]
  $('shuffle').onclick=()=>{
    draft.haircut=pick(cutChoices)
    for(const key of Object.keys(dyes))draft[key]=Math.floor(Math.random()*dyes[key][1].length)
    draft.fashion=Math.floor(Math.random()*fashions.length)
    draft.mood=Math.floor(Math.random()*moodIds.length)
    paginate(current)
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
    // The mood is a preview only and is not part of the saved look.
    const look={name}
    for(const key of saved)look[key]=draft[key]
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
    const key=current.deps.map(k=>draft[k]).join('.')
    const next=tiles.find(t=>t.tab===current&&!t.tile.hidden&&t.key!==key)
    if(next){
      view.thumbnail({...draft,...current.look(next.i),gear:[],holding:false,backpack:false},next.art,current.shot(next.i))
      next.key=key
    }
  }
}
