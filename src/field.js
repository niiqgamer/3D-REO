import {catalog} from './catalog.js'
import {cells,ores} from './droid.js'

export {maxSP} from './stats.js'
export const skillXP=lv=>60+24*(lv-1)
export const tonics=[17,18,19]
// Everything counted in p.stock: tonics, AI-Droid batteries and droid ores.
export const stockItems=[...tonics,...cells,...ores]
export const tentColors=['#ffffff','#92dcd7','#c8acf2','#faa9b5','#ffda88','#8aa5ce']
export const recoveryKeys=['hpSkill','hpItem','spSkill','spItem']
export const modes=['ตีปกติอย่างเดียว','ใช้สกิลอย่างเดียว','ตีปกติและใช้สกิล']
export function climate(ms){
  const seconds=Math.floor(ms/1000)%3600
  const night=seconds>=1800
  const weather=['wind','clear','rain','wind','clear','snow'][Math.floor(seconds/300)%6]
  return {night,weather,remaining:1800-seconds%1800}
}
export const favored=(spec,sky)=>!!spec.nocturnal===sky.night
export const attackScale=(spec,sky)=>favored(spec,sky)?1.1:.9
export const lootScale=(spec,sky)=>favored(spec,sky)?1.05:.95

export function candidates(key,db=catalog){
  if(key==='item')return [19]
  if(key==='hpItem')return [17]
  if(key==='spItem')return [18]
  const role=key==='hpSkill'?'hp':key==='spSkill'?'sp':key
  return db.skills.filter(s=>s.role===role).map(s=>s.id)
}
export function autoSettings(raw={},db=catalog){
  const out={mode:[0,1,2].includes(raw.mode)?raw.mode:2,all:raw.all!==false,counter:raw.counter!==false,
    pickup:raw.pickup===true,idle:raw.idle===true,storage:raw.storage===true,targets:[],recovery:{}}
  if(Array.isArray(raw.targets))out.targets=[...new Set(raw.targets.filter(i=>Number.isInteger(i)&&db.monsters[i]))]
  for(const k of ['active','buff','item']){
    const valid=candidates(k,db),row=raw[k]??(k==='active'?[1,5]:[])
    out[k]=Array.from({length:10},(_,i)=>valid.includes(row[i])?row[i]:null)
  }
  for(const k of recoveryKeys){
    const r=raw.recovery?.[k],valid=candidates(k,db)
    const at=Number.isInteger(r?.at)?Math.max(1,Math.min(100,r.at)):k.endsWith('Skill')?50:25
    out.recovery[k]={id:r===undefined&&k.endsWith('Skill')?valid[0]:valid.includes(r?.id)?r.id:null,at}
  }
  return out
}
export function nextSlot(p,key,ready){
  const row=p.config[key]
  for(let j=0;j<10;j++){
    const index=(p.cursor[key]+j)%10,id=row[index]
    if(id!==null&&ready(id))return {index,id}
  }
}
export function canReceive(event,p){
  if(event.privateTo)return event.privateTo===p.id
  if(event.kind!=='chat')return event.area===undefined||event.area===p.area
  if(event.channel==='area')return event.area===p.area
  if(['party','guild'].includes(event.channel))return !!p[event.channel]&&p[event.channel]===event.group
  return true
}
