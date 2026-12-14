import * as T from 'three'
import {loft} from './forms.js'
import {side,sides} from './explorer-rig.js'

export const styles=[
  ['#663934',1,0,1],['#7367bb',1.06,-.08,.63],['#de6636',.91,-.19,1.1],
  ['#379581',.98,.18,.72],['#448bd7',1,.12,.83],['#514162',.91,0,1.06],
  ['#daa443',1.04,-.03,.66],['#67bdca',.97,-.17,.76],['#82479c',.94,.15,.84],['#cc527a',1.065,.075,.68]
]
const ink='#402739'

// The corneal cap, iris and pupil follow one sphere. Colour rings avoid a
// second coplanar surface and let Gaze_L and Gaze_R turn independently.
function eyeball(t,s,iris,size){
  const n=t.detail(18,12,7),r=.161
  const rings=[[3.14,'#ffeadd'],[2.3,'#ffefdf'],[1.58,'#fff6ec'],[1.03,'#fff7ee'],
    [.78,'#fff7ee'],[.533*size,'#fff7ee'],[.51*size,'#341f2b'],[.455*size,iris],
    [.357*size,iris],[.337*size,'#241929'],[.14,'#23192a'],[.001,'#23192a']]
  if(t.lod)rings.splice(1,2)
  if(t.lite){rings.splice(1,1);rings.splice(-2,1)}
  const g=loft(rings.map(([a])=>[r*Math.cos(a),r*Math.sin(a)]),n)
  const colors=[],indices=Array.from(g.index.array),last=(rings.length-1)*n
  for(let i=1;i<n-1;i++)indices.push(0,i+1,i,last,last+i,last+i+1)
  for(const [,col] of rings){
    const c=new T.Color(col)
    for(let i=0;i<n;i++)colors.push(c.r,c.g,c.b)
  }
  g.setIndex(indices)
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.rotateX(Math.PI/2)
  const b='Gaze_'+side(s)
  t.put(b,g,null,0,0,0,[0,s*.192,0])
  t.ball(b,'#fffefa',s*.031-.031,.036,.155,.018,.018,.009,null,8,5)
  if(!t.lod)t.ball(b,'#fff3d7',s*.031+.034,-.018,.148,.007,.007,.005,null,7,4)
}

export function face(t,skin,id){
  const {module,ball,tuft,lite}=t,b='head'
  module('Head_Base',1)
  const blush=new T.Color(skin).multiply(new T.Color('#ffb597'))
  const rows=[
    [-.54,.042,.061,.187],[-.525,.126,.17,.153],[-.483,.245,.267,.109],
    [-.416,.351,.362,.061],[-.327,.437,.426,.031],[-.23,.491,.455,.013],
    [-.155,.503,.467,.006],[-.07,.507,.474],[.005,.509,.474],
    [.094,.512,.479],[.216,.488,.465],[.34,.423,.412],[.477,.243,.27],[.515,.034,.049]
  ]
  if(lite)for(const i of [12,8,6,4,2,1])rows.splice(i,1)
  const skull=loft(rows,t.detail(38,25,12),.97)
  const v=skull.attributes.position,colors=[]
  const n=v.count/rows.length,last=v.count-n,idx=Array.from(skull.index.array)
  for(let i=1;i<n-1;i++)idx.push(0,i+1,i,last,last+i,last+i+1)
  skull.setIndex(idx)
  for(let i=0;i<v.count;i++){
    const x=Math.abs(v.getX(i)),y=v.getY(i),z=v.getZ(i)
    const cheek=z>0?Math.exp(-(((x-.285)/.149)**2+((y+.218)/.103)**2)):0
    const bridge=z>0?Math.exp(-((x/.085)**2+((y+.181)/.11)**2)):0
    v.setZ(i,z+cheek*.021+bridge*.041)
    colors.push(...new T.Color(skin).lerp(blush,.57*cheek+.32*bridge).toArray())
  }
  skull.computeVertexNormals()
  skull.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  t.put(b,skull)
  const warm='#ce7f6a'
  ball(b,skin,0,-.194,.5,.071,.048,.061,null,16,9)
  for(const s of sides){
    if(!lite)ball(b,warm,s*.033,-.221,.538,.011,.006,.007,null,7,4)
    ball(b,skin,s*.503,-.145,-.023,.123,.158,.103,[0,.34*s,-.12*s],14,10)
    if(!lite)ball(b,warm,s*.548,-.144,.051,.062,.092,.028,[0,.63*s,0])
    if(!lite)ball(b,skin,s*.522,-.165,.076,.036,.051,.022)
  }
  features(t,skin,id)
}

