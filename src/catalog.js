import {derive,monsterStats,hitChance,mitigate} from './stats.js'
import {droidGoods} from './droid.js'
export const slots=['Headgear','Overhead-Gear','Facegear','Neckgear','Bodygear','Mainhand-Gear','Offhand-Gear','Leggear','Footgear','Handgear','Wristgear','Auragear']
export const jobs=['Beginner','Vanguard']
export const compatible=(id,job)=>id===5||id===6?!job:id>=14?!!job:true
export const strike=p=>p.gear.includes(14)?'thrust':p.gear.includes(15)?'slash':p.gear.includes(5)?'scan':'punch'
// Fraction of the basic attack clip at which damage and the visual hit coincide.
export const attackContact={thrust:.4,slash:.5,scan:.4}
// Right and left contacts for the two successive unarmed Beginner attacks.
export const punchContacts=[[.27,.72],[.31,.56]]
export const basicRange=mode=>mode==='scan'?4.2:2.05
export const starter=[3,4,5,6,7,8,9,10]
export const items=[
  ['Orbit Shell','หมวกสำรวจชั้นบรรยากาศ','def',2],
  ['Halo Relay','เสาสัญญาณวงโคจร','pulse',4],
  ['Echo Visor','แว่นวิเคราะห์แร่','atk',2],
  ['Thermal Collar','ปกเสื้อปรับอุณหภูมิ','def',1],
  ['Pioneer Vest','เสื้อสำรวจพร้อมเป้เก็บแร่','def',2],
  ['Pulse Reader','เครื่องสแกนคลื่นแร่','pulse',3,'neutral'],
  ['Prism Cell','กระบอกผลึกพลังงาน','heal',3],
  ['Drift Cargo','กางเกงเสริมเกราะเข่า','def',1],
  ['Trek Boots','รองเท้าสำรวจผิวดาว','speed',5],
  ['Link Gloves','ถุงมือควบคุมอุปกรณ์','atk',2],
  ['Field Band','สายรัดข้อมือเก็บข้อมูล','heal',2],
  ['Aether Ring','วงแหวนพลังงานจาก Elite','atk',6],
  ['Rare Earth Stone','ตัวอย่างสำหรับหน่วยวิจัย','',0],
  ['Elite Core','แก่นพลังงานของสิ่งมีชีวิต Elite','',0],
  ['Shard Knife','มีดผลึกขนาดสั้นจาก Luma Fields ใช้ท่าโจมตีพุ่งแทง','atk',5,'dark'],
  ['Dusk Saber','ดาบแสงจากแร่ม่วงของ Violet Reach ใช้ท่าโจมตีฟันโค้ง','atk',7,'water'],
  ['Orbit Guard','โล่สนามพลังของหน่วยสำรวจแนวหน้า เพิ่มพลังป้องกัน','def',3],
  ['Life Tonic','ฟื้นฟู HP ทันที','hp',45],
  ['Azure Tonic','ฟื้นฟู SP ทันที','energy',35],
  ['Solar Tonic','เพิ่มพลังโจมตี 60 วินาที','boost',6],
  // Items 20–29 are AI-Droid batteries and the ores it digs.
  ...droidGoods
].map(([name,description,stat,value,element=null,kind],id)=>({id,name,description,stat,value,element,category:kind??(id>=17?'usable':id===12||id===13?'quest':'gear'),cooldown:id>=17&&id<20?(id===19?60:8):0,slot:id>=17?null:slots[id>=14?(id===16?6:5):id]??null}))
// Seconds to gather each ore, keyed by the deposit's item id.
export const gatherSeconds={12:2}
export const statNames={atk:'ATK',def:'DEF',speed:'SPD %',pulse:'Pulse',heal:'Regen'}
export const skills=[
  {id:0,name:'Star Punch',base:8,growth:5,scaling:3,cooldown:.64,stat:'atk',max_rank:10},
  {id:1,name:'Nova Pulse',element:'spirit',base:25,growth:12,scaling:3,cooldown:5,stat:'pulse',max_rank:10},
  {id:2,name:'Regen',base:20,growth:10,scaling:0,cooldown:12,stat:'heal',max_rank:10},
  {id:3,name:'Flux',base:22,growth:4,scaling:0,cooldown:16,stat:'energy',max_rank:10},
  {id:4,name:'Prism Ward',base:2,growth:1,scaling:0,cooldown:18,stat:'ward',max_rank:10},
  {id:5,name:'Comet',element:'fire',base:17,growth:7,scaling:3,cooldown:2.5,stat:'atk',max_rank:10}
].map((s,id)=>({element:null,...s,cost:[0,12,10,0,8,6][id],role:['normal','active','hp','sp','buff','active'][id]}))
export const quests=[
  {id:0,name:'ภารกิจสำรวจ',objective:'เก็บ Rare Earth Stone',goal:3,xp:80,field:'stone'},
  {id:1,name:'บันทึกชีวภาพ',objective:'กำจัดสิ่งมีชีวิตต่างดาว',goal:5,xp:65,field:'kills'},
  {id:2,name:'คลื่นผิดปกติ',objective:'เก็บ Elite Core',goal:1,xp:120,field:'cores'}
]
export const maps=[{id:0,name:'Gadolinium Base'},{id:1,name:'Gadolinium Settlement'}]
export const zones=[
  {id:0,name:'Aurora Basin',terrain:'ที่ราบสปอร์',level:1},
  {id:1,name:'Luma Fields',terrain:'ทุ่งผลึก',level:3},
  {id:2,name:'Violet Reach',terrain:'รอยแยกสีม่วง',level:6}
]
// Species ids are stable modelling keys shared by both tiers.
export const families=[
 ['Velora','earth',0,1,44,7,23],['Nimbi','water',0,1,50,8,25],['Fenn','fire',0,2,62,9,30],['Clove','wind',0,2,70,10,32],
 ['Myla','earth',1,1,48,9,30],['Aster','fire',1,3,80,12,38],['Rook','neutral',1,4,104,14,50],['Orbis','wind',1,4,93,13,47],
 ['Tauri','spirit',2,6,158,18,66],['Vesper','dark',2,6,145,19,70],['Mirra','holy',2,7,172,20,80],['Koru','dark',2,8,210,22,96]
]
// Early monsters gained HP when stat points arrived (players start with 50 points).
export const toughness=level=>Math.max(1,2.6-.2*(level-1))
export const monsters=families.flatMap(([name,element,zone,level,hp,attack,xp],species)=>[0,1].map(elite=>({
 id:species*2+elite,name,element,zone,species,elite,nocturnal:species%2,level:level+elite*3,
 hp:Math.round(hp*(elite?2.35:1)*toughness(level+elite*3)),attack:Math.round(attack*(elite?1.55:1)),xp:xp*(elite?3:1),
 respawn:elite?29:11,drop_id:elite?13:null
})))
export const drops=monsters.flatMap(m=>[
  {monster:m.id,item:17+m.species%3,chance:40},
  ...(m.elite?[{monster:m.id,item:13,chance:100}]:[])
]).map((r,id)=>({id,...r}))
export const catalog={items,skills,monsters,quests,zones,maps,drops}
export function syncCatalog(next){
  if(next)for(const key of Object.keys(catalog))catalog[key].splice(0,catalog[key].length,...next[key])
}
export function attackElement(p,skill=0,db=catalog){
  if(db.skills[skill]?.element)return db.skills[skill].element
  const weapon=p.gear.find(id=>db.items[id]?.slot==='Mainhand-Gear')
  return db.items[weapon]?.element??'neutral'
}
export function bonus(p,stat,db=catalog){
  return p.gear.reduce((sum,id)=>sum+(db.items[id]?.stat===stat?db.items[id].value:0),0)
}
// The attack a skill draws from the primary stats. A Pulse Reader basic attack and Comet are ranged.
export function statAttack(p,id,db=catalog,d=derive(p)){
  const s=db.skills[id]
  if(s.stat==='pulse')return d.matk
  if(s.stat!=='atk')return 0
  return id===5||strike(p)==='scan'?d.ranged:d.melee
}
// Skill scaling is the stat weight: 3 means 100% of the stat attack.
export function power(p,id,db=catalog,attack=statAttack(p,id,db)){
  const s=db.skills[id]
  return Math.round(s.base+s.growth*(p.ranks[id]??1)+attack*s.scaling/3+bonus(p,s.stat,db)+([0,1,5].includes(id)?p.boost??0:0))
}
export function stats(p,db=catalog){
  return {atk:power(p,0,db),def:bonus(p,'def',db)+(p.ward||0),speed:100+bonus(p,'speed',db)}
}
// One attack against a monster definition, before the element multiplier.
// Basic attacks: perfect dodge first (beats crit and perfect hit), then crit (ignores Flee), perfect hit, Hit vs Flee.
// Skills always hit. Pen -> DEF % -> DEF + -> crit/Overload. Returns {text} on a miss.
export function attackRoll(p,spec,skill,db=catalog,chance=Math.random){
  const d=derive(p),t=monsterStats(spec),s=db.skills[skill]
  const magic=s.stat==='pulse',basic=skill===0
  if(basic&&chance()*100<t.dodge)return {text:'หลบ'}
  const burst=chance()*100<(magic?d.overRate:d.critRate)
  if(basic&&!burst&&chance()*100>=d.sure&&chance()*100>=hitChance(d.hit,t.flee))return {text:'พลาด'}
  const attack=magic?d.matkMin+(d.matkMax-d.matkMin)*chance():statAttack(p,skill,db,d)
  const base=mitigate(power(p,skill,db,attack),magic?{defPct:t.mdefPct,def:t.mdef,pen:d.mpen,burst,mult:d.overMult,skill:!basic}
    :{defPct:t.defPct,def:t.def,pen:d.pen,burst,mult:d.critMult,skill:!basic})
  return {base,flag:burst?(magic?{overload:true}:{critical:true}):undefined}
}
