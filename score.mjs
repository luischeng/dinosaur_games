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
