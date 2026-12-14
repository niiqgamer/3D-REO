import * as T from 'three'
import {styles} from './face.js'
import {eyePalette} from './cuts.js'

// The Master Base Body V02 face is drawn, not modelled: eyes, brows and
// mouth are painted on a canvas and laid on the face surface as one decal
// (faceDecal). A mood picks how each feature is drawn, so the face can show
// many feelings without new geometry. Textures are shared between avatars
// with the same face, eye colour, skin, mood and blink.

// Thai names follow the order of the creator's mood menu.
export const moods={
  smile:{name:'ยิ้ม',eye:'open',brow:'calm',mouth:'smile'},
  grin:{name:'ยิ้มกว้าง',eye:'open',brow:'up',mouth:'grin'},
  happy:{name:'ดีใจ',eye:'arc',brow:'up',mouth:'grin',blush:1},
  cry:{name:'ร้องไห้',eye:'squeeze',brow:'worry',mouth:'wail',tears:1},
  angry:{name:'โกรธ',eye:'glare',brow:'angry',mouth:'snarl'},
  sulk:{name:'งอน',eye:'open',gaze:[-.55,.35],brow:'worry',mouth:'pout',blush:1},
  ignore:{name:'เมิน',eye:'half',gaze:[.8,.1],brow:'flat',mouth:'flat'},
  eyeroll:{name:'มองบน',eye:'roll',gaze:[.15,-1],brow:'up',mouth:'side'},
  determined:{name:'มุ่งมั่น',eye:'narrow',brow:'firm',mouth:'tight'},
  dazed:{name:'ตาลอย',eye:'blank',gaze:[.15,-.25],brow:'calm',mouth:'o'},
  tired:{name:'เหนื่อย',eye:'tired',brow:'worry',mouth:'wavy',sweat:1},
  sleepy:{name:'ง่วง',eye:'sleep',brow:'calm',mouth:'o',small:1},
  crazy:{name:'บ้า',eye:'spiral',brow:'uneven',mouth:'crazy'},
  grumble:{name:'บ่น',eye:'narrow',gaze:[.45,.1],brow:'grumpy',mouth:'mumble',talk:1},
  love:{name:'รัก',eye:'heart',brow:'up',mouth:'love',blush:2},
  shock:{name:'ช็อค',eye:'white',brow:'high',mouth:'gasp',gloom:1}
}
export const moodIds=Object.keys(moods)

// The canvas covers this part of the face in bind space, measured from the
// eye joints: 1 field unit is 512 px both ways.
export const frame={left:-.5,width:1,below:.42,above:.33,px:512}
const W=512,H=Math.round((frame.below+frame.above)*frame.px)
const ink='#2e1c22',inkC=new T.Color(ink)

function curve(pts,steps=6){
  const out=[]
  for(let i=0;i<pts.length-1;i++)for(let k=0;k<steps;k++){
    const t=k/steps,p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)]
    out.push(p1.map((_,j)=>.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t*t+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t*t*t)))
  }
  out.push(pts.at(-1))
  return out
}
// A tapered ribbon through [x, y, half width] points.
function ribbon(c,pts,color){
  const p=curve(pts),top=[],bottom=[]
  p.forEach(([x,y,w],i)=>{
    const [ax,ay]=p[Math.max(0,i-1)],[bx,by]=p[Math.min(p.length-1,i+1)]
    const l=Math.hypot(bx-ax,by-ay)||1,nx=-(by-ay)/l,ny=(bx-ax)/l
    top.push([x+nx*w,y+ny*w]);bottom.push([x-nx*w,y-ny*w])
  })
  c.beginPath()
  ;[...top,...bottom.reverse()].forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
  c.closePath()
  c.fillStyle=color
  c.fill()
}
const ellipse=(c,x,y,rx,ry,color)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill()}

