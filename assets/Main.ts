import { _decorator, Component, Node, Camera, Canvas, Sprite, SpriteFrame,
  Texture2D, UITransform, Layers, view, ResolutionPolicy, sys, game, Game, EventTouch, sp, resources, ImageAsset, UIOpacity } from 'cc'
import { createTrail } from './Trail'
declare const wx: any

@_decorator.ccclass('EchoMain')
export class EchoMain extends Component {
  private trail!: ReturnType<typeof createTrail>
  private texture = new Texture2D()
  private frame = new SpriteFrame()
  private surface: any
  private elapsed = 0

  // Two canvas layers keep the native skeletons under the HUD and hit effects.
  private foreground:any
  private overlayTexture=new Texture2D()
  private overlayFrame=new SpriteFrame()
  private actors!:Node
  private rigs:sp.SkeletonData[]=[]
  private pool:{node:Node, actor:sp.Skeleton, alpha:UIOpacity, id:number, clip:string}[]=[]
  private used=0
  private art:Record<string,any>={}

  private loadArtwork(){
    for(let i=0;i<8;i++){
      resources.load('rigs/unit'+i,sp.SkeletonData,(err,data)=>{
        if(!this.isValid)return
        if(err){console.warn('Spine rig',i,err);return}
        this.rigs[i]=data
      })
    }
    for(let i=0;i<4;i++){
      for(const name of ['land'+i,'prop'+i])resources.load(name,ImageAsset,(err,img)=>{if(this.isValid&&!err&&img.data)this.art[name]=img.data})
      resources.load('map'+i,ImageAsset,(err,img)=>{
        if(this.isValid&&!err&&img.data)this.art['map'+i]=img.data
      })
    }
  }

  private pose(id:number,x:number,y:number,width:number,flip:boolean,clip:string,clock:number,paused:boolean,opacity:number){
    const data=this.rigs[id]
    if(!data)return false
    let slot=this.pool[this.used]
    if(!slot){
      const node=new Node('Fighter '+this.used)
      node.layer=Layers.Enum.UI_2D
      this.actors.addChild(node)
      const actor=node.addComponent(sp.Skeleton)
      actor.premultipliedAlpha=false
      actor.timeScale=0
      slot={node,actor,alpha:node.addComponent(UIOpacity),id:-1,clip:''}
      this.pool.push(slot)
    }
    const {node,actor,alpha}=slot
    node.active=true
    if(slot.id!==id){
      actor.skeletonData=data
      slot.id=id
      slot.clip=''
    }
    const loop=clip==='idle'||clip==='run'
    const track=slot.clip===clip?actor.getCurrent(0):actor.setAnimation(0,clip,loop)
    if(!track){node.active=false;return false}
    slot.clip=clip
    // Sample directly instead of advancing a second, unsynchronised timer.
    track.trackTime=Math.max(0,clock)
    actor.paused=false
    actor.updateAnimation(0)
    actor.paused=paused
    const scale=width/320
    node.setPosition(x-480,270-y,0)
    node.setScale(flip?-scale:scale,scale,1)
    alpha.opacity=Math.round(255*opacity)
    this.used++
    return true
  }

  start() {
    view.setDesignResolutionSize(960, 540, ResolutionPolicy.SHOW_ALL)
    const ui = this.node
    ui.layer = Layers.Enum.UI_2D
    const canvas = ui.addComponent(Canvas)
    const lens = new Node('Camera')
    ui.addChild(lens)
    lens.setPosition(0, 0, 1000)
    const camera = lens.addComponent(Camera)
    camera.projection = Camera.ProjectionType.ORTHO
    camera.visibility = Layers.Enum.UI_2D
    camera.orthoHeight = 270
    camera.near = 1
    camera.far = 2000
    canvas.cameraComponent = camera
    const panel = new Node('Trail')
    panel.layer = Layers.Enum.UI_2D
    ui.addChild(panel)
    panel.addComponent(UITransform).setContentSize(960, 540)
    const sprite = panel.addComponent(Sprite)
    sprite.sizeMode = Sprite.SizeMode.CUSTOM
    this.surface = typeof wx !== 'undefined' ? wx.createCanvas() : document.createElement('canvas')
    this.surface.width = 960
    this.surface.height = 540
    this.actors=new Node('Skeletons')
    this.actors.layer=Layers.Enum.UI_2D
    ui.addChild(this.actors)
    const overlay=new Node('Effects')
    overlay.layer=Layers.Enum.UI_2D
    ui.addChild(overlay)
    overlay.addComponent(UITransform).setContentSize(960,540)
    const front=overlay.addComponent(Sprite)
    front.sizeMode=Sprite.SizeMode.CUSTOM
    this.foreground=typeof wx !== 'undefined'?wx.createCanvas():document.createElement('canvas')
    this.foreground.width=960
    this.foreground.height=540
    this.overlayTexture.reset({width:960,height:540,format:Texture2D.PixelFormat.RGBA8888})
    this.overlayFrame.texture=this.overlayTexture
    front.spriteFrame=this.overlayFrame
    this.art.background=this.surface.getContext('2d')
    this.art.foreground=this.foreground.getContext('2d')
    this.art.skeleton=this.pose.bind(this)
    this.loadArtwork()
    this.trail = createTrail(this.art.background,
      k => sys.localStorage.getItem(k) || '', (k,v) => sys.localStorage.setItem(k,v), undefined, this.art)
    this.texture.reset({width:960,height:540,format:Texture2D.PixelFormat.RGBA8888})
    this.frame.texture = this.texture
    sprite.spriteFrame = this.frame
    panel.on(Node.EventType.TOUCH_START, (e:EventTouch) => {
      const p = e.getUILocation()
      this.trail.press(p.x,540-p.y,e.getID() ?? 0)
    })
    panel.on(Node.EventType.TOUCH_MOVE,(e:EventTouch)=>{
      const p=e.getUILocation()
      this.trail.slide(p.x,540-p.y,e.getID() ?? 0)
    })
    const release=(e:EventTouch)=>this.trail.release(e.getID() ?? 0)
    panel.on(Node.EventType.TOUCH_END,(e:EventTouch)=>{
      const p=e.getUILocation()
      this.trail.drop(p.x,540-p.y,e.getID() ?? 0)
    })
    panel.on(Node.EventType.TOUCH_CANCEL,release)
    game.on(Game.EVENT_HIDE,this.trail.pause,this)
    this.update(1/30)
  }

  update(dt:number) {
    this.elapsed += dt
    if (!this.trail || this.elapsed < 1/30) return
    this.trail.tick(this.elapsed)
    this.elapsed = 0
    this.used=0
    this.art.foreground.clearRect(0,0,960,540)
    this.trail.draw()
    for(let i=this.used;i<this.pool.length;i++)this.pool[i].node.active=false
    this.overlayTexture.uploadData(this.foreground)
    this.texture.uploadData(this.surface)
  }

  onDestroy() {
    if(this.trail)game.off(Game.EVENT_HIDE,this.trail.pause,this)
    this.overlayFrame.destroy()
    this.overlayTexture.destroy()
    this.frame.destroy()
    this.texture.destroy()
  }
}
