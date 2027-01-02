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
 frame.title='Panique à l’Élysée !';frame.src='../index.html?v=79&lang='+L('fr','en')+(new URLSearchParams(location.search).has('campaign')?'&campaign=1':'');document.body.append(frame)
}else document.querySelector('main').hidden=false

const rival=0
let hero=1,active=false,paused=false,keys={},p,enemy,blocks,votes,mobs,shots,checkpoint,checkpointY,cam,clock,points,particles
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
function translateGame(){
 if(simulation){language.hidden=true;return}
 resume.textContent=L('Reprendre','Resume')
 again.textContent=L('Rejouer','Restart')
 change.textContent=L('Changer de personnage','Change character')
 document.querySelector('[data-key=Space]').textContent=L('Saut ↑','Jump ↑')
 instructions.textContent=L('Q/D ou ← → pour avancer, Espace pour sauter, P pour la pause. Sautez sur les ennemis. Frappez par le haut, quand le bouclier disparaît.','Move with A/D or ← →. Jump with Space. P pauses. Stomp enemies. Strike from above when the rival’s shield is down.')
 instructions.dataset.rules=L('Sautez sur les ennemis. Frappez le boss par le haut sans bouclier.','Stomp enemies. Strike from above when the boss drops its shield.')
 const trapTip=L(' Les pièges rouges coûtent un cœur. Les trampolines vous propulsent. Niveau 2 : maintenez Saut contre un mur néon pour rebondir vers l’autre.',' Red traps cost a heart. Trampolines launch you upward. Level 2: hold Jump against a neon wall to bounce to the other side.')
 instructions.dataset.rules+=trapTip
 instructions.textContent+=trapTip
 gestures.update()
 stage.setAttribute('aria-label',L('Jeu de plateforme','Platform game'))
 document.querySelector('progress').setAttribute('aria-label',L('Progression','Campaign progress'))
 if(run.hidden)select()
 else{
  training.translate()
  draw()
  if(speech.open)speech.retranslate()
  if(finish.open)finish.retranslate()
 }
 if(contenders||window.arcadeDaily)change.textContent='Arcade'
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
 for(const good of [true,false,'spring']){
  const entry=document.createElement('div'),icon=document.createElement('canvas')
  const title=document.createElement('b'),action=document.createElement('span')
  title.textContent=good==='spring'?L('Trampoline','Trampoline'):good?L(...healthNames[hero]):L('Patrouilles variées','Varied patrols')
  action.textContent=good==='spring'?L('Atterrissez dessus pour rebondir très haut.','Land on it to bounce high.'):good?L('Ramassez pour +1 cœur (max. '+maxHearts+').','Walk over it for +1 heart (max '+maxHearts+').'):L('Évitez ou sautez dessus.','Avoid or stomp from above.')
  entry.append(icon,title,action);guide.append(entry)
  use(icon,32,28)
  if(good==='spring')springArt(3,23,26,0)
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
 speechLabel.textContent=boss&&level===2?L('Duel de la tour','Tower duel'):boss?L('Duel final','Final showdown'):L('Départ de la campagne','Campaign kickoff')
 lineText.innerHTML=id===1?L('« Ha ha ha ! Touche pas à mes pommes ! »','“Ha ha ha! Hands off my apples!”'):portraits[id]!=null?signature(portraits[id]):id===9?L('Rock • Le scrutin passe à fond.','Rock • Turn the polls up loud.'):L('Pop • Les urnes montent dans les aigus.','Pop • The polls hit a high note.')
 speechTip.textContent=L(...mascotNames[id])+' · '+(boss?L('Le boss est sur la terrasse supérieure. Utilisez les trampolines ! Quatre coups par le haut, sans bouclier.','The boss is on the upper terrace. Use the trampolines! Stomp four times with the shield down.'):L(powers[id],cast[id][1]))
 if(boss){
  lineText.textContent=L('« Je vous ai compris. Je vais maintenant passer en force. »','“I hear you. Now let me push this through.”')
  speechTip.textContent=L('Repérez le signal avant chaque ruée. Cinq sauts sur Macron. Après les deuxième et quatrième coups, esquivez ses attaques spéciales.','Watch for the cue before each dash. Stomp Macron five times. After hits two and four, dodge his special attacks.')
 }
 if(!boss)speechTip.textContent+=L(' · 8 trophées en hauteur. Grimpez jusqu’au palais !',' · Collect all eight trophies. Climb up to the palace!')
 proceed.textContent=boss?L('Affronter le boss ▶','Face the boss ▶'):L('En route ▶','Let’s go ▶')
 speech.showModal()
 proceed.focus()
}
function continueGame(){speech.close();keys={};active=true;last=performance.now()}
proceed.onclick=continueGame
speech.oncancel=e=>{e.preventDefault();continueGame()}

function select(){
 setCourseNight(false)
 setBossMusic(false)
 active=false;paused=false;finish.close();document.body.classList.remove('playing')
 training.mode(false);training.translate()
 setup.hidden=false;run.hidden=true
 question.textContent=window.arcadeDaily?L('Défi du jour','Daily challenge'):contenders?L('Finale · En route pour l’Élysée','Final · On the road to the Élysée'):L('Choisissez votre personnage','Choose your character')
 go.textContent=contenders?L('Jouer la finale ▶','Play final ▶'):L('Courir ▶','Start race ▶')
 choices.hidden=Boolean(contenders||window.arcadeDaily)
 choices.replaceChildren()
 cast.forEach(([name,power,,color],i)=>{
  if(i>=9)return // Retain reserved campaign slots without offering them in the arcade.
  let b=document.createElement('button')
  b.className='pick';b.innerHTML='<canvas></canvas><b>'+name+'</b><span>'+L(powers[i],power)+'</span>'
  b.style.setProperty('--accent',color)
  const img=new Image()
  img.src=portrait(i);img.alt=''
  b.prepend(img)
  b.onclick=()=>{
   hero=i
   select()
   choices.children[i]?.focus({preventScroll:true})
  }
  choices.append(b);use(b.querySelector('canvas'),48,36);box(0,0,48,36,'#13152c');disc(24,18,15,cast[i][4]);sprite(i,24,31,i===8?.8:1)
 })
 preview()
}
function preview(){
 Array.from(choices.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===hero))
 use(scene,400,90);world(400,90,hero,0,0);platform(0,79,400,11,hero)
 sprite(hero,87,79,3)
 drawMacronBoss(311,79,2.35,-1)
 detail.textContent=cast[hero][0]+' · '+(L(powers[hero],cast[hero][1])||L(...mascotNames[hero]))
}
go.onclick=()=>start()
if(simulation)language.hidden=true

