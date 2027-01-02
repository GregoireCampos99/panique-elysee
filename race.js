'use strict'
const board=document.querySelector('#board'),modal=document.querySelector('#modal'),dialog=document.querySelector('dialog'),tip=document.querySelector('#tip')
let invitation=readScore(location.hash),target=null,seed=0
let expert=invitation?.expert??false
let pickingCandidate=true
let state=startRace(9),lobby=true,filter=-1,armed=false,response=null
const pct=n=>isEnglish?n.toFixed(2)+"%":n.toFixed(2).replace('.',',')+' %'
const sign=n=>n>0?'+'+n:String(n)
const photo=i=>i===26?L("<span class=\"portrait bill\">PAYÉ</span>","<span class=\"portrait bill\">PAID</span>"):`<img class="portrait" src="${i===5?chiracPortrait:i===9?villepinHead.toDataURL():'photos/'+i+'.jpg'}"  alt="">`
const player=()=>state.player
const qualified=()=>state.finalists.includes(player())
const score=i=>sum(state.votes[i])
function passive(i){
 const [name,target,bonus]=passives[i]
 return `<div class="passive"><b>${L("Passif · ","Passive · ")}${L(name,english.traits[i])}</b><br>+${bonus}${L(" % d’efficacité · ","% effectiveness · ")}${[...textFactions(),...textGroups()][target]}</div>`
}
function breakdown(){
 const split=splitVotes(state)
 const totals=textGroups().map((_,g)=>sum(split.map(row=>row[g])))
 return {totals,share:(id,g)=>100*split[id][g]/totals[g]}
}
function ability(i){
 const [name,mask,a,h]=abilities[i]
 const who=mask.length===6?L("Toutes les factions","All factions"):[...mask].map(j=>textFactions()[j]).join(', ')
 return `<div class="ability"><b>★ ${powerName(i)}</b><small>${who}</small><span class="green">+${a}${L(" approbation"," approval")}</span> · <span class="red">${sign(h)}${L(" haine"," hatred")}</span></div>${passive(i)}`
}
function profile(i,previewOnly=false){
 const groups=breakdown()
 const geo=regionalProfile(state.votes[i].map((v,f)=>100*v/weights[f]),score(i),pct)
 const factionsPanel=`<div class="profile"><b>Faction</b><b>Vote</b><b>Appr.</b><b>${L("Haine","Hatred")}</b>${textFactions().map((name,f)=>`<span>${name}</span><b>${pct(100*state.votes[i][f]/weights[f])}</b><b class="green">${Math.round(state.ratings[i][f][0])}</b><b class="red">${Math.round(state.ratings[i][f][1])}</b>`).join('')}</div>`
 const demoPanel=`<div class="demographics">${textGroups().map((name,g)=>{
  const value=groups.share(i,g)
  return `<small>${name}<br><b>${pct(value)}</b><span class="vote-chart-track demo-meter" aria-hidden="true"><span style="--share:${value}%"></span></span></small>`
 }).join('')}</div>`
 const title=`<h3>${names[i]} · ${pct(score(i))}</h3>`
 if(previewOnly)return title+factionsPanel+demoPanel+geo.highlights+ability(i)
 return title+`<div class="voter-tabs" data-view="0"><div class="profile-switch">${profileSwitch()}</div>${factionsPanel}${demoPanel}${geo.highlights}${geo.table}</div>`+ability(i)
}
function polls(){
 const rows=ranking(state.votes)
 const groups=breakdown()
 const regions=regionalVotes(state.votes),region=regions[filter-100]
 const value=i=>region?100*region.first[i]/region.total:filter<0?score(i):filter<6?state.votes[i][filter]*100/weights[filter]:groups.share(i,filter-6)
 if(filter!==-1)rows.sort((a,b)=>value(b.id)-value(a.id))
 return `<aside>${!lobby&&['first','debate'].includes(state.phase)?`<button data-do="backToTurn">↑ ${L('Retour','Back')}</button>`:''}<h2>${state.finalists.length?L("Premier tour","First round"):L("Intentions de vote","Voting intentions")}</h2>
 <select id="filter" aria-label="${L('Électorat','Voters')}"><option value="-1">${L("France entière","Nationwide")}</option><optgroup label="${L('Régions simulées','Simulated regions')}">${regions.map(({name},i)=>`<option value="${100+i}" ${filter===100+i?'selected':''}>${name}</option>`).join('')}</optgroup><optgroup label="${L("Sexe et âge · simulation","Gender and age · simulated")}">${textGroups().map((n,g)=>`<option value="${6+g}" ${filter===6+g?'selected':''}>${n}</option>`).join('')}</optgroup><optgroup label="Factions">${textFactions().map((n,i)=>`<option value="${i}" ${filter===i?'selected':''}>${n} · ${weights[i]}${L(" % du vote","% of voters")}</option>`).join('')}</optgroup></select>
 <small class="hoverHelp">${L("Survolez un nom pour voir les factions.","Hover over a name to see factions.")}</small>
 <div class="list">${rows.map(({id},i)=>`<button data-person="${id}" class="row ${id===player()?'mine':''}" style="--fill:${value(id)}%"><span>${i+1}</span>${photo(id)}<b>${names[id]}</b><strong>${pct(value(id))}</strong></button>`).join('')}</div>
 <button class="link" data-do="matrix">${L("Détail par sexe, âge et faction →","View gender, age and faction breakdown →")}</button></aside>`
}
function matrix(){
 return `<label for="matrix-audience">${L('Électorat','Voters')}</label>
 <select id="matrix-audience"><option value="0">${L('France entière','Nationwide')}</option>
 ${[...textGroups(),...textFactions()].map((name,index)=>`<option value="${index+1}">${name}</option>`).join('')}</select>
 <div id="matrix-chart" class="vote-chart">${matrixBars(0)}</div>`
}
function matrixBars(audience){
 const groups=breakdown()
 const groupCount=textGroups().length
 const rows=ranking(state.votes).map(({id})=>{
  const faction=audience-groupCount-1
  const value=audience===0?score(id):faction<0?groups.share(id,audience-1):100*state.votes[id][faction]/weights[faction]
  return {id,value}
 }).sort((a,b)=>b.value-a.value)
 return rows.map(({id,value})=>`<div class="vote-chart-row"><div class="vote-chart-line"><span>${names[id]}</span><b>${pct(value)}</b></div>
 <div class="vote-chart-track" aria-hidden="true"><span style="--share:${value}%"></span></div></div>`).join('')
}
const marathon=new URLSearchParams(location.search).has('campaign')
function finalRound(){
 const other=state.finalists.find(i=>i!==player())
 return `<div class="label">${L('Campagne · Finale','Campaign · Final')}</div>
 <h1>${L('Vous êtes au second tour !','You made the runoff!')}</h1>
 <div class="duel">${[player(),other].map(i=>`<div>${photo(i)}<b>${names[i]}</b><strong>${pct(score(i))}</strong></div>`).join('')}</div>
 ${regionResults()}
 <h2>${L('Comment entrer à l’Élysée ?','How will you take the Élysée?')}</h2>
 <div class="actions"><button class="primary" data-do="sneak">La Course →<small>${L('Quatre niveaux jusqu’au duel contre Macron','Four stages to a showdown with Macron')}</small></button>
 <button class="primary" data-do="fight">Débat K.-O. →<small>${L('Affrontez votre rival en duel','Fight your rival one-on-one')}</small></button></div>`
}
function launchFinal(fight){
 if(!marathon||state.phase!=='between'||!qualified())return
 const ids=[player(),state.finalists.find(i=>i!==player())]
 window.top.location.href=new URL('arcade/',location.href).href+(fight?'fight.html?controls=dock1&v=61':'play.html?game=course&controls=hold&v=74')+'&lang='+L('fr','en')+'#final='+ids.join(',')
}
function roster(){
 return `<section class="roster"><div class="label">${L('Présidentielle 2027 · 27 candidats','2027 election · 27 candidates')}</div>
 <h1>${L('Choisissez votre candidat','Choose a candidate')}</h1>
 ${marathon?`<p><b>${L('Finissez dans les deux premiers pour jouer la finale.','Finish in the top two to reach the final.')}</b></p>`:''}<p class="hoverHelp">${L('Survolez un portrait pour voir les bonus.','Hover over a portrait to see bonuses.')}</p>
 <div class="rosterGrid">${ranking(state.votes).map(({id})=>`<div class="rosterCard" style="--stripe:#${campaigns[id][0]}">
 <button data-person="${id}" aria-describedby="tip">${photo(id)}<strong>${names[id]}</strong><span>${pct(score(id))}</span></button>
 <button data-power="${id}" aria-label="${L('Pouvoir','Power')} · ${names[id]}">★<span> ${L('Pouvoir','Power')}</span></button></div>`).join('')}</div>
 </section>`
}
function choose(){
 const i=player()
 return `${skyline(i)}${headquarters(i)}<h1>${L("Votre campagne","Your campaign")}</h1>
 <button data-do="roster">← ${L('Candidats','Candidates')}</button> <button data-do="tour">${L('Visite guidée','Quick tour')}<span class="duration"> · 1 min</span></button>
 <div class="candidate">${photo(i)}<div>${campaignRibbon(i)}<h2>${names[i]}</h2>${signature(i)}<strong>${pct(score(i))}${L(" au départ"," at the start")}</strong>${ability(i)}</div></div>
 <div class="difficulty" role="group" aria-label="${L('Difficulté','Difficulty')}">
 <button data-do="standard" aria-pressed="${!expert}">${L('Classique','Standard')}</button><button data-do="expert" aria-pressed="${expert}">★ Expert</button>
 <small>${expert?L('Effets sur les factions masqués.','Faction effects hidden.'):L('Aperçu des effets sur les factions.','Preview faction effects.')}</small></div>
 <button class="primary" data-do="start">${L("Faire campagne →","Start campaign →")}</button>`
}
let smearTarget=null
let statsOpen=false
function trail(status,turn){
 const row=state.log.slice(0,8),points=[opening[player()],...row.map(x=>x.after)]
 const high=Math.max(6,...points)*1.12
 const y=x=>Math.round(40-36*x/high)
 let trace='M3 '+y(points[0])
 points.slice(1).forEach((v,i)=>{trace+='H'+(15+i*24)+'V'+y(v)+'H'+(27+i*24)})
 const votes=points.map(pct).join(' → ')
 const last=row.at(-1),delta=last?last.after-last.previous:0
 // Track which factions the answers themselves favour, independently of starting polls.
 const compass=row.reduce((a,x)=>{
  const v=events[x.event][x.option+2].slice(1)
  return a+v[5]+v[4]-v[0]-v[1]
 },0)
 const val=Math.max(-1,Math.min(1,compass/(Math.max(1,row.length)*10)))
 const direction=val<-.18?L('Gauche','Left'):val>.18?L('Droite','Right'):L('Centre','Centre')
 const highGain=state.votes[player()].map((v,f)=>100*(v-initial[player()][f])/weights[f])
 const bloc=highGain.indexOf(Math.max(...highGain))
 return `<div class="trail">
 <div class="trend"><div>${photo(player())}<div><b>${campaignBadge(player())}${names[player()]}</b><strong>${last?pct(last.previous)+' → '+pct(last.after):pct(score(player()))} <small class="${delta<0?'loss':'gain'}">${last?sign(+delta.toFixed(2))+' pts':L('Départ','Start')}</small></strong></div></div>
 <svg class="chart" viewBox="0 0 198 44" role="img" aria-label="${votes}" shape-rendering="crispEdges"><title>${votes}</title>
 ${Array.from({length:9},(_,i)=>`<path stroke="#58648f" d="M${3+i*24} 1v42"/>`).join('')}
 <path stroke="#6ce8bb" fill="none" stroke-width="2" d="${trace}"/>
 ${points.map((n,i)=>`<rect x="${i*24}" y="${y(n)-3}" width="6" height="6" fill="${i===points.length-1?'#ffdb66':'#b6f9f6'}"><title>${i} · ${pct(n)}</title></rect>`).join('')}</svg>
 <button data-do="stats" title="${L('Détails de campagne','Campaign details')}" aria-expanded="${statsOpen}" aria-controls="campaignStats">
 <span>${turn}</span>${status}</button></div>
 <div class="axis" id="campaignStats"><b>${L('Ligne de campagne','Campaign lean')} · ${direction}</b><div class="scale"><i style="left:${50+val*48}%"></i></div>
 <small>${row.length?(highGain[bloc]<0?L('Plus faible recul','Smallest loss'):L('Meilleure progression','Biggest gain'))+' · '+textFactions()[bloc]+' '+sign(+highGain[bloc].toFixed(1))+' pts':L('Gauche ← vos réponses → Droite','Left ← your answers → Right')}</small></div>
 </div>`
}
function attackSummary(x){
 if(!x)return ''
 return `<div class="attackResult ${x.success?'green':'red'}">${x.success?L('Attaque réussie','Smear succeeded')+' · '+names[x.target]:L('Retour de bâton contre vous','The attack backfired on you')} · −${x.lost.toFixed(2)} pts</div>`
}
function riskControls(){
 if(state.attack)return state.attack.turn===state.turn-1?attackSummary(state.attack):''
 if(state.phase!=='first')return ''
 const active=smearTarget!==null
 return `<div class="risk">
 <button data-do="smear" aria-pressed="${active}">${active?L('Annuler l’attaque','Cancel smear'):L('Coup bas','Smear a rival')} · 60% / 40%</button>
 ${active?`<select id="target" aria-label="${L('Adversaire','Target')}">${ranking(state.votes).filter(x=>x.id!==player()).map(x=>`<option value="${x.id}" ${smearTarget===x.id?'selected':''}>${names[x.id]} · ${pct(x.score)}</option>`).join('')}</select>
 <small>${L('60 % · La cible perd 15 % de ses voix, vous en récupérez la moitié. 40 % · Vous perdez 20 % de vos voix. La victime perd aussi 6 points d’approbation et gagne 5 de haine partout. Une seule tentative, après votre réponse.','60% · Your rival loses 15% of their votes and you take half of those. 40% · You lose 20% of your votes. Whoever takes the hit also loses 6 approval and gains 5 hatred across all factions. One attempt, resolved after your answer.')}</small>`:`<small>${L('Facultatif · Une tentative par campagne','Optional · Once per campaign')}</small>`}
 </div>`
}
function impactValue(value,diff,invert){
 const good=invert?diff<0:diff>0
 return `<span class="impact-meter vote-chart"><span class="number">${Math.round(value)} <b class="${diff===0?'flat':good?'positive':'negative'}">${diff?symbol(diff>0?'up':'down')+Math.abs(diff):'—'}</b></span>
 <span class="vote-chart-track" aria-hidden="true"><span class="${invert?'rival':''}" style="--share:${value}%"></span></span></span>`
}
function preview(i){
 if(expert)return ''
 const me=player(),active=i!==null
 const next=active?answer(state,i,armed):state
 const focus=state.spotlight[state.turn]
 const titles=`<div class="impactRow headings"><b>${L('Faction','Faction')}</b><b>${symbol('heart')}${L('Approbation','Approval')}</b><b>${symbol('flame')}${L('Haine','Hatred')}</b></div>`
 const rows=textFactions().map((name,f)=>{
  const [a,h]=state.ratings[me][f], [b,k]=next.ratings[me][f]
  return `<div class="impactRow ${focus===f?'featured':''}"><b>${focus===f?'★ ':''}${name}</b>${impactValue(b,Math.round(b)-Math.round(a),false)}${impactValue(k,Math.round(k)-Math.round(h),true)}</div>`
 })
 return `<div class="impactTitle"><b>${active?L('Réponse ','Answer ')+'ABC'[state.order[state.turn].indexOf(i)]+(armed?L(' + pouvoir',' + power'):''):L('Scores actuels','Current ratings')}</b>
 <span>★ <span class="impactHint">${L('Impact renforcé','Extra impact')} · </span>${textFactions()[focus]}</span></div>
 <div class="tables">${[0,3].map(n=>'<div>'+titles+rows.slice(n,n+3).join('')+'</div>').join('')}</div>
 <small>${active?L('Sur 100 · Vert = favorable · Rouge = défavorable · Hors coup bas','Out of 100 · Green helps · Red hurts · Excludes smear'):L('Survolez ou touchez une réponse pour comparer les effets.','Hover over or tap an answer to compare the effects.')}</small>`
}
function previous(){
 const item=state.log.at(-1)
 if(!item)return ''
 const e=textEvents()[item.event],msg=e[5]?e[5]+' · '+e[6][item.option]:L("Tour précédent · ","Last turn · ")+e[0]
 return `<div class="previous">${msg} <button class="link" data-do="journal">${L("Journal","Campaign log")}</button></div>`
}
function incidentPanel(){
 const f=state.spotlight[state.turn]
 const story=state.turn===2?L('Double facturation du meeting','Rally billed twice'):L('Un mémo interne contredit votre programme','A leaked memo contradicts your platform')
 const copy=state.turn===2?L('Deux factures, une seule salle. La presse attend vos comptes avant le prochain meeting.','Two invoices, one hall. Reporters want the accounts before your next rally.'):L('Une note propose de reporter votre mesure phare après les élections. Votre porte-parole en confirme la date.','A memo proposes delaying your flagship policy until after the election. Your spokesperson confirms the date.')
 return '<div class="label">'+L('Scandale fictif · ','Fictional scandal · ')+textFactions()[f]+'</div><h1>'+story+'</h1><p>'+copy+'</p><div class="answers">'+[
 ['audit',L('Ouvrir les archives','Open the records'),textFactions()[f]+' ↑ · '+textFactions()[(f+3)%6]+' ↓'],
 ['defend',L('Défendre votre équipe','Defend your team'),L('Bastion','Core voters')+' ↑ · '+textFactions()[f]+' ↓'],
 ['dismiss',L('Attendre que la polémique passe','Wait it out'),L('Léger recul général','Small nationwide loss')]
 ].map(([action,label,hint])=>'<button data-incident="'+action+'">'+label+'<small>'+hint+'</small></button>').join('')+'</div>'
}
function alliancePanel(){
 if(target||marathon||!qualified())return ''
 if(state.deal)return '<p>'+L('Accord signé avec ','Deal signed with ')+names[state.deal.id]+'</p>'
 const offers=allianceOffers(state)
 if(!offers.length)return ''
 return '<h2>'+L('Négocier un ralliement','Negotiate an endorsement')+'</h2><p>'+L('Un seul accord possible. Passez au débat pour décliner.','One deal only. Continue to the debate to decline.')+'</p><div class="answers">'+offers.map(({id,bloc,cost})=>{
  const gain=transfer(negotiate(state,id)).shares[state.finalists.indexOf(player())]-transfer(state).shares[state.finalists.indexOf(player())]
  return '<button data-ally="'+id+'">'+names[id]+' · '+(gain>0?'+':'')+gain.toFixed(2).replace('.',L(',','.'))+' pts<small>'+L('Concession à ','Concession to ')+textFactions()[bloc]+' ↑ · '+textFactions()[cost]+' ↓</small></button>'
 }).join('')+'</div>'
}
function visitPanel(){
 if(target||state.phase!=='first')return ''
 const budget=state.budget??5
 if(state.visitTurn===state.turn){
  const v=state.visit
  return `<p>${v.action===4?'France':regionMix[v.region][0]} · +${v.gain.toFixed(2).replace('.',L(',','.'))} pt · ${budget}/5</p>`
 }
 if(!budget)return ''
 return `<details class="visit"><summary>${L('Déplacement','Campaign stop')} · ${budget}/5</summary>
 <p>${L('Une action par tour. Le budget couvre toute la campagne. Les gains dépendent des factions locales.','One action per turn. Budget lasts the whole campaign. Gains depend on local factions.')}</p>
 <select id="destination" aria-label="Region">${regionMix.map(([name],i)=>`<option value="${i}">${name}</option>`).join('')}</select>
 ${L(['Meeting · votre base','Porte-à-porte · électorats à convaincre','Usine · gauche ouvrière','Salon agricole · ruraux','Télévision · France entière'],['Rally · core voters','Canvassing · weaker factions','Factory · labour left','Farm fair · rural appeal','Television · nationwide']).map((name,i)=>{
 const cost=[1,2,2,2,3][i]
 return `<button data-visit="${i}" ${budget<cost?'disabled':''}>${name} (−${cost})</button>`
 }).join('')}</details>`
}
function meeting(){
 if(!target&&state.phase==='first'&&[2,5].includes(state.turn)&&state.incident!==state.turn)return incidentPanel()
 const t=state.turn,e=textEvents()[state.schedule[t]],i=player(),debate=state.phase==='debate'
 const place=ranking(state.votes).findIndex(r=>r.id===i)+1
 const status=debate?L('Face à ','Against ')+names[state.finalists.find(id=>id!==i)]:L('Classement ','Rank ')+rankLabel(place)+' / 27'
 const turn=debate?L('Débat du second tour','Runoff debate'):L('Tour ','Turn ')+(t+1)+' / 8'
 return `${headquarters(i)}${trail(status,turn)}${t===0?kickoff(i):''}${!lobby&&!debate?`<button data-do="tour">${L('Visite guidée','Quick tour')} · 1 min</button>`:''}<div class="status">${status}</div>
 <div class="label">${turn}${e[5]?' · '+e[5]:''}</div>
 <h1>${e[5]?`<span class="eventPlace">${e[5]}</span> `:''}${e[0]}</h1><p>${e[1]}</p>
 <div class="answers">${state.order[t].map((id,k)=>`<button data-answer="${id}" aria-pressed="${response===id}"><b>${'ABC'[k]}</b>${e[2+id][0]}</button>`).join('')}</div>
 ${expert?`<div class="blind">★ EXPERT · ${L('Effets masqués','Faction previews off')}</div>`:`<div id="effects">${preview(response)}</div>`}
 ${state.incident===t?'<p>'+L('Scandale · variation nationale ','Scandal · national change ')+sign(+state.incidents.at(-1).change.toFixed(2))+' pts</p>':''}
 ${visitPanel()}${riskControls()}<div class="actions"><button data-do="power" aria-pressed="${armed}" ${state.used.includes(i)?'disabled':''}>★ ${powerName(i)}${state.used.includes(i)?L(' · utilisé',' · used'):armed?L(' · activé',' · active'):`<span class="usage">${L(' · 1 usage',' · one use')}</span>`}</button>
 <button class="primary" data-do="next" ${response===null?'disabled':''}>${debate?L("Dépouiller","Count votes"):smearTarget===null?L("Répondre","Confirm answer"):L("Répondre et attaquer","Answer & attack")} →</button></div>
 <div class="turnLinks">
 <button data-do="polls">${L('Classement','Standings')} ↓</button>
 <button data-do="ability">${L('Bonus','Bonuses')}</button>
 ${state.log.length?`<button data-do="journal">${L('Journal','Log')}</button>`:''}
 </div>
 ${passive(i)}<button class="link" data-do="ability">${L("Effet du pouvoir","What does this power do?")}</button> ${previous()}`
}
const publicGame='https://gregoirecampos99.github.io/panique-elysee/'
function challengePage(x){
 return `<section class="invitation">${skyline(x.id)}
 <div class="label">${L('Défi présidentiel','Presidential challenge')}</div>
 <h1>${L('Pouvez-vous faire mieux ?','Can you beat this score?')}</h1>
 ${resultCard(x,true)}
 <p>${L('Même candidature, mêmes questions, mêmes aléas. À vous de choisir les réponses.','Same candidate, same questions, same twists. You choose the answers.')}</p>
 <div><button class="link" data-do="home">${L('Choisir une autre candidature','Choose another candidate')}</button></div>
 </section>`
}
function challengeBar(){
 if(!target)return ''
 const round=target.rank<=2?L('2e tour','Runoff'):L('1er tour','Round 1')
 const goal=round+' · '+pct((target.rank<=2?target.final:target.first)/100)
 if(state.phase!=='done')return `<div class="blind">${L('Défi à battre','Score to beat')} · ${goal}</div>`
 const diff=compareScore(scoreSheet(state,transfer(state),seed,expert),target)
 const label=diff>0?L('Défi remporté !','You beat the score!'):diff===0?L('Égalité !','You matched the score!'):L('Défi perdu','Challenge lost')
 return `<div class="blind">${label} · ${L('Objectif','Target')} · ${goal}</div>`
}
function resultCard(x,shared=false){
 const {id,rank}=x,k=rank<=2
 const groups=scoreLabels(x)
 const labels=L(['Faction','Sexe','Âge'],['Faction','Gender','Age'])
 const delta=Number((x.first/100-opening[id]).toFixed(2))
 const status=scoreStatus(x)
 const coalition=groupNames(x.coalition,textFactions())
 return `<div class="share">
 <div class="recap">${photo(id)}<div><small>${campaignBadge(id)}${L('Panique à l’Élysée !','Panic at the Élysée!')} · ${x.expert?'★ Expert':L('Classique','Standard')}</small><strong>${names[id]}</strong><small class="verdict">${status}</small></div>
 <b>${pct((k?x.final:x.first)/100)}<small>${!k?L('1er tour','Round 1'):L('2e tour','Runoff')}</small></b></div>
 <div class="rankline">${L('1er tour','Round 1')} · #${rank}/${names.length} · ${pct(x.first/100)} · ${sign(delta).replace('.',L(',','.'))} pts ${L('depuis le départ','since launch')}</div>
 ${shared?`<button class="primary" data-do="accept">${L('Relever le défi','Play against this score')} →</button>`: ''}
 <b>${L('Mes meilleurs scores au premier tour','My strongest groups in round 1')}</b>
 <div class="bestGroups">${groups.map((g,j)=>`<div><small>${labels[j]}</small><b>${g.name}</b><strong>${pct(g.value)}</strong></div>`).join('')}</div>
 ${coalition?`<p class="note"><b>${L('Coalition gagnante','Winning coalition')} · ${names[x.winner]}</b><br>${coalition}</p>`:''}
 ${shared?'':`<div class="copyTools"><button class="primary" data-do="copy">${L('Copier mes résultats','Copy my results')}</button></div>
 <small id="copied" aria-live="polite"></small>
 <textarea hidden readonly id="summary" aria-label="${L('Résumé du résultat','Result summary')}"></textarea>`}</div>`
}
// Paste the public Integration URL here. Never include an account key.
const feedbackEndpoint='https://formspree.io/f/myejlvbk'
let review={}
function feedbackForm(){
 if(!feedbackEndpoint)return ''
 return `<details class="feedback">
 <summary>${L('Donner mon avis sur le jeu','Give feedback on the game')}</summary>
 <form>
 <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" hidden>
 <fieldset><legend>${L('Votre note','Your rating')}</legend>
 <div class="stars">${[1,2,3,4,5].map(n=>`<label><input type="radio" required name="rating" value="${n}" aria-label="${n}${L(' sur 5',' out of 5')}" ${review.rating==n?'checked':''}><span aria-hidden="true">★</span></label>`).join('')}</div></fieldset>
 <label for="feedbackText">${L('Votre commentaire (facultatif)','Your comment (optional)')}</label>
 <textarea id="feedbackText" name="message" rows="4" maxlength="500" aria-describedby="feedbackHelp"></textarea>
 <p id="feedbackHelp">${L('Sans compte. Formspree transmet votre avis et le nom du personnage au créateur du jeu en privé. Évitez les informations personnelles.','No account needed. Formspree sends your feedback and character name privately to the game creator. Leave out personal information.')} (${names[player()]})</p>
 <button class="primary" type="submit">${L('Envoyer mon avis','Send feedback')}</button>
 </form><p role="status"></p></details>`
}
function updateReview(){
 const panel=board.querySelector('.feedback')
 if(!panel)return
 const form=panel.querySelector('form')
 form.hidden=!!review.sent
 form.elements.message.value=review.message||''
 for(const field of form.elements)field.disabled=!!review.pending
 panel.querySelector('[role=status]').textContent=review.sent?L('Merci pour votre avis !','Thanks for your feedback!'):
  review.pending?L('Envoi en cours…','Sending…'):
  review.failed?L('Envoi non confirmé. Réessayez.','Delivery unconfirmed. Please try again.'):''
}
board.addEventListener('input',e=>{
 if(e.target.closest('.feedback'))review[e.target.name]=e.target.value
})
board.addEventListener('submit',async e=>{
 if(!e.target.closest('.feedback'))return
 e.preventDefault()
 if(!feedbackEndpoint||review.sent||review.pending)return
 const data=new FormData(e.target)
 data.set('candidate',names[player()])
 const current=review
 current.pending=true
 updateReview()
 const controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),15000)
 try{
  const res=await fetch(feedbackEndpoint,{method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal})
  if(!res.ok)throw Error('Submission failed')
  current.sent=true
  current.message=''
 }catch{
  current.failed=true
 }finally{
  clearTimeout(timeout)
  current.pending=false
  if(current===review)updateReview()
 }
})
function runoff(){
 if(marathon&&state.phase==='between'&&qualified()&&!target)return finalRound()
 const [a,b]=state.finalists,r=transfer(state),done=state.phase==='done',me=player()
 const title=done?r.winner===null?L("Égalité parfaite","A perfect tie"):r.winner===me?L("À vous l’Élysée !","The Élysée is yours!"):names[r.winner]+L(" remporte la présidentielle"," wins the presidency"):qualified()?L("Vous êtes au second tour !","You made the runoff!"):L("Votre consigne de vote","Who gets your endorsement?")
 return `${skyline(me)}${headquarters(me)}${state.attack?.turn===7?attackSummary(state.attack):''}<div class="label">${done?L("Résultats définitifs","Final results"):L("Entre les deux tours","Between rounds")}</div><h1>${title}</h1>
 <p>${done?r.winner===me?L("Les cartons sont prêts. Les promesses restent sur le trottoir.","The boxes are packed. The promises are still on the pavement."):L("Vous annoncez votre retrait définitif. Jusqu’à lundi.","You announce your permanent retirement from politics. Until Monday."):qualified()?L("Dernier débat en vue. Les voix du premier tour sont acquises, les reports restent à convaincre.","One debate left. Your first-round voters are staying. Everyone else is up for grabs."):L("Vous êtes éliminé. Vos électeurs écouteront votre consigne. Certains en feront même quelque chose.","You’re out. Your voters will listen to your endorsement. A few might even follow it.")}</p>
 <div class="duel">${[a,b].map((id,k)=>`<div>${photo(id)}<b>${names[id]}</b><strong>${pct(r.shares[k])}</strong><small>${L("Premier tour · ","First round · ")}${pct(score(id))}</small></div>`).join('')}</div>
 <p class="note">${done?L("Suffrages exprimés","Share of valid votes"):L("Projection avant décision","Projection before your decision")} · ${L("Abstention parmi les votants du premier tour","Abstention among first-round voters")} ${pct(r.totals[2])}</p>
 ${alliancePanel()}<div class="actions">${done?L("<button data-do=\"restart\">Changer de candidat</button><button class=\"primary\" data-do=\"start\">Rejouer</button>","<button data-do=\"restart\">Change candidate</button><button class=\"primary\" data-do=\"start\">Play again</button>"):qualified()?L("<button class=\"primary\" data-do=\"debate\">Dernier débat →</button>","<button class=\"primary\" data-do=\"debate\">Final debate →</button>"):[a,b].map(id=>`<button data-back="${id}">${L("Soutenir ","Back ")}${names[id]}</button>`).join('')+L("<button data-back=\"-1\">Vote libre</button>","<button data-back=\"-1\">No endorsement</button>")}</div>
 ${done?resultCard(scoreSheet(state,r,seed,expert))+feedbackForm():''}
 ${regionResults(r)}
 ${groupResults(r,a,b)}
 <h2>${L("Reports de voix","Vote transfers")}</h2><p class="note">${L("Chaque barre répartit les électeurs d’un candidat entre les finalistes et l’abstention.","Each bar shows how a candidate’s voters split between the finalists and abstention.")}</p>
 <div class="vote-chart">${transferLegend([a,b])}
 ${ranking(state.votes).map(({id})=>transferRow(names[id],r.flows[id],[a,b],
  `${L('1er tour','Round 1')} · ${pct(score(id))} · ${[a,b].includes(id)?L('Finaliste','Finalist'):L('Consigne','Endorsement')+' · '+(names[state.endorsements[id]]||L('Libre','None'))}`)).join('')}</div>${previous()}`
}
function regionResults(r){
 const rows=regionalVotes(state.votes,r)
 const runoffLabel=state.phase==='done'?L('Second tour','Runoff'):L('Projection','Projection')
 return `<details><summary>${L('Vote par région · 18 régions','Regional vote · 18 regions')}</summary>
 <p class="note">${L('Simulation fictive selon les factions. Sélectionnez une région dans le classement pour voir tous les scores du premier tour.','Fictional simulation based on faction mix. Select a region in the leaderboard for all first-round scores.')}</p>
 <div class="vote-chart">${r?`${transferLegend(state.finalists)}<p class="note">${L('Barres du second tour, abstention comprise. Les scores exprimés sont indiqués séparément.','Runoff bars include abstention. Shares of valid votes are shown separately.')}</p>`:''}
 ${rows.map(({name,first,final,total})=>{
  const top=Math.max(...first)
  const leaders=names.filter((_,i)=>top-first[i]<1e-9)
  const detail=`${L('En tête · 1er tour','Round 1 leader')} · ${leaders.join(' / ')} · ${pct(100*top/total)}`
  if(!final)return `<div class="vote-chart-row"><b>${name}</b><span class="vote-chart-detail">${detail}</span>
   <div class="vote-chart-track" aria-hidden="true"><span style="--share:${100*top/total}%"></span></div></div>`
  const valid=sum(final.slice(0,2))
  const validText=valid>0?state.finalists.map((id,index)=>`${names[id]} ${pct(100*final[index]/valid)}`).join(' · '):'—'
  return transferRow(name,final,state.finalists,`${detail}<br>${runoffLabel} · ${L('Suffrages exprimés','Valid votes')} · ${validText}`)
 }).join('')}</div></details>`
}
function groupResults(r,a,b){
 return `<details open><summary>${L("Reports par sexe, âge et faction","Transfers by gender, age and faction")}</summary>
 <div class="vote-chart">${transferLegend([a,b])}
 ${textGroups().map((name,g)=>transferRow(name,r.byGroup[g],[a,b])).join('')}
 ${textFactions().map((name,f)=>transferRow(name,r.byFaction[f],[a,b])).join('')}</div></details>`
}
function transferLabels(finalists){
 return [...finalists.map(id=>names[id]),L('Abstention','Abstention')]
}
function transferLegend(finalists){
 const tones=['','rival','abstain']
 return `<div class="vote-chart-key">${transferLabels(finalists).map((name,index)=>`<span class="${tones[index]}">${name}</span>`).join('')}</div>`
}
function transferRow(label,values,finalists,extra=''){
 const total=sum(values),tones=['','rival','abstain']
 const shares=values.map(value=>total>0?100*value/total:0)
 const labels=transferLabels(finalists)
 return `<div class="vote-chart-row"><b>${label}</b>${extra?`<span class="vote-chart-detail">${extra}</span>`:''}
 <div class="vote-chart-track" aria-hidden="true">${shares.map((share,index)=>`<span class="${tones[index]}" style="--share:${share}%"></span>`).join('')}</div>
 <div class="vote-chart-values">${shares.map((share,index)=>`<span class="${tones[index]}"><span class="chart-sr">${labels[index]} </span>${total>0?pct(share):'—'}</span>`).join('')}</div></div>`
}
function applyCampaign(id){
 const root=document.body
 if(root.dataset.campaign===String(id))return
 const [ink,accent,,,,tint,lettering,path]=campaigns[id]
 root.dataset.campaign=id
 root.dataset.lettering=lettering
 const tile=`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><path d="${path}" fill="none" stroke="#${ink}" stroke-opacity=".065" stroke-width="2"/></svg>`
 root.style.setProperty('--campaign','#'+ink)
 root.style.setProperty('--highlight','#'+accent)
 root.style.setProperty('--tint','#'+tint)
 root.style.setProperty('--tile',`url("data:image/svg+xml,${encodeURIComponent(tile)}")`)
}
const electionMapView={}
function render(top=false){
 tip.hidden=true
 applyCampaign(invitation?.id??player())
 const oldFeedback=board.querySelector('.feedback')
 const oldMap=board.querySelector('.vote-map')
 if(invitation){board.innerHTML=challengePage(invitation);return}
 if(lobby&&pickingCandidate){
  board.innerHTML=roster()
  if(top)window.scrollTo(0,0)
  return
 }
 const pos=board.querySelector('.list')?.scrollTop||0
 board.innerHTML=`<section>${challengeBar()}${lobby?choose():['first','debate'].includes(state.phase)?meeting():runoff()}</section>${polls()}`
 if(!lobby){
  const root=document.createElement('details')
  root.className='vote-map'
  root.open=oldMap?.open??false
  board.querySelector('aside h2').after(root)
  const done=state.phase==='done'
  const current=done?regionalVotes(state.votes,transfer(state)).map(({final})=>final.slice(0,2).map(v=>100*v/(final[0]+final[1]))):mapShares(state.votes)
  if(electionMapView.phase!==state.phase||!oldMap) Object.assign(electionMapView,{phase:state.phase,shown:undefined,candidate:-1,selected:oldMap?electionMapView.selected:0})
  const ids=done?state.finalists:names.map((_,id)=>id)
  geographicElectionMap(root,current,ids.map(id=>names[id]),ids.map(id=>'#'+campaigns[id][0]),!done&&state.previousVotes?mapShares(state.previousVotes):null,done||state.phase==='between',electionMapView)
 }
 const summary=board.querySelector('#summary')
 if(summary){
   if(oldFeedback)board.querySelector('.feedback').open=oldFeedback.open
   if(window.arcadeDaily)window.arcadeDaily.result(board.querySelector('.copyTools'),transfer(state).winner===player(),names[player()]+' · '+pct(score(player())))
   updateReview()
   const url=playURL()
   summary.value=shareMessage(scoreSheet(state,transfer(state),seed,expert),url,state.log)
 }
 board.querySelector('.list').scrollTop=pos
 if(top)window.scrollTo(0,0)
}
let lastPanel=null
dialog.oncancel=()=>{lastPanel=null}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')document.querySelector('[data-do=menu]').setAttribute('aria-expanded','false')
})
function show(title,html,wide=false){
 tip.hidden=true
 dialog.classList.toggle('wide',wide)
 modal.innerHTML=`<button class="close" data-do="language">${L('EN','FR')}</button><button class="close"  data-do="close">${L("Fermer ×","Close ×")}</button><h2>${title}</h2>${html}`
 dialog.showModal()
 dialog.scrollTop=0
}
function step(s){
 if(!lobby&&s.turn>0&&s.turn!==state.turn)s.previousVotes=state.votes
 if(s.finalists.includes(s.player))window.arcadeAward?.('ballot')
 beep(s.phase==="first"?490:880,.14)
 if(s.phase==='done'&&state.phase!=='done'){
  if(transfer(s).winner===s.player)victoryTone()
 }
 state=s;response=null;armed=false;smearTarget=null;if(lobby)filter=-1;render(true)
}
function playURL(){
 const canonical=document.querySelector('meta[name="game-url"]')?.content
 if(canonical&&isEnglish&&/^https:\/\/[^/]+\.github\.io\//.test(canonical))return canonical.replace(/\/?$/,'/en.html')
 if(canonical&&/^https:\/\//.test(canonical))return canonical
 if(location.protocol==='https:'&&location.hostname.endsWith('.github.io'))return new URL(isEnglish?'./en.html':'./',location.href).href
 return publicGame+(isEnglish?'en.html':'')
}
function beginChallenge(){
 if(!invitation)return
 target=invitation
 invitation=null
 expert=target.expert
 state.player=target.id
 commands.start()
}
const commands={
 sneak(){launchFinal(false)},fight(){launchFinal(true)},
 polls(){
  board.querySelector('aside').scrollIntoView({block:'start'})
  board.querySelector('#filter').focus({preventScroll:true})
 },
 backToTurn(){
  board.querySelector('[data-do=stats]').focus({preventScroll:true})
  window.scrollTo(0,0)
 },
 stats(){
  statsOpen=!statsOpen
  board.querySelector('[data-do=stats]').setAttribute('aria-expanded',String(statsOpen))
 },
 tour:quickTour,
 roster(){pickingCandidate=true;render(true)},
 standard(){if(lobby){expert=false;render()}},
 expert(){if(lobby){expert=true;render()}},
 language(){
  setLanguage(!isEnglish)
  const url=new URL(location.href)
  url.searchParams.set('lang',document.documentElement.lang)
  history.replaceState(null,'',url)
  try{localStorage.arcadeLang=document.documentElement.lang}catch{}
  if(parent!==window)parent.postMessage({arcadeLanguage:document.documentElement.lang},location.origin)
  render()
 },
 menu(){
  const button=document.querySelector('[data-do=menu]')
  button.setAttribute('aria-expanded',button.getAttribute('aria-expanded')!=='true')
 },
 accept:beginChallenge,
 async copy(){
  const field=document.querySelector('#summary'),notice=document.querySelector('#copied')
  field.hidden=true
  try{await navigator.clipboard.writeText(field.value)}
  catch{
   field.hidden=false
   field.focus()
   field.select()
   let copied=false
   try{copied=document.execCommand('copy')}catch{}
   if(!copied){
    notice.textContent=L('Texte sélectionné. Utilisez la commande Copier.','Text selected. Use your device’s Copy command.')
    return
   }
   field.hidden=true
  }
  notice.textContent=L('Résultats et lien du défi copiés !','Results and challenge link copied!')
 },
 start(){
  if(window.arcadeDaily){state.player=window.arcadeDaily.candidate;expert=false}
  seed=window.arcadeDaily?.seed??target?.seed??Math.floor(Math.random()*4294967296)
  review={};lobby=false;step(startRace(player(),campaignRandom(seed),target?.deck??2))
  board.querySelector('.kickoff')?.classList.add('picked')
 },
 restart(){if(!lobby&&state.phase!=='done')show(L("Abandonner cette campagne ?","Abandon this campaign?"),L("<button data-do=\"home\">Retour au choix du candidat</button>","<button data-do=\"home\">Choose a different candidate</button>"));else commands.home()},
 home(){
  if(window.arcadeDaily)return location.assign("arcade/")
  statsOpen=false
  if(location.hash)history.replaceState(null,'',location.pathname+location.search)
  target=invitation=null;pickingCandidate=true;lobby=true;step(startRace(player()))
 },
 power(){armed=!armed;render()},
 smear(){smearTarget=smearTarget===null?ranking(state.votes).find(r=>r.id!==player()).id:null;render()},
 next(){step(answer(state,response,armed,smearTarget))},
 debate(){step(proceed(state))},
 ability(){show(L("Pouvoir unique","Special power"),ability(player())+L("<p>Activez-le avant de répondre. Vous pouvez le garder pour le dernier débat si vous êtes qualifié. Une seule utilisation par partie.</p>","<p>Activate it before confirming an answer. You can save it for the runoff debate if you qualify. Once per campaign.</p>"))},
 matrix(){show(L("Vote par électorat","Voter breakdown"),L("<p>Les scores totalisent 100 % dans chaque électorat avant arrondi. Seuls les scores nationaux de départ viennent du sondage.</p>","<p>Scores total 100% within each electorate before rounding. Only the opening national figures come from the poll.</p>")+matrix(),true)},
 journal(){show(L("Journal de campagne","Campaign log"),state.log.map((x,i)=>{
 const e=textEvents()[x.event]
 return `<h3>${i+1}. ${e[0]}</h3><p>${e[2+x.option][0]}</p>${state.attack?.turn===i?attackSummary(state.attack):''}<small>${i<8?pct(x.previous)+' → '+pct(x.after):L("Débat final","Final debate")}${x.use?' · '+powerName(player()):''}</small><p>${e[5]?e[6][x.option]:''}</p><small>${x.activated.map(j=>names[j]+' · '+powerName(j)).join('<br>')}</small>`
 }).join(''))},
 source(){show(L("Le point de départ","Starting poll"),`<p>${L("Toluna Harris Interactive pour M6, RTL et L’Express. Terrain du 15 au 17 décembre 2026. Hypothèse avec Gabriel Attal et Édouard Philippe. Base de 1 347 inscrits certains de voter et ayant exprimé un choix.","Toluna Harris Interactive for M6, RTL and L’Express. Fieldwork ran from 15 to 17 December 2026. This scenario includes both Gabriel Attal and Édouard Philippe. It covers 1,347 registered voters who were certain to vote and expressed a preference.")}</p><p><a target="_blank" rel="noopener" href="https://www.commission-des-sondages.fr/files/notices/2026/decembre/10442-pres-iv-toluna-harris-interactive-20-decembre.pdf">${L("Commission des sondages · notice 10442","French polling commission · filing 10442")}</a></p><p>${L("Photographie datée, sans mise à jour automatique. Les 0 % hors enquête sont une convention du jeu. Factions, poids, réactions, consignes et résultats sont fictifs.","This poll is a snapshot with no automatic updates. A 0% start means the candidate was outside the poll. Factions, weights, reactions, endorsements and results are fictional.")}</p>`+ranking(initial).filter(r=>r.score>0).map(r=>names[r.id]+' · '+pct(r.score)).join('<br>'))},
 rules(){show(L("La règle du jeu","How to play"),`<p>${L("Choisissez un nom dans les intentions de vote. Parmi 75 sujets, chaque campagne tire cinq questions nationales et trois rencontres avec des partenaires différents. Un sixième sujet national est réservé au débat final. Comparez trois réponses et validez-en une. Les autres candidats jouent aussi et disposent de leur propre pouvoir.","Pick a name in the polls. Each campaign draws five domestic questions and three different international partners from a pool of 75 scenarios. A sixth domestic question is reserved for the final debate. Compare three answers and confirm one. Your rivals also campaign and have powers of their own.")}</p>
 <p>${L("La courbe suit votre score national. La jauge gauche-droite résume les réponses favorables aux communistes et écologistes ou aux conservateurs et nationalistes. Elle ne donne aucun bonus.","The chart tracks your national vote. The left–right gauge compares how your answers favour Communists and Greens versus Conservatives and Nationalists. The gauge itself gives no bonus.")}</p>
 <p>${L("En mode Expert, les effets de chaque réponse sont masqués avant validation. Les règles de calcul restent les mêmes. La faction étoilée réagit plus fortement. Les trois principaux rivaux font campagne partout. Au-delà de 14 %, les mauvaises réponses coûtent davantage. Les opinions se rapprochent progressivement de 40 en approbation et de 35 en haine avant chaque réponse du premier tour.","Expert mode hides the preview before you commit. Scoring stays the same. The starred faction reacts more strongly. Your three leading rivals campaign nationwide. Above 14%, unpopular answers hurt more. Before each first-round answer, approval drifts towards 40 and hatred towards 35.")}</p>
 <p>${L("Le coup bas est facultatif. Choisissez un adversaire et validez votre réponse pour tenter votre chance. Le résultat apparaît dans le journal.","The smear is optional. Choose a rival and confirm your answer to take the risk. The campaign log records the outcome.")}</p>
 <p>${L("Votre passif est toujours actif. Il augmente les gains de voix dans le groupe indiqué et l’attrait de votre candidature pour les reports au second tour. Un bonus de 10 % transforme 100 voix gagnées en 110, sans changer les intentions de vote de départ.","Your passive trait always applies. It boosts new votes and runoff appeal in the named group. A 10% bonus turns 100 new votes into 110 without changing the starting poll.")}</p>
 <p>${L("Les répartitions par sexe et par âge sont fictives. Chaque électeur est compté dans une faction, une tranche d’âge et un groupe de sexe. Les colonnes se lisent séparément.","The gender and age breakdowns are fictional. Each voter belongs to one faction, one age group and one gender group. Read each column separately.")}</p>
 <p>${L("Chaque faction a ses préférences. Monter en approbation attire des voix, susciter la haine en coûte. Survolez les candidats ou touchez leur nom pour consulter les jauges. Filtrez le classement pour suivre une faction.","Each faction has its own preferences. Approval attracts votes. Hatred costs you votes. Hover over a candidate or tap their name to inspect their ratings. Filter the polls to follow a faction.")}</p>
 <p>${L("Activez votre pouvoir une fois, avant une réponse. Les deux premiers se qualifient. En cas d’égalité exacte à la qualification, l’ordre interne des candidats départage les ex æquo.","You can activate your power once before confirming an answer. The top two candidates advance. The game’s internal candidate order breaks exact ties for qualification.")}</p>
 <p>${L("Éliminé, vous pouvez soutenir un finaliste ou laisser le vote libre. Qualifié, vous participez au débat final. Les finalistes gardent leurs électeurs. Pour les autres, une consigne multiplie l’attrait du candidat par 1,28. Passer de 0 à 50 de haine réduit l’attrait de près de 65 % à approbation égale. Une fraction peut s’abstenir.","If eliminated, endorse a finalist or stay neutral. If you qualify, you get one last debate. Finalists keep their voters. For other voters, an endorsement multiplies the endorsed candidate’s appeal by 1.28. At the same approval rating, going from 0 to 50 hatred cuts appeal by about 65%. Some voters may abstain.")}</p>`)}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled||b.closest(".vote-map")||b.hasAttribute("data-breakdown"))return
 const d=b.dataset
 if(d.do!=='menu')document.querySelector('[data-do=menu]').setAttribute('aria-expanded','false')
 if(dialog.open)dialog.close()
 if(d.do==='language'&&b.closest('dialog')&&lastPanel){
  const panel=lastPanel
  lastPanel=null
  commands.language()
  panel()
  return
 }
 if(d.do!=='language')lastPanel=null
 if(d.power!==undefined)lastPanel=()=>show(names[+d.power],ability(+d.power))
 else if(d.person!==undefined&&!lobby)lastPanel=()=>show(L("Profil électoral","Voter profile"),profile(+d.person))
 else if(['source','rules','restart','ability','matrix','journal'].includes(d.do))lastPanel=commands[d.do]
 if('visit' in d){
  state=campaignVisit(state,+board.querySelector('#destination').value,+d.visit)
  render();return
 }
 if('incident' in d){step(handleScandal(state,d.incident));return}
 if('ally' in d){step(negotiate(state,+d.ally));return}
 if('power' in d){
  tip.hidden=true
  show(names[+d.power],ability(+d.power))
  return
 }
 if('person' in d){
  if(lobby){
   const fromRoster=pickingCandidate
   pickingCandidate=false
   state.player=+d.person
   render(fromRoster||innerWidth<900)
   board.querySelector('.candidate').classList.add('picked')
   if(fromRoster)board.querySelector('[data-do=roster]').focus({preventScroll:true})
   if(innerWidth<900&&!fromRoster)board.querySelector('.candidate').scrollIntoView({block:'start'})
  }
  else show(L("Profil électoral","Voter profile"),profile(+d.person))
 }else if('answer' in d){response=+d.answer;render()}
 else if('back' in d)step(proceed(state,+d.back<0?null:+d.back))
 else commands[d.do]?.()
})
board.addEventListener('change',e=>{
 if(e.target.id==='target'){smearTarget=+e.target.value;return}
 if(e.target.id==='filter'){filter=+e.target.value;render();board.querySelector('#filter').focus({preventScroll:true});tip.hidden=true}
})
modal.addEventListener('change',e=>{
 if(e.target.id==='matrix-audience')modal.querySelector('#matrix-chart').innerHTML=matrixBars(+e.target.value)
})
function hover(e){
 const b=e.target.closest('button')
 if(!b)return
 if(!expert&&b.hasAttribute('data-answer'))document.querySelector('#effects').innerHTML=preview(+b.dataset.answer)
 if(!b.hasAttribute('data-person')||dialog.open)return
 if(b.closest('.roster')){
  if(e.type==='mouseover'&&matchMedia('(hover:none)').matches)return
  const id=+b.dataset.person
  tip.innerHTML=`<strong>${names[id]}</strong>${ability(id)}`
  tip.hidden=false
  const r=b.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight
  const left=r.right+w+20<=innerWidth?r.right+10:r.left>=w+18?r.left-w-10:(innerWidth-w)/2
  const top=left>=r.right||left+w<=r.left?r.top+(r.height-h)/2:r.top>h+15?r.top-h-10:r.bottom+10
  tip.style.left=left+'px'
  tip.style.top=Math.max(5,Math.min(innerHeight-h-9,top))+'px'
  return
 }
 if(innerWidth<900)return
 tip.innerHTML=profile(+b.dataset.person,true)
 tip.hidden=false
 const rect=b.getBoundingClientRect()
 tip.style.left=Math.max(5,rect.left-tip.offsetWidth-22)+'px'
 tip.style.top=Math.max(5,Math.min(innerHeight-tip.offsetHeight-8,rect.top-100))+'px'
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')tip.hidden=true})
function leave(e){
 const b=e.target.closest('button')
 if(!b||b.contains(e.relatedTarget))return
 tip.hidden=true
 if(!expert&&b.hasAttribute('data-answer'))document.querySelector('#effects').innerHTML=preview(response)
}
for(const event of ['mouseover','focusin'])board.addEventListener(event,hover)
for(const event of ['mouseout','focusout'])board.addEventListener(event,leave)
document.addEventListener('scroll',()=>{
 const card=board.querySelector('.roster [data-person]:focus-visible')||board.querySelector('.roster [data-person]:hover')
 if(card&&!dialog.open){
  const r=card.getBoundingClientRect()
  if(r.bottom>0&&r.top<innerHeight){hover({target:card,type:card.matches(':focus-visible')?'focusin':'mouseover'});return}
 }
 tip.hidden=true
},true)
if(typeof window.addEventListener==='function')window.addEventListener('hashchange',()=>{
 const next=readScore(location.hash)
 if(next){invitation=next;target=null;lobby=true;expert=next.expert;render(true)}
 else if(invitation||target)commands.home()
})
setLanguage(isEnglish)
soundSwitch(document.querySelector("header"))
if(window.arcadeDaily){pickingCandidate=false;commands.start()}
else render()
