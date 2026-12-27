const langParam=new URLSearchParams(location.search).get('lang')
let french=navigator.language.startsWith('fr')
try{if(localStorage.arcadeLang)french=localStorage.arcadeLang==='fr'}catch{}
if(['fr','en'].includes(langParam))french=langParam==='fr'
const L=(fr,en)=>french?fr:en
function locale(){
 document.documentElement.lang=L('fr','en')
 const toggle=document.querySelector('#language')
 toggle.textContent=L('EN','FR')
 toggle.title=L('English','Français')
 toggle.onclick=()=>{
  french=!french
  try{localStorage.arcadeLang=L('fr','en')}catch{}
  if(langParam)history.replaceState(null,'',location.pathname+location.search.replace(/lang=(fr|en)/,'lang='+L('fr','en'))+location.hash)
  locale()
 }
 if(document.querySelector('#cards'))translateLibrary()
 else translateGame()
}
