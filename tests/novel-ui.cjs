// Renderer and interaction smoke test without a browser dependency.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
process.chdir(path.join(__dirname,'..'))
const roots=new Map(),listeners={}
class Node {
 constructor(tag='div'){this.tag=tag;this.children=[];this.attributes={};this.events={};this.hidden=false;this.open=false;this.style={setProperty(){}};this.dataset={};this.className='';this.textContent=''}
 append(...nodes){for(const n of nodes){if(typeof n==='string')continue;n.parent=this;this.children.push(n)}}
 replaceChildren(...nodes){this.children=[];this.append(...nodes)}
 addEventListener(type,fn){this.events[type]=fn}
 setAttribute(k,v){this.attributes[k]=String(v)}
 getAttribute(k){return this.attributes[k]}
 querySelectorAll(selector){
  const nodes=this.children.flatMap(n=>[n,...n.querySelectorAll('*')])
  if(selector==='*')return nodes
  return nodes.filter(n=>n.className.includes('poll-row')&&(!selector.includes('aria-expanded')||n.attributes['aria-expanded']==='true'))
 }
 contains(node){return node===this||this.querySelectorAll("*").includes(node)}
 closest(selector){return this.className.includes(selector.slice(1))?this:this.parent?.closest(selector)}
 focus(){document.activeElement=this;this.events.focus?.()}
 scrollIntoView(){}
}
const getNode=id=>{
 if(roots.has(id))return roots.get(id)
 for(const root of roots.values()){const node=root.querySelectorAll('*').find(n=>n.id===id);if(node)return node}
 const node=new Node();node.id=id;roots.set(id,node);return node
}
const document={getElementById:getNode,createElement:tag=>new Node(tag),addEventListener:(type,fn)=>listeners[type]=fn}
const stored=new Map(),localStorage={getItem:k=>stored.get(k)??null,setItem:(k,v)=>stored.set(k,v),removeItem:k=>stored.delete(k)}
const ctx=vm.createContext({console,window:{},document,localStorage,Intl,Date,Math,locale:()=>vm.runInContext('translateGame()',ctx),L:(a,b)=>ctx.english?b:a,english:true})
const run=code=>vm.runInContext(code,ctx)
for(const file of ['engine.js','regions.js','arcade/novel-cast.js','arcade/novel-media.js','arcade/novel-road.js','arcade/novel-election.js','arcade/novel-advisers.js','arcade/novel-story.js','arcade/novel.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file})
for(const [route,english] of [['minister',true],['president',false]]){
 ctx.english=english
 run('pickNovel(0);translateGame()')
 const toggle=getNode('raceDashboardToggle')
 assert.match(toggle.textContent,english?/Poll .*%/:/Sondage .*%/)
 toggle.onclick();assert.equal(toggle.getAttribute('aria-expanded'),'true')
 toggle.onclick();assert.equal(toggle.getAttribute('aria-expanded'),'false')
 getNode('returnStory').onclick();assert.equal(document.activeElement,getNode('speaker'))
 const list=getNode('pollRows'),first=list.children[0],button=first.children[0],tip=first.children[1]
 assert.equal(list.children.length,27)
 first.events.pointerenter({pointerType:'mouse'})
 assert.equal(button.getAttribute('aria-expanded'),'true')
 assert.equal(tip.hidden,false)
 assert.equal(tip.children[0].children.length,28)
 assert.equal((tip.children[3].innerHTML.match(/class="geo-line"/g)||[]).length,24)
 assert(!tip.children[3].innerHTML.includes("NaN"))
 first.events.pointerleave()
 assert(tip.hidden)
 button.focus()
 assert(!tip.hidden)
 button.events.keydown({key:'Escape',stopPropagation(){}})
 assert(tip.hidden)
 // Touch browsers emit a click after a tap. A second tap dismisses the panel.
 button.events.click()
 assert(!tip.hidden)
 button.events.click()
 assert(tip.hidden)
 button.events.click()
 listeners.pointerdown({target:getNode('raceTitle')})
 assert(tip.hidden)
 // Play a complete campaign, including media choices and the March route split.
 let steps=0,seenRunoff=false
 while(steps++<52){
  const state=run('readNovel(save.path,novelCast[save.candidate],save.candidate)')
  if(!state.scene.next&&!state.scene.choices)break
  assert.equal(toggle.getAttribute('aria-expanded'),'false')
  if(state.id==='decision')assert.match(toggle.textContent,english?/If you run/:/Si vous vous présentez/)
  toggle.onclick()
  ctx.testRoute=route
  const choice=run(`(()=>{
   const read=p=>readNovel(p,novelCast[save.candidate],save.candidate),s=read(save.path)
   if(s.id==='decision')return testRoute;if(s.scene.next)return 'continue'
   const opts=s.scene.choices.flatMap(c=>{const p=[...save.path,c.id];return c.outletPick?read(p).scene.choices.map(a=>[...p,a.id]):[p]})
   const rank=p=>{const t=read(p),r=t.campaign[testRoute==='minister'?'team':'personal'];return (testRoute==='minister'?t.trust:t.base)+r.endorsements/100+r.pollTenths/80}
   opts.sort((a,b)=>rank(b)-rank(a));return opts[0][save.path.length]
  })()`)
  const idx=state.scene.choices?state.scene.choices.findIndex(c=>c.id===choice):0
  getNode('actions').children[idx].onclick()
  const updated=run('readNovel(save.path,novelCast[save.candidate],save.candidate)')
  assert.equal(list.children.length,updated.route==='president'?28:27)
  if(updated.campaign.runoff?.qualified){
   seenRunoff=true
   assert(list.children.slice(2).every(c=>c.children[0].children[2].textContent.replace(/\s/g,'').match(/^0[.,]0%$/)))
   const eliminated=list.children[2]
   eliminated.children[0].events.click()
   assert.equal(eliminated.children[1].children[0].className,'poll-round-label')
  }
 }
 assert(steps<52&&seenRunoff)
 const end=run('readNovel(save.path,novelCast[save.candidate],save.candidate)').id
 assert(['industry','parliament','president'].includes(end))
 assert.equal(JSON.parse(stored.get('arcadeNovel.v4')).path.length,run('save.path.length'))
 console.log(route,english?'EN':'FR',end,steps,'scenes · mouse, keyboard, tap, runoff and persistence OK')
}
