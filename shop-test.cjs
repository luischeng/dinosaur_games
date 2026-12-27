const assert=require('node:assert/strict')
const create=require('./wechat/trail.js')
const labels=new Set()
const ctx=new Proxy({fillText(v){labels.add(v)},createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})
function setup(lead,cleared=1){
 let data=JSON.stringify({step:'camp',level:0,team:[lead],lead,xp:[0,0,0,0],cleared,relics:0})
 let game,fail=false
 function boot(){
   game=create(ctx,k=>k==='echo-trail-v1'?data:null,(_,v)=>{if(fail)throw Error();data=v})
   game.draw()
 }
 function tap(x,y){game.press(x,y);game.release();labels.clear();game.draw()}
 boot()
 return {tap,boot,state:()=>JSON.parse(data),fail:v=>fail=v,wait:n=>{for(let i=0;i<n;i++)game.tick(.05);game.draw()}}
}
for(let lead=0;lead<4;lead++){
 const {tap,state,boot,fail}=setup(lead)
 tap(305,134);assert(labels.has('290 枚恐龙币'))
 assert(labels.has(lead?'叶子':'肉皮'))
 fail(true);tap(198,387);fail(false)
 assert(labels.has('保存失败，未扣款'))
 assert.equal(state().spent,undefined)
 for(const x of [198,386,574,762,574])tap(x,387)
 assert.equal(state().spent,125)
 boot();tap(700,134)
 for(const x of [490,606,722,838,722])tap(x,383)
 assert.equal(state().xp[lead],1)
 assert.equal(state().buddies[lead].points,10)
 assert.deepEqual(state()[lead?'fruit':'meat'],[2,1,0,0])
 tap(370,462);tap(298,65);tap(480,149)
 tap(574,387);assert.equal(state().spent,125)
 tap(574,387);assert.equal(state().buddies[lead].armor,1)
 tap(198,387);assert.equal(state().spent,275)
 assert(labels.has('还差 5 枚恐龙币'))
}
{
 const {tap,state,boot,wait}=setup(0)
 tap(305,134);tap(480,149);tap(386,387);tap(386,387);tap(198,387)
 assert.equal(state().buddies[0].attack,1)
 assert.equal(state().spent,220)
 boot();tap(375,475);tap(480,463);tap(142,151)
 assert.equal(state().potions,1)
 wait(75);tap(142,151);assert.equal(state().potions,0)
 boot();assert.equal(state().potions,0)
}
console.log('Shop balances, diet, overflow, write failure, confirmation, upgrades and potion use OK')

{
 const {tap,state,boot}=setup(3)
 tap(305,134);tap(480,149);tap(762,387)
 assert(!state().firstStrike)
 tap(762,387);assert(state().firstStrike)
 boot();tap(305,134);tap(480,149);tap(762,387);tap(762,387)
 assert(labels.has('已装备'));assert.equal(state().spent,200)
}
