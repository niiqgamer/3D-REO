// Saved haircut IDs follow menu order. Keep the original ten in place.
const originalCuts=['Drift','Comet','Halo bob','Twin orbit','Cinder','Tide','Meteor','Lunar','Breeze','Nova']
export const firstMasterCut=originalCuts.length
export const masterCuts=[
  'Buzz','Wave fade','Swoop','Curtains','Ripple','Short locs','Bangs bob',
  'Silk bob','Feather','Cascade','High pony','Siren','Cloud','Gold locs'
]
// Meshy wigs from models/hairs, in the same order as src/wigs.js.
export const firstWigCut=firstMasterCut+masterCuts.length
export const wigCuts=[
  'Wavy Bob','Soft Locs','Blunt Bob','Long Fringe','Layer Shag','Windswept',
  'Side Braid','Low Pony','Messy Bun','Long Layers','Long Waves','Quiff'
]
export const cuts=[...originalCuts,...masterCuts,...wigCuts]
// Retired cuts keep their IDs so old saves still draw, but leave the menus:
// Tide, Breeze, Curtains and Cloud.
export const retiredCuts=new Set([5,8,13,22])
export const cutChoices=cuts.map((_,i)=>i).filter(i=>!retiredCuts.has(i))
// Hair colours as [root shade, base, tip highlight, name]. Saved hairId
// values index this list: add new colours at the end.
export const hairPalette=[
  ['#523461','#6e4a85','#9f70c1','ม่วง'],['#222741','#353958','#534c77','กรมท่า'],['#b16836','#f69649','#ffd073','ส้ม'],
  ['#16131c','#29242f','#4d4659','ดำ'],['#3d2418','#5e3a26','#8f5f3f','น้ำตาล'],['#7a4a26','#a8703f','#d9a46b','คาราเมล'],
  ['#b0853a','#e2bd6a','#fbe8ab','บลอนด์'],['#6e1f22','#a8343a','#e3635f','แดง'],['#b0506f','#e88aa8','#ffc6d8','ชมพู'],
  ['#2e5f96','#4f93d1','#a1d5f6','ฟ้า'],['#2d7468','#4fb39f','#a8e9d6','มิ้นต์'],['#6f7486','#a9aec0','#e8ebf3','เงิน'],
  ['#4a1426','#7d2442','#b8506e','ไวน์'],['#14513a','#1f7f58','#5cc195','มรกต'],['#7c68ae','#ad97e0','#e2d6fb','ลาเวนเดอร์']
]
export const hairColors=hairPalette.length
// Eye colours as [iris, name], in the same order and names as the hair
// colours so the two rows line up. Saved eyeColor values index this list:
// add new colours at the end.
export const eyePalette=[
  ['#8457cf','ม่วง'],['#34508f','กรมท่า'],['#e07a2e','ส้ม'],['#2f2633','ดำ'],['#6b3a2c','น้ำตาล'],['#b0702e','คาราเมล'],
  ['#d6a531','ทอง'],['#c8384a','แดง'],['#e06fa3','ชมพู'],['#3f8fe0','ฟ้า'],['#35b0a0','มิ้นต์'],['#8a93a8','เงิน'],
  ['#8c2645','ไวน์'],['#1f8a5e','มรกต'],['#a58be0','ลาเวนเดอร์']
]
export const eyeColors=eyePalette.length
// Skin tones and explorer suit colours. Saved skin and suit values index
// these lists: add new entries at the end. skinOrder lists them light to
// dark for the menus. Suit colours: top, trousers, boots, accent.
export const skins=['#edaf90','#b97453','#754337','#ffd2ac','#f7c9b0','#d8946a','#4e2a23']
export const skinNames=['พีช','น้ำผึ้ง','น้ำตาลเข้ม','ครีม','ชมพูอ่อน','แทน','โกโก้']
export const skinOrder=[3,4,0,5,1,2,6]
export const outfits=[
  ['#f1e2cc','#e98a52','#c45f37','#f2b744'],
  ['#58c5db','#33749b','#abedea','#ff916c'],
  ['#9c83e7','#635290','#d8c0ff','#ffd97e'],
  ['#f6bc4e','#cc7138','#ffe199','#6cdbdf'],
  ['#74c98f','#2f7457','#c9f0b8','#ffb15e'],
  ['#f39cbc','#b75482','#ffe0ea','#8fd8ff'],
  ['#4a4458','#2a2733','#8be0d0','#ff8a6a']
]
export const outfitNames=['ครีมส้ม','ฟ้า','ม่วง','เหลือง','เขียว','ชมพู','ดำ']
export const faces=['Dawn','Iris','Ember','Fern','Sky','Onyx','Sol','Frost','Dusk','Rose']
export function sculptCut(t,id,shade,base,tip,helmet){
  const b='head',scale=helmet?.84:1
  const orb=(c,x,y,z,w,h,d,a=0)=>t.ball(b,c,x*scale,y*scale,z*scale,w*scale,h*scale,d*scale,[0,0,a],14,10)
  const lock=(c,pts,r,depth=1)=>t.tuft(b,c,pts.map(p=>p.map(v=>v*scale)),r.map(v=>v*scale),depth,10,10)
  const sides=[-1,1]
  for(const s of sides)lock(shade,[[.31*s,.48,.1],[.49*s,.29,.218],[.515*s,.046,.146],[.481*s,-.094,.139]],[.143,.128,.083,.012])
  if([2,3,7].includes(id)){
    for(let j=-4;j<=4;j++){
      const a=j*.357,x=Math.sin(a),z=-Math.cos(a),length=id===7?.84:id===2?.415:.207
      lock(j%2?base:shade,[[x*.36,.434,z*.33-.078],[x*.514,.187,z*.512-.097],[x*.543,-length*.74,z*.554-.125],[x*.478,-length,z*.485-.163]],[.105,.166,.156,.03],1.21)
    }
  }
  if(id===1||id===6){
    for(let j=-2;j<=2;j++){
      const x=j*.213,h=1.056-Math.abs(j)*.14
      lock(j===0?tip:base,[[x*.92,.297,.275],[x,.51,.373],[x*1.21,h*.844,.161],[x*1.57+(id===1?.25:0),h,-.187]],[.084,.154,.124,.005],1.5)
    }
    if(id===6)for(const s of sides)for(let j=0;j<3;j++)lock(shade,[[s*.254,.39,-.14],[s*.568,.47-j*.139,-.218],[s*.871,.597-j*.207,-.345]],[.13,.176,.006])
  }else if(id===4){
    for(let j=0;j<12;j++){
      const a=j*.5236
      orb(j%3?base:shade,.491*Math.sin(a),.367+.071*Math.cos(a*3),.392*Math.cos(a)-.023,.208,.224,.219)
    }
    for(let j=-1;j<=1;j++)orb(base,j*.292,.615-j*j*.087,.052,.252,.243,.319)
    orb(tip,.318,.574,.367,.118,.11,.105)
  }else if(id===2||id===3){
    for(let j=-3;j<=3;j++){
      const x=j*.15
      lock(j===-2?tip:base,[[x*.7,.57,.127],[x,.429,.459-x*x],[x,.187,.514-x*x],[x-.026,.116-Math.abs(j)*.018,.47-x*x]],[.096,.14,.106,.022])
    }
    if(id===3)for(const s of sides){
      orb(shade,s*.567,.526,-.165,.302,.295,.274)
      orb(base,s*.563,.576,-.135,.279,.27,.277)
      orb(tip,s*.671,.659,.083,.093,.056,.044,.39*s)
    }
  }else{
    const dir=id===8?-1:1
    for(const s of sides){
      const fringe=id===7?.06:id===9?.167:.128
      lock(base,[[.061*s,.608,.123],[.236*s,.491,.448],[.462*s,.207,.338],[.536*s,fringe,.286]],[.082,.207,.139,.013],1.2)
    }
    if(id===5||id===8){
      lock(base,[[-dir*.421,.343,.27],[-dir*.169,.594,.378],[dir*.199,.357,.506],[dir*.562,.062,.292],[dir*.715,.164,.201]],[.068,.172,.218,.108,.004])
      lock(tip,[[-dir*.314,.487,.379],[0,.559,.558],[dir*.318,.296,.599],[dir*.507,.164,.435]],[.021,.08,.067,.003])
    }
    if(id===5)for(const s of sides){
      lock(shade,[[s*.37,.324,.027],[s*.517,.052,-.16],[s*.625,-.223,-.268],[s*.791,-.123,-.321]],[.108,.162,.119,.008])
      lock(base,[[s*.32,.263,-.089],[s*.489,-.085,-.25],[s*.499,-.431,-.297],[s*.673,-.378,-.392]],[.169,.172,.104,.029])
    }
    if(id===8){
      lock(base,[[-.263,.519,.088],[.103,.718,.125],[.423,.689,.063],[.547,.831,-.052]],[.106,.147,.079,.003])
      lock(tip,[[.012,.53,.407],[.193,.694,.367],[.387,.695,.309],[.542,.788,.213]],[.101,.079,.044,.004])
    }
    if(id===7){
      orb(base,0,.678,-.219,.27,.241,.26)
      orb(tip,0,.586,-.26,.293,.071,.265)
    }
    if(id===9){
      for(let i=-1;i<=1;i++)lock(i?base:tip,[[0,.496,-.226],[.056,.743,-.345],[i*.167,.782,-.626],[i*.281,.259,-.934],[i*.29,-.299,-.867]],[.139,.193,.228,.17,.011])
      orb(tip,0,.703,-.212,.252,.083,.202)
    }
  }
}
export const fashions=['สำรวจ','เดินป่า','วิ่งเทรล','ชุดฝึก']
