const simulation=location.search.includes('game=panique')
document.querySelector('#title').textContent=simulation?'Panique à l’Élysée !':'La Course à l’Élysée !'
if(simulation){
 const frame=document.createElement('iframe')
 frame.title='Panique à l’Élysée !';frame.src='../';document.body.append(frame)
}else document.querySelector('main').hidden=false

let hero=0,rival=1,picking=false,active=false,paused=false,keys={},p,enemy,blocks,votes,mobs,shots,checkpoint,cam,clock,points,particles
function select(second){
 active=false;paused=false;finish.close();document.body.classList.remove('playing')
 setup.hidden=false;run.hidden=true;picking=second
 step.textContent=second?'02 / 02   ·   '+cast[hero][0]+' vs.':'01 / 02   ·   Campaign trail'
 question.textContent=second?'Choose your rival':'Choose your candidate'
 back.hidden=!second;go.textContent=second?'Start campaign ▶':'Choose rival →'
 choices.replaceChildren()
 cast.forEach(([name,power,place,color],i)=>{
  let b=document.createElement('button')
  b.className='pick';b.innerHTML='<canvas></canvas><b>'+name+'</b><span>'+(second?place:power)+'</span>'
  b.disabled=second&&i===hero
  b.onclick=()=>{if(second)rival=i;else{hero=i;if(hero===rival)rival=(hero+1)%cast.length}preview()}
  choices.append(b);use(b.firstChild,48,36);box(0,0,48,36,'#13152c');disc(24,18,15,cast[i][4]);sprite(i,24,31,1,0,1,second)
 })
 preview()
}
function preview(){
 let id=picking?rival:hero
 Array.from(choices.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===id))
 use(scene,400,90);world(400,90,id,0,0);platform(0,79,400,11,id)
 sprite(hero,87,79,3)
 if(picking){sprite(rival,311,79,2.8,0,-1,true);foe(236,74,rival,0)}
 detail.textContent=picking?cast[id][8]+' patrol '+cast[id][2]+'. '+['Dodge laser bursts.','Watch for bouncing fruit.','Avoid falling rain.','Leap over sparks.','Jump over waves.','Dodge bouncing ink.','Watch for falling stars.','Avoid rapid flashes.','Jump over sound waves.'][id]:cast[id][0]+' · '+cast[id][1]
}
go.onclick=()=>picking?start():select(true)
back.onclick=()=>select(false)
if(!simulation)select(false)

