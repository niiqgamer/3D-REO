// Physics-based primary stats. Formulas follow docs/physics_based_stats_system_design_document.md
// (sections 9 and 10) and docs/build-simulator.html. Shared by the server simulation and the client.
export const statKeys=['mass','speed','hardness','energy','resonance','chaos']
export const statInfo={
  mass:{short:'M',name:'Mass',th:'มวล',tip:'ATK ตีใกล้ · DEF % · ดาเมจคริ'},
  speed:{short:'S',name:'Speed',th:'ความเร็ว',tip:'ASPD (คู่กับ Resonance) · Flee · อัตราคริ · ATK ตีไกล'},
  hardness:{short:'H',name:'Hardness',th:'ความแข็ง',tip:'Max HP · เจาะ DEF · ดาเมจคริ'},
  energy:{short:'E',name:'Energy',th:'พลังงาน',tip:'MATK · Max SP · SP Regen · เจาะ MDEF'},
  resonance:{short:'R',name:'Resonance',th:'สั่นพ้อง',tip:'Hit · ASPD (คู่กับ Speed) · MDEF % · ATK ตีไกล'},
  chaos:{short:'C',name:'Chaos',th:'โกลาหล',tip:'MATK Max · Overload · หลบ/แม่นยำสมบูรณ์'}
}
export const statCap=99
export const startPoints=50
export const baseStats=()=>Object.fromEntries(statKeys.map(k=>[k,1]))
// iRO cost of raising a stat from x to x+1 (1-98 while the cap is 99).
export const raiseCost=x=>Math.floor((x-1)/10)+2
const total=[0,0]
for(let x=2;x<=statCap;x++)total[x]=total[x-1]+raiseCost(x-1)
export const statCost=x=>total[Math.max(1,Math.min(statCap,x))]
// 50 points at Lv. 1, then Lv. X -> X+1 gives floor(X / 5) + 6.
export function statPoints(lv){
  let t=startPoints
  for(let x=1;x<lv;x++)t+=Math.floor(x/5)+6
  return t
}
export const spentPoints=s=>statKeys.reduce((a,k)=>a+statCost(s?.[k]??1),0)
export const freePoints=p=>statPoints(p.lv)-spentPoints(p.stats)
// Keep only valid stats; a build that costs more than the level allows starts over.
export function cleanStats(raw,lv){
  const s=baseStats()
  for(const k of statKeys){
    const v=raw?.[k]
    if(Number.isInteger(v))s[k]=Math.max(1,Math.min(statCap,v))
  }
  return spentPoints(s)>statPoints(lv)?baseStats():s
}

const pct=(x,cap,k)=>cap*x/(x+k)
// Sub-stats from the primary stats and level only. Flat DEF/MDEF and delay come from gear.
export function derive(p){
  const s=p.stats??baseStats()
  const M=s.mass,S=s.speed,H=s.hardness,E=s.energy,R=s.resonance,C=s.chaos,lv=p.lv??1,l1=lv-1
  const matkMin=Math.max(1,E*2+R*1.2-C*.35)
  const matkMax=Math.max(matkMin,E*2.2+C*2.4+R*.6)
  const hpBase=100+12*l1+.12*l1*l1,spBase=60+4*l1+.04*l1*l1
  const sp=spBase*(1+E/100)+E*2
  const aspdPct=S*.3+R*.1+Math.sqrt(S*R)*.5
  return {
    melee:M*2.2+H*1.4+M*S*.03,
    ranged:S*2+H*1.8+R*1.2,
    matkMin,matkMax,matk:(matkMin+matkMax)/2,
    hp:Math.round(hpBase*(1+H/100)+H*5),
    sp:Math.round(sp),
    regen:Math.max(.2,1+sp*.01-H*.01),
    defPct:pct(M,70,180),
    mdefPct:pct(R,70,180),
    aspdPct,aspd:Math.min(3,1+aspdPct/100),
    flee:Math.max(0,lv+S*1.5+R*.5-M*.3),
    hit:lv+R*1.5+S*.5,
    dodge:Math.max(0,pct(C,30,200)-E*.02),
    sure:pct(C*.7+R*.3,30,200),
    critRate:pct(S*.6+H*.4,60,150),
    critMult:1.4+H*.005+M*.003,
    overRate:pct(C*.7+E*.3,60,150),
    overMult:1.3+C/(C+100)*.6+E*.002,
    pen:Math.min(30,(H*.8+R*.2)*.3),
    mpen:Math.min(30,(E*.6+R*.4)*.3)
  }
}
export const maxHP=p=>derive(p).hp
export const maxSP=p=>derive(p).sp

// Provisional monster combat stats from level (section 10.3: monster values wait for their own design).
export function monsterStats(spec){
  const L=spec.level??1
  return {flee:2+L*2,hit:5+L*3,defPct:Math.min(50,L*1.5),def:L*2,mdefPct:Math.min(50,L*1.5),mdef:L*2,dodge:spec.elite?5:0}
}

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const hitChance=(hit,flee)=>clamp(80+hit-flee,5,100)
// Order: penetration -> DEF % -> DEF + -> critical/Overload. The element multiplier is applied last by the caller.
// A critical or Overload basic attack ignores all DEF; a skill ignores flat DEF and half the DEF %.
export function mitigate(base,{defPct,def,pen,burst,mult,skill}){
  const percent=defPct*(1-pen/100)*(burst?(skill?.5:0):1)
  const flat=burst?0:def
  return Math.max(1,base*(1-percent/100)-flat)*(burst?mult:1)
}
