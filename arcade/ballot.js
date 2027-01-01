'use strict'

const board=document.getElementById('ballot')
const notice=document.getElementById('announcement')
const isTrivia=new URLSearchParams(location.search).get('game')==='trivia'
const signed=n=>n>0?'+'+n:String(n)
const focusControl=id=>document.getElementById(id)?.focus()
const announce=text=>{notice.textContent=text}
const mapBudget=28
const baseMargins=[-5,-4,2,-3,-1,-7,-6,-4,1,-2,-5,0,-8,2,0,-2,-3,-1]
const swingValues=[2,1,1,2,0,1,2,2,1,1,2,2,1,0,1,1,2,0]
const districts=mapTiles.map((tile,i)=>{
 const [abbr,col,row]=tile.split(':')
 const [name,population]=regionMix[i]
 return {abbr,col,row,name,weight:Math.max(1,Math.round(population/10)),base:baseMargins[i],swing:swingValues[i]}
})
const points=districts.reduce((total,region)=>total+region.weight,0)
const qualify=Math.ceil(points*.36)
const majority=Math.floor(points/2)+1
const actions=[
 {label:['Publicité','Ads'],cost:1,gain:()=>2},
 {label:['Discours','Speech'],cost:2,gain:swing=>2+swing},
 {label:['Meeting','Rally'],cost:3,gain:swing=>3+2*swing}
]

