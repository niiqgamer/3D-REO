import {catalog,power,bonus,starter,compatible,strike,attackContact,punchContacts,basicRange,attackElement,gatherSeconds,attackRoll} from './catalog.js'
import {derive,maxHP,maxSP,cleanStats,baseStats,freePoints,statKeys,statCap,raiseCost,monsterStats,hitChance,mitigate} from './stats.js'
import {elementScale,elementalDamage} from './elements.js'
import {cuts,faces,fashions,retiredCuts,hairColors,eyeColors,skins,outfits} from './cuts.js'
import {groundLoot,inReach} from './ground.js'
import {LAB,safe,zoneId,mapId,advance,dist,deposits,nests,route,allowed,portals,spawnPoint} from './world.js'
import {climate,skillXP,tonics,stockItems,autoSettings,nextSlot,attackScale,recoveryKeys,tentColors} from './field.js'
import {droidState,droidName,droidShells,droidColors,droidXP,maxModel,maxShare,cells,cellCharge,digSeconds,drainPerSecond,restCharge,findXP,emptyXP,gearXP,rollFind,starterStock,spiral,digCell,digRefill,cellIndex,digTables} from './droid.js'
export const XP=lv=>60+(lv-1)*36
export {maxHP}
export const cooldown=catalog.skills.map(s=>s.cooldown)
export const species=catalog.monsters.map(m=>m.name)
export const skillNames=catalog.skills.map(s=>s.name)
export const pos=(pair)=>({x:pair[0],z:pair[1]})
export const near=(p,arr,range=Infinity)=>arr.reduce((a,b)=>b.hp>0&&dist(p,b)<(a?dist(p,a):range)?b:a,null)
const angle=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z)
const random=(a,b)=>a+Math.random()*(b-a)
const lookLimits={fashion:fashions.length,suit:outfits.length,skin:skins.length,hairId:hairColors,haircut:cuts.length,faceId:faces.length,eyeColor:eyeColors}
const lookKeys=Object.keys(lookLimits)
const validLook=(k,v)=>Number.isInteger(v)&&v>=0&&v<lookLimits[k]&&!(k==='haircut'&&retiredCuts.has(v))
export const validName=name=>typeof name==='string'&&/^[\p{L}\p{M}0-9_]{2,14}$/u.test(name)
const initial={skillLevel:1,skillExp:0,tent:0,worldUntil:0,party:'',guild:'',config:null,stats:null,stock:null,vault:null,offlineSince:0,droid:null,
  bytes:0,tokens:0,name:'REO',job:0,fashion:0,haircut:0,faceId:0,eyeColor:0,issued:false,lv:1,xp:0,sp:0,stone:0,research:0,ranks:[1,1,1],suit:0,skin:0,hairId:0,gear:starter,owned:Array.from({length:11},(_,i)=>i),kills:0,cores:0,cleared:[0,0,0]}
