// Animation keys use Spine coordinates (+Y up), degrees and a 320px rest width.
const heights=[224,216,239,170,388,257,280,378]
const knees=[
 [.815,.21,.48,.49,.79],[.875,.36,.495,.495,.60,.60,.716,.716,.85],
 [.85,.16,.35,.35,.50,.50,.68,.68,.84],[.84,.24,.43,.43,.56,.56,.72,.72,.89],
 [1],[1],[.84,.19,.54,.54,.85],[.705,.035,.385,.385,.75]
]
// neck, skull, tail base, tail tip, in fractions of the source image
const anchors=[
 [.59,.46,.76,.29,.39,.63,.17,.58],
 [.73,.57,.82,.18,.45,.69,.21,.84],
 [.60,.57,.75,.40,.33,.68,.16,.72],
 [.70,.58,.83,.52,.4,.58,.16,.46],
 [.52,.43,.47,.26,.48,.75,.65,.78],
 [.55,.52,.36,.39,.70,.55,.84,.37],
 [.46,.48,.24,.47,.68,.48,.87,.58],
 [.34,.42,.22,.31,.56,.55,.81,.57]
]
const moves                          ={
 // time, rise, lean, neck, jaw/head, tail, tip, stride, foot lift
 idle:[[0,0,0,0,0,0,0,0,0],[.6,3,1,2,-3,-4,-4,0,0],[1.2,0,0,0,0,0,0,0,0],[1.8,-2,-1,-2,3,4,5,0,0],[2.4,0,0,0,0,0,0,0,0]],
 run:[[0,0,-3,1,0,3,2,-19,0],[.1,6,-4,-3,2,-3,1,0,13],[.2,0,-3,1,0,3,2,19,0],[.3,6,-4,-3,2,-3,1,0,-13],[.4,0,-3,1,0,3,2,-19,0]],
 attack:[[0,0,0,0,0,0,0,0,0],[.045,-5,5,6,7,-5,-6,4,0],[.105,-7,-8,-6,-9,9,6,-8,4],[.22,0,0,0,0,0,0,0,0]],
 skill:[[0,0,0,0,0,0,0,0,0],[.09,-8,7,9,8,-8,-9,8,0],[.2,6,-9,-8,-9,9,13,-10,8],[.41,-4,-2,-2,3,3,-4,4,0],[.64,0,0,0,0,0,0,0,0]],
 jump:[[0,-6,0,0,0,0,0,0,0],[.18,5,9,4,4,-7,-6,18,9],[.43,3,-4,3,-6,5,4,-13,7],[.61,-8,-5,-2,3,3,3,4,0],[.68,0,0,0,0,0,0,0,0]],
 evade:[[0,0,0,0,0,0,0,0,0],[.14,-12,7,-8,-6,8,4,-15,5],[.48,-6,-4,5,4,2,-4,11,0],[.8,0,0,0,0,0,0,0,0]],
 hurt:[[0,0,0,0,0,0,0,0,0],[.07,5,9,6,9,-9,-9,8,6],[.17,-4,-3,-2,-3,4,2,-5,0],[.3,0,0,0,0,0,0,0,0]],
 spring:[[0,0,0,0,0,0,0,0,0],[.14,-29,-4,3,-5,6,4,0,0],[.38,5,8,3,6,-6,-5,5,4],[.8,0,-6,-4,-5,6,7,-7,0],[1,0,0,0,0,0,0,0,0]]
}
function motion(id       ,clip       ,clock       ){
 const keys=moves[clip]
 const end=keys[keys.length-1][0]
 const t=Math.max(0,clip==='idle'||clip==='run'?clock%end:Math.min(end,clock))
 let i=1
 while(i<keys.length-1&&t>keys[i][0])i++
 const a=keys[i-1],b=keys[i]
 const pose=a.map((v,j)=>v+(b[j]-v)*(t-a[0])/(b[0]-a[0]))
 if(id>=4)for(let j=2;j<=7;j++)pose[j]*=-1
 if(id===1){pose[3]*=.6;pose[4]*=.6}
 if(clip==='skill'&&(id===1||id===3)){pose[5]*=2;pose[6]*=1.7;pose[2]*=-.65}
 if(id===4||id===5){pose[2]*=.5;pose[1]*=.5}
 return pose
}

