import * as T from 'three'
import {softSpot} from './light.js'
import {rng} from './terrain.js'
import {houses,portals} from './world.js'

function settlement(){
  const group=new T.Group()
  const mats=new Map()
  function block(geometry,color,x,y,z,lit=false){
    if(!mats.has(color))mats.set(color,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color}))
    const mesh=new T.Mesh(geometry,mats.get(color))
    mesh.position.set(x,y,z)
    mesh.castShadow=mesh.receiveShadow=true
    group.add(mesh)
    return mesh
  }
  const disc=(x,y,z,r,h,col,top=r)=>block(new T.CylinderGeometry(top,r,h,24),col,x,y,z)
  block(new T.BoxGeometry(100,.4,90),'#639598',0,-.3,88)
  block(new T.BoxGeometry(30,.2,27),'#baa49e',0,-.1,88)
  for(const side of [-1,1]){
    block(new T.BoxGeometry(.14,.02,25),'#f1d3a5',side*2,0,88)
    block(new T.BoxGeometry(28,.02,.14),'#f1d3a5',0,0,88+side*2)
    for(let i=-2;i<=2;i++){
      const x=side*13.8,z=88+i*5.4
      disc(x,.95,z,.23,2,'#534b6b')
      block(new T.SphereGeometry(.46,12,8),'#ffdb88',x,2,z,true)
    }
  }
  for(const r of [3.6,4,5.4])block(new T.RingGeometry(r-.12,r,48),'#f1d3a5',0,.02,88).rotation.x=-Math.PI/2
  for(const [i,[x,z]] of houses.entries()){
    const roof=['#eb8265','#50849d','#876ca9'][i%3]
    disc(x,.2,z,2.38,.4,'#514465')
    disc(x,1.44,z,2,2.68,'#f4d6ae')
    disc(x,1.86,z,2.04,.8,'#414461')
    disc(x,2.35,z,2.1,.14,'#ffac56')
    disc(x,3.2,z,2.49,1.45,roof,.98)
    disc(x,4.05,z,.82,.35,'#63516c')
    for(let k=0;k<8;k++){
      const angle=Math.PI*k/4
      block(new T.BoxGeometry(.84,.51,.11),'#91e4fa',x+2.02*Math.sin(angle),1.84,z+2.02*Math.cos(angle),true).rotation.y=angle
    }
    const angle=Math.atan2(-x,88-z)
    for(const [r,w,h,c] of [[2,1.35,2,'#55445e'],[2.09,1.07,1.83,roof],[2.2,1.8,.23,'#e7cdac']]){
      block(new T.BoxGeometry(w,h,.28),c,x+r*Math.sin(angle),h/2,z+r*Math.cos(angle)).rotation.y=angle
    }
  }
  return group
}

export function environment(world,key){
  const sky=world.children.find(v=>v.isHemisphereLight)
  const town=settlement()
  const gate=new T.Group(),frames=[]
  world.add(town,gate)
  for(const [r,w,color] of [[1.5,.15,0x494367],[1.34,.053,0xefce92],[1.16,.06,0x81fff7]]){
    const ring=new T.Mesh(new T.TorusGeometry(r,w,8,60),new T.MeshBasicMaterial({color}))
    ring.position.y=1.35
    gate.add(ring)
    frames.push(ring)
  }
  const glow=new T.Mesh(new T.PlaneGeometry(4,4),new T.MeshBasicMaterial({color:0x68ffff,map:softSpot(),transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}))
  glow.position.y=1.35
  gate.add(glow)
  const rand=rng(213)
  const seeds=Array.from({length:520},()=>[rand(),rand(),rand(),rand()])
  function cloud(n,color,size,lines=false){
    const geometry=new T.BufferGeometry()
    const pos=new T.BufferAttribute(new Float32Array(n*(lines?6:3)),3)
    geometry.setAttribute('position',pos)
    const style={color,transparent:true,depthWrite:false,fog:false}
    const obj=lines?new T.LineSegments(geometry,new T.LineBasicMaterial(style)):
      new T.Points(geometry,new T.PointsMaterial({...style,size,map:softSpot(),blending:T.AdditiveBlending}))
    obj.frustumCulled=false
    world.add(obj)
    return {obj,pos,n}
  }
  const motes=cloud(280,0xffe697,10),snow=cloud(520,0xeefaff,7),wind=cloud(48,0xbdf9ff,1,true),rain=cloud(450,0x9ddfff,1,true)
  const dayFog=new T.Color(0x8380a9),nightFog=new T.Color(0x42497f)
  const day=new T.Color(0xffdfc9),moon=new T.Color(0x8ca7ff)
  let shade
  return (p,state,t,dt,options)=>{
    const {night,weather}=state
    const target=night?1:0
    shade=T.MathUtils.lerp(shade??target,target,1-Math.exp(-dt*.8))
    key.color.lerpColors(day,moon,shade)
    key.intensity=(weather==='rain'?1.37:1.77)-shade*.68
    sky.intensity=1.47-shade*.7
    world.fog.color.lerpColors(dayFog,nightFog,shade)
    town.visible=!!p.area
    const portal=portals[p.area]
    gate.position.set(portal.x,.06,portal.z)
    frames[2].scale.setScalar(.95+.048*Math.sin(t*3))
    glow.material.opacity=.72+.2*Math.cos(t*2)
    const gust=Math.max(0,Math.sin(t*.64))**3*(weather==='wind'?1:.38)
    for(const [cloud,on] of [[motes,night],[snow,weather==='snow'],[rain,weather==='rain'],[wind,gust>.02]]){
      const {obj,pos,n}=cloud
      obj.visible=options.weather&&on
      if(!obj.visible)continue
      obj.material.opacity=cloud===wind?.49*gust:cloud===rain?.54:cloud===snow?.83:.91
      obj.position.set(p.x,0,p.z)
      const extent=32/options.zoom
      const count=options.quality==='low'?Math.ceil(n*.55):n
      obj.geometry.setDrawRange(0,count*(obj.isLineSegments?2:1))
      for(let i=0;i<count;i++){
        const [a,b,c,d]=seeds[i]
        const x=(a-.5)*extent,z=(b-.5)*extent
        if(cloud===wind){
          const u=((a+t*.32)%1-.5)*extent,v=.5+3*c+.22*Math.sin(t*4+d*7)
          pos.setXYZ(2*i,u,v,z)
          pos.setXYZ(2*i+1,u+.5+d*1.5,v+.08*Math.sin(t*4+d*7),z-.15)
        }else if(cloud===rain){
          const y=10-((c+t*(.89+d*.18))%1)*10
          pos.setXYZ(2*i,x-.18*y,y,z)
          pos.setXYZ(2*i+1,x-.18*y-.062,y+.35,z)
        }else if(cloud===snow)pos.setXYZ(i,x+Math.sin(t+d*12)*.62+gust,9-((c+t*(.14+d*.055))%1)*9,z)
        else pos.setXYZ(i,x+Math.cos(t*.68+d*13),.42+4*((c+t*.072)%1),z+Math.sin(t*.35+d*12))
      }
      pos.needsUpdate=true
    }
  }
}
