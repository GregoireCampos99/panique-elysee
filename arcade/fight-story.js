'use strict'
// Original comic dialogue. Each fighter has an opening, a boast with a rebuttal,
// and a personal jab with a comeback. Mix the two profiles for each matchup.
const scripts=[
 [
  ['Je voulais diviser le pays en deux camps.','I wanted to split the country into two camps.'],
  ['J’ai donc pris la tête des deux.','So I took charge of both.'],
  ['Je vous propose un grand débat national.','I propose a national debate.'],
  ['Tu as déjà imprimé les conclusions.','You’ve already printed the conclusions.'],
  ['Tu changes de cap à chaque sondage.','You change course with every poll.'],
  ['C’est le pays qui tourne autour de moi.','The country revolves around me.']
 ],[
  ['On m’a demandé un programme qui porte ses fruits.','They asked for a plan that would bear fruit.'],
  ['J’ai fait livrer trois tonnes de pommes.','I had three tons of apples delivered.'],
  ['J’ai le soutien de toute la France rurale.','Rural France is behind me.'],
  ['Tu as compté les pommiers.','You counted the apple trees.'],
  ['Tu vas encore dissoudre l’Assemblée ?','Will you dissolve parliament again?'],
  ['Non, cette fois j’ai lu le mode d’emploi.','No, this time I read the instructions.']
 ],[
  ['Ils voulaient un président normal.','They wanted a normal president.'],
  ['Le premier jour, j’ai cherché la pointeuse.','On day one I went looking for the time clock.'],
  ['Je rassemble toute la gauche sous mon parapluie.','The whole left fits under my umbrella.'],
  ['Ça en dit long sur la taille de la gauche.','That says a lot about the size of the left.'],
  ['Il pleut même dans tes meetings en salle.','It rains even at your indoor rallies.'],
  ['Au moins, les gens restent jusqu’à la fin.','At least people stay until the end.']
 ],[
  ['On m’a accordé trente secondes de parole.','They gave me thirty seconds to speak.'],
  ['J’y ai casé deux mandats et une conférence.','I fit in two terms and a paid lecture.'],
  ['Je vais doubler la cadence des réformes !','I’ll double the pace of reform!'],
  ['Commence par laisser finir la question.','Start by letting them finish the question.'],
  ['Tu cours après quoi, exactement ?','What exactly are you running after?'],
  ['La caméra qui vient de te faire un gros plan.','The camera that just gave you a close-up.']
 ],[
  ['J’ai confié la campagne à mes chats.','I put my cats in charge of the campaign.'],
  ['Ils exigent déjà un ministère de la Pêche.','They already want a Ministry of Fisheries.'],
  ['Mon programme tient sur une seule page.','My platform fits on one page.'],
  ['Ton chat a mangé le chiffrage ?','Did your cat eat the costings?'],
  ['Même tes chats veulent sortir.','Even your cats want out.'],
  ['Ils réclament juste le contrôle de la chatière.','They just want control of the cat flap.']
 ],[
  ['Le futur m’inquiétait.','The future worried me.'],
  ['J’ai donc déposé ma candidature en 1815.','So I filed my candidacy in 1815.'],
  ['J’ai toute l’Histoire de France avec moi.','I have all of French history on my side.'],
  ['Tu as sauté le chapitre sur Waterloo.','You skipped the chapter on Waterloo.'],
  ['Ton programme sent la naphtaline.','Your platform smells of mothballs.'],
  ['C’est un parfum d’époque.','It’s a period fragrance.']
 ],[
  ['J’avais préparé un discours de douze pages.','I had prepared a twelve-page speech.'],
  ['Et puis on m’a demandé de dire bonsoir.','Then they asked me to say good evening.'],
  ['Je demande la parole au nom de la poésie.','I claim the floor in the name of poetry.'],
  ['La poésie vient de demander un avocat.','Poetry just asked for a lawyer.'],
  ['Tu comptes encore opposer ton veto ?','Going to use your veto again?'],
  ['Je m’oppose déjà à la formulation de la question.','I already object to the wording of the question.']
 ],[
  ['À Cannes, on déroule le tapis rouge.','In Cannes we roll out the red carpet.'],
  ['À Paris, on me demande le formulaire de voirie.','In Paris they want a pavement permit.'],
  ['Mon bilan mérite la Palme d’or.','My record deserves the Palme d’Or.'],
  ['Dans la catégorie court métrage ?','In the short film category?'],
  ['Personne ne connaît ton programme.','Nobody knows your platform.'],
  ['J’attends la sortie nationale.','I’m waiting for the nationwide release.']
 ],[
  ['J’ai soumis mon entrée sur le ring au vote.','I put my entrance to a vote.'],
  ['La motion est passée à une voix contre zéro.','The motion passed by one vote to none.'],
  ['Le peuple exige que tu quittes ce plateau !','The people demand you leave the studio!'],
  ['Tu peux lui passer le micro ?','Could you hand them the mic?'],
  ['Tu as encore couvert la voix du peuple.','You drowned out the people again.'],
  ['Je faisais les essais de son.','I was doing the sound check.']
 ],[
  ['On m’a promis une salle comble.','They promised me a full house.'],
  ['C’était la commission des finances.','It was the budget committee.'],
  ['Ce soir, je vais mettre le feu au plateau !','Tonight I’ll set this studio on fire!'],
  ['La régie a déjà coupé le gaz.','The crew already shut off the gas.'],
  ['Tu confonds un débat et un concert.','You think a debate is a concert.'],
  ['Alors pourquoi tu fais ma première partie ?','Then why are you my opening act?']
 ],[
  ['On m’a dit que chaque voix comptait.','They told me every voice counts.'],
  ['J’ai apporté mes quatre-vingts choristes.','I brought all eighty backup singers.'],
  ['Je peux tenir une note pendant tout le débat.','I can hold a note for the entire debate.'],
  ['La note, on va surtout la payer.','Guess who gets to foot the bill.'],
  ['Tu vises encore la note la plus haute ?','Still going for the highest note?'],
  ['J’essaie de couvrir le déficit.','I’m trying to drown out the deficit.']
 ]
]
function profile(id){
 if(!cast[id].badge)return scripts[id]
 // Campaign finalists outside the regular roster use ballot mascots.
 const name=names[id]
 return [
  [`Mon nom, ${name}, était enfin sur un bulletin.`,`My name, ${name}, finally made the ballot.`],
  ['Il a fallu que je l’imprime moi-même.','I had to print it myself.'],
  [`Le mouvement ${name} remplit des salles entières !`,`The ${name} movement fills entire rooms!`],
  ['Des salles d’attente ?','Waiting rooms?'],
  [`Qui finance la campagne ${name} ?`,`Who funds the ${name} campaign?`],
  ['Ma tirelire demande à garder l’anonymat.','My piggy bank wishes to remain anonymous.']
 ]
}
function storyLines(hero,boss,finale){
 const a=profile(hero),b=profile(boss)
 if(finale)return [[1,b[2]],[0,b[3]],[1,a[4]],[0,a[5]]]
 return [[0,a[0]],[0,a[1]],[0,['Le prompteur et le chrono jouent les videurs à l’entrée du studio.','The studio hired a prompter and a clock as bouncers.']]]
}

