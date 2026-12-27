const assert=require('node:assert/strict')
const create=require('./wechat/trail.js')
const labels=new Set()
const ctx=new Proxy({fillText(v){labels.add(v)},createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})
function encounter(lead,level,square='chief',extra={}){
 const save={step:'fight',level,square,lead,team:[lead],xp:[0,0,0,0],cleared:level,...extra}
 const g=create(ctx,()=>JSON.stringify(save),()=>{})
 const frame=(n=0)=>{while(n--)g.tick(.05);labels.clear();g.draw()}
 frame()
 return {g,frame}
}
for(let id=0;id<4;id++){
 const {g,frame}=encounter(id,0)
 g.act('skill');frame(10)
 assert(labels.has('小机器人  100/100'))
 frame(12)
 assert(labels.has('小机器人  70/100'))
 frame(8);g.act('skill');frame(20)
 assert(labels.has('已使用')&&labels.has('小机器人  70/100'))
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
 assert(labels.has('小机器人  100/100')&&labels.has('霸王龙  95/100'))
 g.act('attack')
 for(let i=0;i<19;i++){g.act('attack');frame(1)}
 assert(labels.has('小机器人  95/100'))
 frame(1);g.act('attack');frame()
 assert(labels.has('小机器人  90/100')&&labels.has('霸王龙  90/100'))
 frame(80);assert(labels.has('碾压')&&labels.has('霸王龙  70/100'))
 frame(33);assert(labels.has('霸王龙  50/100'))
 frame(120);assert(labels.has('霸王龙  20/100')&&labels.has('机械拳'))
}
for(let id=0;id<4;id++){
 const {g,frame}=encounter(id,0,'chief',{firstStrike:true,xp:[8,8,8,8]})
 assert(labels.has('小机器人  90/100'))
 g.act('attack');frame();assert(labels.has('小机器人  85/100'))
 g.act('skill');frame(30);assert(labels.has('小机器人  55/100'))
}
{
 const {g,frame}=encounter(0,0,'chief',{potions:1})
 frame(313);assert(labels.has('霸王龙  15/100'))
 g.press(142,151);frame();assert(labels.has('霸王龙  95/100'))
}
{
 const {g,frame}=encounter(0,0)
 frame(140);frame(23);g.act('dodge');frame(10)
 assert(labels.has('霸王龙  70/100'))
}
console.log('Manual attacks, opening strike, punch cadence, single crush, dodge and 80 HP potion OK')
