'use strict'
// The nightmare cast is separate from the roster, so the selected boss never changes.
const dreamHits=7
const nightmares=[
 ['vest','Gilet jaune','Yellow vest','Même en rêve, le rond-point est bloqué par un gilet jaune !','Even in my dreams a yellow vest blocks the roundabout!'],
 ['handbag','Bernadette Chirac','Bernadette Chirac','Maman ! Pose ce sac, j’ai les tickets !','Maman! Drop the bag, I have the receipts!'],
 ['phone','Mon ex','My ex','Mon ex ! Moi qui voulais passer en mode silencieux…','My ex! I was just about to go on silent…'],
 ['judge','Le juge','The judge','Un juge sur la ligne d’arrivée ? Je vais faire un tour de plus.','A judge at the finish line? I’ll run another lap.'],
 ['flag','Drapeau UE','EU flag','Même mes chats veulent un passeport européen !','Even my cats want EU passports!'],
 ['teacher','Prof d’histoire','History teacher','Même mon prof d’histoire a rayé mon nom pour écrire « Sarah » !','Even my history teacher crossed out my name and wrote “Sarah”!'],
 ['washer','Sarkozy','Sarkozy','Sarkozy ! J’ai été relaxé dans Clearstream. Tu veux faire appel de mes rêves ?','Sarkozy! I was acquitted in the Clearstream case. Are you appealing my dreams too?'],
 ['review','Critique','Film critic','Une seule étoile pour mon festival de promesses ?','One star for my festival of promises?'],
 ['mute','Micro coupé','Muted mic','Qui a osé couper le micro du peuple ?','Who dared mute the voice of the people?'],
 ['fire','Extincteur','Extinguisher','Qui a invité un extincteur à mon concert ?','Who let a fire extinguisher into my concert?'],
 ['ice','Iceberg','Iceberg','Pas encore cet iceberg au premier rang…','That iceberg is back in the front row…'],
 ['umbrella','François Hollande','François Hollande','François, tu m’as déjà quittée en 2007. Tu peux au moins me laisser le parapluie !','François, you already left me in 2007. At least leave me the umbrella!'],
 ['program','Mon programme','My platform','Mon programme ? Je ne sais pas ce qu’il y a dedans !','My platform? I have no idea what is in it!'],
 ['mute','Micro coupé','Muted mic','Mon temps de parole est écoulé ? Je traduisais juste bonjour !','Time’s up? I was still translating hello!']
]
// Extra ballot mascots use their campaign ID, not the two shared finale slots.
const campaignFears={
 6:['review','Le patron','The boss'],
 11:['flag','Maastricht','Maastricht'],12:['puppet','Chirac','Chirac'],
 13:['mute','Radio muette','Dead air'],14:['storm','Waterloo','Waterloo'],
 15:['review','Dislike','Dislike'],16:['mute','Autotune','Auto-Tune'],
 17:['teacher','Censure','Censorship'],
 19:['radar','Les 80 km/h','Speed limit'],20:['teacher','Conseil de classe','Report card'],
 21:['vest','Manif','Protest'],22:['worm','Capital','Capital'],
 23:['apple','Salade verte','Green salad'],24:['flag','Bruxelles','Brussels'],
 26:['review','Bulletin blanc','Blank vote']
}
function nemesis(id){
 const [art,fr,en,lineFR,lineEN]=cast[id].badge?campaignFears[originalIds[id]]:nightmares[id]
 return {art,name:[fr,en],line:[lineFR||`Mon pire cauchemar revient me hanter… ${fr} !`,lineEN||`My worst nightmare is back… ${en}!`]}
}

