import grid from './grid.json'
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
const diets = {
  'Mixed': [1740, 240, 100, 200, 120],
  'Meat-heavy': [1320, 220, 110, 350, 400],
  'No beef': [1820, 230, 100, 250, 0],
  'Vegetarian': [1980, 290, 130, 0, 0],
  'Vegan': [2400, 0, 0, 0, 0],
} as const
const sources = ['Coal','Gas','Oil','Nuclear','Solar','Wind','Hydro','Other renewables']
const colors = ['#655f60','#b27149','#887467','#9069a8','#d09a0a','#448e87','#4975ae','#6e943d']
const kWh=(v:number)=>fmt(v*4.184/3600)+' kWh'
const scaled=(art:string,size:number)=>`<g transform="scale(${size})">${art}</g>`
const pot = `<path fill="#9dcaca" d="M-31 -10 H31 V12 Q31 24 21 24 H-21 Q-31 24 -31 12Z"/>
<path d="M-31 0H-40V-5H-31 M31 0H40V-5H31 M-34 -11H34 Q30 -22 0 -22 Q-30 -22 -34 -11Z" fill="#5797a4"/>
<path d="M-6 -22V-27H6V-22 M-36 29H36"/>`
const params=new URLSearchParams(location.hash.slice(1))
function select(key:string,items:string[],fallback:string){
 const current=params.get(key) || fallback
 return `<select id="${key}">${items.map(n=>`<option ${n===current?'selected':''}>${n}</option>`).join('')}</select>`
}
el('app').innerHTML=`
<header><h1>It all comes from the <em>Sun</em></h1>
<label>Daily diet ${select('diet',Object.keys(diets),'Mixed')}</label>
<label>Cooking in ${select('country',Object.keys(grid),'Poland')}</label></header>
<section id="chart" aria-live="polite"></section>
<footer><button id="pause"></button>
<details><summary>Model &amp; sources</summary>
<p>Each example diet adds up to 2,400 kcal. These are illustrative menus independent of the country. Select a country to change the electricity powering the stove.</p>
<p>The gold ribbon shows total sunlight falling on the growing area over the season. We assume 1% becomes plant biomass, near the upper end of <a href="https://academic.oup.com/jxb/article/66/21/6535/2893306">seasonal estimates for annual crops</a>. Beyond the scale break, ribbons are 100 times wider per unit of energy. Each diet is scaled to fit. Cooking sources are magnified separately to show the mix.</p>
<p>For every 100 kcal of feed, we count 24 kcal of milk, 19 of eggs, 13 of chicken or 1.9 of beef, using <a href="https://ourworldindata.org/grapher/energy-efficiency-of-meat-and-dairy-production">Alexander et al. via Our World in Data</a>. Feed can include grass and byproducts people cannot eat.</p>
<p>We model plant food and feed using one <a href="https://sja.aup.edu.pk/sj_pdf/2.pdf#page=6">maize trial, Table IV</a>. Conventional tillage used 1,092.2 MJ of diesel and 10,674 MJ of fertilizer energy per 83,109.39 MJ of grain. Petroleum diesel and gas-based nitrogen fertilizer are illustrative pathways. <a href="https://www.iea.org/reports/ammonia-technology-roadmap/executive-summary">Ammonia can also come from coal</a>. These farm assumptions stay fixed. We omit crop residues, transport, processing, refrigeration and food waste.</p>
<p>The stove uses an assumed 0.5 kWh (430 kcal) per day. Shares use 2024 domestic electricity generation from <a href="https://github.com/owid/energy-data">Our World in Data and Ember</a>, without adjusting for trade, time of day or grid losses. The four largest sources are shown individually. The remaining sources are grouped. Farm and cooking inputs support production without adding calories to the food.</p>
</details></footer>`
const diet=el('diet') as HTMLSelectElement
const country=el('country') as HTMLSelectElement
function electricity(){
 const mix=grid[country.value as keyof typeof grid]
 const ranking=mix.map((pct,i)=>({pct,name:sources[i]!,color:colors[i]!})).filter(s=>s.pct>0).sort((a,b)=>b.pct-a.pct)
 const rows=ranking.slice(0,4)
 if(ranking.length>4)rows.push({name:'Other',color:'#847f72',pct:ranking.slice(4).reduce((a,s)=>a+s.pct,0)})
 let edge=437
 return rows.map(({name,pct,color},i)=>{
   const y=457+(i-(rows.length-1)/2)*27
   const width=pct*.4
   const end=edge+width/2
   edge+=width
   return `${stream(`M926 ${y} C1000 ${y} 998 ${end} 1110 ${end}`,width,color)}
   <text x="915" y="${y+5}" class="source" style="text-anchor:end">${name}  ${pct<.1?'&lt;0.1':+pct.toFixed(1)}%</text>`
 }).join('')
}
function draw(){
 const amounts=diets[diet.value as keyof typeof diets]
 const plants=amounts[0]
 const feed=amounts.reduce<number>((sum,n,i)=>sum+n/foods[i]![1],0)-plants
 const total=plants+feed, unit=128/total
 const cropWidth=plants*unit, feedWidth=feed*unit
 const edible=(2400-plants)*unit, waste=feedWidth-edible
 const cooking=1800/4.184
 const solar=total*100
 const diesel=total*1092.2/83109.39, fertilizer=total*10674/83109.39
 // Stack the edible streams where they leave the animals and enter the bowl.
 let origin=242-feedWidth/2
 let target=157-2400*unit/2
 const branches=amounts.map((n,i)=>{
   const y=i?58+i*72:Math.max(58,10+cropWidth/2)
   const w=n*unit
   const start=i?origin+w/2:81+w/2
   const end=target+w/2
   target+=w
   if(i) origin+=w
   const path=i?`M588 ${start} C682 ${start} 690 ${y} 763 ${y}`:
     `M362 ${start} C480 ${start} 505 ${y} 763 ${y}`
   const ribbon=stream(path+` H866 C975 ${y} 979 ${end} 1110 ${end}`,w,i?'#e98d54':'#a6c76f')
   return ribbon+`<g opacity="${n?1:.42}">${group(754,y,scaled(icons[i]!,0.84))}
   ${label(831,y-7,foods[i]![0],kcal(n))}</g>`
 }).join('')
 const input=(x:number,y:number,v:number,to:number)=>`<g transform="translate(${x} ${y}) rotate(-90)">
 ${stream(`M0 0 H34 C115 0 96 ${to-x} ${y-225} ${to-x} Q${y-170} ${to-x} ${y-145} ${362-x}`,v*unit,'#5797a4')}</g>`
 el('chart').innerHTML=`<svg viewBox="0 0 1210 565" role="img" aria-label="${diet.value} day in ${country.value}. ${kWh(solar)} sunlight, ${kcal(feed)} animal feed. ${amounts.map((n,i)=>foods[i]![0]+' '+kcal(n)).join(', ')}">
 ${stream('M83 145 H131',128,'#ffd57b')}
 ${loss([131,145.64,85,299],126.72,'#ffd57b')}
 ${stream('M131 81.64 H294',1.28,'#cc8d00')}
 <path stroke="#534128" stroke-width="2" d="M285 68l-9 27 M293 68l-9 27"/>
 ${stream('M295 145 H362',128,'#ffd57b')}
 ${stream(`M362 ${209-feedWidth/2} C463 ${209-feedWidth/2} 487 242 588 242`,feedWidth,'#8eb478')}
 ${feed?loss([588,242+edible/2,80,463],waste,'#d7ad87'):''}
 ${branches}
 ${input(237,468,diesel,302)}
 ${input(464,468,fertilizer,432)}
 <g transform="translate(1110 457) rotate(-90)">${stream('M0 0 H300',cooking*unit,'#5797a4')}</g>
 ${electricity()}
 ${group(83,145,scaled(sun,.92))}${group(362,145,wheat)}${group(1110,157,bowl)}
 ${label(77,256,'Sunlight',kWh(solar))}
 ${label(200,40,'1% stored',kWh(total))}
 <text class="zoom" x="350" y="61">×100 scale</text>
 ${label(181,326,'Heat & reflection',kWh(solar*.99))}
 ${label(369,251,'Plants grown',kcal(total))}
 ${label(1110,53,'Your day','2,400 kcal')}
 ${feed?`${group(565,233,scaled(cow,.8))}${group(612,263,scaled(hen,.65))}
 ${label(552,331,'Animal feed',kcal(feed))}
 ${label(652,492,'Heat, manure', '& other tissue')}
 <text x="652" y="535" class="amount">${kcal(feed-2400+plants)}</text>`:''}
 ${label(237,495,'Farm diesel',kcal(diesel))}
 ${label(464,495,'Fertilizer',kcal(fertilizer))}
 <text x="237" y="542" class="zoom">from petroleum</text>
 <text x="464" y="542" class="zoom">using natural gas</text>
 ${group(1110,457,pot)}
 ${label(1110,514,'Electric stove','0.5 kWh')}
 <text x="998" y="369" class="grid">2024 electricity mix</text>
 </svg>`
 history.replaceState(null,'','#'+new URLSearchParams({diet:diet.value,country:country.value}))
}
diet.onchange=country.onchange=draw
function pause(stop:boolean){
 el('chart').classList.toggle('paused',stop)
 el('pause').textContent=stop?'▶ Play':'Ⅱ Pause'
}
el('pause').onclick=()=>pause(!el('chart').classList.contains('paused'))
pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
draw()
