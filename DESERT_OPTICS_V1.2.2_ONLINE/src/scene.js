import {makePanel} from './panels'
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js'
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {ImprovedNoise} from 'three/examples/jsm/math/ImprovedNoise.js'
const V=T.Vector3,C=T.Color, pi=Math.PI, sin=Math.sin,cos=Math.cos,clamp=T.MathUtils.clamp
// Scale the final mix, not the exponential density, for a 30% reduction at every depth.
const stormOpacity=.70
T.ShaderChunk.fog_fragment=T.ShaderChunk.fog_fragment.replace(
 'fogColor, fogFactor )', 'fogColor, fogFactor * '+stormOpacity.toFixed(2)+' )')
let seed=9735
const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296), R=(a,b)=>a+rnd()*(b-a),pick=a=>a[Math.floor(a.length*rnd())]
let per=new ImprovedNoise(),N=(x,z)=>per.noise(x,4.6,z)
export const world=new T.Scene(),cam=new T.PerspectiveCamera(39,1,.37,740),targets=[],surfaces=[],lamps=[]
cam.position.set(0,6.18,0);cam.rotation.order='YXZ'
export let renderer
const loader=new T.TextureLoader(), mats={},tex={},batches=new Map(), shadowMat=new Set()
let sun,hemi,bounce,banner,dust,wind,sky,night,skyU,ground,storm=false
export const presets=[
 ['Bình minh',0xffbea0,0x536680,0xa9a8b1,0xf3ac93,0x927e80,0xffc4a0,2.52,1.67,.15,.16],
 ['Giữa trưa',0xfff3da,0x4d6273,0xb2b7b2,0xffedd3,0x96948e,0xfff3da,3.27,2.05,.32,.75],
 ['Hoàng hôn',0xffb267,0x303944,0xc6a887,0xffb56d,0x8a7c73,0xffbd7c,2.53,1.19,.194,.135],
 ['Ban đêm',0xc0dcff,0x0d1532,0x516889,0xbad9ff,0x394e69,0x91c5ff,1.85,.78,.23,.203]
]
export const vec=(x,y,z)=>new V(x,y,z)
export function paint(w,h,fn){
 let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h)
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
export const soft=paint(128,128,g=>{
 let grad=g.createRadialGradient(64,64,0,64,64,64)
 ;[1,.68,.28,.08,0].forEach((v,i)=>grad.addColorStop(i/4,'rgba(255,255,255,'+v+')'))
 g.fillStyle=grad;g.fillRect(0,0,128,128)
})
function add(g,m,x,y,z,par=world){
 const o=new T.Mesh(g,m);o.position.set(x,y,z);par.add(o);return o
}
function staticMesh(g,mat,color,x,y,z,rx=0,ry=0,rz=0,ao=0){
 let p=g.attributes.position,u=g.attributes.uv,c=new C(color),a=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++)c.clone().multiplyScalar(1-ao*(1-u.getY(i))).toArray(a,i*3)
 g.setAttribute('color',new T.BufferAttribute(a,3))
 if(rx||ry||rz)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')))
 g.translate(x,y,z)
 const m=mats[mat]||mat
 if(!batches.has(m))batches.set(m,[])
 batches.get(m).push(g)
}
function batch(){
 for(const [m,gs] of batches){
 let group=gs.every(g=>g.index)||gs.every(g=>!g.index)?gs:gs.map(g=>g.index?g.toNonIndexed():g)
 let o=add(mergeGeometries(group),m,0,0,0)
 o.castShadow=o.receiveShadow=!shadowMat.has(m)
 if(m.userData.type){o.userData.type=m.userData.type;surfaces.push(o)}
 }
 batches.clear()
}
const dark=0x383330, steel=0x77685b, tan=0xc6ac92,red=0xb4482c
function box(x,y,z,w,h,d,c=tan,m='wall',ry=0,rx=0,rz=0){
 const g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv
 for(let i=0;i<24;i++){
 let k=i>>3,scale=m==='wall'?4:2
 uv.setXY(i,(uv.getX(i)*(k===0?d:w)/scale+x*.37),(uv.getY(i)*(k===1?d:h)/scale+z*.35))
 }
 staticMesh(g,m,c,x,y,z,rx,ry,rz)
}
const bar=(x,y,z,w,h,d,c=steel,ry=0,rx=0,rz=0)=>box(x,y,z,w,h,d,c,'iron',ry,rx,rz)
function rod(x,y,z,r,h,c=dark,rz=0,rx=0,r2=r,m='iron',segs=10){
 staticMesh(new T.CylinderGeometry(r,r2,h,segs),m,c,x,y,z,rx,0,rz,.24)
}
function plane(x,y,z,w,h,m,c=0xffffff,ry=0,rx=0,rz=0){staticMesh(new T.PlaneGeometry(w,h),m,c,x,y,z,rx,ry,rz)}
function shade(x,z,w,d,y=.021){plane(x,y,z,w,d,'ao',0x210e06,0,-pi/2)}
function label(x,y,z,w,h,fn){
 const t=paint(768,Math.round(768*h/w),fn)
 let m=new T.MeshLambertMaterial({map:t,vertexColors:true})
 m.userData.type='metal';plane(x,y,z,w,h,m)
}
function light(x,y,z,w=.13,c=0xffc070){
 box(x,y,z,w,.075,.085,c,'lit')
 let s=new T.Sprite(new T.SpriteMaterial({map:soft,color:c,blending:T.AdditiveBlending,depthWrite:false}))
 s.position.set(x,y,z+.08);s.scale.set(w*4,w*3,1);world.add(s);lamps.push(s)
}
let quality=1
export async function build(canvas,progress){
 renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'})
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
 await Promise.all(['sand','sandn','rock','rockn','wall','walln','iron','ironn','sandr','wallr','ironr','rockr','scrub','fence','cloud'].map(async a=>{
 const t=tex[a]=await loader.loadAsync('./a/'+a+(a=='fence'?'.png':a==='cloud'||a==='scrub'?'.webp':'.jpg'))
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
 if(['iron','wall','rock','sand','scrub','fence'].includes(a))t.colorSpace=T.SRGBColorSpace
 progress()
 }))
 for(let a of ['sand','rock','wall','iron']){
 let m=mats[a]=new T.MeshStandardMaterial({map:tex[a],roughnessMap:tex[a+'r'],normalMap:tex[a+'n'],vertexColors:true,roughness:1,metalness:a==='iron'?.26:0})
 m.normalScale.setScalar(({rock:.73,iron:.45,wall:.48,sand:.43})[a])
 m.color.setRGB(...({rock:[2.12,2.24,2.55],sand:[1.5,1.73,2.1],wall:[1.15,1.12,1.1],iron:[2.5,2.1,1.89]})[a])
 m.userData.type=({sand:'sand',rock:'rock',iron:'metal',wall:'wall'})[a]
 }
 tex.sky=await new RGBELoader().loadAsync('./a/sky.hdr');progress()
 mats.dish=mats.iron.clone();mats.dish.side=T.DoubleSide
 mats.glass=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.23,metalness:.25,emissive:0x1a2730})
 mats.glass.userData.type='glass'
 mats.ao=new T.MeshBasicMaterial({map:soft,transparent:true,opacity:.86,vertexColors:true,depthWrite:false})
 mats.lit=new T.MeshBasicMaterial({vertexColors:true})
 tex.fence.repeat.set(7,5)
 for(let a of ['fence','scrub'])mats[a]=new T.MeshLambertMaterial({map:tex[a],side:T.DoubleSide,vertexColors:true,alphaTest:.29})
 // Open wire mesh lets a round pass. The steel posts and rails still collide.
 shadowMat.add(mats.ao);shadowMat.add(mats.lit);shadowMat.add(mats.fence)
 world.fog=new T.FogExp2(0xe6ba97,.009)
 sun=new T.DirectionalLight(0xffffff,4)
 hemi=new T.HemisphereLight(0xffeeed,0xf2aa86,1.7);bounce=new T.DirectionalLight(0xffe2cb,1.0)
 bounce.position.set(-4,6,3);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-37,right:37,top:25,bottom:-25,near:1,far:145})
 sun.shadow.normalBias=.032;sun.shadow.bias=-.00013
 sun.target.position.set(0,0,-31);world.add(sun,hemi,bounce,sun.target)
 makeSky();land();batch();progress()
 tower();batch();progress()
 props();route();batch();air();progress()
 world.children.forEach(o=>{if(o.isLight)o.layers.enable(1)
 else if(o.isMesh&&o!==banner)o.layers.set(1)})
 cam.layers.set(1)
}
export function setQuality(q){
 quality=q
 let s=[1024,1536,2048,3072][q]
 if(s!=sun.shadow.mapSize.x){
 sun.shadow.mapSize.set(s,s);sun.shadow.map?.dispose();sun.shadow.map=null;renderer.shadowMap.needsUpdate=true
 }
}
function makeSky(){
 skyU={hdri:{value:tex.sky},cloud:{value:tex.cloud},time:{value:0},high:{value:new C()},horizon:{value:new C()},tint:{value:new C()},dir:{value:vec()},night:{value:0},storm:{value:0}}
 sky=add(new T.SphereGeometry(660,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:skyU,vertexShader:`
 varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec3 ray;
 uniform sampler2D cloud,hdri;
 uniform vec3 high,horizon,tint,dir;
 uniform float time,night,storm;
 float field(vec2 p){return texture2D(cloud,p).r*.78+texture2D(cloud,p*2.1).r*.22;}
 void main(){
 vec3 r=normalize(ray);float h=max(0.,r.y),d=distance(r,dir);
 vec2 pano=vec2(fract(.996-atan(r.z,r.x)*.1965),clamp(.536+h*.79,.56,.976));
 vec3 hdr=texture2D(hdri,pano).rgb;
 float gray=dot(hdr,vec3(.26,.65,.09));
 vec2 uv=r.xz/(h+.165)*.15+vec2(time*.00038,.2);
 float n=field(uv);
 float mask=smoothstep(.22,.97,gray*1.22+.86*(n-.5));
 vec3 cl=mix(high*.52,high*2.36+vec3(.068,.056,.035)*(1.-.85*night),mask);
 cl*=.51+.78*n;
 vec3 col=mix(horizon*.88,cl,smoothstep(.049,.265,h+.076*(n-.45)));
 float halo=exp(-d*8.7);
 col+=tint*(.32*halo+.71*exp(-d*30.))*(.34+.55*mask)*(1.-night*.64);
 col=mix(col,col*.59,smoothstep(.23,.49,h));
  vec2 s=floor(r.xy*850.);
 col+=night*step(.9986,fract(sin(dot(s,vec2(343.,37.)))*45893.))*.67*(1.-mask);
 col+=vec3(1.,.86,.65)*(1.-smoothstep(.012,.014,d))*(.38+mask*.3)*.79;
 gl_FragColor=vec4(mix(col,vec3(.39,.24,.16),storm*.72),1.);
 }`}),0,0,0);sky.renderOrder=-10
}
export function weather(i,s){
 storm=s;night=i==3
 let [,warm,high,low,tint,fog,col,power,intensity,x,y]=presets[i]
 skyU.high.value.set(high);skyU.horizon.value.set(low);skyU.tint.value.set(tint)
 skyU.night.value=+night;skyU.storm.value=s?stormOpacity:0;skyU.dir.value.set(x,y,-1).normalize()
 world.fog.color.set(s?0x977a5b:fog);world.fog.density=s?.005:night?.00245:i==1?.00162:.00194
 hemi.color.set(night?0x90bfff:i===1?0xdceeff:0xb6c5d2);hemi.groundColor.set(night?0x6577b5:0xc5987d)
 hemi.intensity=intensity;sun.color.set(col);sun.intensity=power*(s?.55:1)
 sun.position.set(i==0?-48:49,i==1?63:24,-79)
 bounce.intensity=night?.6:i==1?1.07:.61;bounce.color.set(night?0x88bfff:0xe3d4c3)
 for(let l of lamps)l.material.opacity=night?1:.34
 renderer.shadowMap.needsUpdate=true
}

