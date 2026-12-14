import * as T from 'three'
import {loft,sweep} from './forms.js'
import {closed} from './tailor.js'
import {sides,headScale} from './explorer-rig.js'

const {sin,cos,PI}=Math
const {lerp,smoothstep}=T.MathUtils
const head='head'
const mirror=(s,path)=>path.map(([x,y,z])=>[s*x,y,z])
const drape=['chest',y=>.84*smoothstep(-y/headScale,.44,1.09)]

// A fitted hairline from the temples around the ears to the nape. On the
// fade, interpolate towards the selected skin tone along the lower edge.
function crop(t,base,shade,skin,fade){
  const n=t.detail(56,32,18),rings=t.detail(18,12,8)
  const g=loft(Array.from({length:rings},(_,i)=>[i,1]),n)
  const p=g.attributes.position,colors=[]
  for(let i=0;i<p.count;i++){
    const a=(i%n/n-.5)*2*PI,b=Math.abs(a),row=Math.floor(i/n)
    const line=.37-.024*smoothstep(b,0,.74)-.363*smoothstep(b,.76,1.223)
      -.45*smoothstep(b,1.62,2.52)
    const u=Math.max(0,(row-1)/(rings-2))
    const lat=lerp(Math.asin((line-.044)/.56),1.555,u)
    const r=row===0?.58:cos(lat)
    const y=.044+.56*sin(lat)
    p.setXYZ(i,.538*r*sin(a),row===0?.015:y,.545*r*cos(a)-.029)
    const k=fade?smoothstep(y,line-.03,.274+.15*cos(a)):.83
    const c=new T.Color(skin).lerp(new T.Color(fade?shade:base),k)
    colors.push(...c.multiplyScalar(.97+.035*sin(73*i)+.034*cos(i*47)).toArray())
  }
  g.computeVertexNormals()
  closed(g,n)
  colors.push(...colors.slice(0,n*3),...colors.slice(-n*3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  // A head fit lays the crop flat on the scalp instead of keeping its offset.
  const fit=t.headFit
  if(fit)t.headFit=(x,y,z)=>fit(x,y,z,'scalp')
  t.put(head,g)
  t.headFit=fit
}

// All paths are in head space. The shade across each cross section and
// the tapered highlight along it are baked into the shared skinned mesh.
export function masterHair(t,id,shade,base,tip,skin,helmet,studio){
  const root=new T.Color(shade),light=new T.Color(tip),mid=new T.Color(base).lerp(light,.14)
  const deep=mid.clone().lerp(root,.55),bright=mid.clone().lerp(light,.52)
  const {detail,lod}=t
  const close=studio&&!lod,locks=[],probes=[]
  function lock(color,path,widths,depth=1,axis=[0,0,1],steps=9,segments=9,blend=null){
    if(close){
      path.forEach(([x,y,z],j)=>probes.push({x,y,z,r:widths[j],path}))
    }
    locks.push({color,path,widths,depth,axis,steps,segments,blend})
  }
  layout(t,id,skin,helmet,close,lock,{root,mid,deep,bright,light,base,shade})
  for(const {color,path,widths,depth,axis,steps,segments,blend} of locks){
    const n=close?segments*2:detail(segments-1,5,4)
    const k=close?steps*2:detail(Math.round(steps*.88),Math.round(steps*.52),steps===1?1:Math.max(2,Math.round(steps*.28)))
    const g=closed(sweep(path,widths,n,depth,k,axis),n)
    const {position:p,normal}=g.attributes,colors=[]
    const c=new T.Color()
    for(let i=0;i<p.count;i++){
      const u=(i%n)/n,r=Math.floor(i/n),v=r<=k?r/k:r===k+1?0:1
      const y=p.getY(i),x=p.getX(i),z=p.getZ(i)
      const outward=normal.getX(i)*x+normal.getZ(i)*(z+.06)+normal.getY(i)*Math.max(0,y)
      const sheen=smoothstep(outward,.14,.61)*sin(PI*v)**2
      const strand=lod||steps===1?1:1+.09*sin(u*6*PI+v)+.063*cos(u*10*PI-v)
      let ao=1
      if(close){
        // Soft contact shading where a neighbouring lock rises above this one.
        for(const q of probes){
          const dy=q.y-y
          if(Math.abs(dy)>.32||q.path===path)continue
          const dx=q.x-x,dz=q.z-z,r2=q.r*q.r
          const d2=dx*dx+dy*dy+dz*dz
          if(d2>5*r2)continue
          const side=dx*normal.getX(i)+dy*normal.getY(i)+dz*normal.getZ(i)
          ao*=1-.42*smoothstep(side,-.034,.095)*(1-d2/(5*r2))
        }
      }
      const glow=.51+.74*smoothstep(outward,-.12,.57)
      c.copy(color).lerp(light,steps===1?0:.41*sheen).multiplyScalar(strand*glow*(.72+.28*sin(PI*v))*Math.max(.41,ao))
      colors.push(...c.toArray())
    }
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    if(helmet)g.scale(.94,.94,.9)
    t.put(head,g,null,0,0,0,null,blend)
  }
}

function layout(t,id,skin,helmet,close,lock,palette){
  const {root,mid,deep,bright,light,base,shade}=palette
  const {lite}=t
  if(id<=2){
    crop(t,base,shade,skin,id===2)
    if(id===1)return
    for(let i=-4;i<=4;i++){
      const a=i*.49,x=sin(a),z=-cos(a)
      lock(i%2?mid:deep,[[x*.1,.49,z*.13],[x*.29-.07,.545,z*.33],[x*.411+.048,.435,z*.487],[x*.391+.134,.302,z*.497]],
        [.075,.124,.105,.012],.85,[x,0,z],7,8)
    }
    for(let i=0;i<4;i++){
      const z=.4-i*.174,h=.477+i*.033
      lock(i===0?bright:mid,[[.36,h-.115,z-.09],[.236,h+.118,z-.065],[.025,h+.066,z+.048],
        [-.219,h-.033,z+.049],[-.387,h+.005,z-.03],[-.452,h+.084,z-.112]],
        [.044,.114,.113,.088,.053,.006],.91,[0,0,1],12,11)
    }
    lock(mid,[[.43,.283,.212],[.367,.507,.259],[.245,.654,.22],[.093,.743,.144]],
      [.058,.114,.082,.007])
    return
  }

  // Underlayers sit behind the forehead and fill the part between locks.
  const curl=id===5||id===13
  t.ball(head,root,0,.006,-.185,.51,.462,.44,null,close?28:12,close?16:8)
  t.ball(head,deep,0,.312,-.103,.533,.334,.481,null,close?28:12,close?16:8)
  function temples(end){
    for(const s of sides)lock(deep,mirror(s,[[.302,.416,.285],[.452,.266,.299],[.504,.061,.197],[end<-.3?.398:.48,end,end<-.3?.336:.174]]),
      [.108,.14,.077,.009],.85,[s,0,.44],8,8)
  }
  function part(side=0,flick=true){
    for(const s of sides){
      const major=side*s<0,w=side*s>0?.78:1
      const x=s*side
      lock(major?bright:mid,mirror(s,[[x,.538,.06],[x+.052,.624,.225],[x+.119*w,.566,.374],[x+.236*w,.456,.441],
        [.373,.31,.405],[.495,.225,.308],[.589,.182,.135]]),
        [.058,.091,.121,.141,.132,.09,.009],.88,[0,0,1],12,11)
      if(flick)lock(major?light:bright,mirror(s,[[x+.008,.597,.188],[x+.07,.628,.326],[x+.166*w,.527,.466],
        [.321,.309,.521],[.498,.217,.394],[.646,.305,.223]]),
        [.022,.046,.075,.096,.064,.008],.68,[0,0,1],12,10)
    }
  }
  if(id===3||id===4||id===11){
    temples(id===11?-.456:-.092)
    for(let i=-4;i<=4;i++){
      const s=i<0?-1:1,a=i*.367,x=sin(a),z=-cos(a),d=Math.abs(i)/4
      const bias=id===3?.123:0
      lock(i%2?mid:deep,[[bias,.52,.26-d*.1],[x*.254+bias*.45,.579,-.066+z*.142],
        [.535*x,.31,z*.481-.133],[.498*x,-.025+.18*d,z*.533-.127],[.253*x,-.469+.429*d*d,z*.341-.103]],
        [.064,.144,.16,.151,.015],.86,[x,0,z],11,9)
      if(i&&(!lite||i%2===0)&&id!==11){
        lock(i%2?deep:mid,[[x*.24,.556,-.184],[x*.421+s*.084,.369,z*.488-.228],
          [x*.443+s*.137,.107,z*.504-.261],[x*.356,-.144+.116*d,z*.477-.169],[x*.294,-.443+.244*d,z*.348-.155]],
          [.054,.124,.139,.118,.012],.72,[x,0,z],9,8)
      }
    }
    if(!lite)for(const s of sides){
      lock(mid,mirror(s,[[.137,.501,.243],[.338,.411,.326],[.489,.352,.225],[.545,.282,.075],[.557,.21,-.063],[.487,.119,-.261]]),
        [.078,.136,.13,.137,.108,.009],.85,[s,0,.2],10,8)
    }
    if(id===4)part()
    else{
      lock(mid,[[.14,.406,.198],[.053,.611,.307],[-.131,.604,.368],[-.336,.442,.373],[-.57,.351,.206],[-.625,.416,.094]],
        [.071,.152,.151,.139,.077,.008],.97,[0,0,1],13,11)
      lock(bright,[[.113,.527,.024],[.093,.636,.235],[.044,.567,.424],[-.068,.53,.534],[-.244,.31,.49],[-.467,.284,.391],[-.571,.366,.254]],
        [.036,.076,.089,.116,.124,.087,.007],.86,[0,0,1],13,12)
      lock(light,[[.03,.568,.481],[-.135,.347,.619],[-.32,.24,.553],[-.492,.309,.443]],
        [.009,.059,.057,.006],.62,[0,0,1],10,8)
      lock(mid,[[.078,.561,.156],[.22,.553,.317],[.313,.471,.381],[.444,.366,.322],[.534,.185,.223],[.553,.095,.142]],
        [.058,.092,.115,.125,.084,.009],.83,[0,0,1],11,10)
    }
    if(id===11){
      const f=helmet?.72:1
      t.ball(head,'#ffbb52',0,.661*f,-.425*f,.254,.143,.184,[.7,0,0],16,10)
      for(let i=-2;i<=2;i++){
        if(lite&&Math.abs(i)===2)continue
        const x=i*.11,h=.91-.022*i*i
        const path=[[0,.572,-.371],[x*.46,h-.079,-.574],[x*.94,h,-.79],[x+.034,.589,-1.008],
          [x*.91-.038,.228+.058*i,-1.109+.027*i*i],[x*1.1,-.121+.041*i*i+.04*i,-1.054+.039*i*i],[x*1.32+.064,-.409+.049*i*i+.031*i,-.847+.02*i*i]]
        lock(i===-1?bright:i%2?deep:mid,path.map(([x,y,z])=>[x,f*y,f*z]),
          [.084,.119,.133,.139,.137,.088,.011],.89,[0,0,-1],15,9)
      }
    }
    return
  }

  if(curl){
    const puff=id===13,scale=puff?1.18:1
    // Stagger the arcs of adjacent tiers so the tips overlap like shingles.
    for(let tier=0;tier<3;tier++){
      const count=(lite?[4,6,6]:[7,9,8])[tier]
      for(let i=0;i<count;i++){
        const a=(i-(count-1)*.5)*(lite?[.75,.725,.83]:[.42,.485,.605])[tier]
        const dir=i%3===0?-1:1
        const h=[-.244,.028,.281][tier]+.086*sin(4*i+tier)+.057*Math.abs(a)
        const r=[.483,.557,.515][tier]*scale+.037*cos(i*5+tier)
        const point=(d,y,w)=>[w*sin(a+d*dir),y+h,-.109-w*cos(a+d*dir)]
        const path=[point(-.335,.165,r*.695),point(-.183,.108,r*.942),point(-.078,-.023,r*1.086),
          point(.166,-.084,r*1.122),point(.339,puff?.016:.043,r*1.117),point(.345,.146,r*1.079)]
        const size=(puff?.18:.138)*(tier===0?.84:1)
        lock(i%3?mid:deep,path,[.074,size*.94,size,size*.84,size*.48,puff?.026:.009],1,[sin(a),0,-cos(a)],9,8)
      }
    }
    for(let i=0;i<3;i++){
      const z=.181-i*.234,y=(puff?.692:.62)-.038*i
      lock(i%2?deep:mid,mirror(i%2?-1:1,[[.337,y-.175,z],[.148,y+.028,z+.052],[-.065,y+.018,z],[-.253,y-.036,z],[-.371,y+.085,z-.026]]),
        [.069,.174,.181,.132,.009],1,[0,0,1],9,8)
    }
    for(const s of sides){
      lock(mid,mirror(s,[[.21,.459,.184],[.372,.474,.316],[.543,.278,.302],[.612,.228,.234],[.699,.317,.143]]),
        [.075,.145,.127,.081,.007],.85,[0,0,1],9,8)
    }
    lock(bright,[[.328,.397,.219],[.231,.579,.339],[.051,.585,.436],[-.128,.357,.516],[-.352,.335,.449],[-.51,.482,.342]],
      [.061,.127,.133,.147,.109,.009],.91,[0,0,1],12,10)
    if(!lite)lock(light,[[.09,.545,.494],[-.089,.339,.623],[-.26,.263,.562],[-.397,.391,.484]],
      [.026,.096,.072,.005],.81,[0,0,1],9,8)
    return
  }

  if(id===6||id===14){
    const long=id===14
    const cord=(path,color,band=0)=>{
      const r=long?.071:.065
      const radii=path.map((_,j)=>j===0?.049:j===path.length-1?.019:r)
      lock(color,path,radii,1,[0,0,1],long?11:9,8,long?drape:null)
      if(!band)return
      const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)))
      const p=curve.getPoint(band),d=curve.getTangent(band)
      const ends=[-.052,.052].map(k=>p.clone().addScaledVector(d,k).toArray())
      lock(new T.Color(band>.8?'#ffe5bd':'#ffbf5e'),ends,[.083,.083],1,[0,0,1],1,10,drape)
    }
    const count=lite?5:long?10:14
    for(let i=0;i<count;i++){
      const a=(i/(count-1)-.5)*3.29,x=sin(a),z=-cos(a)
      const h=.08*sin(7.1*i),r=.543+.034*cos(4.3*i)
      const path=[[x*.272,.412,z*.27],[x*.46,.249,z*.48-.106],
        [x*r,.014,z*r-.131],[x*(r-.024),-.245+h,z*.527-.156],
        [x*.483,-.48+h+.194*x*x,z*.523-.147]]
      if(long)path.splice(4,1,[x*.617,-.569,z*.564-.158],[x*.723,-.945+h,z*.558-.249])
      cord(path,i%2?deep:mid,long&&i%4===2?.763:0)
    }
    for(let i=-5;i<=5;i++){
      const a=i*(long?.335:.406),x=sin(a),z=-cos(a),d=Math.abs(i)/5
      if(lite&&long&&Math.abs(i)===4)continue
      const h=.047*sin(i*1.95)
      const path=[[x*.043,.574,.046],[x*.25-.05,.645+h,z*.297],[x*.478,.473+h,z*.49-.097],
        [x*.61,.238+h,z*.604-.126],[x*.627,-.09+h+.256*d,z*.625-.156]]
      if(long)path.push([x*.601,-.19,z*.622-.167],[x*.68,-.54,z*.604-.195],[x*.757,-.939+h,z*.58-.282])
      cord(path,i%3?mid:bright,long&&i%3===0?.714+.046*i:long&&i===-4?.21:0)
    }
    for(const s of sides){
      if(long){
        cord(mirror(s,[[.005,.526,.272],[.125,.588,.314],[.324,.453,.36],[.464,.212,.317],
          [.457,-.094,.274],[.44,-.531,.297],[.482,-.976,.487]]),s<0?bright:mid,s<0?.816:.763)
        cord(mirror(s,[[.031,.56,.231],[.217,.566,.284],[.418,.41,.278],[.511,.24,.154],[.564,.147,-.082],
          [.607,-.157,-.335],[.644,-.586,-.295],[.767,-.982,-.219]]),mid,s<0?.305:.84)
      }else{
        for(let j=0;j<3;j++)cord(mirror(s,[[.025,.539,.116],[.054+j*.067,.642,.283-j*.092],
          [.156+j*.119,.543,.464-j*.071],[.246+j*.119,.377,.539-j*.119],
          [.217+j*.136,.224-j*.113+.036*s,.539-j*.122]]),j===0&&s<0?light:j===1?deep:mid)
      }
    }
    return
  }

  const bob=id===7||id===8,straight=id===10,wavy=id===12
  const count=lite?4:wavy?5:6
  for(let i=-count;i<=count;i++){
    const a=i/count*1.526,x=sin(a),z=-cos(a),d=Math.abs(i/count)
    const h=.026*cos(i*2.21)
    const width=lite?.216:wavy?.18:.16
    const path=[[x*.022,.567,.132],[x*.269,.563+h*.56,z*.336+.03*d],
      [x*.485,.324,z*.503+.105*d-.056*(1-d)],[x*.545,.014,z*.53-.124]]
    let widths=[.074,width*.86,width,width]
    if(bob){
      path.push([x*.609,-.24,z*.543-.18],[x*.57,-.422+h,z*.47-.154],[x*.357,-.483+.152*d*d,z*.309-.14])
      widths.push(width,.117,.018)
    }else if(wavy){
      for(let k=0;k<=8;k++){
        const angle=k*PI/2+i*.57
        const r=.59+.036*cos(angle)+.08*k/8,swirl=.129*sin(angle)
        path.push([r*x+swirl*z,-.134-k*.117+h,z*r-swirl*x-.169-.087*k/8])
        widths.push(k===8?.012:k===7?.076:width*.84)
      }
    }else{
      const length=straight?1.13:.865
      path.push([x*.537+.043*sin(i),-.296,z*.529-.157],[x*.581-.055*sin(i),-.576,z*.562-.167],
        [x*.599,-length+.102,z*.546-.246],[x*(straight?.569:.526)+.052*sin(i*4),-length+h,z*.517-.207])
      widths.push(width,width*.96,.115,straight?.068:.009)
    }
    lock(i%3?mid:deep,path,widths,.77,[x,0,z],wavy?16:13,wavy?8:9,bob?null:drape)
  }
  if(id===7||straight){
    // Flat fringe on the bob, feathered asymmetric points on the long cut.
    for(let i=-3;i<=3;i++){
      const x=i*.112,h=straight?.052+.047*Math.abs(i)+.049*sin(i*2):.235-.018*Math.abs(i)
      lock(i%3===-1?bright:mid,[[x*.17,.543,.127],[x*.59,.576,.354],[x*.91,.411,.496-x*x],
        [x,.26,.528-x*x],[x+(straight?.068:.003),h,.521-x*x]],
        [.037,.092,.094,.084,straight?.009:.069],.72,[0,0,1],10,9)
    }
    for(const s of sides){
      lock(mid,mirror(s,[[.044,.572,.128],[.263,.558,.235],[.396,.416,.284],[.46,.188,.259],[.455,-.182,.237],
        [.452,straight?-.497:-.362,.255],[straight?.391:.368,straight?-.797:-.476,.392]]),
        [.059,.12,.138,.085,.062,.056,.007],.82,[s,0,.47],12,9,drape)
    }
  }else{
    part(id===8?.087:id===12?.06:0,id!==8)
    for(const s of sides){
      if(wavy){
        for(let j=0;j<(lite?1:2);j++){
          const path=[[.112,.51,.229],[.391,.392,.292],[.526,.114,.224],[.612,.069,-.026],
            [.608,-.168,-.114],[.772,-.318,.078],[.716,-.482,.195],[.532,-.611,.273],
            [.523,-.73,.392],[.674,-.848,.442],[.671,-.976,.434],[.565,-1.016,.398],[.539,-.963,.388]]
          lock(j?mid:bright,mirror(s,path.map(([x,y,z],k)=>[x+j*.123,y+.06*j+.029*s*sin(k),z-j*.276])),
            [.062,.129,.094,.09,.084,.104,.106,.104,.091,.073,.055,.029,.006],.94,[s,0,.62],21,8,drape)
        }
      }else{
        const path=[[.082,.566,.151],[.333,.421,.281],[.511,.164,.211],[.602,.018,-.077],
          [.662,-.193,-.106],[.588,-.415,-.052],[.427,-.449,.053]]
        if(!bob)path.splice(4,3,[.574,-.207,-.019],[.532,-.495,.039],[.507,-.74,.238],[.304,-.819,.354])
        lock(bright,mirror(s,path),bob?[.06,.114,.099,.092,.084,.069,.006]:[.068,.11,.101,.087,.122,.132,.101,.007],
          .84,[s,0,.59],14,10,drape)
      }
    }
  }
}
