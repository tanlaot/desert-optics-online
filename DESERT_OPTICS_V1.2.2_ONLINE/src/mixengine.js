import {cam,vec} from './scene'
let mechanical=null,report=null
const samples=new Map(),ear=vec(),active=new Set()
const routes={reload:['action',.49,.78],latch:['action',.51,1.16],far:['distant',.5,1],whiz:['whiz',.64,1],fire:['report',1.05,1],ok:['steel',.50,1.08],metal:['steel',.59,.79],wood:['wood',.99,1],drum:['drum',1.13,1],glass:['glass',.95,1],sand:['sand',.79,1],rock:['gravel',.93,.82],wall:['gravel',.89,1.09]}
export async function preload(){
 try{
  const decoder=new OfflineAudioContext(2,1,32000)
  await Promise.allSettled(['report','action','distant','whiz','wood','steel','drum','glass','gravel','sand'].map(async k=>{
   const response=await fetch('./a/'+k+'.wav')
   if(response.ok)samples.set(k,await decoder.decodeAudioData(await response.arrayBuffer()))
  }))
 }catch{}
}
export function connectMix(ctx,master){
 const limiter=ctx.createDynamicsCompressor()
 limiter.threshold.value=-8;limiter.knee.value=5;limiter.ratio.value=7;limiter.attack.value=.002;limiter.release.value=.148
 const guard=ctx.createWaveShaper(),curve=new Float32Array(4097)
 for(let i=0;i<curve.length;i++){
  const x=i/2048-1
  curve[i]=Math.abs(x)<.76?x:Math.sign(x)*(.76+.19*Math.tanh((Math.abs(x)-.76)/.19))
 }
 guard.curve=curve
 master.connect(limiter);limiter.connect(guard);guard.connect(ctx.destination)
}
export function cancelVoices(){
 for(const s of active){try{s.stop()}catch{}}
 active.clear();report=mechanical=null
}
export function playSample(ctx,master,kind,pos,distance=0){
 const cue=routes[kind]
 if(!cue||!samples.has(cue[0]))return false
 const now=ctx.currentTime
 function voice(name,level,pitch,delay,pan){
  if(!samples.has(name))return
  const s=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner()
  s.buffer=samples.get(name)
  s.playbackRate.value=pitch*(.979+Math.random()*.042)
  p.pan.value=pan;g.gain.value=level
  s.connect(p);p.connect(g);g.connect(master);active.add(s)
  s.retire=(fade)=>{
   const at=ctx.currentTime
   g.gain.cancelScheduledValues(at)
   g.gain.setValueAtTime(level,at)
   g.gain.exponentialRampToValueAtTime(.0001,at+fade)
   s.stop(at+fade+.002)
  }
  s.onended=()=>{if(s===mechanical)mechanical=null;if(s===report)report=null;active.delete(s);s.disconnect();p.disconnect();g.disconnect()}
  s.sweep=p.pan;s.start(now+delay);return s
 }
 let pan=0
 if(pos){ear.copy(pos).applyMatrix4(cam.matrixWorldInverse);pan=Math.max(-.8,Math.min(.8,ear.x/Math.max(1,Math.abs(ear.z))*2.8))}
 if(kind==='far'){
  const depth=Math.min(1,distance/145)
  voice('distant',.77-.42*depth,1.02-.12*depth,depth*.145,pan)
  return true
 }
 if(kind==='whiz'){
  const near=Math.max(.12,1-distance/6)
  const side=Math.max(-.95,Math.min(.95,ear.x*.74))
  const air=voice('whiz',.34+.51*near,.85+.31*near,0,side*.52)
  air.sweep.linearRampToValueAtTime(side,now+.075)
  air.sweep.linearRampToValueAtTime(.42*side,now+.29)
  return true
 }
 if(kind==='reload')mechanical?.retire(.03)
 const current=voice(cue[0],cue[1],cue[2],0,pan)
 if(kind==='fire'){
  report?.retire(.164)
  mechanical?.retire(.025)
  report=current
  mechanical=voice('action',.29,1,.455,.14)
 }
 return true
}
