import * as T from 'three'
import {orb} from './forms.js'
import {mineralKit,punchPose,bladePose,readerPose,comboPose} from './combat.js'
import {starter,strike,attackContact} from './catalog.js'
import {face,features} from './face.js'
import {baseBody} from './base-body.js'
import {hair} from './explorer-hair.js'
import {firstMasterCut,hairPalette,outfits,skins} from './cuts.js'
import {arms,belt,jacket,legs,trainingTop} from './explorer-outfit.js'
import {tailor,fieldMaterial,cyan as blue} from './tailor.js'
import {skeleton,masterFace,side,sides,fingers} from './explorer-rig.js'
import {baseBodyV02,v02Profile,faceSurface,hairFit} from './base-v02.js'
import {faceDecal,faceTexture,framePositions,moods} from './face-paint.js'

// Which sculpt the fashion avatars use: 'v02' is the stylized Meshy body with
// its own rig, 'v01' the earlier body fitted onto the Explorer rig.
export const masterBody='v02'

export {outfits,skins}
export const hairs=hairPalette.map(([shade,base,tip])=>[shade,base,tip])
const navy='#51465d',mid='#78618d'
function accessories(actor,has){
  const b=actor.bones
  const parts=[]
  const mount=(parent,g,c,x,y,z,opacity)=>{
    const piece=new T.Mesh(g,new T.MeshStandardMaterial({color:c,transparent:true,opacity,roughness:.29,depthWrite:false}))
    piece.position.set(x,y,z)
    if(parent===b.head){const hs=actor.dims.headScale;piece.scale.setScalar(hs);piece.position.multiplyScalar(hs)}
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
export function makeAvatar({suit=0,skin=0,hairId=0,haircut=0,faceId=0,lite=false,lod=lite?2:0,gear=starter,holding=false,backpack=true,studio=false,fashion,baseOnly=false,body=masterBody,eyeColor=0}={}){
  const has=id=>gear.includes(id)
  const detailedHair=studio&&lod===0&&haircut>=firstMasterCut
  const master=baseOnly||fashion!==undefined
  const v02=master&&body==='v02'
  const rig=skeleton(v02?v02Profile:master?masterFace:undefined), key=[body,fashion,baseOnly,suit,skin,hairId,haircut,faceId,lod,holding,backpack,detailedHair,...gear].join('.')
  if(!cache.has(key)){
    const t=tailor(rig,lod)
    const sleeveless=fashion===1||fashion===3
    const shorts=fashion===2||fashion===3
    if(v02){
      // The face is a drawn decal added after the mesh (see face-paint.js).
      baseBodyV02(t,skins[skin],outfits[suit],fashion??0,baseOnly)
    }else if(master){
      const covered=new Set()
      if(!baseOnly){
        if(!sleeveless)for(const zone of ['trunk','arm','hand'])covered.add(zone)
        if(!shorts)covered.add('leg')
        covered.add('foot')
      }
      baseBody(t,skins[skin],baseOnly?'#ee91b9':outfits[suit][0],covered)
      features(t,skins[skin],faceId)
    }else face(t,skins[skin],faceId)
    // Haircuts and headgear are modelled on the Explorer skull; V02 refits them.
    t.headFit=v02?(x,y,z,part)=>hairFit(x,y,z,part,lod):null
    if(!baseOnly)hair(t,hairs[hairId],outfits[suit][3],has,haircut,skins[skin],detailedHair)
    t.headFit=null
    const palette=has(4)?outfits[suit]:[mid,navy,outfits[suit][2],outfits[suit][3]]
    // The V01 garments are cut for the Explorer rig; V02 wears its dyed bodysuit.
    if(!baseOnly&&!v02){
      if(sleeveless)trainingTop(t,outfits[suit])
      else jacket(t,skins[skin],palette,has,backpack)
      if(fashion!==3)belt(t,palette[3])
      if(!sleeveless)arms(t,skins[skin],palette,has)
      legs(t,palette,has,[mid,'#316784','#695494','#a8583d'][suit]??outfits[suit][1],shorts)
    }
    if(!baseOnly){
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
  const mat=fieldMaterial(g.userData.bodyMap)
  const mesh=new T.SkinnedMesh(g,mat)
  mesh.add(rig.root)
  const sk=new T.Skeleton(rig.bones)
  mesh.bind(sk)
  mesh.frustumCulled=false
  mesh.castShadow=true
  const group=new T.Group()
  group.add(mesh)
  // V02 draws its face on a decal on the head bone, so the mood can change
  // the whole face. Game states map onto moods; api.mood is the idle one.
  let painted=null
  if(v02){
    const look={face:faceId,eyeColor,skin:skins[skin],mood:'smile',closed:false},pos=framePositions(rig)
    const map=faceTexture(look,pos)
    if(map){
      const material=new T.MeshStandardMaterial({map,roughness:1,transparent:true,depthWrite:false,
        polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
      const decal=new T.Mesh(faceDecal(rig,Math.min(lod,2),faceSurface(lod)),material)
      decal.name='Face_Decal'
      decal.renderOrder=1
      rig.byName.head.add(decal)
      painted={look,pos,material,decal}
    }
  }
  const api={mode:strike({gear}),group,mesh,bones:rig.byName,dims:rig.dims,triangles:g.index.count/3,
    mood:'smile',
    expression(value){
      if(painted){
        // 'smile' and 'blink' are the idle face: the actor's own mood.
        const idle=moods[api.mood]?api.mood:'smile'
        const mood=value==='focus'?'determined':value==='down'?'dazed':value==='smile'||value==='blink'?idle:moods[value]?value:idle
        const closed=value==='blink'
        // Talking moods cycle mouth shapes in an uneven rhythm.
        const frame=moods[mood].talk?[0,1,2,1,0,2,2,1,0,1][Math.floor(performance.now()/140)%10]:0
        if(mood!==painted.look.mood||closed!==painted.look.closed||frame!==painted.look.frame){
          painted.look={...painted.look,mood,closed,frame}
          painted.material.map=faceTexture(painted.look,painted.pos)
        }
        return
      }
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
      painted?.material.dispose()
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
function gatherPose(u,set,b,f,legs=1){
  const ease=(a,z)=>T.MathUtils.smoothstep(u,a,z)
  const crouch=ease(0,.39)-ease(.68,1)
  const reach=ease(.14,.52)-ease(.57,.87)
  const grip=ease(.46,.58)-ease(.84,1)
  const tilt=.91*crouch+.3*reach
  b.hip.position.y=mix(b.hip.position.y,b.hip.userData.restY-.002-(1.36*crouch+.28*reach)*legs,f)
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
  const {hipHeight,thighLength,shinLength,ankle}=actor.dims
  // Crouches and bobs were tuned on the Explorer legs; shorter legs scale them.
  const legs=(thighLength+shinLength)/2.408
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
  const base=sit?.304:die?fallen:move?hipHeight-(.31-bob)*legs:hipHeight-.002
  const stepPhase=!timed?0:gather?gatherPose(progress,set,b,f,legs):combo?comboPose(actor.punchStep,progress,set,b,f)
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
  b.head.position.y=mix(b.head.position.y,b.head.userData.restY+breath*.01,f)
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
