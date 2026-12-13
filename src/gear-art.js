import {elements} from './elements.js'

export function elementTag(key){
  const e=elements[key]
  return e?`<span class="elementTag" style="--element:${e.color}">${e.name}</span>`:''
}

// Indexed by catalog item ID so item names can change without changing asset paths.
const itemArt=[
  'orbit-shell',
  'halo-relay',
  'echo-visor',
  'thermal-collar',
  'pioneer-vest',
  'pulse-reader',
  'prism-cell',
  'drift-cargo',
  'trek-boots',
  'link-gloves',
  'field-band',
  'aether-ring',
  'rare-earth-stone',
  'elite-core',
  'shard-knife',
  'dusk-saber',
  'orbit-guard'
]

// Center the visible bounds of each sprite within its 512px atlas cell.
const fieldPositions=['1.25% 2%','49.75% 2%','98.2% 2%','.75% 99.4%','49.25% 98.65%','99.65% 97.7%']
export function fieldArt(index){
  return `<span class="fieldIcon gear-art" style="background-position:${fieldPositions[index]}"></span>`
}
export function skillArt(id){
  if(id>=3)return fieldArt(id)
  const name=['star-punch','nova-pulse','regen'][id]
  return `<img class="tablet-icon" src="public/tablet-${name}.png" alt="" draggable="false">`
}
export function gearArt(id){
  if(id>=17)return fieldArt(id-17)
  return `<img class="gear-art" src="./public/item-${itemArt[id]}.png" alt="" draggable="false">`
}

export function glove(side){
  const id=side?'r':'l'
  return `<svg viewBox="0 0 250 480" style="overflow:visible" class="grip ${side?'east':'west'}" aria-hidden="true">
   <defs>
   <linearGradient id="sleeve${id}" x1="0" x2="1" y1="0" y2=".4"><stop stop-color="#b8a4bd"/><stop offset=".54" stop-color="#f0ded1"/><stop offset="1" stop-color="#a799aa"/></linearGradient>
   <radialGradient id="finger${id}" cx=".35" cy=".12" r=".98"><stop stop-color="#9d84af"/><stop offset=".52" stop-color="#675577"/><stop offset="1" stop-color="#342942"/></radialGradient>
   <linearGradient id="strap${id}"><stop stop-color="#bf7440"/><stop offset=".47" stop-color="#ffd070"/><stop offset="1" stop-color="#bc7046"/></linearGradient>
   </defs>
   <path fill="url(#finger${id})" d="M28 310C81 197 103 170 141 148Q147 98 170 78Q183 67 198 81Q217 97 205 119C171 180 183 221 140 249L89 347Z"/>
   <path fill="url(#finger${id})" d="M70 262C91 191 122 164 155 144Q174 119 183 114C202 100 220 104 226 124C234 154 207 191 176 222L126 297Z"/>
   <path fill="none" stroke="#bba7cc" stroke-opacity=".45" stroke-width="2" d="M181 140Q211 139 220 156"/>
   <g transform="rotate(32 102 252)">
   <rect x="28" y="223" width="151" height="69" rx="24" fill="url(#strap${id})"/>
   <rect x="28" y="236" width="104" height="48" rx="17" fill="#594663"/>
   <rect x="43" y="246" width="68" height="13" rx="6" fill="#8fefef"/>
   <rect x="4" y="274" width="196" height="1450" rx="56" fill="url(#sleeve${id})"/>
   <rect x="8" y="271" width="189" height="48" rx="20" fill="url(#sleeve${id})" stroke="#997e86" stroke-width="2"/>
   <rect x="8" y="357" width="189" height="94" rx="21" fill="url(#finger${id})"/>
   </g>
  </svg>`
}