function drawNemesis(art,x,y,scale){
 const mascot={washer:3,puppet:1,umbrella:2}[art]
 if(mascot!==undefined){sprite(mascot,x,y,scale,0,-1);return}
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale,scale)
 const white='#fff9e7',gold='#ffce44',red='#ff4857',blue='#3475ce'
 function panel(x,y,w,h,k){
  box(x-1,y-1,w+2,h+2,ink);box(x,y,w,h,k)
 }
 function eyes(y){
  for(const d of [-1,1]){
   box(d*4-2,y,5,4,ink);box(d*4-1,y+1,2,2,white)
  }
 }
 for(const d of [-1,1])panel(d*4-2,-4,5,3,'#595277')
 switch(art){
 case 'handbag':
  // A pearl-handled handbag with a long restaurant receipt.
  for(let j=0;j<=8;j++){
   const u=Math.round(Math.cos(j*Math.PI/8)*7),v=-17-Math.round(Math.sin(j*Math.PI/8)*8)
   disc(u,v,2,ink);disc(u,v,1,white)
  }
  panel(6,-23,6,13,white)
  for(let j=0;j<3;j++)box(7,-22+j*2,4,1,'#875244')
  panel(-10,-17,21,14,'#912449');panel(-9,-17,19,7,'#d64660')
  box(-9,-17,19,2,gold);panel(-1,-18,3,3,gold)
  eyes(-13);box(-3,-6,7,1,gold);break
 case 'apple':
  for(const side of [-1,1])disc(side*3,-12,8,red)
  box(0,-23,2,6,ink);box(2,-23,6,3,'#82f176');eyes(-14);break
 case 'phone':
  panel(-8,-26,16,22,'#604b99');panel(-6,-24,12,16,'#aaf4ff')
  eyes(-20);box(-2,-7,4,2,white)
  for(const d of [-1,1])for(let j=0;j<3;j++)box(d*(11+j),-19+j*4,2,3,gold)
  break
 case 'judge':
  panel(-9,-18,19,15,'#303054');panel(-7,-23,15,6,'#363657')
  box(-9,-19,19,2,red);box(-7,-21,15,1,gold)
  box(-8,-16,17,7,'#ae9fe2');eyes(-15)
  box(-4,-9,9,2,white);box(-2,-7,5,4,white)
  panel(10,-18,2,13,'#be7142');panel(7,-20,8,5,'#874431')
  box(9,-20,1,5,gold);box(13,-20,1,5,gold);break
 case 'vest':
  panel(-10,-16,21,13,'#e9ff13')
  for(const d of [-1,1]){
   panel(d*6-2,-23,5,9,'#edff00')
   box(d*6-1,-22,2,8,white)
   box(d*6-3,-16,7,3,'#e9ff13')
  }
  for(const j of [-10,-6]){box(-10,j,21,2,'#a8aec3');box(-10,j,21,1,white)}
  box(0,-16,1,13,ink);eyes(-15);break
 case 'teacher':
  panel(-8,-13,17,10,'#80462c');panel(-9,-22,19,14,'#cd8c46')
  for(const d of [-1,1]){
   disc(d*4,-15,5,ink);disc(d*4,-15,4,cream)
   box(d*4-2,-16,3,3,ink)
  }
  panel(-7,-22,15,3,'#43365e');panel(-11,-25,23,3,'#4c4070')
  box(-9,-23,10,1,gold);box(-10,-23,1,6,gold);disc(-10,-17,1,gold)
  box(-1,-12,3,2,gold);panel(0,-9,9,6,red);box(2,-8,1,4,cream)
  panel(-13,-13,2,11,red);box(-13,-15,2,2,cream);break
 case 'worm':
  for(let i=0;i<5;i++){
   disc(8-i*3,-6-i*2,5,ink);disc(8-i*3,-6-i*2,4,'#87ba3d')
  }
  panel(-11,-21,17,10,'#b4eb53')
  for(const d of [-1,1]){box(-2+d*5,-25,1,5,ink);disc(-2+d*5,-25,1,red)}
  c.translate(-2,0);eyes(-18);break
 case 'storm':
  for(const [u,v,r] of [[-8,-14,6],[0,-18,7],[8,-14,5]]){
   disc(u,v,r,ink);disc(u,v,r-1,'#9991dd')
  }
  box(-8,-16,17,7,'#9991dd');eyes(-15)
  for(const j of [-8,0,8])box(j,-7,2,4,'#79ecff')
  break
 case 'radar':
  panel(-9,-23,19,20,'#aeb6c8');panel(-7,-21,15,8,'#414367')
  disc(-2,-17,4,ink);disc(-2,-17,2,red);box(4,-20,2,2,white)
  for(let j=-7;j<7;j+=4)box(j,-10,2,5,gold)
  break
 case 'flag':
  panel(-12,-21,25,18,'#204fc8')
  for(let i=0;i<12;i++)box(Math.round(8*Math.cos(i*Math.PI/6))-1,Math.round(7*Math.sin(i*Math.PI/6))-13,2,2,gold)
  eyes(-13);break
 case 'program':
  panel(-12,-28,25,25,white);box(-11,-27,23,5,blue);box(-9,-25,19,1,white)
  for(let j=0;j<5;j++)box(-9,-18+j*3,17-j%2*5,1,'#a5a8c3')
  eyes(-15);box(-2,-9,4,3,red);c.fillStyle=ink;c.font='bold 5px monospace';c.textAlign='center';c.fillText('PROJET ?',0,-23,22);break
 case 'review':
  panel(-11,-22,23,18,white);box(-10,-21,21,3,red)
  for(let i=0;i<5;i++)box(-9+4*i,-9,3,3,i?'#888495':gold)
  eyes(-15);break
 case 'mute':
  panel(-2,-12,5,9,'#a6c3e8');panel(-7,-23,15,15,blue)
  for(let i=-21;i<-9;i+=3)box(-6,i,13,1,ink)
  eyes(-17);for(let i=0;i<21;i++)box(i-11,-4-i,3,2,red)
  break
 case 'fire':
  panel(-3,-23,6,5,'#aaaaba');panel(-4,-25,11,2,ink)
  panel(-7,-19,15,16,red);box(-5,-11,11,5,white);box(-3,-10,7,1,red)
  box(-11,-22,10,2,ink);box(-11,-22,2,13,ink);eyes(-16);break
 case 'ice':
  for(let j=0;j<20;j++){
   const w=Math.floor(j*.56)
   box(-w-1,-24+j,w*2+3,2,ink);box(-w,-24+j,w*2+1,1,'#aef9ff');box(0,-24+j,w,1,'#648fff')
  }
  panel(-12,-7,25,4,'#52d3fc');eyes(-12);break
 }
 c.restore()
}

// A violet moon and inverted skyline separate the tutorial from the real venue.
function dreamSky(w,h){
 grad(w,h,'#110d32','#7544af')
 for(let i=0;i<90;i++)box(rand(i)*w,rand(i+16)*h,1,1,'#dccbff')
 const x=Math.round(w*.77),y=Math.round(h*.48)
 disc(x,y,30,'#f5d7fe');disc(x-9,y-6,27,'#382360')
 skyline(w,h,0,'#241750','#ef91ff',5)
 tower(w*.23,h,1.1,'#211943')
 c.save();c.scale(1,-1);skyline(w,0,6,'#120d32','#7f5ecf',2);c.restore()
}

