import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {makeAvatar,animate} from '../src/avatar.js'

const durations={idle:2.46,walk:2*Math.PI/7.6,run:2*Math.PI/11.3,sit:2.46,attack:.495,cast:.62,hit:.31,death:.92}
function bake(pose,duration,actor){
  const bones=actor.mesh.skeleton.bones
  const samples=Math.ceil(duration*30)
  const looping=['idle','walk','run','sit'].includes(pose)
  const times=[],rot=bones.map(()=>[]),hip=[],head=[]
  for(let i=0;i<=samples;i++){
    const u=i/samples,t=u*duration
    times.push(t)
    animate(actor,pose,t,2,u)
    if(pose==='hit'||pose==='attack'||pose==='cast'){
      const strength=pose==='hit'?Math.sin(Math.PI*Math.sqrt(u)):Math.min(1,u*8,(1-u)*8)
      if(strength<1)animate(actor,'idle',t,-Math.log(Math.max(.0000001,strength))/17)
    }
    // Blend non-periodic head and chest motion back to the first frame.
    const fade=looping?T.MathUtils.smoothstep(u,.72,1):0
    bones.forEach((b,j)=>{
      const q=b.quaternion.clone()
      if(fade)q.slerp(new T.Quaternion().fromArray(rot[j]),fade)
      q.toArray(rot[j],rot[j].length)
    })
    for(const [values,bone] of [[hip,actor.bones.hip],[head,actor.bones.head]]){
      const v=bone.position.clone()
      if(fade)v.lerp(new T.Vector3().fromArray(values),fade)
      v.toArray(values,values.length)
    }
  }
  const keys=bones.map((b,i)=>new T.QuaternionKeyframeTrack(b.name+'.quaternion',times,rot[i]))
  keys.push(new T.VectorKeyframeTrack('hip.position',times,hip),new T.VectorKeyframeTrack('head.position',times,head))
  return new T.AnimationClip(pose,duration,keys).optimize()
}

async function exportModel(lite){
  const actor=makeAvatar({lite})
  const {mesh,group}=actor
  mesh.name='Beginner'
  group.name='REO-3D-V3'
  const animations=Object.entries(durations).map(([pose,d])=>bake(pose,d,actor))
  mesh.skeleton.pose()
  actor.expression('smile')
  group.updateMatrixWorld(true)
  const normal=mesh.geometry.getAttribute('normal')
  const v=new T.Vector3()
  for(let i=0;i<normal.count;i++){
    v.fromBufferAttribute(normal,i).normalize()
    if(!v.lengthSq())v.set(0,1,0)
    normal.setXYZ(i,v.x,v.y,v.z)
  }
  const bytes=await new GLTFExporter().parseAsync(group,{binary:true,animations,trs:true})
  const result=await new GLTFLoader().parseAsync(bytes,'')
  let model
  result.scene.traverse(b=>{if(b.isSkinnedMesh)model=b})
  if(!model||model.skeleton.bones.length!==mesh.skeleton.bones.length||
      model.geometry.index.count!==actor.triangles*3||result.animations.length!==8||!model.material.map)throw Error('Incomplete GLB')
  const mixer=new T.AnimationMixer(result.scene)
  for(const clip of result.animations){
    const action=mixer.clipAction(clip).play()
    mixer.update(clip.duration*.45)
    result.scene.updateMatrixWorld(true)
    model.skeleton.update()
    if(!model.skeleton.boneMatrices.every(Number.isFinite))throw Error('Invalid pose')
    action.stop()
  }
  const name=lite?'REO-3D-V3-mobile.glb':'REO-3D-V3.glb'
  const info=[name,bytes.byteLength+' bytes',actor.triangles+' triangles',model.skeleton.bones.length+' bones',result.animations.map(c=>c.name).join(', ')].join(' | ')
  console.log(info)
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([bytes],{type:'model/gltf-binary'}))
  a.download=name
  a.click()
  actor.dispose()
  return info
}
for(const lite of [false,true]){
  const b=document.createElement('button')
  b.textContent=lite?'Mobile GLB':'Full GLB'
  b.onclick=async()=>{
    b.disabled=true
    try{document.querySelector('pre').textContent+=await exportModel(lite)+'\n'}
    finally{b.disabled=false}
  }
  document.body.appendChild(b)
}
