import './helpers.mjs'
import {maxHP} from '../src/stats.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readdirSync,unlinkSync,rmdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {openWorld} from '../database.mjs'
import {createGame,resumeIdle,savePlayer} from '../src/game.js'
import {catalog} from '../src/catalog.js'
import {allowed,dist,portals} from '../src/world.js'
import {autoSettings,attackScale,lootScale,climate,canReceive,nextSlot} from '../src/field.js'

function run(g,n){
  for(let i=0;i<n;i++)g.step(.05)
}
test('clicking interrupts casting immediately, preserves cooldown and reaches waypoints',()=>{
  const g=createGame(),p=g.add(1)
  p.hp=30
  g.input(p,{cmd:'heal'})
  assert.ok(p.action>0)
  g.input(p,{cmd:'go',x:5,z:0})
  g.step(.05)
  assert.ok(Math.abs(p.x-1.3*4.72*.05)<1e-8)
  assert.ok(p.cd[2]>11)
  assert.equal(p.pose,'run')
  for(const target of [{x:-5.17,z:3.96},{x:5,z:-10},{x:0,z:0},{x:3.6,z:2.41}]){
    g.input(p,{cmd:'go',...target})
    for(let i=0;i<180&&p.path.length;i++){
      g.step(.05)
      assert.ok(allowed(p.x,p.z))
    }
    assert.ok(dist(p,target)<(allowed(target.x,target.z)?.001:1.25))
  }
})

test('passive patrols, selection, retaliation and HP changes',()=>{
  const g=createGame(),p=g.add(1),m=g.enemies[0]
  p.x=m.x;p.z=m.z
  m.x=m.homeX=4.65;m.z=m.homeZ=-10.23
  m.pause=0
  m.roam={x:m.x+.75,z:m.z}
  run(g,5)
  assert.equal(p.hp,maxHP(p))
  assert.ok(g.enemies.every(v=>v.target===null))
  assert.ok(m.walking)
  p.x=m.x;p.z=m.z
  g.input(p,{cmd:'attack',id:m.id})
  assert.equal(p.selected,m.id)
  assert.equal(m.target,null)
  run(g,4)
  assert.equal(m.target,1)
  const hp=m.hp
  run(g,17)
  assert.ok(m.hp<hp&&p.hp<maxHP(p))
  g.input(p,{cmd:'go',x:1,z:-11})
  assert.equal(p.selected,null)
})

test('portal connects both maps and rejects town combat',()=>{
  const g=createGame(),p=g.add(1)
  g.input(p,{cmd:'go',...portals[0]})
  run(g,110)
  assert.equal(p.area,1)
  for(const cmd of ['attack','collect','auto'])g.input(p,{cmd,id:0,on:true})
  assert.equal(p.running,false)
  assert.equal(p.path.length,0)
  g.input(p,{cmd:'home'})
  run(g,30)
  assert.equal(p.area,0)
  assert.ok(dist(p,portals[0])>1.32)
})

test('attack and drops switch at the 30-minute boundaries',()=>{
  const day=climate(1799999),night=climate(1800000)
  assert.deepEqual([day.remaining,night.remaining,climate(3600000).night],[1,1800,false])
  for(const m of catalog.monsters){
    const a=m.nocturnal?night:day,b=m.nocturnal?day:night
    assert.deepEqual([attackScale(m,a),lootScale(m,a),attackScale(m,b),lootScale(m,b)],[1.1,1.05,.9,.95])
  }
  assert.deepEqual([...new Set(Array.from({length:12},(_,i)=>climate(i*300000).weather))],['wind','clear','rain','snow'])
})

test('auto validates registrations, cycles ready skills and restricts splash damage',()=>{
  const g=createGame(),p=g.add(1),m=g.enemies[0],other=g.enemies[3]
  const cfg=autoSettings({active:[1,2,5,999],buff:[1,4],item:[19,17],mode:1,targets:[m.type,-1],all:false})
  assert.deepEqual(cfg.active.slice(0,4),[1,null,5,null])
  assert.deepEqual(cfg.targets,[m.type])
  p.config=cfg
  // Survive the boosted first hit so the second slot can run on this target.
  m.max=m.hp=70
  p.cursor.active=9
  assert.equal(nextSlot(p,'active',v=>v!==1).id,5)
  p.x=other.x=m.x;p.z=other.z=m.z
  g.input(p,{cmd:'auto',on:true})
  run(g,17)
  assert.ok(p.ward>0&&p.boost>0)
  assert.ok(p.cd[1]>0&&p.cd[0]===0)
  assert.equal(other.hp,other.max)
  assert.equal(p.cursor.active,1)
  run(g,16)
  assert.ok(p.cd[5]>0)
  assert.ok(p.skillExp>0)
  assert.equal(p.stock[19],1)
  g.input(p,{cmd:'move',x:1,z:0})
  assert.ok(!p.running)
})

