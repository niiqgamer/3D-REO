// Tablet screens scroll like a real tablet: drag the page up or down with a finger, pen or mouse,
// let go and it glides to a stop. There is no scrollbar, only a thin indicator while the page moves.
// The wheel and keyboard keep the browser's own scrolling. Other screens (the character
// creator's picture grids) pass their own panes and when the engine is active.

const tabletPanes='#readout,#appPage'
const skip='input,textarea,select,[contenteditable],[data-noswipe]'
const threshold=8
const friction=.0032   // velocity lost per millisecond, as a fraction (about 2.7% per frame at 120 Hz)
const minSpeed=.02     // px per ms where a glide stops

export function swipe(root,{panes=tabletPanes,active=()=>root.classList.contains('tablet')}={}){
  let grab=null,glide=0,ignore=0
  const bars=new WeakMap()

  function indicator(pane){
    let bar=bars.get(pane)
    if(!bar||bar.parentNode!==pane){
      bar=document.createElement('i')
      bar.className='swipeBar'
      bar.setAttribute('aria-hidden','true')
      pane.append(bar)
      bars.set(pane,bar)
    }
    return bar
  }
  // The bar sits inside the pane, so its top follows scrollTop and never makes the page taller.
  function reveal(pane){
    const room=pane.scrollHeight-pane.clientHeight
    if(room<=1)return
    const bar=indicator(pane),track=pane.clientHeight-12
    const size=Math.max(28,track*pane.clientHeight/pane.scrollHeight)
    bar.style.height=size+'px'
    bar.style.top=pane.scrollTop+6+(track-size)*pane.scrollTop/room+'px'
    bar.classList.add('show')
    clearTimeout(bar.fade)
    bar.fade=setTimeout(()=>bar.classList.remove('show'),grab?.moving?1200:650)
  }
  function stop(){cancelAnimationFrame(glide);glide=0}
  function fling(pane,speed){
    stop()
    let last=performance.now()
    const frame=now=>{
      const dt=Math.min(40,now-last);last=now
      speed*=Math.max(0,1-friction*dt)
      const before=pane.scrollTop
      pane.scrollTop-=speed*dt
      if(Math.abs(speed)<minSpeed||pane.scrollTop===before){glide=0;return}
      glide=requestAnimationFrame(frame)
    }
    glide=requestAnimationFrame(frame)
  }

  root.addEventListener('scroll',e=>{if(e.target.matches?.(panes))reveal(e.target)},true)
  root.addEventListener('wheel',stop,{passive:true})
  root.addEventListener('pointerdown',e=>{
    stop()
    if(grab||e.button!==0||!active())return
    const pane=e.target.closest(panes)
    if(!pane||e.target.closest(skip))return
    grab={pane,id:e.pointerId,x:e.clientX,y:e.clientY,top:pane.scrollTop,moving:false,trail:[[e.timeStamp,e.clientY]]}
  })
  root.addEventListener('pointermove',e=>{
    if(!grab||e.pointerId!==grab.id)return
    const dx=e.clientX-grab.x,dy=e.clientY-grab.y
    if(!grab.moving){
      if(Math.hypot(dx,dy)<threshold)return
      // A sideways drag belongs to the page (dragging an item, a slider), not to scrolling.
      if(Math.abs(dx)>Math.abs(dy)||grab.pane.scrollHeight<=grab.pane.clientHeight+1){grab=null;return}
      // Someone else (the inventory dragging a piece of gear) already owns this pointer.
      if(document.querySelector('.held-item')){grab=null;return}
      grab.moving=true
      grab.y=e.clientY;grab.top=grab.pane.scrollTop
      try{grab.pane.setPointerCapture(e.pointerId)}catch{}
    }
    grab.pane.scrollTop=grab.top-(e.clientY-grab.y)
    grab.trail.push([e.timeStamp,e.clientY])
    while(grab.trail.length>2&&e.timeStamp-grab.trail[0][0]>90)grab.trail.shift()
  })
  const release=e=>{
    if(!grab||e.pointerId!==grab.id)return
    const g=grab;grab=null
    if(!g.moving)return
    ignore=Date.now()+250
    if(e.type!=='pointerup')return
    const [t0,y0]=g.trail[0],dt=e.timeStamp-t0
    // Only a page still moving when the finger lifts keeps gliding.
    if(dt>0&&e.timeStamp-g.trail.at(-1)[0]<80)fling(g.pane,(e.clientY-y0)/dt)
  }
  root.addEventListener('pointerup',release)
  root.addEventListener('pointercancel',release)
  // A drag that scrolled never also presses the button it started on.
  root.addEventListener('click',e=>{
    if(Date.now()<ignore){e.stopPropagation();e.preventDefault()}
  },true)
  return {stop}
}
