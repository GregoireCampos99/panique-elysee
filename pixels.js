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
function skyline(){
 let buildings=''
 for(let i=0;i<22;i++){
  const x=i*13,h=7+(i*7)%11
  buildings+=`<g transform="translate(${x} ${38-h})"><path fill="#555288" d="M0 0h12v${h}H0zM1 -2h10v2H1zm2 -2h6v2H3zm5 -2h2v3H8z"/>`
  for(let y=2;y<h-1;y+=4)for(let j=2;j<12;j+=4)buildings+=`<path fill="${(i+j+y)%3?'#efada7':'#ffe498'}" d="M${j} ${y}h2v2h-2z"/>`
  buildings+='</g>'
 }
 return `<svg class="skyline" viewBox="0 0 286 38" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
 <path fill="#76bce5" d="M0 0h286v38H0z"/><path fill="#ffbd98" d="M0 12h286v26H0z"/><path fill="#fd9874" d="M0 20h286v18H0z"/>
 <path fill="#fff0b1" d="M57 4h9v2h4v3h2v10H52V9h2V6h3z"/>
 <path fill="#fff2d3" d="M9 9h5V6h6V4h8v3h6v2h9v2H9zM91 6h10V3h8v2h5v2h8v1H91zM169 9h8V5h11v2h7v2h6v2h-32zM235 4h6V2h12v2h9v2h-27z"/>
 ${buildings}
 <path fill="#252852" d="M40 1h1v8h2v8h2v5h2v3h-1v3h2v3h2v3h3v4h-6v-3h-3v-2h-7v2h-3v3h-6v-4h3v-3h2v-3h2v-3h-1v-3h2v-5h2V9h2zM0 36h286v2H0z"/>
 <path fill="#fff2c4" d="M92 23h102v13H92z"/><path fill="#272d57" d="M90 23h106v-3h-3v-4h-3v-2H96v2h-3v4h-3z"/>
 ${Array.from({length:16},(_,i)=>`<path fill="#706190" d="M${96+i*6} 25h3v4h-3zm0 6h3v5h-3z"/>`).join('')}
 <path fill="#29284e" d="M124 22h38v-3h-4v-2h-4v-2h-4v-2h-5v-2h-4v2h-5v2h-4v2h-4v2h-4zM142 0h1v13h-1z"/>
 <path fill="#f5d699" d="M125 23h36v13h-36zM132 19h22v-2h-6v-2h-10v2h-6z"/>
 ${[127,133,139,145,151,157].map(x=>`<path fill="#fff9de" d="M${x} 23h3v13h-3z"/>`).join('')}
 <path fill="#1f367c" d="M143 1h4v6h-4z"/><path fill="white" d="M147 1h4v6h-4z"/><path fill="#f4435c" d="M151 1h4v6h-4z"/>
 <path fill="#252852" d="M221 37V21h-2v-3h3v-4h3v3h16v-3h3v4h3v3h-2v16h-6V26h-2v-2h-8v2h-2v11z"/>
 </svg>`
}

