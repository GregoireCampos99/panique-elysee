'use strict'
const names=['Emmanuel Macron', 'Marine Le Pen', 'Jean-Luc Mélenchon', 'Nicolas Sarkozy', 'François Hollande', 'Jacques Chirac', 'Philippe Poutou', 'Éric Zemmour', 'Ségolène Royal', 'Dominique de Villepin', 'David Lisnard', 'Jean-Pierre Chevènement', 'Édouard Balladur', 'Charles de Gaulle', 'Napoléon Ier', 'Squeezie', 'Aya Nakamura', 'Coluche', 'Raphaël Glucksmann', 'Édouard Philippe', 'Gabriel Attal', 'Bruno Retailleau', 'Nathalie Arthaud', 'Fabien Roussel', 'Nicolas Dupont-Aignan', 'Teddy Riner', 'Nicolas']
const factions=['Communistes','Écologistes','Sociaux-démocrates','Centristes','Conservateurs','Nationalistes']
// Fictional game values. Each pair is [approval, hostility], in roster order.
const profiles=[
 [[12,76],[29,49],[40,33],[78,12],[49,28],[17,72]],
 [[20,63],[12,81],[18,72],[22,59],[51,31],[84,10]],
 [[83,10],[54,27],[39,41],[19,64],[10,79],[11,84]],
 [[11,78],[19,66],[26,55],[47,32],[75,16],[44,38]],
 [[34,36],[45,28],[68,16],[43,27],[25,49],[14,62]],
 [[20,50],[28,42],[34,32],[49,24],[64,15],[40,37]],
 [[79,9],[46,24],[32,42],[16,53],[12,68],[15,65]],
 [[6,95],[7,94],[8,91],[12,85],[28,72],[94,5]],
 [[31,38],[55,21],[53,22],[35,30],[24,45],[15,63]],
 [[21,13],[23,12],[25,9],[28,7],[29,8],[22,14]],
 [[12,58],[22,43],[20,49],[38,24],[65,13],[37,35]],
 [[49,25],[26,46],[46,27],[31,37],[32,36],[43,31]],
 [[10,62],[19,45],[25,49],[43,21],[59,15],[31,40]],
 [[24,45],[20,43],[30,39],[43,27],[56,18],[50,25]],
 [[16,66],[11,68],[20,53],[32,41],[46,32],[67,19]],
 [[34,26],[49,17],[44,21],[43,26],[22,48],[21,51]],
 [[37,20],[43,15],[48,22],[42,30],[27,41],[15,68]],
 [[65,12],[42,17],[55,17],[35,29],[24,35],[28,41]],
 [[36,43],[49,24],[74,11],[46,22],[22,43],[10,72]],
 [[11,66],[23,44],[37,37],[70,14],[58,22],[25,53]],
 [[12,69],[29,38],[41,29],[65,16],[42,34],[21,57]],
 [[9,70],[15,58],[22,47],[36,35],[71,11],[46,28]],
 [[77,10],[38,36],[29,37],[12,55],[13,66],[15,70]],
 [[80,11],[32,43],[44,29],[22,42],[18,55],[26,45]],
 [[25,54],[17,51],[25,45],[28,39],[43,24],[62,18]],
 [[36,15],[40,15],[46,12],[49,14],[49,11],[39,19]],
 [[31,29],[24,34],[30,31],[38,28],[54,22],[46,31]]
]
// National percentages, Toluna Harris Interactive, notice 10442, Attal + Philippe.
const opening=[0,31,19,0,0,0,0,3,0,2,17,0,0,0,0,0,0,0,10,6,5,3,1,1,1,1,0]
const weights=[12,13,20,18,17,20]
// Name, faction indices, approval change, hatred change.
const abilities=[
 ['En même temps','1234',17,-13],['Opération chaton','234',8,-24],
 ['Double hologramme','01',34,3],['Retour express','1345',19,-10],
 ['Pluie de compromis','1234',12,-10],['Tournée des marchés','012345',8,-7],
 ['Sans cravate','0123',22,-19],['Contre-pied','01234',10,-26],
 ['Ordre juste','124',20,-14],['Discours à l’ONU','012345',4,-12],
 ['Tapis rouge','134',18,-12],['Démission surprise','025',20,-15],
 ['Calme olympien','34',26,-18],['Appel du 18 juin','245',22,-12],
 ['Cent-Jours','045',27,2],['Direct surprise','0123',17,-4],
 ['Tube de l’été','1235',14,-9],['Rire général','012345',6,-15],
 ['Tribune européenne','123',17,-16],['Barbe de combat','234',16,-14],
 ['Rentrée anticipée','023',21,-10],['Rappel à l’ordre','45',31,-10],
 ['Grève générale','0124',20,-15],['Banquet populaire','0124',21,-11],
 ['Cavalier seul','035',24,-6],['Ippon','0134',16,-7],
 ['Ticket de caisse','034',15,1]
]
// Each response has six sentiment changes in faction order.
const events=[
 ['Le dîner à 800 €','La note du sommet arrive. Nicolas demande si le pain était compris.',
 ['Je rembourse. Même les glaçons.',2,2,3,2,1,1],['On publie les factures de tous les ministères.',4,2,2,-1,-1,3],['Le menu français est une industrie stratégique.',-2,-2,0,2,4,4]],
 ['La vache en direct','Au Salon de l’agriculture, une vache refuse de vous serrer la main.',
 ['Je lui propose un prix minimum pour le lait.',4,1,3,-1,1,2],['Un hectare de prairie par ministre.',0,5,2,1,-2,-1],['Moins de paperasse. La vache signera en ligne.',-1,-2,0,3,4,3]],
 ['Le train de 8 h 12','Le train inaugural arrive la veille. La SNCF invoque une erreur de mois.',
 ['Des petites lignes avant les grandes annonces.',3,4,3,0,0,1],['Que les compagnies se disputent le quai.',-4,-1,-1,4,5,0],['Priorité aux trains fabriqués en France.',2,0,-1,0,3,5]],
 ['Le micro ouvert','Votre conseiller qualifie votre programme de « joli fichier PDF ».',
 ['Il a raison. On va le réécrire avec les syndicats.',5,1,3,-1,-3,-1],['Je lui confie le ministère du Numérique.',-1,1,1,4,3,-1],['Le fichier fait 49,3 Mo. Je le compresse.',2,2,2,-2,1,3]],
 ['La facture de chauffage','Le radiateur de Matignon chauffe à présent le trottoir.',
 ['On isole les passoires, Matignon en premier.',1,5,3,2,-1,-1],['Un chèque énergie financé par les superprofits.',5,2,3,-2,-3,0],['Du nucléaire français, même pour le grille-pain.',2,-4,0,3,4,4]],
 ['Le débat des retraites','Le présentateur vous demande un âge. Votre fiche indique « ça dépend ». ',
 ['60 ans. Mon banquier vient de quitter le plateau.',5,2,3,-3,-3,2],['Un départ progressif selon la pénibilité.',1,1,4,3,1,-1],['On récompense chaque année de plus.',-3,0,-1,3,5,2]],
 ['Le loyer du placard','À Paris, un studio de 7 m² propose une visite en deux groupes.',
 ['Un plafond pour les loyers, un plancher pour les chambres.',4,3,4,-1,-2,0],['Transformons les bureaux vides en logements.',1,4,2,3,0,-1],['Supprimons trois permis sur quatre.',-2,-3,0,3,5,3]],
 ['Le direct de Squeezie','Deux millions de personnes attendent votre réponse. Le chat réclame un référendum.',
 ['Vote à 16 ans, après les devoirs.',2,4,3,1,-3,-2],['Je mets le budget en ligne, ligne par ligne.',0,1,2,4,3,0],['Référendum citoyen dès dimanche.',3,-1,0,-2,2,5]],
 ['Le refrain d’Aya','La cérémonie nationale cherche un hymne. Le jury a déjà changé trois fois.',
 ['Carte blanche aux artistes.',2,4,3,1,-2,-3],['Un orchestre par école.',2,1,4,2,1,0],['Une Marseillaise et six rappels.',-2,-1,-1,1,4,5]],
 ['Le péage fantôme','Une autoroute amortie depuis 1998 continue de très bien se porter.',
 ['On rachète les concessions.',5,0,3,-2,-2,3],['Chaque péage finance un billet de train.',0,5,2,2,-1,-2],['Gratuité pour ceux qui vont travailler.',2,-3,1,0,4,4]],
 ['Les pandas de Pékin','La Chine propose deux pandas en échange du marché des trains régionaux.',
 ['Merci pour les pandas. Les trains seront construits ici.',4,0,1,-1,3,4],['Un appel d’offres européen. Même pour les pandas.',-2,1,3,4,1,-3],['On exige un bilan carbone avant le décollage.',1,5,2,0,-2,0],'Chine'],
 ['Le camembert stratégique','Les États-Unis annoncent une taxe sur le fromage qui coule.',
 ['Taxons le ketchup. À la tache.',3,0,0,-2,4,5],['Négocions à vingt-sept.',-1,2,3,4,1,-2],['Aidons les petites laiteries à vendre ici.',3,3,2,0,0,1],'États-Unis'],
 ['La table interminable','La Russie propose un sommet. Il faut des jumelles pour voir le traducteur.',
 ['Une délégation européenne, une seule chaise.',-1,2,3,4,1,-3],['La France parlera en son nom.',2,-2,-1,0,4,5],['Pas de photo sans accord humanitaire.',2,4,3,1,-1,-1],'Russie'],
 ['Le barbecue de Brasília','Le Brésil veut signer un accord agricole avant le dessert.',
 ['Pas de signature sans garanties sur les forêts.',1,5,3,0,-2,-1],['Oui au commerce, avec les mêmes normes.',0,1,2,4,3,-1],['Le steak français reste chez lui. Le vôtre aussi.',3,-1,-1,-2,4,5],'Brésil'],
 ['Le sommet sans estrade','L’Union africaine propose de rédiger le communiqué. Paris avait déjà imprimé le sien.',
 ['On repart d’une page blanche, à parts égales.',3,3,4,1,-2,-2],['Un programme commun pour les universités.',1,2,2,4,1,-1],['Des contrats industriels, sans discours.',1,-2,0,2,4,3],'Union africaine']
]
const reactions={
 'Chine':['Pékin reprend les pandas.','Pékin ouvre une commission sur le bambou.','Pékin réclame le bilan carbone de la commission.'],
 'États-Unis':['Washington retire le ketchup de la table.','Washington accepte une visioconférence à 3 h du matin.','Washington découvre la vente directe.'],
 'Russie':['Moscou ajoute une rallonge à la table.','Moscou envoie un plan de table bilatéral.','La séance photo est ajournée.'],
 'Brésil':['Brasília ressort les cartes satellites.','Brasília demande la traduction de « terroir ».','Le dessert est annulé.'],
 'Union africaine':['Addis-Abeba reprend la plume.','Les premiers échanges auront lieu sans cravate.','Le sommet termine en avance.']
}
// Indices 0–5 are factions. 6–9 are demographic groups.
const demographics=['Femmes','Hommes','18–44 ans','45 ans et plus']
const passives=[
 ['Cercle central',3,12],['Socle bleu marine',5,10],['Génération meeting',8,13],
 ['Droite pressée',4,14],['Synthèse permanente',2,15],['Mémoire des marchés',9,12],
 ['Badge syndical',0,17],['Tribune du soir',7,13],['Pacte participatif',6,12],
 ['Panache diplomatique',6,10],['Réseau des maires',4,12],['Réflexe républicain',2,12],
 ['Club des habitués',9,16],['Voix de Londres',9,14],['Garde impériale',5,14],
 ['Génération live',8,18],['Refrain viral',8,16],['Micro solidaire',0,13],
 ['Café européen',2,13],['Ancrage portuaire',3,14],['Relève express',8,11],
 ['Réseau vendéen',4,16],['Piquet de grève',0,19],['Banquet des camarades',0,15],
 ['Fibre souverainiste',5,12],['Effet podium',7,11],['Club des contribuables',7,15]
]
if([profiles,opening,abilities,passives].some(list=>list.length!==names.length))throw Error('Liste de candidats incomplète')
if(typeof module!=='undefined')module.exports={passives,demographics,names,profiles,opening,weights,abilities,events,reactions,factions}
