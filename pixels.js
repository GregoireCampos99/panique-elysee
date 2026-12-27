'use strict'
// Original 5 × 7 bitmap lettering. The title remains accessible as text.
function pixelTitle(text){
 const glyphs={A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101311110f',H:'1111111f111111',I:'0e04040404040e',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191513111111',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'11111115151b11',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f','!':'04040404040004','’':'04040800000000'}
 let x=0,d=''
 for(const ch of text.toUpperCase()){
  if(ch===' '){x+=4;continue}
  if(ch==='É'||ch==='À')d+='M'+(x+2)+' 2h1v-1h'+(ch==='É'?1:-1)+'V0h'+(ch==='É'?1:-1)+'v2h-1v1h-1z'
  const glyph=glyphs[ch.normalize('NFD')[0]]
  if(!glyph)continue
  for(let y=0;y<7;y++)for(let i=0;i<5;i++){
   if(parseInt(glyph.slice(2*y,2*y+2),16)&(16>>i))d+='M'+(x+i)+' '+(y+4)+'h1v1h-1z'
  }
  x+=ch==='’'?4:6
 }
 return `<svg viewBox="0 0 ${x} 13" role="img" aria-label="${text}" shape-rendering="crispEdges"><path fill="#0c1129" transform="translate(1 1)" d="${d}"/><path fill="#fff3be" d="${d}"/></svg>`
}
function symbol(kind){
 const art={
  heart:['0110110','1331331','1322221','1222221','0122210','0012100','0001000'],
  flame:['0001000','0012100','0012110','0122221','1223221','1233321','0111110'],
  up:['0001000','0012100','0122210','1222221','0012100','0012100','0011100'],
  down:['0011100','0012100','0012100','1222221','0122210','0012100','0001000'],
  flag:['1111111','1223341','1223341','1111111','1000000','1000000','1000000']
 }
 const colors=['','#151c3c',({heart:'#ff5371',flame:'#ff802c',up:'currentColor',down:'currentColor',flag:'#4289ff'})[kind],'#ffef97','#ff4159']
 const rows=art[kind]
 return `<svg class="symbol" aria-hidden="true" viewBox="0 0 7 7" shape-rendering="crispEdges">${rows.map((line,y)=>[...line].map((v,x)=>+v?`<rect x="${x}" y="${y}" width="1" height="1" fill="${colors[v]}"/>`:'').join('')).join('')}</svg>`
}
// Sky, horizon, scenery and campaign headquarters in roster order.
const scenery=[
 ['4275ba','ffe7a0','rays','Le salon des équilibres','The balancing act'],
 ['233670','92ddff','stars','Le cabinet des chats','The cat cabinet'],
 ['ce3945','ffb86c','rays','La place des tribuns','Speakers’ square'],
 ['23387d','79ccff','storm','Le QG haute tension','High voltage HQ'],
 ['777194','f7b5cd','rain','Le bureau des éclaircies','The sunny spells bureau'],
 ['72b8a6','fff397','orchard','Le verger présidentiel','The presidential orchard'],
 ['843b39','fba755','factory','L’atelier de campagne','The campaign workshop'],
 ['47345b','dc9277','stars','La bibliothèque nationale','The national library'],
 ['f7746d','fff097','rays','La cité solaire','Solar city'],
 ['29829a','b4f3dc','cloud','Le salon des poètes','The poets’ salon'],
 ['46244d','ff9153','beams','Le tapis rouge','The red carpet'],
 ['393968','e79b84','cloud','Le bureau des départs','Departures lounge'],
 ['8472b0','ffdada','stars','Le club des élégants','The gentlemen’s club'],
 ['314962','b8c8d3','radio','Le studio de Londres','London calling'],
 ['553477','ffae44','rays','Le quartier impérial','Imperial headquarters'],
 ['211552','b761ff','grid','Le direct de l’Élysée','Élysée live'],
 ['581959','ff66b7','music','La scène présidentielle','The presidential stage'],
 ['d84a58','ffc481','beams','Le café-théâtre','The comedy club'],
 ['203d92','eabc72','stars','Le café de l’Europe','Café Europa'],
 ['157190','8bedef','cloud','La capitainerie','The harbour office'],
 ['398acf','bfeaff','grid','La salle de classe','The classroom'],
 ['29395a','91aad7','rain','Le poste de garde','The guardhouse'],
 ['a71d2e','ffc640','factory','Le piquet de grève','The picket line'],
 ['b45732','ffca76','orchard','La grande tablée','The banquet hall'],
 ['354998','ef9d99','radio','La tribune tricolore','The tricolour podium'],
 ['126256','ffda55','beams','Le dojo national','The national dojo'],
 ['477841','dbf599','grid','Le bureau des comptes','The accounts office']
]
function headquarters(id){
 const [,,,fr,en]=scenery[id]
 return `<div class="headquarters">${campaignBadge(id)}${L(fr,en)}</div>`
}
function skyArt(mode,id){
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const light=d=>`<path fill="var(--highlight)" opacity=".68" d="${d}"/>`
 const rain=()=>repeat(50,i=>light(`M${i*6} ${i*13%22}h1l-2 5h-1z`))
 switch(mode){
 case 'storm':return rain()+light('M101 0H93L85 12H92L87 24L103 8H96ZM205 0H211L201 10H207L194 20L199 7H194Z')
 case 'rain':return rain()
 case 'rays':return repeat(14,i=>light(`M143 32L${i*24-20} 0h12z`))
 case 'grid':return repeat(25,i=>light(`M${i*12} 0h.5v26h-.5z`))+repeat(5,i=>light(`M0 ${i*6}h286v.5H0z`))
 case 'beams':return light('M32 38L72 0H92ZM256 38L214 0H194ZM55 38L7 0H22ZM230 38L264 0H282Z')
 case 'music':return repeat(57,i=>light(`M${i*5} 26h3v-${4+i*17%22}h-3z`))
 case 'factory':return repeat(5,i=>`<path fill="var(--campaign)" d="M${5+i*58} 28V8h5v13l10-6v6l10-6v13z"/>`+light(`M${6+i*58} 6V3h5V1h9v3h-7v2z`))
 case 'orchard':return repeat(9,i=>`<g transform="translate(${i*33} ${i%3*3+7})"><path fill="#427543" d="M0 20V5h4V0h12v5h4v15z"/><path fill="#ff7257" d="M5 5h3v3H5zM13 9h3v3h-3z"/></g>`)
 case 'radio':return repeat(5,i=>`<circle cx="143" cy="4" r="${14+i*16}" fill="none" stroke="var(--highlight)" opacity=".65"/>`)
 case 'stars':return repeat(31,i=>light(`M${i*9+2} ${(i*7+id)%18}h1v1h1v1h-1v1h-1v-1h-1v-1h1z`))
 default:return ''
 }
}
function skyline(id){
 const [sky,horizon,mode]=scenery[id]
 let buildings=''
 for(let i=0;i<22;i++){
  const x=i*13,h=7+(i*7)%11
  buildings+=`<g transform="translate(${x} ${38-h})"><path fill="var(--campaign)" d="M0 0h12v${h}H0zM1 -2h10v2H1zm2 -2h6v2H3zm5 -2h2v3H8z"/>`
  for(let y=2;y<h-1;y+=4)for(let j=2;j<12;j+=4)buildings+=`<path fill="${(i+j+y)%3?'#efada7':'#ffe498'}" d="M${j} ${y}h2v2h-2z"/>`
  buildings+='</g>'
 }
 return `<svg class="skyline" viewBox="0 0 286 38" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
 <path fill="${sky}" d="M0 0h286v38H0z"/><path fill="${horizon}" d="M0 12h286v26H0z"/><path fill="var(--highlight)" d="M0 20h286v18H0z"/>
 <path fill="#fff0b1" d="M57 4h9v2h4v3h2v10H52V9h2V6h3z"/>
 ${skyArt(mode,id)}
 <path opacity="${mode==='cloud'?1:.32}" fill="#fff2d3"  d="M9 9h5V6h6V4h8v3h6v2h9v2H9zM91 6h10V3h8v2h5v2h8v1H91zM169 9h8V5h11v2h7v2h6v2h-32zM235 4h6V2h12v2h9v2h-27z"/>
 ${buildings}
 <path fill="#252852" d="M40 1h1v8h2v8h2v5h2v3h-1v3h2v3h2v3h3v4h-6v-3h-3v-2h-7v2h-3v3h-6v-4h3v-3h2v-3h2v-3h-1v-3h2v-5h2V9h2zM0 36h286v2H0z"/>
 <path fill="#fff2c4" d="M92 23h102v13H92z"/><path fill="#272d57" d="M90 23h106v-3h-3v-4h-3v-2H96v2h-3v4h-3z"/>
 ${Array.from({length:16},(_,i)=>`<path fill="#706190" d="M${96+i*6} 25h3v4h-3zm0 6h3v5h-3z"/>`).join('')}
 <path fill="#29284e" d="M124 22h38v-3h-4v-2h-4v-2h-4v-2h-5v-2h-4v2h-5v2h-4v2h-4v2h-4zM142 0h1v13h-1z"/>
 <path fill="#f5d699" d="M125 23h36v13h-36zM132 19h22v-2h-6v-2h-10v2h-6z"/>
 ${[127,133,139,145,151,157].map(x=>`<path fill="#fff9de" d="M${x} 23h3v13h-3z"/>`).join('')}
 <path fill="#1f367c" d="M143 1h4v6h-4z"/><path fill="white" d="M147 1h4v6h-4z"/><path fill="#f4435c" d="M151 1h4v6h-4z"/>
 <path fill="#252852" d="M221 37V21h-2v-3h3v-4h3v3h16v-3h3v4h3v3h-2v16h-6V26h-2v-2h-8v2h-2v11z"/>
 ${[103,173].map(x=>`<g transform="translate(${x} 20)"><path fill="var(--campaign)" d="M0 0h10v14l-5-3-5 3z"/><path fill="var(--highlight)" transform="translate(1 1)" d="${badgePath(id)}"/></g>`).join('')}
 </svg>`
}

// Campaign colours, hand-drawn 8×8 badges and fictional slogans in roster order.
// Ink, accent, badge bitmap, FR and EN slogans, paper tint, lettering, tile path.
const campaigns=[
 // Macron · scales
 ['284b81','ffdc62','187e18a5a5e7183c','En même temps, mais plus vite.','Both ways. At the same time.','e1e9fb','classic','M0 24L24 0 48 24 24 48Z'],
 // Le Pen · cat
 ['163e71','98dcff','81c3e7ffbdff5a3c','La France sur ses pattes.','France lands on its feet.','d7effb','soft','M0 12Q12 0 24 12T48 12M0 36Q12 24 24 36T48 36'],
 // Mélenchon · megaphone
 ['822137','ffc277','01071f7fff701810','Parlez plus fort, on vote.','Speak up, we’re voting.','ffe3ca','bold','M0 48L48 0M0 42L42 0M6 48L48 6'],
 // Sarkozy · lightning
 ['204389','97e7ff','061c387e0e1c3060','Le retour, tout de suite.','The comeback starts yesterday.','dce6ff','bold','M0 24L28 0 20 24H48L20 48 28 24Z'],
 // Hollande · umbrella
 ['783555','ffc2d3','103c7eff10105020','Le changement, même sous la pluie.','Change, come rain or rain.','f9dfe9','soft','M12 4l-6 12M36 28l-6 12'],
 // Chirac · apple
 ['315736','e1ee85','0c183c7effff7e66','Une pomme d’avance.','An apple ahead.','eaf1d1','classic','M0 24Q24 0 48 24Q24 48 0 24Z'],
 // Poutou · spanner
 ['7b2926','ffcf83','060d0f1e3870e040','Du cambouis, pas de cravate.','Grease, no tie.','ffdcb9','bold','M0 0L24 24 48 0M0 12L24 36 48 12'],
 // Zemmour · book
 ['473254','ffd196','0066ff999999ff18','Le futur à l’imparfait.','The future, in the past tense.','f0e3d0','classic','M4 0V48M9 0V48M39 0V48M44 0V48'],
 // Royal · sun
 ['853354','ffda86','18995a3c3c5a9918','Le soleil pour tous, par décret.','Sunshine for all, by decree.','ffedc5','soft','M24 0V48M0 24H48M0 0L48 48M0 48L48 0'],
 // Villepin · quill
 ['155464','a4f4dd','071f3e7478689060','Un vers de plus, un veto de moins.','One more verse, one less veto.','d9f2eb','classic','M0 12H48M0 36H48M8 0V48'],
 // Lisnard · clapperboard
 ['673354','ffc366','030eda7e00ff817e','La France en première à Cannes.','France premieres at Cannes.','ffe0c5','bold','M4 4H44V44H4ZM9 9H39V39H9Z'],
 // Chevènement · exit door
 ['393e70','ffdb90','f0909417f71490f0','Partir pour mieux revenir.','Leave now, come back stronger.','e1e2f6','pixel','M0 16H32L22 6M32 16L22 26M0 32H16'],
 // Balladur · bow tie
 ['524968','e5d7ff','0081c3ffdbc38100','Chaque chose en son temps.','All in very good time.','eee6f9','classic','M0 0L48 48M0 48L48 0M24 0V48'],
 // de Gaulle · Cross of Lorraine
 ['253d55','f9de95','187e1818ff181818','La France, à vous les studios.','France, you’re on the air.','dae4e6','pixel','M0 24H10L16 12 24 36 32 12 38 24H48'],
 // Napoléon · bicorne
 ['482864','ffd063','00183c7effdb7e00','Cent jours, montre en main.','A hundred days. Start the clock.','f3e1ba','classic','M0 0L24 48 48 0M0 48L24 0 48 48'],
 // Squeezie · gamepad
 ['4b327e','b8fa90','00667effaff57e42','Le chat a voté.','Chat has voted.','e6dcff','pixel','M0 8H16V24H32V40H48M8 32V40H16'],
 // Aya · notes
 ['792960','ffc3ec','073f33212167e6c0','Le pays connaît le refrain.','Everybody knows the chorus.','ffdcf6','soft','M0 24Q12 0 24 24T48 24M0 30Q12 6 24 30T48 30'],
 // Coluche · heart
 ['843443','ffbc90','0066ffff7e3c1800','Du cœur et du rab.','Heart and second helpings.','ffe4d7','bold','M0 0V48M8 0V48M24 0V48M32 0V48'],
 // Glucksmann · coffee
 ['304780','ffdf87','281428007f453e7e','L’Europe avant le café.','Europe before coffee.','dee8fa','classic','M24 6L29 19 43 19 32 28 36 42 24 34 12 42 16 28 5 19 19 19Z'],
 // Philippe · anchor
 ['1a475a','8de4f4','1824187e18995a3c','Le cap tient. La barbe aussi.','Steady course. Steady beard.','d1eef0','soft','M0 12Q12 28 24 12Q36 28 48 12M0 36Q12 52 24 36Q36 52 48 36'],
 // Attal · pencil
 ['1f5580','a5f3ff','060f1e3c78f0e080','La République, ouvrez vos cahiers.','Republic, open your notebooks.','e1f4ff','pixel','M0 0H48V48H0ZM0 24H48M24 0V48'],
 // Retailleau · shield
 ['253766','c7ddff','187effffff7e3c18','La règle, même à la récré.','Rules apply at recess too.','dce2ef','bold','M0 0L24 16 48 0M0 24L24 40 48 24'],
 // Arthaud · picket sign
 ['82232f','ffcd67','ffff81bd81ff1818','Même les slogans font grève.','Even the slogans are on strike.','ffe3a8','bold','M0 8H48M0 14H48M0 32H48M0 38H48'],
 // Roussel · fork & knife
 ['7f3029','ffdd8c','abababeb43232323','À table, camarades !','Dinner’s ready, comrades!','ffe6cf','classic','M12 0V48M36 0V48M0 12H48M0 36H48'],
 // Dupont-Aignan · flag
 ['263979','b9d7ff','70fefef080808080','Seul, mais tous ensemble.','Alone, all together.','e7ebff','pixel','M0 0L48 24 0 48M0 12L24 24 0 36'],
 // Riner · medal
 ['265148','ffdc66','814224183c7e7e3c','Deux tours, un tatami.','Two rounds, one mat.','d9f1db','bold','M0 0H32V16H0M16 16V32H48M16 32V48'],
 // Nicolas · receipt
 ['3e5336','def788','ff81bd81b581ff55','Qui paie le bulletin ?','Who’s paying for the ballot?','edf3cb','pixel','M0 8H48M0 40H48M8 24H24M32 24H40']
]
function badgePath(id){
 const bits=campaigns[id][2]
 let path=''
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){
  if(parseInt(bits.slice(2*y,2*y+2),16)&(128>>x))path+='M'+x+' '+y+'h1v1h-1z'
 }
 return path
}
function campaignBadge(id){
 const path=badgePath(id)
 return `<svg class="badge" aria-hidden="true" viewBox="0 0 8 8" shape-rendering="crispEdges"><path fill="currentColor" d="${path}"/></svg>`
}
function campaignRibbon(id){
 const [,,,fr,en]=campaigns[id]
 return `<div class="ribbon"><span class="seal">${campaignBadge(id)}</span>${L(fr,en)}</div>`
}