// Each district has a clear landing, a patrol, a trap and a ferry.
// Bound the random offsets so even the shortest jump can reach the ferry.
const district=600,districtsPerLevel=2,arena=district*districtsPerLevel
const levelLength=arena+400
const courseLevels=4
const coursePrizes=courseLevels*districtsPerLevel
let level=1
const extraStages={
 3:{name:['Manifestation','Demonstration'],hint:['Franchissez les barricades et attendez une éclaircie dans la fumée.','Clear the barricades and watch for gaps in the smoke.'],color:'#ffb25c',
 decks:[[0,179,145],[171,151,120],[320,165,114],[460,132,127],[600,132,119],[745,101,103],[871,133,114],[1008,154,175]]},
 4:{name:['Cour de l’Élysée','Palace courtyard'],hint:['Les tremplins mènent à la cour. Macron a sorti ses lunettes pour l’occasion.','Take the springs into the courtyard. Macron has brought out his aviators for the occasion.'],color:'#ffe18d',
 decks:[[0,179,122],[145,157,100],[279,68,95],[406,100,80],[511,133,76],[600,133,117],[749,166,95],[880,74,99],[1010,103,83],[1115,135,76]]}
}
function buildExtraStage(stage){
 blocks=stage.decks.map(b=>b.slice())
 arenaEntry=arenaFloor=blocks.at(-1)[1]
 blocks.push([arena,arenaFloor,400])
 const mid=blocks.find(b=>b[0]===600)
 flags=[{x:25,y:floor},{x:620,y:mid[1]}]
 healing={x:650,y:mid[1],used:false}
 for(const [i,[x,y,w]] of blocks.entries()){
  if(x===arena)continue
  if(level===4&&(i===1||i===6))springs.push({x:x+w-36,y,w:30,power:375,kick:0})
  if(level===3&&[1,3,5,7].includes(i)||level===4&&[3,8].includes(i))
   traps.push({x:x+30,y,width:21,type:level===3?5:6,phase:i,speed:2.7})
  if(level===3&&[2,6].includes(i)||level===4&&[2,7].includes(i))
   mobs.push({a:x+10,b:x+w-10,x:x+w/2,y,deck:y,v:level===3?62:33,kind:i%9,variant:'hopper',nextShot:1.6})
  for(let j=16;j<w;j+=32)votes.push({x:x+j,y:y-18})
 }
 for(const i of level===3?[2,6]:[2,7]){
  const [x,y,w]=blocks[i];prizes.push({x:x+w/2,y:y-49})
 }
}
function stageBackdrop(width){
 const stage=extraStages[level]
 if(!stage)return
 box(0,0,width,H,'#12142d9c')
 for(let i=0;i<width/68+2;i++){
  const x=i*68-Math.floor(cam*.3)%68
  if(level===4){
   box(x,22,17,154,'#b5a28a');box(x+4,22,4,154,'#ded1b7');box(x-5,18,27,8,stage.color)
  }else{
   for(let j=0;j<6;j++)disc(x+j*11,166+5*Math.sin(clock*3+i+j),7,'#413457')
   box(x+12,97,2,67,cream);box(x,82,37,19,i%2?stage.color:'#ea627c')
  }
 }
 if(level===3){
  const x=arena+132-cam
  box(x,25,130,23,ink);box(x+2,27,126,19,'#605372')
  c.font='bold 9px monospace';c.textAlign='center';c.fillStyle=cream
  c.fillText(L('TOUT EST CALME','EVERYTHING IS CALM'),x+65,39,120)
 }
}
let ferries,traps,healing,springs=[],walls=[],patrolShots=[],arenaFloor=179,arenaEntry=179,flags=[]
// Hand-authored routes: two spring-powered climbs at dusk, then a true
// vertical shaft at night. Smaller ledges are one-way; neon walls are solid.
function buildRoute(){
 const random=window.arcadeDaily?.random??Math.random
 const roll=(min,max)=>min+Math.floor(random()*(max-min+1))
 prizes=[];blocks=[];mobs=[];traps=[];ferries=[];springs=[];walls=[];patrolShots=[]
 if(extraStages[level])return buildExtraStage(extraStages[level])
 const layouts=level===1?[
  [[0,179,116],[148,151,90],[263,61,90],[385,96,84],[495,130,90]],
  [[0,130,110],[139,160,94],[260,75,94],[381,42,80],[490,85,95]]
 ]:[
  [[0,179,116],[145,150,92],[262,62,96],[386,96,84],[497,131,88]],
  [[600,131,105],[737,159,60],[767,159,161],[892,-105,78],[1000,-136,82],[1110,-160,78]]
 ]
 arenaEntry=level===1?85:-160
 arenaFloor=level===1?arenaEntry:-250
 flags=[{x:25,y:floor},{x:625,y:layouts[1][0][1]}]
 const addPatrol=(x,y,w,n)=>{
  const variant=['scout','hopper','shooter','flyer','roller'][n%5]
  mobs.push({a:x+12,b:x+w-12,x:x+w*.5,y,deck:y,v:roll(34,56),kind:(rival+n+level)%9,variant,nextShot:1.5+roll(0,10)/10})
 }
 const addTrap=(x,y,type)=>traps.push({x,width:24,type,y,phase:random()*6.28,speed:roll(23,34)/10})
 const spring=(x,y,w=30,power=375)=>springs.push({x,y,w,power,kick:0})
 for(let n=0;n<2;n++){
  const base=n===1&&level===2?0:n*district,segments=layouts[n]
  for(const [x,y,w] of segments)blocks.push([base+x,y,w])
  if(level===2&&n===1){
   // Enter below the left wall, then alternate between the inner faces.
   // A small platform at the mouth of the shaft is a safe respawn.
   walls.push({x:803,w:12,top:-115,bottom:129},{x:878,w:14,top:-105,bottom:159})
   flags.push({x:835,y:159},{x:934,y:-105})
   prizes.push({x:847,y:13})
   addPatrol(600,131,105,3);addTrap(1030,-136,6)
   addTrap(680,131,4)
   addPatrol(1110,-160,78,4)
   continue
  }
  const [sx,sy,sw]=segments[1]
  spring(base+sx+sw-36,sy)
  const [rx,ry,rw]=segments[2]
  prizes.push({x:base+rx+28,y:ry-52})
  addPatrol(base+segments[0][0]+40,segments[0][1],segments[0][2]-40,n+level-1)
  addPatrol(base+segments[3][0],segments[3][1],segments[3][2],n+level+2)
  addTrap(base+segments[4][0]+34,segments[4][1],level===1?(n?5:0):3)
  if(level===1)addTrap(base+rx+rw-30,ry,n?2:1)
  // Optional trophy lookout, within a normal jump of the spring landing.
  blocks.push([base+rx+8,ry-37,41])
  // An elevator moves between levels without blocking the main route.
  const x=base+segments[3][0]-36,y=segments[3][1]-24
  ferries.push({x,mid:x,y,baseY:y,vertical:23,w:38,edge:x-7,right:x+45,range:7,phase:random()*6.28,speed:1.4})
 }
 if(level===2){
  blocks.push([arena,arenaEntry,400],[arena+89,arenaFloor,288])
  spring(arena+40,arenaEntry,36,380);spring(arena+361,arenaEntry,33,380)
  // Checkpoint on the approach; the upper deck itself is where the boss lives.
 }else blocks.push([arena,arenaFloor,400])
 healing={x:district+58,y:layouts[1][0][1],used:false}
 votes=blocks.flatMap(([x,y,w])=>Array.from({length:Math.floor(w/32)},(_,i)=>({x:x+16+i*32,y:y-17})))
 votes=votes.filter(v=>Math.abs(v.x-healing.x)>20||Math.abs(v.y-(healing.y-17))>16)
 votes=votes.filter(v=>!prizes.some(item=>Math.abs(item.x-v.x)<20&&Math.abs(item.y-v.y)<20)&&!springs.some(item=>v.x>item.x-6&&v.x<item.x+item.w+6&&Math.abs(item.y-v.y)<25))
 if(level===2)for(let y=135;y>-90;y-=34)votes.push({x:846,y})
 for(const t of traps)for(const v of votes)if(Math.abs(v.y-(t.y-17))<8&&v.x>t.x-21&&v.x<t.x+t.width+21)v.y-=31
 votes=votes.filter(v=>!blocks.some(([x,y,w])=>v.x>x-6&&v.x<x+w+6&&v.y>y-7&&v.y<y+20)&&!walls.some(w=>v.x>w.x-5&&v.x<w.x+w.w+5&&v.y>w.top&&v.y<w.bottom))
}
function springArt(x,y,w,kick=0){
 const h=Math.round(10-5*Math.min(1,kick/.09))
 box(x-1,y-3,w+2,4,ink);box(x,y-2,w,2,'#4fc6e6')
 for(let i=4;i<w-3;i+=8){
  box(x+i,y-h+1,3,h-2,'#8092b7')
  for(let j=2;j<h-1;j+=3)box(x+i-2+(j%2)*2,y-j,6,1,'#d4f7ff')
 }
 box(x-1,y-h-2,w+2,4,ink);box(x,y-h-2,w,2,'#b2ff66');box(x+2,y-h,w-4,2,'#46e69e')
}
function drawWalls(){
 for(const w of walls){
  box(w.x,w.top,w.w,w.bottom-w.top,'#222947')
  box(w.x+2,w.top+2,w.w-4,w.bottom-w.top-4,'#353b62')
  for(let y=w.top+4;y<w.bottom-4;y+=16){
   box(w.x+1,y,w.w-2,2,'#56e1f4')
   box(w.x+3,y+3,w.w-6,5,'#20273e')
  }
  box(w.x,w.top,2,w.bottom-w.top,'#8dffe9');box(w.x+w.w-2,w.top,2,w.bottom-w.top,'#8dffe9')
 }
}
function neonArrow(x,y,angle,label){
 c.save();c.translate(x,y);c.rotate(angle)
 const glow='#5affd9'
 c.shadowColor=glow;c.shadowBlur=7
 c.strokeStyle='#162d47';c.lineWidth=8;c.lineJoin='round';c.lineCap='round'
 c.beginPath();c.moveTo(0,12);c.lineTo(0,-13);c.moveTo(-8,-5);c.lineTo(0,-13);c.lineTo(8,-5);c.stroke()
 c.strokeStyle=glow;c.lineWidth=3;c.stroke();c.shadowBlur=0
 c.restore()
 if(label){c.save();c.font='bold 8px monospace';c.textAlign='center';box(x-42,y-27,84,11,'#172d47');c.fillStyle=glow;c.fillText(label,x,y-19,81);c.restore()}
}
function routeHint(){
 // Show only the next decision point, and only while it is relevant.
 if(level===2&&p.x>=700&&p.x<815&&p.y>130){neonArrow(786,112,Math.PI/2,L('VERS LES MURS','TO THE WALLS'));return}
 if(level===2&&p.x>=815&&p.x<=885&&p.y>-116){neonArrow(846,p.y-43,0,L('MAINTENEZ SAUT','HOLD JUMP'));return}
 if(level===2&&enemy.seen&&p.y>arenaFloor+22){
  const x=p.x>arena+245?arena+377:arena+58
  neonArrow(x,arenaEntry-38,0,L('BOSS EN HAUT','BOSS ABOVE'));return
 }
 const spring=springs.find(s=>s.x-p.x>-12&&s.x-p.x<96&&p.y>s.y-42&&p.x<arena)
 if(spring)neonArrow(spring.x+spring.w/2,spring.y-31,Math.PI,L('TRAMPOLINE','TRAMPOLINE'))
}
function trapHeight(t){
 const wave=Math.sin(clock*t.speed+t.phase)
 if(t.type===5)return 24
 if(t.type===6)return wave>.1?35:0
 if(t.type===3)return wave>.18?23:0
 if(t.type===4)return wave>.35?27:0
 return t.type===0?13:t.type===1?Math.round(32*Math.max(0,wave)):wave>0?24:0
}
function drawHazards(pad=0){
 for(const f of ferries){
  if(f.right<cam-pad||f.edge>cam+W+pad)continue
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
let camY=0
// Each guard gives a visible cue and an opening after attacking.
const guards=[
 null,
 ['Le Drone de communication','The Press Office Drone','« Merci de rester dans le cadre. » Le drone monte et descend. Passez sous lui, puis sautez quand il redescend.','“Please stay in frame.” Slip beneath the drone and jump as it dips.','#70e5ff'],
 ['Le Paratonnerre','The Lightning Rod','« Ici, la seule ascension autorisée est verticale. » Quittez le repère au sol avant qu’il change de perchoir.','“The only way up is vertical.” Step off the marker before it changes pylons.','#ad8bff'],
 ['Brigade de la sérénité','The Calm and Order Unit','« Circulez, tout est parfaitement calme. » Le policier recule à votre approche. Sautez au-dessus du projectile du LBD quand il lève son arme.','“Move along. Everything is perfectly calm.” The officer backs away when you approach. Jump the LBD shot when you see the warning.','#ffb35d']
]
function guardTitle(){
 return level===courseLevels?cast[rival][0]:L(...guards[level].slice(0,2))
}
function briefGuard(){
 setBossMusic(true)
 speech.retranslate=briefGuard
 gestures.reset();active=false;keys={};p.buffer=0
 speaker.hidden=guide.hidden=true
 speakerName.textContent=guardTitle()
 speechLabel.textContent=L('Boss du niveau ','Stage boss ')+level
 lineText.textContent=L(...guards[level].slice(2,4))
 speechTip.textContent=L(`${enemy.maxHp} sauts sur la cible, bouclier baissé.`,`Stomp ${enemy.maxHp} times while the shield is down.`)
 proceed.textContent=L('Au combat ▶','Fight ▶')
 speech.showModal();proceed.focus()
}
const bossIntervals=[0,2.2,2.4,2,1.9]
function updateCourseBoss(e,dt){
 e.age+=dt
 e.timer-=dt
 const aim=Math.sign(p.x-e.x)||e.dir
 let altitude=arenaFloor
 if(e.dash>0){
  e.dash-=dt
  e.v=e.dir*(e.hp<=2?212:175)
 }else if(e.timer>.52){
  e.dir=aim
  if(level===1){
   e.v=68*Math.cos(e.age*2.2)
   altitude-=11+10*Math.sin(e.age*3.6)
  }else if(level===2)e.v=0
  else if(level===3){
   const gap=Math.abs(p.x-e.x)
   e.v=gap<92?-aim*64:gap>142?aim*40:0
  }else e.v=e.timer>1.3?0:aim*39
 }else{
  if(e.aim===null){
   e.aim=aim
   e.mark=level===2?Math.max(arena+100,Math.min(arena+350,p.x)):null
  }
  e.dir=e.aim
  e.v=0
 }
 e.y+=Math.max(-54*dt,Math.min(54*dt,altitude-e.y))
 e.x=Math.max(arena+90,Math.min(arena+360,e.x+e.v*dt))
 if(e.timer>0)return
 if(level===1)shots.push({x:e.x,y:e.y-18,v:e.dir*94,vy:35,guard:1})
 if(level===2){
  const perches=[arena+115,arena+225,arena+335]
  e.x=perches.reduce((best,x)=>Math.abs(x-p.x)>Math.abs(best-p.x)?x:best)
  shots.push({x:e.mark??p.x,y:arenaFloor-126,v:0,vy:145,guard:2})
 }
 if(level===3)shots.push({x:e.x+e.dir*15,y:arenaFloor-15,v:e.dir*146,vy:0,guard:3})
 if(level===4)e.dash=.46
 e.timer=bossIntervals[level]-(level===4&&e.hp<=2?.25:0)
 e.aim=e.mark=null
}
function drawGuard(dir){
 const color=guards[level][4]
 if(level===1){
  box(-20,-33,40,7,ink);box(-18,-32,12,3,color);box(6,-32,12,3,color)
  box(-14,-31,28,18,ink);box(-11,-29,22,13,'#526d92')
  disc(0,-22,6,ink);disc(0,-22,3,color)
  box(-8,-13,16,8,ink);box(-5,-11,10,4,cream)
  return
 }
 if(level===3){
  c.scale(dir,1)
  box(-11,-10,8,10,ink);box(3,-10,8,10,ink)
  box(-13,-29,25,21,ink);box(-10,-27,20,17,'#344360')
  box(-10,-41,20,15,ink);box(-8,-40,16,13,'#556586')
  box(-4,-35,14,6,'#7cc9ec');box(-3,-34,10,2,'#b4e3f6')
  box(-9,-26,7,3,'#e9f2ff');box(-3,-20,8,4,'#989fc0')
  box(6,-21,18,8,ink);box(7,-20,12,5,'#46516c');box(19,-20,5,5,'#ff995c')
  return
 }
 box(-17,-38,34,38,ink);box(-14,-35,28,31,color)
 box(-3,-49,6,15,cream)
 for(let i=0;i<12;i++)box(2-i%6*2,-33+2*i,7,3,ink)
}
function drawMacronBoss(x,y,scale,dir){
 c.save();c.translate(x,y);c.scale(dir*scale,scale)
 box(-7,-9,5,9,ink);box(2,-9,5,9,ink)
 box(-10,-24,21,17,ink);box(-8,-23,17,15,'#18284d')
 box(-6,-22,12,11,'#f2f6fb');box(-3,-21,5,12,'#294779');box(-1,-18,2,1,'#8fb9ee')
 box(-8,-23,5,12,'#233b65');box(4,-23,5,12,'#233b65')
 box(5,-19,2,2,'#e84d54');box(7,-19,1,2,'#ebc76d')
 box(-9,-42,18,20,ink);box(-8,-40,16,17,'#e2aa81')
 box(-8,-41,16,6,'#322d36');box(-6,-43,12,3,'#423943');box(-8,-37,2,7,'#322d36')
 box(-9,-35,18,2,'#c6d7e6')
 for(const left of [-8,1]){
  box(left,-35,7,5,'#182d51');box(left+1,-34,5,4,'#3875bd')
  box(left+1,-32,5,2,'#5fa9f1');box(left+1,-33,2,1,'#b6ddff')
 }
 box(-1,-34,2,2,'#c6d7e6');box(-2,-26,5,1,'#8e5949')
 c.restore()
}
function makeLevelBoss(){
 const hp=level===1?3:level===courseLevels?5:4
 const height=level===courseLevels?52:40
 return {x:arena+260,y:arenaFloor,height,hp,maxHp:hp,hit:0,seen:false,shield:0,timer:1.65,v:0,age:0,dir:-1,dash:0,aim:null,mark:null}
}
function showLevelBriefing(){
 const [title,copy,cta]=extraStages[level]?[L(...extraStages[level].name),L(...extraStages[level].hint),L('Continuer ▶','Continue ▶')]:level===1?[
  L('Les toits de Paris','The rooftops of Paris'),
  L('Sautez de toit en toit et méfiez-vous du service de communication.', 'Cross the rooftops and watch out for the press office.'),
  L('Sur les toits ▶','Onto the roofs ▶')
 ]:[
  L('Le palais de nuit','The palace at night'),
  L('Un cœur de plus. Dans la tour, maintenez Saut pour rebondir de mur en mur. Le boss attend tout en haut !','One heart back. In the tower, hold Jump to bounce from wall to wall. The boss awaits at the top!'),
  L('Entrer dans la nuit ▶','Enter the night ▶')
 ]
 speech.retranslate=showLevelBriefing
 gestures.reset();active=false;keys={};p.buffer=0
 speechLabel.textContent=L('Niveau ','Level ')+level+' / '+courseLevels
 speaker.hidden=true
 guide.hidden=true
 speakerName.textContent=title
 lineText.textContent=copy
 speechTip.textContent=''
 proceed.textContent=cta
 speech.showModal()
 proceed.focus()
}
function advanceCourse(){
 level++
 setBossMusic(false)
 setCourseNight(level===2||level===courseLevels)
 points+=10
 cam=camY=clock=0;checkpoint=25;checkpointY=floor;shots=[];particles=[]
 Object.assign(p,{x:25,y:floor,vx:0,vy:0,ground:true,grace:.09,extra:1,wall:0,wallLock:0,shield:0,ride:null,hp:Math.min(maxHearts,p.hp+1)})
 buildRoute()
 enemy=makeLevelBoss()
 showLevelBriefing()
 draw()
}
function start(train=false){
 if(window.arcadeDaily&&!train){
  window.arcadeDaily.reset()
  ;[hero]=window.arcadeDaily.course
 }
 level=1;runTime=collected=0;prizes=[]
 setCourseNight(false)
 setBossMusic(false)
 gestures.reset()
 training.mode(train)
 finish.close();setup.hidden=true;run.hidden=false;document.body.classList.add('playing')
 stage.style.borderColor=cast[hero][3]
 score.style.color=cast[hero][3]
 face.src=portrait(hero);face.alt=cast[hero][0];use(stage,W,H);cam=camY=clock=points=0;keys={};shots=[];particles=[]
 checkpoint=25;checkpointY=floor
 p={x:25,y:floor,vx:0,vy:0,hp:hero===1?4:3,dir:1,shield:0,ground:true,extra:1,wall:0,wallLock:0,grace:.1,buffer:0}
 if(train){
  blocks=[[0,floor,W],[98,139,68],[199,104,66],[310,139,65]]
  votes=blocks.slice(1).map(([x,y,w])=>({x:x+w/2,y:y-17}))
  mobs=[];traps=[];ferries=[];springs=[{x:120,y:139,w:24,power:375,kick:0}];walls=[];patrolShots=[];flags=[];arenaEntry=arenaFloor=floor;healing={used:true}
 }else buildRoute()
 enemy=makeLevelBoss()
 active=true;paused=false;window.scrollTo(0,0);draw();if(!train)speak(hero,false)
}
function end(label){
 if(label!=='Paused'){setBossMusic(false);setCourseNight(false)}
 gestures.reset();paused=label==='Paused';active=false;keys={};p.buffer=0
 finish.retranslate=()=>showScore(label)
 showScore(label)
 if(!practicing&&!paused&&p.hp>0){window.arcadeAward?.('palace');victoryTone()}
 finish.showModal()
}
function showScore(label){
 if(window.arcadeDaily&&!paused&&!practicing)window.arcadeDaily.result(finish,p.hp>0,level+'/'+courseLevels+' · '+collected+'/'+coursePrizes+' ★')
 outcome.textContent=cast[hero][0]+' vs '+cast[rival][0]
 headline.textContent=L(paused?'Pause':p.hp<=0?'Fin de campagne':'À vous l’Élysée !',label);resume.hidden=!paused
 const key='best-course-four-'+(originalIds[hero]??hero)
 let best=points
 if(!practicing)try{best=Math.max(points,Number(localStorage[key])||0);localStorage[key]=best}catch{}
 summary.textContent=practicing?instructions.textContent:points+L(' bulletins · Record ',' ballots · Best ')+best+' · ★ '+collected+'/'+coursePrizes+timeRecord()
 if(paused)finish.querySelector('.podium')?.setAttribute('hidden','')
 else podium(finish,p.hp>0?hero:rival,p.hp>0?rival:hero,rival)
 if(contenders&&!paused)headline.textContent=cast[p.hp>0?hero:rival][0]+L(' gagne la présidentielle !',' wins the presidency!')
}
resume.onclick=()=>{finish.close();paused=false;active=true;keys={}}
again.onclick=()=>start(practicing);change.onclick=()=>contenders?location.assign('./'):select()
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
 beep(fall?175:255,.2)
 if(--p.hp<=0){end('Campaign over');return}
 p.shield=hero===4?2.1:1.08;p.vy=-125;p.vx=-p.dir*115
 if(fall){
  burst(p.x,p.y,'#ff3459')
  p.x=checkpoint;p.y=checkpointY;p.wall=p.wallLock=0;p.vx=p.vy=0;p.ride=null;p.ground=true;p.grace=ledgeGraceTime;p.extra=1
  camY=courseCameraTarget(0)
  p.buffer=0;keys={};shots=[]
 }
}
// A single last stand on the third stomp. Local coordinates start at the palace gate.
const lastMoves=[
 ['En même temps · Sautez au croisement','Both ways · Jump at the crossing'],
 ['Dissolution express · Quittez les zones signalées','Snap dissolution · Leave the marked lanes']
]
const warningTime=1.45,attackTime=2.2
function lastStand(e){
 shots=[]
 e.last={time:-warningTime,pattern:Number(e.hp===1),target:Math.max(48,Math.min(352,p.x-arena))}
 e.shield=warningTime+attackTime+.35
 e.timer=e.shield+1.65
}
// Collision boxes and artwork use the same positions, including during pause.
function hazards({time:t,target:x,pattern}){
 const hits=[]
 const add=(type,x,y,w,h)=>hits.push({type,x,y,w,h})
 const sky=arenaFloor-150
 const mark=(x,w)=>add('mark',x,sky,w,arenaFloor-sky)
 const u=Math.max(0,t)/attackTime
 if(pattern===0){
  for(const direction of [-1,1])add('laser',200+direction*(195-390*u)-9,arenaFloor-17,18,13)
 }else{
  for(const offset of [-112,0,112]){
   const lane=x+offset-18
   if(t<0||t%0.85<0.32)mark(lane,36)
   else add('bolt',lane,sky,36,arenaFloor-sky)
  }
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
   if(!good){box(a+w/2-2,y+15,4,12,cream);box(a+w/2-2,y+30,4,4,cream)}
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
 if(level<courseLevels)advanceCourse()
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
 const jumpHeld=gestures.jumpHeld()||keys.Space||keys.KeyZ||keys.KeyW||keys.ArrowUp
 // A short input lock preserves the push away from the wall even when a
 // thumb is still resting on the previous direction. Afterwards steer freely.
 p.wallLock=Math.max(0,(p.wallLock||0)-dt)
 if(!p.wallLock){
  if(dx)p.dir=dx
  p.vx+=(dx*(hero===3||hero===9?152:123)-p.vx)*Math.min(1,dt*(hero===7?52:19))
 }
 p.shield-=dt;p.grace-=dt;p.buffer=Math.max(0,p.buffer-dt)
 const canGroundJump=p.ground||p.grace>0
 const canDoubleJump=hero===0&&p.extra>0
 const heldDoubleJump=jumpHeld&&canDoubleJump&&!p.ground&&p.grace<=0&&p.vy>=0
 if(p.wall&&!p.ground&&!p.wallLock&&(jumpHeld||p.buffer>0)){
  p.dir=-p.wall;p.vx=p.dir*225;p.vy=-330;p.wall=0;p.wallLock=.32;p.extra=1
  p.buffer=p.grace=0;beep(780,.09);burst(p.x,p.y-12,'#71ffe1')
 }else if((jumpHeld&&p.ground)||heldDoubleJump||(p.buffer>0&&(canGroundJump||canDoubleJump))){
  if(!canGroundJump)p.extra--
  beep(640,.11);p.buffer=p.grace=0;p.vy=hero===6||hero===10?-285:-249;p.ground=false
  burst(p.x,p.y,cast[hero][3])
 }
 const oldX=p.x,prev=p.y,wasGrounded=p.ground
 p.x=Math.max(7,Math.min(practicing?W-8:levelLength-10,p.x+p.vx*dt))
 p.vy+=510*dt
 if(hero===2&&jumpHeld)p.vy=Math.min(67,p.vy)
 p.y+=p.vy*dt;p.ground=false;p.wall=0
 // Side collisions use the same wall rectangles as the renderer. Feet can
 // clear the top, and the entry gap below the left wall remains open.
 for(const w of walls){
  if(p.y<=w.top||p.y-24>=w.bottom)continue
  if(prev-24>=w.bottom&&p.y-24<w.bottom&&p.x>w.x-5&&p.x<w.x+w.w+5){p.y=w.bottom+24;p.vy=Math.max(0,p.vy);continue}
  const left=w.x-6,right=w.x+w.w+6
  if(oldX<=left+.01&&p.x>=left){p.x=left;p.vx=0;p.wall=1}
  else if(oldX>=right-.01&&p.x<=right){p.x=right;p.vx=0;p.wall=-1}
  if(p.wall&&p.vy>66)p.vy=66
 }
 for(const [x,y,w] of blocks){
  if(!(p.x>x-4&&p.x<x+w+4&&prev<=y&&p.y>=y))continue
  p.y=y;p.vy=0;p.ground=true;p.grace=ledgeGraceTime;p.extra=1
 }
 for(const w of walls)if(p.x>w.x-4&&p.x<w.x+w.w+4&&prev<=w.top&&p.y>=w.top){
  p.y=w.top;p.vy=0;p.ground=true;p.grace=ledgeGraceTime;p.extra=1
 }
 for(const f of ferries)if(p.x>f.x-4&&p.x<f.x+f.w+4&&prev<=f.y&&p.y>=f.y){
  p.y=f.y;p.vy=0;p.ground=true;p.grace=ledgeGraceTime;p.extra=1;p.ride=f
 }
 for(const s of springs){
  s.kick=Math.max(0,s.kick-dt)
  const onSpring=p.x>=s.x-3&&p.x<=s.x+s.w+3
  if(onSpring&&((p.ground&&Math.abs(p.y-s.y)<.5)||(prev<=s.y-10&&p.y>=s.y-10&&p.vy>=0))){
   p.y=s.y-10
   p.vy=-s.power;p.ground=false;p.grace=0;p.buffer=0;p.extra=1;p.ride=null;s.kick=.15
   beep(920,.12);burst(p.x,s.y-8,'#71ffe1')
  }
 }
 if(p.ground){
  if(!wasGrounded){
   for(const vx of [-48,-24,12,32,52]){
    particles.push({x:p.x+vx/16,y:p.y-2,k:'#ded3b0',vx,vy:-24-Math.abs(vx)/3,life:.16})
   }
  }
  for(const f of flags)if(f.x>checkpoint&&p.x>=f.x-15&&p.x<=f.x+40&&p.y===f.y){checkpoint=f.x;checkpointY=f.y}
 }
 const hit=traps.some(t=>{
  const h=trapHeight(t)
  return h>0&&p.x>t.x-3&&p.x<t.x+t.width+3&&p.y>t.y-h&&p.y<t.y+12
 })
 const nearby=blocks.filter(([x,y,w])=>p.x>x-90&&p.x<x+w+90)
 const fallLimit=level===2&&nearby.length?Math.max(...nearby.map(b=>b[1]))+108:H+8
 if(hit||p.y>fallLimit)hurt(true)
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
  const stomping=p.vy>0&&prev<=m.y-8
  if(Math.abs(m.x-p.x)<(stomping?17:12)&&p.y>m.y-14&&p.y<m.y+19){
   if(stomping){beep(420,.13);m.dead=true;p.vy=-193;burst(m.x,m.y,cream)}
   else hurt()
  }
 }
 if(!active)return
 let e=enemy

 if(!e.seen&&p.x>=arena&&p.ground&&(p.y===arenaEntry||p.y===arenaFloor)){
  checkpoint=arena+25;checkpointY=arenaEntry;patrolShots=[];
  e.seen=true;cam=arena
  if(level<courseLevels)briefGuard()
  else speak(rival,true)
  return
 }
 if(e.seen){
  p.x=Math.max(p.x,arena);cam=arena
  e.shield-=dt
  if(e.last){
   updateLast(e,dt)
   if(!active)return
  }else updateCourseBoss(e,dt)
  const stomp=p.vy>0&&prev<=e.y-e.height+10
  if(!e.last&&e.shield<=0&&Math.abs(e.x-p.x)<(stomp?26:19)&&p.y>=e.y-e.height&&p.y<=e.y+10){
   if(stomp){
    p.vy=-220;e.shield=1.04
    e.v=(e.x<arena+230?1:-1)*(90+10*(4-e.hp))
    e.timer=bossIntervals[level]
    e.aim=e.mark=null;e.dash=0
    burst(e.x,e.y-40,cast[rival][3])
    beep(e.hp===1?1320:320,.22)
    e.hp--
    e.hit=e.hp===0?.42:.28
    if(level===courseLevels&&[3,1].includes(e.hp))lastStand(e)
    if(e.hp===0){shots=[];return}
   }else hurt()
  }
 }
 shots=shots.filter(s=>s.x>arena-80&&s.x<levelLength&&s.y<arenaFloor+12)
 for(let s of shots){
  s.x+=s.v*dt;s.y+=s.vy*dt
  if(Math.abs(p.x-s.x)<9&&Math.abs(p.y-11-s.y)<13)hurt()
  if(!active)return
 }
 patrolShots=patrolShots.filter(s=>(s.life-=dt)>0)
 for(const s of patrolShots){s.x+=s.v*dt;if(Math.abs(s.x-p.x)<9&&Math.abs(s.y-p.y+10)<10){s.life=0;hurt()}}
 particles=particles.filter(f=>(f.life-=dt)>0)
 for(let f of particles){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=240*dt}
 updateCourseCamera(dt)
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
 c.translate(e.x-Math.sign(e.v)*5*motion,e.y-13*Math.sin(motion*Math.PI))
 c.rotate(motion*.19)
 c.scale(1+motion*.18,1-motion*.16)
 if(e.hp===0)c.globalAlpha=.15+.85*impact
 else if(e.last&&!impact)c.globalAlpha=.45
 if(impact>.66&&!reduced)c.filter='brightness(1.65)'
 if(level===courseLevels)drawMacronBoss(0,0,1.25,e.dir)
 else drawGuard(e.dir)
 c.restore()
 if(impact>0){
  const y=e.y-40-(1-impact)*17
  for(let i=0;i<6;i++){
   const angle=i*Math.PI/3,radius=12+(1-impact)*16
   box(e.x+Math.cos(angle)*radius,y+Math.sin(angle)*radius,3,3,'#ffe49a')
  }
  c.save();c.font='bold 11px monospace';c.textAlign='center';c.fillStyle=cream
  c.fillText('-1',e.x,y-8);c.restore()
 }else if(e.hp&&e.aim!==null){
  box(e.x-1,e.y-e.height-13,3,8,'#ffcc54')
  box(e.x-1,e.y-e.height-3,3,3,cream)
  if(e.mark!==null)box(e.mark-9,arenaFloor-3,18,3,'#ffcc54')
 }
}
function courseCameraTarget(current){
 // Let short hops play out inside the view before following them upward.
 const follow=Math.max(-12,80-p.y,Math.min(current,150-p.y))
 let offset=follow
 for(const [x,y,w] of blocks){
  const ahead=x-p.x,behind=p.x-(x+w)
  const drop=y-p.y
  const weight=Math.max(0,Math.min(1,(190-ahead)/70,(35-behind)/27,(205-drop)/40))
  const landingOffset=Math.max(40-p.y,H-24-y)
  offset=Math.min(offset,follow-Math.max(0,follow-landingOffset)*weight)
 }
 return offset
}
function updateCourseCamera(dt){
 const target=courseCameraTarget(camY)
 camY=Math.max(32-p.y,camY+(target-camY)*(1-Math.exp(-9*dt)))
}
function surfaceBelowRunner(){
 let surface=Infinity
 function consider(x,y,w){
  if(p.x>=x&&p.x<=x+w&&y>p.y&&y<surface)surface=y
 }
 for(const [x,y,w] of blocks)consider(x,y,w)
 for(const f of ferries)consider(f.x,f.y,f.w)
 for(const w of walls)consider(w.x,w.top,w.w)
 return surface
}
// Keep physics and the boss arena at 400 units. Extend the scenery on both sides.
let viewWidth=W
function courseWidth(width,height){
 return height>0?Math.max(W,Math.min(1024,Math.round(H*width/height))):W
}
function draw(){
 const pad=Math.floor((viewWidth-W)/2)
 if(stage.width!==viewWidth)use(stage,viewWidth,H)
 world(viewWidth,H,rival,cam,clock)
 stageBackdrop(viewWidth)
 if(level===2){
  box(0,0,viewWidth,H,'#090826a8')
  for(let i=0;i<5;i++){
   const x=((i*101-cam*.3)%viewWidth+viewWidth)%viewWidth
   const beam=c.createLinearGradient(x,35,x,160)
   beam.addColorStop(0,'#b8a3ff00');beam.addColorStop(1,'#b8a3ff38')
   c.fillStyle=beam;c.beginPath();c.moveTo(x,32);c.lineTo(x-39,178);c.lineTo(x+44,178);c.fill()
  }
 }
 c.save();c.translate(pad-Math.round(cam),Math.round(camY))
 if(level===2||level===courseLevels){
  palace(arena+140,arenaFloor,rival)
 }else{
  const gate=arena+(level>=3?30:155)
  box(gate,arenaFloor-91,144,91,'#30283c')
  box(gate+25,arenaFloor-66,94,66,ink)
  for(let x=gate+29;x<gate+117;x+=12)box(x,arenaFloor-66,3,66,'#8d7689')
  for(const x of [gate-19,gate+135]){
   box(x,arenaFloor-110,26,110,ink);box(x+3,arenaFloor-105,20,4,cast[rival][3])
   box(x+8,arenaFloor-81,10,15,'#ffbe52')
  }
 }
 for(const block of blocks){
  const [x,y,w]=block
  if(block.drop&&clock>=block.drop)continue
  if(extraStages[level]){
   const tint=extraStages[level].color
   box(x,y,w,15,ink);box(x,y,w,4,tint);box(x+3,y+6,w-6,6,'#53435a')
  if(level===3)for(let k=3;k<w-6;k+=15)box(x+k,y+5,6,8,'#ffce69')
   continue
  }
  const rooftop=w>=74
  if(rooftop){
   const depth=y===arenaFloor&&level===2?14:Math.min(76,Math.max(25,H-y+16))
   box(x,y,w,depth,'#292641');box(x+3,y+7,w-6,depth-7,'#38324f')
   for(let j=12;j<depth;j+=16)for(let i=8;i<w-9;i+=20){
    box(x+i,y+j,10,8,ink);box(x+i+2,y+j+2,6,4,level===2?'#bf8b54':'#7283aa')
   }
  }
  platform(x,y,w,rooftop?12:14,rival)
 }
 drawHazards(pad)
 drawWalls()
 for(const s of springs)springArt(s.x,s.y,s.w,s.kick)
 routeHint()
 for(const {x,y} of flags){
  flag(x,y-48,7);box(x,y-22,1,22,ink)
  if(checkpoint>=x)box(x-3,y-52,7,4,cast[hero][3])
 }
 for(let v of votes)if(!v.got){
  let y=v.y+2*Math.sin(clock*4+v.x)
  box(v.x-4,y-5,9,11,ink);box(v.x-3,y-4,7,9,'#ffdc66');box(v.x-2,y,2,2,ink);box(v.x,y-2,2,3,ink)
 }
 drawPrizes()
 if(level===3)for(let j=0;j<14;j++)disc(185+(j%2)*584+Math.sin(clock+j)*32,145-(clock*23+j*14)%98,15,'#d9cfff45')
 if(!healing.used)healthIcon(healing.x,healing.y,hero)
 for(const s of patrolShots){if(level===4){box(s.x-6,s.y-4,12,8,cream);box(s.x-4,s.y-2,8,2,ink);continue}disc(s.x,s.y,4,'#ff485b');disc(s.x,s.y,2,cream)}
 for(const m of mobs)if(!m.dead){
  foe(m.x,m.y,m.kind,clock)
  if(m.variant)drawPatrolGear(m)
 }
 if(enemy.last)drawLast(enemy.last)
 if(enemy.hp>0&&enemy.shield>0){
  const expansion=enemy.hit>0?5*(1-enemy.hit/.28):5
  c.strokeStyle='#ffdf71';c.lineWidth=2;c.beginPath();c.arc(enemy.x,enemy.y-24,25+expansion,0,Math.PI*2);c.stroke()
 }
 drawLevelBoss(enemy)
 for(const s of shots){
  disc(s.x,s.y,7,ink)
  if(s.guard>1){box(s.x-5,s.y-4,10,8,guards[s.guard][4]);box(s.x-3,s.y-2,6,2,ink)}
  else if(s.guard===3){disc(s.x,s.y,5,'#ffb35d');disc(s.x,s.y,2,ink)}
  else rivalIcon(s.x,s.y,.77)
 }
 for(let f of particles)box(f.x,f.y,2,2,f.k)
 if(!p.ground){
  // A shadow shows what is directly below the runner as they steer in air.
  const surface=surfaceBelowRunner()
  if(surface+camY<H&&surface-p.y>6){
   box(p.x-7,surface-2,14,4,ink)
   box(p.x-5,surface-1,10,2,'#fff4b8')
  }
 }
 if(!(p.shield>0&&Math.floor(clock*12)%2))sprite(hero,p.x,p.y,1,!p.ground?1:Math.abs(p.vx)>5?Math.round(Math.sin(clock*18)):0,p.dir)
 c.restore()
 c.save();c.translate(pad,0)
 if(enemy.last){const warn=enemy.last.time<0;box(0,0,W,24,ink);c.fillStyle=warn?'#ffcf51':cream;c.font='bold 12px monospace';c.textAlign='center';c.fillText(L(...lastMoves[enemy.last.pattern]),W/2,15,W-12);box(0,21,W*(warn?-enemy.last.time/warningTime:1-enemy.last.time/attackTime),3,cast[rival][3])}
 c.restore()
 score.textContent=practicing?L('Essai ','Practice ')+points+'/3':'♥'.repeat(Math.max(0,p.hp))+' · '+points+' · ★ '+collected+'/'+coursePrizes
 area.textContent=practicing?'':level+'/'+courseLevels+' · '+(enemy.seen
  ?guardTitle()+' '+ '◆'.repeat(enemy.hp)
  :extraStages[level]?L(...extraStages[level].name):level===1?L('Vers le poste de garde','To the guard post'):L('Palais de nuit · Vers le sommet','Palace at night · To the summit'))
 const progress=document.getElementById('progress')
 progress.max=courseLevels*levelLength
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
 if(window.arcadeDaily){
  ;[hero]=window.arcadeDaily.course
  change.onclick=()=>location.assign('./')
 }
 if(contenders)[hero]=contenders
 soundSwitch(document.querySelector('#setup .startRow'));locale();
 if(contenders||window.arcadeDaily)change.textContent='Arcade'
 requestAnimationFrame(frame)}


// Observe the untransformed layout box, including changes from mobile browser bars.
if(!simulation && typeof ResizeObserver!=='undefined'){
 new ResizeObserver(([{contentRect:{width,height}}])=>{
  viewWidth=document.body.classList.contains('gestures')?courseWidth(width,height):W
 }).observe(stage)
}
