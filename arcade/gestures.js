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
 document.body.append(stick)
 function drawStick(f,x,y){
  stick.hidden=false
  stick.style.transform=`translate3d(${f.x}px,${f.y}px,0)`
  const dx=f.key===codes[0]?-1:f.key===codes[1]?1:0
  const dy=f.jump?-1:fight&&f.key===codes[3]?1:0
  stick.dataset.x=dx
  stick.dataset.y=dy
  stick.lastChild.style.transform=`translate(${dx?x:0}px,${dy?y:0}px)`
 }
 const pref='gestures-'+canvas.id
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
  stick.hidden=true
 }
 function update(){
  reset()
  const available=coarse.matches&&(!fight||solo)
  const on=available&&enabled
  document.body.classList.toggle('gestures',on)
  const hint=fight?L('Joystick à gauche · glissez ↔ pour marcher, ↑ pour sauter, ↓ pour bloquer. Droite · touchez pour frapper, glissez ↔ pour un coup lourd ou ↑ pour le super.','Left joystick · drag ↔ to move, ↑ to jump, ↓ to guard. Right half · tap for quick, swipe ↔ for heavy or ↑ for super.'):
   L('Joystick · glissez ↔ et maintenez pour courir. Glissez ↑ ou touchez avec un deuxième doigt pour sauter.','Joystick · drag ↔ and hold to run. Swipe ↑ or tap with a second finger to jump.')
  for(const {box,label,button} of panels){
   box.hidden=!available
   label.textContent=on?hint:''
   button.textContent=enabled?L('Afficher les boutons','Show buttons'):L('Activer les gestes','Use gestures')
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
 canvas.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||!document.body.classList.contains('gestures')||!playing())return
  e.preventDefault()
  canvas.setPointerCapture(e.pointerId)
  const rect=canvas.getBoundingClientRect()
  const moving=[...fingers.values()].some(f=>!f.action)
  const action=fight?e.clientX>rect.left+rect.width/2:moving
  if(!action&&moving)return
  const f={x:e.clientX,y:e.clientY,action,used:false,dir:null}
  fingers.set(e.pointerId,f)
  if(!action)drawStick(f,0,0)
  if(action&&!fight)set(f,codes[2])
 })
 canvas.addEventListener('pointermove',e=>{
  const f=fingers.get(e.pointerId)
  if(!f||!playing())return
  let x=e.clientX-f.x,y=e.clientY-f.y
  if(f.action){
   if(fight&&!f.used&&Math.max(Math.abs(x),Math.abs(y))>=18){
    f.used=true
    set(f,y< -14&&-y>Math.abs(x)?codes[6]:codes[5])
   }
   return
  }
  // Follow long drags so the thumb can reverse without returning to the original touch.
  const scale=Math.max(1,Math.hypot(x,y)/32)
  x/=scale
  y/=scale
  f.x=e.clientX-x
  f.y=e.clientY-y
  if(Math.abs(x)>10){
   f.dir=codes[x>0?1:0]
  }else if(Math.abs(x)<5)f.dir=null
  if(y< -18&&!f.jump){
   f.jump=true
   press(codes[2])
  }else if(y> -6&&f.jump){
   f.jump=false
   release(codes[2])
  }
  if(f.jump||f.dir)f.used=true
  set(f,fight&&y>18?codes[3]:f.dir)
  drawStick(f,x,y)
 })
 function end(e){
  const f=fingers.get(e.pointerId)
  if(!f)return
  if(f.jump)release(codes[2])
  if(e.type==='pointerup'&&playing()&&!f.used&&(fight?f.action:!f.action)){
   set(f,codes[fight?4:2])
  }
  set(f,null)
  fingers.delete(e.pointerId)
  if(!f.action)stick.hidden=true
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,end)
 return {update,reset}
}
