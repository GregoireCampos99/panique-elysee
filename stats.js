'use strict'
// Only this fixed vocabulary crosses the network. Never include a location, player ID or game state.
const metrics=(()=>{
 const keys=['opens','starts','finishes','replays','copies']
 const base='https://countapi.mileshilliard.com/api/v1/'
 const options={credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',redirect:'error'}
 const live=location.origin==='https://gregoirecampos99.github.io'&&/^\/panique-elysee\/(index\.html|en\.html)?$/.test(location.pathname)
 const available=live&&!navigator.globalPrivacyControl&&navigator.doNotTrack!=='1'&&window.doNotTrack!=='1'
 let enabled=false,opened=false,playing=false,completed=false,copied=false,starts=0
 const url=(action,key)=>base+action+'/pe_8d1ac69593_'+key
 function hit(key){
  if(!enabled||!keys.includes(key))return
  try{fetch(url('hit',key),{...options,keepalive:true}).catch(()=>{})}catch{}
 }
 return {
  available,get enabled(){return enabled},
  toggle(value){
   enabled=available&&value===true
   if(!enabled){playing=completed=false;return}
   if(!opened){opened=true;hit('opens')}
  },
  start(){
   playing=enabled;completed=copied=false
   if(!playing)return
   hit('starts')
   if(starts++>0)hit('replays')
  },
  finish(){
   if(!playing)return
   playing=false;completed=true;hit('finishes')
  },
  copy(){
   if(completed&&!copied){copied=true;hit('copies')}
  },
  async totals(){
   return Promise.all(keys.map(async key=>{
    try{
     const response=await fetch(url('get',key),{...options,signal:AbortSignal.timeout(10000)})
     if(response.status===404)return 0
     if(!response.ok)return null
     const n=Number((await response.json()).value)
     return Number.isSafeInteger(n)&&n>=0?n:null
    }catch{return null}
   }))
  }
 }
})()
