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
 stick.innerHTML='<i>◀</i><i>▶</i><i>▲</i>'+(fight?'<i>▼</i>':'')+'<b></b>'
 const pad=document.createElement('div')
 pad.className='fixedPad'
 surface.append(pad)
 stick.hidden=false
 pad.append(stick)
 const actionKeys=fight?[4,5,6]:[2]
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
  stick.dataset.x=stick.dataset.y=0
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
  for(const f of fingers.values()){set(f,null);if(f.jump)release(codes[2])}
  fingers.clear()
  center();buttons.forEach(b=>b.classList.remove("pressed"))
 }
 function update(){
  reset()
  const available=coarse.matches&&(!fight||solo)
  const on=available&&enabled
  document.body.classList.toggle('gestures',on)
  document.body.classList.toggle('sharedRing',fight&&coarse.matches&&!solo)
  buttons.forEach((b,i)=>b.textContent=fight?L(['Vif','Fort','Super'],['Quick','Strong','Super'])[i]:L('Saut','Jump'))
  const hint=fight?L('Joystick ↔ pour marcher, ↑ pour sauter, ↓ pour bloquer. Vif ou Fort pour frapper. Super à 5 points.','Joystick ↔ to move, ↑ to jump, ↓ to block. Tap Quick or Strong. Super costs 5 points.'):
   L('Joystick ↔ pour courir. Touchez Saut ou poussez ↑ pour sauter.','Move the joystick ↔ to run. Tap Jump or push ↑ to jump.')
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
  const scale=Math.max(1,Math.hypot(dx,dy)/32)
  const x=(rotated?dy:dx)/scale,y=(rotated?-dx:dy)/scale
  const dir=Math.abs(x)>10?Math.sign(x):0
  const guard=fight&&y>17
  if(y< -17&&!f.jump){press(codes[2]);f.jump=true}
  else if(y> -8&&f.jump){release(codes[2]);f.jump=false}
  set(f,guard?codes[3]:dir?codes[dir>0?1:0]:null)
  stick.dataset.x=guard?0:dir
  stick.dataset.y=guard?1:f.jump?-1:0
  stick.lastChild.style.transform=`translate(${x}px,${y}px)`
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
  if(f){if(f.jump)release(codes[2]);set(f,null);fingers.delete(owner)}
  owner=null
  center()
 }
 window.addEventListener('orientationchange',reset)
 return {update,reset}
}
