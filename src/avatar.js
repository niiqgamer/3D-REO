import * as T from 'three'
import {loft, sweep, orb, box, tint} from './forms.js'
import {sculptCut} from './cuts.js'
import {mineralKit,combatPose} from './combat.js'
import {starter,strike} from './catalog.js'
import {portraitMap} from './face.js'

export const outfits=[
  ['#f3deca','#8c749d','#e87850','#ffbf48'],
  ['#58c5db','#33749b','#abedea','#ff916c'],
  ['#9c83e7','#635290','#d8c0ff','#ffd97e'],
  ['#f6bc4e','#cc7138','#ffe199','#6cdbdf']
]
export const skins=['#ffb384','#b97453','#754337','#ffd2ac']
export const hairs=[['#35243f','#543465','#ac71ce'],['#222741','#353958','#534c77'],['#b16836','#f69649','#ffd073']]
const lightMetal='#bbb0bc',navy='#443553', mid='#745885', dark='#352946', cream='#fff1d8', white='#fffbee', blue='#70ecfa'
const rad=Math.PI/180
const sides=[-1,1]

function skeleton(){
  const bones=[],byName={}
  function joint(name,parent,x=0,y=0,z=0){
    const b=new T.Bone()
    b.name=name
    b.position.set(x,y,z)
    b.userData.index=bones.length
    bones.push(b)
    byName[name]=b
    if(parent) parent.add(b)
    return b
  }
  const root=joint('root'),hip=joint('hip',root,0,2.5)
  const chest=joint('chest',hip,0,.16)
  joint('head',chest,0,1.97,.015)
  for(const s of sides){
    const arm=joint('arm'+s,chest,.484*s,1.115)
    arm.rotation.z=s*28*rad
    const elbow=joint('elbow'+s,arm,0,-.735)
    const hand=joint('hand'+s,elbow,0,-.63)
    joint('grip'+s,hand,0,-.169,0)
    joint('socket'+s,hand,0,-.17,.09)
    const thigh=joint('thigh'+s,hip,s*.257,0)
    const shin=joint('shin'+s,thigh,0,-1.138)
    joint('foot'+s,shin,0,-1.06)
  }
  root.updateMatrixWorld(true)
  return {bones,byName,root}
}

