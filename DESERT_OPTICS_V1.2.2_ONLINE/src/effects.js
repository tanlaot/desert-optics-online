import {preload,playSample,connectMix,cancelVoices} from "./mixengine"
import {buildProps,restore,smash,settle} from "./breakage"
import {wakeBackground,initRounds,clearRounds,launch,advance,flying} from './flight'
export {launch as fire,flying}
import {ImprovedNoise} from 'three/examples/jsm/math/ImprovedNoise.js'
import * as T from 'three'
import {world,cam,renderer,vec,surfaces} from './scene'
let fixed,active,copy,post,ortho,dirty=true,Q=1,smallA,smallB,extract,blurX,blurY
const flashSpot=vec(),flashView=vec()
let flashLife=0,flashScale=1,flashGain=1,flashFall=4
export function invalidate(){dirty=true}
function pass(u,f,z=false){
 const obj=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:z,depthWrite:z,depthFunc:T.AlwaysDepth,uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D base;'+f}))
 obj.frustumCulled=false;return obj
}
export function resize(q){
 Q=q
 let w=innerWidth,h=innerHeight,v=Math.min([.76,1,1.42,1.8][q],devicePixelRatio,Math.sqrt([740000,1570000,2790000,4180000][q]/(w*h)))
 w=Math.max(2,Math.round(w*v));h=Math.max(2,Math.round(h*v))
 if(!fixed){
 const type=renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType
 fixed=new T.WebGLRenderTarget(w,h,{depthTexture:new T.DepthTexture(w,h)})
 active=new T.WebGLRenderTarget(w,h,{type})
 smallA=new T.WebGLRenderTarget(32,32,{type,depthBuffer:false});smallB=smallA.clone()
 ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 copy=pass({base:{value:fixed.texture},dep:{value:fixed.depthTexture},power:{value:0},spot:{value:flashView},radius:{value:1},inv:{value:cam.projectionMatrixInverse}},`
 uniform sampler2D dep;uniform vec3 spot;uniform mat4 inv;uniform float power,radius;
 void main(){
 vec3 c=texture2D(base,v).rgb;float d=texture2D(dep,v).r;
 if(power>0.){
 vec4 p=inv*vec4(v*2.-1.,d*2.-1.,1.);vec3 diff=(p.xyz/p.w-spot)/radius;
 c+=(c+.25)*vec3(1.,.39,.074)*power/(1.+dot(diff,diff)*2.);
 }
 gl_FragColor=vec4(c,1.);gl_FragDepth=d;}`,true)
 extract=pass({base:{value:active.texture},px:{value:new T.Vector2()}},`
 uniform vec2 px;
 void main(){
 vec2 a=vec2(px.x,-px.y);
 vec3 c=.25*(texture2D(base,v+px).rgb+texture2D(base,v-px).rgb+texture2D(base,v+a).rgb+texture2D(base,v-a).rgb);
 gl_FragColor=vec4(c*smoothstep(.68,1.38,max(c.r,max(c.g,c.b))),1.);}`)
 let blur=`uniform vec2 dir;
 void main(){
 vec3 c=texture2D(base,v).rgb*.227;
 c+=(texture2D(base,v+dir*1.385).rgb+texture2D(base,v-dir*1.385).rgb)*.316;
 c+=(texture2D(base,v+dir*3.231).rgb+texture2D(base,v-dir*3.231).rgb)*.0705;
 gl_FragColor=vec4(c,1.);}`
 blurX=pass({base:{value:smallA.texture},dir:{value:new T.Vector2()}},blur)
 blurY=pass({base:{value:smallB.texture},dir:{value:new T.Vector2()}},blur)
 post=pass({kick:{value:vec()},base:{value:active.texture},bloom:{value:smallA.texture},amount:{value:0},dim:{value:new T.Vector2()},game:{value:0},tm:{value:0},blur:{value:0},heat:{value:0}},`
 uniform vec3 kick;uniform vec2 dim;uniform float game,tm,blur,heat,amount;
 uniform sampler2D bloom;
 void main(){
 vec2 uv=v;vec2 px=1./dim;
 float d=length((uv-.5)*dim/min(dim.x,dim.y))*2.;
 uv.x+=heat*.00023*sin(uv.y*326.+sin(uv.x*39.+tm*2.8)*4.+tm*5.)*exp(-abs(uv.y-.46)*14.);
 vec3 c=texture2D(base,uv).rgb;
 float edge=game*blur*smoothstep(.73,1.,d);
 float flinch=game*blur*min(1.,kick.x);
 if(amount>0.||edge>.01||flinch>.01){
 vec2 off=px*(1.14+edge*4.+flinch*min(dim.x,dim.y)*.005);
 vec3 around=(texture2D(base,uv+off).rgb+texture2D(base,uv-off).rgb+texture2D(base,uv+vec2(-off.x,off.y)).rgb+texture2D(base,uv+vec2(off.x,-off.y)).rgb)*.25;
 c=mix(c,around,min(.83,.127+edge*.71+flinch*.63))+texture2D(bloom,uv).rgb*amount;
 }
 c=min(c,vec3(.77))+max(c-.77,vec3(0.))/(1.+max(c-.77,vec3(0.))*2.68);
 c=smoothstep(vec3(-.104),vec3(1.05),sqrt(max(vec3(0.),c)));
 float grey=dot(c,vec3(.27,.64,.09));
 c=mix(vec3(grey),c,.66);
 c=c*vec3(1.024,1.018,1.012)+vec3(.014,.026,.036)*(1.-grey);
 c*=.94;
 if(kick.x>.0){
  vec2 lens=(v-.5)*dim*2./min(dim.x,dim.y);
  float shade=smoothstep(.68,1.02,length(lens+kick.yz*.61));
  c*=1.-min(.93,kick.x*1.58)*shade;
 }
 c*=1.-dot(v-.5,v-.5)*.56;
 c+=(fract(sin(dot(v*dim,vec2(23.34,4.732)))*42943.)-.5)*.036;
 gl_FragColor=vec4(c,1.);
 }`)
 }
 fixed.setSize(w,h);active.setSize(w,h);wakeBackground(fixed.texture)
 const f=[20,5,4,3][q],sw=Math.ceil(w/f),sh=Math.ceil(h/f)
 smallA.setSize(sw,sh);smallB.setSize(sw,sh)
 extract.material.uniforms.px.value.set(1.23/w,1.23/h)
 blurX.material.uniforms.dir.value.set(1.44/sw,0);blurY.material.uniforms.dir.value.set(0,1.44/sh)
 post.material.uniforms.dim.value.set(w,h)
 renderer.setSize(w,h,false);dirty=true
}
export function render(t,game,blur,heat,k=0,sx=0,sy=0){
 if(dirty){
 renderer.autoClear=true;renderer.setRenderTarget(fixed)
 cam.layers.set(1);renderer.render(world,cam);dirty=false
 }
 cam.layers.set(0)
 flashView.copy(flashSpot).applyMatrix4(cam.matrixWorldInverse)
 copy.material.uniforms.power.value=flashLife*flashLife*flashGain
 copy.material.uniforms.radius.value=2.3*flashScale
 renderer.setRenderTarget(active);renderer.autoClear=true;renderer.render(copy,ortho)
 renderer.autoClear=false;renderer.render(world,cam)
 let u=post.material.uniforms
 u.kick.value.set(k,sx,sy)
 u.amount.value=Q?.58:0
 renderer.autoClear=true
 if(Q){
 renderer.setRenderTarget(smallA);renderer.render(extract,ortho)
 renderer.setRenderTarget(smallB);renderer.render(blurX,ortho)
 renderer.setRenderTarget(smallA);renderer.render(blurY,ortho)
 }
 u.game.value=+game;u.tm.value=t;u.blur.value=+blur;u.heat.value=heat&&Q?1:0
 renderer.setRenderTarget(null);renderer.render(post,ortho)
}
let pool=[],zero=vec(0,1,0),index=0
const scratch=new T.Object3D(),temp=vec(),tint=new T.Color()
let smoke,sparks,chips,impactLight
// Volumetric dust. Adapted from the MIT Three.js webgl_volume_cloud example.
const volumes=[],plumeBox=new T.BoxGeometry(1,1,1)
let volIndex=0
function initPlumes(){
 const dim=48,field=new Uint8Array(dim**3),n=new ImprovedNoise()
 let i=0
 for(let z=0;z<dim;z++)for(let y=0;y<dim;y++)for(let x=0;x<dim;x++){
 const a=n.noise(x*.089,y*.077,z*.092)+.54*n.noise(x*.18,y*.21,z*.18)+.21*n.noise(x*.43,y*.4,z*.41)
 field[i++]=Math.min(255,Math.max(0,126+147*a))
 }
 const map=new T.Data3DTexture(field,dim,dim,dim)
 map.format=T.RedFormat;map.minFilter=map.magFilter=T.LinearFilter
 map.wrapR=map.wrapT=map.wrapS=T.MirroredRepeatWrapping;map.unpackAlignment=1;map.needsUpdate=true
 for(let i=0;i<6;i++){
 let uniforms={field:{value:map},progress:{value:0},tone:{value:new T.Color()},steps:{value:12},offset:{value:vec()}}
 let volume=new T.Mesh(plumeBox,new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
 vertexShader:`
 varying vec3 origin,ray;
 void main(){
 origin=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
 ray=position-origin;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`
 precision highp sampler3D;
 uniform sampler3D field;uniform float progress,steps;uniform vec3 tone,offset;varying vec3 origin,ray;
 void main(){
 vec3 rd=normalize(ray);
 vec3 lo=(-.5-origin)/rd,hi=(.5-origin)/rd;
 vec3 mn=min(lo,hi),mx=max(lo,hi);
 float a=max(max(mn.x,mn.y),mn.z),b=min(min(mx.x,mx.y),mx.z);
 if(b<=a)discard;
 float jump=(b-a)/steps;
 float d=a+jump*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
 vec4 sum=vec4(0.);
 for(int j=0;j<24;j++){
 if(float(j)>=steps||sum.a>.95)break;
 vec3 p=origin+rd*d;
 vec3 q=p+offset-vec3(progress*.06,progress*.29,progress*.02);
 float f=texture(field,q).r;
 float volume=length(vec3(p.x-.043*sin(9.*p.y+progress*6.),p.y*.85,p.z)*vec3(1.18-p.y*.42,1.,1.19));
 float density=smoothstep(.01,.24,.362-volume+(f-.49)*.54)*smoothstep(.5,.37,abs(p.y));
 if(density>.002){
 float rim=texture(field,q+vec3(.028,.039,-.011)).r;
 float opacity=1.-exp(-density*jump*6.5);
 vec3 light=tone*clamp(.72+p.y+1.42*(f-rim),.18,1.7);
 sum.rgb+=(1.-sum.a)*opacity*light;sum.a+=(1.-sum.a)*opacity;
 }
 d+=jump;
 }
 gl_FragColor=vec4(sum.rgb/max(.001,sum.a),sum.a*min(1.,progress*17.)*(1.-smoothstep(.18,1.,progress))*.87);
 }`.replace('smoothstep(.5,.37,abs(p.y))','(1.-smoothstep(.37,.5,abs(p.y)))')}))
 volume.visible=false;world.add(volume);volumes.push({volume,uniforms,t:0,pos:vec()})
 }
}
function launchPlume(at,size,k){
 if(Q===0||k!=="drum")return
 let a=volumes[volIndex++%volumes.length],u=a.uniforms
 a.pos.copy(at);a.t=.001;a.s=size*.62;a.sand=k==='sand'
 a.hot=k==='drum';a.life=a.hot?1.26:a.sand?1.36:.94
 u.offset.value.set(Math.random(),Math.random(),Math.random())
 u.tone.value.set(fx[k].tone)
 u.steps.value=[0,10,16,22][Q]
}
function updatePlumes(dt){
 for(let a of volumes){
 if(!a.t)continue
 a.t+=dt
 if(a.t>a.life){a.t=0;a.volume.visible=false;continue}
 let p=a.t/a.life,sz=a.s,s=sz*(.08+Math.sqrt(p))
 if(a.hot){
  let f=Math.max(0,1-p*4.9)**2
  a.uniforms.tone.value.setRGB(.073+12*f,.054+2.86*f*f,.046+.29*f*f*f)
 }
 a.volume.visible=Q!==0;a.uniforms.progress.value=p
 a.volume.position.copy(a.pos)
 a.volume.position.x+=p*p*sz*2.2;a.volume.position.z+=.34*sz
 a.volume.position.y+=sz*(a.hot?3.9:a.sand?3.4:1.98)*Math.pow(p,.64)
 a.volume.scale.set(s*(2.4+2.46*p),s*(a.sand?6.5:3.8),s*3.1)
 }
}

function inst(geo,m,max){
 let a=new T.InstancedMesh(geo,m,max);a.instanceMatrix.setUsage(T.DynamicDrawUsage)
 a.frustumCulled=false;a.count=0;a.setColorAt(0,tint);world.add(a);return a
}
export async function initFX(){
 const decoded=preload()
 const loader=new T.TextureLoader()
 const [puff,fine,fluff]=await Promise.all(['smoke_05','smoke_03','smoke_08'].map(name=>loader.loadAsync('./a/'+name+'.png')))
 await decoded
 initPlumes()
 buildProps();initRounds()
 impactLight=new T.PointLight(0xffa455,0,9,1.8);world.add(impactLight)
  sparks=inst(new T.SphereGeometry(1,8,6),new T.ShaderMaterial({
   transparent:true,blending:T.AdditiveBlending,depthWrite:false,
   vertexShader:`varying vec3 tint;varying float ramp;void main(){
    tint=instanceColor;ramp=.5+.5*position.y;
    vec3 p=position;p.xz*=.53+ramp*.64;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
   }`,
   fragmentShader:`varying vec3 tint;varying float ramp;void main(){
    vec3 c=tint*mix(vec3(.93,.26,.08),vec3(1.),ramp);
    gl_FragColor=vec4(c+pow(ramp,6.)*tint.r*.54,smoothstep(.01,.89,ramp));
   }`
  }),768)
 chips=inst(new T.DodecahedronGeometry(1,0),new T.MeshLambertMaterial(),768)
 smoke=inst(new T.PlaneGeometry(1,1),new T.ShaderMaterial({uniforms:{puffs:{value:puff},fine:{value:fine},fluff:{value:fluff}},transparent:true,depthWrite:false,
 vertexShader:`attribute float opacityFX;varying float alphaFX;varying vec2 tuv;varying vec3 col;varying float kind;
 void main(){alphaFX=opacityFX;tuv=uv;kind=mod(float(gl_InstanceID),3.);col=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
 fragmentShader:`varying float alphaFX;varying vec2 tuv;varying vec3 col;varying float kind;uniform sampler2D puffs,fine,fluff;void main(){
 vec4 c=kind<.5?texture2D(puffs,tuv):kind<1.5?texture2D(fine,tuv):texture2D(fluff,tuv);
 float density=pow(c.r*c.a,.79)*alphaFX;
 vec3 v=col*(.42+.68*tuv.y+.45*density);
 gl_FragColor=vec4(v,min(.57,density*.84));}`}),768)
 smoke.geometry.setAttribute('opacityFX',new T.InstancedBufferAttribute(new Float32Array(768),1))
 smoke.renderOrder=1;sparks.renderOrder=2
 for(let i=0;i<768;i++)pool.push({p:vec(),v:vec(),axis:vec(),c:new T.Color(),t:0})
}
export function clearFX(){
 cancelVoices();impactLight.intensity=0
 flashLife=0
 clearRounds();restore();invalidate()
 for(let p of pool)p.t=0
 for(let r of volumes){r.t=0;r.volume.visible=false}
 sparks.count=chips.count=smoke.count=0
}
const types={
 wood:[0xd49359,0x91532b,0xf1bf80],drum:[0xffd641,0xff4104,0x702611],rock:[0xab6744,0xcd8253,0xe7bf84],
 sand:[0xffc778,0xb16d39,0xfedca4],wall:[0xb9aaa1,0x8d7864,0xffdc9e],
 metal:[0xffd253,0xff832b,0xdfb379],glass:[0xc9ffff,0x78caff,0xfffaff],target:[0xffd779,0xff8617,0xfff6b7]}
