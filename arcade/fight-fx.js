'use strict'
// Timed independently of hit-stop, so a finishing burst can unfold during a KO.
let bursts=[]
const spectrum=['#ff4274','#ff962e','#fff467','#63ffac','#60dfff','#bb82ff']
function superSound(impact,id){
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
  const pitch=signature(id).lift
  sweep(pitch*.6,700+(pitch-210)*30,.46,.17,0,id%2?'sine':'triangle')
  sweep(76,510,.38,.15,.06)
  sweep(pitch*8,pitch*14,.24,.07,.19)
  return
 }
 sweep(signature(id).lift*.7,30,.58,.38)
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
// Aviators for Macron's low Super. The unicorns belong to his combo.
function aviators(x,y,scale,t){
 const shine=reducedMotion.matches ? .62 : Math.min(1,t)
 c.save();c.translate(x,y);c.scale(scale,scale)
 const gold='#ffd368',dark='#100f26'
 box(-16,-5,32,3,dark);box(-15,-5,30,1,gold)
 box(-3,-2,6,2,gold)
 for(const side of [-1,1]){
  c.save();c.scale(side,1)
  const lens=[[2,-4],[14,-4],[14,0],[12,4],[9,6],[6,6],[3,3],[2,0]]
  hudShape(lens,dark,dark)
  hudShape(lens,'#10285a',gold)
  c.clip()
  box(2,-3,12,3,'#17538e')
  box(2,2,12,4,'#100f26')
  const offset=(side<0?shine:1-shine)*38-11
  for(let j=-4;j<=6;j++){
   const left=offset-side*j*.7
   box(left,j,3,1,'#55dfff');box(left+4,j,1,1,'#dfffff')
  }
  c.restore()
 }
 twinkle(13,-4,2+Math.round(2*Math.sin(shine*Math.PI)),cream)
 c.restore()
}
// The stripe is the warning. Only the projectile can do damage.
function superLane(a,t){
 const dir=a.f,color=cast[a.id][3]
 if(a.id===6&&!cast[a.id].badge){
  c.save();c.translate(a.x,a.y-27);c.globalAlpha=.35+t*.45
  c.strokeStyle='#ffd45d';c.lineWidth=3;c.beginPath();c.ellipse(0,0,superWidths[6]/2,28,0,0,2*Math.PI);c.stroke()
  c.restore();return
 }
 if([8,12].includes(a.id)&&!cast[a.id].badge){
  c.save();c.translate(a.x,a.y-52)
  box(-65,-24,130,20,ink);hudType(a.id===12?L('GARDE LA MANCHE !','HOLD THE SLEEVE!'):L('LA RÉPUBLIQUE, C’EST MOI !','I AM THE REPUBLIC!'),0,-10,10,cream,'center',124)
  c.restore();return
 }
 c.save();c.translate(a.x,ground-12);c.scale(dir,1)
 c.globalAlpha=.18+.18*t
 box(0,-10,480,20,color)
 c.globalAlpha=.9
 for(let x=2;x<480;x+=14)box(x,9,9,2,cream)
 for(let x=25;x<480;x+=58){
  for(let j=0;j<6;j++)box(x+j,-6+j,2,13-2*j,color)
 }
 c.restore()
 if(a.id===0)aviators(a.x+16*dir,ground-12,1,t)
 else if(!a.move.flight)token(a.id,a.x+16*dir,ground-12,dir,1,t)
}
function drawSuperShot(o){
 const dir=Math.sign(o.vx),id=o.owner.id
 c.save();c.translate(o.x,o.y);c.scale(dir,1)
 if(id===3&&!cast[id].badge){
  // A horizontal, continuous high-pressure stream with a turbulent edge.
  for(let j=0;j<9;j++){
   const y=j*2-8,flow=Math.sin(o.age*53+j)
   const start=-o.w/2+Math.abs(j-4)*2
   box(start,y+flow,o.w-Math.abs(j-4)*4,3,j===4?'#ffffff':j%2?'#b1f8ff':'#44baff')
  }
  for(let j=0;j<16;j++)box(-o.w/2+((j*13+o.age*300)%o.w),-11+rand(j)*22,5,2,'#e1fcff')
  c.restore();return
 }
 if(o.shout||o.speech){
  for(let j=0;j<5;j++){
   const x=-o.w/2+8+j*(o.w-16)/5
   c.strokeStyle=o.shout?(j%2?'#fff59a':'#ff5c68'):(j%2?'#d2acff':'#81edff')
   c.lineWidth=3
   c.beginPath();c.moveTo(x,-o.h/2+2);c.quadraticCurveTo(x+17,0,x,o.h/2-2);c.stroke()
  }
  c.restore()
  const bx=Math.max(78,Math.min(402,o.owner.x)),by=Math.max(68,o.owner.y-82)
  box(bx-77,by-13,154,24,ink);box(bx-75,by-11,150,20,o.speech?'#d9bdff':'#ffce58')
  hudType(o.shout?L('LA RÉPUBLIQUE, C’EST MOI !','I AM THE REPUBLIC!'):o.age<.25?L('GARDE LA MANCHE !','HOLD THE SLEEVE!'):L('ET ON PIVOTE !','NOW PIVOT!'),bx,by+3,10,ink,'center',145)
  return
 }
 for(let j=0;j<5;j++){
  const len=o.w*(.92-Math.abs(j-2)*.12)
  c.globalAlpha=.6
  box(-len,j*3-7,len,2,j===2?cream:cast[id][3])
 }
 c.restore()
 c.save();c.translate(o.x,o.y)
 c.fillStyle='#ffb52b88';c.strokeStyle='#fff6b0';c.lineWidth=2
 c.beginPath();c.ellipse(0,0,o.w/2,o.h/2,0,0,2*Math.PI);c.fill();c.stroke()
 c.scale(o.w/32,1)
 if(id===0)aviators(0,0,1,o.age*2)
 else token(id,0,0,dir,1,o.age*3)
 c.restore()
}
function comboBurst(kind,a,b){
 bursts.push({kind,id:a.id,x:b.x,y:b.y-26,dir:Math.sign(b.x-a.x)||a.f,color:cast[a.id][3],
  age:0,life:kind==='stampede' ? .84 : kind==='launch' ? .78 : .56})
 if(kind==='launch')beep(signature(a.id).lift*4,.22)
}
function superImpact(b,a,blocked){
 bursts.push({kind:'blast',id:a.id,x:b.x,y:b.y-28,color:blocked?sides[b.i]:cast[a.id][3],blocked,age:0,life:.58})
 if(!blocked)superSound(true,a.id)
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
// This victory flourish follows a confirmed Strong → Super. It has no hitbox.
function stampede(fx,t){
 const quiet=reducedMotion.matches
 c.save()
 c.globalAlpha=Math.min(1,t*9,(1-t)*5)
 const x=quiet?240:fx.dir>0?-60+700*t:540-700*t
 for(let i=-1;i<=1;i++){
  const y=109+i*23
  c.save();c.translate(x-fx.dir*Math.abs(i)*85,y)
  if(i)c.scale(.56,.56)
  unicorn(0,0,fx.dir,quiet?0:t+i*.25)
  c.restore()
 }
 for(let j=0;j<16;j++)twinkle(x-fx.dir*rand(j+6)*185,84+rand(j)*63,2+j%4,spectrum[j%6])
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
 if(!fx.blocked&&fx.id!==0)for(let j=0;j<4;j++){
  const angle=j*1.57+.5
  token(fx.id,Math.cos(angle)*radius*1.16,Math.sin(angle)*radius*1.16,1,.85,t)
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
 if(!fx.blocked&&fx.id===0){
  // Enlarge on contact only, once the shot can no longer hit.
  const pop=quiet?1:Math.min(1,t*6)*(1+.16*Math.sin(Math.PI*t*2))
  c.translate(Math.max(57,Math.min(423,fx.x))-fx.x,-15)
  c.rotate(quiet?0:-.16)
  aviators(0,-4,3*pop,t)
  if(t>.09){
   hudShape([[-47,14],[49,14],[44,33],[-52,33]],ink,'#ffd368')
   hudType('FOR SURE!',0,28,16,'#fff28a')
  }
 }
 c.restore()
}
function drawBursts(front){
 for(const fx of bursts){
  if(front&&fx.kind==='prop')drawBonusProp(fx)
  if(fx.kind==='stampede'&&!front)finishArt(fx,fx.age/fx.life)
  if(fx.kind==='sweep'&&front){
   const t=fx.age/fx.life
   for(let i=-1;i<=1;i++)token(fx.id,fx.x+i*t*80,fx.y+16-26*Math.sin(t*Math.PI),fx.dir,1-t,t)
  }
  if(fx.kind==='launch'&&!front)drawLauncher(fx,fx.age/fx.life)
  if(front&&fx.kind==='guard'){
   c.save()
   c.translate(fx.x-10*fx.dir,fx.y)
   c.globalAlpha=1-fx.age/fx.life
   hudShape([[-8,-8],[0,-11],[8,-8],[7,3],[0,10],[-7,3]],'#236cb8','#d7ffff')
   c.restore()
  }
  if(front&&fx.kind==='launch'&&fx.age<.26){
   c.save()
   c.translate(fx.x,fx.y-22-(reducedMotion.matches?0:fx.age*34))
   c.globalAlpha=1-fx.age/.26
   for(const y of [0,-8])hudShape([[-7,y+4],[0,y-4],[7,y+4],[4,y+4],[0,y],[-4,y+4]],'#fff7a6',ink)
   c.restore()
  }
  if(fx.kind==='blast'&&front)blast(fx,fx.age/fx.life)
 }
}

function drawVespa(a,m){
 const red='#f53448',chrome='#bdfaff'
 c.save();c.translate(a.x,a.y);c.scale(a.f,1)
 const start=Math.min(1,m.t/m.wind)
 if(m.sent){
  for(let i=0;i<5;i++)box(-80+i*6,-6-i*4,48,2,i%2?chrome:'#ffdf57')
  for(let i=0;i<3;i++)disc(-38-i*12,-5-i*3,5-i,cream)
 }
 c.save();c.translate(0,26*(1-start))
 for(const x of [-20,21]){
  disc(x,-8,9,ink);disc(x,-8,5,chrome);disc(x,-8,3,'#65678b')
 }
 hudShape([[-32,-11],[-29,-21],[-20,-26],[-6,-25],[1,-13],[12,-13],[16,-32],[22,-32],[20,-18],[31,-15],[32,-11],[18,-12],[14,-7],[-5,-7],[-13,-14],[-25,-15]],red,ink)
 box(-24,-27,24,5,ink);box(-23,-20,12,2,'#ffb985')
 box(15,-38,3,9,chrome);box(5,-39,18,4,ink)
 disc(22,-36,5,ink);disc(23,-36,4,'#fff388')
 if(m.sent)hudShape([[26,-39],[49,-45],[49,-27],[26,-33]],'#fff29480')
 c.restore()
 const hop=reducedMotion.matches?0:Math.sin(start*Math.PI)*23
 sprite(2,-8,-21*start-hop,1.4)
 c.restore()
}


// Tiny arcade pixels instead of graphic injury. Resolve the final contact
// before revealing the pool and the winner's celebration.
function drawKOFloor(){
 const t=koScene.age
 for(const v of fighters)if(v.hp===0&&!v.target&&t>koLand){
  const r=Math.max(10,Math.min(25,(t-koLand)*40)),x=v.koX
  for(let j=-3;j<=3;j++)box(x-r+Math.abs(j)*3,ground-1+j,r*2-Math.abs(j)*6,2,j%2?'#a91d44':'#6e1833')
 }
 for(const q of koScene.blood)box(q.x,q.y,3,3,'#d9274f')
}
function drawKOParty(hudHeight,floorTop){
 const t=koScene.age
 if(t<koParty||koScene.winner<0||nightmare)return
 const progress=Math.min(1,(t-koParty)*3)
 c.save();c.globalAlpha=progress
 for(const [index,x] of [25,455].entries()){
  const y=hudHeight+20+index%2*8
  box(x-1,hudHeight,2,y-hudHeight,'#d1c5e7')
  disc(x,y,18,ink);disc(x,y,16,'#a8cce7')
  c.save();c.beginPath();c.arc(x,y,15,0,Math.PI*2);c.clip()
  for(let j=-3;j<=3;j++)for(let k=-4;k<=4;k++){
   const shine=Math.sin(t*5+k*.8+j+index)
   box(x-18+k*5,y+j*5,4,4,shine>.4?cream:shine<-.3?'#6f87b3':'#d7e7ff')
  }
  c.restore()
  const ray=reducedMotion.matches?0:Math.sin(t*3+index)*47
  c.globalAlpha=.12*progress;hudShape([[x,y],[x+ray-48,floorTop],[x+ray+48,floorTop]],spectrum[index*2]);c.globalAlpha=progress
  twinkle(x+10,y-11,4,cream)
 }
 for(let j=0;j<104;j++){
  const x=(rand(j)*480+(reducedMotion.matches?0:10*Math.sin(t*4+j))+480)%480
  const y=hudHeight+((rand(j+82)*120+(reducedMotion.matches?0:t*62))%(floorTop-hudHeight))
  box(x,y,2+j%4,3+j%3,spectrum[j%6])
 }
 c.restore()
}


// One impact, exaggerated as a comic-book freeze and knockback rather than
// a second damaging attack. The motion trails follow the actual hit direction.
// Break the studio floor at landing. This is scenery, never an extra hit.
function wreckStage(scene){
 const age=scene.age-koLand
 if(age<0||nightmare||practicing)return
 const quiet=reducedMotion.matches
 for(const impact of scene.impacts){
  const x=fighters[1-impact.by].koX
  if(!Number.isFinite(x))continue
  const slam=impact.type==='grab',blast=impact.n===2
  const radius=slam?61:blast?86:impact.n?48:33
  const accent=blast?'#ff4a70':slam?'#63eaff':'#ffae44'
  const t=quiet?1:Math.min(1,age/.6)
  const spread=radius*Math.min(1,t*5)
  c.save()
  c.globalAlpha=Math.min(1,Math.max(0,(koDuration-scene.age)*3))
  for(let j=-4;j<=4;j++){
   const w=spread*(1-j*j/23)
   box(x-w,ground+j,w*2,2,j===-4?accent:ink)
  }
  for(const dir of [-1,1]){
   for(let i=0;i<8;i++){
    const dx=dir*spread*(.65+i*.14)
    box(x+dx,ground-3+(i%3)*2,spread*.16,2,ink)
   }
  }
  if(!quiet&&t<1){
   const count=blast?34:slam?26:16
   for(let i=0;i<count;i++){
    const dir=i%2?1:-1,reach=radius*(.25+rand(i+19)*1.4)
    const dx=dir*reach*t+(slam?0:impact.dir*28*t)
    const dy=(slam?99:blast?78:49)*4*t*(1-t)*(.3+.7*rand(i+5))
    c.save();c.translate(x+dx,ground-dy);c.rotate(dir*t*(4+i%7))
    box(-4,-3,8,6,ink);box(-3,-2,6,3,i%3?accent:cream)
    c.restore()
   }
   if(blast)for(let j=0;j<3;j++)box(x-spread,ground-14-j*12,spread*2*(1-t),3,accent)
  }
  c.restore()
 }
}
function drawFatalityImpact(){
 wreckStage(koScene)
 const t=koScene.age
 if(t<.38){
  const f=1-t/.38
  c.save();c.globalAlpha=f
  if(!reducedMotion.matches)box(0,39,480,ground-39,'#ffae7530')
  for(const h of koScene.impacts){
   const x=h.x,y=h.y,dir=h.dir
   const r=25+(1-f)*43
   // Directional red/gold impact burst and short streaks.
   for(let i=0;i<12;i++){
    const a=i*Math.PI/6,dx=Math.cos(a),dy=Math.sin(a),inner=8+6*(1-f)
    hudShape([[x+dx*inner-dy*4,y+dy*inner+dx*4],[x+dx*r,y+dy*r],[x+dx*inner+dy*4,y+dy*inner-dx*4]],i%2?'#fff1a5':'#f2445d')
   }
   disc(x,y,11*f+4,'#fff4c7')
   for(let i=0;i<6;i++)box(x-dir*(25+i*8),y-16+i*6,16,2,'#f8ce8b')
  }
  c.restore()
 }
 if(t>=koHold&&t<koLand&&!reducedMotion.matches){
  for(const v of fighters)if(!v.hp){
   c.save();c.globalAlpha=.8*(1-(t-koHold)/(koLand-koHold))
   for(let j=1;j<=4;j++)box(v.x-v.koDir*(18+j*9),v.y-23+j*4,16-j*2,2,j%2?'#ffd39b':'#f26c66')
   c.restore()
  }
 }
 if(t>=koLand&&t<koLand+.42){
  const z=(t-koLand)/.42,cx=1-z
  c.save();c.globalAlpha=cx
  for(const v of fighters)if(!v.hp){
   c.strokeStyle='#ffd675';c.lineWidth=2;c.beginPath();c.ellipse(v.koX,ground-2,12+z*50,4+z*6,0,0,Math.PI*2);c.stroke()
   for(let i=0;i<9;i++){
    const dx=(i-4)*(5+z*6),dy=-(1-z)*(i%3+1)*7
    box(v.koX+dx,ground+dy,4,3,i%2?'#ffca7a':'#ed6f66')
   }
  }
  c.restore()
 }
}
const fatalityLines=[
 ["J’assume. Surtout la victoire.", "I take full credit. For winning."],
 ["Une pomme pour la route ?", "Apple for the road?"],
 ["Le changement, c’était la garde.", "Time for a change of guard."],
 ["J’ai même fait les plinthes.", "Even scrubbed the skirting boards."],
 ["Mes chats ont voté à pattes levées.", "A unanimous show of paws."],
 ["Je corrige ta copie en rouge.", "I’ll mark your paper in red."],
 ["La séance est levée.", "This session is adjourned."],
 ["Coupez ! On garde cette prise.", "Cut! That’s the take."],
 ["Qui est contre ? Personne debout.", "Opposed? Nobody standing."],
 ["Et ça, c’était la balance !", "That was just the soundcheck!"],
 ["Sans même reprendre mon souffle.", "All in one breath."],
 ["La rose avait des épines.", "That rose had thorns."],
 ["On se salue avant de sortir.", "We bow before we leave."],
 ["Adopté avant la pause café.", "Passed before the coffee break."]
]
const defeatedLines=[
 ["Je dissous le jury.", "I’m dissolving the jury."],
 ["Où sont mes lunettes ?", "Where are my glasses?"],
 ["J’avais pourtant mis le casque.", "I even wore my helmet."],
 ["Qui a baissé mon estrade ?", "Who lowered my podium?"],
 ["Je recompte. Il me reste une vie.", "Wait. One life left."],
 ["C’était hors programme.", "That wasn’t on the syllabus."],
 ["Je rédige une protestation.", "I’ll draft a formal protest."],
 ["On peut couper au montage ?", "Can we edit that out?"],
 ["Mon micro marche encore ?", "Is my mic still on?"],
 ["Débranchez l’ampli…", "Unplug the amp…"],
 ["C’était un peu trop haut.", "A little out of my range."],
 ["Je veux consulter la salle.", "Let’s ask the audience."],
 ["J’ai salué un peu trop tôt.", "I bowed too soon."],
 ["Je demande une nuit de plus.", "One more all-nighter?"]
]
function fatalityText(a,lines,fallback){
 return !a||a.target||cast[a.id]?.badge?L(...fallback):L(...lines[a.id])
}
// Winner first. Keep the two lines short enough to read together on the KO card.
const duelReplies={
 '2:3':[['Moi président…','As president…'],['Même au tapis, je connais la suite.','I know the rest by heart.']],
 '3:2':[['Tu as vu la courbe ?','See that curve?'],['Oui. Elle remonte demain.','It goes back up tomorrow.']],
 '1:3':[['Alors, Nicolas, ton champion ?','How’s your champion, Nicolas?'],['En 95, je me suis trompé de coin.','Wrong corner in ’95.']],
 '3:1':[['Je peux revenir au parti ?','Can I rejoin the party?'],['Demande à Édouard.','Ask Édouard.']],
 '2:11':[['On partage le pupitre ?','Share the lectern?'],['Je reprends ma moitié.','I’ll take my half back.']],
 '11:2':[['Cette fois, tu me soutiens ?','Backing me this time?'],['Dès que je me relève.','Once I’m back on my feet.']],
 '0:1':[['J’ai retenu votre leçon.','I learnt from you.'],['Pas celle sur la dissolution.','Not the snap election bit.']],
 '1:0':[['Un conseil, petit ?','A tip, young man?'],['Surtout pas sur les élections.','No election tips, please.']],
 '0:8':[['Alors, qui gouverne ?','So who’s in charge?'],['Pose la question à la rue.','Ask the streets.']],
 '8:0':[['Tu entends le peuple ?','Hear the people now?'],['Surtout des acouphènes.','Mostly a ringing sound.']],
 '3:6':[['Un dernier mot, Dominique ?','One last word, Dominique?'],['Il me faut vingt minutes.','I’ll need twenty minutes.']],
 '6:3':[['Je demande le silence.','I call for silence.'],['Profites-en, ça va pas durer.','Enjoy it while it lasts.']],
 '4:5':[['J’ai récupéré tes voix.','I got your votes.'],['Même celle du GPS ?','Even my satnav’s voice?']],
 '5:4':[['Retour à la case départ.','Back to square one.'],['Le chat a mangé les dés.','The cat ate the dice.']],
 '7:2':[['La Palme du meilleur second rôle !','Best supporting actor!'],['Je préfère le premier tour.','I prefer the first round.']],
 '2:7':[['J’ai eu le dernier mot.','I got the last word.'],['Attends le montage.','Wait for the edit.']],
 '13:8':[['On vote à Strasbourg ?','Shall we vote in Strasbourg?'],['À main levée. Aide-moi.','Show of hands. Help me up.']],
 '8:13':[['Retour à Bruxelles !','Back to Brussels!'],['Tu valides donc le traité ?','So you ratify the treaty?']],
 '12:3':[['J’ai gardé ta manche.','I kept your sleeve.'],['C’était du sur-mesure !','That was bespoke!']],
 '3:12':[['Alors, cette prise ?','How was my grip?'],['Sur la cravate, ça compte pas.','The tie doesn’t count.']]
}
function drawFatalityDialogue(hudHeight,floorTop){
 const t=koScene.age,winner=koScene.winner<0?null:fighters[koScene.winner]
 if(t<koLand){
  // A concise dramatic title, leaving the action area readable.
  const word=nightmare?L('COUP FINAL !','FINAL HIT!'):L('FATALITÉ !','FATALITY!')
  const y=hudHeight+23
  box(129,hudHeight+4,222,26,'#170e26e8')
  hudType(word,240,y,20,'#ffde73')
  return
 }
 if(!winner){hudType(L('DOUBLE K.O. !','DOUBLE K.O.!'),240,hudHeight+30,24,'#fff1a5');return}
 if(nightmare){hudType(L('CAUCHEMAR VAINCU !','NIGHTMARE DEFEATED!'),240,hudHeight+24,17,'#fff1a5');return}
 const loser=fighters[1-winner.i],y=hudHeight+3
 // Both lines are visible together long enough to read on mobile. The name
 // labels identify the speaker even when the fighters are on opposite sides.
 box(50,y,380,53,'#141127f4');box(50,y,380,2,sides[winner.i])
 hudType(fighterName(winner).toUpperCase()+L(' GAGNE !',' WINS!'),240,y+15,14,'#ffdf76')
 const pair=!cast[winner.id].badge&&!cast[loser.id].badge&&duelReplies[winner.id+':'+loser.id]
 const line=pair?L(...pair[0]):winner.id===12&&koScene.impacts.some(h=>h.type==='grab')?L('Ippon ! Le débat est terminé.','Ippon! Debate over!'):fatalityText(winner,fatalityLines,['Le débat est terminé !','Debate over!'])
 hudType(fighterName(winner)+' : « '+line+' »',240,y+31,11,'#fff8e8','center',368)
 hudType(fighterName(loser)+' : « '+(pair?L(...pair[1]):fatalityText(loser,defeatedLines,['Je demande un recomptage…','I demand a recount…']))+' »',240,y+46,11,'#d8cfe5','center',368)
}

// Pixel props only. Each bonus is cosmetic here; hit() already applied the damage.
// Arrows, apple, flan, spray, paw, book, veto, clapper, ballot,
// guitar, microphone, rose, medal and EU stars, in kit order.
const propTiles=[
 ['#65dbff','0000100/1111110/0000100/0010000/0111111/0010000'],
 ['#ff564a','0001200/0110110/1111111/1211111/1111111/0110110'],
 ['#ffbd48','0111110/0222220/0222220/0222220/2222222/1111111'],
 ['#60cfff','0011000/0011100/0111110/1121111/1121111/0111110'],
 ['#ffaba9','0010100/1010101/1000001/0001000/0011100/0111110'],
 ['#eab569','1100011/1211121/1211121/1211121/1101011/0011100'],
 ['#ff6b60','0111110/1222221/1211121/1221221/1122211/0111110'],
 ['#b2a0ff','0000122/0012200/1220000/2121212/1111111/1222211/1111111'],
 ['#ff7652','0022200/0022200/1111111/1000001/1222221/1111111'],
 ['#ff9644','0000011/0000110/0011100/0111000/1101100/1121100/0111000'],
 ['#8deaff','0011100/0121210/0111110/0011100/0011000/0110000/1100000'],
 ['#ff779d','0110110/1121211/0111110/0011100/0001022/0221100/0001000'],
 ['#ffd458','2100012/0210120/0011100/0111110/0122210/0111110/0011100'],
 ['#ffdb53','0001000/0100010/0000000/1002001/0000000/0100010/0001000']
]
function drawBonusProp(fx){
 const [color,tile]=propTiles[fx.id],t=fx.age/fx.life
 const u=reducedMotion.matches?0:t
 c.save()
 c.translate(Math.max(32,Math.min(448,fx.x)),Math.max(70,fx.y-24-24*Math.sin(u*Math.PI)))
 c.globalAlpha= Math.min(1,(1-t)*5)
 c.save()
 c.rotate(.28*Math.sin(2*Math.PI*u))
 const size=2+Math.sin(u*Math.PI)
 c.scale(size,size)
 tile.split('/').forEach((row,y)=>{
  for(let x=0;x<row.length;x++)if(row[x]!=='0')box(x-4,y-3,1,1,row[x]==='1'?color:'#fff9d8')
 })
 c.restore()
 box(10,-7,20,14,'#131126')
 hudType('+'+fx.bonus,20,4,11,color)
 c.restore()
}
