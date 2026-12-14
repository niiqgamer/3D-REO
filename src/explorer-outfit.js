import * as T from 'three'
import {cyan} from './tailor.js'
import {sides,side,fingers,fingerZ,fingerLength} from './explorer-rig.js'

const cream='#f1e5d7',navy='#51465d',dark='#41364c',metal='#b9aabb',taupe='#9a8d9d'
const smooth=T.MathUtils.smoothstep

// Sweep a closed padded cross-section around the back. Each row defines height,
// radii and the angle of the opening at the front. Both lapels have real depth.
function wrap(t,c,rows){
  const n=t.detail(22,14,8),m=rows.length,vertices=[],indices=[]
  for(let i=0;i<=n;i++){
    for(let j=0;j<m;j++){
      const [y,x,z,gap,shift=0]=rows[j]
      const a=gap+i/n*(Math.PI*2-2*gap)
      vertices.push(x*Math.sin(a),y,z*Math.cos(a)+shift)
      if(i<n){
        const l=i*m+j,r=i*m+(j+1)%m
        indices.push(l,l+m,r,r,l+m,r+m)
      }
    }
  }
  const end=n*m
  const section=rows.map(([y,x,z,gap,shift=0])=>new T.Vector2(z*Math.cos(gap)+shift+.33*x*Math.sin(gap),y))
  // The lapel turns inwards. Give its end faces their own normals.
  for(const [a,b,d] of T.ShapeUtils.triangulateShape(section,[])){
    for(const ref of [a,b,d,end+a,end+d,end+b]){
      indices.push(vertices.length/3)
      vertices.push(...vertices.slice(ref*3,ref*3+3))
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  t.put('chest',g,c)
}

export function jacket(t,skin,[shell,seam,coral,gold],has,backpack){
  const {module,band,patch,tuft,lite}=t,b='chest'
  module('Body_Base',1)
  band('Neck',skin,[[-.18,.165],[-.042,.135],[.18,.13],[.268,.151]],1,14,['head',y=>smooth(y,.12,.268)])
  module('InnerSuit')
  band(b,dark,[[-.091,.413,.252],[.193,.417,.263],[.582,.423,.278],[.898,.449,.267],[1.057,.33,.219],[1.138,.186,.175]],.86,18)
  band(b,navy,[[1,.22,.19],[1.16,.213,.197],[1.224,.208,.193],[1.243,.178,.162]],.9)
  patch(b,cyan,0,.826,.276,.052,.157,.029,.014)
  if(has(4)){
    module('OuterJacket')
    wrap(t,shell,[
      [.122,.439,.308,.37],[.15,.504,.355,.335],[.255,.506,.355,.34],
      [.519,.474,.342,.33],[.85,.519,.358,.366],[.991,.556,.321,.521],
      [1.073,.478,.279,.661],[1.114,.339,.258,.783],
      [1.06,.291,.21,.688],[.861,.406,.272,.43],[.212,.403,.258,.395]
    ])
    for(const s of sides){
      tuft(b,cream,[[.175*s,.147,.31],[.17*s,.268,.332],[.155*s,.593,.322],[.207*s,.87,.333],[.297*s,1.041,.213]],
        [.026,.036,.032,.031,.022],.88,7,9)
      if(!lite)patch(b,cream,.267*s,.184,.296,.216,.058,.049,.022,[0,.41*s,0])
    }
  }
  if(has(3)){
    module('Jacket_Collar')
    wrap(t,coral,[
      [.81,.273,.354,.598],[.957,.355,.385,.572],[1.102,.399,.388,.589,-.014],
      [1.237,.441,.386,.678,-.033],[1.277,.414,.354,.696,-.035],
      [1.272,.359,.285,.71,-.032],[1.205,.341,.242,.68,-.032],[.844,.214,.289,.641]
    ])
  }
  if(has(4)&&backpack)pack(t,gold)
}

function pack(t,gold){
  const {module,patch,tuft,band,lite}=t,b='chest'
  module('Backpack_Straps')
  for(const s of sides){
    tuft(b,navy,[[.424*s,.23,-.329],[.463*s,.293,.013],[.368*s,.374,.264],[.361*s,.693,.281],
      [.413*s,.982,.212],[.411*s,1.081,.092],[.421*s,1.09,-.118],[.409*s,.969,-.341]],
      [.068,.067,.067,.071,.077,.077,.08,.074],.52,9,17,[0,0,1])
    patch(b,metal,.395*s,.852,.285,.169,.166,.076,.028,[.17,s*.568,0])
    patch(b,dark,.414*s,.847,.318,.111,.088,.025,.011,[.17,s*.568,0])
    if(!lite)patch(b,taupe,.423*s,.85,.33,.098,.02,.012,.005,[.17,s*.568,0])
  }
  module('Backpack_Body',2)
  patch(b,navy,0,.545,-.433,.93,1.103,.444,.129)
  patch(b,'#74627e',0,.557,-.57,.806,1.048,.343,.115)
  patch(b,taupe,0,.34,-.725,.376,.403,.086,.039)
  patch(b,cream,0,.907,-.593,.772,.364,.305,.091)
  patch(b,'#776986',0,.873,-.709,.664,.239,.143,.068)
  tuft(b,cyan,[[-.2,.849,-.784],[-.158,.889,-.784],[-.063,.92,-.784],[.064,.92,-.784],[.158,.889,-.784],[.2,.849,-.784]],
    [.01,.02,.022,.022,.02,.01],1,7,10)
  module('Backpack_Handle',2)
  tuft(b,gold,[[-.2,1.02,-.496],[-.19,1.153,-.496],[-.119,1.177,-.496],[.121,1.177,-.496],[.19,1.153,-.496],[.2,1.02,-.496]],
    [.035,.036,.039,.039,.036,.035],1,8,12)
  if(!lite)patch(b,navy,0,1.177,-.496,.24,.085,.091,.034)
  module('Backpack_Flap',2)
  band(b,'#e5d5c7',[[.386,.23,.052,-.736],[.422,.297,.067,-.737],[.5,.362,.077,-.737],
    [.742,.37,.073,-.737],[.777,.333,.051,-.737]],.42,16)
  patch(b,gold,0,.411,-.832,.223,.194,.08,.03)
  patch(b,'#a56d38',0,.402,-.876,.128,.045,.017,.008)
  for(const s of sides){
    const x=s*.497
    module('Backpack_Side_'+side(s),2)
    patch(b,metal,x,.829,-.477,.229,.467,.327,.086)
    patch(b,cream,s*.563,.92,-.477,.136,.261,.324,.061)
    patch(b,taupe,s*.609,.761,-.478,.039,.249,.099,.019)
    patch(b,cyan,s*.631,.7,-.478,.024,.103,.062,.011)
    patch(b,gold,s*.636,.885,-.478,.083,.178,.148,.036)
    module('Backpack_Canister_'+side(s),2)
    const drum=(c,rows)=>band(b,c,rows.map(([y,r])=>[y,r,r,-.514,1,x]),1,14)
    drum(navy,[[.009,.091],[.038,.141],[.097,.157],[.408,.155],[.47,.147],[.495,.118]])
    drum(metal,[[.11,.153],[.139,.167],[.291,.168],[.312,.16]])
    drum(cyan,[[.314,.163],[.346,.163]])
    drum(taupe,[[.449,.16],[.481,.156],[.529,.134],[.55,.088]])
    if(!lite)patch(b,navy,x,.246,-.675,.064,.126,.028,.013)
  }
}

export function trainingTop(t,[shell,seam,trim]){
  t.module('Training_Top')
  t.band('chest',shell,[[.28,.34,.231,.045],[.51,.349,.239,.046],[.81,.383,.294,.022],
    [.946,.407,.283],[1.096,.365,.269,-.047],[1.212,.209,.18,-.053]],.91,18)
  t.band('chest',seam,[[1.17,.253,.252,-.042],[1.235,.246,.236,-.042],[1.267,.195,.204,-.042]],.95,18)
  t.patch('chest',seam,0,.844,.317,.118,.171,.026,.012,[0,0,.785])
  t.patch('chest',cyan,0,.844,.336,.062,.089,.021,.009,[0,0,.785])
  t.band('chest',trim,[[.365,.377,.268,.044],[.409,.378,.269,.044]],.91,18)
}

export function belt(t,gold){
  const {module,band,tuft,patch}=t,b='hip'
  module('Utility_Belt')
  band(b,navy,[[.196,.442,.269],[.423,.41,.26],[.509,.384,.253]],.8,16,['chest',y=>smooth(y,.194,.503)])
  band(b,'#493d50',[[.061,.457,.283],[.08,.495,.31],[.217,.482,.306],[.239,.444,.287]],.72)
  module('Belt_Buckle',2)
  patch(b,metal,0,.148,.326,.292,.184,.085,.039)
  patch(b,cyan,0,.15,.372,.173,.057,.026,.012)
  module('Hip_Satchel',2)
  tuft('BeltMount_R',gold,[[-.206,.144,.287],[-.235,-.044,.318],[-.314,-.187,.309],[-.452,-.276,.283]],
    [.046,.058,.052,.036],.4,8,9)
  const rot=[-.118,-.574,-.137]
  for(const x of [-.474,-.323])patch(b,navy,x,.023,.26,.084,.365,.116,.032,rot)
  patch('BeltMount_R',navy,-.453,-.221,.298,.428,.526,.218,.09,rot)
  patch('BeltMount_R','#806990',-.498,-.222,.373,.403,.451,.151,.062,rot)
  patch('BeltMount_R',metal,-.514,-.083,.425,.414,.214,.1,.049,rot)
  patch('BeltMount_R',gold,-.562,-.26,.485,.106,.362,.064,.029,rot)
  patch('BeltMount_R',gold,-.572,-.186,.517,.151,.143,.06,.023,rot)
  patch('BeltMount_R','#ac7039',-.591,-.19,.544,.083,.039,.016,.007,rot)
  module('Sample_Cartridge_Holder',2)
  patch('BeltMount_L',navy,.447,-.016,.21,.268,.394,.173,.049,[0,.673,0])
  for(let i=0;i<2;i++){
    module('Sample_Cartridge_0'+(i+1),2)
    const tube=(c,rows)=>band('BeltMount_L',c,rows.map(([y,r])=>[y,r,r,.365-i*.095,1,.433+i*.121]),1,12)
    tube('#78cedf',[[-.307,.049],[-.265,.062],[.119,.061]])
    tube(taupe,[[.026,.071],[.134,.071],[.155,.055]])
    tube(navy,[[-.341,.052],[-.334,.07],[-.247,.071]])
    tube(navy,[[-.083,.073],[.016,.073]])
    if(!t.lite)patch('BeltMount_L',cyan,.456+i*.121,-.163,.42-i*.095,.019,.143,.014,.006,[0,.51,0])
  }
}

export function arms(t,skin,[shell,seam,,gold],has){
  const {module,band,ball,patch,tuft,lite}=t
  for(const s of sides){
    const a='arm'+s,e='elbow'+s,h='hand'+s,id=side(s)
    module('Jacket_Sleeve_'+id)
    band(a,shell,[[-1.023,.135,.138],[-.986,.204,.19],[-.927,.246,.248],[-.805,.238,.242],
      [-.681,.216,.221],[-.597,.208,.216],[-.468,.212,.22],[-.25,.202,.214],[-.113,.18,.187],[.064,.123,.148]],1,16,[e,y=>smooth(-y,.447,.818)])
    band(a,seam,[[-.381,.208,.222],[-.343,.218,.229],[-.113,.226,.235],[.016,.211,.221],[.112,.167,.184],[.157,.113,.127],[.175,.041,.06]],1,16)
    ball(a,'#ea9973',.214*s,-.189,.008,.026,.091,.091)
    const orbit=new T.TorusGeometry(.134,.012,t.detail(4,3,3),t.detail(12,8,6))
    orbit.rotateX(Math.PI/2).scale(.36,1,1)
    t.put(a,orbit,gold,.21*s,-.19,.008,[.23,0,0])
    band(e,gold,[[-.493,.155],[-.475,.172],[-.359,.179],[-.329,.15]],1,16)
    band(e,navy,[[-.609,.112],[-.569,.138],[-.484,.143]],1,12,[h,y=>smooth(-y,.48,.606)])
    if(s<0&&has(10))patch(e,seam,-.131,-.53,0,.028,.071,.148,.014)
    const glove=has(9)?'#503c5b':skin
    module((has(9)?'Glove_':'Hand_')+id,1)
    band(h,glove,[[-.213,.062,.117],[-.176,.091,.146],[-.114,.101,.143],[-.023,.096,.123],[.024,.076,.106]],.83,12)
    if(has(9))patch(h,seam,s*.094,-.094,0,.034,.113,.161,.016)
    const thumb='Thumb_'+id
    tuft(thumb,glove,[[.02*s,.02,-.016],[0,-.026,.02],[-.04*s,-.078,.052],[-.061*s,-.147,.06],[-.068*s,-.177,.05]],
      [.025,.054,.05,.043,.015],.95,9,8,[1,0,0],[thumb+'_Tip',y=>smooth(-y,.049,.118)])
    for(let i=0;i<4;i++){
      const name=fingers[i]+'_'+id,l=fingerLength(i)
      const curl=(.046-i*.007)*s
      tuft(name,glove,[[0,.021,0],[0,-.024,0],[-.006*s,-.5*l,0],[-curl*.69,-l*.88,-fingerZ(i)*.03],[-curl,-l,0]],
        [.032,.039,.037,.032,.014],1.22,lite?10:8,6,[1,0,0],[name+'_Tip',y=>smooth(-y,.28*l,.76*l)])
    }
  }
}

// One continuous pair of trousers. Each thigh terminates on a half-waist
// loop and the two sides share the same short inseam under the pelvis.
function trousers(t,pants){
  const n=t.detail(16,12,8),outer=n*3/4
  const p=[],idx=[],shared=new Map()
  function point(x,y,z){
    const seam=Math.abs(x)<1e-6,key=y+':'+z.toFixed(5)
    if(seam&&shared.has(key))return shared.get(key)
    const index=p.length/3
    p.push(seam?0:x,y,z)
    if(seam)shared.set(key,index)
    return index
  }
  const top=point(0,.153,0)
  for(const s of sides){
    function tri(a,b,c){if(s>0)idx.push(a,b,c);else idx.push(a,c,b)}
    function join(lower,upper,steps){
      for(let i=0;i<steps;i++){
        const j=(i+1)%n
        tri(lower[i],lower[j],upper[i])
        tri(upper[i],lower[j],upper[j])
      }
    }
    let prev
    for(const [y,w,d] of [[-1.109,.166,.161],[-.991,.206,.216],[-.842,.219,.227],
      [-.553,.249,.25],[-.318,.268,.267]]){
      const ring=Array.from({length:n},(_,i)=>{
        const a=i/n*Math.PI*2-Math.PI/4
        return point(s*(.284+w*Math.sin(a)),y,d*Math.cos(a))
      })
      if(prev)join(prev,ring,n)
      else for(let i=1;i<n-1;i++)tri(ring[0],ring[i+1],ring[i])
      prev=ring
    }
    for(const [y,w,d] of [[-.178,.542,.265],[-.078,.543,.272],[.065,.516,.284],[.153,.458,.267]]){
      const lower=y===-.178,ring=[]
      for(let i=0;i<=outer;i++){
        const a=i/outer*Math.PI
        const z=Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.69
        ring.push(point(s*w*Math.sin(a),y,z*d*(lower?1-.23*Math.abs(z)**14:1)))
      }
      if(lower)for(let j=1;j<n-outer;j++){
        const u=j/(n-outer)
        ring.push(point(0,y-.086*Math.sin(u*Math.PI),d*.77*(2*u-1)))
      }
      join(prev,ring,lower?n:outer)
      prev=ring
    }
    for(let i=0;i<outer;i++)tri(top,prev[i],prev[i+1])
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex(idx)
  g.computeVertexNormals()
  t.put('hip',g,pants,0,0,0,null,(x,y)=>{
    const s=Math.sign(x)||1
    if(y<-.8)return ['thigh'+s,'shin'+s,smooth(-y,.894,1.186)]
    return ['hip','thigh'+s,smooth(-y,.018,.311)*Math.max(smooth(-y,.264,.318),smooth(Math.abs(x),0,.149))]
  })
}

export function legs(t,[,seam,,gold],has,pants,shorts=false){
  const {module,band,patch,ball}=t
  module('Cargo_Pants')
  if(!shorts)trousers(t,pants)
  for(const s of sides){
    const l='thigh'+s,k='shin'+s,id=side(s)
    if(shorts){
      boot(t,s,has(8),seam,gold)
      continue
    }
    module('Cargo_Pants')
    band(k,pants,[[-.71,.143],[-.665,.158],[-.63,.186],[-.578,.238],[-.485,.277],[-.402,.273],
      [-.181,.229],[-.078,.213],[.014,.184],[.086,.14]],.87,16,[l,y=>smooth(y,-.12,.113)])
    band(k,'#625071',[[-.89,.152],[-.684,.177],[-.607,.17]],.94,12)
    if(has(7)){
      module('Cargo_Pocket_'+id)
      patch(l,pants,s*.226,-.666,.008,.157,.349,.32,.063,[0,.184*s,0])
      patch(l,seam,s*.274,-.563,.018,.091,.142,.329,.044,[0,.184*s,0])
      module('KneePad_'+id,2)
      band(k,'#493d50',[[-.102,.23,.235],[-.084,.239,.246],[.048,.242,.247],[.065,.231,.237]],.89,t.lite?22:14)
      ball(k,gold,0,-.004,.209,.169,.239,.074,null,14,10)
      ball(k,'#e5d5c7',0,-.003,.246,.162,.231,.096,null,16,12)
    }
    boot(t,s,has(8),seam,gold)
  }
}

function boot(t,s,equipped,seam,gold){
  const {module,band,patch,lite}=t,id=side(s),f='foot'+s,k='shin'+s
  const shell=equipped?cream:seam,rubber=equipped?'#e97d5a':navy
  const cuff=[k,y=>smooth(y,.009,.267)]
  const toe=['Toe_'+id,(_,z)=>smooth(z,.211,.407)]
  module('Boot_'+id,2)
  band(f,seam,[[-.103,.173,.203],[.033,.188,.19],[.194,.207,.214],[.448,.208,.209],[.52,.176,.183]],.86,16,cuff)
  band(f,shell,[[.322,.211,.212],[.372,.226,.229],[.486,.238,.241],[.531,.224,.227],[.547,.173,.176]],.86,16,cuff)
  band(f,shell,[[-.188,.241,.461,.166],[-.128,.261,.474,.169],[-.049,.254,.461,.168],
    [.018,.239,.432,.162],[.062,.219,.381,.141],[.094,.196,.282,.079],[.111,.181,.231,.039]],.79,20,toe)
  if(equipped){
    patch(f,seam,0,.298,.188,.208,.443,.114,.052,[.103,0,0],cuff)
    band(f,seam,[[.204,.213,.222],[.218,.232,.239],[.322,.235,.245],[.34,.222,.23]],.8,16,cuff)
    patch(f,gold,0,.275,.203,.394,.146,.126,.043,null,cuff)
    patch(f,gold,s*.222,.273,.093,.071,.163,.194,.032,null,cuff)
    patch(f,gold,0,.091,.337,.36,.105,.144,.035,[.416,0,0],toe)
    patch(f,cyan,s*(lite?.213:.249),-.043,-.008,.03,.044,.18,.014,[.028,.212*s,0])
    if(!lite)patch(f,seam,0,-.071,-.289,.194,.152,.072,.031)
  }
  module('Outsole_'+id)
  band(f,rubber,[[-.257,.261,.472,.165],[-.221,.272,.485,.165],[-.163,.267,.484,.165],[-.137,.257,.473,.165]],.72,20,toe)
  for(const [z,w,d] of [[-.184,.409,.203],[.044,.502,.19],[.274,.514,.194],[.501,.426,.189]]){
    patch(f,rubber,0,-.26,z,w,.084,d,.021,null,toe)
  }
}
