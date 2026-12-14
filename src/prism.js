import * as T from 'three'
import {droidColors} from './droid.js'

// The GLBs share one albedo map. Keep the engraving and facet detail, adding
// a separate color attribute per palette without duplicating vertex data.
const variants=new WeakMap()
function enamel(mesh,palette){
  let entry=variants.get(mesh.geometry)
  if(!entry){
    entry={base:mesh.geometry,colors:new Map()}
    variants.set(mesh.geometry,entry)
  }
  if(entry.colors.has(palette))return entry.colors.get(palette)
  const geo=new T.BufferGeometry()
  geo.setIndex(entry.base.index)
  for(const [name,attr] of Object.entries(entry.base.attributes))geo.setAttribute(name,attr)
  const pos=geo.attributes.position
  const rgb=new T.BufferAttribute(new Float32Array(pos.count*3),3)
  const light=new T.Color(palette.light),mid=new T.Color(palette.tint),deep=new T.Color(palette.deep)
  const c=new T.Color()
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i)
    if(mesh.name==='Prism'){
      // Diagonal color break across the long facets, with a bright crown.
      const h=y-.44*x
      if(h<0)c.copy(mid).lerp(deep,T.MathUtils.smoothstep(-h,0,.23))
      else c.copy(mid).lerp(light,T.MathUtils.smoothstep(h,.015,.28))
      c.multiplyScalar(palette===droidColors[0]?1.32:1.75)
    }else if(mesh.name==='Orbit'){
      // A pale reflection along the upper edge of the inclined orbit.
      c.copy(mid).lerp(light,.48*T.MathUtils.smoothstep(y,-.11,.13)).multiplyScalar(1.5)
    }else{
      // Cardinal lenses, gold bezels and four diagonal clasps on the pearl rim.
      const a=Math.abs(x),b=Math.abs(y)
      const port=Math.hypot(Math.max(a,b)-.425,Math.min(a,b))
      if(port<.035)c.copy(mid).multiplyScalar(2.4)
      else if(port<.069||Math.abs(a-b)<.066)c.set('#ffbf61').multiplyScalar(1.75)
      else c.set('#fffbf5').multiplyScalar(1.46)
    }
    rgb.setXYZ(i,c.r,c.g,c.b)
  }
  geo.setAttribute('color',rgb)
  entry.colors.set(palette,geo)
  variants.set(geo,entry)
  return geo
}

export function paintPrism(model,color){
  const palette=droidColors[color]
  for(const part of model.children){
    const mat=part.material
    if(part.name==='Frame'||part.name==='Prism'||part.name==='Orbit'){
      part.geometry=enamel(part,palette)
      mat.vertexColors=true
      mat.roughness=part.name==='Prism'?.27:.33
      if(part.name==='Prism'){
        mat.emissive.set(palette.tint)
        mat.emissiveIntensity=.12
      }
    }else if(part.name==='Emitter'){
      mat.color.set('#ffc46b').multiplyScalar(1.6)
    }else{
      mat.color.set(palette.tint).multiplyScalar(1.55)
      mat.emissive.set(palette.tint)
      mat.emissiveIntensity=.32
      mat.roughness=.29
    }
  }
}
