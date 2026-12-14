import './helpers.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readdirSync,unlinkSync,rmdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {catalog,compatible} from '../src/catalog.js'
import {createGame,savePlayer} from '../src/game.js'
import {openWorld} from '../database.mjs'
import {cells,ores,droidXP,findOdds,cellOdds,findList,digValue,unlock,droidState,maxModel,findXP,emptyXP,digSeconds,digCell,digRings,cellIndex,spiral,digTables} from '../src/droid.js'
import {deposits,zoneId,allowed,safe} from '../src/world.js'

const run=(g,seconds)=>{for(let i=0;i<Math.round(seconds/.05);i++)g.step(.05)}
const field=p=>{p.x=deposits[0][0];p.z=deposits[0][1]}

test('batteries and droid ores extend the catalog as stack items with five charge sizes',()=>{
  assert.deepEqual(cells.map(id=>catalog.items[id].category),Array(5).fill('battery'))
  assert.deepEqual(cells.map(id=>catalog.items[id].value),[10,25,50,75,100])
  assert.deepEqual(ores.map(id=>catalog.items[id].category),Array(5).fill('ore'))
  assert.ok([...cells,...ores].every(id=>catalog.items[id].slot===null&&catalog.items[id].cooldown===0))
  const p=createGame().add('fresh')
  assert.deepEqual(p.droid,{name:'AI-Droid',shell:'Prism',color:0,model:1,exp:0,share:0,battery:100,at:20,cells})
  assert.deepEqual([p.stock[20],p.stock[21]],[3,1])
})

test('EXP Sharing moves 0–20% of base EXP to the droid and leaves Skill EXP whole',()=>{
  const g=createGame(),p=g.add('a')
  for(const [value,want] of [[50,20],[-4,0],[7,7],[2.5,7]]){
    g.input(p,{cmd:'droid',op:'share',value})
    assert.equal(p.droid.share,want)
  }
  g.input(p,{cmd:'droid',op:'share',value:20})
  field(p)
  g.input(p,{cmd:'collect',id:0})
  run(g,2.05)
  assert.deepEqual([p.xp,p.droid.exp,p.skillExp],[10,2,6])
  assert.ok(g.events.some(e=>e.kind==='droidxp'&&e.text==='+2 Droid EXP'))
  g.input(p,{cmd:'droid',op:'share',value:0})
  g.nodes[1].time=0
  p.x=deposits[1][0];p.z=deposits[1][1]
  g.input(p,{cmd:'collect',id:1})
  run(g,2.05)
  assert.deepEqual([p.xp,p.droid.exp],[22,2])
})

test('Auto Digging starts on the player cell, then moves to a new nearby cell every cycle',()=>{
  const g=createGame(),p=g.add('a')
  g.input(p,{cmd:'droid',op:'dig',on:true})
  assert.equal(p.dig,null)
  assert.match(g.events.at(-1).text,/ลานวิจัย/)
  field(p)
  g.input(p,{cmd:'droid',op:'dig',on:true})
  const first={x:p.dig.x,z:p.dig.z}
  assert.deepEqual(first,{x:cellIndex(p.x)*digCell,z:cellIndex(p.z)*digCell})
  g.input(p,{cmd:'go',x:p.x+6,z:p.z})
  run(g,digSeconds)
  // The steady roll lands on ore for every cell.
  assert.equal(p.stock[ores[0]],1)
  assert.deepEqual([p.dig.cells,p.dig.finds,p.droid.exp],[1,1,findXP[0]])
  assert.ok(Math.abs(p.droid.battery-99)<1e-6)
  const find=g.events.find(e=>e.kind==='droid'&&e.tier===0)
  assert.deepEqual([find.x,find.z,find.privateTo,find.label],[first.x,first.z,p.id,'Basalt Grit +1'])
  const visited=[first]
  for(let i=0;i<5;i++){
    const now={x:p.dig.x,z:p.dig.z}
    assert.ok(!visited.some(v=>v.x===now.x&&v.z===now.z),'cell '+i+' is new')
    assert.ok(Math.max(Math.abs(now.x-first.x),Math.abs(now.z-first.z))<=digCell+1e-9)
    visited.push(now)
    run(g,digSeconds)
  }
  assert.equal(g.snapshot().players[0].dig.x,p.dig.x)
  assert.ok(!('dug' in g.snapshot().players[0]))
  // Restarting on the same spot skips every cell dug in the last 30 minutes.
  g.input(p,{cmd:'droid',op:'dig',on:false})
  assert.equal(p.dig,null)
  g.input(p,{cmd:'droid',op:'dig',on:true})
  assert.ok(!visited.some(v=>v.x===p.dig.x&&v.z===p.dig.z))
})

