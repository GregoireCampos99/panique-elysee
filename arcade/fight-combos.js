'use strict'
// Numpad directions face right. The same definitions drive input, combat and the guide.
// The first attack opens a short cancel window, the second earns the listed effect.
const wheelCombos=[
 {code:'236',first:1,last:0,name:['Coup de force','Power drive'],travel:35,bonus:4,push:44},
 {code:'214',first:0,last:0,name:['Double pique','Double jab'],reach:26,bonus:3,meter:1},
 {code:'632',first:1,last:1,name:['Marteau-pilon','Pile driver'],bonus:6,stun:.34},
 {code:'412',first:0,last:1,name:['Crochet court','Short hook'],reach:20,bonus:4,lift:195},
 {code:'623',first:0,last:0,name:['Uppercut','Uppercut'],travel:19,bonus:4,lift:260},
 {code:'421',first:1,last:0,name:['Revers','Backhand'],reach:28,bonus:5,stun:.31},
 {code:'41236',first:0,last:0,name:['Percée éclair','Flash rush'],travel:44,bonus:5,meter:2},
 {code:'41236',first:1,last:1,name:['Raz-de-marée','Tidal wave'],travel:36,bonus:7,push:68},
 {code:'63214',first:0,last:1,name:['Tourbillon','Whirlwind'],reach:30,bonus:6,lift:285},
 {code:'63214',first:1,last:0,name:['Retour de flamme','Backfire'],reach:36,bonus:6,stun:.4}
]
function comboEffect(row){
 if(row.lift)return L('Projection','Launch')
 if(row.push)return L('Recul','Knockback')
 if(row.stun)return L('Étourdit','Stun')
 return '+'+row.meter+' Super'
}
const wheelGuide=(()=>{
 let pinned=null,side=0
 const dialog=document.getElementById('comboBook')
 const arrows=(row,facing)=>[...row.code].map(n=>(facing>0?'·↙↓↘←·→':'·↘↓↙→·←')[n]).join('')
 function buttons(touch,i){
  if(!touch)return bindings[i].slice(4,6).map(k=>k.slice(-1))
  return solo?L(['Vif','Fort'],['Quick','Strong']):labels()
 }
 function render(i){
  side=i
  const touch=matchMedia('(any-pointer:coarse)').matches
  const facing=phase==='pause'?fighters[i].f:i?-1:1
  const keys=buttons(touch,i)
  $('comboSide').hidden=solo
  $('comboSide').textContent=sideName(i)+' ⇄'
  $('comboSide').onclick=()=>render(1-i)
  $('comboIntro').textContent=L('Face '+(facing>0?'à droite':'à gauche')+' · Enchaînez les deux coups au contact.',
    'Facing '+(facing>0?'right':'left')+' · Chain the second attack on contact.')
  const pin=phase==='select'||practicing
  const fighter=phase==='select'?selection[i]:fighters[i].id
  const style=signature(fighter)
  const basics=document.getElementById('signatureCombos')
  basics.replaceChildren(...[[style.launch,keys[0]+' › '+keys[0]+' › '+keys[1]],[style.finish,keys[1]+' › '+(touch?labels()[2]:bindings[i][6].slice(-1))]].map(([name,sequence])=>{const tile=document.createElement('div');const title=document.createElement('strong'),line=document.createElement('span');title.textContent=name;line.textContent=sequence;tile.append(title,line);return tile}))
  $('pinHint').hidden=!pin
  $('pinHint').textContent=L('Choisissez un combo à afficher à l’entraînement.','Select a combo to pin it in practice.')
  $('comboRows').replaceChildren(...wheelCombos.map((row,index)=>{
   const tile=document.createElement(pin?'button':'div')
   const title=document.createElement('strong'),effect=document.createElement('small')
   title.textContent=L(...row.name)
   effect.textContent=comboEffect(row)
   const motion=document.createElement('b'),line=document.createElement('span')
   const directions=arrows(row,facing)
   motion.setAttribute('aria-label',directions)
   for(const dir of directions){
    const arrow=document.createElement('i')
    arrow.setAttribute('aria-hidden','true')
    arrow.style.transform='rotate('+'→↘↓↙←'.indexOf(dir)*45+'deg)'
    motion.append(arrow)
   }
   line.append(motion,' + ',keys[row.first],' › ',keys[row.last])
   tile.append(title,effect,line)
   if(pin){
    tile.setAttribute('aria-pressed',pinned===row)
    tile.onclick=()=>{pinned=pinned===row?null:row;render(i);$('comboRows').children[index].focus()}
   }
   return tile
  }))
 }
 function open(){
  render(0)
  dialog.showModal()
  $('closeCombos').focus()
  $('comboRows').scrollTop=0
 }
 function translate(){
  if(dialog.open)render(side)
  $('closeCombos').onclick=()=>dialog.close()
  $('comboTitle').textContent=L('Combos signatures et à la roue','Signature and wheel combos')
  $('closeCombos').setAttribute('aria-label',L('Fermer','Close'))
  $('showCombos').onclick=$('pauseCombos').onclick=open
 }
 function drill(a,touch){
  if(!pinned)return false
  const keys=buttons(touch,a.i)
  const x=a.i?360:120
  const active=a.opening===pinned&&elapsed-a.lastHit<.5
  if(!active&&(elapsed-a.lastHit<.85||a.chargedAt!==null&&elapsed-a.chargedAt<1.5))return true
  box(x-98,45,196,39,'#171329ed')
  hudType(L(...pinned.name).toUpperCase(),x,58,11,sides[a.i])
  if(active)hudType(keys[pinned.last]+' !',x,77,15,'#99ffad')
  else motionHint(arrows(pinned,a.f)+' + '+keys[pinned.first]+' › '+keys[pinned.last],x,76)
  return true
 }
 return {translate,drill,isOpen:()=>dialog.open}
})()

