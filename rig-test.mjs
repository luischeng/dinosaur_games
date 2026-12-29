import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {moves,motion,heights} from './assets/Motion.ts'
import createTrail from './wechat/trail.js'
const approx=(a,b,tol)=>assert(Math.abs(a-b)<tol,a+' vs '+b)
for(let id=0;id<8;id++){
 const base='assets/resources/rigs/unit'+id
 const data=JSON.parse(read(base+'.json'))
 const png=read(base+'.png')
 assert.equal(png.readUInt32BE(16),320)
 assert.equal(png.readUInt32BE(20),heights[id])
 assert(read(base+'.atlas','utf8').includes('unit'+id+'.png'))
 const origins=new Map()
 for(const bone of data.bones){
   const [x,y]=bone.parent?origins.get(bone.parent):[0,0]
   origins.set(bone.name,[x+bone.x,y+bone.y])
 }
 const mesh=data.skins[0].attachments.skin['unit'+id]
 const v=mesh.vertices
 let offset=0
 for(let i=0;i<mesh.uvs.length;i+=2){
   let count=v[offset++],sum=0,x=0,y=0
   assert(count>0)
   while(count--){
     const [cx,cy]=origins.get(data.bones[v[offset++]].name)
     const dx=v[offset++],dy=v[offset++],weight=v[offset++]
     sum+=weight;x+=(cx+dx)*weight;y+=(cy+dy)*weight
   }
   approx(sum,1,.001)
   approx(x,320*(mesh.uvs[i]-.5),.1)
   approx(y,heights[id]*(1-mesh.uvs[i+1]),.1)
 }
 assert.equal(offset,v.length)
 assert(mesh.triangles.every(k=>Number.isInteger(k)&&k>=0&&k<mesh.uvs.length/2))
 for(const [clip,keys] of Object.entries(moves)){
   assert(keys.every(row=>row.length===9))
   for(let t=0;t<keys.at(-1)[0];t+=.017)assert(motion(id,clip,t).every(Number.isFinite))
   const anim=data.animations[clip]
   assert(anim.bones.head&&anim.bones.tail&&anim.bones.body)
   for(const [name,tracks] of Object.entries(anim.bones)){
     assert(origins.has(name))
     for(const frames of Object.values(tracks))for(const f of frames)assert(Object.values(f).every(Number.isFinite))
   }
 }
}
const ctx=new Proxy({globalAlpha:1,createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]??(()=>{})})
const seen=new Set()
for(let level=0;level<4;level++){
 const save={step:'fight',team:[level],lead:level,level,xp:[2,2,2,2],cleared:level}
 let poses=[]
 const game=createTrail(ctx,()=>JSON.stringify(save),()=>{},undefined,{
   background:ctx,foreground:ctx,skeleton(...p){poses.push(p);seen.add(p[5]);return true}
 })
 const step=()=>{poses=[];game.tick(.04);game.draw()}
 for(let i=0;i<170;i++){
   step()
   if(i===14)game.press(570,465)
   if(i===35)game.press(849,465)
   if(i===100)game.press(705,465)
 }
 game.pause();step()
 const first=poses
 step();assert.deepEqual(poses,first)
 assert(poses.every(p=>p[7]===true))
}
for(const clip of Object.keys(moves))assert(seen.has(clip),clip)
console.log('8 weighted rigs, 64 timelines, rest vertices, combat dispatch and pause OK')

// The bite must open, clamp exactly at half time, then restore both bones.
const bite=JSON.parse(read('assets/resources/rigs/unit0.json')).animations.skill.bones
assert(bite.head.scale.some(k=>k.x>2&&k.x===k.y))
assert(bite.jaw.rotate.some(k=>k.time<.32&&k.angle<0))
assert(bite.jaw.rotate.some(k=>k.time===.32&&k.angle>0))
assert.equal(bite.jaw.rotate.at(-1).angle,0)
assert.equal(bite.head.scale.at(-1).x,1)
assert.equal(bite.head.translate.at(-1).x,0)
