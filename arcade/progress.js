// Shared, device-local awards. Storage can be disabled in private browsing.
const arcadeProgress=(()=>{
 const get=key=>{try{return localStorage.getItem('republique.'+key)}catch{return null}}
 const set=(key,value)=>{try{localStorage.setItem('republique.'+key,value)}catch{}}
 function award(key){if(!get(key))set(key,new Date().toISOString())}
 return {get,set,award}
})()
window.arcadeAward=arcadeProgress.award
