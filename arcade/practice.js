// The training room shares the game's input handlers, physics and chosen cast.
let practicing=false
function practiceMenu(fight,train,play){
 const anchor=document.querySelector('#setup .startRow')
 const menu=document.createElement('details')
 menu.className='practiceMenu'
 const help=fight?'<p id="rules"></p><p id="keys"></p><p id="mouseHelp"></p>':''
 menu.innerHTML=`<summary></summary>${help}<p class="practiceHint"></p><button type="button"></button>`
 anchor.after(menu)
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
   fight?'':
   L('Q/D ou ← → pour courir. Espace pour sauter.','A/D or ← → to run. Space to jump.')
  const goal=fight?L('Entraînement sans chrono, adversaire passif en solo.','Practice has no timer. In solo practice, your rival stands still.'):
   L('Sautez sur les plateformes pour ramasser les bulletins. Aucun piège.','Jump onto platforms and collect ballots. No traps.')
  menu.querySelector('.practiceHint').textContent=controls+' '+goal
 }
 function mode(on){
  practicing=on
  launch.hidden=!on
  document.body.classList.toggle('training',on)
 }
 return {translate,mode,menu}
}
