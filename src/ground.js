import {dist,clear} from './world.js'
import {lootScale} from './field.js'

export const privateSeconds=30,dropSeconds=45,pickupRange=1.8
export const inReach=(p,drop)=>dist(p,drop)<=pickupRange&&clear(p,drop)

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
      if(count)items.push({item:row.item,count})
    }
    if(!items.length)return
    // More than 90% necessarily wins. Otherwise use the largest share.
    // Map insertion order gives equal damage to the first contributor.
    let owner=null,best=0
    for(const [id,total] of m.contributors){
      if(total>best){owner=id;best=total}
    }
    const id=++serial
    piles.set(id,{id,x:m.x,z:m.z,items,owner,born:time,stamp:clock()})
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
  function nearest(p){
    let range=8,result=null
    for(const d of piles.values()){
      const distance=dist(p,d)
      if(distance<=range&&age(d)>=.45&&available(d,p)){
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
