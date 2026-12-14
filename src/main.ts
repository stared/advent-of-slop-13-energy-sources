import { symbols } from './symbols'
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

// A vertical slice of a ribbon always measures the same energy, even on bends.
// Identical monotone x coordinates on both edges keep splits from folding back.
type Point = [number,number]
const unit=0.007 // SVG units per kcal for every diet, after the sunlight break
function stream(points:Point[],width:number,color:string){
 if(width<=0) return ''
 const path=(pts:Point[],offset:number)=>{
   let [x,y]=pts[0]!
   let d=`M${x} ${y+offset}`
   for(const [nextX,nextY] of pts.slice(1)){
     const mid=(x+nextX)/2
     d+=` C${mid} ${y+offset} ${mid} ${nextY+offset} ${nextX} ${nextY+offset}`
     x=nextX
     y=nextY
   }
   return d
 }
 const edges=path(points,-width/2)+path([...points].reverse(),width/2).replace('M','L')+'Z'
 const lanes=Math.max(1,Math.floor(width/9))
 // Keep a moving marker visible even when the ribbon is below pixel size.
 const dots=repeat(lanes,k=>{
   const offset=((k+.5)/lanes-.5)*width
   return `<path class="spark" d="${path(points,offset)}" fill="none" stroke="${width<1.6?color:'#fffdf1'}" stroke-linecap="round" stroke-width="${width<1.6?2.3:Math.min(width*.72,3)}" stroke-dasharray="2 42" style="animation-delay:-${(k*.618+k*k*.113)%1}s"/>`
 })
 return `<path fill="${color}" d="${edges}"/>${dots}`
}
const kcal=(v:number)=>fmt(v)+' kcal'
const diets = {
  'Mixed': [1740, 240, 100, 200, 120],
  'Meat-heavy': [1320, 220, 110, 350, 400],
  'No beef': [1820, 230, 100, 250, 0],
  'Vegetarian': [1980, 290, 130, 0, 0],
  'Vegan': [2400, 0, 0, 0, 0],
} as const
const sources = ['Coal','Natural gas','Petroleum','Nuclear','Solar','Wind','Hydro','Other renewables']
const colors = ['#655f60','#b27149','#887467','#9069a8','#d09a0a','#448e87','#4975ae','#6e943d']
const symbol=(name:string,x:number,y:number,size=.85)=>group(x,y,scaled(symbols[name]!,size))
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
<p>The gold ribbon shows total sunlight falling on the growing area over the season. We assume 1% becomes plant biomass, near the upper end of <a href="https://academic.oup.com/jxb/article/66/21/6535/2893306">seasonal estimates for annual crops</a>. Beyond the scale break, ribbons are 100 times wider per unit of energy. All diets use the same scale. The vertical thickness of each ribbon measures energy. Moving dots mark direction and remain visible on very thin ribbons. Farm inputs and electricity exit as separate energy costs, without adding food calories.</p>
<p>For every 100 kcal of feed, we count 24 kcal of milk, 19 of eggs, 13 of chicken or 1.9 of beef, using <a href="https://ourworldindata.org/grapher/energy-efficiency-of-meat-and-dairy-production">Alexander et al. via Our World in Data</a>. Feed can include grass and byproducts people cannot eat.</p>
<p>We model plant food and feed using one <a href="https://sja.aup.edu.pk/sj_pdf/2.pdf#page=6">maize trial, Table IV</a>. Conventional tillage used about 13 kcal of diesel and 128 kcal of fertilizer energy per 1,000 kcal of grain. The model assigns the entire fertilizer energy budget to natural gas and the diesel budget to petroleum, without refining losses. These are illustrative pathways. <a href="https://www.iea.org/reports/ammonia-technology-roadmap/executive-summary">Ammonia can also come from coal</a>. These farm assumptions stay fixed. We omit crop residues, transport, processing, refrigeration and food waste.</p>
<p>The stove uses an assumed 430 kcal per day. Shares use 2024 domestic electricity generation from <a href="https://github.com/owid/energy-data">Our World in Data and Ember</a>, without adjusting for trade, time of day or grid losses. Percentages measure electricity output. For the input ribbons we estimate fuel and nuclear heat using <a href="https://www.eia.gov/electricity/annual/table.php?t=epa_08_01.html">2024 US power plant heat rates</a> for every country. Renewables enter at their electricity output. The difference leaves as power plant heat. Small sources are grouped after accounting for conversion. Farm and cooking inputs support production without adding calories to the food.</p>
</details></footer>`
const diet=el('diet') as HTMLSelectElement
const country=el('country') as HTMLSelectElement
const stoveEnergy=1800/4.184
const mealWidth=2400*unit
const powerWidth=stoveEnergy*unit
const stoveY=165
const blue='#47899c'
// Gas and petroleum each have a single source. The plant consumes thermal
// energy, while the country percentages describe its electrical output.
function energyInputs(diesel:number,fertilizer:number,farmTop:number){
 const mix=grid[country.value as keyof typeof grid]
 const sum=mix.reduce((a,b)=>a+b,0)
 const heatRates=[10777,7754,11200,10443]
 const entries=mix.map((value,i)=>{
   const pct=value*100/sum
   const heat=heatRates[i]
   const energy=stoveEnergy*pct/100*(heat?heat/3412.14:1)
   return {pct,energy,name:sources[i]!,color:colors[i]!}
 })
 const gas=entries[1]!, oil=entries[2]!
 const rest=entries.filter((s,i)=>i!==1&&i!==2&&s.pct>0).sort((a,b)=>b.pct-a.pct)
 const rows=[gas,oil,...rest.slice(0,4)]
 if(rest.length>4){
   const tail=rest.slice(4)
   rows.push({name:'Other',color:'#847f72',pct:tail.reduce((a,r)=>a+r.pct,0),energy:tail.reduce((a,r)=>a+r.energy,0)})
 }
 const input=rows.reduce((v,r)=>v+r.energy,0)
 const heat=Math.max(0,input-stoveEnergy)
 const top=526-powerWidth/2
 let edge=top
 const paths=rows.map(({name,pct,color,energy},i)=>{
   const y=461+i*27
   const width=energy*unit
   const end=edge+width/2
   edge+=width
   const shared=i<2
   const farm=i===0?fertilizer:diesel
   const sourceY=i===0?327:391
   const farmEnd=farmTop+(i===0?fertilizer/2:fertilizer+diesel/2)*unit
   const farmWidth=farm*unit
   const amount=pct>0&&pct<.1?'&lt;0.1':+pct.toFixed(1)
   return `
    ${shared?`
     ${stream([[121,sourceY],[156,sourceY]],width+farmWidth,color)}
     ${stream([[156,sourceY-width/2],[306,sourceY-width/2],[382,farmEnd]],farmWidth,color)}
     ${label(58,sourceY-7,name,kcal(farm+energy))}
     ${label(237,sourceY-7,i===0?'Fertilizer':'Farm diesel',kcal(farm))}
    `:''}
    ${stream(shared?[[156,sourceY+farmWidth/2],[i===0?235:200,y-3],[320,y],[412,y],[558,end]]:[[323,y],[412,y],[558,end]],width,color)}
    <text x="302" y="${y+5}" class="source" style="text-anchor:end">${name}</text>
    ${symbol(name,321,y,.51)}
    ${shared?symbol(name,128,sourceY)+symbol(i===0?'fertilizer':'diesel',306,sourceY-width/2):''}
    <text x="370" y="${y+5}" class="source">${amount}%</text>`
 }).join('')
 return paths+
 stream([[558,526],[823,526],[1020,stoveY+(mealWidth+powerWidth)/2]],powerWidth,blue)+
 stream([[558,top+powerWidth+heat*unit/2],[798,612]],heat*unit,'#b49a86')+
 (heat>0.001?symbol('heat',798,612)+label(902,606,'Power plant heat',kcal(heat)):'')+
 symbol('generator',558,526,1.05)+symbol('electricity',710,526)+
 label(563,471,'Power generation',kcal(input))+
 '<text x="357" y="435" class="grid">2024 electricity mix</text>'
}
function draw(){
 const amounts=diets[diet.value as keyof typeof diets]
 const plants=amounts[0]
 const feed=amounts.reduce<number>((sum,n,i)=>sum+n/foods[i]![1],0)-plants
 const total=plants+feed
 const feedWidth=feed*unit
 const edible=(2400-plants)*unit, waste=feedWidth-edible
 const solar=total*100
 const diesel=total*1092.2/83109.39, fertilizer=total*10674/83109.39
 const farm=(diesel+fertilizer)*unit
 const plantTop=134-total*unit/2
 const farmTop=plantTop+total*unit
 const feedY=227
 let origin=feedY-feedWidth/2
 let target=stoveY-mealWidth/2
 const branches=amounts.map((n,i)=>{
   const y=41+i*64
   const w=n*unit
   const start=i?origin+w/2:plantTop+w/2
   const end=target+w/2
   target+=w
   if(i) origin+=w
   const ribbon=stream([[i?603:382,start],[760,y],[854,y],[1020,end]],w,i?'#d37539':'#91b95b')
   return ribbon+`<g opacity="${n?1:.42}">${group(750,y,scaled(icons[i]!,0.79))}
   ${label(822,y-7,foods[i]![0],kcal(n))}</g>`
 }).join('')
 const stored=total*unit/100
 const light=total*unit
 const lightTop=131-light/2
 const tip=lightTop+stored/2
 const svg=`
 ${stream([[69,131],[139,131]],light,'#faca63')}
 ${stream([[139,131+stored/2],[217,152]],light-stored,'#faca63')}
 ${stream([[139,tip],[218,tip],[282,134]],stored,'#c88500')}
 <path stroke="#534128" stroke-width="2" d="M288 123l-7 22 M295 123l-7 22"/>
 ${stream([[296,134],[382,134]],light,'#faca63')}


 ${stream([[382,farmTop+farm/2],[529,373]],farm,blue)}
 ${stream([[382,farmTop-feedWidth/2],[603,feedY]],feedWidth,'#8eb478')}
 ${stream([[603,feedY+edible/2],[800,379]],waste,'#d7ad87')}
 ${branches}
 ${energyInputs(diesel,fertilizer,farmTop)}
 ${stream([[1020,stoveY],[1160,stoveY]],mealWidth,'#92ae56')}
 ${stream([[1020,stoveY+(mealWidth+powerWidth)/2],[1170,277]],powerWidth,blue)}
 ${group(74,131,scaled(sun,.82))}${group(382,134,wheat)}
 ${group(1020,stoveY,pot)}${group(1160,stoveY,scaled(bowl,.85))}
 ${label(70,245,'Sunlight',kcal(solar))}
 ${symbol('stored',201,tip,.61)+label(183,tip-39,'1% stored',kcal(total))}
 <text class="zoom" x="287" y="173">×100 scale</text>
 ${symbol('escape',217,152)+label(219,265,'99% escapes',kcal(solar*.99))}
 ${label(422,13,'Plants grown',kcal(total))}
 ${label(1150,62,'Your day','2,400 kcal')}
 ${feed?`${group(579,221,scaled(cow,.78))}${group(624,248,scaled(hen,.64))}
 ${symbol('feed',492,(farmTop-feedWidth/2+feedY)/2)+label(569,108,'Animal feed',kcal(feed))}
 ${symbol('losses',800,379,1.07)+label(711,391,'Animal losses',kcal(feed-2400+plants))}`:''}


 ${symbol('farm',529,373)+label(514,413,'Farm energy',kcal(diesel+fertilizer))}
 ${symbol('heat',1170,277)+label(1143,316,'Stove heat',kcal(stoveEnergy))}
 ${label(1016,87,'Electric stove',kcal(stoveEnergy))}

 <text x="722" y="499" class="grid">Electricity · ${kcal(stoveEnergy)}</text>
 `
 el('chart').innerHTML=`<svg viewBox="0 -22 1220 675" role="img" aria-label="${diet.value} day in ${country.value}. ${kcal(solar)} sunlight, ${kcal(feed)} animal feed. ${amounts.map((n,i)=>foods[i]![0]+' '+kcal(n)).join(', ')}">${svg}</svg>`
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
