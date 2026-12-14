import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {tint,orb,loft,box,sweep} from './forms.js'
import {droidColors} from './droid.js'
import {shadow} from './light.js'
const shapes=new Map()
function shape(key,fn){
  if(!shapes.has(key)){
    const pieces=[]
    function piece(g,col,x,y,z,rz=0,ry=0,rx=0){
      g.rotateZ(rz).rotateX(rx).rotateY(ry).translate(x,y,z)
      tint(g,col)
      pieces.push(g.index?g.toNonIndexed():g)
    }
    const o=(c,x,y,z,a,b,d,...r)=>piece(orb(a,b,d,10,7),c,x,y,z,...r)
    fn(o,piece)
    const geo=mergeGeometries(pieces)
    shapes.set(key,geo)
    pieces.forEach(g=>g.dispose())
  }
  return shapes.get(key)
}
function sculpt(key,fn){
  return new T.Mesh(shape(key,fn),new T.MeshStandardMaterial({roughness:.83,vertexColors:true}))
}
const navy='#313457',white='#fffaeb'
export function droneGeometry(color=0){
  const {tint,trim=tint,light}=droidColors[color]
  return shape('bot'+color,o=>{
    o(white,0,0,0,.335,.292,.282)
    o(navy,0,-.011,.123,.296,.231,.218)
    o('#2e4660',0,0,.161,.276,.197,.199)
    o(trim,0,-.258,0,.145,.068,.154)
    o(light,0,-.301,.006,.096,.056,.113)
    for(const s of [-1,1]){
      o(light,s*.102,.014,.351,.031,.073,.014,0,.18*s)
      o(trim,s*.301,.023,.024,.086,.15,.128)
      o(navy,s*.34,.041,.046,.063,.089,.071)
      o(white,s*.399,.163,-.004,.068,.176,.078,-.59*s)
    }
    o(navy,0,.289,0,.029,.113,.029)
    o(trim,0,.418,0,.065,.066,.066)
  })
}
export function drone(){
  return new T.Mesh(droneGeometry(),new T.MeshStandardMaterial({roughness:.52,vertexColors:true}))
}
const palettes=[
 ['#aa8bc6','#f3dac4','#e98873'],['#d48b9e','#ead4be','#ffbc81'],['#cd695e','#ffe1c5','#ef985d'],['#69a289','#ecdfbb','#e7c76b'],
 ['#9781c0','#e4cfbf','#a7dfdb'],['#d97977','#f3d5ab','#fff0a7'],['#666988','#a1a2ba','#ffc379'],['#597eb3','#d2e2ea','#ffd589'],
 ['#856baf','#edcfbf','#b49adc'],['#6655a1','#aa93d8','#f6c18a'],['#478d96','#95ceb8','#e3c074'],['#954e91','#b781b3','#efb477']
]
// Legs have separate hip pivots. Shared geometry keeps the rig small.
function rig(type,elite,fur,pale){
  const legs=[]
  const count=[2,2,4,4,7,5,4,2,2,4,6,5][type]
  const radial=count>4
  for(let i=0;i<count;i++){
    const side=i%2?1:-1,dir=i>1?1:-1,a=2*Math.PI*i/count
    const hip=type===8?.48:radial?.43:.39
    const x=radial?.37*Math.sin(a):side*(type===8?.35:.258)
    const z=radial?.34*Math.cos(a):count===4?.286*dir:0
    const width=type===8?.266:count===2?.18:type===9?.103:radial?.115:.141
    const leg=sculpt('leg'+type+'-'+elite,(o,part)=>{
      o(pale,0,-hip*.38,0,width*.87,hip*.66,width*.88)
      o(fur,0,-hip+width*.68,.045,width,width*.68,width*1.26)
      o(pale,0,-hip+width*.56,width*1.02,width*.77,width*.44,width*.56)
    })
    leg.position.set(x,hip,z)
    leg.userData={hip,z,phase:radial?i*2.51:side*dir>0?0:Math.PI}
    leg.castShadow=true
    legs.push(leg)
  }
  return legs
}
export function strideMob(mob,m,dt,time,distance){
  const {body,legs,group}=mob
  const d=m.yaw-group.rotation.y
  group.rotation.y+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-dt*11))
  mob.phase+=Math.min(.3,distance)*8/group.scale.x
  mob.motion=T.MathUtils.lerp(mob.motion,m.walking?1:0,1-Math.exp(-dt*13))
  const sway=mob.motion*Math.sin(mob.phase),breath=Math.sin(time*2.6+m.id)
  const fade=m.hp?0:T.MathUtils.clamp((m.respawn-m.dead)/.45,0,1)
  const size=(m.elite?1.32:.956)*(1-.3*fade)
  for(const part of group.children){
    if(part===mob.shadow)part.material.opacity=mob.shadowOpacity*(1-fade*fade)
    else{
      part.material.transparent=fade>0
      part.material.opacity=1-fade*fade
    }
  }
  group.scale.setScalar(size)
  const flash=m.hit>0?0xb54635:0
  body.material.emissive.setHex(flash)
  body.position.y=.043+.016*breath+.038*Math.abs(sway)
  body.rotation.z=sway*.081
  body.rotation.x=m.cool>1.37?.27:.022*breath+.042*Math.abs(sway)
  body.scale.y=1+breath*.016-(m.hit>0?.11:0)
  for(const leg of legs){
    const {hip,z,phase}=leg.userData
    const t=mob.phase+phase,lift=Math.max(0,Math.cos(t))*mob.motion
    leg.position.y=hip+lift*.112
    leg.position.z=z+Math.sin(t)*.099*mob.motion
    leg.rotation.x=-Math.sin(t)*.31*mob.motion
    leg.material.emissive.setHex(flash)
  }
}
export function creature(type,elite=0){
  const [base,hide,accent]=palettes[type]
  const fur=elite?new T.Color(base).multiplyScalar(.46):base
  const pale=elite?new T.Color(hide).lerp(new T.Color('#947cba'),.44):hide
  const jewel=elite?'#ffbd56':accent
  const body=sculpt('mob'+type+'-'+elite,(o,part)=>{
    const ink='#37283e'
    const stone=(x,y,z,r,h,color,lean=0)=>part(new T.OctahedronGeometry(1).scale(r,h,r),color,x,y,z,lean,.58)
    const arc=(col,pts,radii)=>part(sweep(pts,radii,7,1,7),col,0,0,0)
    function ring(x,y,z,r,width,color,tilt=0){
      part(new T.TorusGeometry(r,width,7,28),color,x,y,z,tilt,0,1.39)
    }
    function face(y,z,x=.176){
      for(const s of [-1,1]){
        o(ink,s*x,y,z,.044,.086,.042,s*.031)
        o(elite?jewel:white,s*x-.009,y+.036,z+.036,.015,.021,.009)
      }
      o(ink,0,y-.044,z+.034,.044,.014,.018)
    }
    function antenna(x,y,z,span,height,col=jewel){
      const w=x+span,h=y+height
      arc(fur,[[x,y,z],[x+span*.254,h-.111,z],[w,h,z]],[.072,.058,.053])
      o(col,w,h,z,.114,.128,.118)
    }
    function cap(y,r,color){
      const g=loft([[-.128,.01],[-.128,.6],[-.071,.91],[.01,1],[.123,.94],[.28,.75],[.462,.49],[.54,.21],[.556,.001]],30)
      const a=g.attributes.position
      for(let j=0;j<a.count;j++){
        const x=a.getX(j),z=a.getZ(j)
        a.setY(j,a.getY(j)+Math.cos(5*Math.atan2(x,z))*.109*(x*x+z*z))
      }
      g.computeVertexNormals()
      part(g.scale(r,r,r),color,0,y,0)
      for(let i=0;i<7;i++){
        const theta=i*Math.PI*2/7+.32
        o(pale,r*.624*Math.sin(theta),y+r*(.369+.031*Math.cos(5*theta)),r*.624*Math.cos(theta),.094,.051,.109,0,theta,-.42)
      }
    }
    if(type===0||type===1){
      o(pale,0,.61,0,.561,.541,.46)
      o(pale,0,1.055,.024,.525,.44,.438)
      for(const s of [-1,1]){
        o(fur,s*.557,.568,0,.159,.28,.17,s*.479)
        if(type===0){
          arc(fur,[[s*.242,1.329,0],[s*.589,1.137,0],[s*.802,1.114,0],[s*1.03,1.243,0]],[.142,.225,.186,.004])
          o(pale,s*.608,1.266,.143,.079,.057,.041,s*.18)
        }else{
          for(let k=0;k<2;k++)o(fur,s*.552,.827+.25*k,-.141,.311,.147,.238,-s*.59)
        }
        antenna(s*.11,1.37,-.013,s*.176,type===1?.502:.42)
      }
      if(type===0){
        o(fur,0,1.307,-.042,.53,.252,.412)
        antenna(0,1.412,-.038,0,.517)
        for(const s of [-1,1])o(white,s*.079,.965,.475,.027,.039,.024)
        o(jewel,0,.824,0,.604,.113,.519)
      }else cap(1.31,.756,fur)
      face(1.09,.434)
      arc('#926856',[[-.435,.802,.291],[-.092,.636,.478],[.378,.424,.388]],[.043,.054,.057])
      part(box(.352,.295,.146,.063),'#c9926c',.341,.432,.408,-.32,.332)
      o(jewel,.348,.473,.493,.094,.066,.036)
    }else if(type===2||type===3){
      o(pale,0,.522,-.05,.463,.389,.671)
      if(type===2){
        o(pale,0,.984,.323,.531,.419,.449)
        for(const s of [-1,1]){
          arc(pale,[[s*.25,1.127,.297],[s*.55,1.277,.274],[s*.787,1.597,.197]],[.143,.182,.004])
          o(fur,.54*s,1.326,.392,.093,.211,.083,-s*.707)
          for(let i=0;i<2;i++)o(i?fur:jewel,s*(.16+i*.165),.602+.134*i,-.66,.178,.206,.506,0,-.544*s,.547)
          o(fur,s*.271,.608,.368,.117,.196,.092,-.45*s)
        }
        stone(0,1.192,.722,.087,.121,fur)
        stone(0,1.367,.348,.14,.29,fur)
        face(.981,.739,.237)
      }else{
        arc(pale,[[0,.543,.276],[0,.877,.357],[0,1.244,.491]],[.281,.216,.183])
        o(pale,0,1.241,.489,.338,.27,.349)
        face(1.269,.796,.124)
        for(let i=0;i<6;i++){
          const a=i*.95
          o(i%2?fur:jewel,.271*Math.cos(a),.898,-.173+.301*Math.sin(a),.157,.397,.187,-.864*Math.cos(a),0,-.56)
        }
        for(let i=-1;i<2;i++)o(fur,i*.146,1.465,.383,.111,.126,.219,0,0,.29)
      }
    }else if(type===4){
      o(pale,0,.752,0,.475,.559,.433)
      cap(1.032,.831,fur)
      face(.741,.411,.171)
      o(jewel,0,1.456,0,.154,.079,.161)
    }else if(type===5){
      o(pale,0,.588,0,.423,.535,.369)
      for(let i=0;i<5;i++){
        const a=i*1.25664
        o(fur,.42*Math.sin(a),.813+.42*Math.cos(a),.186,.234,.464,.239,-a)
        o(pale,.572*Math.sin(a),.813+.572*Math.cos(a),.378,.048,.084,.031,-a)
      }
      o(fur,0,.813,.174,.54,.538,.304)
      o('#753d62',0,.813,.423,.273,.273,.098)
      for(let i=0;i<2;i++)o(jewel,0,.813,.532,.057,.181,.038,i*1.571)
    }else if(type===6){
      part(new T.DodecahedronGeometry(1).scale(.772,.542,.708),fur,0,.603,0)
      for(const i of [-1,0,1]){
        stone(i*.397,1.081-Math.abs(i)*.179,-.044,.251,.518,jewel,-i*.623)
        part(new T.DodecahedronGeometry(.315),pale,i*.567,.71,-.295)
      }
      face(.589,.608,.201)
    }else if(type===7){
      o(fur,0,.852,0,.556,.554,.556)
      o(pale,0,.944,.124,.512,.451,.476)
      ring(0,.598,0,.823,.069,jewel,.26)
      antenna(0,1.294,0,.06,.336)
      for(let i=-1;i<=1;i+=2)o(jewel,i*.763,.99+i*.493,.259,.086,.086,.086)
      face(.998,.576,.155)
    }else if(type===8){
      o(pale,0,.691,0,.767,.66,.606)
      for(const s of [-1,1]){
        o(fur,s*.67,.593,0,.206,.473,.293,s*.448)
        o(pale,s*.78,.329,.072,.206,.2,.262)
        arc(fur,[[s*.351,1.091,.036],[s*.623,1.248,.039],[s*.603,1.533,.021]],[.231,.181,.006])
        o(jewel,s*.608,1.396,.038,.093,.099,.093)
        o(fur,s*.428,.715,.45,.132,.141,.101)
      }
      face(.885,.561,.177)
      o(fur,0,1.281,-.016,.348,.19,.336)
    }else if(type===9){
      o(fur,0,.682,0,.479,.425,.625)
      o(pale,0,.786,.451,.364,.303,.208)
      o(fur,0,.799,.632,.141,.146,.072)
      o(jewel,.028,.856,.704,.046,.046,.027)
      for(const s of [-1,1]){
        antenna(s*.11,1,.194,.188*s,.427)
        for(const d of [-1,1]){
          o(fur,s*.471,.818,.309*d,.221,.091,.481,s*.42,s*d*.891)
          o(jewel,s*.468,.87,.312*d,.149,.081,.386,s*.42,s*d*.891)
        }
      }
    }else if(type===10){
      o(pale,0,.56,0,.621,.492,.544)

      for(const s of [-1,1]){
        antenna(.21*s,.904,0,.232*s,.456)
        o(fur,.497*s,.753,.177,.16,.213,.105,-s*.57)
        o(jewel,.386*s,.577,.418,.085,.091,.049)
      }
      face(.637,.519)
    }else{
      o(fur,0,.894,0,.55,.575,.48)
      o(pale,0,.843,.361,.388,.275,.201)
      for(let j=0;j<5;j++){
        const a=1.2566*j
        const x=Math.sin(a),z=Math.cos(a)
        o(fur,x*.43,.594,z*.363,.181,.214,.186)
        o(jewel,x*.488,.582,z*.5,.05,.059,.053)
      }
      for(const s of [-1,1]){
        arc(fur,[[s*.349,1.174,0],[s*.658,1.285,-.01],[s*.812,1.525,.065],[s*.834,1.733,.09]],[.219,.168,.092,.018])
        o(jewel,s*.791,1.547,.059,.097,.114,.108)
      }
      stone(0,1.358,.284,.128,.279,jewel)
      face(.87,.534,.139)
    }
    if(elite){
      ring(0,.172,0,.794,.027,jewel)
      for(const s of [-1,1]){
        for(let i=0;i<3;i++)stone((.452+i*.17)*s,.977-i*.143,-.348,.12,.48,jewel,-s*(.427+i*.302))
        stone(s*.934,1.341,.196,.072,.154,'#fff3b9')
      }
    }
  })
  const legs=rig(type,elite,fur,pale)
  body.castShadow=true
  const group=new T.Group()
  const shade=shadow(2.01,1.517)
  group.add(body,...legs,shade)
  group.scale.setScalar(elite?1.32:.956)
  return {group,body,legs,shadow:shade,shadowOpacity:shade.material.opacity,phase:0,motion:0}
}
export function ore(){
  const m=sculpt('ore',(o,part)=>{
    for(let i=-1;i<=1;i++){
      const h=i?1:1.52
      const geom=loft([[0,.145],[h*.179,.242],[h*.694,.215],[h,0]],5).toNonIndexed()
      geom.computeVertexNormals()
      part(geom,['#47cacb','#54c7ff','#9c90ff'][i+1],i*.194,0,.09*i,-i*.355,.26)
      o('#8586ad',i*.318,.145,.069,.284,.221,.266)
    }
  })
  m.castShadow=true
  m.add(shadow(1.83,1.36))
  return m
}
