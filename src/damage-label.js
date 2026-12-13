// Column zero is 0. The second row holds the warm damage palette.
const clay=['#ffe9d6','#ffc639','#ff686e','#ff953d','#c3ea36','#4ce1be','#66bcff','#b687fa','#de6df0','#ff8fcb']
let hitIndex=0
export function damageLabel(node,event){
  const digits=event.text.replace(/^[−-]/,'')
  if(!/^\d+$/.test(digits))return
  const badge=event.overload?'overload':event.critical?'critical':''
  const warm=event.kind==='hurt'||!!badge
  node.classList.add('clayHit')
  node.setAttribute('aria-label',(badge==='overload'?'โอเวอร์โหลด! ':badge?'คริติคอล! ':'')+event.text)
  const row=document.createElement('span')
  row.className='clayDigits'
  if(event.hand!=null)row.style.translate=event.hand?'calc(55% + .35em) .15em':'calc(-55% - .35em) -.15em'
  row.setAttribute('aria-hidden','true')
  const used=new Map()
  // Alternate the leading edge and vary the relief without using gameplay RNG.
  const hit=digits.length>1?++hitIndex:0
  for(const [i,d] of [...digits].entries()){
    const glyph=document.createElement('span')
    const repeat=used.get(d)||0
    used.set(d,repeat+1)
    glyph.style.setProperty('--x',(-.75*Number(d))+'em')
    if(hit){
      const height=.052+.065*((hit*.618034+i*.381966+i*i*.073)%1)
      glyph.style.top=((hit+i)%2?-height:height).toFixed(4)+'em'
    }
    glyph.style.setProperty('--delay',i*Math.min(48,300/digits.length)+'ms')
    glyph.style.setProperty('--clay',warm?'#ff972b':clay[d])
    if(repeat&&!warm)glyph.style.filter='hue-rotate('+repeat*137+'deg) saturate(1.15) brightness(1.34)'
    row.append(glyph)
  }
  if(warm)row.classList.add('warm')
  if(badge){
    const tag=document.createElement('span')
    tag.className='clayBadge '+badge
    row.append(tag)
    row.classList.add(badge)
  }
  node.replaceChildren(row)
}