const fx={
 sand:  {size:1.21,tone:0xc88343,dust:.125,sparks:0,gain:.43},
 wall:  {size:.83,tone:0x9e856e,dust:.107,sparks:2,gain:.94},
 rock:  {size:.91,tone:0xaf6340,dust:.115,sparks:1,gain:.52},
 wood:  {size:.93,tone:0xa15b27,dust:.1,sparks:0,gain:.66},
 metal: {size:.69,tone:0x655447,dust:.085,sparks:8,gain:2.64},
 target:{size:.76,tone:0xb6b4b1,dust:.10,sparks:8,gain:2.2},
 glass: {size:.52,tone:0xbadcfa,dust:0,sparks:6,gain:.27},
 drum:  {size:1.72,tone:0x403332,dust:.14,sparks:7,gain:6.8}
}
const normal=vec(),tangent=vec(),across=vec(),colors=new T.Color(),dustColor=new T.Color(),transform=new T.Matrix3()
function burst(at,k,hit,travel){
 if(!fx[k])return
 const ground=k==='sand'||k==='rock'||k==='wall'
 const grains=k==='sand'
 const material=hit?.object.geometry.attributes.color
 const face=hit?.face
 normal.set(0,1,0)
 if(face&&travel){
  normal.copy(face.normal).applyNormalMatrix(transform.getNormalMatrix(hit.object.matrixWorld))
  if(normal.dot(travel)>0)normal.negate()
 }
 dustColor.set(fx[k].tone)
 if(face&&material&&ground&&face.a<material.count){
  colors.fromBufferAttribute(material,face.a)
  dustColor.lerp(colors,.38)
 }
 if(travel)tangent.copy(travel).addScaledVector(normal,-travel.dot(normal))
 else tangent.set(0,0,0)
 const oblique=tangent.length()
 if(oblique<.001)tangent.set(0,Math.abs(normal.y)>.9?0:1,Math.abs(normal.y)>.9?1:0).cross(normal)
 tangent.normalize();across.crossVectors(normal,tangent).normalize()

 let c=types[k],energy=k==='metal'||k==='target',glass=k==='glass',sand=k==='sand'
 let spec=fx[k],sz=spec.size,hot=k==='drum'
 launchPlume(at,sz,k)
 impactLight.position.copy(at);impactLight.position.z+=.44
 impactLight.position.y+=hot?.36:.14;impactLight.color.set(glass?0xb9f3ff:hot?0xff7827:0xffc075)
 flashSpot.copy(at);flashScale=hot?sz*.91:sz;flashLife=1;flashGain=spec.gain;flashFall=hot?2.54:5.1
 let count=ground?(grains?[91,153,207,260]:[74,132,185,227])[Q]:hot?[71,106,143,176][Q]:[31,54,74,93][Q]
 for(let i=0;i<count;i++){
 let p=pool[index++%pool.length],dust=i<count*spec.dust
 let bright=!dust&&i%10<spec.sparks
 p.kind=dust?0:bright?1:2
 p.p.copy(at).addScaledVector(normal,.032+Math.random()*.04)
 const f=Math.random(),a=Math.random()*Math.PI*2
 const scatter=.28+f*.64
 const kick=i%5<2?-1:1
 // Split spray along the two signs of the projected travel. Keep all pieces above the surface.
 const strafe=kick*(.35+Math.random()*.87)*oblique
 const speed=(.38+Math.random()*.87)*(dust?2.68:energy?8.25:grains?5.95:5.3)
 p.v.copy(normal).multiplyScalar(.31+Math.random()*.78)
 p.v.addScaledVector(tangent,Math.cos(a)*scatter+strafe).addScaledVector(across,Math.sin(a)*scatter)
 p.v.multiplyScalar(speed)
 if(!dust&&normal.y<.68)p.v.y+=1.6
 if(hot&&dust)p.v.y+=2.52
 p.hot=hot;p.glass=glass;p.wood=k==='wood';p.grain=grains;p.ground=ground
 p.base=at.y;p.bounce=ground&&normal.y>.65&&!dust&&!bright
 p.t=p.life=dust?(hot?.76:.29)+Math.random()*(hot?.44:.39):(glass?.14:.32)+Math.random()*(glass?.32:.57)
 p.sz=sz;p.rnd=Math.random()
 if(dust)p.c.copy(dustColor).multiplyScalar(.69+Math.random()*.51)
 else p.c.set(bright?(glass?c[i%3]:[0xff8721,0xffc348,0xffe38c][i%3]):c[i%3])
 if(bright)p.c.multiplyScalar(3.15)
 }
}
export function sharedImpact(index,cell,normal,point,dir){
 const object=surfaces[index]
 if(!object||!object.visible)return
 const k=object.userData.type,hit={object,cell,face:{normal:vec().fromArray(normal),a:0}}
 burst(point,k,hit,dir)
 if(smash(hit,point))invalidate()
 tone(k,point)
}
export function stepFX(dt,score){
 flashLife=Math.max(0,flashLife-dt*flashFall)
 advance(dt,(o,k,point,hit,dir)=>{
  if(k==='runner'){
   flashLife=0
   score(null,k,point,hit,dir);return
  }
  if(k)burst(point,k,hit,dir)
  if(smash(hit,point))invalidate()
  if(o)o.off=2.23
  score(o,k,point,hit,dir)
 },(pos,d)=>tone("whiz",pos,d))
 impactLight.intensity=flashGain*flashLife**2*(flashGain>5?5.5:1.65)
 settle(dt);updatePlumes(dt)
 sparks.count=chips.count=smoke.count=0
 for(let p of pool){
 if(!p.t)continue
 p.t=Math.max(0,p.t-dt);let v=p.t/p.life,s=p.sz
 let m=p.kind===0?smoke:p.kind===1?sparks:chips
 p.p.addScaledVector(p.v,dt);scratch.position.copy(p.p);tint.copy(p.c)
 if(m===smoke){
 scratch.quaternion.copy(cam.quaternion);scratch.rotateZ(p.rnd*6.28+v*.32)
 let r=s*(.13+(.57+p.rnd*.57)*Math.sqrt(1-v))
 smoke.geometry.attributes.opacityFX.setX(m.count,Math.min(1,v*1.85)*(.34+.54*p.rnd))
 scratch.scale.set(r*1.32,r*(.7+p.rnd*.42),1)
 p.v.multiplyScalar(Math.exp(-4.7*dt));p.v.x+=s*dt*1.47
 tint.multiplyScalar(.64+v*.21)
 if(p.hot){
  const f=Math.max(0,1-(1-v)*(3.25+p.rnd*3.61))
  tint.setRGB(.048+f*6.2,.032+f*f*1.62,.022+.151*f*f*f)
 }
 }else{
 p.v.y-=(p.ground?20:s*12)*dt
 if(p.bounce&&p.p.y<p.base&&p.v.y<0){
  p.p.y=p.base+.024;p.v.y*=-.31;p.v.x*=.58;p.v.z*=.58
  p.t=Math.min(p.t,.21);p.bounce=false
 }
 if(m===sparks){
 scratch.quaternion.setFromUnitVectors(zero,temp.copy(p.v).normalize())
 const w=(.014+p.rnd*.018)*s*v
 scratch.scale.set(w,(p.glass?.117:p.hot?.315:.425)*s*(v+.1)*(.42+.86*p.rnd),w)
 tint.multiplyScalar(v)
 }else{
 scratch.rotation.set(p.rnd*7,v*12,p.rnd+v*8)
 let r=(p.grain?.014+.049*p.rnd**2:p.ground?.029+.089*p.rnd**1.6:.026+.07*p.rnd)*s*Math.sqrt(v)
 scratch.scale.set(p.wood?r*2.68:r,r*(.54+.37*p.rnd),p.glass?r*.12:r*(p.ground?.61:.33))
 }
 }
 scratch.updateMatrix();m.setColorAt(m.count,tint);m.setMatrixAt(m.count++,scratch.matrix)
 }
 if(smoke.count)smoke.geometry.attributes.opacityFX.needsUpdate=true
 for(let m of [sparks,chips,smoke]){m.visible=!!m.count;if(m.count){m.instanceColor.needsUpdate=true;m.instanceMatrix.needsUpdate=true}}
}

