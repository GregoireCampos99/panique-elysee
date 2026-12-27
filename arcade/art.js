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
function sprite(id,x,y,s=1,step=0,dir=1,boss=false){
 let [,,,a,,,hair,skin]=cast[id]
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(dir*s,s)
 if(id>=4){
  // Each campaign uses a miniature ballot robot with its own pixel insignia.
  const marks=['814224183c7e5a3c','0066ff999999ff18','071f3e7478689060','030eda7e00ff817e','01071f3fff701810']
  box(-6,-4,5,4,ink);box(2,-4-step,5,4,ink)
  box(-8,-20,16,17,ink);box(-7,-19,14,15,a)
  box(-5,-18,10,4,ink);box(-1,-17,2,2,cream);box(3,-17,2,2,cream)
  for(let j=0;j<8;j++){
   const row=parseInt(marks[id-4].slice(2*j,2*j+2),16)
   for(let i=0;i<8;i++)if(row&(128>>i))box(i-4,j-13,1,1,ink)
  }
  box(-5,-22,10,2,ink);box(-3,-24,6,3,cream)
  if(boss){box(-7,-24,14,4,'#ffbf39');for(let i=-7;i<7;i+=6)box(i,-27,2,4,cream)}
  c.restore();return
 }
 let pixel=(u,v,w,h,k)=>box(u,v,w,h,k)
 pixel(-6,-19,12,10,ink);pixel(-5,-18,10,8,skin)
 pixel(-6,-20,11,4,hair);pixel(-6,-18,3,6,hair);pixel(-4,-21,7,2,hair)
 if(id===0){pixel(-6,-22,6,3,a);pixel(-8,-20,3,7,a)}
 if(id===1){pixel(-7,-20,15,3,a);pixel(-4,-23,8,3,a);pixel(-3,-12,7,2,hair)}
 if(id===2){disc(-5,-20,3,hair);pixel(-7,-18,2,10,hair);pixel(-6,-19,11,1,a)}
 if(id===3){pixel(-6,-21,12,4,a);pixel(-6,-18,14,2,a);pixel(-1,-23,2,4,cream)}
 pixel(0,-15,1,2,ink);pixel(4,-15,1,2,ink);pixel(2,-12,2,1,ink)
 pixel(-5,-10,10,7,ink);pixel(-4,-9,8,5,a);pixel(-1,-9,3,3,cream);pixel(0,-8,1,4,'#df3a4f')
 pixel(-7,-8,3,4,ink);pixel(-6,-6,2,2,skin);pixel(5,-8,2,3,skin)
 pixel(-4-step,-3,4,3,ink);pixel(1+step,-3,4,3,ink)
 if(boss){pixel(-6,-15,12,3,ink);pixel(0,-14,5,1,'#ff4159');pixel(-6,-25,12,3,'#ffce4f');for(let i=-6;i<=4;i+=5)pixel(i,-27,2,3,cream)}
 c.restore()
}
function world(w,h,id,cam,t){
 let [,,,accent,sky,haze]=cast[id]
 grad(w,h,sky,haze)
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
