import {icon as uiIcon} from './icons.js'
import {slots,statNames,catalog,compatible} from './catalog.js'
import {gearArt,elementTag} from './gear-art.js'
import {cells,ores,cellCharge,droidPrices,droidRanks} from './droid.js'

const $=id=>document.getElementById(id)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const info=[
 'โดมใสสำหรับออกสำรวจเขตสปอร์','ส่งต่อคลื่นพลังงานไปยัง Nova Pulse','เลนส์สำรวจที่ช่วยเพิ่มพลังโจมตี','รักษาอุณหภูมิเมื่อข้ามเขตสำรวจ',
 'เสื้อสำรวจบุแผ่นรองและเป้เก็บตัวอย่าง','ยิงลำแสงเมื่อโจมตีปกติ และเพิ่มพลัง Nova Pulse','บรรจุผลึกให้ระบบฟื้นฟู Regen','กระเป๋าด้านข้างและสนับเข่าสำหรับเดินทางไกล',
 'ช่วยเพิ่มความเร็วในการเดินและวิ่ง','เพิ่มพลังโจมตีพื้นฐาน','ปรับสมดุลการฟื้นฟูด้วย Regen','ส่ง Elite Core ในหน้า Quests เพื่อรับวงแหวน',
 'เก็บจากกลุ่มผลึกสีฟ้าแล้วนำกลับฐานเพื่อส่งวิจัย','ได้รับจากการกำจัด Elite ใช้ส่งภารกิจคลื่นผิดปกติ',
 'สลับกับ Dusk Saber ได้ในช่อง Mainhand-Gear','สลับกับ Shard Knife ได้ในช่อง Mainhand-Gear','สวมคู่กับมีดหรือดาบได้ทั้งสองแบบ'
]
const categories=['ทั้งหมด','ของใช้งาน','Gears','ขยะ','ของเควส','แร่']
const orders=['ชื่อ','ประเภท','ราคา','ความแรร์']
// Preview values until the item catalog supplies trade data.
const prices=[120,230,170,80,140,180,135,75,125,115,190,950,20,450,340,550,290]
const ranks=[1,2,2,1,1,2,2,1,2,1,2,4,1,3,2,3,2]
const price=id=>catalog.items[id].price??prices[id]??droidPrices[id-20]??0
const rarity=id=>catalog.items[id].rarity??ranks[id]??droidRanks[id-20]??1
const category=i=>i.slot?2:({usable:1,battery:1,junk:3,quest:4,ore:5}[i.category]??4)
export function inventory(self,send,tab){
  let focus=null,confirm=false,drag,ignore=0,filter=0,slot="",order=0
  const quantity=id=>id>=17?self().stock[id]:id===12?self().stone:id===13?self().cores:Number(self().owned.includes(id))
  const icon=id=>gearArt(id)
  function ring(){
    const p=self()
    $('mounts').innerHTML=slots.map((slot,k)=>{
      const id=p.gear.find(i=>catalog.items[i].slot===slot)
      const occupied=id!==undefined
      const label=slot+' · '+(occupied?catalog.items[id].name:'ว่าง')
      const art=id??(p.job&&k===5?15:p.job&&k===6?16:k)
      return `<button class="mount ${occupied?'on':''}" data-slot="${k}" ${occupied?'data-item="'+id+'"':''} data-hint="${esc(occupied?catalog.items[id].name:label)}" aria-label="${esc(label)}">${icon(art)}</button>`
    }).join('')
    document.querySelectorAll('.mount').forEach(el=>el.onclick=()=>{
      const k=+el.dataset.slot
      const id=el.dataset.item??p.owned.find(i=>compatible(i,p.job)&&catalog.items[i].slot===slots[k])??(p.job&&k===5?15:p.job&&k===6?16:k)
      open(Number(id))
    })
  }
  function open(id){
    if(Date.now()<ignore)return
    focus=id;confirm=false
    render()
  }
  function reset(){focus=null;confirm=false}
  function render(){
    const p=self(),page=$('pageContent'),id=focus
    if(id!==null){
      const i=catalog.items[id],on=p.gear.includes(id),n=quantity(id)
      const other=p.gear.find(k=>catalog.items[k].slot===i.slot&&k!==id)
      const missing=!n&&i.slot&&id!==11
      const battery=cells.includes(id),ore=ores.includes(id)
      const badge=i.slot?statNames[i.stat]+' +'+i.value:(battery?'แบต +'+cellCharge(id)+'% · ':'')+'× '+n
      const job=id>=17?'ทุกอาชีพ':id>=14?'Vanguard':id===5||id===6?'Beginner':'ทุกอาชีพ'
      page.innerHTML=`<button class="return" id="inventoryBack">${uiIcon("back")} กลับไปยังกระเป๋า</button>
      <article class="item-info"><div class="item-figure" ${n?'data-item="'+id+'"':''}>${icon(id)}</div>
      <div><small>${i.slot||(battery?'AI-Droid Battery':ore?'AI-Droid Ore':id>=17?'Consumable':'Quest item')} · ${job}</small><h3>${esc(i.name)}</h3>
      <b>${badge}</b> ${elementTag(i.element)}<p>${esc(i.description)}</p><small>${price(id)} Byte · ${['','Common','Uncommon','Rare','Epic','Legendary'][rarity(id)]}</small></div></article>
      <p class="description">${esc(info[id]||(battery?'กดชาร์จ AI-Droid ได้ทันที หรือเปิดชาร์จอัตโนมัติในหน้า AI-Droid Battery':ore?'AI-Droid ขุดได้จาก Auto Digging · ยิ่ง Model สูงยิ่งพบแร่หายากบ่อยขึ้น · ขายได้เมื่อร้านค้าในเมืองเปิด':i.description))}${other!==undefined?' · เมื่อสวมจะแทนที่ '+esc(catalog.items[other].name):''}</p>
      ${confirm?`<div role="alertdialog" aria-label="ยืนยันการทิ้ง" class="discard-box"><b>ทิ้ง ${esc(i.name)} 1 ชิ้นหรือไม่</b>
      <p>ไอเท็มจะถูกลบออกจากตัวละครและกระเป๋า ย้อนกลับไม่ได้</p><div class="row"><button class="sub" id="keep">ยกเลิก</button><button class="main hot" id="discard">ยืนยันทิ้ง</button></div></div>`:
      `<div class="row info-actions">${n?'<button id="askDrop" class="sub">ทิ้งไอเท็ม</button>':''}
      <button class="main" id="equip" ${missing||ore||battery&&(!n||p.droid.battery>=100)?'disabled':''}>${battery?(p.droid.battery>=100?'แบต AI-Droid เต็ม':'ชาร์จ AI-Droid'):ore?'ขายที่ร้านค้าในเมือง · เร็ว ๆ นี้':n&&id>=17?'ใช้ไอเท็ม':missing?'ไม่มีในกระเป๋า':!n||!i.slot?'ดูภารกิจ':on?'ถอดออก':'สวมใส่'}</button></div>`}`
      $('inventoryBack').onclick=()=>{reset();render()}
      if(confirm){
        $('keep').onclick=()=>{confirm=false;render()}
        $('discard').onclick=()=>{send({cmd:'discard',id,confirm:true});reset();render()}
        $('keep').focus()
      }else{
        if($('askDrop'))$('askDrop').onclick=()=>{confirm=true;render()}
        $('equip').onclick=()=>battery?send({cmd:'droid',op:'charge',id}):n&&id>=17?send({cmd:'use',id,item:true}):n&&i.slot?send({cmd:'gear',id,equip:!on}):tab(2)
      }
    }else{
      const name=(a,b)=>catalog.items[a].name.localeCompare(catalog.items[b].name)
      const type=id=>category(catalog.items[id])*100+slots.indexOf(catalog.items[id].slot)
      const sort=[name,(a,b)=>type(a)-type(b),(a,b)=>price(b)-price(a),(a,b)=>rarity(b)-rarity(a)]
      const bag=[...p.owned.filter(i=>compatible(i,p.job)),12,13,17,18,19,...cells,...ores].filter(id=>{
        const item=catalog.items[id]
        return quantity(id)&&(!filter||category(item)===filter)&&(filter!==2||!slot||item.slot===slot)
      }).sort((a,b)=>sort[order](a,b)||name(a,b))
      const cell=id=>{
        const i=catalog.items[id],on=p.gear.includes(id)
        return `<button class="stored ${on?'equipped':''}" data-item="${id}" data-gear="${id}" data-hint="${esc(i.name)}" aria-label="${esc(i.name)}${on?' สวมอยู่':''}">${icon(id)}${i.slot?'':'<b>× '+quantity(id)+'</b>'}</button>`
      }
      page.innerHTML=`<div class="filters">${categories.map((c,k)=>`<button data-filter="${k}" aria-pressed="${filter===k}">${c}</button>`).join('')}</div>
        <div class="sortRow">${filter===2?`<select id="gearSlot" aria-label="ตำแหน่งสวมใส่"><option value="">ทุกตำแหน่ง</option>${slots.map(s=>`<option ${slot===s?'selected':''}>${s}</option>`).join('')}</select>`:`<small>${bag.length} รายการ</small>`}
        <button id="sortBag">เรียงตาม${orders[order]}</button></div>
        ${bag.length?`<div class="pack">${bag.map(cell).join('')}</div>`:'<p class="emptyBag">ยังไม่มีไอเท็มในหมวดนี้</p>'}
        <p>แตะเพื่อดูข้อมูล · ลากอุปกรณ์ไปที่ตัวละครเพื่อสวมใส่</p>`
      page.querySelectorAll('[data-item]').forEach(b=>b.onclick=()=>open(+b.dataset.item))
      page.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=+b.dataset.filter;slot='';render()})
      if($('gearSlot'))$('gearSlot').onchange=e=>{slot=e.target.value;render()}
      $('sortBag').onclick=()=>{order=(order+1)%orders.length;render()}
    }
    $('readout').scrollTop=0
  }
  function bind(){
    const root=$('body')
    drag=null
    filter=0;slot=''
    const pane=$('readout')
    pane.addEventListener('click',e=>{
      if(Date.now()<ignore)e.stopImmediatePropagation()
    },true)
    root.onpointerdown=e=>{
      if(drag||e.button!==0||e.target.closest('select'))return
      ignore=0
      const el=e.target.closest('[data-item]')
      const scroll=pane.contains(e.target)
      if(!scroll&&!el)return
      const id=el&&!confirm&&quantity(+el.dataset.item)?+el.dataset.item:null
      e.target.setPointerCapture(e.pointerId)
      drag={x:e.clientX,y:e.clientY,id,from:!!el?.hasAttribute('data-slot'),pid:e.pointerId,scroll,el}
    }
    const end=e=>{
      if(!drag||e.pointerId!==drag.pid)return
      const d=drag;drag=null
      if(!d.ghost&&!d.panning)return
      ignore=Date.now()+210
      if(d.panning)return
      d.ghost.remove()
      root.classList.remove('dragging')
      root.querySelectorAll('.valid,.over').forEach(b=>b.classList.remove('valid','over'))
      if(e.type!=='pointerup')return
      const over=document.elementFromPoint(e.clientX,e.clientY)
      if(over?.closest('.bio')){
        const slot=over.closest('[data-slot]')?.dataset.slot
        if(catalog.items[d.id].slot&&(slot===undefined||slots[slot]===catalog.items[d.id].slot))
          send({cmd:'gear',id:d.id,equip:true})
      }else if(d.from&&over?.closest('#readout'))send({cmd:'gear',id:d.id,equip:false})
    }
    root.onpointermove=e=>{
      if(!drag||e.pointerId!==drag.pid)return
      if(!drag.ghost){
        if(!drag.panning&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return
        if(drag.scroll&&(drag.panning||drag.id===null||(pane.scrollHeight>pane.clientHeight&&Math.abs(e.clientY-drag.y)>Math.abs(e.clientX-drag.x)))){
          drag.panning=true
          // The shared swipe engine (swipe.js) scrolls the pane and glides on release.
          return
        }
        if(drag.id===null)return
        drag.el.setPointerCapture(e.pointerId)
        const ghost=drag.ghost=document.createElement('div')
        ghost.className='held-item';ghost.innerHTML=icon(drag.id)
        root.append(ghost);root.classList.add('dragging')
        root.querySelector('[data-slot="'+slots.indexOf(catalog.items[drag.id].slot)+'"]')?.classList.add('valid')
      }
      const r=root.getBoundingClientRect()
      drag.ghost.style.transform='translate('+(e.clientX-r.left-31)+'px,'+(e.clientY-r.top-31)+'px)'

    }
    root.onpointercancel=root.onpointerup=end
    root.onlostpointercapture=e=>{if(!e.buttons)end(e)}
  }
  return {render,reset,ring,bind}
}
