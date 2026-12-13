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
const icons = [
  '<path fill="#90aa52" d="M-21 17Q-36 -23 26 -26Q31 22 -21 17Z"/><path d="M-28 25L14 -15 M-9 7L-10 -7 M2 -4L13 -3"/>',
  '<path fill="#fffdf2" d="M-9 -24H9V-13Q16 -4 16 3V26H-16V3Q-16 -4 -9 -13Z"/><path fill="#87c2c3" d="M-16 0H16V17H-16Z"/><path fill="#d46a49" d="M-11 -28H11V-22H-11Z"/>',
  '<path fill="#f2bc78" d="M-2 23C-30 23 -18 -27 -2 -27S23 23 -2 23Z"/><ellipse cx="10" cy="12" rx="18" ry="15" fill="#fff"/><circle cx="10" cy="12" r="8" fill="#ffc334"/>',
  '<path fill="#fff" d="M0 10L-12 21Q-10 33 -21 27Q-32 26 -27 17Q-25 13 -19 14L-7 2Z"/><path fill="#dc8845" d="M-12 0C-8 -31 26 -38 28 -12Q28 9 0 14Q-9 13 -12 0Z"/><path d="M0 -9Q6 -19 14 -17"/>',
  '<path fill="#e77960" d="M-29 9Q-25 -14 5 -21C35 -28 38 14 12 16Q-25 31 -29 9Z"/><circle cx="11" cy="-4" r="8" fill="#fff3cd"/><path d="M-17 1Q-9 4 -9 14 M-4 -9L-1 0" stroke="#fff3cd"/>'
]
const el = (id:string)=>document.getElementById(id)!
const [food, amount, time] = location.hash.slice(1).split('-')
const initial = foods.findIndex(([name])=>name.toLowerCase()===food)
let choice = initial<0?3:initial
let portion = Number(amount)>=0 && Number(amount)<=2400 && Number(amount)%50===0 ? Number(amount) : 400
let minutes = [0,15,30,45,60,90,120].includes(Number(time)) ? Number(time) : 30
el('app').innerHTML = `
<header><div><h1>It all comes <br>from the <em>Sun</em></h1>
<p>How much sunlight grows a day of food?</p></div>
<div class="menu">
<nav aria-label="Choose food to replace some of the plants">${foods.map(([name],i)=>`<button data-food="${i}"><svg aria-hidden="true" viewBox="-35 -35 70 70" fill="none" stroke="#382f22" stroke-width="2.5" stroke-linecap="round">${icons[i]}</svg>${name}</button>`).join('')}</nav>
<div class="mix"><output id="plants"></output><output id="animal"></output></div>
<input id="portion" type="range" min="0" max="2400" value="400" step="50" aria-label="Calories from selected animal food">
</div></header>
<section aria-label="Energy flow diagram"><div id="chart"></div></section>
<footer>
<div><b>Sunlight on the field</b><div id="compare" aria-live="polite"></div></div>
<label><b>Cooking at 1 kW</b>
<select id="minutes" aria-label="Minutes of cooking">${[0,15,30,45,60,90,120].map(n=>`<option value="${n}" ${n===minutes?'selected':''}>${n} min</option>`).join('')}</select><div id="cost"></div></label>
<div class="tools"><button id="pause">Ⅱ Pause</button>
<details><summary>Model &amp; sources</summary>
<p>All figures cover one person’s 2,400 kcal day. The sunlight total adds up the light falling on the growing area over the growing season. It is energy, not energy per square metre. For example, 600 kWh could mean 1 m² receiving 600 kWh/m², or 2 m² receiving half that.</p>
<p>The gold ribbon splits at the field. We assume 1% becomes plant biomass, near the upper end of <a href="https://academic.oup.com/jxb/article/66/21/6535/2893306">seasonal estimates for annual crops</a>. After the scale break, ribbons are 100 times wider per kcal. The chart fits each diet to the same space. The two comparison bars below the chart use the same scale as each other.</p>
<p>For every 100 kcal of feed, we count 24 kcal of milk, 19 of eggs, 13 of chicken or 1.9 of beef, using <a href="https://ourworldindata.org/grapher/energy-efficiency-of-meat-and-dairy-production">Alexander et al. via Our World in Data</a>. Feed can include grass and byproducts people cannot eat. This estimates energy flows. It doesn't tell you how much cropland or pasture is needed.</p>
<p>For an illustrative farm budget we model all plant food and feed as grain from one <a href="https://sja.aup.edu.pk/sj_pdf/2.pdf#page=6">maize trial, Table IV</a>. Conventional tillage used 1,092.2 MJ of diesel and 10,674 MJ of fertilizer energy per 83,109.39 MJ of grain. Actual feed mixes and farming practices vary widely. We assume all biomass is available as food or feed and omit residues, transport, processing, refrigeration and food waste.</p>
<p>Blue streams show energy spent growing and cooking food. These inputs don't add calories to the food. Cooking assumes a steady 1 kW load for the time you choose. 1 kWh equals about 860 kcal.</p>
</details></div>
</footer>`

const group=(x:number,y:number,art:string)=>`<g transform="translate(${x} ${y})" fill="none" stroke="#382f22" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3">${art}</g>`
const label=(x:number,y:number,title:string,val:string)=>`<text x="${x}" y="${y}">${title}<tspan x="${x}" dy="22">${val}</tspan></text>`

