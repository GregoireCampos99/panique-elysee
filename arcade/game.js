const simulation=location.search.includes('game=panique')
document.querySelector('#title').textContent=simulation?'Panique à l’Élysée !':'La Course à l’Élysée !'
if(simulation){
 document.body.classList.add('simulation')
 const frame=document.createElement('iframe')
 window.addEventListener('message',e=>{
  if(e.source!==frame.contentWindow||e.origin!==location.origin||!['fr','en'].includes(e.data?.arcadeLanguage))return
  const url=new URL(location.href)
  url.searchParams.set('lang',e.data.arcadeLanguage)
  history.replaceState(null,'',url)
 })
 frame.title='Panique à l’Élysée !';frame.src='../?v=33&lang='+L('fr','en')+(new URLSearchParams(location.search).has('campaign')?'&campaign=1':'');document.body.append(frame)
}else document.querySelector('main').hidden=false

let hero=0,rival=1,picking=false,active=false,paused=false,keys={},p,enemy,blocks,votes,mobs,shots,checkpoint,checkpointY,cam,clock,points,particles
const portraits=originalIds
function portrait(id){
 if(id===6)return villepinHead.toDataURL()
 if(id===1)return chiracPortrait
 if(portraits[id]!=null&&portraits[id]!==26)return '../photos/'+portraits[id]+'.jpg'
 const prev=c,icon=document.createElement('canvas')
 use(icon,36,36);box(0,0,36,36,ink);sprite(id,18,32);c=prev
 return icon.toDataURL()
}
const powers=['Double saut','Un cœur en plus','Maintenez le saut pour planer','Sprint rapide','Protection prolongée','Aimant à bulletins','Saut en hauteur','Accélération rapide','Un cœur tous les 15 bulletins']
const places=['Quartier néon','Colline des vergers','Toits sous la pluie','Les fonderies','Port au clair de lune','Grande bibliothèque','Jardins suspendus','La Croisette','Place du meeting']
const tips=['Évitez les lasers des drones.','Sautez par-dessus les pommes et les fruits rebondissants.','Attention aux nuages et à la pluie !','Évitez les robots et les étincelles.','Sautez au-dessus des chats et des vagues.','Évitez les livres volants et les jets d’encre.','Attention aux avions de papier et aux étoiles filantes !','Esquivez les caméras et les flashs.','Sautez au-dessus des haut-parleurs et des ondes.']
function translateGame(){
 if(simulation){language.hidden=true;return}
 resume.textContent=L('Reprendre','Resume')
 again.textContent=L('Rejouer','Restart')
 change.textContent=L('Changer de duel','Change cast')
 document.querySelector('[data-key=Space]').textContent=L('Saut ↑','Jump ↑')
 instructions.textContent=L('Q/D ou ← → pour avancer, Espace pour sauter, P pour la pause. Sautez sur les ennemis. Touchez votre adversaire quatre fois par le haut, quand le bouclier disparaît.','Move with A/D or ← →. Jump with Space. P pauses. Stomp enemies. Land four hits from above when the rival’s shield is down.')
 instructions.dataset.rules=L('Sautez sur les ennemis. Frappez le boss quatre fois par le haut sans bouclier.','Stomp enemies. Land four hits from above when the boss drops its shield.')
 const trapTip=L(' Les pièges rouges coûtent un cœur. Les plateformes jaunes bougent. Ramassez un jetpack et maintenez le saut en l’air pour monter.',' Red traps cost a heart. Yellow platforms move. Collect a jetpack and hold jump in the air to climb.')
 instructions.dataset.rules+=trapTip
 instructions.textContent+=trapTip
 gestures.update()
 stage.setAttribute('aria-label',L('Jeu de plateforme','Platform game'))
 document.querySelector('progress').setAttribute('aria-label',L('Progression','Campaign progress'))
 if(run.hidden)select(picking)
 else{
  training.translate()
  draw()
  if(speech.open)speech.retranslate()
  if(finish.open)finish.retranslate()
 }
 if(contenders)change.textContent='Arcade'
}
const foeNames=[
 ['Drone','Drone'],['Pomme hostile','Angry apple'],['Nuage orageux','Storm cloud'],
 ['Robot à engrenages','Gearbot'],['Chat robot','Cat bot'],['Livre volant','Flying book'],
 ['Avion en papier','Paper plane'],['Appareil photo','Camera'],['Haut-parleur','Loudspeaker']
]
const healthNames=[
 ['Macaron','Macaron'],['Cidre de Corrèze','Corrèze cider'],['Croissant','Croissant'],
 ['Café serré','Espresso'],['Bol de lait','Milk bowl'],['Encrier','Inkwell'],
 ['Parchemin','Scroll'],['Pop-corn','Popcorn'],['Quinoa','Quinoa bowl']
]
powers.push('Sprint rapide','Saut en hauteur')
places.push('Avenue électrique','Scène de cristal')
tips.push('Sautez au-dessus des amplis.','Évitez les projecteurs.')
foeNames.push(['Ampli','Amp'],['Projecteur','Spotlight'])
healthNames.push(['Disque d’or','Gold record'],['Cristal','Crystal'])
function healthIcon(x,y,id){
 const white='#fff8e8',pink='#ff7bb2',gold='#ffba35',mint='#53ffab'
 c.save();c.translate(Math.round(x),Math.round(y))
 // The same green cross marks every healing item.
 disc(0,-10,12,ink);disc(0,-10,11,mint);disc(0,-10,10,'#14554c')
 if(id===9){disc(0,-10,7,gold);disc(0,-10,3,ink)}
 else if(id===10){for(let j=-7;j<=7;j++)box(-6+Math.abs(j)*.7,j-10,13-Math.abs(j)*1.4,1,j<0?white:'#6acaff')}
 else if(id===0){
  disc(0,-10,6,pink);box(-7,-12,15,3,white);box(-5,-14,5,1,white)
 }else if(id===1){
  box(-2,-18,5,5,gold);box(-4,-14,9,11,'#dfa12b');box(-4,-11,9,5,white);box(-1,-10,3,3,'#d84e3c')
 }else if(id===2){
  for(let i=-3;i<=3;i++)disc(2*i,-13+Math.floor(i*i*.6),4-Math.abs(i),i%2?gold:cream)
 }else if(id===3){
  disc(5,-10,4,white);disc(5,-10,2,ink);box(-6,-13,10,8,white);box(-5,-13,8,2,'#672e20');box(-7,-5,14,1,white)
  box(-4,-17,1,3,cream);box(0,-18,1,3,cream)
 }else if(id===5){
  box(-5,-12,11,8,'#7574fa');box(-3,-14,7,3,ink);box(-4,-15,9,2,gold);box(-3,-10,2,4,white)
 }else if(id===6){
  box(-4,-16,9,12,cream);box(-6,-17,12,3,gold);box(-5,-6,12,3,gold);box(-2,-11,5,2,'#ac4934')
 }else if(id===7){
  for(let i=-2;i<=2;i++)disc(i*2,-13-Math.abs(i%2),3,i%2?gold:white)
  for(let i=0;i<5;i++)box(2*i-5,-12,2,8,i%2?white:'#ec3657')
 }else{
  disc(0,-10,7,id===4?'#59b5ff':'#ff7a52');box(-8,-17,17,7,'#14554c')
  box(-7,-12,15,3,white)
  if(id===8)for(let i=0;i<8;i++)box(i-4,-13-i%3,2,3,i%2?gold:cream)
 }
 box(5,-22,9,9,ink);box(8,-21,3,7,mint);box(6,-19,7,3,mint)
 c.restore()
}
function showGuide(boss){
 const guide=document.querySelector('#guide')
 guide.hidden=boss
 if(boss)return
 guide.replaceChildren()
 const previous=c
 for(const good of [true,false,'jetpack']){
  const entry=document.createElement('div'),icon=document.createElement('canvas')
  const title=document.createElement('b'),action=document.createElement('span')
  title.textContent=good==='jetpack'?'Jetpack':good?L(...healthNames[hero]):L('Patrouilles variées','Varied patrols')
  action.textContent=good==='jetpack'?L('Maintenez le saut en l’air pour monter.','Hold jump in mid-air to climb.'):good?L('Ramassez pour +1 cœur (max. '+maxHearts+').','Walk over it for +1 heart (max '+maxHearts+').'):L('Évitez ou sautez dessus.','Avoid or stomp from above.')
  entry.append(icon,title,action);guide.append(entry)
  use(icon,32,28)
  if(good==='jetpack')jetpackIcon(15,13,true)
  else if(good)healthIcon(15,25,hero)
  else foe(16,22,rival,0)
 }
 c=previous
}
function speak(id,boss){
 if(boss)setBossMusic(true)
 speech.retranslate=()=>speak(id,boss)
 showGuide(boss)
 gestures.reset();active=false;keys={};p.buffer=0
 speaker.hidden=false
 speaker.src=portrait(id)
 speakerName.textContent=cast[id][0]
 speechLabel.textContent=boss?L('Duel final','Final showdown'):L('Départ de la campagne','Campaign kickoff')
 lineText.innerHTML=id===1?L('« Ha ha ha ! Touche pas à mes pommes ! »','“Ha ha ha! Hands off my apples!”'):portraits[id]!=null?signature(portraits[id]):id===9?L('Rock • Le scrutin passe à fond.','Rock • Turn the polls up loud.'):L('Pop • Les urnes montent dans les aigus.','Pop • The polls hit a high note.')
 speechTip.textContent=L(...mascotNames[id])+' · '+(boss?L('Quatre coups par le haut. Attendez la fin du bouclier doré.','Stomp four times. Wait for the gold shield to drop.'):L(powers[id],cast[id][1]))
 if(!boss)speechTip.textContent+=L(' · 4 trophées en hauteur. Le palais se trouve au sommet !',' · Collect all 4 rooftop trophies. The palace is at the summit!')
 proceed.textContent=boss?L('Affronter le boss ▶','Face the boss ▶'):L('En route ▶','Let’s go ▶')
 speech.showModal()
 proceed.focus()
}
function continueGame(){speech.close();keys={};active=true;last=performance.now()}
proceed.onclick=continueGame
speech.oncancel=e=>{e.preventDefault();continueGame()}

