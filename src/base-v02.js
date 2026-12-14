import * as T from 'three'
import data from './base-v02.json' with {type:'json'}
import rig from './base-v02-rig.json' with {type:'json'}
import hair from './base-v02-hair.json' with {type:'json'}

// Master Base Body V02: the stylized Meshy body, rigged by tools/base-v02.py
// on the joints in base-v02-rig.json. skeleton(v02Profile) builds the same
// joints in the game, so the stored bind pose needs no fitting.
export const v02Profile=rig

function decode(str,Type){
  const bytes=Uint8Array.from(atob(str),c=>c.charCodeAt(0))
  return new Type(bytes.buffer)
}

const cache=new Map()
function level(lod){
  if(!cache.has(lod)){
    const l=data.levels[lod]
    cache.set(lod,{points:decode(l.points,Int16Array),faces:decode(l.faces,Uint16Array),
      weights:decode(l.weights,Uint8Array)})
  }
  return cache.get(lod)
}

// Fashion 0-3 keeps its meaning on the bodysuit: sleeves on 0 and 2, long
// legs on 0 and 1. Outfit colours: top, trousers, boots.
export function dyeOf(bone,fashion){
  const sleeves=fashion===0||fashion===2,trousers=fashion===0||fashion===1
  const name=bone.replace(/-?\d$/,'').replace(/_[LR]$/,'')
  if(name==='chest')return 'top'
  if(name==='hip'||name==='thigh')return 'trousers'
  if(name==='shin')return trousers?'trousers':'skin'
  if(name==='arm'||name==='elbow')return sleeves?'top':'skin'
  if(name==='foot'||name==='Toe')return 'boots'
  return 'skin'
}

export function baseBodyV02(t,skin,outfit,fashion=0,baseOnly=false){
  const {points,faces,weights}=level(Math.min(t.lod,data.levels.length-1))
  const palette={skin:new T.Color(skin),top:new T.Color(outfit[0]),
    trousers:new T.Color(outfit[1]),boots:new T.Color(outfit[2])}
  if(baseOnly){palette.top.set('#ee91b9');palette.trousers.set('#ee91b9');palette.boots.set(skin)}
  const n=points.length/3,color=new Float32Array(n*3),blend=[],c=new T.Color()
  const style=baseOnly?3:fashion
  for(let i=0;i<n;i++){
    const first=data.bones[weights[i*3]],second=data.bones[weights[i*3+1]],w=weights[i*3+2]/255
    // Mix the two skinning bones' dyes so seams follow the joints smoothly.
    c.copy(palette[dyeOf(first,style)]).lerp(palette[dyeOf(second,style)],w).toArray(color,i*3)
    blend.push([first,second,w])
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(Float32Array.from(points,v=>v/data.unit),3))
  g.setAttribute('color',new T.Float32BufferAttribute(color,3))
  g.setIndex(Array.from(faces))
  g.computeVertexNormals()
  t.module('Master_Base_Body',1)
  t.put('root',g,null,0,0,0,null,(_x,_y,i)=>blend[i])
}

// The front of the V02 head as a height field in bind space: z of the
// frontmost body surface at (x, y). Painted features follow it, so they sit
// on whichever level of detail is drawn instead of floating as eyeballs.
const surfaces=new Map()
export function faceSurface(lod){
  lod=Math.min(lod,data.levels.length-1)
  if(surfaces.has(lod))return surfaces.get(lod)
  const {points,faces}=level(lod),u=data.unit
  const x0=-.62,y0=3.7,step=.01,nx=125,ny=121,grid=new Float32Array(nx*ny).fill(-Infinity)
  const P=i=>[points[i*3]/u,points[i*3+1]/u,points[i*3+2]/u]
  for(let f=0;f<faces.length;f+=3){
    const a=P(faces[f]),b=P(faces[f+1]),c=P(faces[f+2])
    if(Math.min(a[1],b[1],c[1])<y0-.05||Math.max(a[2],b[2],c[2])<0)continue
    const det=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
    if(Math.abs(det)<1e-12)continue
    const i0=Math.max(0,Math.floor((Math.min(a[0],b[0],c[0])-x0)/step)),i1=Math.min(nx-1,Math.ceil((Math.max(a[0],b[0],c[0])-x0)/step))
    const j0=Math.max(0,Math.floor((Math.min(a[1],b[1],c[1])-y0)/step)),j1=Math.min(ny-1,Math.ceil((Math.max(a[1],b[1],c[1])-y0)/step))
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
      const x=x0+i*step,y=y0+j*step
      const l1=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/det
      const l2=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/det,l3=1-l1-l2
      if(l1<-1e-6||l2<-1e-6||l3<-1e-6)continue
      const z=l1*a[2]+l2*b[2]+l3*c[2],k=j*nx+i
      if(z>grid[k])grid[k]=z
    }
  }
  const at=(i,j)=>grid[Math.min(ny-1,Math.max(0,j))*nx+Math.min(nx-1,Math.max(0,i))]
  const surface=(x,y)=>{
    const fx=(x-x0)/step,fy=(y-y0)/step,i=Math.floor(fx),j=Math.floor(fy),s=fx-i,t=fy-j
    const v=[at(i,j),at(i+1,j),at(i,j+1),at(i+1,j+1)]
    const top=Math.max(...v)
    const [a,b,c,d]=v.map(z=>Number.isFinite(z)?z:top)
    const z=(a*(1-s)+b*s)*(1-t)+(c*(1-s)+d*s)*t
    return Number.isFinite(z)?z:0
  }
  surfaces.set(lod,surface)
  return surface
}

