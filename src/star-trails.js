import * as T from 'three'
import {elements} from './elements.js'
import {rng} from './terrain.js'

const capacity=8,eliteCount=38,flight=.55,unit=.022
const white=new T.Color('#ffffff'),gold=new T.Color('#ffd76a')
const palette=Object.fromEntries(Object.entries(elements).map(([k,e])=>[k,new T.Color(e.color)]))

// Each instance is first a rotating chip, then a white-cored light with a short round trail.
const vertexShader=`
  attribute vec4 head;
  attribute vec3 tail,tint;
  attribute vec2 spin;
  varying vec2 point;
  varying float span,alpha;
  varying vec3 color;
  void main(){
    vec3 p=(modelViewMatrix*vec4(head.xyz,1.)).xyz;
    color=tint;
    alpha=spin.y;
    if(alpha>=0.){
      float c=cos(spin.x),s=sin(spin.x);
      point=position.xy*vec2(1.,.7);
      p.xy+=mat2(c,s,-s,c)*point*head.w;
      span=-1.;
    }else{
      vec3 end=(modelViewMatrix*vec4(tail,1.)).xyz;
      vec2 v=end.xy-p.xy;
      float len=length(v);
      vec2 dir=len>.00001?v/len:vec2(1.,0.);
      span=len/head.w;
      point=vec2(mix(-2.5,span+2.5,position.x*.5+.5),position.y*2.5);
      p.xy+=mat2(dir,vec2(-dir.y,dir.x))*point*head.w;
      p.z=mix(p.z,end.z,clamp(point.x/max(span,.001),0.,1.));
    }
    gl_Position=projectionMatrix*vec4(p,1.);
  }
`
const fragmentShader=`
  varying vec2 point;
  varying float span,alpha;
  varying vec3 color;
  void main(){
    if(span<0.){
      gl_FragColor=vec4(color,alpha);
    }else{
      float edge=length(point-vec2(clamp(point.x,0.,span),0.));
      float d=length(point);
      float head=1.-smoothstep(.88,1.1,d);
      float core=1.-smoothstep(.33,.57,d);
      float ray=.64*(1.-smoothstep(.4,.7,edge))+.28*exp(-edge*edge);
      vec3 light=mix(color,vec3(1.),max(core,(1.-head)*.33));
      gl_FragColor=vec4(light,max(head,ray));
    }
    #include <colorspace_fragment>
  }
`

export function starTrails(scene){
  const geo=new T.InstancedBufferGeometry()
  geo.setIndex([0,1,2,0,2,3])
  geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
  function buffer(name,n){
    const attr=new T.InstancedBufferAttribute(new Float32Array(capacity*eliteCount*n),n)
    geo.setAttribute(name,attr.setUsage(T.DynamicDrawUsage))
    return attr
  }
  const head=buffer('head',4),tail=buffer('tail',3),spin=buffer('spin',2),tint=buffer('tint',3)
  const mesh=new T.Mesh(geo,new T.ShaderMaterial({vertexShader,fragmentShader,
    transparent:true,depthWrite:false,toneMapped:false}))
  mesh.visible=mesh.frustumCulled=false
  mesh.renderOrder=2
  scene.add(mesh)
  const circle=new T.PlaneGeometry(2,2)
  const rings=Array.from({length:capacity},()=>{
    const ring=new T.Mesh(circle,new T.ShaderMaterial({
      transparent:true,depthWrite:false,toneMapped:false,
      uniforms:{tint:{value:new T.Color()},progress:{value:0},radius:{value:1}},
      vertexShader:`
        varying vec2 local;
        void main(){
          local=position.xy;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        varying vec2 local;
        uniform vec3 tint;
        uniform float progress,radius;
        void main(){
          float d=abs(length(local)-progress*radius);
          float w=.011*(5.-4.*progress);
          gl_FragColor=vec4(tint,(1.-progress)*(1.-smoothstep(w-.01,w+.01,d)));
          #include <colorspace_fragment>
        }`
    }))
    ring.rotation.x=-Math.PI/2
    ring.visible=false
    scene.add(ring)
    return ring
  })
  const rand=rng(928),flights=[]
  const target=new T.Vector3(),point=new T.Vector3(),origin=new T.Vector3(),right=new T.Vector3(1,0,0)
  function emit(e,time){
    const base=palette[e.element]??palette.neutral,scale=e.elite?1.25:1
    const colors=[base,base,white,e.elite?gold:base],stars=[]
    for(let j=0;j<(e.elite?eliteCount:22);j++){
      const angle=rand()*Math.PI*2,r=(18+rand()*42)*scale*unit
      stars.push({dx:Math.cos(angle)*r,dz:Math.sin(angle)*r,up:(14+rand()*34)*unit,
        y:64*scale*(.15+rand()*.7)*unit,x:(rand()-.5)*16*scale*unit,
        size:(2.6+rand()*3*scale)*unit,rotation:rand()*Math.PI*2,speed:(rand()-.5)*14,
        color:colors[j%4],launch:.45+rand()*.3,phase:rand()*Math.PI*2,bend:(rand()-.5)*90*unit})
    }
    flights.push({x:e.x,z:e.z,time,stars,flash:e.elite?gold:base,radius:(e.elite?70:44)*unit})
    if(flights.length>capacity)flights.shift()
  }
  function arc(u,bend){
    const curve=Math.sin(u*Math.PI)
    point.copy(origin).lerp(target,u*u).addScaledVector(right,bend*curve)
    point.y+=curve*28*unit
  }
  function update(t,chest,area,feet,camera){
    if(area)flights.length=0
    let n=0,r=0
    if(flights.length)chest.localToWorld(target.set(0,.62,0))
    if(camera)right.setFromMatrixColumn(camera.matrixWorld,0)
    for(let i=flights.length-1;i>=0;i--){
      const e=flights[i],age=t-e.time
      if(age>=1.3){flights.splice(i,1);continue}
      if(age<=0)continue
      if(age>=.95){
        const ring=rings[r++],p=(age-.95)/.35
        ring.visible=true
        const uniforms=ring.material.uniforms
        uniforms.tint.value.copy(e.flash)
        uniforms.progress.value=p
        uniforms.radius.value=e.radius/(e.radius+.07)
        ring.position.set(feet.x,(feet.y??0)+.06,feet.z)
        ring.scale.setScalar(e.radius+.07)
      }
      for(const s of e.stars){
        const u=(age-s.launch)/flight
        if(u>=1)continue
        const k=1-(1-Math.min(1,age/s.launch))**3
        origin.set(e.x+k*s.dx,s.y+k*s.up,e.z+k*s.dz)
          .addScaledVector(right,s.x+Math.sin(age*7+s.phase)*5*unit*k)
        if(u<0){
          head.setXYZW(n,origin.x,origin.y,origin.z,s.size)
          spin.setXY(n,s.rotation+s.speed*age,Math.min(1,age*12))
        }else{
          arc(Math.max(0,u-.12),s.bend)
          tail.setXYZ(n,point.x,point.y,point.z)
          arc(u,s.bend)
          head.setXYZW(n,point.x,point.y,point.z,s.size*(1-u*.55))
          spin.setXY(n,0,-1)
        }
        tint.setXYZ(n,s.color.r,s.color.g,s.color.b)
        n++
      }
    }
    for(;r<rings.length;r++)rings[r].visible=false
    geo.instanceCount=n
    mesh.visible=n>0
    if(n)head.needsUpdate=tail.needsUpdate=spin.needsUpdate=tint.needsUpdate=true
  }
  return {emit,update}
}