test('cells can be empty, and gear for the zone turns up only while some is still missing',()=>{
  const queue=[]
  const g=createGame(undefined,undefined,false,()=>queue.length?queue.shift():.5),p=g.add('a')
  field(p)
  assert.equal(zoneId(p),1)
  g.input(p,{cmd:'droid',op:'dig',on:true})
  queue.push(0)
  run(g,digSeconds)
  assert.deepEqual([p.dig.cells,p.dig.finds,p.droid.exp],[1,0,emptyXP])
  assert.ok(g.events.some(e=>e.kind==='droid'&&e.tier===-1))
  // New characters already own items 0–10, so take this zone's pieces away first.
  p.owned=p.owned.filter(id=>!digTables[1].gear.includes(id))
  p.gear=p.gear.filter(id=>p.owned.includes(id))
  const pool=digTables[1].gear.filter(id=>!p.owned.includes(id)&&compatible(id,p.job))
  assert.ok(pool.length)
  queue.push(.9,0,0)
  run(g,digSeconds)
  assert.ok(p.owned.includes(pool[0]))
  assert.ok(g.events.some(e=>e.kind==='droid'&&e.tier===5&&e.label===catalog.items[pool[0]].name))
  for(const id of digTables[1].gear)if(!p.owned.includes(id))p.owned.push(id)
  const owned=p.owned.length
  queue.push(.9,0)
  run(g,digSeconds)
  assert.equal(p.owned.length,owned)
  assert.ok(p.stock[ores[0]]>=1)
  assert.ok(cellOdds(1).empty>cellOdds(maxModel).empty&&cellOdds(1).gear<cellOdds(maxModel).gear)
  // The tablet's find list covers every outcome of a cell (the bonus cell rides on ore).
  for(const [model,pool] of [[1,[]],[1,[2,9]],[30,[2]]]){
    const {empty,items}=findList(model,pool),total=empty+items.filter(i=>i.kind!=='cell').reduce((a,i)=>a+i.chance,0)
    assert.ok(Math.abs(total-1)<1e-9,'model '+model+' sums to 100%')
    assert.equal(items.filter(i=>i.kind==='gear').length,pool.length)
  }
})

test('the spiral skips water and safe ground and the droid returns when its area is used up',()=>{
  assert.equal(spiral.length,(2*digRings+1)**2)
  assert.equal(new Set(spiral.map(String)).size,spiral.length)
  const g=createGame(),p=g.add('a')
  p.x=2;p.z=-8.5
  g.input(p,{cmd:'droid',op:'dig',on:true})
  for(let i=0;i<spiral.length&&p.dig;i++){
    assert.ok(allowed(p.dig.x,p.dig.z)&&!safe(p.dig))
    p.droid.battery=100
    run(g,digSeconds)
  }
  assert.equal(p.dig,null)
  assert.ok(g.events.some(e=>/ครบแล้ว/.test(e.text)))
  g.input(p,{cmd:'droid',op:'dig',on:true})
  assert.equal(p.dig,null)
})

test('changing map stops digging and brings the droid back',()=>{
  const g=createGame(),p=g.add('a')
  field(p)
  g.input(p,{cmd:'droid',op:'dig',on:true})
  run(g,1)
  p.x=0;p.z=25.5
  g.input(p,{cmd:'go',x:0,z:26})
  for(let i=0;i<40&&!p.area;i++)g.step(.05)
  assert.equal(p.area,1)
  g.step(.05)
  assert.equal(p.dig,null)
  assert.ok(g.events.some(e=>/เปลี่ยนแมพ/.test(e.text)))
})

