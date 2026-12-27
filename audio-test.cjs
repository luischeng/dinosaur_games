const assert=require('node:assert/strict')
const fs=require('node:fs')
const soundBank=require('./wechat/sound.js')
const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})
const active=new Set(),played=[]
const sound=soundBank(()=>{
 const player={
   play(){played.push(this.src)},stop(){},destroy(){active.delete(this)}
 }
 active.add(player)
 return player
})
const storage={}
let game
function boot(){
 game=require('./wechat/trail.js')(ctx,k=>storage[k],(k,v)=>storage[k]=v,sound)
 game.draw()
}
function tap(x=480,y=463){game.press(x,y);game.draw()}
boot()
assert.equal(active.size,0)
tap()
 for(let i=0;i<14;i++)game.tick(.05)
 game.draw();tap(480,316)
 for(let i=0;i<25;i++)game.tick(.05)
 game.draw()
 assert.equal(played.at(-1),"audio/elder.mp3")
 assert([...active].some(v=>v.src==="audio/letter.mp3"&&v.volume===.15))
 tap();tap()
 assert(![...active].some(v=>v.src==="audio/elder.mp3"))
 assert([...active].some(v=>v.src==="audio/letter.mp3"&&v.volume===.57))
 for(let i=0;i<4;i++)tap()
 assert.equal(played.at(-1),'audio/warp.mp3')
 assert([...active].some(v=>v.src==='audio/warp.mp3'&&!v.loop))
 for(let i=0;i<51;i++)game.tick(.05)
 assert.equal(played.at(-1),'audio/warp.mp3')
 for(let i=0;i<23;i++)game.tick(.05)
 assert.equal(played.at(-1),'audio/moons.mp3')
 assert(played.indexOf('audio/letter.mp3')<played.indexOf('audio/warp.mp3'))
 assert(played.includes('audio/letter.mp3'))
 game.draw()
 for(let i=0;i<4;i++)tap()
tap(165,475);for(let i=0;i<30;i++)game.tick(.05);tap();assert(played.includes('audio/birds.mp3'))
assert(played.includes('audio/motor.mp3'))
storage['echo-trail-v1']=JSON.stringify({...JSON.parse(storage['echo-trail-v1']),step:'ambush',square:'ambush'})
boot();tap()
for(let i=0;i<55;i++)game.tick(.05)
tap(705,465);tap(850,465)
for(const id of ['valley','hatch','battle','hit','warn','dodge','power'])assert(played.includes('audio/'+id+'.mp3'),id)
game.pause();game.show();game.draw()
assert.equal(active.size,0)
tap(480,260)
assert.equal(played.at(-1),'audio/battle.mp3')
tap(888,146)
assert.equal(active.size,0)
boot();tap(570,465)
assert.equal(active.size,0)
tap(888,146)
assert(active.size>0)
for(let i=0;i<19;i++){
 sound('hit');sound('off');assert.equal(active.size,0)
 sound('valley');sound('tap');sound('off');assert.equal(active.size,0)
}
for(const file of played)assert(fs.statSync('wechat/'+file).size>0)
console.log('Audio triggers, mute persistence, restart and background lifecycle OK')
const camp=JSON.stringify({step:'camp',level:3,team:[0,1,2],lead:2,xp:[4,2,10,0],cleared:4,relics:1})
storage['echo-trail-v1']=camp
boot();tap(480,134)
assert.equal(played.at(-1),'audio/letter.mp3')
tap(480,463);tap(104,361)
assert.equal(played.at(-1),'audio/valley.mp3')
assert.equal(storage['echo-trail-v1'],camp)
console.log('Camp replay preserves progress')
