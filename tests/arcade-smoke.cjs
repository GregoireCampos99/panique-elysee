// Deterministic logic/render smoke tests; does not require a browser.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
process.chdir(path.join(__dirname,'..'))
const noop=()=>{};
function context(fight){
 const els=new Map();const paint=new Proxy({measureText:s=>({width:String(s).length*6}),createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop})
 function node(id){
  if(els.has(id))return els.get(id)
  const obj={id,style:{setProperty:noop},children:[],classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},getContext:()=>paint,querySelector:node,querySelectorAll:()=>[],addEventListener:noop,setAttribute:noop,removeAttribute:noop,focus:noop,close:noop,showModal:noop,append:noop,prepend:noop,replaceChildren:noop,insertAdjacentHTML:noop,closest:()=>node('section'),clientHeight:232,offsetTop:200,value:'',hidden:false}
  els.set(id,obj);return obj
 }
 const ctx=vm.createContext({console,Math,Date,URLSearchParams,location:{search:'',hash:''},navigator:{language:'fr'},document:{getElementById:id=>!fight&&id==='ring'?null:node(id),querySelector:node,querySelectorAll:()=>[],body:node('body'),documentElement:node('html'),addEventListener:noop,createElement:()=>node(Symbol()),createDocumentFragment:()=>node(Symbol())},window:{addEventListener:noop,scrollTo:noop},localStorage:{},performance:{now:()=>0},matchMedia:()=>({matches:false,addEventListener:noop}),L:(a,b)=>a,french:true,muted:true,sfx:null,soundSwitch:noop,beep:noop,victoryTone:noop,setCourseNight:noop,setBossMusic:noop,requestAnimationFrame:noop,practicing:false,locale:noop,signature:()=>'signature',chiracHead:{},chiracPortrait:'',villepinHead:{toDataURL:()=>''},Image:function(){},gestures:{update:noop,reset:noop,jumpHeld:()=>false},training:{mode:v=>ctx.practicing=v,translate:noop},Option:function(){},getComputedStyle:()=>({gridTemplateColumns:'a b c'})})
 for(const id of ['ring','stage','title','resume','again','change','instructions','run','training','speech','finish','question','go','choices','scene','detail','setup','language','speaker','speakerName','speechLabel','lineText','speechTip','proceed','guide','face','score','area','outcome','headline','summary','pause'])if(id!=='training')ctx[id]=node(id)
 const load=(file,modify=x=>x)=>vm.runInContext(modify(fs.readFileSync('arcade/'+file,'utf8')),ctx,{filename:file})
 const run=code=>vm.runInContext(code,ctx)
 load('art.js');load('final.js');
 if(fight){
  for(const name of ['nightmare.js','fight-story.js','fight-combos.js','fight-moves.js','fight-fx.js','fight-launchers.js','fight-hud.js','finishers.js'])load(name)
  load('fight.js',s=>s.split('const gestures=touchControls')[0])
 }else{
  load('course-prizes.js');load('game.js',s=>s.split('const gestures=!simulation')[0])
 }
 return {ctx,run,paint}
}
const {run:g}=context(false)
assert.equal(g('courseWidth(1954,540)'),753)
assert.equal(g('courseWidth(640,360)'),400)
assert.equal(g('courseWidth(0,0)'),400)
console.log('course',g(`use(stage,W,H);p={x:25,y:179,dir:1,hp:3,extra:1,ground:true,grace:.1,buffer:0,shield:0,vx:0,vy:0};clock=cam=0;checkpoint=25;checkpointY=floor;points=0;shots=[];particles=[];buildRoute();enemy=makeLevelBoss();draw();({floor,arenaFloor,platforms:blocks.length,heights:[...new Set(blocks.map(b=>b[1]))],prizes:prizes.length,traps:traps.length,flags})`))
assert(g('viewWidth=753;draw();stage.width===753 && W===400 && H===208'))
assert(g('viewWidth=W;draw();stage.width===400'))

