import * as T from 'three'
import {loft,sweep,orb,box,tint} from './forms.js'
import {headScale} from './explorer-rig.js'

export const cyan='#8ce5eb'
export const finishes=['Textile','Vinyl','Polymer','Cornea','Indicator']
export const roughness=[.86,.64,.58,.19,.48]
// Sample a finish per vertex. Both tiny linear lookup tables are shared by every
// field actor. The modular GLB uses ordinary PBR materials with the same values.
function lookup(values){
  const texture=new T.DataTexture(Uint8Array.from(values.flat()),values.length,1)
  texture.needsUpdate=true
  return texture
}
const roughMap=lookup(roughness.map(v=>[0,Math.round(v*255),0,255]))
const glowMap=lookup(roughness.map((_,i)=>i===4?[32,82,87,255]:[0,0,0,255]))
// Normal maps baked from the full Meshy sculpt by tools/base-body.py, one per
// body level. Only the base body has real coordinates in uv1; every other part
// samples the flat strip past the packed islands.
export const flatUv=[.99,.99]
const normalMaps=new Map()
function bodyNormal(level){
  if(typeof document==='undefined')return null
  if(!normalMaps.has(level)){
    const map=new T.TextureLoader().load('public/body-normal-'+level+'.webp')
    map.channel=1
    map.anisotropy=4
    normalMaps.set(level,map)
  }
  return normalMaps.get(level)
}
export function fieldMaterial(bodyMap){
  const normalMap=bodyMap===undefined?null:bodyNormal(bodyMap)
  return new T.MeshStandardMaterial({vertexColors:true,roughness:1,roughnessMap:roughMap,
    emissive:0xffffff,emissiveMap:glowMap,normalMap})
}

// Split the end cap normals from the side walls at the rim.
export function closed(g,n){
  const p=g.attributes.position,idx=Array.from(g.index.array)
  const positions=Array.from(p.array),normal=Array.from(g.attributes.normal.array)
  const shade=g.userData.ao
  for(const start of [0,p.count-n]){
    const axis=new T.Triangle().setFromAttributeAndIndices(p,start,start+1,start+2).getNormal(new T.Vector3())
    if(!start)axis.negate()
    const first=positions.length/3
    for(let j=0;j<n;j++){
      const i=start+j
      positions.push(p.getX(i),p.getY(i),p.getZ(i))
      normal.push(axis.x,axis.y,axis.z)
      shade.push(shade[i])
    }
    for(let i=1;i<n-1;i++){
      if(start)idx.push(first,first+i,first+i+1)
      else idx.push(first,first+i+1,first+i)
    }
  }
  g.deleteAttribute('uv')
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  g.setIndex(idx)
  return g
}

