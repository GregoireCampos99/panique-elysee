// Run the same CPU policy on both sides with separate decision timers.
const fs=require('node:fs')
const harness=fs.readFileSync('tests/arcade-smoke.cjs','utf8').split('const {run:g}')[0]
const {run}=new Function('require','__dirname',harness+';return context(true)')(require,__dirname)
run(`
let seed52=12345
Math.random=()=>((seed52=Math.imul(seed52,1664525)+1013904223>>>0)/4294967296)
solo=false;difficulty=1
input=(a,b,dt)=>{
 decision=(a.timer||0)-dt;ai=a.bot||{}
 if(decision<=0&&!(ai.reset&&a.move&&!a.move.connected))ai=plan(a,b)
 a.bot=ai;a.timer=decision
 const cmd={...ai};delete ai.attack;delete ai.jump;return cmd
}
paint=()=>{};finishRound=()=>{}
let wins52=names.map(()=>0)
for(let k=0;k<${Number(process.argv[2]||2)};k++)for(const i of rosterIds)for(const j of rosterIds){
 if(i===j)continue
 selection.splice(0,2,i,j);startRound(true);intro=0
 while(!knockout&&time>0)step(1/60)
 const diff=fighters[0].hp-fighters[1].hp
 wins52[i]+=diff>0?1:diff===0?.5:0
 wins52[j]+=diff<0?1:diff===0?.5:0
}
for(const i of rosterIds)console.log(names[i],(100*wins52[i]/(2*(rosterIds.length-1)*${Number(process.argv[2]||2)})).toFixed(1))
`)
