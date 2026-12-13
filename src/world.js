export const LAB={x:-3.42,z:-1.74},BRIDGE=3.25
export const clamp=(v,min,max)=>Math.min(max,Math.max(min,v))
export const length=(x,z)=>Math.hypot(x,z)
export const dist=(a,b)=>length(a.x-b.x,a.z-b.z)
export const river=x=>-6.22-.6*Math.sin(x*.52)
export const north=p=>p.z<river(p.x)
export const limit={left:-36,right:36,top:-55,bottom:29}
export const townBounds={left:-13,right:13,top:76,bottom:100}
export const portals=[{x:0,z:26},{x:0,z:78}]
export const houses=[[-8,81],[8,81],[-9,88],[9,88],[-8,96],[8,96],[0,97]]
export const mapId=p=>p.z>=townBounds.top?1:0
export const bridges=[BRIDGE,-22.5,22.5]
export const crossing=x=>bridges.some(b=>Math.abs(x-b)<=1.28)
export const safe=p=>mapId(p)===1||!north(p)&&Math.abs(p.x)<10.4&&p.z<8
export const zoneId=p=>north(p)?(p.z<-28?2:1):0
export const trees=[
  [-8.45,-.62,.94],[-8.6,-4.7,.83],[-1.11,-4.19,.67],[7.42,-3.29,1.15],[8.42,1.659,.78],
  [-7.92,7.2,.99],[-4.93,11.38,.82],[7.71,9.59,.99],[10.7,6.7,1.13],
  [-12,1.33,1.18],[-14,6.44,1.3],[-12,-3,.9],[14,-2.32,1.17],
  [-7.64,-10.81,1.32],[-4.32,-9.63,.95],[.59,-12.54,1.09],[9.43,-11.1,.94],[11.2,-12.3,1.26],
  [-12.63,-14.66,1.16],[-8.93,-17.42,.91],[-6.45,-23.45,1.22],[.13,-19.51,1.12],
  [7.38,-18.37,1.26],[11.37,-16.61,.95],[12.5,-23.17,1.26],[4.3,-26.42,1.21],
  [-10.55,-28.33,1.04],[-14.57,-21.21,.86],[-3.38,-29.71,.96],[14.59,-29.24,1.1]
]
export const rocks=[[-5.17,3.96,1],[5.32,4.26,.91],[8.2,-.06,.6],[1.16,-4.6,.58],[-9.45,5.38,.83],
  [-10.23,-10.8,.92],[-1.06,-10.43,.69],[7.62,-9.66,.61],[7.44,-21.5,1.1],
  [-6.53,-15.1,.72],[-13.6,-25.5,1.1],[1.43,-24.31,.81],[12.5,3.66,.69]]
export const deposits=[[1.77,-9.84],[6.29,-11.32],[-2.42,-14.43],[3.16,-16.08],[12.46,-14.67],[-10.74,-13.69],[-5.3,-19.4],
  [10.54,-22.29],[.3,-22.46],[-11.8,-22.36],[-4.91,-26.33],[5.77,-28.72],[13.67,-26.48],[-13.19,-9.16]]