// A dry shutter snap over a short, falling bass hit. Each voice has its own pitch.
function panelSound(id,side){
 if(muted||!sfx)return
 const now=sfx.currentTime,osc=sfx.createOscillator(),gain=sfx.createGain()
 osc.frequency.setValueAtTime((side?145:220)+id*9,now)
 osc.frequency.exponentialRampToValueAtTime(49,now+.14)
 gain.gain.setValueAtTime(.16,now)
 gain.gain.exponentialRampToValueAtTime(.0001,now+.19)
 osc.connect(gain).connect(sfx.destination)
 osc.start(now);osc.stop(now+.2)
 const buffer=sfx.createBuffer(1,Math.ceil(sfx.sampleRate*.08),sfx.sampleRate)
 const data=buffer.getChannelData(0)
 for(let i=0;i<data.length;i++){
  const t=i/sfx.sampleRate
  const echo=t>.035 ? .55*Math.exp(-130*(t-.035)) : 0
  data[i]=(Math.random()-.5)*.28*(Math.exp(-180*t)+echo)
 }
 const snap=sfx.createBufferSource(),filter=sfx.createBiquadFilter()
 filter.type='bandpass';filter.frequency.value=side?1250:2400
 snap.buffer=buffer;snap.connect(filter).connect(sfx.destination);snap.start(now)
}

