import './style.css'

const foods = [
  ['Plants', 1], ['Milk', .24], ['Eggs', .19], ['Chicken', .13], ['Beef', .019]
] as const
const fmt = (n:number) => Math.round(n).toLocaleString('en-US')
const repeat = (n:number, f:(i:number)=>string) => Array.from({length:n},(_,i)=>f(i)).join('')
const sun = repeat(32,i=>`<path transform="rotate(${i*11.25})" d="M-3 -59 L0 -${i%2?70:84} L3 -59Z" fill="#f3a229"/>`)+`
<circle r="55" fill="#ffbc3d"/>
<path d="M-34 -11 Q-23 -22 -12 -12 M12 -12 Q23 -22 34 -11 M-31 -5 Q-22 4 -14 -5 M14 -5 Q22 4 31 -5 M0 -10 L-5 8 Q0 11 5 8 M-16 20 Q0 33 16 20"/>
<g fill="#f28938" stroke="none"><circle cx="-29" cy="8" r="7"/><circle cx="29" cy="8" r="7"/></g>`
const wheat = [-32,0,32].map(a=>`<g transform="translate(0 52) rotate(${a})">
<path d="M0 0 V-103 M0 -11 Q-24 -20 -21 -52 Q-2 -37 0 -11" fill="#90aa52"/>
<g fill="#ffcf63">${repeat(4,i=>`<path transform="translate(0 ${-46-i*13})" d="M0 0 Q-16 0 -13 -19 Q0 -15 0 0 Q16 0 13 -19 Q0 -15 0 0Z"/>`)}
<path d="M0 -94 Q-12 -103 0 -119 Q12 -103 0 -94Z"/></g></g>`).join('')
const bowl = `<path fill="#8bb061" d="M-43 3 Q-74 -23 -51 -28 Q-53 -48 -30 -38 Q-20 -56 -6 -37 L9 3Z"/>
<path fill="#fbce59" d="M-20 1 Q-26 -34 9 -34 Q35 -35 42 1Z"/>
<path fill="#81a761" d="M19 1 Q9 -47 57 -50 Q63 -14 19 1Z"/><path d="M20 0 L48 -40 M37 -23 L36 -35 M37 -23 L49 -24"/>
<circle cx="-12" cy="-10" r="17" fill="#f57847"/><path d="M-22 -26 L-12 -22 L-5 -28 M-12 -22 L-14 -34"/>
<path fill="#f8f2de" d="M-59 0 H59 Q53 35 18 42 V47 H-18 V42 Q-53 35 -59 0Z"/>
<path fill="#498585" d="M-59 0 H59 L56 11 H-56Z"/><path d="M-40 19 Q-32 31 -20 33"/>`
const cow = `<g fill="#fff9e9">
<path d="M-21 -23 Q-60 -25 -48 -49 Q-43 -34 -19 -37 M21 -23 Q60 -25 48 -49 Q43 -34 19 -37"/>
<path fill="#c67b4c" d="M-24 -21 Q-52 -38 -62 -23 Q-42 2 -24 -9 M24 -21 Q52 -38 62 -23 Q42 2 24 -9"/>
<path d="M-32 -18 Q-31 -42 0 -39 Q31 -42 32 -18 L26 25 H-26Z"/>
<path fill="#78503a" d="M-32 -18 Q-32 -36 -7 -39 Q-1 -5 -30 4Z"/>
<ellipse cy="25" rx="31" ry="19" fill="#f5ac8e"/></g>
<g fill="#342e22"><circle cx="-16" cy="-9" r="3"/><circle cx="16" cy="-9" r="3"/><circle cx="-12" cy="23" r="3"/><circle cx="12" cy="23" r="3"/></g>`
const hen = `<path fill="#ed7041" d="M-24 -25 Q-40 -48 -20 -45 Q-10 -66 0 -45 Q24 -49 14 -21 M-25 -5 Q-44 24 -16 21Z"/>
<path fill="#ffbd45" d="M-23 -21 L-49 -7 L-21 -3Z"/>
<path fill="#fffae9" d="M-28 1 Q-35 -36 -6 -35 Q17 -34 19 -5 Q43 2 48 31 Q18 53 -15 32 Q-32 24 -28 1Z"/>
<circle cx="-13" cy="-15" r="4" fill="#393022"/><path d="M-12 10 Q-7 25 0 13 Q7 27 13 12"/>`
const el = (id:string)=>document.getElementById(id)!
el('app').innerHTML = `
<header><h1>It all comes from the <em>Sun</em></h1>
<p>Keep your day at <b>2,400 kcal</b>. Swap 400 of those calories and follow the sunlight.</p></header>
<nav aria-label="Source of 400 calories">${foods.map(([name],i)=>`<button data-food="${i}">${name}</button>`).join('')}</nav>
<section aria-label="Energy flow diagram">
<div id="chart"></div>
<div class="tools"><span>Ribbon widths compare energy within each view. Sunlight has its own scale.</span>
<button id="pause">Ⅱ Pause</button></div>
</section>
<div id="takeaway" aria-live="polite"></div>
<details><summary>Where do the numbers come from?</summary>
<p>Each day includes 2,000 kcal of plants plus 400 kcal of your choice. For every 100 kcal of feed, we count 24 kcal of milk, 19 of eggs, 13 of chicken or 1.9 of beef, using <a href="https://ourworldindata.org/grapher/energy-efficiency-of-meat-and-dairy-production">Alexander et al. via Our World in Data</a>. Feed includes plants people can’t eat. The remainder includes animal metabolism, manure and parts we don’t eat.</p>
<p>We assume crops store 1% of incoming sunlight as biomass, near the upper end of <a href="https://academic.oup.com/jxb/article/66/21/6535/2893306">typical seasonal estimates for annual crops</a>. For this simplified comparison, all biomass becomes food or feed. We leave out crop residues, processing and food waste. Actual sunlight requirements vary. The chart rescales to the total crop energy in each diet.</p>
<p>Fuel for tractors, fertilizer production, refrigeration and cooking adds to the energy bill. These inputs are shown separately and excluded from the sunlight estimate.</p></details>`
function draw(i:number){
 const [name,eff]=foods[i]!
 const feed=i?400/eff:0, direct=i?2000:2400, total=direct+feed
 const unit=128/total, d=direct*unit, f=feed*unit, out=400*unit
 const group=(x:number,y:number,art:string)=>`<g transform="translate(${x} ${y})" fill="none" stroke="#382f22" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3">${art}</g>`
 const label=(x:number,y:number,title:string,val:string)=>`<text x="${x}" y="${y}">${title}<tspan x="${x}" dy="23">${val}</tspan></text>`
 const stream=(path:string,w:number,color:string)=>`<g fill="none" stroke="${color}"><path d="${path}" stroke-width="${w}"/>${repeat(Math.max(1,Math.floor(w/10)),k=>`<path class="spark" d="${path}" transform="translate(0 ${(k-(Math.max(1,Math.floor(w/10))-1)/2)*9})" stroke="#fffbea" stroke-linecap="round" stroke-width="${Math.min(w*.6,3)}" stroke-dasharray="2 ${39+k%4*11}" style="--travel:-${(41+k%4*11)*4}px;animation-delay:-${k*.73}s"/>`)}</g>`
 el('chart').innerHTML=`<svg viewBox="0 0 1120 378" role="img" aria-label="About ${fmt(Math.round(total/100)*10000)} kcal of incoming sunlight produces ${fmt(total)} kcal in plants for a 2,400 kcal day.">
 <defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#d69c75"/><stop offset="1" stop-color="#d69c75" stop-opacity="0"/></linearGradient></defs>
 ${stream('M90 140 H368',128,'#ffd57b')}
 ${stream(`M368 ${76+d/2} C535 ${76+d/2} 520 ${60+d/2} 690 ${60+d/2} S865 100 1020 100`,d,'#a5c774')}
 ${i?`${stream(`M368 ${204-f/2} C512 ${204-f/2} 545 209 694 209`,f,'#8eb478')}
 ${stream(`M694 ${209-f/2+out/2} C844 ${209-f/2+out/2} 866 ${100+(d+out)/2} 1020 ${100+(d+out)/2}`,out,'#ed9060')}
 <path fill="none" stroke="url(#fade)" stroke-width="${f-out}" d="M694 ${209+out/2} Q830 ${209+out/2} 830 330"/>
 ${group(694,209,i===1||i===4?cow:hen)}
 ${label(695,291,name,'400 kcal')}
 ${label(536,282,'Animal feed',fmt(feed)+' kcal')}
 ${label(861,345,'Heat, waste & other tissue',fmt(feed-400)+' kcal')}` : ''}
 ${group(94,140,sun)}${group(368,140,wheat)}${group(1016,100,bowl)}
 ${label(96,249,'Sunlight','≈ '+fmt(Math.round(total/100)*10000)+' kcal')}
 ${label(362,249,'Crops',fmt(total)+' kcal')}
 ${label(695,24,'Plants eaten directly',fmt(direct)+' kcal')}
 ${label(1016,198,'Your day','2,400 kcal')}
 <path d="M224 205 V276" stroke="#d89521" stroke-width="2" stroke-dasharray="4 4"/><path d="M219 271l5 6 5-6" fill="none" stroke="#d89521" stroke-width="2"/>
 ${label(224,303,'99% escapes as heat','or reflected light')}
 <g class="extra"><path d="M364 338 V289 M359 294l5-6 5 6 M1016 338 V240 M1011 245l5-6 5 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-dasharray="5 3"/>
 <text x="364" y="357">Fuel &amp; fertilizer</text><text x="1016" y="357">Cooking</text></g>
 </svg>`
 el('takeaway').innerHTML=i?`With <b>${name.toLowerCase()}</b>, the same day takes <strong>${(total/2400).toFixed(1)}×</strong> as much sunlight as a day of plants alone.`:`With <b>plants alone</b>, all <strong>2,400 kcal</strong> reach you without passing through livestock.`
 document.querySelectorAll('[data-food]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
}
document.querySelectorAll('[data-food]').forEach((b,i)=>b.addEventListener('click',()=>{draw(i);history.replaceState(null,'','#'+foods[i]![0].toLowerCase())}))
function pause(stop:boolean){
 el('chart').classList.toggle('paused',stop)
 el('pause').textContent=stop?'▶ Play':'Ⅱ Pause'
}
el('pause').onclick=()=>pause(!el('chart').classList.contains('paused'))
pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
const initial = foods.findIndex(([name])=>name.toLowerCase()===location.hash.slice(1))
draw(initial<0?3:initial)
