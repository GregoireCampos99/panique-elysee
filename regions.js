'use strict'
const regionSum=xs=>xs.reduce((a,b)=>a+b,0)
// Fictional electorate sizes and relative affinities in engine faction order.
// Allocate each faction once so every candidate and abstention total is conserved.
const regionMix=[
 ['Auvergne-Rhône-Alpes',81,9,11,9,11,13,10],
 ['Bourgogne-Franche-Comté',28,11,8,10,9,12,14],
 ['Bretagne',34,8,15,14,14,9,5],
 ['Centre-Val de Loire',26,10,8,10,11,12,12],
 ['Corse',3,6,7,7,8,16,15],
 ['Grand Est',56,8,8,8,10,13,16],
 ['Hauts-de-France',60,16,6,9,7,8,18],
 ['Île-de-France',123,14,16,12,13,8,5],
 ['Normandie',33,12,9,11,10,10,12],
 ['Nouvelle-Aquitaine',61,10,12,14,12,10,8],
 ['Occitanie',61,14,13,12,8,8,12],
 ['Pays de la Loire',39,7,11,10,15,14,7],
 ['Provence-Alpes-Côte d’Azur',51,8,8,7,8,14,18],
 ['Guadeloupe',4,16,8,14,6,7,13],
 ['Martinique',4,15,9,16,7,6,12],
 ['Guyane',3,17,12,10,6,7,11],
 ['La Réunion',9,18,8,12,6,7,15],
 ['Mayotte',3,6,5,8,9,14,19]
]
const regionFactors=regionMix.map(([name,size,...mix])=>({
 name, fractions:mix.map((x,f)=>size*x/regionSum(regionMix.map(row=>row[1]*row[f+2])))
}))
function regionalVotes(votes,runoff){
 return regionFactors.map(({name,fractions})=>{
  const allocate=row=>regionSum(row.map((x,f)=>x*fractions[f]))
  const first=votes.map(allocate)
  const final=runoff?.totals.map((_,k)=>allocate(runoff.byFaction.map(row=>row[k])))
  return {name,first,final,total:regionSum(first)}
 })
}
if(typeof module!=='undefined')module.exports.regionalVotes=regionalVotes

// Each faction percentage is conditional on that faction, not a share of all ballots.
function regionalProfile(shares,national,format){
 const rows=regionFactors.map(({name,fractions})=>{
  const mass=fractions.map((x,i)=>x*weights[i])
  return {name,value:regionSum(mass.map((x,i)=>x*shares[i]))/regionSum(mass)}
 }).sort((a,b)=>b.value-a.value)
 const delta=new Intl.NumberFormat(L('fr-FR','en-GB'),{maximumFractionDigits:1,signDisplay:'exceptZero'})
 const line=({name,value})=>`<div class="geo-line" style="--region-share:${value}%"><span>${name}</span><b>${format(value)}</b><span>${delta.format(value-national)} pt</span></div>`
 const highlights=rows[0].value-rows[17].value<1e-8
  ?L('Score identique partout','Same share in every region')
  :`<div><strong>${L('Bastions','Strongholds')}</strong>${rows.slice(0,3).map(line).join('')}</div>
  <div><strong>${L('Terres de conquête','Weakest regions')}</strong>${rows.slice(-3).reverse().map(line).join('')}</div>`
 return {highlights:`<div class="geo-summary">${highlights}</div>`,
  table:`<div class="geo-table"><strong>France · ${format(national)}</strong> · ${L('Écart en points · simulation','Point gap · simulation')}${rows.map(line).join('')}</div>`}
}
function profileSwitch(){
 return ['Factions',L('Démographie','Demographics'),L('Régions','Regions')].map((label,i)=>
  `<button type="button" data-breakdown="${i}" aria-pressed="${i===0}">${label}</button>`).join('')
}
if(typeof document!=='undefined')document.addEventListener('click',event=>{
 const button=event.target.closest('[data-breakdown]')
 if(!button)return
 const panel=button.closest('.voter-tabs')
 panel.dataset.view=button.dataset.breakdown
 for(const item of panel.querySelectorAll('[data-breakdown]'))item.setAttribute('aria-pressed',String(item===button))
 panel.querySelector('.geo-table').scrollTop=0
})

