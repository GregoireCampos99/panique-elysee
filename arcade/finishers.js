'use strict'
// Standalone studio cutaway. No hitboxes, fighter poses or gameplay RNG.
const studioFinales=[
 ['CRASH EN DIRECT','CRASH LANDING','#ff793d'],
 ['SOUS PRESSION','CRITICAL MASS','#ff375e'],
 ['FEU DU DÉBAT','DRAGON BREATH','#6eff93'],
 ['POIDS LOURD','SUMO SLAM','#ffb354'],
 ['RAID ÉCLAIR','AIR STRIKE','#64cfff'],
 ['HORS ORBITE','ALIEN ABDUCTION','#bc83ff']
]
const studioDuration=2.1
let remainingFinales=[],lastFinale=-1
function nextFinale(){
 if(!remainingFinales.length){
  remainingFinales=studioFinales.map((_,i)=>i)
  for(let i=remainingFinales.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[remainingFinales[i],remainingFinales[j]]=[remainingFinales[j],remainingFinales[i]]
  }
  if(remainingFinales.at(-1)===lastFinale)remainingFinales.unshift(remainingFinales.pop())
 }
 lastFinale=remainingFinales.pop()
 return lastFinale
}
function studioJet(x,y,angle,size){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size)
 hudShape([[-60,-2],[-72,-29],[-58,-29],[-34,-7],[17,-8],[37,-4],[68,3],[44,10],[-58,9]],cream,ink)
 hudShape([[-8,-6],[9,-22],[27,-20],[42,-6]],'#59ddff',ink)
 hudShape([[15,3],[-27,30],[-48,30],[-24,3]],'#818eb8',ink)
 box(-59,1,104,4,'#e83358');box(-65,-18,8,8,'#ef3754')
 hudShape([[-60,0],[-102,5],[-60,9]],'#ff8f22')
 c.restore()
}
function studioDragon(t){
 c.save();c.translate(78,91+6*Math.sin(8*t))
 for(let i=9;i>=0;i--){
  const x=-62+6*i,y=77-8*i
  disc(x,y,23,ink);disc(x,y,20,'#19b56e');disc(x+9,y,9,'#a7ec73')
 }
 hudShape([[-18,10],[-53,-40],[4,-23],[-8,-50],[34,-14],[57,5],[83,5],[78,21],[16,17]],'#30d477',ink)
 hudShape([[13,18],[76,42],[68,52],[4,35]],'#0d965f',ink)
 hudShape([[6,-7],[35,-1],[20,6]],'#fff459',ink)
 box(21,-3,4,7,ink);box(66,9,6,4,ink)
 for(let x=33;x<76;x+=13)hudShape([[x,18],[x+8,18],[x+4,27]],cream)
 if(t>.42){
  const reach=Math.min(1,(t-.42)*1.75)
  for(let i=0;i<26*reach;i++){
   const y=26+i*1.45+Math.sin(t*26+i)*4
   disc(58+i*5,y,Math.floor(8+i*.8),'#ff4d22')
   disc(58+i*5,y,Math.floor(5+i*.5),'#ffdb39')
  }
 }
 c.restore()
}
// A fictional sumo mascot painted on a falling inflatable.
function studioSumo(y){
 c.save();c.translate(240,y)
 for(const d of [-1,1]){
  disc(49*d,9,23,ink);disc(49*d,9,20,'#ff9569')
  disc(35*d,44,17,ink);disc(35*d,44,14,'#ffc183')
 }
 disc(0,8,53,ink);disc(0,8,49,'#ffb779')
 box(-48,23,96,15,'#692faa');box(-15,23,30,31,'#411f74')
 box(-8,27,16,12,'#ffc544')
 disc(0,-33,34,ink);disc(0,-29,29,'#ffcb86')
 box(-13,-76,26,15,ink);box(-24,-49,48,7,ink)
 for(const d of [-1,1]){
  box(13*d-7,-33,13,5,ink);disc(18*d,-21,5,'#ff735a')
 }
 box(-7,-15,14,5,ink);c.restore()
}
function studioCutaway(scene){
 const id=scene.finale,[fr,en,color]=studioFinales[id]
 const quiet=reducedMotion.matches,t=quiet?.88:scene.age
 const p=Math.min(1,t/1.25),after=Math.max(0,t-1.25)
 c.save()
 box(0,0,480,232,'#100e26')
 for(let i=0;i<22;i++){
  const a=i*Math.PI/11+t*.25
  hudShape([[240,155],[240+320*Math.cos(a),155+320*Math.sin(a)],[240+320*Math.cos(a+.11),155+320*Math.sin(a+.11)]],color+'32')
 }
 for(let i=0;i<30;i++){
  const h=20+Math.floor(rand(i+40)*34)
  box(i*16,195-h,15,h,ink)
  box(i*16+4,200-h,5,3,color)
 }
 box(0,194,480,38,'#30254c');box(0,193,480,3,color)
 if(!after){
  c.save();c.translate(240,193-(id===5?98*p**4:0))
  if(id===1)c.scale(1+p*.38,1+p*.24)
  box(-26,-46,52,46,ink);box(-22,-42,44,40,sides[1-scene.winner])
  box(-32,-51,64,10,cream);box(-32,-5,64,5,ink)
  box(-14,-68,4,18,ink);disc(-12,-68,6,cream)
  hudType('P'+(2-scene.winner),0,-16,18,ink)
  c.restore()
 }
 if(id===0&&!after)studioJet(16+205*p,15+105*p*p,.15+p*.76,1.15)
 if(id===1&&!after){
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6+t*4,r=127-101*p
   disc(240+r*Math.cos(a),159+r*Math.sin(a),5,color)
  }
  hudType(String(Math.ceil(3*(1-p))),240,94,54,cream)
 }
 if(id===2)studioDragon(t)
 if(id===3)studioSumo(-100+232*p*p-40*Math.sin(Math.min(1,after*2)*Math.PI))
 if(id===4){
  for(let i=-1;i<=1;i++){
   const x=600*p-60-55*Math.abs(i),y=58+26*i
   studioJet(x,y,0,.56)
   if(p>.5&&!after){
    const u=2*p-1
    box(236+i*25-55*Math.abs(i)*(1-u),y+(173-y)*u*u,8,15,cream)
   }
  }
 }
 if(id===5){
  if(!after)hudShape([[200,67],[280,67],[322,192],[158,192]],'#93ffda99')
  disc(240,52,28,'#7cefe1');box(175,49,130,15,'#ac84ff');box(190,64,100,8,cream)
  for(let i=0;i<7;i++)disc(189+i*17,56,4,i===Math.floor(t*10)%7?cream:ink)
 }
 if(after){
  const z=after/.85
  c.save();c.globalAlpha=Math.min(1,2*(1-z))
  for(let i=0;i<24;i++){
   const a=i*Math.PI/12,r=(70+rand(i)*90)*Math.sqrt(z)
   const x=240+Math.cos(a)*r,y=154+Math.sin(a)*r*.76
   hudShape([[240,158],[x-9*Math.sin(a),y+9*Math.cos(a)],[x+9*Math.sin(a),y-9*Math.cos(a)]],i%2?color:cream)
   box(x,y,9,8,ink);box(x,y,8,4,color)
  }
  for(let i=0;i<10;i++){
   const x=240+(rand(i+9)-.5)*106,y=164-90*z*rand(i+2)
   disc(x,y,Math.ceil(32*(1-z)),color);disc(x,y,Math.ceil(20*(1-z)),cream)
  }
  hudType(id===5?'ZAP!':id===3?'CRASH!':'BOUM!',240,145,58,ink,'center',320)
  c.restore()
 }
 box(82,3,316,29,ink);hudType(L(fr,en),240,25,22,color,'center',302)
 box(0,204,480,28,ink)
 hudType(L('PUPITRE','PODIUM')+' · '+fighterName(fighters[1-scene.winner]),240,223,15,cream,'center',390)
 c.restore()
}
