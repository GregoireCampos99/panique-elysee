'use strict'
// Choices persist as stable IDs so an autosave can replay the exact route.
const novelOpening={
 interview:{place:['Entretien d’embauche','Job interview'],speaker:'candidate',profileLine:'voice',next:'launch'},
 launch:{
  place:['Premier meeting','Opening rally'],speaker:'narrator',
  text:['La salle des fêtes a deux micros, un ordre du jour et trois personnes convaincues que le premier discours leur revient. Une télévision locale arrive bientôt. Vous décidez qui passe le premier.','The town hall has two microphones, an agenda and three people convinced the opening speech is theirs. Local television arrives shortly. You decide who goes first.'],
  choices:[
   {id:'headliner',label:['Donner le premier rôle au candidat','Give your candidate top billing'],next:'briefing',approach:'credit',trust:2,result:['Le clip circule sous le nom du candidat. Votre nom figure dans les propriétés du fichier.','The clip goes out under the candidate’s name. Yours is in the file properties.']},
   {id:'shopfloor',label:['Faire ouvrir la soirée par les salariés','Let the workers open the rally'],next:'briefing',approach:'workers',base:2,result:['Les salariés relaient la vidéo et vous invitent à leur prochaine assemblée.','Workers share the video and invite you to their next meeting.']},
   {id:'townhall',label:['Confier le micro aux maires présents','Hand the microphone to the visiting mayors'],next:'briefing',approach:'local',trust:1,base:1,result:['Trois mairies proposent une salle pour vos prochaines réunions. Avec chauffage, si vous confirmez avant jeudi.','Three town halls offer to host your next meetings. With heating, if you confirm by Thursday.']}
  ]
 },
 briefing:{
  place:['Siège de campagne','Campaign headquarters'],speaker:'candidate',
  text:['Bienvenue dans mon équipe. Vous aurez un badge, un téléphone et le droit de dire « nous » sans savoir qui a décidé. Pour votre premier jour, la maire de Saint-Agrafe veut notre soutien pour son usine de trombones. La presse arrive dans dix minutes.','Welcome to the team. You get a badge, a phone and permission to say “we” without knowing who decided. First assignment. The mayor of Saint-Agrafe wants our support for her paperclip factory. The press will be here in ten minutes.'],
  choices:[
   {id:'promise',label:['Promettre le maintien de chaque emploi','Promise to protect every job'],next:'promise',approach:'speed',trust:2},
   {id:'negotiate',label:['Négocier un plan de transition public','Negotiate a public transition plan'],next:'negotiate',approach:'compromise',trust:1,base:1},
   {id:'refuse',label:['Refuser de promettre ce que vous ne contrôlez pas','Refuse to promise what you can’t control'],next:'refuse',approach:'discipline',base:2}
  ]
 },
 promise:{place:['Devant l’usine','Outside the factory'],speaker:'mayor',text:['Parfait. J’ai fait imprimer votre promesse sur les cartons de trombones. Il nous en reste quatre cent mille. Elle devrait tenir jusqu’à l’élection.','Perfect. I’ve printed your promise on the boxes of paperclips. We have four hundred thousand left. It should hold until election day.'],next:'leak'},
 negotiate:{place:['Devant l’usine','Outside the factory'],speaker:'mayor',text:['Des chiffres publics et un calendrier signé ? Vous allez me compliquer les inaugurations. Très bien. Je vous laisserai présenter le plan vous-même.','Public figures and a signed timetable? You’re going to make ribbon-cuttings difficult for me. Fine. You can present the plan yourself.'],next:'leak'},
 refuse:{place:['Devant l’usine','Outside the factory'],speaker:'mayor',text:['Pas de promesse, donc. Pour une fois, je vais pouvoir citer quelqu’un sans prendre de capture d’écran. Je vous rappellerai.','No promise, then. For once I can quote someone without taking a screenshot. I’ll be in touch.'],next:'leak'},
 leak:{
  place:['Bureau de presse','Press office'],speaker:'narrator',
  text:['Un tableau interne circule. Quelqu’un a intitulé la dernière colonne « emplois qu’on sauve uniquement sur PowerPoint ». Votre journaliste préférée veut une réponse, de préférence avant que son concurrent ne la trouve.','An internal spreadsheet has leaked. Someone titled the final column “jobs we only save in PowerPoint.” Your favourite reporter wants an answer, preferably before her rival finds one.'],
  choices:[
   {id:'audit',label:['Publier les chiffres avec une méthode de vérification','Publish the figures with a way to verify them'],next:'crisis',approach:'figures',trust:1,base:1,result:['La presse vérifie les chiffres. Votre estimation tient, même sans la dernière colonne.','Reporters check the figures. Your estimate holds up without the final column.']},
   {id:'message',label:['Préparer une seule réponse pour toute l’équipe','Prepare one answer for the whole team'],next:'crisis',approach:'discipline',trust:2,result:['Les porte-parole reprennent la même phrase. Une chaîne se plaint que le deuxième invité n’ait rien ajouté.','The spokespeople stick to the same line. One channel complains that its second guest added nothing.']},
   {id:'air',label:['Mettre la direction de l’usine face à la presse','Put factory management in front of the press'],next:'crisis',approach:'confront',base:2,result:['L’interview tourne au bras de fer. Les élus locaux ont enregistré votre numéro.','The interview turns into a standoff. Local officials save your number.']}
  ]
 },
 crisis:{
  place:['Loge du débat','Debate green room'],speaker:'candidate',
  text:['L’usine vient d’annoncer l’arrêt de sa principale ligne. Le débat commence dans quatre minutes. Mon conseiller propose de parler d’une « pause dans la production de continuité ». Vous avez mieux ?','The factory just announced it’s shutting down its main line. The debate starts in four minutes. My adviser suggests calling it “a pause in the production of continuity”. Can you do better?'],
  choices:[
   {id:'loyal',label:['Prendre la responsabilité au nom de la campagne','Take responsibility on behalf of the campaign'],next:'loyal',approach:'credit',trust:2},
   {id:'publish',label:['Présenter votre propre plan, chiffres à l’appui','Present your own plan with the figures to back it up'],next:'publish',approach:'figures',base:2},
   {id:'duck',label:['Commander une mission sur le sens du mot « usine »','Commission a review of the word “factory”'],next:'duck'}
  ]
 },
 loyal:{place:['Après le débat','After the debate'],speaker:'candidate',text:['Vous avez dit « je » quand ça allait mal et « nous » quand ça allait mieux. Je cherche quelqu’un qui sait faire ça au gouvernement.','You said “I” when things went badly and “we” when they improved. I could use someone like that in government.'],next:'deal'},
 publish:{place:['Après le débat','After the debate'],speaker:'mayor',text:['Votre proposition a été téléchargée vingt mille fois. Bon, dix-neuf mille par des journalistes qui cherchaient la faute de calcul. Il en reste mille. On peut bâtir quelque chose avec mille personnes.','Your proposal got twenty thousand downloads. All right, nineteen thousand were journalists looking for an arithmetic error. That leaves a thousand. You can build something with a thousand people.'],next:'deal'},
 duck:{place:['Après le débat','After the debate'],speaker:'narrator',text:['Le rapport préliminaire compte soixante pages. Sa première recommandation est de définir le périmètre de la définition. Personne ne vous rappelle.','The preliminary report runs to sixty pages. Its first recommendation is to define the scope of the definition. Nobody calls back.'],next:'deal'},
 deal:{
  place:['Dernier train pour Saint-Agrafe','Last train to Saint-Agrafe'],speaker:'mayor',
  text:['Le conseil municipal hésite à vous recevoir. Le propriétaire veut entrer par la porte de devant et le syndicat veut savoir qui lui a donné la clé. La salle des fêtes ferme à vingt-deux heures. Quel accord mettez-vous sur la table ?','The council is hesitating over whether to see you. The owner wants to use the front door and the union wants to know who gave him the key. Town hall closes at ten. What deal do you bring to the table?'],
  choices:[
   {id:'broker',label:['Faire signer un accord commun avant la fermeture','Get both sides to sign a deal before closing'],next:'rehearsal',approach:'compromise',trust:2,base:1,result:['Les deux signatures sont sur la même page. Le gardien accepte de vous laisser éteindre.','Both signatures make it onto one page. The caretaker lets you turn out the lights.']},
   {id:'assembly',label:['Laisser les salariés soumettre leur plan au vote','Let the workers put their plan to a vote'],next:'rehearsal',approach:'workers',base:2,result:['L’assemblée envoie une délégation au congrès. Elle demande des chaises qui ne soient pas derrière la caméra.','The assembly sends a delegation to the convention. They ask for seats that aren’t behind the camera.']},
   {id:'mayors',label:['Faire porter l’accord par les maires du secteur','Put the local mayors in charge of the deal'],next:'rehearsal',approach:'local',trust:1,base:2,result:['Les maires se présentent ensemble. Pour une fois, personne ne leur demande lequel est le titulaire.','The mayors turn up together. For once nobody asks which one is in charge.']}
  ]
 },
 rehearsal:{
  place:['Répétition du congrès','Convention rehearsal'],speaker:'candidate',profileLine:'rehearsal',
  text:['Le pupitre a été livré avec une plaque amovible pour le nom. C’est pratique, a dit le fournisseur, sans comprendre pourquoi c’était la dernière chose à dire. À vous de décider ce qu’on répète.','The lectern arrived with a removable nameplate. Convenient, the supplier said, unaware this was the last thing to say. You decide what gets rehearsed.'],
  choices:[
   {id:'defer',label:['Répéter une annonce portée uniquement par le candidat','Rehearse a statement led by the candidate alone'],next:'decision',approach:'credit',trust:2,result:['Le candidat vous réserve une place en coulisses. L’endroit idéal pour entendre les applaudissements.','The candidate saves you a spot backstage. The perfect place to hear the applause.']},
   {id:'rush',label:['Sortir votre plan avant la répétition générale','Release your plan before the dress rehearsal'],next:'decision',approach:'speed',trust:1,base:1,result:['Votre plan passe au journal avant que le staff ait pu choisir la police du titre.','Your plan makes the news before the staff has picked the headline font.']},
   {id:'challenge',label:['Répéter une confrontation ouverte sur le bilan','Rehearse an open challenge to the campaign record'],next:'decision',approach:'confront',base:2,result:['Un conseiller demande que vous gardiez cette énergie pour le congrès. Vous le prenez au mot.','An adviser asks you to save that energy for the convention. You take them at their word.']}
  ]
 },
 decision:{
  place:['Congrès de campagne','Campaign convention'],speaker:'narrator',
  text:['Le congrès doit confirmer son investiture ce soir. La mairie vous a réservé une place au premier rang. Votre équipe a laissé deux discours dans votre dossier. L’un commence par « Merci de votre confiance ». L’autre aussi.','The convention confirms its nominee tonight. The mayor has saved you a front-row seat. Your team left two speeches in your folder. One opens with “Thank you for your confidence.” So does the other.'],
  choices:[
   {id:'minister',label:['Rester dans l’équipe et négocier un ministère','Stay on the team and negotiate a cabinet post'],route:'minister'},
   {id:'president',label:['Demander l’investiture pour vous-même','Seek the presidential nomination yourself'],route:'president'}
  ]
 },
 portfolio:{
  place:['Après la victoire','After the victory'],speaker:'candidate',
  text:['On a le soutien des maires et une avance dans les sondages. Je peux vous proposer l’Industrie ou les Relations avec le Parlement. Dans un cas, vous retrouverez les trombones. Dans l’autre, vous passerez votre temps à les compter.','We have the mayors behind us and a lead in the polls. I can offer you Industry or Parliamentary Relations. One gets you back to the paperclips. The other gets you counting them.'],
  choices:[
   {id:'industry',label:['Choisir le ministère de l’Industrie','Choose the Ministry of Industry'],next:'industry'},
   {id:'parliament',label:['Choisir les Relations avec le Parlement','Choose Parliamentary Relations'],next:'parliament'}
  ]
 },
 industry:{place:['Soir du second tour','Runoff night'],speaker:'narrator',title:['Ministre de l’Industrie','Minister for Industry'],text:['Votre candidat remporte le second tour et vous nomme à l’Industrie. La maire de Saint-Agrafe vous attend lundi à sept heures devant l’usine. Elle vous a même gardé le casque qui était sur la photo de campagne.','Your candidate wins the runoff and appoints you to Industry. Saint-Agrafe’s mayor expects you at the factory at seven on Monday. She even kept the hard hat from the campaign photo.']},
 parliament:{place:['Soir du second tour','Runoff night'],speaker:'narrator',title:['Ministre des Relations avec le Parlement','Minister for Parliamentary Relations'],text:['Votre candidat remporte le second tour. Votre premier texte de loi fait une page. Le Parlement y dépose huit cent douze amendements, dont un qui supprime le mot « et ». Vous avez jusqu’à jeudi.','Your candidate wins the runoff. Your first bill is one page long. Parliament files eight hundred and twelve amendments, including one to delete the word “and.” You have until Thursday.']},
 president:{place:['Soir du second tour','Runoff night'],speaker:'narrator',title:['À l’Élysée','Into the Élysée'],text:['Les soutiens réunis depuis janvier ont tenu jusqu’au vote. Vous remportez le second tour à cinquante voix près. Votre premier appel est pour Saint-Agrafe. La maire décroche avant la première sonnerie. « Vous avez toujours mon numéro. J’espère que vous avez gardé le dossier. »','The support you built since January held through the vote. You win the runoff by fifty votes. Your first call is to Saint-Agrafe. The mayor picks up before the first ring. “You still have my number. I hope you kept the file.”']},
 adviser:{place:['Soir du second tour','Runoff night'],speaker:'narrator',title:['Conseil sans portefeuille','Adviser without portfolio'],text:['Votre candidat a remporté l’élection, mais les ministères sont déjà répartis. On vous propose une mission de coordination interministérielle. Vous demandez entre quels ministères. On vous répond que c’est précisément l’objet de la mission.','Your candidate won the election, but the cabinet posts are spoken for. You’re offered a cross-departmental coordination role. You ask which departments. They tell you that’s exactly what the role is meant to establish.']},
 backbench:{place:['Soir du second tour','Runoff night'],speaker:'narrator',title:['Retour au fond de la salle','Back of the room'],text:['Vos soutiens n’ont pas suffi à remporter l’élection. Votre ancienne équipe vous propose un badge d’invité pour la prochaine réunion. Vous demandez si vous serez à la table. « Sur la liste », vous répond-on.','Your support fell short of winning the election. Your former team offers you a guest badge for the next meeting. You ask whether you’ll have a seat at the table. “You’ll be on the list,” they say.']}
}

