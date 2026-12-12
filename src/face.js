import * as T from 'three'

// UV atlas with white padding for the vertex-coloured parts of the suit.
const textures=new Map()
export function portraitMap(skin,expression='smile',id=0){
  const key=skin+expression+id
  if(textures.has(key)) return textures.get(key)
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const c=canvas.getContext('2d')
  c.scale(.5,.5)
  const [width,height,tilt,irisColor,brow,mouth]=[
    [1,1,0,'#9f5438',36,0],[1.1,1.12,-.09,'#7367bb',23,1],[1.07,.73,-.16,'#de6636',44,2],
    [.87,1.07,.18,'#379581',27,3],[1.06,.94,.12,'#448bd7',30,4],[.88,.81,0,'#514162',41,5],
    [.96,1.11,-.03,'#daa443',22,3],[1.09,.85,-.19,'#67bdca',27,2],[.89,.95,.12,'#82479c',33,1],[1.03,1.09,.05,'#cc527a',23,4]
  ][id]
  const ellipse=(x,y,w,h,color,angle=0)=>{
    c.fillStyle=color
    c.beginPath()
    c.ellipse(x,y,w,h,angle,0,Math.PI*2)
    c.fill()
  }
  const line=(d,color,width)=>{
    c.lineCap=c.lineJoin='round'
    c.lineWidth=width
    c.strokeStyle=color
    c.stroke(new Path2D(d))
  }
  const blush=(x,y,r,color)=>{
    const g=c.createRadialGradient(x,y,1,x,y,r)
    g.addColorStop(0,color)
    g.addColorStop(1,'#fd785400')
    ellipse(x,y,r,r,g)
  }
  c.fillStyle=skin
  c.fillRect(0,0,1024,1024)
  c.fillStyle='white'
  c.fillRect(0,0,60,40)
  const closed=expression==='blink'||expression==='down'
  const focus=expression==='focus'
  for(const s of [-1,1]){
    c.save()
    c.translate(512,596)
    c.scale(s*1.055,1.118)
    blush(176,102,106,'#fc7169a1')
    blush(126,-25,118,'#b85d4e60')
    const ink='#3b232d'
    c.save()
    c.translate(123,0);c.rotate(tilt);c.scale(width,height);c.translate(-123,0)
    if(closed){
      line('M 60 11 Q 125 49 189 3',ink,14)
    }else{
      ellipse(129,4,77,88,'#d17e604d')
      ellipse(129,-3,76,86,ink,.06)
      ellipse(127,4,77,82,'#fff8e9',.06)
      ellipse(121,1,57,77,'#2a2232')
      const iris=c.createLinearGradient(0,-34,0,76)
      iris.addColorStop(0,'#392637')
      iris.addColorStop(.68,irisColor)
      iris.addColorStop(1,'#ffc66e')
      ellipse(121,3,50,70,iris)
      ellipse(119,-10,39,62,'#271d2c')
      ellipse(119-s*19,-41,17,19,'white')
      ellipse(119+s*19,20,7,8,'#fff7ef')
      ellipse(123,60,12,5,'#ffd898')
      line('M 61 -43 Q 108 -120 186 -67 Q 197 -59 207 -66',ink,11)
    }
    c.restore()
    if(id===1||id===7||id===9)line('M180 -50l28 -26 M190 -26l28 -11',ink,10)
    if(id===4||id===9)ellipse(163,118,42,16,'#f77a77a1')
    if(id===5||id===8)ellipse(183,98,9,9,ink)
    c.save()
    c.translate(127,-143);c.rotate(tilt*1.8);c.translate(-127,143)
    line(focus?'M 55 -115 Q 136 -148 190 -161':'M 60 -159 Q 125 -191 186 -163','#472938',brow)
    c.restore()
    if([0,3,6].includes(id))
    for(const [x,y,r] of [[152,112,6],[186,103,7],[207,125,5]]) ellipse(x,y,r,r,'#b45e45')
    c.restore()
  }
  blush(512,701,51,'#f3745880')
  if(expression==='down')line('M 463 808 Q 512 780 561 808','#803d3b',12)
  else {
    if(mouth===3){ellipse(512,799,53,34,'#73363d');ellipse(512,812,34,14,'#fa8d80')}
    else line(['M440 779 Q510 836 582 772','M475 782 Q512 816 549 782','M454 792 Q535 810 579 762','','M464 777 Q492 812 512 785 Q534 810 560 777','M469 789 L555 789'][mouth],'#713736',13)
    line('M 490 824 Q 510 832 531 824','#ffad89',6)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  if(textures.size>=28){
    const oldest=textures.keys().next().value
    textures.get(oldest).dispose()
    textures.delete(oldest)
  }
  textures.set(key,map)
  return map
}