// Schematic hexagonal-France layout. Overseas regions have their own row.
const mapTiles=['ARA:4:4','BFC:5:3','BRE:1:2','CVL:3:3','COR:6:6','GES:5:2','HDF:4:1','IDF:4:2','NOR:3:2','NAQ:2:4','OCC:3:5','PDL:2:3','PAC:5:5','GUA:1:7','MTQ:2:7','GUF:3:7','REU:4:7','MAY:5:7']
function electionMap(root,regions,labels,active,previous,night=false){
 if(!root?.querySelector)return
 const candidates=Object.keys(labels).filter(i=>labels[i]&&regions.some(r=>r[i]>0)).map(Number)
 const leader=r=>candidates.reduce((a,b)=>r[b]>r[a]?b:a)
 let shown=night?0:18,selected=0
 root.innerHTML=`<summary>${L('Carte électorale','Election map')}</summary>
 <select aria-label="${L('Afficher','Show')}"><option value="-1">${L('En tête','Leaders')}</option>${candidates.map(i=>`<option value="${i}">${labels[i]}</option>`).join('')}</select>
 <div class="tiles"></div><p aria-live="polite"></p>
 ${night?`<button type="button" data-count="1">${L('Dépouiller une région','Count next region')}</button> <button type="button" data-count="18">${L('Tout révéler','Reveal all')}</button>`:''}
 <small>${L('Simulation · ★ changement de tête · écart depuis le dernier relevé','Simulation · ★ lead changed · change since last snapshot')}</small>`
 const select=root.querySelector('select'),grid=root.querySelector('.tiles'),note=root.querySelector('p')
 const number=new Intl.NumberFormat(L('fr','en'),{maximumFractionDigits:1})
 const diff=new Intl.NumberFormat(L('fr','en'),{maximumFractionDigits:1,signDisplay:'exceptZero'})
 const tiles=mapTiles.map((code,i)=>{
  const [abbr,col,row]=code.split(':'),b=document.createElement('button')
  b.type='button';b.style.gridArea=row+' / '+col;b.dataset.tile=abbr
  b.onclick=()=>{selected=i;update()};grid.append(b);return b
 })
 function update(){
  const pick=+select.value
  tiles.forEach((b,i)=>{
   const id=pick<0?leader(regions[i]):pick,share=regions[i][id],old=previous?.[i]
   const changed=old&&old.length===regions[i].length&&leader(old)!==leader(regions[i])
   const gap=old?.[id]==null?'':' ('+diff.format(share-old[id])+' pt)'
   const text=regionMix[i][0]+' · '+(i>=shown?'…':labels[id]+' '+number.format(share)+'%'+gap+(changed?' ★':''))
   b.disabled=i>=shown;b.setAttribute('aria-label',text);b.setAttribute('aria-pressed',String(selected===i))
   b.style.background=i>=shown?'#343648':pick<0?'hsl('+id*137.5+' 55% 29%)':'hsl(213 75% '+(15+Math.min(29,share*.62))+'%)'
   b.innerHTML=b.dataset.tile+(i<shown&&changed?'★':'')+'<br>'+(i>=shown?'…':pick<0?labels[id].split(' ').at(-1).slice(0,4):Math.round(share)+'%')
   if(i===selected)note.textContent=text
  })
  root.querySelectorAll('[data-count]').forEach(b=>b.disabled=shown===18)
 }
 select.onchange=update
 root.querySelectorAll('[data-count]').forEach(b=>b.onclick=()=>{shown=Math.min(18,shown+Number(b.dataset.count));selected=shown-1;update()})
 update()
}
function geographicElectionMap(root,regions,labels,colors,previous,night=false,view={}){
 const candidates=Object.keys(labels).filter(i=>labels[i]&&regions.some(r=>r[i]>0)).map(Number)
 const ranks=regions.map(shares=>[...candidates].sort((a,b)=>shares[b]-shares[a]))
 const size=franceMap.length
 let shown=night?(view.shown??0):size
 let selected=view.selected??0
 root.innerHTML=`<summary>${L('Carte électorale','Election map')}</summary>
 <select aria-label="${L('Afficher','Show')}"><option value="-1">${L('En tête','Leaders')}</option>${candidates.map(i=>`<option value="${i}">${labels[i]}</option>`).join('')}</select>
 <svg class="panique-france-map" viewBox="0 0 300 306" role="group" aria-label="${L('Régions françaises','French regions')}">
 <text class="map-inset-label" x="7" y="245">${L('Outre-mer','Overseas')}</text>
 ${franceMap.map(({abbr,path,x,y,inset},i)=>`<g role="button" data-map-region="${i}">
 <title></title>${inset==null?'':`<rect class="map-inset" x="${inset}" y="249" width="55" height="55" rx="4"/>`}
 <path d="${path}" fill-rule="evenodd"/><text class="map-label" x="${x}" y="${y}">${abbr}</text></g>`).join('')}
 </svg>
 <p aria-live="polite"></p>
 ${night?`<button type="button" data-count="1">${L('Dépouiller une région','Count next region')}</button> <button type="button" data-count="${size}">${L('Tout révéler','Reveal all')}</button>`:''}
 <small>${L('★ changement de tête · Fonds de carte','★ lead changed · Map data')} <a href="https://www.data.gouv.fr/datasets/contours-administratifs">IGN / data.gouv.fr (ODbL)</a></small>`
 const select=root.querySelector('select'),note=root.querySelector('p')
 const areas=[...root.querySelectorAll('[data-map-region]')]
 const counters=[...root.querySelectorAll('[data-count]')]
 const number=new Intl.NumberFormat(L('fr','en'),{maximumFractionDigits:1})
 const diff=new Intl.NumberFormat(L('fr','en'),{maximumFractionDigits:1,signDisplay:'exceptZero'})
 select.value=String(candidates.includes(view.candidate)?view.candidate:-1)
 function update(){
  const pick=+select.value
  Object.assign(view,{shown,selected,candidate:pick})
  note.textContent=L('Aucune région dépouillée.','No regions counted yet.')
  areas.forEach((area,i)=>{
   const shares=regions[i],old=previous?.[i],name=regionMix[i][0]
   const [leader,runner]=ranks[i]
   const visible=i<shown
   const changed=visible&&old&&candidates.some(id=>old[id]>old[leader])
   const id=pick<0?leader:pick
   const lead=shares[leader]-shares[runner]
   const shift=old?lead-(old[leader]-old[runner]):null
   const shiftText=shift==null?'':` · ${L('Évolution de l’écart','Margin change')} ${diff.format(shift)} pt`
   const focus=pick<0||pick===leader?'':` · ${labels[pick]} ${number.format(shares[pick])}%`
   const text=visible?`${name} · ${labels[leader]} ${number.format(shares[leader])}%${changed?' ★':''} · ${number.format(lead)} pt ${L('devant','ahead of')} ${labels[runner]}${shiftText}${focus}`:name+' · '+L('Non dépouillée','Uncounted')
   area.setAttribute('aria-disabled',String(!visible))
   area.setAttribute('tabindex',visible?'0':'-1')
   area.setAttribute('aria-label',text)
   area.setAttribute('aria-pressed',String(visible&&selected===i))
   area.querySelector('title').textContent=text
   area.querySelector('.map-label').textContent=franceMap[i].abbr+(changed?'★':'')
   area.style.setProperty('--region-color',visible?colors[id]:'#303648')
   area.style.setProperty('--region-strength',pick<0||!visible?'100%':`${20+shares[id]*.8}%`)
   if(visible&&selected===i)note.textContent=text
  })
  counters.forEach(button=>{button.disabled=shown===size})
 }
 areas.forEach((area,i)=>{
  area.onclick=()=>{if(i<shown){selected=i;update()}}
  area.onkeydown=event=>{
   if(event.key==='Enter'||event.key===' '){event.preventDefault();area.onclick()}
  }
 })
 select.onchange=update
 counters.forEach(button=>{button.onclick=()=>{
  shown=Math.min(size,shown+Number(button.dataset.count))
  selected=shown-1
  update()
 }})
 update()
}
function mapShares(votes){
 return regionalVotes(votes).map(r=>r.first.map(v=>100*v/r.total))
}
if(typeof module!=='undefined')module.exports.regionFactors=regionFactors
