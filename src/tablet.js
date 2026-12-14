import {catalog,bonus,power,stats,jobs,attackElement} from './catalog.js'
import {elements,elementScale} from './elements.js'
import {maxHP,XP} from './game.js'
import {currency} from './hud.js'
import {icon,hudIcon} from './icons.js'
import {inventory} from './inventory.js'
import {maxSP,skillXP} from './field.js'
import {derive,freePoints,statPoints,statKeys,statInfo,statCap,raiseCost} from './stats.js'
import {tabletHands,skillArt,elementTag} from './gear-art.js'

const $=id=>document.getElementById(id)
import {load,store} from './network.js'
const tabs=['Inventory','Stats','Quests','Skills']
const titles=['Inventory','Stats','Research log','Skills']
// Byte and Token reuse the original currency art.
const wallet=[{key:'bytes',name:'Byte',icon:'scandium'},{key:'tokens',name:'Token',icon:'yttrium'}]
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
    for(const {key} of wallet)$(key).textContent=currency(client.wallet?.[key])
    if($('mana'))$('mana').textContent=Math.floor(p.energy)+' / '+maxSP(p)
    if($('life'))$('life').textContent=Math.ceil(p.hp)+' / '+maxHP(p)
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
    const p=self(),a=stats(p),d=derive(p),free=freePoints(p)
    const row=(name,value)=>`<div class="line"><span>${name}</span><b>${value}</b></div>`
    const f=(x,n=0)=>x.toFixed(n)
    const def=bonus(p,'def')+(p.ward||0)
    $('pageContent').innerHTML=`<div class="row statHead"><b>แต้มค่าสถานะคงเหลือ</b><strong>${free} แต้ม</strong><button class="main" id="respec" ${free===statPoints(p.lv)?'disabled':''}>รีเซ็ตฟรี</button></div>
      <div class="taskList statList">${statKeys.map(k=>{
        const info=statInfo[k],v=p.stats[k],cost=raiseCost(v),max=v>=statCap
        return `<div class="line stat-${k}"><span class="statChip">${info.short}</span>
          <div><b>${info.name} <small>${info.th}</small></b><p>${info.tip}</p></div>
          <strong class="statValue">${v}</strong>
          <span class="statCost">${max?'MAX':'ใช้ '+cost}</span>
          <button class="main raise" data-key="${k}" data-n="1" ${max||free<cost?'disabled':''} aria-label="เพิ่ม ${info.name} 1">+1</button>
          <button class="main raise" data-key="${k}" data-n="10" ${max||free<cost?'disabled':''} aria-label="เพิ่ม ${info.name} สูงสุด 10">+10</button></div>`}).join('')}</div>
      <p>Lv. 1 มี 50 แต้ม เลเวลถัดไปได้ floor(เลเวล ÷ 5) + 6 แต้ม ค่าที่สูงขึ้นใช้แต้มต่อขั้นมากขึ้น รีเซ็ตได้ฟรีไม่จำกัดระหว่างทดลองระบบ</p>
      <h3>ค่าสถานะย่อย</h3>
      <div class="statGrid subStats">
        ${row('ATK ตีใกล้ / ไกล',f(d.melee)+' / '+f(d.ranged))}${row('MATK',f(d.matkMin)+' ~ '+f(d.matkMax))}
        ${row('HP','<span id="life"></span>')}${row('SP · Regen','<span id="mana"></span> · '+f(d.regen,1)+'/วิ')}
        ${row('DEF % / +หน่วย',f(d.defPct,1)+'% / '+def)}${row('MDEF % / +หน่วย',f(d.mdefPct,1)+'% / 0')}
        ${row('ASPD','+'+f(d.aspdPct,1)+'%')}${row('Hit / Flee',f(d.hit)+' / '+f(d.flee))}
        ${row('อัตราคริ / ดาเมจคริ',f(d.critRate,1)+'% / ×'+f(d.critMult,2))}${row('Overload / ดาเมจ',f(d.overRate,1)+'% / ×'+f(d.overMult,2))}
        ${row('เจาะ DEF / MDEF',f(d.pen,1)+'% / '+f(d.mpen,1)+'%')}${row('หลบ / แม่นยำสมบูรณ์',f(d.dodge,1)+'% / '+f(d.sure,1)+'%')}
      </div>
      <h3>สกิลและอุปกรณ์</h3>
      <div class="statGrid">${row('Skill Lv. '+p.skillLevel,p.skillExp+' / '+skillXP(p.skillLevel))}${row('XP',p.xp+' / '+XP(p.lv))}
        ${row('Star Punch',a.atk)}${row('Nova Pulse',power(p,1))}${row('ความเร็วเดิน',a.speed+'%')}${row('Skill Points',p.sp)}</div>
      <details id="elementChart" ${chartOpen?'open':''}>
      <summary><span>ธาตุอาวุธ ${elementTag(attackElement(p))}</span><span>ตารางธาตุ</span></summary>
      <p>อาวุธกำหนดธาตุโจมตีปกติและป้องกัน สกิลโจมตีใช้ธาตุของสกิลเอง ธาตุคูณหลังสุดหลังหักเกราะและคริ</p>
      ${elementChart()}
      <p>แถวคือผู้โจมตี คอลัมน์คือผู้รับ · ×2 สองเท่า · ½ ครึ่งเดียว · ×0 ไร้ผล · – ปกติ</p>
    </details>`
    $('elementChart').ontoggle=e=>{chartOpen=e.target.open}
    // The first press arms the reset; the second, within 4 seconds, sends it.
    const respec=$('respec')
    respec.onclick=()=>{
      if(respec.dataset.armed){send({cmd:'respec',confirm:true});respec.disabled=true;return}
      respec.dataset.armed='1'
      respec.textContent='กดอีกครั้งเพื่อยืนยัน'
      respec.classList.add('hot')
      setTimeout(()=>{if(respec.isConnected&&!respec.disabled){delete respec.dataset.armed;respec.textContent='รีเซ็ตฟรี';respec.classList.remove('hot')}},4000)
    }
    document.querySelectorAll('.raise').forEach(btn=>btn.onclick=()=>{
      send({cmd:'stat',key:btn.dataset.key,n:Number(btn.dataset.n)})
      document.querySelectorAll('.raise').forEach(b=>{b.disabled=true})
    })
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
  const signature=p=>[...p.gear,'/',p.sp,...statKeys.map(k=>p.stats?.[k]),...p.ranks,p.lv,p.xp,p.stone,p.cores,p.kills,p.research,p.owned.length,p.job,p.ward,p.boost,...Object.values(p.stock),p.droid?.battery>=100,section===2?client.state.enemies.filter(m=>m.hp).length:0].join(':')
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
    const themes=['ลาเวนเดอร์','ฟ้าทะเล','มิ้นต์','กุหลาบ','อำพัน','กรมท่า','พลัมลายจุด','มิ้นต์ลายทาง',
      'ดินเผา','สนทะเล','ไอริส','หมอกคราม','วงโคจร','ตารางหมากรุก','คลื่นทราย','หมู่ดาว']
    const theme=load('tabletTheme',0)
    $('panel').dataset.theme=theme
    $('body').innerHTML=`
    ${tabletHands}
    <div class="case"><div class="screen">
      <header><h2><img src="public/reo.svg" alt="">My Tablet<button id="skinPicker" aria-label="สีและลายแท็บเล็ต" data-hint="สีและลายแท็บเล็ต" popovertarget="skins">${hudIcon('palette')}</button></h2>
      <section id="skins" popover="auto" aria-label="สีและลายแท็บเล็ต">
        <strong>สีและลายแท็บเล็ต</strong>
        <div class="themes">${themes.map((name,i)=>`<button data-theme="${i}" aria-pressed="${i===theme}">${name}</button>`).join('')}</div>
      </section>
      <nav>${tabs.map((t,i)=>`<button data-tab="${i}">${hudIcon(['bag','character','quest','skills'][i])}${t}</button>`).join('')}</nav>
      <button id="sleep" aria-label="ปิดแท็บเล็ต">${icon('close')}</button></header>
      <div class="readings">
        <section class="bio">
          <div class="pilot"><div class="row"><strong id="owner"></strong><b id="level"></b></div><span id="career"></span></div>
          <div class="studio"><canvas id="studio" width="530" height="780"></canvas>
          <div id="mounts"></div></div>
        </section>
        <section id="readout"><div class="readout-title row"><h3 id="sectionTitle"></h3><div id="wallet">${wallet.map(({key,name,icon})=>`<div>${tabletIcon(icon)}<b id="${key}"></b> <span>${name}</span></div>`).join('<i aria-hidden="true">|</i>')}</div></div>
        <div id="pageContent"></div></section>
      </div>
    </div></div>`
    const skins=$('skins')
    skins.onbeforetoggle=e=>{
      if(e.newState!=='open')return
      const rect=$('skinPicker').getBoundingClientRect()
      skins.style.left=Math.max(10,Math.min(innerWidth-356,rect.left-16))+'px'
      skins.style.top=rect.bottom+7+'px'
    }
    skins.onclick=e=>{
      const pick=e.target.closest('button[data-theme]')
      if(!pick)return
      store('tabletTheme',Number(pick.dataset.theme))
      $('panel').dataset.theme=pick.dataset.theme
      for(const b of skins.querySelectorAll('button'))b.setAttribute('aria-pressed',b===pick)
    }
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
