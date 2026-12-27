const assert=require('node:assert/strict')
const create=require('./wechat/trail.js')
const labels=new Set()
const ctx=new Proxy({fillText(v){labels.add(v)},createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})
function encounter(lead,level,square='chief'){
 const save={step:'fight',level,square,lead,team:[lead],xp:[0,0,0,0],cleared:level}
 const g=create(ctx,()=>JSON.stringify(save),()=>{})
 const frame=(n=0)=>{while(n--)g.tick(.05);labels.clear();g.draw()}
 frame()
 return {g,frame}
}
for(let id=0;id<4;id++){
 const {g,frame}=encounter(id,0)
 g.act('skill');frame(10)
 assert(labels.has('小机器人  310/310'))
 frame(12)
 assert(labels.has('小机器人  206/310'))
 frame(8);g.act('skill');frame(20)
 assert(labels.has('已使用')&&labels.has('小机器人  206/310'))
}
{
 const {g,frame}=encounter(1,2)
 g.act('skill');frame(30)
 assert(labels.has('恐龙战队  43/65'))
 g.press(770,290);g.act('skill');frame(10)
 assert(labels.has('刺龙老大  310/310'))
}
{
 const {g,frame}=encounter(0,0)
 frame(40)
 assert(labels.has('小机器人  305/310'))
 for(let i=0;i<16;i++){g.act('attack');frame(1)}
 assert(labels.has('小机器人  305/310'))
 frame(5);assert(labels.has('小机器人  300/310'))
 frame(11);g.act('skill');frame(18)
 assert(labels.has('小机器人  196/310'))
}
console.log('One-second attacks, one ultimate per fight, target lock and fixed max-HP damage OK')
