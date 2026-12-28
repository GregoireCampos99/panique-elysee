const langParam=new URLSearchParams(location.search).get('lang')
let french=navigator.language.startsWith('fr')
try{if(localStorage.arcadeLang)french=localStorage.arcadeLang==='fr'}catch{}
if(['fr','en'].includes(langParam))french=langParam==='fr'
const L=(fr,en)=>french?fr:en
// A modal or full-screen canvas can cover the navigation bar. Each surface
// has its own switch, all backed by a single language and no page reload.
function locale(){
 document.documentElement.lang=L('fr','en')
 for(const host of document.querySelectorAll('#match,#hud,dialog')){
  if(host.querySelector('.langSwitch'))continue
  const button=document.createElement('button')
  button.className='langSwitch'
  button.type='button'
  if(host.id==='comboBook')host.querySelector('header').append(button)
  else host.append(button)
 }
 for(const toggle of document.querySelectorAll('#language,.langSwitch')){
  toggle.textContent=L('EN','FR')
  toggle.title=L('English','Français')
  toggle.lang=L('en','fr')
  toggle.onclick=e=>{
   e.stopPropagation()
   french=!french
   const lang=L('fr','en')
   try{localStorage.arcadeLang=lang}catch{}
   const url=new URL(location.href)
   url.searchParams.set('lang',lang)
   history.replaceState(null,'',url)
   locale()
   if(toggle.closest('#comic'))toggle.blur()
  }
 }
 const back=document.querySelector('nav a[href*="#library"]')
 if(back)back.href='./?lang='+L('fr','en')+'#library'
 if(document.querySelector('#cards'))translateLibrary()
 else translateGame()
}