function roadX(z){
 let t=Math.max(0,-z-40)
 return 9.66+.069*(Math.max(z,-40)+30)+3.38*sin((Math.max(z,-40)+28)*.073)+Math.min(t,130)*.096+5.4*sin(t*.086)*Math.min(1,t/32)
}
export function elevation(x,z){
 const k=clamp((Math.abs(x)-18)/13,0,1),depth=clamp((-z-51)/120,0,1)
 const bank=clamp((z+20)/16,0,1),edge=clamp((Math.abs(x-roadX(z))-3.8)*.42,0,1)
 let wave=Math.sin(x*.13+z*.084+1.2*N(x*.026,z*.035))
 let dune=(.49+.49*wave)**2*(.4+3.2*k)*depth
 return -.04+depth*1.48+(k*(2.2+2*N(x*.075,z*.064)+.5*N(x*.17,z*.2))+dune+bank*(3.77+.52*N(x*.44,z*.39))+.022*N(x,z))*edge+bank*3.18*(1-edge)
}
function mesa(x,z,width,depth,h){
 // Eroded sandstone, alternating ledges and talus
 let levels=[[0,1.35],[.18,1.01],[.24,.91],[.27,.94],[.29,.825],[.55,.74],[.575,.76],[.605,.68],[.87,.64],[.94,.694],[1,.57],[1.01,.001]]
 let sides=36,g=new T.PlaneGeometry(1,1,sides,levels.length-1)
 let p=g.attributes.position,u=g.attributes.uv,co=[]
 for(let i=0;i<p.count;i++){
 let j=Math.floor(i/(sides+1)),a=i%(sides+1)*2*pi/sides,[pct,rad]=levels[j]
 let dx=cos(a),dz=sin(a),out=1+.25*N(x+dx*2,dz*2)+.107*N(dx*6,z+dz*7)+.04*N(z+j,dx*5+dz*4)
 let xx=width*rad*dx*out,zz=depth*rad*dz*out
 let yy=h*pct*(1+.065*N(x+dx*3,dz*3)+.1*dx)
 p.setXYZ(i,xx,yy,zz);u.setXY(i,a*width/6.5,(yy+zz*.2)/6.6)
 let c=new C([0x92634b,0xaf7656,0xb5815c,0xc88e64,0x945635,0xb47550,0xe4a671,0x975536,0xb67750,0xce986b,0xe3ae78,0xcb875a][j])
 c.multiplyScalar(.74+.28*N(x+dx*5,dz*6)+.19*dx);co.push(c.r,c.g,c.b)
 }
 g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(co,3))
 let m=mats.rock;m.side=T.DoubleSide
 if(!batches.has(m))batches.set(m,[])
 g.translate(x,-.52,z);batches.get(m).push(g)
}
function outlands(){
 for(let args of [[-47,-95,18,11,20],[-33,-99,7,9,16],[-27,-108,6,6,11],[-25,-119,5,5,9],[-54,-113,13,12,15],[51,-101,15,11,18],[42,-106,8,9,14],[35,-114,5,6,12],[35,-135,6,5,17],[-61,-174,23,16,26],[-42,-178,7,8,21],[-31,-181,7,7,15],[64,-179,22,13,24],[86,-75,21,14,25],[-93,-69,23,12,21]])mesa(...args)
 for(let i=0;i<310;i++){
 let z=R(-500,-64),x=pick([-1,1])*R(17,64)
 if(Math.abs(x-roadX(z))>5)stone(x,z,R(.38,2.23))
 }
 // Twin winding tracks leading off toward the abandoned research shed
 for(let side of [-1,1]){
 let g=new T.PlaneGeometry(.63,100,1,190).rotateX(-pi/2)
 let p=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<p.count;i++){
 let z=p.getZ(i)-74,x=p.getX(i)+side*.82-9.7+3.6*sin((z+34)*.082)+.075*(z+30)
 p.setXYZ(i,x,elevation(x,z)+.039,z);uv.setXY(i,i%2,z*.23)
 }
 g.computeVertexNormals();staticMesh(g,'sand',0xc39768,0,0,0)
 }
 const x=-17,z=-84,base=elevation(x,z)
 box(x,base+1.72,z,9,4,5,0xc29770)
 bar(x,base+3.91,z,9.65,.21,5.6,0x877563,0,.059)
 bar(x+1.75,base+1.46,z+2.53,4,3.04,.12,0x463c37)
 for(let i=0;i<6;i++)bar(x+1.75,base+1.87+i*.22,z+2.64,4,.18,.085,steel)
 for(let i=-3;i<0;i++)box(x+i,base+2.4,z+2.56,.9,1,.1,0x171b1a,'wall')
 bar(x,base+3.3,z+2.68,9.06,.16,.12,0xb34c23)
 shade(x,z+2,16,5,base+.18)
 label(x-2,base+1.36,z+2.59,2.77,.71,(g,w,h)=>{
 g.fillStyle='#ede2bd';g.fillRect(0,0,w,h);g.fillStyle='#503728';g.font='bold 160px sans-serif';g.fillText('Nº  07',41,153,690)
 })
 // A water tank on timber supports and a telephone line following the old highway
 {
 const x=24.4,z=-90,h=elevation(x,z)
 for(let j of [-1,1])for(let l of [-1,1]){
 bar(x+1.42*j,h+3.15,z+1.42*l,.235,7.82,.235,0x54392c)
 bar(x,h+3.21,z+1.42*l,.14,6.9,.14,0x61463b,0,0,j*.42)
 }
 rod(x,h+6.85,z,2.91,.25,0x452e21,0,0,2.91,'iron',22)
 rod(x,h+8.87,z,2.51,3.96,0x974a2b,0,0,2.51,'iron',22)
 for(let j=0;j<4;j++)rod(x,h+7.13+1.17*j,z,2.56,.113,0x412e28,0,0,2.56,'iron',22)
 rod(x,h+11.48,z,.08,1.28,0x623c2b,0,0,2.84,'iron',22)
 for(let i=0;i<2;i++)bar(x-1.4+i*.56,h+4.06,z+2.1,.055,8.32,.055,dark)
 for(let i=0;i<19;i++)bar(x-1.12,h+.53+i*.42,z+2.13,.61,.045,.06,dark)
 }
 let previous
 for(let [x,z,h] of [[12.75,-24.8,7.96],[11.1,-47,7.4],[14.84,-68,6.85],[12.5,-91,6.55],[18.34,-116,6.83],[25.6,-143,6.89],[23.8,-170,6.82]]){
 let y=elevation(x,z)
 rod(x,y+h*.5,z,.097,h,0x6a4836,0,0,.156,'iron',8)
 bar(x,y+h-.47,z,2.21,.126,.137,0x634432)
 for(let i of [-.92,.92]){
 bar(x+i*.39,y+h-.88,z,.062,1.12,.06,dark,0,0,-i*.93)
 rod(x+i,y+h-.31,z,.073,.27,0x42342b)
 rod(x+i,y+h-.16,z,.088,.132,0x88938c)
 let pos=vec(x+i,y+h-.12,z)
 if(previous){
 let p=previous.clone();p.x+=i
 let mid=p.clone().lerp(pos,.5);mid.y-=2.05
 let c=new T.QuadraticBezierCurve3(p,mid,pos)
 staticMesh(new T.TubeGeometry(c,16,.019,4,false),'iron',0x2a2825,0,0,0)
 }
 }
 previous=vec(x,y+h-.12,z)
 }
}

