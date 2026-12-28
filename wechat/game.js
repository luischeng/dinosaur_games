const sound = require('./sound.js')(()=>wx.createInnerAudioContext())
const createTrail = require('./trail.js')
const screen = wx.createCanvas()
const ctx = screen.getContext('2d')
const art = require('./art.js')(()=>wx.createImage(),'')
const game = createTrail(ctx, k => wx.getStorageSync(k), (k,v) => wx.setStorageSync(k,v),sound,art)
let scale, left, top, last=0, running=true
function resize(){
  const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()
  const w=info.windowWidth, h=info.windowHeight, d=Math.min(info.pixelRatio||1,2)
  const safe=info.safeArea||{left:0,top:0,width:w,height:h}
  scale=Math.min(safe.width/960,safe.height/540)
  left=safe.left+(safe.width-scale*960)/2
  top=safe.top+(safe.height-scale*540)/2
  screen.width=Math.round(w*d)
  screen.height=Math.round(h*d)
  ctx.fillStyle='#143343'
  ctx.fillRect(0,0,screen.width,screen.height)
  ctx.scale(d,d)
  ctx.translate(left,top)
  ctx.scale(scale,scale)
}
resize()
if(wx.onWindowResize)wx.onWindowResize(resize)
function touchPoints(e,handle){
  for(const a of e.changedTouches||e.touches)handle((a.clientX-left)/scale,(a.clientY-top)/scale,a.identifier)
}
function releaseTouches(e){
  if(!e.changedTouches?.length)return game.release()
  for(const a of e.changedTouches)game.release(a.identifier)
}
wx.onTouchStart(e=>touchPoints(e,game.press))
wx.onTouchMove(e=>touchPoints(e,game.slide))
wx.onTouchEnd(e=>e.changedTouches?.length?touchPoints(e,game.drop):game.release())
wx.onTouchCancel(releaseTouches)
wx.onHide(()=>{game.pause();running=false})
wx.onShow(()=>{game.show();last=0;running=true})
function frame(){
  const now=Date.now()
  if(running&&now-last>=30){
    game.tick(last?(now-last)/1000:0)
    game.draw()
    last=now
  }
  requestAnimationFrame(frame)
}
frame()
