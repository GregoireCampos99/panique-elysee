'use strict'
const data=typeof module!=='undefined'?require('./engine'):{demographics,passives,names,profiles,opening,weights,abilities,events,factions}
const sum=list=>list.reduce((a,b)=>a+b,0)
const clamp=n=>Math.min(100,Math.max(0,n))
const affinity=([a,h])=>(a+15)*(110-h)
function startingVotes(){
 // Iterative proportional fitting matches both national totals and fictional faction sizes.
 const v=data.profiles.map(row=>row.map(p=>affinity(p)**1.5))
 for(let k=0;k<90;k++){
  for(const [i,row] of v.entries()){
   const factor=data.opening[i] ? data.opening[i]/sum(row) : 0
   row.forEach((x,f)=>row[f]=x*factor)
  }
  data.weights.forEach((w,f)=>{
   const factor=w/sum(v.map(r=>r[f]))
   v.forEach(row=>row[f]*=factor)
  })
 }
 return v
}
const initial=startingVotes()
function shuffle(list,random){
 const a=[...list]
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
// Four disjoint cells in each faction: younger women, older women, younger men, older men.
const groupCells=[[0,1],[2,3],[0,2],[1,3]]
const women=[.47,.56,.54,.51,.49,.46],young=[.44,.61,.42,.39,.29,.38]
const sizes=data.weights.map((w,f)=>[women[f],1-women[f]].flatMap(g=>[young[f],1-young[f]].map(y=>w*g*y)))
function efficiency(id,f,c){
 const [,target,bonus]=data.passives[id]
 const match=target<6?target===f:groupCells[target-6].includes(c)
 return match?1+bonus/100:1
}
function splitVotes(s){
 return s.cells.map(row=>groupCells.map(indices=>sum(row.map(cells=>sum(indices.map(c=>cells[c]))))))
}
function copyGrid(grid){return grid.map(row=>row.map(cell=>cell.slice()))}
function copyRace(s){
 return {...s,ratings:copyGrid(s.ratings),votes:s.votes.map(row=>row.slice()),cells:copyGrid(s.cells),
   used:s.used.slice(),endorsements:s.endorsements.slice(),log:s.log.slice()}
}
const domestic=[],foreign=new Map()
data.events.forEach((event,id)=>{
 const partner=event[5]
 if(!partner)return domestic.push(id)
 if(!foreign.has(partner))foreign.set(partner,[])
 foreign.get(partner).push(id)
})
const originalDeckSize=75
function startRace(player,random=Math.random,deck=2){
 // Old challenge links replay the original deck in the original order.
 const domesticPool=deck===1?domestic.filter(id=>id<originalDeckSize):domestic
 const foreignPools=[...foreign.values()].map(pool=>deck===1?pool.filter(id=>id<originalDeckSize):pool).filter(pool=>pool.length)

 // Reserve a fresh domestic topic for the debate. No delegation appears twice.
 const home=shuffle(domesticPool,random).slice(0,6)
 const visits=shuffle(foreignPools,random).slice(0,3).map(pool=>pool[Math.floor(random()*pool.length)])
 const schedule=shuffle([...home.slice(0,5),...visits],random).concat(home[5])
 return {player,deck,cells:initial.map(row=>row.map((mass,f)=>sizes[f].map(n=>mass*n/data.weights[f]))),phase:'first',turn:0,schedule,order:schedule.map(()=>shuffle([0,1,2],random)),ratings:copyGrid(data.profiles),votes:initial.map(row=>row.slice()),
 used:[],timing:data.names.map(()=>Math.floor(random()*8)),spotlight:schedule.map(()=>Math.floor(random()*6)),attackRoll:random(),attack:null,log:[],finalists:[],endorsements:[]}
}
function ranking(votes){
 return votes.map((row,id)=>({id,score:sum(row)})).sort((a,b)=>Math.round((b.score-a.score)*1e9)||a.id-b.id)
}
function shift(s,id,f,da,dh,scale=1){
 const p=s.ratings[id][f]
 const a=clamp(p[0]+da),h=clamp(p[1]+dh)
 const gain=(a-p[0])*(1.04-h/360)-(h-p[1])*(.40+a/500)
 p[0]=a;p[1]=h
 if(s.phase!=='first')return
 const delta=scale*gain/100
 for(let c=0;c<4;c++){
   const w=sizes[f][c],before=s.cells[id][f][c]
   if(delta>0){
     const take=Math.min(.32,delta*efficiency(id,f,c))
     s.cells.forEach((row,i)=>{if(i!==id)row[f][c]*=1-take})
     s.cells[id][f][c]+=take*(w-before)
   }else if(delta<0&&before<w){
     const lost=before*Math.min(.8,-delta*7)
     s.cells.forEach((row,i)=>{if(i!==id)row[f][c]+=lost*row[f][c]/(w-before)})
     s.cells[id][f][c]-=lost
   }
 }
 s.cells.forEach((row,i)=>s.votes[i][f]=sum(row[f]))
}
function power(s,id){
 if(s.used.includes(id))throw Error('Pouvoir épuisé')
 const [,mask,a,h]=data.abilities[id]
 for(const c of mask)shift(s,id,+c,a,h,id===s.player ? .23 + .09*Math.max(0,1-sum(s.votes[id])/5) : .07)
 s.used.push(id)
}
function change(v){
 return [v*3,v>3?4:v>0?-v:v<0?-4*v:0]
}
function countFirst(s){
 s.finalists=ranking(s.votes).slice(0,2).map(x=>x.id)
 s.phase='between'
 s.endorsements=s.ratings.map((row,id)=>{
  if(s.finalists.includes(id))return id
  // Endorse the finalist with the most appeal among the party's own core voters.
  const closeness=s.finalists.map(j=>sum(row.map((p,f)=>{
    const [a,h]=s.ratings[j][f]
    return affinity(data.profiles[id][f])**2*(a-1.2*h)
  })))
  return s.finalists[Number(closeness[1]>closeness[0])]
 })
 if(!s.finalists.includes(s.player))s.endorsements[s.player]=null
}
// The draw is fixed at campaign creation. Previews never resolve the attempt.
const attackChance=.60
function resolveAttack(s,target){
 const me=s.player
 if(s.phase!=='first'||s.attack||!Number.isInteger(target)||!s.votes[target]||target===me)throw Error('Attaque impossible')
 const success=s.attackRoll<attackChance
 const victim=success?target:me
 const before=sum(s.votes[victim])
 for(let f=0;f<6;f++){
   const rating=s.ratings[victim][f]
   rating[0]=clamp(rating[0]-6)
   rating[1]=clamp(rating[1]+5)
   for(let c=0;c<4;c++){
     const lost=s.cells[victim][f][c]*(success ? .15 : .20)
     s.cells[victim][f][c]-=lost
     const rest=success?lost/2:lost
     if(success)s.cells[me][f][c]+=lost/2
     const eligible=s.cells.filter((_,id)=>id!==victim&&(!success||id!==me))
     const pool=sum(eligible.map(row=>row[f][c]))
     eligible.forEach(row=>row[f][c]+=pool?rest*row[f][c]/pool:rest/eligible.length)
   }
   s.cells.forEach((row,id)=>s.votes[id][f]=sum(row[f]))
 }
 s.attack={target,success,turn:s.turn,lost:before-sum(s.votes[victim])}
}
function answer(state,option,use=false,attack=null){
 if(!['first','debate'].includes(state.phase)||![0,1,2].includes(option))throw Error('Réponse impossible')
 const s=copyRace(state),me=s.player,event=data.events[s.schedule[s.turn]]
 const previous=sum(s.votes[me])
 const reach=1.36-Math.min(.78,previous*.041)
 if(s.phase==='first'){
   for(const row of s.ratings)for(const p of row){
     p[0]=Math.round(p[0]*.83+40*.17)
     p[1]=Math.round(p[1]*.78+35*.22)
   }
 }
 if(use)power(s,me)
 const response=event[option+2]
 response.slice(1).forEach((v,f)=>{
   const [a,h]=change(v)
   // Once a candidate is above 14%, negative headlines get more coverage.
   const scrutiny=1+Math.min(1.2,Math.max(0,previous-14)*.10)
   const emphasis=s.phase==='debate'?(s.spotlight[s.turn]===f?4:1.5):v<0?scrutiny:1
   shift(s,me,f,a*emphasis,h*emphasis,.39*reach*(s.spotlight[s.turn]===f?1.95:.81))
 })
 const activated=[]
 if(s.phase==='first'){
  const challengers=ranking(state.votes).filter(r=>r.id!==me).slice(0,3).map(r=>r.id)
  s.ratings.forEach((row,id)=>{
   if(id===me)return
   if(s.timing[id]===s.turn){power(s,id);activated.push(id)}
   if(challengers.includes(id)){
    // The front-runners also campaign nationally. Choose the response that
    // appeals to the most voters outside the candidate's existing base.
    const utility=option=>sum(row.map(([a,h],j)=>
      (data.weights[j]-s.votes[id][j])*option[j+1]*(1+h/100)))
    const pick=event.slice(2,5).sort((a,b)=>utility(b)-utility(a))[0]
    row.forEach((_,j)=>{const [a,h]=change(pick[j+1]);shift(s,id,j,a*.55,h*.55,.27)})
    return
   }
   const f=(id*5+s.turn*7)%6
   const q=event[2+(id+s.turn)%3][f+1]
   shift(s,id,f,2+q,-1,.13)
  })
 }else{
  const other=s.finalists.find(id=>id!==me)
  event[2+(option+1)%3].slice(1).forEach((v,f)=>shift(s,other,f,...change(v).map(x=>x*(s.spotlight[s.turn]===f?4:1.5))))
 }
 if(attack!==null)resolveAttack(s,attack)
 s.log.push({event:s.schedule[s.turn],option,previous,after:sum(s.votes[me]),activated,use})
 s.turn++
 if(s.phase==='debate')s.phase='done'
 else if(s.turn===8)countFirst(s)
 return s
}
// A different faction is in the spotlight for each seeded campaign.
function handleScandal(state,action){
 if(state.phase!=='first'||![2,5].includes(state.turn)||state.incident===state.turn||!['audit','defend','dismiss'].includes(action))throw Error('Incident fermé')
 const s=copyRace(state),f=s.spotlight[s.turn],me=s.player
 const core=s.votes[me].map((v,i)=>v/data.weights[i])
 const home=core.indexOf(Math.max(...core))
 const previous=sum(s.votes[me])
 if(action==='audit'){
  shift(s,me,f,5,-4,.38)
  shift(s,me,(f+3)%6,-3,3,.3)
 }else if(action==='defend'){
  shift(s,me,home,4,-2,.35)
  shift(s,me,f,-5,5,.4)
 }else{
  for(let i=0;i<6;i++)shift(s,me,i,-1,1,.14)
 }
 s.incident=s.turn
 s.incidents=[...(s.incidents||[]),{turn:s.turn,action,change:sum(s.votes[me])-previous}]
 return s
}
function allianceOffers(s){
 if(s.phase!=='between'||!s.finalists.includes(s.player)||s.deal)return []
 return ranking(s.votes).filter(({id})=>!s.finalists.includes(id)&&s.endorsements[id]!==s.player&&sum(s.votes[id])>.01).slice(0,3).map(({id})=>{
  const appeal=s.votes[id].map((v,f)=>v/data.weights[f])
  const bloc=appeal.indexOf(Math.max(...appeal))
  return {id,bloc,cost:(bloc+3)%6}
 })
}
function negotiate(state,id){
 const offer=allianceOffers(state).find(o=>o.id===id)
 if(!offer)throw Error('Offre indisponible')
 const s=copyRace(state)
 s.endorsements[id]=s.player
 s.deal=offer
 shift(s,s.player,offer.bloc,4,-3)
 shift(s,s.player,offer.cost,-6,5)
 return s
}
function proceed(state,pick){
 if(state.phase!=='between')throw Error('Scrutin fermé')
 const s=copyRace(state)
 if(s.finalists.includes(s.player))s.phase='debate'
 else {
   if(!s.finalists.includes(pick)&&pick!==null)throw Error('Consigne invalide')
   s.endorsements[s.player]=pick
   s.phase='done'
 }
 return s
}
// The first-round matrix remains frozen. Each eliminated electorate splits by faction.
function transfer(s){
 if(s.finalists.length!==2)throw Error('Premier tour incomplet')
 const totals=[0,0,0],byFaction=data.weights.map(()=>[0,0,0])
 const byGroup=groupCells.map(()=>[0,0,0])
 const flows=s.cells.map((row,id)=>{
   const out=[0,0,0],own=s.finalists.indexOf(id)
   row.forEach((cells,f)=>cells.forEach((mass,c)=>{
    let parts
    if(own>=0)parts=own===0?[1,0,0]:[0,1,0]
    else{
     parts=s.finalists.map(j=>{
      const [a,h]=s.ratings[j][f]
      return efficiency(j,f,c)*(.45+a/120)*(1-h/100)**1.5*(s.endorsements[id]===j?1.28:1)
     })
     parts.push(.055)
    }
    const denom=sum(parts)
    parts.forEach((v,k)=>{
     const amount=mass*v/denom
     out[k]+=amount;totals[k]+=amount;byFaction[f][k]+=amount
     groupCells.forEach((indices,g)=>{if(indices.includes(c))byGroup[g][k]+=amount})
    })
   }))
   return out
 })
 const expressed=totals[0]+totals[1]
 const shares=totals.slice(0,2).map(n=>100*n/expressed)
 return {shares,flows,byFaction,byGroup,totals,winner:Math.abs(shares[0]-shares[1])<1e-9?null:s.finalists[Number(shares[1]>shares[0])]}
}
// Use first-round support within each group, including when the player is eliminated.
function campaignStats(s,labels=data){
 const me=s.player,split=splitVotes(s)
 const shares=labels.demographics.map((_,g)=>100*split[me][g]/sum(split.map(row=>row[g])))
 function best(names,values){
  const value=Math.max(...values)
  return {mask:values.reduce((mask,n,i)=>value-n<1e-9?mask|(1<<i):mask,0),name:names.filter((_,i)=>value-values[i]<1e-9).join(' / '),value}
 }
 return {
  rank:1+ranking(s.votes).findIndex(row=>row.id===me),
  swing:sum(s.votes[me])-data.opening[me],
  groups:[best(labels.factions,s.votes[me].map((n,f)=>100*n/data.weights[f])),
   best(labels.demographics.slice(0,2),shares.slice(0,2)),
   best(labels.demographics.slice(2),shares.slice(2))]
 }
}
if(typeof module!=='undefined')module.exports={handleScandal,allianceOffers,negotiate,campaignStats,attackChance,efficiency,splitVotes,startRace,ranking,answer,proceed,transfer,change,sum}
if(typeof module!=='undefined')module.exports.regionalVotes=require('./regions').regionalVotes
// Each visit mobilises the local faction mix. Conserve each faction's electorate.
function campaignVisit(state,region,action){
 const costs=[1,2,2,2,3],cost=costs[action]
 const areas=typeof module==='undefined'?regionFactors:require('./regions').regionFactors
 if(state.phase!=='first'||state.visitTurn===state.turn||!Number.isInteger(action)||!cost||
  !Number.isInteger(region)||!areas[region]||cost>(state.budget??5))throw Error('Visite impossible')
 const s=copyRace(state),me=s.player
 const mix=areas[region].fractions
 const local=sum(mix.map((v,f)=>v*data.weights[f]))
 const support=s.votes[me].map((v,f)=>v/data.weights[f])
 const core=support.indexOf(Math.max(...support))
 const average=sum(support)/6
 const before=sum(s.votes[me])
 mix.forEach((v,f)=>{
  const weight=v*100/local
  const gain=[f===core?4:0,support[f]<=average?2:0,[3,1,2,0,0,1][f],[0,2,0,1,3,1][f],1.35][action]
  if(gain)shift(s,me,f,gain*(action===4?1:weight),0,action===0?.32:.42)
 })
 s.budget=(state.budget??5)-cost;s.visitTurn=s.turn
 s.visit={region,action,gain:sum(s.votes[me])-before}
 return s
}
if(typeof module!=='undefined')module.exports.campaignVisit=campaignVisit
