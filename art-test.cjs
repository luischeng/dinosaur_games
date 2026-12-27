const assert=require('node:assert/strict')
const fs=require('node:fs')
const images=[]
const art=require('./wechat/art.js')(()=>{const img={width:320,height:240};images.push(img);return img},'wechat/')
assert.equal(images.length,20)
assert.equal(Object.keys(art).length,0)
for(const im of images){
 const data=fs.readFileSync(im.src)
 assert.equal(data[0],im.src.endsWith('.png')?137:255)
 im.onload()
}
assert.equal(Object.keys(art).length,20)
const seen=new Set()
const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),drawImage(im,...args){
 assert(args.every(Number.isFinite))
 assert(args.at(-1)>0 && args.at(-2)>0)
 seen.add(im)
}},{get:(o,k)=>o[k]||(()=>{})})
for(let level=0;level<4;level++){
 const save={step:'fight',team:[level],lead:level,level,xp:[2,2,2,2],cleared:level}
 const game=require('./wechat/trail.js')(ctx,k=>k==='echo-muted'?'0':JSON.stringify(save),()=>{},()=>{},art)
 for(let i=0;i<120;i++){
   game.tick(.04);game.draw()
   if(i===53)game.press(849,465)
 }
}
for(const step of ['camp','trail','pursuit','chase','pit','cook','clamber','ambush']){
 const state={step,team:[0],lead:0,level:0,xp:[0,0,0,0],cleared:0}
 const game=require('./wechat/trail.js')(ctx,()=>JSON.stringify(state),()=>{},undefined,art)
 for(let i=0;i<5;i++){game.tick(.06);game.draw()}
}
assert.equal(seen.size,20)
console.log('All maps, fighters and special attacks rendered with mock context')

// Check actual Canvas draw calls, independently of the optional Spine renderer.
for(const lead of [0,1,2,3]){
 const state={step:'fight',team:[lead],lead,level:0,xp:[2,2,2,2],cleared:0}
 for(const action of ['skill','dodge']){
   let draws=0,clips=0,mirrored=false
   const probe=Object.create(ctx)
   probe.drawImage=im=>{if(im===art['unit'+lead])draws++}
   probe.clip=()=>clips++
   probe.scale=x=>{if(x<0)mirrored=true}
   const game=require('./wechat/trail.js')(probe,()=>JSON.stringify(state),()=>{},undefined,art)
   game.draw()
   const normal=draws, masks=clips
   draws=clips=0
   game.act(action)
   for(let i=0;i<(action==='skill'?14:5);i++)game.tick(.05)
   game.draw()
   if(action==='dodge'||lead===2)assert(draws>=normal*4,action+' trail '+lead)
   if(action==='skill'&&(lead===1||lead===3)){
     assert(mirrored && clips>=masks+2,'turn and swing '+lead)
     assert.equal(draws,normal+1,'tail separated without evade clones')
   }
 }
}
