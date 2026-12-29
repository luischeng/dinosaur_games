const assert=require('node:assert/strict')
const create=require('./wechat/trail.js')
const key='echo-trail-v1'
const labels=new Set()
const ctx=new Proxy({fillText(v){labels.add(v)},createLinearGradient:()=>({addColorStop(){}})},
  {get:(o,k)=>o[k]||(()=>{})})
for(let lead=0;lead<4;lead++){
  let data=JSON.stringify({step:'fight',square:'chief',team:[lead],lead,level:0,cleared:0,xp:[0,0,0,0],relics:0}),game
  const state=()=>JSON.parse(data)
  const boot=()=>{game=create(ctx,k=>k===key?data:null,(k,v)=>{if(k===key)data=v});game.draw()}
  const tap=(x,y)=>{game.press(x,y);game.release();game.draw()}
  const wait=n=>{for(let i=0;i<n;i++)game.tick(.05);game.draw()}
  // First attempt uses the ultimate alone. Retry with manual attacks and dodges.
  function attempt(manual=false){
    assert.equal(state().square,'chief')
    assert.equal(state().step,'fight')
    for(let i=0;i<100&&state().step==='fight';i++){tap(849,465);if(manual){tap(423,465);if(i%6===0)tap(705,465)}wait(10)}
  }
  function home(){
    if(state().step==='grow')tap(370,462)
    assert.equal(state().step,'home')
  }
  boot();attempt();assert.equal(state().step,'lost')
  tap(480,463);tap(480,463);tap(619,464);home()
  const initial=data
  labels.clear();tap(72,62)
  for(const name of ['游戏简介','基础操作','战斗说明','闯关指南','伙伴养成'])assert(labels.has(name))
  tap(490,383);tap(173,62);assert.equal(data,initial)
  tap(422,71);tap(806,459);assert([...labels].some(v=>String(v).includes('利齿暴击')))
  tap(568,71);labels.clear()
  game.press(440,400,7);game.slide(440,130,8);game.draw()
  assert([...labels].some(v=>String(v).includes('森林小道')))
  for(let i=0;i<3;i++){
    game.press(440,400,7);game.slide(440,115,7);game.release(7)
  }
  labels.clear();game.draw()
  assert([...labels].some(v=>String(v).includes('解锁豆豆农场')))
  labels.clear();tap(714,71);assert(labels.has('喂食和进阶'))
  tap(848,71);assert.equal(data,initial)
  tap(142,422);tap(280,236);tap(360,236)
  boot();assert.equal(state().buddies[lead].nick,'小豆')
  tap(509,483)
  for(const x of [236,724,480,724,236,480,236,724,236,724]){tap(x,310);wait(33)}
  boot();assert.deepEqual(state()[lead?'fruit':'meat'],[6,5,2,0])
  tap(817,475)
  for(const x of [606,606,606,606,722,722,722,722,838,838]){tap(x,383);home()}
  assert.deepEqual(state()[lead?'fruit':'meat'],[2,1,0,0])
  assert.equal(state().xp[lead],2)
  assert.equal(state().buddies[lead].vigor,4)
  for(let i=0;i<4;i++){
    tap(680,483);tap(199+i*187,139)
    tap(661,454) // too early
    wait(12);tap(661,454)
    wait(24);tap(661,454)
    assert.equal(state().step,'practice')
    wait(23);tap(661,454);home()
  }
  assert.deepEqual(state().buddies[lead].stats,[1,1,1,1])
  assert.equal(state().xp[lead],4)
  for(let i=0;i<2;i++){wait(26);tap(309,422)}
  boot();assert.equal(state().buddies[lead].bond,10)
  tap(851,483);assert.equal(state().step,'approach')
  require('./rescue-test.cjs')(game,state,tap,wait)
  attempt(true)
  assert.equal(state().step,'unlock')
  assert.equal(state().cleared,0)
}
console.log('All four partners: loss, orchard, feeding, naming, four drills, affection, reload and rematch OK')

// The fixed first-level defeat rule overrides the later levels’ bond rescue.
{
  let data=JSON.stringify({step:'home',square:'chief',team:[0,1],lead:0,level:0,cleared:0,xp:[0,0,0,0],relics:0})
  const game=create(ctx,k=>k===key?data:null,(k,v)=>{if(k===key)data=v})
  function tap(x,y){game.draw();game.press(x,y);game.release()}
  for(let i=0;i<10;i++){tap(309,422);for(let j=0;j<24;j++)game.tick(.05)}
  assert.equal(JSON.parse(data).buddies[1],undefined)
  tap(851,483)
  labels.clear()
  for(let i=0;i<700;i++){game.tick(.05);game.draw()}
  assert(labels.has('扑咬'))
  assert(!labels.has('♥  默契救援  +40'))
  assert.equal(JSON.parse(data).step,'lost')
}
