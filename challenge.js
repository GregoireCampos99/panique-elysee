'use strict'
// A challenge repeats the draw, including the spotlight, AI timing and smear roll.
function campaignRandom(seed){
 return ()=>{
  let n=seed=(seed+0x6d2b79f5)>>>0
  n=Math.imul(n^(n>>>15),n|1)
  n^=n+Math.imul(n^(n>>>7),n|61)
  return ((n^(n>>>14))>>>0)/4294967296
 }
}
function scoreSheet(s,r,seed,expert){
 const id=s.player,k=s.finalists.indexOf(id),stats=campaignStats(s)
 const units=n=>Math.round(n*100)
 return {id,expert,seed,deck:s.deck,rank:stats.rank,first:units(sum(s.votes[id])),
  final:k<0?0:units(r.shares[k]),winner:r.winner??names.length,
  coalition:r.byFaction.reduce((mask,pair,f)=>r.winner!==null&&pair[s.finalists.indexOf(r.winner)]>pair[1-s.finalists.indexOf(r.winner)]?mask|(1<<f):mask,0),
  groups:stats.groups.map(g=>[g.mask,units(g.value)])}
}
// Versioned, numeric URL fragment. No player-provided text or answer history.
function scoreHash(x){
 return (x.deck===1?'#r1-':'#r2-')+[x.seed,x.id,+x.expert,x.rank,x.first,x.final,x.winner,x.coalition,...x.groups.flat()].map(n=>n.toString(36)).join('-')
}
function readScore(hash){
 if(!/^#r[12]-[a-z0-9]{1,7}(-[a-z0-9]{1,3}){13}$/.test(hash))return null
 const [seed,id,mode,rank,first,final,winner,coalition,...groups]=hash.slice(4).split('-').map(n=>parseInt(n,36))
 if(seed>0xffffffff||id>=names.length||mode>1||rank<1||rank>names.length||first>10000||final>10000||winner>names.length||coalition>63)return null
 if(rank>2?(final!==0||winner===id):(final>5000&&winner!==id||final<5000&&(winner===id||winner===names.length)))return null
 if(groups.some((v,i)=>i%2?v>10000:v===0||v>(i===0?63:3)))return null
 return {seed,id,deck:Number(hash[2]),expert:!!mode,rank,first,final,winner,coalition,groups:[[groups[0],groups[1]],[groups[2],groups[3]],[groups[4],groups[5]]]}
}
function groupNames(mask,labels){
 return labels.filter((_,i)=>mask&(1<<i)).join(' / ')
}
function scoreLabels(x){
 const pools=[textFactions(),textGroups().slice(0,2),textGroups().slice(2)]
 return x.groups.map(([mask,value],i)=>({name:groupNames(mask,pools[i]),value:value/100}))
}
function scoreStatus(x){
 return x.rank>2?L('Élimination','Eliminated'):x.winner===names.length?L('Égalité','Tie'):x.winner===x.id?L('Victoire','Winner'):L('Finaliste','Runner-up')
}
function shareMessage(x,url,log){
 const points=[opening[x.id],...log.slice(0,8).map(t=>t.after)]
 const low=Math.min(...points),range=Math.max(...points)-low||1
 const trend=points.map(v=>'▁▂▃▄▅▆▇█'[Math.round(7*(v-low)/range)]).join('')
 const first=L('1er tour','Round 1')+' · #'+x.rank+'/'+names.length+' · '+pct(x.first/100)
 return [
  L('🇫🇷 Panique à l’Élysée !','🇫🇷 Panic at the Élysée!')+' · '+(x.expert?'★ Expert':L('Classique','Standard')),
  (x.winner===x.id?'🏆 ':'')+names[x.id]+' · '+scoreStatus(x)+(x.rank<=2?' '+pct(x.final/100):''),
  first+'  '+trend,
  '❤️ '+scoreLabels(x).map(g=>g.name).join(' · '),
  '',
  L('Pouvez-vous faire mieux ?','Can you beat my score?'),
  url+scoreHash(x)
 ].join('\n')
}
function compareScore(x,target){
 const tier=t=>t.rank>2?0:t.winner===t.id?3:t.winner===names.length?2:1
 return tier(x)-tier(target)||(x.rank<=2?x.final-target.final:x.first-target.first)
}
