import * as T from 'three'
import {bridges,trees,rocks,river} from './world.js'
export function rng(seed){
  return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}
const groundSize=136, centerZ=-13
export const roads=[
  [[0,27],[-2,22],[-2,13],[1.1,8],[-.7,3.5],[0,.72],[1.1,-.9],[3.25,-3.12],[3.25,-7],[3.25,-9.4],[2.3,-12.31],[3.32,-15.7],[.43,-18.5],[-2.1,-22.6],[-2.8,-27]],
  [[.23,.33],[-1.9,-.16],[-3.48,-1.09],[-4.15,-2.3]],[[-2.7,-.62],[-7,1.74],[-12,.16],[-17,2.4]],
  [[.38,1.01],[3.1,1.1],[6,.03],[11.27,1.1],[17,-.1]],
  [[2.85,-11.32],[6.9,-13.52],[11,-14.24],[14.76,-18.33],[12.04,-22.64],[7.33,-24.36],[3,-28.94]],
  [[2.5,-15.5],[-2.3,-15.4],[-5.88,-13.1],[-10.33,-12.2],[-14.8,-16.8],[-14.3,-22.8],[-19,-30],[-22,-42],[-13,-50]],
  [[-17,2.4],[-22.5,-3],[-22.5,-11],[-16,-16],[-14,-21]],
  [[17,-.1],[22.5,-3],[22.5,-10],[17,-17],[20,-26],[26,-36],[20,-48],[3,-52]],
  [[-2.8,-27],[3,-32],[6,-39],[-4,-45],[1,-52]],
  [[-30,15],[-16,19],[-2,22],[10,20],[23,14],[22.5,-3]],
  [[-22.5,-3],[-28,6],[-30,15]]
]
const curves=roads.map(points=>new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z))).getSpacedPoints(points.length*6))
export function onRoad(x,z,pad=0){
  if(x*x+z*z<(2.05+pad)**2)return true
  for(const [i,c] of curves.entries()){
    const w=(i===0?1.41:i===1?1.11:.838)+pad
    for(const v of c)if((v.x-x)**2+(v.z-z)**2<w*w)return true
  }
  return false
}
export function terrain(lite){
  const rand=rng(307),size=lite?3072:4096
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=size
  const c=canvas.getContext('2d')
  c.scale(size/groundSize,size/groundSize)
  c.translate(68,81)
  const dot=(x,z,w,d,color,a=0)=>{
    c.fillStyle=color
    c.beginPath()
    c.ellipse(x,z,w,d,a,0,Math.PI*2)
    c.fill()
  }
  function shade(x,z,w,d,color){
    c.save()
    c.translate(x,z)
    c.scale(w,d)
    const g=c.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,color)
    g.addColorStop(.43,color+'ac')
    g.addColorStop(1,color+'00')
    dot(0,0,1,1,g)
    c.restore()
  }
  const grass=c.createLinearGradient(0,24,1,-52)
  ;[[0,'#566675'],[.295,'#728b93'],[.42,'#617783'],[.59,'#688e89'],[.65,'#827a91'],[.78,'#695881'],[1,'#544c72']].forEach(([k,v])=>grass.addColorStop(k,v))
  c.fillStyle=grass
  c.fillRect(-68,-81,136,136)
  for(let i=0;i<1130;i++){
    const x=rand()*98-49,z=rand()*110-70
    c.globalAlpha=rand()*.31
    shade(x,z,1+rand()*5,.6+rand()*4,rand()>.5?'#c697a9':'#203853')
  }
  c.globalAlpha=1
  for(let i=0;i<32000;i++){
    const x=rand()*90-45,z=rand()*100-64
    dot(x,z,.043+rand()*.23,.033+rand()*.077,rand()>.5?'#c5e9e125':'#162f572a',rand()*2)
  }
  c.lineCap=c.lineJoin='round'
  const trace=(pts,col,w)=>{
    c.beginPath()
    for(const p of pts)c.lineTo(p.x,p.z)
    c.strokeStyle=col
    c.lineWidth=w
    c.stroke()
  }
  for(const [color,pad] of [['#73838b',.58],['#b1a099',.168],['#bdaea4',0]]){
    for(const [i,curve] of curves.entries()){
      trace(curve,color,(i===0?2.97:i===1?2.3:1.61)+pad)
    }
    dot(.02,0,2.36+pad,2.03+pad,color,-.57)
  }
  for(let i=0;i<2900;i++){
    const curve=curves[Math.floor(rand()*curves.length)],v=curve[Math.floor(rand()*curve.length)]
    const x=v.x+rand()*3.6-1.8,z=v.z+rand()*3.6-1.8
    if(onRoad(x,z,.1))dot(x,z,.037+rand()*.122,.019+rand()*.064,rand()<.45?'#7b637545':'#f9dfbf45',rand()-.5)
  }
  for(let i=0;i<290;i++){
    const x=rand()*72-36,z=rand()*84-55
    if(!onRoad(x,z,-.15))continue
    const w=.094+rand()*.284,h=w*.72
    dot(x,z+.038,w,h,'#837788')
    dot(x,z,w,h,'#c2b8b4')
  }
  const water=Array.from({length:690},(_,i)=>{
    const x=-65+i*.19
    return {x,z:river(x)}
  })
  for(const [w,color] of [[3.58,'#48435f'],[3.21,'#635574'],[2.96,'#384266'],[2.765,'#85e4dc'],[2.64,'#3d97ab'],[2.26,'#236083'],[1.84,'#223e69']])trace(water,color,w)
  for(let i=0;i<478;i++){
    const x=rand()*84-42,z=river(x)+(rand()-.5)*2.31
    dot(x,z,rand()*.22+.03,.014+rand()*.046,rand()<.3?'#e1fff99d':'#2cb8ce66',-.17*Math.cos(x*.52))
  }
  for(const [x,z,s] of trees){
    shade(x+.52*s,z-.53*s,2.77*s,2.4*s,'#373851')
    shade(x,z,.93*s,.78*s,'#1a293b')
  }
  for(const [x,z,s] of rocks)shade(x,z,1.6*s,1.29*s,'#414058')
  shade(-4.53,-3.35,4.88,3.37,'#386976')
  shade(-2.11,-3.44,1.33,.83,'#6a6860')
  for(const bx of bridges)shade(bx,river(bx),2.3,3.42,'#192742')
  for(let i=0;i<225;i++){
    const x=rand()*82-41,z=rand()*94-59
    if(onRoad(x,z,.82)||Math.abs(z-river(x))<2.5)continue
    const r=.5+rand()*1.4
    for(let j=0;j<3;j++){
      c.strokeStyle=j?'#c9b4d54f':'#4259706b'
      c.lineWidth=.042
      c.beginPath()
      c.ellipse(x,z,r+j*.127,r*.72+j*.11,.53,.2+j*.27,4.98)
      c.stroke()
    }
  }
  for(let i=0;i<12;i++){
    c.beginPath()
    c.arc(0,0,2.035,i*.524,i*.524+.388)
    c.strokeStyle='#ede2cead'
    c.lineWidth=.049
    c.stroke()
    const a=i*.524
    dot(2.033*Math.cos(a),2.033*Math.sin(a),.064,.064,'#685873')
  }
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=4
  const mesh=new T.Mesh(new T.PlaneGeometry(groundSize,groundSize),new T.MeshStandardMaterial({map:texture,roughness:1}))
  mesh.rotation.x=-Math.PI/2
  mesh.position.z=centerZ
  mesh.receiveShadow=true
  return mesh
}
