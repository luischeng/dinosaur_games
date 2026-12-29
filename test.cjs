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
   const previous=state().obstacles
   boot()
   if(phase==='hall'&&id===0){
     wait(46)
     assert.equal(state().obstacles.fist440,false)
     boot()
   }
   game.pause();wait(10);tap(480,260)
   if(id===0&&phase!=='hall'){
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
     assert(labels.has(phase==='trail'?'碰到树干啦，靠近时点跳跃':'踩到地雷！靠近再跳'))
   }
   for(let i=0;i<1800&&state().step===phase;i++){
     labels.clear();wait(1)
     if(labels.has('闪避！'))tap(802,463)
     if(labels.has('跳！')){game.press(802,463,9);game.release(9)}
     if(labels.has('红灯！停下等绿灯')&&labels.has('前进中'))game.release(7)
     if(labels.has('前进')&&(labels.has('绿灯！现在通过')||labels.has('按住前进，松手停下')))game.press(152,463,7)
   }
   assert.equal(state().step,end)
   const flags=state().obstacles
   if(phase==='trail')assert.equal(flags.log440,id!==0)
   if(phase==='hall'){
     assert.equal(flags.fist440,id!==0)
     assert.equal(Object.keys(flags).length,15)
     assert.equal(Object.values(flags).filter(Boolean).length,id===0?13:15)
   }
   if(phase==='pursuit')assert.deepEqual(flags,previous)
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
     cross('trail','entry');tap();cross('hall','ambush')
     tap()
   }
   assert.equal(state().step,'fight')
   if(!l){
     for(let i=0;i<100&&state().step==='fight';i++){tap(849,465);tap(423,465);wait(8)}
     assert.equal(state().step,'reinforce')
     assert.equal(state().milestone,2)
     tap();wait(400);assert.equal(state().step,'lost');tap()
     boot();assert.equal(state().step,'farm');tap();boot();assert.equal(state().step,'rested');tap(340,464)
     assert.equal(state().square,'scout')
     for(let j=0;j<100&&state().step==='fight';j++){tap(849,465);tap(423,465);wait(8)}
     assert.equal(state().step,'reinforce');tap()
   }
   boot();game.pause();wait(300);tap(480,260)
   if(!l){game.press(164,465);wait(11);game.release()}
   let warningFrames=0
   for(let i=0;i<1400&&state().step==='fight';i++){
     labels.clear();game.draw()
     if(i%10===0){tap(850,465);tap(270,465);if(!l)tap(423,465)}
     warningFrames=labels.has('红区！快闪避')?warningFrames+1:0
     if(warningFrames===6)tap(705,465)
     wait(1)
   }
   if(!l){
     assert.equal(state().step,'escape');assert.equal(state().milestone,3)
     function carry(x,y,a,b){game.press(x,y);game.slide(a,b);game.drop(a,b);game.draw()}
     carry(396,319,220,308);assert.equal(state().step,'escape')
     carry(396,319,653,315);assert.equal(state().step,'stash')
     boot();carry(460,319,790,365);assert.equal(state().step,'cafe')
     tap();assert.equal(state().step,'meal')
     tap();assert.equal(state().step,'meal')
     wait(46);tap();assert.equal(state().step,'returnBag')
     wait(33);assert.equal(state().step,'theft')
     boot();wait(245);assert.equal(state().step,'theft')
     assert.equal(state().milestone,3);assert(!state().caught)
     tap();assert.equal(state().step,'chase')
     for(let j=0;j<5;j++){wait(13);tap(774,465);wait(17)}
     assert.equal(state().step,'caught');assert.equal(state().caught,true)
     boot();tap();cross('pursuit','supply')
     assert.equal(state().supplied,true)
     assert.equal(state().milestone,4)
     labels.clear();tap()
     assert.equal(state().square,'escort')
     assert([...labels].some(v=>String(v).includes('130/130')))
     assert([...labels].some(v=>String(v).includes('100/100')))
     if(id===0){
       wait(650);assert.equal(state().step,'lost')
       tap();tap();tap(340,464)
       assert.equal(state().square,'escort');assert.equal(state().step,'fight')
       assert.equal(state().milestone,4)
     }
     for(let i=0;i<150&&state().step==='fight';i++){tap(850,465);tap(423,465);wait(5)}
     require('./rescue-test.cjs')(game,state,tap,wait)
     assert.equal(state().square,'chief')
     assert.equal(state().milestone,4)
     game.pause();game.draw();tap(480,350);boot();tap(165,475)
     assert.equal(state().step,'fight')
     assert.equal(state().square,'chief')
     assert.equal(state().milestone,4)
     let sawCrush=false
     for(let i=0;i<1000&&state().step==='fight';i++){
       labels.clear();wait(1)
       if(labels.has('碾压'))sawCrush=true
       if(labels.has('红区！快闪避'))tap(705,465)
       if(i%4===0){tap(850,465);tap(423,465)}
     }
     assert(sawCrush)
     assert.equal(state().step,'unlock');assert.equal(state().milestone,5)
     function pack(i){game.press(105+i*262,247);game.drop(798,300);game.draw()}
     boot();game.press(236,247);game.drop(798,300);assert(!state().packed)
     pack(0);boot();pack(0);pack(1)
     assert.equal(state().packed,3);assert.equal(state().cleared,0)
     pack(2);assert.equal(state().step,'rescued');boot()
     assert.equal(state().packed,7);assert.equal(state().cleared,0)
     tap();assert.equal(state().step,'road');assert.equal(state().cleared,1)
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

// Waiting through the first usable green forfeits just that light, even after reload.
{
 let data=JSON.stringify({step:'trail',square:'trail',level:0,lead:1,team:[1],xp:[0,0,0,0],cleared:0})
 const load=()=>create(ctx,()=>data,(_,v)=>data=v)
 for(let run=0;run<2;run++){
   const game=load()
   const wait=n=>{for(let i=0;i<n;i++)game.tick(.05)}
   game.draw();game.press(152,463,7);wait(42)
   game.press(802,463,9);game.release(9);wait(34);game.release(7)
   if(!run)wait(180)
   for(let i=0;i<140;i++){
     labels.clear();game.draw()
     if(labels.has('绿灯！现在通过'))game.press(152,463,7)
     wait(1)
   }
   const flags=JSON.parse(data).obstacles
   assert.equal(flags.log440,true)
   assert.equal(flags.light860,false)
 }
}

{
 let data=JSON.stringify({step:'theft',square:'theft',level:0,lead:0,team:[0],xp:[0,0,0,0],cleared:0,milestone:3})
 const load=()=>create(ctx,()=>data,(_,v)=>data=v)
 const g=load();g.draw();g.press(480,465)
 for(let i=0;i<245;i++)g.tick(.05)
 assert.equal(JSON.parse(data).step,'missed')
 const h=load();h.draw();h.press(480,465)
 assert.equal(JSON.parse(data).square,'scout')
 assert(!JSON.parse(data).caught)
 for(let j=0;j<2;j++){
   data=JSON.stringify({...JSON.parse(data),step:'chase',square:'chase'})
   const k=load()
   for(let i=0;i<5;i++){
     for(let n=0;n<13;n++)k.tick(.05)
     k.draw();k.press(774,465)
     for(let n=0;n<17;n++)k.tick(.05)
   }
   labels.clear();k.draw()
   assert(labels.has('余额 140 恐龙币'))
 }
}
