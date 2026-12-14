// Measure how the Master Base Body V02 head differs from the Explorer skull
// that every haircut was modelled on, and write src/base-v02-hair.json.
// Run after tools/base-v02.py: node tools/base-v02-hair.mjs
//
// Both heads are measured in head units (the space hair is authored in,
// before headScale): the Explorer skull straight from its loft, V02 from
// LOD0 moved to its head joint and divided by its headScale. Rays from each
// head's centre give a radius per direction; the table stores V02 minus
// Explorer, so hairFit() keeps every lock at its distance from the scalp.
import {readFileSync,writeFileSync} from 'node:fs'
import * as T from 'three'
import {loft} from '../src/forms.js'
import {skeleton} from '../src/explorer-rig.js'

const root=new URL('../',import.meta.url)
const rig=JSON.parse(readFileSync(new URL('src/base-v02-rig.json',root)))
const data=JSON.parse(readFileSync(new URL('src/base-v02.json',root)))

// The Explorer skull rows from face() in src/face.js.
const rows=[
  [-.54,.042,.061,.187],[-.525,.126,.17,.153],[-.483,.245,.267,.109],
  [-.416,.351,.362,.061],[-.327,.437,.426,.031],[-.23,.491,.455,.013],
  [-.155,.503,.467,.006],[-.07,.507,.474],[.005,.509,.474],
  [.094,.512,.479],[.216,.488,.465],[.34,.423,.412],[.477,.243,.27],[.515,.034,.049]
]
const skull=loft(rows,48,.97)

// V02 LOD0 above the chin, in head units. The neck is left open, so rays
// that leave through it miss and take the nearest measured value instead.
const {byName,dims}=skeleton(rig)
const head=new T.Vector3().setFromMatrixPosition(byName.head.matrixWorld)
const bytes=str=>{const b=Buffer.from(str,'base64');return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)}
const l=data.levels[0],pts=new Int16Array(bytes(l.points)),faces=new Uint16Array(bytes(l.faces))
const chin=3.84,pos=[],idx=[]
for(let i=0;i<pts.length;i+=3)pos.push((pts[i]/data.unit-head.x)/dims.headScale,
  (pts[i+1]/data.unit-head.y)/dims.headScale,(pts[i+2]/data.unit-head.z)/dims.headScale)
for(let f=0;f<faces.length;f+=3){
  if([0,1,2].every(k=>pts[faces[f+k]*3+1]/data.unit>chin))idx.push(faces[f],faces[f+1],faces[f+2])
}
const full=new T.BufferGeometry()
full.setAttribute('position',new T.Float32BufferAttribute(pos,3))
full.setIndex(idx)
const v02=full.toNonIndexed()

function centre(g){
  g.computeBoundingBox()
  const b=g.boundingBox,c=b.getCenter(new T.Vector3())
  return {c,b}
}
const old=centre(skull),now=centre(v02)
// Centre V02 on its cranium: the box top-down so the open neck does not pull it.
now.c.y=now.b.max.y-(old.b.max.y-old.c.y)

const material=new T.MeshBasicMaterial({side:T.DoubleSide})
const meshes=[new T.Mesh(skull,material),new T.Mesh(v02,material)]
const ray=new T.Raycaster()
const rings=19,around=36,low=-50
const elevation=j=>-90+180*j/(rings-1),azimuth=i=>360*i/around
const dir=(e,a)=>{
  e*=Math.PI/180;a*=Math.PI/180
  return new T.Vector3(Math.cos(e)*Math.sin(a),Math.sin(e),Math.cos(e)*Math.cos(a))
}
// Scalp radius of each head per direction. Rows below the measured band
// copy the lowest measured row; one smoothing pass keeps ears and the nose
// from leaving spikes.
function radii(k,c){
  const table=Array.from({length:rings},()=>new Array(around).fill(null))
  for(let j=0;j<rings;j++)for(let i=0;i<around;i++){
    if(elevation(j)<low)continue
    ray.set(c,dir(elevation(j),azimuth(i)))
    const hit=ray.intersectObject(meshes[k])[0]
    if(hit)table[j][i]=hit.distance
  }
  for(let i=0;i<around;i++){
    let last=null
    for(let j=rings-1;j>=0;j--){
      if(table[j][i]===null)table[j][i]=last
      else last=table[j][i]
    }
  }
  return table.map((row,j)=>row.map((_,i)=>{
    let sum=0,w=0
    for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){
      const jj=j+dj
      if(jj<0||jj>=rings||table[jj][(i+di+around)%around]===null)continue
      const k=dj||di?1:2
      sum+=table[jj][(i+di+around)%around]*k;w+=k
    }
    return +(sum/w).toFixed(4)
  }))
}
const rOld=radii(0,old.c),rNew=radii(1,now.c)

// The ear communicator clips onto the ear, so it moves rigidly with the ear
// instead of following the scalp: from the Explorer ear ball in face()
// to the centre of the V02 ear, the head vertices furthest out to the side.
const ear=new T.Vector3(),oldEar=new T.Vector3(-.503,-.145,-.023)
let count=0
for(let i=0;i<pos.length;i+=3){
  const y=pts[i+1]/data.unit
  if(y>4.05&&y<4.6&&pos[i]<-.46){ear.add(new T.Vector3(pos[i],pos[i+1],pos[i+2]));count++}
}
ear.divideScalar(count)
const earShift=ear.clone().sub(oldEar).toArray().map(v=>+v.toFixed(4))

// Long hair lies on the body. Horizontal slices of the whole V02 body below
// the chin, in head units: per height the centre z and the radius of the
// surface around it, so hairFit can push strands out of the shoulders, back
// and seat. Rays start on the body's centre line and take the first exit.
const body=new T.BufferGeometry()
body.setAttribute('position',new T.Float32BufferAttribute(pos,3))
body.setIndex(Array.from(faces))
const bodyMesh=new T.Mesh(body,material)
const torso={y0:-.4,step:.05,count:46,around:24,zc:[],r:[]}
for(let k=0;k<torso.count;k++){
  const y=torso.y0-k*torso.step
  const hits=[1,-1].map(s=>{
    ray.set(new T.Vector3(0,y,0),new T.Vector3(0,0,s))
    return ray.intersectObject(bodyMesh)[0]?.distance??0
  })
  const zc=(hits[0]-hits[1])/2
  torso.zc.push(+zc.toFixed(4))
  const row=[]
  for(let i=0;i<torso.around;i++){
    const a=2*Math.PI*i/torso.around
    ray.set(new T.Vector3(0,y,zc),new T.Vector3(Math.sin(a),0,Math.cos(a)))
    // Between the legs the centre line is outside the body: no surface there.
    row.push(+(ray.intersectObject(bodyMesh)[0]?.distance??0).toFixed(4))
  }
  torso.r.push(row)
}

const out={note:'Generated by tools/base-v02-hair.mjs. Head units. rOld/rNew: Explorer skull and V02 scalp radius per direction from their centres. torso: V02 body slices below the chin.',
  from:old.c.toArray().map(v=>+v.toFixed(4)),to:now.c.toArray().map(v=>+v.toFixed(4)),
  earShift,rings,around,rOld,rNew,torso}
writeFileSync(new URL('src/base-v02-hair.json',root),JSON.stringify(out)+'\n')
console.log('from',out.from,'to',out.to,'ear',earShift)
for(let k=0;k<torso.count;k+=5)console.log((torso.y0-k*torso.step).toFixed(2),torso.zc[k],torso.r[k].filter((_,i)=>i%3===0).join(' '))
