'use strict'
const $=id=>document.getElementById(id)
const names=['Macron','Chirac','Hollande','Sarkozy','Le Pen','Zemmour','de Villepin','Lisnard','Mélenchon']
// Quick and heavy entries give reach, damage, startup seconds and forward travel.
// Specials have their own timing and effects in release().
const kits=[
 [['Pivot','Pivot',65,7,.12,8],['Contrepoids','Counterweight',79,15,.32,17],['For sure','For sure']],
 [['Pépin','Pip',64,7,.12,9],['Coup de cidre','Cider smash',73,18,.35,20],['Super Menteur','Super Menteur']],
 [['Caramel','Caramel',71,6,.12,4],['Coup de flan','Custard smash',90,15,.36,6],['Vespa express','Vespa express']],
 [['Jet court','Quick spray',75,7,.125,3],['Haute pression','Power wash',100,15,.385,0],['Grand nettoyage','Jet stream']],
 [['Griffe','Claw',55,7,.095,11],['Bond félin','Cat leap',62,15,.335,38],['Neuf vies','Nine lives']],
 [['Pique','Barb',62,8,.12,11],['Coup de gueule','Outburst',82,18,.34,9],['Polémique','Uproar']],
 [['Diplomatie','Diplomacy',78,6,.125,2],['Veto','Veto',88,16,.37,10],['Immunité diplomatique','Diplomatic immunity']],
 [['Manchette','Headline',70,7,.11,5],['Édition spéciale','Extra edition',74,16,.34,20],['Flash info','News flash']],
 [['Faucille','Sickle',64,8,.125,9],['Marteau','Hammer',75,19,.39,20],['La République, c’est moi !','I am the Republic!']]
]
// One low pass per Super. Keep each fighter's damage close to the
// previous full volley. A stationary target loses exactly one segment.
const superDamage=[26,22,29,25,30,32,28,28,30,27,28,28,27,29]
// Each Super has its own horizontal footprint, used in render and hit tests.
const superWidths=[96,80,100,142,86,112,72,94,166,92,104,85,132,118]
const superWind=.29,grabRange=84
names.push('Hallyday','Dion','Royal','Riner','Glucksmann')
kits.push([['Accord','Chord',68,7,.115,7],['Solo','Solo',82,17,.34,12],['Mur du son','Sound wall']],
 [['Vibrato','Vibrato',73,6,.11,5],['Crescendo','Crescendo',88,16,.36,9],['Note de cristal','Crystal note']],
 [['Épine','Thorn',70,7,.115,6],['Poing à la rose','Rose punch',81,16,.35,13],['Désirs d’avenir','Hopes for the future']],
 [['Prise','Grip',64,8,.11,10],['Fauchage','Reap',72,19,.365,18],['Tapis tournant','Mat spin']],
 [['Expresso','Espresso',72,6,.118,6],['Amendement','Amendment',86,15,.355,11],['Vague européenne','European wave']])
