'use strict'
// Fictional editorial desks. Reach uses the six factions in the first game’s order.
const novelMedia={
 univers:['L’Univers',['Institutionnel, centre gauche','Institutional, centre-left'],['figures','discipline'],['confront'],[1,2,3,3,1,0]],
 apart:['Média à Part',['Enquêtes, gauche indépendante','Investigative, independent left'],['figures','workers'],['credit','discipline'],[3,3,2,1,0,0]],
 noces:['Les Noces',['Droite conservatrice','Conservative right'],['discipline','local'],['workers'],[0,0,1,2,4,2]],
 delivrance:['Délivrance',['Gauche culturelle et sociale','Cultural and social left'],['workers','confront'],['credit'],[3,3,3,1,0,0]],
 croisade:['La Traversée',['Social, modéré, attaché aux compromis','Social affairs, moderate, consensus-minded'],['compromise','local'],['confront'],[0,1,3,3,2,0]],
 quotidien:['Le Quotidien des Rues',['Populaire, très local','Popular, strongly local'],['local','speed'],['credit'],[1,1,2,2,2,1]],
 est:['Est-Ouest France',['Régions et services publics','Regions and public services'],['local','compromise'],['credit'],[1,2,3,2,2,0]],
 sceptre:['L’Opinion du Sceptre',['Droite économique','Economic right'],['figures','speed'],['workers'],[0,0,1,3,4,1]],
 enclume:['L’Enclume',['Droite identitaire','Nationalist right'],['confront','discipline'],['compromise'],[0,0,0,0,2,5]],
 lucarne:['La Lucarne Enchaînée',['Satire et indiscrétions','Satire and inside stories'],['confront','figures'],['discipline','credit'],[2,2,2,2,1,1]],
 economie:['Les Bons Comptes',['Économie, chiffres vérifiables','Business, verifiable figures'],['figures','compromise'],['confront'],[0,1,2,4,3,0]],
 oldyork:['The Old York Times',['International, libéral progressiste','International, progressive liberal'],['figures','workers'],['confront'],[1,3,3,2,0,0]],
 observer:['The Nightly Observer',['International, climat et libertés','International, climate and civil liberties'],['workers','compromise'],['discipline'],[2,4,2,1,0,0]],
 financial:['The Fiscal Times',['International, marchés et finances publiques','International, markets and public finance'],['figures','discipline'],['confront'],[0,1,1,4,3,0]],
 spiegel:['Der Rückspiegel',['Europe, institutions et budgets','Europe, institutions and budgets'],['figures','compromise'],['speed'],[0,2,3,4,1,0]],
 tfer:['Télé Première',['Grand public, sécurité et pouvoir d’achat','Broad audience, security and cost of living'],['local','discipline'],['confront'],[1,1,2,2,3,2]],
 deux:['France Bis',['Service public, pluralisme et vérification','Public service, pluralism and fact-checking'],['figures','compromise'],['credit'],[1,2,3,3,1,1]],
 trois:['France Ter',['Service public, priorité aux régions','Public service, regional focus'],['local','workers'],['credit'],[2,2,2,2,2,1]],
 arte:['Art & Terre',['Culture, Europe et climat','Culture, Europe and climate'],['workers','figures'],['confront'],[1,4,3,2,0,0]],
 six:['Sixième Chaîne',['Vie quotidienne, solutions concrètes','Everyday life, practical solutions'],['speed','local'],['confront'],[1,1,2,2,2,1]],
 direct:['BFMobile',['Info continue, annonces et duel','Rolling news, announcements and conflict'],['speed','confront'],['compromise'],[1,1,2,2,2,2]],
 cquoi:['CQuoi News',['Plateaux conservateurs et identitaires','Conservative and nationalist panels'],['discipline','confront'],['workers'],[0,0,0,1,4,4]],
 lci:['La Chaîne des Initiés',['Débat institutionnel et international','Institutional and international debate'],['figures','discipline'],['speed'],[0,1,2,4,2,1]],
 tmc:['Télé Monte-Critique',['Talk-show, insolence et contre-pouvoirs','Talk show, irreverence and accountability'],['confront','workers'],['discipline'],[2,3,3,2,0,0]]
}

const novelFactionNames=['Communists','Greens','Social Democrats','Centrists','Conservatives','Nationalists']
const novelTVChannels=new Set(['tfer','deux','trois','arte','six','direct','cquoi','lci','tmc'])

function novelMediaFormat(key){
 return novelTVChannels.has(key)?'tv':'newspaper'
}

