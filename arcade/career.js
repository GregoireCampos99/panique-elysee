'use strict'

const careerKey = 'arcadeCareer.v1'
const firstStart = 2000
const electionYear = 2027
const skills = [
 ['Économie','Economics'], ['Géopolitique','Geopolitics'], ['Éloquence','Public speaking'],
 ['Charisme','Charm'], ['Négociation','Negotiation']
]
const audiences = [
 ['Agriculteurs','Farmers'], ['Classes moyennes','Middle-class voters'],
 ['Dirigeants d’entreprise','Business leaders'], ['Marchés financiers','Financial markets']
]
const backgrounds = [
 {name:['Études scientifiques','Scientific studies'], bio:['Analyse et politiques publiques','Analysis and public policy'], skills:[59,53,42,43,52], trust:[49,56,51,54]},
 {name:['Sans le bac · métier manuel','No baccalaureate · skilled trade'], bio:['Expérience de terrain et confiance des classes moyennes','Practical experience and middle-class credibility'], skills:[47,40,51,56,53], trust:[58,68,46,41]},
 {name:['Avocat','Lawyer'], bio:['Éloquence et négociation','Public speaking and negotiation'], skills:[48,47,70,55,65], trust:[45,55,56,52]},
 {name:['Agriculteur','Farmer'], bio:['Ancrage rural et gestion d’exploitation','Rural ties and farm management'], skills:[54,39,47,54,57], trust:[74,58,47,42]},
 {name:['Chef d’entreprise','Business owner'], bio:['Économie et relations avec les entreprises','Economics and business ties'], skills:[69,48,51,51,57], trust:[46,46,70,66]},
 {name:['Diplomate','Diplomat'], bio:['Géopolitique et réseaux internationaux','Geopolitics and international ties'], skills:[51,73,46,52,66], trust:[43,50,58,60]}
]
const offices = [
 ['Militant local','Local organiser'], ['Conseiller municipal','Local councillor'],
 ['Député','Member of Parliament'], ['Ministre','Cabinet minister']
]
const institutions = [
 ['Vie associative et politique locale','Community and local politics'],
 ['Conseil municipal','Municipal council'], ['Assemblée nationale','National Assembly'],
 ['Gouvernement','Cabinet']
]
const positions = [
 ['Sans positionnement','No declared position'], ...careerBank.factions
]
const parties = [
 {name:['Indépendant','Independent'],position:0},
 ...careerBank.factions.map((name,index)=>({name,position:index+1}))
]
const pollGroups = [
 {label:['Région','Region'], rows:regionMix.map(([name,size],index)=>({label:[name,name], weight:size, offset:(index*7%11)-5}))},
 {label:['Tendance politique','Political inclination'], rows:[
  ...careerBank.factions.map((label,index)=>({label,weight:[8,10,18,22,15,16][index],offset:0})),
  {label:['Sans préférence','Unaffiliated'],weight:11,offset:0}
 ]},
 {label:['Sexe','Sex'], rows:[
  {label:['Femmes','Women'],weight:51,offset:0}, {label:['Hommes','Men'],weight:49,offset:0}
 ]},
 {label:['Âge','Age'], rows:[
  {label:['18–29 ans','18–29'],weight:18,offset:2}, {label:['30–44 ans','30–44'],weight:25,offset:1},
  {label:['45–59 ans','45–59'],weight:25,offset:-1}, {label:['60 ans et plus','60 and over'],weight:32,offset:-1}
 ]}
]
const world = [
 ['Europe','Europe'], ['Afrique','Africa'], ['Amériques','Americas'],
 ['Asie et Moyen-Orient','Asia and Middle East'], ['Océanie','Oceania']
]
const actions = [
 {title:['Sillonner la circonscription','Tour the constituency'], note:['Ancrage local et confiance des agriculteurs','Local support and farmers’ trust'], skill:3, trust:[5,2,0,0], national:0, home:5, abroad:0, reach:2, groups:[0,0,1,1]},
 {title:['Débattre à la télévision','Debate on television'], note:['Visibilité nationale et éloquence','National recognition and public speaking'], roles:[1,2,3], skill:2, trust:[0,3,0,0], national:2, home:1, abroad:1, reach:8, groups:[2,1,0,-1]},
 {title:['Défendre le budget à l’Assemblée nationale','Defend the budget in the National Assembly'], note:['Crédibilité économique et réaction des marchés','Economic credibility and market reaction'], roles:[2,3], skill:0, trust:[0,-2,4,6], national:1, home:0, abroad:2, reach:5, groups:[-1,-1,1,1]},
 {title:['Négocier un accord transfrontalier','Negotiate a cross-border agreement'], note:['Géopolitique et visibilité à l’étranger','Geopolitics and visibility abroad'], roles:[3], skill:1, trust:[0,0,2,3], national:1, home:0, abroad:5, reach:3, groups:[1,0,-1,0]},
 {title:['Bâtir une majorité au conseil municipal','Build a majority on the municipal council'], note:['Négociation et soutien au-delà de votre camp','Negotiation and support across party lines'], roles:[1], skill:4, trust:[2,3,0,0], national:1, home:4, abroad:0, reach:2, groups:[0,1,1,2]},
 {title:['Défendre les services publics','Campaign for public services'], note:['Soutien des classes moyennes et tension avec les marchés','Middle-class support and market pressure'], skill:2, trust:[1,5,-1,-3], national:2, home:2, abroad:0, reach:4, groups:[2,1,-1,0]}
]
const officeActions = [
 [0,['Organiser une permanence associative','Set up a community advice clinic'],4,[1,4,0,0],0,6,0,2],
 [0,['Animer une réunion d’agriculteurs','Host a meeting with farmers'],3,[6,1,0,0],0,5,0,2],
 [0,['Publier une proposition dans la presse locale','Publish a proposal in the local press'],2,[0,2,2,0],2,2,0,6],
 [1,['Présenter le budget communal au conseil municipal','Present the municipal budget to the council'],0,[2,3,2,1],1,5,0,3],
 [1,['Obtenir un accord sur les transports locaux','Broker an agreement on local transport'],4,[1,5,1,0],1,5,0,3],
 [1,['Consulter les habitants sur le logement','Consult residents on housing'],3,[0,5,1,0],1,5,0,3],
 [2,['Déposer un amendement à l’Assemblée nationale','Table an amendment in the National Assembly'],4,[1,3,1,1],3,2,0,5],
 [2,['Interroger le gouvernement en séance','Question the government in the chamber'],2,[1,2,0,0],3,1,1,8],
 [2,['Conduire des auditions en commission','Lead committee hearings'],0,[1,1,3,2],2,1,1,4],
 [3,['Arbitrer une réforme en conseil des ministres','Resolve a reform dispute in cabinet'],4,[0,2,4,2],3,0,2,6],
 [3,['Présenter le bilan du ministère','Present the ministry’s record'],2,[0,3,2,1],3,1,2,7],
 [3,['Représenter la France à un sommet','Represent France at a summit'],1,[0,0,2,4],2,0,6,5]
]
for(const [office,title,skill,trust,national,home,abroad,reach] of officeActions){
 actions.push({title,roles:[office],skill,trust,national,home,abroad,reach,groups:[0,0,0,0]})
}
const events = {
 2001:[['Attentats du 11 septembre','September 11 attacks'],['Prendre la parole lors d’un rassemblement de solidarité','Speak at a solidarity gathering'],['Expliquer les enjeux de sécurité dans la presse','Discuss security policy in the press'],1],
 2003:[['Guerre d’Irak','Iraq War'],['Défendre la diplomatie à l’ONU dans un entretien','Make the case for UN diplomacy in an interview'],['Animer un débat public sur l’intervention','Host a public discussion on intervention'],1],
 2008:[['Crise des subprimes','Subprime mortgage crisis'],['Plaider pour la protection des ménages endettés','Call for protections for indebted households'],['Rencontrer les entreprises menacées par le gel du crédit','Meet businesses hit by the credit freeze'],0],
 2010:[['Crise de la dette dans la zone euro','Eurozone debt crisis'],['Défendre une réponse européenne commune','Make the case for a coordinated European response'],['Consulter les associations sur le coût de l’austérité','Consult community groups on the cost of austerity'],0],
 2015:[['Attentats de janvier et de novembre','January and November attacks in France'],['Soutenir les associations d’aide aux victimes','Support victim assistance groups'],['Participer à un débat sur la sécurité et les libertés','Take part in a discussion on security and civil liberties'],2],
 2018:[['Mouvement des Gilets jaunes','Yellow Vests movement'],['Animer une réunion sur le pouvoir d’achat','Host a meeting on the cost of living'],['Publier une proposition sur la fiscalité des carburants','Publish a proposal on fuel taxation'],0],
 2020:[['Pandémie de Covid-19','COVID-19 pandemic'],['Coordonner l’entraide avec les associations','Coordinate mutual aid with community groups'],['Consulter les commerçants sur la reprise','Consult shop owners on reopening'],4]
}
for(const [year,[,community,policy,skill]] of Object.entries(events)){
 actions.push({year:Number(year),title:community,skill:3,trust:[2,5,0,0],national:0,home:5,abroad:0,reach:3,groups:[1,0,0,2]})
 actions.push({year:Number(year),title:policy,skill,trust:[0,1,4,3],national:2,home:1,abroad:2,reach:6,groups:[0,2,1,0]})
}
const officeChoice = 100
const offers = [
 {title:['Se présenter au conseil municipal','Run for the local council'], note:['Une élection locale, avec un résultat incertain','A contested local election']},
 {title:['Se présenter aux législatives','Run for Parliament'], note:['Une campagne qui dépend de votre ancrage et de votre notoriété','A race shaped by local support and recognition']},
 {title:['Accepter un portefeuille ministériel','Accept a cabinet post'], note:['Plus de visibilité et un bilan à défendre','More visibility and a record to defend']}
]

const clamp = value => Math.max(0,Math.min(100,Math.round(value)))
const label = pair => L(...pair)
const percent = value => new Intl.NumberFormat(L('fr','en'),{style:'percent'}).format(value/100)

