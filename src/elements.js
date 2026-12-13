// Stable keys shared by the catalog, simulation, particle renderer and HUD.
export const elements={
  neutral:{name:'ไร้ธาตุ',color:'#e0e6ff'},
  fire:{name:'ไฟ',color:'#ff5738'},
  water:{name:'น้ำ',color:'#25c4ff'},
  wind:{name:'ลม',color:'#38e8a5'},
  earth:{name:'ดิน',color:'#ffb338'},
  spirit:{name:'วิญญาณ',color:'#f082f5'},
  dark:{name:'มืด',color:'#8355ed'},
  holy:{name:'ศักดิ์สิทธิ์',color:'#fff275'}
}

// Rows attack, columns defend. Unlisted pairs, including the diagonal, deal 100%.
const factors={
  wind:{water:2,earth:.5},
  water:{fire:2,wind:.5},
  fire:{earth:2,water:.5},
  earth:{wind:2,fire:.5},
  spirit:{holy:2,neutral:2,dark:0},
  holy:{spirit:2,dark:2,neutral:0},
  dark:{holy:2,neutral:2,spirit:0},
  neutral:{dark:2,spirit:2,holy:0}
}
export const elementScale=(attack,defense)=>factors[attack]?.[defense]??1
export function elementalDamage(base,attack,defense){
  const scale=elementScale(attack,defense)
  return scale===0?0:Math.max(1,Math.round(base*scale))
}
