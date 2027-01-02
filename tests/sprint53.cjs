const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const daily=require('../arcade/daily'),{startRace,campaignVisit,sum}=require('../election')
const {weights}=require('../engine')
const games=new Set()
for(let i=0;i<366;i++){
 const date=new Date(Date.UTC(2026,0,1+i)).toISOString().slice(0,10),draw=daily(date)
 assert.deepEqual(draw,daily(date));games.add(draw.game)
 assert.notEqual(...draw.course);assert.notEqual(...draw.fight)
 assert(require('../arcade/novel-cast').novelCast[draw.candidate])
}
assert.equal(games.size,4)
assert.equal(daily('2026-02-30'),null)
const s=startRace(0),original=JSON.stringify(s)
for(let i=0;i<18;i++)for(let action=0;action<5;action++){
 const next=campaignVisit(s,i,action)
 assert(next.budget<5)
 assert.throws(()=>campaignVisit(next,i,0))
 weights.forEach((w,f)=>assert(Math.abs(sum(next.votes.map(row=>row[f]))-w)<1e-7))
}
assert.equal(original,JSON.stringify(s))
assert.notDeepEqual(campaignVisit(s,0,1).votes,campaignVisit(s,1,1).votes)
assert.throws(()=>campaignVisit({...s,budget:0},0,1))
const select={value:'-1'},note={}
const buttons=[1,18].map(count=>({dataset:{count}}))
const areas=Array.from({length:18},()=>({
 attributes:{},style:{setProperty(){}},title:{},label:{},
 setAttribute(key,value){this.attributes[key]=value},
 querySelector(q){return q==='title'?this.title:this.label}
}))
const root={querySelector:q=>({select,p:note})[q],querySelectorAll:q=>q==='[data-count]'?buttons:areas}
const ctx={weights,L:(a,b)=>b}
vm.runInNewContext(fs.readFileSync('france-map.js','utf8'),ctx)
vm.runInNewContext(fs.readFileSync('regions.js','utf8'),ctx)
const labels=require('../engine').names,colors=labels.map(()=>'#456789')
const shares=ctx.mapShares(s.votes)
ctx.geographicElectionMap(root,shares,labels,colors,shares,true)
assert.equal(root.innerHTML.match(/data-map-region=/g).length,18)
assert.equal(root.innerHTML.match(/class="map-inset"/g).length,5)
const counted=()=>areas.filter(area=>area.attributes['aria-disabled']==='false').length
assert.equal(counted(),0)
buttons[0].onclick();assert.equal(counted(),1)
buttons[1].onclick();assert.equal(counted(),18)
areas[0].onkeydown({key:'Enter',preventDefault(){}})
assert.equal(areas[0].attributes['aria-pressed'],'true')
assert(note.textContent.includes('Margin change 0 pt'))
select.value='0';select.onchange();assert(note.textContent.includes('Macron'))
console.log('Daily draws, campaign budgets, regional accounting and map reveal passed')
for(let offset=0;offset<4;offset++){
 const date=new Date(Date.UTC(2026,11,25+offset)).toISOString().slice(0,10)
 const game=daily(date).game,window={},nodes=[],host={append:b=>nodes.push(b),querySelector:()=>null}
 let copied
 const sandbox={window,location:{search:'?daily='+date,hash:''},URL,URLSearchParams,L:(fr,en)=>en,arcadeProgress:{set(){}},
  navigator:{clipboard:{writeText:text=>copied=text}},
  document:{body:{prepend(){}},currentScript:{dataset:{game},src:'https://example.org/repo/arcade/daily.js?v=53'},
  createElement:()=>({style:{},append(...children){this.children=(this.children||[]).concat(children)}})}}
 vm.runInNewContext(fs.readFileSync('arcade/daily.js','utf8'),sandbox)
 const run=window.arcadeDaily,first=run.random()
 run.reset();assert.equal(first,run.random())
 run.result(host,true,'123')
 nodes[0].children[1].onclick({stopPropagation(){}})
 const url=new URL(copied.split('\n').pop())
 assert.equal(url.searchParams.get('daily'),date)
 assert.equal(url.searchParams.get('v'),game===0?'79':game===1?'74':'61')
 assert.equal(url.pathname,'/repo/'+['index.html','arcade/play.html','arcade/fight.html','arcade/novel.html'][game])
}
console.log('All four result copy actions and seeded replays OK')