test('auto charge uses the smallest enabled battery at the threshold, then an empty droid comes home',()=>{
  const g=createGame(),p=g.add('a')
  field(p)
  g.input(p,{cmd:'droid',op:'cells',ids:[21,999]})
  g.input(p,{cmd:'droid',op:'at',value:30})
  assert.deepEqual([p.droid.cells,p.droid.at],[[21],30])
  p.droid.battery=30.02
  g.input(p,{cmd:'droid',op:'dig',on:true})
  run(g,.5)
  assert.deepEqual([p.stock[20],p.stock[21]],[3,0])
  assert.ok(Math.abs(p.droid.battery-(30.02+25-.05))<1e-6)
  p.droid.battery=.01
  run(g,.3)
  assert.equal(p.dig,null)
  assert.ok(g.events.some(e=>/แบต .* หมด/.test(e.text)))
  g.input(p,{cmd:'droid',op:'dig',on:true})
  assert.equal(p.dig,null)
  g.input(p,{cmd:'droid',op:'charge',id:24})
  assert.equal(p.droid.battery,0)
  g.input(p,{cmd:'droid',op:'charge',id:20})
  assert.deepEqual([p.droid.battery,p.stock[20]],[10,2])
})

test('the droid recharges slowly only while following in a safe zone',()=>{
  const g=createGame(),p=g.add('a')
  p.droid.battery=50
  run(g,6)
  assert.ok(Math.abs(p.droid.battery-51)<1e-6)
  field(p)
  run(g,6)
  assert.ok(Math.abs(p.droid.battery-51)<1e-6)
})

test('higher models rank up through digging and shift finds toward rarer, pricier ore',()=>{
  const g=createGame(),p=g.add('a')
  field(p)
  p.droid.exp=droidXP(1)-1
  g.input(p,{cmd:'droid',op:'dig',on:true})
  run(g,digSeconds)
  assert.equal(p.droid.model,2)
  assert.ok(g.events.some(e=>e.kind==='level'&&/Model 2/.test(e.text)))
  for(const [t,level] of unlock.entries()){
    if(level>1)assert.equal(findOdds(level-1)[t],0)
    assert.ok(findOdds(level)[t]>0)
  }
  let last=0
  for(let m=1;m<=maxModel;m++){
    const value=digValue(m),odds=findOdds(m)
    assert.ok(value>last,'model '+m)
    assert.ok(Math.abs(odds.reduce((a,b)=>a+b,0)-1)<1e-9)
    last=value
  }
  assert.ok(findOdds(maxModel)[4]>findOdds(20)[4])
})

test('droid name, settings and battery survive solo saves and SQLite, digging does not',t=>{
  assert.deepEqual(droidState({name:'x',model:99,exp:-5,share:99,battery:150,at:0,cells:[24,7]}),
    {name:'AI-Droid',shell:'Prism',color:0,model:maxModel,exp:0,share:20,battery:100,at:1,cells:[24]})
  const g=createGame(),p=g.add('a')
  g.input(p,{cmd:'droid',op:'name',name:'  Pico  Bolt '})
  g.input(p,{cmd:'droid',op:'name',name:'<b>'})
  assert.equal(p.droid.name,'Pico Bolt')
  g.input(p,{cmd:'droid',op:'shell',value:'Classic'})
  g.input(p,{cmd:'droid',op:'color',value:3})
  for(const value of ['invalid',null,6,-1,1.5]){
    g.input(p,{cmd:'droid',op:'shell',value})
    g.input(p,{cmd:'droid',op:'color',value})
  }
  assert.equal(p.droid.shell,'Classic')
  assert.equal(p.droid.color,3)
  g.input(p,{cmd:'droid',op:'share',value:12})
  field(p)
  g.input(p,{cmd:'droid',op:'dig',on:true})
  run(g,digSeconds)
  const saved=savePlayer(p)
  assert.ok(!('dig' in saved))
  const again=createGame().add('b',JSON.parse(JSON.stringify(saved)))
  assert.deepEqual(again.droid,p.droid)
  assert.equal(again.dig,null)
  const dir=mkdtempSync(join(tmpdir(),'reo-droid-'))
  let db=openWorld(dir)
  t.after(()=>{
    db.close()
    for(const file of readdirSync(dir))unlinkSync(join(dir,file))
    rmdirSync(dir)
  })
  db.save('k',p)
  db.close();db=openWorld(dir)
  const read=db.read('k')
  assert.deepEqual(read.droid,p.droid)
  assert.equal(read.stock[ores[0]],1)
  assert.deepEqual(read,savePlayer(p))
  assert.equal(db.data.items[24].name,'Singularity Heart')
})
