'use strict'
const nominationMinimum=500
const independentPollTarget=280
const novelElectionData=typeof module==='undefined'?{opening,weights}:require('../engine.js')

function startNovelElection(candidate){
 const startingPoll=novelElectionData.opening[candidate]
 return {
  team:{endorsements:120+3*startingPoll,pollTenths:Math.max(45,startingPoll*10)},
  personal:{endorsements:35,pollTenths:25}
 }
}

function updateNovelElection(campaign,entry,route,nomination){
 const approach=entry.choice.approach
 if(!approach)return
 const {trustChange,baseChange,coverage,factionChanges}=entry
 const reach=factionChanges.reduce((sum,change,i)=>sum+change*novelElectionData.weights[i],0)/100
 const reception=coverage?.reaction??0
 const local=approach==='local',workers=approach==='workers'
 if(route!=='president'){
  if(nomination===null)campaign.team.endorsements+=Math.max(0,13+9*trustChange+6*baseChange+24*local+7*reception)
  campaign.team.pollTenths=Math.max(0,Math.min(490,campaign.team.pollTenths+Math.round(5*trustChange+3*baseChange+3*reach)))
 }
 if(route!=='minister'){
  if(nomination===null)campaign.personal.endorsements+=Math.max(0,8+13*baseChange+20*local+12*workers)
  campaign.personal.pollTenths=Math.max(0,Math.min(490,campaign.personal.pollTenths+Math.round(6*baseChange+4*reach)))
 }
}

if(typeof module!=='undefined')module.exports={nominationMinimum,independentPollTarget,startNovelElection,updateNovelElection}
