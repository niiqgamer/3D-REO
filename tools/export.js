import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {makeAvatar,animate} from '../src/avatar.js'
import {finishes,roughness} from '../src/tailor.js'

export const master='REO_MasterExplorer_Base_V01'
const durations={idle:2.46,walk:2*Math.PI/7.6,run:2*Math.PI/11.3,sit:2.46,attack:.495,cast:.62,hit:.31,death:.92}

function bake(pose,duration,actor,metres){
  const bones=actor.mesh.skeleton.bones
  const samples=Math.ceil(duration*30)
  const looping=['idle','walk','run','sit'].includes(pose)
  const times=[],tracks=[]
  for(const b of bones){
    tracks.push([b,'quaternion',[]])
    if(b===actor.bones.hip||b===actor.bones.head)tracks.push([b,'position',[]])
    if(b.name.startsWith('Gaze_'))tracks.push([b,'scale',[]])
  }
  animate(actor,'a')
  for(let i=0;i<=samples;i++){
    const u=i/samples,t=u*duration
    times.push(t)
    animate(actor,pose,t,2,u)
    if(pose==='hit'||pose==='attack'||pose==='cast'){
      const strength=pose==='hit'?Math.sin(Math.PI*Math.sqrt(u)):Math.min(1,u*8,(1-u)*8)
      if(strength<1)animate(actor,'idle',t,-Math.log(Math.max(.0000001,strength))/17)
    }
    const fade=looping?T.MathUtils.smoothstep(u,.72,1):0
    for(const [bone,prop,values] of tracks){
      const v=bone[prop].clone()
      if(prop==='position')v.multiplyScalar(metres)
      if(prop==='scale'&&pose==='idle')v.y=1-.95*Math.exp(-(((u-.62)/.022)**2))
      if(fade){
        const first=v.clone().fromArray(values)
        if(v.isQuaternion)v.slerp(first,fade)
        else v.lerp(first,fade)
      }
      v.toArray(values,values.length)
    }
  }
  const keys=tracks.map(([b,prop,values])=>{
    const Track=prop==='quaternion'?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack
    return new Track(b.name+'.'+prop,times,values)
  })
  return new T.AnimationClip(pose,duration,keys).optimize()
}

// Reverse the field batching, without copying the rest of the character's
// attributes into every accessory. The runtime finish lookup becomes PBR.
function extract(source,ranges,metres){
  const g=new T.BufferGeometry(),vertices=new Map(),index=[]
  for(const {start,count,finish} of ranges.slice().sort((a,b)=>a.finish-b.finish)){
    const last=g.groups.at(-1)
    if(last?.materialIndex===finish)last.count+=count
    else g.addGroup(index.length,count,finish)
    for(let i=start;i<start+count;i++){
      const ref=source.index.getX(i)
      if(!vertices.has(ref))vertices.set(ref,vertices.size)
      index.push(vertices.get(ref))
    }
  }
  for(const name of ['position','normal','color','skinIndex','skinWeight']){
    const a=source.attributes[name]
    const dst=new T.BufferAttribute(new a.array.constructor(vertices.size*a.itemSize),a.itemSize)
    for(const [ref,i] of vertices)dst.copyAt(i,a,ref)
    g.setAttribute(name,dst)
  }
  g.setIndex(index)
  g.scale(metres,metres,metres)
  g.normalizeNormals()
  return g
}

function metresPerUnit(){
  const master=makeAvatar()
  const g=master.mesh.geometry
  g.computeBoundingBox()
  const scale=1.6/g.boundingBox.max.y
  master.dispose()
  return scale
}
const metres=metresPerUnit()

export async function exportModel(lod,options={},name=master){
  const actor=makeAvatar({...options,lod})
  const {mesh,bones}=actor,geometry=mesh.geometry
  const animations=Object.entries(durations).map(([pose,d])=>bake(pose,d,actor,metres))
  animate(actor,'a')
  const materials=finishes.map((name,i)=>new T.MeshStandardMaterial({name,
    vertexColors:true,roughness:roughness[i],emissive:i===4?new T.Color(32/255,82/255,87/255):0}))
  const group=new T.Group()
  group.name='REO_MasterExplorer'
  group.add(bones.root)
  bones.root.traverse(b=>b.position.multiplyScalar(metres))
  group.updateMatrixWorld(true)
  const rig=new T.Skeleton(mesh.skeleton.bones)
  const modules=geometry.userData.modules
  for(const [name,ranges] of Object.entries(modules)){
    const part=new T.SkinnedMesh(extract(geometry,ranges,metres),materials)
    part.name=name
    part.bind(rig,new T.Matrix4())
    group.add(part)
  }
  // All modules use the same joints and identity bind matrix. Emit a single
  // skin so importers see one armature even with many detachable meshes.
  const exporter=new GLTFExporter().register(writer=>({
    beforeParse(){
      const skin=writer.processSkin.bind(writer)
      writer.processSkin=object=>{
        if(!writer.json.skins)return skin(object)
        writer.json.nodes[writer.nodeMap.get(object)].skin=0
        return 0
      }
    }
  }))
  const bytes=await exporter.parseAsync(group,{binary:true,animations,trs:true})
  const result=await new GLTFLoader().parseAsync(bytes,'')
  let triangles=0,parts=0
  result.scene.traverse(o=>{
    if(!o.isSkinnedMesh)return
    if(o.skeleton.bones.length!==rig.bones.length)throw Error('Incomplete armature')
    triangles+=o.geometry.index.count/3
    parts++
  })
  if(parts<Object.keys(modules).length||triangles!==actor.triangles||
    result.animations.length!==animations.length)throw Error('Incomplete GLB')
  const mixer=new T.AnimationMixer(result.scene)
  for(const clip of result.animations){
    const action=mixer.clipAction(clip).play()
    mixer.update(clip.duration*.45)
    result.scene.updateMatrixWorld(true)
    result.scene.traverse(o=>{
      if(!o.isSkinnedMesh)return
      o.skeleton.update()
      if(!o.skeleton.boneMatrices.every(Number.isFinite))throw Error('Invalid pose')
    })
    action.stop()
  }
  actor.dispose()
  return {bytes,name:name+'_LOD'+lod+'.glb',triangles,modules:Object.keys(modules).length,bones:rig.bones.length}
}