const mediaForNovel=typeof module==='undefined'?novelMedia:require('./novel-media.js').novelMedia
const effectForNovel=typeof module==='undefined'?novelMediaEffect:require('./novel-media.js').novelMediaEffect
const vectorsForNovel=typeof module==='undefined'?novelFactionVectors:require('./novel-media.js').novelFactionVectors
const roadForNovel=typeof module==='undefined'?{buildNovelRoad,novelDates}:require('./novel-road.js')
const makeNovelRoad=roadForNovel.buildNovelRoad
const electionForNovel=typeof module==='undefined'?{nominationMinimum,startNovelElection,updateNovelElection,syncNovelPolls,novelPolls,novelIndependent,startNovelRunoff,updateNovelRunoff}:require('./novel-election.js')
const novelStory=makeNovelRoad(novelOpening,mediaForNovel)
novelStory.teamLost={...novelStory.backbench,date:[4,24],title:['La campagne s’arrête','The campaign ends'],text:['Votre candidat ne remporte pas l’élection. Vous rangez les dossiers du ministère qui aurait pu être le vôtre. La maire de Saint-Agrafe demande malgré tout des nouvelles du projet.','Your candidate loses the election. You file away the plans for the ministry that might have been yours. The mayor of Saint-Agrafe still calls to ask about the project.']}