// Bake each replaceable part into a single indexed, two-influence skin at its A-pose.
function tailor(rig,lite){
  const p=[],normal=[],uv=[],color=[],index=[],si=[],sw=[],parts={}
  let part='base'
  const module=name=>part=name
  function put(bone,g,col,x=0,y=0,z=0,rot=null,blend=null,ao=1){
    const b=rig.byName[bone],offset=p.length/3
    const range=parts[part]??={start:index.length,count:0}
    if(col) tint(g,col,ao)
    if(rot) g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot,'YXZ')))
    g.translate(x,y,z)
    if(part==='sleeves')g.scale(.802,1,.825)
    if(part==='gloves')g.scale(.923,.966,.923)
    const local=g.attributes.position.array.slice()
    g.applyMatrix4(b.matrixWorld)
    const a=g.attributes
    for(let i=0;i<a.position.count;i++){
      const w=blend?blend[1](local[i*3+1]):0
      si.push(b.userData.index,w?rig.byName[blend[0]].userData.index:0,0,0)
      sw.push(1-w,w,0,0)
      if(col) uv.push(.028,.98)
      else uv.push(a.uv.getX(i),a.uv.getY(i))
      if(!g.index) index.push(offset+i)
    }
    if(g.index)for(const i of g.index.array) index.push(offset+i)
    range.count=index.length-range.start
    p.push(...a.position.array)
    normal.push(...a.normal.array)
    if(col)color.push(...a.color.array)
    else for(const v of g.userData.ao) color.push(v,v,v)
    g.dispose()
  }
  const ball=(b,c,x,y,z,w,h,d,rot,n=12,k=8)=>put(b,orb(w,h,d,lite?Math.max(5,Math.round(n*.46)):n,lite?Math.max(3,Math.round(k*.44)):k),c,x,y,z,rot)
  const band=(b,c,rows,p=1,n=16,blend=null)=>put(b,loft(rows,lite?Math.max(6,Math.round(n*.5)):n,p),c,0,0,0,null,blend)
  const patch=(b,c,x,y,z,w,h,d,r,rot)=>put(b,box(w,h,d,lite?0:r),c,x,y,z,rot)
  const tuft=(b,c,pts,sizes,depth=1,n=9,steps=8,axis)=>put(b,sweep(pts,sizes,lite?Math.max(4,n>>1):n,depth,lite?0:steps,axis),c)
  function finish(){
    // Bake short range occlusion into the suit once in bind space. The probes
    // approximate nearby solid volumes without requiring a screen-space pass.
    const probes=[[0,4.64,0,.514],[0,3.882,0,.358],[0,3.23,0,.343],
      [0,3.335,-.467,.379],[0,2.66,0,.333],[0,2.304,0,.289]]
    for(const s of sides){
      probes.push([.257*s,4.996,.494,.224],[.532*s,4.51,0,.116],
        [.406*s,2.571,.218,.143],[.493*s,3.762,0,.204],
        [.257*s,2.108,.014,.232],[.257*s,1.786,0,.209],
        [.257*s,.604,0,.2],[.257*s,.21,.16,.225])
    }
    for(let i=0;i<p.length;i+=3){
      let shade=1
      for(const [x,y,z,r] of probes){
        const dy=y-p[i+1]
        if(Math.abs(dy)>r+.46)continue
        const dx=x-p[i],dz=z-p[i+2]
        const cosine=dx*normal[i]+dy*normal[i+1]+dz*normal[i+2]
        if(cosine<=0)continue
        const d=Math.sqrt(dx*dx+dy*dy+dz*dz)
        const mask=Math.max(0,1-(d-r)/.46)
        shade*=1-.39*Math.min(1,r*r/(d*d))*cosine/d*mask
      }
      shade=Math.max(.54,shade)
      color[i]*=shade
      color[i+1]*=shade
      color[i+2]*=Math.sqrt(shade)*.36+shade*.64
    }
    const g=new T.BufferGeometry()
    for(const [name,values,size] of [['position',p,3],['normal',normal,3],['color',color,3],['uv',uv,2],['skinWeight',sw,4]]){
      g.setAttribute(name,new T.Float32BufferAttribute(values,size))
    }
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4))
    g.setIndex(index)
    g.userData.modules=parts
    return g
  }
  return {lite,module,put,ball,band,patch,tuft,finish}
}

function face(t,skin){
  const {module,ball,put,lite}=t,b='head'
  module('head')
  put(b,loft([
    [-.522,0,0,.093,.66],[-.51,.117,.158,.095,.8],[-.474,.254,.294,.068,.97],
    [-.402,.379,.392,.034,1],[-.288,.493,.463,.012],[-.19,.525,.495,.001],
    [-.036,.539,.505], [.107,.534,.5,0,.97],[.21,.516,.48,0,.78],
    [.338,.45,.42,0,.65],[.47,.28,.27],[.51,0,0]
  ],lite?18:44,.96,true),null)
  ball(b,skin,0,-.181,.486,.065,.055,.058,null,14,9)
  for(const s of sides){
    ball(b,skin,.532*s,-.145,-.022,.128,.16,.098,[0,.42*s,.1*s],14,10)
    ball(b,'#dd8467',.558*s,-.147,.057,.068,.087,.018,[0,.55*s,0])
    if(!lite)ball(b,skin,.537*s,-.174,.069,.036,.053,.02)
  }
}

