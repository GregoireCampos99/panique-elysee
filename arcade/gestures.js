// The move and action groups track separate fingers so they can be held together.
function touchControls(canvas, fight, codes, release, playing, onStick){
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
 if(fight){
  for(let n=0;n<8;n++){
   const arrow=document.createElement('i')
   arrow.style.setProperty('--angle',n*45+'deg')
   arrow.setAttribute('aria-hidden','true')
   movement.append(arrow)
  }
  movement.insertAdjacentHTML('beforeend','<b aria-hidden="true"></b>')
 }else movement.innerHTML='<span aria-hidden="true">◀</span><span aria-hidden="true">▶</span><b aria-hidden="true"></b>'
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
  ['Saut','Jump'],['Garde','Block'],['Vif','Quick','Coup vif','Quick hit'],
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
   release(codes[n],false)
  }
 }
 const buttons=new Map()
 for(const n of fight?[2,3,4,5,6]:[2]){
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
   if(!alreadyHeld)press(codes[n],false)
   button.classList.add('pressed')
  }
  button.onpointerup=button.onpointercancel=button.onlostpointercapture=e=>releasePointer(e.pointerId)
 }
 let movePointer=null,direction=0,sector=-1
 function tilt(x,y){
  const distance=Math.hypot(x,y)
  const next=distance<10?-1:(Math.round(Math.atan2(y,x)*4/Math.PI)+8)%8
  if(next!==sector){
   if(sector!==-1)movement.children[sector].classList.remove('lit')
   sector=next
   if(next!==-1)movement.children[next].classList.add('lit')
   const angle=next*Math.PI/4
   onStick(next<0?0:Math.round(Math.cos(angle)),next<0?0:Math.round(Math.sin(angle)))
  }
  const k=sector<0?0:Math.min(1,36/distance)
  movement.style.setProperty('--travel',x*k+'px')
  movement.style.setProperty('--rise',y*k+'px')
 }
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
  if(fight){
   const dx=e.clientX-bounds.left-bounds.width/2,dy=e.clientY-bounds.top-bounds.height/2
   tilt(rotated?dy:dx,rotated?-dx:dy)
   return
  }
  const offset=rotated?e.clientY-(bounds.top+bounds.height/2):e.clientX-(bounds.left+bounds.width/2)
  setDirection(Math.abs(offset)>8?Math.sign(offset):0)
  const travel=Math.max(-28,Math.min(28,offset))
  movement.style.setProperty('--travel',travel+'px')
 }
 function clearMovement(){
  const pointer=movePointer
  movePointer=null
  if(fight)tilt(0,0)
  else setDirection(0)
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
  movement.setAttribute('aria-label',fight?L('Joystick 8 directions','Eight-way joystick'):L('Joystick horizontal','Horizontal joystick'))
  const hint=fight?L('Joystick pour avancer, reculer et faire des combos. Touchez Saut ou maintenez Garde.',
   'Use the wheel to move left or right and perform combos. Tap Jump or hold Block.'):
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
