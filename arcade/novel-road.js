'use strict'
// Date, venue, briefing, next scene, invited desks, then the available answers.
const roadChapters={
 localPact:[[1,10],['Les chaises de la mairie','Chairs at town hall'],[
  "Les maires réclament trois mesures urgentes. Par quoi commencez-vous ?",
  "The mayors want three urgent measures. Where do you start?"
 ],'pressLaunch',[],[
  ['local',['Faire signer une liste d’urgences par les maires','Ask the mayors to sign a list of priorities'],1,2],['figures',['Chiffrer les trois demandes avant de promettre','Cost all three requests before promising'],2,1],['credit',['Réserver l’annonce au candidat','Save the announcement for the candidate'],3,0]
 ]],
 pressLaunch:[[1,15],['Premier entretien écrit','First print interview'],[
  "Comment prouver que votre plan pour l’usine tient la route ?",
  "How will you show the factory plan is credible?"
 ],'briefing',['univers','noces','quotidien'],[
  ['figures',['Présenter les coûts et publier le calendrier','Present the costs and publish a timetable'],1,1],['local',['Laisser les communes dresser elles-mêmes le bilan','Give the towns a say in the review'],1,2],['confront',['Disputer publiquement les chiffres de la préfecture','Publicly challenge the prefecture’s figures'],0,2]
 ]],
 workshop:[[1,27],['Le comité d’usine','Factory committee'],[
  "Le chauffage lâche et les emplois sont menacés. Que proposez-vous au comité d’usine ?",
  "The heating has failed and jobs are at risk. What do you offer the factory committee?"
 ],'leak',[],[
  ['workers',['Donner au comité d’usine un droit de contrôle','Give the workers’ committee a formal say'],1,2],['compromise',['Négocier ensemble la formation et la nouvelle chaudière','Negotiate retraining and a new boiler together'],2,1],['speed',['Exiger une réponse publique avant la fin de la journée','Demand a public answer before the end of the day'],2,1]
 ]],
 leakPress:[[2,7],['Les pièces du dossier','The source documents'],[
  "Un tableau interne a fuité. À qui allez-vous confier le dossier ?",
  "An internal spreadsheet leaked. Who gets to see the files?"
 ],'europe',['apart','lucarne','economie'],[
  ['figures',["Des experts indépendants vérifieront les comptes.", "Independent auditors will check the accounts."],1,1],['discipline',["Seule notre équipe verra les notes. Nous publierons ses conclusions.", "Only our team will see the notes. We’ll publish its findings."],2,0],['workers',["Les salariés auront les documents en premier.", "Workers will see the documents first."],0,2]
 ]],
 europe:[[2,11],['Le coût vu de l’étranger','The cost from abroad'],[
  "Comment défendre le sauvetage de l’usine auprès de vos voisins européens ?",
  "How would you defend the factory rescue to your European neighbours?"
 ],'studioPrep',['oldyork','financial','spiegel'],[
  ['figures',['Publier le coût par emploi et les clauses de remboursement','Publish the cost per job and the clawback terms'],1,2],['workers',['Expliquer la crise à partir du trajet des salariés','Tell the story through the workers’ commute'],0,2],['compromise',['Défendre un accord européen et un financement local','Make the case for a European deal with local funding'],2,1]
 ]],
 studioPrep:[[2,17],['Premier plateau','First TV appearance'],[
  "Le public doute de vos chiffres. Comment le convaincre en direct ?",
  "Viewers doubt your figures. How will you convince them on air?"
 ],'crisis',['deux','trois','direct'],[
  ['local',['Faire raconter la journée par la salariée','Let the worker describe a day on shift'],1,2],['figures',['Redessiner le graphique à l’antenne','Redraw the chart live'],1,1],['speed',['Annoncer un rendez-vous dès demain matin','Announce a meeting first thing tomorrow'],2,1]
 ]],
 febRoundtable:[[2,23],['La semaine des alliances','Alliance week'],[
  "Les maires veulent rejoindre la campagne. Comment officialiser leur soutien ?",
  "The mayors want to join the campaign. How do you make it official?"
 ],'deal',[],[
  ['compromise',['Signer un socle commun avec plafond et contrôle','Sign a common platform with a cap and oversight'],2,2],['credit',['Laisser le candidat annoncer seul les ralliements','Let your candidate announce the endorsements alone'],3,0],['local',['Recueillir personnellement les soutiens des maires','Collect the mayors’ endorsements in your own name'],0,3]
 ]],
 febEnd:[[2,27],['La dernière une avant mars','One last front page before March'],[
  "Avant le congrès du 1er mars, quel message voulez-vous faire passer ?",
  "What do you want voters to hear before the March convention?"
 ],'decision',['delivrance','enclume','croisade'],[
  ['discipline',["Notre équipe annoncera sa décision ensemble le 1er mars.", "Our team will announce its decision together on March 1."],2,0],['workers',["Voici les garanties que nous avons données aux salariés.", "Here are the guarantees we gave the workers."],0,2],['confront',["J’ai défendu cette usine. Je peux aussi porter ce projet.", "I fought for this factory. I can lead this campaign too."],0,3]
 ]],
 soloStart:[[3,3],['Votre nom sur le formulaire','Your name on the form'],[
  "Vous partez en solo. Quelle est votre première démarche ?",
  "You’re running independently. What is your first move?"
 ],'marchProfile',[],[
  ['local',['Transformer les promesses des maires en signatures','Turn the mayors’ promises into signatures'],0,3],['workers',['Monter un comité de soutien ouvert aux salariés','Build a support committee open to workers'],0,2],['speed',['Déclarer votre candidature avant la conférence adverse','Declare before your former team’s press conference'],0,2]
 ]],
 teamStart:[[3,3],['Le service des signatures','The signatures desk'],[
  "Comment allez-vous obtenir les 500 parrainages de votre candidat ?",
  "How will you secure 500 endorsements for your candidate?"
 ],'marchProfile',[],[
  ['credit',['Demander les signatures au nom du candidat','Ask for signatures in your candidate’s name'],3,0],['local',['Faire une tournée avec les maires qui vous connaissent','Tour with the mayors who already know you'],1,2],['figures',['Envoyer le contrat public avant de solliciter une signature','Send the public contract before requesting signatures'],2,1]
 ]],
 marchProfile:[[3,8],['Le grand portrait','The long interview'],[
  "À qui doit-on les progrès de l’usine ?",
  "Who deserves credit for the factory’s progress?"
 ],'marchInvest',['univers','delivrance','oldyork'],[
  ['credit',["C’est le résultat du travail de toute l’équipe.", "The whole team made it happen."],2,1],['workers',["Les salariés ont trouvé la solution. Écoutons-les.", "The workers found the solution. Let’s hear from them."],1,2],['figures',["Notre suivi public indique qui a tenu chaque engagement.", "Our public tracker shows who delivered on each pledge."],1,2]
 ]],
 marchInvest:[[3,13],['La contre-enquête','The fact-check'],[
  "Deux versions du budget circulent. Comment lever le doute ?",
  "Two budgets are circulating. How will you clear this up?"
 ],'marchNightTV',['apart','sceptre','economie'],[
  ['figures',['Corriger le tableau et donner la feuille de calcul','Correct the table and release the spreadsheet'],1,2],['discipline',['Garder une réponse commune en attendant le contrôle','Stick to one campaign answer pending review'],2,0],['confront',['Commander un audit public de tous les financeurs','Demand a public audit of everyone funding the deal'],0,2]
 ]],
 marchNightTV:[[3,18],['La grande émission du soir','Prime-time television'],[
  "Que dites-vous aux habitants de Saint-Agrafe qui peinent à boucler le mois ?",
  "What do you say to families in Saint-Agrafe struggling to make ends meet?"
 ],'marchClimate',['tfer','cquoi','six'],[
  ['discipline',["Nous plafonnerons le repas à trois euros.", "We’ll cap lunch at three euros."],2,1],['local',["Les maires et moi négocierons un tarif réduit pour le bus.", "The mayors and I will negotiate cheaper bus fares."],1,2],['confront',["On nous réclame encore une promesse. La cantine a déjà baissé ses prix.", "You want another promise. We’ve already cut canteen prices."],0,2]
 ]],
 marchClimate:[[3,23],['Le dossier de la chaudière','The boiler dossier'],[
  "L’usine doit changer de chaudière. Quelle garantie offrez-vous ?",
  "The factory needs a new boiler. What guarantee can you give?"
 ],'marchRegional',['arte','observer','spiegel'],[
  ['workers',['Garantir les salaires pendant la transition','Guarantee wages during the conversion'],1,2],['compromise',['Partager investissement et contrôle avec la commune','Share investment and oversight with the town'],2,1],['figures',['Publier les économies d’énergie et le plan d’entretien','Publish the energy savings and maintenance schedule'],1,2]
 ]],
 marchRegional:[[3,28],['La France des correspondants','Local correspondents day'],[
  "Qui décidera des projets dans chaque région ?",
  "Who will decide which projects go ahead in each region?"
 ],'rehearsal',['est','quotidien','trois'],[
  ['local',["Nous déciderons avec les élus locaux, calendrier en main.", "We’ll agree on a schedule with local officials."],1,2],['figures',["L’État choisira selon les mêmes critères partout.", "The government will apply the same criteria nationwide."],2,1],['compromise',["Chaque région décidera dans les limites du budget commun.", "Each region will decide within the shared budget."],2,1]
 ]],
 aprilDuel:[[4,5],['L’entretien de la dernière chance','The last-chance interview'],[
  "Votre rival vous accuse de changer de discours selon le public. Que répondez-vous ?",
  "Your rival says you change your story for every audience. How do you respond?"
 ],'roundOne',['lci','tmc','direct'],[
  ['confront',["Je change d’exemples, pas de cap.", "I change my examples, not my policies."],0,3],['figures',["Comparez les contrats de janvier et d’avril. Les garanties sont les mêmes.", "Compare the January and April contracts. The guarantees match."],2,1],['discipline',["Parlons du programme. Les salariés veulent savoir si l’usine restera ouverte.", "Let’s discuss the plan. Workers want to know if the factory will stay open."],2,1]
 ]],
 roundOne:[[4,10],['Premier tour · bureau de campagne','First round · campaign office'],[
  "Vous passez au second tour. Qui fixe les conditions des alliances ?",
  "You made the runoff. Who sets the terms for alliances?"
 ],'aprilCoalition',[],[
  ['compromise',['Poser trois conditions publiques à tout ralliement','Set three public conditions for every endorsement'],2,2],['credit',['Donner la priorité au mandat de votre équipe','Put your campaign team’s mandate first'],3,0],['workers',['Faire voter les priorités par les comités locaux','Let the local committees vote on priorities'],0,3]
 ]],
 aprilCoalition:[[4,15],['Les ralliements sous la loupe','Endorsements under scrutiny'],[
  "Qu’allez-vous rendre public sur les accords de second tour ?",
  "What will you disclose about your runoff deals?"
 ],'aprilFinalTV',['noces','croisade','lucarne'],[
  ['compromise',["Nous publierons tous les accords signés.", "We’ll publish every signed agreement."],2,2],['discipline',["Un communiqué commun résumera nos engagements.", "A joint statement will summarise our pledges."],2,0],['confront',["Je publierai aussi les concessions que nous avons refusées.", "I’ll also list the concessions we refused."],0,3]
 ]],
 aprilFinalTV:[[4,20],['Débat d’entre-deux-tours','The runoff debate'],[
  "Vous avez vingt secondes. Sur quoi les électeurs pourront-ils vous juger ?",
  "You have twenty seconds. What should voters judge you on?"
 ],'lastField',['deux','tfer','arte','cquoi'],[
  ['figures',["Jugez-nous sur les emplois, les salaires et le prix du bus.", "Judge us on jobs, wages and bus fares."],2,2],['local',["Dans cent jours, les maires feront le bilan en public.", "In a hundred days, the mayors will report back in public."],2,1],['workers',["Lundi, chaque salarié aura son planning et sa garantie de salaire.", "On Monday, every worker will get a rota and a pay guarantee."],1,2]
 ]],
 lastField:[[4,22],['Dernier jour de campagne','Last day of campaigning'],[
  "La maire attend toujours votre appel. Comment tenez-vous parole avant le scrutin ?",
  "The mayor is waiting for your call. How will you keep your word before the vote?"
 ],'voteNight',[],[
  ['local',['Fixer dès maintenant l’heure de votre rappel','Set a time to call back now'],1,2],['speed',['Rappeler tout de suite les volontaires et les mairies','Call the volunteers and town halls straight away'],2,1],['compromise',['Confirmer le même rendez-vous à tous les signataires','Confirm the same appointment with every signatory'],2,2]
 ]]
}