function hair(t,[shade,base,tip],gold,has,haircut){
  const {module,ball,band,tuft,lite,patch,put}=t,b='head'
  module('hair')
  ball(b,shade,0,.041,-.2,.601,.525,.462,null,22,12)
  ball(b,base,0,.33,-.112,.6,.375,.559,null,20,12)
  if(haircut)sculptCut(t,haircut,shade,base,tip,has(0))
  else{
  const lock=(c,points,r,d=1)=>tuft(b,c,points,r,d,11,11)
  for(let i=-3;i<=3;i++){
    const a=i*.414,x=Math.sin(a),z=-Math.cos(a)
    lock(i%2?base:shade,[[x*.31,.531,z*.33-.127],[x*.513,.366,z*.473-.107],[x*.582,.107,z*.571-.101],[x*.497-.03,-.266,z*.496-.14]],
      [.068,.177,.162,.031],1.06)
    if(!lite)lock(base,[[x*.19,.56,z*.28-.1],[x*.456,.515,z*.43-.146],[x*.564,.265,z*.568-.129],[x*.583,.067,z*.605-.125]],
      [.084,.161,.16,.034],1.06)
  }
  for(const s of sides){
    lock(shade,[[s*.33,.38,.187],[s*.495,.242,.224],[s*.512,.033,.164],[s*.474,-.101,.157]],[.05,.106,.082,.009],1.3)
    lock(base,[[s*.243,.527,.162],[s*.491,.418,.17],[s*.613,.176,.093],[s*.773,.102,-.015]],[.134,.164,.101,.024],1.32)
    lock(base,[[s*.393,.51,.102],[s*.551,.36,-.107],[s*.648,.183,-.204],[s*.732,.023,-.281]],[.111,.182,.141,.03])
  }
  // Curved, tapering locks overlap from the parting to the temple.
  lock(base,[[.422,.262,.232],[.371,.583,.132],[.054,.711,.016],[-.226,.779,-.075],[-.271,.927,-.202]],[.051,.189,.185,.094,.007],1.93)
  lock(base,[[.363,.39,.167],[.082,.578,.271],[-.308,.501,.274],[-.624,.588,.132],[-.687,.72,.045]],[.14,.202,.199,.093,.004],1.16)
  lock(shade,[[.362,.44,.314],[.014,.346,.376],[-.291,.274,.352],[-.557,.15,.214]],[.054,.124,.12,.019],1.1)
  lock(base,[[.351,.31,.255],[.292,.519,.347],[-.031,.464,.45],[-.374,.342,.382],[-.592,.505,.224]],[.069,.144,.182,.133,.007],1.01)
  lock(tip,[[.314,.43,.301],[.229,.492,.451],[-.024,.371,.577],[-.29,.279,.535],[-.478,.36,.467]],[.04,.078,.116,.077,.003],1.023)
  if(!lite){
    lock(base,[[.338,.487,.196],[.128,.62,.297],[-.165,.565,.414],[-.412,.529,.376],[-.566,.674,.206]],[.084,.131,.123,.104,.005],1.04)
    lock(shade,[[.362,.409,.37],[.195,.572,.421],[-.015,.561,.525],[-.294,.456,.54]],[.002,.023,.027,.002])
    lock(tip,[[.286,.499,.433],[.13,.453,.581],[-.095,.35,.625],[-.294,.299,.542]],[.001,.016,.017,.001])
  }
  }
  module('receiver')
  for(const s of sides){
    patch(b,blue,s*.545,.028,.16,.084,.047,.205,.023,[.283,.2*s,0])
    ball(b,navy,s*.602,-.129,.078,.08,.098,.122)
    patch(b,cream,s*.627,-.122,.135,.133,.127,.218,.049,[0,-.29*s,0])
    patch(b,blue,s*.679,-.118,.151,.055,.044,.16,.019,[0,-.29*s,0])
  }
  if(has(0)){
    module('helmet')
    band(b,cream,[[-.562,.44,.514],[-.526,.67,.72],[-.4,.721,.756],[-.381,.61,.62]],1,24)
    patch(b,navy,0,-.464,.729,.39,.159,.081,.03)
    patch(b,blue,0,-.446,.771,.27,.052,.022,.009)
    for(const s of sides){
      ball(b,gold,.741*s,.024,0,.144,.302,.284)
      ball(b,navy,.82*s,.027,0,.114,.243,.245)
      ball(b,cream,.87*s,.028,0,.098,.184,.183)
    }
  }
  if(has(1)){
    module('overhead')
    put(b,new T.TorusGeometry(.436,.03,5,22),gold,0,1.144,0,[1.57,0,.16])
    patch(b,blue,0,1.144,.443,.119,.119,.048,.019,[0,0,.785])
  }
  if(has(2)){
    module('visor')
    tuft(b,blue,[[-.526,.096,.187],[-.389,.099,.473],[0,.106,.574],[.389,.099,.473],[.526,.096,.187]],[.026,.016,.019,.016,.026])
    for(const s of sides)patch(b,lightMetal,s*.512,.047,.219,.091,.153,.223,.041,[.08,.184*s,0])
  }
}

