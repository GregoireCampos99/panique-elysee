'use strict'
// Timed independently of hit-stop, so a finishing burst can unfold during a KO.
let bursts=[]
const spectrum=['#ff4274','#ff962e','#fff467','#63ffac','#60dfff','#bb82ff']
function superSound(impact){
 if(muted||!sfx)return
 const now=sfx.currentTime
 function sweep(from,to,seconds,gain,offset=0,type='sine'){
  const wave=sfx.createOscillator(),amp=sfx.createGain(),start=now+offset
  wave.type=type
  wave.frequency.setValueAtTime(from,start)
  wave.frequency.exponentialRampToValueAtTime(to,start+seconds)
  amp.gain.setValueAtTime(.0001,start)
  amp.gain.exponentialRampToValueAtTime(gain,start+.012)
  amp.gain.exponentialRampToValueAtTime(.0001,start+seconds)
  wave.connect(amp).connect(sfx.destination)
  wave.start(start);wave.stop(start+seconds+.02)
 }
 if(!impact){
  sweep(132,1680,.46,.17,0,'triangle')
  sweep(76,510,.38,.15,.06)
  sweep(1650,3200,.24,.07,.19)
  return
 }
 sweep(156,30,.58,.38)
 sweep(340,54,.31,.19,.028,'triangle')
 // Low-pass filtered noise adds the crack and tail of the explosion.
 const buffer=sfx.createBuffer(1,Math.ceil(sfx.sampleRate*.51),sfx.sampleRate)
 const data=buffer.getChannelData(0)
 for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1
 const noise=sfx.createBufferSource(),filter=sfx.createBiquadFilter(),amp=sfx.createGain()
 noise.buffer=buffer
 filter.type='lowpass';filter.frequency.setValueAtTime(6200,now)
 filter.frequency.exponentialRampToValueAtTime(180,now+.42)
 amp.gain.setValueAtTime(.27,now);amp.gain.exponentialRampToValueAtTime(.0001,now+.5)
 noise.connect(filter).connect(amp).connect(sfx.destination)
 noise.start(now)
}
function superLaunch(a){
 bursts.push({kind:'rush',x:a.x,y:a.y-28,dir:a.f,color:cast[a.id][3],age:0,life:.94})
 superSound(false)
}
function superImpact(b,a,blocked){
 bursts.push({kind:'blast',x:b.x,y:b.y-28,color:blocked?sides[b.i]:cast[a.id][3],blocked,age:0,life:.58})
 if(!blocked)superSound(true)
}
function twinkle(x,y,r,color){
 box(x-r,y-1,r*2+1,2,color);box(x-1,y-r,2,r*2+1,color)
 box(x-1,y-1,3,3,'#fffef7')
}
// Pixel unicorn, with a gallop cycle and a six-stripe contrail.
function unicorn(x,y,dir,t){
 c.save();c.translate(x,y);c.scale(dir*1.75,1.75)
 const dark='#28114f',shadow='#d7caff',snow='#fffce8'
 const stride=Math.round(3*Math.sin(21*t))
 for(let j=0;j<6;j++){
  for(let k=0;k<24;k++){
   const wave=2*Math.sin(k*.4-14*t)
   box(-10-k*4,-5+2*j+wave,5,2.5,spectrum[j])
  }
 }
 function panel(x,y,w,h,fill){
  box(x-1,y-1,w+2,h+2,dark);box(x,y,w,h,fill)
 }
 for(const d of [-1,1]){
  panel(-8+d*2,2,3,5,shadow);panel(-11+d*stride,6,6,3,snow)
  panel(5+d*2,1,3,5,shadow);panel(6+d*stride,5,6,3,snow)
  box(-12+d*stride,6,2,3,'#fdb439');box(11+d*stride,5,2,3,'#ffbc30')
 }
 panel(-10,-5,20,10,snow);box(-8,3,16,2,shadow)
 for(let j=0;j<5;j++)box(-5+j*2,-11+j,13,3,spectrum[j])
 panel(5,-11,7,12,snow);box(4,-4,7,6,snow)
 panel(7,-14,10,9,snow);panel(14,-9,6,5,shadow)
 box(12,-9,4,4,snow);box(12,-12,3,3,dark);box(13,-12,1,1,'white')
 box(17,-7,1,1,dark);box(11,-8,2,1,'#ff6799')
 box(7,-17,3,5,snow);box(8,-16,1,3,'#ff609b')
 for(let j=0;j<8;j++)box(14+j*.7,-15-j,j<4?4:2,2,j%2?'#ffbd24':'#fff89c')
 twinkle(20,-23,3,'#fff355');twinkle(-3,0,2,'#fc568e')
 c.restore()
}
function rush(fx,t){
 const quiet=reducedMotion.matches
 c.save()
 c.globalAlpha=.58*Math.sin(Math.PI*t)
 box(0,0,480,240,'#180433')
 if(!quiet)for(let j=0;j<34;j++){
  const x=(rand(j)*480+t*700)%480
  box(fx.dir>0?x:480-x,48+rand(91+j)*141,10+rand(j+8)*85,1+j%2,j%3?spectrum[j%6]:fx.color)
 }
 c.globalAlpha=Math.min(1,t*9,(1-t)*6)
 const pos=quiet?240:-44+620*t
 const x=fx.dir>0?pos:480-pos,y=quiet?98:100-9*Math.sin(t*9)
 unicorn(x,y,fx.dir,quiet?0:t)
 for(let j=0;j<18;j++)twinkle(x-fx.dir*rand(j+6)*185,y+rand(j)*63-30,2+j%4,spectrum[j%6])
 c.restore()
}
function blast(fx,t){
 const quiet=reducedMotion.matches
 c.save();c.translate(fx.x,fx.y)
 const radius=(fx.blocked?27:51)*(quiet?.65:Math.min(1,.36+t*3))
 c.globalAlpha=Math.min(1,(1-t)*1.6)
 if(!quiet){
  for(let j=0;j<22;j++){
   const angle=j*2.4,r=radius*(.4+rand(j)+t*1.6)
   twinkle(Math.cos(angle)*r,Math.sin(angle)*r,2+j%5,spectrum[j%6])
  }
  c.beginPath();c.arc(0,0,radius*(1+t),0,2*Math.PI)
  c.lineWidth=4*(1-t)+1;c.strokeStyle=fx.color;c.stroke()
 }
 const colors=fx.blocked?['#235ed5',fx.color,'#f3fcff']:['#fd365d','#ff9a15','#fffddd']
 for(let j=0;j<3;j++){
  c.beginPath()
  for(let k=0;k<32;k++){
   const a=k*Math.PI/16
   const length=(k%2?.43:.84+rand(k)*.46)*radius*(1-j*.24)*(1-t*t)
   c.lineTo(Math.cos(a)*length,Math.sin(a)*length)
  }
  c.closePath();c.fillStyle=colors[j];c.fill()
 }
 c.restore()
}
function drawBursts(front){
 for(const fx of bursts){
  if(fx.kind==='rush'&&!front)rush(fx,fx.age/fx.life)
  if(fx.kind==='blast'&&front)blast(fx,fx.age/fx.life)
 }
}