// One eye. s is the character's side (+1 left, drawn on the right of the
// canvas); out = s points away from the nose.
function eye(c,m,closed,s,x,y,size,iris){
  const rx=54*size,ry=62*size,mode=closed&&['open','half','roll','narrow','glare','blank','tired'].includes(m.eye)?'blink':m.eye
  const lash=(pts)=>ribbon(c,pts,ink)
  if(mode==='blink'||mode==='sleep'){
    // Closed lids: a curve bowed downward, lashes thicker at the outer end.
    const drop=mode==='sleep'?14:6
    lash([[x-s*rx*1.02,y+drop-6,3],[x-s*rx*.4,y+drop+12,7],[x+s*rx*.35,y+drop+12,8],[x+s*rx*1.05,y+drop-2,6],[x+s*(rx+16),y+drop-12,2]])
    return
  }
  if(mode==='arc'){
    lash([[x-s*rx*.95,y+16,5],[x-s*rx*.45,y-14,9],[x+s*rx*.4,y-14,9],[x+s*rx*.95,y+16,5]])
    return
  }
  if(mode==='heart'){
    const r=rx*.95
    const heart=new Path2D()
    heart.moveTo(x,y+r*.95)
    heart.bezierCurveTo(x-r*1.25,y+r*.1,x-r*.95,y-r*.95,x,y-r*.35)
    heart.bezierCurveTo(x+r*.95,y-r*.95,x+r*1.25,y+r*.1,x,y+r*.95)
    const g=c.createLinearGradient(0,y-r,0,y+r)
    g.addColorStop(0,'#ff7a9c');g.addColorStop(1,'#e0304f')
    c.fillStyle=g;c.fill(heart)
    c.strokeStyle='#8e1f35';c.lineWidth=5;c.stroke(heart)
    ellipse(c,x-s*r*.32,y-r*.32,r*.17,r*.12,'#fff4f6')
    return
  }
  if(mode==='white'){
    // Shocked: an empty white eye with a thin outline and a raised lash.
    ellipse(c,x,y,rx*.92,ry*.95,'#fffaf3')
    c.beginPath();c.ellipse(x,y,rx*.92,ry*.95,0,0,Math.PI*2)
    c.strokeStyle=ink;c.lineWidth=5;c.stroke()
    lash([[x-s*rx*.95,y-ry*.55,4],[x-s*rx*.3,y-ry*1.02,9],[x+s*rx*.45,y-ry*.98,10],[x+s*(rx+12),y-ry*.55,3]])
    return
  }
  if(mode==='squeeze'){
    // > < : the point aims at the nose.
    const tip=x-s*rx*.55
    lash([[x+s*rx*.75,y-30,4],[tip,y+2,8],[x+s*rx*.75,y+30,4]])
    return
  }
  const [gx,gy]=m.gaze??[0,0]
  // Upper lid: from fully open (the top of the eye) down to the given drop
  // at the inner and outer corners. Everything above it is clipped away.
  const lid={open:[0,0],blank:[0,0],roll:[.12,.12],half:[.5,.42],narrow:[.28,.28],glare:[.38,.12],tired:[.42,.55],spiral:[0,0]}[mode]??[0,0]
  const top=y-ry,inner=top+lid[0]*2*ry,outer=top+lid[1]*2*ry
  c.save()
  c.beginPath()
  c.moveTo(x-s*(rx+20),inner-(lid[0]?0:30));c.lineTo(x+s*(rx+20),outer-(lid[1]?0:30))
  c.lineTo(x+s*(rx+20),y+ry+20);c.lineTo(x-s*(rx+20),y+ry+20);c.closePath()
  c.clip()
  ellipse(c,x,y,rx,ry,'#f8efe6')
  // The iris may look away, so it is clipped to the white of the eye.
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.clip()
  if(mode==='spiral'){
    c.strokeStyle=ink;c.lineWidth=5;c.beginPath()
    for(let a=0;a<6*Math.PI;a+=.2){
      const r=a/(6*Math.PI)*rx*.9
      const px=x+s*Math.cos(a)*r,py=y+Math.sin(a)*r*ry/rx
      a?c.lineTo(px,py):c.moveTo(px,py)
    }
    c.stroke()
  }else{
    const blank=mode==='blank',ir=(blank?.78:1)*41*size,jr=(blank?.78:1)*58*size
    const ix=x-s*3+gx*rx*.5,iy=y+2+gy*ry*.55
    const base=new T.Color(iris)
    const g=c.createLinearGradient(0,iy-jr,0,iy+jr)
    g.addColorStop(0,'#'+base.clone().multiplyScalar(blank?.8:.42).getHexString())
    g.addColorStop(.55,'#'+base.getHexString())
    g.addColorStop(1,'#'+base.clone().lerp(new T.Color('#fff1dc'),blank?.55:.38).getHexString())
    ellipse(c,ix,iy,ir,jr,g)
    if(!blank){
      ellipse(c,ix,iy+7*size,19*size*(m.small?.7:1),29*size*(m.small?.7:1),'#22161c')
      ellipse(c,ix+s*13*size,iy-18*size,10*size,13*size,'#fffaf3')
      ellipse(c,ix-s*15*size,iy+20*size,5*size,5*size,'#fffaf3')
    }
  }
  c.restore()
  // Lash along the lid: an arc when open, the lid line when lowered.
  if(lid[0]||lid[1]){
    lash([[x-s*rx*1.02,inner+4,5],[x,(inner+outer)/2,12],[x+s*rx*1.04,outer+2,11],[x+s*(rx+14),outer-8,2]])
  }else{
    const arc=[[168,4.5],[140,9.5],[105,13],[70,13.5],[35,12],[8,8]].map(([a,w])=>{
      const r=a*Math.PI/180
      return [x+s*(rx+3)*Math.cos(r),y+(ry+2)*-Math.sin(r)+2,w]
    })
    arc.push([x+s*(rx+16),y-ry*.12-14,2])
    lash(arc)
  }
  if(mode==='tired'){
    c.strokeStyle='#00000030';c.lineWidth=4;c.beginPath()
    c.moveTo(x-s*rx*.6,y+ry+10);c.quadraticCurveTo(x,y+ry+20,x+s*rx*.7,y+ry+8);c.stroke()
  }
}

