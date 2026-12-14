import * as T from 'three'
import {wig} from './wigs.js'
import {firstMasterCut,firstWigCut,sculptCut} from './cuts.js'
import {masterHair} from './master-hair.js'
import {sides} from './explorer-rig.js'
import {cyan as blue} from './tailor.js'

const cream='#f1e5d7',navy='#51465d',lightMetal='#bbb0bc'

export function hair(t,[shade,base,tip],gold,has,haircut,skin,studio){
  const {module,ball,band,tuft,patch,put}=t,b='head'
  module(haircut?'Hair_'+haircut:'Hair_Explorer_Purple_01',1)
  if(haircut>=firstWigCut)wig(t,haircut-firstWigCut,shade,base,tip,has(0),studio)
  else if(haircut>=firstMasterCut)masterHair(t,haircut-firstMasterCut+1,shade,base,tip,skin,has(0),studio)
  else{
    ball(b,shade,0,.042,-.204,.581,.532,.486,null,22,14)
    ball(b,base,0,.312,-.112,.598,.384,.565,null,20,12)
    if(haircut)sculptCut(t,haircut,shade,base,tip,has(0))
  }
  if(!haircut){
    const lock=(c,points,r,d=1)=>tuft(b,c,points,r,d,11,10)
    const violet='#795391',mid=base==='#6e4a85'?violet:base
    // Nape, low overlapping locks and the swept upper layer.
    for(let i=-2;i<=2;i++){
      const a=i*.55,x=Math.sin(a),z=-Math.cos(a),dy=.042*i*i
      lock(i%2?base:shade,[[x*.33,.412,z*.36-.16],[x*.5,.228,z*.5-.138],
        [x*.536-.054,.002+dy*.45,z*.553-.104],[x*.48-.035,-.26+dy,z*.489-.119],
        [x*.44,-.315+dy,z*.425-.139]],[.078,.182,.183,.112,.027],1.06)
    }
    for(let i=-2;i<=2;i++){
      const a=i*.595,x=Math.sin(a),z=-Math.cos(a)
      lock(i===-1||i===2?mid:base,[[-.16+x*.221,.582,z*.208-.119],[x*.344-.099,.499,z*.403-.16],
        [x*.544+.018,.331,z*.548-.136],[x*.6+.069,.216,z*.57-.131],[x*.637+.108,.144+i*.058,z*.53-.12]],
        [.076,.181,.202,.141,.035],1.07)
    }
    for(const s of sides){
      lock(shade,[[s*.315,.381,.192],[s*.467,.221,.237],[s*.497,.04,.192],[s*.462,-.088,.164]],
        [.063,.118,.087,.019],1.18)
      lock(base,[[.297*s,.482,.146],[.48*s,.394,.185],[.585*s,.197,.102],[.701*s,.126,.004],[.765*s,.18,-.071]],
        [.091,.175,.147,.085,.023],1.14)
    }
    lock(base,[[.435,.255,.225],[.409,.561,.206],[.19,.675,.19],[-.047,.786,.205],[-.103,.899,.176]],
      [.079,.137,.142,.1,.048],1.47)
    lock(mid,[[-.432,.383,-.21],[-.228,.551,-.389],[.095,.61,-.326],[.308,.642,-.276],[.388,.701,-.221]],
      [.09,.18,.17,.129,.032],1.26)
    lock(base,[[.247,.452,.273],[.001,.569,.264],[-.32,.496,.246],[-.541,.563,.173],[-.578,.689,.095]],
      [.063,.211,.202,.112,.027],1.24)
    lock(shade,[[.327,.465,.282],[.003,.363,.38],[-.259,.287,.361],[-.474,.119,.22],[-.652,.079,.153]],
      [.073,.158,.145,.1,.024])
    lock(base,[[.398,.238,.332],[.306,.528,.424],[.037,.51,.473],[-.301,.432,.448],[-.502,.49,.321],[-.539,.628,.249]],
      [.04,.156,.177,.159,.109,.024],1.07)
    lock(tip,[[.348,.39,.375],[.246,.549,.506],[.012,.423,.592],[-.197,.298,.559],[-.361,.302,.467],[-.451,.38,.408]],
      [.034,.088,.114,.096,.063,.018])
  }
  module('Ear_Communicator',2)
  patch(b,lightMetal,-.599,-.126,.065,.111,.121,.274,.052,[0,.32,0])
  patch(b,blue,-.648,-.122,.082,.034,.048,.172,.016,[0,.32,0])
  patch(b,blue,-.534,.042,.112,.061,.052,.184,.023,[.236,-.26,0])
  if(has(0)){
    module('helmet')
    band(b,cream,[[-.562,.44,.514],[-.526,.67,.72],[-.4,.721,.756],[-.381,.61,.62]],1,24)
    patch(b,navy,0,-.464,.729,.39,.159,.081,.03)
    patch(b,blue,0,-.446,.771,.27,.052,.022,.009)
    for(const s of sides){
      ball(b,gold,.741*s,.024,0,.144,.302,.284)
      ball(b,navy,.82*s,.027,0,.114,.243,.245)
      ball(b,cream,.87*s,.028,0,.098,.184,.183)
    }
  }
  if(has(1)){
    module('overhead')
    put(b,new T.TorusGeometry(.436,.03,5,22),gold,0,1.144,0,[1.57,0,.16])
    patch(b,blue,0,1.144,.443,.119,.119,.048,.019,[0,0,.785])
  }
  if(has(2)){
    module('visor')
    tuft(b,blue,[[-.526,.096,.187],[-.389,.099,.473],[0,.106,.574],[.389,.099,.473],[.526,.096,.187]],[.026,.016,.019,.016,.026])
    for(const s of sides)patch(b,lightMetal,s*.512,.047,.219,.091,.153,.223,.041,[.08,.184*s,0])
  }
}