test('HP and SP thresholds use separate supplies with independent cooldowns',()=>{
  const g=createGame(),p=g.add(1)
  p.config=autoSettings({all:false,targets:[],recovery:{hpSkill:{id:null},spSkill:{id:null},hpItem:{id:17,at:35},spItem:{id:18,at:40}}})
  g.input(p,{cmd:'auto',on:true})
  p.energy=30;p.hp=38
  run(g,2)
  assert.deepEqual([p.stock[17],p.stock[18]],[5,5])
  p.energy=8;p.hp=20
  run(g,2)
  assert.ok(p.energy>42&&p.hp>64)
  assert.deepEqual([p.stock[17],p.stock[18]],[4,4])
  p.energy=8;p.hp=20
  run(g,2)
  assert.deepEqual([p.stock[17],p.stock[18]],[4,4])
})

test('counter responds to an unlisted attacker only when enabled',()=>{
  for(const counter of [true,false]){
    const g=createGame(),p=g.add(1),m=g.enemies[0]
    p.x=m.x;p.z=m.z
    g.input(p,{cmd:'attack',id:0})
    run(g,4) // Let the initial beam provoke the monster before testing Auto.
    p.config=autoSettings({mode:0,all:false,counter})
    g.input(p,{cmd:'auto',on:true})
    const hp=m.hp
    run(g,26)
    assert.equal(m.hp<hp,counter)
  }
})

test('channel membership, map isolation, announcements and persistent shout cooldown',()=>{
  let now=1000000
  const g=createGame(catalog,()=>now),a=g.add('a',{party:'one',guild:'x'}),b=g.add('b',{party:'two',guild:'x'})
  b.area=1
  function say(channel){
    now+=1000
    g.input(a,{cmd:'say',channel,text:'hello'})
    return g.snapshot().events[0]
  }
  for(const channel of ['area','party'])assert.ok(!canReceive(say(channel),b))
  assert.ok(canReceive(say('guild'),b))
  assert.equal(say('gm'),undefined)
  assert.ok(canReceive({kind:'chat',channel:'gm'},b))
  assert.ok(canReceive(say('world'),b))
  const back=g.add('back',savePlayer(a))
  g.input(back,{cmd:'say',channel:'world',text:'again'})
  const denied=g.snapshot().events[0]
  assert.equal(denied.kind,'info')
  assert.ok(!canReceive(denied,b))
  now=back.worldUntil
  g.input(back,{cmd:'say',channel:'world',text:'again'})
  assert.equal(g.snapshot().events[0].kind,'chat')
})

test('SQLite retains auto settings, tent and vault and settles at most six hours once',t=>{
  const dir=mkdtempSync(join(tmpdir(),'reo-field-'))
  const db=openWorld(dir)
  t.after(()=>{
    db.close()
    for(const file of readdirSync(dir))unlinkSync(join(dir,file))
    rmdirSync(dir)
  })
  const g=createGame(db.data,()=>0),p=g.add('pilot')
  g.input(p,{cmd:'tent',id:4})
  g.input(p,{cmd:'config',config:{mode:0,all:false,targets:[1],idle:true,storage:true,pickup:true}})
  p.offlineSince=10000
  db.save('key',p)
  const saved=db.read('key')
  const report=resumeIdle(saved,db.data,10000+10*3600000)
  assert.equal(report.seconds,21600)
  assert.ok(report.xp>0&&report.skill>0&&report.kills>0)
  assert.equal(resumeIdle(saved,db.data,10000+11*3600000),undefined)
  const back=g.add('return',saved)
  assert.equal(back.tent,4)
  assert.equal(back.config.pickup,true)
  assert.ok(back.vault[13]>0)
  assert.equal(back.cores,0)
  g.input(back,{cmd:'withdraw',id:13})
  assert.equal(back.cores,saved.vault[13])
  g.input(back,{cmd:'withdraw',id:13})
  assert.equal(back.cores,saved.vault[13])
  db.save('key',back)
  assert.deepEqual(db.read('key'),savePlayer(back))
})