function startCareer(name,background,region,seed,startYear,position){
 const origin = backgrounds[background]
 const lean = careerBank.factions.map(()=>0)
 if(position) lean[position-1] = 6
 return {name,background,region,seed,startYear,position,party:0,partyChanged:-1,turn:0,office:0,peak:0,approval:46,recognition:6,
  abroad:40,foreignReach:background===5?8:2,home:background===1||background===3?12:8,
  skills:[...origin.skills],trust:[...origin.trust],lean,age:[0,0,0,0],
  wins:0,losses:0,retired:false,history:[],answers:[],partyModel:2}
}

function yearlyRace(state){
 const year = state.startYear+state.turn
 if(year===electionYear) return 'president'
 const localElection = state.office===0 && [2001,2008,2014,2020,2026].includes(year)
 const parliamentaryElection = state.office===1 && [2002,2007,2012,2017,2022,2024].includes(year)
 const cabinetOffer = state.office===2 && state.recognition>=54 && state.approval>=58
 if(state.office>=2 && [2007,2012,2017,2022,2024].includes(year)) return 'defend'
 if(localElection) return 'municipal'
 if(parliamentaryElection) return 'assembly'
 if(cabinetOffer) return 'cabinet'
 return null
}

function careerRoll(state){
 let value = Math.imul(state.seed+state.turn+1,0x9e3779b1)
 value = Math.imul(value^(value>>>16),0x85ebca6b)
 return ((value^(value>>>13))>>>0)%100
}

const crisisPolicies = [
 {name:['Garanties de prêts aux PME','Small-business loan guarantees'],
  followup:['Le crédit repart dans les PME, mais les premières garanties sont appelées.','Small-business lending recovers, but the first guarantees are called.'],
  trust:[0,1,6,-3],after:[0,1,2,-4],
  challenge:['Comment limitez-vous le coût des garanties pour le contribuable ?','How will you limit the cost of the guarantees to taxpayers?'],
  replies:[
   [['Publier les pertes et réserver les garanties aux prêts préservant l’emploi.','Publish the losses and restrict guarantees to loans that protect jobs.'],4],
   [['Faire payer une prime de risque aux banques qui utilisent la garantie.','Charge banks a risk premium for using the guarantee.'],3],
   [['Reconduire les garanties aux mêmes conditions, sans plafond supplémentaire.','Renew the guarantees under the same terms without an additional cap.'],-2]]},
 {name:['Recapitalisation publique des banques','Public bank recapitalisation'],
  followup:['L’État récupère une partie de sa mise, mais les ménages contestent le soutien aux banques.','The state recovers part of its investment, but households question the support for banks.'],
  trust:[0,-3,3,6],after:[0,-2,1,3],
  challenge:['Comment justifiez-vous le sauvetage des banques auprès des ménages ?','How do you justify the bank rescue to households?'],
  replies:[
   [['Conditionner le soutien au crédit aux entreprises et publier le rendement des actions publiques.','Tie support to business lending and publish the return on public shares.'],4],
   [['Affecter les recettes des cessions d’actions à l’accompagnement des ménages endettés.','Use the proceeds of share sales to support indebted households.'],3],
   [['Rendre les actions aux banques sans conditions pour accélérer la sortie de l’État.','Return the shares to banks without conditions to speed up the state’s exit.'],-2]]},
 {name:['Reports de paiement pour les ménages','Household payment deferrals'],
  followup:['Les dossiers de surendettement reculent, mais les créanciers demandent qui assumera les pertes.','Over-indebtedness cases fall, but lenders ask who will absorb the losses.'],
  trust:[1,7,-2,-3],after:[0,3,-2,-1],
  challenge:['Comment répartissez-vous les pertes liées aux reports de paiement ?','How will you share the cost of payment deferrals?'],
  replies:[
   [['Partager les pertes entre l’État et les prêteurs, avec une durée limitée pour chaque dossier.','Share losses between the state and lenders, with a time limit for each case.'],4],
   [['Réserver les reports aux ménages dont le dossier est validé par une commission de surendettement.','Limit deferrals to households approved by a debt review panel.'],3],
   [['Prolonger tous les reports sans réexaminer les dossiers ni prévoir de financement.','Extend every deferral without reviewing cases or allocating funding.'],-2]]}
]

function careerSnapshot(state){
 return {approval:state.approval,recognition:state.recognition,abroad:state.abroad,
  trust:[...state.trust],skills:[...state.skills],foreignReach:state.foreignReach,
  region:state.region,home:state.home,lean:[...state.lean],age:[...state.age],seed:state.seed,turn:state.turn}
}

function changeTrust(state,effects){
 state.trust = state.trust.map((value,index)=>clamp(value+effects[index]))
}

function crisisFollowup(state){
 if(!state.crisis || state.startYear+state.turn!==2009 || state.crisis.followedUp) return
 state.yearStart ??= careerSnapshot(state)
 const before = [...state.trust]
 changeTrust(state,crisisPolicies[state.crisis.policy].after)
 state.crisis.followedUp = true
 state.crisis.followupEffects = state.trust.map((value,index)=>value-before[index])
}

function finishYear(state,result='policy',election){
 state.peak = Math.max(state.peak,state.office)
 const cooling = Math.max(0,Math.round((state.approval-50)*(state.office>=2?.22:.12)))
 state.approval -= cooling
 state.history.push({answers:state.answers,result,office:state.office,approval:state.approval,
  start:state.yearStart,end:careerSnapshot(state),election,cooling,
  event:Boolean(events[state.startYear+state.turn])})
 state.answers = []
 delete state.yearStart
 state.turn++
 crisisFollowup(state)
}

function policyQuestion(state,category,role=state.office){
 const year = state.startYear+state.turn
 const pool = careerBank.questions.filter(question=>question.role===role &&
  question.category===category && question.from<=year)
 const historical = careerBank.questions.find(question=>question.role===role &&
  question.category===category && question.year===year)
 const previous = new Set(state.history.slice(-12).flatMap(entry=>
  (entry.answers??[]).map(answer=>Math.floor(answer.id/5))))
 const fresh = pool.filter(question=>!previous.has(Math.floor(question.id/5)))
 const options = fresh.length?fresh:pool
 return historical??options[(state.seed+state.turn*7+category*13)%options.length]
}

function answerPolicy(state,selected){
 const category = state.answers.length
 const question = policyQuestion(state,category)
 state.yearStart ??= careerSnapshot(state)
 const before = careerSnapshot(state)
 const voteBefore = voteSnapshot(state)
 const approvalBefore = approvalBreakdown(state)
 const reachBefore = state.foreignReach
 const effects = question.answers[selected].effects
 const skill = [2,1,0][category]
 const reaction = Math.round(effects.reduce((sum,value)=>sum+value,0)/effects.length)-1
 state.skills[skill] = clamp(state.skills[skill]+1)
 const secondarySkill = category===0?3:4
 if(reaction>0) state.skills[secondarySkill] = clamp(state.skills[secondarySkill]+1)
 state.lean = state.lean.map((score,index)=>Math.max(-15,Math.min(15,score+effects[index])))
 changeTrust(state,question.year===2008?crisisPolicies[selected].trust:
  [effects[4],effects[2],effects[3],effects[3]+effects[4]])
 state.approval = clamp(state.approval+reaction)
 const reach = Number(state.office>0 || category===0)+Number(category===0 && reaction>0)
 state.recognition = clamp(state.recognition+reach)
 if(category===0){
  state.home = Math.min(30,state.home+Math.max(0,effects[2]))
  state.age[0] = Math.max(-12,Math.min(12,state.age[0]+Math.sign(effects[1])))
  state.age[3] = Math.max(-12,Math.min(12,state.age[3]+Math.sign(effects[4])))
 }
 if(category===1){
  state.abroad = clamp(state.abroad+reaction)
  state.foreignReach = clamp(state.foreignReach+(state.office?3:1))
 }
 if(question.year===2008) state.crisis = {policy:selected,followedUp:false,
  effects:state.trust.map((value,index)=>value-before.trust[index])}
 const approvalAfter = approvalBreakdown(state)
 state.answers.push({id:question.id,selected,before,after:careerSnapshot(state),
  voteBefore,voteAfter:voteSnapshot(state),
  impact:approvalAfter.map((group,index)=>group.map((value,row)=>value-approvalBefore[index][row])),
  foreignReach:state.foreignReach-reachBefore})
 queueImpact(state)
 completePolicyTurn(state)
}

function queueImpact(state,expires=Date.now()+5000){
 state.impactNotices ??= []
 state.impactNotices = state.impactNotices.filter(notice=>notice.expires>Date.now())
 state.impactNotices.unshift({turn:state.turn,index:state.answers.length-1,expires})
}

function completePolicyTurn(state){
 if(state.answers.length===3 && !yearlyRace(state)) finishYear(state)
}

const initialFilters = () => [-1,-1,-1,-1]
let filters = initialFilters()
let pollMetric = 3
let railGroup = 3
let railRegion = null
let mapTab = 'france'
let worldRegion = 0
let dossierTab = 'skills'
let pollGroup = 0
let impactTimer
const career = document.getElementById('career')
let careerSaved = true
let careerState = null
try{
 const stored = JSON.parse(localStorage.getItem(careerKey))
 if(stored && backgrounds[stored.background] && regionMix[stored.region] &&
    Array.isArray(stored.history) && stored.turn===stored.history.length &&
    Number.isInteger(stored.turn) && stored.turn>=0 && stored.turn<=electionYear-firstStart+1){
  if(!Number.isInteger(stored.startYear)){
   stored.startYear = 2013
   stored.position = 0
   stored.party = 0
   stored.partyChanged = -1
   for(const entry of stored.history) if(entry.choice>=6) entry.choice += officeChoice-6
  }
  if(stored.partyModel!==2){
   const oldToNew = [0,3,4,5]
   const [left,centre,right] = stored.lean
   stored.lean = [left,left,left,centre,right,right]
   stored.position = oldToNew[stored.position]??0
   stored.party = oldToNew[stored.party]??0
   stored.answers = []
   stored.partyModel = 2
  }
  const crisisAnswers = stored.startYear+stored.turn===2008?stored.answers:stored.history[2008-stored.startYear]?.answers
  const crisisAnswer = crisisAnswers?.find(answer=>careerBank.questions[answer.id]?.year===2008)
  if(crisisAnswer && !stored.crisis){
   stored.crisis = {policy:crisisAnswer.selected,followedUp:stored.startYear+stored.turn>2009}
  }
  crisisFollowup(stored)
  if(stored.pollPending){
   if(stored.pollExpires>Date.now()) queueImpact(stored,stored.pollExpires)
   delete stored.pollPending
   delete stored.pollExpires
   completePolicyTurn(stored)
  }
  careerState = stored
 }
}catch{}

