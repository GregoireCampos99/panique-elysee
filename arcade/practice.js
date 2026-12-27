// The training room shares the game's input handlers, physics and chosen cast.
let practicing=false
function practiceMenu(fight,train,play){
 const anchor=document.getElementById(fight?'launch':'go')
 const menu=document.createElement('details')
 menu.className='practiceMenu'
 menu.innerHTML='<summary></summary><p></p><button type="button"></button>'
 anchor.before(menu)
 const enter=menu.querySelector('button')
 enter.onclick=train
 const launch=document.createElement('button')
 launch.id='leavePractice'
 launch.className='gold'
 launch.hidden=true
 document.getElementById('pause').before(launch)
 launch.onclick=play
 function translate(){
  menu.querySelector('summary').textContent=L('Commandes et entraînement','Controls and practice')
  enter.textContent=L('S’entraîner ▶','Enter practice ▶')
  launch.textContent=L('Jouer ▶','Play ▶')
  menu.ontoggle=()=>{if(menu.open)translate()}
  const touch=matchMedia('(any-pointer:coarse)').matches
  const controls=touch?(document.body.classList.contains('gestures')?document.querySelector('.gestureOptions p').textContent:L('Utilisez les boutons sous le jeu.','Use the buttons below the game.')):
   fight?document.getElementById('keys').textContent+' '+document.getElementById('mouseHelp').textContent:
   L('Q/D ou ← → pour courir. Espace pour sauter.','A/D or ← → to run. Space to jump.')
  const goal=fight?L('Entraînement sans chrono. En solo, le rival reste passif. Cumulez 5 points pour le super.','No timer. In solo, your rival stays passive. Earn 5 points for a super.'):
   L('Sautez sur les plateformes pour ramasser les bulletins. Aucun piège.','Jump onto platforms and collect ballots. No traps.')
  menu.querySelector('p').textContent=goal+' '+controls
 }
 function mode(on){
  practicing=on
  launch.hidden=!on
  document.body.classList.toggle('training',on)
 }
 return {translate,mode,menu}
}
