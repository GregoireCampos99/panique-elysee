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
 const line=({name,value})=>`<div class="geo-line"><span>${name}</span><b>${format(value)}</b><span>${delta.format(value-national)} pt</span></div>`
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
