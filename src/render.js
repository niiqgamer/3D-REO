import * as T from 'three'
import {defaultZoom,cameraScale} from './zoom.js'
import {landscape} from './scenery.js'
import {makeAvatar,animate} from './avatar.js'
import {moodIds} from './face-paint.js'
import {fingers,side,sides} from './explorer-rig.js'
import {environment} from './atmosphere.js'
import {companion} from './droid-view.js'
import {creature,ore,strideMob} from './creatures.js'
import {light,shadow} from './light.js'
import {attackContact} from './catalog.js'
import {dist,clamp,river,bridges} from './world.js'
import {rng} from './terrain.js'
import {mountReader} from './reader.js'
import {impact} from './combat.js'
import {camping} from './camp.js'
import {effects} from './effects.js'

const mix=T.MathUtils.lerp
const vector=new T.Vector3()
const view=()=>{
  const camera=new T.OrthographicCamera(-1,1,1,-1,.1,88)
  camera.position.set(0,0,26)
  camera.lookAt(0,0,0)
  return camera
}
function look(cam,x,y,z,yaw,elev,distance=27){
  const r=distance*Math.cos(elev)
  cam.position.set(x+r*Math.sin(yaw),y+distance*Math.sin(elev),z+r*Math.cos(yaw))
  cam.lookAt(x,y,z)
  cam.updateMatrixWorld()
}
function fit(cam,w,h,size){
  cam.left=-(cam.right=size*w/h*.5)
  cam.bottom=-(cam.top=size*.5)
  cam.updateProjectionMatrix()
}
function ring(size,thick,col,opacity=.84,arc=Math.PI*2){
  const m=new T.Mesh(new T.RingGeometry(size-thick,size,64,1,0,arc),new T.MeshBasicMaterial({
    color:col,side:T.DoubleSide,transparent:true,opacity,depthWrite:false}))
  m.rotation.x=-Math.PI/2
  return m
}
export function createView(canvas){
  const touch=matchMedia('(pointer: coarse)').matches||innerWidth<720
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
  const world=new T.Scene(),camera=view()
  world.background=new T.Color('#747da3')
  world.fog=new T.Fog(0x8380a9,28.7,49)
  const key=light(world,true)
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.enabled=!touch
  const field=new T.Group()
  world.add(field)
  const cull=landscape(field,touch)
  const weather=environment(world,key)
  const lock=new T.Group()
  lock.add(ring(1,.064,0xff6c54,1),ring(.91,.032,0xffefa7,1))
  for(let i=0;i<4;i++){
    const arc=ring(1.12,.105,0xffde75,1,.44)
    arc.rotation.z=i*Math.PI/2-.22
    lock.add(arc)
  }
  world.add(lock)
  const actors=new Map(),mobs=[],crystals=[]
  const pointer=ring(.48,.072,0xffffff),select=ring(.87,.027,0xfffdf5)
  const companions=new Map()
  // Mining beam and ground ring shown while the droid digs on its own.
  const beam=new T.Mesh(new T.CylinderGeometry(.035,.26,1,18,1,true),new T.MeshBasicMaterial({color:0x63f6ff,transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}))
  const beamAxis=new T.Vector3(0,1,0),beamDirection=new T.Vector3()
  const digRing=ring(.62,.07,0x63f6ff,.8),digArc=ring(.82,.045,0xffd36b,.9,Math.PI*1.2)
  world.add(beam,digRing,digArc)
  const wave=ring(1,.063,0x57e6ff)
  const sparks=[]
  const rand=rng(73)
  for(let i=0;i<668;i++)sparks.push(rand()*76-38,.23+rand()*2.12,rand()*86-56)
  const dots=new T.BufferGeometry()
  dots.setAttribute('position',new T.Float32BufferAttribute(sparks,3))
  const dust=new T.Points(dots,new T.PointsMaterial({color:0x9efff5,size:.049,transparent:true,opacity:.83,depthWrite:false}))
  world.add(dust,select,pointer,wave)
  wave.visible=pointer.visible=false
  const ray=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),0)
  const studio=new T.Scene(),studioCam=view(),studioShade=shadow(3.74,1.74,.34)
  const particles=effects(world)
  studio.add(studioShade)
  light(studio)
  const options={weather:true,quality:touch?'low':'high',zoomPercent:defaultZoom,
    get zoom(){return cameraScale(this.zoomPercent)},
    yaw:0,studio:false,angle:0,pose:'idle',elevation:0}
  let time=0,sw=0,sh=0,marker=-20,pulse=-20,preview,portrait,heading=0
  function resize(){
    sw=innerWidth;sh=innerHeight
    const scale=options.quality==='low'?Math.min(1.34,devicePixelRatio):Math.min(1.85,devicePixelRatio)
    renderer.setPixelRatio(Math.min(scale,Math.sqrt(3200000/(sw*sh))))
    renderer.setSize(sw,sh,false)
    renderer.shadowMap.enabled=options.quality==='high'
  }
  resize()
  window.addEventListener('resize',resize)
  function place(x,z,y=0){
    const v=vector.set(x,y,z).project(camera)
    return {x:sw*(1+v.x)/2,y:sh*(1-v.y)/2}
  }
  function unproject(x,y){
    ray.setFromCamera({x:2*x/sw-1,y:1-2*y/sh},camera)
    return ray.ray.intersectPlane(floor,new T.Vector3())
  }
  function markerAt(p){
    pointer.position.set(p.x,.143,p.z)
    marker=time
  }
  function effect(ev){
    particles.emit(ev,time)
    if(ev.kind==='pulse'||ev.kind==='heal'||ev.kind==='level'){
      wave.position.set(ev.x,.137,ev.z)
      wave.material.color.set(ev.kind==='pulse'?0x6adeff:ev.kind==='heal'?0x81ffac:0xffde55)
      pulse=time
    }
  }
  const outfitId=p=>[p.fashion,p.suit,p.skin,p.hairId,p.haircut,p.faceId,p.eyeColor,...p.gear].join(':')
  function updatePortrait(p,dest){
    if(portrait===outfitId(p))return
    portrait=outfitId(p)
    preview?.dispose()
    preview=makeAvatar({...p,studio:true})
    studio.add(preview.group)
    studioShade.visible=false
    preview.group.rotation.y=.257
    const size=Math.min(220,Math.floor(Math.min(sw,sh)*renderer.getPixelRatio()))
    renderer.setViewport(0,0,size/renderer.getPixelRatio(),size/renderer.getPixelRatio())
    fit(studioCam,1,1,1.73)
    look(studioCam,0,4.641,0,0,.048)
    renderer.render(studio,studioCam)
    dest.getContext('2d').drawImage(canvas,0,canvas.height-size,size,size,0,0,dest.width,dest.height)
    renderer.setViewport(0,0,sw,sh)
    studioShade.visible=true
  }
  function showStudio(dt,dest,fitting){
    const w=dest.width,h=dest.height
    const scale=Math.min(1,canvas.width/w,canvas.height/h),dpr=renderer.getPixelRatio()
    renderer.setViewport(0,0,w*scale/dpr,h*scale/dpr)
    const close=fitting?.close
    fit(studioCam,w,h,close?2.48:fitting?6.1:Math.max(6.41,3.86*h/w))
    look(studioCam,0,close?4.41:2.65,0,0,fitting ? .12 : options.elevation||.065)
    preview.group.rotation.y=fitting?.angle??options.angle
    animate(preview,options.pose,time,dt,(time*.98)%1)
    renderer.render(studio,studioCam)
    const c=dest.getContext('2d')
    c.clearRect(0,0,w,h)
    c.drawImage(canvas,0,canvas.height-h*scale,w*scale,h*scale,0,0,w,h)
    renderer.setViewport(0,0,sw,sh)
  }
  // A head-and-shoulders shot of a look, for the haircut picker. Builds the
  // avatar at LOD1 in bind pose beside the hidden fitting-room preview.
  // A still for a picker tile. shot.body frames the whole figure; otherwise
  // the head, turned by shot.turn, showing shot.mood on the V02 face.
  function thumbnail(p,dest,shot={}){
    const a=makeAvatar({...p,lod:shot.body?0:1})
    if(shot.mood)a.mood=shot.mood
    animate(a,options.pose,0,0,0)
    const shown=preview?.group.visible
    if(preview)preview.group.visible=false
    studio.add(a.group)
    studioShade.visible=false
    a.group.rotation.y=shot.turn??.3
    a.group.updateMatrixWorld(true)
    const head=a.bones.head.getWorldPosition(new T.Vector3())
    const dpr=renderer.getPixelRatio(),size=Math.min(dest.width,canvas.width,canvas.height)
    renderer.setViewport(0,0,size/dpr,size/dpr)
    if(shot.body){
      fit(studioCam,1,1,6.3)
      look(studioCam,0,2.75,0,0,.08)
    }else{
      fit(studioCam,1,1,shot.size??1.95)
      look(studioCam,0,head.y+(shot.lift??.1),0,0,.06)
    }
    renderer.render(studio,studioCam)
    const c=dest.getContext('2d')
    c.clearRect(0,0,dest.width,dest.height)
    c.drawImage(canvas,0,canvas.height-size,size,size,0,0,dest.width,dest.height)
    renderer.setViewport(0,0,sw,sh)
    studioShade.visible=true
    studio.remove(a.group)
    a.dispose()
    if(preview)preview.group.visible=shown
  }
  function dress(p,dt,avatar,dest,pose){
    time+=dt
    updatePortrait(p,avatar)
    preview.mood=moodIds[p.mood]??'smile'
    showStudio(dt,dest,pose)
  }
  // Render just the sleeve and hand ranges of the current studio avatar. Cache
  // each grip on its canvas until the outfit changes or a new tablet opens.
  // Highest point of the posed hand above the wrist, from the vertices bound
  // to the hand and finger bones. V02 hands are longer than V01's, so the
  // frame follows the hand instead of a fixed height.
  function handTop(mesh,s,wrist){
    const g=mesh.geometry,pos=g.attributes.position,index=g.attributes.skinIndex,weight=g.attributes.skinWeight
    const id=side(s),own=new RegExp('^(hand'+s+'|grip'+s+'|(Index|Middle|Ring|Little|Thumb)_'+id+'(_Tip)?)$')
    const names=mesh.skeleton.bones.map(b=>b.name),v=new T.Vector3()
    let top=-Infinity
    for(let i=0;i<pos.count;i++){
      if(!own.test(names[weight.getX(i)>=weight.getY(i)?index.getX(i):index.getY(i)]))continue
      mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld)
      top=Math.max(top,v.y)
    }
    return top===-Infinity?wrist.y+.234:top
  }
  function showHands(){
    const {mesh,bones,group}=preview
    const geo=mesh.geometry,parts=geo.userData.modules
    for(const s of sides){
      const id=side(s),dest=document.querySelector('[data-hand="'+id+'"]')
      if(!dest||dest.dataset.outfit===portrait)continue
      const first=(parts['Jacket_Sleeve_'+id]??parts.Master_Base_Body)[0]
      const last=(parts['Glove_'+id]??parts['Hand_'+id]??parts.Master_Base_Body).at(-1)
      const rotations=new Map()
      const turn=(bone,x,y,z)=>{
        const rotation=bones[bone].rotation
        rotations.set(rotation,rotation.clone())
        rotation.set(x,y,z,'ZXY')
      }
      const yaw=group.rotation.y
      group.rotation.y=0
      turn('hip',0,0,0)
      turn('chest',0,0,0)
      turn('arm'+s,.26,-s*.28,s*2.74)
      turn('elbow'+s,0,0,0)
      turn('hand'+s,.16,-s*.11,s*.12)
      turn('grip'+s,0,0,-s*1.12)
      for(const f of fingers)turn(f+'_'+id+'_Tip',0,0,-s*.61)
      turn('Thumb_'+id,-.05,0,-s*.09)
      group.updateMatrixWorld(true)
      const wrist=bones['hand'+s].getWorldPosition(vector)
      const w=dest.width,h=dest.height,dpr=renderer.getPixelRatio()
      const scale=Math.min(1,canvas.width/w,canvas.height/h)
      renderer.setViewport(0,0,w*scale/dpr,h*scale/dpr)
      // From 1.14 below the wrist to 0.19 above the fingertips: on V01 this
      // is the original 1.56-unit frame centred 0.36 below the wrist.
      const bottom=wrist.y-1.14,top=handTop(mesh,s,wrist)+.19
      // The edge toward the tablet stays 0.293 past the wrist, so the hand
      // overlaps the tablet frame the same way at any frame size.
      const size=top-bottom
      fit(studioCam,w,h,size)
      look(studioCam,wrist.x+s*(.293-size*w/h/2),(top+bottom)/2,wrist.z,0,0)
      const face=group.getObjectByName('Face_Decal')
      if(face)face.visible=false
      geo.setDrawRange(first.start,last.start+last.count-first.start)
      studioShade.visible=false
      renderer.render(studio,studioCam)
      const ctx=dest.getContext('2d')
      ctx.clearRect(0,0,w,h)
      ctx.drawImage(canvas,0,canvas.height-h*scale,w*scale,h*scale,0,0,w,h)
      dest.dataset.outfit=portrait
      geo.setDrawRange(0,Infinity)
      if(face)face.visible=true
      studioShade.visible=true
      group.rotation.y=yaw
      for(const [rotation,old] of rotations)rotation.copy(old)
      renderer.setViewport(0,0,sw,sh)
    }
  }
  function draw(s,id,dt,avatar,studioCanvas){
    const p=s.players.find(v=>v.id===id)
    if(!p)return
    time+=dt
    weather(p,s.sky,time,dt,options)
    field.visible=dust.visible=!p.area
    updatePortrait(p,avatar)
    if(options.studio&&studioCanvas)showStudio(dt,studioCanvas)
    if(document.querySelector('.tablet[open]'))showHands()
    for(const [id,a] of actors) if(!s.players.some(v=>v.id===id)){
      a.dispose()
      actors.delete(id)
      companions.get(id)?.dispose()
      companions.delete(id)
    }
    const factor=1-Math.exp(-dt*20)
    for(const v of s.players){
      let a=actors.get(v.id)
      // A small gap between thresholds prevents rebuilding a nearby player on every step.
      const distance=dist(p,v)
      const lod=options.quality==='low'?2:id===v.id?0:distance<(a?.lod===1?10:8)?1:2
      const holding=!!v.tablet&&v.pose==='idle'&&!v.dead
      const stow=v.pose==='gather'&&v.gear.some(i=>i===14||i===15)
      const style=outfitId(v)+':'+lod+':'+holding+':'+stow
      if(!a||a.style!==style){
        a?.dispose()
        a=makeAvatar({...v,gear:stow?v.gear.filter(i=>i!==14&&i!==15):v.gear,lod,holding})
        if(a.mode==='scan'&&!holding)a.reader=mountReader(a,world)
        a.lod=lod
        a.style=style;a.tilt=.24
        a.group.scale.setScalar(.515)
        a.group.rotation.y=v.yaw
        a.group.position.set(v.x,0,v.z)
        a.group.add(shadow(3.36,1.85,.44))
        actors.set(v.id,a)
        world.add(a.group)
      }
      const g=a.group
      g.visible=v.id===id||distance<Math.max(18,24/options.zoom)
      if(!g.visible)continue
      const delta=v.yaw-g.rotation.y
      g.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*factor
      const snap=dist(v,g.position)>2.6
      g.position.x=mix(g.position.x,v.x,snap?1:factor)
      g.position.z=mix(g.position.z,v.z,snap?1:factor)
      g.position.y= Math.abs(v.z-river(v.x))<2.37&&bridges.some(b=>Math.abs(v.x-b)<1.55)?.11:0
      const resting=camping(a,v,world,dt,heading)
      const action=v.dead?'death':v.hit>0&&v.pose!=='attack'&&v.pose!=='gather'?'hit':resting?(a.fold>.32?'walk':'cast'):holding?'tablet':v.pose
      a.punchStep=v.punchStep
      if(a.reader)a.reader.device.visible=action!=='gather'
      let progress=v.time?1-v.action/v.time:0
      // Smooth timed attacks between server snapshots, at most one 50 ms tick ahead.
      if((action==='gather'||action==='attack'&&(attackContact[a.mode]||a.punchStep!=null))&&v.time){
        if(a.remaining!==v.action){a.remaining=v.action;a.sampleTime=time}
        progress=Math.min(1,progress+Math.min(.05,time-a.sampleTime)/v.time)
      }else a.remaining=null
      animate(a,action,action==='walk'||action==='run'?time*1.3:time,dt,resting?a.fold*2:v.dead?Math.min(1,(3-v.dead)*1.34):progress)
      if(a.reader)a.readerProgress=action==='attack'?progress:0
      else impact(a,action,progress)
      a.mesh.material.color.setRGB(1,v.hit>0?.48:1,v.hit>0?.41:1)
    }
    const hero=actors.get(id).group
    const {x,y,z}=hero.position
    const vh=Math.max(8.68,Math.min(10.58,16.4*sh/sw),sw/sh<.74?11.6:10.18)/options.zoom
    fit(camera,sw,sh,vh)
    // Keep foreground terrain in front of the near plane at wide zoom.
    const retreat=Math.max(0,vh-24)
    world.fog.near=28.7+retreat
    world.fog.far=49+retreat+Math.max(0,vh-11)
    const range=Math.max(19,Math.hypot(camera.right,camera.top*1.94)+4)
    const turn=options.yaw-heading
    heading+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-dt*9))
    look(camera,x,1.127,z,heading,.543,27+retreat)
    if(!p.area)cull(x,z,heading,camera.right,camera.top)
    lock.visible=false
    key.position.set(x-8,14,z+7)
    key.target.position.set(x,0,z)
    select.position.set(x,y+.015,z)
    select.visible=!p.dead
    select.scale.setScalar(1+.042*Math.sin(time*2.53))
    const occupied=s.players.filter(v=>v.area===p.area&&actors.get(v.id).group.visible)
      .map(v=>actors.get(v.id).group.position)
    let mining=false
    for(const owner of s.players){
      const own=owner.id===id
      const actor=actors.get(owner.id)
      let bot=companions.get(owner.id)
      if(!owner.droid||owner.area!==p.area||(!own&&(owner.dig?dist(p,owner.dig)>range:!actor.group.visible))){
        bot?.hide()
        continue
      }
      if(!bot){
        bot=companion(world)
        companions.set(owner.id,bot)
      }
      const active=bot.update(owner,actor.group.position,own,!own||options.quality==='low',heading,time,dt,occupied)
      if(own)mining=active
    }
    beam.visible=digRing.visible=digArc.visible=mining
    if(mining){
      const bot=companions.get(id).group
      const {x:botX,y:top,z:botZ}=vector.set(0,p.droid.shell==='Prism'?-.54:-.28,0)
        .applyQuaternion(bot.quaternion).add(bot.position)
      beamDirection.set(botX-p.dig.x,top,botZ-p.dig.z)
      beam.scale.set(1,beamDirection.length(),1)
      beam.quaternion.setFromUnitVectors(beamAxis,beamDirection.normalize())
      beam.position.set((botX+p.dig.x)/2,top/2,(botZ+p.dig.z)/2)
      beam.material.opacity=.3+.14*Math.sin(time*11)
      digRing.position.set(p.dig.x,.05,p.dig.z)
      digRing.scale.setScalar(1+.08*Math.sin(time*4))
      digArc.position.set(p.dig.x,.06,p.dig.z)
      digArc.rotation.z=time*2.2
    }
    wave.visible=time-pulse<.68
    wave.scale.setScalar(.83+(time-pulse)*5.77)
    wave.material.opacity=clamp(1-(time-pulse)*1.5,0,1)
    pointer.visible=time-marker<1
    pointer.material.opacity=clamp(1-(time-marker),0,1)
    pointer.scale.setScalar(1+Math.sin((time-marker)*9)*.218)
    dust.position.set(Math.sin(time*.65)*.38,Math.cos(time*.83)*.33,0)
    for(const m of s.enemies){
      if(dist(p,m)>range+2&&!mobs[m.id])continue
      if(!mobs[m.id]){
        mobs[m.id]=creature(m.species,m.elite)
        world.add(mobs[m.id].group)
        mobs[m.id].group.position.set(m.x,0,m.z)
      }
      const mob=mobs[m.id],{group}=mob,wasVisible=group.visible
      group.visible=!p.area&&(m.hp>0||m.dead>m.respawn-.45)&&dist(p,m)<range
      if(!group.visible)continue
      const distance=dist(group.position,m)
      group.position.lerp(vector.set(m.x,0,m.z),!wasVisible||distance>3?1:factor)
      strideMob(mob,m,dt,time,distance*factor)
      if(m.hp&&m.id===p.selected){
        lock.visible=true
        lock.position.copy(group.position)
        lock.position.y=.068
        lock.scale.setScalar((m.elite?1.3:1)*(1+.04*Math.sin(time*5)))
        lock.rotation.y=time*.8
      }
    }
    // Both endpoints now have their interpolated transforms for this frame.
    for(const v of s.players){
      const a=actors.get(v.id)
      a.reader?.update(a.readerProgress,mobs[v.beam??v.aim],camera,v.beam!=null)
    }
    for(const n of s.nodes){
      if(!crystals[n.id]){
        const m=crystals[n.id]=ore()
        world.add(m)
        m.position.set(n.x,0,n.z)
      }
      crystals[n.id].visible=!p.area&&n.time<=0&&dist(p,n)<range
      crystals[n.id].material.emissive.setScalar(.056+.039*Math.sin(time*3+n.id))
    }
    particles.update(time,p,s.nodes,actors.get(id).bones.chest,hero.position,camera)
    renderer.render(world,camera)
  }
  function onTent(id,x,y){
    const camp=actors.get(id)?.camp
    if(!camp)return false
    ray.setFromCamera({x:2*x/sw-1,y:1-2*y/sh},camera)
    return !!ray.intersectObject(camp.children[0]).length
  }
  return {onTent,draw,dress,thumbnail,options,resize,place,unproject,markerAt,effect,actors,companions,renderer}
}
