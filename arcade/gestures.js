// The move and action groups track separate fingers so they can be held together.
function touchControls(canvas, fight, codes, release, playing){
 const coarse=matchMedia('(any-pointer:coarse)')
 const fingers=new Map(),panels=[]
 const surface=canvas.closest('section')
 for(const type of ['selectstart','contextmenu','dragstart']){
  surface.addEventListener(type,e=>e.preventDefault())
 }
 const pad=document.createElement('div')
 pad.className='fixedPad'
 const movement=document.createElement('div')
 movement.className='retroMove'
 movement.innerHTML='<span aria-hidden="true">◀</span><span aria-hidden="true">▶</span><b aria-hidden="true"></b>'
 movement.setAttribute('role','group')
 const actions=document.createElement('div')
 actions.className='retroActions'+(fight?' retroFight':'')
 pad.append(movement,actions)
 surface.append(pad)
 for(const area of [pad,canvas]){
  area.addEventListener('touchend',e=>{
   if(e.cancelable&&playing())e.preventDefault()
  },{passive:false})
 }

 const labels=[
  null,null,
  ['Saut','Jump'],['Garde','Guard'],['Vif','Quick','Coup vif','Quick hit'],
  ['Fort','Strong','Coup fort','Strong hit'],['Super','Super']
 ]
 function hasInput(n){
  return [...fingers.values()].includes(n)
 }
 function releasePointer(pointerId){
  const n=fingers.get(pointerId)
  if(n===undefined)return
  fingers.delete(pointerId)
  if(!hasInput(n)){
   buttons.get(n).classList.remove('pressed')
   release(codes[n])
  }
 }
 const buttons=new Map()
 for(const n of fight?[2,4,6,5,3]:[2]){
  const button=document.createElement('button')
  button.type='button'
  button.className='act'+n
  actions.append(button)
  buttons.set(n,button)
  button.onpointerdown=e=>{
   if(!playing()||button.disabled)return
   e.preventDefault()
   button.setPointerCapture(e.pointerId)
   const alreadyHeld=hasInput(n)
   fingers.set(e.pointerId,n)
   if(!alreadyHeld)press(codes[n])
   button.classList.add('pressed')
  }
  button.onpointerup=button.onpointercancel=button.onlostpointercapture=e=>releasePointer(e.pointerId)
 }
 let movePointer=null,direction=0
 function setDirection(next){
  if(direction===next)return
  if(direction)release(codes[direction<0?0:1])
  direction=next
  if(direction)press(codes[direction<0?0:1])
  movement.dataset.direction=String(direction)
 }
 function steer(e){
  if(e.pointerId!==movePointer||!playing())return
  const bounds=movement.getBoundingClientRect()
  // The game surface rotates clockwise on portrait phones.
  const rotated=matchMedia('(orientation:portrait)').matches
  const offset=rotated?e.clientY-(bounds.top+bounds.height/2):e.clientX-(bounds.left+bounds.width/2)
  setDirection(Math.abs(offset)>8?Math.sign(offset):0)
  const travel=Math.max(-28,Math.min(28,offset))
  movement.style.setProperty('--travel',travel+'px')
 }
 function clearMovement(){
  const pointer=movePointer
  movePointer=null
  setDirection(0)
  movement.style.setProperty('--travel','0px')
  if(pointer!==null&&movement.hasPointerCapture(pointer))movement.releasePointerCapture(pointer)
 }
 movement.onpointerdown=e=>{
  if(movePointer!==null||!playing())return
  e.preventDefault()
  movePointer=e.pointerId
  movement.setPointerCapture(movePointer)
  steer(e)
 }
 movement.onpointermove=steer
 movement.onpointerup=movement.onpointercancel=movement.onlostpointercapture=e=>{
  if(e.pointerId===movePointer)clearMovement()
 }
 function reset(){
  clearMovement()
  for(const pointerId of fingers.keys())releasePointer(pointerId)
 }
 function update(){
  reset()
  const available=coarse.matches&&(!fight||solo)
  document.body.classList.toggle('gestures',available)
  document.body.classList.toggle('sharedRing',fight&&coarse.matches&&!solo)
  for(const [n,button] of buttons){
   const [fr,en,longFr=fr,longEn=en]=labels[n]
   button.textContent=L(fr,en)
   button.setAttribute('aria-label',L(longFr,longEn))
  }
  movement.setAttribute('aria-label',L('Joystick horizontal','Horizontal joystick'))
  const hint=fight?L('Joystick pour bouger. Maintenez Saut ou Garde. Vif → Vif → Fort pour projeter. Fort → Super à pleine charge.',
   'Move with the joystick. Hold Jump or Guard. Quick → Quick → Strong to launch. Strong → Super with a full meter.'):
   L('Glissez le joystick à gauche ou à droite pour courir. Maintenez Saut pour sauter.',
    'Slide the joystick left or right to run. Hold Jump to jump.')
  for(const {box,label} of panels){
   box.hidden=!available
   label.textContent=hint
  }
  if(!fight&&available){
   const instructions=document.querySelector('#instructions')
   instructions.textContent=hint+' '+instructions.dataset.rules
  }
 }
 for(const id of fight?['next']:['proceed','resume']){
  const box=document.createElement('div'),label=document.createElement('p')
  box.className='gestureOptions'
  box.append(label)
  document.getElementById(id).before(box)
  panels.push({box,label})
 }
 coarse.addEventListener('change',update)
 window.addEventListener('orientationchange',reset)
 window.addEventListener('blur',reset)
 return {update,reset,jumpHeld:()=>hasInput(2)}
}
