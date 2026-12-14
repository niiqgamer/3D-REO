import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {paintPrism} from '../src/prism.js'
import {droneGeometry} from '../src/creatures.js'
import {droidColors} from '../src/droid.js'

test('Prism keeps pearl and gold trim while owners share a mesh in different colors',()=>{
  const source=new T.BufferGeometry()
  source.setAttribute('position',new T.Float32BufferAttribute([
    .39,.17,0, .3,.3,0, .425,0,0, 0,.29,0, 0,-.29,0
  ],3))
  const model=()=>({children:['Frame','Prism','Orbit','Halo','Emitter'].map(name=>{
    const part=new T.Mesh(source,new T.MeshStandardMaterial())
    part.name=name
    return part
  })})
  const a=model(),b=model()
  // Each GLB part has a distinct source geometry shared across instances.
  for(let i=0;i<a.children.length;i++)a.children[i].geometry=b.children[i].geometry=source.clone()
  const colors=(part,i)=>Array.from(part.geometry.attributes.color.array.slice(i*3,i*3+3))
  paintPrism(a,3)
  const [frame,gem,orbit,halo,emitter]=a.children
  const pink=colors(gem,2)
  const choices=new Set()
  for(const [i,palette] of droidColors.entries()){
    paintPrism(b,i)
    const [rim,crystal,ring,light,base]=b.children
    assert.deepEqual(colors(rim,0),colors(frame,0))
    assert.deepEqual(colors(rim,1),colors(frame,1))
    assert.deepEqual(base.material.color,emitter.material.color)
    assert.deepEqual(colors(gem,2),pink)
    assert.notDeepEqual(colors(crystal,3),colors(crystal,4))
    assert.equal(light.material.emissive.getHexString(),palette.tint.slice(1))
    if(i!==3){
      assert.notDeepEqual(colors(rim,2),colors(frame,2))
      assert.notDeepEqual(colors(ring,0),colors(orbit,0))
      assert.notDeepEqual(light.material.emissive,halo.material.emissive)
    }
    choices.add(colors(crystal,2).join())
  }
  assert.equal(choices.size,droidColors.length)
  paintPrism(b,3)
  assert.equal(b.children[1].geometry,gem.geometry)
})

test('Classic retains the ivory shell and recolors its trim and lights',()=>{
  const colors=droidColors.map((_,i)=>droneGeometry(i).attributes.color.array)
  for(const other of colors.slice(1)){
    assert.deepEqual(other.slice(0,3),colors[0].slice(0,3))
    assert.ok(other.some((value,i)=>value!==colors[0][i]))
  }
})
