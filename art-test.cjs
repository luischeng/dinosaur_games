const assert=require('node:assert/strict')
const fs=require('node:fs')
const images=[]
const art=require('./wechat/art.js')(()=>{const img={width:320,height:240};images.push(img);return img},'wechat/')
assert.equal(images.length,12)
assert.equal(Object.keys(art).length,0)
for(const im of images){
 const data=fs.readFileSync(im.src)
 assert.equal(data[0],im.src.endsWith('.png')?137:255)
 im.onload()
}
assert.equal(Object.keys(art).length,12)
const seen=new Set()
const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),drawImage(im,...args){
 assert(args.every(Number.isFinite))
 assert(args.at(-1)>0 && args.at(-2)>0)
 seen.add(im)
}},{get:(o,k)=>o[k]||(()=>{})})
for(let level=0;level<4;level++){
 const save={step:'fight',team:[level],lead:level,level,xp:[0,0,0,0],cleared:level}
 const game=require('./wechat/trail.js')(ctx,k=>k==='echo-muted'?'0':JSON.stringify(save),()=>{},()=>{},art)
 for(let i=0;i<120;i++){
   game.tick(.04);game.draw()
   if(i===53)game.press(849,465)
 }
}
assert.equal(seen.size,12)
console.log('All maps, fighters and special attacks rendered with mock context')