novelStory.firstRoundLost={...novelStory.backbench,date:[4,10],title:['Élimination au premier tour','First-round elimination'],text:['La campagne ne figure pas parmi les deux premières. La maire vous appelle avant la fin du dépouillement : le dossier de l’usine existe toujours, même si les affiches vont disparaître.','Your campaign finishes outside the top two. The mayor calls before the count is over: the factory file still exists, even if the posters are coming down.']}
novelStory.president={...novelStory.president,text:['Les soutiens réunis depuis janvier ont tenu jusqu’au vote. Vous remportez le second tour. Votre premier appel est pour Saint-Agrafe. La maire décroche avant la première sonnerie. « Vous avez toujours mon numéro. J’espère que vous avez gardé le dossier. »','The support you built since January held through the vote. You win the runoff. Your first call is to Saint-Agrafe. The mayor picks up before the first ring. “You still have my number. I hope you kept the file.”']}
const adviserStory=typeof module==='undefined'?novelAdvisers:require('./novel-advisers.js')
Object.assign(novelStory,adviserStory.scenes)
novelStory.portfolioReserved={...novelStory.portfolio,date:[4,24],text:[
 'Paul a gardé votre accord écrit. Il prend l’Industrie. Il reste les Relations avec le Parlement. « Vous vouliez des signatures, dit-il. En voilà huit cent douze, sur autant d’amendements. »',
 'Paul kept your written agreement. Industry is his. Parliamentary Relations is still open. “You wanted signatures,” he says. “Here are eight hundred and twelve, each on a different amendment.”'
],choices:novelStory.portfolio.choices.filter(c=>c.id==='parliament')}
// Reconstruct consequences from saved choice IDs, without adding steps to old paths.
function campaignDebt(history,id,choice){
 const took=key=>history.some(e=>e.choice?.id===key)
 if(id.startsWith('marchNightTV-')){
  if(took('townDeal'))return choice.approach==='local'
   ?[2,'Paul passe le micro aux maires comme promis. Ils signent sur le plateau.','Paul hands the mayors the mic as promised. They sign on air.']
   :[-2,'Les maires diffusent votre promesse de leur céder le plateau. Le fauteuil reste vide.','The mayors play your promise of airtime. Their chair stays empty.']
  if(took('forward')&&choice.approach==='discipline')return [-2,'La régie retrouve le courriel que vous avez publié. Le chiffre ne correspond plus.','The producer pulls up the email you released. Your new figure does not match.']
  if(took('shield')&&choice.approach!=='confront')return [1,'Inès rend la pareille. Ses notes déjouent une question piège.','Inès returns the favour. Her notes get you through a trick question.']
  if(took('blame'))return [-1,'La rédaction appelle vos deux anciens alibis. Ils ont gardé vos textos.','The editor calls the two people you blamed. They kept your texts.']
 }
 if(id.startsWith('aprilCoalition-')){
  if(took('patronage')&&choice.approach==='compromise')return [-2,'Annexe 4, la liste de Paul. Les élus écartés la publient avant vous.','Appendix four is Paul’s list. The excluded mayors publish it first.']
  if(took('openCall')&&choice.approach==='compromise')return [2,'Le jury indépendant publie les dossiers. Même les perdants défendent la procédure.','The independent panel releases its files. Even the losers defend the process.']
 }
 if(id==='lastField'&&took('promise'))return choice.approach==='local'
  ?[2,'La maire ressort le planning de janvier. Votre appel sauve la dernière permanence.','The mayor unfolds January’s schedule. Your call saves the last field office.']
  :[-1,'La maire laisse sonner votre téléphone devant les caméras.','The mayor lets your phone ring on live TV.']
 return null
}
function readNovel(path,profile,candidate=0,legacy=false){
 const team=legacy?null:{ines:0,paul:0}
 let id='interview',trust=0,base=0,route=null,marchSupport=null,nomination=null
 const history=[],approval=[35,35,35,35,35,35]
 // Candidate-specific difficulty offsets counteract the differing number
 // of compatible story choices; they are fictional game difficulty values.
 const trustOffset={2:-3,4:4,7:-3,10:2,13:-2,14:-4,21:-4}[candidate]??0
 const goals={trust:profile.trust+26+trustOffset,base:profile.base+41}
 const campaign=electionForNovel.startNovelElection(candidate)
 electionForNovel.syncNovelPolls(campaign,route)
 let dateKey='1,1',dateOpening=electionForNovel.novelPolls(campaign,route),previousDatePolls=null
 const copyRatings=()=>campaign.ratings.map(row=>row.map(pair=>pair.slice()))
 let dateRatings=copyRatings(),previousRatings=null
 function advanceDate(){
  const scene=novelStory[id],key=String(scene.date??roadForNovel.novelDates[id])
  if(key!==dateKey){
   previousRatings=dateRatings;dateRatings=copyRatings()
   previousDatePolls=dateOpening
   dateOpening=electionForNovel.novelPolls(campaign,route,false,nomination)
   dateKey=key
  }
 }
 for(const step of path){
  if(!Object.hasOwn(novelStory,id))return null
  const scene=novelStory[id]
  if(scene.next&&step==='continue'){
   history.push({id})
   id=team?adviserStory.branch(scene.next,team,route):scene.next
   advanceDate()
   continue
  }
  const choice=scene.choices?.find(option=>option.id===step)
  if(!choice)return null
  const independent=route==='president'
  const reaction=independent?0:profile.likes.includes(choice.approach)?1:profile.red===choice.approach?-1:0
  let trustChange=choice.id==='duck'?-2:independent?0:(choice.trust??0)+reaction*(reaction<0?2:1)
  const coverage=choice.outlet?effectForNovel(choice.outlet,choice.approach):null
  let baseChange=(choice.id==='duck'?-2:choice.base??0)+(reaction<0&&choice.base?1:0)+(coverage?.reaction??0)
  let callback=0
  if(id==='crisis'){
   const promise=history.find(entry=>entry.id==='briefing')?.choice?.id
   // A public pledge makes evasion costly; a previously documented plan
   // is worth more when the player returns to it during the crisis.
   callback=choice.id==='duck'&&promise==='promise'?-2:choice.id==='publish'&&promise==='negotiate'?2:choice.id==='loyal'&&promise==='promise'?1:0
   baseChange+=callback
  }
  const debt=team&&campaignDebt(history,id,choice)
  if(debt){
   baseChange+=debt[0]
   if(!independent)trustChange+=Math.sign(debt[0])
  }
  const vector=coverage?.delta??vectorsForNovel[choice.approach]
  const factionChanges=vector?.map((value,i)=>{
   const next=Math.max(0,Math.min(100,approval[i]+value))
   const change=next-approval[i]
   approval[i]=next
   return change
  })
  const entry={id,choice,debt,trustChange,baseChange,reaction,coverage,factionChanges,independent,callback}
  if(choice.advice){
   const {ines,paul,signatures}=choice.advice
   team.ines+=ines
   team.paul+=paul
   const runner=independent?campaign.personal:campaign.team
   runner.endorsements+=signatures
   runner.strength=Math.max(.3,runner.strength+.55*(independent?baseChange:trustChange)+.2*baseChange)
   electionForNovel.syncNovelPolls(campaign,route,nomination)
  }
  history.push(entry)
  electionForNovel.updateNovelElection(campaign,entry,route,nomination)
  trust+=trustChange
  base+=baseChange
  if(campaign.runoff)electionForNovel.updateNovelRunoff(campaign,route,route==='president'?base:trust)
  if(choice.route){route=choice.route;marchSupport=base;electionForNovel.syncNovelPolls(campaign,route)}
  if(choice.next==='rehearsal'){
   const runner=route==='president'?campaign.personal:campaign.team
   nomination=runner.endorsements>=electionForNovel.nominationMinimum
   id=nomination?'rehearsal':'unqualified'
   electionForNovel.syncNovelPolls(campaign,route,nomination)
  }else if(choice.next==='roundOne'){
   electionForNovel.startNovelRunoff(campaign,route,route==='president'?base:trust,route==='president'?goals.base:goals.trust-2)
   id=campaign.runoff.qualified?'roundOne':'firstRoundLost'
  }else if(choice.finish){
   const rows=electionForNovel.novelPolls(campaign,route,false,nomination)
   const runner=route==='president'?electionForNovel.novelIndependent:candidate
   const leading=rows[0].id===runner
   const viableBid=leading
   id=route==='minister'?(leading?(trust>=goals.trust?'portfolio':'adviser'):'teamLost'):(viableBid?'president':'backbench')
   if(id==='portfolio'&&history.some(e=>e.choice?.id==='withdraw'))id='portfolioReserved'
  }else id=team&&!scene.adviser?adviserStory.branch(choice.next,team,route):choice.next
  advanceDate()
 }
 let scene=novelStory[id]
 if(team&&['president','industry','parliament'].includes(id)&&team.ines>0&&team.paul>0&&history.some(e=>e.choice?.id==='shareStage')){
  scene={...scene,text:[scene.text[0]+' À minuit, Inès et Paul ouvrent un bureau commun dans l’usine. Sur la porte, trois noms. Le vôtre est au milieu.',scene.text[1]+' At midnight Inès and Paul open a joint office at the factory. Three names on the door. Yours is in the middle.']}
 }
 return {id,scene,history,trust,base,route,marchSupport,approval,goals,campaign,nomination,previousDatePolls,previousRatings,team}
}

if(typeof module!=='undefined')module.exports={readNovel}
