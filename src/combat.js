import * as T from 'three'
import {bladeContact} from './catalog.js'
import {loft} from './forms.js'
import {hipHeight} from './explorer-rig.js'
const gold='#f5ae51',navy='#413754',milk='#ffecca',cyan='#81faff'
// Faceted fantasy equipment in the avatar's local hand frames.
export function mineralKit(t,has){
  const {patch,ball,put}=t
  if(has(14)||has(15)){
    const h='hand-1',long=has(15),size=long?1.42:.716
    t.module(long?'saber':'shard')
    patch(h,navy,0,-.164,.023,.101,.461,.107,.032)
    ball(h,gold,0,.066,.023,.092,.087,.092)
    patch(h,gold,0,-.361,.023,.521,.091,.139,.042)
    patch(h,navy,0,-.412,.023,.268,.161,.174,.029)
    const gem=loft([[-size,.001,.002],[-size*.74,.114,.054],[-size*.17,.157,.072],[0,.104,.056]],4)
    put(h,gem,long?'#8cdfee':'#cfacff',0,-.442,.023)
    put(h,new T.OctahedronGeometry(1).scale(.044,size*.409,.024),milk,0,-.442-size*.383,.079)
    ball(h,cyan,0,-.412,.113,.058,.053,.029)
  }
  if(has(16)){
    t.module('orbitGuard')
    const h='hand1'
    for(const [x,r,c] of [[.114,.469,navy],[.164,.448,gold],[.183,.391,'#7160ae'],[.223,.286,navy]]){
      put(h,new T.CylinderGeometry(r,r,.104,10),c,x,-.091,.105,[0,-.52,1.57])
    }
    put(h,new T.OctahedronGeometry(1).scale(.105,.229,.146),cyan,.307,-.086,.162,[0,-.52,0])
  }
}
// Blend load, extension and follow-through in clip time. The wrist stays
// attached to the hand, so the blade tip always follows the actual skeleton.
export function bladePose(mode,u,set,b,f){
  const slash=mode==='slash',contact=bladeContact[mode]
  const smooth=(a,z)=>T.MathUtils.smoothstep(u,a,z)
  const wind=slash?.3:.21
  const load=smooth(0,wind)-smooth(wind,contact)
  const reach=smooth(wind,contact)-(slash?smooth(contact,.65):smooth(.51,.86))
  const finish=slash?smooth(contact,.65)-smooth(.68,1):0
  const guard=smooth(0,.2)-smooth(.7,1)
  const drive=reach+finish
  const yaw=(slash?-.45:-.24)*load+.31*reach+.52*finish
  const lean=-.1*load+.38*reach+.53*finish
  const shift=-.14*load+(slash?.38:.58)*reach+.44*finish
  const step=smooth(.14,contact)-smooth(.64,1)
  const height=hipHeight-.01-.09*load-.24*drive-.1*finish-.1*step
  b.hip.position.z=T.MathUtils.lerp(b.hip.position.z,shift,f)
  b.hip.position.y=T.MathUtils.lerp(b.hip.position.y,height,f)
  set('hip')
  set('chest',.02+lean,yaw,-.11*load+.08*drive)
  set('head',-.18-lean*.79,-yaw*.85,.05*load)
  set('arm1',-.24*guard+.43*drive,0,.24+.24*guard)
  set('elbow1',-.34-1.14*guard,-.24*guard,-.08)
  set('hand1',0,.14+.49*guard,-.45*guard)
  if(slash){
    set('arm-1',-.04-2.41*load-1.15*reach-.88*finish,0,-.23-.43*load+.06*reach+.29*finish)
    set('elbow-1',-.34-.45*load+.15*reach+.1*finish,0,.08*drive)
    set('hand-1',-.38*load-.2*reach+.16*finish,-.13,0)
  }else{
    const tuck=load+.65*(smooth(.51,.8)-smooth(.8,1))
    set('arm-1',-.04+.66*tuck-1.39*reach,0,-.23-.2*tuck+.12*reach)
    set('elbow-1',-.34-1.53*tuck+.23*reach,0,.12*tuck)
    set('hand-1',-.24*tuck-.11*reach,-.13,.22*tuck)
  }
  set('grip-1',0,0,.09+.72*guard)
  set('grip1',0,0,-.09-.72*guard)
  return step
}

export function combatPose(mode,u,set,b,f){
  const smooth=(a,z)=>T.MathUtils.smoothstep(u,a,z)
  const load=smooth(0,.23)-smooth(.23,.47)
  const reach=smooth(.19,.45)-smooth(.57,.98)
  const guard=smooth(0,.15)-smooth(.69,1)
  const yaw=-.43*load+.51*reach
  b.hip.position.z=T.MathUtils.lerp(b.hip.position.z,.297*reach-.126*load,f)
  set('chest',.04+.27*reach-.1*load,yaw,0)
  set('head',-.183,-yaw*.76,.05*guard)
  set('arm1',-.39*guard,0,.19+.24*guard)
  set('elbow1',-.34-guard*1.316,-.24*guard,-.12)
  set('hand1',0,.61*guard,-.49*guard)
  set('arm-1',.311*load-1.493*reach,-.208*reach,-.222-.246*load)
  set('elbow-1',-.36-1.171*load+.258*reach,.153,0)
  set('hand-1',mode==='scan'?1.22*reach:0,.04,0)
  set('thigh-1',-.056-.584*reach,0,-.14)
  set('shin-1',.094+.49*reach)
  set('thigh1',.22*reach,0,.168)
  set('shin1',.075+.18*load)
}

const trails={
  slash:new T.RingGeometry(2.66,3.21,24,1,-Math.PI/2,1.22),
  scan:new T.RingGeometry(.447,.522,28),
  punch:new T.RingGeometry(.387,.479,16)
}
const colors=[],positions=trails.slash.attributes.position
const row=positions.count/2
for(let i=0;i<positions.count;i++){
  const t=(i%row)/(row-1)
  if(i<row)positions.setXYZ(i,positions.getX(i)*(1+.2*t),positions.getY(i)*(1+.2*t),0)
  colors.push(.38,.9,1,(1-t)**1.56)
}
trails.slash.setAttribute('color',new T.Float32BufferAttribute(colors,4))
export function impact(actor,action,u){
  const k=actor.mode
  if(k==='thrust')return
  const slash=k==='slash',w=slash?(u-.32)/.34:(u-.15)/.705
  if(action!=='attack'||w<=0||w>=1){if(actor.trace)actor.trace.visible=false;return}
  if(!actor.trace){
    const ink=new T.MeshBasicMaterial({color:k==='punch'?'#ffeac0':'#9fffff',
      vertexColors:slash,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending})
    actor.trace=new T.Mesh(trails[k],ink)
    actor.bones['hand-1'].add(actor.trace)
  }
  const trace=actor.trace
  trace.visible=true
  trace.material.opacity=.65*Math.sin(w*Math.PI)
  if(slash){
    // Stand the arc in the blade's local YZ plane, ending just at the tip.
    trace.position.set(0,1.37,.023)
    trace.rotation.y=-Math.PI/2
  }else{
    const pulse=k==='scan'
    trace.position.set(0,pulse?0:-.283-w*.721,pulse?.46+w*.591:.03)
    trace.rotation.x=pulse?.12:1.57
    trace.scale.setScalar(.27+w*1.798)
  }
}
