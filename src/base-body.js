import * as T from 'three'
import levels from './base-body.json' with {type:'json'}
import {side,spread,fingers,fingerLength,fingerZ} from './explorer-rig.js'

const {smoothstep,lerp,clamp}=T.MathUtils
const cache=new Map()

function decode(str,Type){
  const bytes=Uint8Array.from(atob(str),c=>c.charCodeAt(0))
  return new Type(bytes.buffer)
}

// Meshy Z-up coordinates to Explorer bind space. The cross sections at the
// joints match the cuts in tools/base-body.py. Each pair carries the weight
// of the second bone, the first taking the remainder.
function fit(x,y,z){
  const s=Math.sign(x)||1,id=side(s),w=Math.abs(x)
  const neck=smoothstep(z,.42,.53)
  let px=x*lerp(2.85,2.26,neck)
  let py=z<-.37?lerp(.302,1.66,(z+.842)/.472):lerp(1.66,2.71,(z+.37)/.36)
  let pz=(y-.026)*2.46
  let weights,zone
  if(z>.435){
    zone=z<.5?'trunk':'head'
    py=lerp(4.183,4.63,(z-.435)/.273)+.062*smoothstep(z,.71,.95)
    pz=lerp(pz,(y+.016)*2.08,neck)
    // Recess the painted features for the game's animated eyes and brows.
    const front=smoothstep(y,.045,.12)*smoothstep(z,.515,.595)
    const socket=Math.sqrt(Math.max(.01,.367**2-px**2-((py-4.62)*.83)**2))
    const nose=Math.exp(-((px/.058)**2+((py-4.49)/.046)**2))
    pz=lerp(pz,.015+socket+.049*nose,front*(1-smoothstep(w,.123,.168)))
    weights=['Neck','head',smoothstep(z,.437,.525)]
  }else if(z<-.075&&(z<-.25||w<.24)){
    zone=z<-.756?'foot':'leg'
    const center=z<-.37?lerp(.155,.114,clamp((z+.842)/.472,0,1)):lerp(.114,.091,(z+.37)/.295)
    px=lerp(px,s*(.284+(w-center)*2.63),1-smoothstep(z,-.21,-.075))
    pz=(y+lerp(.022,-.024,smoothstep(z,-.61,-.21)))*2.52
    if(z<-.68){
      py=(z+.95183)*2.75
      weights=y>.085?['foot'+s,'Toe_'+id,smoothstep(y,.085,.154)]:['shin'+s,'foot'+s,1-smoothstep(z,-.88,-.785)]
    }else if(z<-.225)weights=['thigh'+s,'shin'+s,1-smoothstep(z,-.44,-.3)]
    else{
      const leg=1-smoothstep(z,-.17,-.03)
      const seam=Math.max(smoothstep(w,0,.061),1-smoothstep(z,-.19,-.082))
      weights=['hip','thigh'+s,leg*seam]
    }
  }else if(z<.43&&w>Math.min(.24,.116+(.256-z)*.39)){
    const along=((w-.144)*.55+(.322-z)*.835)*3
    const across=((w-.144)*.835-(.322-z)*.55)*2.6
    const depth=(y-.047*smoothstep(along,.6,1.38))*2.6
    const twist=smoothstep(along,.64,1.24)*Math.PI/2
    const offset=across*Math.cos(twist)-depth*Math.sin(twist)
    const reach=along-Math.max(0,along-1.15)*.21
    const arm=smoothstep(w,.112,.188)*smoothstep(along,-.12,.31)
    px=lerp(px,s*(.523+Math.sin(spread)*reach+Math.cos(spread)*offset),arm)
    py=lerp(2.71+(z+.01)*3.31,3.828-Math.cos(spread)*reach+Math.sin(spread)*offset,arm)
    pz=lerp(pz,across*Math.sin(twist)+depth*Math.cos(twist),arm)
    zone=reach>1.10?'hand':'arm'
    if(reach<.34)weights=['chest','arm'+s,arm]
    else if(reach<.92)weights=['arm'+s,'elbow'+s,smoothstep(reach,.46,.79)]
    else if(reach<1.26)weights=['elbow'+s,'hand'+s,smoothstep(reach,1.08,1.24)]
    else{
      const d=reach-1.174
      const i=clamp(Math.round(pz/.071+1.5),0,3)
      const name=fingers[i]+'_'+id
      if(pz>.172&&d<.29)weights=['Thumb_'+id,'Thumb_'+id+'_Tip',smoothstep(pz,.172,.23)]
      else if(pz>.133&&d<.29)weights=['hand'+s,'Thumb_'+id,smoothstep(pz,.13,.172)]
      else if(d<.21)weights=['hand'+s,name,smoothstep(d,.126,.21)]
      else{
        pz=lerp(pz,fingerZ(i)+(pz-fingerZ(i))*.82,smoothstep(d,.21,.31))
        weights=[name,name+'_Tip',smoothstep((d-.178)/fingerLength(i),.26,.78)]
      }
    }
  }else{
    zone=z<.037?'leg':'trunk'
    py=2.71+(z+.01)*3.31
    pz*=1-.28*smoothstep(z,-.028,.042)*(1-smoothstep(z,.113,.192))
    weights=z>.28?['chest','Neck',smoothstep(z,.335,.435)]:['hip','chest',smoothstep(z,.012,.146)]
  }
  return {position:[px,py,pz],weights,zone}
}

function fitted(lod){
  if(cache.has(lod))return cache.get(lod)
  const level=levels[lod],points=decode(level.points,Int16Array)
  const vertices=[]
  for(let i=0;i<points.length;i+=3){
    const v=fit(points[i]/30000,-points[i+1]/30000,points[i+2]/30000)
    const z=points[i+2]/30000
    const width=Math.abs(points[i]/30000)
    v.fabric=z>.23?width<.139-(z-.23)*.105&&z<.438:
      (v.zone==='trunk'||v.zone==='leg')&&z>-.225
    vertices.push(v)
  }
  const result={vertices,indices:decode(level.faces,Uint16Array)}
  cache.set(lod,result)
  return result
}

export function baseBody(t,skin,dye,covered){
  const {vertices,indices}=fitted(t.lod+Number(covered.size>0))
  const colors=[new T.Color(skin),new T.Color(dye)]
  const p=[],color=[],weights=[],index=[],remap=new Map()
  for(let j=0;j<indices.length;j+=3){
    const tri=indices.subarray(j,j+3)
    if(tri.every(i=>covered.has(vertices[i].zone)))continue
    for(const i of tri){
      if(!remap.has(i)){
        const v=vertices[i]
        remap.set(i,weights.length)
        p.push(...v.position)
        color.push(...colors[Number(v.fabric)].toArray())
        weights.push(v.weights)
      }
      index.push(remap.get(i))
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(color,3))
  g.setIndex(index)
  g.computeVertexNormals()
  t.module('Master_Base_Body',1)
  t.put('root',g,null,0,0,0,null,(_x,_y,i)=>weights[i])
}