applyBallots()
if(contenders)for(const i of contenders)if(i>=9)names[i]=cast[i][0].split(' ').at(-1)
const sides=['#67e5ff','#ff8094'],selection=[0,8],cost=5,ground=193
const bindings=[['KeyA','KeyD','KeyW','KeyS','KeyF','KeyG','KeyH'],['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyJ','KeyK','KeyL']]
let selecting=0,solo=true,phase='select',wins,round,fighters,objects,sparks,held={},queue=[],time,intro,freeze,stamp,elapsed,decision,ai,shake
let nightmare=null,knockout=0,koScene=null
const koDuration=3.8,koHold=.14,koLand=.78,koParty=1.05
const rosterIds=[0,1,2,3,4,5,6,7,8,11,12,13]
const walkSpeed=175
// Only the CPU's reaction intervals, reads, damage and follow-up odds vary.
const levels=[
 {names:['Facile','Easy'],delay:1.35,read:.33,damage:.68,chain:0},
 {names:['Normal','Normal'],delay:1,read:.68,damage:1,chain:.38},
 {names:['Difficile','Hard'],delay:.68,read:.92,damage:1.1,chain:.88}
]
let difficulty=0
try{
 const saved=Number(localStorage.debatLevel)
 if(levels[saved])difficulty=saved
}catch{}
$('level').onchange=()=>{
 difficulty=Number($('level').value)
 try{localStorage.debatLevel=difficulty}catch{}
}
const fighterName=a=>a.target?L(...a.target.name):names[a.id]
const roundTitle=()=>rivalry()?L(...rivalry()):nightmare?L('Cauchemar','Nightmare'):L('Manche ','Round ')+round
const moveName=(id,n)=>L(...kits[id][n])
const labels=()=>L(['Rapide','Lourde','Super'],['Quick','Heavy','Super'])
const sideName=i=>solo&&i?L('Ordi','CPU'):L('J','P')+(i+1)
function translateGame(){
 $('seriesModes').hidden=!!contenders||!solo
 $('cup').textContent=L('Tournoi · 8 joueurs','Tournament · 8 fighters')
 $('endurance').textContent=L('Survie · +15 PV','Survival · +15 HP')
 wheelGuide.translate()
 $('levelLabel').hidden=!solo
 $('levelLabel').firstChild.textContent=L('Difficulté','Difficulty')
 $('level').replaceChildren(...levels.map((level,i)=>new Option(L(...level.names),i)))
 $('level').value=difficulty
 const venue=$('venue'),lastVenue=venue.value
 venue.onchange=choose
 $('venueLabel').firstChild.textContent=L('Arène','Arena')
 const venues=L(['Quartier néon','Verger','Toits sous la pluie','Fonderie','Port de nuit','Bibliothèque','Jardins','Promenade','Place du meeting','Avenue électrique','Scène de cristal','Roseraie','Dojo olympique','Café de Bruxelles'],cast.map(a=>a[2]))
 venue.replaceChildren(new Option(L('Selon le rival','Rival’s stage'),''),...venues.map((v,i)=>new Option(v,i)))
 venue.value=lastVenue

 gestures.update()
 $('solo').textContent=L('Contre l’ordi','Vs CPU')
 $('duo').textContent=L('2 joueurs','2 players')
 $('launch').textContent=window.arcadeDaily?L('Défi du jour ▶','Daily challenge ▶'):contenders?L('Jouer la finale ▶','Play final ▶'):solo?L('Mode histoire ▶','Story mode ▶'):L('Lancer le duel ▶','Start duel ▶')
 $('exit').textContent=contenders||window.arcadeDaily?'Arcade':L('Changer de duel','Select fighters')
 $('rules').textContent=(solo&&!window.arcadeDaily?L('Portez sept coups pour sortir du cauchemar. ','Land seven hits to wake up. '):'')+L('Gagnez deux manches. Coup rapide +1, lourd +2, bloqué +0. Super à 5 points.','Win two rounds. Quick hits earn 1 point, heavy hits 2, blocked hits 0. Super costs 5.')
 const tap=matchMedia('(any-pointer:coarse)').matches
 $('rules').textContent+=' '+L('Quart de cercle vers le rival pour foncer, vers l’arrière pour balayer. Inversez les flèches en changeant de côté. Super à pleine charge.','Roll toward your rival to dash or away to sweep. Mirror the arrows when you switch sides. Super requires a full meter.')
 $('rules').append(document.createElement('br'),guideText(moveGuide(1,tap).join('   ·   ')))
 $('mouseHelp').textContent=L('Souris J1 · Déplacez le curseur dans le ring pour marcher. Clic gauche / droit / molette = rapide / lourde / super. Molette ↑ saut, ↓ garde.','P1 mouse · Move across the ring to walk. Left / right / middle click = quick / heavy / super. Scroll up to jump, down to guard.')
 $('keys').textContent=L('Déplacement · saut · garde · rapide / lourde / super','Move · jump · guard · quick / heavy / super')+' — '+L('J1','P1')+'  A/Q D · W/Z · S · F G H'+(solo?L(' ou ',' or '):'  |  '+sideName(1)+' ')+'← → · ↑ · ↓ · J K L'+'  |  P · Pause'
 training.translate()
 if(phase==='select')choose()
 else if(phase==='comic')$('comic').retranslate()
 else{
  controls();use($('ring'),960,464);c.scale(2,2);paint()
  if($('intermission').open)$('intermission').retranslate()
 }
}
// Check the hit before chain, guard and move state are consumed. No random procs.
const debateTraits=[
 ['En même temps · alternez rapide et lourd','Both sides · alternate quick and heavy',2,(a,b,n)=>elapsed-a.lastHit<.72&&a.chain.endsWith(String(1-n))],
 ['Verger · lourd au corps à corps','Orchard · point-blank heavy',3,(a,b,n,d)=>n===1&&d<47],
 ['Courbe inversée · rapide en retard au score','Turnaround · quick while behind',1,(a,b,n)=>!n&&a.hp<b.hp],
 ['Haute pression · lourd à distance','High pressure · long-range heavy',3,(a,b,n,d)=>n===1&&d>=78],
 ['Neuf vies · attaque en saut','Nine lives · airborne attack',2,a=>a.y<ground-4],
 ['Interruption · rapide pendant la préparation adverse','Interruption · quick during enemy windup',2,(a,b,n)=>!n&&b.move&&!b.move.sent],
 ['Veto · interceptez un saut','Veto · intercept a jump',3,(a,b)=>b.y<ground-5&&b.vy<0],
 ['Palme · troisième coup du combo','Palme · third hit in a combo',3,a=>a.hits===2&&elapsed-a.lastHit<.72],
 ['Motion · lourd contre la garde','Motion · heavy into guard',2,(a,b,n)=>n===1&&b.guard],
 ['Rappel · deuxième lourd consécutif','Encore · consecutive heavy combo',3,(a,b,n)=>n===1&&a.chain.endsWith('1')&&elapsed-a.lastHit<.72],
 ['Crescendo · double rapide','Crescendo · double quick combo',1,(a,b,n)=>!n&&a.chain.endsWith('0')&&elapsed-a.lastHit<.72],
 ['Rose · riposte après une garde','Rose · counter after blocking',2,a=>elapsed-a.blockedAt<.8],
 ['Tatami · prise après deux rapides','Tatami · grab after two quicks',3,(a,b,n,d,o)=>o.type==='grab'&&a.chain.endsWith('00')],
 ['Amendement · rapide à distance','Amendment · long-range quick',2,(a,b,n,d)=>!n&&d>=57]
]
function traitHint(id){
 if(cast[id].badge)return ''
 const [fr,en,bonus]=debateTraits[id]
 return L(fr,en)+' (+'+bonus+' '+L('dégâts','damage')+')'
}
function traitDamage(a,b,o){
 if(a.target||b.target||o.n>1||cast[a.id].badge||b.guard!==(a.id===8))return 0
 const [,,bonus,trigger]=debateTraits[a.id]
 if(!trigger(a,b,o.n,Math.abs(a.x-b.x),o))return 0
 bursts.push({kind:'prop',id:a.id,x:b.x,y:b.y-38,age:0,life:.55,bonus})
 return bonus
}
function moves(i){
 return kits[selection[i]].map((m,n)=>'<span class="move"><i>'+labels()[n]+'</i>'+L(...m)+'</span>').join('')
}
const rivalRules={
 '3-6':['Clearstream · contre +2','Clearstream · counter +2',(a,b)=>b.move&&!b.move.sent],
 '2-3':['2012 · premier coup +3','2012 · opening hit +3',(a,b)=>a.hp===100&&b.hp===100,3],
 '0-8':['Dissolution · combo +2','Dissolution · combo +2',a=>elapsed-a.lastHit<.72],
 '1-3':['1995 · riposte +2','1995 · comeback +2',(a,b)=>a.hp+15<b.hp],
 '4-5':['Duel des droites · corps à corps +2','Right flank · close range +2',(a,b)=>Math.abs(a.x-b.x)<46],
 '2-11':['2007 · dernier mot +2','2007 · last word +2',()=>time<15]
}
function rivalry(){
 if(contenders||nightmare||practicing)return null
 return rivalRules[[...selection].sort((a,b)=>a-b).join('-')]
}
function choose(){
 $('rivalRule').textContent=rivalry()?L(...rivalry()):''
 $('solo').setAttribute('aria-pressed',solo)
 $('duo').setAttribute('aria-pressed',!solo)
 for(let i=0;i<2;i++){
  const card=$(i?'red':'blue'),id=selection[i]
  card.classList.toggle('current',selecting===i)
  card.innerHTML='<canvas></canvas><small>'+sideName(i)+'</small><strong>'+cast[id][0]+'</strong>'+moves(i)+'<span class="hint">'+'Combo · '+signature(id).launch+'</span><span class="hint">'+traitHint(id)+'</span>'
  card.onclick=()=>{selecting=i;choose()}
  use(card.firstChild,152,88);world(152,88,$('venue').value===''?id:venueId(),0,0);sprite(id,76,81,id===12?2.35:id===8?2.25:2.65,0,i?-1:1)
 }
 $('roster').replaceChildren()
 rosterIds.forEach(id=>{
  const name=names[id]
  const b=document.createElement('button')
  b.innerHTML='<canvas></canvas>'+name
  b.className='p'+selection.indexOf(id);b.dataset.fighter=id
  b.setAttribute('aria-pressed',String(selection[selecting]===id))
  b.onclick=()=>{
   if(selection[1-selecting]===id)selection.reverse()
   else selection[selecting]=id
   choose()
  }
  $('roster').append(b);use(b.firstChild,48,32);sprite(id,24,29,id===12?.82:id===8?.82:1)
 })
 $('selectTip').textContent=sideName(selecting)+L(' · Flèches pour naviguer · Entrée pour choisir · Espace pour jouer',' · Arrows to browse · Enter to pick · Space to fight')
 if(contenders)$('selectTip').textContent=L('Finale · Se battre comme une bête','Final · Fight like an animal')
 else if(matchMedia('(pointer:coarse)').matches)$('selectTip').textContent=sideName(selecting)+L(' · Choisissez une mascotte',' · Pick a mascot')
 $('selectTip').style.color=sides[selecting]
}
$('solo').onclick=()=>{solo=true;translateGame()}
$('duo').onclick=()=>{solo=false;translateGame()}
function controls(){
 $('roundName').textContent=practicing?L('Entraînement','Practice'):roundTitle()+(nightmare?'':'  ·  '+wins.join(' – '))
 const touch=matchMedia('(pointer:coarse)').matches
 $('loadouts').innerHTML=fighters.map((fighter,i)=>{
  const moves=fighter.target?L('7 coups','7 hits'):kits[fighter.id].map((_,n)=>
   (touch?labels()[n]:bindings[i][n+4].slice(-1))+' '+moveName(fighter.id,n)
  ).join(' · ')
  return '<div><b style="color:'+sides[i]+'">'+sideName(i)+' · '+fighterName(fighter)+'</b><br>'+moves+'</div>'
 }).join('')
 $('pads').replaceChildren()
 for(let i=0;i<(solo?1:2);i++){
  const pad=document.createElement('div');pad.className='pad';pad.style.borderTop='3px solid '+sides[i]
  const texts=['◀','▶',L('Saut','Jump'),L('Garde','Block'),...labels()]
  texts.forEach((text,j)=>{
   const b=document.createElement('button'),code=bindings[i][j]
   b.textContent=text
   const hint=document.createElement('kbd')
   hint.textContent=(solo?['←','→','↑','↓','F / J','G / K','H / L']:i?['←','→','↑','↓','J','K','L']:['A/Q','D','W/Z','S','F','G','H'])[j]
   if(j>=2||(!solo&&!i))b.append(hint)
   b.id='pad'+i+j
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(code);b.classList.add('active')}
   b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{releaseKey(code);b.classList.remove('active')}
   pad.append(b)
  })
  $('pads').append(pad)
 }
}
let series=null
function seriesStart(mode){
 solo=true;nightmare=null
 const pool=rosterIds.filter(id=>id!==selection[0]&&id!==selection[1])
 for(let i=pool.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[pool[i],pool[j]]=[pool[j],pool[i]]
 }
 series={mode,field:[...selection,...pool.slice(0,6)],streak:0,health:100,finished:false}
 startRound(true)
}
function seriesResult(w){
 if(w===1){series.finished=true;return}
 if(w!==0)return
 series.streak++
 if(series.mode==='cup'){
  const winners=[selection[0]]
  for(let i=2;i<series.field.length;i+=2)winners.push(series.field[i+Math.floor(Math.random()*2)])
  series.field=winners
  if(winners.length===1){series.finished=true;window.arcadeAward?.('cup')}
 }else{
  series.health=Math.min(100,Math.ceil(fighters[0].hp)+15)
  if(series.streak>=5)window.arcadeAward?.('survival')
  try{localStorage.debatBest=Math.max(series.streak,Number(localStorage.debatBest)||0)}catch{}
 }
}
$('cup').onclick=()=>seriesStart('cup')
$('endurance').onclick=()=>seriesStart('survival')
function begin(reset,train=false){
 if(window.arcadeDaily&&!train){
  solo=true;difficulty=1;series=null;nightmare=null
  selection.splice(0,2,...window.arcadeDaily.fight)
  if(reset)window.arcadeDaily.reset()
  return startRound(reset)
 }
 if(reset)series=null
 if(reset){
  nightmare=solo&&!train?nemesis(selection[0]):null
  if(nightmare){story(false);return}
 }
 startRound(reset,train)
}
function story(finale){
 phase='comic'
 training.mode(false)
 gestures.reset();releaseMouse();down.clear()
 $('intermission').close()
 showComic(finale,()=>startRound(true))
}
function startRound(reset,train=false){
 knockout=0;koScene=null
 gestures.reset()
 training.mode(train)
 down.clear()
 releaseMouse()
 $('intermission').close();$('setup').hidden=true;$('match').hidden=false
 if(reset){wins=[0,0];round=0}
 round++;time=45;intro=1;phase='fight';freeze=shake=elapsed=decision=0;ai={};held={};queue=[{},{}];objects=[];sparks=[];bursts=[]
 fighters=selection.map((id,i)=>({id,i,x:i?358:122,y:ground,vy:0,f:i?-1:1,hp:100,charge:0,chargedAt:null,stun:0,flash:0,confused:0,talk:0,immune:0,spinHit:false,fall:0,guard:false,path:[],guardBuffer:0,jumpBuffer:0,pending:null,hits:0,lastHit:-2,chain:"",move:null,walk:0}))
 if(nightmare){
  Object.assign(fighters[1],{id:null,target:nightmare,hp:dreamHits,x:265})
  fighters[0].x=215
  intro=.85
 }
 if(series)fighters[0].hp=series.health
 if(train){intro=0;fighters[0].x=215;fighters[1].x=265}
 controls();use($('ring'),960,464);c.scale(2,2);paint();$('ring').focus({preventScroll:true});window.scrollTo(0,0)
}
$('launch').onclick=()=>begin(true)
function stop(state,w=-1){
 releaseMouse()
 gestures.reset();phase=state;held={};queue=[{},{}]
 for(const a of fighters){a.path=[];a.guardBuffer=0;a.jumpBuffer=0;a.pending=null}
 down.clear()
 document.querySelectorAll('.pad .active').forEach(b=>b.classList.remove('active'))
 if(w>=0&&!nightmare)wins[w]++
 if(series&&state==='over')seriesResult(w)
 if(state==='over'&&w===0&&solo&&!nightmare&&!practicing)window.arcadeAward?.('duel')
 $('intermission').retranslate=()=>roundResult(state,w)
 roundResult(state,w)
 if(state==='over'&&(w===0||!solo))victoryTone()
 $('intermission').showModal();$('next').focus()
}
function roundResult(state,w){
 if(window.arcadeDaily){
  $('intermission').querySelector('.dailyResult')?.remove()
  if(state==='over'&&!practicing)window.arcadeDaily.result($('intermission'),w===0,wins.join(' – '))
 }
 $('result').textContent=roundTitle()+(solo&&!nightmare&&!practicing?' · '+L(...levels[difficulty].names):'')
 $('winner').textContent=state==='pause'?'Pause':w<0?L('Égalité','Draw'):fighterName(fighters[w])+(state==='over'?L(' remporte le duel !',' wins the match!'):L(' gagne la manche',' takes the round'))
 $('tally').textContent=nightmare?fighterName(fighters[0])+' vs '+fighterName(fighters[1]):names[selection[0]]+'  '+wins.join(' – ')+'  '+names[selection[1]]
 const help=$('comboHelp')
 $('pauseCombos').hidden=help.hidden=state!=='pause'
 if(state==='pause'){
  const touch=matchMedia('(any-pointer:coarse)').matches
  const description=(solo?[fighters[0]]:fighters).map(a=>{
   const [launch,finish,dash,sweep]=moveGuide(a.f,touch,a.i)
   const style=signature(a.id)
   return traitHint(a.id)+'\n'+style.launch+' · '+launch+' / '+dash+'\n'+style.finish+' · '+finish+' / '+sweep
  }).join('\n')+'\n'+L('Le Super nécessite une jauge pleine.','Super requires a full meter.')
  help.replaceChildren(guideText(description))
 }
 $('next').textContent=state==='pause'?L('Reprendre','Resume'):state==='over'?L('Revanche','Rematch'):L('Manche suivante','Next round')
 if(series){
  const cup=series.mode==='cup'
  $('result').textContent=(cup?L('Tournoi','Tournament'):L('Survie','Survival'))+' · '+series.streak+L(' victoire(s)',' wins')
  if(state==='over'){
   $('next').textContent=series.finished?L('Recommencer','Start over'):L('Adversaire suivant','Next opponent')
   if(cup){
    $('tally').textContent=series.field.map(i=>names[i]).join(' · ')
    if(w===0&&series.finished)$('winner').textContent=names[selection[0]]+L(' remporte le tournoi !',' wins the tournament!')
   }else{
    let best=series.streak
    try{best=Number(localStorage.debatBest)||best}catch{}
    $('tally').textContent=L('Record ','Best ')+best+(w===0?' · '+series.health+' HP':'')
   }
  }
 }
 if(state==='over'&&w>=0){
  podium($('intermission'),selection[w],selection[1-w],venueId())
  if(contenders)$('winner').textContent=cast[selection[w]][0]+L(' gagne la présidentielle !',' wins the presidency!')
 }else $('intermission').querySelector('.podium')?.setAttribute('hidden','')
}
$('next').onclick=()=>{
 if(phase==='pause'){$('intermission').close();phase='fight';$('ring').focus()}
 else if(series&&phase==='over'){
  if(series.finished)return seriesStart(series.mode)
  if(series.mode==='cup')selection[1]=series.field[1]
  else{
   const pool=rosterIds.filter(id=>!selection.includes(id))
   selection[1]=pool[Math.floor(Math.random()*pool.length)]
  }
  startRound(true)
 }else begin(phase==='over')
}
$('exit').onclick=()=>{
 series=null
 if(contenders||window.arcadeDaily){location.assign('./');return}
 training.mode(false)
 $('intermission').close();phase='select';$('match').hidden=true;$('setup').hidden=false;selecting=0;translateGame()
}
$('intermission').oncancel=e=>{e.preventDefault();if(phase==='pause')$('next').click()}
$('pause').onclick=()=>{if(phase==='fight')stop('pause')}
window.onblur=$('pause').onclick
document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='fight')stop('pause')})
function press(code,trackDirection=true){
 if(code==='KeyP'){if(phase==='pause')$('next').click();else $('pause').click();return}
 if(phase!=='fight'||held[code])return
 if(bindings[0].includes(code))releaseMouse()
 held[code]=true
 bindings.forEach((list,i)=>{
  const j=list.indexOf(code)
  if(j===2)queue[i].jump=true
  if(j===3)queue[i].guard=true
  if(trackDirection&&j>=0&&j<4)recordDirection(i)
  if(j>=4){
   queue[i].attack=j-4
   queue[i].motion=readMotion(fighters[i],j-4)
   queue[i].keyboardMotion=trackDirection&&!!queue[i].motion?.code
  }
 })
}
function keyCode(e){
 const key=e.key||''
 let code=/^[a-z]$/i.test(key)?'Key'+key.toUpperCase():key===' '?'Space':e.code||key
 code=({KeyQ:'KeyA',KeyZ:'KeyW'})[code]||code
 if(solo&&phase==='fight'){
  if(code==='Space')return 'KeyW'
  const index=bindings[1].indexOf(code)
  if(index>=0)return bindings[0][index]
 }
 return code
}
function navigate(e,code){
 const tiles=Array.from($('roster').children)
 const i=tiles.indexOf(document.activeElement)
 const cols=getComputedStyle($('roster')).gridTemplateColumns.split(' ').length
 const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[code]
 if(delta){
  e.preventDefault()
  const start=i<0?Math.max(0,rosterIds.indexOf(selection[selecting])):i
  tiles[(start+delta+tiles.length)%tiles.length].focus()
 }else if(code==='Space'||(code==='Enter'&&document.activeElement===document.body)){
  e.preventDefault()
  if(!e.repeat)begin(true)
 }else if(code==='Enter'&&i>=0){
  e.preventDefault()
  if(!e.repeat){
   tiles[i].click()
   $('roster').querySelector('[data-fighter="'+selection[selecting]+'"]')?.focus()
  }
 }
}
const down=new Map()
function highlight(code,on){
 bindings.forEach((list,i)=>{
  const j=list.indexOf(code)
  if(j>=0)$('pad'+i+j)?.classList.toggle('active',on)
 })
}
window.onkeydown=e=>{
 if(wheelGuide.isOpen()||e.target.matches?.('#language,.langSwitch'))return
 if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return
 const code=keyCode(e)
 if(phase==='comic')return
 if(phase==='select'&&(contenders||e.target.closest?.('.practiceMenu,select')))return
 if(phase==='select'&&(e.target===$('showCombos')||e.target.closest?.('#seriesModes')))return
 if(phase==='select')return navigate(e,code)
 if(code==='KeyP'||(code==='Escape'&&phase==='fight')){
  e.preventDefault()
  if(!e.repeat)press('KeyP')
  return
 }
 if(phase!=='fight'||!bindings.some(list=>list.includes(code)))return
 e.preventDefault()
 if(e.repeat)return
 down.set(e.code||e.key,code)
 highlight(code,true)
 press(code)
}
function releaseKey(code,trackDirection=true){
 held[code]=false
 if(!trackDirection)return
 for(let i=0;i<2;i++)if(bindings[i].slice(0,4).includes(code))recordDirection(i)
}
window.onkeyup=e=>{
 const id=e.code||e.key,code=down.get(id)
 if(!code)return
 down.delete(id)
 if(!Array.from(down.values()).includes(code)){
  releaseKey(code)
  highlight(code,false)
 }
}
// Mouse steering is confined to the arena. Keyboard and pad input take priority.
const mouse={x:null,guard:0}
function releaseMouse(){mouse.x=null;mouse.guard=0}
const ring=$('ring')
function aim(e){
 if(e.pointerType!=='mouse'||phase!=='fight')return
 const rect=ring.getBoundingClientRect()
 const scale=Math.min(rect.width/480,rect.height/232)
 mouse.x=Math.max(28,Math.min(452,240+(e.clientX-rect.left-rect.width/2)/scale))
}
ring.onpointermove=aim
ring.onpointerleave=releaseMouse
ring.oncontextmenu=e=>e.preventDefault()
ring.onauxclick=e=>e.preventDefault()
ring.onpointerdown=e=>{
 if(e.pointerType!=='mouse'||phase!=='fight')return
 e.preventDefault()
 ring.focus({preventScroll:true})
 aim(e)
 mouse.guard=0
 const n=[0,2,1][e.button]
 if(n!==undefined)queue[0].attack=n
}
ring.addEventListener('wheel',e=>{
 if(phase!=='fight'||e.ctrlKey||!e.deltaY)return
 e.preventDefault()
 if(e.deltaY<0){mouse.guard=0;queue[0].jump=true}
 else mouse.guard=.7
},{passive:false})

