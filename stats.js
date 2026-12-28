'use strict'
// Read-only archive. Only stats.html loads this script.
const metrics=(()=>{
 const keys=['opens','starts','finishes','replays','copies']
 const counters={panique:keys,library:['opens'],course:keys.slice(0,4),fight:keys.slice(0,4)}
 async function read(key){
  const response=await fetch('https://abacus.jasoncameron.dev/get/pe8d1ac69593/'+key,{
   credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)
  })
  const body=await response.json()
  if(response.status===404&&body.error==='Key not found')return 0
  return response.ok&&Number.isSafeInteger(body.value)&&body.value>=0?body.value:null
 }
 return {
  totals(game){
   return Promise.all(counters[game].map(key=>read(game==='panique'?key:game+'-'+key).catch(()=>null)))
  }
 }
})()
