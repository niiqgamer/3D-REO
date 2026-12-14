import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import high from '../models/AI-Droid-Prism-LOD0.glb'
import low from '../models/AI-Droid-Prism-LOD1.glb'
import {drone,droneGeometry} from './creatures.js'
import {paintPrism} from './prism.js'
import {shadow} from './light.js'

// The bundle includes both GLBs so the file:// game can load them offline.
// Share geometry and textures, while each companion has its own moving parts.
const sources=new Map()
export function prism(bytes=high){
  if(!sources.has(bytes)){
    sources.set(bytes,new GLTFLoader().parseAsync(bytes.buffer,'').then(({scene})=>{
      for(const part of scene.children){
        part.geometry.applyQuaternion(part.quaternion)
        part.quaternion.identity()
      }
      return scene
    }).catch(error=>{
      sources.delete(bytes)
      throw error
    }))
  }
  return sources.get(bytes)
}

// Try both sides of the owner before moving farther out in a crowded group.
// Work in camera-relative coordinates so turning the camera keeps names legible.
function flightTarget(anchor,dig,side,heading,time,occupied){
  const c=Math.cos(heading),s=Math.sin(heading)
  const center=dig??anchor
  const offsets=dig?[0,1.23,-1.23,1.8,-1.8]:[1.39,-1.39,2.52,-2.52,3.7,-3.7]
  let goal
  for(const offset of offsets){
    const across=side*offset+(dig?.19*Math.sin(time*.8):0)
    const depth=dig?.22*Math.cos(time*.8):-.089
    goal={x:center.x+across*c+depth*s,z:center.z-across*s+depth*c}
    const blocked=occupied.some(p=>{
      const dx=p.x-goal.x,dz=p.z-goal.z
      return Math.abs(dx*c-dz*s)<1.06&&Math.abs(dx*s+dz*c)<1.64
    })
    if(!blocked)break
  }
  occupied.push(goal)
  return goal
}

export function companion(world){
  const group=new T.Group(),shade=shadow(.947,.619)
  const classic=drone()
  group.add(classic)
  world.add(group,shade)
  let model,orbit,frame,gem,halo,requested,selection
  let trip=false,area,x,z,height=1.47
  const hide=()=>{
    group.visible=shade.visible=false
    area=undefined
  }
  function release(){
    if(!model)return
    group.remove(model)
    model.children.forEach(part=>part.material.dispose())
    model=null
  }
  function paint(color){
    if(classic.visible)classic.geometry=droneGeometry(color)
    if(model?.visible)paintPrism(model,color)
  }
  function select(shell,color,lite){
    const key=[shell,color,lite].join('/')
    if(selection===key)return
    selection=key
    const bytes=shell==='Prism'?(lite?low:high):null
    classic.visible=!bytes||!model
    if(model)model.visible=!!bytes
    paint(color)
    if(bytes===requested)return
    requested=bytes
    if(!bytes)return
    prism(bytes).then(source=>{
      if(requested!==bytes)return
      release()
      model=source.clone()
      for(const part of model.children)part.material=part.material.clone()
      frame=model.getObjectByName('Frame')
      orbit=model.getObjectByName('Orbit')
      gem=model.getObjectByName('Prism')
      halo=model.getObjectByName('Halo')
      group.add(model)
      classic.visible=false
      paint(currentColor)
    }).catch(error=>{
      if(requested!==bytes)return
      console.error('Prism',error)
      requested=null
      classic.visible=true
      classic.geometry=droneGeometry(currentColor)
      if(model)model.visible=false
    })
  }
  let currentColor=0
  function update(v,anchor,own,lite,heading,time,dt,occupied){
    const dig=v.dig?.area===v.area?v.dig:null
    currentColor=v.droid.color??0
    select(v.droid.shell??'Prism',currentColor,lite)
    group.visible=shade.visible=true
    const side=own?1:-1
    const {x:goalX,z:goalZ}=flightTarget(anchor,dig,side,heading,time,occupied)
    if(area!==v.area){
      area=v.area
      x=goalX
      z=goalZ
      trip=false
    }
    if(dig)trip=true
    const gap=Math.hypot(x-goalX,z-goalZ)
    if(trip&&!dig&&gap<1.5)trip=false
    const lag=!trip&&gap>8?1:1-Math.exp(-dt*(trip?Math.max(1.6,9/Math.max(gap,1)):4))
    x=T.MathUtils.lerp(x,goalX,lag)
    z=T.MathUtils.lerp(z,goalZ,lag)
    const mining=!!dig&&gap<2
    height=T.MathUtils.lerp(height,mining?1.02:1.474,1-Math.exp(-dt*3))
    group.position.set(x,height+.097*Math.sin(time*2.43),z)
    group.rotation.set(mining?.38:.02,(dig?heading+.46*Math.sin(time*.8):heading-side*.349)+.17*Math.sin(time*1.51),.095*Math.cos(time*2.43))
    shade.position.set(x,(dig?0:anchor.y)+.017,z)
    if(model?.visible){
      orbit.rotation.y+=dt*(mining?3:1.1)
      frame.rotation.z-=dt*(mining?.86:.14)
      gem.rotation.y=.42*Math.sin(time*1.45)
      gem.position.y=.088+.024*Math.sin(time*3)
      gem.material.emissiveIntensity=(mining?.44:.12)+.055*Math.sin(time*4)
      halo.material.emissiveIntensity=mining?1:.32
      halo.scale.setScalar(1+.11*Math.sin(time*(mining?10:3)))
    }
    return mining
  }
  function dispose(){
    requested=null
    release()
    classic.material.dispose()
    shade.geometry.dispose()
    shade.material.dispose()
    shade.removeFromParent()
    group.removeFromParent()
  }
  return {group,update,hide,dispose}
}
