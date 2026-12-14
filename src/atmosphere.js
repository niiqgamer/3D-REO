import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {softSpot,moteDiameter} from './light.js'
import {rng} from './terrain.js'
import {houses,portals} from './world.js'

function settlement(){
  const group=new T.Group()
  const mats=new Map(),districts=[]
  let batch=group
  const random=rng(452)
  const stone='#544b6b',brass='#f1b26e',cyan='#98f4ed'
  const orb=(x,y,z,r,c)=>block(new T.IcosahedronGeometry(r,1),c,x,y,z)
  function block(geometry,color,x,y,z,lit=false){
    if(!mats.has(color))mats.set(color,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color}))
    const mesh=new T.Mesh(geometry,mats.get(color))
    mesh.position.set(x,y,z)
    mesh.castShadow=mesh.receiveShadow=true
    batch.add(mesh)
    return mesh
  }
  const disc=(x,y,z,r,h,col,top=r)=>block(new T.CylinderGeometry(top,r,h,24),col,x,y,z)
  block(new T.BoxGeometry(100,.4,90),'#639598',0,-.3,88)
  block(new T.BoxGeometry(30,.2,27),'#887f8d',0,-.1,88)
  // Terracotta paving, planted waterfront and brass inlays.
  for(let i=-7;i<=7;i++)for(let j=-6;j<=6;j++){
    const x=i*2,z=88+j*2
    const main=Math.abs(x)<3||Math.abs(z-88)<3
    const colors=main?['#d9bda1','#d6b7a9','#ceb3a2']:['#af99a2','#ae9ca2','#b9a3a4']
    block(new T.BoxGeometry(1.97,.024,1.97),colors[Math.floor(random()*3)],x,0,z)
    if(i%2===0&&j%2===0)disc(x,.018,z,.15,.01,brass)
  }
  for(const end of [-1,1]){
    const z=88+end*12.83
    block(new T.BoxGeometry(28,.46,.65),stone,0,.2,z)
    block(new T.BoxGeometry(28,.11,.68),brass,0,.44,z)
    for(let i=-5;i<=5;i++){
      const x=i*2.56
      if(i){
        disc(x,1.1,z,.14,1.5,stone)
        sphereLamp(x,1.97,z,.26)
      }
      for(let j=0;j<3;j++){
        const h=random()*3+1.5
        orb(x+random()*2,h*.23,z+end*(2+j),h*.75,['#5c637e','#747098','#4c6e82'][j])
      }
    }
  }
  function sphereLamp(x,y,z,r){
    block(new T.SphereGeometry(r,12,8),'#ffdb88',x,y,z,true)
    disc(x,y-r,z,r*.82,.14,brass)
    disc(x,y+r,z,r*.56,.1,stone)
  }
  for(const side of [-1,1]){
    for(const depth of [-10,-4,4,10]){
      const x=side*4.32,z=88+depth
      disc(x,.15,z,.84,.29,stone)
      disc(x,.33,z,.76,.16,brass)
      disc(x,.5,z,.68,.25,'#c38773',.78)
      for(let i=0;i<7;i++){
        const u=x+Math.cos(i*2.2)*.54,v=z+Math.sin(i*2.2)*.54
        orb(u,.69,v,.39,i%2?'#629389':'#54928f')
        orb(u,.92,v,.15,i%2?'#ffa386':'#efc68b')
      }
      disc(x,1.39,z,.095,2.45,stone)
      sphereLamp(x,2.72,z,.36)
    }
  }
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8
    for(const r of [2.4,4.7])block(new T.BoxGeometry(.29,.018,.29),i%2?brass:stone,Math.sin(a)*r,.023,88+Math.cos(a)*r).rotation.y=a+Math.PI/4
  }
  for(const side of [-1,1]){
    block(new T.BoxGeometry(.096,.02,25),'#f1d3a5',side*2,.013,88)
    block(new T.BoxGeometry(28,.02,.096),'#f1d3a5',0,.013,88+side*2)
    for(let i=-2;i<=2;i++){
      const x=side*13.8,z=88+i*5.4
      disc(x,.95,z,.23,2,'#534b6b')
      block(new T.SphereGeometry(.46,12,8),'#ffdb88',x,2,z,true)
    }
  }
  for(const r of [3.6,4,5.4])block(new T.RingGeometry(r-.12,r,48),'#f1d3a5',0,.02,88).rotation.x=-Math.PI/2
  for(const [i,[x,z]] of houses.entries()){
    batch=new T.Group()
    group.add(batch)
    districts.push({x,z,batch})
    const roof=['#eb8265','#50849d','#876ca9'][i%3]
    disc(x,.2,z,2.38,.4,'#514465')
    disc(x,1.44,z,2,2.68,'#f4d6ae')
    disc(x,1.86,z,2.04,.8,'#414461')
    disc(x,2.35,z,2.1,.14,'#ffac56')
    disc(x,3.2,z,2.49,1.45,roof,.98)
    disc(x,4.05,z,.82,.35,'#63516c')
    disc(x,4.24,z,.65,.09,brass)
    orb(x,4.29,z,.44,cyan)
    for(const y of [.41,1.44,2.28,2.54])disc(x,y,z,y>2?2.46:2.12,.075,y===2.54?brass:stone)
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6
      block(new T.BoxGeometry(.11,2.1,.12),'#f8d7b1',x+2.07*Math.sin(a),1.37,z+2.07*Math.cos(a)).rotation.y=a
      orb(x+2.49*Math.sin(a),2.52,z+2.49*Math.cos(a),.09,brass)
    }
    for(let k=0;k<8;k++){
      const angle=Math.PI*k/4
      block(new T.BoxGeometry(.84,.51,.11),'#91e4fa',x+2.02*Math.sin(angle),1.84,z+2.02*Math.cos(angle),true).rotation.y=angle
    }
    const angle=Math.atan2(-x,88-z)
    for(const side of [-1,1]){
      const u=x+2.29*Math.sin(angle)+side*.31*Math.cos(angle),v=z+2.29*Math.cos(angle)-side*.31*Math.sin(angle)
      block(new T.BoxGeometry(.37,.43,.1),cyan,u,1.37,v,true).rotation.y=angle
      block(new T.BoxGeometry(.07,.33,.14),brass,u,.86,v).rotation.y=angle
    }
    block(new T.BoxGeometry(1.94,.21,.96),brass,x+2.22*Math.sin(angle),2.17,z+2.22*Math.cos(angle)).rotation.y=angle
    for(const [r,w,h,c] of [[2,1.35,2,'#55445e'],[2.09,1.07,1.83,roof],[2.2,1.8,.23,'#e7cdac']]){
      block(new T.BoxGeometry(w,h,.28),c,x+r*Math.sin(angle),h/2,z+r*Math.cos(angle)).rotation.y=angle
    }
  }
  for(const part of [group,...districts.map(d=>d.batch)]){
    const batches=new Map()
    for(const mesh of [...part.children]){
      if(!mesh.isMesh)continue
      mesh.updateMatrix()
      const geo=mesh.geometry.applyMatrix4(mesh.matrix)
      if(!batches.has(mesh.material))batches.set(mesh.material,[])
      batches.get(mesh.material).push(geo.index?geo.toNonIndexed():geo)
      mesh.removeFromParent()
    }
    for(const [mat,geos] of batches){
      const combined=new T.Mesh(mergeGeometries(geos),mat)
      combined.receiveShadow=combined.castShadow=true
      part.add(combined)
      for(const g of geos)g.dispose()
    }
  }
  group.userData.districts=districts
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
  for(const s of [-1,1]){
    const post=new T.Mesh(new T.CylinderGeometry(.18,.27,1.45,8),new T.MeshStandardMaterial({color:0x5b4a6c}))
    post.position.set(1.61*s,.74,0)
    const gem=new T.Mesh(new T.OctahedronGeometry(.32),new T.MeshBasicMaterial({color:0xffcf80}))
    gem.scale.y=1.77
    gem.position.set(s*1.61,1.91,0)
    gate.add(post,gem)
  }
  const glow=new T.Mesh(new T.PlaneGeometry(4,4),new T.MeshBasicMaterial({color:0x68ffff,map:softSpot(),transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}))
  glow.position.y=1.35
  gate.add(glow)
  for(const part of gate.children)part.material.transparent=true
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
  const motes=cloud(280,0xffe697,moteDiameter),snow=cloud(520,0xeefaff,7),wind=cloud(48,0xbdf9ff,1,true),rain=cloud(450,0x9ddfff,1,true)
  const dayFog=new T.Color(0x8380a9),nightFog=new T.Color(0x42497f)
  const day=new T.Color(0xffdfc9),moon=new T.Color(0x8ca7ff)
  // One soft pool for the local explorer. Keep it independent of weather particles.
  const lamp=new T.PointLight(0xffe1ad,0,5.9,2)
  const pool=new T.Mesh(new T.PlaneGeometry(7.6,7.6),new T.MeshBasicMaterial({
    map:softSpot(),color:0xffd4a1,transparent:true,depthWrite:false,blending:T.AdditiveBlending
  }))
  pool.rotation.x=-Math.PI/2
  world.add(lamp,pool)
  let shade
  const ahead=new T.Vector3()
  function followLamp(shade,p,dt){
    const strength=p.dead?0:shade
    ahead.set(p.x+.56*Math.sin(p.yaw),4.08,p.z+.56*Math.cos(p.yaw))
    lamp.position.lerp(ahead,lamp.position.distanceToSquared(ahead)>9?1:1-Math.exp(-dt*14))
    lamp.intensity=strength*5.1
    pool.position.set(lamp.position.x,.045,lamp.position.z)
    pool.visible=strength>.001
    pool.material.opacity=.22*strength
  }
  return (p,state,t,dt,options)=>{
    const {night,weather}=state
    const target=night?1:0
    shade=T.MathUtils.lerp(shade??target,target,1-Math.exp(-dt*.8))
    key.color.lerpColors(day,moon,shade)
    key.intensity=(weather==='rain'?1.37:1.77)-shade*.68
    sky.intensity=1.47-shade*.7
    followLamp(shade,p,dt)
    world.fog.color.lerpColors(dayFog,nightFog,shade)
    town.visible=!!p.area
    if(p.area)for(const {x,z,batch} of town.userData.districts){
      const dx=x-p.x,dz=z-p.z,s=Math.sin(options.yaw),c=Math.cos(options.yaw)
      batch.visible=!(dx*s+dz*c>.25&&dx*s+dz*c<8&&Math.abs(dx*c-dz*s)<2.82)
    }
    const portal=portals[p.area]
    gate.position.set(portal.x,.06,portal.z)
    gate.rotation.y=options.yaw
    frames[2].scale.setScalar(.95+.048*Math.sin(t*3))
    const dx=portal.x-p.x,dz=portal.z-p.z
    const depth=dx*Math.sin(options.yaw)+dz*Math.cos(options.yaw)
    const across=dx*Math.cos(options.yaw)-dz*Math.sin(options.yaw)
    const opacity=depth>0&&depth<5&&Math.abs(across)<1.9?.34:1
    for(const part of gate.children)part.material.opacity=opacity
    glow.material.opacity*=.72+.2*Math.cos(t*2)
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
