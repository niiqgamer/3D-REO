import {elements} from './elements.js'
import {droidArt} from './droid-art.js'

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
// AI-Droid batteries 20–24 are rendered PNGs (tools/battery-art). Droid ores stay vector art.
const cellArt=['nano-ion-cell','graphene-pulse-pack','quantum-flux-capsule','fusion-prism-core','singularity-heart']
export function gearArt(id){
  if(id>=20&&id<25)return `<img class="gear-art" src="./public/item-${cellArt[id-20]}.png" alt="" draggable="false">`
  if(id>=20)return droidArt(id)
  if(id>=17)return fieldArt(id-17)
  return `<img class="gear-art" src="./public/item-${itemArt[id]}.png" alt="" draggable="false">`
}

export const tabletHands=['L','R'].map(side=>
  '<canvas class="grip" data-hand="'+side+'" width="496" height="720" aria-hidden="true"></canvas>'
).join('')