function persistCareer(){
 try{
  if(careerState) localStorage.setItem(careerKey,JSON.stringify(careerState))
  else localStorage.removeItem(careerKey)
  careerSaved = true
 }catch{ careerSaved = false }
}

const campaignLink = () => `<a class="btn" href="novel.html?v=61&lang=${L('fr','en')}">${L('Campagne originale','Original campaign')}</a>`

function setupCareer(){
 document.getElementById('career-status').replaceChildren()
 career.innerHTML = `<header class="career-intro"><small>${L('Simulateur de carrière politique','Political career simulator')}</small>
  <h1>Le Poste</h1><p>${L('Commencez dès 2000 dans la politique locale et jouez jusqu’à la présidentielle de 2027.','Start in local politics as early as 2000 and play through the 2027 presidential election.')}</p></header>
  <form class="career-form">
   <div class="row"><label>${L('Nom','Name')}<input name="careerName" maxlength="42" autocomplete="off" required></label>
   <label>${L('Année de départ','Starting year')}<input name="startYear" type="number" min="${firstStart}" max="${electionYear}" value="${firstStart}" required></label></div>
   ${choiceTiles('region',L('Votre région','Home region'),regionMix.map(([name])=>name))}
   ${choiceTiles('position',L('Positionnement politique','Political positioning'),positions.map(label))}
   <h2>${L('Quel est votre parcours ?','What is your background?')}</h2>
   <div class="career-backgrounds">${backgrounds.map((background,index)=>`<label><input type="radio" name="background" value="${index}" ${index===0?'checked':''}><strong>${label(background.name)}</strong><span>${label(background.bio)}</span></label>`).join('')}</div>
   <div class="row"><button class="gold">${L('Commencer la carrière','Start career')}</button>${campaignLink()}</div>
  </form>`
 career.querySelector('form').onsubmit = event=>{
  event.preventDefault()
  const values = new FormData(event.currentTarget)
  const name = values.get('careerName').trim()
  if(!name){event.currentTarget.elements.careerName.focus();return}
  careerState = startCareer(name,Number(values.get('background')),Number(values.get('region')),
   Math.floor(Math.random()*2**32),Number(values.get('startYear')),Number(values.get('position')))
  persistCareer()
  showCareer(true)
 }
}

function choiceTiles(name,heading,options,selected=0){
 return `<fieldset class="career-choice-tiles"><legend>${heading}</legend>
  <div>${options.map((option,index)=>`<label><input type="radio" name="${name}" value="${index}" ${index===selected?'checked':''}><span>${option}</span></label>`).join('')}</div>
 </fieldset>`
}

function metricList(labels,values,key){
 return `<div class="vote-chart">${labels.map((pair,index)=>
  pollBar(label(pair),values[index],`career-series-${index}`,0,`${key}:${index}`)).join('')}</div>`
}

const indicators = [
 {key:'approval',name:['Opinion favorable en France','National approval']},
 {key:'recognition',name:['Notoriété nationale','National recognition']},
 {key:'abroad',name:['Opinion favorable à l’étranger','International favorability']}
]
function deltaText(value){
 const format = new Intl.NumberFormat(L('fr','en'),{signDisplay:'exceptZero',maximumFractionDigits:1})
 return format.format(value)
}

function deltaRows(rows){
 const available = rows.filter(([,value])=>value!==null)
 return `<dl class="career-metrics career-deltas">${available.map(([name,value])=>
  `<div><dt>${label(name)}</dt><dd class="${value>0?'delta-up':value<0?'delta-down':''}">${deltaText(value)} ${L('pts','pts')}</dd></div>`).join('')}</dl>`
}

function snapshotDeltas(before,after){
 if(!before || !after) return ''
 return deltaRows([...indicators.map(({key,name})=>[name,after[key]-before[key]]),
  ...audiences.map((name,index)=>[name,after.trust[index]-before.trust[index]])].filter(([,value])=>value!==0))
}

function topStatus(state,year,finished){
 return `<span class="career-status-year">${finished?L('Bilan','Career record'):year}</span>
  ${indicators.map(({key,name})=>`<button type="button" class="career-status-stat" data-series="metric:${key}" aria-haspopup="dialog" aria-controls="career-series-dialog">
   <span>${label(name)}</span><strong>${percent(state[key])}</strong></button>`).join('')}`
}

function annualReview(state){
 const current = state.answers.length?`<details class="career-year" open><summary><strong>${state.startYear+state.turn}</strong> · ${state.retired||state.presidential&&state.presidential.result!=='runoff'?L('Dernière année','Final year'):L('En cours','In progress')}</summary>
  ${snapshotDeltas(state.yearStart,careerSnapshot(state))}${decisionReview(state.answers)}</details>`:''
 const previous = state.history.map((entry,index)=>{
  const year = state.startYear+index
  const option = actions[entry.choice]??offers[entry.choice-officeChoice]
  return `<details class="career-year" data-year="${year}"><summary><strong>${year}</strong> ·
   ${entry.event?`${label(events[year][0])} · `:''}${label(resultNames[entry.result])} <span>${percent(entry.approval)}</span></summary>
   <p>${label(offices[entry.office])}</p>
   ${entry.start?snapshotDeltas(entry.start,entry.end):`<p class="career-muted">${L('Ventilation indisponible pour cette année.','Detailed changes are unavailable for this year.')}</p>`}
   ${entry.cooling?deltaRows([[['Essoufflement de la popularité','Approval cooldown'], -entry.cooling]]):''}
   ${entry.answers?decisionReview(entry.answers):option?`<p>${label(option.title)}</p>`:''}
   ${year===2009?crisisBrief(state):''}
   ${entry.election?.votes?electionVoteBars(entry.election.votes):''}
  </details>`
 }).reverse().join('')
 const presidential = state.presidential?`<div class="career-year"><h3>${L('Présidentielle 2027','2027 presidential election')}</h3>
  ${presidentialPanel(state,false)}</div>`:''
 return presidential+current+previous || `<p class="career-muted">${L('Votre première décision lance le bilan.','Your first decision starts the annual review.')}</p>`
}

function decisionReview(answers){
 return `<ol class="career-log">${answers.map(({id,selected,before,after,voteBefore,voteAfter,impact})=>{
  const question = careerBank.questions[id]
  return `<li><details><summary><strong>${label(question.title)}</strong></summary>
   <p>${label(question.answers[selected].text)}</p>
   ${voteBefore&&voteAfter?voteComparison(voteBefore,voteAfter):''}
   ${snapshotDeltas(before,after)}
   ${impact?impactGroups(impact):''}</details></li>`
 }).join('')}</ol>`
}

function crisisBrief(state){
 if(!state.crisis?.followupEffects) return ''
 return `<div class="career-brief"><strong>${L('Bilan de la réponse à la crise','Crisis response follow-up')}</strong>
  <p>${label(crisisPolicies[state.crisis.policy].followup)}</p>
  ${deltaRows(audiences.map((name,index)=>[name,state.crisis.followupEffects[index]]).filter(([,value])=>value!==0))}</div>`
}

function pollNumbers(state,selection){
 const [region,,,age] = selection
 const homeShare = regionMix[state.region][1]/regionMix.reduce((total,row)=>total+row[1],0)
 const regionEffect = region===state.region?state.home*(1-homeShare):region>=0?-state.home*homeShare:0
 // A simulated sampling difference gives both sex cohorts distinct readings without fixed preferences.
 const samplingGap = careerRoll(state)%7-3
 const effects = [[],state.lean,[samplingGap,-samplingGap],state.age]
 const rawOffsets = pollGroups.map((group,index)=>group.rows.map((row,rowIndex)=>
  row.offset+(effects[index][rowIndex]??0)))
 const opinionEffect = selection.reduce((total,rowIndex,index)=>{
  if(rowIndex<0) return total
  const rows = pollGroups[index].rows
  const mean = rows.reduce((sum,row,i)=>sum+row.weight*rawOffsets[index][i],0)/rows.reduce((sum,row)=>sum+row.weight,0)
  return total+rawOffsets[index][rowIndex]-mean
 },0)
 const recognition = clamp(state.recognition+regionEffect*1.5+(age===0?state.age[0]/2:0))
 const approval = clamp(state.approval+regionEffect+opinionEffect)
 const disapproval = Math.round((100-approval)*0.66)
 return [approval,disapproval,recognition,clamp(Math.min(approval,recognition)*(0.5+approval/200))]
}

function approvalBreakdown(state){
 return pollGroups.slice(1).map((group,index)=>group.rows.map((_,row)=>{
  const selection = initialFilters()
  selection[index+1] = row
  return pollNumbers(state,selection)[0]
 }))
}

function impactGroups(impact){
 return `<div class="career-impact-groups">${impact.map((values,index)=>`<section>
  <h3>${label(pollGroups[index+1].label)}</h3>
  ${deltaRows(values.map((value,row)=>[pollGroups[index+1].rows[row].label,value]))}</section>`).join('')}</div>`
}

