'use strict'
// Draw each half from the outside in so both health bars empty towards the portraits.
function hudShape(points,fill,stroke){
 c.beginPath()
 for(const [x,y] of points)c.lineTo(x,y)
 c.closePath();c.fillStyle=fill;c.fill()
 if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}
}
function hudType(label,x,y,size,color,align='center',limit=180){
 c.font='italic 900 '+size+'px Arial, sans-serif'
 c.textAlign=align;c.fillStyle=color;c.fillText(label,x,y,limit)
}
function cornerHud(a){
 const i=a.i,tint=sides[i],ready=a.charge===cost
 const dark='#100e24',gold='#ffdf57'
 const right=x=>i?480-x:x
 c.save()
 if(i){c.translate(480,0);c.scale(-1,1)}
 hudShape([[6,3],[221,3],[221,32],[214,38],[27,38]],dark,'#6b6281')
 hudShape([[40,5],[218,5],[218,16],[40,16]],'#542337')
 const health=c.createLinearGradient(0,5,0,16)
 health.addColorStop(0,'#ffffab');health.addColorStop(.32,'#ffdb3b');health.addColorStop(1,'#ff8424')
 if(a.target){
  for(let j=0;j<dreamHits;j++)box(42+25*j,6,23,9,j<a.hp?health:'#4a3b5f')
 }else{
  box(41,6,176*a.hp/100,9,a.hp<=25?'#ff455c':health)
  for(let j=1;j<=3;j++)box(41+44*j,6,1,9,'#2a123659')
  if(!practicing&&!nightmare)for(let j=0;j<2;j++){
   const x=201+j*10
   hudShape([[x,19],[x+4,23],[x,27],[x-4,23]],wins[i]>j?gold:'#393552','#796d91')
  }
  for(let j=0;j<cost;j++){
   const x=77+j*27
   box(x,29,25,6,a.charge>j?ready?gold:tint:'#413d5d')
   if(a.charge>j)box(x,29,25,1,'#fffeeb')
  }
 }
 // A cropped, inward-facing image of the fighter in a slanted frame.
 const rim=[[3,2],[48,2],[39,41],[3,41]]
 hudShape(rim,tint,'#211533')
 hudShape([[5,4],[45,4],[37,39],[5,39]],i?'#772541':'#194480')
 c.clip()
 for(let j=0;j<7;j++)box(4,6+j*5,40,2,'#ffffff19')
 if(a.id===1||a.id===6)c.drawImage(a.id===1?chiracHead:villepinHead,7,3,33,36)
 else{if(i){c.translate(48,0);c.scale(-1,1)}if(a.target)drawNemesis(a.target.art,24,42,1.32);else sprite(a.id,24,43,a.id===12?1.02:a.id===8?1.16:1.49,0,i?-1:1)}
 c.restore()
 const align=i?'right':'left'
 hudType(fighterName(a).toUpperCase(),right(48),27,11.5,'#fff9ed',align,a.target?121:145)
 if(a.target){
  hudType(L('CAUCHEMAR','NIGHTMARE'),right(48),36,8.5,tint,align)
  hudType(a.hp+' / '+dreamHits,right(194),32,13,gold)
 }else hudType('SUPER',right(45),36,8.5,ready?gold:tint,align)
}
function drawFightHud(compact,mobile,h){
 const dark='#100e24'
 for(const a of fighters)cornerHud(a)
 hudShape([[215,2],[265,2],[260,34],[254,39],[226,39],[220,34]],dark,'#ffa840')
 const timer=practicing||nightmare?'∞':Math.max(0,Math.ceil(time))
 hudType(practicing?L('ESSAI','DRILL'):nightmare?L('RÊVE','DREAM'):'K.O.',240,12,9,'#ffc755')
 hudType(timer,240,32,23,timer<=10?'#ff6073':'#fff7da')
 if(knockout)return
 for(const a of fighters)if(a.move?.n===2&&a.move.t<.55){
  const x=a.i?344:130
  hudShape([[x-92,43],[x+94,43],[x+86,62],[x-100,62]],'#ffda49',dark)
  hudType('★ SUPER · '+moveName(a.id,2).toUpperCase(),x-3,56,12,dark,'center',171)
 }
 for(const a of fighters){
  if(a.target)continue
  const ready=a.charge===cost
  const button=$('pad'+a.i+'6')
  if(button){button.disabled=!ready;button.classList.toggle('ready',ready)}
  if(!a.i&&solo){
   const superButton=document.querySelector('.retroFight .act6')
   if(superButton)superButton.disabled=!ready
  }
  const cue=a.chargedAt!==null&&elapsed-a.chargedAt<1.5
  if(cue)superCue(a,h+2,compact)
  const showCombo=!(a.move?.n===2&&a.move.t<.55)&&a.hits>1&&elapsed-a.lastHit<.85
  if(showCombo){
   const x=a.i?(compact?441:472):8,y=cue?71:47
   const dir=a.i?-1:1,align=a.i?'right':'left'
   c.save();c.translate(x,y)
   hudShape([[0,0],[dir*106,0],[dir*96,19],[0,19]],'#190d30ee',sides[a.i])
   hudType(a.hits+'× COMBO',dir*5,15,16,'#ffdf57',align)
   if(a.finish){
    box(dir===1?0:-90,19,90,13,sides[a.i])
    hudType(a.finish,dir*4,29,10,dark,align,82)
   }
   c.restore()
  }
 }
 if(intro>0)return
 if(!practicing&&!nightmare){
  for(const a of fighters){
   if(!a.move||a.move.n!==2||a.move.sent||solo&&!a.i)continue
   const x=a.i?120:360
   box(x-46,69,92,16,'#1c1336')
   hudType(L('SAUTEZ !','JUMP!'),x,81,12,'#ffdf57')
  }
  return
 }
 // Keep the practice guide clear of jumps and the two finisher animations.
 if(bursts.length||fighters.some(a=>a.y<ground||a.move?.n===2))return
 const a=fighters[0],touch=mobile||document.body.classList.contains('sharedRing')
 const guide=moveGuide(a.f,touch)
 if(nightmare){
  const hint=a.charge===cost?(touch?L('Touchez Super','Tap Super'):'H · Super'):guide[0]
  box(300,46,164,17,'#171329df')
  hudType(hint,382,58,11,cream)
  return
 }
 if(wheelGuide.drill(a,touch)){
  if(!solo)wheelGuide.drill(fighters[1],touch)
  return
 }
 // Group normal strings and their quarter-circle variants beside the timer.
 if(fighters.some(f=>elapsed-f.lastHit<.85||f.chargedAt!==null&&elapsed-f.chargedAt<1.5))return
 const style=signature(a.id)
 for(let i=0;i<2;i++){
  const x=i?362:112
  const title=i?style.finish:style.launch
  hudShape([[x-93,44],[x+99,44],[x+90,85],[x-102,85]],'#171329de',sides[i])
  hudType(title.toUpperCase(),x,55,10,sides[i],'center',155)
  hudType(guide[i],x,68,11,'white','center',175)
  motionHint(guide[i+2],x,81)
 }
}
function motionHint(label,x,y){
 const arrows=label.split(' ')[0],keys=label.slice(arrows.length)
 const span=arrows.length*13+1
 c.save()
 c.font='italic 900 11px Arial,sans-serif'
 const width=Math.min(180-span,c.measureText(keys).width),left=x-(width+span)/2
 for(let i=0;i<arrows.length;i++){
  c.save()
  c.translate(left+6+i*13,y-4)
  c.rotate('→↘↓↙←'.indexOf(arrows[i])*Math.PI/4)
  c.beginPath()
  c.moveTo(-5,0);c.lineTo(5,0);c.lineTo(1,-4);c.moveTo(5,0);c.lineTo(1,4)
  c.strokeStyle='#ffe173';c.lineWidth=1.6;c.stroke()
  c.restore()
 }
 hudType(keys,left+span,y,11,'#ffe173','left',180-span)
 c.restore()
}

