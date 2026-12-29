const cards=document.getElementById('cards'),filter=document.getElementById('filter')
function coverArt(draw){
 try{draw()}catch(error){console.warn('Arcade artwork unavailable',error)}
}
coverArt(()=>paris(document.getElementById('banner')))
let trailerGame=null
const games=[
 {id:'panique',title:'Panique à l’Élysée !',genre:'Simulation',description:['Menez votre candidat au second tour.','Lead your candidate to the runoff.']},
 {id:'course',title:'La Course à l’Élysée !',genre:'Platformer',description:['Rebondissez de toit en toit jusqu’au palais.','Bounce from rooftop to rooftop up to the palace.']},
 {id:'fight',title:'Débat K.-O. !',genre:'Fighting',description:['Sortez du cauchemar ou défiez un ami.','Escape a nightmare or challenge a friend.']},
 {id:'novel',title:'Le Poste',genre:'Visual novel',description:['Rejoignez une campagne et visez un ministère ou la présidence.','Join a campaign and aim for the cabinet or the presidency.']}
]
function renderCards(){
 const batch=document.createDocumentFragment()
 for(const game of games){
  if(filter.value&&filter.value!==game.genre)continue
  const {title,description,genre,id}=game
  const card=document.createElement('article')
  card.innerHTML='<a><canvas></canvas></a><div class="copy"><small></small><h3></h3><p></p><div class="line"><a class="btn gold"></a></div></div>'
  const [cover,play]=card.querySelectorAll('a')
  for(const link of [cover,play]){
   link.href=id==='novel'?'novel.html?v=60&lang='+L('fr','en'):(id==='fight'?'fight.html?controls=dock1':'play.html?game='+id+'&controls=jump1')+'&v=60&lang='+L('fr','en')
   link.setAttribute('aria-label',L('Jouer à ','Play ')+title)

  }
  play.textContent=L('▶  Jouer','▶  Play')
  if(id==='panique'||id==='fight'){
   const trailer=document.createElement('button')
   trailer.type='button';trailer.className='btn trailerBtn'
   trailer.textContent=L('Bande-annonce','Trailer (FR)')
   trailer.onclick=()=>openTrailer(game)
   play.parentElement.append(trailer)
  }
  card.querySelector('small').textContent=filter.querySelector(`option[value="${genre}"]`)?.textContent??genre
  card.querySelector('h3').textContent=title
  card.querySelector('p').textContent=L(...description)
  coverArt(()=>{
  const pic=cover.firstChild
  if(id==='fight'){
   use(pic,288,108);world(288,108,7,0,0)
   box(0,0,288,108,'#160d3690')
   for(let i=-5;i<6;i++)for(let j=0;j<10;j++)box(145+i*4-j,11+j*8,3,8,i%2?'#ff4859':'#ffbd4a')
   sprite(4,69,98,3.4);sprite(8,216,98,2.65,1,-1)
   c.font='italic 1000 37px Arial';c.fillStyle=ink;c.fillText('VS',116,72);c.fillStyle=cream;c.fillText('VS',116,68)
  }else if(id==='panique')paris(pic,true)
  else if(id==='novel'){
   const portraits=document.createElement('div')
   portraits.className='novel-cover'
   for(const id of [0,1,2]){
    const portrait=document.createElement('img')
    portrait.src='../photos/'+id+'.jpg'
    portrait.alt=''
    portraits.append(portrait)
   }
   pic.replaceWith(portraits)
  }
  else{
   use(pic,288,108);world(288,108,0,0,0)
   platform(0,90,75,24,0);platform(102,70,62,38,0);platform(204,39,84,73,0)
   box(136,62,22,3,'#b2ff66');box(136,68,22,2,'#4fc6e6');for(let i=140;i<157;i+=7)box(i,65,3,3,'#b9ddf2')
   sprite(0,55,90,2,1);sprite(3,243,39,1.5,0,-1,true)
   for(let i=0;i<5;i++){let y=39-Math.sin(i*.78)*15;disc(96+i*19,y,5,'#d9772b');disc(96+i*19,y-1,4,'#ffe785');box(95+i*19,y-4,2,5,'#f8ae34')}
  }
  })
  batch.append(card)
 }
 cards.replaceChildren(batch)
}
filter.onchange=renderCards

