import './helpers.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {makeAvatar,animate} from '../src/avatar.js'
import {starter} from '../src/catalog.js'
import {firstMasterCut,masterCuts} from '../src/cuts.js'
import {finishes} from '../src/tailor.js'

const budgets=[[15000,25000],[7000,12000],[3000,5000]]
const clips=['idle','walk','run','sit','attack','cast','hit','death']
const attachments=['Head','AboveHead','Face','Neck','Chest','Back','Waist',
  ...['Ear','Shoulder','Wrist','Hand','Hip','Foot'].flatMap(name=>[name+'_L',name+'_R'])]

test('exported explorers match the live modules, scale and bind skeleton at all three LODs',async()=>{
  let bind
  for(const [lod,[min,max]] of budgets.entries()){
    const file='../models/REO_MasterExplorer_Base_V01_LOD'+lod+'.glb'
    const data=readFileSync(new URL(file,import.meta.url))
    const json=JSON.parse(data.toString('utf8',20,20+data.readUInt32LE(12)))
    const actor=makeAvatar({lod})
    const modules=Object.keys(actor.mesh.geometry.userData.modules)
    const parts=json.nodes.filter(n=>n.mesh!==undefined)
    assert.equal(json.skins.length,1)
    assert.equal(parts.length,41)
    assert.deepEqual(parts.map(n=>n.name),modules)
    assert.ok(parts.every(n=>n.skin===0))
    assert.deepEqual(json.materials.map(m=>m.name).sort(),finishes.slice().sort())
    const bones=json.skins[0].joints.map(i=>json.nodes[i])
    assert.equal(bones.length,52)
    assert.deepEqual(bones.map(b=>b.name),actor.mesh.skeleton.bones.map(b=>b.name))
    bind??=bones
    assert.deepEqual(bones,bind)
    for(const name of attachments){
      const socket=json.nodes.find(n=>n.name==='Socket_'+name)
      assert.ok(socket&&!socket.children&&socket.mesh===undefined,name)
    }
    const glb=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
    const box=new T.Box3(),meshes=[]
    glb.scene.updateMatrixWorld(true)
    glb.scene.traverse(m=>{
      if(!m.isSkinnedMesh)return
      meshes.push(m)
      m.computeBoundingBox()
      box.union(m.boundingBox)
    })
    assert.ok(Math.abs(box.min.y)<1e-5&&Math.abs(box.max.y-1.6)<.001)
    const triangles=meshes.reduce((sum,m)=>sum+m.geometry.index.count/3,0)
    assert.equal(triangles,actor.triangles)
    assert.ok(triangles>=min&&triangles<=max)
    assert.deepEqual(glb.animations.map(c=>c.name),clips)
    const mixer=new T.AnimationMixer(glb.scene)
    for(const clip of glb.animations){
      const action=mixer.clipAction(clip).play()
      mixer.update(clip.duration*.41)
      glb.scene.updateMatrixWorld(true)
      const sk=meshes[0].skeleton
      sk.update()
      assert.ok(sk.boneMatrices.every(Number.isFinite))
      action.stop()
    }
    actor.dispose()
  }
})

test('Master Base Body exports and outfit masks stay within budget and keep feet off arm joints',()=>{
  for(const [lod,[,limit]] of budgets.entries()){
    const actor=makeAvatar({lod,baseOnly:true,gear:[]})
    const data=readFileSync(new URL('../models/REO_Master_Base_V01_LOD'+lod+'.glb',import.meta.url))
    const json=JSON.parse(data.toString('utf8',20,20+data.readUInt32LE(12)))
    assert.deepEqual(json.animations.map(a=>a.name),clips)
    assert.equal(json.skins[0].joints.length,52)
    const counts=json.meshes.flatMap(m=>m.primitives.map(p=>json.accessors[p.indices].count))
    assert.equal(counts.reduce((a,b)=>a+b,0),actor.triangles*3)
    assert.ok(actor.triangles<=limit)
    const {position,skinIndex,skinWeight}=actor.mesh.geometry.attributes
    for(let i=0;i<position.count;i++){
      assert.ok(Math.abs(skinWeight.getX(i)+skinWeight.getY(i)-1)<1e-6)
      if(position.getY(i)>.39)continue
      for(let k=0;k<2;k++)if(skinWeight.getComponent(i,k)>0){
        const bone=actor.mesh.skeleton.bones[skinIndex.getComponent(i,k)]
        assert.match(bone.name,/^(foot|shin|Toe_)/)
      }
    }
    actor.dispose()
    for(let fashion=0;fashion<4;fashion++){
      const dressed=makeAvatar({lod,fashion})
      const parts=dressed.mesh.geometry.userData.modules
      assert.ok(parts.Master_Base_Body&&parts.Boot_L&&parts.Hair_Explorer_Purple_01)
      assert.equal(!!parts.Cargo_Pants,fashion<2)
      assert.equal(!!parts.Training_Top,fashion===1||fashion===3)
      assert.ok(dressed.triangles<=limit)
      dressed.dispose()
    }
  }
})

