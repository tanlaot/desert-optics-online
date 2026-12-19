import {solidAt} from './panels'
import * as T from 'three'
import {vec,cover,elevation} from './scene'
const h=1/120,up=vec(0,1,0),down=vec(0,-1,0)
const wall=[...cover,[-4.31,-23.74,4.82],[4.31,-23.74,4.82]]
// Position-based articulated body initialized from the current running pose.
export function drop(a,at,direction,vx,vz){
 const {root,body,coat,pairs,head,shade,cloth,scarf}=a
 root.updateMatrixWorld(true);cloth.emissive.set(0)
 const points=[],links=[],bones=[],work=vec(),axis=vec(),right=vec(),back=vec()
 const q=new T.Quaternion(),basis=new T.Matrix4()
 let clock=0
 const push=direction.clone();push.y=0
 if(push.lengthSq()<.0001)push.z=-1
 push.normalize()
 function particle(obj,x,y,z,r,weight=1){
  const p=vec(x,y,z).applyMatrix4(obj.matrixWorld)
  const strength=1.9+2.65*Math.exp(-p.distanceToSquared(at)*3)+.77*(p.y-root.position.y)
  const prev=p.clone().addScaledVector(push,-strength*h)
  prev.x-=vx*h*.105;prev.z-=vz*h*.105;prev.y-=h*(.54+.39*strength)
  const n={p,prev,r,weight,ground:0}
  points.push(n);return n
 }
 function link(u,v,min=u.p.distanceTo(v.p),max=min,k=1){links.push({u,v,min,max,k})}
 const hip=particle(body,0,0,0,.225,.32)
 const left=particle(coat,-.33,.53,0,.135,.5),rightShoulder=particle(coat,.33,.53,0,.135,.5)
 const pack=particle(coat,0,.37,.33,.133,.68)
 const neck=particle(head,0,0,0,.113,.5)
 const hips=pairs.map(o=>particle(o.leg,0,0,0,.148,.6))
 const frame=[hip,left,rightShoulder,neck,pack,...hips]
 frame.forEach((n,i)=>frame.slice(0,i).forEach(m=>link(n,m)))
 function bone(obj,u,v,base=down){
  link(u,v);bones.push({obj,u,v,base})
 }
 const crown=particle(head,0,.232,0,.211)
 bone(head,neck,crown,up);link(hip,crown,.843,.94);link(crown,pack,.563,.78)
 let firstKnee,firstAnkle
 for(const [j,{upper,elbow,leg,knee,foot}] of pairs.entries()){
  const shoulder=j?rightShoulder:left
  const e=particle(elbow,0,0,0,.102),w=particle(elbow,0,-.323,0,.089)
  const k=particle(knee,0,0,0,.128),f=particle(foot,0,0,0,.125)
  bone(upper,shoulder,e);bone(elbow,e,w);bone(leg,hips[j],k);bone(knee,k,f)
  link(shoulder,w,.29,.624);link(hips[j],f,.48,.78);link(e,hip,.34,.91);link(w,hip,.33,1.21)
  link(k,pack,.53,1.08);link(f,neck,.87,1.51);link(k,hips[1-j],.414,.634)
  link(e,neck,.32,.658);link(w,neck,.31,.98)
  if(j){link(k,firstKnee,.25,.73);link(f,firstAnkle,.21,1.01)}
  else {firstKnee=k;firstAnkle=f}
  foot.rotation.x=-.28
 }
 function simulate(){
  for(const n of points){
   const {p,prev}=n
   work.subVectors(p,prev).multiplyScalar(.993)
   prev.copy(p);p.add(work);p.y-=15.6*h*h
   n.ground=elevation(p.x,p.z)+n.r+.035
  }
  for(let i=0;i<9;i++){
   for(const {u,v,min,max,k} of links){
    work.subVectors(v.p,u.p);const len=work.length()
    if(len<.00001||len>=min&&len<=max)continue
    work.multiplyScalar(k*(len-(len<min?min:max))/(len*(u.weight+v.weight)))
    u.p.addScaledVector(work,u.weight);v.p.addScaledVector(work,-v.weight)
   }
   for(const n of points){
    const {p,r}=n
    p.y=Math.max(p.y,n.ground)
    for(const barrier of wall){
     const [x,z,w]=barrier
     if(Math.abs(p.z-z)>.41+r||Math.abs(p.x-x)>w/2+r||p.y>n.ground+2.12)continue
     if(!solidAt(barrier,p.x,r))continue
     const a0=w/2+r-Math.abs(p.x-x),b0=.41+r-Math.abs(p.z-z)
     if(a0<b0)p.x+=(p.x>x?1:-1)*a0
     else p.z+=(p.z>z?1:-1)*b0
    }
   }
  }
  for(const {p,prev,ground} of points){
   if(p.y<=ground+.002){
    prev.x+=(p.x-prev.x)*.25;prev.z+=(p.z-prev.z)*.25
    prev.y=p.y-Math.min(.013,Math.max(0,(prev.y-p.y)*.115))
   }
  }
 }
 const target=vec()
 return {hip:hip.p,points,step(dt){
  clock+=dt
  while(clock>=h){simulate();clock-=h}
  body.position.copy(hip.p).sub(root.position)
  right.subVectors(rightShoulder.p,left.p).normalize()
  axis.copy(left.p).lerp(rightShoulder.p,.5).sub(hip.p).normalize()
  back.crossVectors(right,axis).normalize();axis.crossVectors(back,right).normalize()
  body.quaternion.setFromRotationMatrix(basis.makeBasis(right,axis,back))
  coat.rotation.set(0,0,0)
  scarf.rotation.x=-.4
  for(const {obj,u,v,base} of bones){
   obj.parent.getWorldQuaternion(q).invert()
   target.subVectors(v.p,u.p).normalize().applyQuaternion(q)
   obj.quaternion.setFromUnitVectors(base,target)
  }
  shade.position.copy(body.position);shade.position.y=elevation(hip.p.x,hip.p.z)+.089-root.position.y
  shade.scale.set(1.13,1.93,1);root.updateMatrixWorld(true)
 }}
}
