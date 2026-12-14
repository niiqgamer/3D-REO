import * as T from 'three'
import {orb} from './forms.js'
import {mineralKit,punchPose,bladePose,readerPose,comboPose} from './combat.js'
import {starter,strike,attackContact} from './catalog.js'
import {face,features} from './face.js'
import {baseBody} from './base-body.js'
import {hair} from './explorer-hair.js'
import {firstMasterCut} from './cuts.js'
import {arms,belt,jacket,legs,trainingTop} from './explorer-outfit.js'
import {tailor,fieldMaterial,cyan as blue} from './tailor.js'
import {skeleton,side,sides,fingers,headHeight,headScale,hipHeight,ankle,thighLength,shinLength} from './explorer-rig.js'

export const outfits=[
  ['#e9d9ca','#9376ac','#e47c5a','#f2b744'],
  ['#58c5db','#33749b','#abedea','#ff916c'],
  ['#9c83e7','#635290','#d8c0ff','#ffd97e'],
  ['#f6bc4e','#cc7138','#ffe199','#6cdbdf']
]
export const skins=['#edaf90','#b97453','#754337','#ffd2ac']
export const hairs=[['#523461','#6e4a85','#9f70c1'],['#222741','#353958','#534c77'],['#b16836','#f69649','#ffd073']]
const navy='#51465d',mid='#78618d'
function accessories(actor,has){
  const b=actor.bones
  const parts=[]
  const mount=(parent,g,c,x,y,z,opacity)=>{
    const piece=new T.Mesh(g,new T.MeshStandardMaterial({color:c,transparent:true,opacity,roughness:.29,depthWrite:false}))
    piece.position.set(x,y,z)
    if(parent===b.head){piece.scale.setScalar(headScale);piece.position.multiplyScalar(headScale)}
    parent.add(piece)
    parts.push(piece)
    return piece
  }
  if(has(0))mount(b.head,orb(.937,1.014,.911,22,16),'#b4eefe',0,.111,-.014,.235)
  if(has(2))mount(b.head,orb(.561,.167,.254,18,8),'#45e0ff',0,-.039,.331,.345)
  if(has(11)){
    const ring=mount(b.root,new T.TorusGeometry(1.32,.022,5,46),'#ffe5a7',0,.155,0,.94)
    ring.rotation.x=1.57
    for(let i=0;i<5;i++)mount(ring,new T.OctahedronGeometry(.101),blue,1.32*Math.sin(i*1.2566),1.32*Math.cos(i*1.2566),0,.98)
    actor.aura=ring
  }
  return ()=>parts.forEach(p=>{p.geometry.dispose();p.material.dispose()})
}

function fieldTablet(t){
  t.module('tablet')
  const part=(c,w,h,d,y,z,r)=>t.patch('chest',c,0,.405+y*Math.cos(.65)-z*Math.sin(.65),.921+y*Math.sin(.65)+z*Math.cos(.65),w,h,d,r,[.65,0,0])
  part('#6c567b',1.215,.797,.129,0,0,.057)
  part('#efdfce',1.189,.763,.082,0,.039,.039)
  part('#615077',1.14,.713,.02,0,-.064,.009)
  part('#83cbda',1.048,.612,.014,0,-.077,.005)
  part('#ae8bb1',.264,.23,.019,0,.084,.009)
  part(blue,.17,.055,.021,0,.098,.005)
}