assert(g('arenaFloor<floor && prizes.length===2 && blocks.length>=13 && springs.length===2'))
assert(g('traps.every(t=>blocks.some(([x,y,w])=>t.y===y&&t.x>x&&t.x+t.width<=x+w))'))
// A runner above the descent can see both their sprite and the lower roof.
assert(g(`{p.x=650;p.y=18;const offset=courseCameraTarget(80);p.y+offset>=40&&160+offset<=H-24}`))
// The deep shaft floor should not drag the camera away from the upper exit.
assert(g(`{level=2;buildRoute();p.x=902;p.y=-117;const offset=courseCameraTarget(0);offset===80-p.y&&-105+offset<H-24}`))
g('level=1;buildRoute()')
g('active=true;p.x=arena+10;p.y=arenaFloor;p.ground=true;p.vx=0;p.vy=0;tick(1/120)')
assert(g('enemy.seen && checkpointY===arenaFloor'))
// All heroes, including the shortest jump, use the spring's lift to reach
// a platform far above their unassisted 61px jump height.
g(`function resetTest(h,x,y){hero=h;active=true;points=clock=cam=0;shots=[];particles=[];keys={};checkpoint=x;checkpointY=y;p={x,y,vx:0,vy:0,ground:true,grace:.13,extra:1,shield:0,hp:5,dir:1,buffer:0,wall:0,wallLock:0};enemy=makeLevelBoss();mobs=[];traps=[];patrolShots=[]}`)
const descent=g(`{resetTest(1,340,61);camY=courseCameraTarget(0);p.buffer=.1;keys.ArrowRight=true;
 let marked=false,landed=false,largestStep=0;
 for(let i=0;i<160&&!landed;i++){
  const before=camY;tick(1/120);largestStep=Math.max(largestStep,Math.abs(camY-before));
  if(p.vy>0&&surfaceBelowRunner()===96&&96+camY<H-12&&p.y+camY>=32)marked=true;
  landed=p.ground&&p.y===96;
 }
 ({marked,landed,largestStep})}`)