const novelMediaQuestions={
 univers:['Nous avons deux colonnes pour expliquer votre plan. Qui décide, et sur quoi peut-on le juger ?','We have two columns to explain your plan. Who decides, and what should readers judge it on?'],
 apart:['Le document que vous nous avez donné porte la mention « ne pas diffuser ». Qui d’autre l’a vu et que pouvons-nous publier ?','The document you gave us says “do not circulate.” Who else has seen it, and what may we publish?'],
 noces:['Votre engagement s’applique-t-il aussi quand il coûte cher ? Nos lecteurs veulent savoir jusqu’où iront les garanties.','Does your commitment still apply when it gets expensive? Our readers want to know how far the guarantees go.'],
 delivrance:['Vous avez cité les salariés. Lesquels pourraient prendre la parole à votre place, et que nous diraient-ils ?','You quoted the workers. Which ones could speak in your place, and what would they tell us?'],
 croisade:['Deux camps nous disent qu’un accord est possible. Quelle concession avez-vous réellement mise par écrit ?','Both sides say a deal is possible. What concession did you actually put in writing?'],
 quotidien:['Nos lecteurs veulent connaître le prix, la date et l’arrêt de bus. Vous avez une minute avant le bouclage.','Our readers want the price, the date and the bus stop. You have one minute before deadline.'],
 est:['Votre plan survit-il au trajet depuis Paris ? Dites ce que les mairies pourront décider elles-mêmes.','Does your plan survive the trip from Paris? Tell us what town halls will actually get to decide.'],
 sceptre:['Sur la dernière page, le mot « financé » n’est suivi que d’un astérisque. Qui règle la facture ?','On the final page, the word “funded” is followed only by an asterisk. Who pays the bill?'],
 enclume:['Vous dites que la décision sera locale. Nommez donc la personne qui pourra dire non à Paris.','You say the decision will be local. Name the person who will be able to say no to Paris.'],
 lucarne:['Nous avons déjà votre version officieuse. Nous aimerions savoir combien de mots elle partage avec la version officielle.','We already have your unofficial version. How many words does it share with the official one?'],
 economie:['Le tableur nous intéresse davantage que votre slogan. Quelle colonne nous demandez-vous de vérifier en premier ?','We’re more interested in the spreadsheet than the slogan. Which column should we check first?'],
 oldyork:['Pour nos lecteurs à l’étranger, quelle personne rencontrée en campagne incarne le mieux votre choix ?','For readers abroad, who have you met on the campaign who best illustrates the choice you’re making?'],
 observer:['Vos investissements devront survivre au prochain budget et au prochain hiver. Quel engagement les protège ?','Your investment must survive the next budget and the next winter. What commitment protects it?'],
 financial:['Les marchés ont déjà une estimation. Nous préférerions une échéance et un document signé.','The markets already have an estimate. We’d prefer a deadline and a signed document.'],
 spiegel:['Qu’est-ce qu’un autre pays d’Europe pourrait reprendre de votre plan sans reprendre aussi ses dettes ?','What could another European country copy from your plan without also copying its debts?'],
 tfer:['Votre minute commence maintenant. Que verra une famille qui rentre ce soir à Saint-Agrafe ?','Your minute starts now. What will a family see when they get home to Saint-Agrafe tonight?'],
 deux:['Nous afficherons les sources pendant votre réponse. Donnez aux téléspectateurs un engagement qu’ils pourront vérifier.','We’ll show the sources during your answer. Give viewers a commitment they can check.'],
 trois:['Notre public a déjà entendu la promesse nationale. Quel en sera le premier effet ici ?','Our audience has heard the national promise. What will it change here first?'],
 arte:['En quoi votre choix relie-t-il le travail d’aujourd’hui au climat de demain ?','How does your decision connect the jobs of today to the climate of tomorrow?'],
 six:['Épargnez-nous le lexique de la campagne. Donnez une mesure qu’on peut expliquer autour d’un repas.','Spare us the campaign jargon. Give us something people could explain over dinner.'],
 direct:['Le bandeau est prêt. Que peut-on annoncer maintenant sans devoir le retirer avant la prochaine édition ?','The ticker is ready. What can we announce without having to take it down before the next bulletin?'],
 cquoi:['Votre contradicteur vient de dire que vous reculerez. Quel engagement refusez-vous de lâcher ?','Your opponent just said you’ll back down. Which commitment won’t you give up?'],
 lci:['Sur le plateau, trois anciens ministres ont trois lectures de votre texte. À vous d’en donner une quatrième, assez claire pour faire foi.','Our three former ministers each read your text differently. Give us a fourth reading clear enough to settle it.'],
 tmc:['Vous avez droit à une réponse avant que nous passions le montage de vos déclarations précédentes. Vous voulez commencer ?','You get one answer before we roll the montage of your previous statements. Want to go first?']
}
const novelFactionVectors={
 credit:[-1,-1,0,1,2,1],figures:[0,1,2,3,1,-1],confront:[2,0,-1,-2,0,2],discipline:[-1,-1,0,1,2,2],
 local:[1,1,2,1,2,1],workers:[3,2,2,0,-1,-1],compromise:[-1,2,2,3,1,-2],speed:[0,-1,0,2,2,1]
}

function novelMediaEffect(key,approach){
 const [, ,likes,dislikes,reach]=novelMedia[key]
 const reaction=likes.includes(approach)?1:dislikes.includes(approach)?-1:0
 return {reaction,delta:novelFactionVectors[approach].map((value,i)=>value+reaction*reach[i])}
}

if(typeof module!=='undefined')module.exports={novelMedia,novelMediaEffect,novelMediaFormat,novelFactionVectors}
