import {river,bridges,trees,LAB,limit,portals,houses} from './world.js'
import {roads} from './terrain.js'
import {catalog} from './catalog.js'
import {digCell,digRings} from './droid.js'
const star=new Path2D('M0 -1.14 L.34 -.38 1.1 -.33 .55 .19 .69 .94 0 .59 -.69 .94 -.55 .19 -1.1 -.33 -.34 -.38Z')
const arrow=new Path2D('M0 1.36 L-.96 -.96 0 -.58 .96 -.96Z')
const routes=roads.map(points=>{
  const path=new Path2D()
  for(const [x,z] of points)path.lineTo(x,z)
  return path
})
const water=new Path2D()
for(let x=-37;x<=37;x+=.25)water.lineTo(x,river(x))
const basin=new Path2D(water)
basin.lineTo(37,29)
basin.lineTo(-37,29)
basin.closePath()
export function map(canvas,state,me,heading=0,full=false){
  const w=canvas.width,h=canvas.height,c=canvas.getContext('2d')
  const scale=me.area?(full?w/34:w/27):full?Math.min(w/76,h/88):w/27
  const px=full?0:me.x,pz=full?(me.area?88:-13):me.z
  const dot=(x,z,r,col)=>{
    c.fillStyle=col;c.beginPath();c.arc(x,z,r,0,Math.PI*2);c.fill()
  }
  c.setTransform(1,0,0,1,0,0)
  c.fillStyle='#383150'
  c.fillRect(0,0,w,h)
  c.save()
  c.translate(w/2,h/2)
  c.scale(scale,scale)
  c.rotate(heading)
  c.translate(-px,-pz)
  if(me.area){
    c.fillStyle='#89afb1';c.fillRect(-14,75,28,26)
    c.fillStyle='#d4bdad';c.fillRect(-2,75,4,26);c.fillRect(-14,86,28,4)
    for(const [x,z] of houses){dot(x,z,2.4,'#4a4266');dot(x,z,2,'#eb9a70')}
  }else{
  c.save()
  c.beginPath()
  c.rect(limit.left,limit.top,limit.right-limit.left,limit.bottom-limit.top)
  c.clip()
  c.fillStyle='#778294'
  c.fillRect(-36,-55,72,84)
  c.fillStyle='#76658c'
  c.fillRect(-36,-55,72,27)
  c.fillStyle='#689595'
  c.fill(basin)
  c.fillStyle='#bdfbd331'
  c.fillRect(-10.4,-6,20.8,14)
  c.lineJoin='round';c.lineCap='round'
  c.strokeStyle='#d6c3b7';c.lineWidth=1.18
  for(const route of routes)c.stroke(route)
  c.strokeStyle='#326481';c.lineWidth=2.85;c.stroke(water)
  for(const x of bridges){
    c.fillStyle='#edd6ac'
    c.fillRect(x-1.38,river(x)-2.03,2.76,4.06)
  }
  for(const [x,z,r] of trees){
    dot(x,z,r*1.19,'#353d626e')
    dot(x-.18,z-.29,r*.86,'#acc6cc5e')
  }
  dot(LAB.x,LAB.z,1.71,'#fff8e7')
  dot(LAB.x,LAB.z,1.41,'#db7658')
  c.fillStyle='white'
  c.fillRect(LAB.x-.94,LAB.z-.26,1.88,.52)
  c.fillRect(LAB.x-.26,LAB.z-.94,.52,1.88)
  c.restore()
  if(full){
    c.font='600 2.48px Fredoka';c.textAlign='center';c.lineWidth=.69;c.strokeStyle='#4b435c';c.fillStyle='#fff5df'
    for(const [i,z] of [11,-8.2,-30].entries()){
      const name=catalog.zones[i].name
      c.strokeText(name,-7,z);c.fillText(name,-7,z)
    }
  }
  for(const n of state.nodes)if(!n.time){
    c.save();c.translate(n.x,n.z);c.rotate(.785)
    c.fillStyle='#314364';c.fillRect(-.62,-.62,1.24,1.24)
    c.fillStyle='#8bfaff';c.fillRect(-.44,-.44,.88,.88);c.restore()
  }
  for(const m of state.enemies)if(m.hp){
    if(m.elite){
      c.save();c.translate(m.x,m.z);c.fillStyle='#ffc554';c.strokeStyle='#553451';c.lineWidth=.32
      c.stroke(star);c.fill(star);c.restore()
    }else{dot(m.x,m.z,.538,'#fff3d9');dot(m.x,m.z,.414,'#d94354')}
  }
  }
  const gate=portals[me.area]
  dot(gate.x,gate.z,1.35,'#49326c');dot(gate.x,gate.z,.96,'#83fffd')
  if(full){
    c.font='600 1.55px Fredoka';c.textAlign='center';c.lineWidth=.37;c.strokeStyle='#302847';c.fillStyle='#e4ffff'
    const name='✦ '+catalog.maps[1-me.area].name
    c.strokeText(name,0,gate.z-1.7);c.fillText(name,0,gate.z-1.7)
  }
  for(const p of state.players)if(me.area===p.area&&me.id!==p.id)dot(p.x,p.z,.58,'white')
  // Our AI-Droid's dig spot.
  if(me.dig?.area===me.area){
    // The square the spiral can cover, then the cell being dug now.
    const half=(digRings+.5)*digCell
    c.save();c.strokeStyle='#63f6ff88';c.lineWidth=.25;c.setLineDash([.8,.6])
    c.strokeRect(me.dig.ix*digCell-half,me.dig.iz*digCell-half,half*2,half*2);c.restore()
    c.save();c.translate(me.dig.x,me.dig.z);c.rotate(-heading)
    dot(0,0,.92,'#203a55');dot(0,0,.68,'#63f6ff')
    c.fillStyle='#203a55';c.fillRect(-.12,-.42,.24,.84);c.fillRect(-.42,-.12,.84,.24)
    c.restore()
  }
  c.translate(me.x,me.z);c.rotate(-me.yaw)
  c.strokeStyle='white';c.lineWidth=.35;c.fillStyle='#272644'
  c.stroke(arrow);c.fill(arrow)
  c.restore()
}