function impactPopup(answer,noticeKey=''){
 const changes = [
  ...indicators.map(({key,name})=>[name,answer.after[key]-answer.before[key]]),
  [['Notoriété à l’étranger','International recognition'],answer.foreignReach??null]
 ]
 const question = careerBank.questions[answer.id]
 return `<aside class="career-impact-popup" aria-label="${L('Impact de la décision','Decision impact')}">
  <header class="career-impact-header"><h2 role="status">${L('Impact de la décision','Decision impact')} <span>· ${label(question.title)}</span></h2>
   <button type="button" class="career-impact-close" data-dismiss-impact="${noticeKey}" aria-label="${L('Fermer cet impact','Dismiss this impact')}">×</button></header>
  ${deltaRows(changes)}
  ${impactGroups(answer.impact??[])}
 </aside>`
}

function renderImpactNotices(state){
 clearTimeout(impactTimer)
 const dock = career.querySelector('#career-impact-dock')
 const now = Date.now()
 const notices = (state.impactNotices??[]).filter(notice=>notice.expires>now)
 state.impactNotices = notices
 dock.innerHTML = notices.map(({turn,index},depth)=>{
  const answer = (turn===state.turn?state.answers:state.history[turn]?.answers)?.[index]
  return answer?`<div class="career-impact-layer" style="--depth:${Math.min(depth,3)};z-index:${notices.length-depth}"
   ${depth?'inert aria-hidden="true"':''}>${impactPopup(answer,`${turn}:${index}`)}</div>`:''
 }).join('')
 function restoreFocus(){
  const target = dock.querySelector('.career-impact-close')??career.querySelector('#career-view-agenda button')
  target?.focus({preventScroll:true})
 }
 const close = dock.querySelector('[data-dismiss-impact]')
 if(close) close.onclick = ()=>{
  state.impactNotices = state.impactNotices.filter(({turn,index})=>`${turn}:${index}`!==close.dataset.dismissImpact)
  persistCareer()
  renderImpactNotices(state)
  if(document.activeElement===document.body) restoreFocus()
 }
 if(notices.length) impactTimer = setTimeout(()=>{
  if(careerState!==state) return
  const focused = dock.contains(document.activeElement)
  renderImpactNotices(state)
  if(focused) restoreFocus()
 },Math.max(0,notices.at(-1).expires-now))
}

function opinionTile(state){
 return `<section class="career-panel career-rail-tile"><h2>${L('Opinion des Français','Public opinion')}</h2>
  <div class="career-rail-switch">${[3,1,2].map(index=>`<button type="button" data-opinion-group="${index}" aria-pressed="${railGroup===index}">${index===1?'Factions':label(pollGroups[index].label)}</button>`).join('')}
   <button type="button" data-open-panel="opinion" aria-haspopup="dialog">${L('Plus…','More…')}</button></div>
  <div class="career-rail-bars">${pollGroups[railGroup].rows.map((row,index)=>{
   const selection = initialFilters()
   selection[railGroup] = index
   const approval = pollNumbers(state,selection)[0]
   return `<button type="button" data-series="${pollKey(0,selection)}" aria-haspopup="dialog" aria-controls="career-series-dialog">
    <span>${label(row.label)}</span><span class="career-rail-track" aria-hidden="true"><span class="${approvalTone(approval)}" style="--share:${approval}%"></span></span>
    <strong>${percent(approval)}</strong></button>`
  }).join('')}</div></section>`
}

function approvalTone(value){
 return value<45?'approval-low':value<55?'approval-mid':'approval-high'
}

function mapTile(state){
 return `<section class="career-panel career-rail-tile">
  <div class="career-rail-switch career-map-tabs">
   <button type="button" data-map-tab="france" aria-pressed="${mapTab==='france'}">France</button>
   <button type="button" data-map-tab="world" aria-pressed="${mapTab==='world'}">International</button>
  </div>
  ${mapTab==='france'?regionMap(state):worldMap(state)}
 </section>`
}

function regionMap(state){
 const selected = railRegion??state.region
 const values = regionMix.map((_,index)=>pollNumbers(state,[index,-1,-1,-1])[0])
 return `<h2>${L('Opinion par région','Regional opinion')}</h2>
  <svg class="career-region-map" viewBox="0 0 300 306" role="group" aria-label="${L('Carte des 18 régions françaises','Map of the 18 French regions')}">
   <text class="career-map-inset-label" x="4" y="245">${L('Outre-mer · échelles distinctes','Overseas · individual scales')}</text>
   ${franceMap.map(({abbr,path,x,y,inset},index)=>{
   const value = values[index]
   const name = `${regionMix[index][0]} · ${percent(value)}`
   return `<g role="button" tabindex="0" data-region="${index}" aria-pressed="${selected===index}"
    aria-label="${name}" class="${approvalTone(value)}">
    <title>${name}</title>
    ${inset===undefined?'':`<rect class="career-map-inset" x="${inset}" y="249" width="55" height="55" rx="4"/>`}
    <path class="career-map-shape" d="${path}" fill-rule="evenodd"/>
    <text class="career-map-abbr" x="${x}" y="${y}" aria-hidden="true">${abbr}</text>
   </g>`
  }).join('')}</svg>
  <div class="career-map-legend" aria-label="${L('Échelle d’approbation','Approval scale')}">
   <span class="approval-low">&lt; 45 %</span><span class="approval-mid">45–54 %</span><span class="approval-high">≥ 55 %</span></div>
  <button type="button" class="career-shortcut" data-open-panel="opinion" data-region-details="${selected}" aria-haspopup="dialog">
   <span>${regionMix[selected][0]}</span><strong>${percent(values[selected])}</strong></button>
  <a class="career-map-credit" href="https://www.data.gouv.fr/datasets/contours-administratifs" target="_blank" rel="noopener">${L('Contours · IGN / data.gouv.fr','Boundaries · IGN / data.gouv.fr')}</a>`
}

function worldMap(state){
 const favorability = index=>clamp(state.abroad+foreignApproval[index])
 return `<h2>${L('Opinion dans le monde','International opinion')}</h2>
  <svg class="career-region-map career-world-map" viewBox="0 0 400 175" role="group" aria-label="${L('Carte des cinq zones internationales','Map of the five international regions')}">
   ${careerWorldMap.map((path,index)=>`<g role="button" tabindex="0" data-world-region="${index}" aria-pressed="${index===worldRegion}"
    aria-label="${label(world[index])} · ${percent(favorability(index))}" class="${approvalTone(favorability(index))}">
    <title>${label(world[index])} · ${percent(favorability(index))}</title><path class="career-map-shape" d="${path}" fill-rule="evenodd"/>
   </g>`).join('')}</svg>
  <div class="career-rail-switch career-world-tabs">${world.map((pair,index)=>`<button type="button" data-world-region="${index}" aria-pressed="${worldRegion===index}">${label(pair)}</button>`).join('')}</div>
  <div class="vote-chart"><h3>${label(world[worldRegion])}</h3>
   ${pollBar(L('Opinion favorable','Favorability'),favorability(worldRegion),approvalTone(favorability(worldRegion)),0,`world:${worldRegion}:abroad`)}
   ${pollBar(L('Notoriété','Recognition'),clamp(state.foreignReach+foreignRecognition[worldRegion]),'career-series-1',0,`world:${worldRegion}:foreignReach`)}</div>
  <a class="career-map-credit" href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a>`
}

function newsTile(state,year,event){
 const last = state.history.at(-1)
 return `<section class="career-panel career-rail-tile"><h2>${L('Actualités','News')}</h2>
  ${event?`<p class="career-news"><time>${year}</time><strong>${label(event[0])}</strong></p>`:''}
  ${last?`<button type="button" class="career-shortcut" data-open-panel="record" data-review="${year-1}" aria-haspopup="dialog">
   <span>${label(resultNames[last.result])}</span><strong>${year-1}</strong></button>`:event?'':`<p class="career-muted">${L('Aucun événement au journal.','No news in the timeline yet.')}</p>`}</section>`
}

function voteSnapshot(state){
 return [
  pollNumbers(state,initialFilters())[3],
  pollNumbers(state,[state.region,-1,-1,-1])[3],
  ...pollGroups[1].rows.map((_,index)=>pollNumbers(state,[-1,index,-1,-1])[3])
 ]
}

function voteComparison(before,after){
 const groups = [
  ['France entière','Nationwide'],['Votre région','Your region'],
  ...pollGroups[1].rows.map(row=>row.label)
 ]
 const rows = indices => indices.map(index=>{
  const delta = after[index]-before[index]
  return `<div class="vote-chart-row"><div class="vote-chart-line"><b>${label(groups[index])}</b>
   <b class="${delta>0?'delta-up':delta<0?'delta-down':''}">${deltaText(delta)} pts</b></div>
   <div class="vote-chart-pair">${pollBar(L('Avant','Before'),before[index],'before',0,`vote:${index}`)}
   ${pollBar(L('Après','After'),after[index],'',0,`vote:${index}`)}</div></div>`
 }).join('')
 const factions = groups.slice(2).map((_,index)=>index+2)
  .sort((a,b)=>Math.abs(after[b]-before[b])-Math.abs(after[a]-before[a]))
 return `<div class="career-vote-comparison">
  <div class="vote-chart"><h4>${L('Intentions de vote simulées','Simulated vote intention')}</h4>${rows([0,1])}</div>
  <details><summary>${L('Variations par tendance politique','Changes by political inclination')}</summary>
   <div class="vote-chart">${rows(factions)}</div></details>
 </div>`
}

function pollBar(name,value,tone='',precision=0,series=''){
 const points = series.startsWith('skills:')||series.startsWith('trust:')
 const formatted = points?`${value} / 100`:new Intl.NumberFormat(L('fr','en'),{style:'percent',maximumFractionDigits:precision}).format(value/100)
 const content = `<span class="vote-chart-line"><span>${name}</span><b>${formatted}</b></span>
 <span class="vote-chart-track" aria-hidden="true"><span class="${tone}" style="--share:${value}%"></span></span>`
 return series?`<button type="button" class="career-series-bar" data-series="${series}" data-series-value="${value}" aria-haspopup="dialog" aria-controls="career-series-dialog">${content}</button>`:content
}

const pollKey = (metric,selection) => `poll:${metric}:${selection.join(':')}`
const foreignApproval = [4,2,0,-3,-3]
const foreignRecognition = [3,1,0,-2,-2]

