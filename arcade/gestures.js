// Each thumb keeps its role even when it crosses the middle of the canvas.
function touchControls(canvas, fight, codes, release, playing){
 const coarse=matchMedia('(pointer:coarse)')
 const fingers=new Map(), panels=[]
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
 }
 function update(){
  reset()
  const available=coarse.matches&&(!fight||solo)
  const on=available&&enabled
  document.body.classList.toggle('gestures',on)
  const hint=fight?L('Gauche · glissez ↔ pour marcher, ↑ pour sauter, ↓ pour bloquer. Droite · touchez pour frapper, glissez ↔ pour un coup lourd ou ↑ pour le super.','Left half · drag ↔ to move, ↑ to jump, ↓ to guard. Right half · tap for quick, swipe ↔ for heavy or ↑ for super.'):
   L('Glissez ↔ et maintenez pour courir. Glissez ↑ ou touchez avec un deuxième doigt pour sauter.','Drag ↔ and hold to run. Swipe ↑ or tap with a second finger to jump.')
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
  const action=fight?e.clientX>rect.left+rect.width/2:fingers.size>0
  const f={x:e.clientX,y:e.clientY,action,used:false,dir:null}
  fingers.set(e.pointerId,f)
  if(action&&!fight)set(f,codes[2])
 })
 canvas.addEventListener('pointermove',e=>{
  const f=fingers.get(e.pointerId)
  if(!f||!playing())return
  const x=e.clientX-f.x,y=e.clientY-f.y
  if(f.action){
   if(fight&&!f.used&&Math.max(Math.abs(x),Math.abs(y))>=18){
    f.used=true
    set(f,y< -14&&-y>Math.abs(x)?codes[6]:codes[5])
   }
   return
  }
  if(Math.abs(x)>10){
   f.dir=codes[x>0?1:0]
   f.x=e.clientX-Math.sign(x)*10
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
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,end)
 return {update,reset}
}
