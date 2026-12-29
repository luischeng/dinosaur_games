// Build the 3.8 JSON, atlas and source image as one import unit per actor.
import {mkdirSync,copyFileSync,writeFileSync} from 'node:fs'
import {heights,knees,anchors,moves,motion,biteKeys} from './assets/Motion.ts'
const root='assets/resources'
mkdirSync(root+'/rigs',{recursive:true})
for(let i=0;i<4;i++)copyFileSync('wechat/art/map'+i+'.jpg',root+'/map'+i+'.jpg')
for(let i=0;i<4;i++)for(const file of [`land${i}.jpg`,`prop${i}.png`])copyFileSync("wechat/art/"+file,root+"/"+file)
const round=v=>Math.round(v*10000)/10000
const smooth=x=>Math.min(1,Math.max(0,x))
for(const [id,h] of heights.entries()){
 const name='unit'+id,path=root+'/rigs/'+name
 const bones=[],origins=[],row=knees[id],a=anchors[id]
 function bone(key,parent,u,v){
   const x=320*(u-.5),y=h*(1-v)
   const [px,py]=parent<0?[0,0]:origins[parent]
   origins.push([x,y])
   bones.push({name:key,parent:bones[parent]?.name,x:round(x-px),y:round(y-py)})
 }
 bone('root',-1,.5,1)
 bone('body',0,.5,.62)
 bone('neck',1,a[0],a[1]);bone('head',2,a[2],a[3])
 bone('tail',1,a[4],a[5]);bone('tip',4,a[6],a[7])
 for(let i=1;i<row.length;i+=2){
   const u=(row[i]+row[i+1])/2
   bone('leg'+i,1,u,row[0]-.09)
   bone('foot'+i,bones.length-1,u,row[0]+.055)
 }
 if(id===0)bone('jaw',3,241/320,58/h)
 const uvs=[],vertices=[],triangles=[],cols=24,rows=20
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   const u=i/cols,v=j/rows
   uvs.push(round(u),round(v))
   const index=j*(cols+1)+i
   if(i<cols&&j<rows)triangles.push(index,index+1,index+cols+1,index+1,index+cols+2,index+cols+1)
   const weights=[0,1,0,0,0,0]
   function assign(k,w){weights[k]=Math.min(weights[1],w);weights[1]-=weights[k]}
   for(let n=1;n<row.length;n+=2){
     if(u<row[n]||u>row[n+1])continue
     const limb=smooth((v-row[0]+.13)/.16)
     const foot=limb*smooth((v-row[0]-.01)/.105)
     assign(n+6,foot);assign(n+5,limb-foot)
   }
   const face=id<4?1:-1
   const neck=smooth(.55+face*(u-a[0])*5)*smooth((a[1]+.25-v)*4)
   const skull=neck*smooth(.6+face*(u-a[2])*6+(a[3]-v)*1.6)
   if(id===0){
     const headWeight=smooth((u-.53)*11)*smooth((.525-v)*14)
     const jaw=headWeight*smooth((u-.73)*26)*smooth((v-.344)*25)
     assign(bones.length-1,jaw);assign(3,headWeight-jaw)
     assign(2,neck*(1-headWeight))
   }else{assign(3,skull);assign(2,neck-skull)}
   const tail=smooth(.5+face*(a[4]-u)*5)
   const tip=tail*smooth(.5+face*(a[6]-u)*5)
   assign(5,tip);assign(4,tail-tip)
   const cells=[]
   weights.forEach((w,k)=>{
     if(w>.00001)cells.push(k,round(320*(u-.5)-origins[k][0]),round(h*(1-v)-origins[k][1]),round(w))
   })
   vertices.push(cells.length/4,...cells)
 }
 const animations={}
 for(const [clip,keys] of Object.entries(moves)){
   const tracks={}
   function rotate(key,time,angle){
     const track=tracks[key]??={rotate:[]}
     track.rotate.push({time,angle:round(angle)})
   }
   for(const [time] of keys){
     const [,rise,lean,neck,head,tail,tip,stride,lift]=motion(id,clip,time)
     rotate('body',time,lean)
     ;(tracks.body.translate??=[]).push({time,x:0,y:rise})
     rotate('neck',time,neck);rotate('head',time,head)
     rotate('tail',time,tail);rotate('tip',time,tip)
     for(let n=1;n<row.length;n+=2){
       const sign=n%4===1?1:-1,up=Math.max(0,sign*lift)
       rotate('leg'+n,time,stride*sign-lean)
       rotate('foot'+n,time,-stride*sign*.65-up)
       const [x]=origins[n+5]
       const relative=up-rise-x*Math.sin(lean*Math.PI/180)
       ;(tracks['leg'+n].scale??=[]).push({time,x:1,y:round(Math.max(.46,1-relative/(h*(1-row[0]+.09))))})
     }
   }
   if(id===0&&clip==='skill'){
     tracks.head.scale=[];tracks.head.translate=[]
     for(const [u,size,angle] of biteKeys){
       const time=round(u*.64)
       tracks.head.scale.push({time,x:size,y:size})
       tracks.head.translate.push({time,x:round((320*a[2]-196)*(size-1)),y:round((88-h*a[3])*(size-1))})
       rotate('jaw',time,-angle)
     }
   }
   animations[clip]={bones:tracks}
 }
 const mesh={type:'mesh',path:name,width:320,height:h,uvs,triangles,vertices}
 const data={skeleton:{spine:'3.8.98',x:-160,y:0,width:320,height:h},bones,
   slots:[{name:'skin',bone:'body',attachment:name}],
   skins:[{name:'default',attachments:{skin:{[name]:mesh}}}],animations}
 writeFileSync(path+'.json',JSON.stringify(data)+'\n')
 writeFileSync(path+'.atlas',[
   name+'.png','size: 320,'+h,'format: RGBA8888','filter: Linear,Linear','repeat: none',name,
   '  rotate: false','  xy: 0, 0','  size: 320, '+h,'  orig: 320, '+h,'  offset: 0, 0','  index: -1',''
 ].join('\n'))
 copyFileSync('wechat/art/'+name+'.png',path+'.png')
}
