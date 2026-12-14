import * as T from 'three'

// Coordinates in the field's existing authoring units. The exporter converts to metres.
export const hipHeight=2.71, thighLength=1.05, shinLength=1.358, ankle=.302
export const headHeight=.53, headScale=.77, spread=28*Math.PI/180
export const sides=[-1,1]
export const side=s=>s<0?'R':'L' // The character faces +Z.
export const fingers=['Little','Ring','Middle','Index']
export const fingerZ=i=>(i-1.5)*.071
export const fingerLength=i=>[.155,.197,.219,.198][i]

// The Master Base Body keeps the sculpt's face proportions: fit() in
// base-body.js stretches the head to near its width scale and lift raises the
// head joint so the crown, and every haircut built on it, stays in place.
// The feature joints sit on the sculpted eye sockets, brow ridges and smile.
export const masterFace={lift:.12,gaze:[.170,-.015,.193],brow:[.170,.165,.329],smile:[0,-.286,.375]}

// A body profile overrides the proportions above: masterFace for V01, the
// Master Base Body V02 rig (base-v02-rig.json) for the stylized body. Feature
// joints in a profile are head-local; the defaults scale with headScale.
export function skeleton(p={}){
  const hipY=p.hipHeight??hipHeight,thigh=p.thighLength??thighLength,shinL=p.shinLength??shinLength
  const hs=p.headScale??headScale,spreadA=p.spread??spread
  const dims={hipHeight:hipY,thighLength:thigh,shinLength:shinL,ankle:hipY-thigh-shinL,headScale:hs}
  const bones=[],byName={}
  function joint(name,parent,x=0,y=0,z=0){
    const b=new T.Bone()
    b.name=name
    b.position.set(x,y,z)
    b.userData.index=bones.length
    b.userData.restY=y
    bones.push(b)
    byName[name]=b
    if(parent)parent.add(b)
    return b
  }
  function socket(name,parent,x=0,y=0,z=0){
    const node=new T.Object3D()
    node.name='Socket_'+name
    node.position.set(x,y,z)
    parent.add(node)
  }
  const root=joint('root'),hip=joint('hip',root,0,hipY)
  const spine=joint('Spine_Lower',hip,0,.045)
  const mid=joint('Spine_Mid',spine,0,.055)
  const chest=joint('chest',mid,0,.06)
  const neck=joint('Neck',chest,0,p.neck??1.23)
  const head=joint('head',neck,0,(p.headHeight??headHeight)+(p.lift??0),p.headZ??.015)
  socket('Waist',hip,0,.145)
  socket('Back',chest,0,.57,-.29)
  socket('Chest',chest,0,.68,.31)
  socket('Neck',neck)
  socket('Head',head,0,.38*hs/headScale)
  socket('AboveHead',head,0,.81*hs/headScale)
  socket('Face',head,0,-.04,.39*hs/headScale)
  if(p.smile)joint('Smile',head,...p.smile)
  else joint('Smile',head,0,-.313*headScale,.44*headScale)
  const [cx,cy,cz]=p.clavicle??[.185,.958,0]
  for(const s of sides){
    const id=side(s)
    socket('Ear_'+id,head,s*.435*hs/headScale,-.104*hs/headScale,.032)
    if(p.gaze){
      joint('Gaze_'+id,head,s*p.gaze[0],p.gaze[1],p.gaze[2])
      joint('Brow_'+id,head,s*p.brow[0],p.brow[1],p.brow[2])
    }else{
      joint('Gaze_'+id,head,s*.158*headScale,-.064*headScale,.314*headScale)
      joint('Brow_'+id,head,s*.207*headScale,.135*headScale,.452*headScale)
    }
    const clavicle=joint('Clavicle_'+id,chest,s*cx,cy,cz)
    const arm=joint('arm'+s,clavicle,(p.armX??.338)*s)
    arm.rotation.z=s*spreadA
    const elbow=joint('elbow'+s,arm,0,-(p.upper??.622))
    const hand=joint('hand'+s,elbow,0,-(p.fore??.552))
    socket('Shoulder_'+id,arm)
    socket('Wrist_'+id,hand)
    socket('Hand_'+id,hand,0,-.166,.012)
    const grip=joint('grip'+s,hand,0,-(p.grip??.178))
    for(let i=0;i<4;i++){
      const name=fingers[i]+'_'+id
      const proximal=joint(name,grip,0,0,fingerZ(i))
      joint(name+'_Tip',proximal,0,-fingerLength(i)*.52)
    }
    const thumb=joint('Thumb_'+id,hand,-s*.045,-.08,.093)
    joint('Thumb_'+id+'_Tip',thumb,-s*.035,-.083,.05)
    joint('BeltMount_'+id,hip)
    const thighB=joint('thigh'+s,hip,s*(p.hipX??.284),0,p.legZ??0)
    socket('Hip_'+id,hip,s*.446,.12)
    const shin=joint('shin'+s,thighB,0,-thigh)
    const foot=joint('foot'+s,shin,0,-shinL)
    joint('Toe_'+id,foot,...(p.toe??[0,-.12,.245]))
    socket('Foot_'+id,foot)
  }
  root.updateMatrixWorld(true)
  return {bones,byName,root,dims}
}
