// Offline sound bank. Run with Node and ffmpeg. Mono, no network assets.
import {execFileSync} from 'node:child_process'
import {mkdirSync} from 'node:fs'
mkdirSync('wechat/audio',{recursive:true})
const rate=24000, tau=Math.PI*2, hz=n=>440*2**((n-69)/12)
let samples,seed=143
function clip(name,seconds,compose){
  samples=new Float32Array(Math.round(seconds*rate))
  compose()
  for(let i=0;i<samples.length;i++) samples[i]=.83*Math.tanh(samples[i])
  execFileSync('ffmpeg',['-loglevel','error','-y','-f','f32le','-ar',String(rate),'-ac','1','-i','pipe:0','-b:a','56k','wechat/audio/'+name+'.mp3'],{input:Buffer.from(samples.buffer)})
}
function note(start,len,freq,amp,end=freq,noise=0,decay=4){
  let phase=0, hiss=0
  for(let i=0;i<len*rate;i++){
    const t=i/rate,u=t/len
    phase+=tau*freq*(end/freq)**u/rate
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    hiss=hiss*.68+(seed/2147483648-1)*.6
    const env=Math.min(1,t*300,(len-t)*100)*Math.exp(-decay*u)
    const tone=Math.sin(phase)+.24*Math.sin(2*phase)+.12*Math.sin(3.01*phase)
    samples[(Math.round(start*rate)+i)%samples.length]+=amp*env*((1-noise)*tone+noise*hiss)
  }
}
function tune(battle){
  const step=battle?.216:.27
  const chords=battle?[[45,52,60],[41,48,57],[43,50,59],[40,47,56]]:[[48,55,64],[43,50,59],[45,52,60],[41,48,57]]
  const song=battle?
   ['69 0 69 72 76 0 74 72','69 72 0 69 65 0 69 72','71 0 74 79 78 74 71 0','68 71 76 0 71 0 68 0','69 72 76 81 0 79 76 72','77 0 76 72 69 72 0 69','71 74 79 83 0 79 74 71','76 0 74 71 68 0 71 0']:
   ['76 0 79 81 0 79 76 0','74 0 71 0 67 0 0 0','69 72 76 0 79 0 76 72','69 0 65 0 67 0 69 0','72 0 76 79 84 0 83 79','81 79 74 0 71 0 74 0','76 0 72 69 0 72 76 0','77 76 72 0 69 0 67 0']
  clip(battle?'battle':'valley',64*step,()=>song.forEach((bar,i)=>{
    const chord=chords[i%4]
    bar.split(' ').forEach((v,j)=>{
      const t=(8*i+j)*step
      if(+v){note(t,step*2,hz(+v),.24);note(t+step*1.5,.31,hz(+v),.038)}
      note(t,.4,hz(chord[[0,1,2,1,0,2,1,2][j]]+12),.085)
      if(j%4===0||battle&&j===3){note(t,.45,hz(chord[0]-12),.38);note(t,.16,149,.44,47)}
      if(j%4===2)note(t,.14,213,.24,115,.65)
      if(j%2||battle)note(t,.06,300,.09,300,1)
    })
  }))
}
tune(false);tune(true)
for(const [id,notes] of Object.entries({tap:[76,83],hatch:[72,76,79,84,88],win:[67,72,76,79,76,79,84],lost:[64,63,59,57],warn:[81,81],climb:[67,74]})){
  const beat=id==='tap'?.045:.115
  clip(id,notes.length*beat+.3,()=>notes.forEach((n,i)=>note(i*beat,id==='tap'?.13:.36,hz(n),.47)))
}
clip('jump',.32,()=>note(0,.3,256,.48,999,.02,1.5))
clip('dodge',.32,()=>note(0,.3,1300,.69,124,.85,2))
clip('hit',.25,()=>{note(0,.11,640,.51,90,.55);note(.022,.21,185,.68,54)})
clip('hurt',.43,()=>{note(0,.36,340,.8,53,.42);note(.07,.31,142,.5,48)})
clip('power',.65,()=>{note(0,.24,196,.47,1260,.2,1);note(.15,.47,248,.86,49,.4);note(.22,.37,770,.36,276)})
clip('crash',1,()=>{for(let i=0;i<6;i++)note(i*.1,.4,202-i*20,.78,44,.6)})
clip('motor',1.9,()=>{for(let i=0;i<26;i++)note(i*.06,.13,110+i*3,.32,87,.25);note(1.6,.25,151,.6,76)})
clip('paper',.55,()=>{for(let i=0;i<12;i++)note(i*.031,.13,610+i*41,.32,210,.98)})