function jacket(t,skin,[shell,seam,light,gold],has){
  const {module,band,ball,patch,tuft,lite}=t,b='chest'
  module('body')
  band(b,skin,[[1.03,.18],[1.191,.148,.15,0,.67],[1.456,.144,.145,0,.6],[1.59,.159]])
  band(b,navy,[[0,.4,.235],[.355,.367,.24],[.92,.436,.249],[1.123,.445,.22],[1.226,.178,.185]],.83)
  module('jacket')
  const equipped=has(4)
  band(b,equipped?shell:mid,[[.098,.42,.276,0,.63],[.166,.489,.31,0,.85],[.29,.492,.316],[.58,.463,.32],[.938,.493,.324],[1.095,.52,.297],[1.177,.459,.27,0,.84],[1.24,.275,.235,0,.65],[1.25,.143,.139]],.77,20)
  band(b,equipped?seam:navy,[[.068,.414,.261],[.099,.478,.31],[.196,.509,.331],[.234,.495,.326]],.76)
  patch(b,navy,0,.688,.271,.384,1.099,.159,.061)
  patch(b,blue,0,.724,.355,.051,.189,.02,.008)
  band(b,navy,[[1.114,.278,.257],[1.181,.241,.225],[1.357,.239,.216],[1.391,.168,.155]],1,16)
  if(has(3)){
    module('collar')
    band(b,light,[[1.117,.38,.268,-.058],[1.258,.404,.281,-.071],[1.382,.459,.265,-.117],[1.409,.377,.174,-.133]],1,18)
    for(const s of sides){
      patch(b,light,s*.321,1.238,.151,.126,.408,.365,.059,[-.485,s*.33,-s*.408])
      patch(b,light,s*.221,1.072,.251,.097,.313,.21,.045,[-.264,s*.403,-s*.53])
    }
  }
  if(equipped){
    module('harness')
    for(const s of sides){
      tuft(b,navy,[[s*.327,.151,.282],[s*.332,.518,.307],[s*.383,.894,.276],[s*.379,1.127,.216],[s*.364,1.233,-.053],[s*.418,1.11,-.27]],[.061,.081,.084,.082,.085,.073],.524,8,12,[0,0,1])
      patch(b,lightMetal,s*.37,.929,.327,.173,.168,.084,.028,[0,s*.331,0])
      patch(b,dark,s*.389,.931,.369,.103,.086,.034,.01,[0,s*.331,0])
      patch(b,seam,s*.298,.462,.333,.195,.231,.093,.032,[0,s*.259,0])
      patch(b,gold,s*.302,.511,.383,.082,.109,.042,.016,[0,s*.259,.36*s])
      if(!lite)patch(b,lightMetal,s*.309,.306,.354,.16,.042,.052,.015,[0,s*.24,0])
    }
    patch(b,mid,0,.928,.343,.521,.302,.133,.047)
    patch(b,cream,0,.949,.406,.467,.233,.103,.042)
    patch(b,blue,0,.96,.461,.339,.079,.028,.013)
  }
  module('belt')
  band('hip',navy,[[.08,.416,.231],[.227,.422,.266],[.413,.408,.26],[.583,.368,.237]],.81,16,['chest',y=>T.MathUtils.smoothstep(y,.1,.5)])
  band('hip',dark,[[.009,.443,.267],[.04,.497,.321],[.214,.484,.313],[.248,.469,.288]],.68)
  patch('hip',lightMetal,0,.127,.336,.29,.179,.085,.032)
  patch('hip',blue,0,.125,.384,.171,.058,.028,.012)
  patch('hip',mid,-.465,-.024,.211,.267,.369,.223,.059,[0,-.543,-.132])
  patch('hip',cream,-.493,.064,.293,.264,.157,.122,.043,[0,-.543,-.132])
  patch('hip',gold,-.515,-.017,.341,.101,.168,.081,.022,[0,-.543,-.132])
  for(const x of [.342,.474]){
    patch('hip',blue,x,-.029,.43-x*.42,.099,.417,.121,.044)
    for(const y of [-.19,.064,.16])patch('hip',y===.16?cream:navy,x,y,.43-x*.42,.12,.073,.139,.026)
  }
  if(!equipped)return
  module('fieldPack')
  patch(b,navy,0,.707,-.366,.919,1.109,.437,.138)
  patch(b,mid,0,.714,-.461,.877,1.049,.414,.138)
  patch(b,cream,0,.832,-.572,.822,.779,.304,.111)
  patch(b,gold,0,.467,-.716,.216,.195,.082,.031)
  patch(b,navy,0,.445,-.757,.119,.041,.016,.007)
  patch(b,mid,0,1.028,-.705,.747,.255,.089,.032)
  tuft(b,blue,[[-.209,.997,-.758],[0,1.067,-.758],[.209,.997,-.758]],[.022,.026,.022],1,6,7)
  if(!lite)tuft(b,gold,[[-.164,1.2,-.47],[-.164,1.348,-.48],[.165,1.348,-.48],[.165,1.2,-.47]],[.04,.051,.051,.04])
  for(const s of sides){
    patch(b,navy,s*.463,.54,-.441,.251,.543,.336,.108)
    patch(b,cream,s*.463,.463,-.442,.262,.311,.348,.102)
    patch(b,blue,s*.463,.683,-.447,.263,.052,.342,.019)
    patch(b,gold,s*.429,1.026,-.482,.124,.201,.219,.039)
  }
}

