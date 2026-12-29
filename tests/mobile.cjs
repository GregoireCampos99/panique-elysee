const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const code=fs.readFileSync('arcade/mobile.js','utf8')
for(const file of ['index','en','arcade/index','arcade/play','arcade/fight','arcade/novel']){
 const html=fs.readFileSync(file+'.html','utf8')
 for(const ext of ['css','js'])assert(html.includes('mobile.'+ext+'?v=61'))
}
async function test(enabled,coarse){
 let button,change,language
 const outer={fullscreenEnabled:enabled,documentElement:{requestFullscreen(){outer.fullscreenElement=this;change()}},
  exitFullscreen(){outer.fullscreenElement=null;change()},addEventListener(name,fn){change=fn}}
 const document={documentElement:{lang:'fr'},querySelector:()=>({append(b){button=b}}),createElement:()=>({setAttribute(){}})}
 vm.runInNewContext(code,{window:{top:{document:outer}},document,matchMedia:()=>({matches:coarse}),
  MutationObserver:class{constructor(fn){language=fn}observe(){}}})
 if(!enabled||!coarse)return assert.equal(button,undefined)
 assert.equal(button.title,'Plein écran')
 await button.onclick()
 assert.equal(button.title,'Quitter le plein écran')
 document.documentElement.lang='en';language()
 assert.equal(button.title,'Exit fullscreen')
 await button.onclick()
 assert.equal(button.title,'Fullscreen')
}
Promise.all([test(true,true),test(false,true),test(true,false)]).then(()=>console.log('Mobile pages and fullscreen toggle OK'))
