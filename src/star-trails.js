import * as T from 'three'
import {moteDiameter} from './light.js'
import {elements} from './elements.js'
import {rng} from './terrain.js'

const maxFlights=8,count=24,capacity=maxFlights*count
const segments=8,substeps=3,trailTime=.144*.7,fadeTime=.09,firstLaunch=.6
const motion=.5
const knots=Array.from({length:segments},(_,i)=>i===segments-1?'tail':'knot'+(i+1))
const white=new T.Color('#ffffff'),cream=new T.Color('#ffedb5')
const silver=new T.Color('#b4bac4'),mist=new T.Color('#c8cdd4')
const palettes=Object.fromEntries(Object.entries(elements).map(([key,e])=>{
  const base=new T.Color(e.color)
  return [key,key==='neutral'?[base,white,silver,base,cream,mist]:[base,white,base,base,cream,base]]
}))

// A camera-facing ribbon and a round head share one instance. Project the
// neighboring knots to turn the ribbon with the path, even as the camera pans.
const vertexShader=`
  attribute vec4 head;
  attribute vec3 ${knots.join(',')};
  attribute vec3 tint;
  varying vec3 point;
  varying vec3 color;
  void main(){
    color=tint;
    vec3 center;
    if(position.z<0.){
      center=(modelViewMatrix*vec4(head.xyz,1.)).xyz;
      point=vec3(position.xy*3.,-1.);
      center.xy+=point.xy*head.w;
    }else{
      vec3 path[${segments+1}]=vec3[${segments+1}](head.xyz,${knots.join(',')});
      // Catmull-Rom interpolation keeps the ribbon smooth between the samples.
      int i=min(int(position.z),${segments-1});
      float t=position.z-float(i);
      vec3 a=path[i], b=path[i+1];
      vec3 m0=.5*(b-path[max(i-1,0)]), m1=.5*(path[min(i+2,${segments})]-a);
      vec3 c=3.*(b-a)-2.*m0-m1, d=2.*(a-b)+m0+m1;
      vec3 p=a+t*(m0+t*(c+t*d));
      vec3 tangent=m0+t*(2.*c+3.*t*d);
      vec2 dir=(mat3(modelViewMatrix)*tangent).xy;
      vec2 normal=vec2(-dir.y,dir.x)/max(length(dir),.00001);
      center=(modelViewMatrix*vec4(p,1.)).xyz;
      point=vec3(0.,position.y*2.,position.z/${segments}.);
      center.xy+=normal*point.y*head.w;
    }
    gl_Position=projectionMatrix*vec4(center,1.);
  }
`
const fragmentShader=`
  varying vec3 point;
  varying vec3 color;
  void main(){
    const float softness=1.2;
    if(point.z<0.){
      float d=length(point.xy);
      float rim=1.-smoothstep(.965-.115*softness,.965+.115*softness,d);
      float core=1.-smoothstep(.45-.11*softness,.45+.11*softness,d);
      gl_FragColor=vec4(mix(color,vec3(1.),core),max(rim,.55*exp(-.53*d*d/(softness*softness))));
    }else{
      float edge=abs(point.y), strength=1.-point.z;
      float width=.08+.56*strength;
      float ray=1.-smoothstep(width-.14*softness,width+.14*softness,edge);
      float glow=.38*exp(-1.25*edge*edge/(softness*softness));
      vec3 light=mix(color,vec3(1.),.67*ray*strength*strength);
      gl_FragColor=vec4(light,max(ray,glow)*strength);
    }
    #include <colorspace_fragment>
  }
`

function trailMesh(){
  const geo=new T.InstancedBufferGeometry()
  const vertices=[],indices=[]
  for(let i=0;i<=segments*substeps;i++){
    const j=i*2,t=i/substeps
    vertices.push(0,-1,t,0,1,t)
    if(i)indices.push(j-2,j,j+1,j-2,j+1,j-1)
  }
  // Negative z denotes the head quad, drawn over the root of the ribbon.
  const j=vertices.length/3
  vertices.push(-1,-1,-1,1,-1,-1,1,1,-1,-1,1,-1)
  indices.push(j,j+1,j+2,j,j+2,j+3)
  geo.setIndex(indices)
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  function buffer(name,n){
    const attr=new T.InstancedBufferAttribute(new Float32Array(capacity*n),n)
    geo.setAttribute(name,attr.setUsage(T.DynamicDrawUsage))
    return attr
  }
  const path=[buffer('head',4),...knots.map(name=>buffer(name,3))]
  const tint=buffer('tint',3)
  const mesh=new T.Mesh(geo,new T.ShaderMaterial({vertexShader,fragmentShader,
    transparent:true,depthWrite:false,toneMapped:false}))
  mesh.visible=mesh.frustumCulled=false
  mesh.renderOrder=2
  return {mesh,path,tint}
}

