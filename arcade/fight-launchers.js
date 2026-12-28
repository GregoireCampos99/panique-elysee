'use strict'
// Visuals only. Draw behind the fighters, centred on the landing lane.
// The scene clock keeps running during hit-stop and is independent of the physics.
const drawLauncher=(()=>{
 const white='#fff9df',gold='#ffcc43',red='#f52c49',cyan='#66f7ff',blue='#3176dd'
 const clamp=n=>Math.max(0,Math.min(1,n))
 const ease=t=>1-(1-clamp(t))**3
 function panel(x,y,w,h,color){
  box(x-2,y-2,w+4,h+4,ink);box(x,y,w,h,color)
 }
 function path(points,color,width){
  c.beginPath()
  for(const [x,y] of points)c.lineTo(x,y)
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 function ring(x,y,r,color,width){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.lineWidth=width;c.strokeStyle=color;c.stroke()
 }
 function sparkle(x,y,t){
  twinkle(x,y,Math.round(3+2*Math.sin(10*t+x)),white)
 }
 function lift(t){
  // Open the sliding doors and raise the car in its shaft.
  const rise=Math.round(32*ease((t-.065)*2.6)),gap=Math.round(23*ease(t*4))
  for(const side of [-1,1]){
   box(side*32-2,-127,4,127,ink)
   box(side*32,-127,1,127,gold)
   for(let j=0;j<9;j++)box(side*32-3,-118+j*14,7,2,'#7087ac')
  }
  c.save();c.translate(0,7-rise)
  panel(-36,-81,72,82,gold)
  panel(-30,-76,60,73,'#172956')
  for(let j=0;j<7;j++)box(-27+j*9,-72,2,66,'#344577')
  for(const side of [-1,1]){
   c.save();c.scale(side,1)
   box(gap,-75,29-gap,71,'#94bddd')
   box(gap,-75,3,71,white);box(26,-75,3,71,'#5576ac')
   box(32,-46,3,18,ink);box(32,-43,3,4,cyan)
   c.restore()
  }
  panel(-16,-98,32,16,'#112149')
  hudShape([[-13,-88],[-8,-94],[-3,-88]],cyan)
  box(-10,-88,4,4,cyan)
  textAt(String(1+Math.floor(clamp(t*1.7)*6)),6,-86,12,gold)
  panel(-39,-4,78,6,gold);box(-36,-4,72,2,white)
  sparkle(36,-80,t);c.restore()
 }
 function pip(t){
  const size=ease(t*3)
  c.save();c.scale(size,size);c.translate(0,-57)
  path([[0,-22],[0,-41],[10,-58]],ink,8)
  path([[0,-22],[0,-41],[10,-58]],'#9b582d',4)
  hudShape([[-1,-44],[-22,-41],[-38,-56],[-18,-58]],'#a3f44f',ink)
  for(const d of [-1,1]){
   c.save();c.scale(d,1);c.translate(16+16*ease((t-.32)*3),0);c.rotate(t*.5)
   disc(0,0,32,ink);disc(0,0,30,red);disc(-3,-2,25,'#ffed9a')
   disc(15,-11,4,white);disc(18,-6,2,white)
   c.restore()
   for(let j=0;j<3;j++){
    const u=clamp((t-.15-j*.075)*1.55)
    const x=d*u*(68+j*10),y=-72*Math.sin(Math.PI*u)+j*8
    hudShape([[x-3,y],[x,y-8],[x+4,y],[x,y+4]],'#50232c',gold)
   }
  }
  c.restore()
 }
 function thunder(t){
  for(let i=-2;i<=2;i++){
   const y=-100+(i%2)*6
   disc(i*15,y,17,ink);disc(i*15,y-2,15,'#785dc4');disc(i*15,y-7,9,'#b79dff')
  }
  for(let j=0;j<12;j++)box(rand(j)*117-56,-90+(rand(j+5)*86+t*180)%86,2,8,cyan)
  for(const side of [-1,1]){
   const x=side*28
   const bolt=[[x,-100],[x+side*15,-72],[x,-72],[x+side*18,-43],[x+side*4,-43],[x,-9]]
   path(bolt,'#6942e2',12);path(bolt,gold,7);path(bolt,white,3)
  }
  for(let i=0;i<6;i++){
   const x=(i%2?1:-1)*(48+9*Math.cos(i+t*6)),y=-97*clamp(t*1.4-i*.06)
   disc(x-3,y,4,red);disc(x+3,y,4,red)
   hudShape([[x-7,y],[x+7,y],[x,y+9]],red)
  }
 }
 function privateJet(t){
  const u=ease(t*1.12)
  c.save();c.translate(-117+207*u,-19-91*u);c.rotate(-.45)
  for(let j=0;j<3;j++)box(-168,-8+j*6,145,5,[blue,white,red][j])
  hudShape([[-46,-7],[-56,-30],[-42,-30],[-22,-9],[26,-9],[40,-3],[49,4],[42,10],[-29,10],[-55,0]],white,ink)
  hudShape([[-49,-27],[-41,-27],[-28,-11],[-43,-11]],blue)
  box(-37,4,76,3,red);box(26,-4,10,4,ink)
  for(let j=-22;j<=20;j+=7)box(j,-4,4,4,blue)
  hudShape([[-18,3],[10,3],[-24,29],[-40,28]],'#a8d5ff',ink)
  panel(-24,13,18,7,blue);box(-24,13,3,7,red)
  c.restore()
 }
 function paw(t){
  const u=ease(t*2.8)
  c.save();c.translate(16,-50*u);c.rotate(.32-.63*u)
  disc(0,4,37,ink);disc(0,4,33,'#ddd6ff');disc(0,2,21,'#fc77a1')
  for(const x of [-36,-12,12,36]){
   const y=-45+Math.abs(x)*.52
   disc(x,y,14,ink);disc(x,y,12,white);disc(x,y,8,'#ff86ac')
   hudShape([[x-5,y-11],[x+3,y-27],[x+4,y-10]],white,ink)
  }
  c.restore()
  for(let j=0;j<3;j++){
   const x=2+j*15
   hudShape([[x-48,-5],[x-32,-33],[x+41*u,-112*u],[x-26,-23]],'#fffbd5','#fd729e')
  }
 }
 function exam(t){
  c.save();c.translate(13,-73*ease(t*3));c.rotate(.12)
  panel(-36,-43,72,86,white)
  for(let i=0;i<8;i++)box(-33,-12+i*7,66,1,'#91bfee')
  box(-26,-39,1,79,'#ff9094')
  textAt('0/20',6,-21,17,red)
  ring(6,-27,23*ease(t*4),red,2)
  for(let i=0;i<4;i++){
   if(t<i*.075)continue
   const y=-4+i*10
   path([[20,y],[26,y+6]],red,3);path([[20,y+6],[26,y]],red,3)
  }
  c.translate(24,-4+32*clamp(t*2));c.rotate(.47)
  panel(-3,-58,7,49,red);box(-3,-55,7,4,cream)
  hudShape([[-4,-9],[4,-9],[0,1]],gold,ink);c.restore()
 }
 function veto(t){
  const thump=ease(t*4)
  c.save();c.translate(8,-77);c.rotate(-.08)
  panel(-47,-45,94,87,white)
  for(let j=0;j<7;j++)box(-39,-28+j*10,j%2?62:76,2,'#9fb1c8')
  box(-46,-44,92,7,blue)
  if(thump>.95){
   c.rotate(-.04);panel(-49,-43,98,32,red);box(-46,-40,92,26,white)
   hudType(L('VÉTO','VETO'),0,-20,21,red)
   c.rotate(.04)
  }
  c.translate(0,-65+47*thump-21*ease((t-.27)*4))
  panel(-10,-17,20,12,'#9b493d');panel(-18,-23,36,8,'#c96943')
  panel(-45,-11,90,12,ink);box(-42,-11,84,5,gold);box(-43,-2,86,4,red)
  c.restore()
 }
 function carpet(t){
  const h=89*ease(t*2.4)
  hudShape([[-80,0],[-28,-h],[28,-h],[80,0]],'#aa1240',gold)
  hudShape([[-64,0],[-21,-h],[21,-h],[64,0]],'#f9354f')
  panel(-33,-h-6,66,11,red)
  for(const d of [-1,1]){
   for(let j=0;j<3;j++){
    const x=(75-j*16)*d,y=-j*h*.43
    box(x-2,y-29,4,29,gold);box(x-7,y,14,3,ink);disc(x,y-29,5,gold)
    if(j<2)path([[x,y-28],[x-8*d,y-25],[x-16*d,y-h*.43-28]],red,3)
   }
   for(let j=0;j<3;j++){
    const x=d*(75-10*j),y=-58-j*26
    panel(x-9,y-5,18,11,'#374266');disc(x,y,5,ink);disc(x,y,3,cyan)
    sparkle(x+5,y-7,t+j)
   }
  }
 }
 function uprising(t){
  for(const d of [-1,1]){
   const y=-108*ease(t*3)
   box(d*36,y,3,-y+.1,gold)
   for(let j=0;j<45;j++){
    const v=y+3+4*Math.sin(j*.15-t*9)
    box(d*(36+j),v,2,29,j%14<4?'#b71b40':red)
   }
  }
  for(let i=-2;i<=2;i++){
   const u=ease((t-Math.abs(i)*.08)*3.6)
   c.save();c.translate(i*30,-(85-Math.abs(i)*19)*u);c.scale(.84,.84)
   panel(-10,4,20,54,'#ed4148');panel(-14,-13,28,22,gold)
   for(let j=0;j<4;j++)panel(-14+j*8,-21+Math.abs(j-1)*2,6,12,gold)
   panel(-16,-8,19,7,'#ff963e');box(-9,10,18,5,white)
   c.restore()
  }
 }
 function ignition(t){
  panel(-25,-28,50,29,red);panel(-23,-38,46,13,'#9aa4b8')
  c.save();c.translate(-26,-27);c.rotate(-1.75*ease(t*5));panel(0,-20,50,20,red);c.restore()
  for(let i=-3;i<=3;i++){
   const x=i*11,h=(86-Math.abs(i)*14+9*Math.sin(t*19+i))*ease(t*3)
   const pts=[[x-16,-25],[x-17,-25-h*.52],[x-9,-19-h*.4],[x+7,-24-h],[x+18,-24-h*.42],[x+13,-25]]
   hudShape(pts,'#ff4620');hudShape([[x-9,-26],[x+6,-24-h*.7],[x+9,-26]],'#ffdc32')
   sparkle(x+3,-32-h,t)
  }
 }
 function highNote(t){
  const u=ease(t*2)
  for(let j=0;j<5;j++){
   const line=[]
   for(let x=-92;x<=92;x+=3)line.push([x,-23-j*6-35*u+11*Math.sin(x*.066-7*t)])
   path(line,'#91e7ff',1.6)
  }
  for(let i=-2;i<=2;i++){
   c.save();c.translate(i*35,-(84-24*Math.abs(i))*u);c.rotate(.18)
   const k=i%2?cyan:white
   disc(-5,0,9,ink);disc(-5,0,7,k);box(0,-37,4,38,k)
   hudShape([[0,-37],[17,-30],[18,-17],[12,-23],[1,-27]],k)
   sparkle(8,-34,t);c.restore()
  }
 }
 // The two guest slots in a campaign can represent different candidates.
 // Each ballot breaks out of the urn with its own animated emblem.
 function emblem(n,t){
  const wave=Math.sin(t*13)
  switch(n){
   case 6: // Strike placard
    c.rotate(wave*.25);box(-2,0,4,19,gold);panel(-19,-15,38,21,red);textAt('STOP',0,1,14,white);break
   case 8: // Town hall
    panel(-18,-13,36,22,cyan);hudShape([[-13,9],[-12,17],[-4,9]],cyan)
    for(let i=-1;i<=1;i++)disc(i*9,-2+2*Math.sin(t*17+i),3,ink)
    break
   case 11: // Tricolour cockade
    for(const [r,k] of [[17,red],[12,white],[7,blue]])disc(0,0,r+wave,k)
    break
   case 12: // Polls
    for(let i=0;i<4;i++)box(i*9-17,15,7,-(9+8*i)*ease(t*4-i*.3),i===3?gold:cyan)
    break
   case 13: // Radio broadcast
    for(const d of [-1,1])for(let i=0;i<2;i++){
     const x=d*(10+i*5+wave*2)
     path([[x,-10],[x+3*d,0],[x,10]],cyan,2)
    }
    box(-2,0,4,15,white);box(-8,14,16,3,white);panel(-6,-14,12,20,gold)
    for(let j=-10;j<=2;j+=4)box(-6,j,8,2,ink)
    break
   case 14: // Austerlitz
    c.rotate(t*3);disc(0,0,10,gold)
    for(let j=0;j<8;j++){c.rotate(Math.PI/4);box(-1,12,3,7,gold)}
    break
   case 15:
    c.scale(1+wave*.09,1+wave*.09);panel(-18,-13,36,26,red)
    hudShape([[-6,-9],[10,0],[-6,9]],white);break
   case 16:
    c.rotate(t*10);disc(0,0,17,white);ring(0,0,13,cyan,3)
    hudShape([[0,0],[-6,-16],[5,-16]],'#78a3dd');disc(0,0,6,blue);disc(0,0,2,ink);break
   case 17:
    disc(0,0,17,gold);disc(-7,-5,3,ink);disc(7,-5,3,ink)
    path([[-10,3],[0,10+wave*2],[10,3]],ink,3);break
   case 18:
    disc(0,0,19,blue);c.rotate(t*2)
    for(let j=0;j<12;j++){c.rotate(Math.PI/6);disc(0,14,2,gold)}
    break
   case 19: // Le Havre
    c.rotate(.21*wave);ring(0,-11,5,white,3);box(-2,-7,4,23,white);box(-10,-5,20,3,white)
    path([[-15,5],[-10,12],[0,16],[10,12],[15,5]],white,4);break
   case 20:
    panel(-19,-14,38,28,'#156657');textAt('ABC'.slice(0,1+Math.floor(t*9)),0,6,17,white);break
   case 21:
    c.rotate(-.32);box(-20,-10,40,20,gold)
    for(let i=0;i<4;i++)box(-20+i*10+t*10,-10,5,20,ink)
    break
   case 22:
    c.rotate(wave*.22);box(-2,-17,4,35,white)
    hudShape([[0,-15],[19,-6],[0,2],[-19,9],[-19,-8]],red);break
   case 23:
    for(const x of [-12,0,12])path([[x,-4],[x+3*wave,-10],[x,-17]],white,2)
    path([[-9,16],[0,4],[9,16]],white,3)
    hudShape([[-19,-2],[19,-2],[10,8],[-10,8]],red);break
   case 24:
    c.translate(0,4*wave);hudShape([[-20,2],[20,-14],[7,16],[-3,5],[10,-6],[-8,3]],white);break
   case 25: // Black belt
    c.rotate(.16*wave);panel(-18,-16,36,32,white)
    path([[-12,-16],[2,1],[11,-16]],'#aec2de',4)
    box(-18,-2,36,6,ink);path([[-9,14],[0,0],[9,14]],ink,6);break
   case 26:
    c.rotate(wave*.25);textAt('?',0,13,38,gold);break
  }
 }
 function ballot(fx,t){
  const rise=ease(t*3),color=fx.color
  for(let j=0;j<16;j++){
   const x=(j%2?1:-1)*(25+48*rand(j))*rise
   const y=-25-(55+46*rand(j+13))*Math.sin(t*Math.PI)
   box(x,y,3,6,j%3?color:gold)
  }
  c.save();c.translate(0,-18-84*rise)
  panel(-45,-23,90,51,white);box(-43,-21,43,43,ink)
  box(3,-21,40,43,color);hudType(cast[fx.id].badge,23,5,17,ink,'center',37)
  c.translate(-22,0);emblem(originalIds[fx.id],t);c.restore()
  panel(-39,-30,78,30,'#213460')
  panel(-44,-34,88,7,color)
  for(const x of [-34,28])box(x,-24,6,21,color)
 }
 const scenes=[lift,pip,thunder,privateJet,paw,exam,veto,carpet,uprising,ignition,highNote]
 return (fx,progress)=>{
  const t=reducedMotion.matches ? .46 : progress
  c.save()
  c.translate(Math.max(45,Math.min(435,fx.x)),Math.max(152,Math.min(ground,fx.y+26)))
  c.globalAlpha=Math.min(1,progress*13,(1-progress)*4)
  // Keep lettering upright even when the move comes from the right.
  if(cast[fx.id].badge)ballot(fx,t)
  else{
   if(![0,5,6].includes(fx.id))c.scale(fx.dir,1)
   scenes[fx.id](t)
  }
  c.restore()
 }
})()