const cache=new Map()
export function makeAvatar({suit=0,skin=0,hairId=0,haircut=0,faceId=0,lite=false,lod=lite?2:0,gear=starter,holding=false,backpack=true,studio=false,fashion,baseOnly=false}={}){
  const has=id=>gear.includes(id)
  const detailedHair=studio&&lod===0&&haircut>=firstMasterCut
  const rig=skeleton(), key=[fashion,baseOnly,suit,skin,hairId,haircut,faceId,lod,holding,backpack,detailedHair,...gear].join('.')
  if(!cache.has(key)){
    const t=tailor(rig,lod)
    const master=baseOnly||fashion!==undefined
    const sleeveless=fashion===1||fashion===3
    const shorts=fashion===2||fashion===3
    if(master){
      const covered=new Set()
      if(!baseOnly){
        if(!sleeveless)for(const zone of ['trunk','arm','hand'])covered.add(zone)
        if(!shorts)covered.add('leg')
        covered.add('foot')
      }
      baseBody(t,skins[skin],baseOnly?'#ee91b9':outfits[suit][0],covered)
      features(t,skins[skin],faceId)
    }else face(t,skins[skin],faceId)
    if(!baseOnly)hair(t,hairs[hairId],outfits[suit][3],has,haircut,skins[skin],detailedHair)
    const palette=has(4)?outfits[suit]:[mid,navy,outfits[suit][2],outfits[suit][3]]
    if(!baseOnly){
      if(sleeveless)trainingTop(t,outfits[suit])
      else jacket(t,skins[skin],palette,has,backpack)
      if(fashion!==3)belt(t,palette[3])
      if(!sleeveless)arms(t,skins[skin],palette,has)
      legs(t,palette,has,[mid,'#316784','#695494','#a8583d'][suit],shorts)
      if(holding)fieldTablet(t)
      else mineralKit(t,has)
    }
    cache.set(key,t.finish())
    if(cache.size>12){
      for(const [k,g] of cache)if(!g.userData.users&&k!==key){
        g.dispose()
        cache.delete(k)
        break
      }
    }
  }
  const g=cache.get(key)
  g.userData.users=(g.userData.users||0)+1
  const mat=fieldMaterial()
  const mesh=new T.SkinnedMesh(g,mat)
  mesh.add(rig.root)
  const sk=new T.Skeleton(rig.bones)
  mesh.bind(sk)
  mesh.frustumCulled=false
  mesh.castShadow=true
  const group=new T.Group()
  group.add(mesh)
  const api={mode:strike({gear}),group,mesh,bones:rig.byName,triangles:g.index.count/3,
    expression(value){
      const closed=value==='blink'||value==='down'
      for(const s of sides){
        const id=side(s)
        const eye=rig.byName['Gaze_'+id]
        eye.scale.y=closed?.05:1
        const brow=rig.byName['Brow_'+id]
        brow.rotation.z=s*(value==='focus'?.32:value==='down'?-.22:0)
      }
      rig.byName.Smile.rotation.z=value==='down'?Math.PI:0
    },
    dispose(){
      api.trace?.material.dispose()
      api.reader?.dispose()
      api.camp?.removeFromParent()
      group.removeFromParent()
      g.userData.users--
      release()
      sk.dispose()
      mat.dispose()
    }
  }
  const release=accessories(api,has)
  animate(api,'idle',0,1)
  return api
}