function brow(c,m,s,x,y,angle,weight){
  const kind=m.brow==='uneven'?(s<0?'angry':'worry'):m.brow
  // [inner, middle, outer] offsets in px; positive is lower on the face.
  const shape={calm:[14,-4,-2],up:[-4,-18,-10],worry:[-16,-6,10],angry:[30,4,-22],firm:[22,0,-10],flat:[4,0,4],
    grumpy:s<0?[18,6,0]:[8,-4,-8],high:[-26,-36,-24]}[kind]
  const w=17*weight*(kind==='firm'||kind==='angry'?1.15:1),a=angle*26
  ribbon(c,[[x-s*64,y+shape[0]+a,w*1.05],[x-s*33,y+(shape[0]+shape[1])/2+a*.4,w*1.1],[x,y+shape[1],w],
    [x+s*36,y+(shape[1]+shape[2])/2-a*.4,w*.8],[x+s*67,y+shape[2]-a,w*.3]],ink)
}

function mouth(c,m,x,y,curl,lip,frame=0){
  const dark='#7a3036',tongue='#e0787f',tooth='#fffaf3'
  c.lineCap='round';c.lineJoin='round'
  const line=(pts,width=6)=>{c.strokeStyle=lip;c.lineWidth=width;c.beginPath();curve(pts).forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.stroke()}
  switch(m.mouth){
    case 'smile':return line([[x-36,y-curl],[x-18,y+3],[x,y+6],[x+18,y+3],[x+36,y-curl]])
    case 'flat':return line([[x-24,y+2],[x,y+2],[x+24,y+2]])
    case 'side':return line([[x-26,y+4],[x,y+2],[x+22,y-6]])
    case 'tight':return line([[x-24,y+4],[x-12,y],[x+12,y],[x+24,y+4]],7)
    case 'wavy':return line([[x-30,y],[x-15,y-6],[x,y+2],[x+15,y-6],[x+30,y]])
    case 'pout':return line([[x-14,y+6],[x-6,y-2],[x,y+2],[x+6,y-2],[x+14,y+6]],5)
  }
  if(m.mouth==='mumble'){
    // Grumbling: a small mouth pushed to one corner that keeps moving.
    const mx=x+16
    if(frame===0)return line([[mx-22,y+6],[mx-8,y+1],[mx+4,y+4],[mx+16,y-4]],6)
    const open=frame===1?7:12
    const p=new Path2D()
    p.moveTo(mx-18,y+4);p.quadraticCurveTo(mx,y-6-open*.3,mx+16,y-5)
    p.quadraticCurveTo(mx+10,y+open+4,mx-6,y+open+2);p.quadraticCurveTo(mx-16,y+open,mx-18,y+4)
    c.fillStyle=dark;c.fill(p)
    c.strokeStyle=lip;c.lineWidth=3;c.stroke(p)
    return
  }
  const p=new Path2D()
  if(m.mouth==='grin'){
    p.moveTo(x-44,y-8);p.quadraticCurveTo(x,y+2,x+44,y-8);p.quadraticCurveTo(x+32,y+44,x,y+46);p.quadraticCurveTo(x-32,y+44,x-44,y-8)
  }else if(m.mouth==='love'){
    p.moveTo(x-40,y-6);p.quadraticCurveTo(x,y,x+40,y-6);p.quadraticCurveTo(x+34,y+50,x,y+52);p.quadraticCurveTo(x-34,y+50,x-40,y-6)
  }else if(m.mouth==='wail'){
    p.moveTo(x-30,y+16);p.quadraticCurveTo(x,y-14,x+30,y+16);p.quadraticCurveTo(x+18,y+36,x,y+34);p.quadraticCurveTo(x-18,y+36,x-30,y+16)
  }else if(m.mouth==='snarl'){
    p.moveTo(x-40,y+12);p.quadraticCurveTo(x-34,y-6,x-20,y-6);p.lineTo(x+20,y-6);p.quadraticCurveTo(x+34,y-6,x+40,y+12)
    p.quadraticCurveTo(x+30,y+30,x,y+30);p.quadraticCurveTo(x-30,y+30,x-40,y+12)
  }else if(m.mouth==='crazy'){
    p.moveTo(x-54,y-16);p.quadraticCurveTo(x,y+6,x+54,y-16);p.quadraticCurveTo(x+44,y+42,x,y+44);p.quadraticCurveTo(x-44,y+42,x-54,y-16)
  }else if(m.mouth==='gasp'){
    p.ellipse(x,y+14,20,30,0,0,Math.PI*2)
  }else{
    const r=m.small?9:13
    p.ellipse(x,y+6,r,r*1.25,0,0,Math.PI*2)
  }
  c.fillStyle=dark
  c.fill(p)
  c.save()
  c.clip(p)
  if(m.mouth==='grin'||m.mouth==='wail')ellipse(c,x,y+(m.mouth==='wail'?36:46),30,16,tongue)
  if(m.mouth==='gasp')ellipse(c,x,y+44,18,12,tongue)
  if(m.mouth==='love'){
    ellipse(c,x,y+54,30,16,tongue)
    // The uvula, as a small heart hanging from the top of the mouth.
    const h=new Path2D(),r=11,top=y+4
    h.moveTo(x,top+r*2.1)
    h.bezierCurveTo(x-r*1.4,top+r,x-r*1.1,top-r*.3,x,top+r*.45)
    h.bezierCurveTo(x+r*1.1,top-r*.3,x+r*1.4,top+r,x,top+r*2.1)
    c.fillStyle='#ff6f8e';c.fill(h)
  }
  if(m.mouth==='snarl'){
    // Gritted teeth with a fang at each side of the top row.
    c.fillStyle=tooth
    c.fillRect(x-44,y-8,88,12)
    c.fillRect(x-44,y+19,88,12)
    for(const s of [-1,1]){
      c.beginPath();c.moveTo(x+s*28,y+3);c.lineTo(x+s*14,y+3);c.lineTo(x+s*22,y+18);c.closePath();c.fill()
    }
    c.fillStyle='#d9c9c4';c.fillRect(x-44,y+3,88,1.5)
  }
  if(m.mouth==='crazy'){
    // Rows of sharp teeth along both lips.
    c.fillStyle=tooth
    const n=7
    for(let i=0;i<n;i++){
      const a=x-50+i*100/n,b=a+100/n,mid=(a+b)/2
      const lip0=t=>y-16+22*(1-Math.pow((t-x)/54,2))*.5
      c.beginPath();c.moveTo(a,lip0(a)-8);c.lineTo(b,lip0(b)-8);c.lineTo(mid,lip0(mid)+14);c.closePath();c.fill()
    }
    for(let i=0;i<n-1;i++){
      const a=x-44+i*88/(n-1),b=a+88/(n-1),mid=(a+b)/2
      const low=t=>y+44-30*Math.pow((t-x)/48,2)
      c.beginPath();c.moveTo(a,low(a)+8);c.lineTo(b,low(b)+8);c.lineTo(mid,low(mid)-12);c.closePath();c.fill()
    }
  }
  c.restore()
  c.strokeStyle=lip;c.lineWidth=3;c.stroke(p)
}

