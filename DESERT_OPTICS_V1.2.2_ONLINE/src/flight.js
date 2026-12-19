import { MeshBVH, acceleratedRaycast } from 'three-mesh-bvh'
import * as T from 'three'
import {cam,world,vec,surfaces} from './scene'

// Coordinates, dimensions and the arcade animation clock are all in game units.
// The lens only projects the scene. It never updates a projectile's transform.
const center=new T.Vector2(),aim=vec()
const ray=new T.Raycaster(),hits=[],terrain=[],plates=[],rounds=[]
ray.layers.enableAll()
ray.firstHitOnly=true
const MAX=535
function first(list,origin,axis,near,far){
 ray.set(origin,axis);ray.near=near;ray.far=far
 hits.length=0
 ray.intersectObjects(list,false,hits)
 for(const h of hits)if(h.object.visible&&!h.object.userData.target?.off)return h
}
// A depth-tested air wake in world space. Sample only the opaque environment.
const backdrop={value:null}
export function wakeBackground(texture){backdrop.value=texture}
function wakeMesh(geometry){
 const mesh=new T.Mesh(geometry,new T.ShaderMaterial({
  uniforms:{background:backdrop,elapsed:{value:0},distanceNow:{value:0}},
  transparent:true,depthTest:true,depthWrite:false,
  vertexShader:`
   uniform float elapsed,distanceNow;
   varying vec2 refraction;
   varying float density,ember;
   void main(){
    float z=position.z*distanceNow;
    float birth=(sqrt(42025.+1624.*z)-205.)/812.;
    float age=max(0.,elapsed-birth);
    float fade=1.-smoothstep(.004,.095,age);
    float drift=min(1.,age*11.);
    float radius=.019+.046*drift;
    vec2 eddy=vec2(sin(z*2.7+age*21.),cos(z*1.94-age*24.));
    vec2 point=position.xy*radius+eddy*.019*drift;
    vec4 eye=modelViewMatrix*vec4(point,z,1.);
    vec3 n=normalize(normalMatrix*normal);
    refraction=n.xy*(.92+.28*eddy);
    ember=(1.-smoothstep(.0,.016,age))*smoothstep(.0,.0007,age);
    density=fade*smoothstep(.0,.0028,age)*smoothstep(3.,8.,z);
    density*=.52+.48*max(0.,dot(n,normalize(-eye.xyz)));
    gl_Position=projectionMatrix*eye;
   }`,
  fragmentShader:`
   uniform sampler2D background;
   varying vec2 refraction;
   varying float density,ember;
   void main(){
    vec2 px=1./vec2(textureSize(background,0));
    vec2 uv=(gl_FragCoord.xy+refraction*2.27*density)*px;
    vec3 c=texture2D(background,uv).rgb;
    c+=vec3(.16,.126,.071)*density+ember*vec3(.31,.192,.044);
    gl_FragColor=vec4(c,density*.53);
   }`
 }))
 mesh.name='AirWake';mesh.visible=false;mesh.frustumCulled=false;mesh.renderOrder=-1
 world.add(mesh);return mesh
}
export function initRounds(){
 for(const o of surfaces){
  if(o.userData.target||o.userData.fragile)plates.push(o)
  else {
   terrain.push(o)
   const g=o.geometry
   if((g.index||g.attributes.position).count>600){
    if(!g.boundsTree)g.boundsTree=new MeshBVH(g,{indirect:true})
    o.raycast=acceleratedRaycast
   }else if(!g.boundingBox)g.computeBoundingBox()
  }
 }
 // One ellipsoid. The short axis is visible even when viewed from directly behind.
 const shape=new T.SphereGeometry(1,32,20).scale(.061,.021,.49)
 const pale=new T.ShaderMaterial({
  vertexShader:`
   varying vec3 n;
   varying vec3 eye;
   void main(){
    vec4 v=modelViewMatrix*vec4(position,1.);
    n=normalMatrix*normal;
    eye=-v.xyz;
    gl_Position=projectionMatrix*v;
   }`,
  fragmentShader:`
   varying vec3 n;
   varying vec3 eye;
   void main(){
    float f=max(0.,dot(normalize(n),normalize(eye)));
    vec3 gold=mix(vec3(.93,.60,.12),vec3(1.36,.99,.37),smoothstep(.0,.9,f));
    gl_FragColor=vec4(gold,1.);
   }`
 })
 const tube=new T.CylinderGeometry(1,1,1,10,268,true).translate(0,.5,0).rotateX(Math.PI*.5)
 for(let i=0;i<4;i++){
  const node=new T.Mesh(shape,pale)
  node.name='ArcadeRound';node.visible=false;world.add(node)
  rounds.push({node,wake:wakeMesh(tube),start:vec(),direction:vec(),distance:0,age:0,limit:0,stop:null})
 }
}
export function clearRounds(){for(const r of rounds){r.node.visible=r.wake.visible=false;r.stop=null}}
export function flying(){return rounds.some(r=>r.node.visible)}
const origin=vec(.115,5.715,-24.95),axis=vec()
export function seen(point){
 axis.subVectors(point,origin)
 const d=axis.length()
 return !first(surfaces,origin,axis.normalize(),0,d)
}
let runner=null
export function track(o){runner=o}
const p0=vec(),p1=vec(),delta=vec(),span=vec()
// Solve relative movement against each joint between animation samples.
// Parameterize both paths over the same frame even when a wall ends the shot early.
function crossing(r,next,freeEnd){
 r.zone=null
 if(!runner?.active||!runner.zones)return Infinity
 const length=freeEnd-r.distance
 if(length<=0||r.node.position.distanceTo(runner.pos)>length+4)return Infinity
 span.copy(r.direction).multiplyScalar(length)
 let best=(next-r.distance)/length
 for(const z of runner.zones){
  p0.subVectors(r.node.position,z.last)
  p1.subVectors(z.now,z.last)
  delta.subVectors(span,p1)
  const a=delta.lengthSq(),b=p0.dot(delta),c=p0.lengthSq()-z.r*z.r
  if(c>0&&(a<1e-12||b>=0))continue
  const disc=b*b-a*c
  if(disc<0)continue
  const t=c<=0?0:c/(-b+Math.sqrt(disc))
  if(t>=0&&t<=best){best=t;r.zone=z}
 }
 return r.zone?r.distance+length*best:Infinity
}
let sent=null
export function flightPath(){return sent}
export function replay(start,dir){
 const r=rounds.find(o=>!o.node.visible)
 if(!r)return
 r.age=r.distance=0;r.limit=MAX;r.stop=null;r.passed=false;r.replay=true
 r.start.fromArray(start);r.direction.fromArray(dir).normalize()
 r.node.position.copy(r.start);r.node.lookAt(aim.copy(r.start).add(r.direction))
 r.wake.position.copy(r.start);r.wake.quaternion.copy(r.node.quaternion);r.wake.visible=false
 r.node.scale.setScalar(runner?.runner?1.32:1)
 r.node.visible=true
}
export function endReplay(){
 for(const r of rounds)if(r.replay)r.node.visible=false
}
export function launch(point=null){
 const r=rounds.find(r=>!r.node.visible)
 if(!r)return false
 cam.updateMatrixWorld()
 for(const m of plates)m.updateWorldMatrix(true,false)
 // Sight picks a world point once. The path starts below the lens, at a fixed socket.
 let sight
 if(point){aim.copy(point);r.start.copy(origin)}else{
 ray.setFromCamera(center,cam)
 sight=first(surfaces,ray.ray.origin,ray.ray.direction,0,MAX)
 if(sight)aim.copy(sight.point)
 else ray.ray.at(MAX,aim)
 // Resolve parallax once when the visible character is in the lens.
 if(runner?.active&&runner.zones){
  let closest=sight?.distance??MAX
  for(const z of runner.zones){
   p0.subVectors(z.now,ray.ray.origin)
   const depth=p0.dot(ray.ray.direction)
   if(depth<=0||depth>=closest||p0.lengthSq()-depth*depth>z.r*z.r)continue
   closest=depth
   ray.ray.at(depth,aim);sight=null
  }
 }
 r.start.set(.115,-.465,-.84).applyMatrix4(cam.matrixWorld)
 }
 r.direction.subVectors(aim,r.start).normalize()
 // Static level geometry only needs a single query. A closer obstacle takes priority.
 let stop=first(terrain,r.start,r.direction,0,MAX)
 // Adjacent triangles can both reject an edge hit at floating-point precision.
 // If the same static surface was picked by the lens, keep that exact endpoint.
 if(sight&&!sight.object.userData.fragile&&!sight.object.userData.target){
  const endpoint=aim.distanceTo(r.start)
  if(!stop||endpoint+1e-5<stop.distance)stop={...sight,distance:endpoint}
 }
 if(!stop&&r.direction.y<0){
  p0.copy(r.start);p0.x+=.00001
  stop=first(terrain,p0,r.direction,0,MAX)
 }
 r.limit=stop?.distance??MAX;r.stop=stop
 r.age=r.distance=0;r.passed=false
 r.node.position.copy(r.start)
 r.node.lookAt(aim)
 r.wake.position.copy(r.start);r.wake.quaternion.copy(r.node.quaternion);r.wake.visible=false
 r.node.scale.setScalar(runner?.runner?1.32:1)
 r.node.visible=true;r.replay=false
 sent=[r.start.toArray(),r.direction.toArray()]
 return true
}
const nearPoint=vec(),ear=vec()
function passSound(r,end,play){
 if(!play||!runner?.runner||r.passed)return
 ear.copy(runner.pos);ear.y+=1.46
 const along=nearPoint.subVectors(ear,r.start).dot(r.direction)
 if(along<r.distance-1||along>end+2.9)return
 nearPoint.copy(r.start).addScaledVector(r.direction,Math.min(end,along))
 const d=nearPoint.distanceTo(ear)
 if(d>5.6)return
 r.passed=true
 play(nearPoint,d)
}
export function advance(dt,impact,play){
 for(const r of rounds){
  const u=r.wake.material.uniforms
  if(!r.node.visible){
   if(r.wake.visible){
    u.elapsed.value+=dt
    if(u.elapsed.value>r.age+.1)r.wake.visible=false
   }
   continue
  }
  r.age+=dt
  // Absolute-time ease in, then pass through the range. No frame-based lerp.
  const freeEnd=r.age*(205+406*r.age),next=Math.min(r.limit,freeEnd)
  // Test the whole traversed segment, including when a frame spans an entire plate.
  const hit=r.replay?null:first(plates,r.start,r.direction,r.distance,next)
  const touch=r.replay?Infinity:crossing(r,next,freeEnd)
  const traveled=Math.min(next,hit?.distance??Infinity,touch)
  u.distanceNow.value=traveled
  u.elapsed.value=r.age
  r.wake.visible=traveled>3
  passSound(r,traveled,play)
  if(touch<=next&&touch<Math.min(r.limit,hit?.distance??Infinity)){
   r.distance=touch;r.node.position.copy(r.start).addScaledVector(r.direction,touch)
   r.node.visible=false;r.stop=null
   impact(null,'runner',r.node.position,r.zone,r.direction)
   continue
  }
  r.distance=hit?.distance??next
  r.node.position.copy(r.start).addScaledVector(r.direction,r.distance)
  if(hit||next>=r.limit){
   r.node.visible=false
   if(r.replay)continue
   const contact=hit||r.stop, data=contact?.object.userData
   impact(data?.target,data?.target?'target':data?.type,r.node.position,contact,r.direction)
   r.stop=null
  }
 }
}