function limbs(t,skin,[shell,seam,light,gold],has,pants){
  const {module,band,ball,patch,lite}=t
  module('sleeves')
  for(const s of sides){
    const a='arm'+s,e='elbow'+s
    band(a,shell,[[-.817,.123,.124,0,.72],[-.742,.168,.185],[-.601,.194,.214],[-.285,.217,.23],[-.09,.232,.235],[.024,.214,.216],[.13,.146,.168],[.176,.02,.022]],1,14,[e,y=>T.MathUtils.smoothstep(-y,.606,.856)])
    band(a,seam,[[-.392,.224,.242],[-.102,.252,.251],[.022,.229,.232],[.155,.14,.148],[.19,.001,.001]],1,14)
    ball(a,light,.243*s,-.192,.01,.029,.096,.096)
    patch(a,gold,.266*s,-.188,.01,.024,.024,.276,.01,[.27,0,0])
    band(e,shell,[[-.487,.128,.131,0,.68],[-.431,.171,.169],[-.268,.193,.19],[-.111,.18,.185],[.004,.168,.172],[.112,.134,.143,0,.7]],1,14,[a,y=>T.MathUtils.smoothstep(y,-.11,.125)])
    band(e,gold,[[-.585,.141],[-.567,.171],[-.418,.187],[-.389,.169]],1,14)
    band(e,navy,[[-.678,.112],[-.632,.142],[-.556,.156]],1,12)
    if(s===-1&&has(10)){
      patch(e,navy,-.115,-.51,.089,.115,.17,.209,.043,[0,.48,0])
      patch(e,blue,-.17,-.51,.12,.036,.104,.144,.017,[0,.48,0])
    }
  }
  module('gloves')
  for(const s of sides){
    const h='hand'+s
    const glove=has(9)?navy:skin
    ball(h,glove,0,-.108,0,.122,.194,.141)
    ball(h,glove,.077*s,-.107,0,.068,.131,.119)
    if(has(9))patch(h,gold,s*.133,-.098,0,.033,.111,.141,.014)
    ball(h,glove,-.074*s,-.128,.119,.064,.109,.057,[-.37,.09,-.32*s])
    const fingers='grip'+s
    if(lite)ball(fingers,glove,-.012*s,-.085,-.008,.097,.114,.123)
    else for(let i=0;i<4;i++){
      ball(fingers,glove,-.02*s,-.07-(i===0?0:.019),-.097+i*.061,.068,.095+(i===1?.026:0),.037,[.049,.04,-.38*s],8,6)
    }
  }
  module('trousers')
  band('hip',pants,[[-.194,.399,.16],[-.144,.487,.24],[-.082,.496,.26],[.041,.49,.274],[.158,.444,.267]],.72)
  if(!lite)patch('hip',pants,.04,-.064,.26,.022,.143,.019,.009)
  for(const s of sides){
    const l='thigh'+s,k='shin'+s
    band(l,pants,[[-1.233,.124,.114,0,.75],[-1.141,.14,.132],[-1.053,.176,.179],[-.658,.204,.21],[-.478,.193,.205],[-.167,.224,.249],[.052,.207,.232]],1,14,[k,y=>T.MathUtils.smoothstep(-y,.994,1.265)])
    band(k,pants,[[-.829,.134],[-.627,.168],[-.486,.216],[-.25,.185],[-.088,.165],[.004,.15],[.088,.113]],1,14,[l,y=>T.MathUtils.smoothstep(y,-.133,.135)])
    if(has(7)){
      band(k,navy,[[-.099,.184,.173],[.042,.174,.179]],1,12)
      patch(k,gold,0,-.046,.17,.289,.333,.112,.053)
      patch(k,cream,0,-.04,.211,.272,.321,.127,.062)
      patch(k,blue,0,-.034,.276,.036,.142,.022,.01)
    }
    ball(k,pants,0,0,-.012,.144,.146,.14,null,10,6)
    band(l,pants,[[-.886,.179,.19,0,.78],[-.708,.218,.224],[-.267,.248,.27],[-.099,.249,.27],[.049,.213,.24]],.82,16)
    if(!has(7))continue
    patch(l,navy,s*.21,-.427,.043,.137,.34,.32,.047,[0,-.24*s,0])
    patch(l,seam,s*.243,-.334,.05,.117,.131,.327,.026,[0,-.24*s,0])
    patch(l,gold,s*.291,-.397,.094,.047,.086,.058,.015,[0,-.24*s,0])
  }
  module('boots')
  for(const s of sides){
    const f='foot'+s,k='shin'+s
    band(k,navy,[[-1.105,.136],[-.631,.163],[-.567,.168]],1,12,[f,y=>T.MathUtils.smoothstep(-y,.702,1.08)])
    band(k,gold,[[-.667,.189],[-.597,.21],[-.563,.217]],1,16)
    const cuff=[k,y=>T.MathUtils.smoothstep(y,.073,.378)]
    band(f,cream,[[-.134,.159,.237,.039],[.071,.169,.19],[.233,.194,.199],[.391,.178,.184],[.398,.126,.127]],.9,16,cuff)
    band(f,has(8)?'#d45e40':navy,[[-.302,0,0,.137,.66],[-.302,.17,.348,.137,.7],[-.268,.223,.403,.137],[-.182,.225,.407,.139]],.74)
    band(f,has(8)?'#ee8056':mid,[[-.228,.222,.409,.14],[-.182,.235,.423,.14],[-.103,.228,.411,.139]],.74)
    band(f,has(8)?cream:mid,[[-.134,.222,.361,.1],[-.031,.214,.354,.1],[.035,.202,.334,.092],[.086,.193,.276,.075],[.184,.18,.197,.012]],.78)
    ball(f,has(8)?cream:mid,0,-.044,.346,.229,.138,.204)
    if(!has(8))continue
    patch(f,blue,s*.219,-.019,.127,.042,.058,.196,.02)
    band(f,seam,[[.222,.191,.201],[.303,.209,.217],[.355,.205,.207]],.85,16,cuff)
    t.put(f,box(.075,.112,.177,lite?0:.024),gold,s*.191,.277,.036,null,cuff)
    t.put(f,box(.104,.374,.054,lite?0:.022),navy,0,.198,-.185,null,cuff)
    for(let j=0;j<(lite?1:2);j++)patch(f,gold,0,.132-j*.064,.243+j*.072,.304,.079,.126,.022,[.48,0,0])
  }
}

