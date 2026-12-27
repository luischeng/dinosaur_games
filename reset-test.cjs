const assert=require('node:assert/strict')
const create=require('./wechat/trail.js')
const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})
const key='echo-trail-v1'
for(const step of ['camp','fight','won','climb','choose','fall','lost']){
 const store={[key]:JSON.stringify({step,level:3,team:[2,0],lead:2,xp:[3,0,14,0],cleared:3,relics:1}),'echo-muted':'1'}
 let fail=false
 const boot=()=>create(ctx,k=>store[k],(k,v)=>{if(!fail)store[k]=v})
 const game=boot()
 const tap=(x,y)=>{game.draw();game.press(x,y);game.release()}
 if(step==='fight')tap(704,60)
 const ask=()=>step==='fight'?tap(480,440):tap(132,137)
 const old=store[key]
 ask()
 for(let i=0;i<80;i++)game.tick(.05)
 tap(353,355)
 assert.equal(store[key],old)
 ask();fail=true;tap(607,355)
 assert.equal(store[key],old)
 fail=false;tap(607,355)
 assert.deepEqual(JSON.parse(store[key]),{step:'mail',level:0,team:[],lead:0,xp:[0,0,0,0],cleared:0,relics:0})
 assert.equal(store['echo-muted'],'1')
 const reopened=boot()
 reopened.draw();reopened.press(480,463)
 assert.equal(JSON.parse(store[key]).step,'gate')
}
console.log('Reset, cancel, failed write, mute and reopen OK')
