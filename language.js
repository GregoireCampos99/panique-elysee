'use strict'
// The order matches engine.js. Gameplay uses the same numeric data in both languages.
const english={
 factions:['Communists','Greens','Social Democrats','Centrists','Conservatives','Nationalists'],
 demographics:['Women','Men','Ages 18–44','Ages 45+'],
 powers:['Both Sides at Once','Operation Kitten','Double Hologram','The Comeback Tour','A Shower of Compromises','Market Day','No Tie Required','The U-Turn','Law and Fairness','Speech at the UN','Red Carpet','Surprise Resignation','Unruffled','The June 18 Appeal','The Hundred Days','Surprise Livestream','Summer Hit','The Last Laugh','European Op-Ed','Battle Beard','Back to School Early','Call to Order','General Strike','The People’s Banquet','Going Solo','Ippon','The Receipt'],
 traits:['Inner Circle','Navy Blue Base','Rally Generation','Right Lane, Fast Lane','Permanent Compromise','Market Regular','Union Badge','Prime Time','Citizen Pact','Diplomatic Flair','Mayors’ Network','Republican Reflex','The Regulars’ Table','London Calling','Imperial Guard','Livestream Generation','Viral Chorus','Open Mic Solidarity','Brussels Café','Harbour Roots','Fast Track','Vendée Connections','Picket Line','Comrades’ Banquet','Sovereignty First','Podium Finish','Taxpayers’ Club'],
 events:[
 ['The €800 dinner','The summit bill arrives. Nicolas wants to know if the bread was included.',
 'I’ll pay it back. Even the ice cubes.','Publish the receipts from every ministry.','French cuisine is a strategic industry.'],
 ['Live from the farm show','A cow at the Paris Agricultural Show refuses to shake your hand.',
 'Offer her a guaranteed minimum price for milk.','One hectare of pasture per minister.','Cut the red tape. She can sign online.'],
 ['The 8:12 train','The inaugural train arrived yesterday. French railways say they got the month wrong.',
 'More local lines, fewer grand announcements.','Let the operators fight over the platform.','French-built trains get priority.'],
 ['Caught on a hot mic','Your adviser calls your manifesto “a lovely PDF.”',
 'Fair point. We’ll rewrite it with the unions.','Make him Minister for Digital Affairs.','It’s 49.3 MB. I’ll compress it.'],
 ['The heating bill','The prime minister’s office is now heating the pavement.',
 'Insulate the draughtiest buildings. Start with his office.','Fund energy rebates with a windfall tax.','French nuclear power. Even for the toaster.'],
 ['The pension debate','The host asks for a retirement age. Your notes say “it depends.”',
 'Sixty. My banker just walked off the set.','Phase in retirement based on how demanding the job is.','Reward every extra year on the job.'],
 ['A closet with a view','A Paris studio is so small that viewers have to tour it in two groups.',
 'A ceiling on rents. A floor on floor space.','Turn empty offices into homes.','Scrap three out of four permits.'],
 ['Live with Squeezie','Two million viewers are waiting for an answer. The chat demands a referendum.',
 'Votes at sixteen. After homework.','Put the national accounts online, line by line.','A citizens’ referendum this Sunday.'],
 ['Aya’s chorus','The national ceremony needs an anthem. It’s already gone through three juries.',
 'Give the artists free rein.','An orchestra in every school.','La Marseillaise, followed by six encores.'],
 ['The toll that wouldn’t die','A motorway that paid for itself in 1998 is still doing very well for itself.',
 'Buy back the concessions.','Put each toll towards a train ticket.','Free passage for commuters.'],
 ['Pandas from Beijing','China offers two pandas in exchange for the regional rail contract.',
 'Thanks for the pandas. We’ll build the trains here.','Open it to EU bids. Even the pandas.','No takeoff until we see the carbon footprint.','China'],
 ['Strategic Camembert','The US announces a tariff on runny cheese.',
 'Tax ketchup. By the stain.','Let all 27 EU countries negotiate together.','Help small dairies sell locally.','United States'],
 ['The longest table','Russia proposes a summit. You need binoculars to see the interpreter.',
 'One European delegation. One chair.','France will speak for itself.','No photo op without a humanitarian agreement.','Russia'],
 ['Barbecue in Brasília','Brazil wants an agricultural deal signed before dessert.',
 'No signature without forest protections.','Yes to trade, on equal standards.','Our steaks stay home. So do yours.','Brazil'],
 ['The summit without a stage','The African Union offers to draft the joint statement. Paris has already printed it.',
 'Start with a blank page and equal say.','A joint university exchange programme.','Industrial contracts. No speeches.','African Union']
 ],
 reactions:{
 'China':['Beijing takes the pandas back.','Beijing forms a bamboo commission.','Beijing asks for the commission’s carbon footprint.'],
 'United States':['Washington takes ketchup off the table.','Washington agrees to a video call at 3 a.m.','Washington discovers farm shops.'],
 'Russia':['Moscow adds a leaf to the table.','Moscow sends a bilateral seating plan.','The photo op is postponed.'],
 'Brazil':['Brasília gets the satellite maps out again.','Brasília asks for a translation of “terroir.”','Dessert is cancelled.'],
 'African Union':['Addis Ababa takes back the pen.','The first exchange will be strictly tie-free.','The summit finishes early.']
 }
}
let isEnglish=typeof location!=='undefined' && (location.pathname?.endsWith('/en.html')||location.search?.includes('lang=en'))||false
const L=(fr,en)=>isEnglish?en:fr
const localizedEvents=english.events.map(([title,body,a,b,c,country])=>[title,body,[a],[b],[c],country])
const textEvents=()=>L(events,localizedEvents)
const textFactions=()=>L(factions,english.factions)
const textGroups=()=>L(demographics,english.demographics)
const powerName=i=>L(abilities[i][0],english.powers[i])
const rankLabel=n=>isEnglish?'#'+n:n+(n===1?'er':'e')
function setLanguage(en){
 isEnglish=en
 if(!document.documentElement)return
 document.documentElement.lang=en?'en':'fr'
 document.title=L('Panique à l’Élysée !','Panic at the Élysée!')
 document.querySelector('.logo span').innerHTML=pixelTitle(document.title)
 document.querySelector('nav').innerHTML=`<button data-do="language" lang="${L('en','fr')}">${L('English','Français')}</button><button data-do="source">${L('Sondage','Poll')}</button><button data-do="rules">${L('Règles','Rules')}</button><button data-do="restart">${L('Recommencer','Restart')}</button>`
 document.querySelector('footer').innerHTML=L('Satire politique · Factions, propos, événements et reports simulés · <a href="credits.html" target="_blank" rel="noopener">Crédits photo</a>','Political satire · Fictional remarks, events, factions and vote transfers · <a href="credits-en.html" target="_blank" rel="noopener">Photo credits</a>')
}