function fieldTools(t,has,gold){
  const {patch,ball,put,module,lite}=t
  if(has(5)){
    module('reader')
    const h='hand-1'
    patch(h,navy,0,-.136,.139,.129,.34,.184,.036,[.3,0,0])
    patch(h,gold,0,.008,.262,.342,.247,.201,.087)
    patch(h,cream,0,.006,.345,.428,.289,.189,.075)
    patch(h,dark,0,.01,.434,.336,.207,.04,.02)
    ball(h,blue,0,.011,.456,.076,.078,.011,null,12,6)
    ball(h,'#29788a',0,.011,.463,.051,.052,.01,null,10,6)
    if(!lite)ball(h,blue,0,.011,.47,.017,.017,.008)
    patch(h,gold,0,-.263,.1,.14,.09,.16,.032)
  }
  if(has(6)){
    module('sample')
    const h='hand1'
    const drum=(y,r,hgt,col)=>put(h,new T.CylinderGeometry(r,r,hgt,lite?7:14),col,.032,y,.246,[-.21,0,0])
    drum(-.051,.146,.413,'#7fb8e2')
    for(const y of [-.243,.137]){
      drum(y,.172,.094,navy)
      drum(y+.019,.175,.048,cream)
    }
    for(const s of [-1,0,1])put(h,new T.OctahedronGeometry(1).scale(.053,s?.095:.141,.038),s?'#b699ff':blue,.032+s*.072,-.046+s*s*-.033,.383,[0,0,-s*.27])
    patch(h,gold,.114,.141,.383,.062,.108,.07,.026)
  }
}