const mountainLOD=[]
export function detail(zoom){
 for(let {mtn,near,far} of mountainLOD)mtn.geometry=quality>1||zoom>=2?near:far
}
function land(){
 for(let j=0;j<3;j++){
 let w=524+j*203,d=94+j*38,seg=196,g=new T.PlaneGeometry(w,d,seg,44);g.rotateX(-pi/2)
  let p=g.attributes.position,uv=g.attributes.uv,col=[]
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),z=p.getZ(i),a=x/(2.26+j*.5)+j*45,b=z/(1.97+j*.42)
 let n=(A,B)=>N(a*A+25,b*B)
 let shape=1-Math.abs(z*2/d+.12*n(.09,.07))
 let ridge=1-Math.abs(n(.056,.046))*.61-Math.abs(n(.13,.09))*.28-Math.abs(n(.32,.19))*.16+n(.72,.63)*.052
 let y=(9+j*8+(j?21:16)*ridge+11*n(.041,.02)+5.8*sin(a*.14+1.8*j)+1.55*n(.6,.3))*Math.pow(Math.max(0,shape),.68)-1
 y*= (1-.44*Math.exp(-(((x-55-j*20)/35)**2)))*1.43
 p.setY(i,y)
 uv.setXY(i,x/13,(z+y*.53)/12)
 let c=new C([0x966e52,0x6d5351,0x5a414b][j]).multiplyScalar(.68+.39*ridge+.13*n(.3,.54));col.push(c.r,c.g,c.b)
 }
 g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 let m=mats.rock.clone();m.normalScale.set(.64,.64)
 let mtn=add(g,m,0,0,-531-j*79)
 let far=g.clone(),idx=[]
 for(let v=0;v<44;v+=2)for(let u=0;u<seg;u+=2){
 let a=v*(seg+1)+u,b=a+2*(seg+1);idx.push(a,b,a+2,b,b+2,a+2)
 }
 far.setIndex(idx);far.attributes=g.attributes
 mountainLOD.push({mtn,near:g,far})
 }
 let g=new T.PlaneGeometry(246,547,180,452);g.rotateX(-pi/2)
 let p=g.attributes.position,uv=g.attributes.uv,col=[]
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),z=p.getZ(i)-261,y=elevation(x,z)
 p.setY(i,y);uv.setXY(i,x/7+.13*N(x*.14,z*.16),z/7+.11*N(x*.105,z*.1))
 let c=new C(0xf0c48c).multiplyScalar(.95+.28*N(x*.24,z*.19)+.18*N(x,z)-.065*y)
 col.push(c.r,c.g,c.b)
 }
 g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 ground=add(g,mats.sand,0,0,-261);ground.receiveShadow=true;ground.userData.type='sand';surfaces.push(ground)
 // Desert highway

 function strip(dx,w,y,c,dash=false,lo=-511,hi=-7){
 let n=Math.ceil(hi-lo)*2,g=new T.PlaneGeometry(w,hi-lo,1,n)
 g.rotateX(-pi/2)
 let p=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<p.count;i++){
 let z=p.getZ(i)+(lo+hi)/2,x=p.getX(i)+dx+roadX(z)
 p.setXYZ(i,x,elevation(roadX(z),z)+y+.055,z)
 uv.setXY(i,(i%2)*w/4,z/5)
 }
 g.computeVertexNormals();staticMesh(g,'wall',c,0,0,0)
 }
 strip(0,5.56,.001,0x817769)
 for(let j of [-1,1]){strip(2.51*j,.068,.012,0xe7d3a9);strip(2.84*j,.22,0,0xc9ad88)}
 for(let i=-509;i< -7;i+=4.5)strip(0,.104,.017,0xffcc66,true,i,i+2.31)
 for(let z=-19;z>-475;z-=7){
 let x=roadX(z)+3.29,y=elevation(x,z)
 bar(x,y+.39,z,.091,.85,.11,0xe1cba4)
 bar(x,y+.68,z,.103,.144,.124,dark)
 }
 outlands()
 const chips=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),mats.rock.clone(),740)
 chips.material.vertexColors=false;chips.count=0;chips.receiveShadow=true;chips.castShadow=true;world.add(chips)
 let sample=new T.Object3D()
 for(let i=0;i<730;i++){
 let x=R(-40,40),z=R(-55,-4)
 if(Math.abs(x-roadX(z))<3.48)continue
 let s=R(.03,.22)*(Math.abs(x)>20?5:1)
 if(i<75&&(Math.abs(x)>18||z>-15))s*=4
 if(s>.43){stone(x,z,s);continue}
 sample.position.set(x,elevation(x,z),z);sample.scale.set(s,s*R(.48,.83),s*R(.7,1.4));sample.rotation.set(R(-.4,.4),x,0);sample.updateMatrix()
 chips.setMatrixAt(chips.count,sample.matrix);chips.setColorAt(chips.count++,new C(pick([0xba8462,0x9e7046,0xd49f6a])))
 }
 chips.computeBoundingSphere()
 for(let i=0;i<91;i++){
 let x=R(-37,37),z=R(-55,-5);if(Math.abs(x-roadX(z))<3.61)continue
 let y=elevation(x,z),k=R(.28,1.45)
 for(let j=0;j<3;j++)plane(x,y+k*.32,z,k,k*.75,'scrub',pick([0xffe0b0,0xfff6db,0xffffff]),j*1.05+x)
 shade(x,z,k*1.6,k,y+.07)
 }
 for(let [x,z,s] of [[-6,-9,2],[6.7,-9,1.7],[5.9,-10,.94],[8.2,-12,1.32],[-2,-9,.69],[-4,-13,1.32],[-8,-17,1.9],[12,-17,1.04],[-13,-28,3.9],[-15,-30,3.8],[-11,-29,1.87],[-8.6,-29,.91],[18,-39,3.4],[-11,-56,1.74],[-12,-54,.96],[10.2,-67,1.04]])stone(x,z,s)
}
function stone(x,z,s){
 let g=new T.DodecahedronGeometry(1,s>.7?2:0)
 let p=g.attributes.position
 for(let i=0;i<p.count;i++){
 let a=p.getX(i),b=p.getY(i),c=p.getZ(i)
 let k=1+N(a*1.9+c+x,b*2+z)*.24
 p.setXYZ(i,a*k,b*k,c*k)
 }
 g.scale(s,s*R(.48,.83),s*R(.7,1.4));g.computeVertexNormals()
 staticMesh(g,'rock',pick([0xc68e61,0xb37f56,0x986c4f,0xdbab7c,0x866452]),x,elevation(x,z),z,R(-.4,.4),x,0,.35)
}
function aerial(x,y,z,h){
 rod(x,y+h/2,z,.027,h,0x392f29,0,0,.067)
 bar(x,y+h*.63,z,.86,.046,.072)
 for(let i of [-1,1])bar(x+i*.34,y+h*.68,z,.065,h*.21,.077)
 light(x,y+h,z,.072,0xff4726)
}
function railing(x,y,z,w){
 for(let dx=-w/2;dx<w/2+.2;dx+=w/5)bar(x+dx,y+.48,z,.046,.96,.046,dark)
 for(let a of [.42,.95])bar(x,y+a,z,w,.045,.05,dark)
}
function tower(){
 const x=16.45,z=-40.6
 box(x,4.21,z,4.56,8.6,4.55,0xcfb298)
 shade(x,z+1.8,11,5)
 for(let i=0;i<4;i++){
 let y=1.01+i*2
 bar(x,y+.98,z+2.28,4.5,.022,.025,steel)
 for(let a of [-1,1]){
 box(x+a*1.19,y,z+2.29,.44,.9,.075,0x534739)
 box(x+a*1.19,y,z+2.34,.32,.78,.05,0x171512,'wall')
 bar(x+a*1.8,y,z+2.35,.081,2.1,.092)
 }
 }
 for(let j=-1;j<2;j++)bar(x-2.31,4.16,z+j*1.4,.081,8.45,.088,dark)
 label(x,4.61,z+2.42,1.52,1.08,(g,w,h)=>{g.fillStyle='#a4402c';g.fillRect(0,0,w,h);g.fillStyle='#f6ddae';g.font='bold 425px sans-serif';g.fillText('03',140,424)})
 for(let a of [-1,1]){
 bar(x+a*2.46,7.79,z+2.08,.17,1.58,.19,dark,0,0,-a*.65)
 bar(x+a*3.22,8.96,z,.05,.05,5.65)
 bar(x+a*3.22,9.43,z,.05,.05,5.65)
 for(let i=-2;i<=2;i++)bar(x+a*3.22,8.91,z+i*1.17,.05,1,.05)
 }
 box(x,8.43,z,6.62,.34,5.78,0xb7997e);railing(x,8.52,z+2.86,6.51)
 box(x,9.03,z,4.9,1.21,4.28,0xc8a789)
 box(x,10.22,z,4.15,1.26,3.4,0x141313,'wall')
 for(let a of [-1,1]){
 for(let i=-3;i<=3;i++)bar(x+i*.82,10.23,z+a*2.18,.107,1.43,.14,dark,0,.16*a)
 for(let i=-2;i<=2;i++)bar(x+a*2.49,10.23,z+i*1.05,.112,1.42,.115,dark,0,0,-a*.16)
 bar(x,9.61,z+a*2.13,5.06,.095,.19)
 }
 box(x,11.02,z,6.26,.4,5.2,0xd3b898)
 bar(x,11.27,z,6.35,.1,5.34,dark)
 aerial(x-.8,11.3,z,2.73);bar(x-1.51,11.54,z+.42,.8,.56,.63)
 for(let i of [-1,1]){
 bar(x+i*2.34,11.54,z+2,.082,.55,.1)
 bar(x+i*2.34,11.72,z+2,.44,.23,.25,dark)
 light(x+i*2.34,11.72,z+2.14,.35)
 }
 rod(x+1.42,12.66,z,.037,2.9)
 const flag=paint(320,180,g=>{
 g.fillStyle='#8b271b';g.fillRect(0,0,320,180);g.strokeStyle='#ffe8c7';g.lineWidth=12
 g.translate(140,90);g.rotate(pi/4);g.strokeRect(-34,-34,68,68);g.fillStyle='#fff1cb';g.fillRect(-12,-12,24,24)})
 banner=add(new T.PlaneGeometry(1.77,.96,18,4).translate(.885,0,0),new T.MeshLambertMaterial({map:flag,side:T.DoubleSide,emissive:0x310300}),x+1.42,13.14,z)
}
function props(){
 // Wind-swept grasses framing the observation ledge.
 for(let [x,z,k] of [[-2.85,-10,1.51],[-1.94,-10.7,.85],[3.36,-9,1.38],[2.54,-9.3,.94],[4.3,-11.8,.72],[-5.1,-14,1.48],[-.82,-8.25,.95],[.6,-8.2,.65],[-3.5,-17,1.22]]){
 let h=elevation(x,z)
 for(let i=0;i<3;i++)plane(x,h+k*.32,z,k,k*.77,'scrub',0xffdb9a,i*1.05+x)
 shade(x,z,k*1.6,k,h+.093)
 }
 for(let j=0;j<24;j++){
 let x=R(-14,15),z=R(-20,-6);if(x>1||z< -15&&Math.abs(x)<3)continue
 for(let k=0;k<6;k++)stone(x+R(-1,1),z+R(-.6,.6),R(.045,.27))
 }
 for(let j=0;j<7;j++){
 let x=R(-4,.8),z=R(-10,-5)
 let y=elevation(x,z),k=R(.45,1.14)
 for(let i=0;i<3;i++)plane(x,y+k*.32,z,k,k*.75,'scrub',0xffdfa6,i*1.05+x)
 }
 for(let j=0;j<5;j++){
 let x=12.9+j*2.65,z=-30.4+j*.18
 bar(x,1.16,z,.078,2.42,.074,dark)
 bar(x+.11,2.52,z,.054,.48,.055,dark,0,0,-.61)
 if(j===4)break
 plane(x+1.325,1.14,z+.09,2.65,2.08,'fence',0x69584f,-.068)
 for(let y of [.12,2.18,2.64])bar(x+1.325,y,z+.09,2.68,.05,.05,dark,-.068)
 }
}
export const startZ=-470,finishZ=-23.65,edgeX=7.7
export const cover=[[-3.85,-45,5.4],[3.45,-64,5.25],[-2.1,-84,5.45],[4.1,-106,5.6],[-4.4,-128,5.7],[3.75,-149,5.45],[-3.1,-178,5.1],[4.5,-202,5.6],[-4,-231,5.8],[3.4,-263,5.1],[-4.6,-286,5.4],[3,-314,5.2],[-3.7,-349,5.6],[4.25,-374,5.9],[-3.3,-403,5.2],[4,-428,5.5],[-4.1,-450,5.6]]
function route(){
 for(const [id,barrier] of cover.entries()){
  const [x,z,w]=barrier,y=elevation(x,z)
  makePanel(barrier,id,y,world,surfaces,mats.wall)
  shade(x,z,w*1.5,2.87,y+.087)
 }
 for(let j of [-1,1]){
  for(let z=-33;z>startZ;z-=10){
   const x=j*8.2,h=elevation(x,z)
   bar(x,h+.33,z,.096,.76,.11,0x694c31)
   bar(x,h+.64,z,.126,.16,.142,0xffc353)
  }
  const x=j*8.6,y=elevation(x,startZ)
  bar(x,y+3,startZ-5,.36,6.45,.43,0x665445)
  bar(x,y+6.87,startZ-5,.08,2.12,.08,0x44332a)
  box(x+j*1.18,y+7.26,startZ-5,2.36,1.14,.064,0xc33e1b,'iron')
  for(let n=0;n<6;n++)bar(x,y+.5+n*.88,startZ-5+.23,.38,.404,.04,0xffc353)
  light(x,y+6.24,startZ-5+.24,.42,0xffb335)
 }

 // The runner enters the open passage under the observation post.
 for(let j of [-1,1]){
  box(4.31*j,2.0,-20.8,4.82,4.46,6.4,0xc4946d)
  bar(j*1.97,1.55,-24.08,.195,3.32,.23,0x523726)
  for(let i=0;i<5;i++)bar(j*1.97,.39+i*.59,-24.21,.201,.275,.034,0xffae2c)
  box(j*4.35,1.94,-24.035,2.59,1.49,.066,0x392e26,'iron')
  for(let i=-1;i<=1;i++)bar(j*4.35+i*.73,1.94,-24.08,.079,1.58,.13,0x96745c)
  bar(j*4.35,1.94,-24.08,2.59,.07,.123,0x96745c)
  bar(j*4.35,1.15,-24.12,2.83,.12,.4,0x765341)
  box(j*4.33,.42,-24.08,4.75,.74,.18,0x854124)
  for(let k=0;k<5;k++)bar(j*(2.3+k*1.03),4.89,-23.6,.048,1.13,.044,dark)
  for(let h of [4.82,5.45])bar(j*4.35,h,-23.6,4.14,.054,.05,dark)
  let glow=new T.Sprite(new T.SpriteMaterial({map:soft,color:0xffb224,blending:T.AdditiveBlending,depthWrite:false}))
  glow.position.set(j*1.98,3.38,-24.4);glow.scale.set(1.5,1.35,1);world.add(glow)
  box(j*1.98,3.38,-24.24,.31,.18,.18,0xffc456,'lit')
 }
 box(0,3.72,-20.8,3.9,1.12,6.4,0xb18161)
 box(0,4.39,-20.8,13.72,.244,6.56,0x5c4a38)
 box(0,1.6,-18.5,3.95,3.74,.25,0x241a14)
 bar(0,1.44,-20.91,3.78,.108,5.49,0x34271a,0,-.52)
 const badge=paint(768,180,(g,w,h)=>{
  g.fillStyle='#ffbb33';g.fillRect(0,0,w,h);g.fillStyle='#291d13'
  g.font='bold 146px sans-serif';g.textAlign='center';g.fillText('A-3',384,144)
  for(let j of [-1,1])for(let i=0;i<2;i++){
   let x=384+j*(290-i*68)
   g.beginPath();g.moveTo(x+j*17,33);g.lineTo(x-j*24,90);g.lineTo(x+j*17,147);g.lineWidth=20;g.strokeStyle='#291d13';g.stroke()
  }
 })
 plane(0,3.72,-24.14,3.75,.88,new T.MeshBasicMaterial({map:badge,vertexColors:true}),0xffffff,Math.PI)
 aerial(-5.39,4.47,-20.4,5.8)
 for(let args of [[-56,13,26,17,22],[-22,25,19,17,25],[10,36,24,20,17],[33,25,16,17,23],[56,8,12,16,11],[-64,56,48,31,29],[58,63,44,21,32]])mesa(...args)
}
function air(){
 const g=new T.BufferGeometry(),ps=[]
 for(let j=0;j<1650;j++)ps.push(R(-35,35),R(0,11),R(-50,-3))
 g.setAttribute('position',new T.Float32BufferAttribute(ps,3))
 dust=new T.Points(g,new T.PointsMaterial({size:.034,color:0xd1b994,transparent:true,opacity:.44,depthWrite:false,blending:T.AdditiveBlending}))
 world.add(dust);wind=[]
 const mist=paint(256,128,(g,w,h)=>{
 for(let i=0;i<160;i++){
 let x=R(46,210),y=R(35,93),a=g.createRadialGradient(x,y,0,x,y,R(11,46))
 a.addColorStop(0,'#ffffff28');a.addColorStop(1,'#ffffff00');g.fillStyle=a;g.fillRect(0,0,w,h)
 }
 })
 for(let i=0;i<39;i++){
 let s=new T.Sprite(new T.SpriteMaterial({map:mist,opacity:.16,color:0xc6ada0,depthWrite:false}))
 s.position.set(R(-33,33),R(.55,4),R(-64,-14));s.scale.set(R(8,23),R(3,9),1)
 world.add(s);wind.push(s)
 }
}
export function animate(t,dt,escaping,calm=false){
 sky.position.copy(cam.position);skyU.time.value=t;let p=banner.geometry.attributes.position
 for(let i=0;i<p.count;i++){
 let x=p.getX(i);p.setZ(i,.15*x*sin(x*6-t*4.3)+.08*sin(x*11-t*5))
 }
 p.needsUpdate=true;banner.geometry.computeVertexNormals()
 // Wrap the same particles in world space along the full route.
 const centerZ=cam.position.z+(escaping ? 18 : -12)
 const wrap=z=>z-60*Math.floor((z-centerZ+30)/60)
 let a=dust.geometry.attributes.position
 dust.frustumCulled=false
 let speed=storm?8:1.45
 dust.geometry.setDrawRange(0,calm?72:storm?[650,970,1420,1650][quality]:[180,450,730,1080][quality])
 for(let i=0;i<dust.geometry.drawRange.count;i++){a.setX(i,a.getX(i)>35?-35:a.getX(i)+dt*(.67+i%6*.17)*speed);a.setZ(i,wrap(a.getZ(i)))}
 a.needsUpdate=true;dust.material.opacity=(night?.21:storm?.78:.36)*(storm?stormOpacity:1)
 wind.forEach((s,i)=>{
 s.visible=i<(storm?32:calm?3:[7,12,16,20][quality]);s.position.x+=dt*speed*(.48+i%4*.14);if(s.position.x>37)s.position.x=-37
 s.position.z=wrap(s.position.z)
 const fade=clamp((30-Math.abs(s.position.z-centerZ))/7,0,1)
 s.material.opacity=fade*(storm?.24*stormOpacity:.101)*(night?.28:1)*clamp((36-Math.abs(s.position.x))*.13,0,1)
 })
}