assert(descent.marked&&descent.landed&&descent.largestStep<3,JSON.stringify(descent))
g(`resetTest(1,25,floor);p.y-=1;p.vy=130;p.ground=false;tick(1/120)`)
assert(g('p.ground && particles.filter(f=>f.k==="#ded3b0").length===5'))
g('tick(1/120)')
assert(g('particles.filter(f=>f.k==="#ded3b0").length===5'))
assert(g(`{const s=springs[0];resetTest(1,s.x+s.w/2,s.y-1);p.vy=130;p.ground=false;tick(1/120);s.kick>0&&p.vy===-s.power&&particles.some(f=>f.k==="#71ffe1")&&!particles.some(f=>f.k==="#ded3b0")}`))
for (const stage of [1,2]){
 for(let hero=0;hero<9;hero++){
  const r=g(`level=${stage};buildRoute();{const s=springs[0];resetTest(${hero},s.x+s.w*.5,s.y);keys.ArrowRight=true;let top=p.y;for(let i=0;i<190;i++){if(p.x>300)keys.ArrowRight=false;tick(1/120);top=Math.min(top,p.y);if(p.ground&&p.x>=262&&p.x<360&&p.y<=62)break}({top,x:p.x,y:p.y,ground:p.ground})}`)
  assert(r.top<60 && r.ground && r.y<=62, 'spring route '+stage+' hero '+hero+' '+JSON.stringify(r))
 }
}
g('level=2;buildRoute();enemy=makeLevelBoss();draw()')
assert(g('arenaFloor===-250 && arenaEntry===-160 && walls.length===2 && traps.some(t=>t.type===6) && springs.length===3'))
// The shaft walls must truly collide, then alternate kicks high enough to
// exit at the upper right. Holding jump works with the touch controls.
for(let hero=0;hero<9;hero++){
 const r=g(`level=2;buildRoute();resetTest(${hero},846,159);keys.Space=true;keys.ArrowRight=true;{let kicks=0,top=p.y,exit=false,prevLock=0;for(let i=0;i<1200;i++){
  if(p.y<-117){keys.ArrowRight=true;keys.ArrowLeft=false}else if(!p.wallLock){keys.ArrowRight=p.x>=846;keys.ArrowLeft=p.x<846}
  tick(1/120);if(p.wallLock>prevLock+.15)kicks++;prevLock=p.wallLock;top=Math.min(top,p.y);if(p.x>=900&&p.y<=-105){exit=true;break}
 }({kicks,top,exit,x:p.x,y:p.y})}`)
 console.log('shaft hero',hero,r)
 assert(r.kicks>=2 && r.exit,'wall shaft '+hero+' '+JSON.stringify(r))
}
// A boss cannot be struck from the lower deck. A trampoline launches all
// heroes to the separate upper deck, and a real downward collision hits it.
g(`level=2;buildRoute();resetTest(1,arena+10,arenaEntry);tick(1/120);active=true`)
assert(g('enemy.seen && checkpointY===arenaEntry && arenaEntry-arenaFloor===90'))
g(`p.x=enemy.x;p.y=arenaEntry;p.ground=true;p.vy=0;tick(1/120)`)
assert(g('enemy.hp===4'))
for (const hero of [0,1,2,3,6,8]){
 const r=g(`level=2;buildRoute();{const s=springs[1];resetTest(${hero},s.x+s.w*.5,s.y);enemy.seen=true;enemy.shield=100;keys.ArrowRight=true;let landed=false;for(let i=0;i<220;i++){tick(1/120);if(p.ground&&p.y===arenaFloor){landed=true;break}}({landed,x:p.x,y:p.y})}`)
 assert(r.landed,'boss spring '+hero+' '+JSON.stringify(r))
}
g(`enemy.seen=true;enemy.shield=0;enemy.v=0;p.x=enemy.x;p.y=arenaFloor-41;p.vy=200;p.vx=0;p.ground=false;keys={};tick(1/120)`)
assert(g('enemy.hp===3'))
console.log('spring, wall climb, elevated boss entry and stomp OK')
assert(g('courseLevels===4&&coursePrizes===8&&rival===0'))
for(let stage=1;stage<=4;stage++){
 g(`level=${stage};buildRoute();resetTest(1,25,floor);buildRoute();draw()`)
 assert(g('prizes.length===2&&flags.length>=2&&blocks.some(block=>block[0]===arena)'),`Stage ${stage} route and collectibles`)
 if(stage===3)assert(g('traps.length===4&&mobs.length===2&&guardTitle().includes("sérénité")'))
 if(stage===4)assert(g('springs.length===2&&guardTitle()==="Emmanuel Macron"'))
 g('p.x=arena+10;p.y=arenaEntry;p.vy=0;p.ground=true;tick(1/120)')
 const hp=[0,3,4,4,5][stage]
 assert(g('enemy.seen&&enemy.hp==='+hp+'&&level==='+stage))
 g('active=true;enemy.timer=1;updateCourseBoss(enemy,1/120)')
 if(stage===1)assert(g('enemy.y<arenaFloor&&enemy.v!==0'))
 if(stage===2)assert(g('enemy.v===0&&enemy.y===arenaFloor'))
 if(stage===3)assert(g('enemy.v<0'))
 g('enemy.timer=0;updateCourseBoss(enemy,1/120);draw()')
 if(stage===4)assert(g('enemy.dash>0'))
 else assert(g('shots.some(s=>s.guard===level)'))
 for(let hit=0;hit<hp;hit++){
  g('shots=[];enemy.last=null;enemy.dash=0;enemy.shield=0;enemy.timer=3;p.x=enemy.x;p.y=enemy.y-enemy.height-1;p.vy=200;p.vx=0;p.ground=false;tick(1/120)')
  assert.equal(g('enemy.hp'),hp-hit-1)
  if(stage===4&&(hit===1||hit===3))assert.equal(g('enemy.last.pattern'),hit===1?0:1)
 }
 if(stage<4){
  g('enemy.hit=0;tick(1/120)')
  assert.equal(g('level'),stage+1)
 }else g('enemy.hit=0;tick(1/120);if(active)throw Error("Four-stage run did not finish")')
}
console.log('Four routes, distinct guard movement, LBD projectile and Macron’s two special attacks OK')
const {run:f}=context(true)
for(const [w,h] of [[1954,540],[844,390],[1024,768],[667,375],[0,0]])assert.equal(f(`arenaWidth(${w},${h})`),h?Math.max(480,Math.round(232*w/h)):480)
f('solo=false;selection.splice(0,2,12,2);startRound(true,true);phase="pause";')
console.log('super widths',f('superWidths'))
assert.equal(new Set(f('superWidths')).size,14)
assert.strictEqual(f("difficulty"),0)
for(const value of [1,2,0]) assert.strictEqual(f(`$("level").value=${value};$("level").onchange();difficulty`),value)
function combat(a,b,expr){return f(`selection.splice(0,2,${a},${b});startRound(true,false);intro=0;phase="pause";fighters[0].x=190;fighters[1].x=245;fighters[0].f=1;fighters[1].f=-1;decision=99;${expr}`)}
// A matching hit earns exactly one prop. A Super never earns a passive bonus.
const setups=[
 'a.chain="0";a.lastHit=0;o.n=1','b.x=a.x+40;o.n=1','a.hp=80',
 'b.x=a.x+80;o.n=1','a.y-=30','b.move={sent:false}',
 'b.y-=20;b.vy=-120','a.hits=2;a.lastHit=0','b.guard=true;o.n=1',
 'o.n=1;a.chain="1";a.lastHit=0','a.chain="0";a.lastHit=0',
 'a.blockedAt=0','o.type="grab";o.n=1;a.chain="00"','b.x=a.x+60'
]
for(const [id,setup] of setups.entries()){
 const ok=combat(id,id?0:1,`(()=>{
  const [a,b]=fighters,o={n:0,owner:a,damage:10}
  if(traitDamage(a,b,o)!==0)return false
  ${setup}
  if(traitDamage(a,b,{...o,n:2})!==0)return false
  hit(o,b)
  const props=bursts.filter(fx=>fx.kind==='prop')
  if(props.length!==1||props[0].bonus!==debateTraits[a.id][2])return false
  for(const t of [0,.25,.5]){props[0].age=t;drawBursts(true)}
  return true
 })()`)
 assert(ok,'trait '+id)
}
assert(f(`scripts.every((lines,i)=>lines.length===6&&scripts.every((_,j)=>
 [true,false].every(end=>storyLines(i,j,end).every(([side,pair])=>pair?.length===2&&pair.every(x=>typeof x==='string'&&x.length)))))`))