let economy=0, incumbent=false, campaign
function resetMap(){
 campaign={round:1,selected:7,budget:mapBudget,banked:[],moves:[],result:null}
}
function gap(i,round=campaign.round){
 const region=districts[i]
 const economyImpact=economy*(region.weight>=5?2:1)
 const incumbentImpact=incumbent?-(region.swing===2?2:1):0
 const runoffImpact=round===2?(region.swing===0?1:-(region.swing+1)):0
 return region.base+economyImpact+incumbentImpact+runoffImpact
  +[...campaign.banked,...campaign.moves].reduce((gain,move)=>gain+(move.i===i?actions[move.action].gain(region.swing):0),0)
}
function projectedPoints(){
 return districts.reduce((total,region,i)=>total+(gap(i)>0?region.weight:0),0)
}
function renderMap(){
 const {round,selected,budget,moves,result}=campaign
 const target=round===1?qualify:majority
 const tally=projectedPoints()
 const region=districts[selected]
 const status=result==='won'?L('Majorité remportée !','You won the majority!')
  :result==='missed'?L('Vous ne passez pas au second tour.','You missed the runoff.')
  :result==='lost'?L('La majorité vous échappe.','You fell short of a majority.'):''
 board.innerHTML=`<h1>${L('À la conquête de la carte','Sweep the Map')}</h1>
 <p>${L('Une carte de France, un budget pour deux tours. Remportez des régions pour obtenir la majorité des points électoraux fictifs. Une égalité revient au rival.','One French map, one budget for two rounds. Win regions to earn a majority of the fictional electoral points. Ties go to your rival.')}</p>
 <div class="ballot-row">
  <label>${L('Économie','Economy')}<select id="economy">
   <option value="-1" ${economy===-1?'selected':''}>${L('En recul','Downturn')}</option>
   <option value="0" ${economy===0?'selected':''}>${L('Stable','Stable')}</option>
   <option value="1" ${economy===1?'selected':''}>${L('En croissance','Growing')}</option>
  </select></label>
  <label>${L('Rival','Rival')}<select id="incumbent">
   <option value="0" ${incumbent?'':'selected'}>${L('Nouveau candidat','Challenger')}</option>
   <option value="1" ${incumbent?'selected':''}>${L('Président sortant','Incumbent')}</option>
  </select></label>
  <button id="reset-map">${L('Recommencer','Restart')}</button>
 </div>
 <div class="ballot-score ballot-panel">
  <strong>${L('Tour','Round')} ${round}/2</strong>
  <span>${L('Budget restant','Budget left')} <b>${budget}/${mapBudget}</b></span>
  <span>${L('Points projetés','Projected points')} <b>${tally}/${points}</b> · ${L('Objectif','Target')} <b>${target}</b></span>
 </div>
 <p>${status|| (round===1
  ? L('Atteignez le premier objectif pour accéder au second tour. L’argent restant et les gains de campagne sont conservés.','Meet the first target to reach the runoff. Unspent funds and campaign gains carry over.')
  : L('Le rival a renforcé sa campagne dans les régions les plus disputées.','Your rival stepped up their campaign in the most competitive regions.'))}</p>
 <div class="ballot-board">
  <section class="ballot-panel"><h2>${L('Carte des régions','Regional map')}</h2>
   <div class="ballot-map">${districts.map(({abbr,col,row,name,weight},i)=>`<button id="tile-${i}" data-tile="${i}" data-ahead="${gap(i)>0}" style="grid-area:${row} / ${col}" aria-pressed="${i===selected}" aria-label="${name} · ${weight} ${L('points électoraux','electoral points')} · ${L('écart','margin')} ${signed(gap(i))}">${abbr}<small>${signed(gap(i))}</small></button>`).join('')}</div>
   <p><small>${L('Vert et + : en tête · Rose et 0 ou − : rival en tête','Green and +: you lead · Pink and 0 or −: rival leads')}</small></p>
  </section>
  <section class="ballot-panel"><h2>${region.name}</h2>
   <p>${region.weight} ${L('points électoraux','electoral points')} · ${L('Écart','Margin')} ${signed(gap(selected))} · ${L('Volatilité','Swing')} ${region.swing}/2${round===1?`<br><small>${L('Écart prévu au second tour','Projected runoff margin')} ${signed(gap(selected,2))}</small>`:''}</p>
   ${actions.map(({label,cost,gain},i)=>{
    const used=moves.some(move=>move.i===selected&&move.action===i)
    return `<button class="ballot-action" id="move-${i}" data-move="${i}" ${result||used||cost>budget?'disabled':''}>${L(...label)} <small>${cost} ${L('budget','budget')} · +${gain(region.swing)} ${L('à l’écart','margin')}${used?' · '+L('Utilisé','Used'):''}</small></button>`
   }).join('')}
   <div class="ballot-row">
    <button id="undo" ${result||!moves.length?'disabled':''}>${L('Annuler','Undo')}</button>
    <button id="count" class="gold" ${result?'disabled':''}>${L('Dépouiller','Count votes')}</button>
   </div>
  </section>
 </div>`
}

function shuffle(items){
 const order=[...items]
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[order[i],order[j]]=[order[j],order[i]]
 }
 return order
}
let quiz, best=0
try{best=Math.max(0,Number(localStorage.getItem('arcadeTriviaBest'))||0)}catch{}
function resetQuiz(){
 quiz={deck:shuffle(electionQuestions).map(question=>({question,options:shuffle([0,1,2,3])})),index:0,lives:3,score:0,pick:null}
}
function renderQuiz(){
 const {deck,index,lives,score,pick}=quiz
 const entry=deck[index]
 const done=(lives===0&&pick===null)||!entry
 const text=entry?.question[L(0,1)]
 const livesLabel=L('Vies','Lives')
 board.innerHTML=`<section class="ballot-quiz"><h1>${L('Quiz des élections','Election Trivia')}</h1>
 <p>${L('Trois vies. Marquez un point par bonne réponse. Chaque erreur coûte une vie.','Three lives. Score one point per correct answer. Each miss costs a life.')}</p>
 <div class="ballot-score ballot-panel">
  <strong>${livesLabel} ${lives}/3</strong><span>Score <b>${score}</b></span><span>${L('Record','Best')} <b>${best}</b></span>
 </div>
 <div class="ballot-panel" style="margin-top:12px">
 ${done?`<h2>${lives?L('Toutes les questions ont été jouées !','You reached the end of the deck!'):L('Plus de vies !','Out of lives!')}</h2>
  <p>Score · ${score}/${deck.length}</p><button id="reset-quiz" class="gold">${L('Rejouer','Play again')}</button>`
 :`<p>Question ${index+1}/${deck.length}</p><h2>${text[0]}</h2>
  <div class="ballot-answers">${entry.options.map(i=>`<button id="answer-${i}" data-answer="${i}" ${pick!==null?'disabled':''} data-result="${pick===null?'':i===0?'correct':i===pick?'wrong':''}">${text[i+1]}</button>`).join('')}</div>
  <div class="ballot-feedback">${pick===null?'':pick===0?L('Bonne réponse !','Correct!'):L('Bonne réponse : ','Correct answer: ')+text[1]}</div>
  ${pick===null?'':`<button id="next-question" class="gold">${lives===0||index+1===deck.length?L('Voir le score','See score'):L('Question suivante','Next question')}</button>`}`}</div>
 </section>`
}