export function starTrails(scene){
  const {mesh,path,tint}=trailMesh()
  scene.add(mesh)
  const rand=rng(928),flights=[]
  const point=new T.Vector3()
  const history=[],targets=path.map(()=>new T.Vector3())

  function emit(e,time){
    const stars=[],colors=palettes[e.element]??palettes.neutral
    let end=0
    for(let j=0;j<count;j++){
      const rise=.21+rand()*.1,launch=firstLaunch+rand()*.19,flight=.21+rand()*.065
      stars.push({rise,launch,flight,angle:j*2.4+rand()*.45,radius:.48+rand()*.99,
        height:.48+rand()*1.48,spin:rand()<.5?-1:1,phase:rand()*Math.PI*2,
        turn:2.05+rand()*1.2,sweep:.62+rand()*.54,color:colors[j%colors.length]})
      end=Math.max(end,launch+flight+fadeTime)
    }
    flights.push({x:e.x,z:e.z,time,end,stars})
    if(flights.length>maxFlights)flights.shift()
  }

  // Reconstruct the player's position at each knot, so running or turning
  // moves the leading light without dragging the whole trail sideways.
  function trackChest(t,chest){
    while(history.length>1&&history[1].time<=t-trailTime)history.shift()
    history.push({time:t,position:chest.localToWorld(new T.Vector3(0,.62,0))})
    let j=history.length-1
    for(let i=0;i<=segments;i++){
      const time=t-i*trailTime/segments
      while(j>0&&history[j-1].time>=time)j--
      const b=history[j],a=history[j-1]
      targets[i].copy(b.position)
      if(a)targets[i].lerp(a.position,(b.time-time)/(b.time-a.time))
    }
  }

  function sample(e,s,t,target){
    const lift=1-(1-Math.min(1,t/s.rise))**3
    const angle=s.angle+motion*s.spin*(lift*.55+t*.98)
    const r=lift*(s.radius+motion*.16*Math.sin(s.phase+t*6))
    const y=.62+lift*(s.height+motion*.19*Math.sin(s.phase+t*8))
    point.set(e.x+Math.cos(angle)*r,y,e.z+Math.sin(angle)*r)
    if(t<=s.launch)return
    // A partial spiral through a widening then narrowing arc. Both offsets
    // disappear at the chest, regardless of the distance to the monster.
    const travel=Math.min(1,(t-s.launch)/s.flight)
    const u=travel*travel*(2-travel)
    const twist=s.angle+s.spin*u*s.turn
    const spread=motion*4*u*(1-u)*s.sweep
    const sway=spread*(.55*s.spin+Math.sin(twist))
    point.lerp(target,u*(.58+.42*u))
    point.x+=e.sideX*sway
    point.z+=e.sideZ*sway
    point.y+=spread*(.48+.92*Math.cos(twist))
  }

  function update(t,chest,area,pixelScale=1/72){
    if(area)flights.length=0
    let n=0
    if(flights.length)trackChest(t,chest)
    for(let i=flights.length-1;i>=0;i--){
      const e=flights[i],age=t-e.time
      if(age>=e.end){flights.splice(i,1);continue}
      if(age<=0)continue
      if(age>=firstLaunch&&e.sideX===undefined){
        const x=targets[0].x-e.x,z=targets[0].z-e.z,len=Math.hypot(x,z)
        e.sideX=len?z/len:1
        e.sideZ=len?-x/len:0
      }
      for(const s of e.stars){
        const left=s.launch+s.flight+fadeTime-age
        if(left<=0)continue
        for(let k=0;k<=segments;k++){
          sample(e,s,Math.max(0,age-k*trailTime/segments),targets[k])
          path[k].setXYZ(n,point.x,point.y,point.z)
        }
        const size=moteDiameter*.55*.5*pixelScale*Math.min(1,age/.055,left/fadeTime)
        path[0].setW(n,size)
        tint.setXYZ(n,s.color.r,s.color.g,s.color.b)
        n++
      }
    }
    if(!flights.length)history.length=0
    mesh.geometry.instanceCount=n
    mesh.visible=n>0
    if(n){
      for(const attr of path)attr.needsUpdate=true
      tint.needsUpdate=true
    }
  }
  return {emit,update}
}