function accessories(actor,has){
  const b=actor.bones
  const parts=[]
  const mount=(parent,g,c,x,y,z,opacity)=>{
    const piece=new T.Mesh(g,new T.MeshStandardMaterial({color:c,transparent:true,opacity,roughness:.29,depthWrite:false}))
    piece.position.set(x,y,z)
    parent.add(piece)
    parts.push(piece)
    return piece
  }
  if(has(0))mount(b.head,orb(.937,1.014,.911,22,16),'#b4eefe',0,.111,-.014,.235)
  if(has(2))mount(b.head,orb(.561,.167,.254,18,8),'#45e0ff',0,-.039,.331,.345)
  if(has(11)){
    const ring=mount(b.root,new T.TorusGeometry(1.32,.022,5,46),'#ffe5a7',0,.155,0,.94)
    ring.rotation.x=1.57
    for(let i=0;i<5;i++)mount(ring,new T.OctahedronGeometry(.101),blue,1.32*Math.sin(i*1.2566),1.32*Math.cos(i*1.2566),0,.98)
    actor.aura=ring
  }
  return ()=>parts.forEach(p=>{p.geometry.dispose();p.material.dispose()})
}

function fieldTablet(t){
  t.module('tablet')
  const part=(c,w,h,d,y,z,r)=>t.patch('chest',c,0,.523+y*Math.cos(.65)-z*Math.sin(.65),1.019+y*Math.sin(.65)+z*Math.cos(.65),w,h,d,r,[.65,0,0])
  part('#6c567b',1.215,.797,.129,0,0,.057)
  part('#efdfce',1.189,.763,.082,0,.039,.039)
  part('#615077',1.14,.713,.02,0,-.064,.009)
  part('#83cbda',1.048,.612,.014,0,-.077,.005)
  part('#ae8bb1',.264,.23,.019,0,.084,.009)
  part(blue,.17,.055,.021,0,.098,.005)
}

const cache=new Map()
export function makeAvatar({suit=0,skin=0,hairId=0,haircut=0,faceId=0,lite=false,gear=starter,holding=false}={}){
  const has=id=>gear.includes(id)&&!(holding&&(id===5||id===6))
  const rig=skeleton(), key=[suit,skin,hairId,haircut,lite,holding,...gear].join('.')
  if(!cache.has(key)){
    const t=tailor(rig,lite)
    face(t,skins[skin])
    hair(t,hairs[hairId],outfits[suit][3],has,haircut)
    const palette=has(4)?outfits[suit]:[mid,navy,outfits[suit][2],outfits[suit][3]]
    jacket(t,skins[skin],palette,has)
    limbs(t,skins[skin],palette,has,['#715782','#316784','#695494','#a8583d'][suit])
    if(!holding)mineralKit(t,has)
    fieldTools(t,has,palette[3])
    if(holding)fieldTablet(t)
    cache.set(key,t.finish())
    if(cache.size>12){
      for(const [k,g] of cache)if(!g.userData.users&&k!==key){
        g.dispose()
        cache.delete(k)
        break
      }
    }
  }
  const g=cache.get(key)
  g.userData.users=(g.userData.users||0)+1
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.83,map:portraitMap(skins[skin],'smile',faceId)})
  const mesh=new T.SkinnedMesh(g,mat)
  mesh.add(rig.root)
  const sk=new T.Skeleton(rig.bones)
  mesh.bind(sk)
  mesh.frustumCulled=false
  mesh.castShadow=true
  const group=new T.Group()
  group.add(mesh)
  const api={mode:strike({gear}),group,mesh,bones:rig.byName,triangles:g.index.count/3,
    expression(value){
      mat.map=portraitMap(skins[skin],value,faceId)
    },
    dispose(){
      api.trace?.material.dispose()
      api.camp?.removeFromParent()
      group.removeFromParent()
      g.userData.users--
      release()
      sk.dispose()
      mat.dispose()
    }
  }
  const release=accessories(api,has)
  animate(api,'idle',0,1)
  return api
}

