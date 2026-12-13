import * as T from 'three'
import {makeAvatar,animate} from '../src/avatar.js'
import {shadow} from '../src/light.js'

const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,70)
scene.background=new T.Color('#e9e8f1')
scene.add(new T.HemisphereLight(0xfffdff,0xfff4eb,1.46))
for(const [x,y,z,k] of [[-4,7,4,2.05],[5,4,-5,1.68],[4,2,5,.65]]){
  const light=new T.DirectionalLight(0xffffff,k)
  light.position.set(x,y,z)
  scene.add(light)
}
const shade=shadow(2.86,1.38,.39)
scene.add(shade)
document.body.innerHTML=`<style>
body{background:#e9e8f1;color:#463959;font:15px system-ui}
canvas{display:block;cursor:grab;touch-action:none}
nav{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:8px}
button,select{border:1px solid #c8bfd7;border-radius:9px;font:inherit;background:white;color:inherit;padding:6px}
</style><nav>
<select aria-label="Pose" id="pose">${['idle','a','walk','run','sit','attack','cast','hit','death'].map(s=>'<option>'+s+'</option>').join('')}</select>
<select aria-label="Level of detail" id="lod"><option>LOD0</option><option>LOD1</option><option>LOD2</option></select>
<button id="turn">Pause rotation</button>
<label><input type="checkbox" id="wire">Wireframe</label>
<label><input type="checkbox" id="rig">Skeleton</label>
<label><input type="checkbox" checked id="pack">Backpack</label>
<output></output></nav>`
const canvas=renderer.domElement
document.body.prepend(canvas)
const input=id=>document.getElementById(id)
let actor,helper,yaw=.5,pitch=.05,spinning=true,zoom=1
function rebuild(){
  if(actor){
    helper.removeFromParent()
    helper.dispose()
    actor.dispose()
  }
  actor=makeAvatar({lod:input('lod').selectedIndex,backpack:input('pack').checked})
  helper=new T.SkeletonHelper(actor.bones.root)
  helper.material.depthTest=false
  helper.renderOrder=5
  scene.add(actor.group,helper)
  document.querySelector('output').value=actor.triangles.toLocaleString('en')+' triangles'
}
function resize(){
  const h=Math.max(1,innerHeight-document.querySelector('nav').offsetHeight)
  renderer.setSize(innerWidth,h)
  const scale=Math.max(2.93,(input('pose').value==='death'?3.4:1.96)*h/innerWidth)/zoom
  camera.top=scale;camera.bottom=-scale
  camera.right=scale*innerWidth/h;camera.left=-camera.right
  camera.updateProjectionMatrix()
}
function spin(on){
  spinning=on
  input('turn').textContent=on?'Pause rotation':'Rotate'
}
input('lod').onchange=input('pack').onchange=rebuild
input('turn').onclick=()=>spin(!spinning)
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);spin(false)}
canvas.onpointermove=e=>{
  if(!canvas.hasPointerCapture(e.pointerId))return
  yaw+=e.movementX*.012
  pitch=T.MathUtils.clamp(pitch+e.movementY*.008,-.5,1.38)
}
canvas.onwheel=e=>{zoom=T.MathUtils.clamp(zoom*Math.exp(-e.deltaY*.001),.6,3);resize()}
input('pose').onchange=resize
window.onresize=resize
rebuild()
resize()
let prev=0
renderer.setAnimationLoop(ms=>{
  const dt=Math.min(.1,(ms-prev)/1000)
  prev=ms
  const pose=input('pose').value
  if(spinning)yaw+=dt*.53
  actor.group.rotation.y=yaw
  actor.mesh.material.wireframe=input('wire').checked
  helper.visible=input('rig').checked
  animate(actor,pose,ms/1000,dt,(ms%2000)/2000)
  const y=pose==='sit'?1.73:2.66
  const offset=pose==='sit'?1:pose==='death'?Math.min(1,(ms%2000)/1700)*-.45:0
  const x=offset*Math.sin(yaw),z=offset*Math.cos(yaw)
  camera.position.set(x,y+16*Math.sin(pitch),z+16*Math.cos(pitch))
  camera.lookAt(x,y,z)
  renderer.render(scene,camera)
})