deposits.push([-29,-14],[30,-10],[-23,-24],[20,-22],[32,-28],[27,-45],[8,-49],[-9,-51],[-17,-38],[-32,-49],[-30,-34],[3,-36],[14,-31],[-21,-46])
// Two regular populations and one Elite for each species. Each row lists x, z, species, tier.
export const nests=[
 [4.65,-10.23,4,0],[-2.26,-12.2,4,0],[19,-19,4,1],
 [9.11,-16.4,5,0],[-8.65,-12.6,5,0],[-16.4,-18.2,5,1],
 [-4.03,-17.15,6,0],[24.43,-12.11,6,0],[30.45,-23.52,6,1],
 [13.21,-21.82,7,0],[-29,-11.1,7,0],[-22,-25.16,7,1],
 [-12.18,4.03,0,0],[4.12,11.82,0,0],[-25,8,0,1],
 [12.73,2.03,1,0],[21.71,13.1,1,0],[29,19.5,1,1],
 [-5.5,14.88,2,0],[16.6,16.3,2,0],[7,24.85,2,1],
 [-15.36,21.08,3,0],[-28.82,18.1,3,0],[-11.52,26,3,1],
 [-12,-32,8,0],[6.35,-33.5,8,0],[17,-42,8,1],
 [10,-39.3,9,0],[-27,-37.4,9,0],[-30,-45.55,9,1],
 [-21,-34,10,0],[28,-35,10,0],[-14,-49,10,1],
 [-4.8,-40.51,11,0],[26.51,-47.4,11,0],[1.5,-51.6,11,1]
]
const clearSites=[...deposits,...nests]
for(let i=0;i<258;i++){
  const x=Math.sin(i*78.59)*35,z=Math.cos(i*33.15)*41-13
  if((Math.abs(x)<2.8&&z>22)||(Math.abs(x)<17&&z>=-31&&z<=11)||Math.abs(z-river(x))<3)continue
  if(clearSites.some(([a,b])=>length(x-a,z-b)<2.45)||trees.some(([a,b])=>length(x-a,z-b)<3.3)||rocks.some(([a,b])=>length(x-a,z-b)<2.5))continue
  ;(i%3===1?rocks:trees).push([x,z,.74+(i%11)*.057])
}
export const obstacles=[[-4.62,-3.98,2.47],[-2.17,-3.33,.72],[5.41,-2.42,.45],[-3.62,-1.91,.47],
  ...[-4.32,4.32].flatMap(x=>[78,84,92,98].map(z=>[x,z,.87])),
  ...houses.map(([x,z])=>[x,z,2.28]),
  ...trees.map(([x,z,s])=>[x,z,s*.582]),...rocks.map(([x,z,s])=>[x,z,s*.83])]
