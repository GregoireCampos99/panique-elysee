const assert=require('node:assert/strict')
const {readNovel}=require('../arcade/novel-story.js')
const {novelCast}=require('../arcade/novel-cast.js')
const {scenes}=require('../arcade/novel-advisers.js')
const visited=new Set()
function play(route,decisions,legacy=false){
 const read=p=>readNovel(p,novelCast[0],0,legacy)
 let path=[],state
 while(path.length<52){
  state=read(path)
  const {id,scene}=state
  if(!scene.next&&!scene.choices)break
  if(scene.adviser){
   visited.add(id)
   const option=scene.choices.find(c=>c.id===decisions[0])??scene.choices[0]
   if(option.id===decisions[0])decisions.shift()
   const next=read([...path,option.id])
   for(const name of ['ines','paul'])assert.equal(next.team[name],state.team[name]+option.advice[name])
   const ticket=route==='minister'?'team':'personal'
   assert.equal(next.campaign[ticket].endorsements-state.campaign[ticket].endorsements,option.advice.signatures)
   path.push(option.id)
  }else if(id==='decision')path.push(route)
  else if(scene.next)path.push('continue')
  else{
   const options=scene.choices.flatMap(c=>{
    const first=[...path,c.id]
    return c.outletPick?read(first).scene.choices.map(a=>[...first,a.id]):[first]
   })
   const metric=route==='minister'?'trust':'base'
   options.sort((a,b)=>read(b)[metric]-read(a)[metric])
   path=options[0]
  }
 }
 assert.equal(decisions.length,0)
 assert(path.length<52)
 assert.deepEqual(read(JSON.parse(JSON.stringify(path))),state)
 return state
}
const old=play('minister',[],true)
assert.equal(old.team,null)
assert.equal(visited.size,0)
assert.equal(old.id,'industry')
const reserved=play('minister',['pressCredit','shield','withdraw'])
assert.equal(reserved.id,'parliament')
assert(reserved.history.some(e=>e.id==='portfolioReserved'))
const promises=play('minister',['townCredit','townDeal','patronage','apology'])
assert(promises.history.some(e=>e.debt&&e.id.startsWith('marchNightTV-')))
assert(!old.history.some(e=>e.debt))
play('president',['ownCredit','joint','seats','shareStage'])
play('president',['pressCredit','shield','exclusive','airStatement'])
assert.deepEqual(visited,new Set(Object.keys(scenes)))
console.log('All adviser scenes, legacy campaign, rival appointment and replay OK')