const mix=T.MathUtils.lerp
const sin=Math.sin
function gatherPose(u,set,b,f){
  const ease=(a,z)=>T.MathUtils.smoothstep(u,a,z)
  const crouch=ease(0,.39)-ease(.68,1)
  const reach=ease(.14,.52)-ease(.57,.87)
  const grip=ease(.46,.58)-ease(.84,1)
  const tilt=.91*crouch+.3*reach
  b.hip.position.y=mix(b.hip.position.y,hipHeight-.002-1.36*crouch-.28*reach,f)
  b.hip.position.z=mix(b.hip.position.z,-.31*crouch+.13*reach,f)
  set('hip')
  set('chest',tilt,.19*crouch,.16*reach)
  set('head',-.44*crouch,-.23*crouch,-.1*reach)
  // Reach past the right knee, close the hand, then bring it back toward the belt.
  set('arm-1',-.98*crouch-.48*reach,0,-.25+.14*reach)
  set('elbow-1',-.18-.69*crouch+.69*reach-.46*grip*(1-reach),.11,.08)
  set('hand-1',-.08*reach,-.16,.22*reach)
  set('grip-1',0,0,.09+.91*grip)
  set('arm1',-.29*crouch,0,.25+.51*crouch)
  set('elbow1',-.18-.8*crouch,-.32*crouch,-.38*crouch)
  set('hand1',.21*crouch,.14,-.21*crouch)
  set('grip1',0,0,-.09-.26*crouch)
  return crouch
}
export function animate(actor,state,t,dt,progress=0){
  if(actor.aura)actor.aura.rotation.z=t
  if(state==='a'){
    actor.mesh.skeleton.pose()
    actor.expression('smile')
    return
  }
  const gather=state==='gather',combo=state==='attack'&&actor.mode==='punch'&&actor.punchStep!=null
  const timed=gather||combo||state==='attack'&&!!attackContact[actor.mode]
  const b=actor.bones, f=timed?T.MathUtils.smoothstep(progress,0,.12):1-Math.exp(-dt*17)
  function set(name,x=0,y=0,z=0){
    const r=b[name].rotation
    r.set(mix(r.x,x,f),mix(r.y,y,f),mix(r.z,z,f))
  }
  const sit=state==='sit',die=state==='death',hit=state==='hit',cast=state==='cast',attack=state==='attack'
  const run=state==='run',walk=state==='walk',move=run||walk
  const reading=state==='tablet'
  const cycle=t*(run?11.3:7.6),wave=Math.sin(cycle),breath=sin(t*2.55)
  const thrust=Math.sin(Math.PI*Math.min(progress*1.29,1))**2
  const swing=attack?thrust:0, channel=cast?Math.sin(Math.PI*progress):0
  const collapse=die?T.MathUtils.smoothstep(progress,0,.87):0
  // Two-link leg IK. Match the planted interval to horizontal speed at game scale.
  const phase=(cycle/(2*Math.PI))%1
  const stance=run?.34:.5
  const stride=(run?4.72:2.54)*2*Math.PI/(run?11.3:7.6)/.515
  const bob=(run?.177:.191)*Math.cos((phase-stance*.5)*2*Math.PI)**2
  // Allow clearance for the boot heels through a fall and for the pack at rest.
  const fall=1.52*collapse,lower=fall-.27*collapse
  const fallen=thighLength*Math.cos(fall)+(shinLength+ankle)*Math.cos(lower)+.318*sin(lower)
  const base=sit?.304:die?fallen:move?hipHeight-.31+bob:hipHeight-.002
  const stepPhase=!timed?0:gather?gatherPose(progress,set,b,f):combo?comboPose(actor.punchStep,progress,set,b,f)
    :actor.mode==='scan'?readerPose(progress,set,b,f):bladePose(actor.mode,progress,set,b,f)
  const lunge=stepPhase*(gather?.35:combo?(actor.punchStep?.36:.57):actor.mode==='scan'?.32:1)
  if(!timed){
    b.hip.position.y=mix(b.hip.position.y,base,f)
    set('hip',-fall,move?wave*.108:0,0)
    set('chest',sit?.115:hit?-.39:move?(run?.245:.114):.022+breath*.016+swing*.228,
      move?-wave*.24:hit?.145:swing*.95-channel*.36,hit?.14:0)
    set('head',reading?.441:sit?-.135:hit?-.218:move?-.117:-.041-(actor.tilt??0)+breath*.025+collapse*.28,
      swing*-.66+(move?.095*wave:sin(t*.89)*.083),move?0:sin(t*1.1)*.041)
  }
  b.head.position.y=mix(b.head.position.y,headHeight+breath*.01,f)
  for(const s of sides){
    const tleg=(phase+(s<0?.5:0))%1
    const flight=Math.max(0,(tleg-stance)/(1-stance))
    const lift=sin(Math.PI*flight)**2
    const dz=timed?(s<0?lunge:0)-b.hip.position.z:stride*stance*(flight?-.5*Math.cos(Math.PI*flight):.5-tleg/stance)
    const stepLift=timed&&s<0?.16*sin(Math.PI*stepPhase):0
    const dy=timed?b.hip.position.y-ankle-stepLift:base-ankle-lift*(run?.625:.285)
    const bend=Math.acos(T.MathUtils.clamp((dy*dy+dz*dz-thighLength**2-shinLength**2)/(2*thighLength*shinLength),-1,1))
    const hip=-Math.atan2(dz,dy)-Math.atan2(shinLength*sin(bend),thighLength+shinLength*Math.cos(bend))
    if(timed){
      set('thigh'+s,hip,0,s*(.03+.08*lunge))
      set('shin'+s,bend)
      set('foot'+s,-hip-bend,s*.115)
      continue
    }
    const step=dz/(stride*stance*.5)
    const attacking=s<0?swing:0
    set('thigh'+s,sit?-1.91:die?0:move?hip:-.039-swing*.29*s,0,s*(sit?.2:.03))
    set('shin'+s,sit?.49:die?.27*collapse:move?bend:.074+swing*.225)
    set('foot'+s,sit?.47:die?0:move?-hip-bend+lift*(run?.42:.21):-.035,s*(sit?.239:.115),sit?0:-s*.03)
    if(reading){
      set('arm'+s,-.351,0,s*.201)
      set('elbow'+s,-1.29,-s*.173,-s*.044)
      set('hand'+s,-.143,s*.37,0)
      set('grip'+s)
      continue
    }
    const raise=move?step*(run?.84:.529):.018+breath*.014
    set('arm'+s,sit?-.75:hit?.39:raise-attacking*1.72-channel*1.95,
        attacking*-.38,s*(sit?.12:.252+breath*.015+channel*.68+collapse*.74+swing*.167))
    set('elbow'+s,sit?-.78:move?(run?-.82:-.32):-.173-swing*.29-channel*.28,s*(sit?.48:.053),-s*.066)
    set('hand'+s,0,s*(move?.12:.14),0)
    set('grip'+s,0,0,-s*(actor.reader&&s<0?.83:attack?1.02:run?.61:cast?-.19:.09))
  }
  if(!attack&&!gather)b.hip.position.z=mix(b.hip.position.z,0,f)
  else if(!timed)punchPose(progress,set,b,f)
  for(const s of sides){
    set('BeltMount_'+side(s),Math.min(0,b['thigh'+s].rotation.x+.05)*.84)
    const eye=b['Gaze_'+side(s)]
    eye.rotation.y=mix(eye.rotation.y,move?0:.043*sin(t*1.63),f)
    const curl=gather?(s<0?b['grip-1'].rotation.z*.29:.05):(attack||run||(actor.reader&&s<0))?.23:.046
    for(const name of fingers)set(name+'_'+side(s)+'_Tip',0,0,-s*curl)
  }
  actor.expression(die?'down':attack||cast||hit||gather?'focus':(t%4.31>4.16)?'blink':'smile')
}