const mix=T.MathUtils.lerp
const sin=Math.sin
export function animate(actor,state,t,dt,progress=0){
  if(actor.aura)actor.aura.rotation.z=t
  const b=actor.bones, f=1-Math.exp(-dt*17)
  function set(name,x=0,y=0,z=0){
    const r=b[name].rotation
    r.set(mix(r.x,x,f),mix(r.y,y,f),mix(r.z,z,f))
  }
  const sit=state==='sit',die=state==='death',hit=state==='hit',cast=state==='cast',attack=state==='attack'
  const run=state==='run',walk=state==='walk',move=run||walk
  const aPose=state==='a',reading=state==='tablet'
  const cycle=t*(run?11.3:7.6),wave=Math.sin(cycle),breath=sin(t*2.55)
  const thrust=Math.sin(Math.PI*Math.min(progress*1.29,1))**2
  const swing=attack?thrust:0, channel=cast?Math.sin(Math.PI*progress):0
  const collapse=die?T.MathUtils.smoothstep(progress,0,.87):0
  // Two-link leg IK. Match the planted interval to horizontal speed at game scale.
  const phase=(cycle/(2*Math.PI))%1
  const stance=run?.34:.5
  const stride=(run?4.72:2.54)*2*Math.PI/(run?11.3:7.6)/.515
  const bob=(run?.177:.191)*Math.cos((phase-stance*.5)*2*Math.PI)**2
  const base=sit?.396:die?mix(2.5,.38,collapse):move?2.195+bob:2.49
  b.hip.position.y=mix(b.hip.position.y,base,f)
  set('hip',-collapse*1.52,move?wave*.108:0,0)
  set('chest',sit?.115:hit?-.39:move?(run?.245:.114):.022+breath*.016+swing*.228,
    move?-wave*.24:hit?.145:swing*.95-channel*.36,hit?.14:0)
  set('head',reading?.441:sit?-.135:hit?-.218:move?-.117:-.041-(actor.tilt??0)+breath*.025+collapse*.28,
    swing*-.66+(move?.095*wave:sin(t*.89)*.083),move?0:sin(t*1.1)*.041)
  b.head.position.y=mix(b.head.position.y,1.968+breath*.015,f)
  for(const s of sides){
    const tleg=(phase+(s<0?.5:0))%1
    const flight=Math.max(0,(tleg-stance)/(1-stance))
    const lift=sin(Math.PI*flight)**2
    const dz=stride*stance*(flight?-.5*Math.cos(Math.PI*flight):.5-tleg/stance)
    const dy=base-.302-lift*(run?.625:.285)
    const bend=Math.acos(T.MathUtils.clamp((dy*dy+dz*dz-1.138**2-1.06**2)/(2*1.138*1.06),-1,1))
    const hip=-Math.atan2(dz,dy)-Math.atan2(1.06*sin(bend),1.138+1.06*Math.cos(bend))
    const step=dz/(stride*stance*.5)
    const attacking=s<0?swing:0
    set('thigh'+s,sit?-1.91:move?hip:-.039-swing*.29*s,0,s*(sit?.2:.03))
    set('shin'+s,sit?.62:move?bend:.074+swing*.225)
    set('foot'+s,sit?.34:move?-hip-bend+lift*(run?.42:.21):-.035,s*(sit?.239:.115))
    if(reading){
      set('arm'+s,-.351,0,s*.201)
      set('elbow'+s,-1.29,-s*.173,-s*.044)
      set('hand'+s,-.143,s*.37,0)
      set('grip'+s)
      continue
    }
    const raise=move?step*(run?.84:.529):-.033+breath*.02
    set('arm'+s,aPose?0:sit?-.75:hit?.39:raise-attacking*1.72-channel*1.95,
        attacking*-.38,s*(aPose?28*rad:sit?.12:.236+breath*.019+channel*.68+collapse*.74+swing*.167))
    set('elbow'+s,aPose?0:sit?-.78:move?(run?-.82:-.32):-.335-swing*.29-channel*.28,s*(sit?.48:.053),-s*.066)
    set('hand'+s,0,s*(move?.12:.14),0)
    set('grip'+s,0,0,-s*(attack?1.02:run?.61:cast?-.19:.09))
  }
  if(attack)combatPose(actor.mode,progress,set,b,f)
  else b.hip.position.z=mix(b.hip.position.z,0,f)
  actor.expression(die?'down':attack||cast||hit?'focus':(t%4.31>4.16)?'blink':'smile')
}