function select(second){
 setCourseNight(false)
 setBossMusic(false)
 active=false;paused=false;finish.close();document.body.classList.remove('playing')
 training.mode(false);training.translate()
 setup.hidden=false;run.hidden=true;picking=second
 question.textContent=contenders?L('Finale · Entrer en douce','Final · Sneak in'):L('Choisissez votre duel','Choose your matchup')
 go.textContent=contenders?L('Jouer la finale ▶','Play final ▶'):L('Courir ▶','Start race ▶')
 choices.hidden=!!contenders
 for(const [slot,card] of Array.from(document.querySelectorAll('.courseCorner')).entries()){
  const id=slot?rival:hero
  card.disabled=!!contenders
  card.classList.toggle('current',Boolean(slot)===second)
  card.setAttribute('aria-pressed',String(Boolean(slot)===second))
  card.innerHTML='<canvas></canvas><small>'+ (slot?L('Adversaire','Rival'):L('Joueur','Player'))+'</small><strong>'+cast[id][0]+'</strong><span>'+ (slot?L(places[id],cast[id][2]):L(powers[id],cast[id][1]))+'</span>'
  card.onclick=()=>select(Boolean(slot))
  use(card.firstChild,152,88);world(152,88,id,0,0);sprite(id,76,81,id===8?2.25:2.65,0,slot?-1:1)
 }
 choices.replaceChildren()
 cast.forEach(([name,power,place,color],i)=>{
  if(i>=9)return // Retain reserved campaign slots without offering them in the arcade.
  let b=document.createElement('button')
  b.className='pick';b.innerHTML='<canvas></canvas><b>'+name+'</b><span>'+(second?L(places[i],place):L(powers[i],power))+'</span>'
  b.style.setProperty('--accent',color)
  const img=new Image()
  img.src=portrait(i);img.alt=''
  b.prepend(img)
  b.onclick=()=>{
   if(i===(second?hero:rival))[hero,rival]=[rival,hero]
   else if(second)rival=i
   else hero=i
   select(second)
   choices.children[i]?.focus({preventScroll:true})
  }
  choices.append(b);use(b.querySelector('canvas'),48,36);box(0,0,48,36,'#13152c');disc(24,18,15,cast[i][4]);sprite(i,24,31,i===8?.8:1,0,1,second)
 })
 preview()
}
function preview(){
 let id=picking?rival:hero
 Array.from(choices.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===id))
 use(scene,400,90);world(400,90,id,0,0);platform(0,79,400,11,id)
 sprite(hero,87,79,3)
 if(picking){sprite(rival,311,79,2.8,0,-1,true);foe(236,74,rival,0)}
 if(french){detail.textContent=picking?places[id]+' · '+tips[id]:L(...mascotNames[id])+' · '+powers[id];return}
 detail.textContent=picking?cast[id][8]+' patrol '+cast[id][2]+'. '+['Dodge laser bursts.','Watch for bouncing fruit.','Avoid falling rain.','Leap over sparks.','Jump over waves.','Dodge bouncing ink.','Watch for falling stars.','Avoid rapid flashes.','Jump over sound waves.','Leap over amps.','Dodge spotlights.'][id]:L(...mascotNames[id])+' · '+cast[id][1]
}
go.onclick=()=>start()
if(simulation)language.hidden=true

