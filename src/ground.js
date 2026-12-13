import {dist,clear,allowed} from './world.js'
import {lootScale} from './field.js'

export const privateSeconds=30,dropSeconds=45,pickupRange=1.05
export const inReach=(p,drop)=>dist(p,drop)<=pickupRange&&clear(p,drop)

// Rotate blocked offsets back onto the same side of the river or obstacle.
function scatter(m,total,placed){
  if(total===1)return {x:m.x,z:m.z}
  const start=placed.length*Math.PI*2/total
  for(const radius of [.85,1.25,.44,.18]){
    for(let i=0;i<24;i++){
      const a=start+Math.PI/12*i
      const spot={x:m.x+Math.cos(a)*radius,z:m.z+Math.sin(a)*radius}
      if(allowed(spot.x,spot.z)&&clear(m,spot)&&placed.every(q=>dist(q,spot)>radius*.66))return spot
    }
  }
  return {x:m.x,z:m.z}
}

// One roll per kill. Only public pile data goes over the wire.
export function groundLoot(db,clock){
  const piles=new Map()
  let serial=0,time=0
  const age=d=>Math.max(time-d.born,(clock()-d.stamp)/1000)
  function drop(m,sky){
    const items=[]
    for(const row of db.drops)if(row.monster===m.type){
      const expected=row.chance*lootScale(db.monsters[m.type],sky)/100
      const count=Math.floor(expected)+Number(Math.random()<expected%1)
      for(let i=0;i<count;i++)items.push(row.item)
    }
    if(!items.length)return
    // More than 90% necessarily wins. Otherwise use the largest share.
    // Map insertion order gives equal damage to the first contributor.
    let owner=null,best=0
    for(const [id,total] of m.contributors){
      if(total>best){owner=id;best=total}
    }
    const stamp=clock(),placed=[]
    for(const item of items){
      const id=++serial,spot=scatter(m,items.length,placed)
      placed.push(spot)
      piles.set(id,{id,...spot,items:[{item,count:1}],owner,born:time,stamp})
    }
  }
  function step(dt){
    time+=dt
    for(const d of piles.values())if(age(d)>=dropSeconds-1e-8)piles.delete(d.id)
  }
  function available(d,p){
    if(!d||p.area||p.dead)return false
    const t=age(d)
    return t<dropSeconds-1e-8&&(d.owner===p.id||t>=privateSeconds-1e-8)
  }
  function nearest(p,minAge=0){
    let range=8,result=null
    for(const d of piles.values()){
      const distance=dist(p,d)
      if(distance<=range&&age(d)>=minAge&&available(d,p)){
        range=distance
        result=d
      }
    }
    return result
  }
  function snapshot(){
    const list=[]
    for(const d of piles.values()){
      const seconds=Math.ceil(dropSeconds-age(d)-1e-8)
      if(seconds>0)list.push({id:d.id,x:d.x,z:d.z,items:d.items,seconds,owner:seconds>dropSeconds-privateSeconds?d.owner:null})
    }
    return list
  }
  return {piles,drop,step,available,nearest,snapshot}
}