const W=400,H=208,floor=179
function start(){
 finish.close();setup.hidden=true;run.hidden=false;document.body.classList.add('playing')
 stage.style.borderColor=cast[hero][3]
 score.style.color=cast[hero][3]
 use(stage,W,H);cam=clock=points=0;keys={};shots=[];particles=[]
 checkpoint=25
 p={x:25,y:floor,vx:0,vy:0,hp:hero===1?4:3,dir:1,shield:0,ground:true,extra:1,grace:.1,buffer:0}
 blocks=[[0,179,288],[328,179,271],[646,179,380],[1068,179,530],
 [115,142,66],[212,110,58],[382,138,75],[490,105,74],[695,140,90],[832,106,70],[949,144,60],[1110,132,64],[1275,141,54],[1480,141,54]]
 votes=blocks.flatMap(([x,y,w])=>Array.from({length:Math.floor(w/30)},(_,i)=>({x:x+16+i*30,y:y-17})))
 mobs=[[200,280],[369,462],[505,585],[713,799],[863,978],[1092,1162]].map(([a,b])=>({x:a,a,b,v:28+rival*4,y:floor}))
 enemy={x:1460,y:floor,hp:3,shield:0,timer:1.5,v:-33}
 active=true;paused=false;window.scrollTo(0,0);draw()
}
function end(label){
 paused=label==='Paused';active=false;keys={}
 outcome.textContent=cast[hero][0]+' vs '+cast[rival][0]
 headline.textContent=label;resume.hidden=!paused
 let key='best-'+hero+'-'+rival,best=points
 try{best=Math.max(points,Number(localStorage[key])||0);localStorage[key]=best}catch{}
 summary.textContent=points+' ballots · Personal best '+best
 finish.showModal()
}
resume.onclick=()=>{finish.close();paused=false;active=true;keys={}}
again.onclick=start;change.onclick=()=>select(false)
finish.oncancel=e=>{e.preventDefault();if(paused)resume.click()}
pause.onclick=()=>{if(active)end('Paused')}
window.onblur=()=>{if(active)end('Paused')}
function press(code){
 if(code==='KeyP'){if(active)end('Paused');else if(paused)resume.click();return}
 if(!active)return
 if(!keys[code]&&['Space','KeyW','ArrowUp'].includes(code))p.buffer=.12
 keys[code]=true
}
window.onkeydown=e=>{
 if(active&&['Space','ArrowUp','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()
 if(!e.repeat)press(e.code)
}
window.onkeyup=e=>keys[e.code]=false
document.querySelectorAll('[data-key]').forEach(b=>{
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(b.dataset.key)}
 b.onlostpointercapture=()=>keys[b.dataset.key]=false
})
function burst(x,y,k){
 for(let i=0;i<10;i++)particles.push({x,y,k,vx:Math.random()*110-55,vy:-Math.random()*100,life:.4})
}
function hurt(fall=false){
 if(p.shield>0&&!fall)return
 if(--p.hp<=0){end('Campaign over');return}
 p.shield=hero===4?3:1.6;p.vy=-125;p.vx=-p.dir*115
 if(fall){p.x=checkpoint;p.y=150;p.vx=p.vy=0;shots=[]}
}
function tick(dt){
 clock+=dt
 let dx=Number(!!(keys.ArrowRight||keys.KeyD))-Number(!!(keys.ArrowLeft||keys.KeyA))
 if(dx)p.dir=dx
 p.vx+=(dx*(hero===3?152:123)-p.vx)*Math.min(1,dt*(hero===7?52:19))
 p.shield-=dt;p.grace-=dt;p.buffer-=dt
 if(p.buffer>0&&(p.grace>0||hero===0&&p.extra)){
  if(p.grace<=0)p.extra--
  p.buffer=p.grace=0;p.vy=hero===6?-285:-249;p.ground=false
  burst(p.x,p.y,cast[hero][3])
 }
 p.x=Math.max(7,Math.min(1590,p.x+p.vx*dt))
 let prev=p.y
 p.vy+=510*dt
 if(hero===2&&(keys.Space||keys.KeyW||keys.ArrowUp))p.vy=Math.min(67,p.vy)
 p.y+=p.vy*dt;p.ground=false
 for(let [x,y,w] of blocks)if(p.x>x-4&&p.x<x+w+4&&prev<=y&&p.y>=y){
  p.y=y;p.vy=0;p.ground=true;p.grace=.09;p.extra=1
 }
 if(p.x>1225)checkpoint=1210
 else if(p.x>673&&checkpoint<665)checkpoint=665
 if(p.y>H+25)hurt(true)
 if(!active)return
 cam=Math.min(1198,Math.max(0,p.x-140))
 for(let v of votes)if(!v.got&&Math.abs(v.x-p.x)<(hero===5?36:11)&&Math.abs(v.y-p.y+11)<(hero===5?36:16)){
  points++;if(hero===8&&points%15===0)p.hp=Math.min(3,p.hp+1);v.got=true;burst(v.x,v.y,'#ffdc66')
 }
 for(let m of mobs){
  if(m.dead)continue
  m.x+=m.v*dt;if(m.x>m.b||m.x<m.a)m.v*=-1
  m.y=floor-([0,2,5,6].includes(rival)?10+7*Math.sin(clock*3+m.a):0)
  if(Math.abs(m.x-p.x)<12&&p.y>m.y-14&&p.y<m.y+19){
   if(p.vy>0&&prev<=m.y-10){m.dead=true;p.vy=-193;burst(m.x,m.y,cream)}
   else hurt()
  }
 }
 if(!active)return
 let e=enemy
 if(p.x>1190){
  e.shield-=dt;e.timer-=dt;e.x+=e.v*dt
  if(e.x<1340||e.x>1550)e.v*=-1
  if(e.timer<=0){
   const [interval,speed,lift]=[
    [1.65,96,0],[2.1,78,-115],[1.35,0,96],[1.9,109,0],
    [1.45,86,0],[2,93,-115],[1.6,0,122],[1.95,134,0],[1.25,79,0]
   ][rival]
   e.timer=interval
   shots.push({x:speed?e.x:p.x,y:speed?floor-12:0,v:(Math.sign(p.x-e.x)||-1)*speed,vy:lift})
  }
  if(e.shield<=0&&Math.abs(e.x-p.x)<19&&p.y>=floor-40){
   if(p.vy>0&&prev<=floor-34){
    p.vy=-238;e.shield=.62;burst(e.x,floor-40,cast[rival][3])
    if(--e.hp===0){points+=20;end('You won the presidency!');return}
   }else hurt()
  }
 }
 shots=shots.filter(s=>s.x>1120&&s.x<1600&&s.y<185)
 for(let s of shots){
  s.x+=s.v*dt;s.y+=s.vy*dt
  if(rival===1||rival===5){s.vy+=300*dt;if(s.y>172)s.vy=-121}
  if(Math.abs(p.x-s.x)<9&&Math.abs(p.y-11-s.y)<13)hurt()
  if(!active)return
 }
 particles=particles.filter(f=>(f.life-=dt)>0)
 for(let f of particles){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=240*dt}
}
function foe(x,y,id,t){
 const k=cast[id][3]
 if(id===0){box(x-12,y-13,24,2,k);box(x-8,y-11,16,10,ink);box(x-5,y-2,10,2,k)}
 if(id===1){disc(x,y-7,7,'#ff4946');box(x,y-16,5,3,k)}
 if(id===2){disc(x,y-10,7,'#c9bbff');disc(x-6,y-7,5,'#c9bbff');disc(x+6,y-7,5,'#c9bbff');box(x-2,y-3,3,5,'#ffff4f')}
 if(id===3){disc(x,y-7,8,k);for(let i=0;i<6;i++)box(x-2+8*Math.cos(i*1.047+t*3),y-9+8*Math.sin(i*1.047+t*3),4,4,k)}
 if(id===4){disc(x,y-7,8,k);for(let side of [-7,4])box(x+side,y-17,4,7,k)}
 if(id===5){box(x-10,y-13,20,12,k);box(x-1,y-14,2,14,ink)}
 if(id===6){for(let i=0;i<7;i++)box(x-10+i*2,y-15+i,20-i*2,2,cream)}
 if(id===7){box(x-9,y-13,18,13,ink);box(x-5,y-16,7,3,k);disc(x,y-7,6,k)}
 if(id===8){box(x-10,y-12,18,9,k);box(x-10,y-16,4,16,k);box(x+3,y-5,3,6,ink)}
 box(x-5,y-11,10,6,ink);box(x-3,y-9,2,2,cream);box(x+2,y-9,2,2,cream)
}
function draw(){
 world(W,H,rival,cam,clock)
 c.save();c.translate(-Math.round(cam),0)
 palace(1340,floor,rival)
 for(let x of [80,540,970]){
  box(x-2,floor-67,4,67,ink)
  box(x-19,floor-69,38,39,ink)
  box(x-17,floor-67,34,35,cast[hero][3])
  sprite(hero,x,floor-37)
 }
 for(let [x,y,w] of blocks)platform(x,y,w,y===floor?30:14,rival)
 for(let x of [665,1210]){
  flag(x,129,7);box(x,155,1,24,ink)
  if(checkpoint>=x)box(x-3,125,7,4,cast[hero][3])
 }
 for(let v of votes)if(!v.got){
  let y=v.y+2*Math.sin(clock*4+v.x)
  box(v.x-4,y-5,9,11,ink);box(v.x-3,y-4,7,9,'#ffdc66');box(v.x-2,y,2,2,ink);box(v.x,y-2,2,3,ink)
 }
 for(let m of mobs)if(!m.dead)foe(m.x,m.y,rival,clock)
 if(enemy.hp&&!(enemy.shield>0&&Math.floor(clock*12)%2))sprite(rival,enemy.x,floor,2,1,-1,true)
 for(let s of shots){disc(s.x,s.y,5,ink);disc(s.x,s.y,4,cast[rival][3]);disc(s.x,s.y,2,cream)}
 for(let f of particles)box(f.x,f.y,2,2,f.k)
 if(!(p.shield>0&&Math.floor(clock*12)%2))sprite(hero,p.x,p.y,1,!p.ground?1:Math.abs(p.vx)>5?Math.round(Math.sin(clock*18)):0,p.dir)
 c.restore()
 score.textContent='♥'.repeat(Math.max(0,p.hp))+' · '+points+' ballots'
 area.textContent=p.x>1190?cast[rival][0]+'  '+'◆'.repeat(enemy.hp):p.x>950?'04 · Assembly':p.x>665?'03 · TV studios':p.x>320?'02 · Streets':'01 · Town hall'
 document.getElementById('progress').value=p.x>1190?1200+(3-enemy.hp)*100:p.x
}
let last=0,acc=0
function frame(now){
 if(active){
  acc+=Math.min(.06,(now-last)/1000)
  while(acc>=1/120&&active){tick(1/120);acc-=1/120}
  draw()
 }
 last=now;requestAnimationFrame(frame)
}
if(!simulation)requestAnimationFrame(frame)