const pollLabels = [
 ['Favorables','Approval'],['Défavorables','Disapproval'],['Notoriété','Recognition'],['Intention de vote','Vote intention']
]
function pollTone(index,value){
 return index===0?approvalTone(value):['','approval-low','career-series-1','career-series-2'][index]
}

function renderPoll(state){
 const output = career.querySelector('#poll-results')
 const selected = pollNumbers(state,filters)
 const group = pollGroups[pollGroup]
 const selectedLabels = filters.flatMap((value,index)=>value<0?[]:[label(pollGroups[index].rows[value].label)])
 const currentAudience = selectedLabels.join(' · ')||L('France entière','Nationwide')
 const ranked = group.rows.map((row,index)=>{
  const selection = filters.map((value,column)=>column===pollGroup?index:value)
  return [label(row.label),pollNumbers(state,selection)[pollMetric],pollKey(pollMetric,selection)]
 }).sort((a,b)=>b[1]-a[1])
 output.innerHTML = `<div class="career-rail-switch career-poll-buttons" aria-label="${L('Ventiler par','Break down by')}">
  ${pollGroups.map(({label:pair},index)=>`<button type="button" data-poll-group="${index}" aria-pressed="${index===pollGroup}">${label(pair)}</button>`).join('')}</div>
  <div class="career-rail-switch career-poll-buttons" aria-label="${label(group.label)}">
   <button type="button" data-poll-filter="-1" aria-pressed="${filters[pollGroup]===-1}">${L('Tous','All')}</button>
   ${group.rows.map((row,index)=>`<button type="button" data-poll-filter="${index}" aria-pressed="${filters[pollGroup]===index}">${label(row.label)}</button>`).join('')}</div>
  <div class="vote-chart"><h3>${currentAudience}</h3>${pollLabels.map((name,index)=>
   pollBar(label(name),selected[index],pollTone(index,selected[index]),0,pollKey(index,filters))).join('')}</div>
  <h3>${L('Comparer','Compare')} · ${label(group.label)}</h3>
  <div class="career-rail-switch career-poll-buttons">${pollLabels.map((name,index)=>`<button type="button" data-poll-metric="${index}" aria-pressed="${index===pollMetric}">${label(name)}</button>`).join('')}</div>
  <div class="vote-chart">${ranked.map(([name,value,key])=>pollBar(name,value,pollTone(pollMetric,value),0,key)).join('')}</div>`
}

function seriesTitle(key){
 const [kind,metric,...parts] = key.split(':')
 if(kind==='metric') return label(indicators.find(indicator=>indicator.key===metric).name)
 if(kind==='skills'||kind==='trust') return label((kind==='skills'?skills:audiences)[Number(metric)])
 if(kind==='world') return `${label(world[Number(metric)])} · ${parts[0]==='abroad'?L('Opinion favorable','Favorability'):L('Notoriété','Recognition')}`
 if(kind==='vote'){
  const group = [['France entière','Nationwide'],['Votre région','Your region'],...pollGroups[1].rows.map(row=>row.label)][Number(metric)]
  return `${label(pollLabels[3])} · ${label(group)}`
 }
 if(kind==='poll'){
  const selected = parts.map(Number).flatMap((index,group)=>index<0?[]:[label(pollGroups[group].rows[index].label)])
  return `${label(pollLabels[Number(metric)])} · ${selected.length?selected.join(' · '):L('France entière','Nationwide')}`
 }
 if(kind==='opponent'){
  const name = parts[0]==='region'?regionMix[Number(parts[1])][0]:label(pollGroups[1].rows[Number(parts[1])].label)
  return `${opponents[Number(metric)]} · ${name}`
 }
 return `${L('Intentions et résultats','Polls and results')} · ${metric==='player'?L('Vous','You'):opponents[Number(parts[0])]??L('Adversaire','Opponent')}`
}

function seriesReading(snapshot,key,savedVotes,homeRegion){
 const [kind,metric,...parts] = key.split(':')
 if(!snapshot) return undefined
 if(kind==='metric') return snapshot[metric]
 if(kind==='skills'||kind==='trust') return snapshot[kind]?.[Number(metric)]
 if(kind==='world'){
  const value = snapshot[parts[0]]
  const offsets = parts[0]==='abroad'?foreignApproval:foreignRecognition
  return Number.isFinite(value)?clamp(value+offsets[Number(metric)]):undefined
 }
 if(kind==='vote'){
  if(savedVotes) return savedVotes[Number(metric)]
  if(snapshot.lean) return voteSnapshot(snapshot)[Number(metric)]
 }
 if(kind==='poll'){
  const selection = parts.map(Number)
  if(snapshot.lean) return pollNumbers(snapshot,selection)[Number(metric)]
  const [region,faction,sex,age] = selection
  if(Number(metric)===3 && savedVotes && sex===-1 && age===-1){
   if(region===-1) return savedVotes[faction<0?0:faction+2]
   if(region===homeRegion && faction===-1) return savedVotes[1]
  }
  if(selection.every(index=>index<0)){
   return [snapshot.approval,Math.round((100-snapshot.approval)*0.66),snapshot.recognition,
    clamp(Math.min(snapshot.approval,snapshot.recognition)*(0.5+snapshot.approval/200))][Number(metric)]
  }
 }
 return undefined
}

function careerSeries(state,key,currentValue){
 const points = []
 const add = (time,value,when)=>{if(Number.isFinite(value)) points.push({time,value,when})}
 const nowYear = state.startYear+state.turn
 const [kind,metric,...parts] = key.split(':')
 if(['forecast','result','opponent'].includes(kind)){
  const readVotes = votes=>{
   if(kind==='opponent'){
    if(votes.rivalId!==Number(metric)) return undefined
    const support = breakdownOpponentSupport(votes.rival,votes.rivalId)
    return support[parts[0]][Number(parts[1])]
   }
   return metric==='player'?votes.player:votes.rivalId===Number(parts[0])?votes.rival:undefined
  }
  state.history.forEach((entry,index)=>{
   if(entry.election?.votes) add(state.startYear+index,readVotes(entry.election.votes),L('Résultat','Result'))
  })
  if(state.presidential?.firstVotes) add(electionYear,readVotes(state.presidential.firstVotes),L('Premier tour','First round'))
  if(state.presidential?.secondVotes) add(electionYear+.4,readVotes(state.presidential.secondVotes),L('Second tour','Runoff'))
  if(kind!=='result') add(nowYear+(state.presidential?.result==='runoff'?.6:0),currentValue,L('Projection','Projection'))
  return points
 }
 const record = (entry,year)=>{
  const first = entry.answers?.[0]
  add(year,seriesReading(entry.start??first?.before,key,first?.voteBefore,state.region),L('Début d’année','Start of year'))
  entry.answers?.forEach((answer,index)=>add(year+(index+1)*.25,
   seriesReading(answer.after,key,answer.voteAfter,state.region),`${L('Décision','Decision')} ${index+1}`))
  add(year+.92,seriesReading(entry.end??{approval:entry.approval},key),L('Fin d’année','Year end'))
 }
 state.history.forEach((entry,index)=>record(entry,state.startYear+index))
 const first = state.answers[0]
 add(nowYear,seriesReading(state.yearStart??first?.before,key,first?.voteBefore,state.region),L('Début d’année','Start of year'))
 state.answers.forEach((answer,index)=>add(nowYear+(index+1)*.25,
  seriesReading(answer.after,key,answer.voteAfter,state.region),`${L('Décision','Decision')} ${index+1}`))
 const current = seriesReading(state,key)
 if(!points.length || points.at(-1).time<nowYear || points.at(-1).value!==current)
  add(nowYear+state.answers.length*.25+.05,current,L('Actuel','Current'))
 return points
}

function lineChart(samples,asPoints){
 if(!samples.length) return `<p>${L('Aucun relevé enregistré pour cet indicateur.','No saved readings for this metric.')}</p>`
 const low = Math.max(0,Math.floor((Math.min(...samples.map(point=>point.value))-3)/5)*5)
 const high = Math.min(100,Math.ceil((Math.max(...samples.map(point=>point.value))+3)/5)*5)
 const start = samples[0].time,end = samples.at(-1).time
 const x = time=>start===end?272:54+(time-start)/(end-start)*436
 const y = value=>165-(value-low)/(high-low)*144
 const format = value=>asPoints?`${value} / 100`:new Intl.NumberFormat(L('fr','en'),{style:'percent',maximumFractionDigits:1}).format(value/100)
 const tick = value=>asPoints?new Intl.NumberFormat(L('fr','en'),{maximumFractionDigits:1}).format(value):format(value)
 return `<p class="career-series-summary"><strong>${format(samples.at(-1).value)}</strong> · ${Math.floor(end)} · ${samples.at(-1).when}</p>
 <svg class="career-series-chart" viewBox="0 0 510 195" role="img" aria-label="${L('Courbe des relevés enregistrés','Line chart of saved readings') }">
  ${[low,(low+high)/2,high].map(value=>`<line x1="54" x2="490" y1="${y(value)}" y2="${y(value)}"/><text x="48" y="${y(value)+4}" text-anchor="end">${tick(value)}</text>`).join('')}
  ${samples.length>1?`<polyline points="${samples.map(point=>`${x(point.time)},${y(point.value)}`).join(' ')}"/>`:''}
  ${samples.map(point=>`<circle cx="${x(point.time)}" cy="${y(point.value)}" r="${samples.length>40?2:3.5}"><title>${Math.floor(point.time)} · ${point.when} · ${format(point.value)}</title></circle>`).join('')}
  <text x="54" y="187">${Math.floor(start)}</text>${Math.floor(start)!==Math.floor(end)?`<text x="490" y="187" text-anchor="end">${Math.floor(end)}</text>`:''}
 </svg>
 <details><summary>${L('Voir les relevés','View readings')}</summary>
 <ol class="career-series-readings" reversed>${samples.slice().reverse().map(point=>`<li><span>${Math.floor(point.time)} · ${point.when}</span><b>${format(point.value)}</b></li>`).join('')}</ol></details>`
}

