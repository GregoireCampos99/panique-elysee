'use strict'
// Each fighter has a launcher, a Super finisher and a distinct projectile.
// Speed stays within a range that can be cleared by one jump across the ring.
const signatures=[
 ['C’est notre projet !','This is our project!','Start-up nation','Unicorn rush','unicorn',990,224],
 ['Mangez des pommes','Mangez des pommes','Tempête du verger','Orchard storm','apple',960,245],
 ['Déchéance de nationalité','Citizenship revocation','Alerte orange','Storm warning','storm',1070,212],
 ['Jet privé','Private jet','Kärcher turbo','Turbo wash','jet',1100,218],
 ['Patte de velours','Velvet paw','Meute féline','Cat stampede','cat',1040,236],
 ['Révision express','Pop quiz','Cours magistral','History lesson','book',974,220],
 ['Droit de veto','Veto power','Conseil de sécurité','Security Council','plane',1090,250],
 ['Tapis rouge','Red carpet','Palme d’or','Golden reel','film',1000,225],
 ['Levée en masse','Mass uprising','Révolution','Revolution','hammer',955,254],
 ['Allumage','Ignition','Feu de scène','Stage inferno','flame',1020,238],
 ['Note aiguë','High note','Cœur de glace','Frozen heart','ice',1060,230],
 ['Bravitude','Bravitude','Vague rose','Pink wave','rose',1005,235],
 ['Ippon','Ippon','Le monde il est méchant','The world is mean','medal',979,264],
 ['Eurocratie','Eurocracy','Nuit à Bruxelles','Brussels all-nighter','stars',1040,225]
]
// Campaign-only candidates share two roster slots. Key their artwork, titles
// and timing to the actual ballot so a candidate plays the same on either side.
const ballots={
 6:['Grève générale','General strike','hammer'],
 11:['Sursaut républicain','Republic rising','hammer'],12:['Remontée des sondages','Poll surge','jet'],
 13:['Appel du 18 Juin','June address','plane'],14:['Soleil d’Austerlitz','Austerlitz sun','flame'],
 15:['Vidéo virale','Viral video','film'],16:['Disque de platine','Platinum disc','ice'],
 17:['Éclat de rire','Laugh riot','apple'],
 19:['Tempête au Havre','Harbour gale','storm'],20:['Rentrée des classes','Back to school','book'],
 21:['Cordon de sécurité','Security cordon','jet'],22:['Lutte des classes','Class struggle','hammer'],
 23:['Grand barbecue','Cookout','flame'],24:['Envol souverain','Sovereign flight','plane'],
 26:['Vote surprise','Surprise ballot','unicorn']
}
function signature(id){
 const [fr,en,finishFR,finishEN,motif,speed,lift]=signatures[id]
 return {launch:L(fr,en),finish:L(finishFR,finishEN),motif,speed,lift,color:cast[id][3]}
}
function applyBallots(){
 if(!contenders)return
 for(const id of contenders){
  if(!cast[id].badge)continue
  const n=originalIds[id],[fr,en,motif]=ballots[n]
  kits[id][2]=[fr,en]
  signatures[id]=['Percée '+cast[id].badge,cast[id].badge+' surge',fr,en,motif,960+n*5,212+n]
 }
}

// Directions are stored relative to the other fighter. Numpad notation:
// 2 = down, 3 = down-forward, 6 = forward, 1/4 = down-back/back.
const stick={x:0,y:0}
function steerFight(x,y){
 // Vertical movement on the wheel is only part of a combo.
 stick.x=x;stick.y=y
 if(phase!=='fight'||!solo)return
 if(x||y)releaseMouse()
 recordDirection(0,x,y)
}
function recordDirection(i,x,y){
 if(phase!=='fight'||solo&&i===1)return
 const a=fighters[i],keys=bindings[i]
 x??=Number(!!held[keys[1]])-Number(!!held[keys[0]])
 y??=Number(!!held[keys[3]])-Number(!!held[keys[2]])
 const dir=5+x*a.f-y*3
 if(dir===5)return
 if(a.path.at(-1)?.dir===dir){
  a.path.at(-1).at=elapsed
  return
 }
 a.path.push({dir,at:elapsed})
 if(a.path.length>5)a.path.shift()
}
function readMotion(a,n){
 const path=a.path
 if(!path.length)return ''
 a.path=[]
 const code=path.map(p=>p.dir).join('')
 // Match the longest recent suffix so walking into a roll still works.
 for(const size of [5,4,3]){
  if(path.length<size||elapsed-path.at(-size).at>(size===5?.75:.55)||elapsed-path.at(-1).at>.23)continue
  // A continuous Z motion passes through a diagonal before reaching down.
  let suffix=code.slice(-size)
  if(suffix==='6323')suffix='623'
  if(suffix==='4121')suffix='421'
  const row=wheelCombos.find(r=>r.code===suffix&&r.first===n)
  if(row)return row
  if(n===0&&suffix==='236')return 'dash'
  if(n===1&&suffix==='214')return 'sweep'
 }
 return ''
}
function moveGuide(facing,touch,i=0){
 const [q,h,s]=touch?(solo?L(['Vif','Fort','Super'],['Quick','Strong','Super']):labels()):
  bindings[i].slice(4).map(key=>key.slice(-1))
 const forward=facing>0?'↓↘→':'↓↙←',back=facing>0?'↓↙←':'↓↘→'
 return [q+' → '+q+' → '+h,h+' → '+s,forward+' + '+q+' → '+h,back+' + '+h+' → '+s]
}

