'use strict'
// A 46 × 50 puppet head. Fill each row on pixel centres, without blended edges.
const [chiracHead,maskedHead,villepinHead]=(()=>{
 const canvas=document.createElement('canvas')
 canvas.width=46;canvas.height=50
 const ctx=canvas.getContext('2d')
 const ink='#271833',dark='#683544',fold='#9d4c4a',shade='#c66a5e',warm='#eb9277'
 const skin='#f9ae8e',light='#ffcfaa',shine='#ffe1bb',rose='#ef908d'
 function fill(color,...points){
  ctx.fillStyle=color
  for(let y=.5;y<50;y++){
   const row=[]
   for(let i=0,j=points.length-2;i<points.length;j=i,i+=2){
    const x1=points[j],y1=points[j+1],x2=points[i],y2=points[i+1]
    if((y1>y)!==(y2>y))row.push(Math.round(x1+(x2-x1)*(y-y1)/(y2-y1)))
   }
   row.sort((a,b)=>a-b)
   for(let i=0;i<row.length;i+=2)ctx.fillRect(row[i],y-.5,row[i+1]-row[i],1)
  }
 }
 function dot(color,x,y,w=1,h=1){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 // Silhouette, ears, hair and the rolls under the chin.
 fill(ink,8,14,9,8,14,3,20,1,29,1,35,3,39,8,40,15,43,13,46,14,45,21,41,26,39,26,44,34,44,40,41,43,34,45,30,49,18,49,12,46,9,44,4,43,1,40,0,35,5,25,5,14,6,12)
 fill(dark,9,16,10,8,16,4,25,2,34,4,38,8,39,17,43,14,45,15,44,21,40,25,38,25,43,35,43,39,40,42,34,44,28,48,20,48,13,45,5,42,2,39,2,35,6,25,6,14)
 fill(warm,38,18,43,14,45,15,44,20,41,24,38,25)
 fill(light,38,19,42,15,44,15,44,18,43,17,42,17,39,21)
 fill(fold,39,21,42,17,43,19,42,22,41,21,40,23)
 dot(light,40,23,2);dot(skin,6,14,2,6)
 fill('#524049',35,6,38,9,39,16,36,20,35,17)
 dot('#8d7470',37,10,1,5);dot('#a1887f',38,13,1,3)
 fill(shade,9,15,10,9,15,4,21,2,29,2,34,4,37,9,37,19,39,28,42,34,42,39,38,42,31,43,26,46,17,46,12,44,5,41,2,38,3,33,7,24,6,19)
 fill(skin,9,15,10,9,15,4,21,2,29,2,34,4,36,9,36,19,38,28,40,35,38,39,32,40,27,43,16,43,12,42,7,41,4,38,4,33,7,26,6,20)
 fill(light,9,13,11,8,16,4,22,2,28,2,33,4,35,8,36,13,34,15,29,11,22,9,19,12,13,12)
 fill(shine,13,8,17,5,23,3,28,4,20,5)
 fill(warm,25,4,32,6,35,9,33,13,27,10,24,10,22,12,23,7)
 // Raised brows and low, asymmetrical eyelids.
 fill(shade,9,13,15,9,18,9,21,6,19,14,16,17,9,17)
 fill(fold,10,16,14,13,17,12,19,12,18,15,15,17,10,17)
 fill(dark,10,12,12,9,17,8,16,10)
 fill('#795657',11,11,13,9,17,8,15,10)
 dot('#b9917c',14,9,2)
 fill(shade,22,11,24,9,32,12,35,15,33,18,28,19,25,16)
 fill(fold,23,12,30,15,34,16,32,18,26,17)
 fill(dark,23,8,27,8,32,11,32,12,28,11,24,10)
 dot('#987875',25,9,3);dot('#ae9083',28,10,2)
 fill('#ffdfd6',12,16,16,13,18,13,17,15)
 fill('#ffdad1',25,13,31,17,27,17,25,16)
 dot(ink,14,14,3,2);dot(ink,15,13,2);dot(shine,16,14)
 dot(ink,26,15,3,2);dot(ink,26,14,1);dot(shine,27,15)
 fill(rose,9,17,13,17,18,15,17,18,13,20,11,19)
 fill('#c06571',10,17,14,17,18,15,16,17,13,18)
 fill(rose,24,16,27,18,33,18,31,21,27,21,25,19)
 fill('#ad5468',24,16,28,18,32,18,30,19,27,19)
 dot('#ffb7ae',27,19,4);dot(light,11,18,3)
 // Cheekbones, nasolabial folds, broad jowls.
 fill(light,7,21,10,19,13,20,16,18,13,23,9,26,6,29)
 fill(light,24,20,30,22,35,19,37,22,35,26,31,25)
 dot(shine,8,21,3);dot(shine,33,22,3)
 fill(warm,5,29,10,25,8,31,7,36,10,41,6,40,3,37)
 fill(warm,31,25,36,23,38,30,41,34,40,38,35,41,31,41,35,36,35,31)
 fill(shade,32,26,36,29,37,35,35,39,30,42,28,41,33,37,34,33)
 fill(shade,13,23,9,26,7,31,8,36,12,38,10,34,11,29,15,26)
 fill(fold,13,24,9,28,8,32,10,30,13,27,16,27)
 fill(fold,23,25,27,24,31,27,34,31,34,36,31,38,32,33,29,29)
 fill(light,12,28,16,26,24,26,29,29,31,32,25,30,21,31,18,29,13,30,10,33)
 fill(shade,10,32,14,30,20,31,24,30,30,31,33,35,29,39,20,38,15,39,10,36)
 // Long crooked nose with a dark underside.
 fill(shade,20,6,22,11,23,17,22,20,25,22,26,25,20,29,15,28,12,25,13,21,17,16)
 fill(skin,20,7,21,12,23,14,21,20,24,22,23,24,18,26,14,24,13,21,16,19,19,14)
 fill(light,21,6,20,13,18,18,15,21,13,21,17,16,19,9)
 fill(fold,13,22,16,24,20,24,20,26,24,23,25,25,21,27,17,28,14,26)
 fill(dark,19,27,22,24,25,24,24,26,22,26)
 dot(dark,12,25,2);dot(light,22,22,3);dot(shine,15,20,2)
 // Drooping pink lips and cleft chin.
 fill('#9a3d5a',10,34,14,31,19,32,22,31,29,33,31,35,29,37,18,36,12,37)
 fill('#521831',10,34,14,32,18,33,22,32,29,33,31,35,25,34,15,34,11,35)
 fill('#e58ab0',11,35,13,33,21,34,24,33,30,35,28,37,22,37,18,36,11,36)
 dot('#ffbbcb',13,34,5);dot('#ffbbcb',23,34,3);dot('#b85883',20,35,1,2)
 fill(light,10,39,15,38,20,39,24,38,29,39,32,37,30,41,23,40,19,41,16,40,12,41)
 fill(shade,11,41,16,42,19,41,23,42,30,41,27,44,20,45,15,44)
 const plain=document.createElement('canvas')
 plain.width=46;plain.height=50
 plain.getContext('2d').drawImage(canvas,0,0)
 // The mask leaves the same tired eyes visible. Lift one corner of the smile.
 fill('#8f192b',7,11,15,9,21,11,31,8,38,11,36,18,32,21,27,21,21,17,16,21,10,22,7,19)
 fill('#ff4130',7,11,15,8,21,11,31,8,38,11,36,17,32,20,27,20,21,16,16,20,10,21,7,18)
 fill('#ff8464',8,11,14,8,20,10,15,10,8,13)
 fill('#ff8464',22,11,31,8,37,10,31,10)
 fill(ink,10,16,13,13,19,13,16,17,12,18)
 fill(ink,23,13,29,12,34,14,30,17,26,17)
 dot(light,12,15,3,2);dot('#fff7e9',15,14)
 dot(light,28,14,4,1);dot(light,28,15,3,1)
 fill(skin,10,32,16,30,25,31,30,32,30,36,25,38,16,37,10,36)
 fill(shade,10,33,13,34,24,34,30,32,25,36,16,37,12,36)
 fill(dark,10,33,17,34,25,33,31,31,28,34,20,35,13,35)
 dot(light,16,35,8)
 const masked=document.createElement('canvas')
 masked.width=46;masked.height=50
 masked.getContext('2d').drawImage(canvas,0,0)
 ctx.clearRect(0,0,46,50)
 // Villepin puppet, swept hair, long nose and lopsided grin.
 const silver='#b3a9bd',grey='#62526a',white='#fff3ed'
 fill(ink,3,17,6,8,5,5,12,2,27,0,36,2,41,6,41,12,45,16,43,24,39,28,36,35,33,42,27,48,18,48,12,43,9,36,7,30,3,26,1,20)
 fill(grey,4,17,7,9,6,6,15,3,30,2,39,6,40,13,44,17,42,23,36,27,8,30,3,24)
 fill(silver,4,17,8,9,6,6,13,3,28,1,36,3,40,7,36,9,43,17,41,22,37,23,31,10,22,13,12,10,7,28,3,23)
 for(let j=0;j<6;j++){
  const x=10+j*4
  fill(white,x,5,x+5,3,x+2,6,22+j,11)
 }
 for(let j=0;j<3;j++){
  fill('#e3d6dd',34,10+j*3,42,16+j*3,39,16+j*3)
  fill('#ede0de',5,14+j*3,10,11+j*3,6,20+j*3)
 }
 fill(dark,9,24,13,9,23,12,33,9,38,24,34,39,27,47,19,47,12,41)
 fill(shade,10,25,14,10,23,13,32,10,37,24,33,38,27,45,19,45,13,40)
 fill(warm,12,24,15,11,23,13,31,11,35,24,31,37,26,43,19,43,14,38)
 fill(rose,15,12,24,14,31,12,32,18,15,19)
 dot(skin,17,16,12);dot(fold,18,18,10)
 for(const x of [13,25]){
  fill(fold,x,25,x+2,21,x+8,20,x+9,25,x+6,28,x+2,27)
  fill(dark,x,23,x+4,20,x+9,21,x+4,22)
  dot(white,x+2,23,5,2);dot('#5d522a',x+4,22,3,3);dot(white,x+5,22)
  dot(skin,x+3,28,4)
 }
 fill(fold,21,23,24,22,28,32,23,35,20,32)
 fill(skin,21,23,23,22,25,32,22,33)
 fill(dark,14,36,15,32,20,29,16,34)
 fill(fold,27,29,33,32,34,36,31,33)
 fill(ink,15,37,26,36,32,34,29,39,23,41,19,40)
 dot(white,20,39,7);dot(light,20,42,6)
 return [plain,masked,canvas]
})()
const chiracPortrait=chiracHead.toDataURL()
