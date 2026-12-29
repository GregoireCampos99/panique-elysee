const assert=require('node:assert/strict')
const {startRace,answer,handleScandal,allianceOffers,negotiate,transfer,sum}=require('../election')
const {weights}=require('../engine')
let deals=0
for(const action of ['audit','defend','dismiss']){
 let s=startRace(1,()=>.41)
 for(let i=0;i<8;i++){
  if([2,5].includes(i)){
   const prev=JSON.stringify(s),next=handleScandal(s,action)
   assert.equal(JSON.stringify(s),prev)
   assert.throws(()=>handleScandal(next,action))
   s=next
   weights.forEach((w,f)=>assert(Math.abs(sum(s.votes.map(row=>row[f]))-w)<1e-8))
  }
  s=answer(s,0)
 }
 const r=transfer(s),regions=require("../election").regionalVotes(s.votes,r)
 assert.equal(new Set(regions.map(x=>x.name)).size,18)
 const close=(x,y)=>assert(Math.abs(x-y)<1e-8)
 regions.forEach(x=>close(sum(x.final),x.total))
 s.votes.forEach((row,i)=>close(sum(regions.map(x=>x.first[i])),sum(row)))
 r.totals.forEach((v,i)=>close(sum(regions.map(x=>x.final[i])),v))
 s.player=s.finalists[0]
 for(const offer of allianceOffers(s)){
  const next=negotiate(s,offer.id)
  assert.deepEqual(next.votes,s.votes)
  assert.equal(next.endorsements[offer.id],s.player)
  assert.throws(()=>negotiate(next,offer.id))
  assert(Math.abs(sum(transfer(next).shares)-100)<1e-7)
  deals++
 }
}
assert(deals>0)
console.log('Scandal responses, fixed ballots and endorsement deals OK')