// Each district has a clear landing, a patrol, a trap and a ferry.
// Bound the random offsets so even the shortest jump can reach the ferry.
const district=600,districtsPerLevel=2,arena=district*districtsPerLevel
const levelLength=arena+400
let level=1
let ferries,traps,healing,jetpacks=[],patrolShots=[],arenaFloor=179,flags=[]
// A connected route of roofs, bridges, valleys and terraces. Every mandatory
// gap is within the weakest hero's jump; jetpacks open quicker aerial paths.
function buildRoute(){
 const roll=(min,max)=>min+Math.floor(Math.random()*(max-min+1))
 prizes=[];blocks=[];mobs=[];traps=[];ferries=[];jetpacks=[];patrolShots=[]
 const layouts=level===1?[
  [[0,179,115],[148,148,82],[263,116,95],[389,148,70],[490,145,88]],
  [[0,143,105],[136,170,77],[245,140,91],[369,110,81],[480,85,93]]
 ]:[
  [[0,179,102],[135,150,86],[250,119,90],[371,89,90],[493,116,83]],
  [[0,116,110],[141,145,75],[247,169,84],[362,131,81],[480,96,97]]
 ]
 arenaFloor=level===1?88:70
 flags=[{x:25,y:floor},{x:625,y:layouts[1][0][1]}]
 for(let n=0;n<districtsPerLevel;n++){
  const base=n*district,segments=layouts[n]
  const jitter=roll(-5,5)
  for(const [i,[x,y,w]] of segments.entries()){
   const yy=y+(i===0?0:jitter)
   blocks.push([base+x,yy,w])
   if(i===1||i===3){
    const variant=['scout','hopper','shooter','flyer','roller'][(Math.floor(i/2)+n*2+level-1)%5]
    mobs.push({a:base+x+12,b:base+x+w-12,x:base+x+w*.5,y:yy,deck:yy,v:roll(34,56)*(i%2?1:-1),
      kind:(rival+i+n+level)%9,variant,nextShot:1.5+roll(0,10)/10})
   }
   if(i===2||i===4){
    const type=(level===1?[0,1,2,5]:[3,4,6,5])[n*2+(i===4?1:0)]
    traps.push({x:base+x+w*.52,width:24,type,y:yy,phase:Math.random()*6.28,speed:roll(23,34)/10})
   }
  }
  const [bx,by,bw]=segments[1]
  const roofY=by-39+jitter
  blocks.push([base+bx+12,roofY,57])
  prizes.push({x:base+bx+40,y:roofY-15})
  jetpacks.push({x:base+18,y:segments[0][1]-17,used:false})
  // A moving optional shortcut across the middle of each district.
  const from=base+segments[2][0]+segments[2][2]-12,to=base+segments[3][0]+14
  const mid=(from+to-45)/2
  ferries.push({x:mid,mid,y:Math.min(segments[2][1],segments[3][1])-33+jitter,
    baseY:Math.min(segments[2][1],segments[3][1])-33+jitter,vertical:level===2?13:7,
    w:45,edge:from,right:to,range:12,phase:Math.random()*6.28,speed:1.5})
 }
 blocks.push([arena,arenaFloor,400])
 healing={x:district+32,y:layouts[1][0][1],used:false}
 votes=blocks.flatMap(([x,y,w])=>Array.from({length:Math.floor(w/32)},(_,i)=>({x:x+16+i*32,y:y-17})))
 votes=votes.filter(v=>Math.abs(v.x-healing.x)>20||Math.abs(v.y-(healing.y-17))>16)
 votes=votes.filter(v=>!prizes.some(item=>Math.abs(item.x-v.x)<20&&Math.abs(item.y-v.y)<20)&&!jetpacks.some(item=>Math.abs(item.x-v.x)<20&&Math.abs(item.y-v.y)<20))
 for(const t of traps)for(const v of votes)if(Math.abs(v.y-(t.y-17))<8&&v.x>t.x-21&&v.x<t.x+t.width+21)v.y-=31
 votes=votes.filter(v=>!blocks.some(([x,y,w])=>v.x>x-6&&v.x<x+w+6&&v.y>y-7&&v.y<y+20))
}
function jetpackIcon(x,y,fuel){
 c.save();c.translate(x,y)
 box(-9,-7,18,14,ink);box(-7,-5,5,10,'#8ceaff');box(3,-5,5,10,'#8ceaff')
 box(-2,-7,4,12,'#ffd65c');box(-6,6,4,3,'#ff9137');box(3,6,4,3,'#ff9137')
 if(fuel){box(-5,9,2,3+3*Math.abs(Math.sin(clock*17)),'#ffbe48');box(4,9,2,5,'#ff7045')}
 c.restore()
}
function trapHeight(t){
 const wave=Math.sin(clock*t.speed+t.phase)
 if(t.type===5)return 24
 if(t.type===6)return wave>.1?35:0
 if(t.type===3)return wave>.18?23:0
 if(t.type===4)return wave>.35?27:0
 return t.type===0?13:t.type===1?Math.round(32*Math.max(0,wave)):wave>0?24:0
}
function drawHazards(){
 for(const f of ferries){
  if(f.right<cam||f.edge>cam+W)continue
  box(f.edge,f.baseY+7,f.right-f.edge,2,'#b2a5a7')
  box(f.mid+f.w/2,f.baseY-f.vertical,1,f.vertical*2+12,'#ddc785')
  platform(f.x,f.y,f.w,13,rival)
  box(f.x,f.y,f.w,3,'#ffdd63')
  for(let i=0;i<4;i++)for(let d of [-1,1])box(f.x+f.w/2+d*(9+i),f.y+5+i,2,7-2*i,cream)
 }
 for(const t of traps){
  const {x,width,type,y:floor}=t,h=trapHeight(t)
  const warning=Math.sin(clock*t.speed+t.phase+.85)>0
  box(x-2,floor-3,width+4,9,ink)
  if(type===5){
   disc(x+width/2,floor-12,12,ink);disc(x+width/2,floor-12,9,'#a7c3cd')
   for(let j=0;j<8;j++){const a=clock*5+j*Math.PI/4;box(x+width/2+Math.cos(a)*10-2,floor-12+Math.sin(a)*10-2,4,4,'#ff606f')}
   disc(x+width/2,floor-12,3,ink);continue
  }
  if(type>=3){
   // The bright volume matches the hitbox. Amber marks an imminent pulse.
   const color=type===3?'#b986ff':type===6?'#4de5ff':'#ff7b42'
   for(let i=0;i<width;i+=8)box(x+i,floor+1,5,3,h?color:warning?'#ffcf58':'#656079')
   if(h){
    box(x,floor-h,width,h,type===3?'#ac42ff63':'#f946285e')
    for(let i=0;i<width;i+=8){
     const bend=Math.round(2*Math.sin(clock*24+i))
     box(x+i,floor-h,4,2,cream)
     box(x+i+bend,floor-h+2,3,h-2,color)
    }
   }else if(warning)box(x,floor-5,width,2,'#ffcf58')
   continue
  }
  for(let i=0;i<width;i+=8){
   box(x+i,floor+1,4,4,h?'#ff4460':warning?'#ffbf35':'#757184')
   if(type===2)continue
   for(let j=0;j<h;j++){
    let w=Math.ceil(4*(1-j/h))
    box(x+i+4-w,floor-1-j,w*2,1,j>h-5?cream:'#fa3258')
   }
  }
  if(type===2){
   for(let end of [x,x+width-4])box(end,floor-6,4,6,cream)
   if(h){box(x,floor-h,width,h,'#ff234958');for(let j=5;j<=h;j+=9){box(x,floor-j,width,4,'#ff2058');box(x,floor-j+1,width,1,cream)}}
  }
  if(!h&&warning){box(x+width/2,floor-18,3,8,'#ffca45');box(x+width/2,floor-8,3,3,cream)}
 }
}

