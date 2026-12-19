import {solidAt} from './panels'
import {drop} from './fall'
import * as T from 'three'
import {cam,vec,world,soft,elevation,cover,finishZ,startZ,edgeX} from './scene'
import {launch,track,seen} from './flight'
import {invalidate,tone} from './effects'
import {traveler} from './traveler'
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
const keys=new Set(),stick={x:0,y:0}
let actor,guard,glint,route=[],pause=0,reaction=0,juke=1,shotDelay=0,aimTime=0,standing=false,flash=0,viewLift=0,burst=0,rest=0,dx=0,dz=0
let fall=null,aiAmmo=5
const aim=vec(),probe=vec()
const pressed=(a,b)=>Number(keys.has(a)||keys.has(b))
export const match={pos:vec(),previous:vec(),active:false,runner:false,hp:100,hits:0,limp:0,weak:0,stun:0,grace:0,age:0,done:'',status:'',warn:0}
const m=match
export function release(){keys.clear();stick.x=stick.y=0}
export function hold(code){keys.add(code)}
export function dash(){
 if(!m.runner||!m.active||rest>0)return
 burst=.41;rest=m.weak>0?3.6:2.35
}
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',release)
export function controls(){
 const pad=document.getElementById('stick'),knob=pad.firstElementChild
 function move(e){
  let rect=pad.getBoundingClientRect(),x=(e.clientX-rect.x-rect.width/2),y=(e.clientY-rect.y-rect.height/2)
  const scale=1/Math.max(Math.hypot(x,y),rect.width*.31)
  stick.x=x*scale;stick.y=y*scale
  knob.style.transform='translate('+stick.x*29+'px,'+stick.y*29+'px)'
 }
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);move(e)}
 pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))move(e)}
 pad.onlostpointercapture=()=>{stick.x=stick.y=0;knob.style.transform=''}
 document.getElementById('dash').onpointerdown=e=>{e.preventDefault();dash()}
}
const floor=(x,z)=>elevation(x,z)+.041
function place(x,z){m.pos.set(x,floor(x,z),z)}
function course(){
 route=[]
 // Vary which end to round and how long to remain in the lee of each wall.
 for(const [x,z,w] of [...cover].reverse()){
  const side=(Math.random()<.74?-1:1)*Math.sign(x)
  const lane=clamp(x+side*(w/2+1.05),-edgeX,edgeX)
  route.push([lane,z-3,0],[lane,z+1.46,0],[x+side*.44,z+2.7,.25+Math.random()*.86])
 }
 route.push([Math.random()*2-1,-31,0],[0,finishZ+1,0])
}
export function begin(active,runner){
 if(!actor){
  actor=traveler();guard=traveler()
  guard.root.position.set(0,4.54,-23.91);guard.pose(1,.2,0,0,0)
  const lens=new T.Mesh(new T.CylinderGeometry(.046,.046,1.62,10).rotateX(1.57),new T.MeshStandardMaterial({color:0x211d1b}))
  lens.position.set(.115,1.28,-.62);guard.root.add(lens)
  glint=new T.Sprite(new T.SpriteMaterial({map:soft,color:0xff8821,blending:T.AdditiveBlending,depthWrite:false}))
  glint.position.set(.115,1.28,-1.46);guard.root.add(glint)
 }
 guard.root.visible=active&&runner;glint.scale.setScalar(.4)
 actor.root.visible=active
 Object.assign(m,{active,runner,age:0,hp:100,hits:0,limp:0,weak:0,stun:0,grace:0,done:'',status:'',warn:0})
 fall=null;aiAmmo=5;m.status='';m.zones=actor.zones;actor.reset()
 track(m);place(0,startZ);m.previous.copy(m.pos)
 pause=reaction=flash=viewLift=burst=rest=dx=dz=aimTime=0
 standing=false;shotDelay=1.65
 actor.root.position.copy(m.pos);actor.pose(.5,.1,Math.PI,0,0);actor.sample(true)
 course();release();cam.position.set(0,active?6.18:7.89,active?-24.15:-10.1)
}
export function onShot(){if(!m.runner){reaction=.74;juke=Math.random()<.5?-1:1}}
export function onTag(zone,at,direction){
 if(!zone||m.done)return
 const {part,side}=zone
 const loss={head:100,body:56,arm:24,leg:32}[part]
 m.hp=Math.max(0,m.hp-loss);m.hits++;m.grace=.59
 flash=.25;reaction=.81;pause=0
 if(part==='leg'){m.limp=4.8;m.leg=side;burst=0}
 if(part==='arm'){m.weak=5.2;m.arm=side;rest=Math.max(rest,1.4)}
 if(part==='body'){m.stun=.47;burst=0}
 tone('sand',m.pos)
 if(!m.hp){
  end('caught');m.status='Đã bị chặn'
  fall=drop(actor,at,direction,dx,dz)
 }
}
const focus=vec(),chase=vec(),rotation=new T.Quaternion()
export function settleFall(dt){
 if(!fall)return
 fall.step(dt)
 if(!m.runner)return
 const p=fall.hip
 const blend=1-Math.exp(-6*dt)
 focus.set(p.x,p.y+.32,p.z)
 chase.set(p.x-.9,p.y+2.13,Math.min(m.pos.z-1.86,p.z-2.7))
 cam.position.lerp(chase,blend)
 rotation.copy(cam.quaternion)
 cam.lookAt(focus);cam.quaternion.slerp(rotation,1-blend)
 cam.updateMatrixWorld();invalidate()
}
function end(outcome){m.done=outcome;m.active=false;m.warn=0}
function move(vx,vz,dt){
 const p=m.pos
 const scale=m.stun>0?.24:m.limp>0?.66:1
 vx*=scale;vz*=scale
 let x=clamp(p.x+vx*dt,-edgeX,edgeX),z=clamp(p.z+vz*dt,startZ,finishZ)
 if(Math.abs(x)>1.54&&z>-24.56)z=-24.56
 for(const barrier of cover){
  const [a,b,w]=barrier
  if(Math.abs(p.z-b)<.599&&solidAt(barrier,x,.29))x=p.x
  if(Math.abs(z-b)<.60&&solidAt(barrier,x,.29))z=b+Math.sign(p.z-b)*.60
 }
 place(x,z)
 dx=(p.x-m.previous.x)/dt;dz=(p.z-m.previous.z)/dt
}
function escapeAI(dt){
 if(m.age<.58||pause>0){pause-=dt;dx=dz=0;return}
 const [x,z,wait]=route[0]
 let u=x-m.pos.x,v=z-m.pos.z,len=Math.hypot(u,v)
 if(len<.23&&route.length>1){route.shift();pause=wait;dx=dz=0;return}
 const speed=(reaction>0?7.45:5.85)+.52*Math.sin(m.age*2)
 let sway=0
 if(Math.abs(v)>4.3&&cover.every(([,b])=>Math.abs(m.pos.z-b)>2.6)){
  sway=1.65*Math.sin(m.age*3.3)+(reaction>0?juke*4.2:0)
 }
 const factor=Math.min(speed/Math.max(len,.001),1/dt)
 move(factor*u+sway,factor*v,dt)
}
function lookout(dt){
 shotDelay-=dt
 const p=m.pos
 probe.copy(p);probe.y+=1.15
 const clear=p.z< -26&&seen(probe)
 if(!clear)aimTime=0
 else if(shotDelay<=0)aimTime+=dt
 m.warn=clamp(aimTime/1.16,0,1)
 if(aimTime>=.88&&aimTime-dt<.88){
  aim.copy(probe)
  const lead=.5*(Math.sqrt(205*205+1624*(-24.95-p.z))-205)/406
  aim.x+=dx*(lead+.265)+(Math.random()-.5)*.46
  aim.z=Math.min(-25.6,aim.z+dz*(lead+.265))
  aim.y+=floor(aim.x,aim.z)-p.y
 }
 if(aimTime>=1.16){
  if(launch(aim)){tone('far',guard.root.position,Math.max(1,-p.z-24));shotDelay=2.12+Math.random()*.52;if(--aiAmmo===0){shotDelay+=2.65;aiAmmo=5}}
  aimTime=0;m.warn=0
 }
 glint.scale.setScalar(.41+m.warn**2*2.25+(shotDelay>2.25?2.5:0))
 m.status=!clear?'Đã khuất tầm nhìn':m.warn>.75?'Né ngay':m.warn>0?'Đang bị ngắm':shotDelay>1.95?'Vừa khai hỏa':'Đang bị theo dõi'
}
function drive(dt){
 const x=stick.x+pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft')
 const z=stick.y+pressed('KeyS','ArrowDown')-pressed('KeyW','ArrowUp')
 const len=Math.hypot(x,z)
 if(len>.09)standing=true
 const speed=(burst>0?14:6.45)/Math.max(1,len)
 move(-x*speed,-(burst>0&&len<.09?-1:z)*speed,dt)
 if(m.online){m.status=seen(probe.copy(m.pos).addScalar(0).setY(m.pos.y+1.15))?'Đang lộ diện':'Đã khuất tầm nhìn';return}
 if(standing||m.age>3)lookout(dt)
 else m.status='Vào nhà A-3'
}
export function follow(dt,shake=true){
 const p=m.pos
 // Close, right-shoulder chase camera. Lift above intervening walls.
 let lift=0
 for(const barrier of cover){
  const [x,z,w]=barrier
  if(solidAt(barrier,p.x-.33)&&Math.abs(p.x-.33-x)<w/2+.86&&z<p.z&&p.z-z<3.1)lift=Math.max(lift,1.83*(1-clamp((p.z-z-1.9)/1.2,0,1)))
 }
 viewLift=dt?Math.max(lift,viewLift-6*dt):lift
 const shakeY=shake?Math.sin(flash*52)*flash*.24:0
 const shoulder=cam.aspect<.75?.416:.67
 cam.position.set(p.x-shoulder,p.y+1.866+viewLift+shakeY,p.z-2.09)
 cam.lookAt(p.x-shoulder+.16,p.y+1.13,p.z+5.28)
 cam.updateMatrixWorld();invalidate()
}
export function update(dt,shake){
 if(!m.active||dt<=0)return
 m.limp=Math.max(0,m.limp-dt);m.weak=Math.max(0,m.weak-dt);m.stun=Math.max(0,m.stun-dt)
 m.age+=dt;m.previous.copy(m.pos)
 reaction=Math.max(0,reaction-dt);m.grace=Math.max(0,m.grace-dt)
 flash=Math.max(0,flash-dt);burst=Math.max(0,burst-dt);rest=Math.max(0,rest-dt)
 if(m.runner)drive(dt)
 else if(m.online){
  const a=1-Math.exp(-30*dt)
  place(m.pos.x+(m.remote[0]-m.pos.x)*a,m.pos.z+(m.remote[2]-m.pos.z)*a)
  dx=(m.pos.x-m.previous.x)/dt;dz=(m.pos.z-m.previous.z)/dt
  if(Math.hypot(dx,dz)<.12)dx=dz=0
 }else escapeAI(dt)
 actor.root.position.copy(m.pos)
 actor.pose(dt,Math.hypot(dx,dz),Math.atan2(-dx,-dz),flash/.28,m.age,m);actor.sample()
 if(m.runner)follow(dt,shake)
 if(!m.online&&m.pos.z>=finishZ)end('escaped')

}
export function distance(){return Math.ceil(Math.hypot(finishZ-match.pos.z,Math.max(0,Math.abs(match.pos.x)-1.54)))}
export function cooldown(){return rest}

