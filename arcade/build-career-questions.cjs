const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const {events,factions} = require('../engine.js')

const read = name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8')
const english = vm.runInNewContext(read('language.js')+'\nenglish')
const categories = [
 ['Politique sociale','Social policy'],
 ['Géopolitique','Geopolitics'],
 ['Économie','Economics']
]
const settings = [
 ['On vous demande une proposition lors d’une réunion publique.','You’re asked for a proposal at a public meeting.'],
 ['Votre conseil municipal prépare un vœu destiné au gouvernement. Quelle ligne défendrez-vous ?','Your council is preparing a motion addressed to the government. What position will you defend?'],
 ['Une commission de l’Assemblée vous demande de défendre une mesure.','A National Assembly committee asks you to champion a policy.'],
 ['Le gouvernement doit annoncer une position commune après le conseil des ministres.','The government must announce a position after the cabinet meeting.'],
 ['Votre adversaire vient de présenter sa réponse. Le modérateur vous demande de trancher.','Your opponent has just given their answer. The moderator asks where you stand.']
]
const economic = new Set([0,1,4,9,16,18,20,24,26,28,30,32,36,38,39,40,44,46,47,48,50,54,75,77,79,80,81])
const later = {
 7:2011,8:2018,22:2018,24:2010,27:2010,28:2010,38:2010,44:2010,47:2010,
 55:2010,61:2010,65:2010,69:2005,70:2010,77:2010,82:2010
}
const topics = events.map((event,index)=>{
 const [title,question,...options] = event
 const [enTitle,enQuestion,...enOptions] = english.events[index]
 return {
  title:[title,enTitle],prompt:[question,enQuestion],
  category:event[5]?1:economic.has(index)?2:0,from:later[index]??2000,
  answers:options.slice(0,3).map(([fr,...effects],i)=>({text:[fr,enOptions[i]],effects}))
 }
})

const livestream = topics[events.findIndex(([title])=>title==='Le direct de Squeezie')]
livestream.prompt = [
 'Pendant le direct de Squeezie, le public vous demande comment donner plus de pouvoir aux citoyens. Quelle réforme annoncez-vous ?',
 'During Squeezie’s livestream, viewers ask how you would give citizens more say in government. Which reform would you announce?'
]
const participationReforms = [
 ['Abaisser l’âge du droit de vote de 18 à 16 ans pour toutes les élections.','Lower the voting age from 18 to 16 for all elections.'],
 ['Donner à un panel de citoyens tirés au sort le droit de proposer des amendements au budget, puis obliger les députés à voter sur ces propositions.','Let a randomly selected citizens’ panel propose budget amendments and require MPs to vote on them.'],
 ['Permettre aux citoyens de déclencher un référendum avec une pétition nationale, dont le résultat aurait force de loi.','Let citizens trigger a referendum through a national petition, with a legally binding result.']
]
livestream.answers.forEach((answer,index)=>{answer.text = participationReforms[index]})