function showSeries(state,button){
 const key = button.dataset.series
 const dialog = career.querySelector('#career-series-dialog')
 dialog.querySelector('h2').textContent = seriesTitle(key)
 dialog.querySelector('#career-series-content').innerHTML = lineChart(
  careerSeries(state,key,Number(button.dataset.seriesValue)),key.startsWith('skills:')||key.startsWith('trust:'))
 dialog.showModal()
}

const resultNames = {
 policy:['Trois décisions prises','Three policy decisions made'],
 declined:['Candidature ou poste décliné','Candidacy or office declined'],
 work:['Initiative saluée','Initiative well received'], criticism:['Réception mitigée','Mixed reception'],
 cabinet:['Entrée au gouvernement','Appointed to cabinet'], win:['Élection remportée','Election won'],
 loss:['Élection perdue','Election lost'], reelected:['Siège conservé','Seat retained'],
 seatLost:['Siège perdu · retour à la politique locale','Seat lost · returned to local politics'],
 tie:['Égalité des voix','Tied vote']
}

function changeParty(state,party){
 if(party===state.party || !parties[party] || state.partyChanged===state.turn) return
 state.yearStart ??= careerSnapshot(state)
 if(state.party) state.approval = clamp(state.approval-3)
 const position = parties[party].position
 if(position) state.lean[position-1] = Math.min(15,state.lean[position-1]+4)
 state.party = party
 state.partyChanged = state.turn
}

const presidentialResults = {
 skipped:['Vous avez renoncé à vous présenter.','You chose not to run.'],
 signatures:['Vous n’avez pas réuni assez de parrainages pour vous présenter.','You did not secure enough endorsements to stand.'],
 first:['Vous avez été éliminé au premier tour.','You were eliminated in the first round.'],
 runoff:['Vous vous êtes qualifié pour le second tour.','You qualified for the runoff.'],
 won:['Vous avez remporté la présidentielle.','You won the presidential election.'],
 lost:['Vous avez perdu au second tour.','You lost the runoff.'],
 tie:['Le second tour se termine à égalité dans cette simulation.','The runoff ends in a tie in this simulation.']
}

function boundedDebateSwing(value){
 return Math.max(-8,Math.min(8,value))
}

function voteShare(value){
 return Math.max(0,Math.min(100,Math.round(value*10+1e-9)/10))
}

function firstRoundField(state,record=0,swing=0){
 const strength = Math.max(0,6+state.recognition*0.22+state.approval*0.15+state.office*2+(state.party?4:0)+record+swing)
 const rivals = [41,32,21,12,9]
 return {strength,rivals,total:strength+rivals.reduce((sum,rival)=>sum+rival,0)}
}

function finalVoteShares(state,race,record=0,swing=0){
 if(race==='president'){
  const {strength,rivals,total} = firstRoundField(state,record,swing)
  return {player:voteShare(100*strength/total),rival:voteShare(100*rivals[0]/total),kind:'first'}
 }
 const coalition = state.lean.slice().sort((a,b)=>a-b).slice(0,3).reduce((sum,value)=>sum+value,0)/15
 const nationalExposure = race==='assembly'?state.recognition*0.38-20:race==='defend'?state.recognition*0.2-12:0
 const debateExperience = Math.min(4,(state.skills[2]-55)*0.16)
 const base = race==='runoff'?39.5+(state.approval-55)*0.42+debateExperience+coalition:
  50+(state.approval+state.home+(state.party?7:0)+nationalExposure-70)*0.85
 const player = voteShare(base+record+swing)
 return {player,rival:voteShare(100-player),kind:race==='runoff'?'runoff':'local'}
}

function runPresidentialTurn(state,decision,record=0,swing=0,rival){
 if(decision==='skip'){state.presidential={result:'skipped'};return}
 if(state.presidential?.result==='runoff'){
  const votes = finalVoteShares(state,'runoff',record,swing)
  const result = votes.player===votes.rival?'tie':votes.player>votes.rival?'won':'lost'
  Object.assign(state.presidential,{result,second:votes.player,secondVotes:{...votes,rivalId:rival}})
  if(result==='won') state.wins++
  if(result==='lost') state.losses++
  return
 }
 const endorsements = state.office*11+state.recognition*0.55+state.home/3+state.skills[4]*0.22+(state.party?15:0)
 if(endorsements<30){state.presidential={result:'signatures'};return}
 const votes = finalVoteShares(state,'president',record,swing)
 const {strength,rivals,total} = firstRoundField(state,record,swing)
 const result = strength*2>total?'won':strength>=rivals[1]?'runoff':'first'
 state.presidential = {result,first:votes.player,rival,firstVotes:{...votes,rivalId:rival}}
 if(result==='first') state.losses++
 if(result==='won') state.wins++
}

function presidentialPanel(state,playable=true){
 const record = state.presidential
 const results = record ? `<p>${label(presidentialResults[record.result])}</p>
  ${record.firstVotes?electionVoteBars(record.firstVotes):record.first===undefined?'':`<p>${L('Premier tour','First round')} · ${percent(record.first)}</p>`}
  ${record.secondVotes?electionVoteBars(record.secondVotes):record.second===undefined?'':`<p>${L('Second tour','Runoff')} · ${percent(record.second)}</p>`}` : ''
 if(!playable || record && record.result!=='runoff') return results
 const choices = record ? [
  ['runoff',L('Participer au débat du second tour','Enter the runoff debate')]
 ] : [
  ['president',L('Chercher des parrainages et se présenter','Seek endorsements and run for president')],
  ['skip',L('Ne pas se présenter','Sit out the election')]
 ]
 return `<p>${L('Présidentielle 2027 · résultats simulés','2027 presidential election · simulated results')}</p>${results}
  ${record?'':`<p>${L('Votre mandat, votre notoriété et le soutien de votre parti facilitent la recherche de parrainages.','Your office, public recognition, and party backing help you secure endorsements.')}</p>`}
  <div class="career-actions">${choices.map(([value,title])=>`<button type="button" data-president="${value}">${title}</button>`).join('')}</div>`
}

const raceLabels = {
 municipal:['Conseil municipal','Municipal election'], assembly:['Élections législatives','National Assembly election'],
 defend:['Réélection à l’Assemblée nationale','National Assembly re-election'],
 president:['Présidentielle · premier tour','Presidential election · first round'],
 runoff:['Présidentielle · second tour','Presidential election · runoff'],
 cabinet:['Offre de portefeuille ministériel','Cabinet offer']
}
const opponents = ['Camille Moreau','Samir Laurent','Alex Martin','Louise Bernard','Gabriel Rousseau','Jeanne Mercier']

function openDebate(state,race){
 const rival = race==='runoff'&&state.presidential?.rival!==undefined?
  state.presidential.rival:(state.seed+state.turn)%opponents.length
 const category = race==='runoff'?1:(state.seed+state.turn)%3
 state.debate = {race,rival,question:policyQuestion(state,category,4).id,
  crisis:Boolean(state.crisis && !state.crisis.debated && state.startYear+state.turn>2008 && race!=='municipal')}
}

function debateForecast(state,race){
 const record = crisisAudienceImpact(state,race).reduce((sum,value)=>sum+value,0)
 return finalVoteShares(state,race,record)
}

function forecastTile(state,race,rival){
 const forecast = debateForecast(state,race)
 const gap = forecast.player-forecast.rival
 const status = Math.abs(gap)<=4?L('Scrutin serré','Close race'):gap>0?L('Vous êtes favori','You’re the favorite'):L('Vous partez derrière','You’re the underdog')
 const heading = forecast.kind==='local'?L('Intentions de vote','Vote intention'):
  forecast.kind==='first'?L('Projection · premier tour','First-round projection'):L('Intentions de vote · second tour','Runoff vote intention')
 return `<div class="career-forecast"><div class="vote-chart-line"><h4>${heading}</h4><strong>${status}</strong></div>
  <div class="vote-chart">${pollBar(L('Vous','You'),forecast.player,'',1,'forecast:player')}${pollBar(opponents[rival],forecast.rival,'rival',1,`forecast:rival:${rival}`)}</div>
  <p class="career-muted">${forecast.kind==='first'?L('Avant débat · autres candidats non affichés','Before the debate · other candidates omitted'):L('Estimation avant débat','Pre-debate estimate')}</p></div>`
}

function debatePanel(state){
 const {race,rival,question,crisis} = state.debate
 const item = careerBank.questions[question]
 const rivalAnswer = opponentAnswer(item,rival)
 const policy = crisis?crisisPolicies[state.crisis.policy]:null
 const replies = debateChoices(state)
 return `<div class="career-debate"><small>${label(raceLabels[race])}</small>
 <h3>${L('Face-à-face avec votre principal adversaire','Head-to-head with your main opponent')}</h3>
 <div class="career-versus"><strong class="career-player"></strong><span>VS</span>
  <button type="button" id="opponent-details" aria-haspopup="dialog" aria-controls="opponent-dialog">
   <strong>${opponents[rival]}</strong><small>${L('Base électorale','Support base')} ↗</small></button></div>
 ${forecastTile(state,race,rival)}
 <div class="career-choice-layout"><div><p>${policy?`${L('Votre décision de 2008','Your 2008 decision')} · ${label(policy.name)}`:label(item.prompt)}</p>
 <blockquote><strong>${opponents[rival]} · ${label(careerBank.factions[rival])}</strong><br>${label(policy?policy.challenge:rivalAnswer.text)}</blockquote>
 </div><div class="career-actions career-answer-tiles">${replies.map(({text,index})=>`<button data-debate-answer="${index}">${label(text)}</button>`).join('')}</div></div></div>`
}

function opponentAnswer(question,rival){
 return question.answers.reduce((best,answer)=>answer.effects[rival]>best.effects[rival]?answer:best)
}

function debateChoices(state){
 const {question,rival,crisis} = state.debate
 if(crisis) return crisisPolicies[state.crisis.policy].replies.map(([text],index)=>({text,index}))
 const item = careerBank.questions[question]
 const reserved = item.answers.indexOf(opponentAnswer(item,rival))
 return item.answers.map(({text},index)=>({text,index})).filter(({index})=>index!==reserved)
}

