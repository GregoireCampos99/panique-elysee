const langParam=new URLSearchParams(location.search).get('lang')
let french=navigator.language.startsWith('fr')
try{if(localStorage.arcadeLang)french=localStorage.arcadeLang==='fr'}catch{}
if(['fr','en'].includes(langParam))french=langParam==='fr'
const L=(fr,en)=>french?fr:en
function locale(){
 countOptions()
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

function countOptions(){
 if(!metrics.available)return
 const host=document.querySelector('#setup')||document.querySelector('main')
 let panel=document.querySelector('#countOptions')
 if(!panel){
  panel=document.createElement('div')
  panel.id='countOptions'
  panel.style.cssText='margin:18px auto;max-width:620px;text-align:center;font-size:14px;color:#c7cee9'
  host.append(panel)
 }
 panel.innerHTML=`<label><input type="checkbox" style="width:auto;display:inline" ${metrics.enabled?'checked':''}> ${L('Autoriser le comptage pour cet onglet Arcade','Allow counts across this Arcade tab')}</label>
 <details><summary style="cursor:pointer">${L('Confidentialité et préférences','Privacy and preferences')}</summary>
 <p>${L('Abacus compte les ouvertures, parties, fins, nouvelles parties et copies de résultats dans la bibliothèque et les trois jeux. Aucun identifiant, candidat ou score envoyé. Abacus reçoit votre IP et les en-têtes du navigateur. Accord valable dans cet onglet. Décochez pour arrêter.','Abacus counts opens, starts, finishes, replays and result copies across the library and all three games. No player ID, candidate or score is sent. Abacus receives your IP and browser headers. Consent lasts for this tab. Uncheck to stop.')}</p>
 <label ${metrics.enabled?'':'hidden'}><input type="checkbox" style="width:auto;display:inline" ${metrics.remembered?'checked':''}> ${L('Mémoriser mon accord 90 jours','Remember consent for 90 days')}</label></details>
 <small id="countWarning" role="status" ${metrics.enabled&&metrics.failed?'':'hidden'}>${L('Comptage indisponible','Counting unavailable')}</small>`
 const [opt,save]=panel.querySelectorAll('input')
 opt.onchange=()=>{
  metrics.toggle(opt.checked)
  save.parentElement.hidden=!metrics.enabled
  save.checked=metrics.remembered
  panel.querySelector('small').hidden=!metrics.enabled||!metrics.failed
 }
 save.onchange=()=>{metrics.remember(save.checked);save.checked=metrics.remembered}
}
