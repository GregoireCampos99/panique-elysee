paris(banner)
const originals=[
 {id:'panique',title:'Panique à l’Élysée !',genre:'Simulation',description:'Choose one of 27 candidates. Navigate eight campaign events and fight for a place in the French runoff.',author:'FR / EN'},
 {id:'course',title:'La Course à l’Élysée !',genre:'Platformer',description:'Pick a hero and a rival. Collect ballots, dodge patrols and take the palace in 72 different matchups.',author:'FR / EN'}
]
const games=originals
function renderCards(){
 cards.replaceChildren()
 for(const game of games){
  if(filter.value&&filter.value!==game.genre)continue
  const {title,description,genre,id,author}=game
  const card=document.createElement('article')
  card.innerHTML='<a><canvas></canvas></a><div class="copy"><small></small><h3></h3><p></p><div class="line"><a class="btn gold"></a></div></div>'
  const [cover,play]=card.querySelectorAll('a')
  for(const link of [cover,play]){
   link.href='play.html?game='+id
   link.setAttribute('aria-label',L('Jouer à ','Play ')+title)

  }
  play.textContent=L('▶  Jouer','▶  Play')
  card.querySelector('small').textContent=(genre==='Platformer'?L('Plateforme',genre):genre)+'  ·  '+author
  card.querySelector('h3').textContent=title
  card.querySelector('p').textContent=L(id==='course'?'Choisissez votre candidat et votre adversaire. Ramassez les bulletins et prenez l’Élysée dans 72 duels possibles.':'Choisissez parmi 27 candidats et traversez huit événements de campagne pour atteindre le second tour.',description)
  const pic=cover.firstChild
  if(id==='panique')paris(pic,true)
  else{
   use(pic,288,108);world(288,108,0,0,0)
   platform(0,86,96,24,0);platform(124,65,51,16,0);platform(202,88,86,22,0)
   sprite(0,67,86,2,1);sprite(3,242,88,2,0,-1,true)
   for(let i=0;i<5;i++){let y=39-Math.sin(i*.78)*15;disc(96+i*19,y,5,'#d9772b');disc(96+i*19,y-1,4,'#ffe785');box(95+i*19,y-4,2,5,'#f8ae34')}
  }
  cards.append(card)
 }
 if(!cards.childElementCount)cards.textContent='No games in this genre yet.'
}
filter.onchange=renderCards
renderCards()

function translateLibrary(){
 const put=(q,fr,en)=>document.querySelector(q).textContent=L(fr,en)
 put('nav .row a','Jeux','Games')
 put('.hero small','★  L’arcade politique','★  The political arcade')
 document.querySelector('h1').innerHTML=L('À vous de<br><em>jouer !</em>','Play your way<br>to <em>power.</em>')
 put('.hero p','Gagnez la présidentielle dans les urnes ou sur les toits de Paris.','Win the French presidency at the ballot box or race across the rooftops of Paris.')
 put('.hero .gold','▶  Jouer à La Course','▶  Play La Course')
 put('.hero .btn:last-child','Tous les jeux ↓','All games ↓')
 put('#library h2','Les jeux','Game library')
 put('footer span','République Arcade · Édition de lancement','République Arcade · Launch edition')
 put('footer a','Haut de page ↑','Back to top ↑')
 filter.setAttribute('aria-label',L('Filtrer les jeux','Filter games'))
 filter.options[0].textContent=L('Tous les genres','All genres')
 filter.options[2].value='Platformer'
 filter.options[2].textContent=L('Plateforme','Platformer')
 renderCards()
}
locale()
