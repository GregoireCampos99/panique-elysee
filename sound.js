// Original arcade music and sound effects. Create the audio context on interaction.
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
  try{
   if(!sfx){
    sfx=new (window.AudioContext||window.webkitAudioContext)()
    sfx.addEventListener('statechange',syncMusic)
   }
   if(sfx.state==='running')syncMusic()
   else sfx.resume().then(syncMusic).catch(()=>{})
  }catch{}
 }
 // Touch activation arrives on release. Keep listening so interrupted audio can recover.
 for(const event of ['pointerup','touchend','click','keydown']){
  document.addEventListener(event,unlock,{capture:true,passive:true})
 }
 document.addEventListener('click',e=>{if(e.target.closest('button'))beep()})
 b.onclick=()=>{muted=!muted;sync();unlock();syncMusic();try{localStorage.arcadeSilent=muted?'1':'0'}catch{}}
 b.style.cssText='padding:6px 10px;min-width:40px'
 sync();host.append(b)
}


// Each row is one bar of eighth notes. Zero is a rest.
const arcadeThemes={
 election:{bpm:104,root:[50,46,48,45],lead:[
  [62,0,65,69,0,67,65,0],[58,0,62,65,69,0,65,0],
  [60,0,64,67,0,70,67,64],[57,0,60,64,67,0,61,0]]},
 course:{bpm:146,root:[48,45,41,43],lead:[
  [72,76,0,79,74,76,0,67],[69,72,76,0,79,76,72,0],
  [65,69,72,76,0,72,69,0],[67,71,74,77,76,74,71,0]]},
 fight:{bpm:128,root:[40,40,43,45],lead:[
  [64,0,64,67,0,66,0,62],[64,0,69,0,67,66,62,0],
  [67,0,71,74,0,71,69,0],[69,72,0,76,74,72,67,0]]}
}
const soundPage=location.pathname.split('/').pop()
const theme=arcadeThemes[soundPage==='fight.html'?'fight':soundPage==='play.html'?'course':'election']
let musicBus,musicTimer,musicBeat=0,nextNote=0,bossMusic=false
function setBossMusic(active){
 if(bossMusic===active)return
 bossMusic=active
 nextNote=sfx?sfx.currentTime+.14:0
}
function tone(note,time,length,volume,type){
 if(!note)return
 const osc=sfx.createOscillator(),gain=sfx.createGain()
 osc.type=type
 osc.frequency.value=440*2**((note-69)/12)
 gain.gain.setValueAtTime(0,time)
 gain.gain.linearRampToValueAtTime(volume,time+.012)
 gain.gain.exponentialRampToValueAtTime(.0001,time+length)
 osc.connect(gain).connect(musicBus)
 osc.start(time)
 osc.stop(time+length+.015)
}
function scheduleMusic(){
 const step=30/(bossMusic&&theme===arcadeThemes.course?184:theme.bpm)
 // Skip elapsed notes after the browser throttles a background tab.
 if(nextNote<sfx.currentTime)nextNote=sfx.currentTime+.02
 while(nextNote<sfx.currentTime+.14){
  const bar=Math.floor(musicBeat/8),beat=musicBeat%8
  tone(theme.lead[bar][beat],nextNote,step*.82,.036,'triangle')
  if(beat%2===0)tone(theme.root[bar]+(beat%4?7:0),nextNote,step*1.5,.027,'triangle')
  if(beat%2===1)tone(84,nextNote,.035,.007,'square')
  musicBeat=(musicBeat+1)%32
  nextNote+=step
 }
}
function syncMusic(){
 if(!sfx)return
 if(muted||document.hidden||sfx.state!=='running'){
  clearInterval(musicTimer)
  musicTimer=undefined
  if(musicBus)musicBus.gain.value=0
  return
 }
 if(musicTimer!==undefined)return
 if(!musicBus){
  musicBus=sfx.createGain()
  musicBus.connect(sfx.destination)
 }
 musicBus.gain.value=1
 nextNote=sfx.currentTime+.08
 scheduleMusic()
 musicTimer=setInterval(scheduleMusic,55)
}
document.addEventListener('visibilitychange',syncMusic)
window.addEventListener('pagehide',()=>{
 clearInterval(musicTimer)
 musicTimer=undefined
 if(musicBus)musicBus.gain.value=0
})
window.addEventListener('pageshow',syncMusic)
