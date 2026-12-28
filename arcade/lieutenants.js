// Original pixel caricatures, in the same order as the action-game roster.
const lieutenantRoster=[
 ['Le Cabinet-conseil','The Consultant','Un PowerPoint en trois phases, dont deux pour expliquer la première.','A three-phase slide deck. The first two explain phase three.',()=>{
  box(-17,-32,34,22,ink);box(-14,-29,28,16,'#4669d7');box(-11,-25,19,2,cream)
  for(let i=0;i<4;i++)box(-11+i*5,-17-i*2,3,4+i*2,'#75ffdf')
  box(-21,-10,42,5,'#98afe3');box(-5,-10,10,2,cream)
 }],
 ['Bernadette Chirac','Bernadette Chirac','« Jacques, tes notes de frais ! »','“Jacques, your receipts!”',()=>{
  for(let j=0;j<=10;j++){
   const x=Math.round(10*Math.cos(j*Math.PI/10)),y=-24-Math.round(12*Math.sin(j*Math.PI/10))
   disc(x,y,3,ink);disc(x,y,2,cream)
  }
  box(-19,-27,38,24,ink);box(-17,-25,34,20,'#9e2654')
  box(-17,-24,34,9,'#dc4873');box(-17,-15,34,2,'#612040')
  box(-4,-18,8,7,ink);box(-3,-17,6,5,'#ffdd59')
  box(8,-34,9,17,cream)
  for(let i=0;i<4;i++)box(9,-32+i*3,7,1,ink)
 }],
 ['Le Flanby','The Caramel Pudding','Une petite languette, une grande chute de popularité.','One little pull tab, one big drop in the polls.',()=>{
  for(let y=0;y<26;y++){const w=12+Math.floor(y/5);box(-w-2,y-31,2*w+4,1,ink);box(-w,y-31,2*w,1,y<6?'#b86431':'#ffe486')}
  box(-7,-23,3,14,'#f4bb60');box(5,-23,2,14,'#f4bb60');box(13,-32,12,4,'#ffd84d')
 }],
 ['Le Kärcher de poche','The Pocket Pressure Washer','Tout doit briller. Même les sondages.','Everything must shine. Even the polls.',()=>{
  box(-17,-30,25,25,ink);box(-14,-27,19,19,'#ffe14e');box(-10,-37,11,8,ink);box(-7,-34,5,5,'#ffe14e')
  box(6,-15,14,4,ink);box(16,-24,4,12,ink);box(15,-25,11,4,'#a0edff')
  for(let i=0;i<3;i++)box(27+i*3,-24+i,2,2,'#7ddfff')
 }],
 ['Jordan Bardella','Jordan Bardella','Cravate bleue, pupitre impeccable : le dauphin garde la porte.','Blue tie, immaculate lectern. The heir apparent guards the door.',()=>{
  box(-13,-33,26,28,ink);box(-11,-19,22,14,'#344a76')
  box(-8,-31,16,13,'#ffc597');box(-9,-35,18,7,'#37292d');box(-3,-18,6,10,cream);box(-1,-17,3,10,'#60b5ff')
  box(-17,-12,34,8,'#7084a9');box(-4,-29,2,2,ink);box(4,-29,2,2,ink)
 }],
 ['Le Dictionnaire des prénoms','The Book of First Names','Il a rayé la moitié de l’index avant même d’ouvrir le débat.','It crossed out half the index before the debate even started.',()=>{
  box(-16,-35,31,31,ink);box(-13,-32,26,26,'#8b3c64');box(-9,-29,20,17,'#d7a16a');box(-10,-8,23,3,cream)
  box(-4,-27,4,3,'#7a3550');box(-6,-24,8,2,'#7a3550');box(8,-11,4,13,'#f64661')
 }],
 ['Le Pupitre de l’ONU','The UN Lectern','Il demande la parole, puis prend toute la tribune.','It asks for the floor and takes the entire podium.',()=>{
  box(-15,-34,30,6,ink);box(-12,-29,24,27,'#477bcc');box(-8,-26,16,20,'#649ee6')
  disc(0,-17,6,cream);box(-5,-17,11,1,'#649ee6');box(-1,-22,1,11,'#649ee6')
  box(-9,-41,2,9,ink);box(8,-41,2,9,ink);box(-10,-42,4,3,cream);box(7,-42,4,3,cream)
 }],
 ['La Palme du maire','The Mayor’s Palme','Un tapis rouge pour la moindre réunion municipale.','A red carpet for even the smallest council meeting.',()=>{
  box(-14,-11,28,8,ink);box(-10,-10,20,5,'#b04f71')
  for(let i=0;i<9;i++){box(-2+i,-8-i*3,4,6,'#d79725');box(-13+i,-12-i*3,16,3,'#ffdf6b');box(1+i,-15-i*3,10,3,'#ffc642')}
 }],
 ['L’Urne du référendum','The Referendum Ballot Box','Elle compte les bulletins avant même d’avoir posé la question.','It counts the ballots before it has even asked the question.',()=>{
  box(-17,-28,34,24,ink);box(-14,-25,28,19,'#e8415f')
  box(-17,-28,34,4,'#ff8f9a');box(-7,-27,14,2,ink)
  box(-4,-38,12,11,cream);box(-2,-34,7,2,'#de4468')
 }],
 ['Le Jukebox du Taulier','The Boss’s Jukebox','Il réclame un rappel avant même le premier accord.','It demands an encore before the first chord.',()=>{
  disc(0,-24,15,ink);disc(0,-24,12,'#ff813b')
  box(-15,-24,30,21,ink);box(-12,-25,24,19,'#df587f')
  disc(0,-23,8,'#3b2248');disc(0,-23,3,cream);box(-9,-9,18,3,'#fecc5e')
 }],
 ['La Bouée du Titanic','The Titanic Lifebuoy','Elle prend toute la place, même sur le radeau.','It takes up all the space, even on the raft.',()=>{
  disc(0,-18,18,ink);disc(0,-18,16,'#ff7758');disc(0,-18,9,'#263b61')
  box(-4,-33,8,7,cream);box(-4,-9,8,7,cream);box(-15,-21,7,7,cream);box(8,-21,7,7,cream)
 }]
]

