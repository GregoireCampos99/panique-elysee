// Fullscreen belongs to the outer document even when the campaign runs in its iframe.
;(()=>{
 const host=document.querySelector('#campaignNav,nav.wrap')
 if(!host||!matchMedia('(any-pointer:coarse)').matches)return
 let page=document
 try{page=window.top.document}catch{}
 if(!page.fullscreenEnabled)return
 const button=document.createElement('button')
 button.type='button'
 button.className='expandGame'
 function sync(){
  const full=!!page.fullscreenElement
  const fr=document.documentElement.lang==='fr'
  button.textContent=full?'⤡':'⛶'
  button.title=full?(fr?'Quitter le plein écran':'Exit fullscreen'):(fr?'Plein écran':'Fullscreen')
  button.setAttribute('aria-label',button.title)
 }
 button.onclick=async()=>{
  try{
   if(page.fullscreenElement)await page.exitFullscreen()
   else await page.documentElement.requestFullscreen()
  }catch{button.hidden=true}
 }
 page.addEventListener('fullscreenchange',sync)
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 host.append(button)
 sync()
})()
