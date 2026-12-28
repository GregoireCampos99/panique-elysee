const cast=[
 ['Emmanuel Macron','Double jump','Neon district','#5cf5ec','#3146ac','#b65ce7','#553046','#ffc592','Drones'],
 ['Jacques Chirac','Extra heart','Orchard hill','#c9f578','#3188a0','#ffcf85','#723544','#a75b42','Apples'],
 ['François Hollande','Hold jump to glide','Rainy rooftops','#ff93bd','#403775','#92a5ff','#151931','#e99b70','Storm clouds'],
 ['Nicolas Sarkozy','Fast sprint','Foundry row','#ffab45','#982956','#ff9771','#763647','#ffda9d','Gearbots'],
 ['Marine Le Pen','Longer protection after hits','Moonlit harbour','#90deff','#13254f','#529bc4',null,null,'Cat bots'],
 ['Éric Zemmour','Ballot magnet','Grand library','#ffc888','#553159','#d38666',null,null,'Flying books'],
 ['Dominique de Villepin','High jump','Cloud gardens','#92ffdf','#137b96','#c2eeea',null,null,'Paper planes'],
 ['David Lisnard','Faster acceleration','Cannes promenade','#ffe571','#543498','#ff8394',null,null,'Cameras'],
 ['Jean-Luc Mélenchon','Heal every 15 ballots','Rally square','#ff866e','#7b183b','#ffae56',null,null,'Loudspeakers']
]
cast.push(['Johnny Hallyday','Fast sprint','Electric avenue','#ff954e','#401532','#ff624e',null,null,'Amplifiers'],['Céline Dion','High jump','Crystal stage','#98faff','#35246a','#cb8cff',null,null,'Spotlights'])
const ink='#171633',cream='#fff1bc'
let c
function use(el,w,h){el.width=w;el.height=h;c=el.getContext('2d');c.imageSmoothingEnabled=false}
function box(x,y,w,h,k){c.fillStyle=k;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function disc(x,y,r,k){for(let j=-r;j<=r;j++){let q=Math.round(Math.sqrt(r*r-j*j));box(x-q,y+j,q*2+1,1,k)}}
function grad(w,h,a,b){let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);box(0,0,w,h,g)}
function rand(n){return Math.abs(Math.sin(n*117.23)*18234)%1}
function tower(x,y,s,k){
 c.save();c.translate(x,y);c.scale(s,s)
 for(let i=0;i<86;i++){
  let a=Math.floor(1+19*(i/86)**2.9)
  box(-a,-86+i,3,1,k);box(a-2,-86+i,3,1,k)
  if(i%5===0&&i<72)box(-a,-86+i,a*2,1,k)
  if(i>35&&i<74){let m=Math.floor(a*Math.sin(i*.48));box(m,i-86,2,1,k);box(-m,i-86,2,1,k)}
  if(i%4===0)box(a-2,i-86,1,1,'#fcac58')
 }
 box(0,-95,1,11,k);box(-2,-86,5,4,k);box(-7,-42,15,3,k);box(-14,-16,29,4,k)
 box(0,-96,1,2,cream);c.restore()
}
function skyline(w,base,scroll,k,lights,seed=0){
 for(let i=Math.floor(scroll/16);i<(scroll+w)/16+1;i++){
 let x=i*16-scroll,h=8+Math.floor(rand(i+seed)*18)
 box(x,base-h,16,h,k);box(x+2,base-h-3,12,3,k);box(x+4,base-h-6,2,4,k)
 for(let j=4;j<h;j+=5)for(let l=2;l<15;l+=4)if(rand(i*j+l+seed)>.53)box(x+l,base-j,2,2,lights)
 }
}
function flag(x,y,s){
 box(x,y,1,s*4,ink)
 for(let i=0;i<3;i++)for(let j=0;j<s;j++)box(x+1+i*s+j,y+Math.round(1.3*Math.sin((i*s+j)*.45)),1,s*2,['#3d65d8','#fff6d3','#ff515c'][i])
}
function paris(el,poster=false){
 let w=poster?288:560,h=poster?108:188
 use(el,w,h);grad(w,h,'#282358','#ed647d')
 let x=poster?175:415,y=h-29
 box(0,h*.41,w,h*.59,'#fa817a');box(0,h*.53,w,h*.47,'#ffad72')
 disc(x+24,y-38,poster?26:43,'#ffe187')
 for(let i=0;i<90;i++){
 let u=rand(i)*w,v=rand(i+40)*h*.62
 if(v<.31*h){box(u,v,1,1,cream);if(i%6===0){box(u-1,v,3,1,cream);box(u,v-1,1,3,cream)}}
 else box(u,v,rand(i+7)*50+6,1+i%3,i%2?'#ffab84':'#ffcf90')
 }
 skyline(w,y-7,0,'#af5074','#ffbf83',4)
 tower(x,y,poster?.75:1.53,'#382458')
 skyline(w,y,4,'#553469','#ffac60',8)
 for(let i=0;i<4;i++){let a=x+72+i*9;box(a,y-40,8,40,'#432759');disc(a+4,y-40,4,'#432759')}
 flag(x+85,y-61,5)
 box(0,y,w,30,'#593a84')
 for(let i=0;i<420;i++)box(rand(i)*w,y+rand(i+24)*29,rand(i+1)*14+1,1,i%3?'#8e528e':'#f58a83')
 for(let i=0;i<44;i++)box(x+rand(i)*43,y+rand(i+4)*28,rand(i+5)*15,1,'#ffd37f')
 for(let i=0;i<w;i+=60){box(i,y+3,60,5,ink);box(i,y+8,8,9,ink);box(i-5,y+8,18,3,ink);box(i+3,y-5,1,10,ink);box(i+2,y-6,3,4,cream)}
 if(poster){
  box(0,86,w,22,ink);flag(23,7,10)
  box(58,51,49,37,ink);box(61,54,43,31,'#5170cd');box(54,48,57,9,ink);box(56,49,53,5,'#91ccff')
  box(72,68,21,14,cream);box(78,64,9,21,cream)
  c.save();c.translate(80,40);c.rotate(-.27);box(-15,-19,31,29,ink);box(-13,-17,27,25,'#fff5d4');box(-9,-8,7,5,'#f44954');box(-4,-4,5,5,'#f44954');box(0,-12,5,9,'#f44954');box(5,-15,5,5,'#f44954');c.restore()
  for(let i=0;i<100;i++)box(rand(i)*w,rand(i+9)*88,2,3,['#ff486a',cream,'#597fff'][i%3])
 }
}
// Satirical campaign objects, with matching silhouettes on the podium and course.
const mascotNames=[
 ['La balance du « en même temps »','The both-ways scales'],
 ['La marionnette','The puppet'],
 ['Le Flamby présidentiel','The presidential flan'],
 ['Le Kärcher de campagne','The campaign pressure washer'],
 ['Le chat de campagne','The campaign cat'],
 ['Le polémiste en colère','The angry pundit'],
 ['La plume diplomatique','The diplomatic quill'],
 ['La une de la Croisette','The Cannes front page'],
 ['L’Avenir en commun','A Future in Common']
]
mascotNames.push(['Guitare électrique','Electric guitar'],['Micro de cristal','Crystal mic'])
// Local arm endpoints relative to the judoka's actual shoulders. The same
// geometry drives quick grips, sweeping arm strikes, throws and idle guards.
function judokaArms(pose){
 const t=Math.max(0,Math.min(1,pose?.reach||0)),kind=pose?.kind
 if(kind==='throw')return [
  {shoulder:[-7,-21],elbow:[2,-24-4*t],hand:[8+12*t,-23-3*t]},
  {shoulder:[7,-21],elbow:[12+4*t,-17-3*t],hand:[14+9*t,-18-4*t]}]
 if(kind==='heavy')return [
  {shoulder:[-7,-21],elbow:[-12,-19],hand:[-9,-15]},
  {shoulder:[7,-21],elbow:[11+4*t,-24+4*t],hand:[12+12*t,-26+7*t]}]
 if(kind==='quick')return [
  {shoulder:[-7,-21],elbow:[-12,-18],hand:[-8,-16]},
  {shoulder:[7,-21],elbow:[11+4*t,-19],hand:[12+12*t,-19]}]
 if(kind==='talk'||kind==='guard')return [
  {shoulder:[-7,-21],elbow:[-12,-19],hand:[-13,-25]},
  {shoulder:[7,-21],elbow:[12,-19],hand:[13,-25]}]
 return [
  {shoulder:[-7,-21],elbow:[-11,-17],hand:[-12,-15]},
  {shoulder:[7,-21],elbow:[11,-17],hand:[12,-15]}]
}
function sprite(id,x,y,s=1,step=0,dir=1,boss=false,pose=null){
 const a=cast[id][3],gold='#ffcd45',red='#ed3c50',white='#fffae1'
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(dir*s,s)
 const rect=box
 function panel(x,y,w,h,color){rect(x-1,y-1,w+2,h+2,ink);rect(x,y,w,h,color)}
 if(id===1){
  for(const side of [-1,1]){
   const x=side*(5+step*2),y=side*step>0?-4:-3
   panel(x-3,y,6,2,'#553042')
   box(x-2,y,3,1,'#ffc686')
  }
  c.scale(-1,1)
  c.drawImage(chiracHead,-12,-28-Math.abs(step),24,25)
  c.restore();return
 }
 if(id!==12||cast[id].badge)for(let d of [-1,1]){
  const foot=d*4+step*d
  rect(foot-2,-6,3,5,ink);panel(foot-2,-3-(step*d>0?1:0),5,2,a)
 }
 if(id===6){
  panel(-7,-12,15,8,'#716c92')
  rect(-3,-11,7,6,white);rect(0,-10,2,6,'#b0abfc')
  c.drawImage(villepinHead,-11,-31-Math.abs(step),23,23)
  c.restore();return
 }
 if(id>=9){
  if(cast[id].badge){
   panel(-9,-20,18,16,a);panel(-6,-25,12,6,white)
   c.fillStyle=ink;c.font='bold 8px monospace';c.textAlign='center';c.fillText(cast[id].badge,0,-9)
  }else if(id===12){
   // Athletic judoka in a white competition gi. The face has natural
   // proportions and the same small, neutral pixel features as the other art.
   const skin='#a56f51',shade='#805138',light='#c48d69',hair='#242333'
   const gi='#edf4f8',fold='#b1c8da',seam='#7e9bb8'
   // Trouser legs stand in a balanced ready position, with bare feet.
   for(const d of [-1,1]){
    const shift=step*d
    panel(d*4-3+shift,-12,6,10,gi)
    box(d*4-3+shift,-11,2,9,fold)
    panel(d*5-3+shift,-3,6,2,skin)
   }
   // Rear sleeve, torso, then foreground sleeve. Actual shoulders anchor
   // every pose; both fists remain visibly above the belt and trousers.
   const arms=judokaArms(pose)
   function arm({shoulder,elbow,hand}){
    const points=[]
    for(const [from,to] of [[shoulder,elbow],[elbow,hand]]){
     const count=Math.max(1,Math.ceil(Math.hypot(to[0]-from[0],to[1]-from[1])))
     for(let i=0;i<=count;i++)points.push([Math.round(from[0]+(to[0]-from[0])*i/count),Math.round(from[1]+(to[1]-from[1])*i/count)])
    }
    for(const [x,y] of points)rect(x-3,y-3,7,7,ink)
    for(const [x,y] of points)rect(x-2,y-2,5,5,gi)
    for(const [x,y] of points)rect(x-1,y+1,4,1,fold)
    panel(Math.round(hand[0])-2,Math.round(hand[1])-2,5,4,skin)
    rect(Math.round(hand[0])-1,Math.round(hand[1])-2,3,1,light)
   }
   arm(arms[0])
   panel(-9,-23,18,14,gi)
   box(-8,-22,3,12,fold);box(6,-21,2,11,fold)
   for(let j=0;j<9;j++){
    box(-6+j,-23+j,3,2,seam)
    box(5-j,-23+j,2,2,'#fff')
   }
   box(-9,-12,18,3,ink);box(-2,-12,5,3,'#41445a')
   box(0,-10,2,5,ink);box(-3,-10,2,4,ink)
   // Small team patch, not a crown or costume ornament.
   box(5,-21,3,2,'#fff');box(5,-21,1,2,'#356bd5');box(7,-21,1,2,'#d44854')
   panel(-3,-25,6,3,shade)
   box(-5,-34,10,1,ink);box(-7,-33,14,8,ink);box(-5,-25,10,2,ink)
   box(-5,-33,10,2,hair);box(-6,-31,12,6,skin)
   box(-5,-30,2,5,light);box(4,-30,2,5,shade);box(-4,-25,8,1,skin)
   box(-3,-29,1,1,ink);box(3,-29,1,1,ink)
   box(0,-28,1,1,shade);box(-1,-26,3,1,shade)
   arm(arms[1])
  }else if(id===13){
   disc(10,-14,6,ink);disc(10,-14,4,gold);disc(10,-14,2,ink)
   panel(-10,-21,20,16,'#295ed3');panel(-12,-6,24,3,white)
   box(-9,-21,18,2,gold);box(-8,-21,16,1,'#75331a')
   for(let i=-6;i<=6;i+=4){box(i,-10,2,2,gold);box(i,-26,2,3,white)}
  }else if(id===11){
   panel(-1,-14,3,11,'#40b686')
   for(const d of [-1,1]){
    disc(d*7,-8,4,ink);disc(d*7,-8,3,'#60df95')
    box(d*5-2,-7,5,2,'#2b9867')
   }
   for(const [dx,dy] of [[-6,-20],[0,-23],[6,-20],[0,-15]]){
    disc(dx,dy,6,ink);disc(dx,dy,5,'#e72b64');box(dx-2,dy-4,5,2,a)
   }
   box(-4,-24,8,5,a);box(-2,-23,5,2,'#af1548');box(-1,-23,2,1,white)
  }else if(id===9){
   for(let j=0;j<14;j++)panel(j-2,-13-j,4,3,gold)
   disc(-3,-11,9,ink);disc(-3,-11,8,red);disc(-2,-12,4,ink)
   box(-7,-8,7,1,white);panel(9,-27,5,5,red)
  }else{
   panel(-3,-15,7,12,a);disc(0,-18,9,ink);disc(0,-18,8,a)
   for(let j=-23;j<-13;j+=3)box(-6,j,13,1,'#6848ac')
   box(-1,-8,3,3,white)
  }
  if(!cast[id].badge&&id!==12){box(-6,-18,13,5,ink);box(-3,-17,2,2,white);box(3,-17,2,2,white)}
  c.restore();return
 }
 if(id===0){
  panel(-6,-16,13,11,'#3158ba');rect(-5,-7,11,2,a)
  panel(-1,-23,3,9,gold);panel(-10,-20,21,2,gold)
  for(let d of [-1,1]){
   const offset=d*step*2
   rect(10*d,-18,1,6+offset,ink);panel(10*d-3,-13+offset,7,2,gold)
  }
 }else if(id===2){
  // Sealed Flashy custard cup: wide blue foil lid, translucent ribbed plastic,
  // yellow custard fading into a dark caramel layer at the narrower base.
  const wobble=Math.round(step*.65)
  const shades=['#fff0aa','#fce19a','#e9b75d','#dd9947','#bc6c32','#88482d','#522e2b']
  // Tiny playable limbs remain separate from the actual container.
  for(const d of [-1,1])panel(d*13-2,-14+step*d,4,4,'#edc16c')
  for(let j=0;j<21;j++){
   const yy=-24+j,half=11-Math.floor(j/7)-(j>18?1:0),shift=j<6?wobble:0
   const row=j<4?0:j<8?1:j<12?2:j<15?3:j<17?4:j<19?5:6
   rect(-half-1+shift,yy,half*2+3,1,ink)
   rect(-half+shift,yy,half*2+1,1,shades[row])
   // Long vertical flutes in the clear mould, with highlights on each ridge.
   for(const x of [-7,-3,2,6]){
    const rib=Math.round(x*half/11)+shift
    rect(rib,yy,1,1,j<9?'#dca955':j<15?'#ae672f':j<19?'#783c29':'#3b2530')
    rect(rib+1,yy,1,1,j<9?'#fff0b2':j<15?'#f5bd66':j<19?'#cc8750':'#a06b50')
   }
   if(j<18)rect(-half+1+shift,yy,1,1,j<9?'#fff4ce':'#f8c078')
  }
  // Clear plastic shoulder and the caramel line visible just under the seal.
  rect(-11+wobble,-23,23,1,'#fff4c6')
  rect(-10+wobble,-21,21,1,'#c78b47')
  rect(-10+wobble,-20,21,1,'#ffd77e')
  rect(-7,-4,15,1,'#6e4133');rect(-5,-3,11,1,'#372735')
  // Broad, stepped blue foil lid with silver lip and a visible pull tab.
  rect(-15+wobble,-29,31,6,ink)
  rect(-13+wobble,-29,27,1,'#c6edfa')
  rect(-14+wobble,-28,29,4,'#64c4ec')
  rect(-15+wobble,-24,31,2,'#e5f4f6')
  rect(-14+wobble,-23,29,1,'#a6cddd')
  rect(12+wobble,-28,3,3,'#f7d188')
  // Original FLASHY lid lettering, never mirrored when the mascot turns.
  c.save();c.translate(wobble,0);c.scale(dir,1)
  const lidLetters=[['111','100','110','100'],['100','100','100','111'],['010','101','111','101'],['111','100','011','111'],['101','111','101','101'],['101','101','010','010']]
  for(let i=0;i<lidLetters.length;i++)for(let row=0;row<4;row++)for(let col=0;col<3;col++)if(lidLetters[i][row][col]==='1')rect(-11+i*4+col,-28+row,1,1,'#f44c40')
  c.restore()
  // Friendly pixel face over the cup, not a human face or an unwrapped flan.
  for(const x of [-5,3]){rect(x,-16,3,4,ink);rect(x,-16,1,1,white)}
  rect(-2,-10,5,1,'#6b382d');rect(-1,-9,3,1,'#6b382d')
 }else if(id===3){
  // Yellow pressure washer, hose, trigger and water jet.
  panel(-6,-22,9,6,ink);rect(-4,-20,5,3,white)
  panel(-8,-17,13,14,gold);rect(-7,-16,2,11,white)
  rect(-9,-14,3,8,ink);rect(-10,-11,2,5,a)
  panel(4,-14,4,3,ink);rect(7,-15,7,2,ink);rect(12,-16,3,4,'#425378')
  for(let j=-1;j<=1;j++)for(let i=0;i<3;i++)rect(15+2*i,-15+j*(i+1),2,2,i===1?white:'#60deff')
  rect(-4,-8,8,2,ink)
  for(let u of [-6,4]){disc(u,-3,3,ink);disc(u,-3,1,white)}
 }else if(id===4){
  // A curled tail, peaked ears and white whiskers read at native scale.
  const fur='#617391',pink='#ff95a6'
  panel(-6,-12,13,9,fur);rect(-3,-8,7,5,white)
  panel(-12,-7,7,3,fur);panel(-14,-13-step,3,9+step,fur)
  rect(-14,-14-step,3,3,white)
  for(let i=0;i<7;i++)for(let d of [-1,1]){
   const left=d<0?-9:9-i
   rect(left,-23+i,i+1,2,ink)
   if(i>2)rect(left+1,-22+i,i-2,1,pink)
  }
  for(let d of [-1,1])for(let j=0;j<4;j++)rect(d<0?-8:8-j,-21+j,j+1,1,pink)
  panel(-9,-16,19,9,fur)
  rect(-2,-16,5,4,white);rect(-4,-11,9,4,white)
  for(let d of [-1,1]){
   rect(d*5-2,-15,5,4,'#cfff72');rect(d*5,-15,1,4,ink)
   for(let j of [-10,-8])rect(d<0?-13:6,j,8,1,white)
  }
  rect(-1,-11,3,2,pink);rect(0,-9,1,2,ink)
  rect(-5,-6,11,2,red);rect(-1,-5,3,3,gold)
 }else if(id===5){
  // Fictional, red-faced pundit with a steam cloud and knotted tie.
  panel(-6,-9,13,6,'#414574');rect(-2,-9,5,5,white);rect(0,-8,2,5,red)
  panel(-8,-20,17,12,'#ff7453')
  rect(-7,-22,15,4,'#58302c');rect(-5,-24,4,4,'#58302c')
  rect(-8,-18,2,6,'#58302c');rect(7,-18,2,6,'#58302c')
  for(let d of [-1,1]){
   rect(d*3-2,-15,5,3,white);rect(d*2,-15,2,3,ink)
   for(let i=0;i<5;i++)rect(d*(i+1),-16-Math.floor(i/2),2,2,ink)
   disc(d*10,-10+step,2,'#ff9860')
  }
  rect(-3,-11,7,2,ink);rect(-2,-11,5,1,white)
  rect(11,-22,2,6,red);rect(11,-15,2,2,red)
  disc(-11,-19-step,2,white);disc(-13,-22-step,2,white)
 }else if(id===7){
  // Folded broadsheet, red masthead, front-page photograph and columns.
  panel(-7,-20,18,16,'#a2afbf')
  panel(-10,-22,18,17,white);rect(-9,-21,16,4,red)
  for(let i=-8;i<6;i+=3)rect(i,-20,2,2,white)
  rect(-9,-16,16,1,ink);rect(-9,-14,7,8,'#567ca0')
  rect(-7,-13,3,3,gold);rect(-8,-9,5,2,ink)
  for(let i=0;i<4;i++)rect(0,-14+i*2,i===3?4:7,1,ink)
  rect(9,-17,1,10,ink)
 }else{
  // Printed L'Avenir en commun platform with a Che-style beret.
  c.save();c.scale(dir,1)
  panel(-13,-25,27,22,'#fcfff3')
  rect(-12,-24,25,5,'#e9425d');rect(-12,-7,25,3,'#1b9e96')
  c.fillStyle='#242645';c.font='bold 6px sans-serif';c.textAlign='center'
  c.fillText("L’AVENIR",0,-15,24);c.fillText("EN",0,-10,20);c.fillText("COMMUN",0,-4,24)
  panel(-11,-29,22,5,'#253f30');panel(-7,-34,15,7,'#355740');rect(-12,-29,26,3,'#142a23')
  rect(0,-33,2,6,gold);rect(-2,-31,6,2,gold)
  c.restore()
 }
 if(id<4&&id!==2)for(let u of [-2,3]){rect(u-1,-13,4,4,ink);rect(u,-13,2,2,white)}
 if(boss&&id!==8){
  rect(-7,-27,15,4,ink);rect(-6,-26,13,2,gold)
  for(let i=-6;i<=6;i+=6)rect(i,-29,2,4,gold)
  if(id<4){rect(-4,-15,4,1,ink);rect(4,-15,4,1,ink)}
 }
 c.restore()
}
function world(w,h,id,cam,t){
 let [,,,accent,sky,haze]=cast[id]
 grad(w,h,sky,haze)
 if(id>=9)for(let j=0;j<14;j++){
  const x=(j*46+640-cam*.12)%640
  const rise=18+Math.sin(j+t*3)*12
  for(let k=0;k<rise;k+=6)box(x,h-35-k,28,4,accent)
  if(j%3===0){disc(x,12,5,accent);for(let k=0;k<h;k+=3)box(x-k*.24,k+15,k*.48,3,'#ffffff19')}
 }
 disc(w*.68,h*.34,24,id===2?'#dbd7ff':'#ffe7a0')
 for(let i=0;i<38;i++){
 let x=(rand(i)*w+100*w-cam*.09)%w,y=rand(i+12)*h*.55
 if(id===2)box(x,(y+t*82)%h,1,5,'#a7befe')
 else if(id===0)box(x,y,1,1,cream)
 else box(x,y,9+i%22,2,'#ffffff55')
 }
 let base=h-15
 tower(w*.33-cam*.035,base,Math.min(1,h/135),'#342958')
 for(let i=0;i<9;i++){
 let x=i*60-cam*.24%60
 if(id===0){let u=45+rand(i)*48;box(x,base-u,31,u,'#372968');box(x,base-u,31,2,accent);for(let j=5;j<u;j+=6)box(x+4,base-u+j,22,2,'#9572ee')}
 if(id===1){box(x,base-40,6,40,ink);disc(x,base-42,23,'#227857');disc(x-6,base-49,17,'#70b854');for(let j=0;j<5;j++)disc(x+rand(j)*26-14,base-40-rand(j+5)*19,2,'#ff5159')}
 if(id===3){box(x,base-66,13,66,'#692848');for(let j=0;j<3;j++){box(x,base-64+j*13,13,4,accent);disc(x+6+j*5,base-70-j*7,6,'#683551')}}
 }
 if(id===4)for(let i=0;i<12;i++)box(0,base-39+i*3,w,2,i%2?'#23698b':'#407fa6')
 for(let i=0;i<7&&id>=4;i++){
  const x=75*i-cam*.23%75,y=base-51-i%3*7
  if(id===4){box(x,y,12,56,cream);box(x-2,y-6,16,7,ink);box(x+2,y-5,8,4,accent);box(x,y+14,12,9,'#d33c50')}
  if(id===5){box(x,y,68,60,'#512840');for(let j=0;j<15;j++)box(x+3+j*4,y+6+j%4,3,19-j%4,[accent,'#af6662','#8270aa'][j%3])}
  if(id===6){for(let j=0;j<4;j++)disc(x+j*8,y+4,8-j,cream);box(x+11,y+8,6,45,'#619b9e')}
  if(id===7){box(x,y,4,70,ink);for(let j=-3;j<=3;j++)for(let n=1;n<9;n++)box(x+j*n,y+n*n/5-10+Math.abs(j)*2,5,4,'#174657')}
  if(id===12){
   box(x,y+10,57,55,'#16284c')
   for(let j=0;j<5;j++)box(x+4+j*11,y+15,6,35,'#f5ce9a')
   for(let j=0;j<4;j++)box(x-7+j*5,y+9-j*5,71-10*j,5,'#662849')
  }
  if(id===13){
   box(x,y,55,68,'#232567')
   for(let j=0;j<5;j++)box(x+j*10+3,y+3,6,27,'#9086dd')
   for(let j=0;j<9;j++)box(x-1+6*j,y+31,6,10,j%2?'#f74765':cream)
  }
  if(id===11){
   box(x,y,4,68,'#286552')
   for(const d of [-1,1])disc(x+d*7,y+12,7,'#338567')
   disc(x,y,10,'#b7235d');disc(x-2,y-3,7,accent);disc(x,y-4,4,'#e32b5c')
  }
  if(id===8){box(x,y-12,2,70,ink);box(x+2,y-12,34,21,'#d62f3a');box(x+7,y-7,23,3,cream);box(x+7,y,16,2,cream)}
 }
 skyline(w,base,cam*.4,ink,accent)
 box(0,base,w,16,ink)
}
function platform(x,y,w,h,id){
 box(x,y,w,h,ink);box(x,y,w,3,cast[id][3]);box(x,y+3,w,3,'#ffffff60')
 for(let i=2;i<w-8;i+=12)box(x+i,y+8,9,5,cast[id][4])
}

function palace(x,y,id){
 const trim=cast[id][3]
 box(x,y-64,220,64,'#605479')
 box(x-4,y-71,228,8,ink)
 for(let i=0;i<10;i++){
  let a=x+6+i*21
  box(a,y-56,13,21,ink);box(a+2,y-54,9,17,cream);box(a+6,y-54,1,17,ink)
  box(a,y-26,13,26,ink);box(a+2,y-24,9,24,'#493b60')
 }
 flag(x+108,y-126,7)
 for(let i=0;i<15;i++)box(x+108-i*4,y-101+i*2,6+i*8,2,ink)
 box(x+48,y-72,125,4,trim)
 for(let i=0;i<6;i++){
  let a=x+51+22*i
  box(a,y-68,9,68,'#ffdfbd');box(a-2,y-68,13,5,cream);box(a-2,y-7,13,7,cream)
 }
 disc(x+110,y-82,8,trim);disc(x+110,y-82,5,ink)
 for(let a of [x+15,x+187]){
  box(a,y-71,16,38,ink);box(a+2,y-71,12,34,trim);box(a+5,y-66,6,21,ink)
 }
}

