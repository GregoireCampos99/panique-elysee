const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
process.chdir(require('node:path').join(__dirname,'..'))
const source=fs.readFileSync('arcade/progress.js','utf8')
const saved=new Map()
function page(localStorage){
 const window={}
 vm.runInNewContext(source,{window,localStorage})
 return window
}
const storage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}
page(storage).arcadeAward('cup')
page(storage).arcadeAward('cup')
page(storage).arcadeAward('office')
assert.equal(saved.size,2)
assert(saved.has('republique.cup'))
page({getItem(){throw Error()},setItem(){throw Error()}}).arcadeAward('cup')
for(const file of ['arcade/index','arcade/play','arcade/novel','arcade/fight','index','en']){
 const html=fs.readFileSync(file+'.html','utf8')
 assert(html.includes('progress.js?v=48'))
 for(const [,src] of html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)){
  if(!src.startsWith('http'))assert(fs.existsSync(require('node:path').resolve(require('node:path').dirname(file),src)),src)
 }
}
console.log('Shared achievements, unavailable storage and script references OK')