// Normalized timing shared by the WeChat cutout and Spine bone timelines.
// Lower jaw angles are clockwise in image space. Close once, at the damage frame.
const biteKeys=[
 [0,1,0],[.12,1.12,0],[.32,2.12,8],[.43,2.22,10],
 [.5,2.22,-31],[.59,2.16,-31],[.76,1.57,-10],[.94,1,0],[1,1,0]
]
function bitePose(u       ){
 let i=1
 while(i<biteKeys.length-1&&u>biteKeys[i][0])i++
 const a=biteKeys[i-1],b=biteKeys[i],f=Math.max(0,Math.min(1,(u-a[0])/(b[0]-a[0])))
 return [a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]
}

                                                                                                             
                                                                                                                                                                                                                                                                                                                                                                                                                                                        
                                                           
const names=['霸王龙','梁龙','原角龙','甲龙']
const colors=['#6dd671','#53cbd8','#ff9960','#c9a2ff']
const levels=['破壳广场','豆豆农场','荒野公路','悬崖吊桥']
const foes=[['机械兵','小机器人'],['豆子炸弹','射豆机','青小豆'],['恐龙战队','刺龙老大'],['弹簧袋鼠龙']]
const tips=['机器人要交出龙蛋了！红区亮起时闪避。','先打带引信的豆子炸弹，爆炸会波及后排！','刺龙正面有尖甲，躲过冲锋再放绝招。','它要把蛋送去机械部队！等袋鼠龙落地再反击。']
const wins=['拦下了运蛋队！带这些蛋去找家人吧。','黑雾散去，青小豆送来了第二颗伙伴蛋。','刺龙战队恢复自由，把恐龙战车交给了你。','战车归队，弹药补满！获得两件进阶神器。']
const key='echo-trail-v1'
function createTrail(g    , read                   , write                          , audio                   , art                   ={}){
 const fresh=()     =>({step:'mail',level:0,team:[],lead:0,cleared:0,xp:[0,0,0,0],relics:0})
 let s=fresh(), confirming=false, resetFailed=false
 let error=false
 try {const old=JSON.parse(read(key)||'null'); if(old&&Array.isArray(old.team)&&old.xp&&levels[old.level])s=old}catch{error=true}
 let evade=0, origin=0, ending=0
 let t=0, time=0, paused=false, hp=100, enemy        =[], target=0, cycle=0, delay=0, weak=0, dodge=0, skill=0, support=0, strike=0, jump=0, hit=0, climb=0, move=0, px=160, hint='', flash=0, turn=0
 let buttons                                                       =[]
 let unlocked=false, muted=false
 try{muted=read('echo-muted')==='1'}catch{}
 const sound=(id       )=>{if(audio&&unlocked&&!muted&&!paused)audio(id)}
 function music(){
   if(!audio||!unlocked)return
   const p=s.step
   if(muted||paused||['lost','won','crane','choose'].includes(p))return audio('off')
   if(p==='portal')return audio('warp')
   if(['mail','seal','opening','letter0','letter1','letter2'].includes(p))return audio('letter')
   if(['gate','egg','knock','born'].includes(p)&&s.level===0)return audio('moons')
   audio(p==='fight'||p==='pursuit'?'battle':'valley')
 }
 const cues                      ={grove:'motor',escape:'hatch',stash:'rattle',cafe:'birds',theft:'warn',stand:'crash',letterTag:'paper',road:'hatch',seal:'climb',opening:'paper',letter1:'paper',letter2:'paper',won:'win',lost:'lost',born:'hatch',knock:'hit',lower:'motor',raising:'motor',crane:'win',choose:'hatch'}
 let aim=0
 let sparks                                                    =[]
 let replay               
 const save=()=>{if(replay)return;try{write(key,JSON.stringify(s));error=false}catch{error=true}}
 // One independent recording per page. End times include reading pauses.
 const readings                                           ={
   letter0:{file:'elder',ends:[3.55,7.9,12.2,17.1,22.1]}
 }
 let narration=true
 try{narration=read('echo-narration')!=='0'}catch{}
 function readPage(){
   const track=readings[s.step]
   if(track&&narration&&!muted&&unlocked){time=0;sound('read:'+track.file)}
 }
 const go=(p       )=>{if(readings[s.step]&&audio)audio('stopReader');if(replay&&(p==='egg'||p==='camp')){s=replay;replay=undefined;p='camp'}s.step=p;time=0;buttons=[];release();paused=false;save();music();if(cues[p])sound(cues[p]);readPage();sparks=[]}
 const msg=(v       )=>{hint=v;flash=1.2}
 function restart(){
   const next=fresh(), encoded=JSON.stringify(next)
   try{
     write(key,encoded)
     if(read(key)!==encoded)throw Error('Save verification failed')
   }catch{
     resetFailed=true
     return
   }
   s=next
   revival=joy=score=course=round=0;letter=''
   confirming=resetFailed=paused=error=false
   enemy=[];sparks=[];buttons=[]
   evade=ending=t=time=climb=move=flash=target=cycle=delay=weak=dodge=skill=support=strike=jump=hit=turn=aim=0
   hp=100;px=160;hint=''
   music()
 }
 // The square checkpoint survives a camp visit, including a detour to another level.
 const warehouse=['keyReady','openingDoor','inside','charge','rescued']
 const lunch=['escape','stash','cafe','meal','returnBag','theft']
 const scenes=[...warehouse,...lunch,'grove','trail','entry','hall','ambush','reinforce','chase','missed','caught','pursuit','supply','approach','gateWalk','tumble','pit','flame','cook','clamber','stand','unlock','letterTag','road']
 const inSquare=()=>s.level===0&&scenes.includes(s.step)
 const onPath=()=>s.step==='trail'||s.step==='hall'||s.step==='pursuit'
 const boss=()=>s.level===0&&s.square==='chief'
 const logs=[440,1280,2210,3170], lamps=[860,1720,2650]
 const mines=[550,1030,1460,2030,2460,2850,3420,3830,4400,4920]
 let held                                                          
 let drag                                                                                    
 function draggable(key       ,x       ,y       ,paint                          ,accept                          ,w=122,h=105){
   if(drag?.key===key)paint(drag.x,drag.y)
   else paint(x,y)
   zone(x,y,w,h,id=>{if(!drag)drag={id,key,x,y,accept}})
 }
 function drop(x       ,y       ,id=0){
   const item=drag
   release(id)
   if(item?.id===id)item.accept(x,y)
 }
 function release(id        ){
   if(id===undefined||guideTouch?.id===id)guideTouch=undefined
   if(id===undefined||drag?.id===id)drag=undefined
   if(id!==undefined&&held?.id!==id)return
   held=undefined;walking=false;move=0
 }
 function slide(x       ,y       ,id=0){
   if(guideTouch?.id===id){scrollGuide(guideTouch.y-y);guideTouch.y=y;return}
   if(drag?.id===id){drag.x=x;drag.y=y}
   if(held&&held.id===id&&(Math.abs(x-held.x)>held.w/2||Math.abs(y-held.y)>held.h/2))release(id)
 }
 let travel=0,walking=false,air=0,stun=0,crushing=false,crushUsed=false
 function chapter(part       ){
   s.milestone=completed()
   if(part==='complete'){delete s.square;finish();return}
   if(part==='grove'){delete s.supplied;delete s.packed}
   if(part==='approach'||part==='flame')delete s.woodMask
   if(part==='supply')s.supplied=true
   if(part==='caught')s.caught=true
   sprint=boost=ingredients=rope=height=0
   if(part==='clamber')resumeSpelling()
   else delete s.spelling
   s.square=part
   s.milestone=completed()
   roll=rest=bump=popupLife=0;signal=-1
   travel=air=stun=0;walking=false
   flash=0
   if(part==='escort'||part==='scout'||part==='guards'||part==='chief')start()
   else go(part)
 }
 // Each obstacle is settled once. A failed attempt stays failed on reload.
 const bonus=()=>Object.values(s.obstacles||{}).filter(Boolean).length
 let popup='',popupLife=0,signal=-1,deadline=0
 function settle(key       ,ok        ){
   s.obstacles??={}
   if(key in s.obstacles)return
   s.obstacles[key]=ok
   save()
   popup=ok?'恐龙币 +1':'这次没有奖励'
   popupLife=1
   if(ok)sound('climb')
 }
 function routeScore(){
   box(40,115,218,50,ink,17)
   coin(70,141);txt('沿途 '+bonus()+' / 15',162,141,21,gold)
   if(popupLife>0)txt(popup,353,149,22,cream,5)
 }
 function watchSignal(){
   const at=lamps.find(m=>m>travel&&m-travel<235)
   if(!at)return
   if(signal!==at){
     signal=at
     const left=4-(time+at/400)%4
     // Only count a window with enough time to walk through.
     deadline=time+left+(left<(at-travel)/174+.25?4:0)
   }
   if(time>=deadline)settle('light'+at,false)
 }
 const punches=[440,880,1240,1740,2120,2460,2900,3260]
 let roll=0,rest=0,bump=0
 function hallTick(dt       ){
   roll=Math.max(0,roll-dt);rest=Math.max(0,rest-dt)
   if(bump>0){bump-=dt;return}
   const next=travel+dt*200
   for(const at of punches){
     if(travel<at-144&&next>=at-144)sound('warn')
     if(travel>=at||next<at)continue
     const ok=roll>0
     settle('fist'+at,ok)
     if(!ok){
       travel=at-230;bump=.48;rest=0;sound('hurt');return
     }
   }
   travel=next
   if(travel>=3560)chapter('ambush')
 }
 function glove(x       ,y       ,i       ,f       ,compact=false){
   g.save();g.translate(x,y);g.rotate([0,.62,-.55,0][i%4])
   const c=['#ec5642','#ffac36','#9e80f5'][i%3]
   if(!compact)box(0,-20,410,40,'#94aeba',6,4)
   if(!compact)for(let j=0;j<6;j++)box(50+j*51,-23,14,46,'#53687b',4,3)
   box(45,-52,41,104,gold,8,5)
   box(-52,-63,105,119,c,24,5)
   for(let j=0;j<4;j++)box(-74,-62+j*29,76,31,c,13,4)
   box(-21,14,66,40,c,17,4)
   box(-62,-54,46,6,'#fff2ae',3)
   if(f>.65)for(let j=0;j<3;j++)box(96,-60+j*60,50+j*21,4,cream,2)
   g.restore()
 }
 function hallScene(){
   box(0,0,960,540,'#172e46')
   for(let j=0;j<8;j++){
     const x=180*j-travel%180
     box(x,0,176,380,'#304e68',10,4)
     box(x+13,89,150,257,'#1b344e',19,4)
     box(x+38,108,100,10,'#6be8f6',5)
     for(let k=0;k<7;k++)box(x+33,144+k*26,111,11,'#395670',3)
     box(x,375,177,50,'#658398',3,3)
     for(let k=0;k<5;k++)poly(gold,[x+k*36,382,x+k*36+16,382,x+k*36+4,401,x+k*36-12,401])
   }
   const idx=punches.findIndex(at=>at>travel)
   const d=idx<0?999:punches[idx]-travel
   const warning=d<=144
   if(warning){
     dot(214,376,102,14,'#ff4c5c',3)
     txt('！',215,213,47,'#ff8866',6)
   }
   const leap=ease(roll/.16)*ease((.86-roll)/.14)
   if(roll>0)for(let j=0;j<5;j++)box(152,254+j*23,100+j*23,5,'#a5fcff',3)
   dragon(s.lead,214-126*leap+(bump>0?sin(t*59)*8:0),378-47*leap,.86)
   punches.forEach((at,i)=>{
     const gap=at-travel
     if(gap>490||gap< -115)return
     const f=ease(1-Math.abs(gap)/90)
     glove(214+gap+287-216*f,[304,278,340,317][i%4],i,f)
   })
   box(40,28,575,75,ink,20)
   txt(bump>0?'被击退了，再试一次！':roll>0?'闪避中':d<105?'闪避！':warning?'拳头要来了！':'机械走廊  ·  等红圈再闪避',327,56,23,warning?gold:cream)
   box(72,80,511,8,'#536876',4);box(72,80,511*travel/3560,8,gold,4)
   routeScore()
   txt('通过 '+(idx<0?8:idx)+' / 8',441,468,24)
   btn(rest>0?'恢复中':'闪避',802,463,172,()=>{
     if(rest>0||bump>0)return
     roll=.86;rest=1;sound('dodge')
   },rest>0?'#8ba8b0':warning?gold:'#83eaff',75)
 }
 function advanceRoad(dt       ){
   popupLife-=dt
   if(s.step==='hall'){hallTick(dt);return}
   if(s.step==='trail')watchSignal()
   const chase=s.step==='pursuit', speed=chase?248:174
   air=Math.max(0,air-dt);stun=Math.max(0,stun-dt)
   if(stun>0||(!chase&&!walking))return
   const next=travel+dt*speed
   if(!chase&&Math.floor(time/5)!==Math.floor((time-dt)/5))sound('birds')
   if(chase&&mines.some(at=>travel<at-200&&next>=at-200))sound('rattle')
   for(const mark of chase?mines:logs){
     if(!chase&&travel<mark&&next>=mark)settle('log'+mark,air>=.09&&air<=.74)
     if(travel<mark&&next>=mark&&(air<.09||air>.74)){
       travel=mark-(chase?320:215);stun=.58;air=0;walking=false
       sound('hurt');msg(chase?'踩到地雷！靠近再跳':'碰到树干啦，靠近时点跳跃')
       return
     }
   }
   if(!chase)for(const mark of lamps){
     if(travel<mark&&next>=mark-58&&next<=mark+58&&lit(mark)){
       settle('light'+mark,false)
       travel=mark-175;walking=false;stun=.45;air=0
       sound('warn');msg('被发现了！等绿灯再走')
       return
     }
   }
   if(!chase)for(const mark of lamps)if(travel<mark&&next>=mark)settle('light'+mark,true)
   travel=next
   if(travel>=(chase?5240:3520))chapter(chase?'supply':'entry')
 }
 function lit(mark       ){return (time+mark/400)%4<2.05}
 function wagon(x       ,y       ){
   dot(x,y+3,134,12,'#102c4166')
   if(art.prop3){g.drawImage(art.prop3,x-137,y-164,274,172);return}
   for(let i=0;i<3;i++)egg(x-84+i*50,y-82+sin(t*5+i)*2,.65,colors[i])
   box(x-121,y-68,158,52,'#9a5332',10,4)
   for(let i=0;i<3;i++)box(x-107+i*54,y-72,11,59,'#ffc869',4,2)
   box(x+35,y-103,72,86,'#d64b32',14,4)
   box(x+50,y-91,48,34,'#89e2e0',9,3)
   box(x-128,y-32,247,17,'#527184',6,4)
   for(const a of [-80,72]){
     dot(x+a,y-17,25,25,ink);dot(x+a,y-17,14,14,'#93b1bc')
     dot(x+a+7*sin(travel/24),y-17+7*Math.cos(travel/24),4,4,ink)
   }
 }
 function pathScene(){
   const chase=s.step==='pursuit', length=chase?5240:3520
   const camera=(at       )=>214+at-travel
   const map=(chase?art.land3:art.land0)||art.map0
   if(map)g.drawImage(map,-travel/length*470,-215,1430,801)
   else box(0,375,960,165,'#935230')
   for(let i=0;i<16;i++)dot(i*75-travel%75,406+i%3*6,10,3,'#583a2644')
   let guide=chase?'看准地雷，快到脚边时跳！':'按住前进，松手停下'
   if(!chase)for(const at of lamps){
     const x=camera(at),on=lit(at)
     if(x<0||x>1030)continue
     dot(x,378,61,9,'#16344377')
     box(x-45,356,90,21,'#655447',6,4)
     box(x-9,273,18,84,'#896048',3,4)
     box(x-32,157,64,136,'#72503d',12,4)
     box(x-27,162,54,125,'#303d41',9)
     for(let j=0;j<13;j++)dot(x+(j%2?26:-25),168+(j*23)%110,4,5,'#af673a')
     for(let i=0;i<3;i++){
       const y=184+i*40
       dot(x,y,18,18,i===0&&on?'#ff3834':i===2&&!on?'#64ff87':i===1?'#875423':'#202c30',3)
       dot(x-5,y-5,6,4,'#ffffff66')
     }
     if(!s.obstacles?.hasOwnProperty('light'+at))coin(x,129)
     if(x>214&&x<449)guide=on?'红灯！停下等绿灯':'绿灯！现在通过'
   }
   const truck=775-travel/length*198
   if(chase)wagon(truck,367+sin(time*22)*3)
   for(const at of chase?mines:logs){
     const x=camera(at)
     if(x< -60||x>1010)continue
     if(chase){
       const drop=truck-107
       if(x>drop)continue
       const f=Math.min(1,(drop-x)/135)
       const bounce=52*(1-f)+48*sin(f*Math.PI)
       const kind=mines.indexOf(at)%3
       g.save();g.translate(x,349-bounce)
       if(kind===0)dot(0,5,36,22,'#374457',4)
       if(kind===1)box(-31,-11,62,39,'#75416e',7,4)
       if(kind===2){
         burst(0,0,37,'#ff803c')
         dot(0,0,23,23,'#432e4f',4)
       }
       box(-33,8,66,10,gold,4,2)
       dot(0,-15,13,12,sin(t*20)>0?'#ff414d':'#ffb1a2',3)
       g.restore()
     }else{
       if(art.prop2)g.drawImage(art.prop2,x-81,303,162,80)
       else box(x-42,327,85,49,'#854024',12,4)
       if(!s.obstacles?.hasOwnProperty('log'+at))coin(x,249+sin(t*5)*6)
       if(!art.prop2)dot(x+24,351,24,24,'#efbc76',4);if(!art.prop2)dot(x+24,351,12,12,'#a55e33',3)
     }
     if(x>214&&x<400){
       guide=x<214+(chase?155:112)?'跳！':'准备跳跃'
       txt('↓',x,295+sin(t*8)*5,34,gold,6)
     }
   }
   if(chase&&stun>0){
     burst(222,332,83*stun/.58,'#ff7424')
     burst(222,332,47*stun/.58,gold)
   }
   if(!chase)routeScore()
   const rise=air>0?125*sin(Math.PI*air/.84):0
   dot(214,379,66,9,'#172e3f66')
   dragon(s.lead,214,378-rise+(stun>0?sin(time*42)*6:0),.85)
   box(40,28,575,75,ink,20)
   txt(flash>0?hint:guide,327,56,23)
   box(72,80,511,8,'#536876',4);box(72,80,511*travel/length,8,gold,4)
   if(!chase)btn(walking?'前进中':'前进',152,463,164,id=>{
     held={id,x:152,y:463,w:164,h:75};walking=true
   },walking?'#4ad5ae':'#93efd2',75)
   txt(chase?'追上运蛋车':'穿过树林',480,465,24,cream,5)
   btn('跳跃',802,463,172,()=>{if(!air&&!stun){air=.84;sound('jump')}},air?'#a8c8cf':gold,75)
 }
 const survival=['approach','tumble','pit','flame','cook','clamber']
 let sprint=0,boost=0,ingredients=0,rope=0,height=0
 function satchel(x       ,y       ,k       ,open=false){
   g.save();g.translate(x,y);g.scale(k,k)
   box(-22,-57,44,29,'#a75b33',12,4)
   box(-12,-50,24,16,ink,6)
   box(-49,-39,98,88,'#9c4c2d',21,4)
   box(-40,-31,80,74,'#d88136',16,3)
   box(-32,5,64,34,'#f3a947',10,3)
   if(open)dot(0,-30,40,13,ink,3)
   else{
     box(-45,-38,90,42,'#ffbd56',14,3)
     box(-10,-14,20,26,'#8e432b',5,2)
     box(-6,-5,12,10,gold,3,2)
   }
   dot(0,24,8,6,ink)
   for(let j=-1;j<=1;j++)dot(j*8,15+Math.abs(j)*2,3,4,ink,0,j*.5)
   g.restore()
 }
 function lunchScene(){
   const p=s.step
   const banner=(a       ,b       )=>{
     box(52,40,744,100,ink,24)
     txt(a,424,72,26,gold);txt(b,424,111,21)
   }
   if(p==='escape'||p==='stash'){
     const happy=p==='escape'
     dragon(s.lead,203,380-(happy?32*Math.abs(sin(time*6)):0),1.18)
     if(happy){
       for(let i=0;i<3;i++)txt('♥',161+i*46,222+12*sin(time*5+i),27,'#ff8c89',3)
       banner('抢回来啦！蛋壳还是暖的！','听，是小家伙在敲蛋壳。把它轻轻放进背包吧。')
       satchel(653,323,1.42,true)
       draggable('savedEgg',396,319,(x,y)=>egg(x,y,1.14),(x,y)=>{
         if(Math.abs(x-653)<100&&Math.abs(y-315)<100)chapter('stash')
       })
       txt('把恐龙蛋拖进背包',480,465,25,cream,5)
     }else{
       banner('咕噜噜……是谁在打鼓？','原来是我的肚子！旁边的好吃餐厅飘来了香味。')
       box(733,207,21,173,'#77533b',4,3)
       box(709,217,177,66,'#a06539',9,3);txt('好吃餐厅',797,250,24,cream,3)
       dot(790,386,95,23,'#ffdd7599',3)
       txt('放这里',794,332+sin(t*5)*5,23,gold,4)
       draggable('savedBag',460,319,(x,y)=>satchel(x,y,1.18),(x,y)=>{
         if(x>=685&&x<=910&&y>=275&&y<=427)chapter('cafe')
       })
       txt('把背包拖到右边的墙角',480,465,25,cream,5)
     }
     return
   }
   const eating=p==='meal',returning=p==='returnBag',theft=p==='theft'
   const walk=ease(time/1.45)
   box(72,182,650,207,'#e7a35a',8,4)
   for(let i=0;i<3;i++){
     box(98+i*204,219,169,143,'#603e35',12,4)
     box(108+i*204,230,149,121,'#ffd782',9)
   }
   for(let i=0;i<14;i++)box(58+48*i,164,49,53,i%2?'#ffefcb':'#cb4a38',12,2)
   box(270,149,258,63,'#773728',16,4);txt('好吃餐厅',399,180,31,gold)
   box(710,205,23,185,'#835039',5,3)
   if(theft)mouse(756+39*ease(time/1.4),384)
   else{
     if(returning){
       // Peek out behind the bag before the thief lifts it.
       const peek=ease((time-.15)/1.12)
       g.save();g.beginPath();g.rect(650,315,104,38);g.clip()
       const im=art.prop0
       if(im)g.drawImage(im,770-109*peek,250+sin(time*12)*4,190,134)
       else dot(810-85*peek,338,52,7,'#a276d9',2,.25)
       g.restore()
     }
     satchel(790,344,.83)
   }
   if(p==='cafe'){
     banner('背包放好了！','蛋宝宝，乖乖等我回来哦！')
     dragon(s.lead,516,384)
     btn('去好吃餐厅吃饭',480,465,275,()=>chapter('meal'))
   }else if(eating){
     const bites=Math.min(3,Math.floor(time/.72))
     banner('好吃餐厅  ·  今日招待','“辛苦啦，救蛋小英雄！这顿饭我请！”')
     dragon(s.lead,269+38*walk,370+9*sin(time*8),1.06)
     box(311,335,305,52,'#914928',8,4)
     box(296,321,337,22,'#dfa263',7,4)
     dot(467,315,102,13,cream,3)
     for(let i=bites;i<3;i++){
       const f=i===bites?ease((time%.72)/.68):0
       const x=(417+i*50)*(1-f)+367*f,y=296-33*sin(f*Math.PI)-6*f
       if(s.lead===0){dot(x,y,22,14,'#994623',3,-.4);dot(x+6,y-3,8,5,'#ffdb9b')}
       else fruitIcon(x,y,i%2)
     }
     if(bites===3)btn('吃饱了，去拿包',480,465,275,()=>chapter('returnBag'))
   }else{
     dragon(s.lead,returning?306+226*walk:532,379-(returning?Math.abs(sin(time*12))*7:0))
     if(returning)banner('吃饱啦，出发！',walk<.4?'回去拿背包喽！':'咦？墙角怎么有一条紫色的尾巴？')
     else{
       txt('！',561,228,46,gold,5)
       banner('站住！那是我的背包！','鼠龙大盗要溜了！12 秒内看准绿色区域，成功冲刺 5 次。')
       btn('追上鼠龙大盗',480,465,280,()=>chapter('chase'))
     }
   }
 }
 function mouse(x       ,y       ){
   const im=art['prop'+(Math.floor(t*8)%2)]
   dot(x,y,75,10,'#10273566')
   const foot=y-6*Math.abs(sin(t*12))
   if(im)g.drawImage(im,x-95,foot-134,190,134)
   else{
     dot(x-23,foot-43,53,29,'#a276d9',3)
     dot(x+5,foot-84,33,29,'#b282e6',3)
     dot(x-21,foot-106,20,21,'#df9edd',3)
     dot(x+18,foot-90,5,8,ink)
   }
   satchel(x+32,foot-47,.56)
 }
 function chaseTick(dt       ){
   const old=time-dt
   boost=Math.max(0,boost-dt)
   if(sprint>=5){chapter('caught');return}
   if(time>=12){chapter('missed');return}
   if(Math.floor(old/1.5)!==Math.floor(time/1.5))sound('climb')
 }
 function chaseScene(){
   const f=(time%1.5)/1.5,ready=f>=.26&&f<=.76&&boost<=0
   const ground=art.land3||art.map0
   if(ground)g.drawImage(ground,-time*38,0,1440,540)
   // Scenery only. The sprint rhythm and deadline are independent of the road.
   box(0,330,960,210,'#b07343')
   box(0,346,960,68,'#dc9d5d')
   for(let j=0;j<12;j++){
     const a=j*100-time*290%100
     dot(a,333+sin(j*3)*3,68,12,'#d79957')
     dot(a,357,35,3,'#efb775')
   }
   for(let j=0;j<5;j++){
     const a=(j*340+1700-time*350%1700)%1700-130
     if(j%2){
       dot(a,390,53,11,'#f6c781');dot(a,387,48,9,'#965631');dot(a-4,384,38,6,'#673b2e')
     }else{
       poly('#f3c57b',[a-82,349,a-38,336,a+5,314,a+37,331,a+83,349])
       poly('#c68143',[a+5,314,a+37,331,a+83,349,a-18,349])
     }
     for(let i=0;i<8;i++)dot(a+i*41,365+(i*17)%45,4+i,2,i%2?'#ad693d':'#ffcc84')
   }
   const x=170+80*sprint+24*sin(boost*6)
   for(let i=0;i<5;i++)dot(x-88-(time*230+i*25)%105,361-6*i,12,6,'#fff2bc99')
   dragon(s.lead,x,375-10*Math.abs(sin(t*12)),1.12)
   mouse(695+time*6,375)
   box(32,29,608,74,ink,20)
   txt('抓住鼠龙大盗   '+sprint+'/5     剩余 '+Math.ceil(12-time)+' 秒',336,65,26)
   box(50,415,860,103,'#102a40e8',24)
   txt(boost>0?'冲呀！':flash>0?hint:'指针进绿色时点冲刺',333,445,21)
   box(111,473,448,13,'#8299aa',6);box(227,473,224,13,'#75f1a2',6)
   dot(111+448*f,479,11,18,gold,3)
   btn('冲刺',774,465,188,()=>{
     if(boost>0)return
     if(ready){sprint++;boost=1.5-time%1.5;sound('dodge')}
     else{msg('等指针进入绿色！');flash=.45}
   },ready?gold:cream,70)
 }
 const sticks=[[125,357],[158,166],[410,187],[704,164],[754,382]]
 function timber(x       ,y       ,angle       ){
   g.save();g.translate(x,y);g.rotate(angle)
   box(-44,-9,88,18,'#b36634',7,3)
   dot(37,0,8,8,'#ffe299',2);box(-33,-6,52,4,'#f9b562',2);g.restore()
 }
 const vocabulary                      ={
   CAN:'可以',TEA:'茶',MILK:'牛奶',CAKE:'蛋糕',SOUP:'汤',BEEF:'牛肉',MENU:'菜单',JUICE:'果汁',
   SALAD:'沙拉',HONEY:'蜂蜜',FRUIT:'水果',HUNGRY:'饥饿的',CHICKEN:'鸡肉',NOODLES:'面条',
   DUMPLINGS:'饺子',HAMBURGER:'汉堡包',VEGETABLE:'蔬菜',DELICIOUS:'美味的',
   SAME:'相同的',QUIET:'安静的',FOLLOW:'跟随',THEY:'他们',THESE:'这些',TASK:'任务',
   BREAK:'休息',BUSY:'忙碌的',PROBLEM:'问题',ALSO:'也',PEOPLE:'人们',PLEASE:'请',
   LITTLE:'少量的',HEALTHY:'健康的',DIFFERENT:'不同的',FRIENDLY:'友好的',SCIENCE:'科学',
   FESTIVAL:'节日',TOGETHER:'一起',PROJECT:'项目',ENJOY:'享受',FAVOURITE:'最喜欢的',
   SUBJECT:'学科',USUALLY:'通常',SOMETIMES:'有时',REMEMBER:'记得',EXERCISE:'锻炼',
   ENOUGH:'足够的',BALANCE:'平衡',MANY:'许多',ALWAYS:'总是',ELEVEN:'十一',TWELVE:'十二',
   WRITE:'写',DEAR:'亲爱的',AFRAID:'害怕的',MINUTE:'分钟',OFTEN:'经常',POPULAR:'受欢迎的',
   TRAVEL:'旅行',COUNTRY:'国家',FIRST:'第一',MOST:'最多的',WONDERFUL:'精彩的',WELCOME:'欢迎',
   IMPORTANT:'重要的',BETWEEN:'在两者之间',SHAPE:'形状',NATURAL:'自然的',PICTURE:'图片',
   DRIVE:'驾驶',WALL:'墙',AUGUST:'八月',TWO:'二',EVERYTHING:'一切',PRINCIPAL:'校长'
 }
 function shuffled(items         ){
   for(let i=items.length-1;i>0;i--){
     const j=Math.floor(Math.random()*(i+1))
     ;[items[i],items[j]]=[items[j],items[i]]
   }
   return items
 }
 function dealLetters(){
   const q=s.spelling ,word=q.words[q.step]
   const extras=shuffled([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter(c=>!word.includes(c)))
   q.tiles=shuffled([...word.slice(1),...extras.slice(0,Math.max(2,7-word.length))]).join('')
   q.slots=Array(word.length).fill(-1)
 }
 function resumeSpelling(){
   if(!s.spelling){
     s.spelling={words:shuffled(Object.keys(vocabulary)).slice(0,5),step:0,tiles:'',slots:[]}
     dealLetters()
   }
   height=rope=s.spelling.step
   if(s.spelling.slots.slice(1).every(i=>i>=0))rope++
 }
 function spellingBoard(){
   const q=s.spelling ,word=q.words[q.step],gap=Math.min(84,640/word.length)
   const left=364-(word.length-1)*gap/2
   box(24,107,680,405,'#102b3df5',24,3)
   txt('第 '+(q.step+1)+' 题   '+vocabulary[word],364,144,30,gold)
   for(let i=0;i<word.length;i++){
     const x=left+i*gap,filled=!i||q.slots[i]>=0
     box(x-gap/2+3,178,gap-6,72,!i?gold:filled?'#85e6b2':'#36566c',13,2)
     txt(filled?word[i]:'_',x,214,36,filled?ink:cream)
   }
   if(height<rope){txt('拼对啦！  '+word.toLowerCase(),364,342,36,'#85e6b2');return}
   txt(flash>0?hint:'把下面的字母拖进空格',364,282,21,flash>0?gold:cream)
   const cols=Math.ceil(q.tiles.length/2)
   for(let i=0;i<q.tiles.length;i++){
     if(q.slots.includes(i))continue
     const n=i<cols?cols:q.tiles.length-cols
     const x=364+(i%cols-(n-1)/2)*104,y=i<cols?354:450
     draggable('tile'+i,x,y,(a,b)=>{
       box(a-42,b-38,84,80,'#ad7542',14)
       box(a-42,b-41,84,74,cream,14)
       txt(q.tiles[i],a,b-4,36,ink)
     },(a,b)=>{
       const j=Math.round((a-left)/gap)
       if(Math.abs(b-214)>48||j<1||j>=word.length||q.slots[j]>=0)return
       if(q.tiles[i]!==word[j]){msg('再试一次，已放好的字母会保留');return}
       q.slots[j]=i;flash=0;buttons=[]
       if(q.slots.slice(1).every(index=>index>=0)){rope++;sound('climb')}
       else sound('tap')
       save()
     },96,90)
   }
 }
 function walkButton(label       ){
   box(58,60,680,70,ink,22);txt(label,398,95,24)
   btn(walking?'前进中':'按住前进',152,463,164,id=>{
     held={id,x:152,y:463,w:164,h:75};walking=true
   },'#93efd2',75)
 }
 function wellWall(scroll       ){
   box(0,0,960,540,'#243747')
   for(let j=-1;j<9;j++){
     const y=j*76-scroll%76
     for(let i=-1;i<6;i++){
       const x=i*192+(j%2)*96
       box(x,y,189,73,i===0||i===4?'#425465':'#526070',13)
       box(x+13,y+5,154,5,'#82919b55',2)
     }
   }
   box(0,0,960,540,'#101b2b55')
 }
 function trap(falling        ){
   const f=falling?time:0
   if(f>.68){
     wellWall((f-.68)*610)
     for(let i=0;i<8;i++)timber(175+i*92,(f-.68)*424+sin(i)*87,f*5+i)
     dragon(s.lead,535,80+330*ease((f-.68)/.82),1)
     return
   }
   wagon(100,340)
   dot(640,383,138,35,'#926441',4);dot(640,382,123,30,'#101929')
   g.save();g.beginPath();g.rect(0,0,960,411);g.clip()
   for(let i=0;i<6;i++){
     const x=543+i*39
     g.save();g.translate(x,374+sin(i)*3+170*ease((f-i*.024)/.54))
     g.rotate(.09*sin(i*3)+(i-2.5)*f*1.5)
     box(-17,-22,34,50,'#ac693a',4,2);box(-13,-20,6,42,'#e4a15c',2)
     dot(5,-14,3,3,ink);g.restore()
   }
   for(let i=0;i<16;i++)dot(541+i*13,373+sin(i*4)*17+f*240,10,4,i%2?'#afaf4a':'#e0bb5a',0,i+f*6)
   dragon(s.lead,falling?640:185+travel,374+f*f*460,1)
   g.restore()
   if(falling)txt('咔嚓！木板断了！',480,161,30,cream,7)
   else walkButton('车辙断了……跟着脚印往前走')
 }
 function entrance(){
   const p=s.step,opening=p==='openingDoor',atDoor=p!=='gateWalk'||travel>=455
   const lift=opening?ease(time/1.1):0
   box(453,158,466,230,'#987055',7,5)
   for(let i=0;i<15;i++)box(460+i*30,163,6,218,'#694737')
   poly('#683d32',[414,164,684,37,953,164],5)
   poly('#c56742',[410,152,684,24,958,152,954,169,684,48,414,169],4)
   box(586,141,264,245,ink,7,5)
   g.save();g.beginPath();g.rect(595,151,246,231);g.clip()
   for(let i=0;i<8;i++){
     const y=151+i*29-lift*235
     box(595,y,246,29,'#89929b',3,2);box(601,y+3,230,5,'#cbd1d5')
     for(const x of [608,828])dot(x,y+16,4,4,'#444d54')
   }
   box(683,244-lift*235,72,62,'#485664',10,4)
   dot(719,268-lift*235,11,11,gold);box(714,268-lift*235,10,22,gold)
   g.restore()
   box(588,95,262,51,'#ffce74',10,4);txt('恐龙蛋仓库',719,121,25,ink)
   dragon(s.lead,atDoor?592+lift*115:137+travel,376,1-.3*lift)
   if(!atDoor){
     btn('按住前进',152,463,164,id=>{held={id,x:152,y:463,w:164,h:75};walking=true},'#93efd2',75)
     txt('走到铁门前',342,462,22,cream,4)
   }else if(p==='gateWalk')btn('拿出钥匙',720,465,218,()=>chapter('keyReady'))
   else if(!opening){
     dot(601,245,18,18,gold,3);dot(601,245,8,8,ink)
     box(617,240,55,10,gold);box(657,244,9,16,gold)
     const turnKey=()=>{sound('motor');chapter('openingDoor')}
     zone(718,270,135,134,turnKey);btn('打开铁门',720,465,218,turnKey)
   }
 }
 const stations=[105,236,367,498,629]
 function workshop(scan=false){
   box(0,0,960,540,'#192d41')
   const offset=s.step==='inside'?travel:455
   for(let j=0;j<9;j++){
     const x=j*146-offset%146
     box(x,20,136,344,'#30485a',8)
     box(x+8,35,119,11,'#ffc571',4)
     poly('#ffeab414',[x+8,49,x+127,49,x+190,346,x-65,346])
     box(x,372,140,168,'#486075',5)
   }
   for(const y of [98,132]){box(0,y,960,17,'#152635');box(0,y+3,960,5,'#6b8a99')}
   box(0,366,960,8,gold)
   for(let i=0;i<5;i++){
     const x=stations[i]+455-offset,y=295
     const a=x
     box(a-56,y,112,69,'#486373',10,4)
     box(a-60,y-6,120,15,'#a2c3c9',5,3)
     for(let j=0;j<3;j++)dot(a-34+j*16,y+25,5,5,sin(t*4+i+j)>0?'#78ffcb':'#35515b')
     for(let j=0;j<3;j++)box(a+14,y+19+j*10,30,5,ink,2)
     txt('0'+(i+1),a-16,y+49,16,cream)
     if(i%2===1){box(a-38,246,76,40,'#a77850',4,3);box(a-5,246,10,40,gold)}
     else if(!scan)egg(a,250,.79,colors[i/2])
   }
 }
 function pitScene(){
   const p=s.step
   if(p==='approach'||p==='tumble'){trap(p==='tumble');return}
   wellWall(0)
   box(0,394,960,146,'#423e40')
   const climbing=p==='clamber',lit=p==='cook'||climbing
   const rx=827
   box(rx-7,0,14,342,'#b47c40',6,3)
   for(let j=0;j<16;j++)dot(rx,j*21,9,4,'#ffda87',1,-.5)
   const wood=s.woodMask||0
   const count=sticks.filter((_,i)=>wood&(1<<i)).length
   for(let j=0;j<(p==='pit'?count:5);j++)timber(515,370+j*6,(j-2)*.24)
   if(lit){
     const glow=g.createRadialGradient?.(515,350,12,515,350,216)
     if(glow){glow.addColorStop(0,'#ffb031b0');glow.addColorStop(1,'#ff821100');g.fillStyle=glow;g.fillRect(295,130,440,440)}
     for(let i=0;i<15;i++){
       const a=t*7+i*3
       dot(514+sin(i*8)*40,357+sin(a)*11,15,31+sin(a)*12,i%2?gold:'#ff6e1d',0,.24*sin(a))
       dot(515+sin(i)*51,380-(t*85+i*19)%190,2,4,gold)
     }
     box(436,259,158,19,'#95a2b1',9,4)
     box(451,261,128,68,'#354459',31,5)
     dot(515,263,64,15,'#ffbd55',5)
     for(let i=0;i<7;i++){
       dot(468+15*i,263+sin(i+t*4)*4,6,4,i%2?'#59aa50':'#e67130')
       dot(489+10*i+sin(t+i)*9,248-(t*36+i*19)%85,9,14,'#fff9e283')
     }
   }
   dragon(s.lead,climbing?rx-55:288,climbing?367-56*height:378,climbing?.72:1)
   let guide=''
   if(p==='pit'){
     guide='把井边的木头拖进营火圈   '+count+' / 5'
     dot(515,381,91,34,'#ffcc5766',3)
     txt('营火圈',515,438,22,gold,4)
     sticks.forEach(([x,y],i)=>{
       if(wood&(1<<i))return
       draggable('log'+i,x,y,(a,b)=>{
         dot(a,b,58,24,'#ffce5355');timber(a,b,-.22)
       },(a,b)=>{
         if(Math.abs(a-515)>=96||Math.abs(b-381)>=62)return
         s.woodMask=(s.woodMask||0)|(1<<i);sound('climb')
         if(s.woodMask===31)chapter('flame')
         else save()
       })
     })
   }else if(p==='flame'){
     guide='木柴运回来了！咱们煮一锅热汤吧'
     btn('点火烧饭',480,466,235,()=>{sound('power');chapter('cook')})
   }else if(p==='cook'){
     guide=ingredients===3?'玉米南瓜汤做好啦！':flash>0?hint:'玉米南瓜汤  ·  把玉米和南瓜拖进锅里'
     const foods=['玉米','南瓜','苹果']
     foods.forEach((name,i)=>{
       if(ingredients&(1<<i))return
       draggable(name,119,164+i*128,(x,y)=>{
         box(x-62,y-45,124,90,ink,22,2)
         dot(x,y-12,i===0?13:24,20,[gold,'#ff913d','#ef594d'][i],2,.45)
         dot(x+7,y-31,10,5,'#7be694',1,-.4)
         txt(name,x,y+23,20)
       },(x,y)=>{
         if(Math.abs(x-515)>97||Math.abs(y-286)>68)return
         if(i===2){msg('苹果留着当点心吧！');return}
         ingredients|=1<<i;sound(ingredients===3?'hatch':'climb')
       })
     })
     if(ingredients===3)btn('喝汤，去爬绳',480,466,262,()=>chapter('clamber'))
     else txt('锅里已有  '+(ingredients===1?'玉米':ingredients===2?'南瓜':'清水'),515,460,23,cream,4)
   }else{
     guide='拼对一个单词爬一格   '+rope+' / 5'
     for(let i=1;i<=5;i++)box(rx-27,367-i*56,54,10,i<=rope?gold:cream,5,2)
     spellingBoard()
   }
   box(40,36,701,63,ink,21);txt(guide,390,68,23)
 }
 function squareScene(){
   const p=s.step
   if(lunch.includes(p))lunchScene()
   else if(p==='chase')chaseScene()
   else if(survival.includes(p))pitScene()
   else if(p==='hall')hallScene()
   else if(onPath())pathScene()
   else{
     const say=(who       ,a       ,b       ,label       ,next       )=>{
       box(58,49,740,130,'#0b283ff0',24,3)
       txt(who,428,76,19,gold)
       txt(a,428,113,24);txt(b,428,150,22,'#bef5e5')
       btn(label,480,465,318,()=>chapter(next))
     }
     if(p==='grove'){
       box(0,0,960,540,'#10473855')
       dragon(s.lead,245+ease(time/1.4)*80,377-Math.abs(sin(time*6))*8,1.18)
       wagon(810+Math.max(0,120-time*55),362)
       txt('咔哒… 咔哒…',698,219,23,gold,5)
       say('树林尽头  ·  机械兵','“队长，最后三颗蛋装好了！交给机械兵团吗？”','首次跳过木桩、抓住第一轮绿灯通过，各得 1 枚恐龙币。','跟上小家伙','trail')
     }else if(p==='entry'){
       dragon(s.lead,196,374);glove(694,315,0,0)
       say('小机器人基地  ·  机械走廊','车轮印钻进了铁门。咚！一只大拳头砸了下来。','自动前进，红圈亮起时闪避。首次躲过每拳得 1 枚恐龙币。','冲进机械走廊','hall')
     }else if(p==='ambush'){
       egg(833,319,1.2);dragon(s.lead,176,378);robot(559,375,false,false,true)
       say('基地大门  ·  机甲兵团','“看好这颗蛋！小机器人还等着咱们交货呢！”','点方向键移动，点普攻出招。红区出现时闪避！','迎战机械兵','scout')
     }else if(p==='reinforce'){
       egg(833,319,1.2);dragon(s.lead,175,378);robot(513,375,false,false,true);robot(687,375,false,false,true)
       say('机甲兵团  ·  增援','“一号倒下了！快，堵住基地出口！”','两名机械兵赶来增援。点选一个目标，集中攻击！','突破包围','guards')
     }else if(p==='missed'){
       dragon(s.lead,194,377);mouse(807,372)
       say('鼠龙大盗钻进了基地','“吱！”它把装着蛋的背包交给了机甲兵团。','再去夺回这颗蛋。已到手的恐龙币会保留。','重新挑战机甲兵团','scout')
     }else if(p==='caught'){
       dragon(s.lead,200,375);satchel(381,331,1);wagon(711+80*ease(time/2),370)
       say('抓到鼠龙大盗了  ·  首次奖励 50 枚','背包抢回来了，蛋也没事！绿车上还有三颗蛋！','跳过车尾投下的十枚地雷，追上运输车。','追上运蛋车','pursuit')
     }else if(p==='supply'){
       wagon(754,353);dragon(s.lead,217,373);robot(495,365,false,false,true)
       say('追上运输车  ·  车尾补给箱','咔嗒！补给到手。生命 100 → 130，持续到本关结束。','护车小兵挡住了去路。它的生命仍是 100。','迎战护车小兵','escort')
     }else if(['gateWalk','keyReady','openingDoor'].includes(p)){
       entrance()
     }else if(p==='inside'){
       workshop();dragon(s.lead,146+travel*.48,380)
       walkButton('往仓库深处走，看看是谁在操纵机器')
     }else if(p==='charge'||p==='stand'){
       workshop()
       const u=p==='stand'?1:ease((time-.48)/1.17)
       const x=866-315*u
       dragon(s.lead,364-u*159,380);robot(x,377-10*Math.abs(sin(u*15)),false,false)
       if(p==='charge'){
         box(x-139,167,201,62,cream,21,3);txt('嘿嘿嘿……',x-43,198,21,ink)
         const faceY=311-10*Math.abs(sin(u*15))
         box(x-42,faceY-23,82,47,ink,15,2)
         for(const side of [-1,1])dot(x+side*17,faceY-9,11,4,'#ff6348',0,-side*.38)
         poly(cream,[x-23,faceY+4,x,faceY+10,x+25,faceY+1,x+10,faceY+16,x-9,faceY+17])
         for(let i=0;i<6;i++)box(x+46+i*16,305+i*11,54,3,'#ffcf68')
         if(u>0&&u<1)for(let i=0;i<8;i++)dot(x+36+i*17,375-i*3,12,6,'#ffdb9688')
       }else
       say('恐龙蛋仓库  ·  小机器人','“嘿嘿，那口陷阱是我挖的！你居然爬出来了？”','机械拳每秒一击。留一次闪避，躲开它的碾压！','夺回龙蛋','chief')
     }else if(p==='unlock'){
       workshop(true)
       txt('找到机器上的三颗蛋，拖进背包',420,85,28,cream,6)
       const mask=s.packed||0
       box(697,238,202,165,'#945332',38,5)
       box(685,228,226,58,'#f5b45f',24,5)
       box(717,305,162,75,'#c28042',19,4)
       txt('背包  '+[1,2,4].filter(k=>mask&k).length+'/3',798,343,24,cream,4)

       for(let i=0;i<3;i++){
         if(mask&(1<<i)){egg(742+i*56,250,.49,colors[i]);continue}
         draggable('egg'+i,stations[i*2],247,(x,y)=>egg(x,y,.92,colors[i]),(x,y)=>{
           if(x<680||x>920||y<208||y>416)return
           s.packed=(s.packed||0)|(1<<i);sound('rattle')
           if(s.packed===7){delete s.supplied;chapter('rescued');sound('win')}
           else save()
         })
       }
     }else if(p==='rescued'){
       workshop(true)
       const y=204-260*(1-ease(time/.42))
       box(196,y-103,568,222,ink,33,5)
       txt('营救成功！',480,y-53,43,gold)
       for(let i=0;i<3;i++)egg(393+i*87,y+32,.72,colors[i])
       txt('三颗蛋都安全了！  ·  余额 '+coins()+' 恐龙币',480,y+90,22,cream)
       btn('打开地图',480,465,250,()=>{awardLevel();chapter('road')})
     }else if(p==='letterTag'){
       dragon(s.lead,185,382)
       for(let i=0;i<3;i++)egg(425+i*120,316+sin(t*4+i)*4,1.15,colors[i])
       box(494,299,104,54,cream,6,3);txt('给妈妈',546,326,21,ink)
       say('蛋壳上贴着一张小纸条','“妈妈说，破壳那天，要一起吃草莓面包。”','最后一个“包”字挤到了纸边。你想起信里的小面包师。','翻开送蛋地图','road')
     }else{
       box(135,199,680,196,'#ffe6aa',21,5)
       for(let j=0;j<18;j++)dot(257+j*26,283+sin(j*.4)*31,5,5,j<time*10?'#c25929':'#b79363')
       egg(241,276,.65);dot(721,279,24,32,'#86c64f',4,.5)
       txt('破壳广场',241,351,22,ink);txt('豆豆农场',721,351,22,ink)
       say('豆豆农场已解锁  ·  送蛋小队第一站','沿着绿色脚印走，穿过豆豆农场，就能找到第一户人家。','小家伙用鼻尖推了推地图。好，咱们送它们回家！','收好地图，准备出发','complete')
     }
   }
   btn('Ⅱ',onPath()?704:852,onPath()?60:151,75,pause,cream,52)
 }
 // Existing saves use xp as the level offset. Keep partial progress separate.
 const basic=['扑咬','抽打','角击','尾锤攻击']
 const tricks=['利齿暴击','尾鞭陀螺','拳打脚踢','万箭穿心']
 const duration=1.44
 let spentSkill=false,impact=false,swipe=0
 const phase=()=>1-skill/duration
 const menu=()=>s.lead===0?['小鸡肉','烤牛排','肉食大餐','肉皮']:['苹果','香蕉','混合果','叶子']
 const nutrition=[20,40,50,10]
 const prices=[15,25,50,10,20,200,150,200]
 const rewards=[20,20,50,100,100]
 const tasks=['孵化最后一颗蛋','初次击败机械兵','突破机械兵包围','追上运输车','击败小机器人']
 function progress(){
   const q=s.square||''
   if(s.cleared||['unlock','rescued','letterTag','road'].includes(q))return 5
   if(warehouse.includes(q)||survival.includes(q)||['supply','escort','approach','gateWalk','stand','chief'].includes(q))return 4
   if([...lunch,'chase','missed','caught','pursuit'].includes(q))return 3
   if(['reinforce','guards'].includes(q))return 2
   return s.team.length?1:0
 }
 const completed=()=>Math.max(s.milestone||0,progress())
 const coins=()=>(s.caught?50:0)+bonus()+rewards.slice(0,completed()).reduce((a,b)=>a+b,0)-(s.spent||0)
 const pantry=()=>s.lead===0?'meat':'fruit'
 function basket(){
   const stock=s[pantry()]
   return stock??((s.team[0]===0)===(s.lead===0)?[2,1,0,0]:[0,0,0,0])
 }
 function stockChange(i       ,n       ){
   const bag=basket().slice()
   bag[i]=(bag[i]||0)+n
   s[pantry()]=bag
 }
 let market=false,tab=0,notice='',pending=-1
 function coin(x       ,y       ){
   dot(x,y,18,18,'#d8851b',3);dot(x,y-2,15,15,'#ffe268')
   for(const d of [-1,0,1])dot(x+d*6,y-8+Math.abs(d)*2,2.4,5,'#a85a14',0,d*.5)
   dot(x,y+3,6,5,'#a85a14')
 }
 function buy(i       ){
   const approved=pending===i
   pending=-1
   if(i===7&&s.firstStrike){notice='先发制人已装备';return}
   const cost=prices[i]
   if(coins()<cost){notice='还差 '+(cost-coins())+' 枚恐龙币';return}
   if(i>=5&&!approved){
     pending=i;notice=i===7?'确认永久解锁？第一关首领每次开战先扣 10 点生命':'再点确认，花 '+cost+' 枚为'+title()+'强化'+(i===5?'攻击':'防御')
     return
   }
   const before=JSON.stringify(s)
   s.spent=(s.spent||0)+cost
   if(i<4)stockChange(i,1)
   else if(i===7)s.firstStrike=true
   else if(i===4)s.potions=(s.potions||0)+1
   else{
     const attr=i===5?'attack':'armor'
     const b=editBuddy()
     b[attr]=(b[attr]||0)+1
   }
   save()
   if(error){s=JSON.parse(before);notice='保存失败，未扣款';return}
   notice=i===7?'已装备先发制人，第一关首领开场 90 / 100':i<4?menu()[i]+' +1，回培养页喂食':i===4?'药水 +1，战斗中使用':title()+(i===5?' 攻击力 +1':' 防御力 +1')
   sound('climb')
 }
 function openShop(){market=true;pending=-1;tab=0;notice='';buttons=[]}
 function shop(){
   buttons=[]
   box(0,0,960,540,'#071d32bb')
   box(70,32,820,475,'#123449',28,5)
   txt('恐龙商店',205,82,31,gold)
   coin(423,82);txt(coins()+' 枚恐龙币',531,82,23)
   btn('关闭',796,83,119,()=>{market=false;buttons=[]},cream,47)
   ;['食物','药水与强化','任务账本'].forEach((v,i)=>btn(v,235+i*245,149,215,()=>{tab=i;pending=-1;notice=''},tab===i?gold:cream,49))
   if(tab===2){
     const list=[...tasks];list.splice(3,0,'抓住鼠龙大盗')
     list.forEach((v,i)=>{
       const y=205+i*44,k=i>3?i-1:i,done=i===3?s.caught:completed()>k
       txt(v,300,y,21);txt('+'+(i===3?50:rewards[k]),553,y,22,gold)
       txt(done?'已到账':(i===3?!s.caught&&completed()===3:k===completed()&&(k!==3||s.caught))?'下一步':'待完成',730,y,20,done?'#83efb8':cream)
     })
     txt('沿途奖励 +'+bonus()+' / 15  ·  累计支出 '+(s.spent||0)+' 枚',480,470,19)
     return
   }
   const b=buddy()
   txt(title()+'  ·  '+(tab===0?(s.lead===0?'肉食性':'植食性')+'伙伴':'普攻 '+power()+'   防御 '+(b.armor||0)),480,207,21,'#91efd4')
   const ids=tab===0?[3,0,1,2]:[4,5,6,7]
   ids.forEach((i,j)=>{
     const x=480+(j-(ids.length-1)/2)*188
     box(x-87,235,174,195,'#224f60',18)
     txt(i<4?menu()[i]:['恢复药水','攻击力强化','防御力强化','先发制人'][i-4],x,264,22,cream)
     txt(i<4?'经验 +'+nutrition[i]:['生命 +80','普攻 +1','受伤 −1','首领开场 −10'][i-4],x,304,20,'#91efd4')
     txt(i===7?'第一关 · 永久':i<=4?'库存 '+(i===4?s.potions||0:basket()[i]||0):'仅当前伙伴',x,339,17)
     if(i===7&&s.firstStrike){txt('已装备',x,387,21,gold);return}
     btn((pending===i?'确认 ':'购买 ')+prices[i],x,387,142,()=>buy(i),coins()>=prices[i]?gold:'#adc1cb',51)
   })
   txt(notice||'标价单位为恐龙币，点购买立即生效',480,467,19,gold)
 }
 const drills=['木桩','跳跃','闪避','绝招']
 const bonuses=['普攻 +1','跳跃保护 +0.04 秒','闪避保护 +0.04 秒','大招回血 +3']
 const homePages=['home','orchard','practice','nickname','grow']
 const blank=()      =>({nick:'',points:0,bond:0,stats:[0,0,0,0],vigor:0})
 function buddy(id=s.lead){return s.buddies?.[id]??blank()}
 function editBuddy(){
   s.buddies??={}
   return s.buddies[s.lead]??=blank()
 }
 const title=(id=s.lead)=>buddy(id).nick||names[id]
 const rank=(id=s.lead)=>Math.min(4,s.xp[id]||0)
 const health=()=>!s.level?(s.supplied?130:100):100+rank()*16+buddy().vigor*5+(s.lead===3?rank()*4:0)
 const power=()=>!s.level?5+(buddy().attack||0):(buddy().attack||0)+5+rank()*2+buddy().stats[0]+Math.floor(s.xp[s.lead]/3)+(s.lead===0?rank():0)
 // Convert legacy fruit collected by a lone carnivore into equivalent rations.
 if(s.team.length===1&&s.lead===0&&s.fruit&&!s.meat){s.meat=s.fruit;delete s.fruit}
 let revival=0,revived=false,joy=0,round=0,course=0,score=0,pick=1,letter='',lastTry=-1
 function affection(b      ){b.bond=Math.min(10,b.bond+1)}
 function earn(amount       ,reason       ){
   const b=editBuddy(),old=rank()
   if(old<4){
     b.points+=amount
     while(b.points>=150&&rank()<4){s.xp[s.lead]++;b.points-=150}
   }
   if(rank()===4)b.points=0
   const up=rank()>old
   go(up?'grow':'home')
   joy=1.2;msg(reason+(old<4?'  ·  成长 +'+amount:''))
   sound(up?'hatch':'climb')
 }
 function feed(i       ){
   if(!basket()[i]){msg('去商店补货，或去果园免费采集');return}
   stockChange(i,-1)
   const b=editBuddy()
   affection(b)
   if(i===1)b.vigor=Math.min(4,b.vigor+1)
   earn(nutrition[i],menu()[i]+' 真香！')
 }
 function retry(){s.level=0;chapter(s.square||'chief')}
 function fruitIcon(x       ,y       ,i       ){
   if(i===1){
     g.beginPath();g.moveTo(x-18,y-7);g.quadraticCurveTo(x+5,y+9,x+14,y-17)
     g.quadraticCurveTo(x+17,y+18,x-10,y+11);g.closePath();path('#ffe066',3)
   }else{
     if(i===2)burst(x,y,29,'#ffdd7688')
     dot(x,y,16,16,i?gold:'#f85b51',3);dot(x-5,y-5,4,3,cream)
   }
   dot(x+5,y-17,9,4,'#65c982',2,-.6)
 }
 let guidePage=-1,guideOffset=0
 let guideTouch                               
 const guideTabs=['游戏简介','基础操作','战斗说明','闯关指南','伙伴养成']
                                     
 const foodPairs=['苹果 / 小鸡肉','香蕉 / 烤牛排','混合果 / 肉食大餐','叶子 / 肉皮']
 const guidePages             =[
   [
     ['egg','一封来自恐龙国的信','破壳节快到了！机械兵偷走了恐龙蛋，小恐龙们正等你来帮忙。'],
     ['hero','孵出第一只伙伴','轻敲恐龙蛋，认识你的伙伴。回营地点选它，再选破壳广场出发。'],
     ['map','送恐龙蛋回家','从破壳广场到豆豆农场，再穿过荒野公路，赶往悬崖吊桥。']
   ],[
     ['map','前进和跳跃','按住前进，松手就停。靠近倒木时点跳跃。红灯停，绿灯行。'],
     ['skill','闪避和冲刺','红圈亮起时点闪避。追鼠龙大盗时，等指针进入绿色区域再冲刺。'],
     ['egg','拖动物品','按住物品，拖到目标上再松手。试试把恐龙蛋拖进背包！']
   ],[
     ['skill','第一关  ·  靠近再出招','基础生命 100。普攻每次打掉 5 点，间隔 1 秒。每场大招限用一次。'],
     ['skill','大招和闪避','大招打掉敌人生命上限的 30%。看准红色预警闪避，可以躲开伤害。'],
     ...[3,0,1,2].map((id)         =>[String(id),names[id]+'   ·   普攻 '+basic[id]+'   /   大招 '+tricks[id],
       ['全身扑向敌人。放大招时头部变大，一口咬下！','挥尾抽打。放大招时快速旋转，用长尾扫击敌人。','低头用角撞击。放大招时连续角顶、腿踢、尾抽。','甩动尾锤。放大招时跃起，把背部尖刺射向敌人。'][id]]),
     ['skill','小机器人  ·  当心碾压','首领基础生命 100。机械拳每秒一击，伤害 5 点。碾压一次打掉 20 点。'],
     ['hero','第二关起  ·  伙伴自动普攻','点敌人切换目标。大招打掉目标约三分之一的生命上限，还能叫伙伴支援。']
   ],[
     ['map','01   森林小道    ·    最多 7 枚','跳过 4 根倒木，穿过 3 个红绿灯。每处首次成功得 1 枚，到路口过关。'],
     ['skill','02   机械走廊    ·    最多 8 枚','自动前进时躲开 8 只机械拳。每拳首次躲过得 1 枚，走到基地就过关。'],
     ['hero','03   机甲兵团    ·    20 + 50 枚','先打败哨兵，再击退增援。战败后回农场治疗，从哨兵开始再战。'],
     ['egg','04   好吃餐厅','把蛋拖进背包，再把包拖到墙角。去好吃餐厅吃饭，回来时小心鼠龙大盗！'],
     ['egg','抓住小偷    ·    50 枚','12 秒内成功冲刺 5 次，抓住鼠龙大盗。追丢了就回到机甲兵团。'],
     ['coin','05   追赶运输车    ·    100 枚','跳过 10 枚地雷，追上车后生命升至 130。击败护车小兵才能继续。'],
     ['fruit','06   陷阱求生    ·    无额外奖励','把 5 根木头拖到营火圈，点火。将玉米和南瓜拖进锅里，喝汤后爬绳。'],
     ['map','井底爬绳    ·    拼对 5 个单词','看中文和首字母，把字母拖进空格。每拼对一个爬一格，拼错不掉落、不扣币。'],
     ['skill','07   决战小机器人    ·    100 枚','走到铁门前，拿钥匙开门。走到仓库深处打败首领。战败后从陷阱前重试。'],
     ['egg','营救成功    ·    解锁豆豆农场','找到机器上的 3 颗蛋，逐一拖进背包。看到营救成功后，打开地图。']
   ],[
     ['hero','喂食和进阶','点食物下方的数量喂食。每满 150 经验进一阶，多余经验保留，最高五阶。'],
     ['fruit','伙伴吃什么？','甲龙、梁龙、原角龙吃植物，霸王龙吃肉。可以去果园免费采集。'],
     ...[3,0,1,2].map((i)         =>['fruit',foodPairs[i],prices[i]+' 枚恐龙币   ·   每份增加 '+nutrition[i]+' 经验']),
     ['skill','摸摸头和训练','摸摸头增加亲密度。去训练场练习木桩、跳跃、闪避和绝招。'],
     ['coin','恐龙币和任务','闯关赚取恐龙币，奖励只发一次。打开商店的任务账本，查看收入和支出。'],
     ['coin','恢复药水    ·    '+prices[4]+' 枚','战斗中用一瓶恢复 80 点生命，不超过上限。战败后可回农场免费补满血。'],
     ['coin','攻击和防御强化','花 '+prices[5]+' 枚让当前伙伴普攻伤害加 1，花 '+prices[6]+' 枚让每次受到的伤害减 1。'],
     ['coin','先发制人    ·    '+prices[7]+' 枚','购买后永久生效，第一关首领开战时生命从 100 降到 90。']
   ]
 ]
 const guideMax=()=>Math.max(0,guidePages[guidePage].length-3)*102
 function scrollGuide(dy       ){guideOffset=Math.max(0,Math.min(guideMax(),guideOffset+dy))}
 function showGuide(page       ){guidePage=page;guideOffset=0;buttons=[];release()}
 function guideIcon(icon       ,y       ){
   const x=123
   dot(x,y,32,32,'#d9ebd2')
   const id=icon==='hero'?s.lead:Number(icon),im=art['unit'+id]
   if(im)g.drawImage(im,x-32,y-22,64,44)
   else if(icon==='coin')coin(x,y)
   else if(icon==='fruit')fruitIcon(x,y+3,0)
   else if(icon==='skill')burst(x,y,23,'#ed9142')
   else if(icon==='map'){
     box(x-21,y-17,42,34,cream,5,2)
     for(let i=0;i<5;i++)dot(x-14+i*7,y+8*sin(i*1.3),3,3,'#a44d28')
   }else egg(x,y,.51,colors[id]||'#24b798')
 }
 function drawGuide(){
   buttons=[]
   box(0,0,960,540,'#071925cf')
   box(43,28,874,484,ink,30,4)
   box(57,111,846,386,'#fff2cf',22)
   guideTabs.forEach((name,i)=>btn(name,130+i*146,71,136,()=>showGuide(i),i===guidePage?gold:'#bfeadd',54))
   btn('关闭',848,71,96,()=>showGuide(-1),cream,54)
   g.save();g.beginPath();g.rect(66,121,816,306);g.clip()
   guidePages[guidePage].forEach(([icon,title,body],i)=>{
     const y=172+i*102-guideOffset
     if(y<70||y>478)return
     box(73,y-47,795,94,'#fffaf0',15)
     guideIcon(icon,y)
     g.save();g.textAlign='left';g.textBaseline='middle'
     g.fillStyle='#196051';g.font='bold 24px sans-serif';g.fillText(title,172,y-22,680)
     g.fillStyle=ink;g.font='bold 21px sans-serif';g.fillText(body,172,y+17,680)
     g.restore()
   })
   g.restore()
   const limit=guideMax()
   if(limit){
     const thumb=306*306/(306+limit)
     box(877,121,9,306,'#dfcda6',4)
     box(877,121+(306-thumb)*guideOffset/limit,9,thumb,'#217867',4)
     if(guideOffset>0)btn('向上',154,459,132,()=>scrollGuide(-306),'#bfeadd',46)
     if(guideOffset<limit)btn('向下',806,459,132,()=>scrollGuide(306),'#bfeadd',46)
   }
   txt(limit?'上下滑动查看  ·  '+guideTabs[guidePage]:'点上方分类，查看其他说明',480,460,20,ink)
 }
 function homeScene(){
   const p=s.step,b=buddy(),id=s.lead,n=rank()
   box(0,0,960,540,'#10283c59')
   if(p==='home'){
     dot(72,65,34,34,ink)
     dot(72,62,32,32,'#90f0d1',3)
     txt('游戏',72,52,18,ink);txt('说明',72,73,18,ink)
     zone(72,62,80,80,()=>showGuide(0))
   }
   btn('回营地',p==='home'?173:116,62,p==='home'?114:138,()=>go('camp'),cream,48)
   const heading=(label       )=>txt(label,p==='home'?575:480,62,26,cream,6)
   const back=()=>{flash=0;go('home')}
   if(p==='home'){
     heading(title()+'  ·  Lv.'+(s.xp[id]+1)+'  '+(n===4?'成长期':'幼年期'))
     dot(231,371,142,21,'#16303b77')
     dragon(id,225,364-13*Math.abs(sin(joy*8))*joy,1.36)
     const pet=()=>{
       if(joy>0)return
       affection(editBuddy());joy=1.1;save();sound('birds');msg('呼噜呼噜……')
     }
     zone(223,285,301,195,pet)
     txt(joy>0?'♥  ♥  ♥':'摸摸我',174,138,26,joy>0?'#ff9aab':cream,5)
     btn('取名字',142,422,146,()=>{letter='';go('nickname')},cream,52)
     btn('摸摸头',309,422,146,pet,'#ffbaa5',52)
     box(418,108,492,332,'#102e43f2',26,4)
     txt(n===4?'已进阶  ·  继续冒险提升等级':'成长 '+b.points+' / 150    '+['下一级提升生命和普攻','下一级提升战力','下一级提升战力','下一级长大'][n],664,140,20,gold)
     box(449,164,430,11,'#456174',6)
     box(449,164,n===4?430:430*b.points/150,11,'#80e8ae',6)
     txt('生命 '+health()+'    普攻 '+power()+'    '+tricks[id]+(s.level?' ⅓':' 30%'),664,206,20)
     txt('亲密 '+b.bond+'/10  ·  '+(!s.level?'第二关起可解锁默契救援':b.bond===10?'每战可重新站起一次':'满心后每战可重新站起一次'),664,241,18,'#ffbfbc')
     txt(flash>0?hint:'点食物喂养  ·  每 150 经验进一阶',664,280,18,'#b3f4dc')
     ;[3,0,1,2].forEach((i,j)=>{
       const x=490+j*116
       txt(menu()[i],x,325,20)
       btn('×'+(basket()[i]||0),x,383,101,()=>feed(i),basket()[i]?cream:'#92a9ba',51)
     })
     btn('商店 · '+coins(),314,62,144,openShop,gold,47)
     btn('去果园',509,483,151,()=>{round=0;pick=1;go('orchard')},'#a2efb6')
     btn('训练场',680,483,151,()=>{flash=0;course=score=0;lastTry=-1;go('practice')},gold)
     if(['chief','approach','escort','tumble'].includes(s.square||''))btn(s.square==='escort'?'再战小兵':boss()?'再战首领':'陷阱求生',851,483,151,retry,'#ffaf78')
   }else if(p==='nickname'){
     heading('给'+names[id]+'取个名字')
     box(196,119,568,285,'#143343ee',26)
     txt(letter?letter+' ＿':'依次点两个字，可以重复',480,161,24,gold)
     Array.from('小豆糖果星风雷龙牙球芽米').forEach((v,i)=>{
       btn(v,280+i%6*80,236+Math.floor(i/6)*93,67,()=>{
         if(!letter){letter=v;return}
         editBuddy().nick=letter+v;letter='';back();sound('climb')
       },cream,68)
     })
     btn('返回',480,464,185,back)
   }else if(p==='grow'){
     const u=ease(time/1.5)
     heading(n===4?'第一次长大啦！':'升级啦！  Lv.'+(s.xp[id]+1))
     for(let j=0;j<14;j++){
       const a=j*Math.PI/7+t*.6
       burst(480+Math.cos(a)*205*u,253+sin(a)*123*u,8+6*u,gold)
     }
     dragon(id,480,327-32*sin(u*Math.PI),n===4?.99+.46*u:1.37)
     txt([ '', '身子更结实了，普攻也更有力！','身体更强壮了！','生命和攻击再次提升！','小家伙长大了，冒险时也能看出来！'][n],480,382,25,cream,6)
     btn('回家看看',370,462,195,back,cream)
     if(['chief','approach','escort','tumble'].includes(s.square||''))btn(s.square==='escort'?'再战小兵':boss()?'再战首领':'陷阱求生',600,462,195,retry)
   }else if(p==='orchard'){
     heading(id===0?'接水果，自动换成同档肉食':'点树下接住水果')
     const lanes=[236,480,724]
     for(const x of lanes){
       box(x-17,166,34,168,'#89513b',10,3)
       box(x-10,209,7,109,'#bc7345',3)
       for(let j=-1;j<=1;j++){
         const cx=x+j*56,cy=149+Math.abs(j)*15
         dot(cx,cy,66,55,'#23594a',3)
         dot(cx,cy-9,63,47,j===0?'#6caf43':'#508d42')
         for(let a=-1;a<=1;a++){
           dot(cx+a*19,cy-29+8*a*a,13,7,'#a6d553',0,.5*a)
           dot(cx+a*20,cy+14-7*a*a,9,5,'#326d46',0,-.6*a)
         }
       }
       dot(x,412,96,15,pick===lanes.indexOf(x)?gold:'#12334c99',2)
       zone(x,261,226,343,()=>pick=lanes.indexOf(x))
     }
     const index=dropIndex(time)
     fruitIcon(lanes[fruitLane(index)],164+158*(time/1.65-index),fruitKind(index))
     dragon(id,lanes[pick],399-joy*12,.87)
     txt(flash>0?hint:'接到 '+round+' 个  ·  食物自动入库',480,474,22,cream,5)
     btn('去喂食',817,475,156,back)
   }else{
     heading('训练场  ·  每轮命中三次')
     const x=marker()
     for(let i=0;i<4;i++)btn(drills[i]+' '+b.stats[i]+'/3',199+i*187,139,169,()=>{
       flash=0;course=i;score=0;time=0;lastTry=-1
     },i===course?gold:cream,53)
     const anim=joy>0?sin(Math.PI*Math.min(1,joy/.55)):0
     dragon(id,226+(course===2?-1:1)*anim*62,359-(course===1?anim*89:0),1.02)
     if(course===0)box(344,242,52,119,'#c17a45',13,5)
     if(course===1)box(320,310,93,51,'#965334',12,4)
     if(course===2)dot(420-anim*113,324,40,40,'#79899b',4)
     if(course===3)burst(386,286,34+anim*44,gold)
     box(440,200,447,174,'#102e43ee',20)
     txt(flash>0?hint:bonuses[course]+'   ·   命中 '+score+'/3',664,233,21)
     box(477,271,374,25,'#526674',12)
     box(590,271,148,25,'#87ecaa',8)
     dot(x,283,12,20,gold,3)
     txt('指针进入绿色时，点下方动作',664,335,19)
     btn('回家',199,454,165,back,cream)
     btn(['敲木桩','跳过树干','躲开石头','使出绝招'][course],661,454,259,()=>{
       if(time-lastTry<.55)return
       lastTry=time
       if(Math.abs(x-664)>74){msg('再试一次，等指针进绿区');sound('hit');return}
       score++;joy=.55;flash=0;sound(['hit','jump','dodge','power'][course])
       if(score===3){
         const pet=editBuddy()
         const full=pet.stats[course]>=3
         if(!full)pet.stats[course]++
         affection(pet);earn(70,full?'这项训练已满级':bonuses[course])
       }
     })
   }
 }
 const marker=()=>664+177*sin(time*2.65-1.57)
 const fruitLane=(i       )=>[0,2,1,2,0,1,0,2][i%8]
 const fruitKind=(i       )=>[0,1,0,1,2][i%5]
 // Keep the fruit shown and the landing test on the same frame boundary.
 const dropIndex=(seconds       )=>Math.floor((seconds+1e-8)/1.65)
 function careTick(dt       ){
   revival=Math.max(0,revival-dt)
   joy=Math.max(0,joy-dt)
   if(s.step!=='orchard')return
   const i=dropIndex(time)-1
   if(i<0||dropIndex(time-dt)>i)return
   if(pick!==fruitLane(i)){msg('差一点！点水果下方');return}
   const kind=fruitKind(i)
   stockChange(kind,1);round++;joy=.65
   save();msg(menu()[kind]+' +1');sound('climb')
 }
 function start(){
   spentSkill=impact=false;swipe=0
   revival=0;revived=false
   crushing=crushUsed=false
   if(!s.level&&!boss()&&s.square!=='escort'&&s.square!=='scout')s.square='guards'
   const roster=s.level?foes[s.level]:boss()?['小机器人']:s.square==='escort'?['护车小兵']:s.square==='scout'?['机械兵']:['机械兵','机械兵']
   enemy=roster.map((name,i,a)=>{
     const max=!s.level?100:i===a.length-1?[155,210,310,515][s.level]:65
     return {name,hp:boss()&&s.firstStrike?90:max,max,x:(!s.level&&!boss()?631:770)-(a.length-1-i)*148}
   })
   evade=ending=0;hp=health();px=s.level?165:enemy[0].x-134;cycle=boss()?2:3.5;delay=target=weak=dodge=skill=support=strike=jump=hit=turn=0
   go('fight');msg(s.level?'自动前进和攻击，点敌人切换目标':boss()&&s.firstStrike?'先发制人！首领生命 −10':'点方向移动，靠近后点普攻')
 }
 function awardLevel(){
   if(s.cleared<=s.level){
     s.cleared=s.level+1
     if(rank()<4&&rank()>=2)s.growth=true
     s.team.forEach(id=>{
       s.xp[id]+=2
       const b=s.buddies?.[id]
       if(b&&rank(id)===4)b.points=0
     })
     if(s.level===3)s.relics=2
   }
 }
 function finish(){awardLevel();go('won')}
 function recruit(id       ){
   if(s.team.includes(id))return
   s.team.push(id)
   if(s.team.length===1)s.lead=id
   go('born')
 }
 function victory(){
   if(!s.level){chapter(boss()?'unlock':s.square==='escort'?'approach':s.square==='scout'?'reinforce':'escape');return}
   if(s.level===3)go('crane')
   else if(s.level===1&&s.team.length<2)go('choose')
   else finish()
 }
 function damage(n       ,all=false,windup=0,ultimate=false){
   const e=enemy[target]
   if(!e)return
   strike=.22; sound(n>12?"power":"hit")
   enemy.forEach(a=>{
     if(a===e||all){
       const points=!s.level?(ultimate?Math.round(a.max*.30):n):ultimate?Math.ceil(a.max/3):Math.ceil(n*(weak>0?1.8:s.level===2?.55:1))
       a.hp-=points
       sparks.push({x:a.x-32,y:302,age:-windup,points})
     }
   })
   if(enemy.some(a=>a.name==='豆子炸弹'&&a.hp<=0)){enemy.forEach(a=>a.hp-=36);msg('连环爆炸！')}
   enemy=enemy.filter(a=>a.hp>0)
   target=Math.max(0,enemy.indexOf(e))
   if(!enemy.length){
     if(ultimate){
       ending=skill
       e.hp=0
       enemy=[e]
     }else victory()
   }
 }
 function attack(){
   if(delay>1e-6||dodge>=1.5)return
   if(Math.abs(enemy[target].x-px)>=180){msg('按方向键靠近目标');return}
   delay=1;swipe=.46;aim=enemy[target].x
   damage(power(),false,s.lead===0?.14:0)
 }
 function act(k       ){
   if(skill>0||ending>0||paused||confirming||s.step!=='fight')return
   if(k==='jump'&&jump<=0){jump=.68;sound('jump')}
   if(k==='dodge'&&dodge<=0){evade=.95;dodge=2;sound('dodge');msg('闪避！')}
   if(k==='attack')attack()
   if(k==='skill'&&!spentSkill){
     spentSkill=true;impact=false;aim=enemy[target].x;origin=px
     skill=duration;swipe=0;sound('power')
   }
   if(k==='help'&&s.level&&s.team.length>1&&support<=0){support=7;msg('伙伴支援！');damage(42,true)}
 }
 function tick(dt       ){
   if(paused||confirming||(s.step==='portal'&&!unlocked))return
   dt=Math.min(.08,Math.max(0,dt));t+=dt;time+=dt;flash-=dt
   careTick(dt)
   if(s.step==='opening'&&time>=1.12)go('letter0')
   if(s.step==='portal'&&unlocked&&time>=3.6)go('gate')
   if(s.step==='grove'&&time>=1.35&&time-dt<1.35)sound('birds')
   if(s.step==='fall'&&time>=1&&time-dt<1)sound('crash')
   if(s.step==='fall'&&time>=3){climb=0;go('climb')}
   if(s.step==='lower'&&time>=2)go(s.team.length<3?'choose':'lift')
   if(s.step==='raising'&&time>=2)finish()
   if(s.step==='returnBag'&&time>=1.45){chapter('theft');return}
   if(s.step==='meal'&&time<2.88&&Math.floor(time/.72)>Math.floor((time-dt)/.72))sound('tap')
   if(s.step==='chase'){chaseTick(dt);return}
   if(s.step==='openingDoor'&&time>=1.36){chapter('inside');return}
   if(s.step==='charge'&&time>=1.65){chapter('stand');return}
   if(s.step==='approach'||s.step==='gateWalk'||s.step==='inside'){
     if(s.step==='inside'&&travel>=455){chapter('charge');sound('motor');return}
     if(walking)travel=Math.min(455,travel+185*dt)
     if(travel>=455&&s.step==='approach'){sound('crash');chapter('tumble')}
     return
   }
   if(s.step==='clamber'){
     height=Math.min(rope,height+dt*1.5)
     if(height===5)chapter('gateWalk')
     else if(height===rope&&s.spelling .step<rope){
       s.spelling .step=rope;dealLetters();save()
     }
     return
   }
   if(s.step==='tumble'&&time>1.5){sound('crash');chapter('pit');return}
   if(onPath()){advanceRoad(dt);return}
   if(s.step!=='fight')return
   // Freeze both combatants and lock the target through the cinematic.
   if(skill>0){
     skill=Math.max(0,skill-dt)
     sparks=sparks.filter(a=>(a.age+=dt)<.57)
     if(!impact&&phase()>=(s.lead===2?.68:.5)){
       impact=true
       hp=Math.min(health(),hp+buddy().stats[3]*3)
       damage(0,false,0,true)
     }
     if(!skill&&s.lead===0)strike=0
     if(!skill&&ending>0){ending=0;victory()}
     return
   }
   swipe=Math.max(0,swipe-dt)

   delay-=dt;weak-=dt;dodge-=dt;support-=dt;strike-=dt;jump-=dt;hit-=dt
   sparks=sparks.filter(a=>(a.age+=dt)<.57)
   evade-=dt
   const distance=enemy[target].x-px
   px=Math.min(648,Math.max(86,px+dt*(move?move*290:!s.level||evade>.43?0:Math.max(-215,Math.min(215,(distance-128)*7)))))

   cycle-=dt
   const warning=warningTime()
   if(cycle<=warning&&cycle+dt>warning)sound('warn')
   if(cycle<=1e-6){
     if(dodge>(s.level===0?.86:1.05)-buddy().stats[2]*.04-(s.lead===2?.02*rank():0)||(jump>.12-buddy().stats[1]*.04&&jump<.59&&s.level!==3))msg('漂亮！现在反击')
     else {hp-=Math.max(1,(boss()?(crushing?20:5):[24,26,29,34][s.level])-(buddy().armor||0));hit=.3;sound("hurt");msg('受伤了！红区亮起时闪避')}
     if(hp<=0&&s.level&&!revived&&buddy().bond>=10){
       revived=true;revival=1.35;hp=Math.ceil(health()*.4);sound('hatch');msg('我们约好了，一起站起来！')
     }
     if(hp<=0){if(!s.level)s.square=boss()?'approach':s.square==='escort'?'escort':'scout';go('lost');return}
     turn++
     if(boss()){
       crushing=!crushUsed&&(enemy[0].hp<=50||turn>=6)
       if(crushing){crushUsed=true;sound('motor')}
       cycle=crushing?1.65:1
     }else{
       weak=s.level?1.45:0
       cycle=[3.9,3.35,3.1,2.85][s.level]
     }
   }
   if(s.level)attack()
 }
 const ink='#143343',cream='#fff6d5',gold='#ffce53',sin=Math.sin
 function path(fill       ,b=0){g.fillStyle=fill;g.fill();if(b){g.lineWidth=b;g.strokeStyle=ink;g.stroke()}}
 function dot(x       ,y       ,w       ,h       ,c       ,b=0,r=0){g.beginPath();g.save();g.translate(x,y);g.rotate(r);g.scale(w,h);g.arc(0,0,1,0,Math.PI*2);g.restore();path(c,b)}
 function box(x       ,y       ,w       ,h       ,c       ,r=0,b=0){
   r=Math.min(w/2,h/2,r);g.beginPath();g.moveTo(x+r,y)
   for(const [a,d,e,f] of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])g.arcTo(a,d,e,f,r)
   g.closePath();path(c,b)
 }
 function poly(c       ,p         ,b=0){g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();path(c,b)}
 function txt(v       ,x       ,y       ,n=22,c=cream,b=0){
   g.font='bold '+n+'px sans-serif';g.textAlign='center';g.textBaseline='middle'
   if(b){g.strokeStyle=ink;g.lineWidth=b;g.strokeText(v,x,y)}
   g.fillStyle=c;g.fillText(v,x,y)
 }
 function btn(label       ,x       ,y       ,w       ,fn                  ,c=gold,h=60){
   box(x-w/2,y-h/2+5,w,h,ink,20);box(x-w/2,y-h/2,w,h,c,20,3)
   box(x-w/2+9,y-h/2+4,w-18,7,'#ffffff73',4)
   box(x-w/2+7,y+h/2-10,w-14,6,'#58332a26',3)
   txt(label,x,y,22,ink);zone(x,y,w,h,fn)
 }
 function zone(x       ,y       ,w       ,h       ,fn                  ){buttons.push([x,y,w,h,fn])}
 function egg(x       ,y       ,k=1,c='#24b798'){
   dot(x,y,36*k,46*k,cream,4)
   for(const [a,b,r] of [[-13,-19,10],[18,0,11],[-10,21,13]])dot(x+a*k,y+b*k,r*k,r*k,c)
 }
 // Pick animation time from gameplay so pausing and retries cannot drift.
 function ease(v       ){
   const u=Math.min(1,Math.max(0,v))
   return u*u*(3-2*u)
 }
 function puppet(id       ,x       ,y       ,width       ,flip=false){
   const fight=s.step==='fight',hero=id<4
   const running=fight&&hero&&(move!==0||s.level>0&&Math.abs(enemy[target].x-px-128)>12)
   const recoil=fight&&!hero?sparks.find(a=>a.age>=0&&a.age<.3&&Math.abs(a.x+32-x)<18):undefined
   let clip='idle', clock=t+id*.19
   if(fight){
     if(hero){
       if(hit>0&&!skill){clip='hurt';clock=.3-hit}
       else if(skill||swipe>0&&(id===1||id===3)){clip='skill';clock=.64*(skill?phase():1-swipe/.46)}
       else if(jump>0){clip='jump';clock=.68-jump}
       else if(evade>0){clip='evade';clock=2-dodge}
       else if(strike>0){clip='attack';clock=.22-strike}
       else if(running){clip='run';clock=time}
     }else if(recoil){clip='hurt';clock=recoil.age}
     else if(cycle<1&&id===7){clip='spring';clock=1-cycle}
     else if(cycle<.22&&Math.abs(enemy[turn%enemy.length].x-x)<190){clip='attack';clock=.22-cycle}
   }
   if(hero&&walking&&!onPath()&&inSquare()){clip='run';clock=travel/210}
   if((s.step==='chase'||s.step==='returnBag')&&hero){clip='run';clock=time*1.4}
   if(onPath()&&hero){
     if(air>0){clip='jump';clock=.84-air}
     else if(s.step==='hall'&&roll>0){clip='evade';clock=.86-roll}
     else if(walking||s.step==='hall'||s.step==='pursuit'){clip='run';clock=travel/210}
   }
   if(art.skeleton&&art.skeleton(id,x,y,width,flip,clip,clock,paused,g.globalAlpha)){
     g=art.foreground
     return true
   }
   const im=art['unit'+id]
   if(!im)return false
   const h=width*im.height/im.width
   const [,rise,lean,neck,head,tail,tip,stride,lift]=motion(id,clip,clock)
   const rad=Math.PI/180,k=width/320
   const row=knees[id],pivot=row[0]
   g.save()
   g.translate(x,y)
   g.scale(flip?-1:1,1)
   g.translate(0,-h*.38-rise*k)
   g.rotate(-lean*rad)
   g.translate(-width*.5,-h*.62)
   const torso=()=>g.drawImage(im,0,0,im.width,im.height*pivot,0,0,width,h*pivot)
   if(id===0&&clip==='skill'){
     // Cut along the scarf and the dark inside of the original mouth.
     // Draw the jaw first so the upper lip occludes it as the bite closes.
     const [scale,angle]=bitePose(clock/.64)
     function cutout(points         ){
       g.beginPath();g.moveTo(points[0]*k,points[1]*k)
       for(let i=2;i<points.length;i+=2)g.lineTo(points[i]*k,points[i+1]*k)
       g.closePath();g.save();g.clip();torso();g.restore()
     }
     const seam=[176,0,176,74,187,84,214,99,228,95,232,111,320,111]
     cutout([...seam,320,185,0,185,0,0])
     g.save();g.translate(196*k,88*k);g.scale(scale,scale);g.translate(-196*k,-88*k)
     // Overlap the cheek and hinge during closure.
     if(angle<0)dot(237*k,78*k,18*k,17*k,'#fee6b1')
     const mouth=[241,58,253,66,269,76,279,78,320,78]
     g.save();g.translate(241*k,58*k);g.rotate(angle*rad);g.translate(-241*k,-58*k)
     cutout([...mouth,320,111,234,111,234,81])
     g.restore()
     cutout([...seam.slice(0,10),235,99,235,80,...mouth,320,0])
     g.restore()
   }else if(clip==='skill'&&id===s.lead&&(id===3||id===1)){
     // Split the tail at the hip, keeping the original club and markings.
     const u=clock/.64, hammer=id===3
     const swing=ease((u-.23)/.21), settle=ease((u-.44)/.35)
     const angle=(hammer?48:-27)*ease(u/.23)*(1-swing)+(hammer?-51:37)*swing*(1-settle)
     const hip=hammer?104:127, joint=hammer?96:164
     const mask=hammer?[0,0,68,0,68,65,104,74,104,117,0,117]:[0,133,106,133,127,145,127,181,0,200]
     for(const part of [0,1]){
       g.save()
       if(part){
         g.translate(hip*k,joint*k);g.rotate(angle*rad);g.translate(-hip*k,-joint*k)
       }
       g.beginPath()
       // Opposite winding cuts the tail out of the stationary torso.
       if(!part)g.rect(width,0,-width,h)
       g.moveTo(0,mask[1]*k)
       for(let j=2;j<mask.length;j+=2)g.lineTo(mask[j]*k,mask[j+1]*k)
       g.closePath();g.clip();torso();g.restore()
     }
   }else torso()
   for(let i=1;i<row.length;i+=2){
     const a=row[i],b=row[i+1],cx=width*(a+b)/2,sign=i%4===1?1:-1
     const legH=(1-pivot+.014)*h
     const dy=rise*k+(cx-width/2)*Math.sin(lean*rad)-Math.max(0,sign*lift)*k
     g.save()
     g.translate(cx,h*pivot)
     const kick=id===2&&skill>0&&fight&&cx>width*.62?sin(Math.PI*ease((phase()-.33)/.24)):0
     g.rotate((lean-sign*stride)*rad-kick*1.14)
     g.drawImage(im,a*im.width,(pivot-.014)*im.height,(b-a)*im.width,(1-pivot+.014)*im.height,
       a*width-cx,-.014*h,width*(b-a),Math.max(.45*legH,legH+dy))
     g.restore()
   }
   g.restore()
   return true
 }
 function technique(x       ,y       ){
   if(!skill)return
   const u=phase(), id=s.lead, cx=aim, cy=302
   const glow=['#ffb43d','#42edff','#ff6835','#d8a4ff'][id]
   g.save()
   g.globalAlpha=Math.max(0,1-u*u)
   g.lineCap='round'
   function arc(ax       ,ay       ,r       ,start       ,end       ){
     g.beginPath();g.arc(ax,ay,r,start,end)
     g.strokeStyle=glow;g.lineWidth=13;g.stroke()
     g.strokeStyle=cream;g.lineWidth=4;g.stroke()
   }
   if(id===1){
     g.translate(x+105,y-54);g.scale(1,.31)
     for(let j=0;j<3;j++)arc(0,0,98+j*34+u*130,u*5+j,u*5+j+4)
   }else if(id===2){
     const i=Math.min(2,Math.max(0,Math.floor((u-.21)/.19)))
     const f=ease((u-.21-i*.19)/.19)
     arc(cx,cy,35+38*f,-2+i*1.8,-1.8+i*1.8+4*f)
     burst(cx-22,cy+[-16,28,0][i],42*sin(f*Math.PI),gold)
     txt(['角顶','腿踢','尾抽'][i],cx-4,255,24,cream,5)
   }else if(id===3){
     for(let i=-5;i<=5;i++){
       const f=ease((u-.22-Math.abs(i)*.018)/.23)
       const ax=x+i*14,ay=y-82-Math.abs(i)*2
       const bx=ax+(cx-10-ax)*f,by=ay+(cy+i*6-ay)*f
       g.save();g.translate(bx,by);g.rotate(Math.atan2(cy+i*6-ay,cx-10-ax))
       poly(glow,[-65,-7,19,0,-65,7,-51,0],2)
       poly(cream,[-45,-3,14,0,-45,3]);g.restore()
     }
     if(u>.48)arc(cx,cy,12+205*(u-.48),0,Math.PI*2)
   }
   g.restore()
   txt(tricks[id],480,164,33,glow,7)
 }
 function dragon(id       ,x       ,y       ,size=1,face=1){
   if(id<4&&s.step!=='grow'&&s.team.includes(id))size*=rank(id)===4?1.08:.83
   if(puppet(id<4?id:id+2,x,y,[188,206,175,209,155,135][id]*size,id<4&&face===-1))return
   g.save();g.translate(x,y);g.scale(size*face,size)
   const c=colors[id]||'#eb8050',long=id===1,arm=id===3||id===4,ear=id===5
   const run=s.step==='fight'&&face===1&&(move||Math.abs(enemy[target].x-px-128)>12)
   const bob=sin(t*5+x*.01)*3-(run?Math.abs(sin(t*15))*7:0)
   if(ear)for(let i=0;i<4;i++)dot(0,-7-i*8,23,6,'#adcede',3)
   for(const a of [-25,16]){
     const leg=a-10+(run?Math.sign(a)*sin(t*15)*12:0)
     box(leg,-35,32,ear?13:34,c,10,4)
     if(!ear)for(const j of [13,22])dot(leg+j,-5,4,4,cream)
   }
   g.translate(0,bob-(ear?15:0))
   poly(c,[-18,-62,-68,-48,-108,-69,-88,-32,-23,-15],4)
   if(arm)dot(-102,-63,18,18,'#7b81aa',4)
   for(let i=0;i<5;i++)poly(arm?gold:'#268879',[-59+i*18,-52-i*5,-55+i*18,-(arm?101:79)-i*4,-30+i*18,-60],3)
   dot(-6,-51,54,40,c,4);dot(4,-40,32,23,cream)
   if(arm){
     dot(-19,-67,43,27,'#6e6ba5',4)
     for(let i=0;i<3;i++)dot(-43+i*24,-68,10,13,'#9999cc',2)
   }else for(let i=0;i<3;i++)dot(-39+i*14,-57-i*5,5,8,'#12465e42',0,-.25)
   if(face===1){
     poly('#f5453d',[22,-73,-39,-88+sin(t*8)*6,-27,-70,-49,-62,15,-55],3)
     box(3,-69,48,17,'#ed4d36',8,3)
     dot(14,-61,6,6,gold,2)
   }
   dot(25,-41,15,8,c,3,-.5)
   if(ear)dot(42,-42,17,18,'#f34939',4)
   if(long)box(12,-143,34,103,c,17,4)
   g.translate(0,long?-58:0)
   if(id===0&&skill&&s.step==='fight'){const [scale]=bitePose(phase());g.translate(20,-66);g.scale(scale,scale);g.translate(-20,66)}
   if(ear)for(const a of [7,35])dot(a,-129,13,38,c,4,-.3)
   if(id===2)dot(13,-88,32,44,'#eb6748',4)
   box(6,-116,80,66,c,25,4)
   box(19,-111,39,6,'#ffffff70',3)
   if(id===2)poly(cream,[57,-111,78,-139,75,-108],3)
   if((t+x*.002)%3.6<.12)box(22,-92,24,4,ink,2)
   else {dot(33,-91,14,17,'white',3);dot(37,-90,8,12,ink);dot(39,-96,3,4,'white')}
   if(face<0&&id>3)poly(ink,[12,-115,48,-103,48,-97,10,-108])
   dot(72,-87,3,4,ink);box(49,-71,36,5,ink,2)
   poly('white',[56,-71,62,-61,68,-71]);dot(21,-71,9,4,'#ff9979')
   g.restore()
 }
 function peaBomb(x       ,y       ){
   g.save()
   g.translate(x,y-50-4*Math.abs(sin(t*5)))
   g.rotate(.08*sin(t*5))
   const shell=g.createLinearGradient(-20,-46,21,49)
   shell.addColorStop(0,'#f5ff74')
   shell.addColorStop(.48,'#95d819')
   shell.addColorStop(1,'#236034')
   for(const a of [-24,19])dot(a,39,18,10,'#245136',3)
   dot(0,0,48,47,shell,4)
   dot(-19,-28,15,5,'#ffffbb',0,-.55)
   dot(23,-26,6,5,'#dcff68')
   for(const i of [-24,9]){
     dot(i,-3,12,15,cream,3)
     dot(i-4,-4,6,10,ink)
     dot(i-6,-7,2,3,'white')
     g.save();g.translate(i,-17);g.rotate(i<0?.45:-.45)
     box(-15,-3,30,7,ink,3);g.restore()
   }
   box(-20,16,26,8,ink,4)
   for(let i=0;i<3;i++)box(-18+i*7,17,6,5,cream,1)
   dot(-14,-45,20,8,'#4ea321',3,.37)
   dot(24,-46,18,8,'#74c515',3,-.5)
   box(-8,-55,28,15,'#66728a',4,3)
   box(-6,-53,19,4,'#ddd6bc',2)
   for(let i=0;i<7;i++){
     const u=i/6
     dot(6+33*u,-56-13*sin(u*2.4),4,5,i%2?gold:'#81422d',1)
   }
   burst(41,-65,15+4*sin(27*t),'#ff5315')
   burst(41,-65,10+2*sin(27*t),gold)
   dot(41,-65,4,4,'white')
   g.restore()
 }
 function robot(x       ,y       ,pea        ,bomb        ,small=false){
   if(bomb)return peaBomb(x,y)
   if(puppet(pea?5:4,x,y,(pea?150:108)*(small?.79:1)))return
   const c=pea?'#a5db50':'#ffad47'
   dot(x,y-14,35,14,ink)
   for(let i=-1;i<=1;i++)dot(x+i*19,y-11,6,6,'#7a8dae')
   y+=sin(t*6+x)*4
   box(x-4,y-117,8,34,ink);dot(x,y-119,10,10,'#ff6064',3)
   box(x-49,y-100,98,82,c,20,5)
   box(x-42,y-85,75,37,ink,16)
   box(x-26,y-96,51,5,'#fff2a5',2)
   for(let m=0;m<3;m++)box(x-16+m*11,y-40,6,12,ink,2)
   if(pea){dot(x-5,y-111,18,8,'#8ad83a',3,.4);dot(x+18,y-111,17,8,'#78bd39',3,-.5)}
   for(const i of [-22,12])dot(x+i,y-66,6,11,'#ff6267')
   if(pea)box(x-80,y-55,45,29,c,8,4)
   if(!pea)for(const a of [-53,53])box(x+a-12,y-60,24,35,'#a2b9cf',8,4)
 }
 function car(x       ,y       ){
   box(x-55,y-77,96,57,'#7fdce3',16,4);box(x-81,y-53,162,42,'#ff8741',13,5)
   for(const a of [-48,48]){dot(x+a,y-15,23,23,ink);dot(x+a,y-15,11,11,gold)}
   poly(gold,[x-12,y-50,x+15,y-50,x-1,y-36,x+12,y-36,x-12,y-17,x-4,y-33,x-17,y-33])
 }
 function burst(x       ,y       ,r       ,c       ){
   const v         =[]
   for(let i=0;i<16;i++){
     const reach=i%2?r*.34:r
     v.push(x+Math.cos(i*Math.PI/8)*reach,y+sin(i*Math.PI/8)*reach)
   }
   poly(c,v)
 }
 function leaves(x       ,y       ,k       ){
   g.save();g.translate(x,y);g.scale(k,Math.abs(k))
   for(let i=0;i<6;i++){
     g.save();g.rotate(i*.38-.45+sin(t*2+i)*.04)
     const h=116+i%3*29
     poly(['#125464','#15706b','#1b9c76'][i%3],[0,0,-18,-h*.5,-14,-h*.78,0,-h,21,-h*.6,11,-h*.54,23,-h*.49,17,-h*.2],2)
     poly('#69d879',[0,-10,0,-h+20,5,-h*.46])
     g.restore()
   }
   g.restore()
 }
 function backdrop(l       ){
   const scene=survival.includes(s.step)?(['approach','tumble'].includes(s.step)?3:1):
     !l&&['ambush','reinforce','escape','missed','fight','gateWalk','stand','unlock'].includes(s.step)?2:
     !l&&['grove','entry'].includes(s.step)?0:-1
   const map=art['land'+scene]||art['map'+l]
   if(map){
     const zoom=1.04+.012*sin(t*.5)
     const shake=s.step==='fight'&&hit>0?hit*15*sin(t*93):0
     g.drawImage(map,480-480*zoom+sin(t*.33)*8+shake,378-378*zoom-10,960*zoom,540*zoom)
     const shade=g.createLinearGradient(0,0,0,540)
     shade.addColorStop(0,'#09253d77');shade.addColorStop(.38,'#09253d00')
     shade.addColorStop(.72,'#09253d00');shade.addColorStop(1,'#09253dbb')
     g.fillStyle=shade;g.fillRect(0,0,960,540)
     for(let i=0;i<15;i++){
       const x=(t*21+i*71)%1020-30,y=142+i*31%227+sin(t+i)*25
       dot(x,y,4,1.8,l<2?'#fbff99aa':'#fff3d8aa',0,t+i)
     }
     return
   }
   const sky=g.createLinearGradient(0,0,0,420)
   sky.addColorStop(0,['#38bce3','#60cbec','#ff8a60','#6c78bc'][l]);sky.addColorStop(1,'#fff3bb')
   g.fillStyle=sky;g.fillRect(0,0,960,540)
   dot(732,134,61,61,'#fff6c0')
   for(let i=0;i<6;i++){
     const x=(i*223+t*7)%1180-120,y=107+i%3*42
     dot(x,y,85,15,'#ffffff88');dot(x-14,y-13,43,20,'#ffffff88')
   }
   for(let i=0;i<9;i++){
     const x=i*145-80,y=145+sin(i*7)*64
     poly(['#5bafae','#6db49b','#d26850','#8682a3'][l],[x-160,400,x,y,x+55,y+15,x+160,400])
     poly('#ffffff32',[x,y,x+55,y+15,x+160,400,x+34,316])
   }
   for(let i=0;i<3;i++){
     const x=(t*27+i*76)%1220-140,y=107+sin(t*2+i)*12+i*24
     const wing=sin(t*5+i)*12
     poly('#2c5868aa',[x-29,y-6+wing,x-8,y-3,x,y+3,x+13,y-6,x+25,y+wing-7,x+6,y+2,x+2,y+9,x-9,y+1])
   }
   if(l===2){
     for(const x of [83,315,823]){
       box(x,244,22,130,'#3a7765',10,3)
       for(const i of [-1,1]){box(x+11+i*30-7,276+i*14,15,54,'#3a7765',7,3);box(x+11+Math.min(0,i*30),315+i*14,34,14,'#3a7765',5)}
     }
     for(let i=0;i<14;i++)poly(i%2?ink:gold,[i*76,365,i*76+40,344,i*76+79,344,i*76+39,365])
   }
   if(l===1){
     for(const x of [120,750]){
       poly('#ffecb1',[x-36,370,x-17,200,x+17,200,x+39,370],3)
       g.save();g.translate(x,200);g.rotate(t*.48)
       for(let j=0;j<4;j++){g.rotate(Math.PI/2);poly(cream,[0,0,0,-83,20,-83,10,-21],3)}
       dot(0,0,10,10,'#bb5240',3);g.restore()
     }
   }
   if(l===0&&s.step!=='mail'){
     for(const x of [350,610])box(x-26,194,52,192,'#f2bd75',9,4)
     box(304,149,352,53,'#ac6042',18,5);txt('破 壳 广 场',480,174,25)
     for(let i=0;i<9;i++)poly(i%2?gold:'#ff7063',[310+i*39,203,340+i*39,203,325+i*39,225])
   }
   if(l===1){box(334,234,240,140,'#d85d44',3,4);poly('#823d46',[298,246,454,138,610,246],5);box(423,267,65,110,cream)}
   if(l<2)for(let i=0;i<23;i++){
     const x=i*47
     dot(x,352,66,47+24*sin(i),'#318b64');dot(x,346,45,26,'#78be4f');dot(x,337,6,6,gold)
   }
   box(0,374,960,166,['#dfaa69','#c69757','#566071','#786278'][l])
   box(0,374,960,12,l<2?'#ace45a':'#ffcf86')
   if(l===0)for(let i=0;i<12;i++){
     box(i*96-45,391,91,22,'#f5c582',6)
     box(i*96,418,91,30,'#efb778',7)
   }
   if(l<2){
     leaves(-12,410,.76);leaves(972,410,-.8)
     for(let i=0;i<22;i++){
       const x=(54*i+t*17)%960,y=174+sin(i+t*.7)*65+i%4*31
       dot(x,y,2,3,'#fff8aaae',0,t+i)
     }
   }
   for(let i=0;i<12;i++)box(i*94-23,410+i%2*11,54,7,l===2?cream:'#ffffff39',3)
 }
 function crane(y       ,vehicle=false){
   box(794,126,36,251,gold,4,4);box(455,107,400,28,gold,6,4)
   for(let i=0;i<11;i++)poly(ink,[460+i*35,110,477+i*35,110,491+i*35,132,474+i*35,132])
   box(495,133,6,y-133,ink);dot(498,y,11,11,gold,4)
   if(vehicle)car(498,y+75);else egg(498,y+38,.8)
 }
 function warningTime(){return boss()?(crushing?1.35:.48):1}
 function battle(){
   const l=s.level,warn=cycle<=warningTime(),hop=Math.max(0,Math.min(1,1-cycle/warningTime())),lead=s.lead
   const u=phase(),active=skill>0
   const crushZoom=crushing&&!active?ease(hop*2.3):0
   const zoom=ease(u/.2)*(1-ease((u-.78)/.22))
   if(l===3){g.save();g.translate(0,39);g.scale(.81,1);crane(170);g.restore()}
   if(l===2)car(860,372)
   if(!l){if(boss())workshop();else if(s.square==='escort')wagon(800,345);else egg(852,327,1.08)}
   if(active){
     g.save();g.globalAlpha=.58*zoom;box(0,0,960,540,'#111137')
     for(let j=0;j<28;j++){
       g.save();g.translate(aim,300);g.rotate(j*Math.PI/14)
       const r=155+(j*73+u*470)%300
       poly(j%2?gold:'#c8ffff',[r,0,r+206,-4,r+240,4]);g.restore()
     }
     g.restore()
   }
   box(40,29,258,63,ink,18);txt(title(lead)+'  '+hp+'/'+health(),165,50,20)
   box(56,68,225,12,'#506172',6);box(56,68,225*hp/health(),12,'#72ea9a',6)
   box(349,31,262,57,'#102c41cf',24);txt(l?'0'+(l+1)+'   '+levels[l]:boss()?(crushing?'碾压':'机械拳'):s.square==='escort'?'护车小兵':'机甲兵团 · 突围',480,60,24,crushing?'#ff9682':cream,3)
   btn('Ⅱ',704,60,75,pause,cream,52)
   if(warn){
     dot(px,380,109,22,'#ff253282',4)
     dot(px,380,102*(1-hop),18*(1-hop),'#ffe665')
     for(let i=0;i<6;i++)poly('#ff5b40',[px-96+i*34,405,px-80+i*34,405,px-72+i*34,394,px-88+i*34,394])
   }
   enemy.forEach((e,i)=>{
     let x=e.x,y=377
     if(!active&&i===turn%enemy.length&&warn){
       if(boss()&&!crushing)x+=8*sin(hop*Math.PI)
       else if(l===1)dot(x+(px-x)*hop,319-sin(hop*Math.PI)*119,19,19,'#bdf859',4)
       else {x+=(px-x)*hop**4;if(l===3)y-=sin(hop*Math.PI)*88}
     }
     dot(e.x,382,65,11,'#18374945')
     x+=sparks.some(a=>a.age>=0&&a.age<.15&&a.x===e.x-32)?9:0
     if(crushing)for(let j=0;j<5;j++)dot(x+23+j*9,y-60-j*14+sin(t*12+j)*5,17-j*2,22-j*3,j%2?gold:'#ff583b')
     const foeLayer=g
     foeLayer.save();foeLayer.translate(x,y);foeLayer.scale(1-.36*zoom+.68*crushZoom,1-.36*zoom+.68*crushZoom);foeLayer.translate(-x,-y)
     if(l<2)robot(x,y,l===1,e.name==='豆子炸弹',e.name==='护车小兵'||e.name==='机械兵'||e.name==='青小豆')
     else dragon(l+2,x,y,e.name==='恐龙战队'?.77:1,-1)
     foeLayer.restore()
     if(active&&e.x!==aim)return
     const bx=active?752:Math.min(817,e.x),by=active?111:boss()?166:196-(i%2)*48
     txt(e.name+'  '+e.hp+'/'+e.max,bx,by,18,i===target?gold:cream,5)
     box(bx-114,by+13,231,18,ink,6)
     box(bx-111,by+16,225*e.hp/e.max,12,'#ff6863',6)
     if(!active&&i===target)poly(gold,[e.x-10,by+32,e.x+10,by+32,e.x,by+44],2)
     zone(e.x,290,146,200,()=>{if(!skill){target=i;move=0}})
   })
   const spin=active&&(lead===1||lead===3)
   const reach=ease((u-.10)/.34)*(1-ease((u-.56)/.44))
   const base=Math.max(88,px-34), start=lead===2?origin-34+(base-origin+34)*ease(u/.44):base
   const v=1-evade/.95, back=ease(v/.24)*(1-ease((v-.55)/.45))
   const hopBack=sin(Math.PI*Math.min(1,v/.5))
   const swing=1-swipe/.46
   const pounce=!active&&lead===0&&swipe>0&&evade<=0
     ?ease(swing/.36)*(1-ease((swing-.46)/.54)):0
   const rest=base+(strike>0&&lead!==0?25*sin(strike/.22*Math.PI):0)
   const biteReach=rank()===4?145:108
   const x=active?start+(aim-[biteReach,108,85,102][lead]-start)*reach-16*sin(Math.PI*Math.min(1,u/.16))
                 :rest+(aim-29-rest)*pounce-Math.min(116,rest-58)*back

   const y=377-45*sin(pounce*Math.PI)-9*pounce-(jump>0?108*sin(jump*Math.PI/.68):0)-(active?(lead===3?128*sin(Math.PI*u):lead===2?Math.abs(sin(u*3*Math.PI))*50:32*sin(Math.PI*Math.min(1,u/.44))):51*hopBack)
   const turnScale=active&&lead===1?Math.cos(u*6*Math.PI):
     active&&lead===2?1-2*ease((u-.53)/.12)+2*ease((u-.76)/.14):
     spin?1-2*ease(u/.22)+2*ease((u-.72)/.28):
     swipe&&(lead===1||lead===3)?1-2*ease(swing/.2)+2*ease((swing-.7)/.3):1
   const tilt=active?(lead===2?.4*sin(u*6*Math.PI):[.155,-.15,-.22,.18][lead])*reach:-.42*hopBack+.23*pounce+.14*back
   dot(x,383,70,10,'#14334355')
   if((evade>0&&!active)||(active&&lead===2)){
     const dir=active?-1:1
     if(!art.skeleton)for(let i=3;i>0;i--){
       g.save();g.globalAlpha=.38/i
       dragon(lead,x+dir*i*32,y+6*i,.91);g.restore()
     }
     for(let i=0;i<5;i++)box(x+(active?-175:30),y-92+i*16,68+34*sin(time*27+i),4,active?gold:'#aefcff',2)
   }
   const layer=g
   layer.save();layer.translate(x,y);layer.rotate(tilt)
   layer.scale(Math.sign(turnScale||1)*(.62+.38*Math.abs(turnScale)),1-(active?0:.14*back))
   layer.translate(-x,-y)
   dragon(lead,x,y,.91*(1+(lead===0?.06:.54)*zoom-.34*crushZoom))
   layer.restore()
   if(boss()&&!active&&!crushing&&warn){
     const hand=enemy[0].x-30-(enemy[0].x-30-px)*ease(hop)
     box(hand,317,Math.max(1,enemy[0].x-hand),14,'#8aabbb',5,3)
     g.save();g.translate(hand,324);g.scale(.55,.55)
     glove(0,0,0,hop,true);g.restore()
   }
   technique(x,y)
   if(swipe&&!active){
     const f=sin(swing*Math.PI)
     if(lead===2)poly(cream,[x+45,y-58,x+82+42*f,y-68,x+52,y-44],2)
     txt(basic[lead],x,y-143,20,gold,5)
   }
   if(warn&&!active)txt('闪避！',px,397,22,cream,4)
   for(const a of sparks){
     if(a.age<0)continue
     const u=a.age/.57,big=a.points>12,bite=active&&lead===0
     g.save();g.globalAlpha=1-u*u
     if(bite)g.translate(27,26)
     if(u<.48){
       burst(a.x,a.y,(bite?15:big?52:35)*(1-u),big?'#ff9420':gold)
       burst(a.x,a.y,(bite?8:big?33:20)*(1-u),'#fffcec')
     }
     for(let j=0;j<9;j++){
       const r=(big?148:82)*u
       dot(a.x+Math.cos(j*7)*r,a.y+sin(j*7)*r+u*u*28,6,3,j%2?cream:gold,0,j*7)
     }
     txt('−'+a.points,a.x+48*u,a.y-(bite?120:20)-61*u,big?40:28,big?gold:cream,5)
     g.restore()
   }
   if(support>6){
     const leap=sin((7-support)*Math.PI)
     dragon(s.team.find(id=>id!==lead) ,x-105+leap*194,y-12-leap*84,.63)
   }
   if(revival>0){
     dot(x,y-52,90,92,'#8bffce55')
     txt('♥  默契救援  +'+Math.ceil(health()*.4),x,y-168,23,'#98ffce',5)
   }
   if(hit>0)box(0,0,960,540,'#ff212126')
   if(!active)box(275,96,410,45,warn?'#a91e29de':'#12273abb',20)
   if(!active)txt(warn?(crushing?'碾压！快闪避':'红区！快闪避'):boss()?(flash>0?hint:crushing?'碾压蓄力中':'机械拳  ·  冷却 1 秒'):weak>0?(skill>0?'弱点暴露！':'弱点暴露，快反击！'):flash>0?hint:['机械冲锋','豆弹抛射','尖刺冲锋','弹簧重落'][l]+'  ·  '+Math.ceil(cycle)+' 秒',480,119,25,warn?'#ffbabe':cream,6)
   const fade=g.createLinearGradient(0,412,0,540)
   fade.addColorStop(0,'#041d3400');fade.addColorStop(1,'#041d34c9')
   g.fillStyle=fade;g.fillRect(0,412,960,128)
   for(const dir of [-1,1]){
     const ax=122+dir*42
     dot(ax,469,38,38,'#10273cd9',3);dot(ax,465,35,35,'#fff5d8',3)
     poly(ink,[ax+13*dir,465,ax-9*dir,450,ax-9*dir,480])
     zone(ax,465,82,86,id=>{held={id,x:ax,y:465,w:82,h:86};move=dir})
   }
   function pad(ax       ,r       ,kind       ,title       ,c       ,cd       ,max       ){
     const ready=cd<=0
     dot(ax,470,r+2,r+2,ink,3)
     dot(ax,465,r,r,ready?c:'#37506a',3)
     dot(ax,465,r-6,r-6,ready?'#ffffff33':'#16293966')
     g.beginPath();g.arc(ax,465,r-4,-Math.PI/2,Math.PI*(1.5-2*Math.max(0,cd)/max))
     g.lineWidth=4;g.strokeStyle=ready?cream:c;g.stroke()
     const fg=ready?ink:cream
     if(ready){
       g.save();g.translate(ax,449)
       if(kind==='attack'){burst(0,0,15,ink)}else if(kind==='jump'){
         for(const y of [-6,3])poly(fg,[-15,y+4,0,y-5,15,y+4,15,y+10,0,y+1,-15,y+10])
       }else if(kind==='dodge'){
         for(const x of [-12,0,12])poly(fg,[x-6,-9,x+3,-9,x+9,0,x+3,9,x-6,9,x,0])
       }else if(kind==='skill'){
         poly(fg,[-4,-17,13,-17,3,-4,15,-4,-8,15,-3,3,-14,3])
       }else{
         dot(0,4,10,6,fg)
         for(const x of [-10,0,10])dot(x,-6+Math.abs(x)/4,4,5,fg)
       }
       g.restore()
     }else txt(cd.toFixed(1),ax,450,22,c)
     txt(title,ax,480,22,fg)
     zone(ax,465,r*2+16,r*2+16,()=>act(kind))
   }
   if(s.potions)btn('药水 ×'+s.potions,142,151,144,()=>{
     if(skill||hp>=health()||ending>0){msg('现在无需用药');return}
     s.potions=(s.potions||0)-1;save()
     if(error){s.potions++;return}
     hp=Math.min(health(),hp+80);sound('hatch');buttons=[]
   },'#91efd4',48)
   if(s.team.length>1&&s.level)pad(271,46,'help','支援','#76e9ab',support,7)
   pad(570,46,'jump','跳跃','#ffe7b0',jump,.68)
   pad(705,49,'dodge','闪避',warn?'#ff816a':'#5cdefc',dodge,2)
   pad(423,52,'attack',basic[lead],'#a7f0ac',Math.max(0,delay),1)
   pad(849,56,'skill',spentSkill?'已使用':tricks[lead],spentSkill?'#a3aeb9':gold,0,1)
 }
 const pages=[
   ['收到这封信的朋友，你好！','你那边的天上，也挂着两个月亮吗？','我们住在另一个时空的恐龙国。','昨晚，机械兵团把我们的邻居带走了。','他们逼大家穿上战甲，从此只能听命令。'],
   ['今天，广场上贴出了一张征召名单。','我踮起脚，才看到第三行。','是我的名字。','可是……我想当面包师呀。','明早要烤的脚印面包，面团我都揉好了。'],
   ['嘘，巡逻队又来了。我们得快点写。','我们想自己决定长大后做什么。','也想让被抓走的邻居回家。','你愿意来帮帮我们吗？','信纸下面藏着一扇门。记住那枚三趾脚印！']
 ]
 // 小面包师的字。每两个十六进制数是一对笔尖坐标，空格表示提笔。
 const pencil                      ={
 第:'4024 3262 4355 9074 92e2 b2c4 25c5c8 38c8 382bdbccba 297b 747e 7a5c1e',
 三:'32c2 46b6 1ded',行:'5115 551a 374e 82d2 76f6 b6be9d',
 今:'71642507 7194e7 7687 29d98e',天:'32c2 16e6 72755a1e 879bde',
 广:'7183 23e3 232a0e',场:'313a 0565 0c69 71c167e7dfbf 975b b78d6e',
 上:'707d 76d6 0dfd',贴:'121a 12525a 364a1e 496d 9097 94e4 777e 77d7dd7d',
 出:'717d 14277c 2777d7d4 191dedE9',了:'21d1767e5d',一:'17e6',
 张:'11515414 1428584e2d 818ebc 67e7 d294 98ee',
 征:'4115 551a 474e 72e2 b2bd b7e7 787d 5ded',
 召:'21d1c695 514425 292e 29d9de2e',名:'6116 43c3974b0c 4658 595e 59d9de5e',
 单:'3244 a4c1 252a 25d5da2a 27d7 0cfc 757f',
 我:'6223 06e6 434e2c 1967 8097bcdeef d286 da7e',
 踮:'1115 11414515 353c 3767 181d 0e5b 9092 72e2 727a5e b4b8 a6e6 898e 89d9de8e',
 起:'414a 1353 0666 4969 285b8ded 270e 81d1d6 86d6 868bbcecE9',
 脚:'111a0e 11414e3d 1444 1848 7176 5383 5686 765b9a 899b b1be b1e1eaca',
 才:'15e5 a1ae7d 954b1c',看:'c122 14d4 06e6 7257290a 494e 49d9de4e 4bdB 4ddD',
 到:'1161 411665 4667 464d 1979 0e7c 949a d1debd',
 是:'3137 31c1c737 34c4 19e9 797d 7bdB 4b8ded 4a2e',
 的:'4114 151d 15656d1d 1969 9067 83e3debd 879a',
 字:'7182 2416 24e4c6 46b6797e5d 0afa',
 可:'11e1 252b 25858b2b c1ce9d',
 想:'4149 1373 343717 4456 8189 81d1d989 84d4 86d6 2b1e 5b6eaecc 8b9c cbec',
 当:'7176 2335 a5c2 26d6de2e 4ada',
 面:'11e1 8154 141e 14e4ee1e 545e a4ae 57a7 5aaa',
 包:'5106 33e3dbbe 36868939 363dbcEdf9',
 师:'1218 515a3e 61e1 777c 77e7ecdb a2ae',
 呀:'121a 12424a1a 61e1 737777 67f7 b1be9d a7794c',
 明:'121b 12525b1b 1656 818b6e 81d1debd 85d5 89d9',
 早:'2127 21c1c727 24c4 0afa 777e',
 要:'11e1 1417 14e4e717 5257 a2a7 09e9 775bce b99b6d1e',
 烤:'313a0e 0326 5346 395c a0a5 73c3 55e5 d1684a 88e8 887adbce9e',
 印:'6113 131c69 1666 828e 82e2ebaa',
 团:'111e 11e1ee1e 36c6 939c7b 963a',
 都:'5156 1464 0868 91580a 484e 48787e4e 4b7b a1ae a1e1c6e9ebcb',
 揉:'313e1d 0565 0a68 71d1a4 8394 65e5c7 a5a889 9559 6aea a8ae a95e b9ee',
 好:'411873 0565 555b1e 71e1969e7d 68e8',
 个:'712608 71b4e6 777e',去:'7177 33c3 17e7 772dcd b9ee',
 小:'717e5d 351a b5ea',恐:'1161 3137 0866 818658 81c1c7e7e5 94b6 2b1d 5a6eaecc 8a9c cbed',
 龙:'15e5 6159390e 919c9edeec d8ab6e a1c3'
 }
 function inkLine(value       ,page       ,line       ,x       ,y       ,size       ,inkColor       ){
   g.save()
   g.fillStyle=g.strokeStyle=inkColor
   g.lineJoin=g.lineCap='round'
   g.textAlign='center';g.textBaseline='middle'
   g.font=size+'px '+['serif','sans-serif','sans-serif'][page]
   for(let i=0;i<value.length;i++){
     const ch=value[i],seed=i*19.7+line*5.1
     g.save()
     g.translate(x+(i+.5)*size,y+(page===1?2.3:page===2?.85:0)*sin(seed))
     if(page===2)g.transform(1,0,-.155,1,0,0)
     if(page===1)g.rotate(sin(seed*3.4)*.092)
     const glyph=page===1&&pencil[ch]
     if(glyph){
       const k=size*(1+.055*sin(seed*7))/18
       g.scale(k,k);g.translate(-7.5,-7.5)
       g.lineWidth=1.38
       for(const stroke of glyph.split(' ')){
         g.beginPath()
         for(let j=0;j<stroke.length;j+=2)g.lineTo(parseInt(stroke[j],16),parseInt(stroke[j+1],16))
         g.stroke()
       }
     }else g.fillText(ch,0,0)
     g.restore()
   }
   g.restore()
 }
 function prologue(p       ){
   const sky=g.createLinearGradient(0,0,0,540)
   sky.addColorStop(0,'#204888');sky.addColorStop(.55,'#749ccc');sky.addColorStop(1,'#ffca98')
   g.fillStyle=sky;g.fillRect(0,0,960,540)
   dot(770,176,73,73,'#fff2b622');dot(770,176,55,55,'#fff0c2')
   for(let i=0;i<56;i++)dot((i*157+t*3)%960,i*73%330,1.6,1.6,'#ffffff99')
   for(let i=0;i<12;i++){
     const x=(i*223+t*13)%1220-144,y=180+i*67%240
     dot(x,y,110,13,'#fff6ea39');dot(x-22,y-13,51,23,'#fff6ea30')
   }
   for(let i=0;i<22;i++){
     const x=i*46,h=36+(i*51)%89
     box(x,540-h,46,h,'#243658')
     for(let j=0;j<4;j++)box(x+8+16*(j%2),550-h+20*Math.floor(j/2),8,11,'#ffd89199')
   }
   const clamp=(x       )=>Math.min(1,Math.max(0,x))
   const ease=(x       )=>clamp(x)**2*(3-2*clamp(x))
   if(p==='mail'||p==='seal'||p==='opening'){
     const flight=p==='mail'?ease(time/3.6):1
     const open=p==='opening'?ease(time/.75):0
     const catchUp=p==='mail'?0:p==='seal'?ease(time/.55):1
     const x=480+sin(flight*2*Math.PI)*310
     const y=195+95*flight+sin(t*3)*7+catchUp*14
     if(p==='mail'){
       txt('恐龙国大冒险',480,88,55,gold,9)
       txt('序章   ·   天上掉下来一封信',480,148,23,cream,5)
     }
     g.save();g.translate(x,y);g.rotate((1-flight)*sin(time*4)*.65)
     const size=.12+.43*flight+.45*catchUp
     g.scale(size,size)
     box(-203,-97,406,216,'#64423c',14)
     box(-203,-106,406,215,'#e9b86c',14,4)
     if(open>.5)poly('#f6cf8e',[-201,-104,0,22-252*open,201,-104],3)
     box(-184,-90-134*open,368,177,cream,6)
     poly('#ffe5b2',[-201,-100,0,39,201,-100,201,104,-201,104],3)
     poly('#ffda96',[-200,105,0,-16,200,105],3)
     if(open<=.5)poly('#fff0c8',[-201,-104,0,22-252*open,201,-104],3)
     if(open<.8){
       g.save();g.translate(0,12+115*open);g.rotate(open*2);g.globalAlpha=1-open
       dot(0,3,44,44,'#8d2c27',3);dot(0,-1,39,39,'#e34930')
       dot(0,9,16,13,cream)
       for(let i=-1;i<=1;i++)dot(i*16,-14+Math.abs(i)*6,6,11,cream,0,i*.48)
       g.restore()
     }
     g.restore()
     if(p==='mail'){
       if(time<3.6)txt(time<1.8?'咦？那封信怎么往我这儿飞？':'我往左躲，它往左拐。往右躲……它也跟着拐！',480,455,25,cream,5)
       else btn('伸手接住它',480,463,256,()=>go('seal'))
       zone(x,y,258,148,()=>go('seal'))
       if(time<3.6)zone(480,463,760,86,()=>go('seal'))
     }else if(p==='seal'){
       txt('信封上有一枚三趾脚印。',480,115,27,cream,5)
       if(time>.5){
         txt('轻点火漆，拆开信封',480,466,25,gold,5)
         zone(480,317,154,130,()=>go('opening'))
         zone(480,464,288,70,()=>go('opening'))
       }
     }
     return
   }
   const page=p==='portal'?2:Number(p.slice(-1))
   const lines=pages[page]
   const unfold=page===0?ease(time/.52):1
   const total=lines.join('').length+12
   let count=p==='portal'?total:Math.floor(Math.max(0,time-(page===0?.52:0))*11)
   const track=readings[p]
   if(track&&audio&&unlocked&&narration&&!muted){
     count=0
     let start=.52
     for(let i=0;i<lines.length;i++){
       const end=track.ends[i]
       if(time<end){count+=Math.floor(lines[i].length*clamp((time-start)/(end-start)));break}
       count+=lines[i].length+3
       start=end
     }
   }
   const ready=count>=total
   g.save();g.translate(480,254);g.scale(.9+.1*unfold,.12+.88*unfold)
   box(-329,-211,658,430,'#ad7049',18,4)
   box(-329,-218,658,430,cream,18,3)
   box(-313,-202,626,397,'#fff9df',10,1)
   const pen=['#21435a','#873e26','#16604e'][page]
   const title=['来自另一个时空','第三行','写在纸边的话'][page]
   inkLine(title,page,6,-title.length*16,-165,32,pen)
   txt((page+1)+' / 3',252,-165,18,'#985531')
   for(let i=0;i<lines.length;i++){
     const y=-112+i*46
     box(-279,y+20,558,1,'#caac7666')
     const size=Math.min([26,29,25][page],548/lines[i].length)
     inkLine(lines[i].slice(0,Math.max(0,count)),page,i,-273+(page===1?sin(i*3.8)*7:0),y,size,pen)
     count-=lines[i].length+3
   }
   if(ready){
     const sign=['恐龙国的居民们','一个明早想去烤面包的小恐龙','大家一起按下了爪印'][page]
     if(page===1){
       g.save();g.translate(-195,136);g.rotate(-.15)
       dot(0,0,42,22,'#ffc468',2)
       dot(0,5,9,6,'#ac592b')
       for(let j=-1;j<=1;j++)dot(j*10,-7+Math.abs(j)*3,3,5,'#ac592b',0,j*.45)
       for(const j of [-1,1])dot(26*j,-4,3,9,'#ffe7a5',0,.36)
       g.restore()
     }
     inkLine(sign,page,7,272-sign.length*21,133,21,pen)
   }
   g.restore()
   if(page===2&&ready){
     const radius=39+sin(t*4)*3
     dot(480,440,radius+8,radius+8,'#46fbe990')
     dot(480,440,radius,radius,'#075769',3)
     burst(480,440,24,'#b1fff2')
     const drift=(t*.6)%1
     dot(480+drift*133,440-90*drift,14,6,'#89c632',1,-drift*5)
     txt('点亮圆圈，去恐龙国',480,510,22,cream,5)
     if(p==='portal'){
       // Match score.mjs: acceleration, vacuum at 2.59, arrival at 2.78.
       const u=clamp(time/2.59), pull=ease(time/.94)
       const cx=480+36*sin(7*u)*u,cy=440-170*pull+21*sin(12*u)*u
       const r=44+670*pull
       g.save()
       g.beginPath();g.arc(cx,cy,r,0,Math.PI*2);g.clip()
       box(0,0,960,540,'#0b1035')
       for(let j=0;j<12;j++){
         const z=(j/12+.36*u+u*u*1.4)%1
         const size=8+z*z*650
         g.beginPath();g.arc(cx+sin(j+u*4)*16,cy+sin(j*2+u*5)*13,size,0,Math.PI*2)
         g.strokeStyle=['#382678','#15568e','#163671','#2463a8'][j%4]
         g.lineWidth=3+z*35;g.stroke()
       }
       for(let i=0;i<88;i++){
         const z=(i*.618+u*.5+u*u*1.9)%1
         const a=i*2.4+u*1.7+z*.18,d=z*z*635
         const x=Math.cos(a),y=sin(a),end=d*(1.1+u*.52)
         g.beginPath();g.moveTo(cx+x*d,cy+y*d);g.lineTo(cx+x*end,cy+y*end)
         g.strokeStyle=['#b7fff5','#59d8ff','#e2b9ff'][i%3]
         g.lineWidth=.5+3*z*z;g.stroke()
       }
       const exit=12+21*u+690*ease((time-2.7)/.53)
       dot(cx,cy,exit+13,exit+13,'#70fffb88')
       dot(cx,cy,exit,exit,'#e1fff8')
       g.restore()
     }else zone(480,462,260,144,()=>go('portal'))
   }else{
     txt(ready?'轻点翻页  ›':'轻点显示整页',480,505,21,cream,4)
     zone(480,270,720,532,()=>{if(!ready)time=180;else go('letter'+(page+1))})
   }
 }
 function draw(){
   if(art.background)g=art.background
   buttons=[];g.lineJoin='round'
   const p=s.step,l=s.level
   const intro=['mail','seal','opening','letter0','letter1','letter2','portal'].includes(p)
   if(!intro&&(!onPath()||!art.map0))backdrop(l)
   const line=(v       )=>{box(55,33,699,59,ink,18);txt(v,404,63,22)}
   const next=(v       ,fn         )=>btn(v,480,463,296,fn)
   if(homePages.includes(p))homeScene()
   else if(inSquare())squareScene()
   else if(intro)prologue(p)
   else if(p==='gate'){
     box(0,0,960,540,'#152a56aa')
     for(const x of [132,759])dot(x,135,43,43,cream)
     box(331,135,298,304,'#536778',80,6)
     for(const a of [-1,0,1])dot(480+52*a,230+22*Math.abs(a),19,39,'#81ffe0',4,a*.43)
     dot(480,321,55,46,'#81ffe0',4)
     for(let i=0;i<23;i++)dot((i*113+t*18)%960,265+sin(i+t)*118,2,3,'#ceff8c')
     line('两个月亮！岩壁上的三趾脚印和信封上一样。')
     zone(480,300,300,310,()=>go('egg'));next('按下脚印，走进密道',()=>go('egg'))
   } else if(p==='egg'||p==='knock'){
     line('广场的孵化器都空了……树根下还有一颗蛋！')
     box(367,343,226,52,ink,22);egg(480+sin(t*12)*6,279,1.6)
     const tap=()=>p==='egg'?go('knock'):recruit(Math.floor(Math.random()*4))
     zone(480,298,205,196,tap);next(p==='egg'?'轻敲蛋壳':'咚！再敲一下',tap)
   } else if(p==='choose'){
     line(l===1?wins[1]:'龙蛋安全落地！用孵化器迎接第三只伙伴。')
     const ids=names.map((_,i)=>i).filter(i=>!s.team.includes(i))
     ids.forEach((id,i)=>{
       const x=480+(i-(ids.length-1)/2)*272
       egg(x,316,1.3,colors[id]);btn('孵化'+names[id],x,461,216,()=>recruit(id))
     })
   } else if(p==='born'){
     const id=s.team[s.team.length-1]
     line(names[id]+' 破壳啦！队伍里有 '+s.team.length+' 只恐龙了。')
     dragon(id,480,380,1.5)
     next(l===3?'去吊回战车':'和伙伴一起出发',()=>l===3?go('lift'):l===1?finish():go('camp'))
   } else if(p==='camp'){
     line('家园  /  点选伙伴，再去喂食或训练')
     btn('商店 · '+coins(),305,134,156,openShop,gold,48)
     btn('培养伙伴',700,134,174,()=>{flash=joy=0;go('home')},'#9df3cb',48)
     s.team.forEach((id,i)=>{
       const x=480+(i-(s.team.length-1)/2)*264
       dot(x,355,109,15,id===s.lead?'#ffcf44bd':'#18374966',3)
       dragon(id,x,355,1.18)
       zone(x,276,238,175,()=>{s.lead=id;save();sound('climb')})
       btn(title(id)+' Lv.'+(s.xp[id]+1),x,392,203,()=>{s.lead=id;save()},id===s.lead?gold:cream,48)
     })
     if(s.packed){box(44,110,156,48,ink,16);txt('背包 · 蛋 × '+[1,2,4].filter(k=>s.packed &k).length,122,134,18,gold)}
     btn('重温序章',480,134,145,()=>{replay=s;s=fresh();go('mail')},gold,48)
     if(s.relics)btn('神器×'+s.relics,855,153,118,()=>{
       const growing=rank()<4
       s.relics--;s.xp[s.lead]+=10;editBuddy().points=0
       if(growing)go('grow');else save()
     })
     for(let i=0;i<=Math.min(3,s.cleared);i++)btn(!i&&s.square?(s.square==='chief'?'再战首领':'继续 · 广场'):'0'+(i+1)+' '+levels[i],165+210*i,475,194,()=>{s.level=i;if(!i){chapter(s.square||'grove');return}go(i===3?'drive':'brief')},i===Math.min(3,s.cleared)?gold:cream)
   } else if(p==='brief'&&!l){btn('走进树林',480,463,296,()=>chapter('grove'))
   } else if(p==='brief'){
     line(tips[l]);dragon(s.lead,220,375,1.1)
     if(l<2)robot(733,375,l===1,false);else dragon(l+2,733,375,1.2,-1)
     txt('0'+(l+1)+'  '+levels[l],480,149,34,cream,7)
     txt('普攻每秒一次  ·  每场一次大招  ·  红区闪避',480,399,22,cream,5)
     next('迎战'+foes[l].slice(-1)[0],start)
   } else if(p==='fight')battle()
   else if(p==='lost'||p==='farm'||p==='rested'){
     const well=p==='rested'
     if(p!=='lost')backdrop(1)
     box(0,0,960,540,well?'#19345144':'#0a1b36aa')
     if(p!=='lost'){
       dot(480,351,155,18,'#edba5c',4)
       for(let i=0;i<17;i++)dot(363+i*14,352,13,4,'#ffeaaa',0,.25*sin(i))
       for(const x of [284,676]){
         box(x-35,270,70,65,cream,13,4)
         box(x-8,279,16,46,'#f05f58',3);box(x-23,294,46,16,'#f05f58',3)
       }
     }
     dragon(s.lead,480,348+sin(t*3)*4,well?1.36:1)
     txt(p==='lost'?'伙伴倒下了，带它回农场吧':well?'又能一起冒险了！':'农场  ·  伙伴疗养屋',480,135,29,cream,5)
     txt(title()+'   '+(well?health():0)+' / '+health(),480,375,22,cream,5)
     box(367,396,225,12,well?'#72ea9a':'#586980',6)
     if(p==='lost')next('回农场',()=>go('farm'))
     else if(!well)next('照料伙伴 · 免费加满血',()=>{sound('hatch');go('rested')})
     else{
       btn('继续挑战',340,464,217,()=>!l&&s.square==='approach'?chapter('approach'):start(),cream)
       btn('培养伙伴',619,464,216,()=>{flash=joy=0;go('home')})
     }
   }
   else if(p==='drive'||p==='fall'||p==='climb'){
     const f=p==='fall'?Math.max(0,Math.min(1,time-1)):p==='climb'?1:0
     box(0,295,960,245,'#35445f')
     box(0,272,255,268,'#785448');box(751,272,209,268,'#785448')
     dot(140,452,108,103,ink)
     for(let i=0;i<16;i++)box(242+i*32,268+sin(i*.21)*30+(i>4&&i<12?f*(420-i*13):0),30,20,'#d79a57',2,3)
     car(p==='climb'?137:135+Math.min(time,1)*355*(p==='fall'?1:0)-f*353,265+f*207)
     if(p==='drive'){line('开上山路！前面就是通往山顶的吊桥。');next('踩油门冲上吊桥',()=>go('fall'))}
     if(p==='fall')line(f?'桥断了！战车滑进了山洞。':'咔嚓……桥板承受不住战车的重量！')
     if(p==='climb'){
       line('战车先留在洞里。点亮起的岩台，爬到对岸！')
       for(let i=0;i<4;i++){
         const x=325+142*i,y=436-i*56
         box(x-56,y,112,36,i===climb?gold:'#a28271',13,4)
         if(i===climb){txt('↑',x,y+15,28,ink);zone(x,y,131,96,()=>{sound('climb');if(++climb===4){climb=0;go('brief')}})}
       }
       dragon(s.lead,183+climb*142,469-climb*56,.55)
     }
   } else if(['crane','lower','lift','raising'].includes(p)){
     const vehicle=p==='lift'||p==='raising'
     crane(vehicle?570-Math.min(1,time/2)*(p==='raising'?281:0):188+(p==='lower'?Math.min(1,time/2)*117:0),vehicle)
     dragon(s.lead,194,378)
     line(vehicle?'用同一台吊车把战车吊回山顶。':'袋鼠龙败了！吊钩下还有一颗蛋，快把它放下来。')
     if(p==='crane')next('操纵吊臂，轻放龙蛋',()=>go('lower'))
     if(p==='lift')next('收紧钢索，吊回战车',()=>go('raising'))
   } else if(p==='won'){
     line(wins[l])
     if(l>=2)car(768,372)
     s.team.forEach((id,i)=>dragon(id,200+i*181,373,.94))
     txt(l===3?'四关完成！':'第 '+(l+1)+' 关完成！',480,144,36,gold,7)
     next(s.growth?'见证成长':'返回营地',()=>{s.level=Math.min(3,s.cleared);if(s.growth){delete s.growth;go('grow')}else go('camp')})
   }
   if(['reinforce','caught','stand'].includes(p)||p==='born'&&!l){
     box(342,184,276,42,ink,18);coin(381,205)
     txt('余额 '+coins()+' 恐龙币',499,205,20,gold)
   }
   if(p==='gate'&&time<.85){
     g.save();g.globalAlpha=(1-time/.85)**2;box(0,0,960,540,'#e1fff8');g.restore()
   }
   if(p==='portal'&&!unlocked)txt('轻点继续穿越',480,269,32,cream,6)
   if(['won','born','choose'].includes(p)){
     for(let i=0;i<52;i++){
       const y=(i*97+time*106)%520
       const x=i*193%944+sin(t*4+i)*25
       dot(x,y,6,2,[cream,gold,'#ef7968','#80f7d1'][i%4],0,t*6+i)
     }
   }
   if(paused){
     buttons=[];box(0,0,960,540,'#10293ac9');txt('冒险暂停',480,164,40);txt('好吃餐厅 17',480,202,16,cream)
     btn('继续',480,260,236,()=>{paused=false;buttons=[];music()})
     if(!l&&!homePages.includes(p))btn('重玩本关',735,350,190,()=>chapter('grove'),cream)
     btn('回营地',480,350,236,()=>go('camp'),cream)
   }
   if(audio){
     const by=p==='fight'?146:82
     const bx=p==='camp'?852:888
     btn(muted?'静音':'声音',bx,by,100,()=>{
       muted=!muted
       try{write('echo-muted',muted?'1':'0')}catch{}
       music();if(!muted)readPage();sound('tap')
     },muted?'#adc1cb':'#9df3cb',48)
   }
   if(audio&&readings[p]&&!muted){
     btn(narration?'关配音':'开配音',888,151,115,()=>{
       narration=!narration
       try{write('echo-narration',narration?'1':'0')}catch{}
       if(narration)readPage();else audio('stopReader')
     },cream,47)
     if(narration)btn('重听',888,218,104,readPage,gold,46)
   }
   if(replay){
     btn('返回营地',104,361,156,()=>go('camp'),cream,48)
   }else if(paused||p!=='fight'&&!intro&&!inSquare()&&!homePages.includes(p)){
     btn('重新开始',paused?480:132,paused?440:137,paused?236:160,()=>{
       confirming=true;resetFailed=false;buttons=[];move=0
     },cream,52)
   }
   if(confirming){
     buttons=[]
     box(0,0,960,540,'#071926cc')
     box(185,115,590,310,cream,24,5)
     txt('从头开始冒险？',480,173,33,ink)
     txt('将清除这台设备上的伙伴、等级、神器和通关进度。',480,232,21,ink)
     txt(resetFailed?'未能确认存档已重置，请重试。':'清除后无法恢复，声音设置会保留。',480,276,21,'#aa3925')
     btn('取消',353,355,198,()=>{confirming=false;buttons=[]},'#a8e6da')
     btn('确认清除',607,355,198,restart,'#ff9379')
   }
   if(market)shop()
   if(p==='home'&&guidePage>=0)drawGuide()
   if(error)txt('无法保存进度',480,23,18,'#ffcdc4',4)
 }
 function pause(){if(s.step==='portal'){time=0;unlocked=false}confirming=false;buttons=[];release();if(s.step==='fight'||inSquare()||s.step==='practice'||s.step==='orchard'){paused=true;buttons=[]}if(audio)audio('off')}
 if(s.step==='clamber'){resumeSpelling();save()}
 if(s.step==='fight')start()
 return {tick,draw,pause,show:()=>{music();readPage()},act,release,slide,drop,press(x       ,y       ,id=0){
   if(!unlocked){unlocked=true;music();readPage()}
   if(guidePage>=0&&x>=57&&x<=903&&y>=112&&y<=428){
     guideTouch??={id,y};return
   }
   const b=buttons.slice().reverse().find(([a,d,w,h])=>Math.abs(x-a)<=w/2&&Math.abs(y-d)<=h/2)
   if(b){
     if(s.step!=='fight'&&s.step!=='letter2'&&x<810)sound('tap')
     b[4](id)
   }
 }}
}

if(typeof module!=="undefined")module.exports=createTrail
