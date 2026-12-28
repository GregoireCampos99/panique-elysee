'use strict'
const findNovel=id=>document.getElementById(id)
const novelStorage='arcadeNovel.v4'
const casting=findNovel('casting'),roster=findNovel('roster'),story=findNovel('story')
const speaker=findNovel('speaker'),actions=findNovel('actions'),log=findNovel('historyPanel')
const factionOverlay=findNovel('factionOverlay')
let save=null
try{
 const stored=JSON.parse(localStorage.getItem(novelStorage))
 if(Number.isInteger(stored?.candidate)&&novelCast[stored.candidate]&&Array.isArray(stored.path)&&readNovel(stored.path,novelCast[stored.candidate],stored.candidate))save=stored
 if(!save){
  const previousRoad=localStorage.getItem('arcadeNovel.v3')
  const previous=JSON.parse(previousRoad??localStorage.getItem('arcadeNovel.v2')??localStorage.getItem('arcadeNovel.v1'))
  if(Number.isInteger(previous?.candidate)&&novelCast[previous.candidate]){
   const path=previousRoad&&Array.isArray(previous.path)?previous.path.slice():[]
   while(!readNovel(path,novelCast[previous.candidate],previous.candidate))path.pop()
   save={candidate:previous.candidate,path}
  }
 }
}catch{}

function pickNovel(candidate){
 save={candidate,path:[]}
 showNovel(true)
}

function novelPortrait(candidate){
 const portrait=document.createElement('img')
 portrait.className='candidate-photo'
 portrait.src='../photos/'+candidate+'.jpg'
 portrait.alt=''
 return portrait
}

function novelName(scene){
 if(scene.title)return L(...scene.title)
 if(scene.speaker==='candidate')return names[save.candidate]
 if(scene.speaker==='mayor')return L('La maire de Saint-Agrafe','The mayor of Saint-Agrafe')
 if(scene.outlet){
  const name=novelMedia[scene.outlet][0]
  return novelMediaFormat(scene.outlet)==='tv'
   ?L('Interview télévisée · ','TV interview · ')+name
   :L('Interview dans la presse écrite · ','Newspaper interview · ')+name
 }
 return L(...scene.place)
}

function novelText(scene){
 if(scene.outlet)return L(...novelMediaQuestions[scene.outlet])
 return L(...(novelCast[save.candidate][scene.profileLine]??scene.text))
}

function novelDate(id,scene){
 const [month,day]=scene.date??novelDates[id]
 return new Intl.DateTimeFormat(L('fr-FR','en-GB'),{month:'long',day:'numeric',timeZone:'UTC'})
  .format(new Date(Date.UTC(2026,month-1,day)))
}

function mediaReport(entry){
 const outlet=novelMedia[entry.choice.outlet][0]
 const {reaction}=entry.coverage
 return outlet+' · '+(reaction>0?L('Couverture favorable','Favourable coverage'):reaction<0?L('Couverture critique','Critical coverage'):L('Couverture partagée','Mixed coverage'))
}

function renderRaceDashboard(state){
 const format=new Intl.NumberFormat(L('fr-FR','en-GB'),{style:'percent',maximumFractionDigits:1})
 const sections=state.route==='president'
  ?[[L('Votre candidature','Your candidacy'),state.campaign.personal,false]]
  :[[names[save.candidate],state.campaign.team,false]]
 if(state.id==='decision')sections.push([L('Projection si vous vous présentez','Projection if you run'),state.campaign.personal,true])
 findNovel('raceNumbers').replaceChildren(...sections.map(([title,stats,projected])=>{
  const ticket=document.createElement('section'),heading=document.createElement('h3'),numbers=document.createElement('dl')
  ticket.className='race-ticket'+(projected?' projected':'')
  heading.textContent=title
  for(const [label,value,key] of [
   [L('Parrainages de maires','Mayoral endorsements'),`${stats.endorsements} / ${nominationMinimum}`,'endorsements'],
   [L('Sondage national','National polling'),format.format(stats.pollTenths/1000),'poll']
  ]){
   const row=document.createElement('div'),term=document.createElement('dt'),amount=document.createElement('dd')
   term.textContent=label
   amount.textContent=value
   amount.dataset.metric=key
   row.append(term,amount)
   numbers.append(row)
  }
  ticket.append(heading,numbers)
  return ticket
 }))
 findNovel('raceNote').textContent=state.nomination===true
  ?L('Candidature validée · seuil de 500 parrainages atteint à la clôture.','Qualified for the ballot · 500 endorsements reached by the deadline.')
  :state.nomination===false
   ?L('Candidature refusée · moins de 500 parrainages à la clôture.','Ballot entry refused · fewer than 500 endorsements at the deadline.')
   :L('Il faut au moins 500 parrainages à la clôture. Les sondages sont des estimations de la simulation.','At least 500 endorsements are required by the deadline. Polls are estimates within the simulation.')
 if(state.route==='president'&&state.nomination!==false){
  const target=format.format(independentPollTarget/1000)
  findNovel('raceNote').append(L(` Pour gagner, visez au moins ${target} dans les sondages en plus de votre objectif de soutiens.`,` To win, aim for at least ${target} in polling alongside your support target.`))
 }
}

