// Animation keys use Spine coordinates (+Y up), degrees and a 320px rest width.
export const heights=[224,216,239,170,388,257,280,378]
export const knees=[
 [.815,.21,.48,.49,.79],[.875,.36,.495,.495,.60,.60,.716,.716,.85],
 [.85,.16,.35,.35,.50,.50,.68,.68,.84],[.84,.24,.43,.43,.56,.56,.72,.72,.89],
 [1],[1],[.84,.19,.54,.54,.85],[.705,.035,.385,.385,.75]
]
// neck, skull, tail base, tail tip, in fractions of the source image
export const anchors=[
 [.59,.46,.76,.29,.39,.63,.17,.58],
 [.73,.57,.82,.18,.45,.69,.21,.84],
 [.60,.57,.75,.40,.33,.68,.16,.72],
 [.70,.58,.83,.52,.4,.58,.16,.46],
 [.52,.43,.47,.26,.48,.75,.65,.78],
 [.55,.52,.36,.39,.70,.55,.84,.37],
 [.46,.48,.24,.47,.68,.48,.87,.58],
 [.34,.42,.22,.31,.56,.55,.81,.57]
]
export const moves:Record<string,number[][]>={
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
export function motion(id:number,clip:string,clock:number){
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
export const biteKeys=[
 [0,1,0],[.12,1.12,0],[.32,2.12,8],[.43,2.22,10],
 [.5,2.22,-31],[.59,2.16,-31],[.76,1.57,-10],[.94,1,0],[1,1,0]
]
export function bitePose(u:number){
 let i=1
 while(i<biteKeys.length-1&&u>biteKeys[i][0])i++
 const a=biteKeys[i-1],b=biteKeys[i],f=Math.max(0,Math.min(1,(u-a[0])/(b[0]-a[0])))
 return [a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]
}
