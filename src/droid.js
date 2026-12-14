// AI-Droid: the companion that flies beside the player and digs ore.
// Shared by the solo simulation, the server and the client UI.

// Batteries (5 sizes) and the ores only the droid can dig, appended to the item catalog.
export const cells=[20,21,22,23,24]
export const ores=[25,26,27,28,29]
export const droidGoods=[
  ['Nano Ion Cell','เซลล์ไอออนขนาดเม็ดยา เสียบเติมไฟได้ทันที ชาร์จแบต AI-Droid 10%','battery',10,null,'battery'],
  ['Graphene Pulse Pack','แผงกราฟีนลายรังผึ้งที่ปล่อยพลังเป็นจังหวะ ชาร์จแบต AI-Droid 25%','battery',25,null,'battery'],
  ['Quantum Flux Capsule','แคปซูลกักอนุภาคที่สั่นอยู่ในสองสถานะพร้อมกัน ชาร์จแบต AI-Droid 50%','battery',50,null,'battery'],
  ['Fusion Prism Core','ปริซึมฟิวชันขนาดฝ่ามือที่จุดไฟดาวจิ๋วไว้ข้างใน ชาร์จแบต AI-Droid 75%','battery',75,null,'battery'],
  ['Singularity Heart','หลุมดำจิ๋วในวงแหวนแม่เหล็ก ชาร์จแบต AI-Droid เต็ม 100%','battery',100,null,'battery'],
  ['Basalt Grit','เศษหินบะซอลต์จากชั้นผิวดาว ขุดเจอได้ทุก Model','',0,null,'ore'],
  ['Cerium Flake','เกล็ดซีเรียมสีเงิน ขัดแล้วเงาเหมือนกระจก','',0,null,'ore'],
  ['Neodymium Nugget','ก้อนนีโอดิเมียมที่ดูดเศษโลหะเข้าหาตัวเอง พบตั้งแต่ Model 5','',0,null,'ore'],
  ['Europium Glowstone','หินยูโรเพียมเรืองแสงสีส้มแดงในที่มืด พบตั้งแต่ Model 12','',0,null,'ore'],
  ['Lutetium Prism','ปริซึมลูทีเทียม แร่หายากที่สุดใต้ Gadolinium พบตั้งแต่ Model 20','',0,null,'ore']
]
// Preview Byte values and rarity (1 Common … 5 Legendary), indexed from item 20.
export const droidPrices=[60,140,300,480,700,8,18,45,120,320]
export const droidRanks=[1,2,3,4,5,1,1,2,3,4]
export const starterStock={17:5,18:5,19:2,20:3,21:1}

export const maxModel=50
export const droidShells=['Prism','Classic']
export const droidColors=[
  // Save order is fixed. Light, body and shadow stops for each crystal.
  {name:'มุก',light:'#c3ffff',tint:'#f2f6ff',deep:'#9284ff',trim:'#ffbe39'},
  {name:'ฟ้า',light:'#83ffff',tint:'#17bcff',deep:'#3834df'},
  {name:'ม่วง',light:'#ffbbff',tint:'#b469ff',deep:'#5118bf'},
  {name:'ชมพู',light:'#ffd1ad',tint:'#ff529c',deep:'#bb106e'},
  {name:'ทอง',light:'#fff9a2',tint:'#ffb51a',deep:'#ed5015',trim:'#ff991c'},
  {name:'มิ้นต์',light:'#ceff93',tint:'#32efb2',deep:'#008299'}
]
export const maxShare=20
export const droidXP=model=>100+50*(model-1)
// One dig cycle costs 1% battery, so a full battery digs for about 16.7 minutes.
export const digSeconds=10
export const drainPerSecond=.1
// Following the player in a safe zone or town trickles 1% every 6 seconds.
export const restCharge=1/6
// EXP the droid earns for each find, by ore tier, plus an empty cell and a gear find.
export const findXP=[3,4,6,9,14]
export const emptyXP=1,gearXP=20

// The droid digs a new grid cell each cycle, spiralling out from where it was told to dig.
// Cells are 1.5 units wide, the spiral reaches 8 rings (17 × 17 cells) and a dug cell refills after 30 minutes.
export const digCell=1.5
export const digRings=8
export const digRefill=1800
export const spiral=[]
for(let r=0;r<=digRings;r++){
  const ring=[]
  for(let dx=-r;dx<=r;dx++)for(let dz=-r;dz<=r;dz++)if(Math.max(Math.abs(dx),Math.abs(dz))===r)ring.push([dx,dz])
  ring.sort((a,b)=>Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0]))
  spiral.push(...ring)
}
export const cellIndex=v=>Math.round(v/digCell)