// Haircuts are modelled on the Explorer skull. hairFit moves a head-space
// point so it keeps its distance from the scalp on the V02 head
// (tools/base-v02-hair.mjs measures both heads and the V02 body):
// - the centre moves to the V02 cranium and each direction swaps the
//   Explorer skull radius for the V02 one;
// - in front the direction tilts down, because V02's brows sit about 24°
//   lower on the head: without it centre-parted cuts show a high forehead;
// - below the chin hair is shortened to the V02 shoulders and hips, then
//   pushed out of the body so long hair lies on the back and shoulders.
// A 'scalp' part (the crop under Buzz and Wave fade) lies flat on the V02
// scalp so its lower edge leaves no ledge. The ear communicator clips onto
// the ear, so it moves rigidly with it, and
// Orbit Shell's chin ring (the helmet below y -0.33) drops under the V02
// mouth, which sits lower on the head than the Explorer mouth.
const deg=Math.PI/180
function radius(table,e,a){
  const {rings,around}=hair
  const fe=(e/Math.PI+.5)*(rings-1),fa=((a/(2*Math.PI))%1+1)%1*around
  const j=Math.max(0,Math.min(rings-2,Math.floor(fe))),i=Math.floor(fa)%around,s=fa-Math.floor(fa),t=fe-j
  const at=(jj,ii)=>table[jj][ii%around]
  return (at(j,i)*(1-s)+at(j,i+1)*s)*(1-t)+(at(j+1,i)*(1-s)+at(j+1,i+1)*s)*t
}
// Explorer shoulder and hip heights in head units, and where V02 has them
// before the move to its cranium.
const knots=[[-.45,-.45],[-1.04,-.87],[-2.49,-2.03]]
function shorten(y){
  if(y>=knots[0][0])return y
  for(let k=1;k<knots.length;k++)if(y>=knots[k][0]){
    const [a,b]=knots[k-1],[c,d]=knots[k]
    return b+(y-a)*(d-b)/(c-a)
  }
  const [a,b]=knots.at(-2),[c,d]=knots.at(-1)
  return d+(y-c)*(d-b)/(c-a)
}
function onBody([x,y,z]){
  const {y0,step,count,around,zc,r}=hair.torso,margin=.035
  const f=(y0-y)/step
  if(f<0||f>count-1)return [x,y,z]
  const k=Math.min(count-2,Math.floor(f)),t=f-k
  const c=zc[k]*(1-t)+zc[k+1]*t,dz=z-c,rr=Math.hypot(x,dz)
  const fa=((Math.atan2(x,dz)/(2*Math.PI))%1+1)%1*around,i=Math.floor(fa)%around,u=fa-Math.floor(fa)
  const at=(kk,ii)=>r[kk][ii%around]
  const R=(at(k,i)*(1-u)+at(k,i+1)*u)*(1-t)+(at(k+1,i)*(1-u)+at(k+1,i+1)*u)*t
  if(!R||rr>=R+margin)return [x,y,z]
  const scale=(R+margin)/Math.max(rr,1e-4)
  return rr<1e-4?[x,y,c+R+margin]:[x*scale,y,c+dz*scale]
}
export function hairFit(x,y,z,part,lod=0){
  const {from,to,earShift,rOld,rNew}=hair
  if(part==='Ear_Communicator')return [x+earShift[0],y+earShift[1],z+earShift[2]]
  if(part==='helmet'&&y<-.33)return [x,y-.085,z-.02]
  const strands=part?.startsWith('Hair')
  if(strands)y=shorten(y)
  const dx=x-from[0],dy=y-from[1],dz=z-from[2],r=Math.hypot(dx,dy,dz)
  if(r<1e-6)return [to[0],to[1],to[2]]
  const e=Math.asin(Math.max(-1,Math.min(1,dy/r))),a=Math.atan2(dx,dz)
  const front=Math.max(0,Math.cos(a))**2
  // Fringe ends below about 12° stay, so bangs keep clear of the eyes.
  const tilt=13*deg*front*smooth(e,12*deg,40*deg)*(1-smooth(e,52*deg,88*deg))
  const e2=e-tilt
  // The crop's inner rim stays tucked inside the head.
  const lift=r-radius(rOld,e,a),d=radius(rNew,e2,a)+(part==='scalp'&&lift>0?[.012,.028,.05][lod]:lift)
  const p=[to[0]+d*Math.cos(e2)*Math.sin(a),to[1]+d*Math.sin(e2),to[2]+d*Math.cos(e2)*Math.cos(a)]
  return strands?onBody(p):p
}
function smooth(v,a,b){
  const t=Math.max(0,Math.min(1,(v-a)/(b-a)))
  return t*t*(3-2*t)
}
