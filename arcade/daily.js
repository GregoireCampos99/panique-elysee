'use strict'
// UTC dates keep shared links replayable even after the challenge rotates.
function dailyDraw(date){
 const day=Date.parse(date+'T00:00:00Z')/86400000
 if(!/^20\d\d-\d\d-\d\d$/.test(date)||!Number.isInteger(day)||new Date(day*86400000).toISOString().slice(0,10)!==date)return null
 const seed=Math.imul(day,2654435761)>>>0
 const game=day%4,slot=Math.floor(day/4)
 const pair=n=>[slot%n,(slot+1+seed%(n-1))%n]
 const ids=[0,1,2,3,4,5,6,7,8,11,12,13]
 return {date,seed,game,course:pair(9),fight:pair(ids.length).map(i=>ids[i]),candidate:[0,1,2,3,4,5,6,7,9,10,13,18][slot%12]}
}
if(typeof module!=='undefined')module.exports=dailyDraw
else{
 const today=dailyDraw(new Date().toISOString().slice(0,10))
 const params=new URLSearchParams(location.search)
 const draw=dailyDraw(params.get('daily')||'')
 const script=document.currentScript
 const current=Number(script.dataset.game)
 const title=d=>L(['Gagner la présidentielle','Terminer les quatre niveaux','Gagner le duel en mode normal','Remporter la présidence en solo'],['Win the election','Clear all four stages','Win the duel on Normal','Win the presidency independently'])[d.game]
 function link(d){
  const url=new URL(['../index.html','play.html?game=course&controls=jump1','fight.html?controls=dock1','novel.html'][d.game],script.src)
  url.searchParams.set('daily',d.date);url.searchParams.set('lang',L('fr','en'));url.searchParams.set('v',['78','74','61','61'][d.game])
  return url.href
 }
 window.showDaily=()=>{
  const host=document.getElementById('dailyLink')
  if(!host)return
  host.href=link(today)
  host.textContent=L('Défi du jour','Daily challenge')+' · '+today.date+' · '+title(today)+(arcadeProgress.get('won.'+today.date)?' ✓':'')
 }
 if(draw&&draw.game===current&&!location.hash){
  let seed=draw.seed
  window.arcadeDaily={...draw,reset(){seed=draw.seed},random:()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),
   result(host,won,detail){
    if(won)arcadeProgress.set('won.'+draw.date,'1')
    host.querySelector('.dailyResult')?.remove()
    const area=document.createElement('div'),button=document.createElement('button')
    area.className='dailyResult'
    const text='République Arcade · '+draw.date+' · '+title(draw)+' · '+(won?'✓':'✗')+' '+detail+'\n'+link(draw)
    area.append(L('Défi du jour','Daily challenge')+(won?' ✓ ':' ✗ ')+detail+' ')
    button.textContent=L('Copier le résultat','Copy result')
    button.onclick=async e=>{
     e.stopPropagation()
     try{await navigator.clipboard.writeText(text);button.textContent=L('Copié !','Copied!')}
     catch{window.prompt(L('Copiez ce résultat','Copy this result'),text)}
    }
    area.append(button);host.append(area)
   }}
  const banner=document.createElement('div')
  banner.style.cssText='padding:8px;text-align:center;color:#ffdf87;background:#201e38;font:bold 14px Arial'
  banner.textContent=draw.date+' · '+title(draw)
  document.body.prepend(banner)
 }
}
