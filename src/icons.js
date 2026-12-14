const icons={
  dice:'<g transform="rotate(-13 16 16)"><rect x="4" y="4" width="24" height="24" rx="6"/><path stroke-width="4" d="M10.5 10.5h.1m10.9 0h.1M16 16h.1m-5.6 5.5h.1m10.9 0h.1"/></g>',
  inspect:'<circle cx="13" cy="13" r="9"/><path d="m20 20 8 8M9 13h8m-4-4v8"/>',
  auto:`<path class="play" fill="currentColor" d="M10 6 26 16 10 26Z"/>
    <g class="pause">
      <circle cx="16" cy="16" r="14" opacity=".22"/>
      <circle class="spinner" cx="16" cy="16" r="14" stroke-dasharray="56 32"/>
      <path stroke-width="4.5" d="M12 10.5v11m8-11v11"/>
    </g>`,
  back:'<path d="m20 7-9 9 9 9"/>',
  rotate:'<path d="M5 15a11 11 0 1 1 3 9M4 6v10h10"/>',
  heart:'<path fill="white" stroke="none" d="M16 28 4 17C-5 6 10-2 16 8 22-2 37 6 28 17Z"/>',
  next:'<path d="m12 7 9 9-9 9"/>',
  close:'<path d="m8 8 16 16M8 24 24 8"/>',
  bag:'<path d="M12 7V5q0-3 4-3t4 3v2M5 17H3v8q0 2 4 2m20-10h2v8q0 2-4 2"/><rect fill="#f5b76a" x="6" y="7" width="20" height="22" rx="6"/><path fill="#ffe8ad" d="M10 26v-6q0-2 3-2h6q3 0 3 2v6z"/><path d="M13 13h6"/>',
  skills:'<path fill="#9c93ee" d="m14 3 3.4 9.6L27 16l-9.6 3.4L14 29l-3.4-9.6L1 16l9.6-3.4Z"/><path d="M25 2v7m-3.5-3.5h7M25 23v6m-3-3h6"/>',
  sit:'<path fill="#efac6e" d="M2 26 13 6l8 20Z"/><path fill="#fff0cd" d="M13 6h8l9 20h-9z"/><path fill="#66496a" d="M8 26l5-12 3 12Z"/>',
  blade:'<path fill="#b9f7fa" d="M9 20 23 4l6-1-1 7-15 14Z"/><path d="M6 17l10 10M4 28l7-7"/>',
  stand:'<circle cx="16" cy="5" r="3"/><path d="M16 9v10L11 29M16 19l5 10M8 17l8-6 8 6"/>',
  chat:'<path d="M28 16c0 7-6 11-12 11q-3 0-5-1l-7 2 2-6q-3-3-3-7C3 0 28 0 28 16Z" fill="#a6dbed"/><path d="M10 16h.2m5.6 0h.2m5.6 0h.2" stroke-width="3.5"/>',
  audio:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="M21 11q5 5 0 10m4-14q9 9 0 18"/>',
  mute:'<path d="M4 12h5l7-6v20l-7-6H4z" fill="currentColor"/><path d="m22 13 7 7m0-7-7 7"/>',
  settings:'<path d="m13 3 6 0 1 3 3 2 3-.5 3 5-2.5 3v2l2.5 3-3 5-3-.5-3 1.5-1 3h-6l-1-3L9 25l-3 .5-3-5 2.5-3v-3L3 12l3-5 3 .5L12 6Z"/><circle cx="16" cy="16" r="4.5"/>',
  crystal:'<g stroke="#264c72" stroke-width="1.4"><path fill="#a495f2" d="m3 14 2-4 6 3 5 15-10-4Z"/><path fill="#55bde6" d="M8 10 18 2l6 7-6 20-7-2Z"/><path stroke="none" fill="#c9fcff" d="m10 10 7-6-2 9-3 11Z"/><path stroke="none" fill="#89f5fc" d="m17 13 5-4-4-5Z"/><path fill="#81e9e4" d="m19 19 9-5 1 8-11 7Z"/></g><path stroke="white" stroke-width="1.5" d="M5 3v5M2.5 5.5h5M27 6v4m-2-2h4"/>',
  heal:'<path d="M12 4h8v8h8v8h-8v8h-8v-8H4v-8h8Z" stroke="white" fill="white"/><path stroke="#c2ffe0" d="M25 3v4m-2-2h4M5 25v3m-1.5-1.5h3"/>',
  pulse:'<path d="m16 3 3 9 9 4-9 3-3 10-3-10-9-3 9-4Z" stroke="white" fill="white"/><path stroke="#c4faff" stroke-width="2" d="M4 11a13 13 0 0 1 7-7m10 0a13 13 0 0 1 7 7m0 10a13 13 0 0 1-7 7m-10 0a13 13 0 0 1-7-7"/>',
  fist:'<g transform="rotate(28 16 16)" stroke="#b74738" stroke-width="1.26" fill="#fff7e8"><path d="M7 19V9q0-3 4-2 1-4 5-2 4-3 6 1 4-1 4 3v9l-4 5v4H10v-4Z"/><path d="M11.2 7v5m5-7v7m5.3-6v7M10 23q-5-3-5-9 0-2 2-2h8q2 0 2 2 0 3-6 3 3 2 3 4"/><path fill="#ffe798" d="M9 23h14v5H9z"/></g><path d="m6 6 2 3M3 12l3 1M11 3v2" stroke="#ffe196" stroke-width="2"/>'
}
export function icon(name){
  return '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>'
}
export function applyIcons(){
  document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
}

const hudAtlas=['tent','menu','bag','settings','character','skills','quest','party','guild','sun','moon','wind','clear','rain','snow','palette']
// Show/hide pair for the shortcut toggle lives in its own 2-cell sheet.
const toggleAtlas=['show','hide']
export function hudIcon(name){
  if(toggleAtlas.includes(name))return `<span aria-hidden="true" class="hudIcon toggle" style="background-position:${toggleAtlas.indexOf(name)*100}% 0"></span>`
  const index=hudAtlas.indexOf(name)
  return `<span aria-hidden="true" class="hudIcon" style="background-position:${(index%4)*100/3}% ${Math.floor(index/4)*100/3}%"></span>`
}
