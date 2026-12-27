// Short non-musical UI and collision sounds. Create the context only on interaction.
let sfx,muted=false
try{muted=localStorage.arcadeSilent==='1'}catch{}
function beep(hz=420,seconds=.065){
 if(muted||!sfx)return
 const o=sfx.createOscillator(),g=sfx.createGain(),now=sfx.currentTime
 o.type='triangle';o.frequency.setValueAtTime(hz,now)
 o.frequency.exponentialRampToValueAtTime(hz*.48,now+seconds)
 g.gain.setValueAtTime(.11,now);g.gain.exponentialRampToValueAtTime(.0001,now+seconds)
 o.connect(g).connect(sfx.destination);o.start();o.stop(now+seconds)
}
function soundSwitch(host){
 const b=document.createElement('button')
 function sync(){
  b.textContent=muted?'🔇':'🔊'
  b.setAttribute('aria-label',document.documentElement.lang==='fr'?'Son':'Sound')
  b.setAttribute('aria-pressed',String(!muted))
 }
 function unlock(){
  try{sfx??=new (window.AudioContext||window.webkitAudioContext)();if(sfx.state==='suspended')sfx.resume()}catch{}
 }
 document.addEventListener('pointerdown',unlock,{once:true})
 document.addEventListener('keydown',unlock,{once:true})
 document.addEventListener('click',e=>{if(e.target.closest('button'))beep()})
 b.onclick=()=>{muted=!muted;sync();try{localStorage.arcadeSilent=muted?'1':'0'}catch{}}
 b.style.cssText='padding:6px 10px;min-width:40px'
 sync();host.append(b)
}