// Campaign colours, hand-drawn 8×8 badges and fictional slogans in roster order.
const campaigns=[
 // Macron · scales
 ['284b81','ffdc62','187e18a5a5e7183c','En même temps, mais plus vite.','Both ways. At the same time.'],
 // Le Pen · cat
 ['163e71','98dcff','81c3e7ffbdff5a3c','La France sur ses pattes.','France lands on its feet.'],
 // Mélenchon · megaphone
 ['822137','ffc277','01071f7fff701810','Parlez plus fort, on vote.','Speak up, we’re voting.'],
 // Sarkozy · lightning
 ['204389','97e7ff','061c387e0e1c3060','Le retour, tout de suite.','The comeback starts yesterday.'],
 // Hollande · umbrella
 ['783555','ffc2d3','103c7eff10105020','Le changement, même sous la pluie.','Change, come rain or rain.'],
 // Chirac · apple
 ['315736','e1ee85','0c183c7effff7e66','Une pomme d’avance.','An apple ahead.'],
 // Poutou · spanner
 ['7b2926','ffcf83','060d0f1e3870e040','Du cambouis, pas de cravate.','Grease, no tie.'],
 // Zemmour · book
 ['473254','ffd196','0066ff999999ff18','Le futur à l’imparfait.','The future, in the past tense.'],
 // Royal · sun
 ['853354','ffda86','18995a3c3c5a9918','Le soleil pour tous, par décret.','Sunshine for all, by decree.'],
 // Villepin · quill
 ['155464','a4f4dd','071f3e7478689060','Un vers de plus, un veto de moins.','One more verse, one less veto.'],
 // Lisnard · clapperboard
 ['673354','ffc366','030eda7e00ff817e','La France en première à Cannes.','France premieres at Cannes.'],
 // Chevènement · exit door
 ['393e70','ffdb90','f0909417f71490f0','Partir pour mieux revenir.','Leave now, come back stronger.'],
 // Balladur · bow tie
 ['524968','e5d7ff','0081c3ffdbc38100','Chaque chose en son temps.','All in very good time.'],
 // de Gaulle · Cross of Lorraine
 ['253d55','f9de95','187e1818ff181818','La France, à vous les studios.','France, you’re on the air.'],
 // Napoléon · bicorne
 ['482864','ffd063','00183c7effdb7e00','Cent jours, montre en main.','A hundred days. Start the clock.'],
 // Squeezie · gamepad
 ['4b327e','b8fa90','00667effaff57e42','Le chat a voté.','Chat has voted.'],
 // Aya · notes
 ['792960','ffc3ec','073f33212167e6c0','Le pays connaît le refrain.','Everybody knows the chorus.'],
 // Coluche · heart
 ['843443','ffbc90','0066ffff7e3c1800','Du cœur et du rab.','Heart and second helpings.'],
 // Glucksmann · coffee
 ['304780','ffdf87','281428007f453e7e','L’Europe avant le café.','Europe before coffee.'],
 // Philippe · anchor
 ['1a475a','8de4f4','1824187e18995a3c','Le cap tient. La barbe aussi.','Steady course. Steady beard.'],
 // Attal · pencil
 ['1f5580','a5f3ff','060f1e3c78f0e080','La République, ouvrez vos cahiers.','Republic, open your notebooks.'],
 // Retailleau · shield
 ['253766','c7ddff','187effffff7e3c18','La règle, même à la récré.','Rules apply at recess too.'],
 // Arthaud · picket sign
 ['82232f','ffcd67','ffff81bd81ff1818','Même les slogans font grève.','Even the slogans are on strike.'],
 // Roussel · fork & knife
 ['7f3029','ffdd8c','abababeb43232323','À table, camarades !','Dinner’s ready, comrades!'],
 // Dupont-Aignan · flag
 ['263979','b9d7ff','70fefef080808080','Seul, mais tous ensemble.','Alone, all together.'],
 // Riner · medal
 ['265148','ffdc66','814224183c7e7e3c','Deux tours, un tatami.','Two rounds, one mat.'],
 // Nicolas · receipt
 ['3e5336','def788','ff81bd81b581ff55','Qui paie le bulletin ?','Who’s paying for the ballot?']
]
function campaignBadge(id){
 const bits=campaigns[id][2]
 let path=''
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){
  if(parseInt(bits.slice(2*y,2*y+2),16)&(128>>x))path+='M'+x+' '+y+'h1v1h-1z'
 }
 return `<svg class="badge" aria-hidden="true" viewBox="0 0 8 8" shape-rendering="crispEdges"><path fill="currentColor" d="${path}"/></svg>`
}
function campaignRibbon(id){
 const [,,,fr,en]=campaigns[id]
 return `<div class="ribbon"><span class="seal">${campaignBadge(id)}</span>${L(fr,en)}</div>`
}
