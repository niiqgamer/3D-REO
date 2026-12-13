import * as T from 'three'
export function light(scene,shadow=false){
  const sky=new T.HemisphereLight(shadow?0xd2d9ff:0xfffaff,shadow?0xceaccd:0xffdee9,shadow?1.47:1.54)
  const key=new T.DirectionalLight(shadow?0xffdfc9:0xfff1e4,shadow?1.77:1.91)
  key.position.set(-6,10,5)
  const edge=new T.DirectionalLight(shadow?0xb5f4ff:0xd9edff,shadow?1.37:1.18)
  edge.position.set(4,5,-6)
  scene.add(key,sky,edge,key.target)
  if(shadow){
    key.castShadow=true
    Object.assign(key.shadow.camera,{left:-13,right:13,top:14,bottom:-14,near:.05,far:40})
    key.shadow.normalBias=.019
    key.shadow.bias=-.00038
    key.shadow.radius=3
    key.shadow.mapSize.set(2048,2048)
  }
  return key
}
let gradient
// Diameter of the floating night lights in CSS pixels. softSpot reaches half opacity near 55% of its radius.
export const moteDiameter=10
export function softSpot(){
  if(gradient) return gradient
  const c=document.createElement('canvas')
  c.width=c.height=128
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
  for(const [k,v] of [[0,1],[.24,.89],[.53,.54],[.84,.094],[1,0]]) g.addColorStop(k,'rgba(255,255,255,'+v+')')
  ctx.fillStyle=g
  ctx.fillRect(0,0,128,128)
  return gradient=new T.CanvasTexture(c)
}
export function shadow(w,d,alpha=.34){
  const spot=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:softSpot(),color:0x3f3157,transparent:true,opacity:alpha,depthWrite:false}))
  spot.rotation.x=-Math.PI/2
  spot.position.y=.018
  return spot
}