// A D–A–B–F# call links the music box to the forest flute.
function air(at,len,midi,level,kind){
 const f=hz(midi)
 for(let i=0;i<len*rate;i++){
   const t=i/rate,u=t/len,p=tau*f*t
   const v=p+.055*Math.sin(tau*5*t)
   const a=kind==='bell'
     ? Math.min(1,t*155)*Math.exp(-4*u)*(Math.sin(p)+.29*Math.sin(p*2.006)+.16*Math.sin(p*4.18)*Math.exp(-9*u))
     : Math.sin(Math.PI*u)**.68*(kind==='flute'
       ? Math.sin(v)+.16*Math.sin(2*v)+.07*Math.sin(3*v)
       : .48*Math.sin(p)+.34*Math.sin(p*1.004)+.18*Math.sin(2*p))
   samples[(Math.round(at*rate)+i)%samples.length]+=level*a*Math.min(1,(len-t)*35)
 }
}
const chords=[[50,57,66],[47,54,62],[43,50,59],[45,52,61],[47,54,62],[42,49,57],[43,50,59],[45,52,61]]
const calls=[[74,81,83,78],[76,74,71],[79,78,74,71],[73,76,69],[71,74,78,81],[78,76,73],[74,79,83,81],[76,73,69]]
clip('letter',24,()=>chords.forEach((ch,b)=>{
 const at=3*b
 ch.forEach((m,j)=>air(at+.375*j,3.3,m,.142,'pad'))
 calls[b].forEach((m,j)=>{
   air(at+[0,.75,1.125,1.875][j],2.15,m,.205,'bell')
   air(at+[0,.75,1.125,1.875][j]+.38,1.6,m+12,.03,'bell')
 })
}))
clip('moons',21.6,()=>chords.forEach((ch,b)=>{
 const at=b*2.7
 ch.forEach(m=>air(at,3.4,m,.155,'pad'))
 for(let k=0;k<6;k++){
   const t=at+.45*k
   note(t,.48,hz(ch[[0,1,2,1,2,1][k]]+12),.15)
   if(k%3===0)note(t,.44,144,.35,60)
   if(k%3===2)note(t,.125,640,.11,360,1)
 }
 calls[b].forEach((m,j)=>air(at+[0,.45,.9,1.8][j],j===2?.97:.64,m-12,.275,'flute'))
 if(b%2)for(let j=0;j<3;j++)note(at+2+j*.16,.18,1310+j*220,.053,2200)
}))
// Stereo tunnel: pull, accelerate, brief vacuum, arrival. No wrapped tails.
{
 const n=Math.round(3.6*rate),out=new Float32Array(n*2)
 let phase=0,low=0
 const sin=Math.sin, ramp=v=>Math.min(1,Math.max(0,v))
 for(let i=0;i<n;i++){
   const t=i/rate,u=t/2.55
   phase+=tau*(65+490*u**3)/rate
   seed=(1664525*seed+1013904223)>>>0
   low=.89*low+.11*(seed/2147483648-1)
   const swell=ramp(t*2)*ramp((2.59-t)*11)
   const rush=swell*((.13+.13*u)*sin(phase)+.105*sin(phase*1.5)+low*(.24+2.2*u*u))
   const a=Math.max(0,t-2.78)
   const hit=ramp(a*75)*ramp((.82-a)*4)*(.64*sin(tau*(66*a+1.7*(1-Math.exp(-34*a))))*Math.exp(-7*a)+.18*(sin(tau*294*a)+sin(tau*440*a)+sin(tau*740*a))*Math.exp(-3*a))
   for(let k=0;k<2;k++){
     let v=hit+rush*(.85+.33*sin(phase*.012+k*Math.PI))
     for(let j=0;j<10;j++){
       const d=t-(.08+.39*j-.015*j*j)
       if(d>0&&d<.48)v+=swell*(k===j%2?.24:.07)*sin(Math.PI*d/.48)**2*sin(tau*hz([62,69,71,78,81,86,90,93,95,98][j])*d)
     }
     out[i*2+k]=.88*Math.tanh(v)
   }
 }
 execFileSync('ffmpeg',['-loglevel','error','-y','-f','f32le','-ar','24000','-ac','2','-i','pipe:0','-b:a','96k','wechat/audio/warp.mp3'],{input:Buffer.from(out.buffer)})
}
