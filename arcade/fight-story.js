'use strict'
// Original comic dialogue. Each fighter has an opening, a boast with a rebuttal,
// and a personal jab with a comeback. Mix the two profiles for each matchup.
const scripts=[
 [
  ["J’ai promis de traverser la rue.", "I promised to cross the street."],
  ["Trois cabinets de conseil cherchent le passage piéton.", "Three consultancies are looking for the crossing."],
  ['J’ai dissous pour y voir plus clair.','I called a snap election for clarity.'],
  ['Ta dissolution a surtout rendu ta majorité invisible.','Your snap election made your majority disappear.'],
  ['Après ta dissolution, tu vois une majorité, toi ?','See a majority after that snap election?'],
  ['Avec ces lunettes, je vois une majorité. For sure !','Through these shades, I see a majority. For sure!']
 ],[
  ["J’ai fait le tour du Salon de l’agriculture.", "I toured the agricultural fair."],
  ["Deux fois. La première, c’était pour dire bonjour.", "Twice. The first lap was just to say hello."],
  ["J’ai créé des emplois à la mairie !", "I created jobs at City Hall!"],
  ["Fictifs. Ta condamnation, elle, était bien réelle.", "Phantom jobs. Your conviction was real enough."],
  ["Et les frais de bouche ?", "And those meal expenses?"],
  ["Ha ha ha ! Les repas, eux, n’étaient pas fictifs !", "Ha ha ha! Nobody served a phantom lunch!"]
 ],[
  ["Mon ennemi, c’est la finance !", "My enemy is finance!"],
  ["Je l’ai attaquée par la gauche. On s’est retrouvés au centre.", "I came at it from the left. We met in the middle."],
  ["J’ai semé la finance !", "I shook off the banks!"],
  ["En Vespa ? C’est elle qui paie les mensualités.", "On a Vespa? They financed it."],
  ["Pourquoi tout le monde t’appelle Flamby ?", "Why do they call you Flamby, like the pudding?"],
  ["J’avais la gauche bien moulée. Qui a tiré la languette ?", "I had the left in perfect shape. Who pulled the tab?"]
 ],[
  ["Mon coach veut que je coure tous les matins.", "My coach wants me running every morning."],
  ["Facile. J’ai déjà la justice aux trousses.", "Easy. The courts are already on my heels."],
  ["Bettencourt ? Non-lieu !", "Bettencourt? Case dismissed!"],
  ["Tu l’as encadré au-dessus de la cheminée ?", "Did you frame it over the fireplace?"],
  ["Et l’affaire Bettencourt ?", "What about the Bettencourt case?"],
  ["Non-lieu ! Je le connais mieux que la Marseillaise.", "Case dismissed! I know those words better than the anthem."]
 ],[
  ['J’ai confié la campagne à mes chats.','I put my cats in charge of the campaign.'],
  ['Ils exigent déjà un ministère de la Pêche.','They already want a Ministry of Fisheries.'],
  ['Mon programme tient sur une seule page.','My platform fits on one page.'],
  ['Ton chat a mangé le chiffrage ?','Did your cat eat the costings?'],
  ['Même tes chats veulent sortir.','Even your cats want out.'],
  ['Ils réclament juste le contrôle de la chatière.','They just want control of the cat flap.']
 ],[
  ['J’ai demandé aux militants ce qu’il me manquait pour gagner.','I asked the party faithful what I needed to win.'],
  ['Ils ont scandé « Sarah ! » pendant vingt minutes. J’ai chronométré.','They chanted “Sarah!” for twenty minutes. I timed it.'],
  ['Sarah est plus jeune, bien sûr. Mais qui a l’expérience des présidentielles ?','Sure, Sarah’s younger. But who has experience running for president?'],
  ['De les perdre ? Toi. Pour les gagner, ils préfèrent Sarah.','Losing? You. To win, they want Sarah.'],
  ['Ça fait quoi de finir deuxième dans un couple de deux candidats ?','How does it feel to come second in a two-candidate household?'],
  ['Sarah n’est même pas candidate ! C’est ça qui m’inquiète.','Sarah isn’t even running! That’s what worries me.']
 ],[
  ["J’ai réclamé l’immunité diplomatique.", "I asked for diplomatic immunity."],
  ["On m’a rappelé que le CPE, c’était en France.", "They reminded me the CPE was domestic policy."],
  ["Les jeunes de gauche adorent ma géopolitique.", "Young leftists love my geopolitics."],
  ["Ton CPE les avait déjà réunis. Dans la rue.", "Your jobs bill brought them together. In the streets."],
  ["Entre ta dissolution et ton CPE…", "Between your snap election and that jobs bill…"],
  ["Qui d’autre a rassemblé la gauche deux fois ?", "Who else has united the left twice?"]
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
 ],[
  ["En 2007, le PS m’a dit « On est tous derrière toi ! »", "In 2007 the party said, “We’re all behind you!”"],
  ["Je me retourne… Il manque la moitié de la gauche !", "I look back… Half the left is missing!"],
  ["J’ai inventé la démocratie participative.", "I invented participatory democracy."],
  ["Ton parti a oublié de participer.", "Your party forgot to participate."],
  ["Et ton poste d’ambassadrice des pôles chez Macron ?", "And that polar ambassador job under Macron?"],
  ["Après l’accueil du PS, le Groenland, c’était les tropiques.", "After the party’s welcome, Greenland felt tropical."] ],[
  ["Le débat, c’est comme le judo.", "A debate is like judo."],
  ["On salue, on se serre la main… et là, je garde la manche.", "Bow, shake hands… then I hang on to the sleeve."],
  ["Mon programme tient en deux prises.", "My platform takes two moves."],
  ["Tu comptes aussi nous faire tomber le déficit ?", "Could you take the deficit down too?"],
  ["Tu négocies toujours comme ça ?", "Do you always negotiate like that?"],
  ["Non. Là, je t’ai laissé choisir le tapis.", "No. This time I let you pick the mat."] ],[
  ["J’ai commandé un café à Bruxelles.", "I ordered coffee in Brussels."],
  ["Vingt-sept cuillères. Toujours pas de café.", "Twenty-seven spoons. Still no coffee."],
  ["Sur l’Europe, j’ai mis tout le monde d’accord !", "Everyone agrees with me on Europe!"],
  ["Tu as coupé le micro de Mélenchon ?", "Did you mute Mélenchon?"],
  ["Tu es de gauche ou juste européen ?", "Are you left-wing or just European?"],
  ["De gauche. À Strasbourg, c’est même écrit sur mon siège.", "Left-wing. In Strasbourg it says so on my seat."]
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
// The opponent delivers the punchline whichever side Macron is on.
const dissolutionJabs=[
 null,
 ['Ha ha ha ! Pour rater une dissolution, demande au maître.','Ha ha ha! Want to botch a snap election? Ask the master.'],
 ['Grâce à ta dissolution, même moi, j’ai retrouvé un siège !','Thanks to your snap election, even I got a seat again!'],
 ['Tu as dissous l’Assemblée et perdu des sièges. Même moi, je réfléchis avant de foncer.','You dissolved parliament and lost seats. Even I think before I charge in.'],
 ['Tu as dissous l’Assemblée. Mes chats auraient au moins compté les sièges avant.','You dissolved parliament. Even my cats would’ve counted the seats first.'],
 ['Ta dissolution de 2024 ? Même en recopiant Chirac, tu as raté l’épreuve.','That 2024 snap election? You copied Chirac and still failed the exam.'],
 ['Rater une dissolution sans même me consulter… Je suis vexé.','You botched a snap election without even consulting me. I’m hurt.'],
 ['Pour ta dissolution, je décerne la Palme du meilleur naufrage.','Your snap election wins the Palme d’Or for best disaster film.'],
 ['Tu as dissous l’Assemblée pour diviser la gauche. On a fait front commun !','You dissolved parliament to split the left. We formed a united front!'],
 ['Ta dissolution a vidé les premiers rangs de ton parti. Moi, je remplissais les stades.','Your snap election emptied your front rows. I used to fill stadiums.'],
 ['Depuis ta dissolution, même avec trois chorales, tu n’as pas la majorité.','Since your snap election, even three backing choirs can’t get you a majority.'],
 ['Ta dissolution a réuni la gauche. Tu étais où en 2007 ?','Your snap election united the left. Where were you in 2007?'],
 ['Ta dissolution ? Ippon contre ton propre camp !','Your snap election? Ippon against your own team!'],
 ['Je gagne des sièges à Strasbourg, tu dissous Paris ?','I win seats in Strasbourg and you dissolve Paris?']
]
function dissolutionJab(id,fallback){
 return cast[id].badge?fallback:dissolutionJabs[id]||fallback
}
function storyLines(hero,boss,finale){
 const a=profile(hero),b=profile(boss)
 if(!finale)return [[0,a[0]],[0,a[1]],[0,nemesis(hero).line]]
 const wake=[`Debout, ${names[hero]} !`,`Wake up, ${names[hero]}!`]
 if(hero===11&&boss===0)return [[1,wake],
  [1,b[2]],[0,dissolutionJab(hero,b[3])],
  [1,['Tu as bien accepté mon poste d’ambassadrice des pôles !','You took my polar ambassador job, though!']],
  [0,a[5]]]
 if(hero===11&&boss===2)return [[1,wake],
  [1,['Tu rêvais encore de moi ?','Dreaming about me again?']],
  [0,['Non. D’un chef du PS qui me soutenait.','No. Of a party leader who backed me.']],
  [1,a[4]],[0,a[5]]]
 if(hero===2&&boss===11)return [[1,wake],
  [1,['En 2007, tu m’as laissé la campagne. Puis tu m’as laissée tout court.','In 2007 you left me to run the campaign. Then you just left me.']],
  [0,['J’avais appelé à voter pour toi !','I told people to vote for you!']],
  [1,['Au téléphone ? Tu avais oublié de raccrocher, j’ai entendu la suite.','On the phone? You forgot to hang up. I heard the rest.']],
  [0,['C’est pour ça que je communique par communiqué.','That’s why I stick to press releases.']]]
 if(boss===12)return [[1,wake],[1,b[2]],[0,b[3]],[0,b[4]],[1,b[5]]]
 if(hero===12)return [[1,wake],[0,a[2]],[1,a[3]],
  [0,['Oui. Mais il faut que le budget arrête de glisser.','Yes. If the budget stops slipping away.']],
  [1,['On commence par lui retirer la ceinture ?','Shall we start by tightening its belt?']]]
 if(hero===0)return [[1,wake],[1,b[2]],[0,b[3]],[1,dissolutionJab(boss,a[4])],[0,a[5]]]
 if(boss===0)return [[1,wake],[1,b[2]],[0,dissolutionJab(hero,b[3])],[1,a[4]],[0,a[5]]]
 // In these duels the rivals remember the same episode very differently.
 if(hero===3&&boss===6)return [[1,wake],
  [1,['Clearstream. Tu m’avais déjà jugé, Nicolas.','Clearstream. You’d already convicted me, Nicolas.']],
  [0,['Mon nom sur de faux listings. Je dis merci ?','My name on a forged list. Should I say thanks?']],
  [1,['J’ai été relaxé. Tu peux ranger ton Kärcher.','I was acquitted. You can put the pressure washer away.']],
  [0,['Je le garde. Il reste les affiches de ta campagne.','I’m keeping it. Your campaign posters are still up.']]]
 if(hero===6&&boss===3)return [[1,wake],
  [1,['Tu rêves encore de Clearstream ?','Still dreaming about Clearstream?']],
  [0,['De ta campagne pour me salir. J’ai été relaxé !','Of you smearing me. I was acquitted!']],
  [1,a[4]],[0,a[5]]]
 if(hero===6&&boss===1)return [[1,wake],
  [1,['Dominique, tu m’avais promis une majorité !','Dominique, you promised me a majority!']],
  [0,['J’ai précisé pour quel camp ?','Did I say whose?']],
  [1,['Ha ha ha ! Entre ta dissolution et ton CPE…','Ha ha ha! Between your snap election and that jobs bill…']],
  [0,a[5]]]
 return [[1,wake],[1,b[2]],[0,b[3]],[1,a[4]],[0,a[5]]]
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
 const dialog=$('comic')
 let lines=storyLines(...selection,finale)
 dialog.retranslate=()=>{lines=storyLines(...selection,finale);draw()}
 let page=0
 function draw(){
  const [side,line]=lines[page],id=selection[side]
  dialog.classList.toggle('reply',!!side)
  $('sceneTag').textContent=finale?L('Réveil · Dialogue fictif','Wake up · Fictional dialogue'):L('Cauchemar · Dialogue fictif','Nightmare · Fictional dialogue')
  $('voice').textContent=cast[id][0]
  $('speech').textContent=L(...line)
  $('panelCount').textContent=(page+1)+' / '+lines.length
  $('continueHint').textContent=matchMedia('(any-pointer:coarse)').matches?
   L('Touchez pour continuer','Tap anywhere'):L('Clic ou espace','Click or space')
  const prev=c
  if(finale){
   paris($('backdrop'))
   sprite(selection[1-side],122,170,4,0,side?1:-1)
  }else{
   use($('backdrop'),560,188)
   dreamSky(560,188)
   drawNemesis(nemesis(selection[0]).art,280,145,4)
  }
  use($('portrait'),160,160)
  if(id===1||id===6)c.drawImage(id===1?chiracHead:villepinHead,18,3,124,135)
  else sprite(id,80,137,id===12?3.6:id===8?3.7:page%2?4.3:3.9,0,side?-1:1)
  c=prev
  panelSound(id,side)
 }
 function advance(){
  if(++page<lines.length){draw();return}
  beep(155,.13)
  dialog.close()
  done()
 }
 dialog.onclick=e=>{e.stopPropagation();if(!e.target.closest('button'))advance()}
 dialog.onkeydown=e=>{
  if(e.target.closest('button')&&e.key==='Enter')return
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
 dialog.focus()
}

function knockoutPanel(y){
 c.save();c.translate(240,y);c.rotate(-.1)
 c.lineWidth=3;c.strokeStyle=ink
 for(let layer=0;layer<2;layer++){
  c.beginPath()
  for(let j=0;j<28;j++){
   const angle=j*Math.PI/14+layer*.2
   const r=(j%2 ? .64 : 1+rand(j+1)*.26)*(layer ? .76 : 1)
   c.lineTo(99*r*Math.cos(angle),35*r*Math.sin(angle))
  }
  c.closePath();c.fillStyle=layer?'#ffd147':'#fe3854';c.fill();c.stroke()
 }
 c.font='italic 1000 27px Arial';c.textAlign='center'
 const word='BAM !'
 c.fillStyle=ink;c.fillText(word,2,11);c.strokeText(word,0,9)
 c.fillStyle='white';c.fillText(word,0,9)
 c.restore()
}