function renderFactions(state){
 const labels=L(factions,novelFactionNames)
 const candidateRatings=profiles[save.candidate].map(([rating])=>rating)
 const home=candidateRatings.indexOf(Math.max(...candidateRatings))
 const last=state.history.findLast(entry=>entry.factionChanges)
 findNovel('factionLegend').textContent=state.route==='president'
  ?L('Votre approbation personnelle, sur 100. Les variations viennent de votre dernière prise de position.','Your personal approval out of 100. Changes are from your latest position.')
  :L('Votre approbation personnelle, sur 100. ★ indique le meilleur bastion de votre candidat.','Your personal approval out of 100. ★ marks your candidate’s strongest faction.')
 findNovel('factionRows').replaceChildren(...state.approval.map((approval,index)=>{
  const row=document.createElement('li'),name=document.createElement('span'),bar=document.createElement('progress'),value=document.createElement('strong')
  name.textContent=labels[index]+(index===home&&state.route!=='president'?' ★':'')
  const delta=last?.factionChanges[index]??0
  bar.max=100;bar.value=approval;bar.setAttribute('aria-label',name.textContent)
  value.textContent=`${approval}/100`+(delta?` (${delta>0?'+':''}${delta})`:'')
  row.append(name,bar,value)
  return row
 }))
}

function novelEffects(entry){
 const tags=document.createElement('div')
 tags.className='impact-tags'
 const effects=[[entry.trustChange,L('Confiance','Trust')],[entry.baseChange,L('Soutiens','Support')]]
 if(entry.independent)effects.shift()
 for(const [delta,label] of effects){
  const tag=document.createElement('span')
  if(delta)tag.className=delta>0?'up':'down'
  tag.textContent=label+' '+(delta>0?'+':'')+delta
  tags.append(tag)
 }
 return tags
}