// pos: canvas positions of the eye, brow and mouth joints.
export function paintFace(c,{face=0,eyeColor=0,skin,mood='smile',closed=false,frame=0,pos}){
  const [,size,angle,weight]=styles[face]
  const iris=(eyePalette[eyeColor]??eyePalette[0])[0]
  const m=moods[mood]??moods.smile
  const smile=([.022,.047,.023,.03,.042,.003,.036,.019,.013,.038][face]-.02)*.7*512
  c.clearRect(0,0,W,H)
  const lip='#'+new T.Color(skin).multiply(new T.Color('#b07264')).getHexString()
  if(m.blush===2){
    // Love: a flush across the middle of the face, with light hatching.
    const y=(pos.eye[1].y+pos.mouth.y)/2-4,x=(pos.eye[1].x+pos.eye[-1].x)/2
    c.save();c.translate(x,y);c.scale(1,.42)
    const g=c.createRadialGradient(0,0,6,0,0,150)
    g.addColorStop(0,'#ff6d8a88');g.addColorStop(.55,'#ff7d8f55');g.addColorStop(1,'#ff7d8f00')
    c.fillStyle=g;c.fillRect(-160,-160,320,320);c.restore()
    c.strokeStyle='#e8506e66';c.lineWidth=3
    for(const s of [-1,1])for(let i=0;i<3;i++){
      const hx=pos.eye[s].x+s*(i*14-6),hy=y+6
      c.beginPath();c.moveTo(hx+8,hy-8);c.lineTo(hx-6,hy+8);c.stroke()
    }
  }else if(m.blush)for(const s of [-1,1]){
    const g=c.createRadialGradient(pos.eye[s].x+s*10,pos.eye[s].y+78,4,pos.eye[s].x+s*10,pos.eye[s].y+78,46)
    g.addColorStop(0,'#ff7d8f70');g.addColorStop(1,'#ff7d8f00')
    c.fillStyle=g;c.fillRect(0,0,W,H)
  }
  for(const s of [-1,1]){
    eye(c,m,closed,s,pos.eye[s].x,pos.eye[s].y,size,iris)
    brow(c,m,s,pos.brow[s].x,pos.brow[s].y+(m.eye==='squeeze'?6:0),angle,weight)
  }
  mouth(c,m,pos.mouth.x,pos.mouth.y,smile,lip,frame)
  if(m.gloom){
    // Shock: dark lines falling from the top of the face.
    const top=0,x0=pos.brow[-1].x-30,x1=pos.brow[1].x+30
    for(let i=0;i<7;i++){
      const x=x0+(x1-x0)*i/6,len=40+18*Math.sin(i*1.7)
      const g=c.createLinearGradient(0,top,0,top+len+30)
      g.addColorStop(0,'#5b4d9acc');g.addColorStop(1,'#5b4d9a00')
      c.strokeStyle=g;c.lineWidth=5;c.beginPath();c.moveTo(x,top);c.lineTo(x,top+len+30);c.stroke()
    }
  }
  if(m.tears)for(const s of [-1,1]){
    const x=pos.eye[s].x+s*8,y=pos.eye[s].y+30
    c.fillStyle='#8fd6ffd0'
    c.beginPath();c.moveTo(x-9,y);c.quadraticCurveTo(x-14,y+70,x-4,y+110);c.lineTo(x+6,y+110);c.quadraticCurveTo(x+12,y+70,x+9,y);c.fill()
  }
  if(m.sweat){
    const x=pos.brow[1].x+78,y=pos.brow[1].y+10
    c.fillStyle='#8fd6ffe0'
    c.beginPath();c.moveTo(x,y-22);c.quadraticCurveTo(x+16,y+4,x,y+10);c.quadraticCurveTo(x-16,y+4,x,y-22);c.fill()
  }
}

