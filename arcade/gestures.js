// Each thumb keeps its role even when it crosses the middle of the canvas.
function touchControls(canvas, fight, codes, release, playing){
 const coarse=matchMedia('(any-pointer:coarse)')
 const fingers=new Map(), panels=[]
 const surface=canvas.closest('section')
 for(const type of ['selectstart','contextmenu','dragstart']){
  surface.addEventListener(type,e=>e.preventDefault())
 }
 const stick=document.createElement('div')
 stick.id='moveStick'
 stick.hidden=true
 stick.setAttribute('aria-hidden','true')
 stick.innerHTML='<i>◀</i><i>▶</i><b></b>'
 const pad=document.createElement('div')
 pad.className='fixedPad'
 surface.append(pad)
 // Suppress synthetic double taps on the playfield without swallowing menu clicks.
 for(const area of [pad,canvas]){
  area.addEventListener('touchend',e=>{
   if(e.cancelable&&playing())e.preventDefault()
  },{passive:false})
 }
 stick.hidden=false
 pad.append(stick)
 const actionKeys=fight?[4,5,6,2,3]:[2]
 const buttons=actionKeys.map(n=>{
  const button=document.createElement('button')
  button.className='act'+n
  pad.append(button)
  button.onpointerdown=e=>{
   if(!playing())return
   e.preventDefault()
   button.setPointerCapture(e.pointerId)
   const f={action:true}
   fingers.set(e.pointerId,f)
   set(f,codes[n])
   button.classList.add('pressed')
  }
  button.onpointerup=button.onpointercancel=button.onlostpointercapture=e=>{
   const f=fingers.get(e.pointerId)
   if(f){set(f,null);fingers.delete(e.pointerId)}
   button.classList.remove('pressed')
  }
  return button
 })
 function center(){
  stick.dataset.x=0
  stick.lastChild.style.transform='none'
 }
 const pref='fixed-'+canvas.id
 let enabled=true
 try{enabled=localStorage[pref]!=='buttons'}catch{}
 function set(f,key){
  if(f.key===key)return
  const old=f.key
  f.key=key
  if(old&&![...fingers.values()].some(other=>other.key===old))release(old)
  if(key)press(key)
 }
 function reset(){
  for(const f of fingers.values())set(f,null)
  fingers.clear()
  center();buttons.forEach(b=>b.classList.remove("pressed"))
 }
 function update(){
  reset()
  const available=coarse.matches&&(!fight||solo)
  const on=available&&enabled
  document.body.classList.toggle('gestures',on)
  document.body.classList.toggle('sharedRing',fight&&coarse.matches&&!solo)
  buttons.forEach((b,i)=>b.textContent=fight?L(['Vif','Fort','Super','Saut','Garde'],['Quick','Strong','Super','Jump','Guard'])[i]:L('Saut','Jump'))
  const hint=fight?L('Joystick ↔ pour marcher, Saut pour sauter, maintenez Garde pour bloquer. Vif ou Fort pour frapper. Super à 5 points.','Joystick ↔ to move. Tap Jump or hold Guard to block. Tap Quick or Strong. Super costs 5 points.'):
   L('Joystick ↔ pour courir. Touchez le bouton Saut.','Move the joystick ↔ to run. Tap Jump to clear obstacles.')
  for(const {box,label,button} of panels){
   box.hidden=!available
   label.textContent=on?hint:''
   button.textContent=enabled?L('Commandes séparées','Separate buttons'):L('Joystick fixe','Fixed joystick')
  }
  if(!fight&&available){
   const el=document.querySelector('#instructions')
   el.textContent=(on?hint:L('Maintenez une flèche et touchez Saut.','Hold an arrow and tap Jump.'))+' '+el.dataset.rules
  }
 }
 for(const id of fight?['launch','next']:['proceed','resume']){
  const box=document.createElement('div'),label=document.createElement('p'),button=document.createElement('button')
  box.className='gestureOptions'
  box.append(label,button)
  document.getElementById(id).before(box)
  panels.push({box,label,button})
  button.onclick=()=>{
   enabled=!enabled
   try{localStorage[pref]=enabled?'on':'buttons'}catch{}
   update()
  }
 }
 coarse.addEventListener('change',update)
 let owner=null
 function steer(e){
  const f=fingers.get(e.pointerId)
  if(!f||!playing())return
  const r=stick.getBoundingClientRect()
  const dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2
  const rotated=matchMedia('(orientation:portrait)').matches
  const x=Math.max(-32,Math.min(32,rotated?dy:dx))
  const dir=Math.abs(x)>10?Math.sign(x):0
  set(f,dir?codes[dir>0?1:0]:null)
  stick.dataset.x=dir
  stick.lastChild.style.transform='translateX('+x+'px)'
 }
 stick.onpointerdown=e=>{
  if(!playing()||fingers.has(owner))return
  e.preventDefault()
  owner=e.pointerId
  stick.setPointerCapture(owner)
  fingers.set(owner,{})
  steer(e)
 }
 stick.onpointermove=steer
 stick.onpointercancel=stick.onpointerup=stick.onlostpointercapture=e=>{
  if(e.pointerId!==owner)return
  const f=fingers.get(owner)
  if(f){set(f,null);fingers.delete(owner)}
  owner=null
  center()
 }
 window.addEventListener('orientationchange',reset)
 return {update,reset}
}
