'use strict'
const board=document.querySelector('#board'),modal=document.querySelector('#modal'),dialog=document.querySelector('dialog'),tip=document.querySelector('#tip')
let expert=false
let state=startRace(9),lobby=true,filter=-1,armed=false,response=null
const pct=n=>isEnglish?n.toFixed(2)+"%":n.toFixed(2).replace('.',',')+' %'
const sign=n=>n>0?'+'+n:String(n)
const photo=i=>i===26?L("<span class=\"portrait bill\">PAYÉ</span>","<span class=\"portrait bill\">PAID</span>"):`<img class="portrait" src="photos/${i}.jpg" alt="">`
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
function profile(i){
 const groups=breakdown()
 return `<h3>${names[i]}</h3><div class="profile"><b>Faction</b><b>Vote</b><b>Appr.</b><b>${L("Haine","Hatred")}</b>${textFactions().map((name,f)=>`<span>${name}</span><b>${pct(100*state.votes[i][f]/weights[f])}</b><b class="green">${state.ratings[i][f][0]}</b><b class="red">${state.ratings[i][f][1]}</b>`).join('')}</div><div class="demographics">${textGroups().map((name,g)=>`<small>${name}<br><b>${pct(groups.share(i,g))}</b></small>`).join('')}</div>${ability(i)}`
}
function polls(){
 const rows=ranking(state.votes)
 const groups=breakdown()
 const value=i=>filter<0?score(i):filter<6?state.votes[i][filter]*100/weights[filter]:groups.share(i,filter-6)
 if(filter!==-1)rows.sort((a,b)=>value(b.id)-value(a.id))
 return `<aside><h2>${state.finalists.length?L("Premier tour","First round"):L("Intentions de vote","Voting intentions")}</h2>
 <select id="filter" aria-label="${L('Électorat','Voters')}"><option value="-1">${L("France entière","Nationwide")}</option><optgroup label="${L("Sexe et âge · simulation","Gender and age · simulated")}">${textGroups().map((n,g)=>`<option value="${6+g}" ${filter===6+g?'selected':''}>${n}</option>`).join('')}</optgroup><optgroup label="Factions">${textFactions().map((n,i)=>`<option value="${i}" ${filter===i?'selected':''}>${n} · ${weights[i]}${L(" % du vote","% of voters")}</option>`).join('')}</optgroup></select>
 <small>${lobby?L("Choisissez un nom. ","Pick a name. "):''}${L("Survolez une ligne pour voir les six factions.","Hover over a name to see all six factions.")}</small>
 <div class="list">${rows.map(({id},i)=>`<button data-person="${id}" class="row ${id===player()?'mine':''}" style="--fill:${value(id)}%"><span>${i+1}</span>${photo(id)}<b>${names[id]}</b><strong>${pct(value(id))}</strong></button>`).join('')}</div>
 <button class="link" data-do="matrix">${L("Détail par sexe, âge et faction →","View gender, age and faction breakdown →")}</button></aside>`
}
function matrix(){
 const groups=breakdown()
 return `<div class="scroll"><table><thead><tr><th>${L("Candidat","Candidate")}</th><th>France</th>${[...textGroups(),...textFactions()].map(f=>'<th>'+f+'</th>').join('')}</tr></thead><tbody>${ranking(state.votes).map(({id})=>`<tr><th>${names[id]}</th><td>${pct(score(id))}</td>${textGroups().map((_,g)=>`<td>${pct(groups.share(id,g))}</td>`).join('')}${textFactions().map((_,f)=>`<td>${pct(100*state.votes[id][f]/weights[f])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
}
function privacyControl(){
 if(!metrics.available)return ''
 return `<div class="privacy"><label><input type="checkbox" id="countGames" ${metrics.enabled?'checked':''}> ${L('Autoriser le comptage anonyme pour ce jeu','Allow anonymous counts for this game')}</label>
 <button class="link" data-do="privacy">${L('Confidentialité','Privacy details')}</button>
 <div id="saveConsent" ${metrics.enabled?'':'hidden'}><label><input id="rememberCounts" type="checkbox" ${metrics.remembered?'checked':''}> ${L('Mémoriser mon accord 90 jours sur ce navigateur','Remember my consent for 90 days in this browser')}</label>
 <small id="saveError" hidden>${L('Impossible de modifier la préférence enregistrée.','Could not update the saved preference.')}</small></div>
 <small id="countWarning" role="status" ${metrics.failed&&metrics.enabled?'':'hidden'}>${L('Comptage indisponible. Vous pouvez continuer à jouer.','Counting unavailable. You can keep playing.')}</small></div>`
}
function choose(){
 const i=player()
 return `${skyline()}<div class="label">${L("Élection présidentielle · 2027","French presidential election · 2027")}</div><h1>${L("À vous de faire campagne","Hit the campaign trail")}</h1>
 <p>${L("Choisissez votre candidat dans le classement. Huit événements, deux places au second tour et un seul fauteuil.","Pick a candidate from the polls. Eight events, two spots in the runoff and one very comfortable chair.")}</p>
 <div class="candidate">${photo(i)}<div><h2>${names[i]}</h2><strong>${pct(score(i))}${L(" au départ"," at the start")}</strong>${ability(i)}</div></div>
 <div class="difficulty" role="group" aria-label="${L('Difficulté','Difficulty')}">
 <button data-do="standard" aria-pressed="${!expert}">${L('Classique','Standard')}</button><button data-do="expert" aria-pressed="${expert}">★ Expert</button>
 <small>${expert?L('Aucun aperçu des effets sur les factions, même au débat.','No faction previews, even in the runoff debate.'):L('Comparez les effets sur les factions avant de répondre.','Preview faction effects before answering.')}</small></div>
 <button class="primary" data-do="start">${L("Faire campagne →","Start campaign →")}</button>
 ${privacyControl()}
 <p class="note">${L("Départ national · Toluna Harris Interactive, 15–17 déc. 2026, hypothèse Attal et Philippe. Les personnages hors sondage démarrent à 0 %. Les profils et les votes par sexe, âge et faction sont simulés.","National baseline · Toluna Harris Interactive, 15–17 December 2026, Attal and Philippe scenario. Candidates outside the poll start at 0%. Voting patterns by gender, age and faction are simulated.")}</p>
 <button class="link" data-do="source">${L("Source et méthode","Source and methodology")}</button>`
}
let smearTarget=null
function trail(){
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
 <div class="trend"><div>${photo(player())}<div><b>${names[player()]}</b><strong>${pct(score(player()))} <small class="${delta<0?'loss':'gain'}">${last?sign(+delta.toFixed(2))+' pts':L('Départ','Start')}</small></strong></div></div>
 <svg viewBox="0 0 198 44" role="img" aria-label="${votes}" shape-rendering="crispEdges"><title>${votes}</title>
 ${Array.from({length:9},(_,i)=>`<path stroke="#58648f" d="M${3+i*24} 1v42"/>`).join('')}
 <path stroke="#6ce8bb" fill="none" stroke-width="2" d="${trace}"/>
 ${points.map((n,i)=>`<rect x="${i*24}" y="${y(n)-3}" width="6" height="6" fill="${i===points.length-1?'#ffdb66':'#b6f9f6'}"><title>${i} · ${pct(n)}</title></rect>`).join('')}</svg></div>
 <div class="axis"><b>${L('Ligne de campagne','Campaign lean')} · ${direction}</b><div class="scale"><i style="left:${50+val*48}%"></i></div>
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
 return `<span class="number">${Math.round(value)} <b class="${diff===0?'flat':good?'positive':'negative'}">${diff?symbol(diff>0?'up':'down')+Math.abs(diff):'—'}</b></span>`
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
 return `<div class="impactTitle"><b>${active?L('Après la réponse','After your answer')+' '+ 'ABC'[state.order[state.turn].indexOf(i)]+(armed?L(' + pouvoir',' + power'):''):L('Vos scores actuels','Your current ratings')}</b>
 <span>${L('★ Impact renforcé','★ Extra impact')} · ${textFactions()[focus]}</span></div>
 <div class="tables">${[0,3].map(n=>'<div>'+titles+rows.slice(n,n+3).join('')+'</div>').join('')}</div>
 <small>${active?L('Sur 100 · Vert = favorable · Rouge = défavorable · Hors coup bas','Out of 100 · Green helps · Red hurts · Excludes smear'):L('Survolez ou touchez une réponse pour comparer les effets.','Hover over or tap an answer to compare the effects.')}</small>`
}
function previous(){
 const item=state.log.at(-1)
 if(!item)return ''
 const e=textEvents()[item.event],msg=e[5]?e[5]+' · '+e[6][item.option]:L("Tour précédent · ","Last turn · ")+e[0]
 return `<div class="previous">${msg} <button class="link" data-do="journal">${L("Journal","Campaign log")}</button></div>`
}
function meeting(){
 const t=state.turn,e=textEvents()[state.schedule[t]],i=player(),debate=state.phase==='debate'
 const place=ranking(state.votes).findIndex(r=>r.id===i)+1
 return `${trail()}<div class="status">${debate?L("Face à ","Against ")+names[state.finalists.find(id=>id!==i)]:L('Classement ','Rank ')+rankLabel(place)+' / 27'}</div>
 <div class="label">${debate?L("Débat du second tour","Runoff debate"):L("Tour ","Turn ")+(t+1)+' / 8'}${e[5]?' · '+e[5]:''}</div>
 <h1>${e[0]}</h1><p>${e[1]}</p>
 <div class="answers">${state.order[t].map((id,k)=>`<button data-answer="${id}" aria-pressed="${response===id}"><b>${'ABC'[k]}</b>${e[2+id][0]}</button>`).join('')}</div>
 ${expert?`<div class="blind">★ EXPERT · ${L('Effets masqués','Faction previews off')}</div>`:`<div id="effects">${preview(response)}</div>`}
 ${riskControls()}<div class="actions"><button data-do="power" aria-pressed="${armed}" ${state.used.includes(i)?'disabled':''}>★ ${powerName(i)} · ${state.used.includes(i)?L("utilisé","used"):armed?L("activé","active"):L("1 usage","one use")}</button>
 <button class="primary" data-do="next" ${response===null?'disabled':''}>${debate?L("Dépouiller","Count votes"):smearTarget===null?L("Répondre","Confirm answer"):L("Répondre et attaquer","Answer & attack")} →</button></div>
 ${passive(i)}<button class="link" data-do="ability">${L("Effet du pouvoir","What does this power do?")}</button> ${previous()}`
}
const publicGame='https://gregoirecampos99.github.io/panique-elysee/'
function resultCard(r){
 const id=player(),k=state.finalists.indexOf(id),stats=campaignStats(state,isEnglish?english:data)
 const labels=L(['Faction','Sexe','Âge'],['Faction','Gender','Age'])
 const url=playURL(),href=url.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
 const delta=Number(stats.swing.toFixed(2))
 const status=k<0?L('Élimination','Eliminated'):r.winner===null?L('Égalité','Tie'):r.winner===id?L('Victoire','Winner'):L('Finaliste','Runner-up')
 return `<div class="share">
 <div class="recap">${photo(id)}<div><small>${L('Panique à l’Élysée !','Panic at the Élysée!')} · ${expert?'★ Expert':L('Classique','Standard')}</small><strong>${names[id]}</strong><small class="verdict">${status}</small></div>
 <b>${pct(k<0?score(id):r.shares[k])}<small>${k<0?L('1er tour','Round 1'):L('2e tour','Runoff')}</small></b></div>
 <div class="rankline">${L('1er tour','Round 1')} · #${stats.rank}/${names.length} · ${pct(score(id))} · ${sign(delta).replace('.',L(',','.'))} pts ${L('depuis le départ','since launch')}</div>
 <b>${L('Mes meilleurs scores au premier tour','My strongest groups in round 1')}</b>
 <div class="bestGroups">${stats.groups.map((g,j)=>`<div><small>${labels[j]}</small><b>${g.name}</b><strong>${pct(g.value)}</strong></div>`).join('')}</div>
 <a href="${href}" target="_blank" rel="noopener noreferrer">${L('Jouer','Play')} · ${href}</a>
 <div class="copyTools">
 ${navigator.share?`<button class="primary" data-do="sharePost">${L('Partager avec le lien','Share with link')}</button>`:''}
 <button data-do="copyLink">${L('Copier le lien','Copy link')}</button>
 <button class="${navigator.share?'':'primary'}" data-do="copyImage">${L('Copier la carte','Copy card')}</button>
 <button data-do="copy">${L('Copier mon résultat en texte','Copy my result as text')}</button><button data-do="download">${L('Enregistrer le PNG','Save PNG')}</button></div>
 <p class="note">${L('Pour un lien cliquable, collez la carte puis le lien dans le texte de la publication. Si le lien disparaît, le QR code reste sur la carte.','For a clickable link, paste the card first, then paste the link into your post. The QR code stays on the image even if the app drops the link.')}</p>
 <small id="copied" aria-live="polite"></small>
 <details><summary>${L('Aperçu du texte à partager','Preview share text')}</summary><textarea readonly id="summary" aria-label="${L('Résumé du résultat','Result summary')}"></textarea></details></div>`
}
function runoff(){
 const [a,b]=state.finalists,r=transfer(state),done=state.phase==='done',me=player()
 const title=done?r.winner===null?L("Égalité parfaite","A perfect tie"):r.winner===me?L("À vous l’Élysée !","The Élysée is yours!"):names[r.winner]+L(" remporte la présidentielle"," wins the presidency"):qualified()?L("Vous êtes au second tour !","You made the runoff!"):L("Votre consigne de vote","Who gets your endorsement?")
 return `${state.attack?.turn===7?attackSummary(state.attack):''}<div class="label">${done?L("Résultats définitifs","Final results"):L("Entre les deux tours","Between rounds")}</div><h1>${title}</h1>
 <p>${done?r.winner===me?L("Les cartons sont prêts. Les promesses restent sur le trottoir.","The boxes are packed. The promises are still on the pavement."):L("Vous annoncez votre retrait définitif. Jusqu’à lundi.","You announce your permanent retirement from politics. Until Monday."):qualified()?L("Dernier débat en vue. Les voix du premier tour sont acquises, les reports restent à convaincre.","One debate left. Your first-round voters are staying. Everyone else is up for grabs."):L("Vous êtes éliminé. Vos électeurs écouteront votre consigne. Certains en feront même quelque chose.","You’re out. Your voters will listen to your endorsement. A few might even follow it.")}</p>
 <div class="duel">${[a,b].map((id,k)=>`<div>${photo(id)}<b>${names[id]}</b><strong>${pct(r.shares[k])}</strong><small>${L("Premier tour · ","First round · ")}${pct(score(id))}</small></div>`).join('')}</div>
 <p class="note">${done?L("Suffrages exprimés","Share of valid votes"):L("Projection avant décision","Projection before your decision")} · ${L("Abstention parmi les votants du premier tour","Abstention among first-round voters")} ${pct(r.totals[2])}</p>
 <div class="actions">${done?L("<button data-do=\"restart\">Changer de candidat</button><button class=\"primary\" data-do=\"start\">Rejouer</button>","<button data-do=\"restart\">Change candidate</button><button class=\"primary\" data-do=\"start\">Play again</button>"):qualified()?L("<button class=\"primary\" data-do=\"debate\">Dernier débat →</button>","<button class=\"primary\" data-do=\"debate\">Final debate →</button>"):[a,b].map(id=>`<button data-back="${id}">${L("Soutenir ","Back ")}${names[id]}</button>`).join('')+L("<button data-back=\"-1\">Vote libre</button>","<button data-back=\"-1\">No endorsement</button>")}</div>
 ${done?resultCard(r):''}
 ${groupResults(r,a,b)}
 <h2>${L("Reports de voix","Vote transfers")}</h2><p class="note">${L("La colonne « 1er tour » donne le score national du candidat. Les trois dernières colonnes répartissent ses électeurs entre les deux finalistes et l’abstention.","Round 1 shows each candidate’s national share. The last three columns show how their voters split between the two finalists and abstention.")}</p>
 <div class="scroll"><table><thead><tr><th>${L("Candidat","Candidate")}</th><th>${L("1er tour","Round 1")}</th><th>${L("Consigne","Endorsement")}</th><th>${names[a]}</th><th>${names[b]}</th><th>Abst.</th></tr></thead><tbody>
 ${ranking(state.votes).map(({id})=>transferRow(names[id],r.flows[id],`<td><b>${pct(score(id))}</b></td><td>${[a,b].includes(id)?L("Finaliste","Finalist"):names[state.endorsements[id]]||L("Libre","No endorsement")}</td>`)).join('')}</tbody></table></div>${previous()}`
}
function groupResults(r,a,b){
 return `<details open><summary>${L("Reports par sexe, âge et faction","Transfers by gender, age and faction")}</summary>
 <div class="scroll"><table><thead><tr><th>${L("Électorat simulé","Simulated voters")}</th><th>${names[a]}</th><th>${names[b]}</th><th>Abst.</th></tr></thead><tbody>
 ${textGroups().map((name,g)=>transferRow(name,r.byGroup[g])).join('')}
 ${textFactions().map((name,f)=>transferRow(name,r.byFaction[f])).join('')}</tbody></table></div></details>`
}
function transferRow(label,values,extra=''){
 return `<tr><th>${label}</th>${extra}${values.map(n=>'<td>'+(sum(values)>0?pct(100*n/sum(values)):'—')+'</td>').join('')}</tr>`
}
function render(top=false){
 tip.hidden=true
 const pos=board.querySelector('.list')?.scrollTop||0
 board.innerHTML=`<section>${lobby?choose():['first','debate'].includes(state.phase)?meeting():runoff()}${lobby?'':privacyControl()}</section>${polls()}`
 const summary=board.querySelector('#summary')
 if(summary){
   const url=playURL()
   summary.value=resultText(state,url,isEnglish?english:null,expert)
 }
 board.querySelector('.list').scrollTop=pos
 if(top)window.scrollTo(0,0)
}
function show(title,html,wide=false){
 tip.hidden=true
 dialog.classList.toggle('wide',wide)
 modal.innerHTML=`<button class="close" data-do="close">${L("Fermer ×","Close ×")}</button><h2>${title}</h2>${html}`
 dialog.showModal()
 dialog.scrollTop=0
}
function step(s){
 if(s.phase==='done'&&state.phase!=='done')metrics.finish()
 state=s;response=null;armed=false;smearTarget=null;if(lobby)filter=-1;render(true)
}
function playURL(){
 const canonical=document.querySelector('meta[name="game-url"]')?.content
 if(canonical&&isEnglish&&/^https:\/\/[^/]+\.github\.io\//.test(canonical))return canonical.replace(/\/?$/,'/en.html')
 if(canonical&&/^https:\/\//.test(canonical))return canonical
 if(location.protocol==='https:'&&location.hostname.endsWith('.github.io'))return new URL(isEnglish?'./en.html':'./',location.href).href
 try{
   const from=new URL(document.referrer)
   if(from.protocol==='https:'&&from.hostname.endsWith('.itch.io')&&from.pathname.length>1)return from.origin+from.pathname
 }catch{}
 return publicGame+(isEnglish?'en.html':'')
}
function cardBlob(canvas){
 return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(),'image/png'))
}
function postCaption(){
 const me=player(),k=state.finalists.indexOf(me),r=transfer(state)
 const outcome=k<0?L('1er tour','Round 1'):r.winner===me?L('Victoire','Victory'):L('2e tour','Runoff')
 return names[me]+' · '+outcome+' · '+pct(k<0?score(me):r.shares[k])+(expert?' · ★ Expert':'')+'\n'+L('À vous de jouer !','Your turn!')
}
const commands={
 standard(){if(lobby){expert=false;render()}},
 expert(){if(lobby){expert=true;render()}},
 language(){setLanguage(!isEnglish);render()},
 download(){saveCard(drawCard())},
 async copyLink(){
  const notice=document.querySelector('#copied'),url=playURL()
  try{
   await navigator.clipboard.writeText(url)
   notice.textContent=L('Lien copié ! Collez-le dans votre publication.','Link copied! Paste it into your post.')
  }catch{
   const input=document.createElement('input')
   input.readOnly=true;input.value=url
   input.setAttribute('aria-label',L('Lien du jeu','Game link'))
   notice.textContent=L('Copiez ce lien : ','Copy this link ')
   notice.append(input);input.focus();input.select()
  }
 },
 async sharePost(){
  const notice=document.querySelector('#copied')
  const payload={title:L('Panique à l’Élysée !','Panic at the Élysée!'),url:playURL(),text:postCaption()}
  try{
   if(navigator.canShare){
    const file=new File([await cardBlob(drawCard())],'panique.png',{type:'image/png'})
    const withCard={...payload,files:[file]}
    if(navigator.canShare(withCard))payload.files=[file]
   }
   await navigator.share(payload)
   notice.textContent=payload.files?L('Vérifiez que le lien figure dans la publication.','Check that your app included the link.'):L('Lien et texte uniquement. Utilisez « Enregistrer le PNG » pour joindre la carte.','Link and text only. Use Save PNG to attach the card.')
  }catch(error){
   notice.textContent=error.name==='AbortError'?'':L('Utilisez « Copier le lien » et joignez la carte.','Use Copy link and attach the card.')
  }
 },
 async copyImage(){
  const notice=document.querySelector('#copied'),canvas=drawCard()
  try{
   const png=cardBlob(canvas)
   const link=document.querySelector('.share a').cloneNode(false)
   link.textContent=playURL()
   const image=document.createElement('img')
   image.src=canvas.toDataURL('image/png');image.alt=postCaption();image.width=600
   link.prepend(image,document.createElement('br'))
   await navigator.clipboard.write([new ClipboardItem({'image/png':png,'text/html':new Blob([link.outerHTML],{type:'text/html'}),'text/plain':new Blob([document.querySelector('#summary').value],{type:'text/plain'})})])
   metrics.copy()
   notice.textContent=L('Collez la carte, puis utilisez « Copier le lien » si le texte manque.','Paste the card, then use Copy link if the caption is missing.')
  }catch{
   saveCard(canvas)
   notice.textContent=L('Copie indisponible. Téléchargement du PNG lancé.','Clipboard unavailable. PNG download started.')
  }
 },
 async copy(){
   const field=document.querySelector('#summary'),notice=document.querySelector('#copied')
   let copied=false
   try{await navigator.clipboard.writeText(field.value);copied=true}
   catch{
     const preview=field.closest?.('details')
     if(preview)preview.open=true
     field.focus()
     field.select()
     try{copied=document.execCommand('copy')}catch{}
   }
   if(copied)metrics.copy()
   notice.textContent=copied?L("Résultat copié !","Result copied!"):L("Texte sélectionné. Utilisez la commande Copier de votre appareil.","Text selected. Use your device’s Copy command.")
 },
 privacy(){show(L('Comptage facultatif','Optional counts'),L(
  '<p>Avec votre accord, Abacus ajoute une unité à des compteurs publics lors de l’ouverture de la page, au début et à la fin des parties, lors des nouvelles parties et à la première copie réussie de chaque résultat.</p><p>Aucun identifiant, cookie, candidat, choix ou score envoyé par le jeu. Comme tout service web, Abacus reçoit votre adresse IP et les en-têtes du navigateur. Décochez la case pour arrêter. Votre accord expire au rechargement, sauf si vous choisissez de le mémoriser. Seule la date d’expiration est enregistrée localement pendant 90 jours.</p>',
  '<p>If you opt in, Abacus increments public totals for page opens, campaign starts, finishes, replays and the first successful copy of each result.</p><p>The game sends no identifiers, cookies, candidates, choices or scores. Like any web service, Abacus receives your IP address and browser headers. Uncheck the box to stop. Consent resets on reload unless you choose to remember it. Only the expiry date is stored locally for 90 days.</p>')+
  '<a href="https://v2.jasoncameron.dev/abacus/" target="_blank" rel="noreferrer">Abacus</a>')},
 start(){metrics.start();lobby=false;step(startRace(player()))},
 restart(){if(!lobby&&state.phase!=='done')show(L("Abandonner cette campagne ?","Abandon this campaign?"),L("<button data-do=\"home\">Retour au choix du candidat</button>","<button data-do=\"home\">Choose a different candidate</button>"));else commands.home()},
 home(){lobby=true;step(startRace(player()))},
 power(){armed=!armed;render()},
 smear(){smearTarget=smearTarget===null?ranking(state.votes).find(r=>r.id!==player()).id:null;render()},
 next(){step(answer(state,response,armed,smearTarget))},
 debate(){step(proceed(state))},
 ability(){show(L("Pouvoir unique","Special power"),ability(player())+L("<p>Activez-le avant de répondre. Vous pouvez le garder pour le dernier débat si vous êtes qualifié. Une seule utilisation par partie.</p>","<p>Activate it before confirming an answer. You can save it for the runoff debate if you qualify. Once per campaign.</p>"))},
 matrix(){show(L("Vote par électorat","Voter breakdown"),L("<p>Chaque colonne totalise 100 % avant arrondi. Seule la colonne France au départ vient du sondage.</p>","<p>Each column totals 100% before rounding. Only the opening national figures come from the poll.</p>")+matrix(),true)},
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
 if(!b||b.disabled)return
 const d=b.dataset
 if(dialog.open)dialog.close()
 if('person' in d){
  if(lobby){state.player=+d.person;render(innerWidth<900)}
  else show(L("Profil électoral","Voter profile"),profile(+d.person))
 }else if('answer' in d){response=+d.answer;render()}
 else if('back' in d)step(proceed(state,+d.back<0?null:+d.back))
 else commands[d.do]?.()
})
board.addEventListener('change',e=>{
 if(e.target.id==='countGames'){
  metrics.toggle(e.target.checked,!lobby&&state.phase!=='done')
  document.querySelector('#saveConsent').hidden=!metrics.enabled
  document.querySelector('#rememberCounts').checked=metrics.remembered
  document.querySelector('#countWarning').hidden=!metrics.enabled||!metrics.failed
  return
 }
 if(e.target.id==='rememberCounts'){
  document.querySelector('#saveError').hidden=metrics.remember(e.target.checked)
  e.target.checked=metrics.remembered
  return
 }
 if(e.target.id==='target'){smearTarget=+e.target.value;return}
 if(e.target.id==='filter'){filter=+e.target.value;board.querySelector('aside').outerHTML=polls();tip.hidden=true}
})
function hover(e){
 const b=e.target.closest('button')
 if(!b)return
 if(!expert&&b.hasAttribute('data-answer'))document.querySelector('#effects').innerHTML=preview(+b.dataset.answer)
 if(!b.hasAttribute('data-person')||innerWidth<900)return
 tip.innerHTML=profile(+b.dataset.person)
 tip.hidden=false
 const rect=b.getBoundingClientRect()
 tip.style.left=Math.max(5,rect.left-tip.offsetWidth-22)+'px'
 tip.style.top=Math.max(5,Math.min(innerHeight-tip.offsetHeight-8,rect.top-100))+'px'
}
function leave(e){
 const b=e.target.closest('button')
 if(!b||b.contains(e.relatedTarget))return
 tip.hidden=true
 if(!expert&&b.hasAttribute('data-answer'))document.querySelector('#effects').innerHTML=preview(response)
}
for(const event of ['mouseover','focusin'])board.addEventListener(event,hover)
for(const event of ['mouseout','focusout'])board.addEventListener(event,leave)
document.addEventListener('scroll',()=>tip.hidden=true,true)
setLanguage(isEnglish)
render()

// Draw the shareable score sheet locally. No external images or tracking pixels.
function drawCard(){
 const canvas=document.createElement('canvas')
 const url=playURL(),matrix=gameCodes[url]
 canvas.width=1200;canvas.height=matrix?1000:900
 const ctx=canvas.getContext('2d'),ink='#152445',paper='#fff9e8',gold='#ffdb62',mint='#70edbd'
 const me=player(),r=transfer(state),k=state.finalists.indexOf(me),win=r.winner===me
 const stats=campaignStats(state,isEnglish?english:data)
 const box=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 function line(value,x,y,size,color,max,align='left'){
  ctx.textAlign=align;ctx.fillStyle=color
  ctx.font='bold '+size+'px "Courier New",monospace'
  ctx.fillText(value,x,y,max)
 }
 box(0,0,1200,canvas.height,ink)
 for(let i=0;i<3;i++)box(i*400,0,400,14,['#3969ea',paper,'#f05149'][i])
 line(L('PANIQUE À L’ÉLYSÉE !','PANIC AT THE ÉLYSÉE!'),54,85,48,paper,780)
 box(870,38,276,62,gold)
 line(expert?'★ EXPERT':L('CLASSIQUE','STANDARD'),1008,81,34,ink,252,'center')
 const verdict=k<0?L('ÉLIMINATION · 1ER TOUR','ELIMINATED · ROUND 1'):r.winner===null?L('ÉGALITÉ','TIE'):win?L('VICTOIRE · 2E TOUR','ELECTED · RUNOFF'):L('FINALISTE · 2E TOUR','RUNNER-UP · RUNOFF')
 line(verdict,54,179,34,gold,680)
 line(names[me],50,260,67,paper,695)
 line(pct(k<0?score(me):r.shares[k]),1146,244,92,mint,373,'right')
 const quote=win?L('Les promesses seront livrées séparément.','Campaign promises sold separately.'):L('Je quitte la politique. Jusqu’à lundi.','I’m leaving politics. Until Monday.')
 line(quote,54,321,33,paper,1090)
 box(44,365,1112,174,'#253c65')
 const points=[opening[me],...state.log.slice(0,8).map(x=>x.after)]
 const delta=Number(stats.swing.toFixed(2))
 line(L('1ER TOUR','ROUND 1')+'  #'+stats.rank+'/'+names.length,74,421,34,paper,375)
 line(pct(score(me)),74,496,56,gold,245)
 line(sign(delta).replace('.',L(',','.'))+' pts',328,490,30,mint,152)
 const high=Math.max(...points,1),y=v=>Math.round(507-v/high*106)
 points.forEach((v,i)=>{
  const x=520+74*i,h=y(v)
  box(x-1,396,2,118,'#48628d')
  if(i){
   const prev=y(points[i-1])
   box(x-74,prev-3,74,6,mint)
   box(x-3,Math.min(h,prev),6,Math.abs(prev-h),mint)
  }
  box(x-8,h-8,16,16,i===8?gold:paper)
 })
 line(L('MES MEILLEURS SCORES AU 1ER TOUR','MY STRONGEST GROUPS IN ROUND 1'),48,598,32,paper,1100)
 stats.groups.forEach((g,i)=>{
  const x=44+i*375
  box(x,626,362,132,paper)
  line(g.name,x+181,676,31,ink,335,'center')
  line(pct(g.value),x+181,733,45,'#1a46ae',335,'center')
 })
 box(0,800,1200,canvas.height-800,gold)
 if(matrix){
  const pitch=Math.floor(188/(matrix.length+8)),side=pitch*(matrix.length+8)
  const left=1156-side,top=900-side/2
  box(left,top,side,side,'white')
  matrix.forEach((row,y)=>[...row].forEach((bit,x)=>{
   if(bit==='1')box(left+(x+4)*pitch,top+(y+4)*pitch,pitch,pitch,'black')
  }))
  line(L('À VOUS DE JOUER →','YOUR TURN →'),44,885,52,ink,880)
  line(url,44,948,30,ink,905)
 }else{
  line(L('À VOUS DE JOUER →','YOUR TURN →'),44,861,34,ink,325)
  line(url,1152,860,29,ink,748,'right')
 }
 return canvas
}
function saveCard(canvas){
 const a=document.createElement('a')
 a.href=canvas.toDataURL('image/png')
 a.download='panique-'+(expert?'expert':'standard')+'.png'
 a.click()
}
