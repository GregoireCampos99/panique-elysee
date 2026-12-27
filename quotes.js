'use strict'
// Short French excerpts in roster order, English translations, and source links.
// Nicolas is the fictional taxpayer from the meme.
const signatureLines=[
 ["Je traverse la rue et je vous trouve un emploi.","I’ll cross the street and find you a job.","https://www.leparisien.fr/politique/macron-a-un-jeune-chomeur-je-traverse-la-rue-et-je-vous-trouve-un-emploi-15-09-2018-7889829.php"],
 ["Regardez, ils sont là, ils sont dans les campagnes, dans les villes, sur les réseaux sociaux…","Look, they’re here, in the countryside, in the cities, on social media…","https://www.tf1info.fr/politique/elections/presidentielle/video-presidentielle-2017-marine-le-pen-et-les-envahisseurs-le-moment-le-plus-genant-du-debat-de-l-entre-deux-tours-2050857.html"],
 ["La République, c’est moi !","I am the Republic!","https://www.lemonde.fr/politique/article/2020/08/07/de-twich-a-tiktok-melenchon-seduit-sur-les-reseaux-sociaux_6048333_823448.html"],
 ["Casse-toi alors, pauvre con !","Then get lost, you idiot!","https://www.estrepublicain.fr/actualite/2016/02/18/salon-de-l-agriculture-algarade-entre-sarkozy-et-un-visiteur-en-fevrier-2008"],
 ["Cet adversaire, c’est le monde de la finance.","That adversary is the world of finance.","https://catalogue.ina.fr/doc/TV-RADIO/DO_5877309.001/meeting-du-bourget-discours?rang=6"],
 ["Notre maison brûle et nous regardons ailleurs.","Our house is on fire and we’re looking the other way.","https://www.elysee.fr/jacques-chirac/2002/09/02/declaration-de-m-jacques-chirac-president-de-la-republique-sur-la-situation-critique-de-lenvironnement-planetaire-et-les-propositions-de-la-france-pour-un-developpement-durable-johannesburg-le-2-septembre-2002?trk=public_post_comment-text"],
 ["Nous, ouvriers, on n’a pas d’immunité ouvrière…","We workers don’t have workers’ immunity…","https://www.europe1.fr/politique/presidentielle-le-show-de-philippe-poutou-au-debat-televise-de-mardi-3221558"],
 ["Je ne suis pas un homme politique.","I’m not a politician.","https://www.rtl.fr/actu/politique/presidentielle-2022-pour-l-instant-je-n-ai-pas-decide-definitivement-dit-zemmour-7900071126"],
 ["Qui vient sur la Grande Muraille conquiert la bravitude.","Whoever comes to the Great Wall attains bravitude.","https://www.europe1.fr/politique/Royal-qui-vient-sur-la-Grande-Muraille-conquiert-la-bravitude-799668"],
 ["Et c’est un vieux pays, la France, un vieux continent comme le mien, l’Europe, qui vous le dit aujourd’hui…","An old country, France, and an old continent like mine, Europe, are telling you this today…","https://clio-texte.clionautes.org/discours-de-villepin-onu-fevrier-2003.html"],
 ["Il faut rompre avec la dysfonction publique !","We must break with the civil disservice!","https://www.sudradio.fr/linvite-politique/david-lisnard-il-faut-rompre-avec-la-dysfonction-publique"],
 ["Un ministre, ça ferme sa gueule.","A minister keeps his mouth shut.","https://www.lemonde.fr/archives/article/1983/02/04/un-ministre-ca-ferme-sa-gueule-declare-m-chevenement_2843355_1819218.html"],
 ["Je vous demande de vous arrêter !","I’m asking you to stop!","https://www.tf1.fr/ina/les-archives-de-lhistoire/videos/1995-je-vous-demande-de-vous-arreter-par-edouard-balladur-68568916.html"],
 ["Je vous ai compris.","I have understood you.","https://www.charles-de-gaulle.org/dossiers-thematiques/la-guerre-dalgerie/contingent-francais-operations-algerie/"],
 ["Du haut de ces monuments, quarante siècles nous observent.","From atop these monuments, forty centuries are watching us.","https://www.napoleon.org/histoire-des-2-empires/objets/harnachement-de-mamelouk/"],
 ["Des parents m’ont dit : « Vous êtes le Pierre Bellemare de nos enfants. »","Parents have told me, “You’re our children’s Pierre Bellemare.”","https://www.lemonde.fr/m-le-mag/article/2022/04/02/un-apero-avec-squeezie-des-parents-m-ont-dit-vous-etes-le-pierre-bellemare-de-nos-enfants_6120312_4500055.html"],
 ["Je ne suis pas du genre à faire tout le temps des stories sur Instagram.","I’m not the type to post Instagram stories all the time.","https://www.vogue.fr/culture/article/aya-nakamura-interview-musique-vogue-france"],
 ["J’ai une petite idée comme ça…","I’ve got this little idea…","https://www.europe1.fr/evenements/coluche-au-micro-de-thomas-sotto-lundi-a-7h45-2776100"],
 ["Je suis candidat pour relever la France.","I’m running to get France back on its feet.","https://www.leparisien.fr/elections/presidentielle/oui-je-suis-candidat-raphael-glucksmann-officialise-sa-candidature-a-lelection-presidentielle-23-08-2026-KCDQESA3OFALDN65ECQDKETJWA.php"],
 ["Je serai candidat à la prochaine élection présidentielle.","I’ll stand in the next presidential election.","https://www.bfmtv.com/politique/edouard-philippe-annonce-etre-candidat-a-la-prochaine-election-presidentielle_AN-202409030855.html"],
 ["Je veux contribuer à bâtir une école heureuse et exigeante…","I want to help build schools that are both happy and demanding…","https://www.vie-publique.fr/discours/291277-gabriel-attal-30092023-guidel-discours-universite-rentree-du-modem"],
 ["La première, rétablir l’ordre, la deuxième, rétablir l’ordre, la troisième, rétablir l’ordre.","First, restore order. Second, restore order. Third, restore order.","https://www.gendarmerie.interieur.gouv.fr/gendinfo/actualites/2024/passation-de-pouvoir-au-ministere-de-l-interieur"],
 ["Je suis une travailleuse, je ne suis pas une politicienne.","I’m a worker, not a politician.","https://plebiscit.fr/wp-content/themes/plebiscit/assets/profession_de_foi/arthaud_falc.pdf#page=4"],
 ["Un bon vin, une bonne viande, un bon fromage…","Good wine, good meat, good cheese…","https://www.ladepeche.fr/2022/01/10/un-bon-vin-une-bonne-viande-un-bon-fromage-le-candidat-pcf-fabien-roussel-tacle-apres-ses-propos-sur-la-gastronomie-francaise-10036902.php"],
 ["Ce que je veux, c’est gouverner avec les Français.","What I want is to govern with the French people.","https://www.tf1info.fr/politique/presidentielle-ce-que-je-veux-c-est-gouverner-avec-les-francais-declare-nicolas-dupont-aignan-sur-tf1-2203108.html"],
 ["Je suis abonné à l’or et j’aime ça.","I’ve got a subscription to gold, and I like it.","https://www.linfo.re/sports/autres/teddy-riner-je-suis-abonne-a-l-or-et-j-aime-ca"],
 ["C’est Nicolas qui paye.","Nicolas picks up the tab.",null]
]
function signature(id){
 const [fr,en,url]=signatureLines[id]
 const label=url?L('Source','Translated · source'):L('Mème','Meme')
 const source=url?`<a href="${url.replaceAll('&','&amp;')}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`:`<small>${label}</small>`
 return `<blockquote class="signature" aria-live="polite">${L('« '+fr+' »','“'+en+'”')}${source}</blockquote>`
}
function kickoff(id){
 return `<div class="kickoff"><span class="seal">${campaignBadge(id)}</span>${signature(id)}</div>`
}
