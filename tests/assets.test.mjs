import './helpers.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

function readGLB(file){
  const bytes=readFileSync(new URL('../models/'+file,import.meta.url))
  assert.equal(bytes.toString('ascii',0,4),'glTF')
  assert.equal(bytes.readUInt32LE(4),2)
  assert.equal(bytes.readUInt32LE(8),bytes.length)
  const json=JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)))
  const part=json.meshes[0].primitives[0]
  const bones=json.skins[0].joints.map(i=>json.nodes[i].name)
  const tris=json.accessors[part.indices].count/3
  assert.equal(json.materials.length,1)
  assert.ok(json.images[0].bufferView>=0)
  assert.equal(bones.length,20)
  for(const name of ['POSITION','JOINTS_0','WEIGHTS_0','NORMAL','TEXCOORD_0','COLOR_0'])assert.ok(part.attributes[name]>=0)
  assert.deepEqual(json.animations.map(a=>a.name),['idle','walk','run','sit','attack','cast','hit','death'])
  for(const clip of json.animations)assert.ok(clip.channels.length>=bones.length)
  return {bones,tris}
}
test('both GLBs share the same rig and clips, mobile stays within budget',()=>{
  const hi=readGLB('REO-3D-V3.glb')
  const lo=readGLB('REO-3D-V3-mobile.glb')
  assert.deepEqual(hi.bones,lo.bones)
  assert.ok(lo.tris>=3000&&lo.tris<=6000)
  assert.ok(hi.tris>lo.tris)
})