// Three vertices per corner keep flat panels and smoothly bevel their borders.
function bevel(w,h,d,r){
  const p=[],normal=[],indices=[]
  const half=[w/2,h/2,d/2]
  const v=(i,k)=>i*3+k
  for(let i=0;i<8;i++){
    for(let k=0;k<3;k++)for(let axis=0;axis<3;axis++){
      const sign=i&(1<<axis)?1:-1
      p.push(sign*(half[axis]-(axis===k?0:r)))
      normal.push(axis===k?sign:0)
    }
    const corner=[v(i,0),v(i,1),v(i,2)]
    indices.push(...([0,3,5,6].includes(i)?corner.reverse():corner))
  }
  function quad(a,b,c,d,reverse){
    indices.push(...(reverse?[a,c,b,a,d,c]:[a,b,c,a,c,d]))
  }
  for(let k=0;k<3;k++){
    const u=(k+1)%3,j=(k+2)%3,x=1<<u,y=1<<j
    for(const i of [0,1<<k])quad(v(i,k),v(i+x,k),v(i+x+y,k),v(i+y,k),i===0)
    for(const i of [0,x,y,x+y]){
      const l=i+(1<<k)
      quad(v(i,u),v(l,u),v(l,j),v(i,j),i===0||i===x+y)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  g.setIndex(indices)
  return g
}

// Drop the least significant intermediate rings before reducing the silhouette.
function reduceRings(rows,target){
  const keep=rows.slice()
  const point=([y,x,z=x,d=0])=>new T.Vector3(x,y,z+d)
  while(keep.length>target){
    let drop=1,error=Infinity
    for(let i=1;i<keep.length-1;i++){
      const edge=new T.Line3(point(keep[i-1]),point(keep[i+1]))
      const v=point(keep[i])
      const dist=edge.closestPointToPoint(v,true,new T.Vector3()).distanceToSquared(v)
      if(dist<error){error=dist;drop=i}
    }
    keep.splice(drop,1)
  }
  return keep
}

export function tailor(rig,lod){
  const p=[],normal=[],uv=[],uv1=[],color=[],index=[],si=[],sw=[],parts={}
  let part,finishId
  const module=(name,finish=0)=>{part=name;finishId=finish}
  const detail=(a,b,c)=>[a,b,c][lod]
  const count=n=>Math.max(4,Math.round(n*detail(.93,.58,.35)))
  const lite=lod===2
  function put(bone,g,col,x=0,y=0,z=0,rot=null,blend=null,ao=1){
    const b=rig.byName[bone],offset=p.length/3
    const finish=col===cyan?4:finishId
    if(col)tint(g,col,ao)
    if(rot)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot,'YXZ')))
    g.translate(x,y,z)
    // Head pieces scale with the body's head; blends still see the default
    // head units so haircut drapes keep their thresholds.
    const onHead=bone==='head'||bone.startsWith('Gaze_')||bone.startsWith('Brow_')||bone==='Smile'
    const hs=rig.dims?.headScale??headScale,unit=onHead?headScale/hs:1
    const a=g.attributes
    // Blends read the authored shape; a head fit then reshapes it for the body.
    const authored=api.headFit&&bone==='head'?a.position.clone():null
    if(authored)for(let i=0;i<a.position.count;i++)a.position.setXYZ(i,...api.headFit(a.position.getX(i),a.position.getY(i),a.position.getZ(i),part))
    if(onHead)g.scale(hs,hs,hs)
    const src=authored?{getX:i=>authored.getX(i)*hs,getY:i=>authored.getY(i)*hs,getZ:i=>authored.getZ(i)*hs}:a.position
    for(let i=0;i<a.position.count;i++){
      const y=src.getY(i)
      const [first,second,w]=typeof blend==='function'?blend(src.getX(i)*unit,y*unit,i)
        :[bone,blend?.[0],blend?blend[1](y*unit,src.getZ(i)*unit):0]
      si.push(rig.byName[first].userData.index,w?rig.byName[second].userData.index:0,0,0)
      sw.push(1-w,w,0,0)
      uv.push((finish+.5)/finishes.length,.5)
      if(a.uv1)uv1.push(a.uv1.getX(i),a.uv1.getY(i))
      else uv1.push(...flatUv)
    }
    g.applyMatrix4(b.matrixWorld)
    const start=index.length
    if(g.index)for(const i of g.index.array)index.push(offset+i)
    else for(let i=0;i<a.position.count;i++)index.push(offset+i)
    const ranges=parts[part]??=[]
    const prev=ranges.at(-1)
    if(prev&&prev.finish===finish&&prev.start+prev.count===start)prev.count+=index.length-start
    else ranges.push({start,count:index.length-start,finish})
    p.push(...a.position.array)
    normal.push(...a.normal.array)
    color.push(...a.color.array)
    g.dispose()
  }
  const ball=(b,c,x,y,z,w,h,d,rot,n=12,k=8)=>put(b,orb(w,h,d,count(n),Math.max(3,Math.round(k*detail(.94,.62,.39)))),c,x,y,z,rot)
  const band=(b,c,rows,p=1,n=16,blend=null)=>{
    const m=count(n)
    const target=lite?Math.max(2,Math.round(rows.length*.65)):lod?Math.max(3,Math.round(rows.length*.9)):rows.length
    if(rows.length>target)rows=reduceRings(rows,target)
    put(b,closed(loft(rows,m,p),m),c,0,0,0,null,blend)
  }
  const patch=(b,c,x,y,z,w,h,d,r,rot,blend)=>{
    const radius=Math.min(r,Math.min(w,h,d)*.47)
    const g=lod===0&&radius>.04?box(w,h,d,radius)
      :lite||!radius||lod===1&&radius<.03?box(w,h,d,0):bevel(w,h,d,radius)
    put(b,g,c,x,y,z,rot,blend)
  }
  const tuft=(b,c,pts,sizes,depth=1,n=9,steps=8,axis,blend)=>{
    const m=count(n),k=lite?0:Math.max(pts.length-1,Math.round(steps*(lod?.55:.94)))
    if(lite&&pts.length>3&&part!=='Backpack_Handle'){
      const keep=pts.map((_,i)=>i).filter(i=>i===0||i===pts.length-1||i%2===pts.length%2)
      pts=keep.map(i=>pts[i])
      sizes=keep.map(i=>sizes[i])
    }
    put(b,closed(sweep(pts,sizes,m,depth,k,axis),m),c,0,0,0,null,blend)
  }
  function finish(){
    // Neutral contact occlusion only, in bind space.
    const probes=[[0,4.61,0,.39],[0,3.96,0,.325],[0,3.39,0,.325],
      [0,3.41,-.487,.38],[0,2.87,0,.35],[0,2.6,0,.31]]
    for(const s of [-1,1]){
      probes.push([s*.18,4.936,.369,.145],[s*.405,4.57,0,.091],
        [s*.405,2.72,.218,.14],[s*.51,3.81,0,.21],
        [s*.284,2.35,.014,.25],[s*.284,1.92,0,.215],
        [s*.284,.8,0,.2],[s*.284,.22,.16,.24])
    }
    for(let i=0;i<p.length;i+=3){
      let shade=1
      for(const [x,y,z,r] of probes){
        const dy=y-p[i+1]
        if(Math.abs(dy)>r+.37)continue
        const dx=x-p[i],dz=z-p[i+2]
        const cosine=dx*normal[i]+dy*normal[i+1]+dz*normal[i+2]
        if(cosine<=0)continue
        const d=Math.sqrt(dx*dx+dy*dy+dz*dz)
        shade*=1-.36*Math.min(1,r*r/(d*d))*cosine/d*Math.max(0,1-(d-r)/.37)
      }
      shade=Math.max(.6,shade)
      for(let j=0;j<3;j++)color[i+j]*=shade
    }
    const g=new T.BufferGeometry()
    for(const [name,values,size] of [['position',p,3],['normal',normal,3],['color',color,3],['uv',uv,2],['uv1',uv1,2],['skinWeight',sw,4]]){
      g.setAttribute(name,new T.Float32BufferAttribute(values,size))
    }
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4))
    g.setIndex(index)
    g.userData.modules=parts
    if(api.bodyMap!==undefined)g.userData.bodyMap=api.bodyMap
    return g
  }
  const api={lite,lod,count,detail,module,put,ball,band,patch,tuft,finish}
  return api
}