// Canvas positions of the face joints. rig is skeleton(v02Profile).
export function framePositions(rig){
  const at=name=>new T.Vector3().setFromMatrixPosition(rig.byName[name].matrixWorld)
  const eyeY=at('Gaze_L').y,toPx=v=>({x:(v.x-frame.left)*frame.px,y:(eyeY+frame.above-v.y)*frame.px})
  return {eyeY,eye:{[-1]:toPx(at('Gaze_R')),1:toPx(at('Gaze_L'))},brow:{[-1]:toPx(at('Brow_R')),1:toPx(at('Brow_L'))},mouth:toPx(at('Smile'))}
}

const textures=new Map()
export function faceTexture(look,pos){
  if(typeof document==='undefined')return null
  const key=[look.face,look.eyeColor,look.skin,look.mood,look.closed,look.frame??0].join('.')
  let tex=textures.get(key)
  if(!tex){
    const canvas=document.createElement('canvas')
    canvas.width=W;canvas.height=H
    paintFace(canvas.getContext('2d'),{...look,pos})
    tex=new T.CanvasTexture(canvas)
    tex.colorSpace=T.SRGBColorSpace
    tex.anisotropy=4
    textures.set(key,tex)
    if(textures.size>96){
      const [old,first]=textures.entries().next().value
      first.dispose();textures.delete(old)
    }
  }else{
    textures.delete(key);textures.set(key,tex)
  }
  return tex
}

// A grid over the face, laid on the surface of the level of detail drawn,
// in head-bone space. Cells that leave the face (no surface) are dropped.
const decals=new Map()
export function faceDecal(rig,lod,surface){
  if(decals.has(lod))return decals.get(lod)
  const head=new T.Vector3().setFromMatrixPosition(rig.byName.head.matrixWorld)
  const {eyeY}=framePositions(rig)
  const nx=[34,20,12][lod],ny=[26,15,9][lod],lift=[.005,.008,.012][lod]
  const pos=[],uv=[],idx=[],z=[]
  const y0=eyeY-frame.below,h=frame.below+frame.above
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    const x=frame.left+frame.width*i/nx,y=y0+h*j/ny,d=surface(x,y)
    z.push(d)
    pos.push(x-head.x,y-head.y,d+lift-head.z)
    uv.push(i/nx,j/ny)
  }
  const row=nx+1
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    const a=j*row+i,b=a+1,c=a+row,d=c+1
    if(Math.min(z[a],z[b],z[c],z[d])<.25)continue
    idx.push(a,b,d,a,d,c)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx)
  g.computeVertexNormals()
  decals.set(lod,g)
  return g
}
export const faceSize={width:W,height:H}
export const inkColor=inkC
