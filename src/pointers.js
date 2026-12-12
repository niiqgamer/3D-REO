// Vector cursors use the same hotspot in all three glove frames.
function svg(path){
  const image='<svg xmlns="http://www.w3.org/2000/svg" width="38" height="40" viewBox="0 0 38 40"><g stroke-linecap="round" stroke-linejoin="round" stroke="#392f52" stroke-width="1.85" fill="#fffdf2">'+path+'</g></svg>'
  return 'url("data:image/svg+xml,'+encodeURIComponent(image)+'") 7 3, pointer'
}
const fingers=[
 'M13 32C9 28 1 19 4 16Q6 13 12 20L4 6C2 1 8 0 10 4L17 15Q17 10 22 12L24 15Q26 11 30 15L32 18Q36 17 36 23Q35 30 29 34Z',
 'M11 31 3 22Q0 16 5 16L10 20 5 7Q4 2 9 3Q11 3 15 14L14 6Q15 1 19 4L21 15 23 8Q26 4 29 9L28 17Q32 11 35 15L33 25 28 33Z',
 'M12 32 5 24Q0 17 6 15L8 11Q11 6 16 10Q19 5 24 10Q31 8 32 15Q37 17 34 24L28 33Z'
]
const gloves=fingers.map(d=>svg('<path d="'+d+'"/><path fill="none" stroke="#9289af" d="m16 21 3 5m2-7 3 5m2-7 3 5"/><rect x="11" y="30" width="20" height="7" rx="3.5" fill="#ffc376"/>'))
const blade=svg('<path d="M5 2 15 6 30 24 23 29 7 12Z" fill="#9bedff"/><path d="m10 8 14 15" stroke="white"/><path fill="#9369be" d="m24 27 4-3 8 10-4 3Z"/><path fill="#ffca6d" d="m17 28 13-12 4 4-14 12Z"/><circle cx="26" cy="24" r="3" fill="#f07e6b"/>')
export function pointers(canvas){
  document.documentElement.style.setProperty('--hand',gloves[0])
  let last=''
  return (kind,time)=>{
    const next=kind==='loot'?gloves[[0,1,2,1][Math.floor(time/155)%4]]:kind==='enemy'?blade:kind==='rotate'?'grabbing':gloves[0]
    if(last!==next)canvas.style.cursor=last=next
  }
}