assert(f(`Object.values(duelReplies).every(pair=>pair.length===2&&pair.every(line=>line.length===2&&line.every(s=>s.length<=36)))`))
console.log('All 14 traits, prop frames and bilingual dialogue pairs OK')
combat(0,2,'fighters[1].guard=true;hit({owner:fighters[0],damage:12,n:0},fighters[1]);paint()')
assert(f('bursts.length===1 && bursts[0].kind==="guard" && sparks.length===0'))
combat(0,2,'fighters[0].chain="00";fighters[0].lastHit=0;hit({owner:fighters[0],damage:12,n:1},fighters[1]);paint()')
assert(f('bursts.some(fx=>fx.kind==="launch") && fighters[1].vy<0'))
console.log('Riner confusion',combat(12,2,`fighters[0].charge=5;queue[0]={attack:2};for(let j=0;j<50;j++)step(1/120);({confused:fighters[1].confused,hp:fighters[1].hp})`))
assert(f('fighters[1].confused>1.8'))
console.log('Villepin immunity',combat(6,2,`fighters[0].charge=5;queue[0]={attack:2};for(let j=0;j<40;j++)step(1/120);const x=fighters[0].x;held.KeyD=true;for(let j=0;j<20;j++)step(1/120);({immune:fighters[0].immune,moved:fighters[0].x-x})`))
assert(f('fighters[0].immune>2'))
console.log('Mélenchon fall',combat(8,2,`fighters[0].charge=5;queue[0]={attack:2};for(let j=0;j<50;j++)step(1/120);({fall:fighters[1].fall,hp:fighters[1].hp})`))
assert(f('fighters[1].fall>0'))
console.log('Riner Ippon',combat(12,2,`fighters[0].chain="00";fighters[0].lastHit=0;queue[0]={attack:1};for(let j=0;j<35;j++)step(1/120);({toss:fighters[1].toss,hp:fighters[1].hp,finish:fighters[0].finish})`))
assert(f('fighters[1].toss && fighters[0].finish==="Ippon"'))
// Riner's arms are physically anchored at the shoulders, and strikes are
// drawn/collide at chest height rather than the waist.
for(const kind of ['quick','heavy','throw','talk','guard']){
 const arms=f(`judokaArms({kind:'${kind}',reach:1})`)
 assert(arms.every(a=>a.shoulder[1]===-21&&a.hand[1]<=-15))
 if(['quick','heavy','throw'].includes(kind))assert(arms[1].hand[0]>=20)
}
for(const n of [0,1]){
 const strike=combat(12,2,`{const a=fighters[0],m={n:${n},reach:kits[12][${n}][2],damage:8};release(a,m);const o=objects.at(-1);({y:o.y,height:o.h,kind:rinerPose({...a,move:{n:${n},t:.2,wind:.2,sent:true}},fighters[1]).kind})}`)
 assert(strike.y<=193-40&&strike.kind===(n?'heavy':'quick'))
}
console.log('Hollande KO',combat(2,12,`fighters[1].hp=5;queue[0]={attack:0};for(let j=0;j<30;j++)step(1/120);paint();({hp:fighters[1].hp,knockout,winner:koScene.winner,blood:koScene.blood.length,hit:koScene.impacts[0]})`))
assert(f('koScene?.winner===0 && knockout>3 && koScene.finale!=null && koScene.impacts[0].n===0'))
assert(f(`(()=>{
 const draws=Array.from({length:60},nextFinale)
 for(let i=1;i<draws.length;i++)if(draws[i]===draws[i-1])return false
 const count=studioFinales.length
 for(let i=count-1;i+count<=draws.length;i+=count)if(new Set(draws.slice(i,i+count)).size!==count)return false
 for(let id=0;id<studioFinales.length;id++){
  for(const age of [0,.4,1.2,1.4,2])drawArenaFinale({...koScene,finale:id,age})
 }
 for(const winner of [0,1])for(const age of [4.86,5.4,6.4])pantheonScene({...koScene,winner,age},true)
 if(koScene.anchor!==koScene.impacts[0].x)return false
 const original=koScene,renderWorld=world,renderHud=drawFightHud
 let frames=0,huds=0
 world=(...args)=>{frames++;renderWorld(...args)}
 drawFightHud=(...args)=>{huds++;renderHud(...args)}
 for(const anchor of [28,452])for(let finale=0;finale<studioFinales.length;finale++){
  koScene={...original,anchor,finale,age:1.35}
  paint()
 }
 koScene=original;world=renderWorld;drawFightHud=renderHud
 if(frames!==studioFinales.length*2||huds!==frames)return false
 const before=fighters.map(a=>a.hp).join()
 const chosen=koScene.finale
 for(let i=0;i<265;i++)step(1/120)
 paint()
 return before===fighters.map(a=>a.hp).join()&&koScene.age>studioDuration&&koScene.finale===chosen&&knockout>2
})()`))
// Fatality tracks actual fatal attacks, including the Ippon grab and a super.
console.log('Riner fatal Ippon',combat(12,2,`fighters[1].hp=5;fighters[0].chain="00";fighters[0].lastHit=0;queue[0]={attack:1};for(let j=0;j<35;j++)step(1/120);paint();({winner:koScene?.winner,type:koScene?.impacts[0].type,path:fighters[1].koPath})`))
assert(f('koScene?.impacts[0].type==="grab" && fighters[1].koPath.arc===79'))
console.log('Sarkozy fatal super',combat(3,2,`fighters[1].hp=5;fighters[0].charge=5;queue[0]={attack:2};for(let j=0;j<90;j++)step(1/120);paint();({winner:koScene?.winner,attack:koScene?.impacts[0].n})`))
assert(f('koScene?.winner===0 && koScene.impacts[0].n===2'))
// Right-side wins use their real impact direction; held inputs do not
// damage either fighter during the scripted finishing sequence.
combat(2,12,`fighters[0].hp=5;queue[1]={attack:0};for(let j=0;j<40;j++)step(1/120)`)
assert(f('koScene?.winner===1 && koScene.impacts[0].dir===-1 && fighters[0].koPath.to<fighters[0].koPath.from'))
// Practice never triggers fatalities, and its fighters recover health.
f(`startRound(true,true);intro=0;fighters[0].x=190;fighters[1].x=245;fighters[1].hp=1;queue[0]={attack:0};for(let j=0;j<45;j++)step(1/120)`)
assert(f('!koScene && fighters[1].hp>0'))
console.log('all combat tests OK')

