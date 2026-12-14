// Saved haircut IDs follow menu order. Keep the original ten in place.
const originalCuts=['Drift','Comet','Halo bob','Twin orbit','Cinder','Tide','Meteor','Lunar','Breeze','Nova']
export const firstMasterCut=originalCuts.length
export const masterCuts=[
  'Buzz','Wave fade','Swoop','Curtains','Ripple','Short locs','Bangs bob',
  'Silk bob','Feather','Cascade','High pony','Siren','Cloud','Gold locs'
]
export const cuts=[...originalCuts,...masterCuts]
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