const novelDates={interview:[1,1],launch:[1,5],briefing:[1,21],promise:[1,22],negotiate:[1,22],refuse:[1,22],leak:[2,3],crisis:[2,20],loyal:[2,20],publish:[2,20],duck:[2,20],deal:[2,25],decision:[3,1],rehearsal:[4,1],unqualified:[4,1],voteNight:[4,24],portfolio:[4,24],industry:[4,24],parliament:[4,24],president:[4,24],adviser:[4,24],backbench:[4,24]}

function buildNovelRoad(castStory,media){
 const story={...castStory}
 const after={launch:'localPact',promise:'workshop',negotiate:'workshop',refuse:'workshop',leak:'leakPress',loyal:'febRoundtable',publish:'febRoundtable',duck:'febRoundtable',deal:'febEnd',rehearsal:'aprilDuel'}
 for(const [id,next] of Object.entries(after)){
  const scene=story[id]
  story[id]=scene.choices?{...scene,choices:scene.choices.map(choice=>({...choice,next}))}:{...scene,next}
 }
 for(const [id,[date,place,text,next,outlets,answers]] of Object.entries(roadChapters)){
  const choices=answers.map(([approach,label,trust,base])=>({id:approach,approach,label,trust,base,next}))
  story[id]={date,place,text,speaker:'narrator',choices}
  if(!outlets.length)continue
  story[id].text=[text[0]+' Choisissez un média.',text[1]+' Choose an outlet.']
  story[id].choices=outlets.map(outlet=>({id:outlet,label:[media[outlet][0],media[outlet][0]],next:id+'-'+outlet,outletPick:outlet}))
  for(const outlet of outlets){
   story[id+'-'+outlet]={date,place:[media[outlet][0],media[outlet][0]],speaker:'journalist',outlet,text,choices:choices.map(choice=>({...choice,outlet}))}
  }
 }
 story.decision={...story.decision,place:['Votre décision du 1er mars','Your March 1 decision'],text:[
  'À minuit, la permanence ferme son registre. Vous pouvez annoncer votre candidature et emporter les soutiens que vous avez réunis depuis janvier, ou rester et mener votre candidat jusqu’à l’Élysée. La maire ne signera pas deux fois. Dans le dossier posé devant vous, les deux discours commencent par « Merci de votre confiance ». La suite ne remercie pas les mêmes personnes.',
  'At midnight the campaign closes its register. You can run in your own name and take the support you’ve built since January, or stay and lead your candidate to the Élysée. The mayor will not sign twice. The two speeches in the folder both open with “Thank you for your confidence.” They go on to thank different people.'
 ],choices:[
  {id:'minister',label:['Soutenir votre candidat jusqu’à l’élection','Back your candidate through the election'],next:'teamStart',route:'minister'},
  {id:'president',label:['Lancer votre propre candidature','Launch your own presidential bid'],next:'soloStart',route:'president'}
 ]}
 story.voteNight={place:['Résultats du second tour','Runoff results'],speaker:'narrator',text:[
  'Le générique de vingt heures tourne en boucle. On a préparé un discours de victoire et un de défaite, en utilisant le même titre de fichier pour aller plus vite. La maire de Saint-Agrafe a attendu le dernier bureau avant de vous écrire. Son message ne comporte qu’une question : est-ce que vous avez toujours le dossier ? Les résultats définitifs arrivent enfin à l’écran.',
  'The eight o’clock theme is playing on a loop. The team prepared a victory speech and a concession speech, using the same filename to save time. The mayor of Saint-Agrafe waited for the last precinct to report before texting. Her message has one question: do you still have the file? The final results finally appear on screen.'
 ],choices:[{id:'result',label:['Voir le résultat','See the result'],finish:true}]}
 story.unqualified={place:['Clôture des parrainages','End of the endorsement period'],speaker:'narrator',title:['Le dossier reste au guichet','The application stops at the counter'],text:[
  'À la clôture, votre campagne n’atteint pas les 500 parrainages nécessaires. Le dossier ne passe pas le guichet et le nom ne figurera pas sur les bulletins. Le stagiaire demande s’il peut facturer les kilomètres en « expérience acquise ». Cette fois, personne ne lui trouve de formule plus rassurante.',
  'At the deadline your campaign has fallen short of the 500 endorsements needed to enter. The application is turned back and the name won’t appear on the ballot. The intern asks whether the mileage can be expensed as “experience gained.” For once nobody can think of a more reassuring way to put it.'
 ]}
 return story
}

if(typeof module!=='undefined')module.exports={buildNovelRoad,novelDates}
