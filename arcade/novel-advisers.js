'use strict'
// Each interlude rejoins the dated campaign. Relationships are rebuilt from choice IDs.
const novelAdvisers=(()=>{
 const scenes={}
 function chapter(id,date,next,title,text,options){
  scenes[id]={date,title,text,place:['En coulisses','Behind the scenes'],adviser:true,
   choices:options.map(([key,label,ines,paul,trust,base,signatures=0])=>({
    id:key,label,next,advice:{ines,paul,signatures},trust,base
   }))}
 }
 chapter('byline',[1,12],'pressLaunch',['Une seule signature','One byline'],[
  'Inès Vidal, attachée de presse, a décroché une tribune sur l’usine. Paul Mercier, responsable des élus, a obtenu les chiffres de douze maires. « Une seule signature », précise Inès. Paul retourne le journal. « Curieux. Au dos, ils ont trouvé la place pour onze dentistes. »',
  'Press officer Inès Vidal has landed a column about the factory. Paul Mercier, the mayors’ liaison, supplied figures from twelve towns. “One byline,” says Inès. Paul turns the paper over. “Funny. They found room for eleven dentists on the back.”'
 ],[
  ['pressCredit',['Laisser Inès signer au nom de la campagne','Let Inès sign for the campaign'],2,-1,1,-1],
  ['townCredit',['Confier la tribune à Paul et aux maires','Give the column to Paul and the mayors'],-1,2,-1,1],
  ['ownCredit',['Signer vous-même et citer les deux sources','Take the byline and credit both sources'],0,0,-1,1]
 ])
 chapter('embargo',[2,5],'leakPress',['Le courriel de 6 h 12','The 6:12 email'],[
  'Inès vous envoie la version originale du tableau qui a fuité. La colonne contestée a été ajoutée après la réunion des maires. « Je peux le prouver. Mais si vous transmettez le mail, mon nom est en bas. »',
  'Inès sends you the original spreadsheet. The disputed column was added after the mayors met. “I can prove it. But if you forward that email, my name is at the bottom.”'
 ],[
  ['shield',['Protéger Inès et attendre la vérification','Protect Inès and wait for verification'],1,0,0,-1],
  ['forward',['Publier le courriel pour innocenter les maires','Release the email to clear the mayors'],-4,2,1,1]
 ])
 chapter('minutes',[2,5],'leakPress',['Douze tampons','Twelve stamps'],[
  'Paul pose douze copies du procès-verbal sur votre bureau. Elles prouvent que les maires n’ont jamais vu la dernière colonne du tableau. « Je veux bien vous les laisser. En échange, les communes choisissent qui présente le plan à la télé. »',
  'Paul drops twelve copies of the minutes on your desk. They prove the mayors never saw the last column. “You can have them. In exchange, the towns get to choose who presents the plan on television.”'
 ],[
  ['townDeal',['Réserver le plateau aux maires','Promise the mayors the TV slot'],-1,1,-1,1],
  ['shareFiles',['Confier les copies à Inès sans promettre le plateau','Give Inès the copies without promising airtime'],2,-3,1,-1]
 ])
 chapter('correction',[2,5],'leakPress',['Droit de réponse','Right of reply'],[
  'La rédaction demande un rectificatif signé. Inès a les courriels, Paul a le procès-verbal. Les deux attendent de voir si, cette fois, vous comptez partager la signature.',
  'The editor wants a signed correction. Inès has the emails and Paul has the minutes. Both are waiting to see whether you plan to share the byline this time.'
 ],[
  ['joint',['Signer à trois et reconnaître l’erreur','Sign together and acknowledge the error'],1,1,0,-1],
  ['blame',['Rejeter la faute sur vos deux collègues','Blame both colleagues'],-2,-2,1,1]
 ])
 chapter('cabinetDeal',[3,15],'marchNightTV',['Le portefeuille de Paul','Paul’s portfolio'],[
  'Paul a obtenu un rendez-vous avec le candidat. Sur son projet de gouvernement, votre nom figure à l’Industrie. Le sien aussi. « Deux noms, un seul fauteuil. Je vous laisse le fauteuil si je choisis le directeur de cabinet. »',
  'Paul has secured a meeting with the candidate. On his draft cabinet list your name appears beside Industry. So does his. “Two names, one chair. You can have the chair if I pick your chief of staff.”'
 ],[
  ['patronage',['Accepter le marché et sa liste de maires','Accept the deal and his list of mayors'],-1,2,1,-2,24],
  ['openCall',['Demander une procédure ouverte avec Inès','Ask Inès to arrange an open selection'],2,-2,-1,1]
 ])
 chapter('cabinetLeak',[3,15],'marchNightTV',['La liste de trop','One list too many'],[
  'Paul fait circuler une liste de ministres où il vous remplace à l’Industrie. Inès possède la première version. « Je la sors ce soir si vous expliquez en direct qui a rédigé votre tribune. »',
  'Paul is circulating a cabinet list with himself in your place at Industry. Inès has the original. “I’ll run it tonight if you explain on air who wrote your column.”'
 ],[
  ['tellTruth',['Rendre les crédits à l’antenne','Give credit on air'],2,-1,-1,1],
  ['withdraw',['Renoncer à l’Industrie en échange du soutien de Paul','Give up Industry in return for Paul’s backing'],0,2,1,-1,18]
 ])
 chapter('soloNetwork',[3,15],'marchNightTV',['Le carnet rouge','The red address book'],[
  'Paul arrive avec son carnet de maires. « Trente sont prêts à signer pour vous. Ils veulent une place à la table des négociations après le premier tour. » Inès demande si la table est déjà en vente.',
  'Paul brings his book of mayors. “Thirty are ready to sign for you. They want a seat at the negotiating table after the first round.” Inès asks whether the table is already up for sale.'
 ],[
  ['seats',['Réserver des sièges aux maires','Reserve seats for the mayors'],-1,2,0,-2,30],
  ['decline',['Décliner et publier les conditions proposées','Decline and publish the proposed terms'],2,-2,0,1]
 ])
 chapter('soloPress',[3,15],'marchNightTV',['Une place au journal','A slot on the news'],[
  'Paul garde son carnet de maires au siège de votre ancien candidat. Inès vous propose le journal de vingt heures, à condition de lui réserver vos annonces jusqu’au premier tour.',
  'Paul keeps his book of mayors at your former candidate’s headquarters. Inès offers the evening news slot if you give her all your announcements first until round one.'
 ],[
  ['exclusive',['Accorder l’exclusivité à Inès','Give Inès the exclusive'],2,-1,0,1],
  ['knock',['Faire la tournée des mairies avec Paul','Join Paul on a tour of town halls'],-1,2,0,-1,18]
 ])
 chapter('coalitionDesk',[4,12],'aprilCoalition',['La troisième chaise','The third chair'],[
  'Inès et Paul ont travaillé ensemble toute la nuit. À huit heures, vous trouvez un accord de ralliement signé et une troisième chaise devant les caméras. Ils vous ont attendu pour l’annonce.',
  'Inès and Paul worked together all night. At eight you find a signed endorsement deal and a third chair in front of the cameras. They waited for you to announce it.'
 ],[
  ['shareStage',['Présenter l’accord à trois','Announce the agreement together'],1,1,2,2],
  ['takeStage',['Réserver l’annonce à votre candidat ou à vous-même','Give your campaign nominee the spotlight'],-2,-2,3,-1]
 ])
 chapter('pressRevolt',[4,12],'aprilCoalition',['Micro ouvert','Live microphone'],[
  'Inès diffuse un enregistrement de vos tractations. En plein direct, Paul vous tend les notes de la réunion. « Page deux. Si vous lisez la page trois, je démissionne aussi. »',
  'Inès releases a recording of your negotiations. Live on air, Paul hands you the minutes. “Page two. If you read page three, I’m resigning too.”'
 ],[
  ['apology',['Présenter des excuses à Inès en direct','Apologize to Inès on air'],2,0,-2,0],
  ['fullRecord',['Lire les trois pages','Read all three pages'],1,-2,0,-3]
 ])
 chapter('townRevolt',[4,12],'aprilCoalition',['Les chaises vides','Empty chairs'],[
  'Paul a emmené les maires déjeuner ailleurs pendant votre conférence de presse. Inès vous propose de diffuser leur déclaration intégrale. Elle commence par « Nous avons assez attendu » et dure onze minutes.',
  'Paul has taken the mayors out to lunch during your press conference. Inès offers to broadcast their statement in full. It starts with “We’ve waited long enough” and runs eleven minutes.'
 ],[
  ['airStatement',['Diffuser leur déclaration','Air their statement'],1,2,-1,0],
  ['cutFeed',['Couper le direct et rappeler Paul','Cut the feed and call Paul'],0,1,0,-2]
 ])
 function branch(next,team,route){
  if(next==='pressLaunch')return 'byline'
  if(next==='leakPress')return team.ines>0?'embargo':team.paul>0?'minutes':'correction'
  if(next==='marchNightTV')return route==='minister'?(team.paul>0?'cabinetDeal':'cabinetLeak'):(team.paul>0?'soloNetwork':'soloPress')
  if(next==='aprilCoalition')return team.ines<0?'pressRevolt':team.paul<0?'townRevolt':'coalitionDesk'
  return next
 }
 return {scenes,branch}
})()
if(typeof module!=='undefined')module.exports=novelAdvisers