function renderCampaignState(state,profile){
 const meters=findNovel('meters')
 const scores=[
  ['trust',L('Confiance du candidat','Candidate trust'),L('Objectif ministère','Cabinet target'),state.trust,state.goals.trust],
  ['support',L('Vos soutiens','Your support'),L('Objectif présidence','Presidential target'),state.base,state.goals.base]
 ]
 if(state.route==='president')scores.shift()
 meters.replaceChildren(...scores.map(([kind,label,goal,value,target])=>{
  const wrapper=document.createElement('label'),bar=document.createElement('progress')
  wrapper.className='novel-meter '+kind
  wrapper.append(`${label} ${value} / ${target} · ${goal}`,bar)
  bar.max=target
  bar.value=Math.max(0,Math.min(value,target))
  return wrapper
 }))
 const impact=findNovel('impact')
 impact.replaceChildren()
 if(state.id==='decision'||state.marchSupport!==null&&state.history.at(-1)?.id==='decision'){
  const tally=document.createElement('p')
  const support=state.marchSupport??state.base
  tally.textContent=state.route==='president'
   ?L(`Soutiens emportés dans votre candidature au 1er mars : ${support}.`,`Support carried into your bid on March 1: ${support}.`)
   :state.route==='minister'
    ?L(`Soutiens réunis au 1er mars : ${support}. Votre campagne continue avec votre candidat.`,`Support collected by March 1: ${support}. You’re staying with your candidate.`)
    :L(`Soutiens réunis au 1er mars : ${support}. Vous les emportez si vous vous présentez.`,`Support collected by March 1: ${support}. You carry it into your own bid if you run.`)
  impact.append(tally)
 }
 const last=state.history.findLast(entry=>entry.choice?.approach||entry.choice?.id==='duck')
 if(last){
  const title=document.createElement('p'),effect=document.createElement('p')
  title.textContent=L('Dernière décision · ','Latest decision · ')+L(...last.choice.label)
  impact.append(title,novelEffects(last))
  if(last.coverage){
   const headline=document.createElement('strong')
   headline.textContent=mediaReport(last)
   impact.append(headline)
  }
  if(last.choice.result){
   effect.textContent=L(...last.choice.result)
   impact.append(effect)
  }
  if(last.reaction){
   const response=document.createElement('p')
   response.textContent=last.reaction>0
    ?L('Cette méthode plaît à votre candidat.','This approach suits your candidate.')
    :L('Cette méthode contrarie votre candidat.','This approach goes against your candidate’s instincts.')
   impact.append(response)
  }
  if(state.id==='crisis'){
   const callback={
    promise:['La présentatrice brandit un carton imprimé avec votre promesse.','The presenter holds up one of the boxes printed with your promise.'],
    negotiate:['La maire sort votre calendrier signé et montre la date du prochain contrôle.','The mayor pulls out your signed timetable and points to the next review date.'],
    refuse:['La présentatrice a votre refus dans ses notes. Elle vous demande ce que vous pouvez faire maintenant.','The presenter has your refusal in her notes. She asks what you can do now.']
   }[save.path.find(id=>['promise','negotiate','refuse'].includes(id))]
   const reminder=document.createElement('p')
   reminder.textContent=L(...callback)
   impact.append(reminder)
  }
 }
 const body=findNovel('profileBody')
 const lane=document.createElement('strong'),brief=document.createElement('p'),likes=document.createElement('p'),red=document.createElement('p')
 lane.textContent=L(...profile.lane)
 brief.textContent=L(...profile.brief)
 likes.textContent=L('Privilégie · ','Favours · ')+profile.likes.map(id=>L(...novelApproaches[id])).join(' · ')
 red.textContent=L('Approche que votre candidat désapprouve (−2 en confiance) : ','Approach your candidate dislikes (−2 trust): ')+L(...novelApproaches[profile.red])
 body.replaceChildren(lane,brief,likes,red)
 if(save.candidate===1){
  const source=document.createElement('a')
  source.href='https://www.lemonde.fr/en/france/article/2025/01/11/jean-marie-le-pen-s-confession-on-torture-during-the-algerian-war-i-do-it-under-the-orders-of-my-captain_6736937_7.html'
  source.textContent=L('Contexte historique · Le Monde','Historical background · Le Monde')
  body.append(source)
 }
}

function renderNovelLog(){
 const entries=readNovel(save.path,novelCast[save.candidate],save.candidate).history.map(entry=>{
  const {id,choice}=entry
  const scene=novelStory[id],item=document.createElement('li')
  const name=document.createElement('strong'),line=document.createElement('div')
  name.textContent=novelDate(id,scene)+' · '+novelName(scene)
  line.textContent=novelText(scene)
  item.append(name,line)
  if(choice){
   const answer=document.createElement('small')
   answer.textContent=L('Votre choix · ','Your choice · ')+L(...choice.label)
   item.append(answer)
   if(choice.approach||choice.id==='duck')item.append(novelEffects(entry))
   if(entry.coverage){
    const report=document.createElement('div')
    report.textContent=mediaReport(entry)
    item.append(report)
   }
  }
  return item
 })
 findNovel('entries').replaceChildren(...entries)
}

