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
 stick.innerHTML='<i>◀</i><i>▶</i><i>▲</i><i>▼</i><b></b>'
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
 const actionKeys=fight?[4,5,6]:[]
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
 function set(f,key){
  if(f.key===key)return
  const old=f.key
  f.key=key
  if(old&&![...fingers.values()].some(other=>other.key===old))release(old)
  if(key)press(key)
 }
 function reset(){
  for(const f of fingers.values()){if(f.jump)release(codes[2]);set(f,null)}
  fingers.clear()
  center();buttons.forEach(b=>b.classList.remove("pressed"))
 }
 function update(){
  reset()
  const available=coarse.matches&&(!fight||solo)
  const on=available
  document.body.classList.toggle('gestures',on)
  document.body.classList.toggle('sharedRing',fight&&coarse.matches&&!solo)
  buttons.forEach((b,i)=>b.textContent=L(['Vif','Fort','Super'],['Quick','Strong','Super'])[i])
  const hint=fight?L('← → Déplacement · ↑ Saut · ↓ Garde','← → Move · ↑ Jump · ↓ Guard'):
   L('← → Déplacement · ↑ Saut · ↓ Frein','← → Move · ↑ Jump · ↓ Stop')
  for(const {box,label} of panels){
   box.hidden=!available
   label.textContent=hint
  }
  if(!fight&&available){
   const el=document.querySelector('#instructions')
   el.textContent=(on?hint:L('Maintenez une flèche et touchez Saut.','Hold an arrow and tap Jump.'))+' '+el.dataset.rules
  }
 }
 for(const id of fight?['launch','next']:['proceed','resume']){
  const box=document.createElement('div'),label=document.createElement('p')
  box.className='gestureOptions'
  box.append(label)
  document.getElementById(id).before(box)
  panels.push({box,label})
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
  const y=Math.max(-32,Math.min(32,rotated?-dx:dy))
  const dir=Math.abs(x)>10?Math.sign(x):0
  const vertical=Math.abs(y)>17?Math.sign(y):0
  const guard=vertical>0
  const jump=y<(f.jump?-8:-14)
  if(jump&&!f.jump)press(codes[2])
  if(!jump&&f.jump)release(codes[2])
  f.jump=jump
  set(f,guard?codes[3]:dir?codes[dir>0?1:0]:null)
  stick.dataset.x=guard?0:dir
  stick.dataset.y=vertical
  stick.lastChild.style.transform='translate('+x+'px,'+y+'px)'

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
 return {update,reset,jumpHeld:()=>fingers.get(owner)?.jump===true}
}