// Keep collision checks local, including during path searches across the river.
const cells=new Map()
const cell=(x,z)=>Math.floor(x/4)*256+Math.floor(z/4)
for(const circle of obstacles){
  const [x,z,r]=circle
  for(let i=Math.floor((x-r)/4);i<=Math.floor((x+r)/4);i++)
    for(let j=Math.floor((z-r)/4);j<=Math.floor((z+r)/4);j++){
      const key=i*256+j
      if(!cells.has(key))cells.set(key,[])
      cells.get(key).push(circle)
    }
}
const empty=[]
export function allowed(x,z){
  const bounds=z>=townBounds.top?townBounds:limit
  if(x<bounds.left||x>bounds.right||z<bounds.top||z>bounds.bottom)return false
  if(Math.abs(z-river(x))<1.57&&!crossing(x))return false
  for(const [a,b,r] of cells.get(cell(x,z))??empty)if((a-x)**2+(b-z)**2<r*r)return false
  return true
}
// Each roll starts at the catalog anchor, never at the previous random home.
export function spawnPoint(anchor,zone,enemies,nodes,previous){
  const [x,z]=anchor
  const start=Math.floor(Math.random()*121)
  for(let i=0;i<121;i++){
    // 37 is coprime with 11², so even a constant random source visits every cell.
    const cell=(start+37*i)%121
    const p={x:x+cell%11-5,z:z+Math.floor(cell/11)-5}
    if(previous&&p.x===previous.homeX&&p.z===previous.homeZ)continue
    if(safe(p)||zoneId(p)!==zone||Math.abs(p.z-river(p.x))<1.9||dist(p,portals[0])<2.2)continue
    if(!allowed(p.x,p.z)||!allowed(p.x+.35,p.z)||!allowed(p.x-.35,p.z)||
       !allowed(p.x,p.z+.35)||!allowed(p.x,p.z-.35))continue
    if(enemies.some(m=>m.hp&&dist(m,p)<1.65)||nodes.some(n=>dist(n,p)<1.1))continue
    return p
  }
  return {x,z}
}
export function advance(p,x,z){
  if(allowed(p.x+x,p.z+z)){p.x+=x;p.z+=z}
  else if(allowed(p.x+x,p.z))p.x+=x
  else if(allowed(p.x,p.z+z))p.z+=z
}
export function clear(a,b){
  const dx=b.x-a.x,dz=b.z-a.z,d2=dx*dx+dz*dz
  if(!d2)return true
  // Exact closest approach keeps smoothed segments from clipping round obstacles.
  for(const [x,z,r] of obstacles){
    if(x+r<Math.min(a.x,b.x)||x-r>Math.max(a.x,b.x)||z+r<Math.min(a.z,b.z)||z-r>Math.max(a.z,b.z))continue
    const t=clamp(((x-a.x)*dx+(z-a.z)*dz)/d2,0,1)
    if((a.x+t*dx-x)**2+(a.z+t*dz-z)**2<r*r)return false
  }
  if(Math.min(a.z,b.z)<-4&&Math.max(a.z,b.z)>-8.5){
    const n=Math.ceil(Math.sqrt(d2)*24)
    for(let i=1;i<=n;i++){
      const x=a.x+dx*i/n
      if(Math.abs(a.z+dz*i/n-river(x))<1.57&&!crossing(x))return false
    }
  }
  return true
}
// A compact navigation grid handles the river crossing and round obstacles.
export function route(start,goal){
  const bounds=mapId(start)?townBounds:limit
  const end={x:clamp(goal.x,bounds.left,bounds.right),z:clamp(goal.z,bounds.top,bounds.bottom)}
  if(!allowed(end.x,end.z)){
    // Snap a tap on a solid object to its nearest walkable edge.
    outer:for(let r=.24;r<4;r+=.24)for(let i=0;i<24;i++){
      const bearing=Math.atan2(start.z-end.z,start.x-end.x)+Math.PI/12*i
      const x=end.x+r*Math.cos(bearing),z=end.z+r*Math.sin(bearing)
      if(allowed(x,z)){end.x=x;end.z=z;break outer}
    }
  }
  if(clear(start,end))return [end]
  const queue=[{...start,g:0,f:0}],best=new Map()
  let last=queue[0]
  const push=value=>{
    let i=queue.length
    while(i>0){
      const j=(i-1)>>1
      if(queue[j].f<=value.f)break
      queue[i]=queue[j]
      i=j
    }
    queue[i]=value
  }
  const pop=()=>{
    const first=queue[0],tail=queue.pop()
    if(queue.length){
      let i=0
      while(2*i+1<queue.length){
        let c=2*i+1
        if(c+1<queue.length&&queue[c+1].f<queue[c].f)c++
        if(queue[c].f>=tail.f)break
        queue[i]=queue[c]
        i=c
      }
      queue[i]=tail
    }
    return first
  }
  for(let i=0;queue.length&&i<34500;i++){
    const a=pop()
    if(a.g>(best.get(a.x*256+a.z)??Infinity))continue
    if(dist(a,end)<dist(last,end))last=a
    if(dist(a,end)<.76&&clear(a,end)){last={...end,prev:a};break}
    for(let x=-1;x<=1;x++) for(let z=-1;z<=1;z++){
      const b={x:Math.round(2*a.x+x)/2,z:Math.round(2*a.z+z)/2,prev:a}
      const key=b.x*256+b.z
      const g=a.g+dist(a,b)
      if((best.get(key)??Infinity)<=g||!allowed(b.x,b.z)||!allowed((a.x+b.x)/2,(a.z+b.z)/2))continue
      best.set(key,g)
      push({...b,g,f:g+dist(b,end)*1.12})
    }
  }
  const result=[]
  while(last.prev){
    result.unshift({x:last.x,z:last.z})
    let a=last.prev
    while(a.prev&&clear(last,a.prev))a=a.prev
    last=a
  }
  return result
}
