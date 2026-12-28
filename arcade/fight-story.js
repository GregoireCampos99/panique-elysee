'use strict'
// Original comic dialogue. Each fighter has an opening, a boast with a rebuttal,
// and a personal jab with a comeback. Mix the two profiles for each matchup.
const scripts=[
 [
  ['Je voulais diviser le pays en deux camps.','I wanted to split the country into two camps.'],
  ['J’ai donc pris la tête des deux.','So I took charge of both.'],
  ['En 2024, j’ai dissous l’Assemblée pour y voir plus clair.','I dissolved the National Assembly in 2024 to get a clearer picture.'],
  ['Ta dissolution a surtout rendu ta majorité invisible.','Your snap election made your majority disappear.'],
  ['Tu devais clarifier le paysage avec ta dissolution. Tu vois une majorité, toi ?','Dissolving parliament was supposed to clear things up. Can you see a majority?'],
  ['Avec ces lunettes, je vois une majorité. For sure !','Through these shades, I see a majority. For sure!']
 ],[
  ['En 95, tout le monde donnait Balladur gagnant. J’ai parlé de « fracture sociale ».','In ’95, everyone had Balladur down to win. I talked about the “social divide”.'],
  ['Même des gens de gauche ont voté pour moi. Les Guignols de l’info m’avaient rendu sympa !','Even some left-wingers voted for me. My puppet on Les Guignols de l’info made me lovable!'],
  ['À la mairie de Paris, j’ai créé des emplois !','I created jobs at Paris City Hall!'],
  ['Fictifs. Ta condamnation pour détournement de fonds publics, elle, était bien réelle.','Phantom jobs. Your conviction for misusing public funds was real enough.'],
  ['Et ces histoires de notes de frais de bouche astronomiques à la mairie de Paris ?','What about those stories of sky-high food bills at Paris City Hall?'],
  ['Demande à ma femme ! Contrairement aux emplois, les repas n’étaient pas fictifs.','Ask my wife! We had phantom jobs. Nobody ever served a phantom dinner.']
 ],[
  ['Au Bourget, j’ai désigné mon adversaire. Le monde de la finance !','At Le Bourget I named my enemy. The world of finance!'],
  ['Je l’ai attaqué par la gauche. On s’est retrouvés au centre.','I came at it from the left. We met in the middle.'],
  ['Moi, j’ai tenu tête à la finance.','I stood up to the banks.'],
  ['Et puis tu as gouverné au centre. Les banques ont pu se rasseoir.','Then you governed from the centre. The bankers sat back down.'],
  ['Pourquoi tout le monde t’appelle Flamby ?','Why does everyone call you Flamby, like the caramel pudding?'],
  ['J’ai gardé la gauche unie jusqu’à ce que quelqu’un tire sur la languette.','I held the left together until someone pulled the tab.']
 ],[
  ['Tous les matins, je fais mon jogging avec la justice aux trousses.','Every morning I go jogging with the courts hot on my heels.'],
  ['Même ma montre me demande si je veux faire appel.','Even my watch asks if I want to appeal.'],
  ['Dans l’affaire Bettencourt, j’ai obtenu un non-lieu pour abus de faiblesse.','The case alleging I took advantage of Liliane Bettencourt was dismissed.'],
  ['Et tu as fait encadrer le non-lieu à côté du portrait officiel ?','Did you frame the dismissal next to your official portrait?'],
  ['Et cette histoire d’argent de Liliane Bettencourt ?','What about the allegations over Liliane Bettencourt’s money?'],
  ['Non-lieu ! C’est le seul papier que je lis plus souvent que les sondages.','Case dismissed! It’s the only document I read more often than the polls.']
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
  ['Depuis les émeutes de 2005 en banlieue, je sursaute à chaque sirène.','Ever since the 2005 suburban riots, I jump at every siren.'],
  ['Mais le bruit que je supporte le moins, c’est Bernadette Chirac qui dit « Dominique… »','But the sound I dread most is Bernadette Chirac saying “Dominique…”'],
  ['Pour séduire les jeunes de gauche, je leur parle de géopolitique.','To win over young voters on the left, I talk geopolitics.'],
  ['En 2006, ton CPE les avait déjà tous réunis. Dans la rue.','Your CPE jobs plan already brought them together in 2006. In the streets.'],
  ['Tu conseilles à Chirac de dissoudre l’Assemblée en 97, puis tu inventes le CPE…','You talked Chirac into dissolving parliament in ’97, then dreamt up the CPE…'],
  ['Qui d’autre a réussi deux fois à rassembler toute la gauche ?','Who else has managed to unite the entire left twice?']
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
// The opponent delivers the punchline whichever side Macron is on.
const dissolutionJabs=[
 null,
 ['Moi aussi, j’ai raté une dissolution. Tu pouvais me demander le résultat.','I botched a snap election too. You could’ve just asked me how it ends.'],
 ['Grâce à ta dissolution, même moi, j’ai retrouvé un siège !','Thanks to your snap election, even I got a seat again!'],
 ['Tu as dissous l’Assemblée et perdu des sièges. Même moi, je réfléchis avant de foncer.','You dissolved parliament and lost seats. Even I think before I charge in.'],
 ['Tu as dissous l’Assemblée. Mes chats auraient au moins compté les sièges avant.','You dissolved parliament. Even my cats would’ve counted the seats first.'],
 ['Ta dissolution de 2024 ? Même en recopiant Chirac, tu as raté l’épreuve.','That 2024 snap election? You copied Chirac and still failed the exam.'],
 ['Rater une dissolution sans même me consulter… Je suis vexé.','You botched a snap election without even consulting me. I’m hurt.'],
 ['Pour ta dissolution, je décerne la Palme du meilleur naufrage.','Your snap election wins the Palme d’Or for best disaster film.'],
 ['Tu as dissous l’Assemblée pour diviser la gauche. On a fait front commun !','You dissolved parliament to split the left. We formed a united front!'],
 ['Ta dissolution a vidé les premiers rangs de ton parti. Moi, je remplissais les stades.','Your snap election emptied your front rows. I used to fill stadiums.'],
 ['Depuis ta dissolution, même avec trois chorales, tu n’as pas la majorité.','Since your snap election, even three backing choirs can’t get you a majority.']
]
function dissolutionJab(id,fallback){
 return cast[id].badge?fallback:dissolutionJabs[id]||fallback
}
function storyLines(hero,boss,finale){
 const a=profile(hero),b=profile(boss)
 if(!finale)return [[0,a[0]],[0,a[1]],[0,nemesis(hero).line]]
 const wake=[`Debout, ${names[hero]} !`,`Wake up, ${names[hero]}!`]
 if(hero===0)return [[1,wake],[1,b[2]],[0,b[3]],[1,dissolutionJab(boss,a[4])],[0,a[5]]]
 if(boss===0)return [[1,wake],[1,b[2]],[0,dissolutionJab(hero,b[3])],[1,a[4]],[0,a[5]]]
 // In these duels the rivals remember the same episode very differently.
 if(hero===3&&boss===6)return [[1,wake],
  [1,['Clearstream, Nicolas. Tu me traitais déjà en coupable avant le jugement.','Clearstream, Nicolas. You treated me as guilty before the verdict.']],
  [0,['Mon nom était sur de faux listings. Tu voulais que je reste poli ?','My name was on a forged list. Did you expect a thank-you note?']],
  [1,['J’ai été relaxé. Tu peux ranger ton Kärcher.','I was acquitted. You can put the pressure washer away.']],
  [0,['Je le garde. Il reste les affiches de ta campagne.','I’m keeping it. Your campaign posters are still up.']]]
 if(hero===6&&boss===3)return [[1,wake],
  [1,['Tu rêves encore de Clearstream ?','Still dreaming about Clearstream?']],
  [0,['De ta campagne pour me salir, surtout. La justice m’a relaxé.','Mostly about you dragging my name through the mud. I was acquitted.']],
  [1,a[4]],[0,a[5]]]
 if(hero===6&&boss===1)return [[1,wake],
  [1,['Bernadette te remercie pour ton idée de dissolution en 97.','Bernadette sends her thanks for your bright idea to dissolve parliament in ’97.']],
  [0,['Elle m’a enfin pardonné ?','Has she finally forgiven me?']],
  [1,['Non. Elle a encadré la photo de Jospin à Matignon.','No. She framed a photo of Jospin in the prime minister’s office.']],
  [0,['Je lui enverrai celle des manifs contre mon CPE. Pour faire la paire.','I’ll send her a photo of the CPE protests. She can have a matching set.']]]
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
 const dialog=$('comic'),lines=storyLines(...selection,finale)
 let page=0
 function draw(){
  const [side,line]=lines[page],id=selection[side]
  dialog.classList.toggle('reply',!!side)
  $('sceneTag').textContent=finale?L('02 / Réveil','02 / Wake up'):L('01 / Cauchemar','01 / Nightmare')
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