export function features(t,skin,id){
  const {module,ball,tuft,lite}=t
  const [iris,size,angle,weight]=styles[id]
  for(const s of sides){
    const suffix=side(s),eye='Gaze_'+suffix
    module('Eye_'+suffix,3)
    eyeball(t,s,iris,size)
    module('Lid_'+suffix,1)
    tuft(eye,ink,[[-.079*s,.016,.146],[-.036*s,.069,.14],[.031*s,.091,.128],
      [.107*s,.076,.096],[.148*s,.028,.051]],[.004,.012,.015,.014,.004],1,7,9)
    if(!lite)tuft(eye,skin,[[-.048*s,-.052,.146],[.031*s,-.088,.128],[.097*s,-.074,.099],[.145*s,-.023,.056]],
      [.005,.015,.016,.005],1,6,6)
    module('Eyebrow_'+suffix,1)
    tuft('Brow_'+suffix,ink,[[-.123*s,-.003-angle*.09,.023],[-.104*s,.014-angle*.09,.023],
      [-.026*s,.03,.007],[.062*s,.027+angle*.04,-.035],[.136*s,-.01+angle*.1,-.09]],
      [.012,.036*weight,.036*weight,.027*weight,.006],.75,9,9)
    if([1,7,9].includes(id))tuft(eye,ink,[[.1*s,.078,.085],[.154*s,.098,.048]],[.013,.002],1,6,3)
    if([5,8].includes(id))ball('head',ink,.296*s,-.225,.397,.012,.011,.009)
  }
  module('Mouth',1)
  const smile=[.022,.047,.023,.03,.042,.003,.036,.019,.013,.038][id]
  tuft('Smile','#974f4c',[[-.134,smile,.006],[-.082,.001,.013],[.012,-.008,.018],[.086,.002,.013],[.137,smile+.006,.007]],
    [.004,.009,.01,.009,.004],1,7,9)
  if(!lite)tuft('Smile',skin,[[-.078,-.019,.01],[.008,-.027,.014],[.079,-.018,.01]],[.003,.013,.003],1,6,6)
}

// Painted features for the flat stylized face of Master Base Body V02: flat
// shapes laid onto the face surface instead of eyeballs. Each sits on the
// joint that animates it, so blink still squashes Gaze, focus turns Brow and
// 'down' flips Smile. Shapes are drawn in bind-space x/y around the joint;
// surface(x, y) gives the face's z there and each layer floats just above it.
function painter(){
  const pos=[],col=[],idx=[]
  const paint=c=>typeof c==='function'?c:()=>c
  return {pos,col,idx,
    disc(cx,cy,rx,ry,c,n=20,rings=3,lift=0){
      const f=paint(c),base=pos.length/3
      pos.push(cx,cy,lift);col.push(f(0,0))
      for(let r=1;r<=rings;r++)for(let k=0;k<n;k++){
        const a=2*Math.PI*k/n,u=Math.cos(a)*r/rings,v=Math.sin(a)*r/rings
        pos.push(cx+rx*u,cy+ry*v,lift);col.push(f(u,v))
      }
      for(let k=0;k<n;k++){
        const k1=(k+1)%n
        idx.push(base,base+1+k,base+1+k1)
        for(let r=1;r<rings;r++){
          const a=base+1+(r-1)*n,b=a+n
          idx.push(a+k,b+k,b+k1,a+k,b+k1,a+k1)
        }
      }
    },
    strip(pts,c,lift=0){
      const f=paint(c),base=pos.length/3
      pts.forEach(([x,y,w],i)=>{
        const [px,py]=pts[Math.max(0,i-1)],[qx,qy]=pts[Math.min(pts.length-1,i+1)]
        const l=Math.hypot(qx-px,qy-py)||1,nx=-(qy-py)/l,ny=(qx-px)/l,u=i/(pts.length-1)
        pos.push(x+nx*w,y+ny*w,lift,x-nx*w,y-ny*w,lift);col.push(f(u,1),f(u,-1))
      })
      for(let i=0;i<pts.length-1;i++){
        const a=base+i*2
        idx.push(a,a+1,a+3,a,a+3,a+2)
      }
    }}
}

// Smooth a few control points into a denser polyline so lashes and brows
// bend over the face instead of cutting through it.
function curve(pts,steps){
  const out=[]
  for(let i=0;i<pts.length-1;i++)for(let k=0;k<steps;k++){
    const t=k/steps,p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)]
    out.push(p1.map((_,j)=>.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t*t+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t*t*t)))
  }
  out.push(pts.at(-1))
  return out
}

