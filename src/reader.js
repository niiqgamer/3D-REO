import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {box,tint} from './forms.js'
import {attackContact} from './catalog.js'

// One shared mesh for the field prop. The master explorer keeps its free hand sockets.
const lensY=.35,lensZ=.246
function readerModel(){
  const parts=[]
  function part(g,c,x,y,z){
    parts.push(tint(g.index?g.toNonIndexed():g,c).translate(x,y,z))
  }
  const violet='#806394',ink='#43365e',gold='#ffc152',blue='#67faff'
  const disk=(r,d,c,x,y,z)=>part(new T.CylinderGeometry(r,r,d,16).rotateX(Math.PI/2),c,x,y,z)
  part(box(.18,.58,.18,.05),violet,0,-.025,0)
  part(box(.2,.074,.196,.03),gold,0,-.28,0)
  part(box(.736,.45,.34,.09),'#ffebce',0,lensY,0)
  part(box(.425,.034,.151,.016),violet,0,.573,0)
  part(box(.414,.316,.045,.022),ink,.068,lensY,-.164)
  part(new T.TorusGeometry(.105,.012,5,20),blue,.068,lensY,-.19)
  disk(.029,.012,blue,.068,lensY,-.191)
  disk(.05,.026,gold,-.222,.268,-.176)
  for(const y of [.392,.458])part(box(.111,.034,.04,.014),violet,-.222,y,-.161)
  disk(.197,.079,violet,0,lensY,.166)
  disk(.153,.036,ink,0,lensY,.212)
  disk(.113,.028,blue,0,lensY,.232)
  disk(.059,.009,'#f4ffff',0,lensY,lensZ)
  for(const x of [-.363,.363])part(new T.CylinderGeometry(.104,.104,.051,12).rotateZ(Math.PI/2),violet,x,lensY,0)
  return mergeGeometries(parts)
}
const model=readerModel(),finish=new T.MeshStandardMaterial({vertexColors:true,roughness:.62})
const plane=new T.PlaneGeometry(2,2)
const glow={transparent:true,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending}

// Expand the beam across its projected axis to keep the edges soft at any camera angle.
function beam(){
  return new T.Mesh(plane,new T.ShaderMaterial({...glow,side:T.DoubleSide,
    vertexShader:`
      varying float across;
      void main(){
        across=position.x;
        vec3 axis=modelViewMatrix[2].xyz;
        vec2 side=normalize(vec2(-axis.y,axis.x)+vec2(.00001,0.));
        vec3 v=modelViewMatrix[3].xyz+axis*uv.y;
        v.xy+=side*across*.19*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*vec4(v,1.);
      }`,
    fragmentShader:`
      varying float across;
      void main(){
        float d=abs(across);
        vec3 light=vec3(.06,.72,1.)*exp(-4.*d*d)+vec3(.94,1.,1.)*(1.-smoothstep(.08,.23,d));
        gl_FragColor=vec4(light,1.-smoothstep(.7,1.,d));
      }`
  }))
}

// A camera-facing flash with a soft centre, a travelling ring and tapering spokes.
function flare(){
  const material=new T.ShaderMaterial({...glow,
    uniforms:{phase:{value:0}},
    vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 p;
      uniform float phase;
      void main(){
        float r=length(p), wave=sqrt(phase);
        float a=atan(p.y,p.x+.00001);
        float star=pow(max(0.,cos(8.*a)),12.)*(.74+.26*cos(4.*a));
        float rays=star*(1.-smoothstep(.08,.9,r));
        float ring=1.-smoothstep(.008,.046,abs(r-.17-.68*wave));
        float halo=exp(-5.*r);
        float core=exp(-13.*r*r);
        vec3 light=vec3(.12,.82,1.)*(halo*2.+ring*.72+rays)+vec3(1.,.98,.79)*(core+rays);
        gl_FragColor=vec4(light,(1.-phase)*(1.-smoothstep(.9,1.,r)));
      }`
  })
  const mesh=new T.Mesh(plane,material)
  mesh.renderOrder=4
  return mesh
}

const wrist=new T.Vector3(),direction=new T.Vector3(),up=new T.Vector3(0,1,0)
const orientation=new T.Matrix4(),tilt=new T.Matrix4(),parent=new T.Quaternion(),aim=new T.Quaternion()
const grip=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/2)
function pointHand(hand,target,weight,scale){
  hand.getWorldPosition(wrist)
  const distance=target.distanceTo(wrist)
  // Account for the lens sitting above the grip when pitching toward a low monster.
  const pitch=Math.asin(Math.min(.95,(lensY+.012)*scale/distance))
  orientation.lookAt(target,wrist,up).multiply(tilt.makeRotationX(pitch))
  hand.parent.getWorldQuaternion(parent)
  aim.setFromRotationMatrix(orientation).multiply(grip).premultiply(parent.invert())
  hand.quaternion.slerp(aim,weight)
}

export function mountReader(actor,scene){
  const hand=actor.bones['hand-1'],device=new T.Mesh(model,finish)
  device.rotation.x=Math.PI/2
  hand.getObjectByName('Socket_Hand_R').add(device)
  const fx=new T.Group(),source=flare(),burst=flare()
  const shaft=beam(),target=new T.Vector3()
  fx.add(source,shaft,burst)
  fx.visible=false
  scene.add(fx)
  function update(u,mob,camera,confirmed){
    fx.visible=actor.group.visible&&!!mob?.group.visible&&u>.08&&u<.98
    if(!fx.visible)return
    const fire=attackContact.scan,charging=!confirmed
    const age=Math.max(0,u-fire)
    const strength=1-T.MathUtils.smoothstep(age,.135,.29)
    const weight=T.MathUtils.smoothstep(u,.17,fire)-T.MathUtils.smoothstep(age,.27,.53)
    mob.body.localToWorld(target.set(0,.84,0))
    // Lower the whole arm at close range to avoid bending the wrist too far.
    const distance=actor.group.position.distanceTo(mob.group.position)
    actor.bones['arm-1'].rotation.x+=.44*weight*(1-T.MathUtils.smoothstep(distance,1,2.6))
    pointHand(hand,target,weight,actor.group.scale.x)
    source.visible=charging||strength>0
    device.localToWorld(source.position.set(0,lensY,lensZ))
    source.quaternion.copy(camera.quaternion)
    source.scale.setScalar(charging?.24*T.MathUtils.smoothstep(u,.08,fire):.38*strength)
    source.material.uniforms.phase.value=charging?.24:1-strength
    shaft.visible=confirmed&&strength>0
    burst.visible=confirmed
    if(charging)return
    shaft.position.copy(source.position)
    shaft.lookAt(target)
    shaft.scale.set(strength,strength,source.position.distanceTo(target))
    burst.position.copy(target).addScaledVector(direction.set(0,0,1).applyQuaternion(camera.quaternion),1.02*mob.group.scale.x)
    burst.quaternion.copy(camera.quaternion)
    burst.scale.setScalar((.81+.43*Math.sqrt(age))*mob.group.scale.x)
    burst.material.uniforms.phase.value=age/(.98-fire)
  }
  function dispose(){
    fx.removeFromParent()
    device.removeFromParent()
    fx.traverse(o=>o.material?.dispose())
  }
  return {device,source,shaft,burst,update,dispose}
}
