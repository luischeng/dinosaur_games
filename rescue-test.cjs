const assert=require('node:assert/strict')
module.exports=function rescue(game,state,tap,wait){
  function drag(x,y,a,b){
    game.press(x,y,7);game.slide(a,b,7);game.drop(a,b,7);game.draw()
  }
  assert.equal(state().step,'approach')
  game.press(152,463);wait(10);game.release();wait(60)
  assert.equal(state().step,'approach')
  game.press(152,463);wait(43);game.release();assert.equal(state().step,"tumble");wait(38)
  assert.equal(state().step,'pit')
  game.press(125,357,7);game.slide(515,381,7);game.drop(515,381,8);game.release(7)
  assert.equal(state().step,'pit')
  drag(125,357,515,381)
  drag(125,357,515,381)
  assert.equal(state().woodMask,1)
  for(const [x,y] of [[158,166],[410,187],[704,164],[754,382]]){
    assert.equal(state().step,'pit');drag(x,y,515,381)
  }
  assert.equal(state().step,'flame')
  tap(480,466)
  drag(119,420,515,280);drag(119,164,515,280);tap(480,466)
  assert.equal(state().step,'cook')
  drag(119,292,515,280);tap(480,466)
  tap(305,463);wait(10)
  for(const i of [1,0,2,1,2]){
    assert.equal(state().step,'clamber')
    tap(305+i*174,463);wait(10)
  }
  assert.equal(state().step,'gateWalk')
  tap(720,465);assert.equal(state().step,'gateWalk')
  game.press(152,463);wait(56);game.release()
  tap(720,465);assert.equal(state().step,'keyReady')
  tap(718,270);assert.equal(state().step,'openingDoor')
  wait(32);assert.equal(state().step,'inside')
  game.press(152,463);wait(52);game.release()
  assert.equal(state().step,'charge')
  wait(36);assert.equal(state().step,'stand');tap(480,465)
}