f("seriesStart('cup')")
assert.equal(f('new Set(series.field).size'),8)
for(const size of [4,2,1]){
 f('fighters[1].hp=0;finishRound()')
 assert.equal(f('series.field.length'),size)
 if(size>1)f("$('next').onclick()")
}
assert(f('series.finished&&series.streak===3'))
f("seriesStart('survival');fighters[0].hp=41;fighters[1].hp=0;finishRound();$('next').onclick()")
assert(f('fighters[0].hp===56&&series.streak===1'))
f('fighters[0].hp=0;finishRound()')
assert(f('series.finished&&series.streak===1'))
console.log('Tournament advancement, survival recovery and elimination OK')
// Both languages use the same fresh URLs while retaining parameters.
const library=fs.readFileSync('arcade/library.js','utf8'),race=fs.readFileSync('race.js','utf8')
assert(library.includes('fight.html?controls=dock1')&&library.includes("launch+'&lang='+L('fr','en')"))
assert(library.includes('../index.html?game=panique&controls=jump1&v=79'))
assert(library.includes('../index.html?game=panique&campaign=1&v=79'))
assert(library.includes('play.html?game=course&controls=jump1&v=74'))
assert(race.includes("game=course&controls=hold&v=74")&&race.includes("'#final='+ids.join(',')"))
assert(library.includes('ballot.html?game=sweep&v=62')&&library.includes('ballot.html?game=trivia&v=80'))
assert(library.includes('career.html?v=79'))
assert(fs.readFileSync('arcade/index.html','utf8').includes('library.js?v=80'))
console.log('French and English release links OK')

