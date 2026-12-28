// Run: node tests/novel-balance.cjs [random campaigns per candidate, default 60]
const {readNovel}=require('../arcade/novel-story.js')
const {novelCast}=require('../arcade/novel-cast.js')
const assert=require('node:assert/strict')
const count=Number(process.argv[2]??60)
assert(Number.isInteger(count)&&count>0)
let seed=42
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
function play(candidate,route,strategy){
 const read=p=>readNovel(p,novelCast[candidate],candidate)
 let path=[],state
 while(true){
  state=read(path)
  const {scene,id}=state
  if(!scene.next&&!scene.choices)return state
  if(id==='decision')path.push(route)
  else if(scene.next)path.push('continue')
  else if(strategy==='random'||strategy==='adaptive'&&rand()<.25)
   path.push(scene.choices[Math.floor(rand()*scene.choices.length)].id)
  else{
   const options=scene.choices.flatMap(c=>{
    const first=[...path,c.id],next=read(first)
    return c.outletPick?next.scene.choices.map(a=>[...first,a.id]):[first]
   })
   function rank(p){
    const s=read(p),r=s.campaign[route==='president'?'personal':'team']
    if(strategy==='loyal')return s.trust
    if(strategy==='ambitious')return s.base
    return (route==='minister'?s.trust:s.base)+r.pollTenths/80+r.endorsements/100
   }
   options.sort((a,b)=>rank(b)-rank(a));path=options[0]
  }
 }
}
for(const route of ['minister','president']){
 for(const strategy of ['random',route==='minister'?'loyal':'ambitious','adaptive']){
  let total=0,wins=0,ballot=0,runoff=0
  const perCandidate={},endings={}
  for(const key of Object.keys(novelCast)){
   let won=0
   const runs=strategy==='random'?count:strategy==='adaptive'?4:1
   for(let i=0;i<runs;i++){
    const result=play(+key,route,strategy)
    total++;ballot+=+result.nomination;runoff+=+(result.campaign.runoff?.qualified||false)
    endings[result.id]=(endings[result.id]??0)+1
    if(['industry','parliament','president'].includes(result.id)){wins++;won++}
   }
   perCandidate[key]=won+'/'+runs
  }
  console.log(JSON.stringify({route,strategy,total,wins,winRate:Math.round(wins/total*1000)/10,ballot,runoff,endings,perCandidate}))
 }
}