// Super ranges depend on actual projectile paths. Each fighter has a preferred
// spacing and a different willingness to commit to a heavy attack.
const tactics=[
 [62,235,.38],[46,320,.49],[62,340,.34],[88,193,.43],[45,250,.29],
 [40,118,.53],[36,78,.34],[65,264,.38],[52,290,.51]
]
tactics.push([42,260,.44],[55,300,.37],[58,275,.43],[42,225,.49],[62,295,.39])
function plan(a,b){
 const random=window.arcadeDaily?.random??Math.random
 const d=Math.abs(a.x-b.x),toward=Math.sign(b.x-a.x)||a.f
 const level=levels[difficulty]
 const [min,max,heavyChance]=tactics[a.id]
 const reach=n=>kits[a.id][n][2]+kits[a.id][n][5]-5
 const quick=reach(0),heavy=reach(1)
 const room=toward>0?a.x-28:452-a.x
 const behind=a.hp+12<b.hp||time<10&&a.hp<b.hp
 const leading=a.hp>b.hp+15&&!behind
 const ready=a.charge===cost
 const r=random()
 const action=(dir,duration,extra={})=>{
  decision=duration*level.delay
  return {dir,...extra}
 }
 if(a.stun>0)return action(0,.09)
 if(a.immune>0)return action(toward,.15)
 if(a.move){
  if(a.move.connected&&!a.move.followed&&a.move.n<2){
   a.move.followed=true
   if(random()<level.chain){
    if(a.charge===cost&&d<=max)return action(0,.17,{attack:2,reset:true})
    if(!a.move.n&&d<=heavy)return action(0,.15,{attack:1,reset:true})
   }
  }
  return action(0,.065)
 }
 if(!difficulty&&r<.26)return action(0,.24)
 // Respond to attacks already visible, never the player's queued inputs.
 const danger=objects.find(o=>o.owner===b&&!o.spent&&Math.abs(o.x-a.x)<o.w/2+100&&
  (!o.vx||(a.x-o.x)*o.vx>0))
 const swing=b.move&&!b.move.sent&&b.move.t>.12-.04*difficulty&&(b.move.n===2||d<b.move.reach+42)
 if((danger||swing)&&r<level.read){
  if((danger?.n===2||swing&&b.move.n===2)&&r<.35)return action(toward,.35,{jump:true})
  if(!danger&&room>50&&d>quick&&r<.3)return action(-toward,.27)
  return action(0,.26+random()*.22,{guard:true})
 }
 // Punish predictable strings after seeing the same move twice.
 if(difficulty&&b.repeat>=2&&d<heavy+10&&b.lastAttack!==2&&elapsed-b.lastTime<1.2){
  if(b.move?.sent&&d<=quick&&r<.58)return action(0,.18,{attack:0})
  if(!b.move?.sent&&r<.47)return action(0,.24,{guard:true})
 }
 if(ai.reset){
  if(room>40&&d<heavy+25)return action(-toward,.21+random()*.21)
  return action(0,.19,{guard:true})
 }
 if(ready&&d>=min&&d<=max&&!b.guard&&r<.7)return action(0,.22,{attack:2,reset:true})
 if(ready&&d<min&&room>55&&r<.55)return action(-toward,.34)
 if(b.move?.sent&&d<=quick&&r<level.read)return action(0,.16,{attack:0,reset:true})
 if(d>heavy){
  if(!behind&&r<(leading?.42:.23))return action(0,.21+random()*.28)
  if(d<heavy+48&&room>60&&!behind&&r>.88)return action(-toward,.19)
  return action(toward,Math.min(.21+random()*.22,(d-quick+8)/walkSpeed))
 }
 if(d<53&&room<45&&r<.22)return action(toward,.64,{jump:true})
 if(d<quick+8&&room>42&&r<(leading?.36:.17))return action(-toward,.26)
 if(r>.86)return action(0,.23,{guard:true})
 if(b.guard&&r<.45)return action(room>54?-toward:0,.27)
 if(d>quick&&r<.48)return action(toward,.15)
 const n=d>quick||random()<heavyChance?1:0
 return action(0,.16,{attack:n,reset:n===1||random()<.65})
}
function input(a,b,dt){
 if(solo&&a.i===1){
  if(practicing||a.target)return {dir:0}
  decision-=dt
  if(decision<=0&&!(ai.reset&&a.move&&!a.move.connected))ai=plan(a,b)
  const cmd={...ai};delete ai.attack;delete ai.jump;return cmd
 }
 const keys=bindings[a.i],cmd=queue[a.i];queue[a.i]={}
 let dir=Number(!!held[keys[1]])-Number(!!held[keys[0]])
 if(a.i===0){
  if(stick.x)dir=stick.x
  mouse.guard=Math.max(0,mouse.guard-dt)
  if(mouse.x!==null&&!dir&&Math.abs(mouse.x-a.x)>6)dir=Math.sign(mouse.x-a.x)
 }
 const blocking=held[keys[3]]||!a.i&&mouse.guard>0
 return {...cmd,dir,jump:cmd.jump||held[keys[2]],guard:blocking&&!cmd.keyboardMotion||cmd.guard&&!cmd.motion}
}
function tossStep(a,dt){
 const v=a.toss
 v.time+=dt
 const t=Math.min(1,v.time/.56)
 a.x=v.from+(v.to-v.from)*t
 a.y=ground-79*4*t*(1-t)
 if(t===1){a.toss=null;a.stun=.08;beep(85,.1)}
}
function grab(o,b){
 const a=o.owner,distance=(b.x-a.x)*a.f
 if(distance<0||distance>grabRange||b.y<=ground-30||b.move?.flight||b.toss||b.immune>0)return
 hit(o,b)
 if(b.guard||b.target)return
 b.move=null;b.vy=0
 // Same throw arc as the original Villepin Super.
 const dir=(a.f>0?a.x-28:452-a.x)<75?a.f:-a.f
 b.toss={from:b.x,to:Math.min(452,Math.max(28,a.x+dir*146)),time:0}
}
function act(a,b,cmd,dt){
 a.stun-=dt;a.flash-=dt;a.guard=false;a.walk=0
 a.confused=Math.max(0,a.confused-dt);a.talk=Math.max(0,a.talk-dt)
 if(a.confused){cmd={dir:-(cmd.dir||0)};a.pending=null;a.guardBuffer=0;a.jumpBuffer=0}
 if(a.fall>0){a.fall=Math.max(0,a.fall-dt);a.y=ground;a.vy=0;return}
 if(a.immune>0){
  a.immune=Math.max(0,a.immune-dt);a.walk=cmd.dir||0;a.x+=a.walk*walkSpeed*1.65*dt
  a.x=Math.max(28,Math.min(452,a.x))
  a.y=ground;a.vy=0
  if(!a.spinHit&&Math.abs(a.x-b.x)<superWidths[6]/2+16&&Math.abs(b.y-ground)<34){
   a.spinHit=true;hit({owner:a,n:2,damage:superDamage[6],move:a.move},b)
  }
  if(a.immune===0)a.move=null
  return
 }
 if(a.toss){tossStep(a,dt);return}
 // Keep short taps through a landing or the tail of normal attack recovery.
 if(!solo||a.i===0){
  // Keep a jump tapped just before hit-stun or recovery ends.
  a.jumpBuffer=cmd.guard ? 0 : cmd.jump ? .18 : Math.max(0,a.jumpBuffer-dt)
  if(cmd.guard)a.guardBuffer=.13
  else if(cmd.attack!==undefined||cmd.jump)a.guardBuffer=0
  else a.guardBuffer=Math.max(0,a.guardBuffer-dt)
  if(a.guardBuffer>0){
   cmd.guard=true
   if(a.move?.sent&&a.move.n!==2&&a.move.t-a.move.wind>=.18)a.move=null
  }
 }
 // One buffered attack. On contact, cancel a quick into another quick or
 // a finisher, and either basic into Super. A miss has full recovery.
 if(cmd.guard)a.pending=null
 else if(cmd.attack!==undefined)a.pending={n:cmd.attack,motion:cmd.motion,until:elapsed+.24}
 if(a.pending?.until<elapsed)a.pending=null
 const next=a.pending?.n
 // A missed, blocked or interrupted opener never grants the early follow-up.
 const link=a.opening&&next===a.opening.last&&!a.pending.motion&&elapsed-a.lastHit<.5?a.opening:null
 if(a.move?.connected&&a.move.t-a.move.wind>.055&&
    (link||next===2&&a.charge===cost||a.move.n===0&&(next===1||next===0&&a.chain==='0')))a.move=null
 if(!a.move)a.f=b.x>a.x?1:-1
 if(!a.move&&a.stun<=0){
  a.guard=!!cmd.guard&&a.y===ground
  if(a.guard){
   a.walk=cmd.dir
   a.x+=a.walk*97*dt
  }else{
   if((cmd.jump||a.jumpBuffer>0)&&a.y===ground){a.vy=-365;a.jumpBuffer=0}
   const n=next,motion=a.pending?.motion
   a.pending=null
   if(n!==undefined&&(n!==2||a.charge===cost)){
    if(n===2){
     a.charge=0;a.chargedAt=null
     superSound(false,a.id)
    }
    let [,,reach,damage,startup,travel]=n===2?[0,0,0,0,superWind,0]:kits[a.id][n]
    if(motion==='dash'){travel+=45;damage+=3;startup=.16}
    if(motion==='sweep'){reach+=24;damage+=3;startup=.28}
    a.opening=null
    if(motion?.code){
     reach+=motion.reach||0
     travel+=motion.travel||0
     startup=n===0?.14:.26
    }
    if(link){
     // Cover the first hit’s knockback even for short-range fighters.
     reach=Math.max(90,reach)
     travel+=15
     startup=n===0?.1:.19
    }
    const launch=n===1&&(a.chain.endsWith('00')||a.chain.endsWith('D'))&&elapsed-a.lastHit<.6
    const wind=n===2?startup:startup*(launch ? .48 : .77)
    // A slower projectile keeps the combo if it was fired in time.
    const linkedAt=n===2&&elapsed-a.lastHit<.5&&a.chain.endsWith('1')?a.lastHit:null
    a.repeat=n===a.lastAttack&&elapsed-a.lastTime<1.4?a.repeat+1:1
    a.lastAttack=n;a.lastTime=elapsed
    a.move={n,motion,link,reach,damage,wind,travel,linkedAt,t:0,sent:false}
    if(n===1&&a.id===12&&launch&&!cast[a.id].badge)a.move.ippon=true
    if(n===2&&(a.id===1||a.id===2)){
     // Transform immediately. Even an airborne activation dives into the same low lane.
     a.move.flight=true
     a.move.startY=a.y
     a.vy=0
    }
   }else{a.walk=cmd.dir;a.x+=a.walk*walkSpeed*dt}
  }
 }
 if(a.move?.flight){
  const m=a.move
  a.y=m.startY+(ground-m.startY)*Math.min(1,(m.t+dt)/m.wind)
 }else{a.vy+=870*dt;a.y+=a.vy*dt}
 if(a.y>=ground){a.y=ground;a.vy=0}
 if(a.move){
  const m=a.move;m.t+=dt
  if(m.t<=m.wind)a.x+=a.f*m.travel*dt/m.wind
  if(m.t>=m.wind&&!m.sent){m.sent=true;release(a,m)}
  if(m.flight||a.immune>0)return
  const end=m.recoverUntil??(m.wind+(m.recovery||0)+[.19,.26,.35][m.n])
  if(m.t>end)a.move=null
 }
}
function release(a,m){
 const shot={owner:a,move:m,n:m.n,age:0,vx:0}
 if(m.n<2){
  if(m.ippon){
   objects.push({...shot,type:'grab',x:a.x,y:ground,w:grabRange,h:30,damage:m.damage,life:0})
   return
  }
  const w=m.reach-16
  const judoka=a.id===12&&!cast[a.id].badge
  objects.push({...shot,type:'strike',x:a.x+a.f*w/2,y:a.y-(judoka?m.n?40:41:m.n?26:23),w,h:judoka?m.n?36:30:m.n?36:22,damage:m.damage,life:.105})
  return
 }
 if(a.id===6&&!cast[a.id].badge){
  a.immune=3;a.spinHit=false;a.stun=0;a.y=ground;a.vy=0
  return
 }
 if(a.id===12&&!cast[a.id].badge){
  a.talk=2
  // A voiced wave of empty promises. On contact, confusion lasts two seconds.
  objects.push({...shot,type:'super',speech:true,x:a.x+a.f*16,y:ground-35,vx:signature(a.id).speed*.6*a.f,
    w:superWidths[a.id],h:44,damage:12,life:.75})
  return
 }
 if(a.id===8&&!cast[a.id].badge){
  objects.push({...shot,type:'super',shout:true,x:a.x+a.f*20,y:ground-29,vx:signature(a.id).speed*.78*a.f,
    w:superWidths[a.id],h:40,damage:superDamage[a.id],life:.68})
  return
 }
 // A jump clears this lane from ~0.07 to 0.76 s. Even at opposite
 // walls the back edge passes by 0.75 s, including the wind-up.
 // Super Menteur carries his hitbox all the way to the wall, even on a block.
 objects.push({...shot,type:m.flight?'flight':'super',x:a.x+(m.flight?0:a.f*16),y:ground-12,vx:signature(a.id).speed*a.f,
  w:superWidths[a.id],h:20,damage:superDamage[a.id],life:.52})
}
function chargeSuper(fighter,points){
 if(fighter.target||fighter.charge===cost)return
 fighter.charge=Math.min(cost,fighter.charge+points)
 if(fighter.charge!==cost)return
 fighter.chargedAt=elapsed
 // The CPU gets its own visual warning, but only player meters ring out.
 if((solo&&fighter.i===1)||muted||!sfx)return
 const now=sfx.currentTime
 for(const [delay,pitch] of [[0,620],[.08,1240]]){
  const tone=sfx.createOscillator(),gain=sfx.createGain(),start=now+delay
  tone.type='triangle'
  tone.frequency.setValueAtTime(pitch*.55,start)
  tone.frequency.exponentialRampToValueAtTime(pitch,start+.045)
  gain.gain.setValueAtTime(0,start)
  gain.gain.linearRampToValueAtTime(.16,start+.012)
  gain.gain.exponentialRampToValueAtTime(.0001,start+.38)
  tone.connect(gain).connect(sfx.destination)
  tone.start(start);tone.stop(start+.39)
 }
}
function hit(o,b){
 if(b.immune>0)return
 beep(o.n===2?100:190,.14)
 const a=o.owner,blocked=b.guard
 // Each connecting strike or projectile takes one segment from the nightmare target.
 const fixed=b.target
 const link=!blocked&&o.move?.link
 const rule=rivalry()
 const extra=rule&&!blocked&&o.n<2&&rule[2](a,b)?rule[3]||2:0
 const bonus=traitDamage(a,b,o)+extra
 if(blocked)b.blockedAt=elapsed
 let power=o.damage+(blocked?0:bonus),launched=false
 if(!blocked){
  const follow=elapsed-a.lastHit<.72||o.move?.linkedAt===a.lastHit
  a.hits=follow?a.hits+1:1
  a.lastHit=elapsed
  if(!follow)a.chain=''
  if(!o.move?.connected){
   a.chain=(a.chain+(o.move?.motion==='dash'?'D':o.n)).slice(-3)
   if(o.move)o.move.connected=true
   const style=signature(a.id)
   a.opening=o.move?.motion?.code?o.move.motion:null
   if(link){
    power+=link.bonus
    a.finish=L(...link.name)
    if(!fixed&&link.lift)b.vy=-link.lift
    comboBurst('sweep',a,b)
   }else if(a.opening){
    a.finish=''
   }else if(o.move?.motion==='sweep'){
    a.finish=L('Balayage','Sweep')
    if(!fixed)b.vy=-116
    comboBurst('sweep',a,b)
   }else if(a.chain==='001'||a.chain.endsWith('D1')){
    power+=6
    if(!fixed)b.vy=-style.lift
    a.finish=style.launch
    launched=true
   }else if(a.chain.endsWith('12')){
    power+=8
    a.finish=style.finish
    comboBurst('stampede',a,b)
   }else a.finish=''
  }
  b.opening=null;b.chain='';b.hits=0;b.lastHit=-2
 }else{
  a.opening=null;a.hits=0;a.chain='';a.lastHit=-2
 }
 if(solo&&a.i===1)power=Math.round(power*levels[difficulty].damage)
 if(o.n===2)superImpact(b,a,blocked)
 const damage=fixed?1:blocked?Math.max(1,Math.floor(power*.15))+bonus:power
 if(b.hp>0&&b.hp<=damage&&!practicing){
  const dir=Math.sign(b.x-a.x)||a.f
  b.finalImpact={by:a.i,n:o.n,type:o.type||(a.immune>0?'spin':'strike'),x:b.x,y:b.y-25,dir,blocked}
 }
 b.hp=Math.max(0,b.hp-damage)
 if(!blocked){
  if(o.n<2)chargeSuper(a,o.n+1+(o.move?.motion?1:0)+(link?.meter||0))
  // Late heavy swings can trade with a jab. They still take full damage.
  const trade=o.n===0&&b.move?.n===1&&!b.move.sent&&b.move.t>=b.move.wind*.55
  if(!trade){
   b.stun=link?.stun||(o.n===0?.17:.22)
   if(b.move?.n!==2)b.move=null
  }
  if(!fixed&&o.speech){b.confused=2;b.move=null;b.pending=null;b.stun=0}
  if(!fixed&&o.shout){b.fall=.95;b.move=null;b.vy=0;b.stun=1.02}
  b.flash=.09
  if(!fixed&&!b.vy&&o.n===1&&[1,2,8].includes(a.id))b.vy=-150
 }
 if(blocked&&o.n<2&&a.move)a.move.recovery=.08
 if(!fixed)b.x+=Math.sign(b.x-a.x)*(link?.push||(blocked?6:o.n===1?21:o.n===0?9:10))
 // Anchor the scene after knockback, without attaching it to future movement.
 if(launched)comboBurst('launch',a,b)
 if(blocked)bursts.push({kind:'guard',x:b.x,y:b.y-25,dir:Math.sign(b.x-a.x)||a.f,age:0,life:.19})
 freeze=blocked?.018:o.n===0?.028:o.n===2?.08:.052
 shake=blocked||reducedMotion.matches?0:o.n===2?7:fixed?0:o.n===0?2:4
 if(!blocked)for(let i=0;i<12;i++)sparks.push({x:b.x,y:b.y-(a.id===12&&!cast[a.id].badge?34:25),vx:Math.random()*260-130,vy:Math.random()*250-150,t:.22,color:i%2?cream:'#ff9345'})
}
function advanceShot(o,dt){
 o.age+=dt;o.x+=o.vx*dt
 if(o.type!=='flight')return
 o.x=o.owner.x=Math.max(28,Math.min(452,o.x))
 if(o.x===28||o.x===452)o.life=o.age
}
function keepShot(o){
 if(o.age<o.life)return true
 if(o.type==='flight'){
  // Land inside an occupied corner without moving the nightmare target.
  const v=o.owner,other=fighters[1-v.i]
  o.move.flight=false
  o.move.recoverUntil=o.move.t+.12
  if(Math.abs(v.x-other.x)<35)v.x=other.x-35*v.f
  v.f=Math.sign(other.x-v.x)||-v.f
 }
 return false
}
function step(dt){
 for(const fx of bursts)fx.age+=dt
 if(bursts.length)bursts=bursts.filter(fx=>fx.age<fx.life)
 if(knockout>0){
  const oldAge=koScene?.age||0
  if(koScene)koScene.age+=dt
  if(koScene?.finale!=null){
   if(oldAge<1.25&&koScene.age>=1.25)beep(62,.23)
  }else if(koScene?.age>=koHold){
   // The last damaging hit has already connected. No attack checks run here.
   // Let the actual winning projectile/vehicle finish its pass.
   for(const o of objects)advanceShot(o,dt)
   objects=objects.filter(keepShot)
   for(const v of fighters){
    if(v.hp===0){
     const k=v.koPath,t=Math.max(0,Math.min(1,(koScene.age-koHold)/(koLand-koHold)))
     const u=1-(1-t)**1.3
     v.x=k.from+(k.to-k.from)*u
     v.y=k.startY+(ground-k.startY)*t-(reducedMotion.matches?0:k.arc*4*t*(1-t))
     if(t===1){v.y=ground;v.toss=null}
    }else if(v.move&&!v.move.flight)v.move.t=Math.min(v.move.wind+.4,v.move.t+dt)
   }
   for(const q of koScene.blood){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=250*dt;if(q.y>=ground-1){q.y=ground-1;q.vy=0;q.vx=0}}
   if(oldAge<koLand&&koScene.age>=koLand){
    beep(68,.18)
    for(const v of fighters)if(!v.hp)for(let i=0;i<15;i++)sparks.push({x:v.x,y:ground-2,vx:(rand(i+13)-.5)*190,vy:-rand(i+22)*105,t:.36,color:i%2?'#ffd88b':'#f45b68'})
   }
   for(const q of sparks){q.x+=q.vx*dt;q.y+=q.vy*dt;q.t-=dt}
   sparks=sparks.filter(q=>q.t>0)
  }
  knockout-=dt
  if(knockout<=0){
   if(nightmare){nightmare=null;story(true)}
   else finishRound()
  }
  return
 }
 if(intro>0){intro-=dt;return}
 if(freeze>0){freeze-=dt;return}
 if(!practicing&&!nightmare)time-=dt
 elapsed+=dt;shake=Math.max(0,shake-40*dt)
 const [a,b]=fighters
 const commands=[input(a,b,dt),input(b,a,dt)]
 fighters.forEach((v,i)=>act(v,fighters[1-i],commands[i],dt))
 // Move both flyers before testing hits so simultaneous Supers are symmetric.
 for(const o of objects)advanceShot(o,dt)
 const gap=Math.abs(a.x-b.x)
 if(!a.toss&&!b.toss&&!a.move?.flight&&!b.move?.flight&&gap<35&&Math.abs(a.y-b.y)<43){
  const push=(35-gap)/2*(a.x<=b.x?1:-1)
  if(b.target)a.x-=2*push
  else{a.x-=push;b.x+=push}
 }
 for(const o of objects){
  const target=fighters[1-o.owner.i]
  if(o.type==='grab'){grab(o,target);continue}
  if(!o.spent&&Math.abs(o.x-target.x)<o.w/2+16&&Math.abs(o.y-target.y+22)<o.h/2+21){
   if(!target.toss&&!target.move?.flight&&target.immune<=0)hit(o,target)
   o.spent=true
   if(o.type==='super')o.life=o.age
  }
 }
 // The final frame of the flight also protects against incoming hits.
 objects=objects.filter(keepShot)
 for(const v of fighters)v.x=Math.min(452,Math.max(28,v.x))
 for(const q of sparks){q.x+=q.vx*dt;q.y+=q.vy*dt;q.t-=dt}
 sparks=sparks.filter(q=>q.t>0)
 if(practicing){
  for(const fighter of fighters)if(fighter.hp<=0)fighter.hp=100
 }else if(nightmare){
  if(!b.hp)startKO()
 }else if(a.hp===0||b.hp===0){
  startKO()
 }else if(time<=0)finishRound()
}
function startKO(){
 const dead=fighters.filter(v=>v.hp===0)
 const winner=fighters.find(v=>v.hp>0)
 const impacts=dead.map(v=>v.finalImpact||{by:1-v.i,n:0,type:'strike',x:v.x,y:v.y-25,dir:-v.f})
 koScene={age:0,winner:winner?.i??-1,impacts,blood:dead.flatMap((v,idx)=>v.target?[]:Array.from({length:32},(_,i)=>({
  x:impacts[idx].x,y:impacts[idx].y,vx:impacts[idx].dir*(25+rand(i+15)*115)+(rand(i+7)-.5)*65,vy:-35-rand(i+64)*120
 })))}
 for(const [idx,v] of dead.entries()){
  const impact=impacts[idx],dir=impact.dir
  const distance=impact.type==='grab'?146:impact.n===2?152:impact.n===1?123:96
  const from=v.toss?.from??v.x,to=v.toss?.to??Math.max(35,Math.min(445,from+dir*distance))
  v.koPath={from,to,startY:v.y,arc:impact.type==='grab'?79:impact.n===2?72:impact.n===1?57:40}
  v.koX=to;v.koDir=Math.sign(to-from)||dir;v.koY=v.y
  v.move=null;v.fall=0
 }
 knockout=koDuration
 if(winner&&!nightmare){
  koScene.finale=nextFinale()
  // Capture contact before knockback, even for airborne and corner KOs.
  koScene.anchor=impacts[0].x
  koScene.blood=[];objects=[];sparks=[];bursts=[];shake=0
  winner.move=null
  knockout=studioDuration+koDuration-koParty+(koScene.finale===pantheonId?entranceTime:0)
 }
 if(winner){winner.immune=0;winner.guard=false;winner.flash=0;winner.confused=0;beep(95,.22)}
}
function finishRound(){
 const [a,b]=fighters
 const w=a.hp===b.hp?-1:a.hp>b.hp?0:1
 stop(w>=0&&(series||wins[w]===1)?'over':'round',w)
}
function textAt(str,x,y,size,color,align='center'){
 c.fillStyle=color;c.font='bold '+size+'px monospace';c.textAlign=align;c.fillText(str,x,y)
}
function effect(o){
 const a=o.owner,k=cast[a.id][3],x=o.x,y=o.y,w=o.w,h=o.h
 if(o.type==='flight'||o.type==='grab')return
 if(o.type==='super'){drawSuperShot(o);return}
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(o.vx?Math.sign(o.vx):a.f,1)
 const bar=(k)=>box(-w/2,-h/2,w,h,k)
 if(o.type==='strike'){
  if(a.id===12&&!cast[a.id].badge){
   // A small shoulder-height motion trail only; the hands are part of
   // the sprite. Never paint a floating orb or beam at waist level.
   c.globalAlpha=Math.max(0,.8-o.age*5)
   for(let i=0;i<3;i++)box(w/2-20+i*4,-5-i*4,14-i*3,2,i===1?'#fff':'#b6deff')
   c.restore();return
  }
  bar(k+'60');box(-w/2,-3,w,6,k)
  if(a.id===3)for(let i=-2;i<=2;i++)box(w/2-9,3*i,13,2,cream)
  else if(a.id===6){box(w/2-15,-10,16,20,'#2868b4');box(w/2-11,-6,8,12,cream);box(w/2-13,-3,12,6,cream)}
  else if(a.id===0){box(w/2-3,-12,3,19,cream);box(w/2-11,5,19,5,'#ffce50')}
  else if(a.id===1){disc(w/2-5,0,o.n?13:7,'#ff414e');box(w/2-6,o.n?-16:-10,6,4,k)}
  else if(a.id===2){for(let i=0;i<9;i++)box(w/2-i*2,-i-3,3,2*i+6,i%2?cream:k)}
  else if(a.id===7){box(w/2-13,-11,15,22,cream);for(let i=-8;i<10;i+=4)box(w/2-11,i,11,2,ink)}
  else if(a.id===8){box(w/2-14,-12,15,24,k);box(w/2-12,-8,11,4,cream)}
  else if(a.id===4)for(let i=0;i<3;i++)box(w/2-i*4,-10+i*3,2,17,cream)
  else {disc(w/2-5,0,o.n?12:7,k);disc(w/2-3,-2,4,cream)}
 }
 c.restore()
}
function venueId(){return $('venue').value===''?selection[1]:Number($('venue').value)}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
function superCue(a,hudHeight,compact){
 const age=elapsed-a.chargedAt
 if(age>1.5)return
 const cpu=solo&&a.i===1
 const label=cpu?L('SUPER ADVERSE','CPU SUPER'):L('SUPER PRÊT !','SUPER READY!')
 const key=compact||cpu?'':a.i?' [L]':' [H]'
 const x=a.i?368:112,y=hudHeight+13
 c.save()
 c.translate(x,y)
 if(!reducedMotion.matches){
  const pop=1+.15*Math.sin(Math.PI*Math.min(1,age/.25))
  c.scale(pop,pop)
  c.globalAlpha=Math.min(1,(1.5-age)*5)
 }
 const color=cpu?'#ff8591':'#ffda54'
 const half=compact?61:80
 box(-half-2,-11,half*2+4,23,ink)
 box(-half,-9,half*2,18,color)
 for(const side of [-1,1]){
  const edge=side*(half+10)
  box(edge-5,-1,11,3,color);box(edge-1,-5,3,11,color)
 }
 textAt(label+key,0,4,13,ink)
 c.restore()
}
function rinerPose(a,other){
 if(a.id!==12||cast[a.id].badge)return null
 const m=a.move
 if(other?.toss&&(m?.ippon||!m))return {kind:'throw',reach:Math.min(1,other.toss.time*5+.6)}
 if(a.guard)return {kind:'guard',reach:1}
 if(a.talk>0||m?.n===2)return {kind:'talk',reach:1}
 if(!m)return null
 const reach=m.sent?Math.max(.18,1-(m.t-m.wind)*2.7):Math.max(0,m.t/m.wind)
 return {kind:m.ippon?'throw':m.n===1?'heavy':'quick',reach}
}
function arenaWidth(width,height){
 return height>0?Math.max(480,Math.min(1200,Math.round(232*width/height))):480
}
function paint(){
 const event=koScene?.finale!=null
 const impactPhase=event&&koScene.age<studioDuration
 const entrance=event&&koScene.finale===pantheonId&&knockout<=entranceTime
 const celebrate=!impactPhase&&!entrance
 const mobile=document.body.classList.contains('gestures')
 const compact=mobile||document.body.classList.contains('sharedRing')
 const hudHeight=39
 const height=232
 const viewportHeight=ring.clientHeight
 // Layout dimensions stay in game axes even when the phone is rotated by CSS.
 const width=compact?arenaWidth(ring.clientWidth,viewportHeight):480
 const margin=(width-480)/2
 if(ring.width!==width*2){use(ring,width*2,464);c.scale(2,2)}
 let lowerSpace=39
 if(compact&&viewportHeight){
  const overlay=document.querySelector('.retroFight')
  lowerSpace=mobile?Math.min(68,Math.max(48,(viewportHeight-overlay.offsetTop-6)*height/viewportHeight)):44
 }
 const floorTop=height-lowerSpace
 const projection=floorTop/ground

 // Extend the stage floor beneath the controls while keeping the fight coordinates intact.
 box(0,floorTop,width,lowerSpace,'#30294c')
 box(0,floorTop,width,3,'#ffc65c')
 for(let i=0;i<8;i++)box(0,floorTop+(4+i*i)*lowerSpace/39,width,1,'#625080')
 for(let j=-24;j<=24;j++)for(let i=0;i<lowerSpace-3;i++){
  box(width/2+j*(28+i*.7*39/lowerSpace),floorTop+4+i,1,1,'#82699b')
 }
 c.save()
 c.scale(1,projection)
 c.beginPath();c.rect(0,0,width,ground);c.clip()
 if(nightmare)dreamSky(width,ground)
 else{
  const arenaId=venueId()
  world(width,226,arenaId,0,elapsed)
  palace(margin+132,ground,arenaId)
  box(0,hudHeight/projection,width,ground-hudHeight/projection,'#18102e57')
  for(let i=0;i<width/20+1;i++){
   const x=i*20,y=183+Math.round(2*Math.sin(elapsed*4+i))
   disc(x,y,6,ink);box(x-6,y+4,12,8,ink)
   if(i%4===0){box(x+6,y-13,2,21,ink);box(x+4,y-16,14,9,sides[i%8?1:0])}
  }
 }
 c.restore()
 c.save();c.translate(margin,0)
 c.save();c.scale(1,projection)
 for(const a of fighters)if(a.move?.n===2&&!a.move.sent)superLane(a,a.move.t/a.move.wind)
 if(event)drawArenaFinale(koScene,entrance)
 else if(koScene)drawKOFloor()
 drawBursts(false)
 if(shake>0)c.translate(Math.round(Math.sin(elapsed*82)*shake),0)
 for(const a of fighters){
  if(event&&(!a.hp||entrance))continue
  const x=a.x,y=a.y,k=sides[a.i],m=a.move
  box(x-24,196,48,3,'#100d23bb')
  c.save();c.translate(0,y);c.scale(1,1/projection);c.translate(0,-y)
  const swing=m?Math.min(1,m.t/m.wind):0
  const lean=m?(m.sent?6:-4)*swing*a.f:0
  if(koScene&&a.hp===0){
   const t=Math.max(0,Math.min(1,(koScene.age-koHold)/(koLand-koHold))),dir=a.koDir||a.f
   const throwHit=a.finalImpact?.type==='grab'
   const turn=reducedMotion.matches?(t>=1?Math.PI*.5:0):throwHit?(t>=1?Math.PI*2.5:Math.PI*2.5*t):Math.PI*.5*t
   c.save();c.translate(x,y-(t<1?24:0));c.rotate(-dir*turn)
   if(a.target)drawNemesis(a.target.art,0,t<1?24:0,2)
   else sprite(a.id,0,t<1?24:0,2.2,0,dir)
   c.restore();c.restore();continue
  }
  if(celebrate&&koScene&&koScene.winner===a.i&&koScene.age>=koParty){
   const bob=reducedMotion.matches?0:12*Math.abs(Math.sin(koScene.age*8))
   if(!a.target)sprite(a.id,x,ground-bob,2.2,Math.round(Math.sin(koScene.age*7)),a.f,false,a.id===12?{kind:'talk',reach:1}:null)
   c.restore();continue
  }
  if(m?.flight){
   if(a.id===2)drawVespa(a,m)
   else drawSuperMenteur(a,m)
   c.restore()
   continue
  }
  if(m?.motion)motionTrail(a,m)
  if(a.id===0&&m?.n===1&&m.sent&&a.finish===signature(0).launch){
   const slam=Math.max(0,1-(m.t-m.wind)/.26)
   c.translate(x,y);c.scale(1+.2*slam,1-.38*slam);c.translate(-x,-y)
  }
  if(a.guard||m?.n===2||a.immune>0){
   c.beginPath();c.arc(x,y-25,33,0,Math.PI*2);c.strokeStyle=a.guard?k:'#ffcd55';c.lineWidth=2;c.stroke()
  }
  if(a.flash>0)c.filter='brightness(2.5)'
  const stride=a.walk?Math.round(Math.sin(elapsed*30)):0
  if(a.fall>0){
   c.save();c.translate(x,y);c.rotate(-a.f*Math.PI*.47*Math.min(1,a.fall*5));sprite(a.id,0,0,2.2,0,a.f);c.restore()
  }else if(a.toss){
   const t=a.toss.time/.56
   c.save();c.translate(x,y-26)
   if(!reducedMotion.matches)c.rotate(t*Math.PI*2*Math.sign(a.toss.to-a.toss.from))
   sprite(a.id,0,26,2)
   c.restore()
  }else if(a.target)drawNemesis(a.target.art,x,y,2)
  else{c.save();c.translate(x+lean,y)
   if(a.immune>0){const spin=reducedMotion.matches?1:Math.cos((3-a.immune)*14);c.scale(spin*.81,1);sprite(a.id,0,0,2.2,stride,a.f)}
   else{c.scale(.81,1);sprite(a.id,0,0,2.2,stride,a.f,false,rinerPose(a,fighters[1-a.i]))}
   c.restore()}
  if(a.talk>0&&!koScene){const bx=Math.max(82,Math.min(398,x));const by=Math.max(65,y-100);box(bx-81,by-13,162,22,ink);box(bx-79,by-11,158,18,'#d9bdff');hudType(a.talk>1?L('GARDE LA MANCHE !','HOLD THE SLEEVE!'):L('ET ON PIVOTE !','NOW PIVOT!'),bx,by+1,10,ink,'center',152)}
  if(a.confused>0){for(let j=0;j<3;j++)twinkle(x+20*Math.cos(elapsed*6+j*2.1),y-55+5*Math.sin(elapsed*6+j*2.1),4,'#e8c6ff');hudType(L('CONFUS','DAZED'),x,y-65,10,'#d9a2ff')}
  if(a.immune>0){for(let j=0;j<5;j++)box(x-34+Math.sin(elapsed*18+j)*17,y-45+j*8,67,2,'#ffd75d88');hudType(a.immune.toFixed(1)+'s',x,y-61,11,'#ffe471')}
  c.filter='none'
  if(a.guard)box(x+a.f*23,y-43,4,38,k)
  const namedEffect=m?.n===2||m?.sent&&a.finish&&elapsed-a.lastHit<.4
  if(!namedEffect&&(m||a.guard)&&y*projection>hudHeight+62){
   const label=m?.motion?.code?L(...m.motion.name):m?.motion==='dash'?L('Percée','Dash'):m?.motion==='sweep'?L('Balayage','Sweep'):m?moveName(a.id,m.n):L('Garde','Block')
   const width=label.length*6+10,bx=Math.max(width/2,Math.min(480-width/2,x))
   const top=Math.max(y-73,hudHeight+y*(1-projection))
   box(bx-width/2,top,width,14,ink);textAt(label,bx,top+10,10,m?.n===2?'#ffda75':k)
  }
  c.restore()
 }
 objects.forEach(effect)
 drawBursts(true)
 if(koScene&&koScene.finale==null)drawFatalityImpact()
 sparks.forEach(q=>box(q.x,q.y,4,3,q.color))
 c.restore()
 if(mouse.x!==null){
  const x=mouse.x
  for(let i=0;i<5;i++)box(x-5+i,207+i,11-2*i,1,sides[0])
 }
 if(koScene&&celebrate)drawKOParty(hudHeight,floorTop)
 drawFightHud(compact,mobile,hudHeight)
 if(knockout>0){
  if(knockout<.32&&nightmare)knockoutPanel((hudHeight+floorTop)/2)
  else if(koScene&&celebrate)drawFatalityDialogue(hudHeight,floorTop)
 }
 else if(intro>0){
  const title=nightmare?fighterName(fighters[1]):roundTitle()
  box(0,92,480,48,'#131020cf')
  textAt(intro>.48?title.toUpperCase():L('DÉBAT !','FIGHT!'),240,125,26,'#ffce50')
 }
 c.restore()
}
let acc=0
function loop(now){
 if(phase==='fight'){
  acc+=Math.min(.06,(now-(stamp||now))/1000)
  while(acc>=1/120&&phase==='fight'){step(1/120);acc-=1/120}
  if(phase==='fight')paint()
 }
 stamp=now;requestAnimationFrame(loop)
}
const gestures=touchControls(ring,true,bindings[0],releaseKey,()=>phase==='fight',steerFight)
const training=practiceMenu(true,()=>begin(true,true),()=>begin(true))
if(contenders){
 selection.splice(0,2,...contenders)
 $('solo').hidden=$('duo').hidden=$('roster').hidden=true
 $('blue').disabled=$('red').disabled=true
 document.querySelector('.versus').style.gridTemplateColumns='1fr 1fr'
}
soundSwitch(document.querySelector('#setup .startRow'))
if(window.arcadeDaily){
 solo=true;difficulty=1;selection.splice(0,2,...window.arcadeDaily.fight)
 for(const id of ['roster','modes','levelLabel','seriesModes'])$(id).style.display='none'
 $('blue').disabled=$('red').disabled=true
 document.querySelector('.versus').style.gridTemplateColumns='1fr 1fr'
}
locale();requestAnimationFrame(loop)

