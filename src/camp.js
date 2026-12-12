import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {loft,box,orb,tint} from './forms.js'
import {shadow} from './light.js'

import {tentColors} from './field.js'
const shells=[]
function habitat(id){
  const parts=[]
  function piece(g,c,x=0,y=0,z=0,angle=0){
    g.rotateZ(angle).translate(x,y,z)
    tint(g,c)
    parts.push(g.index?g.toNonIndexed():g)
  }
  const dark='#473c62',trim='#e97a4e',sun='#ffc363',linen=id?tentColors[id]:'#ffe3be'
  const dome=loft([[0,1.48],[.17,1.51],[.71,1.392],[1.12,1.216],[1.53,.991],[1.947,.668],[2.12,.324],[2.14,.002]],16)
  piece(dome,linen)
  piece(loft([[.02,1.51],[.13,1.544],[.42,1.497],[.51,1.452]],16),dark)
  piece(loft([[.43,1.5],[.527,1.47]],16),trim)
  piece(loft([[1.67,.92],[1.993,.68],[2.165,.328],[2.178,0]],16),'#e58159')
  for(let j=0;j<8;j++){
    const a=(j+.5)*Math.PI/4
    const path=new T.CatmullRomCurve3([[0,1.546],[.61,1.45],[1.19,1.21],[1.83,.78],[2.082,.282]].map(([y,r])=>new T.Vector3(Math.sin(a)*r,y,Math.cos(a)*r)))
    piece(new T.TubeGeometry(path,11,.034,6,false),dark)
    piece(box(.189,.165,.18),sun,Math.sin(a)*1.54,.109,Math.cos(a)*1.54)
  }
  for(const [r,z,c] of [[.679,1.226,trim],[.58,1.353,dark],[.491,1.475,'#655171']]){
    piece(box(r*2,1.095,.32,.11),c,0,.644,z)
    piece(new T.CylinderGeometry(r,r,.32,28).rotateX(1.571),c,0,1.052,z)
  }
  piece(box(.067,1.324,.054),sun,0,.792,1.654)
  piece(box(1.045,.128,.563),dark,0,.096,1.73)
  for(const side of [-1,1]){
    piece(orb(.17,.322,.326),dark,side*1.246,1.084,.03)
    piece(orb(.12,.241,.244),'#83f3e2',side*1.329,1.084,.03)
    piece(box(.129,.237,.095),sun,.342*side,1.096,1.652)
  }
  piece(box(.741,.099,.151),dark,0,2.177,0)
  piece(orb(.131,.131,.131),sun,0,2.315,0)
  const mesh=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.86}))
  mesh.castShadow=true
  const g=new T.Group()
  const entry=new T.Mesh(box(.926,1.472,.052,.026),new T.MeshBasicMaterial({color:'#ffcd8a'}))
  entry.position.set(0,.896,1.699)
  g.add(mesh,shadow(4.58,4.58,.51),entry)
  return g
}
export function camping(actor,p,world,dt,heading){
  if(!actor.camp&&!p.sit)return false
  if(!actor.camp){
    actor.camp=(shells[p.tent]??=habitat(p.tent)).clone()
    actor.color=p.tent
    world.add(actor.camp)
    actor.fold=0
  }
  if(actor.color!==p.tent){
    actor.color=p.tent
    actor.camp.children[0].geometry=(shells[p.tent]??=habitat(p.tent)).children[0].geometry
  }
  const camp=actor.camp,mesh=actor.mesh
  const u=actor.fold=T.MathUtils.clamp(actor.fold+dt*(p.sit?.765:-1.42),0,1)
  const enter=T.MathUtils.smoothstep(u,.435,1),up=T.MathUtils.smoothstep(u,0,.552)
  camp.position.copy(actor.group.position)
  camp.position.x-=Math.sin(heading)*1.41*(1-enter)
  camp.position.z-=Math.cos(heading)*1.41*(1-enter)
  camp.rotation.y=heading+.185
  camp.scale.setScalar(Math.max(.001,Math.sqrt(up)))
  camp.scale.y=Math.max(.001,up)
  const opening=T.MathUtils.smoothstep(u,.28,.51)-T.MathUtils.smoothstep(u,.81,1)
  camp.children[2].visible=opening>.001
  camp.children[2].scale.x=opening
  mesh.position.set(Math.sin(heading-p.yaw)*1.3,0,Math.cos(heading-p.yaw)*1.3).multiplyScalar(Math.sin(enter*Math.PI))
  mesh.rotation.y=(heading-p.yaw+Math.PI)%(Math.PI*2)*T.MathUtils.smoothstep(u,.27,.53)
  mesh.scale.setScalar(1-.61*enter)
  mesh.visible=enter<.83
  actor.group.children[1].visible=enter<.8
  if(!u){camp.removeFromParent();actor.camp=null}
  return u>0
}
