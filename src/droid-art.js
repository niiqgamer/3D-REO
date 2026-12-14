// Vector art for AI-Droid ores (25–29) and the droid itself. Batteries 20–24 are PNGs, see gear-art.js.
import {droidColors} from './droid.js'
const ink='#2c3352'
const svg=(id,body,defs='')=>`<svg class="gear-art droid-art" data-item-art="${id}" viewBox="0 0 64 64" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`
const linear=(id,stops,x2=1,y2=0)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const radial=(id,stops)=>`<radialGradient id="${id}" cx=".38" cy=".34" r=".7">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</radialGradient>`
const art={
  25:()=>svg(25,`
    <path d="M9 44 15 27l12-7 14 3 11 12-3 13-16 5-18-3Z" fill="url(#o25)" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M15 27l10 9 16-13M25 36l2 16M41 23l-1 15 12-3M40 38l-7 11" fill="none" stroke="#2c2c3e" stroke-width="1.3" opacity=".55"/>
    <path d="M17 29l7-5" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45"/>`,linear('o25',['#8c8a9b','#5a5868','#3b3a49'],1,1)),
  26:()=>svg(26,`
    <path d="M8 40 24 14l14 8-8 30Z" fill="url(#o26)" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M30 52 38 22l18 10-6 16Z" fill="url(#o26)" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M24 14l6 38M38 22l12 26" stroke="#fff" stroke-width="1.4" opacity=".7"/>
    <path d="M16 31l7-11" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M51 10v6m-3-3h6" stroke="#cfe4ff" stroke-width="1.6" stroke-linecap="round"/>`,linear('o26',['#ffffff','#c5ccdd','#8692ad'],1,1)),
  27:()=>svg(27,`
    <path d="M12 22a20 20 0 0 1 40 0" fill="none" stroke="#8fd3ff" stroke-width="1.6" stroke-dasharray="2 3"/>
    <path d="M7 26a25 25 0 0 1 50 0" fill="none" stroke="#8fd3ff" stroke-width="1.3" stroke-dasharray="2 4" opacity=".6"/>
    <path d="M13 42 18 28l14-6 15 5 5 14-9 11H22Z" fill="url(#o27)" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M18 28l12 7 17-8M30 35l-6 17M30 35l13 17" fill="none" stroke="#9aa4c9" stroke-width="1.3" opacity=".75"/>
    <path d="M21 30l8-5" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <circle cx="46" cy="33" r="1.6" fill="#cfe9ff"/>`,linear('o27',['#7d86a8','#454d6e','#272c44'],1,1)),
  28:()=>svg(28,`
    <circle cx="32" cy="34" r="24" fill="url(#o28g)"/>
    <path d="M14 44 20 22l12-10 13 8 6 20-9 12H22Z" fill="url(#o28)" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M20 22l11 9 14-11M31 31l-1 21M31 31l20 9" fill="none" stroke="#ffe0b3" stroke-width="1.4" opacity=".8"/>
    <path d="M23 24l7-7" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>`,
    linear('o28',['#ffd38a','#ff7a45','#c73a3a'],1,1)+`<radialGradient id="o28g"><stop offset=".35" stop-color="#ffb066" stop-opacity=".55"/><stop offset="1" stop-color="#ffb066" stop-opacity="0"/></radialGradient>`),
  29:()=>svg(29,`
    <circle cx="32" cy="32" r="26" fill="url(#o29g)"/>
    <path d="M32 4 41 22 36 56H28L23 22Z" fill="url(#o29)" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M17 18 25 30 24 52 14 44 11 28Z" fill="url(#o29b)" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M47 18 53 28 50 44 40 52 39 30Z" fill="url(#o29b)" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M32 4v52M23 22h18" stroke="#fff" stroke-width="1.3" opacity=".8"/>
    <path d="M29 10l-3 9" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M54 6v6m-3-3h6M9 50v4m-2-2h4" stroke="#fff6b0" stroke-width="1.6" stroke-linecap="round"/>`,
    linear('o29',['#9ff7ff','#c7a6ff','#ffb3e1','#fff1a8'],1,1)+linear('o29b',['#d3fbff','#8fb9ff','#c792ff'],1,1)+`<radialGradient id="o29g"><stop offset=".3" stop-color="#e9d7ff" stop-opacity=".7"/><stop offset="1" stop-color="#e9d7ff" stop-opacity="0"/></radialGradient>`)
}
export const droidArt=id=>art[id]?.()??''

// The companion as a small badge for the HUD card and the AI-Droid tablet.
export function droidFace(digging=false,shell='Classic',color=0){
  if(shell==='Prism')return `<span class="droidFace prismBadge" aria-hidden="true" style="background-size:${100*droidColors.length}% 100%;background-position:${100*color/(droidColors.length-1)}% 50%"></span>`
  const {tint,trim=tint,light}=droidColors[color]
  return `<svg class="droidFace" viewBox="0 0 64 64" aria-hidden="true">
    <defs>${radial('df',['#ffffff','#fff6df','#d9cdb5'])}</defs>
    <path d="M32 6v7" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="6" r="4" fill="${trim}" stroke="${ink}" stroke-width="1.6"/>
    <ellipse cx="9" cy="31" rx="6" ry="9" fill="${trim}" stroke="${ink}" stroke-width="2"/><ellipse cx="55" cy="31" rx="6" ry="9" fill="${trim}" stroke="${ink}" stroke-width="2"/>
    <ellipse cx="32" cy="32" rx="22" ry="19" fill="url(#df)" stroke="${ink}" stroke-width="2.4"/>
    <ellipse cx="32" cy="34" rx="16" ry="11" fill="#313457"/>
    <g fill="${light}"><rect x="23" y="29" width="5" height="${digging?3:8}" rx="2.5"/><rect x="36" y="29" width="5" height="${digging?3:8}" rx="2.5"/></g>
    <ellipse cx="32" cy="52" rx="9" ry="4" fill="${trim}" stroke="${ink}" stroke-width="1.8"/>
    ${digging?`<path d="M32 56v6M26 57l-3 5M38 57l3 5" stroke="${light}" stroke-width="2.4" stroke-linecap="round"/>`:''}
  </svg>`
}
