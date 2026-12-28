'use strict'
const nominationMinimum=500
const novelElectionData=typeof module==='undefined'?{opening,weights,profiles}:require('../engine.js')
const novelTotal=items=>items.reduce((a,b)=>a+b,0)
const novelClamp=(x,min,max)=>Math.max(min,Math.min(max,x))
const novelIndependent=novelElectionData.opening.length

function startNovelElection(candidate){
 // A broader fictional field than Game 1: even returning and minor candidates have a foothold.
 const strengths=novelElectionData.opening.map(n=>.58*n+42/novelIndependent)
 return {
  candidate,strengths,turn:0,
  team:{endorsements:190+Math.round(2*novelElectionData.opening[candidate]),strength:strengths[candidate],pollTenths:0},
  personal:{endorsements:45,strength:1.5,pollTenths:0},
  ratings:novelElectionData.profiles.map(row=>row.map(pair=>pair.slice())).concat([Array.from({length:6},()=>[35,35])])
 }
}

function novelPolls(campaign,route,projection=false,nomination=null){
 if(campaign.runoff&&!projection){
  const {firstRound,finalists,runner,qualified,quality,target}=campaign.runoff
  if(!qualified)return firstRound
  const opponent=finalists.find(id=>id!==runner)
  const first=id=>firstRound.find(r=>r.id===id).score
  // The first round provides a head start; the campaign's reputation and
  // personal network determine how well it attracts the remaining votes.
  const strength=route==='president'?campaign.personal.strength:campaign.team.strength
  const share=novelClamp(50+.23*(first(runner)-first(opponent))+.85*(quality-target)+.25*(strength-campaign.runoff.strength)-3,5,95)
  return firstRound.map(row=>({id:row.id,score:row.id===runner?share:row.id===opponent?100-share:0,firstRound:row.score}))
   .sort((a,b)=>b.score-a.score||b.firstRound-a.firstRound||a.id-b.id)
 }
 const strengths=campaign.strengths.slice()
 strengths[campaign.candidate]=campaign.team.strength
 if(route==='president'||projection)strengths.push(campaign.personal.strength)
 if(nomination===false)strengths[route==='president'?novelIndependent:campaign.candidate]=0
 const total=novelTotal(strengths)
 return strengths.map((strength,id)=>({id,score:100*strength/total})).sort((a,b)=>b.score-a.score||a.id-b.id)
}

function syncNovelPolls(campaign,route,nomination=null){
 const active=novelPolls(campaign,route,false,nomination)
 campaign.team.pollTenths=Math.round(10*active.find(row=>row.id===campaign.candidate).score)
 const personal=route==='president'?active.find(row=>row.id===novelIndependent):novelPolls(campaign,'president',true,null).find(row=>row.id===novelIndependent)
 campaign.personal.pollTenths=Math.round(10*personal.score)
}

function startNovelRunoff(campaign,route,quality,target){
 const firstRound=novelPolls(campaign,route)
 const finalists=firstRound.slice(0,2).map(row=>row.id)
 const runner=route==='president'?novelIndependent:campaign.candidate
 campaign.runoff={firstRound,ratings:campaign.ratings.map(row=>row.map(pair=>pair.slice())),finalists,runner,qualified:finalists.includes(runner),quality,target,strength:route==='president'?campaign.personal.strength:campaign.team.strength}
 syncNovelPolls(campaign,route,true)
}
function updateNovelRunoff(campaign,route,quality){
 if(!campaign.runoff)return
 campaign.runoff.quality=quality
 syncNovelPolls(campaign,route,true)
}

function updateNovelElection(campaign,entry,route,nomination){
 const approach=entry.choice.approach
 if(!approach&&entry.choice.id!=='duck')return
 const {trustChange,baseChange,coverage}=entry
 const factionChanges=entry.factionChanges??[0,0,0,0,0,0]
 const reach=factionChanges.reduce((sum,change,i)=>sum+change*novelElectionData.weights[i],0)/100
 const reception=coverage?.reaction??0
 const local=approach==='local',workers=approach==='workers'
 campaign.turn++
 // Small, deterministic rival movements keep replays and autosaves identical.
 campaign.strengths=campaign.strengths.map((strength,id)=>Math.max(.3,strength*(1+.018*Math.sin(campaign.turn*1.4+id*2.1))))
 if(route!=='president'){
  if(nomination===null)campaign.team.endorsements+=Math.max(0,6+7*trustChange+4*baseChange+19*local+5*reception)
  const gains=.72*trustChange+.38*baseChange+.55*reach
  campaign.team.strength=Math.max(.3,campaign.team.strength+gains/(gains>0?1+campaign.team.strength/160:1)-1.05)
 }
 if(route!=='minister'){
  if(nomination===null)campaign.personal.endorsements+=Math.max(0,5+10*baseChange+16*local+9*workers)
  const gains=.94*baseChange+.70*reach
  campaign.personal.strength=Math.max(.2,campaign.personal.strength+gains/(gains>0?1+campaign.personal.strength/160:1)-.85)
 }
 const ids=route==='president'?[novelIndependent]:route==='minister'?[campaign.candidate]:[campaign.candidate,novelIndependent]
 for(const id of ids)campaign.ratings[id].forEach((pair,f)=>{
  pair[0]=novelClamp(pair[0]+factionChanges[f],0,100)
  pair[1]=novelClamp(pair[1]-.5*factionChanges[f],0,100)
 })
 syncNovelPolls(campaign,route,nomination)
}

function novelBreakdown(campaign,rows){
 // Fit the same national totals and six electorate weights used in Game 1.
 const grid=rows.map(({id,score})=>campaign.ratings[id].map(([a,h])=>score?((a+15)*(110-h))**1.5:0))
 for(let k=0;k<60;k++){
  grid.forEach((row,i)=>{const total=novelTotal(row);if(total)row.forEach((v,f)=>row[f]=v*rows[i].score/total)})
  novelElectionData.weights.forEach((weight,f)=>{
   const total=novelTotal(grid.map(r=>r[f]))
   grid.forEach(row=>row[f]*=weight/total)
  })
 }
 const women=[.47,.56,.54,.51,.49,.46],young=[.44,.61,.42,.39,.29,.38]
 const groups=[women,women.map(n=>1-n),young,young.map(n=>1-n)]
 return rows.map((row,i)=>({...row,ratings:campaign.ratings[row.id],
  factions:grid[i].map((v,f)=>100*v/novelElectionData.weights[f]),
  demographics:groups.map(g=>100*novelTotal(grid[i].map((v,f)=>v*g[f]))/novelTotal(novelElectionData.weights.map((v,f)=>v*g[f])))
 }))
}

if(typeof module!=='undefined')module.exports={nominationMinimum,novelIndependent,startNovelElection,updateNovelElection,syncNovelPolls,novelPolls,novelBreakdown,startNovelRunoff,updateNovelRunoff}