// What each zone of Gadolinium Base can yield. Placeholder gear pools until each map gets its own table.
export const digTables=[
  {zone:0,name:'Aurora Basin',gear:[0,3,7,8]},
  {zone:1,name:'Luma Fields',gear:[2,9,10,14]},
  {zone:2,name:'Violet Reach',gear:[1,4,15,16]}
]
// Some cells hold nothing. Higher models find empty ground less often and gear more often.
export const emptyChance=model=>Math.max(.2,.35-.003*(model-1))
export const gearChance=model=>.015+.0005*(model-1)
export const unlock=[1,1,5,12,20]
const weight0=[60,30,12,6,3],growth=[-.02,.02,.06,.08,.1]
export const cellCharge=id=>[10,25,50,75,100][cells.indexOf(id)]??0

// Relative odds of each ore tier at a model level. Higher models shift weight toward rarer ore.
export function findWeights(model){
  return ores.map((_,t)=>model<unlock[t]?0:Math.max(t?0:10,weight0[t]*(1+growth[t]*(model-unlock[t]))))
}
export function findOdds(model){
  const w=findWeights(model),sum=w.reduce((a,b)=>a+b,0)
  return w.map(v=>v/sum)
}
// Chance that a find yields a second piece, and that a Nano Ion Cell turns up too.
export const doubleChance=model=>Math.min(.5,(model-1)*.01)
export const cellChance=.03
// Share of cells that hold nothing, a gear piece, or ore, matching the roll order in rollFind.
// With no gear left to find, the gear roll falls through to ore.
export function cellOdds(model,gearLeft=true){
  const empty=emptyChance(model),gear=gearLeft?(1-empty)*gearChance(model):0
  return {empty,gear,ore:1-empty-gear}
}
// Chance per cell of every item the droid can turn up, for the tablet's find list.
export function findList(model,pool=[]){
  const {empty,gear,ore}=cellOdds(model,pool.length>0),odds=findOdds(model)
  return {empty,items:[
    ...ores.map((item,t)=>({item,kind:'ore',chance:ore*odds[t],unlock:unlock[t]})),
    {item:cells[0],kind:'cell',chance:ore*cellChance,unlock:1},
    ...pool.map(item=>({item,kind:'gear',chance:gear/pool.length,unlock:1}))
  ]}
}
// Average Byte value of one cell from ore and bonus cells, gear excluded.
export function digValue(model){
  const {empty,ore}=cellOdds(model)
  return ore*findOdds(model).reduce((sum,p,t)=>sum+p*droidPrices[5+t],0)*(1+doubleChance(model))+(1-empty)*cellChance*droidPrices[0]
}
// Rolls in a fixed order: empty, gear, ore tier, second piece, bonus cell.
// `pool` lists gear still worth finding; with none left a gear roll becomes ore.
export function rollFind(model,chance=Math.random,pool=[]){
  if(chance()<emptyChance(model))return {kind:'empty',tier:-1}
  const gear=chance()<gearChance(model)
  if(gear&&pool.length)return {kind:'gear',tier:5,item:pool[Math.min(pool.length-1,Math.floor(chance()*pool.length))],count:1}
  const w=findWeights(model)
  let r=chance()*w.reduce((a,b)=>a+b,0),tier=0
  while(tier<w.length-1&&r>=w[tier]){r-=w[tier];tier++}
  const count=1+(chance()<doubleChance(model)?1:0)
  return {kind:'ore',tier,item:ores[tier],count,cell:chance()<cellChance}
}

const defaultName='AI-Droid'
export function droidName(name){
  if(typeof name!=='string')return null
  const clean=name.trim().replace(/\s+/g,' ')
  return /^[\p{L}\p{M}0-9_\- ]{2,14}$/u.test(clean)?clean:null
}
export function droidState(raw){
  const d=raw&&typeof raw==='object'?raw:{}
  const int=(v,min,max,def)=>Number.isInteger(v)?Math.max(min,Math.min(max,v)):def
  const model=int(d.model,1,maxModel,1)
  return {
    name:droidName(d.name)??defaultName,
    shell:droidShells.includes(d.shell)?d.shell:'Prism',
    color:int(d.color,0,droidColors.length-1,0),
    model,
    exp:model>=maxModel?0:Math.max(0,Math.min(droidXP(model)-1,Number.isFinite(d.exp)?Math.floor(d.exp):0)),
    share:int(d.share,0,maxShare,0),
    battery:Number.isFinite(d.battery)?Math.max(0,Math.min(100,d.battery)):100,
    at:int(d.at,1,95,20),
    cells:Array.isArray(d.cells)?cells.filter(id=>d.cells.includes(id)):[...cells]
  }
}
