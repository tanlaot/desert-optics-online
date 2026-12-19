import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {world,soft} from './scene'

export function traveler(){
 const root=new T.Group(),body=new T.Group()
 root.add(body);world.add(root)
 const cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:.86})
 const dark=0x2b2520,strap=0x553621,boots=0x382824,blue=0x364353,light=0x586575,chest=0xa46b32,brass=0xf0ba67,red=0xe24817,tan=0xe5b77b
 const piece=(parent,x,y,z,fn)=>{
  let parts=[]
  function add(g,c,x,y,z,rx=0,ry=0,rz=0){
   g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z)
   let count=g.getAttribute('position').count,colors=new Float32Array(3*count),t=new T.Color(c)
   for(let i=0;i<count;i++)t.toArray(colors,3*i)
   g.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(g.index?g.toNonIndexed():g)
  }
  const box=(c,w,h,d,...a)=>add(new T.BoxGeometry(w,h,d),c,...a)
  const cone=(c,r,b,h,s,...a)=>add(new T.CylinderGeometry(r,b,h,10).scale(1,1,s),c,...a)
  const ball=(c,w,h,d,...a)=>add(new T.SphereGeometry(1,10,7).scale(w,h,d),c,...a)
  fn(box,cone,ball)
  const g=mergeGeometries(parts);g.computeVertexNormals()
  const m=new T.Mesh(g,cloth);parent.add(m);m.position.set(x,y,z);return m
 }
 const coat=piece(body,0,0,0,(box,cone,ball)=>{
  cone(blue,.296,.245,.602,.7,0,.287,0)
  cone(blue,.245,.317,.274,.68,0,-.055,0)
  cone(dark,.257,.268,.102,.8,0,.094,0)
  ball(light,.324,.165,.192,0,.517,0)
  for(let i of [-1,1]){
   box(strap,.12,.155,.172,.255*i,.075,-.014)
   box(dark,.068,.63,.09,i*.177,.352,-.143)
   box(strap,.091,.21,.137,i*.269,.334,.265)
  }
  box(strap,.46,.49,.216,0,.375,.256)
  box(chest,.431,.39,.21,0,.374,.303)
  box(0xbf8348,.443,.137,.246,0,.473,.305,.064)
  box(dark,.293,.135,.033,0,.272,.422)
  box(chest,.281,.082,.033,0,.302,.44)
  cone(tan,.088,.088,.513,1,0,.639,.281,0,0,1.571)
  for(let i of [-1,1]){
   box(strap,.036,.282,.032,.141*i,.422,.437)
   box(brass,.059,.051,.03,.141*i,.361,.454)
   cone(strap,.094,.094,.047,1,.141*i,.639,.281,0,0,1.571)
  }
  cone(red,.199,.241,.182,1,0,.718,-.045,-.145,0,-.1)
  cone(0xac2a0c,.23,.217,.055,.958,0,.651,-.05,-.156,0,.091)
 })
 const head=piece(coat,0,.693,-.032,(box,cone,ball)=>{
  ball(0x301e18,.171,.219,.171,0,.862,-.034)
  ball(0xbb3411,.191,.162,.197,0,.951,-.041)
  cone(red,.202,.19,.105,.994,0,.948,-.044,-.053,0,.12)
  box(dark,.334,.077,.069,0,.852,-.165)
  for(let i of [-1,1])box(0xb48848,.114,.062,.056,i*.075,.857,-.20)
 })
 head.geometry.translate(0,-.693,.032)
 const scarf=piece(coat,-.14,.72,.14,(box,cone)=>{
  cone(red,.082,.057,.49,.26,0,-.235,0)
  box(0xffa345,.122,.039,.033,0,-.42,0)
 })
 const pairs=[-1,1].map(i=>{
  const upper=piece(coat,i*.33,.53,0,(b,c,s)=>{
   s(light,.115,.122,.113,0,0,0)
   c(blue,.116,.093,.324,.92,0,-.155,0)
   c(0xcf4d25,.113,.109,.067,.978,0,-.121,0)
  })
  const elbow=piece(upper,0,-.305,0,(b,c,s)=>{
   c(light,.099,.073,.269,1,0,-.121,0)
   c(strap,.092,.083,.107,1,0,-.231,0)
   s(boots,.08,.101,.079,0,-.323,0)
  })
  const leg=piece(body,i*.135,0,0,(b,c)=>{
   c(0x4c443e,.143,.119,.434,.95,0,-.213,0)
   b(0x71604b,.095,.137,.195,i*.099,-.218,0)
  })
  const knee=piece(leg,0,-.407,0,(b,c,s)=>{
   s(0x463b32,.12,.123,.126,0,0,-.011)
   c(0x645545,.11,.091,.358,1,0,-.162,0)
   c(boots,.111,.103,.245,1,0,-.288,0)
   c(strap,.114,.115,.049,1,0,-.193,0)
  })
  const foot=piece(knee,0,-.374,0,(b,c,s)=>{
   s(boots,.103,.083,.181,0,-.026,-.065)
   b(dark,.196,.058,.319,0,-.082,-.069)
  })
  return {upper,elbow,leg,knee,foot,i}
 })
 const shade=new T.Mesh(new T.PlaneGeometry(1.85,1.23).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:soft,transparent:true,color:0x130901,opacity:.81,depthWrite:false}))
 root.add(shade);shade.position.y=.102
 let step=0
 // Small overlapping collision volumes travel with the animated joints.
 const zones=[]
 function zone(part,bone,x,y,z,r,side=0){
  zones.push({part,bone,side,offset:new T.Vector3(x,y,z),now:new T.Vector3(),last:new T.Vector3(),r})
 }
 zone('head',head,0,.195,-.014,.203)
 zone('head',head,0,.275,-.006,.173)
 for(let i of [-1,1]){
  zone('body',coat,i*.112,.478,0,.179)
  zone('body',coat,i*.096,.262,0,.163)
  zone('body',coat,i*.101,.044,0,.161)
 }
 for(const {upper,elbow,leg,knee,foot,i} of pairs){
  for(let j=0;j<3;j++){
   zone('arm',upper,0,-j*.121,0,.113,i)
   zone('arm',elbow,0,-j*.15,0,.104,i)
   zone('leg',leg,0,-.087-j*.133,0,.135,i)
   zone('leg',knee,0,-j*.14,0,.109,i)
  }
  zone('leg',foot,0,-.02,-.095,.113,i)
 }
 function sample(reset=false){
  root.updateMatrixWorld(true)
  for(const z of zones){
   z.last.copy(z.now)
   z.now.copy(z.offset).applyMatrix4(z.bone.matrixWorld)
   if(reset)z.last.copy(z.now)
  }
 }
 function reset(){
  step=0;body.position.set(0,0,0);body.rotation.set(0,Math.PI,0)
  head.rotation.set(0,0,0);shade.position.set(0,.102,0);shade.scale.set(1,1,1)
  cloth.emissive.set(0)
 }
 return {root,body,coat,pairs,head,shade,scarf,cloth,zones,sample,reset,pose(dt,speed,dir,hit,t,injury=null){

  step+=dt*speed*2.66
  const v=Math.min(1,speed*.23),wave=Math.sin(step)
  body.position.y=.904+v*(.009-.041*Math.cos(step*2))+.006*Math.sin(4*t)
  if(speed>.04)body.rotation.y+=Math.atan2(Math.sin(dir-body.rotation.y),Math.cos(dir-body.rotation.y))*(1-Math.exp(-dt*14))
  coat.rotation.set(-.07-.26*v-hit*.43,wave*v*.121,.042*v*wave+hit*.081)
  scarf.rotation.set(-1.53-v*.61+.18*Math.sin(15*t),.2,-.55+.14*Math.sin(17*t))
  for(const {upper,elbow,leg,knee,foot,i} of pairs){
   const limp=injury?.limp>0&&injury.leg===i,weak=injury?.weak>0&&injury.arm===i
   const phase=wave*i
   upper.rotation.set((-.39-.77*phase)*v,0,i*.18)
   elbow.rotation.x=.26+v*(.92+.16*phase)
   leg.rotation.x=v*(.23+.748*phase)
   knee.rotation.x=-.037-v*(.19+Math.max(0,Math.cos(step)*i)*1.08)
   if(limp){leg.rotation.x*=.54;knee.rotation.x-=.28;body.position.y-=.052*Math.max(0,-phase)}
   if(weak){upper.rotation.x*=.35;elbow.rotation.x=1.44}
   foot.rotation.x=-(leg.rotation.x+knee.rotation.x)*.52
  }
  cloth.emissive.setRGB(hit*.38,hit*.16,hit*.04)
 }}
}
