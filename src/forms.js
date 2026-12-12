import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const tau = Math.PI*2
const signedPow = (n,p) => Math.sign(n)*Math.abs(n)**p
function grid(cols,rows,vertex,wrap=true) {
  const pos=[],idx=[],uv=[],shade=[]
  const n=wrap?cols:cols+1
  for(let j=0;j<rows;j++) for(let i=0;i<n;i++){
    const [x,y,z,ao=1,u=0,v=0]=vertex(i/cols,j,i)
    pos.push(x,y,z)
    shade.push(ao)
    uv.push(u,v)
    if(j){
      if(i===cols) continue
      const a=(j-1)*n+i, b=(j-1)*n+(i+1)%n
      idx.push(a,b,a+n,a+n,b,b+n)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx)
  g.computeVertexNormals()
  g.userData.ao=shade
  return g
}

// Cross sections from bottom to top: y, half width, depth, z shift, baked occlusion, x shift.
export function loft(rings,n=16,power=1,face=false){
  const g=grid(n,rings.length,(u,j)=>{
    const [y,w,d=w,z=0,ao=1,x=0]=rings[j]
    const a=(u-.5)*tau
    const U=T.MathUtils.clamp(.5+a/3.36,0,1)
    return [x+w*signedPow(Math.sin(a),power), y, z+d*signedPow(Math.cos(a),power),ao,U,(y+.54)/1.08]
  },!face)
  if(face){
    const normal=g.attributes.normal
    for(let j=0;j<rings.length;j++){
      const i=j*(n+1)
      normal.setXYZ(i,0,normal.getY(i),normal.getZ(i))
      normal.setXYZ(i+n,0,normal.getY(i),normal.getZ(i))
    }
  }
  return g
}

export function orb(x,y,z,n=12,h=8){
  return new T.SphereGeometry(1,n,h).scale(x,y,z)
}
export function box(x,y,z,r=.06,steps=1){
  return r?new RoundedBoxGeometry(x,y,z,steps,r):new T.BoxGeometry(x,y,z)
}

// Generalized tapered tube. Keep the local frame continuous along the spine.
export function sweep(points,widths,n=8,squash=1,steps=0,axis=[0,0,1]){
  let path=points.map(p=>new T.Vector3(...p))
  if(steps){
    const curve=new T.CatmullRomCurve3(path)
    path=Array.from({length:steps+1},(_,i)=>curve.getPoint(i/steps))
    const size=widths
    widths=path.map((_,i)=>{
      const t=i/steps*(size.length-1), a=Math.floor(t)
      return T.MathUtils.lerp(size[a],size[a+1]??size[a],t-a)
    })
  }
  let guide=new T.Vector3(...axis)
  const frames=path.map((v,j)=>{
    const dir=path[Math.min(j+1,path.length-1)].clone().sub(path[Math.max(j-1,0)]).normalize()
    if(Math.abs(dir.dot(guide))>.995) guide=new T.Vector3(1,0,0)
    const right=guide.clone().cross(dir).normalize()
    guide=dir.clone().cross(right).normalize()
    return [right,guide]
  })
  return grid(n,path.length,(u,j)=>{
    const [r,f]=frames[j], a=u*tau
    const pt=path[j].clone().addScaledVector(r,widths[j]*Math.cos(a)).addScaledVector(f,widths[j]*squash*Math.sin(a))
    return [pt.x,pt.y,pt.z,.80+.2*Math.sin(Math.PI*j/(path.length-1))]
  })
}
export function tint(g,color,ao=1){
  const rgb=new T.Color(color), p=g.attributes.position, arr=[]
  for(let i=0;i<p.count;i++){
    const k=(g.userData.ao?.[i]??1)*(typeof ao==='function'?ao(p.getX(i),p.getY(i),p.getZ(i)):ao)
    arr.push(rgb.r*k,rgb.g*k,rgb.b*k)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(arr,3))
  return g
}