let ac,master,filter,noise
export function sound(on,volume,storm=false){
 if(!ac){
 try{
 ac=new (window.AudioContext||window.webkitAudioContext)()
 master=ac.createGain();connectMix(ac,master)
 let n=ac.sampleRate*3;noise=ac.createBuffer(1,n,ac.sampleRate)
 let data=noise.getChannelData(0);for(let i=0;i<n;i++)data[i]=Math.random()*2-1
 let wind=ac.createBufferSource();wind.buffer=noise;wind.loop=true
 filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=570
 let mod=ac.createOscillator(),amp=ac.createGain();amp.gain.value=210;mod.frequency.value=.19;mod.connect(amp);amp.connect(filter.frequency);mod.start()
 let gain=ac.createGain();gain.gain.value=.18;wind.connect(filter);filter.connect(gain);gain.connect(master);wind.start()
 }catch{return}
 }
 if(!master)return
 if(on&&ac.state==='suspended')ac.resume().catch(()=>{})
 master.gain.setTargetAtTime(on?volume/100:0,ac.currentTime,.028);filter.frequency.setTargetAtTime(storm?1640:495,ac.currentTime,.1)
}
export function tone(kind,pos,d){
 if(master&&playSample(ac,master,kind,pos,d))return
 if(!master)return
 const profile={fire:[3740,97,.76,.59],ok:[1640,285,.54,.29],metal:[3150,560,.46,.29],
 drum:[2600,68,.88,1.21],wall:[1750,155,.63,.4],rock:[2420,190,.58,.47],sand:[915,218,.42,.54],
 wood:[3860,362,.66,.31],glass:[8800,2140,.38,.58]}[kind]
 if(profile){
 let [startFreq,tail,level,duration]=profile
 let a=ac.currentTime,low=ac.createBiquadFilter(),rumble=ac.createBufferSource(),env=ac.createGain()
 rumble.buffer=noise;low.type='lowpass';low.frequency.setValueAtTime(startFreq,a);low.frequency.exponentialRampToValueAtTime(tail,a+duration*.81)
 env.gain.setValueAtTime(.001,a);env.gain.exponentialRampToValueAtTime(level,a+.012);env.gain.exponentialRampToValueAtTime(.001,a+duration)
 rumble.connect(low);low.connect(env);env.connect(master);rumble.start(a);rumble.stop(a+duration+.01)
 rumble.onended=()=>{rumble.disconnect();low.disconnect();env.disconnect()}
 }
 let list={drum:[[116,33,.86,.7],[73,31,1.12,.56],[860,71,.39,.19],[288,42,.72,.22]],
 wood:[[427,131,.19,.38],[238,83,.23,.4],[337,98,.16,.29],[172,63,.25,.21]],
 rock:[[241,84,.31,.38],[733,187,.11,.15],[435,158,.12,.12]],fire:[[141,43,.42,.61],[247,64,.17,.19],[94,47,.52,.24]],metal:[[1190,876,.21,.13]],wall:[[159,73,.15,.19]],sand:[[84,49,.18,.14]],glass:[[2067,1729,.26,.12],[2754,2667,.33,.08],[3927,3134,.24,.091],[3157,2166,.32,.064],[1528,1344,.39,.061]],ok:[[153,41,.47,.47],[1229,1143,.32,.19],[799,737,.27,.14]],start:[[349,392,.12,.17],[523,587,.21,.2]],end:[[588,519,.23,.2],[441,352,.43,.24]],click:[[780,582,.078,.1]]}[kind]||[]
 list.forEach(([f,h,d,v],i)=>{
 let t=ac.currentTime+i*.059,o=ac.createOscillator(),g=ac.createGain()
 o.type=kind==='fire'?'triangle':'sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(h,t+d)
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.01);o.onended=()=>{o.disconnect();g.disconnect()}
 })
}
