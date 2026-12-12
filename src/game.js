import {catalog,power,bonus,starter,compatible} from './catalog.js'
import {LAB,north,safe,zoneId,advance,dist,deposits,nests,route} from './world.js'
export const XP=lv=>60+(lv-1)*36
export const maxHP=lv=>100+(lv-1)*12
export const cooldown=catalog.skills.map(s=>s.cooldown)
export const species=catalog.monsters.map(m=>m.name)
export const skillNames=catalog.skills.map(s=>s.name)
export const pos=(pair)=>({x:pair[0],z:pair[1]})
export const near=(p,arr,range=Infinity)=>arr.reduce((a,b)=>b.hp>0&&dist(p,b)<(a?dist(p,a):range)?b:a,null)
const angle=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z)
const random=(a,b)=>a+Math.random()*(b-a)
const lookKeys=['suit','skin','hairId','haircut','faceId']
const initial={scandium:0,yttrium:0,name:'REO',job:0,haircut:0,faceId:0,issued:false,lv:1,xp:0,sp:0,stone:0,research:0,ranks:[1,1,1],suit:0,skin:0,hairId:0,gear:starter,owned:Array.from({length:11},(_,i)=>i),kills:0,cores:0,cleared:[0,0,0]}
export function publicPlayer(p){
  const {scandium,yttrium,path,dir,task,auto,contrib,moveTTL,...rest}=p
  return rest
}
export function savePlayer(p){
  const data={}
  for(const key of Object.keys(initial))data[key]=p[key]
  return data
}
export function createGame(db=catalog){
  const players=new Map()
  const enemies=(db.nests??nests).map(([x,z,species,elite],id)=>{
    const type=species*2+elite,spec=db.monsters[type],max=spec.hp
    return {id,x,z,max,hp:max,type,species,elite,level:spec.level,respawn:spec.respawn,homeX:x,homeZ:z,yaw:random(-1,1),cool:1,dead:0,hit:0,contributors:new Set(),target:null}
  })
  const nodes=(db.deposits??deposits).map(([x,z],id)=>({x,z,id,time:0}))
  const events=[]
  function add(id,save={}){
    const p={...initial,ranks:[1,1,1],...save,id,x:0,z:0,yaw:.22,cd:[0,0,0],pose:'idle',sit:false,action:0,hit:0,
      dead:0,path:[],dir:null,task:null,auto:null,moveTTL:0,walk:0,time:0}
    if(p.name==='PHOENIX')p.name='REO'
    p.owned=[...new Set(p.owned.filter(i=>Number.isInteger(i)&&db.items[i]?.slot))]
    p.gear=[...new Set(p.gear.filter(i=>p.owned.includes(i)&&compatible(i,p.job)))]
    p.cleared=[...p.cleared]
    p.ranks=[...p.ranks]
    p.hp=maxHP(p.lv)
    players.set(id,p)
    return p
  }
  function emit(p,text,kind='info',x=p.x,z=p.z){
    events.push({id:p.id,text,kind,x,z})
  }
  function grant(p,xp){
    p.xp+=xp
    emit(p,'+'+xp+' XP','xp')
    while(p.xp>=XP(p.lv)){
      p.xp-=XP(p.lv)
      p.lv++
      p.sp++
      p.hp=maxHP(p.lv)
      emit(p,'เลเวล '+p.lv+'  •  ได้รับ 1 แต้มสกิล','level')
    }
  }
  function stop(p){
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
  function harm(p,m,dmg){
    if(!m.hp)return
    m.contributors.add(p.id)
    m.hp=Math.max(0,m.hp-dmg)
    m.hit=.24
    m.target=p.id
    emit(p,'−'+dmg,'damage',m.x,m.z)
    if(m.hp===0){
      const definition=db.monsters[m.type]
      m.dead=definition.respawn
      for(const id of m.contributors){
        const q=players.get(id)
        if(q&&!q.dead&&dist(q,m)<12){
          grant(q,definition.xp)
          q.kills++
          if(definition.drop_id===13){
            q.cores++
            emit(q,'Elite Core +1','loot')
          }
        }
      }
      m.contributors.clear()
    }
  }
  function pursue(p,task,point){
    p.task=task
    p.path=route(p,point)
    p.dir=null
    p.sit=false
  }
  function perform(p,task){
    if(!task||p.dead)return
    const {cmd,id}=task
    if(cmd==='collect'){
      const node=nodes[id]
      if(!node||node.time){p.task=null;return}
      if(dist(p,node)>1.8)return pursue(p,task,node)
      stop(p)
      node.time=18
      p.yaw=angle(p,node)
      act(p,'cast',.61)
      p.stone++
      emit(p,'Rare Earth Stone +1','loot')
      grant(p,12)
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
      const skill=task.skill===1?1:0
      const m=enemies[id]??near(p,enemies)
      if(!m?.hp){p.task=p.auto=null;return}
      if(dist(p,m)>(skill?4.2:2.05)||safe(p)||zoneId(p)!==zoneId(m))return pursue(p,task,m)
      if(p.cd[skill]>.01||p.action>0)return
      stop(p)
      p.yaw=angle(p,m)
      p.cd[skill]=db.skills[skill].cooldown
      if(skill){
        act(p,'cast',.62)
        emit(p,'','pulse')
        for(const other of enemies)if(dist(p,other)<4.4&&zoneId(p)===zoneId(other))harm(p,other,power(p,1,db))
      }else{
        act(p,'attack',.495)
        harm(p,m,power(p,0,db))
        if(m.hp)p.auto=m.id
      }
    }
  }
  function input(p,a){
    if(!p||!a)return
    if(a.cmd==='tablet'){p.tablet=a.open===true;return}
    if(p.dead)return
    const {cmd,id}=a
    if(cmd==='job'&&(id===0||id===1)&&id!==p.job){
      stop(p)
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
      else if(p.owned.includes(id)&&compatible(id,p.job)){
        p.gear=p.gear.filter(i=>i!==id)
        p.owned=p.owned.filter(i=>i!==id)
      }
    }
    if(cmd==='gear'&&compatible(id,p.job)&&Number.isInteger(id)&&p.owned.includes(id)&&typeof a.equip==='boolean'){
      const slot=db.items[id].slot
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
      for(const [i,k] of lookKeys.entries())if(Number.isInteger(a[k])&&a[k]>=0&&a[k]<[4,4,3,10,10][i])p[k]=a[k]
      if(typeof a.name==='string'&&/^[\p{L}\p{M}0-9_]{2,14}$/u.test(a.name))p.name=a.name
    }
    if(cmd==='up'&&Number.isInteger(id)&&id>=0&&id<=2&&p.sp>0&&p.ranks[id]<db.skills[id].max_rank){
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
      if(norm>.02)p.dir={x:a.x/norm,z:a.z/norm,run:!!a.run}
      p.moveTTL=.55
    }
    if(cmd==='go'&&Number.isFinite(a.x)&&Number.isFinite(a.z)){
      stop(p)
      p.path=route(p,a)
    }
    if(cmd==='home'){
      stop(p)
      p.path=route(p,{x:0,z:0})
    }
    if(cmd==='heal'&&p.cd[2]<=.01&&p.action<=0){
      if(p.hp>=maxHP(p.lv)-.01)return emit(p,'พลังชีวิตเต็มแล้ว')
      const old=p.hp
      p.hp=Math.min(p.hp+power(p,2,db),maxHP(p.lv))
      p.cd[2]=db.skills[2].cooldown
      act(p,'cast',.57)
      emit(p,'+'+Math.round(p.hp-old),'heal')
    }
    if(cmd==='attack'||cmd==='lab'||cmd==='collect'){
      if(id!=null&&(!Number.isInteger(id)||id<0||id>=(cmd==='collect'?nodes.length:enemies.length)))return
      if(cmd==='attack'&&p.cd[a.skill===1?1:0]>.01)return
      if(cmd==='attack'&&!near(p,enemies))return emit(p,'รอสิ่งมีชีวิตกลับมาอีกครั้ง')
      p.auto=null
      perform(p,{cmd,id,skill:a.skill})
    }
  }
  function step(dt){
    for(const p of players.values()){
      if(p.dead){
        p.dead=Math.max(0,p.dead-dt)
        if(!p.dead)Object.assign(p,{x:0,z:0,yaw:.22,hp:maxHP(p.lv),pose:'idle',hit:0,action:0})
        continue
      }
      p.cd=p.cd.map(x=>Math.max(0,x-dt))
      p.hit=Math.max(0,p.hit-dt)
      p.action=Math.max(0,p.action-dt)
      p.moveTTL-=dt
      if(p.moveTTL<=0)p.dir=null
      if(p.sit||safe(p))p.hp=Math.min(maxHP(p.lv),p.hp+dt*(p.sit?8:2))
      if(p.action>0)continue
      if(p.task&&(!p.path.length||dist(p,p.path.at(-1))<1.31))perform(p,p.task)
      else if(p.auto!=null)perform(p,{cmd:'attack',id:p.auto})
      if(p.action>0)continue
      const target=p.path[0],v=p.dir
      const run=!!target||v?.run
      p.pose=p.sit?'sit':'idle'
      if(target||v){
        const yaw=target?angle(p,target):Math.atan2(v.x,v.z)
        let stride=dt*(run?4.72:2.54)*(100+bonus(p,'speed',db))/105
        if(target&&dist(p,target)<stride+.06){
          stride=Math.min(stride,dist(p,target))
          p.path.shift()
        }
        p.yaw=yaw
        advance(p,Math.sin(yaw)*stride,Math.cos(yaw)*stride)
        p.walk+=dt
        p.pose=run?'run':'walk'
      }
    }
    for(const n of nodes)n.time=Math.max(0,n.time-dt)
    for(const m of enemies){
      if(m.dead){
        m.dead=Math.max(0,m.dead-dt)
        if(!m.dead)Object.assign(m,{x:m.homeX,z:m.homeZ,hp:m.max,hit:0,target:null})
        continue
      }
      m.cool=Math.max(0,m.cool-dt)
      m.hit=Math.max(0,m.hit-dt)
      let prey=players.get(m.target)
      const base={x:m.homeX,z:m.homeZ},definition=db.monsters[m.type]
      const valid=p=>!p.dead&&!safe(p)&&zoneId(p)===definition.zone&&dist(p,base)<8.5
      if(!prey||!valid(prey)){
        prey=null
        m.target=null
        for(const p of players.values())if(valid(p)&&dist(p,m)<2.48+m.elite*.92+definition.zone*.17){prey=p;m.target=p.id;break}
      }
      const goal=prey??base,d=dist(m,goal)
      if(d>(prey?1.41:.14)){
        m.yaw=angle(m,goal)
        const stride=dt*(1.09+definition.zone*.19+m.elite*.31)
        advance(m,Math.sin(m.yaw)*stride,Math.cos(m.yaw)*stride)
        if(safe(m)||zoneId(m)!==definition.zone)Object.assign(m,base)
      }else if(prey&&m.cool<=0){
        m.cool=1.61
        m.yaw=angle(m,prey)
        const dmg=Math.max(1,definition.attack+4-bonus(prey,'def',db))
        prey.hp=Math.max(0,prey.hp-dmg)
        prey.hit=.245
        emit(prey,'−'+dmg,'hurt')
        if(prey.hp<=0){
          stop(prey)
          prey.dead=3
          prey.pose='death'
        }
      }
    }
  }
  function snapshot(){
    return {players:[...players.values()].map(publicPlayer),enemies:enemies.map(({contributors,homeX,homeZ,...e})=>e),nodes,events:events.splice(0)}
  }
  return {add,players,enemies,nodes,events,step,input,snapshot}
}
