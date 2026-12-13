import * as T from 'three'

// Coordinates in the field's existing authoring units. The exporter converts to metres.
export const hipHeight=2.71, thighLength=1.05, shinLength=1.358, ankle=.302
export const headHeight=.53, headScale=.77, spread=28*Math.PI/180
export const sides=[-1,1]
export const side=s=>s<0?'R':'L' // The character faces +Z.
export const fingers=['Little','Ring','Middle','Index']
export const fingerZ=i=>(i-1.5)*.071
export const fingerLength=i=>[.155,.197,.219,.198][i]

export function skeleton(){
  const bones=[],byName={}
  function joint(name,parent,x=0,y=0,z=0){
    const b=new T.Bone()
    b.name=name
    b.position.set(x,y,z)
    b.userData.index=bones.length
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
  const root=joint('root'),hip=joint('hip',root,0,hipHeight)
  const spine=joint('Spine_Lower',hip,0,.045)
  const mid=joint('Spine_Mid',spine,0,.055)
  const chest=joint('chest',mid,0,.06)
  const neck=joint('Neck',chest,0,1.23)
  const head=joint('head',neck,0,headHeight,.015)
  socket('Waist',hip,0,.145)
  socket('Back',chest,0,.57,-.29)
  socket('Chest',chest,0,.68,.31)
  socket('Neck',neck)
  socket('Head',head,0,.38)
  socket('AboveHead',head,0,.81)
  socket('Face',head,0,-.04,.39)
  joint('Smile',head,0,-.313*headScale,.44*headScale)
  for(const s of sides){
    const id=side(s)
    socket('Ear_'+id,head,s*.435,-.104,.032)
    joint('Gaze_'+id,head,s*.158*headScale,-.064*headScale,.314*headScale)
    joint('Brow_'+id,head,s*.207*headScale,.135*headScale,.452*headScale)
    const clavicle=joint('Clavicle_'+id,chest,s*.185,.958)
    const arm=joint('arm'+s,clavicle,.338*s)
    arm.rotation.z=s*spread
    const elbow=joint('elbow'+s,arm,0,-.622)
    const hand=joint('hand'+s,elbow,0,-.552)
    socket('Shoulder_'+id,arm)
    socket('Wrist_'+id,hand)
    socket('Hand_'+id,hand,0,-.166,.012)
    const grip=joint('grip'+s,hand,0,-.178)
    for(let i=0;i<4;i++){
      const name=fingers[i]+'_'+id
      const proximal=joint(name,grip,0,0,fingerZ(i))
      joint(name+'_Tip',proximal,0,-fingerLength(i)*.52)
    }
    const thumb=joint('Thumb_'+id,hand,-s*.045,-.08,.093)
    joint('Thumb_'+id+'_Tip',thumb,-s*.035,-.083,.05)
    joint('BeltMount_'+id,hip)
    const thigh=joint('thigh'+s,hip,s*.284)
    socket('Hip_'+id,hip,s*.446,.12)
    const shin=joint('shin'+s,thigh,0,-thighLength)
    const foot=joint('foot'+s,shin,0,-shinLength)
    joint('Toe_'+id,foot,0,-.12,.245)
    socket('Foot_'+id,foot)
  }
  root.updateMatrixWorld(true)
  return {bones,byName,root}
}