test('closed modules have valid triangles, normals and normalized weights, including all ten fingers',()=>{
  for(let lod=0;lod<3;lod++){
    const actor=makeAvatar({lod})
    const g=actor.mesh.geometry,bones=actor.mesh.skeleton.bones
    const {position,skinIndex,skinWeight,normal}=g.attributes
    const used=new Set(),keys=[],v=new T.Vector3()
    for(let i=0;i<position.count;i++){
      const sum=skinWeight.getX(i)+skinWeight.getY(i)
      assert.ok(Math.abs(sum-1)<1e-6&&skinWeight.getX(i)>=0&&skinWeight.getY(i)>=0)
      for(let j=0;j<2;j++)if(skinWeight.getComponent(i,j)>0)used.add(bones[skinIndex.getComponent(i,j)].name)
      assert.ok(Math.abs(v.fromBufferAttribute(normal,i).length()-1)<1e-5)
      keys.push(v.fromBufferAttribute(position,i).toArray().map(x=>Math.round(x*1e6)).join(','))
    }
    for(const finger of ['Thumb','Index','Middle','Ring','Little'])for(const s of ['R','L']){
      assert.ok(used.has(finger+'_'+s)&&used.has(finger+'_'+s+'_Tip'))
    }
    // Weld by position for this check only. End caps and bevels have split normals.
    const tri=new T.Triangle()
    for(const [name,ranges] of Object.entries(g.userData.modules)){
      const edges=new Map()
      for(const {start,count} of ranges)for(let i=start;i<start+count;i+=3){
        const a=g.index.getX(i),b=g.index.getX(i+1),c=g.index.getX(i+2)
        assert.ok(tri.setFromAttributeAndIndices(position,a,b,c).getArea()>1e-12,name)
        for(const [u,w] of [[keys[a],keys[b]],[keys[b],keys[c]],[keys[c],keys[a]]]){
          const key=u<w?u+'/'+w:w+'/'+u
          const edge=edges.get(key)??{count:0,winding:0}
          edge.count++
          edge.winding+=u<w?1:-1
          edges.set(key,edge)
        }
      }
      for(const e of edges.values())assert.ok(e.count===2&&e.winding===0,name)
    }
    actor.dispose()
  }
})

test('master has empty hands with or without starter bonuses and keeps style and tablet variants separate',()=>{
  const a=makeAvatar(),b=makeAvatar({gear:starter.filter(id=>id!==5&&id!==6)})
  assert.deepEqual(a.mesh.geometry.index.array,b.mesh.geometry.index.array)
  assert.deepEqual(a.mesh.geometry.attributes.position.array,b.mesh.geometry.attributes.position.array)
  assert.equal(a.mode,'scan')
  assert.equal(b.mode,'punch')
  const modules=Object.keys(a.mesh.geometry.userData.modules)
  assert.ok(!modules.some(n=>/reader|scanner|crystal|^sample$|tablet|saber|shard|helmet|visor/i.test(n)))
  for(const pose of ['a','idle','sit']){
    animate(a,pose,0,2)
    a.group.updateMatrixWorld(true)
    a.mesh.computeBoundingBox()
    assert.ok(Math.abs(a.mesh.boundingBox.min.y)<.005)
  }
  a.dispose()
  b.dispose()
  for(let i=0;i<10;i++){
    const actor=makeAvatar({haircut:i,faceId:i,suit:i%4,skin:i%4,hairId:i%3,lod:i%3,holding:i===2,backpack:i!==4})
    const parts=actor.mesh.geometry.userData.modules
    assert.equal(!!parts.Backpack_Body,i!==4)
    assert.ok(parts.OuterJacket)
    assert.equal(!!parts.tablet,i===2)
    assert.ok(actor.mesh.geometry.attributes.position.array.every(Number.isFinite))
    actor.dispose()
  }
})

test('Master Hair 001–014 keep their modules, weights and field budgets across levels of detail',()=>{
  assert.equal(firstMasterCut,10)
  assert.equal(masterCuts.length,14)
  for(const id of masterCuts.keys()){
    const haircut=firstMasterCut+id
    for(const level of [0,1,2,'studio']){
      const studio=level==='studio',lod=studio?0:level
      const actor=makeAvatar({haircut,lod,studio,hairId:lod,skin:haircut%4,faceId:haircut%10})
      const g=actor.mesh.geometry
      const ranges=g.userData.modules['Hair_'+haircut]
      assert.ok(ranges?.length)
      if(!studio)assert.ok(actor.triangles<=budgets[lod][1],`cut ${haircut} LOD${lod}: ${actor.triangles}`)
      const {position,normal,color,skinWeight}=g.attributes
      const v=new T.Vector3(),tri=new T.Triangle()
      for(const {start,count} of ranges){
        for(let i=start;i<start+count;i+=3){
          const a=g.index.getX(i),b=g.index.getX(i+1),c=g.index.getX(i+2)
          assert.ok(tri.setFromAttributeAndIndices(position,a,b,c).getArea()>1e-12)
          for(const j of [a,b,c]){
            assert.ok(Math.abs(v.fromBufferAttribute(normal,j).length()-1)<1e-5)
            assert.ok(Number.isFinite(v.fromBufferAttribute(color,j).lengthSq()))
            assert.ok(Math.abs(skinWeight.getX(j)+skinWeight.getY(j)-1)<1e-6)
          }
        }
      }
      actor.dispose()
    }
  }
})