// One dash period in one second on every path. Offset the individual lanes
// across the local normal of each bend so the dots stay inside the ribbon.
function bend(x:number,y:number,r:number,end:number,offset=0){
 const radius=r-offset
 return `M${x} ${y+offset} a${radius} ${radius} 0 0 1 ${radius} ${radius} V${end}`
}
function loss(turn:[number,number,number,number],width:number,color:string){
 return stream(bend(...turn),width,color,turn)
}
function stream(path:string,w:number,color:string,turn?:[number,number,number,number]){
 if(w<=0)return ''
 const lanes=Math.max(1,Math.floor(w/9))
 const dots=repeat(lanes,k=>{
   const offset=(k-(lanes-1)/2)*w/lanes
   const lane=turn?bend(...turn,offset):path
   const shift=turn?"":`translate(0 ${offset})`
   return `<path class="spark" d="${lane}" transform="${shift}" stroke="#fffdf1" stroke-linecap="round" stroke-width="${Math.min(w*.75,3)}" stroke-dasharray="2 42" style="animation-delay:-${(k*.618+k*k*.113)%1}s"/>`
 })
 return `<g fill="none"><path d="${path}" stroke="${color}" stroke-width="${w}"/>${dots}</g>`
}
const kcal=(v:number)=>fmt(v)+' kcal'
const kWh=(v:number)=>(v<8600?(v*4.184/3600).toFixed(1):fmt(v*4.184/3600))+' kWh'
function draw(){
 const [name,eff]=foods[choice]!
 history.replaceState(null,'','#'+name.toLowerCase()+'-'+portion+'-'+minutes)
 const animal=choice?portion:0
 const feed=animal/eff, direct=2400-animal, total=direct+feed
 const unit=128/total, d=direct*unit, f=feed*unit, out=animal*unit
 const diesel=total*1092.2/83109.39, fertilizer=total*10674/83109.39
 const cooking=minutes/60*3600/4.184
 const solar=total*100
 const side=(x:number,end:number,v:number)=>v? `<g transform="translate(${x} 386) rotate(-90)">${stream('M0 0 H'+(386-end),v*unit,'#5797a4')}</g>`:''
 el('chart').innerHTML=`<svg viewBox="0 0 1160 445" role="img" aria-label="${kWh(solar)} of sunlight for ${kcal(direct)} of plants and ${kcal(animal)} of ${name.toLowerCase()}.">
 ${stream('M85 140 H152',128,'#ffd57b')}
 ${loss([152,140.64,88,275],126.72,'#ffd57b')}
 ${stream('M152 76.64 H330',1.28,'#df9f16')}
 <g stroke="#534128" stroke-width="2"><path d="M309 62l-9 29 M316 62l-9 29"/></g>
 ${stream('M332 140 H410',128,'#ffd57b')}
 ${stream(`M410 ${76+d/2} C545 ${76+d/2} 560 ${60+d/2} 720 ${60+d/2} S910 110 1060 110`,d,'#a5c774')}
 ${animal?`${stream(`M410 ${204-f/2} C538 ${204-f/2} 580 212 720 212`,f,'#8eb478')}
 ${stream(`M720 ${212-f/2+out/2} C875 ${212-f/2+out/2} 885 ${110+(d+out)/2} 1060 ${110+(d+out)/2}`,out,'#ed9060')}
 ${loss([720,212+out/2,125,351],f-out,'#daac87')}
 ${group(720,212,choice===1||choice===4?cow:hen)}
 ${label(720,302,name,kcal(animal))}
 ${label(564,289,'Animal feed',kcal(feed))}
 ${label(845,374,'Heat, manure & other tissue',kcal(feed-animal))}`:''}
 ${group(88,140,sun)}${group(410,140,wheat)}${group(1060,110,bowl)}
 ${label(87,252,'Sunlight',kWh(solar))}
 ${label(411,248,'Plants grown',kcal(total))}
 ${label(720,24,'Plants eaten directly',kcal(direct))}
 ${label(1060,215,'Your day','2,400 kcal')}
 ${label(233,37,'1% stored',kWh(total))}
 <text class="zoom" x="377" y="58">×100 scale</text>
 ${label(237,302,'99% heat & reflection',kWh(solar*.99))}
 ${side(355,282,diesel)}${side(480,282,fertilizer)}${side(1060,258,cooking)}
 ${label(355,407,'Farm diesel',kcal(diesel))}
 ${label(480,407,'Fertilizer',kcal(fertilizer))}
 ${label(1060,407,'Cooking',kcal(cooking))}
 </svg>`
 el('plants').textContent=kcal(direct)+' plants'
 el('animal').textContent=choice?kcal(animal)+' '+name.toLowerCase():''
 const slider=el('portion') as HTMLInputElement
 slider.disabled=!choice
 slider.style.setProperty("--share",animal/24+"%")
 slider.value=String(animal)
 slider.setAttribute('aria-valuetext',el('animal').textContent)
 const bar=(val:number,text:string)=>`<div class="bar">${text}<i style="width:${val/Math.max(6000,total)*100}%"></i><span>${kWh(val*100)}</span></div>`
 el('compare').innerHTML=bar(2400,'Plants only')+bar(total,'Your day')
 el('cost').textContent=kcal(diesel+fertilizer+cooking)+' for farming and cooking'
 document.querySelectorAll('[data-food]').forEach((b,j)=>b.setAttribute('aria-pressed',String(choice===j)))
}
document.querySelectorAll('[data-food]').forEach((b,i)=>b.addEventListener('click',()=>{
 choice=i
 if(!portion)portion=400
 draw()

}))
el('portion').oninput=e=>{portion=Number((e.target as HTMLInputElement).value);draw()}
el('minutes').onchange=e=>{minutes=Number((e.target as HTMLSelectElement).value);draw()}
function pause(stop:boolean){
 el('chart').classList.toggle('paused',stop)
 el('pause').textContent=stop?'▶ Play':'Ⅱ Pause'
}
el('pause').onclick=()=>pause(!el('chart').classList.contains('paused'))
pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
draw()
