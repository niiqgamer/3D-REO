import {steady} from './helpers.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {DatabaseSync} from 'node:sqlite'
import {createGame,savePlayer} from '../src/game.js'
import {catalog,attackRoll,power,families} from '../src/catalog.js'
import {statPoints,statCost,freePoints,cleanStats,derive,maxHP,maxSP,hitChance,mitigate,monsterStats,baseStats} from '../src/stats.js'
import {openWorld} from '../database.mjs'

test('stat points follow the RO-style budget and iRO cost table',()=>{
  assert.deepEqual([1,10,30,60,99].map(statPoints),[50,109,299,734,1569])
  assert.deepEqual([1,2,11,12,99].map(statCost),[0,2,20,23,628])
  assert.equal(freePoints({lv:1,stats:baseStats()}),50)
  assert.deepEqual(cleanStats({mass:200,speed:-3,chaos:'9'},99),{...baseStats(),mass:99})
  assert.deepEqual(cleanStats({mass:60},1),baseStats())
})

test('HP grows with level and Hardness, SP with level and Energy',()=>{
  const at=(lv,stats)=>({lv,stats:{...baseStats(),...stats}})
  assert.equal(maxHP(at(1)),106)
  assert.equal(maxHP(at(99,{hardness:99})),5328)
  assert.equal(maxHP(at(99)),2458)
  assert.equal(maxSP(at(99,{energy:99})),1862)
  const solo=derive(at(50,{speed:99})).aspdPct,pair=derive(at(50,{speed:99,resonance:99})).aspdPct
  assert.ok(Math.abs(solo-34.8)<.1&&Math.abs(pair-89.1)<.1)
  assert.ok(derive(at(99,{hardness:99,resonance:99})).pen<=30)
})

test('the stat command spends only earned points and stays within the cap',()=>{
  const g=createGame(),p=g.add('hero')
  for(const a of [{key:'luck'},{key:'mass',n:'5'},{key:'constructor'}])g.input(p,{cmd:'stat',...a})
  assert.deepEqual(p.stats,baseStats())
  g.input(p,{cmd:'stat',key:'mass',n:10})
  assert.equal(p.stats.mass,11)
  assert.equal(freePoints(p),30)
  g.input(p,{cmd:'stat',key:'mass',n:99})
  assert.equal(p.stats.mass,21)
  assert.equal(freePoints(p),0)
  g.input(p,{cmd:'stat',key:'speed'})
  assert.equal(p.stats.speed,1)
  const restored=g.add('again',savePlayer(p))
  assert.deepEqual(restored.stats,p.stats)
  assert.equal(restored.hp,maxHP(restored))
  g.input(p,{cmd:'respec'})
  assert.equal(p.stats.mass,21)
  g.input(p,{cmd:'respec',confirm:true})
  assert.deepEqual(p.stats,baseStats())
  assert.equal(freePoints(p),50)
  g.input(p,{cmd:'stat',key:'hardness',n:10})
  p.hp=maxHP(p)
  const before=p.hp
  g.input(p,{cmd:'respec',confirm:true})
  assert.ok(p.hp<before&&p.hp===maxHP(p))
  const forged=g.add('forged',{lv:1,stats:{mass:99}})
  assert.deepEqual(forged.stats,baseStats())
})

test('basic attacks roll dodge, crit and Hit while skills always land',()=>{
  const p={lv:10,ranks:[1,1,1,1,1,1],gear:[],stats:{...baseStats(),speed:60,hardness:40,energy:50,chaos:50}}
  const elite=catalog.monsters.find(m=>m.elite),t=monsterStats(elite),d=derive(p)
  const seq=values=>()=>values.shift()??.5
  // Perfect dodge beats a sure crit.
  assert.equal(attackRoll(p,elite,0,catalog,seq([0,0])).text,'หลบ')
  // A crit ignores Flee and all DEF on a basic attack, but only flat DEF and half the DEF % on a skill.
  const crit=attackRoll(p,elite,0,catalog,seq([.99,0]))
  assert.ok(crit.flag.critical)
  assert.equal(crit.base,power(p,0)*d.critMult)
  const skill=attackRoll(p,elite,5,catalog,seq([0]))
  assert.equal(skill.base,mitigate(power(p,5),{defPct:t.defPct,def:t.def,pen:d.pen,burst:true,mult:d.critMult,skill:true}))
  // Missing needs a roll above both perfect hit and Hit vs Flee; skills skip the Hit check.
  const weak={...p,lv:1,stats:baseStats()}
  assert.equal(attackRoll(weak,elite,0,catalog,seq([.99,.99,.99,.99])).text,'พลาด')
  assert.ok(attackRoll(weak,elite,5,catalog,seq([.99,.99])).base>0)
  // Overload is the magic burst and ignores flat MDEF on skills.
  const over=attackRoll(p,elite,1,catalog,seq([0,.5]))
  assert.ok(over.flag.overload)
  assert.ok(over.base>attackRoll(p,elite,1,catalog,steady).base)
  assert.deepEqual([hitChance(0,200),hitChance(300,0),hitChance(10,10)],[5,100,80])
})

test('monster hits respect player Flee, perfect dodge and Mass DEF %',()=>{
  const g=createGame({...catalog,nests:[[4.65,-10.23,4,0]],drops:[]},()=>0,false,()=>.99)
  const p=g.add('hero'),m=g.enemies[0]
  Object.assign(m,{x:4.65,z:-10.23,homeX:4.65,homeZ:-10.23,pause:8,target:'hero',cool:0})
  p.x=m.x;p.z=m.z+1
  g.step(.05)
  assert.equal(p.hp,maxHP(p))
  assert.ok(g.events.some(e=>e.kind==='immune'&&e.text==='หลบ'))
})

test('existing worlds gain toughness only on untouched monster HP',t=>{
  const dir=mkdtempSync(join(tmpdir(),'reo-stats-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  openWorld(dir).close()
  const raw=new DatabaseSync(join(dir,'reo.sqlite'))
  const legacy=Math.round(families[0][4])
  raw.prepare('UPDATE monsters SET hp=? WHERE id=0').run(legacy)
  raw.prepare('UPDATE monsters SET hp=77 WHERE id=2').run()
  raw.exec('PRAGMA user_version=5')
  raw.close()
  const db=openWorld(dir)
  assert.equal(db.data.monsters[0].hp,catalog.monsters[0].hp)
  assert.ok(catalog.monsters[0].hp>legacy)
  assert.equal(db.data.monsters[2].hp,77)
  db.save('a'.repeat(48),{...savePlayer(createGame().add('x')),stats:{...baseStats(),energy:12}})
  assert.equal(db.read('a'.repeat(48)).stats.energy,12)
  db.close()
})