function showComic(finale,done){
 const dialog=$('comic'),lines=storyLines(...selection,finale)
 let page=0
 function draw(){
  const [side,line]=lines[page],id=selection[side]
  dialog.classList.toggle('reply',!!side)
  $('sceneTag').textContent=finale?L('02 / En direct','02 / On air'):L('01 / En coulisses','01 / Backstage')
  $('voice').textContent=cast[id][0]
  $('speech').textContent=L(...line)
  $('panelCount').textContent=(page+1)+' / '+lines.length
  $('continueHint').textContent=matchMedia('(any-pointer:coarse)').matches?
   L('Touchez pour continuer','Tap anywhere'):L('Clic ou espace','Click or space')
  const prev=c
  paris($('backdrop'))
  if(finale)sprite(selection[1-side],122,170,4,0,side?1:-1)
  use($('portrait'),160,160)
  sprite(id,80,137,page%2?4.3:3.9,0,side?-1:1)
  c=prev
  panelSound(id,side)
 }
 function advance(){
  if(++page<lines.length){draw();return}
  beep(155,.13)
  dialog.close()
  done()
 }
 dialog.onclick=e=>{e.stopPropagation();advance()}
 dialog.onkeydown=e=>{
  if(['Enter',' ','ArrowRight'].includes(e.key)){
   e.preventDefault();e.stopPropagation()
   if(!e.repeat)advance()
  }
 }
 dialog.oncancel=e=>{
  e.preventDefault()
  dialog.close()
  $('exit').click()
 }
 draw()
 dialog.showModal()
}

const studioCrew=[
 {name:['Prompteur','Prompter'],move:['7 coups','7 hits'],fixed:true,hp:7,color:'#59efe0'},
 {name:['Chrono','Clock'],move:['Bip','Beep'],hp:14,color:'#ffb33d'}
]
function drawCrew(index,x,y,step,dir){
 const color=studioCrew[index].color
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(dir*2,2)
 for(const d of [-1,1]){
  box(4*d-2,-6,5,6,ink);box(4*d-1,-3+d*step,5,2,color)
  disc(11*d,-10+d*step,3,ink);disc(11*d,-10+d*step,2,'#ed4554')
 }
 if(index===0){
  box(-11,-21,23,16,ink);box(-9,-19,19,12,color)
  for(let j=0;j<3;j++)box(-6,-11+j,12-j*3,1,'#1883a2')
  box(-4,-24,9,4,ink);box(-3,-23,7,2,'#ff405e')
 }else{
  box(-3,-27,7,5,ink);box(-2,-26,5,2,color)
  disc(0,-14,11,ink);disc(0,-14,9,color);disc(0,-14,7,cream)
  box(0,-14,1,6,'#cf3248');box(0,-14,5,1,'#cf3248')
 }
 for(const d of [-1,1]){
  box(d*4-2,-17,5,4,ink);box(d*4,-16,2,2,'white')
 }
 c.restore()
}

// Hold the last hit for a single inked impact panel between encounters.
function knockoutPanel(index,y){
 c.save();c.translate(240,y);c.rotate(-.1)
 c.lineWidth=3;c.strokeStyle=ink
 for(let layer=0;layer<2;layer++){
  c.beginPath()
  for(let j=0;j<28;j++){
   const angle=j*Math.PI/14+layer*.2
   const r=(j%2 ? .64 : 1+rand(j+index)*.26)*(layer ? .76 : 1)
   c.lineTo(99*r*Math.cos(angle),35*r*Math.sin(angle))
  }
  c.closePath();c.fillStyle=layer?'#ffd147':'#fe3854';c.fill();c.stroke()
 }
 c.font='italic 1000 27px Arial';c.textAlign='center'
 const word=index===1?'BAM !':'K.-O. !'
 c.fillStyle=ink;c.fillText(word,2,11);c.strokeText(word,0,9)
 c.fillStyle='white';c.fillText(word,0,9)
 c.restore()
}
