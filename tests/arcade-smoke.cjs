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
  for(const name of ['nightmare.js','fight-story.js','fight-combos.js','fight-moves.js','fight-fx.js','fight-launchers.js','fight-hud.js'])load(name)
  load('fight.js',s=>s.split('const gestures=touchControls')[0])
 }else{
  load('course-prizes.js');load('lieutenants.js');load('game.js',s=>s.split('const gestures=!simulation')[0])
 }
 return {ctx,run,paint}
}
const {run:g}=context(false)
console.log('course',g(`use(stage,W,H);p={x:25,y:179,dir:1,hp:3,extra:1,fuel:0,ground:true,grace:.1,buffer:0,shield:0,vx:0,vy:0};clock=cam=0;checkpoint=25;checkpointY=floor;points=0;shots=[];particles=[];buildRoute();enemy=makeLevelBoss();draw();({floor,arenaFloor,platforms:blocks.length,heights:[...new Set(blocks.map(b=>b[1]))],prizes:prizes.length,traps:traps.length,flags})`))
assert(g('arenaFloor<floor && prizes.length===2 && blocks.length>=13'))
assert(g('traps.every(t=>blocks.some(([x,y,w])=>t.y===y&&t.x>x&&t.x+t.width<=x+w))'))
g('active=true;p.x=arena+10;p.y=arenaFloor;p.ground=true;p.vx=0;p.vy=0;tick(1/120)')
assert(g('enemy.seen && checkpointY===arenaFloor'))
g('level=2;buildRoute();enemy=makeLevelBoss();draw()')
assert(g('arenaFloor===70&&traps.some(t=>t.type===6)'))
// Every mandatory jump is safe for the minimum unboosted jump height and speed.
for (const stage of [1,2]){
 for(let seed=0;seed<12;seed++){
  const safe=g(`level=${stage};buildRoute();{const main=blocks.filter(b=>b[2]>=68).sort((a,b)=>a[0]-b[0]);main.slice(1).every((b,i)=>{const a=main[i],dy=a[1]-b[1],gap=b[0]-a[0]-a[2];const d=249**2-2*510*dy;return d>=0&&gap+15<123*(249+Math.sqrt(d))/510})}`)
  assert(safe,'mandatory course geometry')
 }
}
console.log('course two heights and entry OK')
const {run:f}=context(true)
f('solo=false;selection.splice(0,2,12,2);startRound(true,true);phase="pause";')
console.log('super widths',f('superWidths'))
assert.equal(new Set(f('superWidths')).size,14)
function combat(a,b,expr){return f(`selection.splice(0,2,${a},${b});startRound(true,false);intro=0;phase="pause";fighters[0].x=190;fighters[1].x=245;fighters[0].f=1;fighters[1].f=-1;decision=99;${expr}`)}
console.log('Riner confusion',combat(12,2,`fighters[0].charge=5;queue[0]={attack:2};for(let j=0;j<50;j++)step(1/120);({confused:fighters[1].confused,hp:fighters[1].hp})`))
assert(f('fighters[1].confused>1.8'))
console.log('Villepin immunity',combat(6,2,`fighters[0].charge=5;queue[0]={attack:2};for(let j=0;j<40;j++)step(1/120);const x=fighters[0].x;held.KeyD=true;for(let j=0;j<20;j++)step(1/120);({immune:fighters[0].immune,moved:fighters[0].x-x})`))
assert(f('fighters[0].immune>2'))
console.log('Mélenchon fall',combat(8,2,`fighters[0].charge=5;queue[0]={attack:2};for(let j=0;j<50;j++)step(1/120);({fall:fighters[1].fall,hp:fighters[1].hp})`))
assert(f('fighters[1].fall>0'))
console.log('Riner Ippon',combat(12,2,`fighters[0].chain="00";fighters[0].lastHit=0;queue[0]={attack:1};for(let j=0;j<35;j++)step(1/120);({toss:fighters[1].toss,hp:fighters[1].hp,finish:fighters[0].finish})`))
assert(f('fighters[1].toss && fighters[0].finish==="Ippon"'))
console.log('Hollande KO',combat(2,12,`fighters[1].hp=5;queue[0]={attack:0};for(let j=0;j<30;j++)step(1/120);paint();({hp:fighters[1].hp,knockout,winner:koScene.winner,blood:koScene.blood.length})`))
assert(f('koScene?.winner===0 && knockout>2 && koScene.blood.length===32'))
f('for(let j=0;j<180;j++)step(1/120);paint()')
console.log('all combat tests OK')

// Both languages use the same fresh URLs while retaining parameters.
const library=fs.readFileSync('arcade/library.js','utf8'),race=fs.readFileSync('race.js','utf8')
assert(library.includes("fight.html?controls=dock1")&&library.includes("v=33&lang='+L('fr','en')"))
assert(race.includes("game=course&controls=hold&v=33")&&race.includes("'#final='+ids.join(',')"))
assert(fs.readFileSync('arcade/index.html','utf8').includes('library.js?v=33'))
console.log('French and English release links OK')