export function fittingRoom(save={}){
  const p={...initial,...save}
  const look={name:p.name==='PHOENIX'?'REO':p.name,gear:[...p.gear]}
  for(const key of lookKeys)look[key]=p[key]
  if(retiredCuts.has(look.haircut))look.haircut=0
  return look
}
export function publicPlayer(p){
  const {bytes,tokens,dug,path,dir,task,auto,contrib,pendingHit,pendingRoll,moveTTL,cursor,retaliate,offlineSince,chatAt,searchAt,planAt,picking,comboUntil,...rest}=p
  if(pendingHit?.mode==='scan')rest.aim=pendingHit.id
  // Coarse droid values keep an idle digging player out of every network delta.
  if(rest.droid)rest.droid={...rest.droid,battery:Math.floor(rest.droid.battery*10)/10}
  if(rest.dig)rest.dig={...rest.dig,time:Math.floor(rest.dig.time*2)/2}
  return rest
}
export function savePlayer(p){
  const data={}
  for(const key of Object.keys(initial))data[key]=p[key]
  return data
}
// Combat randomness. Tests may replace roll with a fixed value.
export const dice={roll:Math.random}
export function createGame(db=catalog,clock=Date.now,idle=false,chance=()=>dice.roll()){
  let sky=climate(clock()),elapsed=0
  const players=new Map(),ground=groundLoot(db,clock)
  const anchors=db.nests??nests
  const nodes=(db.deposits??deposits).map(([x,z,item=12],id)=>({x,z,id,item,duration:gatherSeconds[item]??2,time:0}))
  const enemies=[]
  for(const [id,anchor] of anchors.entries()){
    const [,,species,elite]=anchor
    const type=species*2+elite,spec=db.monsters[type],max=spec.hp
    const {x,z}=spawnPoint(anchor,spec.zone,enemies,nodes)
    enemies.push({id,x,z,max,hp:max,type,species,elite,element:spec.element,level:spec.level,respawn:spec.respawn,homeX:x,homeZ:z,yaw:random(-1,1),cool:1,dead:0,hit:0,contributors:new Map(),target:null,roam:null,pause:random(.3,3),walking:false})
  }
  const events=[]
  function add(id,save={}){
    const p={...initial,ranks:[1,1,1],...save,id,x:0,z:0,yaw:.22,cd:db.skills.map(()=>0),itemCD:{},area:0,ward:0,boost:0,wardTime:0,boostTime:0,
      running:false,selected:null,cursor:{active:0,buff:0,item:0},retaliate:null,searchAt:0,planAt:0,pose:'idle',sit:false,action:0,hit:0,
      dead:0,path:[],dir:null,task:null,mining:null,auto:null,moveTTL:0,walk:0,time:0}
    if(p.name==='PHOENIX')p.name='REO'
    // Browser saves from V3 still use the old wallet keys.
    for(const [old,key] of [['scandium','bytes'],['yttrium','tokens']]){
      if(save[key]==null&&Number.isFinite(save[old]))p[key]=save[old]
      delete p[old]
    }
    p.owned=[...new Set(p.owned.filter(i=>Number.isInteger(i)&&db.items[i]?.slot))]
    p.gear=[...new Set(p.gear.filter(i=>p.owned.includes(i)&&compatible(i,p.job)))]
    p.cleared=[...p.cleared]
    p.ranks=db.skills.map(s=>p.ranks[s.id]??1)
    p.config=autoSettings(p.config??{},db)
    p.stock={...starterStock,...p.stock}
    p.vault={...p.vault}
    p.droid=droidState(p.droid)
    p.dig=null
    // Cells this droid dug recently, keyed area:ix:iz, until the elapsed time they refill.
    p.dug=new Map()
    p.stats=cleanStats(p.stats,p.lv)
    p.energy=maxSP(p)
    p.hp=maxHP(p)
    players.set(id,p)
    return p
  }
  function emit(p,text,kind='info',x=p.x,z=p.z,hand,extra){
    events.push({id:p.id,text,kind,x,z,hand,...extra,...(['damage','pulse'].includes(kind)?{area:p.area}:{privateTo:p.id})})
  }
  // Normal: level × 1–2 Bytes. Elite: level × 3–5 Bytes.
  function payBytes(p,m){
    const [low,high]=m.elite?[3,5]:[1,2]
    const bytes=m.level*(low+Math.min(high-low,Math.floor(chance()*(high-low+1))))
    p.bytes+=bytes
    emit(p,'+'+bytes+' Bytes','byte',m.x,m.z,undefined,{total:p.bytes})
  }
  // EXP Sharing moves a share of base EXP to the droid. Skill EXP still uses the full amount.
  function grant(p,xp){
    const shared=Math.round(xp*p.droid.share/100)
    p.xp+=xp-shared
    emit(p,'+'+(xp-shared)+' XP','xp')
    if(shared)train(p,shared)
    const gained=Math.ceil(xp/2)
    p.skillExp+=gained
    emit(p,'+'+gained+' Skill EXP','skillxp')
    while(p.skillExp>=skillXP(p.skillLevel)){
      p.skillExp-=skillXP(p.skillLevel)
      p.skillLevel++
      p.sp++
      emit(p,'Skill Lv. '+p.skillLevel+'  •  ได้รับ 1 แต้มสกิล','level')
    }
    while(p.xp>=XP(p.lv)){
      p.xp-=XP(p.lv)
      p.lv++
      p.sp++
      p.energy=maxSP(p)
      p.hp=maxHP(p)
      emit(p,'เลเวล '+p.lv+'  •  ได้รับ 1 แต้มสกิล และ '+(Math.floor((p.lv-1)/5)+6)+' แต้มค่าสถานะ','level')
    }
  }
  function train(p,exp){
    const d=p.droid
    if(d.model>=maxModel)return
    d.exp+=exp
    emit(p,'+'+exp+' Droid EXP','droidxp')
    while(d.model<maxModel&&d.exp>=droidXP(d.model)){
      d.exp-=droidXP(d.model)
      d.model++
      emit(p,d.name+' อัปเป็น Model '+d.model,'level')
    }
    if(d.model>=maxModel)d.exp=0
  }
  // The smallest enabled battery in the bag is used first.
  function charge(p,id,auto=false){
    const d=p.droid
    if(!cells.includes(id)||!p.stock[id]||d.battery>=100)return false
    const before=d.battery
    d.battery=Math.min(100,d.battery+cellCharge(id))
    p.stock[id]--
    emit(p,(auto?'ชาร์จอัตโนมัติ':'ชาร์จ')+' '+d.name+' +'+Math.round(d.battery-before)+'% • '+db.items[id].name,'droid')
    return true
  }
  function recharge(p){
    const d=p.droid
    if(d.battery>d.at)return
    for(const id of cells)if(d.cells.includes(id)&&charge(p,id,true))return
  }
  function recall(p,text){
    p.dig=null
    emit(p,text,'info')
  }
  function droidStep(p,dt){
    const d=p.droid,dig=p.dig
    if(!dig){
      if(safe(p))d.battery=Math.min(100,d.battery+dt*restCharge)
      return
    }
    if(dig.area!==p.area)return recall(p,d.name+' หยุดขุดเพราะเปลี่ยนแมพ และกลับมาอยู่กับคุณแล้ว')
    recharge(p)
    if(d.battery<=0)return recall(p,'แบต '+d.name+' หมด • หยุดขุดและกลับมาหาคุณ')
    d.battery=Math.max(0,d.battery-dt*drainPerSecond)
    dig.time+=dt
    if(dig.time<digSeconds)return
    dig.time-=digSeconds
    excavate(p)
    if(!nextCell(p))recall(p,d.name+' ขุดรอบจุดนี้ครบแล้ว • สั่งขุดจุดใหม่ได้เลย')
  }
  // Move to the next cell of the spiral that is walkable, outside safe ground and not dug recently.
  function nextCell(p){
    const dig=p.dig
    for(;dig.next<spiral.length;dig.next++){
      const [dx,dz]=spiral[dig.next],ix=dig.ix+dx,iz=dig.iz+dz
      const spot={x:ix*digCell,z:iz*digCell},key=dig.area+':'+ix+':'+iz
      if((p.dug.get(key)??-1)>elapsed||!allowed(spot.x,spot.z)||safe(spot)||mapId(spot)!==dig.area)continue
      dig.next++
      Object.assign(dig,spot,{key})
      return true
    }
    return false
  }
  // One cell: empty ground, a piece of gear for this zone, or ore.
  function excavate(p){
    const d=p.droid,dig=p.dig,at=[dig.x,dig.z]
    if(p.dug.size>400)for(const [key,until] of p.dug)if(until<=elapsed)p.dug.delete(key)
    p.dug.set(dig.key,elapsed+digRefill)
    dig.cells++
    const pool=(digTables[zoneId(dig)]?.gear??[]).filter(id=>!p.owned.includes(id)&&compatible(id,p.job))
    const find=rollFind(d.model,chance,pool)
    if(find.kind==='empty'){
      emit(p,d.name+' ขุดช่องนี้แล้วไม่พบอะไร','droid',...at,undefined,{tier:-1,label:'ไม่พบอะไร'})
      return train(p,emptyXP)
    }
    const name=db.items[find.item].name
    dig.finds+=find.count
    if(find.kind==='gear'){
      p.owned.push(find.item)
      emit(p,d.name+' ขุดพบอุปกรณ์ '+name+'!','droid',...at,undefined,{tier:5,label:name})
      return train(p,gearXP)
    }
    p.stock[find.item]=(p.stock[find.item]??0)+find.count
    emit(p,d.name+' ขุดพบ '+name+' +'+find.count,'droid',...at,undefined,{tier:find.tier,label:name+' +'+find.count})
    if(find.cell){
      p.stock[cells[0]]=(p.stock[cells[0]]??0)+1
      dig.finds++
      emit(p,d.name+' ขุดพบ '+db.items[cells[0]].name+' +1','droid',...at,undefined,{tier:0,label:db.items[cells[0]].name+' +1'})
    }
    train(p,findXP[find.tier])
  }
  function droidCommand(p,a){
    const d=p.droid
    if(a.op==='name'){
      const name=droidName(a.name)
      if(name)d.name=name
    }else if(a.op==='shell'&&droidShells.includes(a.value))d.shell=a.value
    else if(a.op==='color'&&Number.isInteger(a.value)&&droidColors[a.value])d.color=a.value
    else if(a.op==='share'&&Number.isInteger(a.value))d.share=Math.max(0,Math.min(maxShare,a.value))
    else if(a.op==='at'&&Number.isInteger(a.value))d.at=Math.max(1,Math.min(95,a.value))
    else if(a.op==='cells'&&Array.isArray(a.ids))d.cells=cells.filter(id=>a.ids.includes(id))
    else if(a.op==='charge'){
      if(!charge(p,a.id))emit(p,d.battery>=100?'แบต '+d.name+' เต็มแล้ว':'ไม่มีแบตเตอรี่ชนิดนี้ในกระเป๋า')
    }else if(a.op==='dig'&&typeof a.on==='boolean'){
      if(!a.on){
        if(p.dig)recall(p,d.name+' หยุดขุดและกลับมาหาคุณ')
        return
      }
      if(p.dead)return
      if(safe(p))return emit(p,'ขุดในลานวิจัยหรือในเมืองไม่ได้ • ออกไปในเขตสำรวจก่อน')
      recharge(p)
      if(d.battery<=0)return emit(p,'แบต '+d.name+' หมด • ชาร์จก่อนสั่งขุด')
      const moved=!!p.dig,before=p.dig
      // The anchor is where the player stands. The droid works outward from that cell.
      p.dig={ax:p.x,az:p.z,ix:cellIndex(p.x),iz:cellIndex(p.z),area:p.area,next:0,time:0,cells:before?.cells??0,finds:before?.finds??0}
      if(!nextCell(p)){
        p.dig=null
        return emit(p,'รอบจุดนี้ขุดครบแล้ว • ลองย้ายไปจุดอื่น')
      }
      emit(p,d.name+(moved?' ย้ายไปขุดจุดใหม่':' เริ่มขุดรอบจุดนี้'),'droid',p.x,p.z)
    }
  }
  function stop(p){
    if(p.pose==='gather'){p.mining=null;p.picking=null;p.action=0;p.pose='idle'}
    p.dir=null
    p.path=[]
    p.task=p.auto=null
    p.sit=false
  }
  function act(p,pose,duration){
    p.pose=pose
    p.action=p.time=duration
    p.sit=false
  }
  function loot(p,id,n,storage=p.config.storage){
    if(storage)p.vault[id]=(p.vault[id]??0)+n
    else if(id===13)p.cores+=n
    else if(id===12)p.stone+=n
    else p.stock[id]=(p.stock[id]??0)+n
    emit(p,db.items[id].name+' +'+n+(storage?'  → คลัง':''),'loot')
  }
  function harm(p,m,skill,element,hand){
    if(!m.hp)return
    const r=hand===1&&p.pendingRoll?p.pendingRoll:attackRoll(p,db.monsters[m.type],skill,db,chance)
    p.pendingRoll=hand===0?r:null
    if(r.text){
      if(hand!==1)emit(p,r.text,'immune',m.x,m.z)
      m.target=p.id
      return
    }
    const total=elementalDamage(r.base,element,m.element)
    const dmg=hand===0?Math.ceil(total/2):hand===1?Math.floor(total/2):total
    if(!dmg){
      emit(p,'ไร้ผล','immune',m.x,m.z)
      return
    }
    m.contributors.set(p.id,(m.contributors.get(p.id)??0)+Math.min(dmg,m.hp))
    m.hp=Math.max(0,m.hp-dmg)
    m.hit=.24
    m.target=p.id
    emit(p,'−'+dmg,'damage',m.x,m.z,hand,r.flag)
    if(m.hp===0){
      const definition=db.monsters[m.type]
      m.dead=definition.respawn
      ground.drop(m,sky)
      for(const id of m.contributors.keys()){
        const q=players.get(id)
        if(q&&!q.dead&&dist(q,m)<12){
          if(!idle)events.push({kind:'defeat',id:q.id,privateTo:q.id,x:m.x,z:m.z,element:m.element,elite:m.elite})
          grant(q,definition.xp)
          payBytes(q,m)
          q.kills++
        }
      }
      m.contributors.clear()
    }
  }
  function pursue(p,task,point){
    p.task=task
    p.path=route(p,point)
    p.planAt=elapsed+.35
    p.dir=null
    p.sit=false
  }
  function perform(p,task){
    if(!task||p.dead)return
    const {cmd,id}=task
    if(cmd==='pickup'){
      const d=ground.piles.get(id)
      if(!ground.available(d,p)){
        stop(p)
        if(!p.running)emit(p,d?'ของนี้ยังสงวนสิทธิ์ให้ผู้ทำดาเมจสูงสุด':'ของนี้ถูกเก็บหรือหมดเวลาแล้ว')
        return
      }
      if(!inReach(p,d)){
        if(p.task?.cmd!=='pickup'||p.task.id!==id||!p.path.length)pursue(p,task,d)
        return
      }
      stop(p)
      p.yaw=angle(p,d)
      p.picking=id
      act(p,'gather',.62)
    }else if(cmd==='collect'){
      const node=nodes[id]
      if(!node||node.time){p.task=null;return}
      if(dist(p,node)>1.8)return pursue(p,task,node)
      stop(p)
      p.mining=id
      p.yaw=angle(p,node)
      act(p,'gather',node.duration)
    }else if(cmd==='lab'){
      if(dist(p,LAB)>2.12)return pursue(p,task,LAB)
      stop(p)
      const job=db.quests[0]
      if(p.stone<job.goal)return emit(p,'เก็บหินให้ครบ '+job.goal+' ก้อนก่อนส่งวิจัย')
      p.stone-=job.goal
      p.cleared[0]++
      p.research++
      act(p,'cast',.8)
      grant(p,job.xp)
      emit(p,'ส่งตัวอย่างสำเร็จ  •  +'+job.xp+' XP','loot')
    }else if(cmd==='attack'){
      const skill=task.skill??0
      const m=enemies[id]
      if(!m?.hp||p.area){stop(p);p.selected=null;return}
      p.selected=m.id
      const mode=strike(p)
      const range=skill===1?4.2:skill===5?5:basicRange(mode)
      if(dist(p,m)>range||safe(p)||zoneId(p)!==zoneId(m)){
        if(!p.path.length||elapsed>=p.planAt&&dist(p.path.at(-1),m)>.85)pursue(p,task,m)
        else p.task=task
        return
      }
      p.path=[]
      p.dir=null
      p.task=task
      if(!ready(p,skill)||p.action>0)return
      stop(p)
      p.yaw=angle(p,m)
      spend(p,skill)
      const element=attackElement(p,skill,db),aspd=derive(p).aspd
      if(skill){
        act(p,'cast',.62)
        emit(p,'','pulse')
        if(skill===1){
          for(const other of enemies){
            if(p.running&&!permitted(p,other))continue
            if(dist(p,other)<4.4&&zoneId(p)===zoneId(other))harm(p,other,skill,element)
          }
        }else harm(p,m,skill,element)
      }else{
        const combo=mode==='punch'&&!p.job
        act(p,'attack',(combo?.6:.495)/aspd)
        p.cd[0]/=aspd
        if(combo){
          p.punchStep=elapsed<p.comboUntil&&p.punchStep===0?1:0
          p.comboUntil=elapsed+1.25
          p.pendingHit={id:m.id,mode,element,hand:0}
        }else if(attackContact[mode])p.pendingHit={id:m.id,mode,element}
        else harm(p,m,0,element)
        if(m.hp&&!p.running&&elementScale(element,m.element))p.auto=m.id
      }
    }
  }
  function ready(p,id){
    return p.cd[id]<=.01&&p.energy>=db.skills[id].cost
  }
  function spend(p,id){
    p.cd[id]=db.skills[id].cooldown
    p.energy-=db.skills[id].cost
  }
  function use(p,id,item=false){
    if(p.action>0)return false
    if(item?(!tonics.includes(id)||!p.stock[id]||p.itemCD[id]>0):(![2,3,4].includes(id)||!ready(p,id)))return false
    const amount=item?db.items[id].value:power(p,id,db)
    if(id===2||id===17){
      if(p.hp>=maxHP(p))return false
      const gain=Math.min(maxHP(p)-p.hp,amount)
      p.hp+=gain
      emit(p,'+'+Math.ceil(gain),'heal')
    }else if(id===3||id===18){
      if(p.energy>=maxSP(p))return false
      const gain=Math.min(maxSP(p)-p.energy,amount)
      p.energy+=gain
      emit(p,'+'+Math.ceil(gain)+' SP','heal')
    }else if(id===4){
      if(p.wardTime>0)return false
      p.ward=amount;p.wardTime=30
    }else{
      if(p.boostTime>0)return false
      p.boost=amount;p.boostTime=60
    }
    if(item){
      p.stock[id]--
      p.itemCD[id]=db.items[id].cooldown
    }else{
      spend(p,id)
      act(p,'cast',.57)
    }
    return true
  }
  function permitted(p,m){
    return p.config.all||p.config.targets.includes(m.type)||(p.config.counter&&m.id===p.retaliate&&m.target===p.id)
  }
  function automatic(p){
    const cfg=p.config
    for(const k of recoveryKeys){
      const {id,at}=cfg.recovery[k]
      const fraction=k.startsWith('hp')?p.hp/maxHP(p):p.energy/maxSP(p)
      if(id!==null&&fraction*100<=at&&use(p,id,k.endsWith('Item')))return
    }
    if(cfg.pickup){
      if(p.task?.cmd==='pickup'){
        if(ground.available(ground.piles.get(p.task.id),p))return perform(p,p.task)
        stop(p)
      }
      const d=ground.nearest(p,.45)
      if(d)return perform(p,{cmd:'pickup',id:d.id})
    }
    // Distinguish immunity from a temporarily unavailable skill.
    const weapon=attackElement(p,0,db)
    const effective=(m,id)=>elementScale(db.skills[id].element??weapon,m.element)>0
    const viable=m=>m?.hp&&permitted(p,m)&&(
      (cfg.mode!==1&&effective(m,0))||
      (cfg.mode!==0&&cfg.active.some(id=>id!==null&&effective(m,id))))
    const counter=enemies[p.retaliate]
    let m=cfg.counter&&counter?.target===p.id&&viable(counter)?counter:enemies[p.selected]
    if(!viable(m)){
      if(elapsed<p.searchAt)return
      m=near(p,enemies.filter(viable))
      if(!m){p.searchAt=elapsed+.5;stop(p);p.selected=null;return}
    }
    if(m.id!==p.selected){stop(p);p.selected=m.id}
    for(const key of ['buff','item']){
      if(key==='buff'?p.wardTime>0:p.boostTime>0)continue
      const slot=nextSlot(p,key,id=>use(p,id,key==='item'))
      if(slot){p.cursor[key]=(slot.index+1)%10;return}
    }
    const slot=cfg.mode!==0&&nextSlot(p,'active',id=>ready(p,id)&&effective(m,id))
    if(!slot&&(cfg.mode===1||!effective(m,0))){p.path=[];return}
    perform(p,{cmd:'attack',id:m.id,skill:slot?slot.id:0})
    if(slot&&p.cd[slot.id]>0)p.cursor.active=(slot.index+1)%10
  }
  function say(p,a){
    const now=clock(),channel=a.channel??'area'
    if(typeof a.text!=='string'||!['world','area','party','guild'].includes(channel))return
    const shared=['party','guild'].includes(channel)
    const group=shared?p[channel]:undefined
    if(shared&&!group)return
    const text=a.text.replace(/[\u0000-\u001f]/g,' ').trim().slice(0,100)
    if(!text)return
    if(channel==='world'){
      if(now<p.worldUntil)return emit(p,'แชทโลกใช้ได้อีก '+Math.ceil((p.worldUntil-now)/1000)+' วินาที')
      p.worldUntil=now+300000
    }else if(now-(p.chatAt??-Infinity)<850)return
    p.chatAt=now
    events.push({id:p.id,kind:'chat',channel,area:p.area,group,name:p.name,text})
  }
  function input(p,a){
    if(!p||!a)return
    if(a.cmd==='tablet'){p.tablet=a.open===true;return}
    const {cmd,id}=a
    if(cmd==='say')return say(p,a)
    if(cmd==='droid')return droidCommand(p,a)
    if(cmd==='config'&&a.config&&typeof a.config==='object'){
      p.config=autoSettings(a.config,db)
      if(p.running){
        stop(p);p.selected=null;p.searchAt=0
        if(p.config.mode===1&&!p.config.active.some(i=>i!==null)){
          p.running=false
          emit(p,'ลงทะเบียน Active Skills ก่อน')
        }
      }
      return
    }
    if(cmd==='tent'&&Number.isInteger(id)&&tentColors[id])p.tent=id
    if(cmd==='withdraw'&&[12,13,...stockItems].includes(id)&&p.vault[id]){
      const n=p.vault[id]
      if(id===12)p.stone+=n
      else if(id===13)p.cores+=n
      else p.stock[id]+=n
      delete p.vault[id]
      emit(p,'ถอน '+db.items[id].name+' × '+n,'loot')
    }
    if(p.dead)return
    if(cmd==='auto'&&typeof a.on==='boolean'){
      if(p.area&&a.on)return emit(p,'ไม่มีมอนสเตอร์ในเมือง')
      if(a.on&&p.config.mode===1&&!p.config.active.some(i=>i!==null))return emit(p,'ลงทะเบียน Active Skills ก่อน')
      stop(p);p.running=a.on;p.selected=null;p.searchAt=0
      return
    }
    if(cmd==='pickup'&&!p.area&&(id===undefined||Number.isSafeInteger(id))){
      if(p.pose==='gather'&&p.mining===null)return
      const target=id??ground.nearest(p)?.id
      if(target===undefined)return emit(p,'ไม่มีของที่เก็บได้ใกล้ ๆ')
      p.running=false;p.selected=null
      stop(p)
      return perform(p,{cmd,id:target})
    }
    if(['go','move','sit','home','attack','collect','lab','job'].includes(cmd)){
      p.running=false
      p.selected=null
    }
    if(p.area&&['attack','collect','lab'].includes(cmd))return emit(p,'กลับผ่านประตูทิศเหนือก่อน')
    if(cmd==='use'||cmd==='heal'){
      if(!use(p,cmd==='heal'?2:id,a.item===true))emit(p,'ยังใช้ไม่ได้ • ตรวจพลังและคูลดาวน์')
      return
    }
    if(cmd==='job'&&(id===0||id===1)&&id!==p.job){
      stop(p)
      p.punchStep=undefined
      p.job=id
      if(id&&!p.issued){
        p.owned.push(14,15,16)
        p.issued=true
      }
      p.gear=p.gear.filter(i=>compatible(i,id))
      for(const item of (id?[p.owned.includes(15)?15:14,16]:[5,6]))if(p.owned.includes(item))p.gear.push(item)
      p.gear.sort((a,b)=>a-b)
    }
    if(cmd==='discard'&&a.confirm===true&&Number.isInteger(id)){
      if(id===12&&p.stone)p.stone--
      else if(id===13&&p.cores)p.cores--
      else if(stockItems.includes(id)&&p.stock[id])p.stock[id]--
      else if(p.owned.includes(id)&&compatible(id,p.job)){
        p.gear=p.gear.filter(i=>i!==id)
        p.owned=p.owned.filter(i=>i!==id)
      }
    }
    if(cmd==='gear'&&compatible(id,p.job)&&Number.isInteger(id)&&p.owned.includes(id)&&typeof a.equip==='boolean'){
      const slot=db.items[id].slot
      if(slot==='Mainhand-Gear')p.punchStep=undefined
      p.gear=p.gear.filter(i=>db.items[i].slot!==slot)
      if(a.equip)p.gear.push(id)
      p.gear.sort((a,b)=>a-b)
    }
    if(cmd==='claim'&&(id===1||id===2)){
      const q=db.quests[id]
      if(p[q.field]<q.goal)return
      p[q.field]-=q.goal
      p.cleared[id]++
      grant(p,q.xp)
      if(id===2&&!p.owned.includes(11)){
        p.owned.push(11)
        emit(p,'ปลดล็อก Aether Ring','loot')
      }
    }
    if(cmd==='look'){
      for(const k of lookKeys)if(validLook(k,a[k]))p[k]=a[k]
      if(validName(a.name))p.name=a.name
    }
    // Free respec while builds are being tested. HP and SP keep their value up to the new maximum.
    if(cmd==='respec'&&a.confirm===true){
      p.stats=baseStats()
      p.hp=Math.min(p.hp,maxHP(p))
      p.energy=Math.min(p.energy,maxSP(p))
      emit(p,'รีเซ็ตแต้มค่าสถานะแล้ว • คืน '+freePoints(p)+' แต้ม')
      return
    }
    if(cmd==='stat'&&statKeys.includes(a.key)&&(a.n===undefined||Number.isInteger(a.n))){
      const n=Number.isInteger(a.n)?Math.max(1,Math.min(statCap,a.n)):1
      for(let i=0;i<n&&p.stats[a.key]<statCap&&freePoints(p)>=raiseCost(p.stats[a.key]);i++)p.stats[a.key]++
      return
    }
    if(cmd==='up'&&Number.isInteger(id)&&id>=0&&id<db.skills.length&&p.sp>0&&p.ranks[id]<db.skills[id].max_rank){
      p.ranks[id]++
      p.sp--
      emit(p,db.skills[id].name+' Lv. '+p.ranks[id],'loot')
    }
    if(cmd==='sit'){
      const sit=!p.sit
      stop(p)
      p.sit=sit
      if(sit)p.action=0
    }
    if(cmd==='move'&&Number.isFinite(a.x)&&Number.isFinite(a.z)){
      stop(p)
      const norm=Math.hypot(a.x,a.z)
      if(norm>.02)p.action=0
      if(norm>.02)p.dir={x:a.x/norm,z:a.z/norm,run:!!a.run}
      p.moveTTL=.55
    }
    if(cmd==='go'&&Number.isFinite(a.x)&&Number.isFinite(a.z)){
      stop(p)
      p.action=0
      p.path=route(p,a)
    }
    if(cmd==='home'){
      stop(p)
      p.action=0
      p.path=route(p,p.area?portals[1]:{x:0,z:0})
    }
    if(cmd==='attack'||cmd==='lab'||cmd==='collect'){
      if(cmd==='collect'&&p.mining===id)return
      if(id!=null&&(!Number.isInteger(id)||id<0||id>=(cmd==='collect'?nodes.length:enemies.length)))return
      const skill=[1,5].includes(a.skill)?a.skill:0
      if(cmd==='attack'){
        if(p.energy<db.skills[skill].cost)return emit(p,'SP ไม่พอ')
        const target=enemies[id]??near(p,enemies)
        if(!target?.hp)return emit(p,'รอสิ่งมีชีวิตกลับมาอีกครั้ง')
        stop(p)
        perform(p,{cmd,id:target.id,skill})
      }else{
        stop(p)
        perform(p,{cmd,id})
      }
    }
  }
  function step(dt){
    sky=climate(clock())
    elapsed+=dt
    ground.step(dt)
    if(!idle)for(const n of nodes)n.time=Math.max(0,n.time-dt)
    for(const p of players.values()){
      // A digging droid keeps working while its owner is down.
      droidStep(p,dt)
      if(p.dead){
        p.dead=Math.max(0,p.dead-dt)
        if(!p.dead)Object.assign(p,{x:0,z:0,yaw:.22,hp:maxHP(p),pose:'idle',hit:0,action:0})
        continue
      }
      p.cd=p.cd.map(x=>Math.max(0,x-dt))
      for(const id of tonics)if(p.itemCD[id])p.itemCD[id]=Math.max(0,p.itemCD[id]-dt)
      p.wardTime=Math.max(0,p.wardTime-dt)
      p.boostTime=Math.max(0,p.boostTime-dt)
      if(!p.wardTime)p.ward=0
      if(!p.boostTime)p.boost=0
      p.energy=Math.min(maxSP(p),p.energy+dt*derive(p).regen*(p.sit?5:safe(p)?2.5:1))
      if(p.selected!==null&&!enemies[p.selected]?.hp)p.selected=null
      p.hit=Math.max(0,p.hit-dt)
      // A move can cancel the wind-up. Queuing another attack keeps this hit's original target.
      const hit=p.pendingHit
      if(hit){
        if(!p.action||p.pose!=='attack'||strike(p)!==hit.mode||(hit.hand!=null&&p.punchStep==null))p.pendingHit=null
        else {
          const contacts=hit.hand==null?[attackContact[hit.mode]]:punchContacts[p.punchStep]
          const m=enemies[hit.id]
          // An idle simulation tick may span both jabs.
          while(p.pendingHit&&p.time-p.action+dt+1e-8>=p.time*contacts[hit.hand??0]){
            p.pendingHit=null
            if(!m.hp||dist(p,m)>basicRange(hit.mode)||zoneId(p)!==zoneId(m))break
            if(hit.mode==='scan'){
              p.yaw=angle(p,m)
              // Retain the confirmed target through recovery, even on a kill or retarget.
              p.beam=m.id
            }
            harm(p,m,0,hit.element,hit.hand)
            if(hit.hand===0&&m.hp&&elementScale(hit.element,m.element)){
              hit.hand=1
              p.pendingHit=hit
            }
          }
        }
      }
      p.action=p.action<=dt+1e-8?0:p.action-dt
      if(p.picking!=null&&p.action<=p.time*.46){
        const d=ground.piles.get(p.picking)
        p.picking=null
        if(ground.available(d,p)&&inReach(p,d)){
          ground.piles.delete(d.id)
          loot(p,d.items[0].item,1)
        }else if(!p.running)emit(p,'ของนี้ถูกเก็บหรือหมดเวลาแล้ว')
      }
      if(p.beam!=null&&(!p.action||strike(p)!=='scan'))p.beam=undefined
      if(p.mining!==null){
        const node=nodes[p.mining]
        if(node.time||p.area||dist(p,node)>1.8)stop(p)
        else if(!p.action){
          p.mining=null
          node.time=18
          loot(p,node.item,1,false)
          grant(p,12)
        }
      }
      p.moveTTL-=dt
      if(p.moveTTL<=0)p.dir=null
      if(p.sit||safe(p))p.hp=Math.min(maxHP(p),p.hp+dt*(p.sit?8:2))
      if(p.action>0)continue
      if(p.running)automatic(p)
      else if(p.task&&(p.task.cmd==='attack'||p.task.cmd==='pickup'||!p.path.length||dist(p,p.path.at(-1))<1.31))perform(p,p.task)
      else if(p.auto!=null)perform(p,{cmd:'attack',id:p.auto})
      if(p.action>0)continue
      const target=p.path[0],v=p.dir
      const run=!!target||v?.run
      p.pose=p.sit?'sit':'idle'
      if(target||v){
        const yaw=target?angle(p,target):Math.atan2(v.x,v.z)
        const stride=dt*1.3*(run?4.72:2.54)*(100+bonus(p,'speed',db))/105
        p.yaw=yaw
        if(target&&dist(p,target)<=stride){
          p.x=target.x;p.z=target.z;p.path.shift()
        }else{
          const before=target&&dist(p,target)
          advance(p,Math.sin(yaw)*stride,Math.cos(yaw)*stride)
          if(target&&dist(p,target)>=before-1e-6)p.path=route(p,p.path.at(-1))
        }
        if(!p.running&&!p.task&&dist(p,portals[p.area])<1.32){
          stop(p);p.running=false;p.selected=null
          p.area=1-p.area
          p.x=0;p.z=p.area?81:23
          emit(p,db.maps[p.area].name)
        }
        p.walk+=dt
        p.pose=run?'run':'walk'
      }
    }
    for(const m of enemies){
      if(m.dead){
        m.dead=Math.max(0,m.dead-dt)
        if(!m.dead){
          const {x,z}=spawnPoint(anchors[m.id],db.monsters[m.type].zone,enemies,nodes,m)
          Object.assign(m,{x,z,homeX:x,homeZ:z,hp:m.max,hit:0,target:null,walking:false,roam:null,pause:1})
        }
        continue
      }
      m.cool=Math.max(0,m.cool-dt)
      m.hit=Math.max(0,m.hit-dt)
      let prey=players.get(m.target)
      const base={x:m.homeX,z:m.homeZ},definition=db.monsters[m.type]
      const valid=p=>!p.area&&!p.dead&&!safe(p)&&zoneId(p)===definition.zone&&dist(p,base)<8.5
      if(!prey||!valid(prey)){prey=null;m.target=null}
      m.walking=false
      if(!prey){
        if(idle)continue
        m.pause-=dt
        if(!m.roam&&m.pause<=0){
          const a=random(0,Math.PI*2),r=random(1,3.3)
          const goal={x:base.x+Math.sin(a)*r,z:base.z+Math.cos(a)*r}
          if(!safe(goal)&&zoneId(goal)===definition.zone&&allowed(goal.x,goal.z))m.roam=goal
          else m.pause=.7
        }
        if(!m.roam)continue
      }else m.roam=null
      const goal=prey??m.roam,d=dist(m,goal)
      if(d>(prey?1.41:.14)){
        m.yaw=angle(m,goal)
        const stride=Math.min(d,dt*(prey?1.09+definition.zone*.19+m.elite*.31:.72+.07*(m.species%4)))
        const x=m.x,z=m.z
        advance(m,Math.sin(m.yaw)*stride,Math.cos(m.yaw)*stride)
        if(safe(m)||zoneId(m)!==definition.zone){m.x=x;m.z=z}
        m.walking=dist(m,goal)<d-.0001
        if(!m.walking){m.roam=null;m.pause=1}
      }else if(!prey){
        m.roam=null;m.pause=random(1,4)
      }else if(m.cool<=0){
        m.cool=1.61
        m.yaw=angle(m,prey)
        const d=derive(prey),t=monsterStats(definition)
        if(chance()*100<d.dodge||chance()*100>=hitChance(t.hit,d.flee)){emit(prey,'หลบ','immune');continue}
        const baseDamage=Math.round(mitigate(definition.attack*attackScale(definition,sky)+4,{defPct:d.defPct,def:bonus(prey,'def',db)+prey.ward,pen:0}))
        const dmg=elementalDamage(baseDamage,m.element,attackElement(prey,0,db))
        if(!dmg){emit(prey,'ไร้ผล','immune');continue}
        prey.hp=Math.max(0,prey.hp-dmg)
        prey.hit=.245
        prey.retaliate=m.id
        emit(prey,'−'+dmg,'hurt')
        if(prey.hp<=0){
          stop(prey)
          prey.dead=3;prey.selected=null
          prey.pendingHit=null
          prey.beam=undefined
          prey.pose='death'
        }
      }
    }
  }
  function snapshot(){
    return {sky,ground:ground.snapshot(),players:[...players.values()].map(publicPlayer),enemies:enemies.map(({contributors,homeX,homeZ,pause,roam,...e})=>e),nodes,events:events.splice(0)}
  }
  return {add,players,enemies,nodes,events,step,input,snapshot}
}

