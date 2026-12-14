import {catalog,compatible} from './catalog.js'
import {tabletHands,gearArt} from './gear-art.js'
import {icon} from './icons.js'
import {load} from './network.js'
import {droidFace} from './droid-art.js'
import {zoneId} from './world.js'
import {cells,cellCharge,droidXP,maxModel,maxShare,findList,digSeconds,digTables,digValue,droidName,droidShells,droidColors} from './droid.js'

const $=id=>document.getElementById(id)
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const percent=n=>(Math.round(n*10)/10).toFixed(n>=10?0:1)+'%'
const tabs=['AI-Droid Info','AI-Droid Battery']

export function droidStatus(p){
  if(!p.dig)return p.droid.battery<=0?'แบตหมด':'ติดตาม'
  return 'กำลังขุด'
}
// Gear the droid can still turn up where the player (or the dig) is.
export function digPool(p){
  return (digTables[zoneId(p.dig??p)]?.gear??[]).filter(id=>!p.owned.includes(id)&&compatible(id,p.job))
}

export function openDroid(client,self,show,close,start=0){
  const send=client.send
  show('tablet','AI-Droid Setting',`
    ${tabletHands}
    <div class="case"><div class="screen app droidApp">
      <header><h2><span id="droidBadge"></span>AI-Droid Setting</h2>
      <nav>${tabs.map((t,i)=>`<button data-page="${i}">${t}</button>`).join('')}</nav>
      <button id="sleep" aria-label="ปิดแท็บเล็ต">${icon('close')}</button></header>
      <section id="appPage"></section>
    </div></div>`)
  $('panel').dataset.theme=load('tabletTheme',0)
  $('sleep').onclick=close
  send({cmd:'tablet',open:true})
  let page=Math.min(start,tabs.length-1),stamp=''
  const pane=$('appPage')
  const gauge=(id,label)=>`<div class="droidGauge ${id}"><span>${label}</span><div class="meter"><i id="${id}Bar"></i></div><b id="${id}Text"></b></div>`
  function finds(p){
    const d=p.droid,table=!p.area&&digTables[zoneId(p.dig??p)]
    if(!table)return `<h3>ขุดเจออะไรบ้าง</h3><p>แมพนี้ยังขุดไม่ได้ ออกไปในเขตสำรวจของ Gadolinium Base ก่อน</p>`
    const {empty,items}=findList(d.model,digPool(p))
    const tile=({item,kind,chance,unlock})=>{
      const name=escape(catalog.items[item].name),locked=d.model<unlock
      return `<div class="find ${kind}${locked?' locked':''}" data-hint="${name}">${gearArt(item)}<span>${name}</span><b>${locked?'Model '+unlock:percent(chance*100)}</b></div>`
    }
    // What can turn up now comes first, then empty ground, then ores a higher Model unlocks.
    const open=items.filter(i=>d.model>=i.unlock),later=items.filter(i=>d.model<i.unlock)
    return `<h3>ขุดเจอใน ${escape(table.name)} · Model ${d.model}</h3>
    <div class="findList">${open.map(tile).join('')}<div class="find empty"><i aria-hidden="true">∅</i><span>ไม่พบอะไร</span><b>${percent(empty*100)}</b></div>${later.map(tile).join('')}</div>
    <p>เปอร์เซ็นต์ต่อหนึ่งช่อง · มูลค่าแร่เฉลี่ยประมาณ ${Math.round(digValue(d.model))} Byte ต่อช่อง · ของสวมใส่แสดงเฉพาะชิ้นที่ยังไม่มีและอาชีพนี้ใช้ได้</p>`
  }
  function info(){
    const p=self(),d=p.droid
    return `<div class="droidHero">
      <div class="droidPortrait" id="droidPortrait"></div>
      <div class="droidCard">
        <label for="droidRename">AI-Droid's Name</label>
        <div class="row nameRow"><input id="droidRename" maxlength="14" autocomplete="off" spellcheck="false" value="${escape(d.name)}"><button class="main" id="rename">ตั้งชื่อ</button></div>
        <div class="shellPicker" role="group" aria-label="รูปลักษณ์ AI-Droid">
          ${droidShells.map(shell=>`<button data-shell="${shell}"><span class="shellIcon"></span>${shell}</button>`).join('')}
        </div>
        <div class="shellDyes" role="group" aria-label="สี AI-Droid">
          ${droidColors.map(({name,tint,light,deep},i)=>`<button data-dye="${i}" style="--dye:${tint};--light:${light};--deep:${deep}" title="${name}" aria-label="สี${name}"></button>`).join('')}
        </div>
        <div class="row modelRow"><span>Model Level</span><strong id="dModel"></strong></div>
        ${gauge('dExp','AI-Droid Exp')}
        ${gauge('dBat','Battery')}
      </div>
    </div>
    <button class="digButton" id="digToggle" aria-pressed="${!!p.dig}">
      <span><b>Auto Digging</b><small id="digLine"></small></span><em>${p.dig?'หยุดขุด':'เริ่มขุดตรงนี้'}</em>
    </button>
    <div class="recover shareRow"><b>Exp Sharing</b><input type="range" id="share" min="0" max="${maxShare}" value="${d.share}" aria-label="เปอร์เซ็นต์ EXP ที่แชร์ให้ AI-Droid"><output id="shareOut">${d.share}%</output></div>
    <small class="shareNote" id="shareExample"></small>
    ${finds(p)}`
  }
  function battery(){
    const p=self(),d=p.droid
    return `${gauge('dBat','Battery')}
    <h3>ชาร์จอัตโนมัติ</h3>
    <div class="recover atRow"><b>เติมเมื่อ</b><input type="range" id="chargeAt" min="1" max="95" value="${d.at}" aria-label="เติมแบตเมื่อเหลือ"><output id="atOut">≤ ${d.at}%</output></div>
    <div class="cellList">${cells.map(id=>{
      const on=d.cells.includes(id),n=p.stock[id]??0,item=catalog.items[id]
      return `<div class="cellRow" data-hint="${escape(item.name)}">${gearArt(id)}
        <span><b>${escape(item.name)}</b><small>+${cellCharge(id)}% · มี × ${n}</small></span>
        <button class="toggle mini" data-cell="${id}" aria-pressed="${on}" aria-label="ใช้ ${escape(item.name)} ชาร์จอัตโนมัติ">อัตโนมัติ<b>${on?'ON':'OFF'}</b></button>
        <button class="main" data-charge="${id}" ${!n||d.battery>=100?'disabled':''}>ชาร์จ</button></div>`
    }).join('')}</div>
    <p>เมื่อแบตลดถึงค่าที่ตั้ง ระบบใช้แบตก้อนเล็กที่สุดที่เปิดอัตโนมัติไว้และมีในกระเป๋าก่อน AI-Droid ชาร์จเองช้า ๆ 1% ทุก 6 วินาทีขณะอยู่กับคุณในลานวิจัยหรือในเมือง</p>
    <div class="record shopNote"><b>ร้านค้าในเมือง</b><p>ซื้อแบตเตอรี่ทั้ง 5 ขนาดได้ที่ร้านค้าใน Gadolinium Settlement เร็ว ๆ นี้ · ยังไม่มี NPC ร้านค้า</p></div>`
  }
  // Structure changes redraw the page. Gauges and counters update in place.
  const signature=p=>[page,p.droid.model,!!p.dig,p.job,digPool(p).join(),p.area,zoneId(p.dig??p),p.droid.cells.join(),...cells.map(id=>p.stock[id]??0),p.droid.battery>=100].join(':')
  function draw(){
    const p=self()
    stamp=signature(p)
    document.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.page===page))
    pane.innerHTML=[info,battery][page]()
    refresh(true)
  }
  const set=(id,text)=>{const el=$(id);if(el&&el.textContent!==text)el.textContent=text}
  const fill=(id,fraction)=>{const el=$(id+'Bar');if(el)el.style.width=Math.max(0,Math.min(1,fraction))*100+'%'}
  function refresh(force=false){
    const p=self(),d=p.droid
    if(!force&&signature(p)!==stamp)return draw()
    if(force||pane.dataset.shell!==d.shell||pane.dataset.color!==String(d.color)){
      pane.dataset.shell=d.shell
      $('droidBadge').innerHTML=droidFace(false,d.shell,d.color)
      if(!page){
        $('droidPortrait').innerHTML=droidFace(!!p.dig,d.shell,d.color)
        for(const choice of pane.querySelectorAll('[data-shell]')){
          choice.querySelector('.shellIcon').innerHTML=droidFace(false,choice.dataset.shell,d.color)
          choice.setAttribute('aria-pressed',choice.dataset.shell===d.shell)
        }
      }
      pane.dataset.color=d.color
      for(const dye of pane.querySelectorAll('[data-dye]')){
        dye.setAttribute('aria-pressed',+dye.dataset.dye===d.color)
      }
    }
    const max=d.model>=maxModel
    set('dModel','Lv. '+d.model+' / '+maxModel)
    fill('dExp',max?1:d.exp/droidXP(d.model))
    set('dExpText',max?'MAX':d.exp+' / '+droidXP(d.model))
    fill('dBat',d.battery/100)
    set('dBatText',Math.ceil(d.battery)+'%')
    $('dBatBar')?.parentElement.parentElement.classList.toggle('low',d.battery<=d.at)
    if(p.dig)set('digLine','ขุดช่องที่ '+(p.dig.cells+1)+' · อีก '+Math.max(0,Math.ceil(digSeconds-p.dig.time))+' วิ · พบของแล้ว '+p.dig.finds+' ชิ้น')
    else set('digLine',d.battery<=0?'แบตหมด · ชาร์จก่อนสั่งขุด':'ขุดรอบจุดที่คุณยืน ทีละช่อง ไม่ซ้ำช่องเดิม')
    const share=+($('share')?.value??d.share),xp=100,own=xp-Math.round(xp*share/100)
    set('shareExample',share?'ได้ 100 EXP → คุณ '+own+' · '+d.name+' '+(xp-own)+' (Skill EXP ไม่ถูกหัก)':'ไม่แชร์ · '+d.name+' ได้ EXP จากการขุดเท่านั้น')
  }
  for(const b of document.querySelectorAll('[data-page]'))b.onclick=()=>{page=+b.dataset.page;pane.scrollTop=0;draw()}
  pane.onclick=e=>{
    const b=e.target.closest('button')
    if(!b)return
    const p=self(),d=p.droid
    if(b.dataset.shell)send({cmd:'droid',op:'shell',value:b.dataset.shell})
    else if(b.dataset.dye)send({cmd:'droid',op:'color',value:+b.dataset.dye})
    else if(b.id==='rename'){
      const input=$('droidRename'),name=droidName(input.value)
      if(!name){
        input.setCustomValidity('ใช้ตัวอักษร ตัวเลข ช่องว่าง - หรือ _ จำนวน 2 ถึง 14 ตัว')
        input.reportValidity()
        return
      }
      send({cmd:'droid',op:'name',name})
      b.textContent='บันทึกแล้ว'
    }else if(b.id==='digToggle')send({cmd:'droid',op:'dig',on:!p.dig})
    else if(b.dataset.cell){
      const id=+b.dataset.cell
      send({cmd:'droid',op:'cells',ids:d.cells.includes(id)?d.cells.filter(i=>i!==id):[...d.cells,id]})
    }else if(b.dataset.charge){
      send({cmd:'droid',op:'charge',id:+b.dataset.charge})
      b.disabled=true
    }
  }
  pane.oninput=e=>{
    if(e.target.id==='share'){set('shareOut',e.target.value+'%');refresh(true)}
    else if(e.target.id==='chargeAt')set('atOut','≤ '+e.target.value+'%')
    else if(e.target.id==='droidRename'){e.target.setCustomValidity('');$('rename').textContent='ตั้งชื่อ'}
  }
  pane.onchange=e=>{
    if(e.target.id==='share')send({cmd:'droid',op:'share',value:+e.target.value})
    else if(e.target.id==='chargeAt')send({cmd:'droid',op:'at',value:+e.target.value})
  }
  pane.onkeydown=e=>{
    if(e.target.id==='droidRename'&&e.key==='Enter'){e.preventDefault();$('rename').click()}
  }
  draw()
  return ()=>refresh()
}
