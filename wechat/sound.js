// One music voice and four reusable effect voices. Audio failures never stop play.
function soundBank(make) {
  let music, theme='', cursor=0
  const voices=[]
  let reader
  function stopReader(){
    const old=reader
    reader=null
    if(theme==='letter'&&music)music.volume=.57
    clear(old)
  }
  function safe(fn) {
    try { fn() } catch(e) { console.warn('Echo audio',e) }
  }
  function voice(id,loop,volume) {
    const player=make()
    player.loop=loop
    player.volume=volume
    if(player.onError)player.onError(e=>console.warn('Echo audio',id,e))
    player.src='audio/'+id+'.mp3'
    return player
  }
  function clear(player) {
    if(player){player.stop();player.destroy()}
  }
  return id=>safe(()=>{
    if(id==='stopReader'){stopReader();return}
    if(id.startsWith('read:')){
      stopReader()
      const channel=voice(id.slice(5),false,.94)
      reader=channel
      if(theme==='letter'&&music)music.volume=.15
      const done=()=>{if(reader===channel)stopReader()}
      if(channel.onEnded)channel.onEnded(done)
      if(channel.onError)channel.onError(done)
      channel.play()
      return
    }
    if(['off','battle','valley','letter','moons','warp'].includes(id)){
      if(id!=='letter')stopReader()
      if(id==='off'){
        while(voices.length)clear(voices.pop().player)
        cursor=0
      }
      if(theme===id)return
      clear(music)
      music=null
      theme=''
      if(id!=='off'){
        music=voice(id,id!=='warp',id==='warp'?.83:id==='letter'||id==='moons'?.57:.32)
        music.play()
      }
      theme=id
      return
    }
    let slot=voices.find(v=>v.id===id)
    if(!slot){
      const index=cursor++%4
      if(voices[index])clear(voices[index].player)
      slot={id,player:voice(id,false,id==='tap'?.34:.76)}
      voices[index]=slot
    }else slot.player.stop()
    slot.player.play()
  })
}
if(typeof module!=='undefined')module.exports=soundBank