// Catch up in a private field so a returning player cannot consume live spawns.
// The timestamp is server-owned and is cleared when the new session is saved.
export function* idleSteps(saved,db=catalog,now=Date.now()){
  if(!saved.offlineSince||!saved.config?.idle)return
  const seconds=Math.min(21600,Math.max(0,Math.floor((now-saved.offlineSince)/1000)))
  let time=saved.offlineSince
  saved.offlineSince=0
  if(!seconds)return
  const g=createGame(db,()=>time,true),p=g.add('idle',saved)
  g.input(p,{cmd:'auto',on:true})
  const kills=p.kills
  let xp=0,skill=0,bytes=0
  for(let i=0;p.running&&i<seconds*4;i++){
    if(i%480===479)yield
    time+=250
    g.step(.25)
    for(const e of g.events){
      if(e.kind==='xp')xp+=parseInt(e.text)
      if(e.kind==='skillxp')skill+=parseInt(e.text)
      if(e.kind==='byte')bytes+=parseInt(e.text)
    }
    g.events.length=0
  }
  Object.assign(saved,savePlayer(p))
  return {seconds,kills:p.kills-kills,xp,skill,bytes}
}

export function resumeIdle(...args){
  const steps=idleSteps(...args)
  let result
  do result=steps.next()
  while(!result.done)
  return result.value
}
export const idleText=r=>'Offline Idle • '+Math.floor(r.seconds/60)+' นาที • '+r.kills+' ตัว • +'+r.xp+' EXP • +'+r.skill+' Skill EXP • +'+(r.bytes??0)+' Bytes'
