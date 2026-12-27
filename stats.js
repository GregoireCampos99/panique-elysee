'use strict'
// Only this fixed vocabulary crosses the network. Never include a location, player ID or game state.
const metrics=(()=>{
 const keys=['opens','starts','finishes','replays','copies']
 const base='https://abacus.jasoncameron.dev/'
 const options={credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',redirect:'error'}
 const live=location.origin==='https://gregoirecampos99.github.io'&&/^\/panique-elysee\/(index\.html|en\.html)?$/.test(location.pathname)
 const available=live&&!navigator.globalPrivacyControl&&navigator.doNotTrack!=='1'&&window.doNotTrack!=='1'
 let enabled=false,opened=false,playing=false,completed=false,copied=false,starts=0
 const url=(action,key)=>base+action+'/pe8d1ac69593/'+key
 let failed=false,counted=false
 async function request(action,key){
  const response=await fetch(url(action,key),{...options,keepalive:action==='hit',signal:AbortSignal.timeout(10000)})
  const body=await response.json()
  if(action==='get'&&response.status===404&&body.error==='Key not found')return 0
  if(!response.ok||!Number.isSafeInteger(body.value)||body.value<0)throw Error('Invalid counter response')
  return body.value
 }
 function hit(key){
  if(!enabled||!keys.includes(key))return
  request('hit',key).catch(()=>{
   failed=true
   if(typeof document!=='undefined'){
    const notice=document.querySelector('#countWarning')
    if(notice&&enabled)notice.hidden=false
   }
  })
 }
 const preference='panique-elysee:analytics-until:v1'
 let remembered=false
 const api={
  get remembered(){return remembered},
  remember(save){
   remembered=false
   try{
    if(save&&enabled){
     window.localStorage.setItem(preference,String(Date.now()+90*86400000))
     remembered=true
    }else window.localStorage.removeItem(preference)
    return true
   }catch{return false}
  },
  available,get failed(){return failed},get enabled(){return enabled},
  toggle(value,inCampaign=false){
   enabled=available&&value===true
   if(!enabled){playing=completed=false;api.remember(false);return}
   if(!opened){opened=true;hit('opens')}
   if(inCampaign){
    if(counted)playing=true
    else this.start()
   }
  },
  start(){
   counted=playing=enabled;completed=copied=false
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
   return Promise.all(keys.map(key=>request('get',key).catch(()=>null)))
  }
 }
 // Only game pages can restore a prior explicit choice. Dashboard reads are passive.
 if(live)try{
  const until=Number(window.localStorage.getItem(preference))
  if(available&&until>Date.now()&&until<=Date.now()+90*86400000){
   remembered=true
   api.toggle(true)
  }else if(until)api.remember(false)
 }catch{}
 return api
})()
