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
  ['◀','◀','Gauche','Left'],['▶','▶','Droite','Right'],
  ['Saut','Jump'],['Garde','Protect'],['Vif','Quick','Coup vif','Quick hit'],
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
 for(const n of fight?[0,1,2,4,6,5,3]:[0,1,2]){
  const button=document.createElement('button')
  button.type='button'
  button.className='act'+n
  const group=n<2?movement:actions
  group.append(button)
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
 function reset(){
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
  const hint=fight?L('Déplacez-vous avec les flèches à gauche. À droite, maintenez Saut ou Garde, ou touchez Vif, Fort ou Super.',
   'Move with the arrows on the left. On the right, hold Jump or Protect, or tap Quick, Strong or Super.'):
   L('Maintenez les flèches à gauche pour courir et le bouton Saut à droite pour sauter.',
    'Hold the arrows on the left to run and the Jump button on the right to jump.')
  for(const {box,label} of panels){
   box.hidden=!available
   label.textContent=hint
  }
  if(!fight&&available){
   const instructions=document.querySelector('#instructions')
   instructions.textContent=hint+' '+instructions.dataset.rules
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
 window.addEventListener('orientationchange',reset)
 window.addEventListener('blur',reset)
 return {update,reset,jumpHeld:()=>hasInput(2)}
}
