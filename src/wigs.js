import * as T from 'three'
import w001 from './wig-001.json' with {type:'json'}
import w002 from './wig-002.json' with {type:'json'}
import w003 from './wig-003.json' with {type:'json'}
import w004 from './wig-004.json' with {type:'json'}
import w005 from './wig-005.json' with {type:'json'}
import w006 from './wig-006.json' with {type:'json'}
import w007 from './wig-007.json' with {type:'json'}
import w008 from './wig-008.json' with {type:'json'}
import w009 from './wig-009.json' with {type:'json'}
import w010 from './wig-010.json' with {type:'json'}
import w011 from './wig-011.json' with {type:'json'}
import w012 from './wig-012.json' with {type:'json'}
import {headScale} from './explorer-rig.js'

// Meshy wigs baked by tools/wig.py come in a unit box. Wigs that fill it edge to edge
// share one fit onto the head bone. Meshy fits tall or deep wigs by that side instead:
// `unit` scales one until its crown matches Blunt Bob and moves source y `top` to the
// crown of Wavy Bob. See docs/explorer.md for how each value was found.
function headFit(x,y,z,helmet){
  // Open the fringe around the eyes and tuck the ends above Orbit Shell's chin ring.
  const front=T.MathUtils.smoothstep(z,.12,.56)
  const ends=1-T.MathUtils.smoothstep(y,-.8,.04)
  const width=helmet?.79-.045*ends:.83
  return [x*width,y*.82+.077+front*.04+(helmet?.25*ends:0),z*.91-.04-(helmet&&z<0?.034:0)]
}
const wigs=[
  {name:'Wavy Bob',levels:w001,fit:headFit},
  {name:'Soft Locs',levels:w002,fit:headFit},
  {name:'Blunt Bob',levels:w003,fit:headFit},
  {name:'Long Fringe',levels:w004,fit:headFit,unit:{scale:1.76,top:.9505,z:-.04},long:true},
  {name:'Layer Shag',levels:w005,fit:headFit,unit:{scale:1,top:.932,z:0}},
  {name:'Windswept',levels:w006,fit:headFit},
  {name:'Side Braid',levels:w007,fit:headFit,unit:{scale:2.04,top:.9274,z:0},long:true},
  {name:'Low Pony',levels:w008,fit:headFit,unit:{scale:1.94,top:.8992,z:0},long:true},
  {name:'Messy Bun',levels:w009,fit:headFit,unit:{scale:1.5,top:.662,z:-.05},long:true},
  {name:'Long Layers',levels:w010,fit:headFit,unit:{scale:1.86,top:.9126,z:0},long:true},
  {name:'Long Waves',levels:w011,fit:headFit,unit:{scale:1.9,top:.879,z:0},long:true},
  {name:'Quiff',levels:w012,fit:headFit,unit:{scale:1.05,top:.8,z:-.04}}
]
// Long ends follow the chest like the long Master Hair cuts.
const drape=['chest',y=>.84*T.MathUtils.smoothstep(-y/headScale,.44,1.09)]
export const wigNames=wigs.map(w=>w.name)

export function wig(t,id,shade,base,tip,helmet,studio){
  const {levels,fit,unit,long}=wigs[id]
  const [points,indices]=levels[studio?0:t.lod]
  const g=new T.BufferGeometry()
  const pos=new T.Float32BufferAttribute(points,3)
  const colors=new T.BufferAttribute(new Float32Array(pos.count*3),3)
  const root=new T.Color(shade),mid=new T.Color(base),shine=new T.Color(tip)
  const c=new T.Color()
  for(let i=0;i<pos.count;i++){
    let x=pos.getX(i)/10000,y=pos.getY(i)/10000,z=pos.getZ(i)/10000
    if(unit){x*=unit.scale;y=(y-unit.top)*unit.scale+.8272;z=z*unit.scale+unit.z}
    const point=fit(x,y,z,helmet)
    // The asymmetric front lock crosses the wider V02 eye on Wavy Bob.
    if(levels===w001&&t.headFit){
      const lock=T.MathUtils.smoothstep(x,.03,.21)*(1-T.MathUtils.smoothstep(x,.35,.75))
      const cheek=T.MathUtils.smoothstep(z,.22,.52)*(1-T.MathUtils.smoothstep(y,.01,.39))
      point[0]+=.154*lock*cheek
      // V02's chin ring sits lower. Keep the curled ends below the eyes.
      if(helmet)point[1]-=.17*(1-T.MathUtils.smoothstep(y,-.8,.04))
    }
    pos.setXYZ(i,...point)
    c.copy(root).lerp(mid,T.MathUtils.smoothstep(y,-.78,.23))
    c.lerp(shine,.38*T.MathUtils.smoothstep(y,.14,.8))
    colors.setXYZ(i,c.r,c.g,c.b)
  }
  g.setAttribute('position',pos)
  g.setAttribute('color',colors)
  g.setIndex(indices)
  g.computeVertexNormals()
  t.put('head',g,null,0,0,0,null,long?drape:null)
}