// Candidates from Panique who appear only in the crossover still get their own satire.
const crossoverLieutenants={
 6:['Le Mégaphone du piquet','The Picket-line Megaphone','📣'],8:['Le Trophée de l’ordre juste','The Fair Order Trophy','★'],
 11:['Le Manuel républicain','The Republican Handbook','§'],12:['La Prune de la campagne','The Campaign Plum','◆'],
 13:['Le Micro du 18 Juin','The June 18 Microphone','◉'],14:['Le Bicorne impérial','The Imperial Bicorne','▲'],
 15:['La Cloche d’abonnement','The Subscribe Bell','♬'],16:['Le Disque de platine','The Platinum Record','◎'],
 17:['Le Nez rouge des Restos','The Charity Red Nose','●'],18:['Le Pupitre européen','The European Lectern','✦'],
 19:['La Barbe bicolore','The Two-tone Beard','◢'],20:['Le Cartable de la rentrée','The Back-to-School Satchel','▤'],
 21:['Le Clocher vendéen','The Vendée Bell Tower','♜'],22:['Le Tract de grève','The Strike Leaflet','!'],
 23:['La Cocotte de la Fête','The Festival Casserole','♨'],24:['La Boussole souveraine','The Sovereign Compass','✣'],
 25:['La Ceinture noire','The Black Belt','▬'],26:['Le Ticket de caisse','The Till Receipt','€']
}
function lieutenantOf(id){
 const extra=crossoverLieutenants[originalIds[id]]
 if(!extra)return lieutenantRoster[id]
 const [fr,en,symbol]=extra
 return [fr,en,'Le programme de campagne a pris vie.','The campaign platform has come to life.',()=>{
  const color=cast[id][3]
  box(-15,-34,30,29,ink);box(-12,-31,24,23,color);box(-10,-28,20,17,'#272044')
  c.font='bold 16px sans-serif';c.textAlign='center';c.fillStyle=cream;c.fillText(symbol,0,-13)
 }]
}
function paintLieutenant(id){
 c.save()
 box(-11,-6,8,6,ink);box(3,-6,8,6,ink)
 lieutenantOf(id)[4]()
 c.restore()
}
