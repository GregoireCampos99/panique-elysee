'use strict'
// One high route per district. Platforms are one-way and never replace the safe landing.
let prizes=[],collected=0,runTime=0
function addHighRoute(base,y,roll){
 // Stay below the weakest single jump (about 58 pixels high).
 const x=base+roll(137,148),mid=y-38,top=mid-roll(32,39)
 blocks.push([x,mid,62],[x+84,top,64],[x+175,top+39,62],[x+247,top+71,49])
 prizes.push({x:x+116,y:top-16,route:[[base+38,y-15,-1],[x-10,mid-14,-1],[x+72,top-9,-1],[x+164,top+9,1],[x+238,top+47,1],[base+449,floor-50,0]]})
}
function drawRouteArrows(){
 for(const item of prizes)for(const [x,y,d] of item.route){
  c.save();c.translate(x,y);c.rotate(d*Math.PI/4)
  for(const [size,color] of [[5,ink],[3,'#fff269']]){
   box(-8,-size/2,14,size,color)
   for(let i=0;i<7;i++)box(i,-7+i-size/2,size,15-i*2,color)
  }
  c.restore()
 }
}
function collectPrizes(){
 for(const item of prizes){
  if(item.got||Math.abs(p.x-item.x)>14||Math.abs(p.y-12-item.y)>18)continue
  item.got=true
  collected++
  points+=5
  burst(item.x,item.y,'#ffe969')
  beep(1420,.14)
 }
}
function timeRecord(){
 if(practicing||paused||p.hp<=0||collected!==4)return ''
 const key='perfect-time-'+(originalIds[hero]??cast[hero][0])+'-'+(originalIds[rival]??cast[rival][0])
 const now=Math.round(runTime*100)/100
 let best=now
 try{
  best=Math.min(Number(localStorage[key])||now,now)
  localStorage[key]=best
 }catch{}
 return L(' · Temps ',' · Time ')+now.toFixed(2)+' s · '+L('Record 4/4 ','4/4 best ')+best.toFixed(2)+' s'
}
function rivalIcon(x,y,scale){
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale,scale)
 const gold='#ffd24a',red='#ff364e',blue='#5ebeff',tint=cast[rival][3]
 if(cast[rival].badge){
  box(-7,-6,14,12,cream);box(-7,-6,14,3,tint)
  c.font='bold 7px monospace';c.textAlign='center';c.fillStyle=ink;c.fillText(cast[rival].badge,0,4,13)
 }else switch(rival){
  case 0: // scales
   box(-1,-6,2,12,gold);box(-7,-4,14,2,gold);box(-4,5,8,2,gold)
   for(const d of [-1,1]){box(5*d,-3,1,5,cream);box(5*d-2,1,5,3,tint)}
   break
  case 1:
   disc(-2,1,5,red);disc(2,1,5,red);box(0,-7,2,5,cream);box(1,-7,5,2,'#73fc62');box(-4,-1,2,3,cream);break
  case 2:
   box(-1,-6,2,12,cream);box(-4,5,5,2,cream)
   for(let j=0;j<5;j++)box(-3-j,-5+j,7+2*j,2,j%2?tint:red)
   break
  case 3:
   box(-7,-4,10,9,gold);box(-5,-2,5,5,ink);box(2,-2,5,2,cream);box(5,-6,2,5,blue);break
  case 4:
   disc(0,3,4,'#ffa1c6')
   for(const i of [-6,-2,2,6])disc(i,-6+Math.abs(i)/2,2,cream)
   break
  case 5:
   box(-7,-5,14,11,cream);box(-1,-5,2,11,red)
   for(const d of [-6,2])for(let j=-3;j<5;j+=3)box(d,j,4,1,ink)
   break
  case 6:
   for(let j=0;j<8;j++)box(-8+j,-6+j,16-2*j,1,cream)
   box(-1,2,3,4,blue);break
  case 7:
   box(-7,-4,14,9,tint);box(-3,-6,6,2,cream);disc(0,0,4,ink);disc(0,0,2,blue);break
  case 8:
   box(-7,-3,8,6,cream);box(-5,2,3,5,gold)
   for(let j=0;j<7;j++)box(j,-j,1,2*j+1,red)
   break
  case 9:
   disc(-2,2,5,red);disc(-2,2,2,ink)
   for(let j=0;j<7;j++)box(j,-1-j,2,2,gold)
   break
  case 10:
   disc(0,-2,5,tint);box(-2,1,4,6,cream);box(-4,-4,8,1,ink);box(-4,-1,8,1,ink);break
 }
 c.restore()
}
function drawPrizes(){
 for(const item of prizes){
  if(item.got)continue
  const x=item.x,y=Math.round(item.y+2*Math.sin(clock*4))
  disc(x,y,12,ink);disc(x,y,11,'#ffdf69');disc(x,y,9,'#28234b')
  rivalIcon(x,y,1)
  box(x+7,y-10,1,5,cream);box(x+5,y-8,5,1,cream)
 }
}
