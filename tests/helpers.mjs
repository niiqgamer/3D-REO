import {catalog,attackRoll,attackElement} from '../src/catalog.js'
import {elementalDamage} from '../src/elements.js'
import {dice} from '../src/game.js'
// Every roll lands mid-range: basic attacks hit, nothing crits or overloads, MATK uses its midpoint.
export const steady=()=>.5
dice.roll=steady
// Damage one attack deals to an enemy under the steady roll, element included.
export function blow(p,m,skill=0,db=catalog){
  const r=attackRoll(p,db.monsters[m.type],skill,db,steady)
  return r.text?0:elementalDamage(r.base,attackElement(p,skill,db),m.element)
}
