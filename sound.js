// Use a media element for music so playback does not depend on Web Audio.
const audioDirectory=new URL('./audio/',document.currentScript.src)
const soundPage=location.pathname.split('/').pop()
const theme=soundPage==='fight.html'?'fight':soundPage==='play.html'?'course':'election'
let sfx,muted=false
try{muted=localStorage.arcadeSilent==='1'}catch{}
const soundtrack=new Audio()
soundtrack.preload='none'
soundtrack.setAttribute('playsinline','')
let victory=false,bossMusic=false,courseNight=false,activated=false

function chooseTrack(){
 const track=victory?'victory':courseNight?'course-night':theme
 soundtrack.src=new URL(track+'.mp3',audioDirectory).href
 soundtrack.loop=!victory
 soundtrack.playbackRate=!victory&&bossMusic?184/(courseNight?132:146):1
}
chooseTrack()

function playMusic(){
 if(!activated||muted||document.hidden||!soundtrack.paused)return
 soundtrack.play()?.catch(()=>{})
}
function setBossMusic(active){
 bossMusic=active&&theme==='course'
 if(!victory)soundtrack.playbackRate=bossMusic?184/(courseNight?132:146):1
}
function setCourseNight(active){
 if(theme!=='course'||courseNight===active)return
 courseNight=active
 if(!victory){
  chooseTrack()
  playMusic()
 }
}
function victoryTone(){
 if(muted||!activated)return
 victory=true
 chooseTrack()
 playMusic()
}
soundtrack.addEventListener('ended',()=>{
 victory=false
 chooseTrack()
 playMusic()
})
function refreshMusic(){
 if(document.hidden||muted)soundtrack.pause()
 else playMusic()
}
document.addEventListener('visibilitychange',refreshMusic)
window.addEventListener('pagehide',()=>soundtrack.pause())
window.addEventListener('pageshow',refreshMusic)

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
 b.type='button'
 b.className='soundSwitch'
 function sync(){
  b.textContent=muted?'🔇':'🔊'
  b.setAttribute('aria-label',document.documentElement.lang==='fr'?'Son':'Sound')
  b.setAttribute('aria-pressed',String(!muted))
 }
 function unlock(){
  if(muted)return
  activated=true
  // Keep play() synchronous with the trusted tap or keyboard event on iOS.
  playMusic()
  try{
   sfx??=new (window.AudioContext||window.webkitAudioContext)()
   if(sfx.state!=='running')sfx.resume().catch(()=>{})
  }catch{}
 }
 for(const event of ['click','touchend','keydown']){
  document.addEventListener(event,e=>{if(!b.contains(e.target))unlock()},{capture:true,passive:true})
 }
 document.addEventListener('click',e=>{if(e.target.closest('button'))beep()})
 b.onclick=()=>{
  muted=!muted
  if(muted)soundtrack.pause()
  else unlock()
  sync()
  try{localStorage.arcadeSilent=muted?'1':'0'}catch{}
 }
 b.style.cssText='padding:6px 10px;min-width:40px'
 sync();host.append(b)
}
