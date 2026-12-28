const campaignNames=['Emmanuel Macron', 'Marine Le Pen', 'Jean-Luc Mélenchon', 'Nicolas Sarkozy', 'François Hollande', 'Jacques Chirac', 'Philippe Poutou', 'Éric Zemmour', 'Ségolène Royal', 'Dominique de Villepin', 'David Lisnard', 'Jean-Pierre Chevènement', 'Édouard Balladur', 'Charles de Gaulle', 'Napoléon Ier', 'Squeezie', 'Aya Nakamura', 'Coluche', 'Raphaël Glucksmann', 'Édouard Philippe', 'Gabriel Attal', 'Bruno Retailleau', 'Nathalie Arthaud', 'Fabien Roussel', 'Nicolas Dupont-Aignan', 'Teddy Riner', 'Nicolas']
const originalIds=[0,5,4,3,1,7,9,10,2]
// Extra fighting-game slots leave the platformer's order intact.
if(document.getElementById('ring')){
 for(const [candidate,fr,en,stage,tint,sky,haze] of [
  [8,'La rose du Poitou','The rose of Poitou','Rose garden','#ff75ab','#542363','#ff9279'],
  [25,'Le judogi couronné','The crowned judoka','Olympic dojo','#ffc24f','#112654','#54c1e6'],
  [18,'Le café européen','The European espresso','Brussels café','#86ceff','#23388a','#b491e4']
 ]){
  originalIds[cast.length]=candidate
  cast.push([campaignNames[candidate],'',stage,tint,sky,haze])
  mascotNames.push([fr,en])
 }
}
const contenders=(()=>{
 const m=location.hash.match(/^#final=(\d{1,2}),(\d{1,2})$/)
 if(!m||+m[1]===+m[2]||!campaignNames[+m[1]]||!campaignNames[+m[2]])return null
 return m.slice(1).map((value,i)=>{
  const candidate=+value
  const id=originalIds.indexOf(candidate)
  if(id>=0)return id
  const slot=9+i,name=campaignNames[candidate]
  cast[slot][0]=name
  cast[slot].badge=name.split(' ').map(n=>n[0]).join('').slice(0,3)
  cast[slot][3]='hsl('+candidate*137+' 85% 71%)'
  mascotNames[slot]=['Bulletin','Ballot']
  originalIds[slot]=candidate
  return slot
 })
})()
function podium(dialog,winner,loser,venue){
 const prev=c
 let screen=dialog.querySelector('.podium')
 if(!screen){
  screen=document.createElement('canvas')
  screen.className='podium'
  dialog.prepend(screen)
 }
 screen.hidden=false
 screen.setAttribute('aria-label',cast[winner][0]+' 🏆 · '+cast[loser][0])
 use(screen,400,148)
 const seed=winner*11+loser
 world(400,148,venue,seed*3,seed)
 palace(90,133,venue)
 box(0,0,400,148,'#11103542')
 for(let i=1;i<=94;i++)box(rand(i+seed)*396,rand(i*17+seed)*117,3,4,[cream,cast[winner][3],'#f84a62','#628bff'][i%4])
 platform(0,128,400,22,winner)
 box(65,111,125,17,ink);box(65,111,125,4,cast[winner][3])
 sprite(winner,123,110,winner===12?2.6:3,1)
 box(151,17,3,94,ink);flag(152,17,19);disc(152,15,4,cream)
 c.save();c.translate(316,104);c.rotate(-Math.PI/2);sprite(loser,0,0,2.3,0,-1);c.restore()
 for(let i=0;i<3;i++){box(248+i*12,72-i%2*8,7,2,cream);box(250+i*12,70-i%2*8,2,7,cream)}
 c.fillStyle=cream;c.textAlign='center';c.font='bold 11px monospace'
 c.fillText(cast[winner][0],124,125,120)
 c=prev
 beep(960,.44)
}