function showNovel(focus=false){
 try{
  if(save)localStorage.setItem(novelStorage,JSON.stringify(save))
  else localStorage.removeItem(novelStorage)
 }catch{}
 casting.hidden=Boolean(save)
 story.hidden=!save
 if(!save){
  roster.replaceChildren(...Object.keys(novelCast).map(key=>{
   const candidate=Number(key)
   const name=names[candidate],lane=document.createElement('small')
   const button=document.createElement('button')
   button.type='button'
   lane.textContent=L(...novelCast[candidate].lane)
   button.append(novelPortrait(candidate),name,lane)
   button.onclick=()=>pickNovel(candidate)
   return button
  }))
  if(focus){
   findNovel('castingTitle').focus({preventScroll:true})
   casting.scrollIntoView({block:'start',behavior:'instant'})
  }
  return
 }
 const profile=novelCast[save.candidate],state=readNovel(save.path,profile,save.candidate)
 const {scene,history}=state
 findNovel('campaignDate').textContent=novelDate(state.id,scene)
 findNovel('place').textContent=L(...scene.place)
 findNovel('portrait').replaceChildren(novelPortrait(save.candidate))
 findNovel('portraitName').textContent=names[save.candidate]
 findNovel('campaignRole').textContent=state.route==='president'?L('Votre ancien candidat','Your former candidate'):L('Votre candidat','Your candidate')
 speaker.textContent=novelName(scene)
 findNovel('place').hidden=Boolean(scene.outlet)||findNovel('place').textContent===speaker.textContent
 findNovel('dialogue').textContent=novelText(scene)
 const outletLine=findNovel('outletLine')
 outletLine.hidden=!scene.outlet
 if(scene.outlet)outletLine.textContent=L('Ligne éditoriale : ','Editorial stance: ')+L(...novelMedia[scene.outlet][1])
 const questionLabel=findNovel('questionLabel')
 questionLabel.hidden=!scene.outlet
 if(scene.outlet)questionLabel.textContent=L('Question du journaliste','Reporter’s question')
 renderRaceDashboard(state)
 renderCampaignState(state,profile)
 renderFactions(state)
 log.hidden=history.length===0
 if(log.hidden)log.open=false
 const options=scene.choices??[scene.next
  ?{id:'continue',label:['Continuer','Continue']}
  :{id:'restart',label:['Rejouer avec un autre candidat','Play again with another candidate']}]
 actions.replaceChildren(...options.map(({id,label,outletPick})=>{
  const button=document.createElement('button')
  button.type='button'
  button.textContent=L(...label)
  if(outletPick){
   const line=document.createElement('small')
   const format=novelMediaFormat(outletPick)==='tv'?L('Chaîne TV','TV channel'):L('Presse écrite','Newspaper')
   line.textContent=format+' · '+L(...novelMedia[outletPick][1])
   button.append(line)
  }
  button.onclick=()=>{
   if(id==='restart'){
    save=null
    try{for(const key of ['arcadeNovel.v1','arcadeNovel.v2','arcadeNovel.v3'])localStorage.removeItem(key)}catch{}
   }
   else save.path.push(id)
   showNovel(true)
  }
  return button
 }))
 if(log.open)renderNovelLog()
 if(focus){
  speaker.focus({preventScroll:true})
  story.scrollIntoView({block:'start',behavior:'instant'})
 }
}

function translateGame(){
 findNovel('castingTitle').textContent=L('Rejoignez une campagne','Join a campaign')
 findNovel('intro').textContent=L('La campagne débute le 1er janvier. Le 1er mars, choisissez de porter votre candidat jusqu’à l’élection ou de vous présenter avec vos propres soutiens.','The campaign starts on 1 January. On 1 March, choose whether to back your candidate through the election or run with the support you’ve built.')
 findNovel('fiction').textContent=L('Satire politique. Dialogues, médias, calendrier et résultats fictifs.','Political satire. Dialogue, media outlets, calendar and results are fictional.')
 findNovel('openLog').textContent=L('Carnet de campagne','Campaign diary')
 findNovel('stateTitle').textContent=L('Votre campagne','Your campaign')
 findNovel('profileTitle').textContent=L('Profil du candidat','Candidate profile')
 findNovel('openFactions').textContent=L('Voir les factions','View factions')
 findNovel('factionTitle').textContent=L('Approbation par faction','Approval by faction')
 findNovel('raceTitle').textContent=L('Course à l’Élysée','Race for the Élysée')
 findNovel('closeFactions').textContent=L('Fermer','Close')
 showNovel()
}

log.ontoggle=()=>{if(log.open&&save)renderNovelLog()}
findNovel('openFactions').onclick=()=>factionOverlay.showModal()
findNovel('closeFactions').onclick=()=>factionOverlay.close()
locale()