function opponentSupport(state,race,rival){
 const projected = debateForecast(state,race).rival
 const support = breakdownOpponentSupport(projected,rival)
 return {projected,
  factions:support.faction.map((value,index)=>[pollGroups[1].rows[index].label,value,index]).sort((a,b)=>b[1]-a[1]),
  regions:support.region.map((value,index)=>[regionMix[index][0],value,index]).sort((a,b)=>b[1]-a[1])}
}

function breakdownOpponentSupport(projected,rival){
 const factionGroups = pollGroups[1].rows
 const affinities = factionGroups.map((_,index)=>index===6?-4:20-7*Math.abs(index-rival))
 const weight = factionGroups.reduce((sum,row)=>sum+row.weight,0)
 const average = factionGroups.reduce((sum,row,index)=>sum+affinities[index]*row.weight,0)/weight
 const centered = affinities.map(value=>value-average)
 const scale = Math.min(1,projected/-Math.min(...centered),(100-projected)/Math.max(...centered))
 const factions = centered.map(value=>projected+value*scale)
 const regions = regionMix.map(([,,...mix])=>{
  const localTotal = mix.reduce((sum,value)=>sum+value,0)
  return clamp(mix.reduce((sum,value,index)=>sum+value*factions[index],0)/localTotal)
 })
 return {faction:factions.map(clamp),region:regions}
}

function opponentDialog(state){
 const {race,rival} = state.debate
 const {projected,factions,regions} = opponentSupport(state,race,rival)
 return `<dialog id="opponent-dialog" class="career-opponent-dialog" aria-labelledby="opponent-name">
  <form method="dialog"><button type="submit" autofocus>${L('Fermer','Close')}</button></form>
  <h2 id="opponent-name">${opponents[rival]}</h2>
  <p>${label(careerBank.factions[rival])} · ${L('Intentions de vote simulées','Simulated vote intention')} · ${percent(projected)}</p>
  <div class="vote-chart"><h3>${L('Soutien par tendance politique','Support by political inclination')}</h3>
   ${factions.map(([name,value,index])=>pollBar(label(name),value,'rival',0,`opponent:${rival}:faction:${index}`)).join('')}</div>
  <div class="vote-chart"><h3>${L('Régions les plus favorables','Strongest regions')}</h3>
   ${regions.slice(0,4).map(([name,value,index])=>pollBar(name,value,'rival',0,`opponent:${rival}:region:${index}`)).join('')}</div>
 </dialog>`
}

function crisisAudienceImpact(state,race){
 if(!state.crisis) return []
 const weights = race==='municipal'?[0.3,0.45,0.2,0.05]:[0.15,0.35,0.3,0.2]
 return crisisPolicies[state.crisis.policy].trust.map((value,index)=>{
  const lasting = (state.crisis.effects?.[index]??value)+(state.crisis.followupEffects?.[index]??0)
  return Math.round(lasting*weights[index]*10)/10
 })
}

function finishDebate(state,selected){
 if(!debateChoices(state).some(choice=>choice.index===selected)) return
 const {race,rival,question,crisis} = state.debate
 const item = careerBank.questions[question]
 const skill = state.skills[[2,1,0][item.category]]
 const reach = answer=>answer.effects.filter((_,index)=>index!==rival).reduce((sum,value)=>sum+value,0)
 const policy = state.crisis && crisisPolicies[state.crisis.policy]
 const reply = crisis?policy.replies[selected]:null
 const debateImpact = crisis?(state.skills[0]-50)/8+reply[1]:(skill-50)/8+
  (reach(item.answers[selected])-reach(opponentAnswer(item,rival)))/3
 const audienceImpact = crisisAudienceImpact(state,race)
 const recordImpact = audienceImpact.reduce((total,value)=>total+value,0)
 const swing = boundedDebateSwing(debateImpact)
 if(crisis) state.crisis.debated = true
 delete state.debate
 if(race==='president' || race==='runoff'){
  runPresidentialTurn(state,race==='runoff'?'debate':'run',recordImpact,swing,rival)
  state.reveal = {race,text:state.presidential.result,presidential:true,
   votes:race==='runoff'?state.presidential.secondVotes:state.presidential.firstVotes}
  return
 }
 const votes = {...finalVoteShares(state,race,recordImpact,swing),rivalId:rival}
 const tied = votes.player===votes.rival
 const won = votes.player>votes.rival
 let result = tied?'tie':won?'win':'loss'
 if(won){
  state.wins++
  if(race==='defend') result = 'reelected'
  else state.office++
 }else if(!tied){
  state.losses++
  if(race==='defend'){state.office=1;result='seatLost'}
 }
 state.approval = clamp(state.approval+(tied?0:won?(race==='defend'?1:3):-3))
 state.recognition = clamp(state.recognition+(won?7:3))
 state.reveal = {race,text:result,votes}
 finishYear(state,result,{race,text:result,votes})
}

function electionVoteBars(votes){
 const title = votes.kind==='first'?L('Résultats du premier tour','First-round results'):
  votes.kind==='runoff'?L('Résultats du second tour','Runoff results'):L('Résultats du vote','Vote results')
 return `<div class="vote-chart"><h4>${title}</h4>${pollBar(L('Vous','You'),votes.player,'',1,'result:player')}
  ${pollBar(opponents[votes.rivalId]??L('Adversaire','Opponent'),votes.rival,'rival',1,`result:rival:${votes.rivalId}`)}</div>`
}

function revealPanel(state){
 const {race,text,presidential,votes} = state.reveal
 const won = ['won','win','reelected'].includes(text)
 const qualified = text==='runoff'
 return `<div class="career-reveal ${won||qualified?'career-win':'career-loss'}" role="status">
  <small>${label(raceLabels[race])}</small>
  <h3>${won?L('Victoire !','Victory!'):qualified?L('Qualifié pour le second tour','Through to the runoff'):text==='tie'?L('Égalité','Tie'):L('Défaite','Defeat')}</h3>
  <p>${label((presidential?presidentialResults:resultNames)[text])}</p>
  ${votes?electionVoteBars(votes):presidential?`<p>${[state.presidential.first,state.presidential.second].filter(value=>value!==undefined).map(percent).join(' / ')}</p>`:''}
  <button type="button" id="continue-career">${L('Continuer','Continue')}</button></div>`
}

function yearlyPanel(state){
 if(state.reveal) return revealPanel(state)
 if(state.debate) return debatePanel(state)
 if(state.presidential?.result==='runoff') return presidentialPanel(state)
 if(state.answers.length<3){
  const question = policyQuestion(state,state.answers.length)
  return `<div class="career-policy"><small>${state.answers.length+1}/3 · ${label(careerBank.categories[question.category])}</small>
  <h3>${label(question.title)}</h3>
  <div class="career-choice-layout"><p>${label(question.prompt)}</p>
  <div class="career-actions career-answer-tiles">${question.answers.map((answer,index)=>`<button type="button" data-policy="${index}">${label(answer.text)}</button>`).join('')}</div></div></div>`
 }
 const race = yearlyRace(state)
 if(race==='president') return presidentialPanel(state)
 return `<h3>${label(raceLabels[race])}</h3>
 <div class="career-actions">
  <button type="button" data-race="${race}">${race==='cabinet'?L('Accepter le portefeuille','Accept the cabinet post'):L('Se présenter et débattre','Run and enter the debate')}</button>
  <button type="button" data-race="decline">${L('Décliner','Decline')}</button>
 </div>`
}

function careerDialog(id,title,content){
 return `<dialog id="career-panel-${id}" class="career-panel-dialog" aria-labelledby="career-panel-${id}-title">
  <form method="dialog"><button type="submit" autofocus>${L('Fermer','Close')}</button></form>
  <h2 id="career-panel-${id}-title">${title}</h2>${content}</dialog>`
}

function dossierTile(state,year){
 return `<section class="career-panel career-rail-tile">
  <div class="career-rail-switch career-map-tabs">
   <button type="button" data-dossier-tab="skills" aria-pressed="${dossierTab==='skills'}">${L('Compétences','Skills')}</button>
   <button type="button" data-dossier-tab="record" aria-pressed="${dossierTab==='record'}">${L('Bilan annuel','Annual review')}</button>
  </div>
  ${dossierTab==='skills'?metricList(skills,state.skills,'skills'):
   `<dl class="career-situation">
    <div><dt>${L('Années terminées','Years completed')}</dt><dd>${state.history.length}</dd></div>
    <div><dt>${L('Victoires électorales','Election wins')}</dt><dd>${state.wins}</dd></div>
    <div><dt>${L('Défaites électorales','Election losses')}</dt><dd>${state.losses}</dd></div>
    </dl><button type="button" class="career-shortcut" data-open-panel="record" aria-haspopup="dialog">
     <span>${L('Voir le bilan','Open annual review')}</span><strong>${year}</strong></button>`}
 </section>`
}

function politicalDialog(state,finished){
 const locked = state.partyChanged===state.turn || finished || state.presidential || state.debate || state.reveal
 const content = locked?`<p>${label(parties[state.party].name)}</p>${state.partyChanged===state.turn?
  `<p>${L('Affiliation mise à jour cette année.','Affiliation updated this year.')}</p>`:''}`:
  `<p class="career-muted">${L('Les partis fictifs soutiennent vos candidatures. Quitter un parti coûte 3 points d’approbation.','Fictional parties back your candidacies. Leaving a party costs 3 approval points.')}</p>
   <form id="party-form" class="career-form">${choiceTiles('party',L('Parti','Party'),parties.map(party=>label(party.name)),state.party)}
    <button class="gold" type="submit">${L('Confirmer l’affiliation','Confirm affiliation')}</button></form>`
 return careerDialog('party',L('Affiliation politique','Party affiliation'),content)
}

