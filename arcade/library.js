const cards=document.getElementById('cards'),filter=document.getElementById('filter')
function coverArt(draw){
 try{draw()}catch(error){console.warn('Arcade artwork unavailable',error)}
}
coverArt(()=>paris(document.getElementById('banner')))
let trailerGame=null
const games=[
 {id:'panique',title:'Panique à l’Élysée !',genre:'Simulation',url:'../index.html?game=panique&controls=jump1&v=78',description:['Menez votre candidat au second tour.','Lead your candidate to the runoff.']},
 {id:'course',title:'La Course à l’Élysée !',genre:'Platformer',url:'play.html?game=course&controls=jump1&v=74',description:['Quatre niveaux pour atteindre le palais et affronter Macron.','Clear four stages to reach the palace and face Macron.']},
 {id:'fight',title:'Débat K.-O. !',genre:'Fighting',description:['Sortez du cauchemar ou défiez un ami.','Escape a nightmare or challenge a friend.']},
 {id:'novel',title:'Le Poste',genre:'Career simulator',url:'career.html?v=78',description:['Choisissez votre parcours et bâtissez une carrière politique.','Choose your background and build a political career.']},
 {id:'sweep',titles:['À la conquête de la carte','Sweep the Map'],genre:'Strategy',url:'ballot.html?game=sweep&v=62',description:['Un budget, deux tours : remportez la majorité des points électoraux.','One budget, two rounds. Win a majority of electoral points.']},
 {id:'trivia',titles:['Quiz des élections','Election Trivia'],genre:'Trivia',url:'ballot.html?game=trivia&v=62',description:['Trois vies pour répondre au plus de questions possible.','Three lives. Answer as many election questions as you can.']}
]
function renderCards(){
 const batch=document.createDocumentFragment()
 for(const game of games){
  if(filter.value&&filter.value!==game.genre)continue
  const {description,genre,id}=game
  const title=game.titles?L(...game.titles):game.title
  const launch=game.url??((id==='fight'?'fight.html?controls=dock1':'play.html?game='+id+'&controls=jump1')+'&v=61')
  const card=document.createElement('article')
  card.innerHTML='<a><canvas></canvas></a><div class="copy"><small></small><h3></h3><p></p><div class="line"><a class="btn gold"></a></div></div>'
  const [cover,play]=card.querySelectorAll('a')
  for(const link of [cover,play]){
   link.href=launch+'&lang='+L('fr','en')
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
  else if(id==='sweep'||id==='trivia'){
   use(pic,288,108)
   box(0,0,288,108,'#171b34')
   for(let x=0;x<288;x+=12)box(x,0,1,108,'#2d3050')
   for(let y=0;y<108;y+=12)box(0,y,288,1,'#2d3050')
   if(id==='sweep'){
    const tiles=[[3,0],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[3,3],[2,4],[3,4],[5,4]]
    tiles.forEach(([x,y],i)=>box(61+x*27,9+y*19,23,15,i%3?'#45ad99':'#da6287'))
    box(61+3*27,9+2*19,23,15,'#ffcb55')
   }else{
    for(let i=0;i<3;i++){
     const x=76+i*58,y=43
     box(x+3,y-8,14,9,'#ff688d');box(x+23,y-8,14,9,'#ff688d')
     box(x,y,40,12,'#ff688d');box(x+5,y+12,30,6,'#ff688d')
     box(x+11,y+18,18,6,'#ff688d');box(x+17,y+24,6,5,'#ff688d')
    }
   }
  }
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
 document.querySelector('.hero .gold').href='../index.html?game=panique&campaign=1&v=78&lang='+L('fr','en')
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
 filter.options[4].textContent=L('Simulateur de carrière','Career simulator')
 filter.options[5].textContent=L('Stratégie','Strategy')
 filter.options[6].textContent=L('Quiz','Trivia')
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

