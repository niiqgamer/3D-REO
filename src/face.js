import * as T from 'three'
import {loft} from './forms.js'
import {side,sides} from './explorer-rig.js'

const styles=[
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
