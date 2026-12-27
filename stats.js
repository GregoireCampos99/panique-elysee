'use strict'
// Only this fixed vocabulary crosses the network. Never include a location, player ID or game state.
const metrics=(()=>{
 const keys=['opens','starts','finishes','replays','copies']
 const base='https://abacus.jasoncameron.dev/'
 const options={credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',redirect:'error'}
 const path=location.pathname.replace(/^\/panique-elysee\//,'')
 const page=['','index.html','en.html'].includes(path)?'panique':
  ['arcade/','arcade/index.html'].includes(path)?'library':
  path==='arcade/fight.html'?'fight':
  path==='arcade/play.html'&&new URLSearchParams(location.search).get('game')==='course'?'course':null
 // The Panique iframe owns its open. The wrapper and dashboard never increment counters.
 const live=location.origin==='https://gregoirecampos99.github.io'&&location.pathname.startsWith('/panique-elysee/')&&!!page
 const counters={panique:keys,library:['opens'],course:keys.slice(0,4),fight:keys.slice(0,4)}
 const counter=(game,key)=>game==='panique'?key:game+'-'+key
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
  if(!enabled||!counters[page].includes(key))return
  request('hit',counter(page,key)).catch(()=>{
   failed=true
   if(typeof document!=='undefined'){
    const notice=document.querySelector('#countWarning')
    if(notice&&enabled)notice.hidden=false
   }
  })
 }
 const preference='republique-arcade:analytics-until:v1'
 let remembered=false
 const api={
  get remembered(){return remembered},
  remember(save){
   remembered=false
   try{
    if(save&&enabled){
     window.localStorage.setItem(preference,String(Date.now()+90*86400000))
     sessionStorage.removeItem(preference)
     remembered=true
    }else{
     window.localStorage.removeItem(preference)
     if(enabled)sessionStorage.setItem(preference,'yes')
    }
    return true
   }catch{return false}
  },
  available,get failed(){return failed},get enabled(){return enabled},
  toggle(value,inCampaign=false){
   enabled=available&&value===true
   try{
    if(enabled&&!remembered)sessionStorage.setItem(preference,'yes')
    else sessionStorage.removeItem(preference)
   }catch{}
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
  async totals(game='panique'){
   return Promise.all(counters[game].map(key=>request('get',counter(game,key)).catch(()=>null)))
  }
 }
 // Only game pages can restore a prior explicit choice. Dashboard reads are passive.
 if(live)try{
  const until=Number(window.localStorage.getItem(preference))
  if(available&&until>Date.now()&&until<=Date.now()+90*86400000){
   remembered=true
   api.toggle(true)
  }else{
   if(until)api.remember(false)
   if(available&&sessionStorage.getItem(preference)==='yes')api.toggle(true)
  }
 }catch{}
 if(available)window.addEventListener('pageshow',event=>{
  if(!event.persisted)return
  // A player can change consent on a different page before navigating back.
  try{
   remembered=Number(localStorage.getItem(preference))>Date.now()
   const allowed=remembered||sessionStorage.getItem(preference)==='yes'
   if(allowed!==enabled)api.toggle(allowed)
   if(page==='panique'){
    const box=document.querySelector('#countGames')
    if(box){
     box.checked=enabled
     document.querySelector('#saveConsent').hidden=!enabled
     document.querySelector('#rememberCounts').checked=remembered
    }
   }else countOptions()
  }catch{}
 })
 return api
})()
