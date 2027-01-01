const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const listeners={},els={}
function element(){
 return {children:[],parentElement:{append(){}},options:Array.from({length:7},()=>({})),
  append(...items){this.children.push(...items)},replaceChildren(batch){this.children=batch.children??[]},
  querySelector:element,querySelectorAll:()=>[element(),element()],setAttribute(){}}
}
const document={createElement:element,createDocumentFragment:element,querySelector:element,
 getElementById:id=>els[id]??=element()}
const window={addEventListener:(type,fn)=>listeners[type]=fn}
const ctx={document,window,arcadeProgress:{get:()=>false},L:(a,b)=>a,matchMedia:()=>({matches:true}),
 locale:()=>ctx.translateLibrary(),requestAnimationFrame:fn=>fn(),console:{warn(){}},
 use(){throw Error('canvas unavailable')},paris(){throw Error('canvas unavailable')}}
vm.runInNewContext(fs.readFileSync('arcade/library.js','utf8'),ctx)
assert.equal(els.cards.children.length,6)
for(const genre of ['Fighting','Strategy','Trivia']){
 els.filter.value=genre;els.filter.onchange()
 assert.equal(els.cards.children.length,1)
}
listeners.pageshow({persisted:true})
assert.equal(els.filter.value,'')
assert.equal(els.cards.children.length,6)
listeners.pageshow({persisted:false})
assert.equal(els.cards.children.length,6)
console.log('Six cards on load and repeated returns, including canvas failure')
