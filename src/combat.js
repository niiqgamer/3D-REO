import * as T from 'three'
import {loft} from './forms.js'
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
export function combatPose(mode,u,set,b,f){
  const smooth=(a,z)=>T.MathUtils.smoothstep(u,a,z)
  const load=smooth(0,.23)-smooth(.23,.47)
  const reach=smooth(.19,.45)-smooth(.57,.98)
  const cross=smooth(.21,.63)-smooth(.66,1)
  const guard=smooth(0,.15)-smooth(.69,1)
  const arc=mode==='slash',quick=mode==='thrust'
  const yaw=arc?-1.08*load+.98*cross:-.43*load+.51*reach
  b.hip.position.z=T.MathUtils.lerp(b.hip.position.z,(quick?.49:.297)*reach-.126*load,f)
  set('chest',.04+.27*reach-.1*load,yaw,arc?-.264*load+.168*reach:0)
  set('head',-.183,-yaw*.76,.05*guard)
  set('arm1',-.39*guard,0,.19+.24*guard)
  set('elbow1',-.34-guard*1.316,-.24*guard,-.12)
  set('hand1',0,.61*guard,-.49*guard)
  if(arc){
    set('arm-1',-.18-2.012*load-1.269*reach-.489*cross,.47*cross,-.21-.698*load+.265*cross)
    set('elbow-1',-.33-.477*load+.246*reach,.312*cross,0)
    set('hand-1',-.503*load+.36*cross,.1,0)
  }else{
    set('arm-1',.311*load-1.493*reach,-.208*reach,-.222-.246*load)
    set('elbow-1',-.36-1.171*load+.258*reach,.153,0)
    set('hand-1',quick?-.17*reach:mode==='scan'?1.22*reach:0,.04,0)
  }
  set('thigh-1',-.056-.584*reach,0,-.14)
  set('shin-1',.094+.49*reach)
  set('thigh1',.22*reach,0,.168)
  set('shin1',.075+.18*load)
}

const trails={
  slash:new T.RingGeometry(2.762,2.962,36,1,.527,2.087),
  thrust:new T.OctahedronGeometry(1),
  scan:new T.RingGeometry(.447,.522,28),
  punch:new T.RingGeometry(.387,.479,16)
}
const colors=[]
for(let i=0;i<trails.slash.attributes.position.count;i++){
  const t=(i%37)/36
  colors.push(.38,.9,1,.04+.96*(1-t)**1.56)
}
trails.slash.setAttribute('color',new T.Float32BufferAttribute(colors,4))
export function impact(actor,action,u){
  const k=actor.mode,live=action==='attack'&&u>.15&&u<.855
  if(!live){if(actor.trace)actor.trace.visible=false;return}
  if(!actor.trace){
    const ink=new T.MeshBasicMaterial({color:k==='punch'?'#ffeac0':k==='thrust'?'#ebc1ff':'#9fffff',
      vertexColors:k==='slash',transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending})
    actor.trace=new T.Mesh(trails[k],ink)
    const anchor=k==='slash'?actor.group:actor.bones['hand-1']
    anchor.add(actor.trace)
  }
  const trace=actor.trace,w=(u-.15)/.705,strength=Math.sin(w*Math.PI)
  trace.visible=true
  trace.material.opacity=.65*strength
  if(k==='slash'){
    trace.position.set(0,3.26-.641*w,.03)
    trace.rotation.set(1.571,.42,1.15-2.36*w)
    trace.scale.setScalar(.727+.363*strength)
  }else if(k==='thrust'){
    trace.position.set(0,-.95-w*.878,.034)
    trace.rotation.x=1.57
    trace.scale.set(.116*strength,.099*strength,1.26*strength)
  }else{
    const pulse=k==='scan'
    trace.position.set(0,pulse?0:-.283-w*.721,pulse?.46+w*.591:.03)
    trace.rotation.x=pulse?.12:1.57
    trace.scale.setScalar(.27+w*1.798)
  }
}
