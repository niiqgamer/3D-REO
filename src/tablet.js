import {catalog,bonus,statNames,power,stats,jobs,attackElement} from './catalog.js'
import {elements,elementScale} from './elements.js'
import {maxHP,XP} from './game.js'
import {icon} from './icons.js'
import {inventory} from './inventory.js'
import {maxSP,skillXP} from './field.js'
import {glove,skillArt,elementTag} from './gear-art.js'

const $=id=>document.getElementById(id)
import {load} from './network.js'
const tabs=['Inventory','Stats','Quests','Skills']
const titles=['Inventory','Stats','Research log','Skills']
const tabletIcon=name=>`<img class="tablet-icon" src="public/tablet-${name}.png" alt="" draggable="false">`
const htmlText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function elementChart(){
  const order=['wind','water','fire','earth','spirit','holy','dark','neutral']
  const headings=order.map(key=>`<th scope="col"><span>${elements[key].name}</span></th>`).join('')
  const rows=order.map(a=>{
    const cells=order.map(b=>{
      const factor=elementScale(a,b)
      return `<td data-factor="${factor}">${factor===1?'–':factor===.5?'½':'×'+factor}</td>`
    })
    return `<tr><th scope="row">${elementTag(a)}</th>${cells.join('')}</tr>`
  })
  return `<table><thead><tr><th>โจมตี ↓</th>${headings}</tr></thead><tbody>${rows.join('')}</tbody></table>`
}
export function tablet({view,client,self,close,navigate}){
  const opt=view.options,send=client.send
  let section=0,stamp,chartOpen=false
  const bag=inventory(self,send,showTab)
  const renderProfile=()=>{
    const p=self()
    $('career').textContent=jobs[p.job]
    $('owner').textContent=p.name
    $('level').textContent='Lv. '+p.lv
    for(const key of ['scandium','yttrium'])$(key).textContent=(client.wallet?.[key]??0).toLocaleString('en-US')
    if($('mana'))$('mana').textContent=Math.floor(p.energy)+' / '+maxSP(p.lv)
    if($('life'))$('life').textContent=Math.ceil(p.hp)+' / '+maxHP(p.lv)
  }
  function questTarget(id){
    const p=self()
    const candidates=client.state.enemies.filter(m=>m.hp&&Boolean(m.elite)===(id===2))
    const limit=p.lv+(id===2?3:0)
    const score=m=>Math.max(0,m.level-limit)*120+Math.hypot(m.x-p.x,m.z-p.z)
    return candidates.sort((a,b)=>score(a)-score(b))[0]
  }
  function quests(){
    const p=self()
    $('pageContent').innerHTML=`<div class="taskList">${catalog.quests.map(q=>{
      const n=p[q.field],ready=n>=q.goal
      const target=q.id&&!ready?questTarget(q.id):null
      const hint=target?' · '+htmlText(catalog.monsters[target.type].name)+' Lv. '+target.level:''
      return `<div class="record"><div class="row"><b>${htmlText(q.name)}</b><strong>+${q.xp} XP</strong></div>
       <p>${htmlText(q.objective)} · ${Math.min(n,q.goal)} / ${q.goal}${hint}</p>
       <div class="row"><div class="meter"><i style="width:${Math.min(n/q.goal,1)*100}%"></i></div>
       <button class="main ${ready?'hot':''}" ${q.id===0?'id="navigate"':''} data-job="${q.id}">${q.id===0?ready?'ไปส่งที่ฐาน':'ไปเก็บหิน':ready?'รับรางวัล':!target?'รอเกิดใหม่':q.id===2?'ค้นหา Elite':'หาเป้าหมาย'}</button></div></div>`
    }).join('')}</div><p>ส่งวิจัยแล้ว ${p.research} ครั้ง · ส่ง Elite Core ครั้งแรกเพื่อรับ Aether Ring</p>`
    $('navigate').onclick=navigate
    for(const id of [1,2])document.querySelector('[data-job="'+id+'"]').onclick=()=>{
      const p=self(),q=catalog.quests[id]
      if(p[q.field]>=q.goal)send({cmd:'claim',id})
      else{
        const target=questTarget(id)
        if(!target){drawTab();return}
        send({cmd:'attack',id:target.id})
        close()
      }
    }
  }
  function skills(){
    const p=self()
    $('pageContent').innerHTML=`<div class="row"><b>แต้มสกิลคงเหลือ</b><strong>${p.sp} แต้ม</strong></div>
      <div class="taskList">${catalog.skills.map(s=>`<div class="line">
       <div class="ability ability${s.id}">${skillArt(s.id)}</div><div><b>${htmlText(s.name)} · Lv. ${p.ranks[s.id]} / ${s.max_rank}</b> ${s.id===0||s.role==='active'?elementTag(attackElement(p,s.id)):''}
        <p>${['โจมตี','พลังรอบตัว','ฟื้น HP','ฟื้น SP','DEF 30 วิ +','โจมตีระยะไกล'][s.id]} ${power(p,s.id)} · ${s.cost} SP · ${s.cooldown} วินาที</p></div>
       <button class="main upgrade" ${p.sp<1||p.ranks[s.id]>=s.max_rank?'disabled':''}>${p.ranks[s.id]>=s.max_rank?'MAX':'+1'}</button></div>`).join('')}</div>
      <p>เมื่อ Base Level หรือ Skill Level เพิ่มจะได้รับ 1 แต้ม อัปสกิลได้จนถึงระดับสูงสุด</p>`
    document.querySelectorAll('.upgrade').forEach((btn,id)=>btn.onclick=()=>{send({cmd:'up',id});btn.disabled=true})
  }
  function attributes(){
    const p=self(),a=stats(p)
    const row=(name,value)=>`<div class="line"><span>${name}</span><b>${value}</b></div>`
    $('pageContent').innerHTML=`<details id="elementChart" ${chartOpen?'open':''}>
      <summary><span>ธาตุอาวุธ ${elementTag(attackElement(p))}</span><span>ตารางธาตุ</span></summary>
      <p>อาวุธกำหนดธาตุโจมตีปกติและป้องกัน สกิลโจมตีใช้ธาตุของสกิลเอง</p>
      ${elementChart()}
      <p>แถวคือผู้โจมตี คอลัมน์คือผู้รับ · ×2 สองเท่า · ½ ครึ่งเดียว · ×0 ไร้ผล · – ปกติ</p>
    </details><h3>Basic Stats</h3>
      <div class="statGrid">${row('HP','<span id="life"></span>')}${row('SP','<span id="mana"></span>')}${row('Skill Lv. '+p.skillLevel,p.skillExp+' / '+skillXP(p.skillLevel))}${row('XP',p.xp+' / '+XP(p.lv))}
      ${row('ATK',a.atk)}${row('DEF',a.def)}${row('SPD',a.speed+'%')}${row('Skill Points',p.sp)}</div>
      <h3>Stats Info</h3><p>ค่าพื้นฐานรวมเลเวลและสกิล + โบนัสจากอุปกรณ์</p>
      ${Object.entries(statNames).map(([key,label])=>{
        const total=({atk:a.atk,def:a.def,speed:a.speed,pulse:power(p,1),heal:power(p,2)})[key]
        const extra=bonus(p,key)
        return row(label,(total-extra)+' + '+extra+' = '+total)
      }).join('')}`
    $('elementChart').ontoggle=e=>{chartOpen=e.target.open}
    renderProfile()
  }
  function showTab(i){
    bag.reset()
    section=i
    opt.pose='idle'
    opt.elevation=0
    $('sectionTitle').textContent=titles[i]
    document.querySelectorAll('[data-tab]').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.tab)===i))
    $('mounts').hidden=i!==0
    $('pageContent').className='tab'+i
    $('readout').scrollTop=0
    drawTab()
  }
  const signature=p=>[...p.gear,'/',p.sp,...p.ranks,p.lv,p.xp,p.stone,p.cores,p.kills,p.research,p.owned.length,p.job,p.ward,p.boost,...Object.values(p.stock),section===2?client.state.enemies.filter(m=>m.hp).length:0].join(':')
  function drawTab(){
    stamp=signature(self())
    bag.ring()
    ;[bag.render,attributes,quests,skills][section]()
  }
  function update(){
    if(!$('owner'))return
    renderProfile()
    if(signature(self())!==stamp)drawTab()
  }
  function open(start=0){
    $('panel').dataset.theme=load('tabletTheme',0)
    $('body').innerHTML=`
    ${glove(false)}${glove(true)}
    <div class="case"><div class="screen">
      <header><h2><img src="public/reo.svg" alt="">My Tablet</h2>
      <nav>${tabs.map((t,i)=>`<button data-tab="${i}">${tabletIcon(t.toLowerCase())}${t}</button>`).join('')}</nav>
      <button id="sleep" aria-label="ปิดแท็บเล็ต">${icon('close')}</button></header>
      <div class="readings">
        <section class="bio">
          <div class="pilot"><div class="row"><strong id="owner"></strong><b id="level"></b></div><span id="career"></span></div>
          <div class="studio"><canvas id="studio" width="530" height="780"></canvas>
          <div id="mounts"></div></div>
        </section>
        <section id="readout"><div class="readout-title row"><h3 id="sectionTitle"></h3><div id="wallet">${['Scandium','Yttrium'].map(name=>`<div title="${name}">${tabletIcon(name.toLowerCase())}<span>${name}</span><b id="${name.toLowerCase()}"></b></div>`).join('')}</div></div>
        <div id="pageContent"></div></section>
      </div>
    </div></div>`
    bag.bind()
    opt.angle=0
    opt.studio=true
    send({cmd:'tablet',open:true})
    $('sleep').onclick=close
    document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>showTab(Number(b.dataset.tab)))
    renderProfile()
    showTab(start)
  }
  return {open,update}
}
