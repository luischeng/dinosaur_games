const assert=require('node:assert/strict')
const create=require('./wechat/trail.js')
const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})
for(let id=0;id<4;id++){
 const random=Math.random
 Math.random=()=>id/4
 let data,game
 const state=()=>JSON.parse(data)
 const boot=()=>{game=create(ctx,()=>data,(_,v)=>data=v);game.draw()}
 function tap(x=480,y=463){game.press(x,y);game.release();game.draw()}
 function wait(n){for(let i=0;i<n;i++){game.tick(.05);game.draw()}}
 boot()
 tap()
 for(let i=0;i<14;i++)game.tick(.05)
 game.draw();tap(480,316)
 for(let i=0;i<25;i++)game.tick(.05)
 game.draw()
 for(let i=0;i<6;i++)tap()
 for(let i=0;i<27;i++)game.tick(.05)
 game.draw()
 for(let i=0;i<4;i++)tap()
 assert.equal(state().lead,id)
 Math.random=random
 for(let l=0;l<5;l++){
   tap(165+Math.min(l,3)*210,475)
   if(l>=3){
     tap();wait(65)
     for(let j=0;j<4;j++)tap(325+j*142,436-j*56)
   }
   tap()
   assert.equal(state().step,'fight')
   if(!l){wait(400);assert.equal(state().step,'lost');tap()}
   boot();game.pause();wait(300);tap(480,260)
   for(let i=0;i<1400&&state().step==='fight';i++){
     if(i%10===0){tap(850,465);tap(270,465)}
     if(i>=62&&(i-62)%[78,67,62,57][Math.min(l,3)]===0)tap(705,465)
     wait(1)
   }
   if(l>=3){assert.equal(state().step,'crane');tap();wait(45)}
   if(l===1||l===3){boot();tap(l===1?208:344,460);boot();tap()}
   if(l>=3){tap();wait(45)}
   assert.equal(state().step,'won',JSON.stringify(state()))
   tap()
 }
 assert.equal(new Set(state().team).size,3)
 assert.equal(state().relics,2)
 tap(838,153);boot();assert.equal(state().relics,1)
 console.log('OK',data)
}
