import * as T from 'three'
import {river,bridges} from './world.js'
import {rng} from './terrain.js'
import {starTrails} from './star-trails.js'

const capacity=208
export function effects(scene){
  const pool=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({toneMapped:false}),capacity)
  pool.instanceMatrix.setUsage(T.DynamicDrawUsage)
  pool.frustumCulled=false
  scene.add(pool)
  const stars=starTrails(scene)
  const spark=new T.Object3D(),tint=new T.Color(),rand=rng(376)
  const reflections=Array.from({length:121},()=>({x:-37+rand()*74,t:rand()*7,z:(rand()-.5)*2.13}))
  const bursts=[]
  function emit(e,time){
    if(e.kind==='defeat')return stars.emit(e,time)
    const color={level:0xffdc61,heal:0x87ffb4,pulse:0x86f5ff,damage:0xffcb6b,hurt:0xff8164,loot:0x93ecff,droid:e.tier>=3?0xffc95c:0x7dfcd2}[e.kind]
    if(!color)return
    bursts.push({...e,color,time})
    if(bursts.length>5)bursts.shift()
  }
  let n=0
  function chip(x,y,z,w,h,d,roll,color){
    if(n>=capacity)return
    spark.position.set(x,y,z)
    spark.scale.set(w,h,d)
    spark.rotation.set(0,0,roll)
    spark.updateMatrix()
    pool.setMatrixAt(n,spark.matrix)
    pool.setColorAt(n++,tint.setHex(color))
  }
  function update(t,p,nodes,chest,feet=p,camera){
    n=0
    stars.update(t,chest,p.area,feet,camera)
    for(const a of reflections){
      const x=(a.x+37+t*.257)%74-37,z=river(x)+a.z
      if(bridges.some(b=>Math.abs(x-b)<1.63)||Math.abs(p.x-x)>15||Math.abs(p.z-z)>14)continue
      const scale=Math.sin(t*1.91+a.t)**6
      chip(x,.024,z,.209*scale,.013,.039,0,0xcffff9)
    }
    for(const node of nodes){
      if(node.time||Math.abs(p.x-node.x)>12||Math.abs(p.z-node.z)>13)continue
      for(let j=0;j<5;j++){
        const a=t+j*2.72,b=(t*.44+j*.21)%1,r=.607+.121*Math.cos(a)
        const size=.038*Math.sin(b*Math.PI)
        chip(node.x+Math.cos(a)*r,.282+1.57*b,node.z+Math.sin(a)*r,size,size*1.91,size,.22,0xe3fdff)
      }
    }
    for(let i=bursts.length-1;i>=0;i--){
      const e=bursts[i],hit=e.kind==='damage'||e.kind==='hurt'
      const f=(t-e.time)/(hit?.348:.85)
      if(f>=1){bursts.splice(i,1);continue}
      const radius=hit?.75*Math.sqrt(f):e.kind==='pulse'?f*4.1:.856
      for(let j=0;j<16;j++){
        const a=j*Math.PI/8+f*(hit?.13:1.8)
        const y=hit?.97+Math.sin(a)*radius:((j%5)*.141+f*2.5)
        const size=(1-f)*(hit?.088:.06)
        chip(e.x+Math.cos(a)*radius,y,e.z+(hit?(j%5-2)*.206:Math.sin(a)*radius),
          size,size*(hit?2.45:1.85),size,hit?a+Math.PI/2:.29,j%3?e.color:0xfff5c8)
      }
    }
    pool.count=n
    if(n){pool.instanceMatrix.needsUpdate=true;pool.instanceColor.needsUpdate=true}
  }
  return {emit,update}
}
