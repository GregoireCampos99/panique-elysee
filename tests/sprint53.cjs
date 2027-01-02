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
const grid={tiles:[],append(b){this.tiles.push(b)}},select={value:'-1'},note={}
const buttons=[1,18].map(count=>({dataset:{count}}))
const root={querySelector:q=>({select,'.tiles':grid,p:note})[q],querySelectorAll:()=>buttons}
const ctx={weights,document:{addEventListener(){},createElement:()=>({dataset:{},style:{},setAttribute(){}})},L:(a,b)=>b}
vm.runInNewContext(fs.readFileSync('regions.js','utf8'),ctx)
ctx.electionMap(root,ctx.mapShares(s.votes),require('../engine').names,0,null,true)
assert.equal(grid.tiles.length,18)
assert(grid.tiles.every(b=>b.disabled))
buttons[0].onclick();assert.equal(grid.tiles.filter(b=>!b.disabled).length,1)
buttons[1].onclick();assert(grid.tiles.every(b=>!b.disabled))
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
 assert.equal(url.searchParams.get('v'),game<2?'74':'61')
 assert.equal(url.pathname,'/repo/'+['index.html','arcade/play.html','arcade/fight.html','arcade/novel.html'][game])
}
console.log('All four result copy actions and seeded replays OK')
