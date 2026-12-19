import {panels,restorePanels,removeCell} from './panels'
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {world,renderer,vec,paint,surfaces,elevation} from './scene'

const objects=[],batches=[],pieces=[],rand=(a,b)=>a+(b-a)*Math.random()
const tmpColor=new T.Color(),tmp=new T.Object3D(),front=vec(0,0,1)
let woodBatch,glassBatch,drumBatch,marks,markID=0
function make(geo,material,type,x,y,z,angle=0){
 const m=new T.Mesh(geo,material)
 m.position.set(x,y,z);m.rotation.y=angle;m.layers.set(1)
 m.userData.type=type;m.userData.fragile=true;m.name=type
 m.castShadow=type!=='glass';m.receiveShadow=true
 world.add(m);m.updateMatrixWorld();surfaces.push(m);objects.push(m)
 return m
}
function batch(geo,material,n){
 const m=new T.InstancedMesh(geo,material,n)
 m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.count=0;m.frustumCulled=false
 m.setColorAt(0,new T.Color(0xffffff));m.receiveShadow=true
 world.add(m);batches.push(m);return m
}
function painted(g,col){
 let a=[],c=new T.Color(col)
 for(let j=0;j<g.attributes.position.count;j++)a.push(c.r,c.g,c.b)
 g.setAttribute('color',new T.Float32BufferAttribute(a,3))
 return g
}
export function buildProps(){
 const glazing=new T.MeshStandardMaterial({color:0x42515a,roughness:.24,metalness:.58,emissive:0x111b24,side:T.DoubleSide})
 function pane(x,y,z,w,h,a=0){
  const m=make(new T.PlaneGeometry(w,h),glazing,'glass',x,y,z,a)
  m.userData.span=[w,h]
 }
 for(let i=-3;i<3;i++)pane(16.45+(i+.5)*.82,10.22,-38.437,.799,1.215)
 for(let i=-2;i<2;i++)pane(13.971,10.22,-40.6+(i+.5)*1.05,1.03,1.215,-Math.PI*.5)
 for(let i=0;i<4;i++)for(let j of [-1,1])pane(16.45+j*1.19,1.01+i*2,-38.23,.327,.79)
 for(let i=-3;i<0;i++)pane(-17+i,elevation(-17,-84)+2.4,-81.38,.896,.998)
 const grain=paint(256,256,g=>{
  g.fillStyle='#e5d8c4';g.fillRect(0,0,256,256)
  for(let j=0;j<430;j++){
   g.fillStyle=j%7?'#65351c22':'#fef2d844'
   g.fillRect(rand(-50,220),rand(0,256),rand(5,170),rand(.5,3))
  }
  for(let x of [12,244])for(let y of [26,230]){
   g.fillStyle='#523523';g.beginPath();g.arc(x,y,4,0,7);g.fill()
  }
 })
 const timber=new T.MeshLambertMaterial({map:grain,vertexColors:true})
 const boards=[],gs=[]
 function board(x,y,z,w,h,d,color,rz=0,ry=0){
  let g=painted(new T.BoxGeometry(w,h,d),color)
  g.rotateZ(rz);g.rotateY(ry);g.translate(x,y,z);gs.push(g)
  boards.push({x,y,z,w,h,d,color,rz,ry})
 }
 for(let j of [-1,1]){
  for(let k=-2;k<=2;k++){
   board(0,k*.21,.56*j,1.19,.204,.064,k%2?0xbb8054:0xd19961)
   board(.56*j,k*.21,0,1.05,.204,.068,k%2?0xa97850:0xc08650,0,Math.PI/2)
  }
  for(let q of [-.44,.44])board(0,q,.628*j,1.24,.113,.084,0xe8b875)
  board(0,0,.629*j,1.347,.122,.085,0xd5a265,.57*j)
 }
 board(0,.548,0,1.16,.068,1.13,0xb98d58)
 const crate=mergeGeometries(gs)
 for(const [x,z,a] of [[-10.65,-33,.23],[11.48,-36,-.38],[-9.58,-62,.51]]){
  let m=make(crate,timber,'wood',x,elevation(x,z)+.56,z,a);m.userData.boards=boards
 }
 const metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.61,metalness:.26})
 const drum=mergeGeometries([painted(new T.CylinderGeometry(.514,.514,1.44,28),0xa3371b),
 ...[-.699,-.31,.31,.699].map(y=>painted(new T.CylinderGeometry(.538,.538,.055,28).translate(0,y,0),0x4f4038)),
 ...[-.19,.19].map(y=>painted(new T.CylinderGeometry(.519,.519,.082,28).translate(0,y,0),0xf4d594))])
 for(const [x,z] of [[-9.04,-34.2],[9.93,-36.8],[-11.23,-63.3]])make(drum,metal,'drum',x,elevation(x,z)+.742,z)
 const splinter=new T.Shape()
 splinter.moveTo(-.49,-.41);splinter.lineTo(.46,-.365);splinter.lineTo(.27,.32);splinter.lineTo(.14,.58);splinter.closePath()
 const tri=new T.ExtrudeGeometry(splinter,{depth:.024,bevelEnabled:true,bevelSegments:1,bevelThickness:.022,bevelSize:.029})
 glassBatch=batch(tri,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.09,metalness:.5,emissive:0x1c363c}),480)
 woodBatch=batch(new T.BoxGeometry(),new T.MeshLambertMaterial({map:grain}),90)
 drumBatch=batch(new T.CylinderGeometry(.51,.51,1,6,1,true,-Math.PI/8,Math.PI/4).translate(0,0,-.47),new T.MeshStandardMaterial({side:T.DoubleSide,metalness:.3,roughness:.65}),64)
 const soot=paint(128,128,g=>{
  const f=g.createRadialGradient(64,64,0,64,64,60)
  for(const [v,c] of [[0,'#120d0afe'],[.27,'#211910eb'],[.31,'#e4cfacbd'],[.38,'#58402fbd'],[1,'#15120f00']])f.addColorStop(v,c)
  g.fillStyle=f;g.fillRect(0,0,128,128)
  for(let i=0;i<200;i++){
   let a=rand(0,6.29),r=rand(12,53)
   g.fillStyle=i%5?'#24170f99':'#d2ac8477';g.fillRect(64+Math.cos(a)*r,64+Math.sin(a)*r,rand(1,5),rand(1,4))
  }
 })
 marks=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:soot,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),56)
 marks.count=0;marks.frustumCulled=false;world.add(marks)
}
export function restore(){
 restorePanels()
 for(let m of objects)m.visible=true
 for(let b of batches)b.count=0
 pieces.length=marks.count=markID=0
 renderer.shadowMap.needsUpdate=true
}
function stamp(point,normal,k){
 if(!normal||k==='target'||k==='glass'||k==='wood')return
 const s=k==='drum'?3.8:k==='sand'?1.08:k==='metal'?.21:.43
 tmp.position.copy(point).addScaledVector(normal,.011)
 tmp.quaternion.setFromUnitVectors(front,normal);tmp.rotateZ(rand(0,6.28));tmp.scale.set(s,s*.89,1);tmp.updateMatrix()
 marks.setMatrixAt(markID++%56,tmp.matrix);marks.count=Math.min(markID,56);marks.instanceMatrix.needsUpdate=true
}
function shard(m,batch,local,scale,color,hit,angle=0,yaw=0){
 const obj=new T.Object3D()
 obj.position.copy(local).applyMatrix4(m.matrixWorld)
 obj.scale.copy(scale);obj.rotation.set(0,yaw,angle);obj.quaternion.premultiply(m.quaternion)
 const v=obj.position.clone().sub(hit).normalize().multiplyScalar(rand(.9,3.1))
 v.add(vec(rand(-1.8,1.8),rand(2,6),rand(-.4,2)))
 if(batch===glassBatch){
  v.multiplyScalar(.57);v.add(front.clone().applyQuaternion(m.quaternion).multiplyScalar(rand(.75,2.3)))
 }
 if(batch===drumBatch)v.multiplyScalar(1.44)
 const p={obj,v,batch,age:0,spin:vec(rand(-8,8),rand(-9,9),rand(-8,8)),settled:false,color:new T.Color(color),id:batch.count++}
 pieces.push(p);batch.setColorAt(p.id,p.color);batch.instanceColor.needsUpdate=true
}
export function smash(hit,point){
 const m=hit?.object
 if(!m)return false
 const k=m.userData.type
 if(m.userData.panel!==undefined){
  const id=m.userData.panel
  hit.cell=hit.cell??panels[id].lookup[hit.faceIndex]
  if(!removeCell(id,hit.cell))return false
  renderer.shadowMap.needsUpdate=true;return true
 }
 if(!m.userData.fragile){
  if(k&&hit.face)stamp(point,hit.face.normal.clone().transformDirection(m.matrixWorld),k)
  return false
 }
 m.visible=false
 if(k==='glass'){
  const [w,h]=m.userData.span
  for(let j=0;j<20;j++){
   const x=(j%4-1.5)*w/4,y=(Math.floor(j/4)-2)*h/5
   shard(m,glassBatch,vec(x,y,0),vec(w*rand(.19,.41),h*rand(.16,.37),.15),j%3?0x91bccc:0xf4faff,point,rand(-3,3))
  }
 }else if(k==='wood'){
  for(const b of m.userData.boards)shard(m,woodBatch,vec(b.x,b.y,b.z),vec(b.w,b.h,b.d),b.color,point,b.rz,b.ry)
 }else{
  for(let i=0;i<16;i++){
   const a=i*.785398
   shard(m,drumBatch,vec(.47*Math.sin(a),i<8?.32:-.32,.47*Math.cos(a)),vec(1,.71,1),i%4?0x803018:0x351e17,point,0,a)
  }
  const pos=m.position.clone();pos.y=elevation(pos.x,pos.z)+.04;stamp(pos,vec(0,1,0),k)
 }
 renderer.shadowMap.needsUpdate=true
 return true
}
export function settle(dt){
 for(const p of pieces){
  if(p.settled)continue
  const {obj,v,spin,batch,id}=p
  const q=obj.position
  p.age+=dt
  if(batch===glassBatch){
   const shine=Math.max(0,Math.cos(p.age*17+id*1.43))**20*Math.max(0,1-p.age*1.55)
   batch.setColorAt(id,tmpColor.copy(p.color).multiplyScalar(1+8*shine))
   batch.instanceColor.needsUpdate=true
  }
  v.y-=15*dt;q.addScaledVector(v,dt)
  obj.rotateX(spin.x*dt);obj.rotateY(spin.y*dt);obj.rotateZ(spin.z*dt)
  const ground=elevation(q.x,q.z)+(batch===drumBatch?.13:.066)
  if(q.y<ground&&v.y<0){
   q.y=ground;v.y*=-.28;v.x*=.57;v.z*=.57;spin.multiplyScalar(.56)
   if(v.y<.87){
    p.settled=true
    obj.rotation.set(batch===woodBatch&&obj.scale.y<obj.scale.z?0:Math.PI*.5,rand(-3,3),0,'YXZ')
   }
  }
  obj.updateMatrix();batch.setMatrixAt(id,obj.matrix);batch.instanceMatrix.needsUpdate=true
 }
}
