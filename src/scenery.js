import * as T from 'three'
import {softSpot} from './light.js'
import {orb,box,loft,tint,sweep} from './forms.js'
import {trees,rocks,river,bridges,LAB} from './world.js'
import {terrain,rng,onRoad} from './terrain.js'


const navy='#394766',deep='#29445c',cream='#d6ccca',gold='#dfa46a',coral='#8a6582',glass='#84edde',white='#fffdf0'
const pi=Math.PI
const {cos,sin}=Math
// Static props share a small set of instanced silhouettes, split by region.
export function landscape(scene,lite){
  const rand=rng(147)
  const choice=a=>a[Math.floor(rand()*a.length)]
  const batches=new Map(),geo={}
  const matrix=new T.Matrix4(),q=new T.Quaternion(),sc=new T.Vector3(),pt=new T.Vector3(),rot=new T.Euler()
  function form(key,make){
    if(!geo[key])geo[key]=make()
    return geo[key]
  }
  function add(g,c,x,y,z,w,h,d,rx=0,ry=0,rz=0,cast=true){
    const bin=g.id+'-'+cast
    if(!batches.has(bin))batches.set(bin,{g,cast,items:[]})
    matrix.compose(pt.set(x,y,z),q.setFromEuler(rot.set(rx,ry,rz,'YXZ')),sc.set(w,h,d))
    batches.get(bin).items.push({matrix:matrix.clone(),color:new T.Color(c),x,y,z,r:Math.max(w,h,d),cluster})
  }
  // Batch the local glow of suspended seeds, spores and field relics in a single pass.
  const motes=[]
  function lumen(x,y,z,r,c){
    motes.push({x,y,z,r,color:new T.Color(c),cluster})
  }
  let cluster=null
  const ball=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0,cast=true)=>add(form('orb',()=>tint(orb(1,1,1,12,8),white,(_,y)=>.84+y*.17)),c,x,y,z,w,h,d,rx,ry,rz,cast)
  const block=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0,r=.09)=>add(form('box'+r,()=>box(1,1,1,r)),c,x,y,z,w,h,d,rx,ry,rz)
  const cyl=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>add(form('cyl',()=>new T.CylinderGeometry(1,1,1,30)),c,x,y,z,w,h,d,rx,ry,rz)
  const small=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0,cast=false)=>add(form('small',()=>orb(1,1,1,6,4)),c,x,y,z,w,h,d,rx,ry,rz,cast)
  const pebble=(c,x,y,z,w,h,d,ry=0,cast=false)=>add(form('rock',()=>tint(new T.DodecahedronGeometry(1,0),white,(_,y)=>.8+.22*y)),c,x,y,z,w,h,d,.11,ry,.14,cast)
  function tuft(x,z,s,colors,amount=5){
    const offset=rand()*6.28
    for(let i=0;i<amount;i++){
      const a=offset+i*2.4,size=s*(.65+.55*rand())
      const g=form('petal',()=>tint(loft([[0,.047,.03],[.34,.18,.086],[.63,.165,.077],[.911,.095,.048,.048],[1,.002,.002,.09]],5),white,(x,y)=>.54+.55*y))
      add(g,choice(colors),x,.008,z,size,size,size,rand()*.9+.28,a,0,s>.45)
    }
  }
  const leaves=['#8ca4ae','#8595b5','#ad9aba','#8fbfb6']
  const teal=['#384964','#5a6791','#709aab','#64baae']
  scene.add(terrain(lite))
  function bloom(x,z,s,color){
    if(onRoad(x,z,.28))return
    const stalk=form('stalk',()=>sweep([[0,0,0],[.16,.57,0],[.12,.87,0],[0,1,0]],[.072,.049,.071,.045],5))
    add(stalk,'#675580',x,0,z,s,s,s)
    small(color,x,s,z,.172*s,.256*s,.169*s)
    small(cream,x-.04*s,s*1.112,z+.085*s,.109*s,.116*s,.102*s)
  }
  function tree(x,z,s,k){
    const cold=z<-28
    const mint=k%4===1
    const stem=cold?'#695580':'#485471',rim=cold?'#f59b94':mint?'#9fe6d6':'#ffbd90'
    const crown=cold?'#8a657f':mint?'#417f8c':'#906884'
    const trunk=form('spire',()=>tint(loft([[0,.528],[.294,.34],[.645,.21,.219,0,1,-.091],[1.31,.135,.135,0,1,-.241],[1.86,.172,.17,0,1,-.143],[2.22,.31],[2.48,.523]],10),white,(_,y)=>.72+y*.09))
    const cap=form('saucer',()=>{
      const g=loft([[-.31,.035],[-.255,.59],[-.157,1.24],[-.062,1.445],[.051,1.478],[.194,1.15],[.28,.596],[.473,.281],[.508,.002]],28)
      const v=g.attributes.position
      for(let i=0;i<v.count;i++){
        const a=Math.atan2(v.getX(i),v.getZ(i))
        v.setY(i,v.getY(i)+.091*Math.sin(a*4)*Math.hypot(v.getX(i),v.getZ(i)))
      }
      g.computeVertexNormals()
      return tint(g,white,(_,y)=>.87+y*.58)
    })
    function spore(x,z,s,lean){
      add(trunk,stem,x,0,z,s,s,s)
      for(let i=0;i<3;i++){
        const sy=2.132+i*.109
        cyl(i===1?rim:crown,x,sy*s,z,(.319+i*.071)*s,.074*s,(.319+i*.071)*s)
      }
      add(cap,rim,x,2.491*s,z,1.018*s,s,1.018*s,lean,.11,lean)
      add(cap,crown,x,2.597*s,z,s,s,s,lean,.11,lean)
      ball(rim,x,3.094*s,z,.186*s,.151*s,.186*s)
      for(let j=0;j<9;j++){
        const a=j*2.399,dx=.962*sin(a),dz=.962*cos(a)
        const off=(lean*(dx-dz)+.09*Math.sin(4*(a-.11)))
        small(rim,x+dx*s,(2.831+off)*s,z+dz*s,.098*s,.047*s,.11*s)
        if(j%2===0){
          const h=.31+.232*Math.cos(j*6.9)
          small(stem,x+dx*s,(2.31-h*.5+off)*s,z+dz*s,.024*s,(h*.6+.026)*s,.024*s)
          small(rim,x+dx*s,(2.29-h+off)*s,z+dz*s,.069*s,.135*s,.069*s)
          lumen(x+dx*s,(2.29-h+off)*s,z+dz*s,.704*s,rim)
        }
      }
    }
    cluster={x,z,s}
    if(k%5===2){
      const ring=form('ancient',()=>new T.TorusGeometry(1,.17,7,36,5.59))
      add(ring,'#484268',x,1.48*s,z,s,s,s,.03,-.4,.962)
      add(ring,'#88ccd4',x,1.48*s,z,.975*s,.975*s,.975*s,.03,-.4,.81)
      add(ring,stem,x,1.48*s,z,1.12*s,1.12*s,1.12*s,.03,-.4,1.53)
      const shard=form('seed',()=>new T.OctahedronGeometry(1))
      add(shard,rim,x,1.58*s,z,.297*s,.557*s,.297*s,0,.62)
      lumen(x,1.58*s,z,2.08*s,rim)
      pebble(stem,x,.293*s,z,.885*s,.598*s,.68*s,.62)
    }else if(cold){
      // Mineral fronds surround a free-floating seed. Curl each rib around a common vertical axis.
      const curl=form('curl',()=>tint(sweep([[.13,0,0],[.47,.46,.05],[.88,1.07,-.07],[.75,1.714,-.267],[.37,2.16,-.228],[.38,2.538,-.144]],
        [.295,.301,.209,.174,.109,.018],lite?6:9,.77,lite?5:12),white,(_,y)=>.57+.175*y))
      for(let i=0;i<4;i++){
        const a=i*pi*.5+k*.53,h=.84+.23*cos(i*1.8+k)
        add(curl,i%2?'#997aab':'#627e99',x,0,z,s,s*h,s,0,a)
        for(let j=0;j<3;j++){
          const u=.737+.154*j,v=.04-j*.07,b=.68+.19*j
          const d=(.093-j*.012)*s
          small(i%2?'#ffc887':'#aadcca',x+(cos(a)*u+sin(a)*v)*s,s*h*b,z+(cos(a)*v-sin(a)*u)*s,d,d,d)
        }
        small('#eeb09f',x+(.38*cos(a)-.15*sin(a))*s,2.62*s*h,z+(-.15*cos(a)-.38*sin(a))*s,.055*s,.13*s,.055*s)
      }
      const seed=form('violet-seed',()=>tint(loft([[0,.012],[.16,.211],[.59,.363],[.81,.299],[1,.012]],7),white,(_,y)=>.76+.4*y))
      lumen(x,1.951*s,z,2.436*s,'#ee85ab')
      add(seed,'#eda3a7',x,1.275*s,z,s,1.135*s,s,0,k)
      add(seed,'#ffd695',x,1.616*s,z,1.075*s,.521*s,1.075*s,0,k)
      add(seed,'#ffd695',x,2.597*s,z,.304*s,.328*s,.304*s,0,k)
    }else if(z<river(x)&&k%3===0){
      // Suspended lenses and the fins of the northern survey relics.
      const lens=form('lens',()=>new T.TorusGeometry(1,.077,6,29))
      for(const side of [-1,1]){
        const g=form('fin',()=>tint(loft([[0,.36,.329],[.577,.435,.341],[1.252,.184,.258],[2,.115,.181],[2.18,0,0]],6),white,(_,y)=>.74+.12*y))
        add(g,'#484361',x+.526*side*s,0,z,s,s,s,0,.07,-side*.202)
        add(lens,'#9adaa9',x+.83*side*s,1.47*s,z,.218*s,.248*s,.195*s,1.57,0,.14)
      }
      lumen(x,1.87*s,z,2.88*s,'#8ffff2')
      ball('#447486',x,1.87*s,z,.392*s,.39*s,.392*s)
      ball('#a5f2d5',x,1.878*s,z,.281*s,.281*s,.48*s)
      add(lens,'#d5b48b',x,1.87*s,z,.571*s,.571*s,.571*s,.11,-.21)
      add(lens,'#95ccc1',x,1.87*s,z,.751*s,.751*s,.751*s,.81,1.34)
      for(let j=0;j<3;j++)small('#c4e7e4',x,(.57+.286*j)*s,z,.074*s,.11*s,.074*s)
    }else{
      spore(x,z,s,.14*Math.sin(k+1))
      spore(x-.839*s,z+.4*s,.48*s,-.172)
    }
    cluster=null
    for(let i=0;i<6;i++){
      const a=i*2.39
      tuft(x+.553*s*cos(a),z+.553*s*sin(a),(.64+.447*rand())*s,cold?leaves:teal,5)
      if(i<3)bloom(x+.918*s*cos(a),z+.918*s*sin(a),s*.644,rim)
    }
  }
  trees.forEach(([x,z,s],i)=>tree(x,z,s,i))
  for(let i=0;i<20;i++){
    for(const side of [-1,1]){
      const x=side*40,z=i*4.65-57
      pebble('#57627f',x,0,z,3.36,3+rand()*4,4.71,i,true)
      pebble('#514967',i*4.45-40,0,side>0?33:-60,4.29,3+rand()*3,4.2,i,true)
    }
  }
  function formation(x,z,s){
    for(let j=0;j<5;j++){
      const a=j*2.4,r=j?.718:0,w=s*(j?.25+rand()*.35:1)
      pebble(choice(['#414966','#555472','#6e627d']),x+s*r*cos(a),.24*w,z+s*r*sin(a),w,.834*w,w*.86,a,true)
      tuft(x+s*cos(a),z+s*sin(a),s*(.47+rand()*.64),teal)
    }
    for(let j=0;j<3;j++){
      const dx=(j-1)*s*.376,size=s*(j===1?1.59:1.15)
      const stone=form('spike',()=>new T.ConeGeometry(1,1,5))
      add(stone,['#987dab','#9eb6c8','#a38991'][j],x+dx,.54*size,z,size*.245,size,size*.25,0,.39,-dx*.7)
    }
  }
  for(const a of rocks)formation(...a)
  for(let i=0;i<(lite?3160:5530);i++){
    const x=rand()*76-38,z=rand()*88-57
    if(Math.abs(z-river(x))<1.78||onRoad(x,z,.02))continue
    const n=rand()
    if(n<.11){
      const color=choice(['#ce9e91','#80c0d4','#ffb791','#a786ce'])
      for(let j=0;j<3;j++)bloom(x+rand()*.53,z+rand()*.37,.39+rand()*.41,color)
    }else if(n<.25){
      tuft(x,z,.36+rand()*.41,rand()<.6?teal:leaves,5)
    }else if(n<.35){
      for(let j=0;j<3;j++){
        const w=rand()*.186+.047
        pebble('#6e6383',x+rand()*.44,.007,z+rand()*.4,w,.6*w,w,rand()*6)
      }
    }else{
      tuft(x,z,.11+rand()*.201,leaves,3)
    }
  }
  for(let j=0;j<204;j++){
    const x=rand()*76-38
    if(bridges.some(b=>Math.abs(x-b)<1.86))continue
    const sign=j%2?1:-1,z=river(x)+sign*(1.39+rand()*.179)
    const size=rand()*.363+.088
    pebble('#595677',x,.008,z,size,.762*size,size*.968,rand()*4,true)
    if(j%3===0)tuft(x,z+sign*.3,.85,teal)
    if(j%6===0)ball('#58909f',x,.014,z-sign*.65,.231,.029,.167)
  }
  // Research pod and docking apron
  const X=-4.65,Z=-4.02
  cluster={x:X,z:Z,s:1.4,lab:true}
  cyl(navy,X,.18,Z,2.49,.34,2.21)
  cyl(cream,X,.373,Z,2.45,.12,2.188)
  cyl('#c1ced4',X,1.27,Z,2.21,1.71,2.03)
  cyl(cream,X,1.44,Z,2.23,1.511,2.059)
  cyl(navy,X,1.665,Z,2.264,.956,2.088)
  cyl('#30637e',X,1.698,Z,2.282,.707,2.095)
  cyl('#6caabb',X,1.913,Z,2.287,.19,2.102)
  for(let i=0;i<12;i++){
    const a=i*pi/6
    block(cream,X+2.22*sin(a),1.69,Z+2.055*cos(a),.135,1.15,.107,0,a)
  }
  ball(cream,X,2.23,Z,2.342,1.317,2.186)
  cyl(coral,X,2.364,Z,2.365,.241,2.193)
  cyl(cream,X,2.167,Z,2.4,.217,2.239)
  cyl(navy,X,3.437,Z,.99,.188,.893)
  cyl(gold,X,3.594,Z,.852,.136,.765)
  ball('#5d91ab',X,3.65,Z,.674,.319,.61)
  cyl(navy,X-1.031,3.762,Z-.13,.048,1.786,.048)
  ball(gold,X-1.031,4.639,Z-.13,.131,.131,.131)
  block(cream,X,.82,Z+1.973,1.67,2.56,.648,0,0,0,.173)
  block(navy,X,.91,Z+2.081,1.426,2.055,.636,0,0,0,.158)
  block('#5d849b',X,.906,Z+2.225,1.17,1.81,.389,0,0,0,.128)
  block(navy,X,.853,Z+2.431,.052,1.674,.04)
  for(const s of [-1,1])block(glass,X+.306*s,1.252,Z+2.43,.355,.356,.057,0,0,0,.282)
  block(coral,X,2.115,Z+2.149,1.893,.311,.947)
  block(cream,X,2.1,Z+2.645,.928,.092,.045)
  for(let j=0;j<3;j++)block(j===2?'#8ba2b0':cream,X,.345-j*.127,Z+2.408+j*.245,1.723+.079*j,.194,.411)
  const badgeX=X+.027
  cyl(cream,badgeX,2.822,Z+1.948,.525,.124,.525,pi/2)
  cyl(coral,badgeX,2.822,Z+2.023,.425,.062,.425,pi/2)
  ball(gold,badgeX,2.822,Z+2.105,.209,.209,.093)
  add(form('logo',()=>new T.TorusGeometry(.299,.032,6,26)),cream,badgeX,2.822,Z+2.179,1,.44,1,0,0,.388)
  for(const s of [-1,1]){
    block(navy,X+1.25*s,1.049,Z+1.698,.253,1.98,.213,0,.644*s)
    block(glass,X+1.289*s,1.042,Z+1.783,.069,.603,.117,0,.644*s)
  }
  cluster=null
  block(navy,LAB.x,.614,LAB.z,.396,1.226,.375)
  block(cream,LAB.x,1.098,LAB.z,.865,.694,.323,-.29)
  block(deep,LAB.x,1.132,LAB.z+.117,.742,.548,.161,-.29)
  block(glass,LAB.x,1.176,LAB.z+.218,.231,.24,.044,-.29,0,.785)
  for(const [x,y,z] of [[-2.09,.426,-3.056],[-1.386,.365,-3.69],[-2.041,1.101,-3.181],[-7.181,.404,-2.224]]){
    const s=y>1?.72:1
    block('#535671',x,y,z,.899*s,.822*s,.825*s,0,-.258)
    block(gold,x,y+.254*s,z,.934*s,.186*s,.848*s,0,-.258)
    block(cream,x-.091,y-.052,z+.394*s,.416*s,.229*s,.052*s,0,-.258)
  }
  for(const bx of bridges){
  const bz=river(bx)
  for(let j=0;j<11;j++){
    const z=bz-2.167+.433*j
    block(j%2?'#686b81':'#777c90',bx,.045,z,3.17,.115,.418,0,0,0,.049)
    for(const s of [-1,1]){
      block(glass,bx+s*1.276,.108,z,.056,.021,.357)
      if(j%4===1)block('#e6dacc',bx+s*.16,.108,z,.362,.021,.069,0,-.539*s)
      if(j%5===0){
        const x=bx+s*1.549
        cyl(navy,x,.447,z,.132,.878,.132)
        cyl(cream,x,.717,z,.168,.49,.168)
        cyl(gold,x,.94,z,.182,.13,.182)
      }
    }
  }
  for(const s of [-1,1]){
    block('#444061',bx+s*1.54,.164,bz,.153,.249,4.707)
    block('#89d2da',bx+s*1.54,.678,bz,.121,.109,4.473)
  }
  }
  // Trail marker
  const px=5.41,pz=-2.42
  cyl('#353c5a',px,.868,pz,.105,1.736,.105)
  cyl(cream,px,1.727,pz,.15,.182,.15)
  block('#6d7591',px,1.277,pz,1.5,.55,.17,0,-.25,.09)
  block('#374661',px-.024,1.307,pz+.053,1.417,.433,.124,0,-.25,.09)
  for(let s of [-1,1])block(cream,px-.22,1.342+.075*s,pz+.126,.305,.105,.058,0,-.25,s*.668)
  block(cream,px+.032,1.34,pz+.157,.535,.097,.06,0,-.25,.09)
  // Perimeter survey beacons
  for(let i=0;i<=12;i++){
    for(const s of [-1,1]){
      for(const [x,z] of [[36.36*s,-55+7*i],[-36+i*6,s>0?29.33:-55.33]]){
        cyl(navy,x,.293,z,.148,.58,.148)
        cyl(gold,x,.629,z,.129,.107,.129)
      }
    }
  }
  const material=new T.MeshStandardMaterial({roughness:.92})
  // Repack visible instances only after a camera change, including a margin for shadow casters.
  for(const batch of batches.values()){
    const {g,cast,items}=batch
    const bins=new Map()
    for(const item of items){
      const x=Math.floor(item.x/8)*8+4,z=Math.floor(item.z/8)*8+4,key=x*256+z
      if(!bins.has(key))bins.set(key,{x,z,r:0,items:[]})
      const bin=bins.get(key)
      bin.r=Math.max(bin.r,item.r+6+Math.abs(item.y-1.127)*1.68)
      bin.items.push(item)
    }
    batch.cells=[...bins.values()]
    batch.items=null
    const mesh=batch.mesh=new T.InstancedMesh(g,material,items.length)
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.setColorAt(0,items[0].color)
    mesh.instanceColor.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled=false
    mesh.castShadow=cast
    mesh.receiveShadow=true
    scene.add(mesh)
  }
  const glows=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({
    transparent:true,map:softSpot(),depthWrite:false,blending:T.AdditiveBlending,opacity:.35,fog:false
  }),motes.length)
  glows.frustumCulled=false
  scene.add(glows)
  let lastX=-100,lastZ=-100,lastAngle=0,lastWidth=0,lastHeight=0
  return (x,z,angle,width,height)=>{
    if(Math.hypot(x-lastX,z-lastZ)<.22&&Math.abs(angle-lastAngle)<.015&&width===lastWidth&&height===lastHeight)return
    lastX=x;lastZ=z;lastAngle=angle;lastWidth=width;lastHeight=height
    const sn=sin(angle),cs=cos(angle)
    q.setFromEuler(rot.set(-.543,angle,0,'YXZ'))
    let lit=0
    for(const item of motes){
      const {x:a,y:b,z:d,r,color,cluster:c}=item
      const right=(a-x)*cs-(d-z)*sn,forward=(d-z)*cs+(a-x)*sn
      if(Math.abs(right)>width+r||Math.abs((b-1.127)*.856-forward*.517)>height+r)continue
      const depth=(c.z-z)*cs+(c.x-x)*sn
      if(depth>.24&&Math.abs((c.x-x)*cs-(c.z-z)*sn)<1.77*c.s+.42&&depth<6.8*c.s)continue
      matrix.compose(pt.set(a+sn*r*.23,b+r*.14,d+cs*r*.23),q,sc.set(r,r,1))
      glows.setMatrixAt(lit,matrix)
      glows.setColorAt(lit++,color)
    }
    glows.count=lit
    if(lit){
      glows.instanceMatrix.needsUpdate=true
      glows.instanceColor.needsUpdate=true
    }
    for(const {mesh,cells,cast} of batches.values()){
      let n=0
      for(const cell of cells){
        const cx=cell.x-x,cz=cell.z-z
        if(Math.abs(cx*cs-cz*sn)>width+cell.r+2||Math.abs(cx*sn+cz*cs)>height*1.94+cell.r*2+2)continue
        for(const item of cell.items){
          const dx=item.x-x,dz=item.z-z
          // Hide perimeter cliffs between the camera and the playable edge.
          if(item.r>=4.2&&(Math.abs(item.x)>=40||item.z>=33||item.z<=-60)&&dx*sn+dz*cs>0)continue
          const margin=item.r+(cast?1.07:.45)
          if(Math.abs(dx*cs-dz*sn)>width+margin||Math.abs((item.y-1.127)*.856-(dx*sn+dz*cs)*.517)>height+margin)continue
          const c=item.cluster
          if(c){
            const sx=(c.x-x)*cs-(c.z-z)*sn,depth=(c.z-z)*cs+(c.x-x)*sn
            if(c.lab){
              if(depth>.24&&depth<5.85&&Math.abs(sx)<2.77&&item.y>.41)continue
            }else if(depth>.24&&Math.abs(sx)<1.77*c.s+.42&&depth<6.8*c.s)continue
          }
          mesh.setMatrixAt(n,item.matrix)
          mesh.setColorAt(n,item.color)
          n++
        }
      }
      mesh.count=n
      mesh.visible=n>0
      if(!n)continue
      for(const attr of [mesh.instanceMatrix,mesh.instanceColor]){
        attr.clearUpdateRanges()
        attr.addUpdateRange(0,attr.itemSize*n)
        attr.needsUpdate=true
      }
    }
  }
}