const {readNovel}=require('../arcade/novel-story.js')
const {novelCast}=require('../arcade/novel-cast.js')
const {novelMediaEffect,novelMediaFormat}=require('../arcade/novel-media.js')
const {novelDates}=require('../arcade/novel-road.js')
const {novelPolls,novelBreakdown,novelIndependent}=require('../arcade/novel-election.js')
const allNovelEndings=new Set()
assert.deepEqual(Object.keys(novelCast).map(Number),[0,1,2,3,4,5,6,7,9,10,11,13,14,18,19,20,21,25])
for(const [key,profile] of Object.entries(novelCast)){
 const read=path=>readNovel(path,profile,Number(key))
 const novelEndings=new Set()
 for(const [route,metric,direction,cabinet] of [
  ['minister','trust',1,'industry'],['minister','trust',1,'parliament'],['minister','trust',-1,'industry'],
  ['president','base',1],['president','base',-1],['president','base',0],['minister','trust',0,'industry']
 ]){
  const path=[]
  let lastDate=0
  for(;;){
   const state=read(path),{id,scene}=state
   const [month,day]=scene.date??novelDates[id],date=100*month+day
   assert(date>=lastDate,'Campaign dates must run forward')
   const rows=novelPolls(state.campaign,state.route,false,state.nomination)
   assert.equal(rows.length,state.route==='president'?28:27)
   assert(Math.abs(rows.reduce((sum,row)=>sum+row.score,0)-100)<1e-8)
   assert(rows.every((row,i)=>row.score>=0&&(!i||row.score<=rows[i-1].score)))
   assert.equal(new Set(rows.map(row=>row.id)).size,rows.length)
   const current=state.route==='president'?novelIndependent:Number(key)
   const ticket=state.campaign[state.route==='president'?'personal':'team']
   assert.equal(ticket.pollTenths,Math.round(10*rows.find(row=>row.id===current).score))
   if(state.nomination===false)assert.equal(ticket.pollTenths,0)
   lastDate=date
   if(!scene.next&&!scene.choices){
    assert.equal(state.route,route)
    assert(Number.isFinite(state.marchSupport))
    const runner=route==='president'?state.campaign.personal:state.campaign.team
    assert.equal(state.nomination,runner.endorsements>=500)
    assert(path.length>=30&&path.length<=49,'Full campaign length')
    if(state.campaign.runoff){
     assert.equal(state.campaign.runoff.finalists.length,2)
     const winners=['industry','parliament','president','adviser']
     if(winners.includes(id))assert(state.campaign.runoff.qualified&&rows[0].id===current)
     if(id==='firstRoundLost')assert.equal(state.campaign.runoff.qualified,false)
    }
    novelEndings.add(id);allNovelEndings.add(id)
    const breakdown=novelBreakdown(state.campaign,rows)
    for(let f=0;f<6;f++)assert(Math.abs(breakdown.reduce((sum,row)=>sum+row.factions[f],0)-100)<1e-7)
    for(let g=0;g<4;g++)assert(Math.abs(breakdown.reduce((sum,row)=>sum+row.demographics[g],0)-100)<1e-7)
    assert.deepEqual(read(path),state,'Replay must be deterministic')
    break
   }
   if(id==='decision'){
    assert.equal(date,301)
    path.push(route)
    const next=read(path)
    assert.equal(next.campaign.personal.endorsements,state.campaign.personal.endorsements)
    assert.equal(next.campaign.personal.strength,state.campaign.personal.strength)
    assert.equal(next.campaign.team.strength,state.campaign.team.strength)
    assert.equal(next.marchSupport,state.base)
   }else if(id==='portfolio')path.push(cabinet)
   else if(id==='portfolioReserved')path.push('parliament')
   else if(scene.next)path.push('continue')
   else{
    // Compare both parts of an interview when selecting a media invitation.
    const outcomes=scene.choices.flatMap(choice=>{
     const first=[...path,choice.id]
     const next=read(first)
     return choice.outletPick?next.scene.choices.map(answer=>[...first,answer.id]):[first]
    })
    function rank(result){
     if(direction)return direction*result[metric]
     if(route==='minister')return -Math.abs(result.trust-(result.goals.trust-2)*(result.history.length/38))
     const {endorsements}=result.campaign.personal
     return endorsements>=500?2000-result.base:endorsements-7*result.base
    }
    outcomes.sort((a,b)=>rank(read(b))-rank(read(a)))
    path.push(...outcomes[0].slice(path.length))
   }
  }
 }
 assert(novelEndings.has('industry')&&novelEndings.has('parliament'),'Skilled team route must remain winnable for '+key)
 assert(novelEndings.has('president'),'Skilled independent route must remain winnable for '+key)
 assert(novelEndings.has('backbench')||novelEndings.has('unqualified')||novelEndings.has('firstRoundLost'),'Poor independent route must lose')
}
assert.equal(readNovel(['unknown'],novelCast[0]),null)
assert.equal(novelMediaEffect('apart','workers').reaction,1)
assert.equal(novelMediaEffect('noces','workers').reaction,-1)
assert.equal(novelMediaFormat('noces'),'newspaper')
assert.equal(novelMediaFormat('deux'),'tv')
for(const ending of ['industry','parliament','president','backbench','unqualified','teamLost','firstRoundLost'])assert(allNovelEndings.has(ending),ending)
console.log('Every playable candidate can win either route; loss branches and poll invariants OK')