function translateGame(){
 const name=isTrivia?L('Quiz des élections','Election Trivia'):L('À la conquête de la carte','Sweep the Map')
 document.title=name+' · République Arcade'
 document.getElementById('gameName').textContent=name
 if(isTrivia)renderQuiz()
 else renderMap()
}
board.addEventListener('change',event=>{
 if(event.target.id==='economy')economy=Number(event.target.value)
 else if(event.target.id==='incumbent')incumbent=event.target.value==='1'
 else return
 resetMap()
 renderMap()
 focusControl(event.target.id)
 announce(L('Nouveau scénario. Budget réinitialisé.','New scenario. Budget reset.'))
})
board.addEventListener('click',event=>{
 const button=event.target.closest('button')
 if(!button||button.disabled)return
 const {id,dataset}=button
 if(isTrivia){
  if(id==='reset-quiz')resetQuiz()
  else if(id==='next-question'){
   quiz.index++
   quiz.pick=null
  }else if(dataset.answer!==undefined){
   quiz.pick=Number(dataset.answer)
   if(quiz.pick===0){
    quiz.score++
    if(quiz.score>best){
     best=quiz.score
     try{localStorage.setItem('arcadeTriviaBest',String(best))}catch{}
    }
   }
   // Show the correct answer before the player leaves a question.
   else quiz.lives--
  }else return
  renderQuiz()
  focusControl(dataset.answer!==undefined?'next-question':board.querySelector('.ballot-answers button, #reset-quiz')?.id)
  announce(board.querySelector('.ballot-feedback')?.textContent||board.querySelector('h2').textContent)
  return
 }
 let nextFocus=id
 if(dataset.tile!==undefined)campaign.selected=Number(dataset.tile)
 else if(dataset.move!==undefined){
  const action=Number(dataset.move)
  campaign.moves.push({i:campaign.selected,action})
  campaign.budget-=actions[action].cost
  nextFocus='undo'
 }else if(id==='undo'){
  const {action,i}=campaign.moves.pop()
  campaign.budget+=actions[action].cost
  campaign.selected=i
  nextFocus='move-'+action
 }else if(id==='count'){
  const tally=projectedPoints()
  if(campaign.round===2)campaign.result=tally>=majority?'won':'lost'
  else if(tally<qualify)campaign.result='missed'
  else{
   campaign.banked=campaign.moves
   campaign.moves=[]
   campaign.round=2
  }
  announce(campaign.result?L('Résultat final : ','Final result: ')+tally:L('Vous passez au second tour.','You reached the runoff.'))
  nextFocus=campaign.result?'reset-map':'tile-'+campaign.selected
 }else if(id==='reset-map')resetMap()
 else return
 renderMap()
 focusControl(nextFocus)
 if(dataset.move!==undefined||id==='undo')announce(L('Budget restant : ','Budget left: ')+campaign.budget)
})

resetMap()
resetQuiz()
locale()
