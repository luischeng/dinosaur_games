const assert=require('node:assert/strict')
const create=require('./wechat/trail.js')
const labels=new Set()
const ctx=new Proxy({fillText(v){labels.add(v)},createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})
for(let id=0;id<4;id++){
 const random=Math.random
 Math.random=()=>id/4
 let data,game
 const state=()=>JSON.parse(data)
 const boot=()=>{game=create(ctx,()=>data,(_,v)=>data=v);game.draw()}
 function tap(x=480,y=463){game.press(x,y);game.release();game.draw()}
 function wait(n){for(let i=0;i<n;i++){game.tick(.05);game.draw()}}
 function cross(phase,end){
   assert.equal(state().step,phase)
   boot()
   game.pause();wait(10);tap(480,260)
   if(id===0){
     labels.clear()
     if(phase==='trail'){
       const check=v=>{labels.clear();game.draw();assert(labels.has(v))}
       game.press(152,463,7)
       game.press(802,463,9);game.release(9);check('前进中')
       game.release(7);check('前进')
       game.press(152,463,7);game.slide(300,463,7);check('前进')
       game.press(152,463,7);game.pause();game.draw();tap(480,260);check('前进')
       game.press(152,463,7)
     }
     wait(54)
     assert(labels.has(phase==='trail'?'碰到树干啦，靠近时点跳跃':'零件滚过来了！靠近再跳'))
   }
   for(let i=0;i<1800&&state().step===phase;i++){
     labels.clear();wait(1)
     if(labels.has('跳！')){game.press(802,463,9);game.release(9)}
     if(labels.has('停下！等探照灯移开')&&labels.has('前进中'))game.release(7)
     if(labels.has('前进')&&(labels.has('绿灯！现在通过')||labels.has('按住前进，松手停下')))game.press(152,463,7)
   }
   assert.equal(state().step,end)
 }
 boot()
 tap()
 for(let i=0;i<14;i++)game.tick(.05)
 game.draw();tap(480,316)
 for(let i=0;i<25;i++)game.tick(.05)
 game.draw()
 for(let i=0;i<6;i++)tap()
 for(let i=0;i<74;i++)game.tick(.05)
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
   if(!l){
     cross('trail','ambush')
     tap()
   }
   assert.equal(state().step,'fight')
   if(!l){
     for(let i=0;i<100&&state().step==='fight';i++){tap(849,465);wait(8)}
     assert.equal(state().step,'reinforce')
     assert.equal(state().milestone,2)
     tap();wait(400);assert.equal(state().step,'lost');tap()
     boot();assert.equal(state().step,'farm');tap();boot();assert.equal(state().step,'rested');tap(340,464)
   }
   boot();game.pause();wait(300);tap(480,260)
   let warningFrames=0
   for(let i=0;i<1400&&state().step==='fight';i++){
     labels.clear();game.draw()
     if(i%10===0){tap(850,465);tap(270,465)}
     warningFrames=labels.has('红区！快闪避')?warningFrames+1:0
     if(warningFrames===6)tap(705,465)
     wait(1)
   }
   if(!l){
     assert.equal(state().step,'escape');assert.equal(state().milestone,3)
     tap();cross('pursuit','stand');tap()
     assert.equal(state().square,'chief')
     assert.equal(state().milestone,4)
     game.pause();game.draw();tap(480,350);boot();tap(165,475)
     assert.equal(state().step,'fight')
     assert.equal(state().square,'chief')
     assert.equal(state().milestone,4)
     let overheated=false
     for(let i=0;i<1000&&state().step==='fight';i++){
       labels.clear();wait(1)
       if(labels.has('二档 · 过热冲锋'))overheated=true
       if(labels.has('红区！快闪避'))tap(705,465)
       if(i%10===0)tap(850,465)
     }
     assert(overheated)
     assert.equal(state().step,'unlock');assert.equal(state().milestone,5)
     boot();tap(414,348);tap(414,348);tap(548,348)
     assert.equal(state().step,'unlock')
     tap(682,348);assert.equal(state().step,'letterTag')
     tap();assert.equal(state().step,'road')
     assert.equal(state().cleared,0)
     tap();assert.equal(state().square,undefined)
   }
   if(l>=3){assert.equal(state().step,'crane');tap();wait(45)}
   if(l===1||l===3){boot();tap(l===1?208:344,460);boot();tap()}
   if(l>=3){tap();wait(45)}
   assert.equal(state().step,'won',JSON.stringify(state()))
   tap();if(state().step==='grow'){tap(370,462);tap(116,62)}
 }
 assert.equal(new Set(state().team).size,3)
 assert.equal(state().relics,2)
 tap(838,153);boot();assert.equal(state().relics,1)
 const before=state()
 tap(165,475)
 assert.equal(state().step,'grove')
 assert.equal(state().milestone,5)
 tap();game.pause();game.draw();tap(735,350)
 assert.equal(state().step,'grove')
 assert.equal(state().milestone,5)
 data=JSON.stringify({...state(),square:'road',step:'road'})
 boot();tap()
 assert.deepEqual(state().xp,before.xp)
 assert.equal(state().cleared,4)
 assert.equal(state().relics,before.relics)
 console.log('OK',data)
}