function showCareer(focus=false){
 clearTimeout(impactTimer)
 if(!careerState){setupCareer();return}
 const state = careerState
 const year = state.startYear+state.turn
 const finale = year===electionYear
 const finished = state.retired || year>electionYear || Boolean(state.presidential && state.presidential.result!=='runoff')
 const event = events[year]
 const status = document.getElementById('career-status')
 status.innerHTML = topStatus(state,year,finished)
 career.innerHTML = `<header class="career-intro career-masthead"><small>${finished?L('Bilan de carrière','Career record'):`${year} · ${L('Année','Year')} ${state.turn+1}/${electionYear-state.startYear+1}`}</small>
  <h1 id="career-title" tabindex="-1"></h1></header>
  ${careerSaved?'':`<p role="status">${L('Sauvegarde locale indisponible. Gardez cet onglet ouvert.','Local saving is unavailable. Keep this tab open to continue.')}</p>`}
  <div class="career-desk">
   <div class="career-workspace">
   <section class="career-panel career-view" id="career-view-agenda"><h2>${finished?L('Votre bilan','Your record'):finale?L('Présidentielle 2027','2027 presidential election'):L('Agenda de l’année','This year’s agenda')}</h2>
    ${state.reveal?revealPanel(state):finished?`<p>${L('Poste le plus élevé','Highest office')} · ${state.presidential?.result==='won'?L('Président de la République','President of France'):label(offices[state.peak])}</p><p>${state.wins} ${L('victoire(s)','win(s)')} · ${state.losses} ${L('défaite(s)','loss(es)')}</p>${state.presidential?presidentialPanel(state):''}`:
    `${year===2009?crisisBrief(state):''}${event?`<h3 class="career-event">${label(event[0])}</h3>`:''}${yearlyPanel(state)}`}
   </section>
   <div id="career-impact-dock" class="career-impact-dock"></div>
  </div>
  <aside class="career-rail career-rail-left">
   <section class="career-panel career-rail-tile"><h2>${L('Situation politique','Political situation')}</h2>
    <dl class="career-situation">
     <div><dt>${L('Mandat','Office')}</dt><dd>${state.presidential?.result==='won'?L('Président de la République','President of France'):label(offices[state.office])}</dd></div>
     <div><dt>${L('Institution','Institution')}</dt><dd>${state.presidential?.result==='won'?'Élysée':label(institutions[state.office])}</dd></div>
     <div><dt>${L('Région','Region')}</dt><dd>${regionMix[state.region][0]}</dd></div>
     <div><dt>${L('Positionnement','Positioning')}</dt><dd>${label(positions[state.position])}</dd></div>
     <div><dt>${L('Parcours','Background')}</dt><dd>${label(backgrounds[state.background].name)}</dd></div>
    </dl>
    <button type="button" class="career-shortcut" data-open-panel="party" aria-haspopup="dialog"><span>${L('Parti','Party')}</span><strong>${label(parties[state.party].name)}</strong></button>
   </section>
   ${dossierTile(state,year)}
  </aside>
  <aside class="career-rail career-rail-right">${opinionTile(state)}${mapTile(state)}${newsTile(state,year,event)}</aside>
  </div>
  <div class="row career-footer">${campaignLink()}
   ${state.debate||state.reveal||state.presidential?.result==='runoff'?'':`<button type="button" id="end-career">${finished?L('Nouvelle carrière','New career'):L('Prendre sa retraite','Retire')}</button>`}</div>
  <dialog id="career-confirm"><form method="dialog"><p>${finished?L('Remplacer votre carrière sauvegardée ?','Replace your saved career?'):L('Mettre fin à votre carrière ?','End your career?')}</p>
   <div class="row"><button value="cancel" autofocus>${L('Annuler','Cancel')}</button><button value="confirm">${L('Confirmer','Confirm')}</button></div></form></dialog>
   ${state.debate?opponentDialog(state):''}
  ${politicalDialog(state,finished)}
  ${careerDialog('record',L('Bilan annuel','Annual review'),annualReview(state))}
  ${careerDialog('opinion',L('Popularité en détail','Detailed popularity'),`
   <p class="career-muted">${L('Estimations fictives. L’opinion favorable est mesurée parmi les personnes qui vous connaissent.','Simulated estimates. Approval is measured among people who know you.')}</p>
   <details><summary>${L('Crédibilité par public','Credibility by audience')}</summary>${metricList(audiences,state.trust,'trust')}</details>
   <div id="poll-results"></div>`)}
  <dialog id="career-series-dialog" class="career-series-dialog" aria-labelledby="career-series-title">
   <form method="dialog"><button type="submit" autofocus>${L('Fermer','Close')}</button></form>
   <h2 id="career-series-title"></h2><div id="career-series-content"></div>
  </dialog>`
 const title = career.querySelector('#career-title')
 title.textContent = state.name
 const player = career.querySelector('.career-player')
 if(player) player.textContent = state.name
 if(focus){
  const heading = career.querySelector('.career-reveal h3,.career-debate h3,.career-policy h3')??career.querySelector('#career-view-agenda h2')
  heading.tabIndex = -1
  heading.focus({preventScroll:true})
 }
 renderImpactNotices(state)
 career.querySelectorAll('[data-open-panel]').forEach(button=>{
  button.onclick = ()=>{
   if(button.hasAttribute('data-region-details')){
    filters = initialFilters()
    filters[0] = Number(button.dataset.regionDetails)
    pollMetric = 0
    pollGroup = 0
    renderPoll(state)
   }
   if(button.dataset.review){
    const review = career.querySelector(`[data-year="${button.dataset.review}"]`)
    if(review) review.open = true
   }
   career.querySelector(`#career-panel-${button.dataset.openPanel}`).showModal()
  }
 })
 const railActions = {
  'data-region':value=>{railRegion=Number(value)},
  'data-opinion-group':value=>{railGroup=Number(value)},
  'data-map-tab':value=>{mapTab=value},
  'data-world-region':value=>{worldRegion=Number(value)},
  'data-dossier-tab':value=>{dossierTab=value}
 }
 const railSelector = Object.keys(railActions).map(name=>`[${name}]`).join(',')
 career.querySelectorAll(railSelector).forEach(button=>{
  const attribute = Object.keys(railActions).find(name=>button.hasAttribute(name))
  const value = button.getAttribute(attribute)
  const tag = button.tagName.toLowerCase()
  button.onclick = ()=>{
   railActions[attribute](value)
   showCareer()
   career.querySelector(`${tag}[${attribute}="${value}"]`)?.focus({preventScroll:true})
  }
  if(tag==='g') button.onkeydown = event=>{
   if(event.key!=='Enter' && event.key!==' ') return
   event.preventDefault()
   button.onclick()
  }
 })
 renderPoll(state)
 career.querySelector('#poll-results').onclick = ({target})=>{
  const button = target.closest('[data-poll-group],[data-poll-filter],[data-poll-metric]')
  if(!button) return
  const attribute = ['data-poll-group','data-poll-filter','data-poll-metric'].find(name=>button.hasAttribute(name))
  const value = Number(button.getAttribute(attribute))
  if(attribute==='data-poll-group') pollGroup = value
  else if(attribute==='data-poll-filter') filters[pollGroup] = value
  else pollMetric = value
  renderPoll(state)
  career.querySelector(`[${attribute}="${value}"]`)?.focus({preventScroll:true})
 }
 function update(){
  persistCareer()
  showCareer(true)
 }
 career.querySelectorAll('[data-policy]').forEach(button=>{
  button.onclick = ()=>{
   answerPolicy(state,Number(button.dataset.policy))
   update()
  }
 })
 career.querySelectorAll('[data-race]').forEach(button=>{
  button.onclick = ()=>{
   const race = button.dataset.race
   if(race==='cabinet'){
    state.office = 3
    state.foreignReach = clamp(state.foreignReach+12)
    state.recognition = clamp(state.recognition+12)
    finishYear(state,'cabinet')
   }else if(race==='decline'){
    if(yearlyRace(state)==='defend') state.office = 1
    finishYear(state,'declined')
   }else openDebate(state,race)
   update()
  }
 })
 career.querySelectorAll('[data-president]').forEach(button=>{
  button.onclick = ()=>{
   const race = button.dataset.president
   if(race==='skip') runPresidentialTurn(state,'skip')
   else openDebate(state,race)
   update()
  }
 })
 career.querySelectorAll('[data-debate-answer]').forEach(button=>{
  button.onclick = ()=>{
   finishDebate(state,Number(button.dataset.debateAnswer))
   update()
  }
 })
 const opponentDetails = career.querySelector('#opponent-details')
 if(opponentDetails) opponentDetails.onclick = ()=>career.querySelector('#opponent-dialog').showModal()
 const continueCareer = career.querySelector('#continue-career')
 if(continueCareer) continueCareer.onclick = ()=>{
  delete state.reveal
  update()
 }
 const partyForm = career.querySelector('#party-form')
 if(partyForm) partyForm.onsubmit = event=>{
  event.preventDefault()
  changeParty(state,Number(partyForm.elements.party.value))
  persistCareer()
  showCareer(true)
 }
 const confirm = career.querySelector('#career-confirm')
 const endCareer = career.querySelector('#end-career')
 if(endCareer) endCareer.onclick = ()=>confirm.showModal()
 confirm.onclose = ()=>{
  if(confirm.returnValue!=='confirm') return
  if(finished){
   careerState = null;filters = initialFilters();pollMetric = 3;railGroup = 3;railRegion = null
   mapTab = 'france';worldRegion = 0;dossierTab = 'skills';pollGroup = 0
  }
  else state.retired = true
  persistCareer()
  showCareer(true)
 }
}

function translateGame(){
 if(careerState){showCareer();return}
 const previous = career.querySelector('form')
 const values = previous ? new FormData(previous) : null
 setupCareer()
 if(values){
  const fields = career.querySelector('form').elements
  fields.careerName.value = values.get('careerName')
  fields.region.value = values.get('region')
  fields.startYear.value = values.get('startYear')
  fields.position.value = values.get('position')
  fields.background.value = values.get('background')
 }
}

document.addEventListener('click',event=>{
 const button = event.target.closest('[data-series]')
 if(button&&careerState) showSeries(careerState,button)
})

locale()
