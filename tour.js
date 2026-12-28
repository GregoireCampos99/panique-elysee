// The tour uses the current candidate and a read-only preview of the first event.
function quickTour(at=0){
 const savedY=scrollY
 const fromSetup=lobby
 if(fromSetup)board.innerHTML=`<section>${meeting()}</section>${polls()}`
 const steps=[
  ['.trail',L('Votre campagne','Your campaign'),L('Suivez votre score et votre orientation politique ici. Après huit événements, seuls les deux premiers accèdent au débat final.','Watch your vote share and political lean here. After eight events, only the top two reach the final debate.')],
  ['#filter',L('Les sondages','The polls'),L('Le classement national décide de la qualification. Filtrez par âge, sexe ou faction pour repérer vos points faibles. Touchez un nom pour voir son profil.','The nationwide ranking decides who advances. Filter by age, gender or faction to find weak spots. Tap a name for a voter profile.')],
  ['.answers',L('Votre réponse','Your answer'),L('Lisez l’événement, puis choisissez A, B ou C. Vous pouvez changer d’avis tant que vous n’avez pas confirmé.','Read the event, then choose A, B or C. You can change your mind until you confirm.')],
  [expert?'.blind':'#effects',L('Les six factions','Six factions'),expert?L('En mode Expert, les effets restent cachés. Anticipez les réactions des électeurs avant de confirmer.','Expert mode hides the effects. Predict how voters will react before you commit.'):L('Voici un aperçu de la réponse A. Cherchez à faire monter l’approbation et baisser la haine. La faction étoilée réagit davantage ce tour-ci.','This previews answer A. Aim to raise approval and lower hatred. The starred faction reacts more strongly this turn.')],
  ['.risk',L('Le coup bas','Smear a rival'),L('Une tentative facultative par campagne. Vous avez 60 % de chances de prendre des voix à un rival et 40 % de perdre des voix.','You can try this once per campaign. There’s a 60% chance of taking votes from a rival and a 40% chance of losing votes yourself.')],
  ['.actions',L('À vous de jouer','Your move'),L('Activez votre pouvoir une seule fois, avant de confirmer une réponse. Le bonus passif s’applique automatiquement. « Répondre » valide votre choix.','Activate your power once per campaign before confirming an answer. Your passive bonus applies automatically. Confirm answer locks in your choice.')]
 ].filter(([selector])=>board.querySelector(selector))
 const guide=document.createElement('dialog')
 guide.id='quickTour'
 guide.setAttribute('aria-labelledby','tourTitle')
 document.body.append(guide)
 let index=at,target
 const effects=board.querySelector('#effects')
 function position(){
  target.classList.remove('tourFocus')
  target=board.querySelector(steps[index][0])
  const available=innerHeight-guide.offsetHeight-36
  if(target.offsetHeight>available){
   target=target.querySelector('.featured, [data-answer], .trend, [data-do="next"], [data-do="smear"]')||target
  }
  target.classList.add('tourFocus')
  const r=target.getBoundingClientRect()
  const free=innerHeight-guide.offsetHeight-24
  window.scrollBy(0,r.top-Math.max(10,(free-r.height)/2))

 }
 function display(){
  const [selector,title,copy]=steps[index]
  target?.classList.remove('tourFocus')
  if(effects)effects.innerHTML=preview(selector==='#effects'?state.order[state.turn][0]:response)
  target=board.querySelector(selector)
  guide.innerHTML=`<button class="close" id="tourLang">${L("EN","FR")}</button><strong id="tourTitle">${index+1} / ${steps.length} · ${title}</strong><p>${copy}</p>
  <button class="link">${L('Quitter','Exit')}</button>
  <button ${index?'':'disabled'}>← ${L('Retour','Back')}</button>
  <button class="primary">${index===steps.length-1?L('Terminer','Finish'):L('Suite →','Next →')}</button>`
  const [lang,exit,back,next]=guide.querySelectorAll('button')
  lang.onclick=()=>{
   guide.addEventListener('close',()=>{commands.language();quickTour(index)},{once:true})
   guide.close()
  }
  exit.onclick=()=>guide.close()
  back.onclick=()=>{index--;display()}
  next.onclick=()=>{if(index===steps.length-1)guide.close();else{index++;display()}}
  if(!guide.open)guide.showModal()
  next.focus({preventScroll:true})
  position()
 }
 guide.onclose=()=>{
  window.removeEventListener('resize',position)
  target.classList.remove('tourFocus')
  guide.remove()
  if(fromSetup)render()
  else if(effects)effects.innerHTML=preview(response)
  window.scrollTo(0,savedY)
 }
 window.addEventListener('resize',position)
 display()
}