const W=400,H=208,floor=179,maxHearts=5
function makeLevelBoss(){
 const hp=level===1?3:4
 return {x:arena+260,y:arenaFloor,hp,maxHp:hp,hit:0,seen:false,shield:0,timer:1.15,v:-56}
}
function showLevelBriefing(){
 const [title,copy,cta]=level===1?[
  L(...lieutenantOf(rival).slice(0,2)),
  L(...lieutenantOf(rival).slice(2,4))+' '+L('Trois sauts sur la cible, bouclier baissé.', 'Stomp three times with the shield down.'),
  L('Affronter le lieutenant ▶','Face the lieutenant ▶')
 ]:[
  L('Le palais de nuit','The palace at night'),
  L('Un cœur de plus. Ambre ? Sautez avant la décharge !','One heart back. Amber? Jump before the blast!'),
  L('Entrer dans la nuit ▶','Enter the night ▶')
 ]
 speech.retranslate=showLevelBriefing
 gestures.reset();active=false;keys={};p.buffer=0
 speechLabel.textContent=L('Niveau ','Level ')+level+' / 2'
 speaker.hidden=true
 guide.hidden=true
 speakerName.textContent=title
 lineText.textContent=copy
 speechTip.textContent=''
 proceed.textContent=cta
 speech.showModal()
 proceed.focus()
}
function enterNightLevel(){
 level=2
 setCourseNight(true)
 points+=10
 cam=clock=0;checkpoint=25;checkpointY=floor;shots=[];particles=[]
 Object.assign(p,{x:25,y:floor,vx:0,vy:0,ground:true,grace:.09,extra:1,fuel:0,jet:false,hasJet:false,shield:0,ride:null,hp:Math.min(maxHearts,p.hp+1)})
 buildRoute()
 enemy=makeLevelBoss()
 showLevelBriefing()
 draw()
}
function start(train=false){
 level=1;runTime=collected=0;prizes=[]
 setCourseNight(false)
 setBossMusic(false)
 gestures.reset()
 training.mode(train)
 finish.close();setup.hidden=true;run.hidden=false;document.body.classList.add('playing')
 stage.style.borderColor=cast[hero][3]
 score.style.color=cast[hero][3]
 face.src=portrait(hero);face.alt=cast[hero][0];use(stage,W,H);cam=clock=points=0;keys={};shots=[];particles=[]
 checkpoint=25;checkpointY=floor
 p={x:25,y:floor,vx:0,vy:0,hp:hero===1?4:3,dir:1,shield:0,ground:true,extra:1,fuel:0,jet:false,hasJet:false,grace:.1,buffer:0}
 if(train){
  blocks=[[0,floor,W],[98,139,68],[199,104,66],[310,139,65]]
  votes=blocks.slice(1).map(([x,y,w])=>({x:x+w/2,y:y-17}))
  mobs=[];traps=[];ferries=[];jetpacks=[];patrolShots=[];flags=[];arenaFloor=floor;healing={used:true}
 }else buildRoute()
 enemy=makeLevelBoss()
 active=true;paused=false;window.scrollTo(0,0);draw();if(!train)speak(hero,false)
}
function end(label){
 if(label!=='Paused'){setBossMusic(false);setCourseNight(false)}
 gestures.reset();paused=label==='Paused';active=false;keys={};p.buffer=0
 finish.retranslate=()=>showScore(label)
 showScore(label)
 if(!practicing&&!paused&&p.hp>0)victoryTone()
 finish.showModal()
}
function showScore(label){
 outcome.textContent=cast[hero][0]+' vs '+cast[rival][0]
 headline.textContent=L(paused?'Pause':p.hp<=0?'Fin de campagne':'À vous l’Élysée !',label);resume.hidden=!paused
 let key='best-v5-'+hero+'-'+rival,best=points
 if(!practicing)try{best=Math.max(points,Number(localStorage[key])||0);localStorage[key]=best}catch{}
 summary.textContent=practicing?instructions.textContent:points+L(' bulletins · Record ',' ballots · Best ')+best+' · ★ '+collected+'/4'+timeRecord()
 if(paused)finish.querySelector('.podium')?.setAttribute('hidden','')
 else podium(finish,p.hp>0?hero:rival,p.hp>0?rival:hero,rival)
 if(contenders&&!paused)headline.textContent=cast[p.hp>0?hero:rival][0]+L(' gagne la présidentielle !',' wins the presidency!')
}
resume.onclick=()=>{finish.close();paused=false;active=true;keys={}}
again.onclick=()=>start(practicing);change.onclick=()=>contenders?location.assign('./'):select(false)
finish.oncancel=e=>{e.preventDefault();if(paused)resume.click()}
pause.onclick=()=>{if(active)end('Paused')}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)end('Paused')})
window.onblur=()=>{if(active)end('Paused')}
const jumpBufferTime=.22,ledgeGraceTime=.13
function press(code){
 if(code==='KeyP'){if(active)end('Paused');else if(paused)resume.click();return}
 if(!active)return
 if(!keys[code]&&['Space','KeyW','KeyZ','ArrowUp'].includes(code))p.buffer=jumpBufferTime
 keys[code]=true
}
window.onkeydown=e=>{
 if(active&&['Space','ArrowUp','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()
 if(!e.repeat)press(e.code)
}
window.onkeyup=e=>keys[e.code]=false
document.querySelectorAll('[data-key]').forEach(b=>{
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(b.dataset.key);b.classList.add('active')}
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{keys[b.dataset.key]=false;b.classList.remove('active')}
})
function burst(x,y,k){
 for(let i=0;i<10;i++)particles.push({x,y,k,vx:Math.random()*110-55,vy:-Math.random()*100,life:.4})
}
function hurt(fall=false){
 if(p.shield>0&&!fall)return
 if(--p.hp<=0){end('Campaign over');return}
 p.shield=hero===4?2.1:1.08;p.vy=-125;p.vx=-p.dir*115
 if(fall){
  burst(p.x,p.y,'#ff3459')
  p.x=checkpoint;p.y=checkpointY;p.jet=false;p.fuel=p.hasJet?Math.max(p.fuel,.8):0;p.vx=p.vy=0;p.ride=null;p.ground=true;p.grace=ledgeGraceTime;p.extra=1
  p.buffer=0;keys={};shots=[]
 }
}
// A single last stand on the third stomp. Local coordinates start at the palace gate.
const lastMoves=[
 ['En même temps · Sautez au croisement','Both ways · Jump at the crossing'],
 ['Pomme d’attaque · Entre les pommes !','Apple avalanche · Stand between apples'],
 ['Déluge · Quittez les colonnes','Cloudburst · Leave the marked lanes'],
 ['Grand nettoyage · Sautez le jet','Power wash · Jump over the jet'],
 ['Griffes dehors · Passez sous les chats','Claws out · Slip under the cats'],
 ['Retour en arrière · Deux sauts !','History repeats · Jump twice'],
 ['Veto aérien · Évitez les avions','Air veto · Dodge the planes'],
 ['Paparazzi · À l’abri dans le vert','Paparazzi · Get inside the green zone'],
 ['Marteau final · Évitez le choc puis sautez','Hammer time · Dodge, then jump']
]
lastMoves.push(['Retour de scène · Sautez les lasers','Feedback · Jump the lasers'],['Plein feu · Évitez les colonnes','Spotlight · Dodge the columns'])
const warningTime=1.45,attackTime=2.2
function lastStand(e){
 shots=[]
 e.last={time:-warningTime,target:Math.max(48,Math.min(352,p.x-arena))}
 e.shield=warningTime+attackTime+.35
 e.timer=e.shield+1.65
}
// Collision boxes and artwork use the same positions, including during pause.
function hazards({time:t,target:x}){
 const hits=[]
 const add=(type,x,y,w,h)=>hits.push({type,x,y,w,h})
 const mark=(x,w)=>add('mark',x,38,w,arenaFloor-38)
 const u=Math.max(0,t)/attackTime
 switch(rival===9?0:rival===10?2:rival){
 case 0:
  for(const d of [-1,1])add('laser',200+d*(195-390*u)-9,arenaFloor-17,18,13)
  break
 case 1:
  for(let i=0;i<6;i++){
   const a=22+i*67
   if(t<0)mark(a,20)
   else add('apple',a,-23+(t-(i%3)*.32)*150,20,20)
  }
  break
 case 2:
  for(let i=-1;i<=1;i++){
   const a=x+i*114-15
   if(t<0||t%.8<.38)mark(a,30)
   else add('bolt',a,32,30,arenaFloor-32)
  }
  break
 case 3:
  add('jet',430-510*u,arenaFloor-14,60,14)
  break
 case 4:
  for(let i=0;i<3;i++){
   const a=65+135*i
   if(t<0)mark(a-12,24)
   else add('cat',a+(i===1?1:-1)*58*u-12,arenaFloor-18-92*Math.sin(Math.PI*u),24,18)
  }
  break
 case 5:
  add('book',190-184*Math.cos(2*Math.PI*u),arenaFloor-18,20,18)
  break
 case 6:
  for(let i=0;i<4;i++){
   const a=30+i*106
   if(t<0)mark(a,22)
   else add('plane',a+110-(t-i*.23)*92,-14+(t-i*.23)*151,22,13)
  }
  break
 case 7:{
  const safe=Math.max(82,Math.min(318,x+(x<200?76:-76)))
  add('safe',safe-45,32,90,arenaFloor-32)
  const type=t<.24?'mark':'flash'
  add(type,0,32,safe-45,arenaFloor-32)
  add(type,safe+45,32,355-safe,arenaFloor-32)
  break
 }
 case 8:
  if(t<0)mark(x-20,40)
  else if(t<.6)add('hammer',x-20,Math.min(arenaFloor-30,36+t*320),40,30)
  if(t>.4)for(const d of [-1,1])add('shock',x+d*(t-.4)*216-8,arenaFloor-23,16,23)
 }
 return hits
}
function updateLast(e,dt){
 const move=e.last
 move.time+=dt
 if(move.time>=attackTime){e.last=null;e.v=Math.sign(e.v)*65;return}
 if(move.time<0||move.hit)return
 for(const h of hazards(move)){
  if(h.type==='mark'||h.type==='safe')continue
  const x=p.x-arena
  if(x+5>h.x&&x-5<h.x+h.w&&p.y>h.y&&p.y-19<h.y+h.h&&p.shield<=0){
   move.hit=true;hurt();return
  }
 }
}
function drawLast(move){
 const color=cast[rival][3],warn=move.time<0
 for(const {type,x,y,w,h} of hazards(move)){
  const a=arena+x
  if(type==='mark'||type==='safe'||type==='flash'){
   const good=type==='safe',k=good?'#58ffae':'#ff5464'
   box(a,y,w,h,type==='flash'?'#fff0b6ad':k+'44')
   for(let j=0;j<h;j+=8){box(a,y+j,2,5,k);box(a+w-2,y+j,2,5,k)}
   box(a,arenaFloor-3,w,3,k)
   if(!good){box(a+w/2-2,53,4,12,cream);box(a+w/2-2,68,4,4,cream)}
  }else if(['apple','cat','book','plane'].includes(type)){
   foe(a+w/2,y+h,rival,clock)
  }else if(type==='bolt'){
   box(a,y,w,h,'#fff67c99')
   for(let j=0;j<h;j+=5)box(a+12+6*Math.sin(j*.3),y+j,6,6,cream)
  }else if(type==='jet'){
   for(let j=0;j<4;j++)box(a+j*3,y+3*j,w-j*3,3,j%2?'#5fe4ff':'#fff')
  }else if(type==='hammer'){
   box(a+15,y-36,10,40,ink);box(a,y,w,h,ink);box(a+2,y+2,w-4,h-4,'#ffd349')
  }else{
   box(a,y,w,h,ink);box(a+2,y+2,w-4,h-4,color);box(a+4,y+4,w-8,h-8,cream)
  }
 }

}

function tick(dt){
 clock+=dt
 if(!practicing)runTime+=dt
 enemy.hit=Math.max(0,enemy.hit-dt)
 if(enemy.hp===0){
  if(enemy.hit>0)return
  if(level===1)enterNightLevel()
  else{points+=20;end('You won the presidency!')}
  return
 }
 for(const f of ferries){
  const old=f.x,oldY=f.y
  f.y=f.baseY+Math.sin(clock*f.speed*.7+f.phase)*f.vertical
  f.x=f.mid+Math.sin(clock*f.speed+f.phase)*f.range
  if(p.ride===f){p.x+=f.x-old;p.y+=f.y-oldY}
 }
 p.ride=null
 let dx=Number(!!(keys.ArrowRight||keys.KeyD))-Number(!!(keys.ArrowLeft||keys.KeyA||keys.KeyQ))
 if(dx)p.dir=dx
 p.vx+=(dx*(hero===3||hero===9?152:123)-p.vx)*Math.min(1,dt*(hero===7?52:19))
 p.shield-=dt;p.grace-=dt;p.buffer=Math.max(0,p.buffer-dt)
 const jumpHeld=gestures.jumpHeld()||keys.Space||keys.KeyZ||keys.KeyW||keys.ArrowUp
 const canGroundJump=p.ground||p.grace>0
 const canDoubleJump=hero===0&&p.extra>0
 const heldDoubleJump=jumpHeld&&canDoubleJump&&!p.ground&&p.grace<=0&&p.vy>=0
 if((jumpHeld&&p.ground)||heldDoubleJump||(p.buffer>0&&(canGroundJump||canDoubleJump))){
  if(!canGroundJump)p.extra--
  beep(640,.11);p.buffer=p.grace=0;p.vy=hero===6||hero===10?-285:-249;p.ground=false
  burst(p.x,p.y,cast[hero][3])
 }
 p.x=Math.max(7,Math.min(practicing?W-8:levelLength-10,p.x+p.vx*dt))
 let prev=p.y
 p.vy+=510*dt
 p.jet=!!(jumpHeld&&!p.ground&&p.fuel>0&&p.vy>=-70)
 if(p.jet){p.fuel=Math.max(0,p.fuel-dt);p.vy=Math.max(-112,p.vy-980*dt);if(Math.random()<.18)particles.push({x:p.x-5*p.dir,y:p.y-8,k:'#ffbb43',vx:-p.dir*24,vy:55,life:.28})}
 if(hero===2&&jumpHeld)p.vy=Math.min(67,p.vy)
 p.y+=p.vy*dt;p.ground=false
 for(let [x,y,w] of blocks)if(p.x>x-4&&p.x<x+w+4&&prev<=y&&p.y>=y){
  p.y=y;p.vy=0;p.ground=true;p.grace=ledgeGraceTime;p.extra=1
 }
 for(const f of ferries)if(p.x>f.x-4&&p.x<f.x+f.w+4&&prev<=f.y&&p.y>=f.y){
  p.y=f.y;p.vy=0;p.ground=true;p.grace=ledgeGraceTime;p.extra=1;p.ride=f
 }
 if(p.ground){for(const f of flags)if(f.x>checkpoint&&p.x>=f.x-15&&p.x<=f.x+55&&p.y===f.y){checkpoint=f.x;checkpointY=f.y}}
 for(const j of jetpacks)if(!j.used&&Math.abs(p.x-j.x)<16&&Math.abs(p.y-13-j.y)<18){j.used=true;p.fuel=1.35;p.hasJet=true;beep(880,.17);burst(j.x,j.y,'#8ceaff')}
 const hit=traps.some(t=>{
  const h=trapHeight(t)
  return h>0&&p.x>t.x-3&&p.x<t.x+t.width+3&&p.y>t.y-h&&p.y<t.y+12
 })
 if(hit||p.y>H+8)hurt(true)
 if(!active)return
 cam=practicing?0:Math.min(arena,Math.max(0,p.x-140))
 if(!healing.used&&p.hp<maxHearts&&Math.abs(p.x-healing.x)<15&&p.y>=healing.y-20&&p.y<=healing.y){
  healing.used=true;p.hp++;burst(healing.x,healing.y-12,'#53ffab')
 }
 for(let v of votes)if(!v.got&&Math.abs(v.x-p.x)<(hero===5?36:11)&&Math.abs(v.y-p.y+11)<(hero===5?36:16)){
  beep(1130);points++;if(hero===8&&points%15===0)p.hp=Math.min(maxHearts,p.hp+1);v.got=true;burst(v.x,v.y,'#ffdc66')
 }
 collectPrizes()
 for(let m of mobs){
  if(m.dead)continue
  m.x+=m.v*dt
  if(m.x>m.b||m.x<m.a){m.x=Math.max(m.a,Math.min(m.x,m.b));m.v*=-1}
  const float=m.variant==='flyer'?20+11*Math.sin(clock*3+m.a):0
  const hop=m.variant==='hopper'?25*Math.max(0,Math.sin(clock*3+m.a))**2:0
  if(m.variant==='shooter'&&Math.abs(m.x-p.x)<180&&clock>m.nextShot){m.nextShot=clock+2.1;patrolShots.push({x:m.x,y:m.deck-10,v:(Math.sign(p.x-m.x)||1)*92,life:1.35})}
  m.y=(m.deck??floor)-Math.max(float,hop)
  if(Math.abs(m.x-p.x)<12&&p.y>m.y-14&&p.y<m.y+19){
   if(p.vy>0&&prev<=m.y-10){m.dead=true;p.vy=-193;burst(m.x,m.y,cream)}
   else hurt()
  }
 }
 if(!active)return
 let e=enemy
 if(!e.seen&&p.x>=arena&&p.ground&&p.y===arenaFloor){
  checkpoint=arena+25;checkpointY=arenaFloor;patrolShots=[];
  e.seen=true;cam=arena
  if(level===1)showLevelBriefing()
  else speak(rival,true)
  return
 }
 if(e.seen){
  p.x=Math.max(p.x,arena);cam=arena
  e.shield-=dt;e.timer-=dt
  if(e.last){
   updateLast(e,dt)
   if(!active)return
  }else e.x+=e.v*dt
  if(e.x<arena+92||e.x>arena+360){e.v*=-1;e.x=Math.max(arena+92,Math.min(arena+360,e.x))}
  if(level===1&&e.timer<=0){
   e.timer=1.7
   shots.push({x:e.x,y:arenaFloor-10,v:(Math.sign(p.x-e.x)||-1)*125,vy:0,lieutenant:true})
  }
  if(level===2&&!e.last&&e.timer<=0){
   const [interval,speed,lift]=[
    [1.65,96,0],[2.1,78,-115],[1.35,0,96],[1.9,109,0],
    [1.45,86,0],[2,93,-115],[1.6,0,122],[1.95,134,0],[1.25,79,0],[1.5,114,0],[1.34,0,110]
   ][rival]
   e.timer=interval*(.92-.105*(4-e.hp))
   shots.push({x:speed?e.x:p.x,y:speed?arenaFloor-12:0,v:(Math.sign(p.x-e.x)||-1)*speed,vy:lift})
  }
  if(!e.last&&e.shield<=0&&Math.abs(e.x-p.x)<19&&p.y>=arenaFloor-40){
   if(p.vy>0&&prev<=arenaFloor-34){
    p.vy=-220;e.shield=1.04
    e.v=(e.x<arena+230?1:-1)*(90+10*(4-e.hp))
    e.timer=.85
    burst(e.x,arenaFloor-40,cast[rival][3])
    e.hp--
    e.hit=e.hp===0?.42:.28
    if(level===2&&e.hp===1)lastStand(e)
    if(e.hp===0){shots=[];return}
   }else hurt()
  }
 }
 shots=shots.filter(s=>s.x>arena-80&&s.x<levelLength&&s.y<arenaFloor+12)
 for(let s of shots){
  s.x+=s.v*dt;s.y+=s.vy*dt
  if(!s.lieutenant&&(rival===1||rival===5)){s.vy+=300*dt;if(s.y>arenaFloor-7)s.vy=-121}
  if(Math.abs(p.x-s.x)<9&&Math.abs(p.y-11-s.y)<13)hurt()
  if(!active)return
 }
 patrolShots=patrolShots.filter(s=>(s.life-=dt)>0)
 for(const s of patrolShots){s.x+=s.v*dt;if(Math.abs(s.x-p.x)<9&&Math.abs(s.y-p.y+10)<10){s.life=0;hurt()}}
 particles=particles.filter(f=>(f.life-=dt)>0)
 for(let f of particles){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=240*dt}
}
function foe(x,y,id,t){
 const k=cast[id][3]
 if(id===0){box(x-12,y-13,24,2,k);box(x-8,y-11,16,10,ink);box(x-5,y-2,10,2,k)}
 if(id===1){disc(x,y-7,7,'#ff4946');box(x,y-16,5,3,k)}
 if(id===2){disc(x,y-10,7,'#c9bbff');disc(x-6,y-7,5,'#c9bbff');disc(x+6,y-7,5,'#c9bbff');box(x-2,y-3,3,5,'#ffff4f')}
 if(id===3){disc(x,y-7,8,k);for(let i=0;i<6;i++)box(x-2+8*Math.cos(i*1.047+t*3),y-9+8*Math.sin(i*1.047+t*3),4,4,k)}
 if(id===4){disc(x,y-7,8,k);for(let side of [-7,4])box(x+side,y-17,4,7,k)}
 if(id===5){box(x-10,y-13,20,12,k);box(x-1,y-14,2,14,ink)}
 if(id===6){for(let i=0;i<7;i++)box(x-10+i*2,y-15+i,20-i*2,2,cream)}
 if(id===7){box(x-9,y-13,18,13,ink);box(x-5,y-16,7,3,k);disc(x,y-7,6,k)}
 if(id===9){box(x-10,y-17,20,17,k);disc(x,y-8,8,ink)}
 if(id===10){disc(x,y-8,9,k);disc(x,y-8,6,cream)}
 if(id===8){box(x-10,y-12,18,9,k);box(x-10,y-16,4,16,k);box(x+3,y-5,3,6,ink)}
 box(x-5,y-11,10,6,ink);box(x-3,y-9,2,2,cream);box(x+2,y-9,2,2,cream)
}
function drawPatrolGear(m){
 const color=cast[m.kind][3]
 if(m.variant==='shooter'){box(m.x-15,m.y-9,29,4,'#ffcf54');box(m.x-4,m.y-17,8,7,'#ff555e');return}
 if(m.variant==='flyer'){for(const d of [-1,1]){box(m.x+d*9-4,m.y-17,8,2,cream);box(m.x+d*9-2,m.y-16,4,5,'#8ceaff')}return}
 if(m.variant==='roller'){disc(m.x-8,m.y-1,4,ink);disc(m.x+8,m.y-1,4,ink);return}
 if(m.variant==='scout'){
  box(m.x-11,m.y-4,4,4,'#ffbf51');box(m.x+8,m.y-4,4,4,'#ffbf51')
  return
 }
 box(m.x-13,m.y-20,26,4,ink);box(m.x-10,m.y-21,20,3,color)
 box(m.x-7,m.y-18,14,3,'#ebdcff')
}
function drawLevelBoss(e){
 if(!e.seen)return
 const hitDuration=e.hp===0?.42:.28
 const impact=e.hit/hitDuration
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const motion=reduced?0:impact
 c.save()
 c.translate(e.x-Math.sign(e.v)*5*motion,arenaFloor-13*Math.sin(motion*Math.PI))
 c.rotate(motion*.19)
 c.scale(1+motion*.18,1-motion*.16)
 if(e.hp===0)c.globalAlpha=.15+.85*impact
 else if(e.last&&!impact)c.globalAlpha=.45
 if(impact>.66&&!reduced)c.filter='brightness(1.65)'
 if(level===2)sprite(rival,0,0,2,1,-1,true)
 else paintLieutenant(rival)
 c.restore()
 if(impact>0){
  const y=arenaFloor-40-(1-impact)*17
  for(let i=0;i<6;i++){
   const angle=i*Math.PI/3,radius=12+(1-impact)*16
   box(e.x+Math.cos(angle)*radius,y+Math.sin(angle)*radius,3,3,'#ffe49a')
  }
  c.save();c.font='bold 11px monospace';c.textAlign='center';c.fillStyle=cream
  c.fillText('-1',e.x,y-8);c.restore()
 }else if(level===1&&e.hp&&e.timer<.32){
  box(e.x-1,arenaFloor-49,3,8,'#ffcc54')
  box(e.x-1,arenaFloor-39,3,3,cream)
 }
}
function draw(){
 world(W,H,rival,cam,clock)
 if(level===2){
  box(0,0,W,H,'#090826a8')
  for(let i=0;i<5;i++){
   const x=((i*101-cam*.3)%W+W)%W
   const beam=c.createLinearGradient(x,35,x,160)
   beam.addColorStop(0,'#b8a3ff00');beam.addColorStop(1,'#b8a3ff38')
   c.fillStyle=beam;c.beginPath();c.moveTo(x,32);c.lineTo(x-39,178);c.lineTo(x+44,178);c.fill()
  }
 }
 const camY=enemy.seen?Math.max(145-arenaFloor,64-p.y,0):Math.max(0,120-p.y)
 c.save();c.translate(-Math.round(cam),Math.round(camY))
 if(level===2){
  palace(arena+140,arenaFloor,rival)
 }else{
  const gate=arena+155
  box(gate,arenaFloor-91,144,91,'#30283c')
  box(gate+25,arenaFloor-66,94,66,ink)
  for(let x=gate+29;x<gate+117;x+=12)box(x,arenaFloor-66,3,66,'#8d7689')
  for(const x of [gate-19,gate+135]){
   box(x,arenaFloor-110,26,110,ink);box(x+3,arenaFloor-105,20,4,cast[rival][3])
   box(x+8,arenaFloor-81,10,15,'#ffbe52')
  }
 }
 for(let [x,y,w] of blocks){
  const rooftop=w>=74
  if(rooftop){
   const depth=Math.max(25,H-y+16)
   box(x,y,w,depth,'#292641');box(x+3,y+7,w-6,depth-7,'#38324f')
   for(let j=12;j<depth;j+=16)for(let i=8;i<w-9;i+=20){
    box(x+i,y+j,10,8,ink);box(x+i+2,y+j+2,6,4,level===2?'#bf8b54':'#7283aa')
   }
  }
  platform(x,y,w,rooftop?12:14,rival)
 }
 drawHazards()
 for(const {x,y} of flags){
  flag(x,y-48,7);box(x,y-22,1,22,ink)
  if(checkpoint>=x)box(x-3,y-52,7,4,cast[hero][3])
 }
 for(let v of votes)if(!v.got){
  let y=v.y+2*Math.sin(clock*4+v.x)
  box(v.x-4,y-5,9,11,ink);box(v.x-3,y-4,7,9,'#ffdc66');box(v.x-2,y,2,2,ink);box(v.x,y-2,2,3,ink)
 }
 drawPrizes()
 if(!healing.used)healthIcon(healing.x,healing.y,hero)
 for(const j of jetpacks)if(!j.used)jetpackIcon(j.x,j.y+Math.sin(clock*4)*2,true)
 for(const s of patrolShots){disc(s.x,s.y,4,'#ff485b');disc(s.x,s.y,2,cream)}
 for(const m of mobs)if(!m.dead){
  foe(m.x,m.y,m.kind,clock)
  if(m.variant)drawPatrolGear(m)
 }
 if(enemy.last)drawLast(enemy.last)
 if(enemy.hp>0&&enemy.shield>0){
  const expansion=enemy.hit>0?5*(1-enemy.hit/.28):5
  c.strokeStyle='#ffdf71';c.lineWidth=2;c.beginPath();c.arc(enemy.x,arenaFloor-24,25+expansion,0,Math.PI*2);c.stroke()
 }
 drawLevelBoss(enemy)
 for(const s of shots){
  disc(s.x,s.y,7,ink)
  if(s.lieutenant&&rival===1){disc(s.x,s.y,5,cream);disc(s.x-1,s.y-1,2,'#fff')}
  else rivalIcon(s.x,s.y,.77)
 }
 for(let f of particles)box(f.x,f.y,2,2,f.k)
 if(p.fuel>0){jetpackIcon(p.x-9*p.dir,p.y-14,p.jet);box(p.x-10,p.y-33,20,3,ink);box(p.x-9,p.y-32,18*p.fuel/1.35,1,'#83f7ff')}
 if(!(p.shield>0&&Math.floor(clock*12)%2))sprite(hero,p.x,p.y,1,!p.ground?1:Math.abs(p.vx)>5?Math.round(Math.sin(clock*18)):0,p.dir)
 c.restore()
 if(enemy.last){const warn=enemy.last.time<0;box(0,0,W,24,ink);c.fillStyle=warn?'#ffcf51':cream;c.font='bold 12px monospace';c.textAlign='center';c.fillText(L(...lastMoves[rival]),W/2,15,W-12);box(0,21,W*(warn?-enemy.last.time/warningTime:1-enemy.last.time/attackTime),3,cast[rival][3])}
 score.textContent=practicing?L('Essai ','Practice ')+points+'/3':'♥'.repeat(Math.max(0,p.hp))+' · '+points+' · ★ '+collected+'/4'
 area.textContent=practicing?'':level+'/2 · '+(enemy.seen
  ?(level===1?L(...lieutenantOf(rival).slice(0,2)):cast[rival][0])+' '+ '◆'.repeat(enemy.hp)
  :level===1?L('Vers le poste de garde','To the guard post'):L('Palais de nuit','Palace at night'))
 const progress=document.getElementById('progress')
 progress.max=2*levelLength
 progress.value=practicing?0:(level-1)*levelLength+(enemy.seen
  ?arena+W*(enemy.maxHp-enemy.hp)/enemy.maxHp:Math.min(p.x,arena))

}
let last=0,acc=0
function frame(now){
 if(active){
  acc+=Math.min(.06,(now-last)/1000)
  while(acc>=1/120&&active){tick(1/120);acc-=1/120}
  draw()
 }
 last=now;requestAnimationFrame(frame)
}
const gestures=!simulation&&touchControls(stage,false,['ArrowLeft','ArrowRight','Space'],code=>keys[code]=false,()=>active)
const training=!simulation&&practiceMenu(false,()=>start(true),()=>start())
if(!simulation){
 if(contenders){[hero,rival]=contenders;picking=true}
 soundSwitch(document.querySelector('#setup .startRow'));locale();
 if(contenders)change.textContent='Arcade'
 requestAnimationFrame(frame)}