const historical = [
 [2001,1,['Attentats du 11 septembre','September 11 attacks'],
  ['Les États-Unis cherchent des partenaires après les attentats. Quel soutien la France doit-elle proposer ?','The United States is seeking partners after the attacks. What support should France offer?'],
  [['Partager les renseignements via une cellule de liaison, avec contrôle parlementaire.','Share intelligence through a liaison team with parliamentary oversight.'],
   ['Financer l’aide aux civils et demander un mandat des Nations unies avant tout engagement armé.','Fund civilian aid and require a UN mandate before any military commitment.'],
   ['Renforcer les contrôles dans les aéroports français et coopérer aux enquêtes judiciaires.','Strengthen airport screening in France and cooperate on criminal investigations.']]],
 [2003,1,['Guerre d’Irak','Iraq War'],
  ['Au Conseil de sécurité, les États-Unis et le Royaume-Uni souhaitent une intervention en Irak. Quelle position défendez-vous ?','The United States and United Kingdom are pressing for intervention in Iraq at the Security Council. What position do you defend?'],
  [['Prolonger les inspections de l’ONU et demander un rapport public sur les sites inspectés.','Extend UN inspections and request a public report on inspected sites.'],
   ['Refuser de soutenir l’invasion et préparer une aide humanitaire aux civils.','Oppose the invasion and prepare humanitarian aid for civilians.'],
   ['Accepter de réexaminer une intervention seulement après un nouveau vote du Conseil de sécurité.','Reconsider intervention only after a fresh Security Council vote.']]],
 [2008,2,['Crise des subprimes','Subprime mortgage crisis'],
  ['Les banques restreignent le crédit après la crise financière. Quelle intervention publique défendez-vous ?','Banks are tightening lending after the financial crash. What intervention do you support?'],
  [['Garantir les prêts aux PME viables sous condition de maintien de l’emploi.','Guarantee loans to viable small businesses that maintain employment.'],
   ['Recapitaliser les banques contre des actions publiques et suspendre les dividendes.','Recapitalise banks in exchange for public equity and suspend dividends.'],
   ['Financer des reports d’échéances pour les ménages surendettés.','Fund payment deferrals for over-indebted households.']]],
 [2010,2,['Crise de la dette dans la zone euro','Eurozone debt crisis'],
  ['Les pays de la zone euro débattent d’un soutien financier à la Grèce. Quelles conditions proposez-vous ?','Eurozone governments are debating financial support for Greece. What terms do you propose?'],
  [['Accorder des prêts communs à taux réduit en protégeant les dépenses de santé.','Offer joint low-interest loans while protecting health spending.'],
   ['Subordonner les prêts à des objectifs budgétaires publiés chaque trimestre.','Tie loans to budget targets published every quarter.'],
   ['Négocier un allongement des échéances avec les créanciers avant de débloquer de nouveaux prêts.','Negotiate longer maturities with creditors before releasing new loans.']]],
 [2015,0,['Attentats de janvier et de novembre','January and November attacks in France'],
  ['Après les attentats, les collectivités demandent des moyens supplémentaires. Quelle priorité proposez-vous ?','After the attacks, local authorities ask for more resources. What should come first?'],
  [['Financer des permanences d’aide psychologique et juridique pour les victimes.','Fund walk-in psychological and legal support for victims.'],
   ['Former les agents des lieux publics à l’évacuation et aux premiers secours.','Train staff at public venues in evacuation and first aid.'],
   ['Renforcer la prévention locale avec les associations et publier un bilan indépendant.','Expand prevention work with local groups and commission an independent review.']]],
 [2018,0,['Mouvement des Gilets jaunes','Yellow Vests movement'],
  ['La hausse prévue de la fiscalité sur les carburants mobilise des ménages dépendants de la voiture. Quelle réponse défendez-vous ?','A planned fuel tax increase has mobilised car-dependent households. What response do you support?'],
  [['Geler la hausse et financer des lignes de bus dans les zones mal desservies.','Freeze the rise and fund bus routes in underserved areas.'],
   ['Maintenir la hausse et reverser les recettes aux ménages modestes qui dépendent de la voiture.','Keep the rise and rebate the revenue to low-income car-dependent households.'],
   ['Échelonner la hausse et financer la conversion des véhicules des petits rouleurs.','Phase in the rise and fund vehicle replacements for low-mileage drivers.']]],
 [2020,0,['Pandémie de Covid-19','COVID-19 pandemic'],
  ['Pendant le confinement, l’isolement et les fermetures fragilisent les habitants. Quel soutien local défendez-vous ?','During lockdown, isolation and closures are hurting residents. What local support do you back?'],
  [['Financer la livraison de courses et de médicaments aux habitants isolés.','Fund grocery and medicine deliveries for isolated residents.'],
   ['Prêter des ordinateurs aux élèves sans équipement et financer des permanences téléphoniques.','Lend computers to pupils without devices and fund telephone support.'],
   ['Soutenir des points de retrait pour les petits commerces avec des créneaux espacés.','Support timed collection points for small shops.']]]
]
for(const [year,category,title,prompt,choices] of historical){
 const effects = [[3,2,4,0,-1,0],[-1,1,2,4,3,0],[1,0,-1,2,3,4]]
 topics.push({year,category,title,prompt,answers:choices.map((text,i)=>({text,effects:effects[i]}))})
}

const questions = topics.flatMap((topic,index)=>settings.map((setting,role)=>({
 id:index*settings.length+role,role,category:topic.category,year:topic.year,from:topic.from,
 title:topic.title,prompt:topic.prompt.map((text,lang)=>setting[lang]+' '+text),answers:topic.answers
})))
const bank = {factions:factions.map((name,index)=>[name,english.factions[index]]),categories,questions}
const literal = `{
 factions: ${JSON.stringify(bank.factions)},
 categories: ${JSON.stringify(bank.categories)},
 questions: [
 ${bank.questions.map(question=>JSON.stringify(question)).join(',\n ')}
 ]
}`
fs.writeFileSync(path.join(__dirname,'career-questions.js'),
 `// Generated by arcade/build-career-questions.cjs.\nconst careerBank = ${literal}\n`)

let markdown = `# Le Poste — Questions et réponses / Questions and answers\n\n${questions.length} questions jouables, en français et en anglais. Chaque sujet a cinq mises en situation et trois réponses politiques. Les réponses sont des choix de jeu.\n\n`
for(const question of questions){
 markdown += `## ${String(question.id+1).padStart(3,'0')}. ${question.title[0]} · ${question.title[1]}\n\n`
 markdown += `**${categories[question.category].join(' / ')}${question.year?' · '+question.year:''}**\n\n`
 for(const [lang,name] of ['FR','EN'].entries()){
  markdown += `**${name}** — ${question.prompt[lang]}\n\n`
  markdown += question.answers.map((answer,index)=>`${index+1}. ${answer.text[lang]}\n`).join('')+'\n'
 }
}
fs.writeFileSync(path.join(__dirname,'..','LE_POSTE_QUESTIONS.md'),markdown.trimEnd()+'\n')
