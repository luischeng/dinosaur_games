import { _decorator, Component, Node, Camera, Canvas, Sprite, SpriteFrame,
  Texture2D, UITransform, Layers, view, ResolutionPolicy, sys, game, Game, EventTouch } from 'cc'
import { createTrail } from './Trail'
declare const wx: any

@_decorator.ccclass('EchoMain')
export class EchoMain extends Component {
  private trail!: ReturnType<typeof createTrail>
  private texture = new Texture2D()
  private frame = new SpriteFrame()
  private surface: any
  private elapsed = 0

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
    this.trail = createTrail(this.surface.getContext('2d'),
      k => sys.localStorage.getItem(k) || '', (k,v) => sys.localStorage.setItem(k,v))
    this.texture.reset({width:960,height:540,format:Texture2D.PixelFormat.RGBA8888})
    this.frame.texture = this.texture
    sprite.spriteFrame = this.frame
    panel.on(Node.EventType.TOUCH_START, (e:EventTouch) => {
      const p = e.getUILocation()
      this.trail.press(p.x,540-p.y)
    })
    panel.on(Node.EventType.TOUCH_END,this.trail.release)
    panel.on(Node.EventType.TOUCH_CANCEL,this.trail.release)
    game.on(Game.EVENT_HIDE,this.trail.pause,this)
    this.update(1/30)
  }

  update(dt:number) {
    this.elapsed += dt
    if (!this.trail || this.elapsed < 1/30) return
    this.trail.tick(this.elapsed)
    this.elapsed = 0
    this.trail.draw()
    this.texture.uploadData(this.surface)
  }

  onDestroy() {
    if(this.trail)game.off(Game.EVENT_HIDE,this.trail.pause,this)
    this.frame.destroy()
    this.texture.destroy()
  }
}