function openTrailer(game){
 trailerGame=game
 const dialog=document.querySelector('#trailerDialog'),video=dialog.querySelector('video')
 video.src='media/'+(game.id==='fight'?'debat-ko':'panique-elysee')+'.mp4?v=34'
 dialog.querySelector('h2').textContent=game.title
 dialog.querySelector('.closeTrailer').textContent=L('Fermer','Close')
 dialog.querySelector('.trailerNote').textContent=L('Aperçu du jeu · sans son','Game preview · French · no audio')
 dialog.showModal()
}
const trailerDialog=document.querySelector('#trailerDialog')
trailerDialog.querySelector('.closeTrailer').onclick=()=>trailerDialog.close()
trailerDialog.onclose=()=>{const video=trailerDialog.querySelector('video');video.pause();video.removeAttribute('src');video.load();trailerGame=null}

function displayAwards(){
 const awards=[
 ['ballot','Finaliste','Finalist','Atteindre le second tour','Reach the runoff'],
 ['palace','Au sommet','At the summit','Finir La Course','Finish La Course'],
 ['duel','Tribune','On the podium','Gagner un duel solo','Win a solo fight'],
 ['cup','Champion','Champion','Remporter le tournoi','Win the tournament'],
 ['survival','Invincible','Unbeaten','Gagner cinq combats de suite en survie','Win five survival fights'],
 ['office','Au pouvoir','In office','Décrocher un ministère ou la présidence','Earn a ministry or the presidency']
 ]
 let count=0
 document.getElementById('medals').replaceChildren(...awards.map(([key,fr,en,goal,target])=>{
  const tile=document.createElement('div'),label=document.createElement('span')
  const won=arcadeProgress.get(key)
  if(won){count++;tile.className='won'}
  tile.textContent=(won?'★ ':'☆ ')+L(fr,en)
  label.textContent=L(goal,target)
  tile.append(label)
  return tile
 }))
 document.getElementById('awardTitle').textContent=L('Médailles sur cet appareil','Medals on this device')+' · '+count+'/'+awards.length
}
function restoreLibrary(){
 filter.value=''
 renderCards()
 displayAwards()
 window.showDaily?.()
}
window.addEventListener('pageshow',()=>{
 // Safari can restore form values after pageshow, even on a fresh navigation.
 requestAnimationFrame(restoreLibrary)
})
window.addEventListener('hashchange',()=>{if(location.hash==='#library')restoreLibrary()})
function translateLibrary(){
 window.showDaily?.()
 displayAwards()
 const put=(q,fr,en)=>document.querySelector(q).textContent=L(fr,en)
 put('nav .row a','Jeux','Games')
 document.querySelector('h1').innerHTML=L('À vous de<br><em>jouer !</em>','Play your way<br>to <em>power.</em>')
 document.querySelector('.hero .gold').href='play.html?game=panique&campaign=1&v=60&lang='+L('fr','en')
 put('.hero .gold','▶  Mode campagne','▶  Campaign mode')
 put('.hero .btn:last-child','Tous les jeux ↓','All games ↓')
 put('#library h2','Les jeux','Game library')
 put('footer span','Mesure d’audience par Plausible','Analytics by Plausible')
 put('footer a','Haut de page ↑','Back to top ↑')
 filter.setAttribute('aria-label',L('Filtrer les jeux','Filter games'))
 filter.options[0].textContent=L('Tous les genres','All genres')
 filter.options[2].value='Platformer'
 filter.options[2].textContent=L('Plateforme','Platformer')
 filter.options[3].textContent=L('Combat','Fighting')
 filter.options[4].textContent=L('Roman visuel','Visual novel')
 renderCards()
 if(trailerGame){trailerDialog.querySelector('.closeTrailer').textContent=L('Fermer','Close');trailerDialog.querySelector('.trailerNote').textContent=L('Aperçu du jeu · sans son','Game preview · French · no audio')}
}
filter.value=''
locale()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const hero=document.querySelector('.hero')
 for(let i=0;i<42;i++){
  const pixel=document.createElement('i'),angle=i*2.4,r=54+i%7*34
  pixel.setAttribute('aria-hidden','true')
  pixel.style.cssText='position:absolute;left:72%;top:50%;pointer-events:none;width:7px;height:7px;background:'+['#ffd252','#ff5772','#fff4cd','#68efff'][i%4]
  hero.append(pixel)
  if(!pixel.animate){pixel.remove();continue}
  const burst=pixel.animate([{transform:'scale(1.8)'},{transform:'translate('+Math.cos(angle)*r+'px,'+(Math.sin(angle)*r+35)+'px) rotate(270deg)',opacity:0}],{duration:520+i%7*55,easing:'cubic-bezier(.15,.7,.4,1)'})
  burst.onfinish=burst.oncancel=()=>pixel.remove()
 }
}