// Each token fits the same low projectile lane. Larger copies are cosmetic.
function token(id,x,y,dir,scale,t,angle=0){
 const {motif,color}=signature(id)
 const white='#fffbe4',gold='#ffcb42',red='#ff3c51',blue='#4b96fb',cyan='#81faff'
 c.save();c.translate(x,y);c.scale(scale*dir,scale);c.rotate(angle)
 function panel(x,y,w,h,k){
  box(x-1,y-1,w+2,h+2,ink);box(x,y,w,h,k)
 }
 switch(motif){
 case 'unicorn':
  c.translate(0,4);c.scale(.37,.37);unicorn(0,0,1,t);break
 case 'medal':
  hudShape([[-13,-11],[-6,-11],[0,-4],[6,-11],[13,-11],[4,2],[-4,2]],blue,ink)
  disc(0,2,9,ink);disc(0,2,8,gold);disc(0,2,6,'#e58425')
  box(-1,-2,3,9,white);box(-3,-1,3,2,white);break
 case 'stars':
  disc(0,0,11,ink);disc(0,0,10,'#2046bf')
  for(let i=0;i<12;i++)box(8*Math.cos(i*Math.PI/6+t)-1,8*Math.sin(i*Math.PI/6+t)-1,2,2,gold)
  twinkle(0,0,4,white);break
 case 'rose':
  box(-1,-1,3,13,'#4ce98f')
  hudShape([[0,9],[-10,3],[-3,3]],'#4ce98f',ink)
  for(const [x,y] of [[-5,-3],[5,-3],[0,-7],[0,0]]){
   disc(x,y,6,ink);disc(x,y,5,'#e92658');box(x-3,y-4,6,2,color)
  }
  disc(0,-4,4,color);box(-2,-5,5,2,white);break
 case 'apple':
  disc(0,1,10,ink);disc(0,1,9,'#c12746');disc(1,-1,7,red)
  box(-1,-12,2,6,ink);panel(1,-11,7,3,'#95ed69')
  box(3,-5,3,4,white);box(-4,3,6,2,'#ff785b');break
 case 'storm':
  for(const [x,y] of [[-7,-3],[0,-6],[7,-3]]){disc(x,y,6,ink);disc(x,y,5,'#afa6ff')}
  box(-9,-5,19,4,white)
  hudShape([[-2,-3],[6,-3],[2,2],[7,2],[-5,12],[-1,5],[-6,5]],gold,ink);break
 case 'jet':
  panel(-14,-5,12,10,'#3a6087');box(-8,-4,4,8,white)
  for(let j=-2;j<=2;j++)box(-3,3*j-1,15+Math.round(3*Math.sin(t*23+j)),3,j%2?blue:cyan)
  disc(12,0,4,white);break
 case 'cat':
  panel(-10,-6,19,14,'#29305b')
  for(const d of [-1,1]){
   hudShape([[d*10,-5],[d*9,-11],[d*3,-5]],'#ff91ad',ink)
   box(d*5-2,-2,4,3,gold);box(d*5,-2,1,2,ink)
   box(d*11-3,3,6,1,white);box(d*11-3,5,6,1,white)
  }
  box(-1,2,3,2,'#ff90b7');break
 case 'book':
  panel(-12,-7,24,16,'#aa3037')
  for(const k of [-10,1]){
   box(k,-9,10,15,cream)
   for(let j=-6;j<5;j+=3)box(k+1,j,7,1,j===-6?red:ink)
  }
  box(1,4,3,7,red);break
 case 'plane':
  hudShape([[-14,-10],[16,-1],[-7,10],[-5,3]],white,ink)
  hudShape([[-6,2],[16,-1],[-6,10]],'#87c8ff',ink);box(-6,1,5,2,red);break
 case 'film':
  panel(-12,-6,24,15,white);panel(-10,-4,20,11,ink)
  c.save();c.translate(-11,-6);c.rotate(-.18-.09*Math.sin(t*17))
  panel(0,-4,23,4,ink)
  for(let i=1;i<23;i+=6)box(i,-4,3,4,gold)
  c.restore();hudShape([[-3,-3],[5,1],[-3,6]],gold);break
 case 'hammer':
  c.rotate(.77);panel(-2,-7,5,19,gold);panel(-10,-10,21,9,red)
  box(-9,-9,19,2,white);box(6,-8,3,6,gold);break
 case 'flame':
  hudShape([[-15,-8],[1,-4],[-4,-11],[10,-6],[14,1],[9,8],[-12,9],[-7,4],[-16,0],[-6,0]],red,ink)
  disc(5,1,6,'#ff922a');disc(6,1,4,cream);box(-8,2,14,2,gold);break
 case 'ice':
  hudShape([[-13,-3],[-6,-10],[7,-10],[13,-3],[0,11]],cyan,ink)
  hudShape([[-12,-3],[12,-3],[0,10]],'#6374ff')
  hudShape([[-5,-3],[5,-3],[0,10]],white);twinkle(6,-7,4,white);break
 }
 if(cast[id].badge){
  panel(-10,-5,20,10,color)
  hudType(cast[id].badge,0,3,8,ink,'center',19)
 }
 c.restore()
}
function motionTrail(a,m){
 const t=Math.min(1,m.t/m.wind),sweep=m.motion==='sweep'
 const reach=sweep?m.reach*t:-40
 c.save();c.translate(a.x,a.y-(sweep?9:22));c.scale(a.f,1)
 c.globalAlpha=Math.min(1,Math.max(0,1-(m.t-m.wind)*6))
 for(let j=0;j<5;j++){
  const x=reach*(.6+.08*j)
  box(Math.min(x,0),5*j-10,Math.abs(x),3,j%2?cream:cast[a.id][3])
 }
 token(a.id,reach,0,1,.85,t)
 c.restore()
}
// All finisher paths are decorative. Each Super hits only once.
function finishArt(fx,t){
 const quiet=reducedMotion.matches,u=quiet?.47:t
 const {id,dir,x,y}=fx
 const {motif,color}=signature(id)
 if(motif==='unicorn'){stampede(fx,t);return}
 c.save()
 c.globalAlpha=Math.min(1,t*9,(1-t)*5)
 c.translate(Math.max(68,Math.min(412,x)),y)
 for(let i=0;i<9;i++){
  const d=i-4,p=i/9*Math.PI*2,q=u*2*Math.PI+p
  let dx,dy,s=1.05,angle=0
  switch(motif){
   case 'medal':
    dx=d*32;dy=-130+156*((u+i*.07)%1)**2;s=1.45;angle=.3*Math.sin(q);break
   case 'stars':
    dx=132*Math.cos(q);dy=-66+54*Math.sin(q);s=.95+.33*Math.sin(q);break
   case 'rose':
    dx=d*34;dy=-12-87*Math.abs(Math.sin(u*4+d*.4));angle=.6*Math.sin(q);s=1.4;break
   case 'apple':
    dx=d*35;dy=-160+205*((u+rand(i)*.6)%1)**2;angle=q;break
   case 'storm':
    dx=d*35;dy=-90+9*Math.sin(q)
    if(i%2===0){
     c.beginPath();c.moveTo(dx,dy)
     for(let j=1;j<9;j++)c.lineTo(dx+(j%2?-6:6),dy+j*14*u)
     c.lineWidth=3;c.strokeStyle=cream;c.stroke()
    }
    break
   case 'jet':
    dx=dir*(-155+340*((u+i/9)%1));dy=-48+30*Math.sin(q);angle=Math.cos(q)*.5;break
   case 'cat':
    dx=dir*(-185+350*u+d*37);dy=-82*Math.abs(Math.sin(q));angle=.25*Math.sin(q);break
   case 'book':
    dx=120*Math.cos(q);dy=-52+Math.sin(q)*38;angle=d*.14;break
   case 'plane':
    dx=dir*(460*u-160-Math.abs(d)*34);dy=-60+d*15+Math.cos(u*4)*16;angle=-.2;break
   case 'film':
    dx=d*40;dy=-55+16*Math.sin(q);s=1.4+.35*Math.cos(q)
    if(!quiet)twinkle(dx+10,dy-12,4+Math.round(4*Math.sin(q)),cream)
    break
   case 'hammer':
    dx=d*36;dy=-110*(1-Math.min(1,u*2.5-Math.abs(d)*.14))**2;angle=-u*5;s=1.4;break
   case 'flame':
    dx=d*31;dy=10-102*Math.sin(u*Math.PI)*(1-Math.abs(d)*.12);angle=-1.55;s=1.45;break
   case 'ice':
    dx=140*Math.cos(p)*u;dy=-55+Math.sin(p)*83*u;angle=p+u*3;break
  }
  twinkle(dx-6,dy+7,4,color)
  token(id,dx,dy,dir,s,u,angle)
 }
 c.restore()
}

// Some mobile fonts lack diagonal arrows. Rotate a horizontal arrow instead.
function guideText(label){
 const fragment=document.createDocumentFragment()
 for(const chunk of label.split(/([↘↙])/)){
  if(chunk==='↘'||chunk==='↙'){
   const arrow=document.createElement('span')
   arrow.style.display='inline-block'
   arrow.style.transform='rotate('+(chunk==='↘'?45:135)+'deg)'
   arrow.setAttribute('aria-label',chunk)
   arrow.textContent='→'
   fragment.append(arrow)
  }else fragment.append(chunk)
 }
 return fragment
}

