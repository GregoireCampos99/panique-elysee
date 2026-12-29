const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const engine=require('../engine'),election=require('../election')
const race=fs.readFileSync('race.js','utf8')
const profile=race.slice(race.indexOf('function profile('),race.indexOf('function polls('))
for(const english of [false,true]){
 const state=election.startRace(1,()=>.41)
 let click
 const ctx=vm.createContext({...engine,...election,state,score:i=>election.sum(state.votes[i]),
  L:(fr,en)=>english?en:fr,pct:n=>n.toFixed(4),ability:()=>'',breakdown:()=>({share:()=>0}),
  textGroups:()=>engine.demographics,textFactions:()=>engine.factions,
  document:{addEventListener:(type,fn)=>{if(type==='click')click=fn}}})
 vm.runInContext(fs.readFileSync('regions.js','utf8')+'\n'+profile,ctx)
 state.ratings[1][0]=[14.884850846591434,88.307064409]
 const before=ctx.profile(1)
 assert(before.includes('class="green">15</b><b class="red">88</b>'))
 assert(!before.includes('14.88485'))
 for(const [i] of state.votes.entries()){
  const html=ctx.profile(i).split('class="geo-table"')[1]
  const scores=[...html.matchAll(/<b>([\d.]+)<\/b>/g)].map(m=>Number(m[1]))
  const expected=election.regionalVotes(state.votes).map(r=>Number((100*r.first[i]/r.total).toFixed(4))).sort((a,b)=>b-a)
  assert.deepEqual(scores,expected)
 }
 assert(!ctx.profile(1,true).includes('geo-table'))
 ctx.state=election.answer(state,0)
 assert.notEqual(ctx.profile(1),before)
 const panel={dataset:{},querySelectorAll:()=>buttons,querySelector:()=>({})}
 const buttons=['0','1','2'].map(breakdown=>({dataset:{breakdown},closest:()=>panel,setAttribute(k,v){this[k]=v}}))
 for(const button of buttons){
  click({target:{closest:()=>button}})
  assert.equal(panel.dataset.view,button.dataset.breakdown)
  assert.deepEqual(buttons.filter(b=>b['aria-pressed']==='true'),[button])
 }
}
console.log('Both languages, regional rankings, campaign changes and profile switches OK')