function lay(t,rig,bone,shape,surface){
  const b=rig.byName[bone],o=new T.Vector3().setFromMatrixPosition(b.matrixWorld)
  const hs=rig.dims.headScale,position=[],colors=[]
  for(let i=0;i<shape.pos.length;i+=3){
    const x=shape.pos[i],y=shape.pos[i+1]
    position.push((x-o.x)/hs,(y-o.y)/hs,(surface(x,y)+shape.pos[i+2]-o.z)/hs)
  }
  for(const c of shape.col)colors.push(c.r,c.g,c.b)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(position,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(shape.idx)
  g.computeVertexNormals()
  t.put(bone,g,null)
}

export function paintedFeatures(t,skin,id,rig,surface){
  const {module,lite,lod}=t
  const [irisHex,size,angle,weight]=styles[id]
  const iris=new T.Color(irisHex),dark=iris.clone().multiplyScalar(.42),light=iris.clone().lerp(new T.Color('#fff1dc'),.38)
  const inkC=new T.Color('#2e1c22'),white=new T.Color('#fffaf3'),sclera=new T.Color('#f8efe6')
  const n=lod?14:22,rings=lite?1:lod?2:3,steps=lite?2:lod?3:5
  const at=name=>new T.Vector3().setFromMatrixPosition(rig.byName[name].matrixWorld)
  for(const s of sides){
    const id2=side(s),e=at('Gaze_'+id2),ex=e.x,ey=e.y
    const rx=.105*size,ry=.122*size,ix=ex-s*.006
    module('Eye_'+id2,3)
    const eye=painter()
    eye.disc(ex,ey,rx,ry,sclera,n,rings,.004)
    // Iris: dark under the lash, warm and light toward the bottom.
    eye.disc(ix,ey+.004,.08*size,.114*size,(u,v)=>v>-.45?dark.clone().lerp(iris,T.MathUtils.smoothstep(-v,-.7,.3))
      :iris.clone().lerp(light,T.MathUtils.smoothstep(-v,.45,.95)),n,Math.max(2,rings),.007)
    eye.disc(ix,ey+.014*size,.038*size,.056*size,inkC,lite?8:12,1,.01)
    eye.disc(ix+s*.026*size,ey+.05*size,.019*size,.026*size,white,lite?6:10,1,.013)
    lay(t,rig,'Gaze_'+id2,eye,surface)
    module('Lid_'+id2,1)
    const lash=painter(),flick=[1,7,9].includes(id)?.05:.025
    const arc=[[168,.009],[140,.019],[105,.026],[70,.027],[35,.024],[8,.016]].map(([a,w])=>{
      const r=a*Math.PI/180
      return [ex+s*(rx+.006)*Math.cos(r),ey+(ry+.004)*Math.sin(r)-.004,w]
    })
    arc.push([ex+s*(rx+.02+flick*.6),ey+ry*.12+flick,.004])
    lash.strip(curve(arc,steps),inkC,.012)
    lay(t,rig,'Gaze_'+id2,lash,surface)
    module('Eyebrow_'+id2,1)
    // Heavy brows that dip toward the nose, as in the stylized reference.
    const b=at('Brow_'+id2),brow=painter(),w=.034*weight
    brow.strip(curve([[b.x-s*.125,b.y-.05-angle*.05,w*1.05],[b.x-s*.065,b.y-.018-angle*.02,w*1.1],
      [b.x,b.y+.008,w],[b.x+s*.07,b.y+.018+angle*.02,w*.8],[b.x+s*.13,b.y+.004+angle*.06,w*.3]],steps),inkC,.008)
    lay(t,rig,'Brow_'+id2,brow,surface)
    if([5,8].includes(id)){
      const mole=painter()
      mole.disc(ex+s*.12,ey-.15,.011,.011,inkC,8,1,.004)
      lay(t,rig,'head',mole,surface)
    }
  }
  module('Mouth',1)
  const m=at('Smile'),mouth=painter()
  const smile=([.022,.047,.023,.03,.042,.003,.036,.019,.013,.038][id]-.02)*.7
  const lip=new T.Color(skin).multiply(new T.Color('#b07264'))
  mouth.strip(curve([[m.x-.07,m.y+smile,.006],[m.x-.035,m.y+smile*.2,.012],[m.x,m.y,.013],[m.x+.035,m.y+smile*.2,.012],[m.x+.07,m.y+smile,.006]],steps),lip,.006)
  lay(t,rig,'Smile',mouth,surface)
}
