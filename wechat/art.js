// The canvas renderer retains its vector fallback until each local image is ready.
function loadArt(makeImage, base) {
  const images = {}
  for (const [prefix, count, ext] of [['unit',8,'png'],['map',4,'jpg'],['land',4,'jpg'],['prop',4,'png']]) {
    for(let i=0;i<count;i++){
      const key = prefix+i
      const image = makeImage()
      image.onload = () => { images[key]=image }
      image.onerror = () => console.warn('Missing artwork',key)
      image.src = base+'art/'+key+'.'+ext
    }
  }
  return images
}
if(typeof module!=='undefined')module.exports=loadArt
