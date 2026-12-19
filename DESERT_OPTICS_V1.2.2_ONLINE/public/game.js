(()=>{var tg=0,rd=1,eg=2;var sd=1,au=2,Ai=3,$n=0,qe=1,Be=2,$i=0,ss=1,hi=2,od=3,ad=4,ng=5,mr=100,ig=101,rg=102,sg=103,og=104,ag=200,cg=201,lg=202,ug=203,Dl=204,Ll=205,hg=206,fg=207,dg=208,pg=209,mg=210,gg=211,xg=212,_g=213,yg=214,cu=0,Po=1,lu=2,os=3,uu=4,hu=5,fu=6,du=7,pu=0,vg=1,Mg=2,Ki=0,bg=1,Sg=2,wg=3,Tg=4,Ag=5,Eg=6,Cg=7;var cd=300,ms=301,gs=302,mu=303,gu=304,tc=306,xo=1e3,vi=1001,_o=1002,Pn=1003,Rg=1004;var ec=1005;var Xe=1006,xu=1007;var ji=1008;var Qn=1009,ld=1010,ud=1011,Do=1012,_u=1013,Qi=1014,on=1015,Hn=1016,yu=1017,vu=1018,xs=1020,hd=35902,fd=1021,dd=1022,Dn=1023,pd=1024,md=1025,rs=1026,as=1027,Lo=1028,nc=1029,gd=1030,Mu=1031;var bu=1033,ic=33776,rc=33777,sc=33778,oc=33779,Su=35840,wu=35841,Tu=35842,Au=35843,Eu=36196,Cu=37492,Ru=37496,Iu=37808,Pu=37809,Du=37810,Lu=37811,Uu=37812,Nu=37813,Fu=37814,Bu=37815,Ou=37816,zu=37817,ku=37818,Vu=37819,Gu=37820,Hu=37821,ac=36492,Wu=36494,Xu=36495,xd=36283,qu=36284,Yu=36285,Zu=36286;var wa=2300,Ul=2301,Pl=2302,Wf=2400,Xf=2401,qf=2402;var Ig=3200,Pg=3201;var Ju=0,Dg=1,tr="",dn="srgb",Yi="srgb-linear",Ta="linear",me="srgb";var is=7680;var Yf=519,Lg=512,Ug=513,Ng=514,_d=515,Fg=516,Bg=517,Og=518,zg=519,Nl=35044,cc=35048;var yd="300 es",Mi=2e3,Aa=2001;var Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ym=1234567,va=Math.PI/180,yo=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function vd(i,t){return(i%t+t)%t}function ny(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function iy(i,t,e){return i!==t?(e-i)/(t-i):0}function Ma(i,t,e){return(1-e)*i+e*t}function ry(i,t,e,n){return Ma(i,t,1-Math.exp(-e*n))}function sy(i,t=1){return t-Math.abs(vd(i,t*2)-t)}function oy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ay(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cy(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ly(i,t){return i+Math.random()*(t-i)}function uy(i){return i*(.5-Math.random())}function hy(i){i!==void 0&&(ym=i);let t=ym+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fy(i){return i*va}function dy(i){return i*yo}function py(i){return(i&i-1)===0&&i!==0}function my(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gy(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xy(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),h=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ci(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Md={DEG2RAD:va,RAD2DEG:yo,generateUUID:Si,clamp:Kt,euclideanModulo:vd,mapLinear:ny,inverseLerp:iy,lerp:Ma,damp:ry,pingpong:sy,smoothstep:oy,smootherstep:ay,randInt:cy,randFloat:ly,randFloatSpread:uy,seededRandom:hy,degToRad:fy,radToDeg:dy,isPowerOfTwo:py,ceilPowerOfTwo:my,floorPowerOfTwo:gy,setQuaternionFromProperEuler:xy,normalize:de,denormalize:ci},nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class i{constructor(t,e,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],x=r[0],m=r[3],p=r[6],v=r[1],y=r[4],_=r[7],A=r[2],T=r[5],w=r[8];return s[0]=o*x+a*v+c*A,s[3]=o*m+a*y+c*T,s[6]=o*p+a*_+c*w,s[1]=l*x+u*v+f*A,s[4]=l*m+u*y+f*T,s[7]=l*p+u*_+f*w,s[2]=h*x+d*v+g*A,s[5]=h*m+d*y+g*T,s[8]=h*p+d*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,h=a*c-u*s,d=l*s-o*c,g=e*f+n*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(r*l-u*n)*x,t[2]=(a*n-r*o)*x,t[3]=h*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(mf.makeScale(t,e)),this}rotate(t){return this.premultiply(mf.makeRotation(-t)),this}translate(t,e){return this.premultiply(mf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mf=new Yt;function bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kg(){let i=vo("canvas");return i.style.display="block",i}var vm={};function Sr(i){i in vm||(vm[i]=!0,console.warn(i))}function Vg(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Gg(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hg(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Mm=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bm=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _y(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===me&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(r.r=mo(r.r),r.g=mo(r.g),r.b=mo(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===tr?Ta:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:t,whitePoint:n,transfer:Ta,toXYZ:Mm,fromXYZ:bm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Mm,fromXYZ:bm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var ie=_y();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,Fl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$s===void 0&&($s=vo("canvas")),$s.width=t.width,$s.height=t.height;let n=$s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$s}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=qi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yy=0,Mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(gf(r[o].image)):s.push(gf(r[o]))}else s=gf(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function gf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vy=0,pn=class i extends Zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,r=vi,s=Xe,o=ji,a=Dn,c=Qn,l=i.DEFAULT_ANISOTROPY,u=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=Si(),this.name="",this.source=new Mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=cd;pn.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(d+1)/2,A=(p+1)/2,T=(u+h)/4,w=(f+x)/4,S=(g+m)/4;return y>_&&y>A?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=w/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=S/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=w/s,r=S/s),this.set(n,r,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new pn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Mo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ea=class extends pn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends pn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==h||l!==d||u!==g){let m=1-a,p=c*h+l*d+u*g+f*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),T=Math.atan2(A,p*v);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let _=a*v;if(c=c*m+h*_,l=l*m+d*_,u=u*m+g*_,f=f*m+x*_,m===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+u*f+c*d-l*h,t[e+1]=c*g+u*h+l*f-a*d,t[e+2]=l*g+u*d+a*h-c*f,t[e+3]=u*g-a*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),f=a(s/2),h=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xf.copy(this).projectOnVector(t),this.sub(xf)}reflect(t){return this.sub(xf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xf=new I,Sm=new kn,ge=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(s,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(la),nl.subVectors(this.max,la),Ks.subVectors(t.a,la),js.subVectors(t.b,la),Qs.subVectors(t.c,la),cr.subVectors(js,Ks),lr.subVectors(Qs,js),Kr.subVectors(Ks,Qs);let e=[0,-cr.z,cr.y,0,-lr.z,lr.y,0,-Kr.z,Kr.y,cr.z,0,-cr.x,lr.z,0,-lr.x,Kr.z,0,-Kr.x,-cr.y,cr.x,0,-lr.y,lr.x,0,-Kr.y,Kr.x,0];return!_f(e,Ks,js,Qs,nl)||(e=[1,0,0,0,1,0,0,0,1],!_f(e,Ks,js,Qs,nl))?!1:(il.crossVectors(cr,lr),e=[il.x,il.y,il.z],_f(e,Ks,js,Qs,nl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},zi=[new I,new I,new I,new I,new I,new I,new I,new I],si=new I,el=new ge,Ks=new I,js=new I,Qs=new I,cr=new I,lr=new I,Kr=new I,la=new I,nl=new I,il=new I,jr=new I;function _f(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){jr.fromArray(i,s);let a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),c=t.dot(jr),l=e.dot(jr),u=n.dot(jr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var My=new ge,ua=new I,yf=new I,sn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):My.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let e=ua.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ua,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(yf)),this.expandByPoint(ua.copy(t.center).sub(yf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ki=new I,vf=new I,rl=new I,ur=new I,Mf=new I,sl=new I,bf=new I,gr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){vf.copy(t).add(e).multiplyScalar(.5),rl.copy(e).sub(t).normalize(),ur.copy(this.origin).sub(vf);let s=t.distanceTo(e)*.5,o=-this.direction.dot(rl),a=ur.dot(this.direction),c=-ur.dot(rl),l=ur.lengthSq(),u=Math.abs(1-o*o),f,h,d,g;if(u>0)if(f=o*c-a,h=o*a-c,g=s*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(vf).addScaledVector(rl,h),d}intersectSphere(t,e){ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),r=ki.dot(ki)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,r=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,r=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,r,s){Mf.subVectors(e,t),sl.subVectors(n,t),bf.crossVectors(Mf,sl);let o=this.direction.dot(bf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ur.subVectors(this.origin,t);let c=a*this.direction.dot(sl.crossVectors(ur,sl));if(c<0)return null;let l=a*this.direction.dot(Mf.cross(ur));if(l<0||c+l>o)return null;let u=-a*ur.dot(bf);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class i{constructor(t,e,n,r,s,o,a,c,l,u,f,h,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,f,h,d,g,x,m)}set(t,e,n,r,s,o,a,c,l,u,f,h,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/to.setFromMatrixColumn(t,0).length(),s=1/to.setFromMatrixColumn(t,1).length(),o=1/to.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let h=o*u,d=o*f,g=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=h-x*l,e[9]=-a*c,e[2]=x-h*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*u,d=c*f,g=l*u,x=l*f;e[0]=h+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*u,d=c*f,g=l*u,x=l*f;e[0]=h-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*u,d=o*f,g=a*u,x=a*f;e[0]=c*u,e[4]=g*l-d,e[8]=h*l+x,e[1]=c*f,e[5]=x*l+h,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-h*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+g,e[10]=h-x*f}else if(t.order==="XZY"){let h=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+x,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(by,t,Sy)}lookAt(t,e,n){let r=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),hr.crossVectors(n,On),hr.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),hr.crossVectors(n,On)),hr.normalize(),ol.crossVectors(On,hr),r[0]=hr.x,r[4]=ol.x,r[8]=On.x,r[1]=hr.y,r[5]=ol.y,r[9]=On.y,r[2]=hr.z,r[6]=ol.z,r[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],A=n[15],T=r[0],w=r[4],S=r[8],b=r[12],M=r[1],R=r[5],D=r[9],U=r[13],N=r[2],z=r[6],F=r[10],Z=r[14],H=r[3],K=r[7],rt=r[11],dt=r[15];return s[0]=o*T+a*M+c*N+l*H,s[4]=o*w+a*R+c*z+l*K,s[8]=o*S+a*D+c*F+l*rt,s[12]=o*b+a*U+c*Z+l*dt,s[1]=u*T+f*M+h*N+d*H,s[5]=u*w+f*R+h*z+d*K,s[9]=u*S+f*D+h*F+d*rt,s[13]=u*b+f*U+h*Z+d*dt,s[2]=g*T+x*M+m*N+p*H,s[6]=g*w+x*R+m*z+p*K,s[10]=g*S+x*D+m*F+p*rt,s[14]=g*b+x*U+m*Z+p*dt,s[3]=v*T+y*M+_*N+A*H,s[7]=v*w+y*R+_*z+A*K,s[11]=v*S+y*D+_*F+A*rt,s[15]=v*b+y*U+_*Z+A*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*c*f-r*l*f-s*a*h+n*l*h+r*a*d-n*c*d)+x*(+e*c*d-e*l*h+s*o*h-r*o*d+r*l*u-s*c*u)+m*(+e*l*f-e*a*d-s*o*f+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-e*c*f+e*a*h+r*o*f-n*o*h+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=f*m*l-x*h*l+x*c*d-a*m*d-f*c*p+a*h*p,y=g*h*l-u*m*l-g*c*d+o*m*d+u*c*p-o*h*p,_=u*x*l-g*f*l+g*a*d-o*x*d-u*a*p+o*f*p,A=g*f*c-u*x*c-g*a*h+o*x*h+u*a*m-o*f*m,T=e*v+n*y+r*_+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=v*w,t[1]=(x*h*s-f*m*s-x*r*d+n*m*d+f*r*p-n*h*p)*w,t[2]=(a*m*s-x*c*s+x*r*l-n*m*l-a*r*p+n*c*p)*w,t[3]=(f*c*s-a*h*s-f*r*l+n*h*l+a*r*d-n*c*d)*w,t[4]=y*w,t[5]=(u*m*s-g*h*s+g*r*d-e*m*d-u*r*p+e*h*p)*w,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*w,t[7]=(o*h*s-u*c*s+u*r*l-e*h*l-o*r*d+e*c*d)*w,t[8]=_*w,t[9]=(g*f*s-u*x*s-g*n*d+e*x*d+u*n*p-e*f*p)*w,t[10]=(o*x*s-g*a*s+g*n*l-e*x*l-o*n*p+e*a*p)*w,t[11]=(u*a*s-o*f*s-u*n*l+e*f*l+o*n*d-e*a*d)*w,t[12]=A*w,t[13]=(u*x*r-g*f*r+g*n*h-e*x*h-u*n*m+e*f*m)*w,t[14]=(g*a*r-o*x*r-g*n*c+e*x*c+o*n*m-e*a*m)*w,t[15]=(o*f*r-u*a*r+u*n*c-e*f*c-o*n*h+e*a*h)*w,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,f=a+a,h=s*l,d=s*u,g=s*f,x=o*u,m=o*f,p=a*f,v=c*l,y=c*u,_=c*f,A=n.x,T=n.y,w=n.z;return r[0]=(1-(x+p))*A,r[1]=(d+_)*A,r[2]=(g-y)*A,r[3]=0,r[4]=(d-_)*T,r[5]=(1-(h+p))*T,r[6]=(m+v)*T,r[7]=0,r[8]=(g+y)*w,r[9]=(m-v)*w,r[10]=(1-(h+x))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=to.set(r[0],r[1],r[2]).length(),o=to.set(r[4],r[5],r[6]).length(),a=to.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],oi.copy(this);let l=1/s,u=1/o,f=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=f,oi.elements[9]*=f,oi.elements[10]*=f,e.setFromRotationMatrix(oi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Mi){let c=this.elements,l=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),h=(n+r)/(n-r),d,g;if(a===Mi)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Aa)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Mi){let c=this.elements,l=1/(e-t),u=1/(n-r),f=1/(o-s),h=(e+t)*l,d=(n+r)*u,g,x;if(a===Mi)g=(o+s)*f,x=-2*f;else if(a===Aa)g=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},to=new I,oi=new Ot,by=new I(0,0,0),Sy=new I(1,1,1),hr=new I,ol=new I,On=new I,wm=new Ot,Tm=new kn,Un=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tm.setFromEuler(this),this.setFromQuaternion(Tm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wy=0,Am=new I,eo=new kn,Vi=new Ot,al=new I,ha=new I,Ty=new I,Ay=new kn,Em=new I(1,0,0),Cm=new I(0,1,0),Rm=new I(0,0,1),Im={type:"added"},Ey={type:"removed"},no={type:"childadded",child:null},Sf={type:"childremoved",child:null},we=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Un,n=new kn,r=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Yt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(Em,t)}rotateY(t){return this.rotateOnAxis(Cm,t)}rotateZ(t){return this.rotateOnAxis(Rm,t)}translateOnAxis(t,e){return Am.copy(t).applyQuaternion(this.quaternion),this.position.add(Am.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Em,t)}translateY(t){return this.translateOnAxis(Cm,t)}translateZ(t){return this.translateOnAxis(Rm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?al.copy(t):al.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(ha,al,this.up):Vi.lookAt(al,ha,this.up),this.quaternion.setFromRotationMatrix(Vi),r&&(Vi.extractRotation(r.matrixWorld),eo.setFromRotationMatrix(Vi),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Im),no.child=t,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ey),Sf.child=t,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Im),no.child=t,this.dispatchEvent(no),no.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,Ty),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,Ay,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};we.DEFAULT_UP=new I(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new I,Gi=new I,wf=new I,Hi=new I,io=new I,ro=new I,Pm=new I,Tf=new I,Af=new I,Ef=new I,Cf=new pe,Rf=new pe,If=new pe,rn=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ai.subVectors(t,e),r.cross(ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){ai.subVectors(r,e),Gi.subVectors(n,e),wf.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(Gi),c=ai.dot(wf),l=Gi.dot(Gi),u=Gi.dot(wf),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Hi.x),c.addScaledVector(o,Hi.y),c.addScaledVector(a,Hi.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Cf.setScalar(0),Rf.setScalar(0),If.setScalar(0),Cf.fromBufferAttribute(t,e),Rf.fromBufferAttribute(t,n),If.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Cf,s.x),o.addScaledVector(Rf,s.y),o.addScaledVector(If,s.z),o}static isFrontFacing(t,e,n,r){return ai.subVectors(n,e),Gi.subVectors(t,e),ai.cross(Gi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ai.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;io.subVectors(r,n),ro.subVectors(s,n),Tf.subVectors(t,n);let c=io.dot(Tf),l=ro.dot(Tf);if(c<=0&&l<=0)return e.copy(n);Af.subVectors(t,r);let u=io.dot(Af),f=ro.dot(Af);if(u>=0&&f<=u)return e.copy(r);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(io,o);Ef.subVectors(t,s);let d=io.dot(Ef),g=ro.dot(Ef);if(g>=0&&d<=g)return e.copy(s);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ro,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Pm.subVectors(s,r),a=(f-u)/(f-u+(d-g)),e.copy(r).addScaledVector(Pm,a);let p=1/(m+x+h);return o=x*p,a=h*p,e.copy(n).addScaledVector(io,o).addScaledVector(ro,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},cl={h:0,s:0,l:0};function Pf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=ie.workingColorSpace){if(t=vd(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Pf(o,s,t+1/3),this.g=Pf(o,s,t),this.b=Pf(o,s,t-1/3)}return ie.toWorkingColorSpace(this,r),this}setStyle(t,e=dn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=Wg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ie.fromWorkingColorSpace(hn.copy(this),t),Math.round(Kt(hn.r*255,0,255))*65536+Math.round(Kt(hn.g*255,0,255))*256+Math.round(Kt(hn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(hn.copy(this),e);let n=hn.r,r=hn.g,s=hn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=dn){ie.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,r=hn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(fr),this.setHSL(fr.h+t,fr.s+e,fr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fr),t.getHSL(cl);let n=Ma(fr.h,cl.h,e),r=Ma(fr.s,cl.s,e),s=Ma(fr.l,cl.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Dt;Dt.NAMES=Wg;var Cy=0,li=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=ss,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Ll,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ll&&(n.blendDst=this.blendDst),this.blendEquation!==mr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vn=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xi=Ry();function Ry(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Iy(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Kt(i,-65504,65504),Xi.floatView[0]=i;let t=Xi.uint32View[0],e=t>>23&511;return Xi.baseTable[e]+((t&8388607)>>Xi.shiftTable[e])}function Py(i){let t=i>>10;return Xi.uint32View[0]=Xi.mantissaTable[Xi.offsetTable[t]+(i&1023)]+Xi.exponentTable[t],Xi.floatView[0]}var xr=class{static toHalfFloat(t){return Iy(t)}static fromHalfFloat(t){return Py(t)}},Ge=new I,ll=new nt,Dy=0,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ll.fromBufferAttribute(this,e),ll.applyMatrix3(t),this.setXY(e,ll.x,ll.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nl&&(t.usage=this.usage),t}};var Ca=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ra=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ly=0,Jn=new Ot,Df=new we,so=new I,zn=new ge,fa=new ge,$e=new I,Ee=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?Ra:Ca)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Df.lookAt(t),Df.updateMatrix(),this.applyMatrix4(Df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];zn.setFromBufferAttribute(s),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];fa.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(zn.min,fa.min),zn.expandByPoint($e),$e.addVectors(zn.max,fa.max),zn.expandByPoint($e)):(zn.expandByPoint(fa.min),zn.expandByPoint(fa.max))}zn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)$e.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared($e));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)$e.fromBufferAttribute(a,l),c&&(so.fromBufferAttribute(t,l),$e.add(so)),r=Math.max(r,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new I,c[S]=new I;let l=new I,u=new I,f=new I,h=new nt,d=new nt,g=new nt,x=new I,m=new I;function p(S,b,M){l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),h.fromBufferAttribute(s,S),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),u.sub(l),f.sub(l),d.sub(h),g.sub(h);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[S].add(x),a[b].add(x),a[M].add(x),c[S].add(m),c[b].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let S=0,b=v.length;S<b;++S){let M=v[S],R=M.start,D=M.count;for(let U=R,N=R+D;U<N;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new I,_=new I,A=new I,T=new I;function w(S){A.fromBufferAttribute(r,S),T.copy(A);let b=a[S];y.copy(b),y.sub(A.multiplyScalar(A.dot(b))).normalize(),_.crossVectors(T,b);let R=_.dot(c[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,R)}for(let S=0,b=v.length;S<b;++S){let M=v[S],R=M.start,D=M.count;for(let U=R,N=R+D;U<N;U+=3)w(t.getX(U+0)),w(t.getX(U+1)),w(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new I,s=new I,o=new I,a=new I,c=new I,l=new I,u=new I,f=new I;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)h[g++]=l[d++]}return new xe(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=t(h,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let r=t.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(e))}let s=t.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dm=new Ot,Qr=new gr,ul=new sn,Lm=new I,hl=new I,fl=new I,dl=new I,Lf=new I,pl=new I,Um=new I,ml=new I,te=class extends we{constructor(t=new Ee,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){pl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],f=s[c];u!==0&&(Lf.fromBufferAttribute(f,t),o?pl.addScaledVector(Lf,u):pl.addScaledVector(Lf.sub(e),u))}e.add(pl)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),Qr.copy(t.ray).recast(t.near),!(ul.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(ul,Lm)===null||Qr.origin.distanceToSquared(Lm)>(t.far-t.near)**2))&&(Dm.copy(s).invert(),Qr.copy(t.ray).applyMatrix4(Dm),!(n.boundingBox!==null&&Qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qr)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,A=y;_<A;_+=3){let T=a.getX(_),w=a.getX(_+1),S=a.getX(_+2);r=gl(this,p,t,n,l,u,f,T,w,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);r=gl(this,o,t,n,l,u,f,v,y,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,A=y;_<A;_+=3){let T=_,w=_+1,S=_+2;r=gl(this,p,t,n,l,u,f,T,w,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;r=gl(this,o,t,n,l,u,f,v,y,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Uy(i,t,e,n,r,s,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===$n,a),c===null)return null;ml.copy(a),ml.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ml);return l<e.near||l>e.far?null:{distance:l,point:ml.clone(),object:i}}function gl(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,hl),i.getVertexPosition(c,fl),i.getVertexPosition(l,dl);let u=Uy(i,t,e,n,hl,fl,dl,Um);if(u){let f=new I;rn.getBarycoord(Um,hl,fl,dl,f),r&&(u.uv=rn.getInterpolatedAttribute(r,a,c,l,f,new nt)),s&&(u.uv1=rn.getInterpolatedAttribute(s,a,c,l,f,new nt)),o&&(u.normal=rn.getInterpolatedAttribute(o,a,c,l,f,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new I,materialIndex:0};rn.getNormal(hl,fl,dl,h.normal),u.face=h,u.barycoord=f}return u}var Sn=class i extends Ee{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function g(x,m,p,v,y,_,A,T,w,S,b){let M=_/w,R=A/S,D=_/2,U=A/2,N=T/2,z=w+1,F=S+1,Z=0,H=0,K=new I;for(let rt=0;rt<F;rt++){let dt=rt*R-U;for(let wt=0;wt<z;wt++){let ct=wt*M-D;K[x]=ct*v,K[m]=dt*y,K[p]=N,l.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[p]=T>0?1:-1,u.push(K.x,K.y,K.z),f.push(wt/w),f.push(1-rt/S),Z+=1}}for(let rt=0;rt<S;rt++)for(let dt=0;dt<w;dt++){let wt=h+dt+z*rt,ct=h+dt+z*(rt+1),V=h+(dt+1)+z*(rt+1),Y=h+(dt+1)+z*rt;c.push(wt,ct,Y),c.push(ct,V,Y),H+=6}a.addGroup(d,H,b),d+=H,h+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let r in n)t[r]=n[r]}return t}function Ny(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Xg={clone:_s,merge:gn},Fy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,By=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fy,this.fragmentShader=By,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Ny(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ia=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},dr=new I,Nm=new nt,Fm=new nt,nn=class extends Ia{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(dr.x,dr.y).multiplyScalar(-t/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dr.x,dr.y).multiplyScalar(-t/dr.z)}getViewSize(t,e){return this.getViewBounds(t,Nm,Fm),e.subVectors(Fm,Nm)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(va*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},oo=-90,ao=1,Ol=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nn(oo,ao,t,e);r.layers=this.layers,this.add(r);let s=new nn(oo,ao,t,e);s.layers=this.layers,this.add(s);let o=new nn(oo,ao,t,e);o.layers=this.layers,this.add(o);let a=new nn(oo,ao,t,e);a.layers=this.layers,this.add(a);let c=new nn(oo,ao,t,e);c.layers=this.layers,this.add(c);let l=new nn(oo,ao,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Pa=class extends pn{constructor(t,e,n,r,s,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zl=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Pa(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Sn(5,5,5),s=new Ne({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:$i});s.uniforms.tEquirect.value=e;let o=new te(r,s),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=Xe),new Ol(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},bi=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Oy={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Oy)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Da=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var La=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ua=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nl,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new I,To=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ci(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wi=class extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},co,da=new I,lo=new I,uo=new I,ho=new nt,pa=new nt,qg=new Ot,xl=new I,ma=new I,_l=new I,Bm=new nt,Uf=new nt,Om=new nt,Ji=class extends we{constructor(t=new wi){if(super(),this.isSprite=!0,this.type="Sprite",co===void 0){co=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ua(e,5);co.setIndex([0,1,2,0,2,3]),co.setAttribute("position",new To(n,3,0,!1)),co.setAttribute("uv",new To(n,2,3,!1))}this.geometry=co,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lo.setFromMatrixScale(this.matrixWorld),qg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),uo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lo.multiplyScalar(-uo.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;yl(xl.set(-.5,-.5,0),uo,o,lo,r,s),yl(ma.set(.5,-.5,0),uo,o,lo,r,s),yl(_l.set(.5,.5,0),uo,o,lo,r,s),Bm.set(0,0),Uf.set(1,0),Om.set(1,1);let a=t.ray.intersectTriangle(xl,ma,_l,!1,da);if(a===null&&(yl(ma.set(-.5,.5,0),uo,o,lo,r,s),Uf.set(0,1),a=t.ray.intersectTriangle(xl,_l,ma,!1,da),a===null))return;let c=t.ray.origin.distanceTo(da);c<t.near||c>t.far||e.push({distance:c,point:da.clone(),uv:rn.getInterpolation(da,xl,ma,_l,Bm,Uf,Om,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function yl(i,t,e,n,r,s){ho.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(pa.x=s*ho.x-r*ho.y,pa.y=r*ho.x+s*ho.y):pa.copy(ho),i.copy(t),i.x+=pa.x,i.y+=pa.y,i.applyMatrix4(qg)}var pr=class extends pn{constructor(t=null,e=1,n=1,r,s,o,a,c,l=Pn,u=Pn,f,h){super(null,o,a,c,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends xe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fo=new Ot,zm=new Ot,vl=[],km=new ge,zy=new Ot,ga=new te,xa=new sn,Ti=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,zy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ge),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fo),km.copy(t.boundingBox).applyMatrix4(fo),this.boundingBox.union(km)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fo),xa.copy(t.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),t.ray.intersectsSphere(xa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,fo),zm.multiplyMatrices(n,fo),ga.matrixWorld=zm,ga.raycast(t,vl);for(let o=0,a=vl.length;o<a;o++){let c=vl[o];c.instanceId=s,c.object=this,e.push(c)}vl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(r*this.count),r,this.count,Lo,on));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nf=new I,ky=new I,Vy=new Yt,In=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Nf.subVectors(n,e).cross(ky.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Nf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vy.getNormalMatrix(t),r=this.coplanarPoint(Nf).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new sn,Ml=new I,cs=class{constructor(t=new In,e=new In,n=new In,r=new In,s=new In,o=new In){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){let n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],f=r[6],h=r[7],d=r[8],g=r[9],x=r[10],m=r[11],p=r[12],v=r[13],y=r[14],_=r[15];if(n[0].setComponents(c-s,h-l,m-d,_-p).normalize(),n[1].setComponents(c+s,h+l,m+d,_+p).normalize(),n[2].setComponents(c+o,h+u,m+g,_+v).normalize(),n[3].setComponents(c-o,h-u,m-g,_-v).normalize(),n[4].setComponents(c-a,h-f,m-x,_-y).normalize(),e===Mi)n[5].setComponents(c+a,h+f,m+x,_+y).normalize();else if(e===Aa)n[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Ml.x=r.normal.x>0?t.max.x:t.min.x,Ml.y=r.normal.y>0?t.max.y:t.min.y,Ml.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ff(i,t){return i-t}function Gy(i,t){return i.z-t.z}function Hy(i,t){return t.z-i.z}var Zf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=r}reset(){this.list.length=0,this.index=0}},Rn=new Ot,Wy=new Dt(1,1,1),Bf=new cs,bl=new ge,es=new sn,_a=new I,Vm=new I,Xy=new I,Of=new Zf,fn=new te,Sl=[];function qy(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let r=i.count;for(let s=0;s<r;s++)for(let o=0;o<n;o++)t.setComponent(s+e,o,i.getComponent(s,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function ns(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var Na=class extends te{constructor(t,e,n=e*2,r){super(new Ee,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new pr(e,t,t,Dn,on);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new pr(e,t,t,nc,Qi);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new pr(e,t,t,Dn,on);n.colorSpace=ie.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in t.attributes){let o=t.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(n*c),f=new xe(u,c,l);e.setAttribute(s,f)}if(t.getIndex()!==null){let s=n>65535?new Uint32Array(r):new Uint16Array(r);e.setIndex(new xe(s,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=t.getAttribute(n),s=e.getAttribute(n);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ge);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,r=e.length;n<r;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,Rn),this.getBoundingBoxAt(s,bl).applyMatrix4(Rn),t.union(bl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,r=e.length;n<r;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,Rn),this.getBoundingSphereAt(s,es).applyMatrix4(Rn),t.union(es)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Ff),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=n):(r=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;Rn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(Wy.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?o.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Ff),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,t),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,r=n.getIndex()!==null,s=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(r&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let f=e.getAttribute(u),h=n.getAttribute(u);qy(f,h,c);let d=f.itemSize;for(let g=f.count,x=l;g<x;g++){let m=c+g;for(let p=0;p<d;p++)h.setComponent(m,p,0)}h.needsUpdate=!0,h.addUpdateRange(c*d,l*d)}if(r){let u=a.indexStart,f=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let h=0;h<o.count;h++)s.setX(u+h,c+o.getX(h));for(let h=o.count,d=f;h<d;h++)s.setX(u+h,c);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let r=0,s=n.length;r<s;r++)n[r].active&&n[r].geometryIndex===t&&this.deleteInstance(r);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,r=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=r[o],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==e){let{indexStart:u,vertexStart:f,reservedIndexCount:h}=l,d=s.index,g=d.array,x=t-f;for(let m=u;m<u+h;m++)g[m]=g[m]+x;d.array.copyWithin(e,u,u+h),d.addUpdateRange(e,h),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:u,reservedVertexCount:f}=l,h=s.attributes;for(let d in h){let g=h[d],{array:x,itemSize:m}=g;x.copyWithin(t*m,u*m,(u+f)*m),g.addUpdateRange(t*m,f*m)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[t];if(r.boundingBox===null){let s=new ge,o=n.index,a=n.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let u=c;o&&(u=o.getX(u)),s.expandByPoint(_a.fromBufferAttribute(a,u))}r.boundingBox=s}return e.copy(r.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[t];if(r.boundingSphere===null){let s=new sn;this.getBoundingBoxAt(t,bl),bl.getCenter(s.center);let o=n.index,a=n.attributes.position,c=0;for(let l=r.start,u=r.start+r.count;l<u;l++){let f=l;o&&(f=o.getX(f)),_a.fromBufferAttribute(a,f),c=Math.max(c,s.center.distanceToSquared(_a))}s.radius=Math.sqrt(c),r.boundingSphere=s}return e.copy(r.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,r=this._matricesTexture.image.data;return e.toArray(r,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Ff);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let r=new Int32Array(t),s=new Int32Array(t);ns(this._multiDrawCounts,r),ns(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),ns(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),ns(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),ns(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ee,this._initializeGeometry(s));let o=this.geometry;s.index&&ns(s.index.array,o.index.array);for(let a in s.attributes)ns(s.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;fn.material=this.material,fn.geometry.index=o.index,fn.geometry.attributes=o.attributes,fn.geometry.boundingBox===null&&(fn.geometry.boundingBox=new ge),fn.geometry.boundingSphere===null&&(fn.geometry.boundingSphere=new sn);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,u=r[l];fn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,fn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,fn.geometry.boundingBox),this.getBoundingSphereAt(l,fn.geometry.boundingSphere),fn.raycast(t,Sl);for(let f=0,h=Sl.length;f<h;f++){let d=Sl[f];d.object=this,d.batchId=a,e.push(d)}Sl.length=0}fn.material=null,fn.geometry.index=null,fn.geometry.attributes={},fn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,f=this._geometryInfo,h=this.perObjectFrustumCulled,d=this._indirectTexture,g=d.image.data;h&&(Rn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Bf.setFromProjectionMatrix(Rn,t.coordinateSystem));let x=0;if(this.sortObjects){Rn.copy(this.matrixWorld).invert(),_a.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Rn),Vm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Rn);for(let v=0,y=c.length;v<y;v++)if(c[v].visible&&c[v].active){let _=c[v].geometryIndex;this.getMatrixAt(v,Rn),this.getBoundingSphereAt(_,es).applyMatrix4(Rn);let A=!1;if(h&&(A=!Bf.intersectsSphere(es)),!A){let T=f[_],w=Xy.subVectors(es.center,_a).dot(Vm);Of.push(T.start,T.count,w,v)}}let m=Of.list,p=this.customSort;p===null?m.sort(s.transparent?Hy:Gy):p.call(this,m,n);for(let v=0,y=m.length;v<y;v++){let _=m[v];l[x]=_.start*a,u[x]=_.count,g[x]=_.index,x++}Of.reset()}else for(let m=0,p=c.length;m<p;m++)if(c[m].visible&&c[m].active){let v=c[m].geometryIndex,y=!1;if(h&&(this.getMatrixAt(m,Rn),this.getBoundingSphereAt(v,es).applyMatrix4(Rn),y=!Bf.intersectsSphere(es)),!y){let _=f[v];l[x]=_.start*a,u[x]=_.count,g[x]=m,x++}}d.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(t,e,n,r,s,o){this.onBeforeRender(t,null,r,s,o)}};var Ao=class extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gm=new Ot,Jf=new gr,wl=new sn,Tl=new I,Fa=class extends we{constructor(t=new Ee,e=new Ao){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),wl.radius+=s,t.ray.intersectsSphere(wl)===!1)return;Gm.copy(r).invert(),Jf.copy(t.ray).applyMatrix4(Gm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=h,x=d;g<x;g++){let m=l.getX(g);Tl.fromBufferAttribute(f,m),Hm(Tl,m,c,r,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=h,x=d;g<x;g++)Tl.fromBufferAttribute(f,g),Hm(Tl,g,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Hm(i,t,e,n,r,s,o){let a=Jf.distanceSqToPoint(i);if(a<e){let c=new I;Jf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ba=class extends pn{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ls=class extends pn{constructor(t,e,n,r,s,o,a,c,l,u=rs){if(u!==rs&&u!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===rs&&(n=Qi),n===void 0&&u===as&&(n=xs),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pn,this.minFilter=c!==void 0?c:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new nt:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,r=[],s=[],o=[],a=new I,c=new Ot;for(let d=0;d<=t;d++){let g=d/t;r[d]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Kt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Kt(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Eo=class extends Gn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new nt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kl=class extends Eo{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wd(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Al=new I,zf=new wd,kf=new wd,Vf=new wd,Vl=class extends Gn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new I){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Al.subVectors(r[0],r[1]).add(r[0]),l=Al);let f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Al.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Al),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zf.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,x,m),kf.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,x,m),Vf.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(zf.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),kf.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Vf.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(zf.calc(c),kf.calc(c),Vf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new I().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wm(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Yy(i,t){let e=1-i;return e*e*t}function Zy(i,t){return 2*(1-i)*i*t}function Jy(i,t){return i*i*t}function ba(i,t,e,n){return Yy(i,t)+Zy(i,e)+Jy(i,n)}function $y(i,t){let e=1-i;return e*e*e*t}function Ky(i,t){let e=1-i;return 3*e*e*i*t}function jy(i,t){return 3*(1-i)*i*i*t}function Qy(i,t){return i*i*i*t}function Sa(i,t,e,n,r){return $y(i,t)+Ky(i,e)+jy(i,n)+Qy(i,r)}var Oa=class extends Gn{constructor(t=new nt,e=new nt,n=new nt,r=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new nt){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Sa(t,r.x,s.x,o.x,a.x),Sa(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends Gn{constructor(t=new I,e=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new I){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Sa(t,r.x,s.x,o.x,a.x),Sa(t,r.y,s.y,o.y,a.y),Sa(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends Gn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends Gn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Gn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ba(t,r.x,s.x,o.x),ba(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},us=class extends Gn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ba(t,r.x,s.x,o.x),ba(t,r.y,s.y,o.y),ba(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Wm(a,c.x,l.x,u.x,f.x),Wm(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new nt().fromArray(r))}return this}},Wl=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:Vl,CubicBezierCurve:Oa,CubicBezierCurve3:Gl,EllipseCurve:Eo,LineCurve:za,LineCurve3:Hl,QuadraticBezierCurve:ka,QuadraticBezierCurve3:us,SplineCurve:Va}),Xl=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Wl[r.type]().fromJSON(r))}return this}},Ga=class extends Xl{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new za(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new ka(this.currentPoint.clone(),new nt(t,e),new nt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){let a=new Oa(this.currentPoint.clone(),new nt(t,e),new nt(n,r),new nt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Va(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){let l=new Eo(t,e,n,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var mn=class i extends Ee{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function v(){let _=new I,A=new I,T=0,w=(e-t)/n;for(let S=0;S<=s;S++){let b=[],M=S/s,R=M*(e-t)+t;for(let D=0;D<=r;D++){let U=D/r,N=U*c+a,z=Math.sin(N),F=Math.cos(N);A.x=R*z,A.y=-M*n+m,A.z=R*F,f.push(A.x,A.y,A.z),_.set(z,w,F).normalize(),h.push(_.x,_.y,_.z),d.push(U,1-M),b.push(g++)}x.push(b)}for(let S=0;S<r;S++)for(let b=0;b<s;b++){let M=x[b][S],R=x[b+1][S],D=x[b+1][S+1],U=x[b][S+1];(t>0||b!==0)&&(u.push(M,R,U),T+=3),(e>0||b!==s-1)&&(u.push(R,D,U),T+=3)}l.addGroup(p,T,0),p+=T}function y(_){let A=g,T=new nt,w=new I,S=0,b=_===!0?t:e,M=_===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,m*M,0),h.push(0,M,0),d.push(.5,.5),g++;let R=g;for(let D=0;D<=r;D++){let N=D/r*c+a,z=Math.cos(N),F=Math.sin(N);w.x=b*F,w.y=m*M,w.z=b*z,f.push(w.x,w.y,w.z),h.push(0,M,0),T.x=z*.5+.5,T.y=F*.5*M+.5,d.push(T.x,T.y),g++}for(let D=0;D<r;D++){let U=A+D,N=R+D;_===!0?u.push(N,N+1,U):u.push(N+1,N,U),S+=3}l.addGroup(p,S,_===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ql=class i extends Ee{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(s.slice(),3)),this.setAttribute("uv",new Qt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new I,_=new I,A=new I;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],_),d(e[T+2],A),c(y,_,A,v)}function c(v,y,_,A){let T=A+1,w=[];for(let S=0;S<=T;S++){w[S]=[];let b=v.clone().lerp(_,S/T),M=y.clone().lerp(_,S/T),R=T-S;for(let D=0;D<=R;D++)D===0&&S===T?w[S][D]=b:w[S][D]=b.clone().lerp(M,D/R)}for(let S=0;S<T;S++)for(let b=0;b<2*(T-S)-1;b++){let M=Math.floor(b/2);b%2===0?(h(w[S][M+1]),h(w[S+1][M]),h(w[S][M])):(h(w[S][M+1]),h(w[S+1][M+1]),h(w[S+1][M]))}}function l(v){let y=new I;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(v),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function u(){let v=new I;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];let _=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;o.push(_,1-A)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],A=o[v+4],T=Math.max(y,_,A),w=Math.min(y,_,A);T>.9&&w<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let v=new I,y=new I,_=new I,A=new I,T=new nt,w=new nt,S=new nt;for(let b=0,M=0;b<s.length;b+=9,M+=6){v.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),_.set(s[b+6],s[b+7],s[b+8]),T.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),A.copy(v).add(y).add(_).divideScalar(3);let R=m(A);x(T,M+0,v,R),x(w,M+2,y,R),x(S,M+4,_,R)}}function x(v,y,_,A){A<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},yr=class i extends ql{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Co=class extends Ga{constructor(t){super(t),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Ga().fromJSON(r))}return this}},$f=class{static triangulate(t,e,n=2){let r=e&&e.length,s=r?e[0]*n:t.length,o=Yg(t,0,s,n,!0),a=[];if(!o||o.next===o.prev)return a;let c,l,u,f,h,d,g;if(r&&(o=rv(t,e,o,n)),t.length>80*n){c=u=t[0],l=f=t[1];for(let x=n;x<s;x+=n)h=t[x],d=t[x+1],h<c&&(c=h),d<l&&(l=d),h>u&&(u=h),d>f&&(f=d);g=Math.max(u-c,f-l),g=g!==0?32767/g:0}return Ha(o,a,n,c,l,g,0),a}};function Yg(i,t,e,n,r){let s,o;if(r===mv(i,t,e,n)>0)for(s=t;s<e;s+=n)o=Xm(s,i[s],i[s+1],o);else for(s=e-n;s>=t;s-=n)o=Xm(s,i[s],i[s+1],o);return o&&$u(o,o.next)&&(Xa(o),o=o.next),o}function hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($u(e,e.next)||Re(e.prev,e,e.next)===0)){if(Xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ha(i,t,e,n,r,s,o){if(!i)return;!o&&s&&lv(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?ev(i,n,r,s):tv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Xa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=nv(hs(i),t,e),Ha(i,t,e,n,r,s,2)):o===2&&iv(i,t,e,n,r,s):Ha(hs(i),t,e,n,r,s,1);break}}}function tv(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=r<s?r<o?r:o:s<o?s:o,f=a<c?a<l?a:l:c<l?c:l,h=r>s?r>o?r:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&po(r,a,s,c,o,l,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ev(i,t,e,n){let r=i.prev,s=i,o=i.next;if(Re(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,h=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<f?u<h?u:h:f<h?f:h,x=a>c?a>l?a:l:c>l?c:l,m=u>f?u>h?u:h:f>h?f:h,p=Kf(d,g,t,e,n),v=Kf(x,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&po(a,u,c,f,l,h,y.x,y.y)&&Re(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&po(a,u,c,f,l,h,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&po(a,u,c,f,l,h,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&po(a,u,c,f,l,h,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function nv(i,t,e){let n=i;do{let r=n.prev,s=n.next.next;!$u(r,s)&&Zg(r,n,n.next,s)&&Wa(r,s)&&Wa(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Xa(n),Xa(n.next),n=i=s),n=n.next}while(n!==i);return hs(n)}function iv(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fv(o,a)){let c=Jg(o,a);o=hs(o,o.next),c=hs(c,c.next),Ha(o,t,e,n,r,s,0),Ha(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function rv(i,t,e,n){let r=[],s,o,a,c,l;for(s=0,o=t.length;s<o;s++)a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Yg(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(hv(l));for(r.sort(sv),s=0;s<r.length;s++)e=ov(r[s],e);return e}function sv(i,t){return i.x-t.x}function ov(i,t){let e=av(i,t);if(!e)return t;let n=Jg(e,i);return hs(n,n.next),hs(e,e.next)}function av(i,t){let e=t,n=-1/0,r,s=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=s&&h>n&&(n=h,r=e.x<e.next.x?e:e.next,h===s))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,c=r.x,l=r.y,u=1/0,f;e=r;do s>=e.x&&e.x>=c&&s!==e.x&&po(o<l?s:n,o,c,l,o<l?n:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),Wa(e,i)&&(f<u||f===u&&(e.x>r.x||e.x===r.x&&cv(r,e)))&&(r=e,u=f)),e=e.next;while(e!==a);return r}function cv(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function lv(i,t,e,n){let r=i;do r.z===0&&(r.z=Kf(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,uv(r)}function uv(i){let t,e,n,r,s,o,a,c,l=1;do{for(e=i,i=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,l*=2}while(o>1);return i}function Kf(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function po(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function fv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dv(i,t)&&(Wa(i,t)&&Wa(t,i)&&pv(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||$u(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $u(i,t){return i.x===t.x&&i.y===t.y}function Zg(i,t,e,n){let r=Cl(Re(i,t,e)),s=Cl(Re(i,t,n)),o=Cl(Re(e,n,i)),a=Cl(Re(e,n,t));return!!(r!==s&&o!==a||r===0&&El(i,e,t)||s===0&&El(i,n,t)||o===0&&El(e,i,n)||a===0&&El(e,t,n))}function El(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Cl(i){return i>0?1:i<0?-1:0}function dv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wa(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function pv(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jg(i,t){let e=new jf(i.i,i.x,i.y),n=new jf(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Xm(i,t,e,n){let r=new jf(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jf(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mv(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var go=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];qm(t),Ym(n,t);let o=t.length;e.forEach(qm);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Ym(n,e[c]);let a=$f.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function qm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ym(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var qa=class i extends Ee{constructor(t=new Co([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Qt(r,3)),this.setAttribute("uv",new Qt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:gv,y,_=!1,A,T,w,S;p&&(y=p.getSpacedPoints(u),_=!0,h=!1,A=p.computeFrenetFrames(u,!1),T=new I,w=new I,S=new I),h||(m=0,d=0,g=0,x=0);let b=a.extractPoints(l),M=b.shape,R=b.holes;if(!go.isClockWise(M)){M=M.reverse();for(let j=0,tt=R.length;j<tt;j++){let L=R[j];go.isClockWise(L)&&(R[j]=L.reverse())}}let U=go.triangulateShape(M,R),N=M;for(let j=0,tt=R.length;j<tt;j++){let L=R[j];M=M.concat(L)}function z(j,tt,L){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(tt,L)}let F=M.length,Z=U.length;function H(j,tt,L){let Lt,st,Tt,ht=j.x-tt.x,zt=j.y-tt.y,yt=L.x-j.x,P=L.y-j.y,E=ht*ht+zt*zt,G=ht*P-zt*yt;if(Math.abs(G)>Number.EPSILON){let J=Math.sqrt(E),et=Math.sqrt(yt*yt+P*P),$=tt.x-zt/J,Pt=tt.y+ht/J,mt=L.x-P/et,St=L.y+yt/et,jt=((mt-$)*P-(St-Pt)*yt)/(ht*P-zt*yt);Lt=$+ht*jt-j.x,st=Pt+zt*jt-j.y;let at=Lt*Lt+st*st;if(at<=2)return new nt(Lt,st);Tt=Math.sqrt(at/2)}else{let J=!1;ht>Number.EPSILON?yt>Number.EPSILON&&(J=!0):ht<-Number.EPSILON?yt<-Number.EPSILON&&(J=!0):Math.sign(zt)===Math.sign(P)&&(J=!0),J?(Lt=-zt,st=ht,Tt=Math.sqrt(E)):(Lt=ht,st=zt,Tt=Math.sqrt(E/2))}return new nt(Lt/Tt,st/Tt)}let K=[];for(let j=0,tt=N.length,L=tt-1,Lt=j+1;j<tt;j++,L++,Lt++)L===tt&&(L=0),Lt===tt&&(Lt=0),K[j]=H(N[j],N[L],N[Lt]);let rt=[],dt,wt=K.concat();for(let j=0,tt=R.length;j<tt;j++){let L=R[j];dt=[];for(let Lt=0,st=L.length,Tt=st-1,ht=Lt+1;Lt<st;Lt++,Tt++,ht++)Tt===st&&(Tt=0),ht===st&&(ht=0),dt[Lt]=H(L[Lt],L[Tt],L[ht]);rt.push(dt),wt=wt.concat(dt)}for(let j=0;j<m;j++){let tt=j/m,L=d*Math.cos(tt*Math.PI/2),Lt=g*Math.sin(tt*Math.PI/2)+x;for(let st=0,Tt=N.length;st<Tt;st++){let ht=z(N[st],K[st],Lt);it(ht.x,ht.y,-L)}for(let st=0,Tt=R.length;st<Tt;st++){let ht=R[st];dt=rt[st];for(let zt=0,yt=ht.length;zt<yt;zt++){let P=z(ht[zt],dt[zt],Lt);it(P.x,P.y,-L)}}}let ct=g+x;for(let j=0;j<F;j++){let tt=h?z(M[j],wt[j],ct):M[j];_?(w.copy(A.normals[0]).multiplyScalar(tt.x),T.copy(A.binormals[0]).multiplyScalar(tt.y),S.copy(y[0]).add(w).add(T),it(S.x,S.y,S.z)):it(tt.x,tt.y,0)}for(let j=1;j<=u;j++)for(let tt=0;tt<F;tt++){let L=h?z(M[tt],wt[tt],ct):M[tt];_?(w.copy(A.normals[j]).multiplyScalar(L.x),T.copy(A.binormals[j]).multiplyScalar(L.y),S.copy(y[j]).add(w).add(T),it(S.x,S.y,S.z)):it(L.x,L.y,f/u*j)}for(let j=m-1;j>=0;j--){let tt=j/m,L=d*Math.cos(tt*Math.PI/2),Lt=g*Math.sin(tt*Math.PI/2)+x;for(let st=0,Tt=N.length;st<Tt;st++){let ht=z(N[st],K[st],Lt);it(ht.x,ht.y,f+L)}for(let st=0,Tt=R.length;st<Tt;st++){let ht=R[st];dt=rt[st];for(let zt=0,yt=ht.length;zt<yt;zt++){let P=z(ht[zt],dt[zt],Lt);_?it(P.x,P.y+y[u-1].y,y[u-1].x+L):it(P.x,P.y,f+L)}}}V(),Y();function V(){let j=r.length/3;if(h){let tt=0,L=F*tt;for(let Lt=0;Lt<Z;Lt++){let st=U[Lt];bt(st[2]+L,st[1]+L,st[0]+L)}tt=u+m*2,L=F*tt;for(let Lt=0;Lt<Z;Lt++){let st=U[Lt];bt(st[0]+L,st[1]+L,st[2]+L)}}else{for(let tt=0;tt<Z;tt++){let L=U[tt];bt(L[2],L[1],L[0])}for(let tt=0;tt<Z;tt++){let L=U[tt];bt(L[0]+F*u,L[1]+F*u,L[2]+F*u)}}n.addGroup(j,r.length/3-j,0)}function Y(){let j=r.length/3,tt=0;ut(N,tt),tt+=N.length;for(let L=0,Lt=R.length;L<Lt;L++){let st=R[L];ut(st,tt),tt+=st.length}n.addGroup(j,r.length/3-j,1)}function ut(j,tt){let L=j.length;for(;--L>=0;){let Lt=L,st=L-1;st<0&&(st=j.length-1);for(let Tt=0,ht=u+m*2;Tt<ht;Tt++){let zt=F*Tt,yt=F*(Tt+1),P=tt+Lt+zt,E=tt+st+zt,G=tt+st+yt,J=tt+Lt+yt;Ut(P,E,G,J)}}}function it(j,tt,L){c.push(j),c.push(tt),c.push(L)}function bt(j,tt,L){_t(j),_t(tt),_t(L);let Lt=r.length/3,st=v.generateTopUV(n,r,Lt-3,Lt-2,Lt-1);Xt(st[0]),Xt(st[1]),Xt(st[2])}function Ut(j,tt,L,Lt){_t(j),_t(tt),_t(Lt),_t(tt),_t(L),_t(Lt);let st=r.length/3,Tt=v.generateSideWallUV(n,r,st-6,st-3,st-2,st-1);Xt(Tt[0]),Xt(Tt[1]),Xt(Tt[3]),Xt(Tt[1]),Xt(Tt[2]),Xt(Tt[3])}function _t(j){r.push(c[j*3+0]),r.push(c[j*3+1]),r.push(c[j*3+2])}function Xt(j){s.push(j.x),s.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xv(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Wl[r.type]().fromJSON(r)),new i(n,t.options)}},gv={generateTopUV:function(i,t,e,n,r){let s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new nt(s,o),new nt(a,c),new nt(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[r*3],d=t[r*3+1],g=t[r*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new nt(o,1-c),new nt(l,1-f),new nt(h,1-g),new nt(x,1-p)]:[new nt(a,1-c),new nt(u,1-f),new nt(d,1-g),new nt(m,1-p)]}};function xv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fe=class i extends Ee{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,f=t/a,h=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*h-o;for(let y=0;y<l;y++){let _=y*f-s;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,_=v+l*(p+1),A=v+1+l*(p+1),T=v+1+l*p;d.push(y,_,T),d.push(_,A,T)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ui=class i extends Ee{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new I,h=new I,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let T=A/e;f.x=-t*Math.cos(r+T*s)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(r+T*s)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(T+_,1-y),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=u[p][v+1],_=u[p][v],A=u[p+1][v],T=u[p+1][v+1];(p!==0||o>0)&&d.push(y,_,T),(p!==n-1||c<Math.PI)&&d.push(_,A,T)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ya=class i extends Ee{constructor(t=new us(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new nt,u=new I,f=[],h=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function x(){for(let y=0;y<e;y++)m(y);m(s===!1?e:0),v(),p()}function m(y){u=t.getPointAt(y/e,u);let _=o.normals[y],A=o.binormals[y];for(let T=0;T<=r;T++){let w=T/r*Math.PI*2,S=Math.sin(w),b=-Math.cos(w);c.x=b*_.x+S*A.x,c.y=b*_.y+S*A.y,c.z=b*_.z+S*A.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=r;_++){let A=(r+1)*(y-1)+(_-1),T=(r+1)*y+(_-1),w=(r+1)*y+_,S=(r+1)*(y-1)+_;g.push(A,T,S),g.push(T,w,S)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=r;_++)l.x=y/e,l.y=_/r,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var wn=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ju,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Kn=class extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ju,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yl=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rl(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _v(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fs=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jl=class extends fs{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wf,endingEnd:Wf}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xf:s=t,a=2*e-n;break;case qf:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xf:o=t,c=2*n-e;break;case qf:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(r-e),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let A=0;A!==a;++A)s[A]=p*o[u+A]+v*o[l+A]+y*o[c+A]+_*o[f+A];return s}},$l=class extends fs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(r-e),f=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*f+o[c+h]*u;return s}},Kl=class extends fs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},jn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rl(e,this.TimeBufferType),this.values=Rl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rl(t.times,Array),values:Rl(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wa:e=this.InterpolantFactoryMethodDiscrete;break;case Ul:e=this.InterpolantFactoryMethodLinear;break;case Pl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&_v(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pl,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(r)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[h+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Ul;var vr=class extends jn{constructor(t,e,n){super(t,e,n)}};vr.prototype.ValueTypeName="bool";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=wa;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends jn{};jl.prototype.ValueTypeName="color";var Ql=class extends jn{};Ql.prototype.ValueTypeName="number";var tu=class extends fs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let u=l+a;l!==u;l+=4)kn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Za=class extends jn{InterpolantFactoryMethodLinear(t){return new tu(this.times,this.values,this.getValueSize(),t)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends jn{constructor(t,e,n){super(t,e,n)}};Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=wa;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var eu=class extends jn{};eu.prototype.ValueTypeName="vector";var Ja={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nu=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},$g=new nu,br=class{constructor(t){this.manager=t!==void 0?t:$g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};br.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},Qf=class extends Error{constructor(t,e){super(t),this.response=e}},iu=class extends br{constructor(t){super(t)}load(t,e,n,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Ja.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Wi[t]!==void 0){Wi[t].push({onLoad:e,onProgress:n,onError:r});return}Wi[t]=[],Wi[t].push({onLoad:e,onProgress:n,onError:r});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Wi[t],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){f.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,w=u.length;T<w;T++){let S=u[T];S.onProgress&&S.onProgress(A)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Qf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Ja.add(t,l);let u=Wi[t];delete Wi[t];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Wi[t];if(u===void 0)throw this.manager.itemError(t),l;delete Wi[t];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var ru=class extends br{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Ja.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;let a=vo("img");function c(){u(),Ja.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(f){u(),r&&r(f),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}};var $a=class extends br{constructor(t){super(t)}load(t,e,n,r){let s=this,o=new pr,a=new iu(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(t,function(c){let l;try{l=s.parse(c)}catch(u){if(r!==void 0)r(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:vi,o.wrapT=l.wrapT!==void 0?l.wrapT:vi,o.magFilter=l.magFilter!==void 0?l.magFilter:Xe,o.minFilter=l.minFilter!==void 0?l.minFilter:Xe,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=ji),l.mipmapCount===1&&(o.minFilter=Xe),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,e&&e(o,l)},n,r),o}},ds=class extends br{constructor(t){super(t)}load(t,e,n,r){let s=new pn,o=new ru(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},Ro=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ka=class extends Ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gf=new Ot,Zm=new I,Jm=new I,su=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Zm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zm),Jm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jm),e.updateMatrixWorld(),Gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $m=new Ot,ya=new I,Hf=new I,td=class extends su{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ya.setFromMatrixPosition(t.matrixWorld),n.position.copy(ya),Hf.copy(n.position),Hf.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hf),n.updateMatrixWorld(),r.makeTranslation(-ya.x,-ya.y,-ya.z),$m.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($m)}},ja=class extends Ro{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ps=class extends Ia{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ed=class extends su{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Io=class extends Ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new ed}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ou=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var Td="\\[\\]\\.:\\/",yv=new RegExp("["+Td+"]","g"),Ad="[^"+Td+"]",vv="[^"+Td.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",Ad),bv=/(WCOD+)?/.source.replace("WCOD",vv),Sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ad),wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ad),Tv=new RegExp("^"+Mv+bv+Sv+wv+"$"),Av=["material","materials","bones","map"],nd=class{constructor(t,e,n){let r=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yv,"")}static parseTrackName(t){let e=Tv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Av.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=nd;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CT=new Float32Array(1);var Km=new Ot,Qa=class{constructor(t,e,n=0,r=1/0){this.ray=new gr(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new So,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Km.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Km),this}intersectObject(t,e=!0,n=[]){return id(t,this,n,e),n.sort(jm),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)id(t[r],this,n,e);return n.sort(jm),n}};function jm(i,t){return i.distance-t.distance}function id(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)id(s[o],t,e,!0)}}var Qm=new I,Il=new I,Tn=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Qm.subVectors(t,this.start),Il.subVectors(this.end,this.start);let n=Il.dot(Il),s=Il.dot(Qm)/n;return e&&(s=Kt(s,0,1)),s}closestPointToPoint(t,e,n){let r=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(r).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Ed(i,t,e,n){let r=Ev(n);switch(e){case fd:return i*t;case pd:return i*t;case md:return i*t*2;case Lo:return i*t/r.components*r.byteLength;case nc:return i*t/r.components*r.byteLength;case gd:return i*t*2/r.components*r.byteLength;case Mu:return i*t*2/r.components*r.byteLength;case dd:return i*t*3/r.components*r.byteLength;case Dn:return i*t*4/r.components*r.byteLength;case bu:return i*t*4/r.components*r.byteLength;case ic:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sc:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wu:case Au:return Math.max(i,16)*Math.max(t,8)/4;case Su:case Tu:return Math.max(i,8)*Math.max(t,8)/2;case Eu:case Cu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ru:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Du:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ou:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ku:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ac:case Wu:case Xu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xd:case qu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yu:case Zu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ev(i){switch(i){case Qn:case ld:return{byteLength:1,components:1};case Do:case ud:case Hn:return{byteLength:2,components:1};case yu:case vu:return{byteLength:2,components:4};case Qi:case _u:case on:return{byteLength:4,components:1};case hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function v0(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Pv(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Uv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ov=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Vv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,qv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,e1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,n1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,i1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",l1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,v1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,w1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,T1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,I1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,P1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,L1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,V1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,eM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,aM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,pM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_M=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,yM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,MM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,TM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,AM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,IM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,PM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,DM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,OM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,VM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,WM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,XM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,qM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$M=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,jM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,QM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,nb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ib=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ob=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ab=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ub=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:Dv,alphahash_pars_fragment:Lv,alphamap_fragment:Uv,alphamap_pars_fragment:Nv,alphatest_fragment:Fv,alphatest_pars_fragment:Bv,aomap_fragment:Ov,aomap_pars_fragment:zv,batching_pars_vertex:kv,batching_vertex:Vv,begin_vertex:Gv,beginnormal_vertex:Hv,bsdfs:Wv,iridescence_fragment:Xv,bumpmap_pars_fragment:qv,clipping_planes_fragment:Yv,clipping_planes_pars_fragment:Zv,clipping_planes_pars_vertex:Jv,clipping_planes_vertex:$v,color_fragment:Kv,color_pars_fragment:jv,color_pars_vertex:Qv,color_vertex:t1,common:e1,cube_uv_reflection_fragment:n1,defaultnormal_vertex:i1,displacementmap_pars_vertex:r1,displacementmap_vertex:s1,emissivemap_fragment:o1,emissivemap_pars_fragment:a1,colorspace_fragment:c1,colorspace_pars_fragment:l1,envmap_fragment:u1,envmap_common_pars_fragment:h1,envmap_pars_fragment:f1,envmap_pars_vertex:d1,envmap_physical_pars_fragment:w1,envmap_vertex:p1,fog_vertex:m1,fog_pars_vertex:g1,fog_fragment:x1,fog_pars_fragment:_1,gradientmap_pars_fragment:y1,lightmap_pars_fragment:v1,lights_lambert_fragment:M1,lights_lambert_pars_fragment:b1,lights_pars_begin:S1,lights_toon_fragment:T1,lights_toon_pars_fragment:A1,lights_phong_fragment:E1,lights_phong_pars_fragment:C1,lights_physical_fragment:R1,lights_physical_pars_fragment:I1,lights_fragment_begin:P1,lights_fragment_maps:D1,lights_fragment_end:L1,logdepthbuf_fragment:U1,logdepthbuf_pars_fragment:N1,logdepthbuf_pars_vertex:F1,logdepthbuf_vertex:B1,map_fragment:O1,map_pars_fragment:z1,map_particle_fragment:k1,map_particle_pars_fragment:V1,metalnessmap_fragment:G1,metalnessmap_pars_fragment:H1,morphinstance_vertex:W1,morphcolor_vertex:X1,morphnormal_vertex:q1,morphtarget_pars_vertex:Y1,morphtarget_vertex:Z1,normal_fragment_begin:J1,normal_fragment_maps:$1,normal_pars_fragment:K1,normal_pars_vertex:j1,normal_vertex:Q1,normalmap_pars_fragment:tM,clearcoat_normal_fragment_begin:eM,clearcoat_normal_fragment_maps:nM,clearcoat_pars_fragment:iM,iridescence_pars_fragment:rM,opaque_fragment:sM,packing:oM,premultiplied_alpha_fragment:aM,project_vertex:cM,dithering_fragment:lM,dithering_pars_fragment:uM,roughnessmap_fragment:hM,roughnessmap_pars_fragment:fM,shadowmap_pars_fragment:dM,shadowmap_pars_vertex:pM,shadowmap_vertex:mM,shadowmask_pars_fragment:gM,skinbase_vertex:xM,skinning_pars_vertex:_M,skinning_vertex:yM,skinnormal_vertex:vM,specularmap_fragment:MM,specularmap_pars_fragment:bM,tonemapping_fragment:SM,tonemapping_pars_fragment:wM,transmission_fragment:TM,transmission_pars_fragment:AM,uv_pars_fragment:EM,uv_pars_vertex:CM,uv_vertex:RM,worldpos_vertex:IM,background_vert:PM,background_frag:DM,backgroundCube_vert:LM,backgroundCube_frag:UM,cube_vert:NM,cube_frag:FM,depth_vert:BM,depth_frag:OM,distanceRGBA_vert:zM,distanceRGBA_frag:kM,equirect_vert:VM,equirect_frag:GM,linedashed_vert:HM,linedashed_frag:WM,meshbasic_vert:XM,meshbasic_frag:qM,meshlambert_vert:YM,meshlambert_frag:ZM,meshmatcap_vert:JM,meshmatcap_frag:$M,meshnormal_vert:KM,meshnormal_frag:jM,meshphong_vert:QM,meshphong_frag:tb,meshphysical_vert:eb,meshphysical_frag:nb,meshtoon_vert:ib,meshtoon_frag:rb,points_vert:sb,points_frag:ob,shadow_vert:ab,shadow_frag:cb,sprite_vert:lb,sprite_frag:ub},pt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Ei={basic:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:gn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:gn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:gn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:gn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:gn([pt.points,pt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:gn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:gn([pt.common,pt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:gn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:gn([pt.sprite,pt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:gn([pt.common,pt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:gn([pt.lights,pt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Ei.physical={uniforms:gn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Ku={r:0,b:0,g:0},ys=new Un,hb=new Ot;function fb(i,t,e,n,r,s,o){let a=new Dt(0),c=s===!0?0:1,l,u,f=null,h=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,A=g(y);A===null?p(a,c):A&&A.isColor&&(p(A,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===tc)?(u===void 0&&(u=new te(new Sn(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:_s(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ys.copy(_.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hb.makeRotationFromEuler(ys)),u.material.toneMapped=ie.getTransfer(A.colorSpace)!==me,(f!==A||h!==A.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=A,h=A.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new te(new Fe(2,2),new Ne({name:"BackgroundMaterial",uniforms:_s(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ie.getTransfer(A.colorSpace)!==me,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||h!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,h=A.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Ku,Sd(i)),n.buffers.color.setClear(Ku.r,Ku.g,Ku.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:v}}function db(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(M,R,D,U,N){let z=!1,F=f(U,D,R);s!==F&&(s=F,l(s.object)),z=d(M,U,D,N),z&&g(M,U,D,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(M,R,D,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,R,D){let U=D.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let z=N[R.id];z===void 0&&(z={},N[R.id]=z);let F=z[U];return F===void 0&&(F=h(c()),z[U]=F),F}function h(M){let R=[],D=[],U=[];for(let N=0;N<e;N++)R[N]=0,D[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,R,D,U){let N=s.attributes,z=R.attributes,F=0,Z=D.getAttributes();for(let H in Z)if(Z[H].location>=0){let rt=N[H],dt=z[H];if(dt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),rt===void 0||rt.attribute!==dt||dt&&rt.data!==dt.data)return!0;F++}return s.attributesNum!==F||s.index!==U}function g(M,R,D,U){let N={},z=R.attributes,F=0,Z=D.getAttributes();for(let H in Z)if(Z[H].location>=0){let rt=z[H];rt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));let dt={};dt.attribute=rt,rt&&rt.data&&(dt.data=rt.data),N[H]=dt,F++}s.attributes=N,s.attributesNum=F,s.index=U}function x(){let M=s.newAttributes;for(let R=0,D=M.length;R<D;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let D=s.newAttributes,U=s.enabledAttributes,N=s.attributeDivisors;D[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),N[M]!==R&&(i.vertexAttribDivisor(M,R),N[M]=R)}function v(){let M=s.newAttributes,R=s.enabledAttributes;for(let D=0,U=R.length;D<U;D++)R[D]!==M[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function y(M,R,D,U,N,z,F){F===!0?i.vertexAttribIPointer(M,R,D,N,z):i.vertexAttribPointer(M,R,D,U,N,z)}function _(M,R,D,U){x();let N=U.attributes,z=D.getAttributes(),F=R.defaultAttributeValues;for(let Z in z){let H=z[Z];if(H.location>=0){let K=N[Z];if(K===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let rt=K.normalized,dt=K.itemSize,wt=t.get(K);if(wt===void 0)continue;let ct=wt.buffer,V=wt.type,Y=wt.bytesPerElement,ut=V===i.INT||V===i.UNSIGNED_INT||K.gpuType===_u;if(K.isInterleavedBufferAttribute){let it=K.data,bt=it.stride,Ut=K.offset;if(it.isInstancedInterleavedBuffer){for(let _t=0;_t<H.locationSize;_t++)p(H.location+_t,it.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let _t=0;_t<H.locationSize;_t++)m(H.location+_t);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let _t=0;_t<H.locationSize;_t++)y(H.location+_t,dt/H.locationSize,V,rt,bt*Y,(Ut+dt/H.locationSize*_t)*Y,ut)}else{if(K.isInstancedBufferAttribute){for(let it=0;it<H.locationSize;it++)p(H.location+it,K.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let it=0;it<H.locationSize;it++)m(H.location+it);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let it=0;it<H.locationSize;it++)y(H.location+it,dt/H.locationSize,V,rt,dt*Y,dt/H.locationSize*it*Y,ut)}}else if(F!==void 0){let rt=F[Z];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(H.location,rt);break;case 3:i.vertexAttrib3fv(H.location,rt);break;case 4:i.vertexAttrib4fv(H.location,rt);break;default:i.vertexAttrib1fv(H.location,rt)}}}}v()}function A(){S();for(let M in n){let R=n[M];for(let D in R){let U=R[D];for(let N in U)u(U[N].object),delete U[N];delete R[D]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let D in R){let U=R[D];for(let N in U)u(U[N].object),delete U[N];delete R[D]}delete n[M.id]}function w(M){for(let R in n){let D=n[R];if(D[M.id]===void 0)continue;let U=D[M.id];for(let N in U)u(U[N].object),delete U[N];delete D[M.id]}}function S(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:S,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function pb(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,n,1)}function c(l,u,f,h){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*h[x];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mb(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Dn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let S=w===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Qn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==on&&!S)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:T}}function gb(i){let t=this,e=null,n=0,r=!1,s=!1,o=new In,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let v=s?0:n,y=v*4,_=p.clippingState||null;c.value=_,_=u(g,h,y,d);for(let A=0;A!==y;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function xb(i){let t=new WeakMap;function e(o,a){return a===mu?o.mapping=ms:a===gu&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mu||a===gu)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new zl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var No=4,Kg=[.125,.215,.35,.446,.526,.582],bs=20,Cd=new ps,jg=new Dt,Rd=null,Id=0,Pd=0,Dd=!1,Ms=(1+Math.sqrt(5))/2,Uo=1/Ms,Qg=[new I(-Ms,Uo,0),new I(Ms,Uo,0),new I(-Uo,0,Ms),new I(Uo,0,Ms),new I(0,Ms,-Uo),new I(0,Ms,Uo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],_b=new I,th=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=_b}=s;Rd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Pd=this._renderer.getActiveMipmapLevel(),Dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rd,Id,Pd),this._renderer.xr.enabled=Dd,t.scissorTest=!1,ju(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Pd=this._renderer.getActiveMipmapLevel(),Dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:Hn,format:Dn,colorSpace:Yi,depthBuffer:!1},r=t0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=t0(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yb(s)),this._blurMaterial=vb(s,t,e)}return r}_compileMaterial(t){let e=new te(this._lodPlanes[0],t);this._renderer.compile(e,Cd)}_sceneToCubeUV(t,e,n,r,s){let c=new nn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(jg),f.toneMapping=Ki,f.autoClear=!1;let g=new Vn({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),x=new te(new Sn,g),m=!1,p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(jg),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[v],s.y,s.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[v]));let _=this._cubeSize;ju(r,y*_,v>2?_:0,_,_),f.setRenderTarget(r),m&&f.render(x,c),f.render(t,c)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=d,f.autoClear=h,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===ms||t.mapping===gs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=n0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=e0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;ju(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Cd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Qg[(r-s-1)%Qg.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new te(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*bs-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):bs;m>bs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let p=[],v=0;for(let w=0;w<bs;++w){let S=w/x,b=Math.exp(-S*S/2);p.push(b),w===0?v+=b:w<m&&(v+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;let _=this._sizeLods[r],A=3*_*(r>y-No?r-y+No:0),T=4*(this._cubeSize-_);ju(e,A,T,3*_,2*_),c.setRenderTarget(e),c.render(f,Cd)}};function yb(i){let t=[],e=[],n=[],r=i,s=i-No+1+Kg.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>i-No?c=Kg[o-i+No-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,S=T>2?0:-1,b=[w,S,0,w+2/3,S,0,w+2/3,S+1,0,w,S,0,w+2/3,S+1,0,w,S+1,0];v.set(b,x*g*T),y.set(h,m*g*T);let M=[T,T,T,T,T,T];_.set(M,p*g*T)}let A=new Ee;A.setAttribute("position",new xe(v,x)),A.setAttribute("uv",new xe(y,m)),A.setAttribute("faceIndex",new xe(_,p)),t.push(A),r>No&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function t0(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=tc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ju(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function vb(i,t,e){let n=new Float32Array(bs),r=new I(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function e0(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function n0(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Gd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Mb(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===mu||c===gu,u=c===ms||c===gs;if(l||u){let f=t.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new th(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new th(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function bb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Sb(i,t,e,n){let r={},s=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];let d=s.get(h);d&&(t.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let d in h)t.update(h[d],i.ARRAY_BUFFER)}function l(f){let h=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let A=v[y+0],T=v[y+1],w=v[y+2];h.push(A,T,T,w,w,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let A=y+0,T=y+1,w=y+2;h.push(A,T,T,w,w,A)}}else return;let m=new(bd(h)?Ra:Ca)(h,1);m.version=x;let p=s.get(f);p&&t.remove(p),s.set(f,m)}function u(f){let h=s.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function wb(i,t,e){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,s,h*o),e.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,h*o,g),e.update(d,n,g))}function u(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(h,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Tb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Ab(i,t,e){let n=new WeakMap,r=new pe;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*A*4*f),w=new Ea(T,_,A,f);w.type=on,w.needsUpdate=!0;let S=y*4;for(let M=0;M<f;M++){let R=m[M],D=p[M],U=v[M],N=_*A*4*M;for(let z=0;z<R.count;z++){let F=z*S;d===!0&&(r.fromBufferAttribute(R,z),T[N+F+0]=r.x,T[N+F+1]=r.y,T[N+F+2]=r.z,T[N+F+3]=0),g===!0&&(r.fromBufferAttribute(D,z),T[N+F+4]=r.x,T[N+F+5]=r.y,T[N+F+6]=r.z,T[N+F+7]=0),x===!0&&(r.fromBufferAttribute(U,z),T[N+F+8]=r.x,T[N+F+9]=r.y,T[N+F+10]=r.z,T[N+F+11]=U.itemSize===4?r.w:1)}}h={count:f,texture:w,size:new nt(_,A)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Eb(i,t,e,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var M0=new pn,i0=new ls(1,1),b0=new Ea,S0=new bo,w0=new Pa,r0=[],s0=[],o0=new Float32Array(16),a0=new Float32Array(9),c0=new Float32Array(4);function Bo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=r0[r];if(s===void 0&&(s=new Float32Array(r),r0[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nh(i,t){let e=s0[t];e===void 0&&(e=new Int32Array(t),s0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Ib(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function Pb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Db(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;c0.set(n),i.uniformMatrix2fv(this.addr,!1,c0),Ze(e,n)}}function Lb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;a0.set(n),i.uniformMatrix3fv(this.addr,!1,a0),Ze(e,n)}}function Ub(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;o0.set(n),i.uniformMatrix4fv(this.addr,!1,o0),Ze(e,n)}}function Nb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function zb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Hb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(i0.compareFunction=_d,s=i0):s=M0,e.setTexture2D(t||s,r)}function Wb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||S0,r)}function Xb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||w0,r)}function qb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||b0,r)}function Yb(i){switch(i){case 5126:return Cb;case 35664:return Rb;case 35665:return Ib;case 35666:return Pb;case 35674:return Db;case 35675:return Lb;case 35676:return Ub;case 5124:case 35670:return Nb;case 35667:case 35671:return Fb;case 35668:case 35672:return Bb;case 35669:case 35673:return Ob;case 5125:return zb;case 36294:return kb;case 36295:return Vb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Hb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return Xb;case 36289:case 36303:case 36311:case 36292:return qb}}function Zb(i,t){i.uniform1fv(this.addr,t)}function Jb(i,t){let e=Bo(t,this.size,2);i.uniform2fv(this.addr,e)}function $b(i,t){let e=Bo(t,this.size,3);i.uniform3fv(this.addr,e)}function Kb(i,t){let e=Bo(t,this.size,4);i.uniform4fv(this.addr,e)}function jb(i,t){let e=Bo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qb(i,t){let e=Bo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tS(i,t){let e=Bo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function eS(i,t){i.uniform1iv(this.addr,t)}function nS(i,t){i.uniform2iv(this.addr,t)}function iS(i,t){i.uniform3iv(this.addr,t)}function rS(i,t){i.uniform4iv(this.addr,t)}function sS(i,t){i.uniform1uiv(this.addr,t)}function oS(i,t){i.uniform2uiv(this.addr,t)}function aS(i,t){i.uniform3uiv(this.addr,t)}function cS(i,t){i.uniform4uiv(this.addr,t)}function lS(i,t,e){let n=this.cache,r=t.length,s=nh(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||M0,s[o])}function uS(i,t,e){let n=this.cache,r=t.length,s=nh(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||S0,s[o])}function hS(i,t,e){let n=this.cache,r=t.length,s=nh(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||w0,s[o])}function fS(i,t,e){let n=this.cache,r=t.length,s=nh(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||b0,s[o])}function dS(i){switch(i){case 5126:return Zb;case 35664:return Jb;case 35665:return $b;case 35666:return Kb;case 35674:return jb;case 35675:return Qb;case 35676:return tS;case 5124:case 35670:return eS;case 35667:case 35671:return nS;case 35668:case 35672:return iS;case 35669:case 35673:return rS;case 5125:return sS;case 36294:return oS;case 36295:return aS;case 36296:return cS;case 35678:case 36198:case 36298:case 36306:case 35682:return lS;case 35679:case 36299:case 36307:return uS;case 35680:case 36300:case 36308:case 36293:return hS;case 36289:case 36303:case 36311:case 36292:return fS}}var Ud=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yb(e.type)}},Nd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dS(e.type)}},Fd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},Ld=/(\w+)(\])?(\[|\.)?/g;function l0(i,t){i.seq.push(t),i.map[t.id]=t}function pS(i,t,e){let n=i.name,r=n.length;for(Ld.lastIndex=0;;){let s=Ld.exec(n),o=Ld.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){l0(e,l===void 0?new Ud(a,i,t):new Nd(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Fd(a),l0(e,f)),e=f}}}var Fo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);pS(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function u0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mS=37297,gS=0;function xS(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var h0=new Yt;function _S(i){ie._getMatrix(h0,ie.workingColorSpace,i);let t=`mat3( ${h0.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Ta:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function f0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+xS(i.getShaderSource(t),o)}else return r}function yS(i,t){let e=_S(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vS(i,t){let e;switch(t){case bg:e="Linear";break;case Sg:e="Reinhard";break;case wg:e="Cineon";break;case Tg:e="ACESFilmic";break;case Eg:e="AgX";break;case Cg:e="Neutral";break;case Ag:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qu=new I;function MS(){ie.getLuminanceCoefficients(Qu);let i=Qu.x.toFixed(4),t=Qu.y.toFixed(4),e=Qu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lc).join(`
`)}function SS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lc(i){return i!==""}function d0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function p0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var TS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bd(i){return i.replace(TS,ES)}var AS=new Map;function ES(i,t){let e=Zt[t];if(e===void 0){let n=AS.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bd(e)}var CS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m0(i){return i.replace(CS,RS)}function RS(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function g0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function IS(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===au?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function PS(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case tc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function DS(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function LS(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pu:t="ENVMAP_BLENDING_MULTIPLY";break;case vg:t="ENVMAP_BLENDING_MIX";break;case Mg:t="ENVMAP_BLENDING_ADD";break}return t}function US(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function NS(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=IS(e),l=PS(e),u=DS(e),f=LS(e),h=US(e),d=bS(e),g=SS(s),x=r.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lc).join(`
`),p.length>0&&(p+=`
`)):(m=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lc).join(`
`),p=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ki?vS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,yS("linearToOutputTexel",e.outputColorSpace),MS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lc).join(`
`)),o=Bd(o),o=d0(o,e),o=p0(o,e),a=Bd(a),a=d0(a,e),a=p0(a,e),o=m0(o),a=m0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,A=u0(r,r.VERTEX_SHADER,y),T=u0(r,r.FRAGMENT_SHADER,_);r.attachShader(x,A),r.attachShader(x,T),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(R){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(x).trim(),U=r.getShaderInfoLog(A).trim(),N=r.getShaderInfoLog(T).trim(),z=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,A,T);else{let Z=f0(r,A,"vertex"),H=f0(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+Z+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||N==="")&&(F=!1);F&&(R.diagnostics={runnable:z,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:N,prefix:p}})}r.deleteShader(A),r.deleteShader(T),S=new Fo(r,x),b=wS(r,x)}let S;this.getUniforms=function(){return S===void 0&&w(this),S};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,mS)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gS++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var FS=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zd(t),e.set(t,n)),n}},zd=class{constructor(t){this.id=FS++,this.code=t,this.usedTimes=0}};function BS(i,t,e,n,r,s,o){let a=new So,c=new Od,l=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,R,D,U){let N=D.fog,z=U.geometry,F=b.isMeshStandardMaterial?D.environment:null,Z=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),H=Z&&Z.mapping===tc?Z.image.height:null,K=g[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let rt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,dt=rt!==void 0?rt.length:0,wt=0;z.morphAttributes.position!==void 0&&(wt=1),z.morphAttributes.normal!==void 0&&(wt=2),z.morphAttributes.color!==void 0&&(wt=3);let ct,V,Y,ut;if(K){let fe=Ei[K];ct=fe.vertexShader,V=fe.fragmentShader}else ct=b.vertexShader,V=b.fragmentShader,c.update(b),Y=c.getVertexShaderID(b),ut=c.getFragmentShaderID(b);let it=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Ut=U.isInstancedMesh===!0,_t=U.isBatchedMesh===!0,Xt=!!b.map,j=!!b.matcap,tt=!!Z,L=!!b.aoMap,Lt=!!b.lightMap,st=!!b.bumpMap,Tt=!!b.normalMap,ht=!!b.displacementMap,zt=!!b.emissiveMap,yt=!!b.metalnessMap,P=!!b.roughnessMap,E=b.anisotropy>0,G=b.clearcoat>0,J=b.dispersion>0,et=b.iridescence>0,$=b.sheen>0,Pt=b.transmission>0,mt=E&&!!b.anisotropyMap,St=G&&!!b.clearcoatMap,jt=G&&!!b.clearcoatNormalMap,at=G&&!!b.clearcoatRoughnessMap,Ct=et&&!!b.iridescenceMap,kt=et&&!!b.iridescenceThicknessMap,Ht=$&&!!b.sheenColorMap,Rt=$&&!!b.sheenRoughnessMap,ne=!!b.specularMap,$t=!!b.specularColorMap,Me=!!b.specularIntensityMap,B=Pt&&!!b.transmissionMap,gt=Pt&&!!b.thicknessMap,q=!!b.gradientMap,Q=!!b.alphaMap,Mt=b.alphaTest>0,vt=!!b.alphaHash,Jt=!!b.extensions,De=Ki;b.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(De=i.toneMapping);let ln={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:ct,fragmentShader:V,defines:b.defines,customVertexShaderID:Y,customFragmentShaderID:ut,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:_t,batchingColor:_t&&U._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&U.instanceColor!==null,instancingMorph:Ut&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Yi,alphaToCoverage:!!b.alphaToCoverage,map:Xt,matcap:j,envMap:tt,envMapMode:tt&&Z.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:Lt,bumpMap:st,normalMap:Tt,displacementMap:h&&ht,emissiveMap:zt,normalMapObjectSpace:Tt&&b.normalMapType===Dg,normalMapTangentSpace:Tt&&b.normalMapType===Ju,metalnessMap:yt,roughnessMap:P,anisotropy:E,anisotropyMap:mt,clearcoat:G,clearcoatMap:St,clearcoatNormalMap:jt,clearcoatRoughnessMap:at,dispersion:J,iridescence:et,iridescenceMap:Ct,iridescenceThicknessMap:kt,sheen:$,sheenColorMap:Ht,sheenRoughnessMap:Rt,specularMap:ne,specularColorMap:$t,specularIntensityMap:Me,transmission:Pt,transmissionMap:B,thicknessMap:gt,gradientMap:q,opaque:b.transparent===!1&&b.blending===ss&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:Mt,alphaHash:vt,combine:b.combine,mapUv:Xt&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:Lt&&x(b.lightMap.channel),bumpMapUv:st&&x(b.bumpMap.channel),normalMapUv:Tt&&x(b.normalMap.channel),displacementMapUv:ht&&x(b.displacementMap.channel),emissiveMapUv:zt&&x(b.emissiveMap.channel),metalnessMapUv:yt&&x(b.metalnessMap.channel),roughnessMapUv:P&&x(b.roughnessMap.channel),anisotropyMapUv:mt&&x(b.anisotropyMap.channel),clearcoatMapUv:St&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(b.sheenRoughnessMap.channel),specularMapUv:ne&&x(b.specularMap.channel),specularColorMapUv:$t&&x(b.specularColorMap.channel),specularIntensityMapUv:Me&&x(b.specularIntensityMap.channel),transmissionMapUv:B&&x(b.transmissionMap.channel),thicknessMapUv:gt&&x(b.thicknessMap.channel),alphaMapUv:Q&&x(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Tt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Xt||Q),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:bt,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:Xt&&b.map.isVideoTexture===!0&&ie.getTransfer(b.map.colorSpace)===me,decodeVideoTextureEmissive:zt&&b.emissiveMap.isVideoTexture===!0&&ie.getTransfer(b.emissiveMap.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Be,flipSided:b.side===qe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Jt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&b.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ln.vertexUv1s=l.has(1),ln.vertexUv2s=l.has(2),ln.vertexUv3s=l.has(3),l.clear(),ln}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=g[b.type],R;if(M){let D=Ei[M];R=Xg.clone(D.uniforms)}else R=b.uniforms;return R}function A(b,M){let R;for(let D=0,U=u.length;D<U;D++){let N=u[D];if(N.cacheKey===M){R=N,++R.usedTimes;break}}return R===void 0&&(R=new NS(i,M,b,s),u.push(R)),R}function T(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function w(b){c.remove(b)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:w,programs:u,dispose:S}}function OS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function zS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function x0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _0(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,h,d,g,x,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,h,d,g,x,m){let p=o(f,h,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(f,h,d,g,x,m){let p=o(f,h,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(f,h){e.length>1&&e.sort(f||zS),n.length>1&&n.sort(h||x0),r.length>1&&r.sort(h||x0)}function u(){for(let f=t,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function kS(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new _0,i.set(n,[o])):r>=s.length?(o=new _0,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function VS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Dt};break;case"SpotLight":e={position:new I,direction:new I,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function GS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var HS=0;function WS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function XS(i){let t=new VS,e=GS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let r=new I,s=new Ot,o=new Ot;function a(l){let u=0,f=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,A=0,T=0,w=0;l.sort(WS);for(let b=0,M=l.length;b<M;b++){let R=l[b],D=R.color,U=R.intensity,N=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*U,f+=D.g*U,h+=D.b*U;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],U);w++}else if(R.isDirectionalLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=F,d++}else if(R.isSpotLight){let F=t.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(D).multiplyScalar(U),F.distance=N,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[x]=F;let Z=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,Z.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=Z.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=z,_++}x++}else if(R.isRectAreaLight){let F=t.get(R);F.color.copy(D).multiplyScalar(U),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=F,m++}else if(R.isPointLight){let F=t.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let Z=R.shadow,H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=F,g++}else if(R.isHemisphereLight){let F=t.get(R);F.skyColor.copy(R.color).multiplyScalar(U),F.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let S=n.hash;(S.directionalLength!==d||S.pointLength!==g||S.spotLength!==x||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==v||S.numPointShadows!==y||S.numSpotShadows!==_||S.numSpotMaps!==A||S.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,S.directionalLength=d,S.pointLength=g,S.spotLength=x,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=v,S.numPointShadows=y,S.numSpotShadows=_,S.numSpotMaps=A,S.numLightProbes=w,n.version=HS++)}function c(l,u){let f=0,h=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function y0(i){let t=new XS(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function qS(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new y0(i),t.set(r,[a])):s>=o.length?(a=new y0(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var YS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function JS(i,t,e){let n=new cs,r=new nt,s=new nt,o=new pe,a=new Yl({depthPacking:Pg}),c=new Zl,l={},u=e.maxTextureSize,f={[$n]:qe,[qe]:$n,[Be]:Be},h=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:YS,fragmentShader:ZS}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new te(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let p=this.type;this.render=function(T,w,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending($i),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==Ai&&this.type===Ai,N=p===Ai&&this.type!==Ai;for(let z=0,F=T.length;z<F;z++){let Z=T[z],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let K=H.getFrameExtents();if(r.multiply(K),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/K.x),r.x=s.x*K.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/K.y),r.y=s.y*K.y,H.mapSize.y=s.y)),H.map===null||U===!0||N===!0){let dt=this.type!==Ai?{minFilter:Pn,magFilter:Pn}:{};H.map!==null&&H.map.dispose(),H.map=new Ln(r.x,r.y,dt),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let rt=H.getViewportCount();for(let dt=0;dt<rt;dt++){let wt=H.getViewport(dt);o.set(s.x*wt.x,s.y*wt.y,s.x*wt.z,s.y*wt.w),D.viewport(o),H.updateMatrices(Z,dt),n=H.getFrustum(),_(w,S,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Ai&&v(H,S),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,R)};function v(T,w){let S=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ln(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,S,h,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,S,d,x,null)}function y(T,w,S,b){let M=null,R=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=S.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let D=M.uuid,U=w.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let z=N[U];z===void 0&&(z=M.clone(),N[U]=z,w.addEventListener("dispose",A)),M=z}if(M.visible=w.visible,M.wireframe=w.wireframe,b===Ai?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:f[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=S}return M}function _(T,w,S,b,M){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ai)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let U=t.update(T),N=T.material;if(Array.isArray(N)){let z=U.groups;for(let F=0,Z=z.length;F<Z;F++){let H=z[F],K=N[H.materialIndex];if(K&&K.visible){let rt=y(T,K,b,M);T.onBeforeShadow(i,T,w,S,U,rt,H),i.renderBufferDirect(S,null,U,rt,T,H),T.onAfterShadow(i,T,w,S,U,rt,H)}}}else if(N.visible){let z=y(T,N,b,M);T.onBeforeShadow(i,T,w,S,U,z,null),i.renderBufferDirect(S,null,U,z,T,null),T.onAfterShadow(i,T,w,S,U,z,null)}}let D=T.children;for(let U=0,N=D.length;U<N;U++)_(D[U],w,S,b,M)}function A(T){T.target.removeEventListener("dispose",A);for(let S in l){let b=l[S],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var $S={[cu]:Po,[lu]:fu,[uu]:du,[os]:hu,[Po]:cu,[fu]:lu,[du]:uu,[hu]:os};function KS(i,t){function e(){let B=!1,gt=new pe,q=null,Q=new pe(0,0,0,0);return{setMask:function(Mt){q!==Mt&&!B&&(i.colorMask(Mt,Mt,Mt,Mt),q=Mt)},setLocked:function(Mt){B=Mt},setClear:function(Mt,vt,Jt,De,ln){ln===!0&&(Mt*=De,vt*=De,Jt*=De),gt.set(Mt,vt,Jt,De),Q.equals(gt)===!1&&(i.clearColor(Mt,vt,Jt,De),Q.copy(gt))},reset:function(){B=!1,q=null,Q.set(-1,0,0,0)}}}function n(){let B=!1,gt=!1,q=null,Q=null,Mt=null;return{setReversed:function(vt){if(gt!==vt){let Jt=t.get("EXT_clip_control");gt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let De=Mt;Mt=null,this.setClear(De)}gt=vt},getReversed:function(){return gt},setTest:function(vt){vt?it(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(vt){q!==vt&&!B&&(i.depthMask(vt),q=vt)},setFunc:function(vt){if(gt&&(vt=$S[vt]),Q!==vt){switch(vt){case cu:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case lu:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case uu:i.depthFunc(i.EQUAL);break;case hu:i.depthFunc(i.GEQUAL);break;case fu:i.depthFunc(i.GREATER);break;case du:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=vt}},setLocked:function(vt){B=vt},setClear:function(vt){Mt!==vt&&(gt&&(vt=1-vt),i.clearDepth(vt),Mt=vt)},reset:function(){B=!1,q=null,Q=null,Mt=null,gt=!1}}}function r(){let B=!1,gt=null,q=null,Q=null,Mt=null,vt=null,Jt=null,De=null,ln=null;return{setTest:function(fe){B||(fe?it(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(fe){gt!==fe&&!B&&(i.stencilMask(fe),gt=fe)},setFunc:function(fe,ii,Oi){(q!==fe||Q!==ii||Mt!==Oi)&&(i.stencilFunc(fe,ii,Oi),q=fe,Q=ii,Mt=Oi)},setOp:function(fe,ii,Oi){(vt!==fe||Jt!==ii||De!==Oi)&&(i.stencilOp(fe,ii,Oi),vt=fe,Jt=ii,De=Oi)},setLocked:function(fe){B=fe},setClear:function(fe){ln!==fe&&(i.clearStencil(fe),ln=fe)},reset:function(){B=!1,gt=null,q=null,Q=null,Mt=null,vt=null,Jt=null,De=null,ln=null}}}let s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,A=null,T=null,w=new Dt(0,0,0),S=0,b=!1,M=null,R=null,D=null,U=null,N=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=Z>=2);let K=null,rt={},dt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),ct=new pe().fromArray(dt),V=new pe().fromArray(wt);function Y(B,gt,q,Q){let Mt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(B,vt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<q;Jt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(gt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return vt}let ut={};ut[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(os),st(!1),Tt(rd),it(i.CULL_FACE),L($i);function it(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function bt(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Ut(B,gt){return f[B]!==gt?(i.bindFramebuffer(B,gt),f[B]=gt,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function _t(B,gt){let q=d,Q=!1;if(B){q=h.get(gt),q===void 0&&(q=[],h.set(gt,q));let Mt=B.textures;if(q.length!==Mt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Jt=Mt.length;vt<Jt;vt++)q[vt]=i.COLOR_ATTACHMENT0+vt;q.length=Mt.length,Q=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Q=!0);Q&&i.drawBuffers(q)}function Xt(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let j={[mr]:i.FUNC_ADD,[ig]:i.FUNC_SUBTRACT,[rg]:i.FUNC_REVERSE_SUBTRACT};j[sg]=i.MIN,j[og]=i.MAX;let tt={[ag]:i.ZERO,[cg]:i.ONE,[lg]:i.SRC_COLOR,[Dl]:i.SRC_ALPHA,[mg]:i.SRC_ALPHA_SATURATE,[dg]:i.DST_COLOR,[hg]:i.DST_ALPHA,[ug]:i.ONE_MINUS_SRC_COLOR,[Ll]:i.ONE_MINUS_SRC_ALPHA,[pg]:i.ONE_MINUS_DST_COLOR,[fg]:i.ONE_MINUS_DST_ALPHA,[gg]:i.CONSTANT_COLOR,[xg]:i.ONE_MINUS_CONSTANT_COLOR,[_g]:i.CONSTANT_ALPHA,[yg]:i.ONE_MINUS_CONSTANT_ALPHA};function L(B,gt,q,Q,Mt,vt,Jt,De,ln,fe){if(B===$i){x===!0&&(bt(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),B!==ng){if(B!==m||fe!==b){if((p!==mr||_!==mr)&&(i.blendEquation(i.FUNC_ADD),p=mr,_=mr),fe)switch(B){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFunc(i.ONE,i.ONE);break;case od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ad:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ad:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,A=null,T=null,w.set(0,0,0),S=0,m=B,b=fe}return}Mt=Mt||gt,vt=vt||q,Jt=Jt||Q,(gt!==p||Mt!==_)&&(i.blendEquationSeparate(j[gt],j[Mt]),p=gt,_=Mt),(q!==v||Q!==y||vt!==A||Jt!==T)&&(i.blendFuncSeparate(tt[q],tt[Q],tt[vt],tt[Jt]),v=q,y=Q,A=vt,T=Jt),(De.equals(w)===!1||ln!==S)&&(i.blendColor(De.r,De.g,De.b,ln),w.copy(De),S=ln),m=B,b=!1}function Lt(B,gt){B.side===Be?bt(i.CULL_FACE):it(i.CULL_FACE);let q=B.side===qe;gt&&(q=!q),st(q),B.blending===ss&&B.transparent===!1?L($i):L(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let Q=B.stencilWrite;a.setTest(Q),Q&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),zt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function Tt(B){B!==tg?(it(i.CULL_FACE),B!==R&&(B===rd?i.cullFace(i.BACK):B===eg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),R=B}function ht(B){B!==D&&(F&&i.lineWidth(B),D=B)}function zt(B,gt,q){B?(it(i.POLYGON_OFFSET_FILL),(U!==gt||N!==q)&&(i.polygonOffset(gt,q),U=gt,N=q)):bt(i.POLYGON_OFFSET_FILL)}function yt(B){B?it(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function P(B){B===void 0&&(B=i.TEXTURE0+z-1),K!==B&&(i.activeTexture(B),K=B)}function E(B,gt,q){q===void 0&&(K===null?q=i.TEXTURE0+z-1:q=K);let Q=rt[q];Q===void 0&&(Q={type:void 0,texture:void 0},rt[q]=Q),(Q.type!==B||Q.texture!==gt)&&(K!==q&&(i.activeTexture(q),K=q),i.bindTexture(B,gt||ut[B]),Q.type=B,Q.texture=gt)}function G(){let B=rt[K];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function jt(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ht(B){ct.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ct.copy(B))}function Rt(B){V.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),V.copy(B))}function ne(B,gt){let q=l.get(gt);q===void 0&&(q=new WeakMap,l.set(gt,q));let Q=q.get(B);Q===void 0&&(Q=i.getUniformBlockIndex(gt,B.name),q.set(B,Q))}function $t(B,gt){let Q=l.get(gt).get(B);c.get(gt)!==Q&&(i.uniformBlockBinding(gt,Q,B.__bindingPointIndex),c.set(gt,Q))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},K=null,rt={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,A=null,T=null,w=new Dt(0,0,0),S=0,b=!1,M=null,R=null,D=null,U=null,N=null,ct.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:it,disable:bt,bindFramebuffer:Ut,drawBuffers:_t,useProgram:Xt,setBlending:L,setMaterial:Lt,setFlipSided:st,setCullFace:Tt,setLineWidth:ht,setPolygonOffset:zt,setScissorTest:yt,activeTexture:P,bindTexture:E,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:Ct,texImage3D:kt,updateUBOMapping:ne,uniformBlockBinding:$t,texStorage2D:jt,texStorage3D:at,texSubImage2D:$,texSubImage3D:Pt,compressedTexSubImage2D:mt,compressedTexSubImage3D:St,scissor:Ht,viewport:Rt,reset:Me}}function jS(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return d?new OffscreenCanvas(P,E):vo("canvas")}function x(P,E,G){let J=1,et=yt(P);if((et.width>G||et.height>G)&&(J=G/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(J*et.width),Pt=Math.floor(J*et.height);f===void 0&&(f=g($,Pt));let mt=E?g($,Pt):f;return mt.width=$,mt.height=Pt,mt.getContext("2d").drawImage(P,0,0,$,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+Pt+")."),mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,E,G,J,et=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=E;if(E===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),E===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),E===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),E===i.RGBA){let Pt=et?Ta:ie.getTransfer(J);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=Pt===me?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(P,E){let G;return P?E===null||E===Qi||E===xs?G=i.DEPTH24_STENCIL8:E===on?G=i.DEPTH32F_STENCIL8:E===Do&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Qi||E===xs?G=i.DEPTH_COMPONENT24:E===on?G=i.DEPTH_COMPONENT32F:E===Do&&(G=i.DEPTH_COMPONENT16),G}function A(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pn&&P.minFilter!==Xe?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function T(P){let E=P.target;E.removeEventListener("dispose",T),S(E),E.isVideoTexture&&u.delete(E)}function w(P){let E=P.target;E.removeEventListener("dispose",w),M(E)}function S(P){let E=n.get(P);if(E.__webglInit===void 0)return;let G=P.source,J=h.get(G);if(J){let et=J[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(P),Object.keys(J).length===0&&h.delete(G)}n.remove(P)}function b(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let G=P.source,J=h.get(G);delete J[E.__cacheKey],o.memory.textures--}function M(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let et=0;et<E.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(E.__webglFramebuffer[J][et]);else i.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)i.deleteFramebuffer(E.__webglFramebuffer[J]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=P.textures;for(let J=0,et=G.length;J<et;J++){let $=n.get(G[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(G[J])}n.remove(P)}let R=0;function D(){R=0}function U(){let P=R;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function N(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function z(P,E){let G=n.get(P);if(P.isVideoTexture&&ht(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(G,P,E);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function F(P,E){let G=n.get(P);if(P.version>0&&G.__version!==P.version){V(G,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function Z(P,E){let G=n.get(P);if(P.version>0&&G.__version!==P.version){V(G,P,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function H(P,E){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let K={[xo]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},rt={[Pn]:i.NEAREST,[Rg]:i.NEAREST_MIPMAP_NEAREST,[ec]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[xu]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},dt={[Lg]:i.NEVER,[zg]:i.ALWAYS,[Ug]:i.LESS,[_d]:i.LEQUAL,[Ng]:i.EQUAL,[Og]:i.GEQUAL,[Fg]:i.GREATER,[Bg]:i.NOTEQUAL};function wt(P,E){if(E.type===on&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Xe||E.magFilter===xu||E.magFilter===ec||E.magFilter===ji||E.minFilter===Xe||E.minFilter===xu||E.minFilter===ec||E.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,rt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pn||E.minFilter!==ec&&E.minFilter!==ji||E.type===on&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ct(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",T));let J=E.source,et=h.get(J);et===void 0&&(et={},h.set(J,et));let $=N(E);if($!==P.__cacheKey){et[$]===void 0&&(et[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[$].usedTimes++;let Pt=et[P.__cacheKey];Pt!==void 0&&(et[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&b(E)),P.__cacheKey=$,P.__webglTexture=et[$].texture}return G}function V(P,E,G){let J=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=i.TEXTURE_3D);let et=ct(P,E),$=E.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+G);let Pt=n.get($);if($.version!==Pt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);let mt=ie.getPrimaries(ie.workingColorSpace),St=E.colorSpace===tr?null:ie.getPrimaries(E.colorSpace),jt=E.colorSpace===tr||mt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let at=x(E.image,!1,r.maxTextureSize);at=zt(E,at);let Ct=s.convert(E.format,E.colorSpace),kt=s.convert(E.type),Ht=y(E.internalFormat,Ct,kt,E.colorSpace,E.isVideoTexture);wt(J,E);let Rt,ne=E.mipmaps,$t=E.isVideoTexture!==!0,Me=Pt.__version===void 0||et===!0,B=$.dataReady,gt=A(E,at);if(E.isDepthTexture)Ht=_(E.format===as,E.type),Me&&($t?e.texStorage2D(i.TEXTURE_2D,1,Ht,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,Ct,kt,null));else if(E.isDataTexture)if(ne.length>0){$t&&Me&&e.texStorage2D(i.TEXTURE_2D,gt,Ht,ne[0].width,ne[0].height);for(let q=0,Q=ne.length;q<Q;q++)Rt=ne[q],$t?B&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Rt.width,Rt.height,Ct,kt,Rt.data):e.texImage2D(i.TEXTURE_2D,q,Ht,Rt.width,Rt.height,0,Ct,kt,Rt.data);E.generateMipmaps=!1}else $t?(Me&&e.texStorage2D(i.TEXTURE_2D,gt,Ht,at.width,at.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Ct,kt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,Ct,kt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$t&&Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Ht,ne[0].width,ne[0].height,at.depth);for(let q=0,Q=ne.length;q<Q;q++)if(Rt=ne[q],E.format!==Dn)if(Ct!==null)if($t){if(B)if(E.layerUpdates.size>0){let Mt=Ed(Rt.width,Rt.height,E.format,E.type);for(let vt of E.layerUpdates){let Jt=Rt.data.subarray(vt*Mt/Rt.data.BYTES_PER_ELEMENT,(vt+1)*Mt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,vt,Rt.width,Rt.height,1,Ct,Jt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Rt.width,Rt.height,at.depth,Ct,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ht,Rt.width,Rt.height,at.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Rt.width,Rt.height,at.depth,Ct,kt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Ht,Rt.width,Rt.height,at.depth,0,Ct,kt,Rt.data)}else{$t&&Me&&e.texStorage2D(i.TEXTURE_2D,gt,Ht,ne[0].width,ne[0].height);for(let q=0,Q=ne.length;q<Q;q++)Rt=ne[q],E.format!==Dn?Ct!==null?$t?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Ht,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?B&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Rt.width,Rt.height,Ct,kt,Rt.data):e.texImage2D(i.TEXTURE_2D,q,Ht,Rt.width,Rt.height,0,Ct,kt,Rt.data)}else if(E.isDataArrayTexture)if($t){if(Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Ht,at.width,at.height,at.depth),B)if(E.layerUpdates.size>0){let q=Ed(at.width,at.height,E.format,E.type);for(let Q of E.layerUpdates){let Mt=at.data.subarray(Q*q/at.data.BYTES_PER_ELEMENT,(Q+1)*q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,Ct,kt,Mt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Ct,kt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,at.width,at.height,at.depth,0,Ct,kt,at.data);else if(E.isData3DTexture)$t?(Me&&e.texStorage3D(i.TEXTURE_3D,gt,Ht,at.width,at.height,at.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Ct,kt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,at.width,at.height,at.depth,0,Ct,kt,at.data);else if(E.isFramebufferTexture){if(Me)if($t)e.texStorage2D(i.TEXTURE_2D,gt,Ht,at.width,at.height);else{let q=at.width,Q=at.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Ht,q,Q,0,Ct,kt,null),q>>=1,Q>>=1}}else if(ne.length>0){if($t&&Me){let q=yt(ne[0]);e.texStorage2D(i.TEXTURE_2D,gt,Ht,q.width,q.height)}for(let q=0,Q=ne.length;q<Q;q++)Rt=ne[q],$t?B&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Ct,kt,Rt):e.texImage2D(i.TEXTURE_2D,q,Ht,Ct,kt,Rt);E.generateMipmaps=!1}else if($t){if(Me){let q=yt(at);e.texStorage2D(i.TEXTURE_2D,gt,Ht,q.width,q.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,kt,at)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Ct,kt,at);m(E)&&p(J),Pt.__version=$.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Y(P,E,G){if(E.image.length!==6)return;let J=ct(P,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let $=n.get(et);if(et.version!==$.__version||J===!0){e.activeTexture(i.TEXTURE0+G);let Pt=ie.getPrimaries(ie.workingColorSpace),mt=E.colorSpace===tr?null:ie.getPrimaries(E.colorSpace),St=E.colorSpace===tr||Pt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let jt=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,Ct=[];for(let Q=0;Q<6;Q++)!jt&&!at?Ct[Q]=x(E.image[Q],!0,r.maxCubemapSize):Ct[Q]=at?E.image[Q].image:E.image[Q],Ct[Q]=zt(E,Ct[Q]);let kt=Ct[0],Ht=s.convert(E.format,E.colorSpace),Rt=s.convert(E.type),ne=y(E.internalFormat,Ht,Rt,E.colorSpace),$t=E.isVideoTexture!==!0,Me=$.__version===void 0||J===!0,B=et.dataReady,gt=A(E,kt);wt(i.TEXTURE_CUBE_MAP,E);let q;if(jt){$t&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ne,kt.width,kt.height);for(let Q=0;Q<6;Q++){q=Ct[Q].mipmaps;for(let Mt=0;Mt<q.length;Mt++){let vt=q[Mt];E.format!==Dn?Ht!==null?$t?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,vt.width,vt.height,Ht,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,ne,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,vt.width,vt.height,Ht,Rt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,ne,vt.width,vt.height,0,Ht,Rt,vt.data)}}}else{if(q=E.mipmaps,$t&&Me){q.length>0&&gt++;let Q=yt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ne,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ct[Q].width,Ct[Q].height,Ht,Rt,Ct[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ne,Ct[Q].width,Ct[Q].height,0,Ht,Rt,Ct[Q].data);for(let Mt=0;Mt<q.length;Mt++){let Jt=q[Mt].image[Q].image;$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,Jt.width,Jt.height,Ht,Rt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,ne,Jt.width,Jt.height,0,Ht,Rt,Jt.data)}}else{$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ht,Rt,Ct[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ne,Ht,Rt,Ct[Q]);for(let Mt=0;Mt<q.length;Mt++){let vt=q[Mt];$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,Ht,Rt,vt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,ne,Ht,Rt,vt.image[Q])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),$.__version=et.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ut(P,E,G,J,et,$){let Pt=s.convert(G.format,G.colorSpace),mt=s.convert(G.type),St=y(G.internalFormat,Pt,mt,G.colorSpace),jt=n.get(E),at=n.get(G);if(at.__renderTarget=E,!jt.__hasExternalTextures){let Ct=Math.max(1,E.width>>$),kt=Math.max(1,E.height>>$);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,$,St,Ct,kt,E.depth,0,Pt,mt,null):e.texImage2D(et,$,St,Ct,kt,0,Pt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,at.__webglTexture,0,st(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,at.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(P,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let J=E.depthTexture,et=J&&J.isDepthTexture?J.type:null,$=_(E.stencilBuffer,et),Pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=st(E);Tt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,$,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,$,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,P)}else{let J=E.textures;for(let et=0;et<J.length;et++){let $=J[et],Pt=s.convert($.format,$.colorSpace),mt=s.convert($.type),St=y($.internalFormat,Pt,mt,$.colorSpace),jt=st(E);G&&Tt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,St,E.width,E.height):Tt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,St,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,St,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);let et=J.__webglTexture,$=st(E);if(E.depthTexture.format===rs)Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(E.depthTexture.format===as)Tt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ut(P){let E=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=J}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");bt(E.__webglFramebuffer,P)}else if(G){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=i.createRenderbuffer(),it(E.__webglDepthbuffer[J],P,!1);else{let et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),it(E.__webglDepthbuffer,P,!1);else{let J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(P,E,G){let J=n.get(P);E!==void 0&&ut(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ut(P)}function Xt(P){let E=P.texture,G=n.get(P),J=n.get(E);P.addEventListener("dispose",w);let et=P.textures,$=P.isWebGLCubeRenderTarget===!0,Pt=et.length>1;if(Pt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=E.version,o.memory.textures++),$){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let St=0;St<E.mipmaps.length;St++)G.__webglFramebuffer[mt][St]=i.createFramebuffer()}else G.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)G.__webglFramebuffer[mt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let mt=0,St=et.length;mt<St;mt++){let jt=n.get(et[mt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Tt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<et.length;mt++){let St=et[mt];G.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);let jt=s.convert(St.format,St.colorSpace),at=s.convert(St.type),Ct=y(St.internalFormat,jt,at,St.colorSpace,P.isXRRenderTarget===!0),kt=st(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Ct,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),it(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),wt(i.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)ut(G.__webglFramebuffer[mt][St],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,St);else ut(G.__webglFramebuffer[mt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let mt=0,St=et.length;mt<St;mt++){let jt=et[mt],at=n.get(jt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),wt(i.TEXTURE_2D,jt),ut(G.__webglFramebuffer,P,jt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,J.__webglTexture),wt(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)ut(G.__webglFramebuffer[St],P,E,i.COLOR_ATTACHMENT0,mt,St);else ut(G.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,mt,0);m(E)&&p(mt),e.unbindTexture()}P.depthBuffer&&Ut(P)}function j(P){let E=P.textures;for(let G=0,J=E.length;G<J;G++){let et=E[G];if(m(et)){let $=v(P),Pt=n.get(et).__webglTexture;e.bindTexture($,Pt),p($),e.unbindTexture()}}}let tt=[],L=[];function Lt(P){if(P.samples>0){if(Tt(P)===!1){let E=P.textures,G=P.width,J=P.height,et=i.COLOR_BUFFER_BIT,$=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(P),mt=E.length>1;if(mt)for(let St=0;St<E.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let St=0;St<E.length;St++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[St]);let jt=n.get(E[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,et,i.NEAREST),c===!0&&(tt.length=0,L.length=0,tt.push(i.COLOR_ATTACHMENT0+St),P.depthBuffer&&P.resolveDepthBuffer===!1&&(tt.push($),L.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let St=0;St<E.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[St]);let jt=n.get(E[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function st(P){return Math.min(r.maxSamples,P.samples)}function Tt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ht(P){let E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function zt(P,E){let G=P.colorSpace,J=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Yi&&G!==tr&&(ie.getTransfer(G)===me?(J!==Dn||et!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=_t,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Tt}function QS(i,t){function e(n,r=tr){let s,o=ie.getTransfer(r);if(n===Qn)return i.UNSIGNED_BYTE;if(n===yu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ld)return i.BYTE;if(n===ud)return i.SHORT;if(n===Do)return i.UNSIGNED_SHORT;if(n===_u)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===fd)return i.ALPHA;if(n===dd)return i.RGB;if(n===Dn)return i.RGBA;if(n===pd)return i.LUMINANCE;if(n===md)return i.LUMINANCE_ALPHA;if(n===rs)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===nc)return i.RED_INTEGER;if(n===gd)return i.RG;if(n===Mu)return i.RG_INTEGER;if(n===bu)return i.RGBA_INTEGER;if(n===ic||n===rc||n===sc||n===oc)if(o===me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ic)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ic)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Su||n===wu||n===Tu||n===Au)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Su)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Au)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eu||n===Cu||n===Ru)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Eu||n===Cu)return o===me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ru)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Iu||n===Pu||n===Du||n===Lu||n===Uu||n===Nu||n===Fu||n===Bu||n===Ou||n===zu||n===ku||n===Vu||n===Gu||n===Hu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Iu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Du)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ou)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ku)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hu)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===Wu||n===Xu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ac)return o===me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xd||n===qu||n===Yu||n===Zu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ac)return s.COMPRESSED_RED_RGTC1_EXT;if(n===qu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ew=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let r=new pn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:tw,fragmentShader:ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vd=class extends Zi{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null,x=new kd,m=e.getContextAttributes(),p=null,v=null,y=[],_=[],A=new nt,T=null,w=new nn;w.viewport=new pe;let S=new nn;S.viewport=new pe;let b=[w,S],M=new ou,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Y=y[V];return Y===void 0&&(Y=new wo,y[V]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(V){let Y=y[V];return Y===void 0&&(Y=new wo,y[V]=Y),Y.getGripSpace()},this.getHand=function(V){let Y=y[V];return Y===void 0&&(Y=new wo,y[V]=Y),Y.getHandSpace()};function U(V){let Y=_.indexOf(V.inputSource);if(Y===-1)return;let ut=y[Y];ut!==void 0&&(ut.update(V.inputSource,V.frame,l||o),ut.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",z);for(let V=0;V<y.length;V++){let Y=_[V];Y!==null&&(_[V]=null,y[V].disconnect(Y))}R=null,D=null,x.reset(),t.setRenderTarget(p),d=null,h=null,f=null,r=null,v=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",N),r.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,it=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?as:rs,it=m.stencil?xs:Qi);let Ut={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};f=new XRWebGLBinding(r,e),h=f.createProjectionLayer(Ut),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new Ln(h.textureWidth,h.textureHeight,{format:Dn,type:Qn,depthTexture:new ls(h.textureWidth,h.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,ut),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ln(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ct.setContext(r),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(V){for(let Y=0;Y<V.removed.length;Y++){let ut=V.removed[Y],it=_.indexOf(ut);it>=0&&(_[it]=null,y[it].disconnect(ut))}for(let Y=0;Y<V.added.length;Y++){let ut=V.added[Y],it=_.indexOf(ut);if(it===-1){for(let Ut=0;Ut<y.length;Ut++)if(Ut>=_.length){_.push(ut),it=Ut;break}else if(_[Ut]===null){_[Ut]=ut,it=Ut;break}if(it===-1)break}let bt=y[it];bt&&bt.connect(ut)}}let F=new I,Z=new I;function H(V,Y,ut){F.setFromMatrixPosition(Y.matrixWorld),Z.setFromMatrixPosition(ut.matrixWorld);let it=F.distanceTo(Z),bt=Y.projectionMatrix.elements,Ut=ut.projectionMatrix.elements,_t=bt[14]/(bt[10]-1),Xt=bt[14]/(bt[10]+1),j=(bt[9]+1)/bt[5],tt=(bt[9]-1)/bt[5],L=(bt[8]-1)/bt[0],Lt=(Ut[8]+1)/Ut[0],st=_t*L,Tt=_t*Lt,ht=it/(-L+Lt),zt=ht*-L;if(Y.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(zt),V.translateZ(ht),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),bt[10]===-1)V.projectionMatrix.copy(Y.projectionMatrix),V.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let yt=_t+ht,P=Xt+ht,E=st-zt,G=Tt+(it-zt),J=j*Xt/P*yt,et=tt*Xt/P*yt;V.projectionMatrix.makePerspective(E,G,J,et,yt,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function K(V,Y){Y===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Y.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let Y=V.near,ut=V.far;x.texture!==null&&(x.depthNear>0&&(Y=x.depthNear),x.depthFar>0&&(ut=x.depthFar)),M.near=S.near=w.near=Y,M.far=S.far=w.far=ut,(R!==M.near||D!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,D=M.far),w.layers.mask=V.layers.mask|2,S.layers.mask=V.layers.mask|4,M.layers.mask=w.layers.mask|S.layers.mask;let it=V.parent,bt=M.cameras;K(M,it);for(let Ut=0;Ut<bt.length;Ut++)K(bt[Ut],it);bt.length===2?H(M,w,S):M.projectionMatrix.copy(w.projectionMatrix),rt(V,M,it)};function rt(V,Y,ut){ut===null?V.matrix.copy(Y.matrixWorld):(V.matrix.copy(ut.matrixWorld),V.matrix.invert(),V.matrix.multiply(Y.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Y.projectionMatrix),V.projectionMatrixInverse.copy(Y.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=yo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(V){c=V,h!==null&&(h.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let dt=null;function wt(V,Y){if(u=Y.getViewerPose(l||o),g=Y,u!==null){let ut=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let it=!1;ut.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let _t=0;_t<ut.length;_t++){let Xt=ut[_t],j=null;if(d!==null)j=d.getViewport(Xt);else{let L=f.getViewSubImage(h,Xt);j=L.viewport,_t===0&&(t.setRenderTargetTextures(v,L.colorTexture,h.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(v))}let tt=b[_t];tt===void 0&&(tt=new nn,tt.layers.enable(_t),tt.viewport=new pe,b[_t]=tt),tt.matrix.fromArray(Xt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Xt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(j.x,j.y,j.width,j.height),_t===0&&(M.matrix.copy(tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(tt)}let bt=r.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){let _t=f.getDepthInformation(ut[0]);_t&&_t.isValid&&_t.texture&&x.init(t,_t,r.renderState)}}for(let ut=0;ut<y.length;ut++){let it=_[ut],bt=y[ut];it!==null&&bt!==void 0&&bt.update(it,Y,l||o)}dt&&dt(V,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let ct=new v0;ct.setAnimationLoop(wt),this.setAnimationLoop=function(V){dt=V},this.dispose=function(){}}},vs=new Un,nw=new Ot;function iw(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,vs.copy(_),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(nw.makeRotationFromEuler(vs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function rw(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=r[v.id];_===void 0&&(g(v),_=u(v),r[v.id]=_,v.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(v,A);let T=t.render.frame;s[v.id]!==T&&(h(v),s[v.id]=T)}function u(v){let y=f();v.__bindingPointIndex=y;let _=i.createBuffer(),A=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let y=r[v.id],_=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,w=_.length;T<w;T++){let S=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,M=S.length;b<M;b++){let R=S[b];if(d(R,T,b,A)===!0){let D=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],N=0;for(let z=0;z<U.length;z++){let F=U[z],Z=x(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+N,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,A){let T=v.value,w=y+"_"+_;if(A[w]===void 0)return typeof T=="number"||typeof T=="boolean"?A[w]=T:A[w]=T.clone(),!0;{let S=A[w];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return A[w]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function g(v){let y=v.uniforms,_=0,A=16;for(let w=0,S=y.length;w<S;w++){let b=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,R=b.length;M<R;M++){let D=b[M],U=Array.isArray(D.value)?D.value:[D.value];for(let N=0,z=U.length;N<z;N++){let F=U[N],Z=x(F),H=_%A,K=H%Z.boundary,rt=H+K;_+=K,rt!==0&&A-rt<Z.storage&&(_+=A-rt),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Z.storage}}}let T=_%A;return T>0&&(_+=A-T),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var eh=class{constructor(t={}){let{canvas:e=kg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=Ki,this.toneMappingExposure=1;let _=this,A=!1,T=0,w=0,S=null,b=-1,M=null,R=new pe,D=new pe,U=null,N=new Dt(0),z=0,F=e.width,Z=e.height,H=1,K=null,rt=null,dt=new pe(0,0,F,Z),wt=new pe(0,0,F,Z),ct=!1,V=new cs,Y=!1,ut=!1;this.transmissionResolutionScale=1;let it=new Ot,bt=new Ot,Ut=new I,_t=new pe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function tt(){return S===null?H:1}let L=n;function Lt(C,O){return e.getContext(C,O)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"174"}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),L===null){let O="webgl2";if(L=Lt(O,C),L===null)throw Lt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let st,Tt,ht,zt,yt,P,E,G,J,et,$,Pt,mt,St,jt,at,Ct,kt,Ht,Rt,ne,$t,Me,B;function gt(){st=new bb(L),st.init(),$t=new QS(L,st),Tt=new mb(L,st,t,$t),ht=new KS(L,st),Tt.reverseDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),zt=new Tb(L),yt=new OS,P=new jS(L,st,ht,yt,Tt,$t,zt),E=new xb(_),G=new Mb(_),J=new Pv(L),Me=new db(L,J),et=new Sb(L,J,zt,Me),$=new Eb(L,et,J,zt),Ht=new Ab(L,Tt,P),at=new gb(yt),Pt=new BS(_,E,G,st,Tt,Me,at),mt=new iw(_,yt),St=new kS,jt=new qS(st),kt=new fb(_,E,G,ht,$,d,c),Ct=new JS(_,$,Tt),B=new rw(L,zt,Tt,ht),Rt=new pb(L,st,zt),ne=new wb(L,st,zt),zt.programs=Pt.programs,_.capabilities=Tt,_.extensions=st,_.properties=yt,_.renderLists=St,_.shadowMap=Ct,_.state=ht,_.info=zt}gt();let q=new Vd(_,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=st.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=st.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(F,Z,!1))},this.getSize=function(C){return C.set(F,Z)},this.setSize=function(C,O,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,Z=O,e.width=Math.floor(C*H),e.height=Math.floor(O*H),W===!0&&(e.style.width=C+"px",e.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(F*H,Z*H).floor()},this.setDrawingBufferSize=function(C,O,W){F=C,Z=O,H=W,e.width=Math.floor(C*W),e.height=Math.floor(O*W),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(dt)},this.setViewport=function(C,O,W,X){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,O,W,X),ht.viewport(R.copy(dt).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(wt)},this.setScissor=function(C,O,W,X){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,O,W,X),ht.scissor(D.copy(wt).multiplyScalar(H).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(C){ht.setScissorTest(ct=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){rt=C},this.getClearColor=function(C){return C.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,W=!0){let X=0;if(C){let k=!1;if(S!==null){let ot=S.texture.format;k=ot===bu||ot===Mu||ot===nc}if(k){let ot=S.texture.type,xt=ot===Qn||ot===Qi||ot===Do||ot===xs||ot===yu||ot===vu,At=kt.getClearColor(),It=kt.getClearAlpha(),Wt=At.r,qt=At.g,Ft=At.b;xt?(g[0]=Wt,g[1]=qt,g[2]=Ft,g[3]=It,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Wt,x[1]=qt,x[2]=Ft,x[3]=It,L.clearBufferiv(L.COLOR,0,x))}else X|=L.COLOR_BUFFER_BIT}O&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),kt.dispose(),St.dispose(),jt.dispose(),yt.dispose(),E.dispose(),G.dispose(),$.dispose(),Me.dispose(),B.dispose(),Pt.dispose(),q.dispose(),q.removeEventListener("sessionstart",fm),q.removeEventListener("sessionend",dm),Jr.stop()};function Q(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=zt.autoReset,O=Ct.enabled,W=Ct.autoUpdate,X=Ct.needsUpdate,k=Ct.type;gt(),zt.autoReset=C,Ct.enabled=O,Ct.autoUpdate=W,Ct.needsUpdate=X,Ct.type=k}function vt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Jt(C){let O=C.target;O.removeEventListener("dispose",Jt),De(O)}function De(C){ln(C),yt.remove(C)}function ln(C){let O=yt.get(C).programs;O!==void 0&&(O.forEach(function(W){Pt.releaseProgram(W)}),C.isShaderMaterial&&Pt.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,W,X,k,ot){O===null&&(O=Xt);let xt=k.isMesh&&k.matrixWorld.determinant()<0,At=$_(C,O,W,X,k);ht.setMaterial(X,xt);let It=W.index,Wt=1;if(X.wireframe===!0){if(It=et.getWireframeAttribute(W),It===void 0)return;Wt=2}let qt=W.drawRange,Ft=W.attributes.position,se=qt.start*Wt,le=(qt.start+qt.count)*Wt;ot!==null&&(se=Math.max(se,ot.start*Wt),le=Math.min(le,(ot.start+ot.count)*Wt)),It!==null?(se=Math.max(se,0),le=Math.min(le,It.count)):Ft!=null&&(se=Math.max(se,0),le=Math.min(le,Ft.count));let Ve=le-se;if(Ve<0||Ve===1/0)return;Me.setup(k,X,At,W,It);let Le,ae=Rt;if(It!==null&&(Le=J.get(It),ae=ne,ae.setIndex(Le)),k.isMesh)X.wireframe===!0?(ht.setLineWidth(X.wireframeLinewidth*tt()),ae.setMode(L.LINES)):ae.setMode(L.TRIANGLES);else if(k.isLine){let Bt=X.linewidth;Bt===void 0&&(Bt=1),ht.setLineWidth(Bt*tt()),k.isLineSegments?ae.setMode(L.LINES):k.isLineLoop?ae.setMode(L.LINE_LOOP):ae.setMode(L.LINE_STRIP)}else k.isPoints?ae.setMode(L.POINTS):k.isSprite&&ae.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))ae.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Bt=k._multiDrawStarts,en=k._multiDrawCounts,ue=k._multiDrawCount,ri=It?J.get(It).bytesPerElement:1,Js=yt.get(X).currentProgram.getUniforms();for(let Bn=0;Bn<ue;Bn++)Js.setValue(L,"_gl_DrawID",Bn),ae.render(Bt[Bn]/ri,en[Bn])}else if(k.isInstancedMesh)ae.renderInstances(se,Ve,k.count);else if(W.isInstancedBufferGeometry){let Bt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,en=Math.min(W.instanceCount,Bt);ae.renderInstances(se,Ve,en)}else ae.render(se,Ve)};function fe(C,O,W){C.transparent===!0&&C.side===Be&&C.forceSinglePass===!1?(C.side=qe,C.needsUpdate=!0,tl(C,O,W),C.side=$n,C.needsUpdate=!0,tl(C,O,W),C.side=Be):tl(C,O,W)}this.compile=function(C,O,W=null){W===null&&(W=C),p=jt.get(W),p.init(O),y.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),C!==W&&C.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ot=k.material;if(ot)if(Array.isArray(ot))for(let xt=0;xt<ot.length;xt++){let At=ot[xt];fe(At,W,k),X.add(At)}else fe(ot,W,k),X.add(ot)}),p=y.pop(),X},this.compileAsync=function(C,O,W=null){let X=this.compile(C,O,W);return new Promise(k=>{function ot(){if(X.forEach(function(xt){yt.get(xt).currentProgram.isReady()&&X.delete(xt)}),X.size===0){k(C);return}setTimeout(ot,10)}st.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let ii=null;function Oi(C){ii&&ii(C)}function fm(){Jr.stop()}function dm(){Jr.start()}let Jr=new v0;Jr.setAnimationLoop(Oi),typeof self<"u"&&Jr.setContext(self),this.setAnimationLoop=function(C){ii=C,q.setAnimationLoop(C),C===null?Jr.stop():Jr.start()},q.addEventListener("sessionstart",fm),q.addEventListener("sessionend",dm),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,O,S),p=jt.get(C,y.length),p.init(O),y.push(p),bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),V.setFromProjectionMatrix(bt),ut=this.localClippingEnabled,Y=at.init(this.clippingPlanes,ut),m=St.get(C,v.length),m.init(),v.push(m),q.enabled===!0&&q.isPresenting===!0){let ot=_.xr.getDepthSensingMesh();ot!==null&&df(ot,O,-1/0,_.sortObjects)}df(C,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,rt),j=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,j&&kt.addToRenderList(m,C),this.info.render.frame++,Y===!0&&at.beginShadows();let W=p.state.shadowsArray;Ct.render(W,C,O),Y===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,k=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ot=O.cameras;if(k.length>0)for(let xt=0,At=ot.length;xt<At;xt++){let It=ot[xt];mm(X,k,C,It)}j&&kt.render(C);for(let xt=0,At=ot.length;xt<At;xt++){let It=ot[xt];pm(m,C,It,It.viewport)}}else k.length>0&&mm(X,k,C,O),j&&kt.render(C),pm(m,C,O);S!==null&&w===0&&(P.updateMultisampleRenderTarget(S),P.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(_,C,O),Me.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Y===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function df(C,O,W,X){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||V.intersectsSprite(C)){X&&_t.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);let xt=$.update(C),At=C.material;At.visible&&m.push(C,xt,At,W,_t.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||V.intersectsObject(C))){let xt=$.update(C),At=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),_t.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),_t.copy(xt.boundingSphere.center)),_t.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(At)){let It=xt.groups;for(let Wt=0,qt=It.length;Wt<qt;Wt++){let Ft=It[Wt],se=At[Ft.materialIndex];se&&se.visible&&m.push(C,xt,se,W,_t.z,Ft)}}else At.visible&&m.push(C,xt,At,W,_t.z,null)}}let ot=C.children;for(let xt=0,At=ot.length;xt<At;xt++)df(ot[xt],O,W,X)}function pm(C,O,W,X){let k=C.opaque,ot=C.transmissive,xt=C.transparent;p.setupLightsView(W),Y===!0&&at.setGlobalState(_.clippingPlanes,W),X&&ht.viewport(R.copy(X)),k.length>0&&Qc(k,O,W),ot.length>0&&Qc(ot,O,W),xt.length>0&&Qc(xt,O,W),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function mm(C,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ln(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Hn:Qn,minFilter:ji,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ot=p.state.transmissionRenderTarget[X.id],xt=X.viewport||R;ot.setSize(xt.z*_.transmissionResolutionScale,xt.w*_.transmissionResolutionScale);let At=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(N),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),j&&kt.render(W);let It=_.toneMapping;_.toneMapping=Ki;let Wt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Y===!0&&at.setGlobalState(_.clippingPlanes,X),Qc(C,W,X),P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot),st.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ft=0,se=O.length;Ft<se;Ft++){let le=O[Ft],Ve=le.object,Le=le.geometry,ae=le.material,Bt=le.group;if(ae.side===Be&&Ve.layers.test(X.layers)){let en=ae.side;ae.side=qe,ae.needsUpdate=!0,gm(Ve,W,X,Le,ae,Bt),ae.side=en,ae.needsUpdate=!0,qt=!0}}qt===!0&&(P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot))}_.setRenderTarget(At),_.setClearColor(N,z),Wt!==void 0&&(X.viewport=Wt),_.toneMapping=It}function Qc(C,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ot=C.length;k<ot;k++){let xt=C[k],At=xt.object,It=xt.geometry,Wt=X===null?xt.material:X,qt=xt.group;At.layers.test(W.layers)&&gm(At,O,W,It,Wt,qt)}}function gm(C,O,W,X,k,ot){C.onBeforeRender(_,O,W,X,k,ot),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(_,O,W,X,C,ot),k.transparent===!0&&k.side===Be&&k.forceSinglePass===!1?(k.side=qe,k.needsUpdate=!0,_.renderBufferDirect(W,O,X,k,C,ot),k.side=$n,k.needsUpdate=!0,_.renderBufferDirect(W,O,X,k,C,ot),k.side=Be):_.renderBufferDirect(W,O,X,k,C,ot),C.onAfterRender(_,O,W,X,k,ot)}function tl(C,O,W){O.isScene!==!0&&(O=Xt);let X=yt.get(C),k=p.state.lights,ot=p.state.shadowsArray,xt=k.state.version,At=Pt.getParameters(C,k.state,ot,O,W),It=Pt.getProgramCacheKey(At),Wt=X.programs;X.environment=C.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(C.isMeshStandardMaterial?G:E).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",Jt),Wt=new Map,X.programs=Wt);let qt=Wt.get(It);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===xt)return _m(C,At),qt}else At.uniforms=Pt.getUniforms(C),C.onBeforeCompile(At,_),qt=Pt.acquireProgram(At,It),Wt.set(It,qt),X.uniforms=At.uniforms;let Ft=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=at.uniform),_m(C,At),X.needsLights=j_(C),X.lightsStateVersion=xt,X.needsLights&&(Ft.ambientLightColor.value=k.state.ambient,Ft.lightProbe.value=k.state.probe,Ft.directionalLights.value=k.state.directional,Ft.directionalLightShadows.value=k.state.directionalShadow,Ft.spotLights.value=k.state.spot,Ft.spotLightShadows.value=k.state.spotShadow,Ft.rectAreaLights.value=k.state.rectArea,Ft.ltc_1.value=k.state.rectAreaLTC1,Ft.ltc_2.value=k.state.rectAreaLTC2,Ft.pointLights.value=k.state.point,Ft.pointLightShadows.value=k.state.pointShadow,Ft.hemisphereLights.value=k.state.hemi,Ft.directionalShadowMap.value=k.state.directionalShadowMap,Ft.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ft.spotShadowMap.value=k.state.spotShadowMap,Ft.spotLightMatrix.value=k.state.spotLightMatrix,Ft.spotLightMap.value=k.state.spotLightMap,Ft.pointShadowMap.value=k.state.pointShadowMap,Ft.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=qt,X.uniformsList=null,qt}function xm(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=Fo.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function _m(C,O){let W=yt.get(C);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function $_(C,O,W,X,k){O.isScene!==!0&&(O=Xt),P.resetTextureUnits();let ot=O.fog,xt=X.isMeshStandardMaterial?O.environment:null,At=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Yi,It=(X.isMeshStandardMaterial?G:E).get(X.envMap||xt),Wt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!W.morphAttributes.position,se=!!W.morphAttributes.normal,le=!!W.morphAttributes.color,Ve=Ki;X.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ve=_.toneMapping);let Le=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ae=Le!==void 0?Le.length:0,Bt=yt.get(X),en=p.state.lights;if(Y===!0&&(ut===!0||C!==M)){let Mn=C===M&&X.id===b;at.setState(X,C,Mn)}let ue=!1;X.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==en.state.version||Bt.outputColorSpace!==At||k.isBatchedMesh&&Bt.batching===!1||!k.isBatchedMesh&&Bt.batching===!0||k.isBatchedMesh&&Bt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Bt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Bt.instancing===!1||!k.isInstancedMesh&&Bt.instancing===!0||k.isSkinnedMesh&&Bt.skinning===!1||!k.isSkinnedMesh&&Bt.skinning===!0||k.isInstancedMesh&&Bt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Bt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Bt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Bt.instancingMorph===!1&&k.morphTexture!==null||Bt.envMap!==It||X.fog===!0&&Bt.fog!==ot||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==at.numPlanes||Bt.numIntersection!==at.numIntersection)||Bt.vertexAlphas!==Wt||Bt.vertexTangents!==qt||Bt.morphTargets!==Ft||Bt.morphNormals!==se||Bt.morphColors!==le||Bt.toneMapping!==Ve||Bt.morphTargetsCount!==ae)&&(ue=!0):(ue=!0,Bt.__version=X.version);let ri=Bt.currentProgram;ue===!0&&(ri=tl(X,O,k));let Js=!1,Bn=!1,ca=!1,Ae=ri.getUniforms(),Yn=Bt.uniforms;if(ht.useProgram(ri.program)&&(Js=!0,Bn=!0,ca=!0),X.id!==b&&(b=X.id,Bn=!0),Js||M!==C){ht.buffers.depth.getReversed()?(it.copy(C.projectionMatrix),Gg(it),Hg(it),Ae.setValue(L,"projectionMatrix",it)):Ae.setValue(L,"projectionMatrix",C.projectionMatrix),Ae.setValue(L,"viewMatrix",C.matrixWorldInverse);let Cn=Ae.map.cameraPosition;Cn!==void 0&&Cn.setValue(L,Ut.setFromMatrixPosition(C.matrixWorld)),Tt.logarithmicDepthBuffer&&Ae.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ae.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Bn=!0,ca=!0)}if(k.isSkinnedMesh){Ae.setOptional(L,k,"bindMatrix"),Ae.setOptional(L,k,"bindMatrixInverse");let Mn=k.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ae.setValue(L,"boneTexture",Mn.boneTexture,P))}k.isBatchedMesh&&(Ae.setOptional(L,k,"batchingTexture"),Ae.setValue(L,"batchingTexture",k._matricesTexture,P),Ae.setOptional(L,k,"batchingIdTexture"),Ae.setValue(L,"batchingIdTexture",k._indirectTexture,P),Ae.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Ae.setValue(L,"batchingColorTexture",k._colorsTexture,P));let Zn=W.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&Ht.update(k,W,ri),(Bn||Bt.receiveShadow!==k.receiveShadow)&&(Bt.receiveShadow=k.receiveShadow,Ae.setValue(L,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Yn.envMap.value=It,Yn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Yn.envMapIntensity.value=O.environmentIntensity),Bn&&(Ae.setValue(L,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&K_(Yn,ca),ot&&X.fog===!0&&mt.refreshFogUniforms(Yn,ot),mt.refreshMaterialUniforms(Yn,X,H,Z,p.state.transmissionRenderTarget[C.id]),Fo.upload(L,xm(Bt),Yn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Fo.upload(L,xm(Bt),Yn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ae.setValue(L,"center",k.center),Ae.setValue(L,"modelViewMatrix",k.modelViewMatrix),Ae.setValue(L,"normalMatrix",k.normalMatrix),Ae.setValue(L,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Mn=X.uniformsGroups;for(let Cn=0,pf=Mn.length;Cn<pf;Cn++){let $r=Mn[Cn];B.update($r,ri),B.bind($r,ri)}}return ri}function K_(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function j_(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,O,W){yt.get(C.texture).__webglTexture=O,yt.get(C.depthTexture).__webglTexture=W;let X=yt.get(C);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,O){let W=yt.get(C);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};let Q_=L.createFramebuffer();this.setRenderTarget=function(C,O=0,W=0){S=C,T=O,w=W;let X=!0,k=null,ot=!1,xt=!1;if(C){let It=yt.get(C);if(It.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(It.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(It.__hasExternalTextures)P.rebindTextures(C,yt.get(C.texture).__webglTexture,yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ft=C.depthTexture;if(It.__boundDepthTexture!==Ft){if(Ft!==null&&yt.has(Ft)&&(C.width!==Ft.image.width||C.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(xt=!0);let qt=yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qt[O])?k=qt[O][W]:k=qt[O],ot=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?k=yt.get(C).__webglMultisampledFramebuffer:Array.isArray(qt)?k=qt[W]:k=qt,R.copy(C.viewport),D.copy(C.scissor),U=C.scissorTest}else R.copy(dt).multiplyScalar(H).floor(),D.copy(wt).multiplyScalar(H).floor(),U=ct;if(W!==0&&(k=Q_),ht.bindFramebuffer(L.FRAMEBUFFER,k)&&X&&ht.drawBuffers(C,k),ht.viewport(R),ht.scissor(D),ht.setScissorTest(U),ot){let It=yt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,It.__webglTexture,W)}else if(xt){let It=yt.get(C.texture),Wt=O;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.__webglTexture,W,Wt)}else if(C!==null&&W!==0){let It=yt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,It.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(C,O,W,X,k,ot,xt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){ht.bindFramebuffer(L.FRAMEBUFFER,At);try{let It=C.texture,Wt=It.format,qt=It.type;if(!Tt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-X&&W>=0&&W<=C.height-k&&L.readPixels(O,W,X,k,$t.convert(Wt),$t.convert(qt),ot)}finally{let It=S!==null?yt.get(S).__webglFramebuffer:null;ht.bindFramebuffer(L.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(C,O,W,X,k,ot,xt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){let It=C.texture,Wt=It.format,qt=It.type;if(!Tt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=C.width-X&&W>=0&&W<=C.height-k){ht.bindFramebuffer(L.FRAMEBUFFER,At);let Ft=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ft),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),L.readPixels(O,W,X,k,$t.convert(Wt),$t.convert(qt),0);let se=S!==null?yt.get(S).__webglFramebuffer:null;ht.bindFramebuffer(L.FRAMEBUFFER,se);let le=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Vg(L,le,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ft),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.deleteBuffer(Ft),L.deleteSync(le),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,O=null,W=0){C.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,C=arguments[1]);let X=Math.pow(2,-W),k=Math.floor(C.image.width*X),ot=Math.floor(C.image.height*X),xt=O!==null?O.x:0,At=O!==null?O.y:0;P.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,xt,At,k,ot),ht.unbindTexture()};let ty=L.createFramebuffer(),ey=L.createFramebuffer();this.copyTextureToTexture=function(C,O,W=null,X=null,k=0,ot=null){C.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1],O=arguments[2],ot=arguments[3]||0,W=null),ot===null&&(k!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=k,k=0):ot=0);let xt,At,It,Wt,qt,Ft,se,le,Ve,Le=C.isCompressedTexture?C.mipmaps[ot]:C.image;if(W!==null)xt=W.max.x-W.min.x,At=W.max.y-W.min.y,It=W.isBox3?W.max.z-W.min.z:1,Wt=W.min.x,qt=W.min.y,Ft=W.isBox3?W.min.z:0;else{let Zn=Math.pow(2,-k);xt=Math.floor(Le.width*Zn),At=Math.floor(Le.height*Zn),C.isDataArrayTexture?It=Le.depth:C.isData3DTexture?It=Math.floor(Le.depth*Zn):It=1,Wt=0,qt=0,Ft=0}X!==null?(se=X.x,le=X.y,Ve=X.z):(se=0,le=0,Ve=0);let ae=$t.convert(O.format),Bt=$t.convert(O.type),en;O.isData3DTexture?(P.setTexture3D(O,0),en=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),en=L.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),en=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let ue=L.getParameter(L.UNPACK_ROW_LENGTH),ri=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Js=L.getParameter(L.UNPACK_SKIP_PIXELS),Bn=L.getParameter(L.UNPACK_SKIP_ROWS),ca=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Le.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Le.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Wt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ft);let Ae=C.isDataArrayTexture||C.isData3DTexture,Yn=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let Zn=yt.get(C),Mn=yt.get(O),Cn=yt.get(Zn.__renderTarget),pf=yt.get(Mn.__renderTarget);ht.bindFramebuffer(L.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,pf.__webglFramebuffer);for(let $r=0;$r<It;$r++)Ae&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(C).__webglTexture,k,Ft+$r),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(O).__webglTexture,ot,Ve+$r)),L.blitFramebuffer(Wt,qt,xt,At,se,le,xt,At,L.DEPTH_BUFFER_BIT,L.NEAREST);ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||C.isRenderTargetTexture||yt.has(C)){let Zn=yt.get(C),Mn=yt.get(O);ht.bindFramebuffer(L.READ_FRAMEBUFFER,ty),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,ey);for(let Cn=0;Cn<It;Cn++)Ae?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zn.__webglTexture,k,Ft+Cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zn.__webglTexture,k),Yn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mn.__webglTexture,ot,Ve+Cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mn.__webglTexture,ot),k!==0?L.blitFramebuffer(Wt,qt,xt,At,se,le,xt,At,L.COLOR_BUFFER_BIT,L.NEAREST):Yn?L.copyTexSubImage3D(en,ot,se,le,Ve+Cn,Wt,qt,xt,At):L.copyTexSubImage2D(en,ot,se,le,Wt,qt,xt,At);ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Yn?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(en,ot,se,le,Ve,xt,At,It,ae,Bt,Le.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(en,ot,se,le,Ve,xt,At,It,ae,Le.data):L.texSubImage3D(en,ot,se,le,Ve,xt,At,It,ae,Bt,Le):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ot,se,le,xt,At,ae,Bt,Le.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ot,se,le,Le.width,Le.height,ae,Le.data):L.texSubImage2D(L.TEXTURE_2D,ot,se,le,xt,At,ae,Bt,Le);L.pixelStorei(L.UNPACK_ROW_LENGTH,ue),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ri),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Js),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ca),ot===0&&O.generateMipmaps&&L.generateMipmap(en),ht.unbindTexture()},this.copyTextureToTexture3D=function(C,O,W=null,X=null,k=0){return C.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,C=arguments[2],O=arguments[3],k=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,O,W,X,k)},this.initRenderTarget=function(C){yt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),ht.unbindTexture()},this.resetState=function(){T=0,w=0,S=null,ht.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Tr=11,hc=5,Oo=[],ih=(i,t)=>t*Tr+i;function sw(i,t){let e=[],n=[],r=45809+t,s=()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296-.5)*.202;for(let o=0;o<=hc;o++){let a=[];for(let c=0;c<=Tr;c++)a.push([i*(c/Tr-.5)+(c===0||c===Tr?0:s()),-.13+2.17*o/hc+(o===0||o===hc?0:s())]);e.push(a)}for(let o=0;o<hc;o++)for(let a=0;a<Tr;a++){let c=[e[o][a],e[o][a+1],e[o+1][a+1],e[o+1][a]],l=[];for(let f=0;f<4;f++){let h=c[f],d=c[(f+1)%4];l.push(h,[(h[0]+d[0])*.5+(f%2&&Math.abs(h[0])<i/2?.044*Math.sin(h[1]+d[1]+o):0),(h[1]+d[1])*.5+(f%2===0&&h[1]>-.12&&h[1]<2.03?.052*Math.cos(h[0]+d[0]+a):0)])}let u=[o===0?-1:ih(a,o-1),a===Tr-1?-1:ih(a+1,o),o===hc-1?-1:ih(a,o+1),a===0?-1:ih(a-1,o)];n.push({points:l,i:a,j:o,neighbors:u,open:!1,x:c.reduce((f,h)=>f+h[0],0)*.25,y:c.reduce((f,h)=>f+h[1],0)*.25})}return n}function Hd(i){let t=[],e=[],n=[],r=[],{cells:s,mesh:o,id:a}=i,c=new Dt;function l(f,h,d,g,x,m=!1){c.set(x);for(let p of[h,d,g])t.push(...p),e.push(c.r,c.g,c.b),n.push((p[0]+a*.31+(m?p[2]:0))/3,(p[1]+(m?p[2]:0))/3);r.push(f)}for(let[f,h]of s.entries()){if(h.open)continue;let d=.211,g=[h.x,h.y,d],x=[h.x,h.y,-d];for(let m=0;m<8;m++){let p=h.points[m],v=h.points[(m+1)%8],y=[...p,d],_=[...v,d],A=[...p,-d],T=[...v,-d];l(f,g,y,_,12363669),l(f,x,T,A,12363669);let w=h.neighbors[m>>1];(w<0||s[w].open)&&(l(f,y,A,T,9465688,!0),l(f,y,T,_,10257002,!0))}}let u=new Ee;u.setAttribute("position",new Qt(t,3)),u.setAttribute("color",new Qt(e,3)),u.setAttribute("uv",new Qt(n,2)),u.computeVertexNormals(),o.geometry.dispose(),o.geometry=u,i.lookup=r,o.visible=r.length!==0,o.visible&&u.computeBoundingSphere()}function T0(i,t,e,n,r,s){let[o,a,c]=i,l=s.clone();l.onBeforeCompile=h=>{h.vertexShader=`varying vec3 localPoint;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPoint=position;`),h.fragmentShader=`varying vec3 localPoint;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    if(abs(localPoint.z)>.21){
     if(abs(localPoint.y-1.81)<.135){
      float paint=step(.49,fract((localPoint.x-.45*localPoint.y)*1.18));
      diffuseColor.rgb*=mix(vec3(.77,.15,.046),vec3(1.72,1.56,1.27),paint);
     }
     if(localPoint.y<.42)diffuseColor.rgb*=.69;
    }`)};let u=new te(new Ee,l);u.position.set(o,e,a),u.receiveShadow=u.castShadow=!0,u.layers.set(1),u.userData={fragile:!0,panel:t,type:"wall"},u.name="Cover"+t;let f={id:t,mesh:u,cells:sw(c,t),where:i};Oo.push(f),n.add(u),r.push(u),u.updateMatrixWorld(),Hd(f)}function A0(i,t){let e=Oo[i],n=e?.cells[t];if(!n||n.open)return!1;n.open=!0;let r=new Set,s=[];for(let o=0;o<Tr;o++)e.cells[o].open||(r.add(o),s.push(o));for(let o of s)for(let a of e.cells[o].neighbors)a<0||r.has(a)||e.cells[a].open||(r.add(a),s.push(a));for(let[o,a]of e.cells.entries())r.has(o)||(a.open=!0);return Hd(e),!0}function E0(){for(let i of Oo)if(i.cells.some(t=>t.open)){for(let t of i.cells)t.open=!1;Hd(i)}}function zo(i,t,e=.31){let n=Oo.find(r=>r.where===i);return n?n.cells.some(r=>!r.open&&Math.abs(i[0]+r.x-t)<i[2]/(2*Tr)+e):!0}var rh=class extends $a{constructor(t){super(t),this.type=Hn}parse(t){let o=function(S,b){switch(S){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(b||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(b||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(b||""))}},f=function(S,b,M){b=b||1024;let D=S.pos,U=-1,N=0,z="",F=String.fromCharCode.apply(null,new Uint16Array(S.subarray(D,D+128)));for(;0>(U=F.indexOf(`
`))&&N<b&&D<S.byteLength;)z+=F,N+=F.length,D+=128,F+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(D,D+128)));return-1<U?(M!==!1&&(S.pos+=N+U+1),z+F.slice(0,U)):!1},h=function(S){let b=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},z,F;for((S.pos>=S.byteLength||!(z=f(S)))&&o(1,"no header found"),(F=z.match(b))||o(3,"bad initial token"),N.valid|=1,N.programtype=F[1],N.string+=z+`
`;z=f(S),z!==!1;){if(N.string+=z+`
`,z.charAt(0)==="#"){N.comments+=z+`
`;continue}if((F=z.match(M))&&(N.gamma=parseFloat(F[1])),(F=z.match(R))&&(N.exposure=parseFloat(F[1])),(F=z.match(D))&&(N.valid|=2,N.format=F[1]),(F=z.match(U))&&(N.valid|=4,N.height=parseInt(F[1],10),N.width=parseInt(F[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||o(3,"missing format specifier"),N.valid&4||o(3,"missing image size specifier"),N},d=function(S,b,M){let R=b;if(R<8||R>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);R!==(S[2]<<8|S[3])&&o(3,"wrong scanline width");let D=new Uint8Array(4*b*M);D.length||o(4,"unable to allocate buffer space");let U=0,N=0,z=4*R,F=new Uint8Array(4),Z=new Uint8Array(z),H=M;for(;H>0&&N<S.byteLength;){N+4>S.byteLength&&o(1),F[0]=S[N++],F[1]=S[N++],F[2]=S[N++],F[3]=S[N++],(F[0]!=2||F[1]!=2||(F[2]<<8|F[3])!=R)&&o(3,"bad rgbe scanline format");let K=0,rt;for(;K<z&&N<S.byteLength;){rt=S[N++];let wt=rt>128;if(wt&&(rt-=128),(rt===0||K+rt>z)&&o(3,"bad scanline data"),wt){let ct=S[N++];for(let V=0;V<rt;V++)Z[K++]=ct}else Z.set(S.subarray(N,N+rt),K),K+=rt,N+=rt}let dt=R;for(let wt=0;wt<dt;wt++){let ct=0;D[U]=Z[wt+ct],ct+=R,D[U+1]=Z[wt+ct],ct+=R,D[U+2]=Z[wt+ct],ct+=R,D[U+3]=Z[wt+ct],U+=4}H--}return D},g=function(S,b,M,R){let D=S[b+3],U=Math.pow(2,D-128)/255;M[R+0]=S[b+0]*U,M[R+1]=S[b+1]*U,M[R+2]=S[b+2]*U,M[R+3]=1},x=function(S,b,M,R){let D=S[b+3],U=Math.pow(2,D-128)/255;M[R+0]=xr.toHalfFloat(Math.min(S[b+0]*U,65504)),M[R+1]=xr.toHalfFloat(Math.min(S[b+1]*U,65504)),M[R+2]=xr.toHalfFloat(Math.min(S[b+2]*U,65504)),M[R+3]=xr.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let p=h(m),v=p.width,y=p.height,_=d(m.subarray(m.pos),v,y),A,T,w;switch(this.type){case on:w=_.length/4;let S=new Float32Array(w*4);for(let M=0;M<w;M++)g(_,M*4,S,M*4);A=S,T=on;break;case Hn:w=_.length/4;let b=new Uint16Array(w*4);for(let M=0;M<w;M++)x(_,M*4,b,M*4);A=b,T=Hn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:v,height:y,data:A,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(t){return this.type=t,this}load(t,e,n,r){function s(o,a){switch(o.type){case on:case Hn:o.colorSpace=Yi,o.minFilter=Xe,o.magFilter=Xe,o.generateMipmaps=!1,o.flipY=!0;break}e&&e(o,a)}return super.load(t,s,n,r)}};function Ss(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Ee,l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(let u in s){let f=C0(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][h]);let g=C0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function C0(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new xe(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/e;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<e;g++){let x=u.getComponent(h,g);a.setComponent(h+f,g,x)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}var xn=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let i=0;i<256;i++)xn[256+i]=xn[i];function Wd(i){return i*i*i*(i*(i*6-15)+10)}function ws(i,t,e){return t+i*(e-t)}function Ar(i,t,e,n){let r=i&15,s=r<8?t:e,o=r<4?e:r==12||r==14?t:n;return((r&1)==0?s:-s)+((r&2)==0?o:-o)}var ko=class{noise(t,e,n){let r=Math.floor(t),s=Math.floor(e),o=Math.floor(n),a=r&255,c=s&255,l=o&255;t-=r,e-=s,n-=o;let u=t-1,f=e-1,h=n-1,d=Wd(t),g=Wd(e),x=Wd(n),m=xn[a]+c,p=xn[m]+l,v=xn[m+1]+l,y=xn[a+1]+c,_=xn[y]+l,A=xn[y+1]+l;return ws(x,ws(g,ws(d,Ar(xn[p],t,e,n),Ar(xn[_],u,e,n)),ws(d,Ar(xn[v],t,f,n),Ar(xn[A],u,f,n))),ws(g,ws(d,Ar(xn[p+1],t,e,h),Ar(xn[_+1],u,e,h)),ws(d,Ar(xn[v+1],t,f,h),Ar(xn[A+1],u,f,h))))}};var ow=I,Er=Dt,Cs=Math.PI,Is=Math.sin,aw=Math.cos,Vo=Md.clamp,ah=.7;Zt.fog_fragment=Zt.fog_fragment.replace("fogColor, fogFactor )","fogColor, fogFactor * "+ah.toFixed(2)+" )");var R0=9735,I0=()=>(R0=Math.imul(1664525,R0)+1013904223>>>0)/4294967296,re=(i,t)=>i+I0()*(t-i),ch=i=>i[Math.floor(i.length*I0())],cw=new ko,_n=(i,t)=>cw.noise(i,4.6,t),_e=new La,ee=new nn(39,1,.37,740);var Wn=[],P0=[];ee.position.set(0,6.18,0);ee.rotation.order="YXZ";var ce,lw=new ds,Ke={},er={},Cr=new Map,oh=new Set,An,fc,dc,lh,As,qd,Yd,Ci,ir,sh,Ts=!1,hh=[["B\xECnh minh",16760480,5465728,11118769,15969427,9600640,16762016,2.52,1.67,.15,.16],["Gi\u1EEFa tr\u01B0a",16774106,5071475,11712434,16772563,9868430,16774106,3.27,2.05,.32,.75],["Ho\xE0ng h\xF4n",16757351,3160388,13019271,16758125,9075827,16760188,2.53,1.19,.194,.135],["Ban \u0111\xEAm",12639487,857394,5335177,12245503,3755625,9553407,1.85,.78,.23,.203]],Et=(i,t,e)=>new ow(i,t,e);function Rr(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let r=new Ba(n);return r.colorSpace=dn,r}var Ds=Rr(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);[1,.68,.28,.08,0].forEach((e,n)=>t.addColorStop(n/4,"rgba(255,255,255,"+e+")")),i.fillStyle=t,i.fillRect(0,0,128,128)});function mc(i,t,e,n,r,s=_e){let o=new te(i,t);return o.position.set(e,n,r),s.add(o),o}function Ps(i,t,e,n,r,s,o=0,a=0,c=0,l=0){let u=i.attributes.position,f=i.attributes.uv,h=new Er(e),d=new Float32Array(u.count*3);for(let x=0;x<u.count;x++)h.clone().multiplyScalar(1-l*(1-f.getY(x))).toArray(d,x*3);i.setAttribute("color",new xe(d,3)),(o||a||c)&&i.applyMatrix4(new Ot().makeRotationFromEuler(new Un(o,a,c,"YXZ"))),i.translate(n,r,s);let g=Ke[t]||t;Cr.has(g)||Cr.set(g,[]),Cr.get(g).push(i)}function Xd(){for(let[i,t]of Cr){let e=t.every(r=>r.index)||t.every(r=>!r.index)?t:t.map(r=>r.index?r.toNonIndexed():r),n=mc(Ss(e),i,0,0,0);n.castShadow=n.receiveShadow=!oh.has(i),i.userData.type&&(n.userData.type=i.userData.type,Wn.push(n))}Cr.clear()}var je=3683120,Zd=7825499,uw=13020306;function Je(i,t,e,n,r,s,o=uw,a="wall",c=0,l=0,u=0){let f=new Sn(n,r,s),h=f.attributes.uv;for(let d=0;d<24;d++){let g=d>>3,x=a==="wall"?4:2;h.setXY(d,h.getX(d)*(g===0?s:n)/x+i*.37,h.getY(d)*(g===1?s:r)/x+e*.35)}Ps(f,a,o,i,t,e,l,c,u)}var Gt=(i,t,e,n,r,s,o=Zd,a=0,c=0,l=0)=>Je(i,t,e,n,r,s,o,"iron",a,c,l);function nr(i,t,e,n,r,s=je,o=0,a=0,c=n,l="iron",u=10){Ps(new mn(n,c,r,u),l,s,i,t,e,a,0,o,.24)}function Rs(i,t,e,n,r,s,o=16777215,a=0,c=0,l=0){Ps(new Fe(n,r),s,o,i,t,e,c,a,l)}function gc(i,t,e,n,r=.021){Rs(i,r,t,e,n,"ao",2166278,0,-Cs/2)}function D0(i,t,e,n,r,s){let o=Rr(768,Math.round(768*r/n),s),a=new Kn({map:o,vertexColors:!0});a.userData.type="metal",Rs(i,t,e,n,r,a)}function Jd(i,t,e,n=.13,r=16760944){Je(i,t,e,n,.075,.085,r,"lit");let s=new Ji(new wi({map:Ds,color:r,blending:hi,depthWrite:!1}));s.position.set(i,t,e+.08),s.scale.set(n*4,n*3,1),_e.add(s),P0.push(s)}var pc=1;async function L0(i,t){ce=new eh({canvas:i,antialias:!1,powerPreference:"high-performance"}),ce.shadowMap.enabled=!0,ce.shadowMap.type=au,ce.shadowMap.autoUpdate=!1,await Promise.all(["sand","sandn","rock","rockn","wall","walln","iron","ironn","sandr","wallr","ironr","rockr","scrub","fence","cloud"].map(async e=>{let n=er[e]=await lw.loadAsync("./a/"+e+(e=="fence"?".png":e==="cloud"||e==="scrub"?".webp":".jpg"));n.wrapS=n.wrapT=xo,n.anisotropy=4,["iron","wall","rock","sand","scrub","fence"].includes(e)&&(n.colorSpace=dn),t()}));for(let e of["sand","rock","wall","iron"]){let n=Ke[e]=new wn({map:er[e],roughnessMap:er[e+"r"],normalMap:er[e+"n"],vertexColors:!0,roughness:1,metalness:e==="iron"?.26:0});n.normalScale.setScalar({rock:.73,iron:.45,wall:.48,sand:.43}[e]),n.color.setRGB(...{rock:[2.12,2.24,2.55],sand:[1.5,1.73,2.1],wall:[1.15,1.12,1.1],iron:[2.5,2.1,1.89]}[e]),n.userData.type={sand:"sand",rock:"rock",iron:"metal",wall:"wall"}[e]}er.sky=await new rh().loadAsync("./a/sky.hdr"),t(),Ke.dish=Ke.iron.clone(),Ke.dish.side=Be,Ke.glass=new wn({color:16777215,vertexColors:!0,roughness:.23,metalness:.25,emissive:1713968}),Ke.glass.userData.type="glass",Ke.ao=new Vn({map:Ds,transparent:!0,opacity:.86,vertexColors:!0,depthWrite:!1}),Ke.lit=new Vn({vertexColors:!0}),er.fence.repeat.set(7,5);for(let e of["fence","scrub"])Ke[e]=new Kn({map:er[e],side:Be,vertexColors:!0,alphaTest:.29});oh.add(Ke.ao),oh.add(Ke.lit),oh.add(Ke.fence),_e.fog=new Da(15121047,.009),An=new Io(16777215,4),fc=new Ka(16772845,15903366,1.7),dc=new Io(16769739,1),dc.position.set(-4,6,3),An.castShadow=!0,Object.assign(An.shadow.camera,{left:-37,right:37,top:25,bottom:-25,near:1,far:145}),An.shadow.normalBias=.032,An.shadow.bias=-13e-5,An.target.position.set(0,0,-31),_e.add(An,fc,dc,An.target),hw(),dw(),Xd(),t(),mw(),Xd(),t(),gw(),xw(),Xd(),_w(),t(),_e.children.forEach(e=>{e.isLight?e.layers.enable(1):e.isMesh&&e!==lh&&e.layers.set(1)}),ee.layers.set(1)}function $d(i){pc=i;let t=[1024,1536,2048,3072][i];t!=An.shadow.mapSize.x&&(An.shadow.mapSize.set(t,t),An.shadow.map?.dispose(),An.shadow.map=null,ce.shadowMap.needsUpdate=!0)}function hw(){ir={hdri:{value:er.sky},cloud:{value:er.cloud},time:{value:0},high:{value:new Er},horizon:{value:new Er},tint:{value:new Er},dir:{value:Et()},night:{value:0},storm:{value:0}},Yd=mc(new ui(660,48,24),new Ne({side:qe,depthWrite:!1,uniforms:ir,vertexShader:`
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
 }`}),0,0,0),Yd.renderOrder=-10}function Kd(i,t){Ts=t,Ci=i==3;let[,e,n,r,s,o,a,c,l,u,f]=hh[i];ir.high.value.set(n),ir.horizon.value.set(r),ir.tint.value.set(s),ir.night.value=+Ci,ir.storm.value=t?ah:0,ir.dir.value.set(u,f,-1).normalize(),_e.fog.color.set(t?9927259:o),_e.fog.density=t?.005:Ci?.00245:i==1?.00162:.00194,fc.color.set(Ci?9486335:i===1?14479103:11978194),fc.groundColor.set(Ci?6649781:12949629),fc.intensity=l,An.color.set(a),An.intensity=c*(t?.55:1),An.position.set(i==0?-48:49,i==1?63:24,-79),dc.intensity=Ci?.6:i==1?1.07:.61,dc.color.set(Ci?8962047:14931139);for(let h of P0)h.material.opacity=Ci?1:.34;ce.shadowMap.needsUpdate=!0}function Es(i){let t=Math.max(0,-i-40);return 9.66+.069*(Math.max(i,-40)+30)+3.38*Is((Math.max(i,-40)+28)*.073)+Math.min(t,130)*.096+5.4*Is(t*.086)*Math.min(1,t/32)}function be(i,t){let e=Vo((Math.abs(i)-18)/13,0,1),n=Vo((-t-51)/120,0,1),r=Vo((t+20)/16,0,1),s=Vo((Math.abs(i-Es(t))-3.8)*.42,0,1),a=(.49+.49*Math.sin(i*.13+t*.084+1.2*_n(i*.026,t*.035)))**2*(.4+3.2*e)*n;return-.04+n*1.48+(e*(2.2+2*_n(i*.075,t*.064)+.5*_n(i*.17,t*.2))+a+r*(3.77+.52*_n(i*.44,t*.39))+.022*_n(i,t))*s+r*3.18*(1-s)}function U0(i,t,e,n,r){let s=[[0,1.35],[.18,1.01],[.24,.91],[.27,.94],[.29,.825],[.55,.74],[.575,.76],[.605,.68],[.87,.64],[.94,.694],[1,.57],[1.01,.001]],o=36,a=new Fe(1,1,o,s.length-1),c=a.attributes.position,l=a.attributes.uv,u=[];for(let h=0;h<c.count;h++){let d=Math.floor(h/(o+1)),g=h%(o+1)*2*Cs/o,[x,m]=s[d],p=aw(g),v=Is(g),y=1+.25*_n(i+p*2,v*2)+.107*_n(p*6,t+v*7)+.04*_n(t+d,p*5+v*4),_=e*m*p*y,A=n*m*v*y,T=r*x*(1+.065*_n(i+p*3,v*3)+.1*p);c.setXYZ(h,_,T,A),l.setXY(h,g*e/6.5,(T+A*.2)/6.6);let w=new Er([9593675,11499094,11895132,13143652,9721397,11826512,14984817,9917750,11958096,13539435,14921336,13338458][d]);w.multiplyScalar(.74+.28*_n(i+p*5,v*6)+.19*p),u.push(w.r,w.g,w.b)}a.computeVertexNormals(),a.setAttribute("color",new Qt(u,3));let f=Ke.rock;f.side=Be,Cr.has(f)||Cr.set(f,[]),a.translate(i,-.52,t),Cr.get(f).push(a)}function fw(){for(let r of[[-47,-95,18,11,20],[-33,-99,7,9,16],[-27,-108,6,6,11],[-25,-119,5,5,9],[-54,-113,13,12,15],[51,-101,15,11,18],[42,-106,8,9,14],[35,-114,5,6,12],[35,-135,6,5,17],[-61,-174,23,16,26],[-42,-178,7,8,21],[-31,-181,7,7,15],[64,-179,22,13,24],[86,-75,21,14,25],[-93,-69,23,12,21]])U0(...r);for(let r=0;r<310;r++){let s=re(-500,-64),o=ch([-1,1])*re(17,64);Math.abs(o-Es(s))>5&&uh(o,s,re(.38,2.23))}for(let r of[-1,1]){let s=new Fe(.63,100,1,190).rotateX(-Cs/2),o=s.attributes.position,a=s.attributes.uv;for(let c=0;c<o.count;c++){let l=o.getZ(c)-74,u=o.getX(c)+r*.82-9.7+3.6*Is((l+34)*.082)+.075*(l+30);o.setXYZ(c,u,be(u,l)+.039,l),a.setXY(c,c%2,l*.23)}s.computeVertexNormals(),Ps(s,"sand",12818280,0,0,0)}let i=-17,t=-84,e=be(i,t);Je(i,e+1.72,t,9,4,5,12752752),Gt(i,e+3.91,t,9.65,.21,5.6,8877411,0,.059),Gt(i+1.75,e+1.46,t+2.53,4,3.04,.12,4602935);for(let r=0;r<6;r++)Gt(i+1.75,e+1.87+r*.22,t+2.64,4,.18,.085,Zd);for(let r=-3;r<0;r++)Je(i+r,e+2.4,t+2.56,.9,1,.1,1514266,"wall");Gt(i,e+3.3,t+2.68,9.06,.16,.12,11750435),gc(i,t+2,16,5,e+.18),D0(i-2,e+1.36,t+2.59,2.77,.71,(r,s,o)=>{r.fillStyle="#ede2bd",r.fillRect(0,0,s,o),r.fillStyle="#503728",r.font="bold 160px sans-serif",r.fillText("N\xBA  07",41,153,690)});{let o=be(24.4,-90);for(let a of[-1,1])for(let c of[-1,1])Gt(24.4+1.42*a,o+3.15,-90+1.42*c,.235,7.82,.235,5519660),Gt(24.4,o+3.21,-90+1.42*c,.14,6.9,.14,6374971,0,0,a*.42);nr(24.4,o+6.85,-90,2.91,.25,4533793,0,0,2.91,"iron",22),nr(24.4,o+8.87,-90,2.51,3.96,9914923,0,0,2.51,"iron",22);for(let a=0;a<4;a++)nr(24.4,o+7.13+1.17*a,-90,2.56,.113,4271656,0,0,2.56,"iron",22);nr(24.4,o+11.48,-90,.08,1.28,6437931,0,0,2.84,"iron",22);for(let a=0;a<2;a++)Gt(24.4-1.4+a*.56,o+4.06,-90+2.1,.055,8.32,.055,je);for(let a=0;a<19;a++)Gt(24.4-1.12,o+.53+a*.42,-90+2.13,.61,.045,.06,je)}let n;for(let[r,s,o]of[[12.75,-24.8,7.96],[11.1,-47,7.4],[14.84,-68,6.85],[12.5,-91,6.55],[18.34,-116,6.83],[25.6,-143,6.89],[23.8,-170,6.82]]){let a=be(r,s);nr(r,a+o*.5,s,.097,o,6965302,0,0,.156,"iron",8),Gt(r,a+o-.47,s,2.21,.126,.137,6505522);for(let c of[-.92,.92]){Gt(r+c*.39,a+o-.88,s,.062,1.12,.06,je,0,0,-c*.93),nr(r+c,a+o-.31,s,.073,.27,4338731),nr(r+c,a+o-.16,s,.088,.132,8950668);let l=Et(r+c,a+o-.12,s);if(n){let u=n.clone();u.x+=c;let f=u.clone().lerp(l,.5);f.y-=2.05;let h=new us(u,f,l);Ps(new Ya(h,16,.019,4,!1),"iron",2762789,0,0,0)}}n=Et(r,a+o-.12,s)}}var N0=[];function jd(i){for(let{mtn:t,near:e,far:n}of N0)t.geometry=pc>1||i>=2?e:n}function dw(){for(let a=0;a<3;a++){let c=524+a*203,l=94+a*38,u=196,f=new Fe(c,l,u,44);f.rotateX(-Cs/2);let h=f.attributes.position,d=f.attributes.uv,g=[];for(let y=0;y<h.count;y++){let _=h.getX(y),A=h.getZ(y),T=_/(2.26+a*.5)+a*45,w=A/(1.97+a*.42),S=(U,N)=>_n(T*U+25,w*N),b=1-Math.abs(A*2/l+.12*S(.09,.07)),M=1-Math.abs(S(.056,.046))*.61-Math.abs(S(.13,.09))*.28-Math.abs(S(.32,.19))*.16+S(.72,.63)*.052,R=(9+a*8+(a?21:16)*M+11*S(.041,.02)+5.8*Is(T*.14+1.8*a)+1.55*S(.6,.3))*Math.pow(Math.max(0,b),.68)-1;R*=(1-.44*Math.exp(-(((_-55-a*20)/35)**2)))*1.43,h.setY(y,R),d.setXY(y,_/13,(A+R*.53)/12);let D=new Er([9858642,7164753,5914955][a]).multiplyScalar(.68+.39*M+.13*S(.3,.54));g.push(D.r,D.g,D.b)}f.computeVertexNormals(),f.setAttribute("color",new Qt(g,3));let x=Ke.rock.clone();x.normalScale.set(.64,.64);let m=mc(f,x,0,0,-531-a*79),p=f.clone(),v=[];for(let y=0;y<44;y+=2)for(let _=0;_<u;_+=2){let A=y*(u+1)+_,T=A+2*(u+1);v.push(A,T,A+2,T,T+2,A+2)}p.setIndex(v),p.attributes=f.attributes,N0.push({mtn:m,near:f,far:p})}let i=new Fe(246,547,180,452);i.rotateX(-Cs/2);let t=i.attributes.position,e=i.attributes.uv,n=[];for(let a=0;a<t.count;a++){let c=t.getX(a),l=t.getZ(a)-261,u=be(c,l);t.setY(a,u),e.setXY(a,c/7+.13*_n(c*.14,l*.16),l/7+.11*_n(c*.105,l*.1));let f=new Er(15778956).multiplyScalar(.95+.28*_n(c*.24,l*.19)+.18*_n(c,l)-.065*u);n.push(f.r,f.g,f.b)}i.computeVertexNormals(),i.setAttribute("color",new Qt(n,3)),sh=mc(i,Ke.sand,0,0,-261),sh.receiveShadow=!0,sh.userData.type="sand",Wn.push(sh);function r(a,c,l,u,f=!1,h=-511,d=-7){let g=Math.ceil(d-h)*2,x=new Fe(c,d-h,1,g);x.rotateX(-Cs/2);let m=x.attributes.position,p=x.attributes.uv;for(let v=0;v<m.count;v++){let y=m.getZ(v)+(h+d)/2,_=m.getX(v)+a+Es(y);m.setXYZ(v,_,be(Es(y),y)+l+.055,y),p.setXY(v,v%2*c/4,y/5)}x.computeVertexNormals(),Ps(x,"wall",u,0,0,0)}r(0,5.56,.001,8484713);for(let a of[-1,1])r(2.51*a,.068,.012,15193001),r(2.84*a,.22,0,13217160);for(let a=-509;a<-7;a+=4.5)r(0,.104,.017,16764006,!0,a,a+2.31);for(let a=-19;a>-475;a-=7){let c=Es(a)+3.29,l=be(c,a);Gt(c,l+.39,a,.091,.85,.11,14797732),Gt(c,l+.68,a,.103,.144,.124,je)}fw();let s=new Ti(new yr(1,0),Ke.rock.clone(),740);s.material.vertexColors=!1,s.count=0,s.receiveShadow=!0,s.castShadow=!0,_e.add(s);let o=new we;for(let a=0;a<730;a++){let c=re(-40,40),l=re(-55,-4);if(Math.abs(c-Es(l))<3.48)continue;let u=re(.03,.22)*(Math.abs(c)>20?5:1);if(a<75&&(Math.abs(c)>18||l>-15)&&(u*=4),u>.43){uh(c,l,u);continue}o.position.set(c,be(c,l),l),o.scale.set(u,u*re(.48,.83),u*re(.7,1.4)),o.rotation.set(re(-.4,.4),c,0),o.updateMatrix(),s.setMatrixAt(s.count,o.matrix),s.setColorAt(s.count++,new Er(ch([12223586,10383430,13934442])))}s.computeBoundingSphere();for(let a=0;a<91;a++){let c=re(-37,37),l=re(-55,-5);if(Math.abs(c-Es(l))<3.61)continue;let u=be(c,l),f=re(.28,1.45);for(let h=0;h<3;h++)Rs(c,u+f*.32,l,f,f*.75,"scrub",ch([16769200,16774875,16777215]),h*1.05+c);gc(c,l,f*1.6,f,u+.07)}for(let[a,c,l]of[[-6,-9,2],[6.7,-9,1.7],[5.9,-10,.94],[8.2,-12,1.32],[-2,-9,.69],[-4,-13,1.32],[-8,-17,1.9],[12,-17,1.04],[-13,-28,3.9],[-15,-30,3.8],[-11,-29,1.87],[-8.6,-29,.91],[18,-39,3.4],[-11,-56,1.74],[-12,-54,.96],[10.2,-67,1.04]])uh(a,c,l)}function uh(i,t,e){let n=new yr(1,e>.7?2:0),r=n.attributes.position;for(let s=0;s<r.count;s++){let o=r.getX(s),a=r.getY(s),c=r.getZ(s),l=1+_n(o*1.9+c+i,a*2+t)*.24;r.setXYZ(s,o*l,a*l,c*l)}n.scale(e,e*re(.48,.83),e*re(.7,1.4)),n.computeVertexNormals(),Ps(n,"rock",ch([13012577,11763542,9989199,14396284,8807506]),i,be(i,t),t,re(-.4,.4),i,0,.35)}function F0(i,t,e,n){nr(i,t+n/2,e,.027,n,3747625,0,0,.067),Gt(i,t+n*.63,e,.86,.046,.072);for(let r of[-1,1])Gt(i+r*.34,t+n*.68,e,.065,n*.21,.077);Jd(i,t+n,e,.072,16729894)}function pw(i,t,e,n){for(let r=-n/2;r<n/2+.2;r+=n/5)Gt(i+r,t+.48,e,.046,.96,.046,je);for(let r of[.42,.95])Gt(i,t+r,e,n,.045,.05,je)}function mw(){Je(16.45,4.21,-40.6,4.56,8.6,4.55,13611672),gc(16.45,-40.6+1.8,11,5);for(let n=0;n<4;n++){let r=1.01+n*2;Gt(16.45,r+.98,-40.6+2.28,4.5,.022,.025,Zd);for(let s of[-1,1])Je(16.45+s*1.19,r,-40.6+2.29,.44,.9,.075,5457721),Je(16.45+s*1.19,r,-40.6+2.34,.32,.78,.05,1512722,"wall"),Gt(16.45+s*1.8,r,-40.6+2.35,.081,2.1,.092)}for(let n=-1;n<2;n++)Gt(16.45-2.31,4.16,-40.6+n*1.4,.081,8.45,.088,je);D0(16.45,4.61,-40.6+2.42,1.52,1.08,(n,r,s)=>{n.fillStyle="#a4402c",n.fillRect(0,0,r,s),n.fillStyle="#f6ddae",n.font="bold 425px sans-serif",n.fillText("03",140,424)});for(let n of[-1,1]){Gt(16.45+n*2.46,7.79,-40.6+2.08,.17,1.58,.19,je,0,0,-n*.65),Gt(16.45+n*3.22,8.96,-40.6,.05,.05,5.65),Gt(16.45+n*3.22,9.43,-40.6,.05,.05,5.65);for(let r=-2;r<=2;r++)Gt(16.45+n*3.22,8.91,-40.6+r*1.17,.05,1,.05)}Je(16.45,8.43,-40.6,6.62,.34,5.78,12032382),pw(16.45,8.52,-40.6+2.86,6.51),Je(16.45,9.03,-40.6,4.9,1.21,4.28,13150089),Je(16.45,10.22,-40.6,4.15,1.26,3.4,1315603,"wall");for(let n of[-1,1]){for(let r=-3;r<=3;r++)Gt(16.45+r*.82,10.23,-40.6+n*2.18,.107,1.43,.14,je,0,.16*n);for(let r=-2;r<=2;r++)Gt(16.45+n*2.49,10.23,-40.6+r*1.05,.112,1.42,.115,je,0,0,-n*.16);Gt(16.45,9.61,-40.6+n*2.13,5.06,.095,.19)}Je(16.45,11.02,-40.6,6.26,.4,5.2,13875352),Gt(16.45,11.27,-40.6,6.35,.1,5.34,je),F0(16.45-.8,11.3,-40.6,2.73),Gt(16.45-1.51,11.54,-40.6+.42,.8,.56,.63);for(let n of[-1,1])Gt(16.45+n*2.34,11.54,-40.6+2,.082,.55,.1),Gt(16.45+n*2.34,11.72,-40.6+2,.44,.23,.25,je),Jd(16.45+n*2.34,11.72,-40.6+2.14,.35);nr(16.45+1.42,12.66,-40.6,.037,2.9);let e=Rr(320,180,n=>{n.fillStyle="#8b271b",n.fillRect(0,0,320,180),n.strokeStyle="#ffe8c7",n.lineWidth=12,n.translate(140,90),n.rotate(Cs/4),n.strokeRect(-34,-34,68,68),n.fillStyle="#fff1cb",n.fillRect(-12,-12,24,24)});lh=mc(new Fe(1.77,.96,18,4).translate(.885,0,0),new Kn({map:e,side:Be,emissive:3212032}),16.45+1.42,13.14,-40.6)}function gw(){for(let[i,t,e]of[[-2.85,-10,1.51],[-1.94,-10.7,.85],[3.36,-9,1.38],[2.54,-9.3,.94],[4.3,-11.8,.72],[-5.1,-14,1.48],[-.82,-8.25,.95],[.6,-8.2,.65],[-3.5,-17,1.22]]){let n=be(i,t);for(let r=0;r<3;r++)Rs(i,n+e*.32,t,e,e*.77,"scrub",16767898,r*1.05+i);gc(i,t,e*1.6,e,n+.093)}for(let i=0;i<24;i++){let t=re(-14,15),e=re(-20,-6);if(!(t>1||e<-15&&Math.abs(t)<3))for(let n=0;n<6;n++)uh(t+re(-1,1),e+re(-.6,.6),re(.045,.27))}for(let i=0;i<7;i++){let t=re(-4,.8),e=re(-10,-5),n=be(t,e),r=re(.45,1.14);for(let s=0;s<3;s++)Rs(t,n+r*.32,e,r,r*.75,"scrub",16768934,s*1.05+t)}for(let i=0;i<5;i++){let t=12.9+i*2.65,e=-30.4+i*.18;if(Gt(t,1.16,e,.078,2.42,.074,je),Gt(t+.11,2.52,e,.054,.48,.055,je,0,0,-.61),i===4)break;Rs(t+1.325,1.14,e+.09,2.65,2.08,"fence",6903887,-.068);for(let n of[.12,2.18,2.64])Gt(t+1.325,n,e+.09,2.68,.05,.05,je,-.068)}}var Ri=-470,xc=-23.65,_c=7.7,Ir=[[-3.85,-45,5.4],[3.45,-64,5.25],[-2.1,-84,5.45],[4.1,-106,5.6],[-4.4,-128,5.7],[3.75,-149,5.45],[-3.1,-178,5.1],[4.5,-202,5.6],[-4,-231,5.8],[3.4,-263,5.1],[-4.6,-286,5.4],[3,-314,5.2],[-3.7,-349,5.6],[4.25,-374,5.9],[-3.3,-403,5.2],[4,-428,5.5],[-4.1,-450,5.6]];function xw(){for(let[t,e]of Ir.entries()){let[n,r,s]=e,o=be(n,r);T0(e,t,o,_e,Wn,Ke.wall),gc(n,r,s*1.5,2.87,o+.087)}for(let t of[-1,1]){for(let r=-33;r>Ri;r-=10){let s=t*8.2,o=be(s,r);Gt(s,o+.33,r,.096,.76,.11,6900785),Gt(s,o+.64,r,.126,.16,.142,16761683)}let e=t*8.6,n=be(e,Ri);Gt(e,n+3,Ri-5,.36,6.45,.43,6706245),Gt(e,n+6.87,Ri-5,.08,2.12,.08,4469546),Je(e+t*1.18,n+7.26,Ri-5,2.36,1.14,.064,12795419,"iron");for(let r=0;r<6;r++)Gt(e,n+.5+r*.88,Ri-5+.23,.38,.404,.04,16761683);Jd(e,n+6.24,Ri-5+.24,.42,16757557)}for(let t of[-1,1]){Je(4.31*t,2,-20.8,4.82,4.46,6.4,12883053),Gt(t*1.97,1.55,-24.08,.195,3.32,.23,5388070);for(let n=0;n<5;n++)Gt(t*1.97,.39+n*.59,-24.21,.201,.275,.034,16756268);Je(t*4.35,1.94,-24.035,2.59,1.49,.066,3747366,"iron");for(let n=-1;n<=1;n++)Gt(t*4.35+n*.73,1.94,-24.08,.079,1.58,.13,9860188);Gt(t*4.35,1.94,-24.08,2.59,.07,.123,9860188),Gt(t*4.35,1.15,-24.12,2.83,.12,.4,7754561),Je(t*4.33,.42,-24.08,4.75,.74,.18,8732964);for(let n=0;n<5;n++)Gt(t*(2.3+n*1.03),4.89,-23.6,.048,1.13,.044,je);for(let n of[4.82,5.45])Gt(t*4.35,n,-23.6,4.14,.054,.05,je);let e=new Ji(new wi({map:Ds,color:16757284,blending:hi,depthWrite:!1}));e.position.set(t*1.98,3.38,-24.4),e.scale.set(1.5,1.35,1),_e.add(e),Je(t*1.98,3.38,-24.24,.31,.18,.18,16761942,"lit")}Je(0,3.72,-20.8,3.9,1.12,6.4,11632993),Je(0,4.39,-20.8,13.72,.244,6.56,6048312),Je(0,1.6,-18.5,3.95,3.74,.25,2365972),Gt(0,1.44,-20.91,3.78,.108,5.49,3417882,0,-.52);let i=Rr(768,180,(t,e,n)=>{t.fillStyle="#ffbb33",t.fillRect(0,0,e,n),t.fillStyle="#291d13",t.font="bold 146px sans-serif",t.textAlign="center",t.fillText("A-3",384,144);for(let r of[-1,1])for(let s=0;s<2;s++){let o=384+r*(290-s*68);t.beginPath(),t.moveTo(o+r*17,33),t.lineTo(o-r*24,90),t.lineTo(o+r*17,147),t.lineWidth=20,t.strokeStyle="#291d13",t.stroke()}});Rs(0,3.72,-24.14,3.75,.88,new Vn({map:i,vertexColors:!0}),16777215,Math.PI),F0(-5.39,4.47,-20.4,5.8);for(let t of[[-56,13,26,17,22],[-22,25,19,17,25],[10,36,24,20,17],[33,25,16,17,23],[56,8,12,16,11],[-64,56,48,31,29],[58,63,44,21,32]])U0(...t)}function _w(){let i=new Ee,t=[];for(let n=0;n<1650;n++)t.push(re(-35,35),re(0,11),re(-50,-3));i.setAttribute("position",new Qt(t,3)),As=new Fa(i,new Ao({size:.034,color:13744532,transparent:!0,opacity:.44,depthWrite:!1,blending:hi})),_e.add(As),qd=[];let e=Rr(256,128,(n,r,s)=>{for(let o=0;o<160;o++){let a=re(46,210),c=re(35,93),l=n.createRadialGradient(a,c,0,a,c,re(11,46));l.addColorStop(0,"#ffffff28"),l.addColorStop(1,"#ffffff00"),n.fillStyle=l,n.fillRect(0,0,r,s)}});for(let n=0;n<39;n++){let r=new Ji(new wi({map:e,opacity:.16,color:13020576,depthWrite:!1}));r.position.set(re(-33,33),re(.55,4),re(-64,-14)),r.scale.set(re(8,23),re(3,9),1),_e.add(r),qd.push(r)}}function Qd(i,t,e,n=!1){Yd.position.copy(ee.position),ir.time.value=i;let r=lh.geometry.attributes.position;for(let l=0;l<r.count;l++){let u=r.getX(l);r.setZ(l,.15*u*Is(u*6-i*4.3)+.08*Is(u*11-i*5))}r.needsUpdate=!0,lh.geometry.computeVertexNormals();let s=ee.position.z+(e?18:-12),o=l=>l-60*Math.floor((l-s+30)/60),a=As.geometry.attributes.position;As.frustumCulled=!1;let c=Ts?8:1.45;As.geometry.setDrawRange(0,n?72:Ts?[650,970,1420,1650][pc]:[180,450,730,1080][pc]);for(let l=0;l<As.geometry.drawRange.count;l++)a.setX(l,a.getX(l)>35?-35:a.getX(l)+t*(.67+l%6*.17)*c),a.setZ(l,o(a.getZ(l)));a.needsUpdate=!0,As.material.opacity=(Ci?.21:Ts?.78:.36)*(Ts?ah:1),qd.forEach((l,u)=>{l.visible=u<(Ts?32:n?3:[7,12,16,20][pc]),l.position.x+=t*c*(.48+u%4*.14),l.position.x>37&&(l.position.x=-37),l.position.z=o(l.position.z);let f=Vo((30-Math.abs(l.position.z-s))/7,0,1);l.material.opacity=f*(Ts?.24*ah:.101)*(Ci?.28:1)*Vo((36-Math.abs(l.position.x))*.13,0,1)})}var Pr=1/120,vw=Et(0,1,0),Mw=Et(0,-1,0),bw=[...Ir,[-4.31,-23.74,4.82],[4.31,-23.74,4.82]];function B0(i,t,e,n,r){let{root:s,body:o,coat:a,pairs:c,head:l,shade:u,cloth:f,scarf:h}=i;s.updateMatrixWorld(!0),f.emissive.set(0);let d=[],g=[],x=[],m=Et(),p=Et(),v=Et(),y=Et(),_=new kn,A=new Ot,T=0,w=e.clone();w.y=0,w.lengthSq()<1e-4&&(w.z=-1),w.normalize();function S(ct,V,Y,ut,it,bt=1){let Ut=Et(V,Y,ut).applyMatrix4(ct.matrixWorld),_t=1.9+2.65*Math.exp(-Ut.distanceToSquared(t)*3)+.77*(Ut.y-s.position.y),Xt=Ut.clone().addScaledVector(w,-_t*Pr);Xt.x-=n*Pr*.105,Xt.z-=r*Pr*.105,Xt.y-=Pr*(.54+.39*_t);let j={p:Ut,prev:Xt,r:it,weight:bt,ground:0};return d.push(j),j}function b(ct,V,Y=ct.p.distanceTo(V.p),ut=Y,it=1){g.push({u:ct,v:V,min:Y,max:ut,k:it})}let M=S(o,0,0,0,.225,.32),R=S(a,-.33,.53,0,.135,.5),D=S(a,.33,.53,0,.135,.5),U=S(a,0,.37,.33,.133,.68),N=S(l,0,0,0,.113,.5),z=c.map(ct=>S(ct.leg,0,0,0,.148,.6)),F=[M,R,D,N,U,...z];F.forEach((ct,V)=>F.slice(0,V).forEach(Y=>b(ct,Y)));function Z(ct,V,Y,ut=Mw){b(V,Y),x.push({obj:ct,u:V,v:Y,base:ut})}let H=S(l,0,.232,0,.211);Z(l,N,H,vw),b(M,H,.843,.94),b(H,U,.563,.78);let K,rt;for(let[ct,{upper:V,elbow:Y,leg:ut,knee:it,foot:bt}]of c.entries()){let Ut=ct?D:R,_t=S(Y,0,0,0,.102),Xt=S(Y,0,-.323,0,.089),j=S(it,0,0,0,.128),tt=S(bt,0,0,0,.125);Z(V,Ut,_t),Z(Y,_t,Xt),Z(ut,z[ct],j),Z(it,j,tt),b(Ut,Xt,.29,.624),b(z[ct],tt,.48,.78),b(_t,M,.34,.91),b(Xt,M,.33,1.21),b(j,U,.53,1.08),b(tt,N,.87,1.51),b(j,z[1-ct],.414,.634),b(_t,N,.32,.658),b(Xt,N,.31,.98),ct?(b(j,K,.25,.73),b(tt,rt,.21,1.01)):(K=j,rt=tt),bt.rotation.x=-.28}function dt(){for(let ct of d){let{p:V,prev:Y}=ct;m.subVectors(V,Y).multiplyScalar(.993),Y.copy(V),V.add(m),V.y-=15.6*Pr*Pr,ct.ground=be(V.x,V.z)+ct.r+.035}for(let ct=0;ct<9;ct++){for(let{u:V,v:Y,min:ut,max:it,k:bt}of g){m.subVectors(Y.p,V.p);let Ut=m.length();Ut<1e-5||Ut>=ut&&Ut<=it||(m.multiplyScalar(bt*(Ut-(Ut<ut?ut:it))/(Ut*(V.weight+Y.weight))),V.p.addScaledVector(m,V.weight),Y.p.addScaledVector(m,-Y.weight))}for(let V of d){let{p:Y,r:ut}=V;Y.y=Math.max(Y.y,V.ground);for(let it of bw){let[bt,Ut,_t]=it;if(Math.abs(Y.z-Ut)>.41+ut||Math.abs(Y.x-bt)>_t/2+ut||Y.y>V.ground+2.12||!zo(it,Y.x,ut))continue;let Xt=_t/2+ut-Math.abs(Y.x-bt),j=.41+ut-Math.abs(Y.z-Ut);Xt<j?Y.x+=(Y.x>bt?1:-1)*Xt:Y.z+=(Y.z>Ut?1:-1)*j}}}for(let{p:ct,prev:V,ground:Y}of d)ct.y<=Y+.002&&(V.x+=(ct.x-V.x)*.25,V.z+=(ct.z-V.z)*.25,V.y=ct.y-Math.min(.013,Math.max(0,(V.y-ct.y)*.115)))}let wt=Et();return{hip:M.p,points:d,step(ct){for(T+=ct;T>=Pr;)dt(),T-=Pr;o.position.copy(M.p).sub(s.position),v.subVectors(D.p,R.p).normalize(),p.copy(R.p).lerp(D.p,.5).sub(M.p).normalize(),y.crossVectors(v,p).normalize(),p.crossVectors(y,v).normalize(),o.quaternion.setFromRotationMatrix(A.makeBasis(v,p,y)),a.rotation.set(0,0,0),h.rotation.x=-.4;for(let{obj:V,u:Y,v:ut,base:it}of x)V.parent.getWorldQuaternion(_).invert(),wt.subVectors(ut.p,Y.p).normalize().applyQuaternion(_),V.quaternion.setFromUnitVectors(it,wt);u.position.copy(o.position),u.position.y=be(M.p.x,M.p.z)+.089-s.position.y,u.scale.set(1.13,1.93,1),s.updateMatrixWorld(!0)}}}var O0=Math.pow(2,-24),fh=Symbol("SKIP_GENERATION");function Sw(i){return i.index?i.index.count:i.attributes.position.count}function Ii(i){return Sw(i)/3}function ww(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function z0(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=ww(e,n);i.setIndex(new xe(r,1));for(let s=0;s<e;s++)r[s]=s}}function tp(i,t){let e=Ii(i),n=t||i.drawRange,r=n.start/3,s=(n.start+n.count)/3,o=Math.max(0,r),a=Math.min(e,s)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function ep(i,t){if(!i.groups||!i.groups.length)return tp(i,t);let e=[],n=new Set,r=t||i.drawRange,s=r.start/3,o=(r.start+r.count)/3;for(let c of i.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(s,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];e.push({offset:Math.floor(l),count:Math.floor(u-l)})}return e}function k0(i,t){let e=Ii(i),n=ep(i,t).sort((o,a)=>o.offset-a.offset),r=n[n.length-1];r.count=Math.min(e-r.offset,r.count);let s=0;return n.forEach(({count:o})=>s+=o),e!==s}function dh(i,t,e,n,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,f=1/0,h=1/0,d=1/0,g=-1/0,x=-1/0,m=-1/0;for(let p=t*6,v=(t+e)*6;p<v;p+=6){let y=i[p+0],_=i[p+1],A=y-_,T=y+_;A<s&&(s=A),T>c&&(c=T),y<f&&(f=y),y>g&&(g=y);let w=i[p+2],S=i[p+3],b=w-S,M=w+S;b<o&&(o=b),M>l&&(l=M),w<h&&(h=w),w>x&&(x=w);let R=i[p+4],D=i[p+5],U=R-D,N=R+D;U<a&&(a=U),N>u&&(u=N),R<d&&(d=R),R>m&&(m=R)}n[0]=s,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,r[0]=f,r[1]=h,r[2]=d,r[3]=g,r[4]=x,r[5]=m}function V0(i,t=null,e=null,n=null){let r=i.attributes.position,s=i.index?i.index.array:null,o=Ii(i),a=r.normalized,c;t===null?(c=new Float32Array(o*6),e=0,n=o):(c=t,e=e||0,n=n||o);let l=r.array,u=r.offset||0,f=3;r.isInterleavedBufferAttribute&&(f=r.data.stride);let h=["getX","getY","getZ"];for(let d=e;d<e+n;d++){let g=d*3,x=d*6,m=g+0,p=g+1,v=g+2;s&&(m=s[m],p=s[p],v=s[v]),a||(m=m*f+u,p=p*f+u,v=v*f+u);for(let y=0;y<3;y++){let _,A,T;a?(_=r[h[y]](m),A=r[h[y]](p),T=r[h[y]](v)):(_=l[m+y],A=l[p+y],T=l[v+y]);let w=_;A<w&&(w=A),T<w&&(w=T);let S=_;A>S&&(S=A),T>S&&(S=T);let b=(S-w)/2,M=y*2;c[x+M+0]=w+b,c[x+M+1]=b+(Math.abs(w)+b)*O0}}return c}function ye(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function np(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let r=i[n+3]-i[n];r>e&&(e=r,t=n)}return t}function ip(i,t){t.set(i)}function rp(i,t,e){let n,r;for(let s=0;s<3;s++){let o=s+3;n=i[s],r=t[s],e[s]=n<r?n:r,n=i[o],r=t[o],e[o]=n>r?n:r}}function yc(i,t,e){for(let n=0;n<3;n++){let r=t[i+2*n],s=t[i+2*n+1],o=r-s,a=r+s;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Go(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var rr=32,Aw=(i,t)=>i.candidate-t.candidate,Dr=new Array(rr).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),ph=new Float32Array(6);function W0(i,t,e,n,r,s){let o=-1,a=0;if(s===0)o=np(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(s===1)o=np(i),o!==-1&&(a=Ew(e,n,r,o));else if(s===2){let c=Go(i),l=1.25*r,u=n*6,f=(n+r)*6;for(let h=0;h<3;h++){let d=t[h],m=(t[h+3]-d)/rr;if(r<rr/4){let p=[...Dr];p.length=r;let v=0;for(let _=u;_<f;_+=6,v++){let A=p[v];A.candidate=e[_+2*h],A.count=0;let{bounds:T,leftCacheBounds:w,rightCacheBounds:S}=A;for(let b=0;b<3;b++)S[b]=1/0,S[b+3]=-1/0,w[b]=1/0,w[b+3]=-1/0,T[b]=1/0,T[b+3]=-1/0;yc(_,e,T)}p.sort(Aw);let y=r;for(let _=0;_<y;_++){let A=p[_];for(;_+1<y&&p[_+1].candidate===A.candidate;)p.splice(_+1,1),y--}for(let _=u;_<f;_+=6){let A=e[_+2*h];for(let T=0;T<y;T++){let w=p[T];A>=w.candidate?yc(_,e,w.rightCacheBounds):(yc(_,e,w.leftCacheBounds),w.count++)}}for(let _=0;_<y;_++){let A=p[_],T=A.count,w=r-A.count,S=A.leftCacheBounds,b=A.rightCacheBounds,M=0;T!==0&&(M=Go(S)/c);let R=0;w!==0&&(R=Go(b)/c);let D=1+1.25*(M*T+R*w);D<l&&(o=h,l=D,a=A.candidate)}}else{for(let y=0;y<rr;y++){let _=Dr[y];_.count=0,_.candidate=d+m+y*m;let A=_.bounds;for(let T=0;T<3;T++)A[T]=1/0,A[T+3]=-1/0}for(let y=u;y<f;y+=6){let T=~~((e[y+2*h]-d)/m);T>=rr&&(T=rr-1);let w=Dr[T];w.count++,yc(y,e,w.bounds)}let p=Dr[rr-1];ip(p.bounds,p.rightCacheBounds);for(let y=rr-2;y>=0;y--){let _=Dr[y],A=Dr[y+1];rp(_.bounds,A.rightCacheBounds,_.rightCacheBounds)}let v=0;for(let y=0;y<rr-1;y++){let _=Dr[y],A=_.count,T=_.bounds,S=Dr[y+1].rightCacheBounds;A!==0&&(v===0?ip(T,ph):rp(T,ph,ph)),v+=A;let b=0,M=0;v!==0&&(b=Go(ph)/c);let R=r-v;R!==0&&(M=Go(S)/c);let D=1+1.25*(b*v+M*R);D<l&&(o=h,l=D,a=_.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function Ew(i,t,e,n){let r=0;for(let s=t,o=t+e;s<o;s++)r+=i[s*6+n*2];return r/e}var Ho=class{constructor(){this.boundingData=new Float32Array(6)}};function X0(i,t,e,n,r,s){let o=n,a=n+r-1,c=s.pos,l=s.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let f=t[o*3+u];t[o*3+u]=t[a*3+u],t[a*3+u]=f}for(let u=0;u<6;u++){let f=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=f}o++,a--}else return o}}function q0(i,t,e,n,r,s){let o=n,a=n+r-1,c=s.pos,l=s.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let f=0;f<6;f++){let h=e[o*6+f];e[o*6+f]=e[a*6+f],e[a*6+f]=h}o++,a--}else return o}}function Ie(i,t){return t[i+15]===65535}function Oe(i,t){return t[i+6]}function He(i,t){return t[i+14]}function Qe(i){return i+8}function tn(i,t){return t[i+6]}function mh(i,t){return t[i+7]}var Y0,vc,gh,Z0,Cw=Math.pow(2,32);function xh(i){return"count"in i?1:1+xh(i.left)+xh(i.right)}function J0(i,t,e){return Y0=new Float32Array(e),vc=new Uint32Array(e),gh=new Uint16Array(e),Z0=new Uint8Array(e),sp(i,t)}function sp(i,t){let e=i/4,n=i/2,r="count"in t,s=t.boundingData;for(let o=0;o<6;o++)Y0[e+o]=s[o];if(r)if(t.buffer){let o=t.buffer;Z0.set(new Uint8Array(o),i);for(let a=i,c=i+o.byteLength;a<c;a+=32){let l=a/2;Ie(l,gh)||(vc[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return vc[e+6]=o,gh[n+14]=a,gh[n+15]=65535,i+32}else{let o=t.left,a=t.right,c=t.splitAxis,l;if(l=sp(i+32,o),l/4>Cw)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return vc[e+6]=l/4,l=sp(l,a),vc[e+7]=c,l}}function Rw(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,r=n?4:2,s=t?new SharedArrayBuffer(e*r):new ArrayBuffer(e*r),o=n?new Uint32Array(s):new Uint16Array(s);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function Iw(i,t,e,n,r){let{maxDepth:s,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=r,f=i._indirectBuffer,h=i.geometry,d=h.index?h.index.array:null,g=u?q0:X0,x=Ii(h),m=new Float32Array(6),p=!1,v=new Ho;return dh(t,e,n,v.boundingData,m),_(v,e,n,m),v;function y(A){l&&l(A/x)}function _(A,T,w,S=null,b=0){if(!p&&b>=s&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${s} reached when generating BVH. Consider increasing maxDepth.`),console.warn(h))),w<=a||b>=s)return y(T+w),A.offset=T,A.count=w,A;let M=W0(A.boundingData,S,t,T,w,c);if(M.axis===-1)return y(T+w),A.offset=T,A.count=w,A;let R=g(f,d,t,T,w,M);if(R===T||R===T+w)y(T+w),A.offset=T,A.count=w;else{A.splitAxis=M.axis;let D=new Ho,U=T,N=R-T;A.left=D,dh(t,U,N,D.boundingData,m),_(D,U,N,m,b+1);let z=new Ho,F=R,Z=w-N;A.right=z,dh(t,F,Z,z.boundingData,m),_(z,F,Z,m,b+1)}return A}}function $0(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=Rw(e,t.useSharedArrayBuffer),k0(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||z0(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=V0(e),s=t.indirect?tp(e,t.range):ep(e,t.range);i._roots=s.map(o=>{let a=Iw(i,r,o.offset,o.count,t),c=xh(a),l=new n(32*c);return J0(0,a,l),l})}var Nn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let c=t[s][e];n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}setFromPoints(t,e){let n=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=t.dot(a);n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}isSeparated(t){return this.min>t.max||t.min>this.max}};Nn.prototype.setFromBox=(function(){let i=new I;return function(e,n){let r=n.min,s=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=r.x*c+s.x*(1-c),i.y=r.y*l+s.y*(1-l),i.z=r.z*u+s.z*(1-u);let f=e.dot(i);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var Z2=(function(){let i=new Nn;return function(e,n){let r=e.points,s=e.satAxes,o=e.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let f=o[u],h=s[u];if(i.setFromPoints(h,a),f.isSeparated(i))return!1}for(let u=0;u<3;u++){let f=l[u],h=c[u];if(i.setFromPoints(h,r),f.isSeparated(i))return!1}}})();var Pw=(function(){let i=new I,t=new I,e=new I;return function(r,s,o){let a=r.start,c=i,l=s.start,u=t;e.subVectors(a,l),i.subVectors(r.end,r.start),t.subVectors(s.end,s.start);let f=e.dot(u),h=u.dot(c),d=u.dot(u),g=e.dot(c),m=c.dot(c)*d-h*h,p,v;m!==0?p=(f*h-g*d)/m:p=0,v=(f+p*h)/d,o.x=p,o.y=v}})(),bc=(function(){let i=new nt,t=new I,e=new I;return function(r,s,o,a){Pw(r,s,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){r.at(c,o),s.at(l,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=r.start:u=r.end;let f;l<0?f=s.start:f=s.end;let h=t,d=e;if(r.closestPointToPoint(f,!0,t),s.closestPointToPoint(u,!0,e),h.distanceToSquared(f)<=d.distanceToSquared(u)){o.copy(h),a.copy(f);return}else{o.copy(u),a.copy(d);return}}}})(),K0=(function(){let i=new I,t=new I,e=new In,n=new Tn;return function(s,o){let{radius:a,center:c}=s,{a:l,b:u,c:f}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let x=o.getPlane(e);if(Math.abs(x.distanceToPoint(c))<=a){let p=x.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}})();var Dw=1e-15;function op(i){return Math.abs(i)<Dw}var an=class extends rn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new I),this.satBounds=new Array(4).fill().map(()=>new Nn),this.points=[this.a,this.b,this.c],this.sphere=new sn,this.plane=new In,this.needsUpdate=!0}intersectsSphere(t){return K0(t,this)}update(){let t=this.a,e=this.b,n=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],c=o[0];this.getNormal(a),c.setFromPoints(a,r);let l=s[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,r);let f=s[2],h=o[2];f.subVectors(e,n),h.setFromPoints(f,r);let d=s[3],g=o[3];d.subVectors(n,t),g.setFromPoints(d,r),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};an.prototype.closestPointToSegment=(function(){let i=new I,t=new I,e=new Tn;return function(r,s=null,o=null){let{start:a,end:c}=r,l=this.points,u,f=1/0;for(let h=0;h<3;h++){let d=(h+1)%3;e.start.copy(l[h]),e.end.copy(l[d]),bc(e,r,i,t),u=i.distanceToSquared(t),u<f&&(f=u,s&&s.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<f&&(f=u,s&&s.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<f&&(f=u,s&&s.copy(i),o&&o.copy(c)),Math.sqrt(f)}})();an.prototype.intersectsTriangle=(function(){let i=new an,t=new Array(3),e=new Array(3),n=new Nn,r=new Nn,s=new I,o=new I,a=new I,c=new I,l=new I,u=new Tn,f=new Tn,h=new Tn,d=new I;function g(x,m,p){let v=x.points,y=0,_=-1;for(let A=0;A<3;A++){let{start:T,end:w}=u;T.copy(v[A]),w.copy(v[(A+1)%3]),u.delta(o);let S=op(m.distanceToPoint(T));if(op(m.normal.dot(o))&&S){p.copy(u),y=2;break}let b=m.intersectLine(u,d);if(!b&&S&&d.copy(T),(b||S)&&!op(d.distanceTo(w))){if(y<=1)(y===1?p.start:p.end).copy(d),S&&(_=y);else if(y>=2){(_===1?p.start:p.end).copy(d),y=2;break}if(y++,y===2&&_===-1)break}}return y}return function(m,p=null,v=!1){this.needsUpdate&&this.update(),m.isExtendedTriangle?m.needsUpdate&&m.update():(i.copy(m),i.update(),m=i);let y=this.plane,_=m.plane;if(Math.abs(y.normal.dot(_.normal))>1-1e-10){let A=this.satBounds,T=this.satAxes;e[0]=m.a,e[1]=m.b,e[2]=m.c;for(let b=0;b<4;b++){let M=A[b],R=T[b];if(n.setFromPoints(R,e),M.isSeparated(n))return!1}let w=m.satBounds,S=m.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let b=0;b<4;b++){let M=w[b],R=S[b];if(n.setFromPoints(R,t),M.isSeparated(n))return!1}for(let b=0;b<4;b++){let M=T[b];for(let R=0;R<4;R++){let D=S[R];if(s.crossVectors(M,D),n.setFromPoints(s,t),r.setFromPoints(s,e),n.isSeparated(r))return!1}}return p&&(v||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),p.start.set(0,0,0),p.end.set(0,0,0)),!0}else{let A=g(this,_,f);if(A===1&&m.containsPoint(f.end))return p&&(p.start.copy(f.end),p.end.copy(f.end)),!0;if(A!==2)return!1;let T=g(m,y,h);if(T===1&&this.containsPoint(h.end))return p&&(p.start.copy(h.end),p.end.copy(h.end)),!0;if(T!==2)return!1;if(f.delta(a),h.delta(c),a.dot(c)<0){let U=h.start;h.start=h.end,h.end=U}let w=f.start.dot(a),S=f.end.dot(a),b=h.start.dot(a),M=h.end.dot(a),R=S<b,D=w<M;return w!==M&&b!==S&&R===D?!1:(p&&(l.subVectors(f.start,h.start),l.dot(a)>0?p.start.copy(f.start):p.start.copy(h.start),l.subVectors(f.end,h.end),l.dot(a)<0?p.end.copy(f.end):p.end.copy(h.end)),!0)}}})();an.prototype.distanceToPoint=(function(){let i=new I;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();an.prototype.distanceToTriangle=(function(){let i=new I,t=new I,e=["a","b","c"],n=new Tn,r=new Tn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let f=0;f<3;f++){let h,d=e[f],g=o[d];this.closestPointToPoint(g,i),h=g.distanceToSquared(i),h<u&&(u=h,a&&a.copy(i),c&&c.copy(g));let x=this[d];o.closestPointToPoint(x,i),h=x.distanceToSquared(i),h<u&&(u=h,a&&a.copy(x),c&&c.copy(i))}for(let f=0;f<3;f++){let h=e[f],d=e[(f+1)%3];n.set(this[h],this[d]);for(let g=0;g<3;g++){let x=e[g],m=e[(g+1)%3];r.set(o[x],o[m]),bc(n,r,i,t);let p=i.distanceToSquared(t);p<u&&(u=p,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();var Ue=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new I,this.max=new I,this.matrix=new Ot,this.invMatrix=new Ot,this.points=new Array(8).fill().map(()=>new I),this.satAxes=new Array(3).fill().map(()=>new I),this.satBounds=new Array(3).fill().map(()=>new Nn),this.alignedSatBounds=new Array(3).fill().map(()=>new Nn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Ue.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,r=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let h=1*l|2*u|4*f,d=r[h];d.x=l?n.x:e.x,d.y=u?n.y:e.y,d.z=f?n.z:e.z,d.applyMatrix4(t)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let l=0;l<3;l++){let u=o[l],f=s[l],h=1<<l,d=r[h];u.subVectors(a,d),f.setFromPoints(u,r)}let c=this.alignedSatBounds;c[0].setFromPointsField(r,"x"),c[1].setFromPointsField(r,"y"),c[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Ue.prototype.intersectsBox=(function(){let i=new Nn;return function(e){this.needsUpdate&&this.update();let n=e.min,r=e.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=r.x,a[0].isSeparated(i)||(i.min=n.y,i.max=r.y,a[1].isSeparated(i))||(i.min=n.z,i.max=r.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=s[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}})();Ue.prototype.intersectsTriangle=(function(){let i=new an,t=new Array(3),e=new Nn,n=new Nn,r=new I;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let h=0;h<3;h++){let d=a[h],g=c[h];if(e.setFromPoints(g,t),d.isSeparated(e))return!1}let l=o.satBounds,u=o.satAxes,f=this.points;for(let h=0;h<3;h++){let d=l[h],g=u[h];if(e.setFromPoints(g,f),d.isSeparated(e))return!1}for(let h=0;h<3;h++){let d=c[h];for(let g=0;g<4;g++){let x=u[g];if(r.crossVectors(d,x),e.setFromPoints(r,t),n.setFromPoints(r,f),e.isSeparated(n))return!1}}return!0}})();Ue.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Ue.prototype.distanceToPoint=(function(){let i=new I;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Ue.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new Tn),e=new Array(12).fill().map(()=>new Tn),n=new I,r=new I;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(r),this.closestPointToPoint(r,n),o.closestPointToPoint(n,r),c&&c.copy(n),l&&l.copy(r)),0;let u=a*a,f=o.min,h=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];r.copy(p).clamp(f,h);let v=p.distanceToSquared(r);if(v<g&&(g=v,c&&c.copy(p),l&&l.copy(r),v<u))return Math.sqrt(v)}let x=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let y=(m+1)%3,_=(m+2)%3,A=p<<y|v<<_,T=1<<m|p<<y|v<<_,w=d[A],S=d[T];t[x].set(w,S);let M=i[m],R=i[y],D=i[_],U=e[x],N=U.start,z=U.end;N[M]=f[M],N[R]=p?f[R]:h[R],N[D]=v?f[D]:h[R],z[M]=h[M],z[R]=p?f[R]:h[R],z[D]=v?f[D]:h[R],x++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){r.x=m?h.x:f.x,r.y=p?h.y:f.y,r.z=v?h.z:f.z,this.closestPointToPoint(r,n);let y=r.distanceToSquared(n);if(y<g&&(g=y,c&&c.copy(n),l&&l.copy(r),y<u))return Math.sqrt(y)}for(let m=0;m<12;m++){let p=t[m];for(let v=0;v<12;v++){let y=e[v];bc(p,y,n,r);let _=n.distanceToSquared(r);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(r),_<u))return Math.sqrt(_)}}return Math.sqrt(g)}})();var Lr=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var ap=class extends Lr{constructor(){super(()=>new an)}},En=new ap;var cp=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},oe=new cp;var Ur,Xo,Wo=[],yh=new Lr(()=>new ge);function j0(i,t,e,n,r,s){Ur=yh.getPrimitive(),Xo=yh.getPrimitive(),Wo.push(Ur,Xo),oe.setBuffer(i._roots[t]);let o=lp(0,i.geometry,e,n,r,s);oe.clearBuffer(),yh.releasePrimitive(Ur),yh.releasePrimitive(Xo),Wo.pop(),Wo.pop();let a=Wo.length;return a>0&&(Xo=Wo[a-1],Ur=Wo[a-2]),o}function lp(i,t,e,n,r=null,s=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=oe,u=i*2;if(Ie(u,c)){let h=Oe(i,l),d=He(u,c);return ye(i,a,Ur),n(h,d,!1,o,s+i,Ur)}else{let M=function(D){let{uint16Array:U,uint32Array:N}=oe,z=D*2;for(;!Ie(z,U);)D=Qe(D),z=D*2;return Oe(D,N)},R=function(D){let{uint16Array:U,uint32Array:N}=oe,z=D*2;for(;!Ie(z,U);)D=tn(D,N),z=D*2;return Oe(D,N)+He(z,U)},h=Qe(i),d=tn(i,l),g=h,x=d,m,p,v,y;if(r&&(v=Ur,y=Xo,ye(g,a,v),ye(x,a,y),m=r(v),p=r(y),p<m)){g=d,x=h;let D=m;m=p,p=D,v=y}v||(v=Ur,ye(g,a,v));let _=Ie(g*2,c),A=e(v,_,m,o+1,s+g),T;if(A===2){let D=M(g),N=R(g)-D;T=n(D,N,!0,o+1,s+g,v)}else T=A&&lp(g,t,e,n,r,s,o+1);if(T)return!0;y=Xo,ye(x,a,y);let w=Ie(x*2,c),S=e(y,w,p,o+1,s+x),b;if(S===2){let D=M(x),N=R(x)-D;b=n(D,N,!0,o+1,s+x,y)}else b=S&&lp(x,t,e,n,r,s,o+1);return!!b}}var Sc=new I,hp=new I;function Q0(i,t,e={},n=0,r=1/0){let s=n*n,o=r*r,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(Sc.copy(t).clamp(u.min,u.max),Sc.distanceToSquared(t)),intersectsBounds:(u,f,h)=>h<a&&h<o,intersectsTriangle:(u,f)=>{u.closestPointToPoint(t,Sc);let h=t.distanceToSquared(Sc);return h<a&&(hp.copy(Sc),a=h,c=f),h<s}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(hp):e.point=hp.clone(),e.distance=l,e.faceIndex=c,e}var Uw=parseInt("174")>=169,Ls=new I,Us=new I,Ns=new I,vh=new nt,Mh=new nt,bh=new nt,tx=new I,ex=new I,nx=new I,wc=new I;function Nw(i,t,e,n,r,s,o,a){let c;if(s===qe?c=i.intersectTriangle(n,e,t,!0,r):c=i.intersectTriangle(t,e,n,s!==Be,r),c===null)return null;let l=i.origin.distanceTo(r);return l<o||l>a?null:{distance:l,point:r.clone()}}function Fw(i,t,e,n,r,s,o,a,c,l,u){Ls.fromBufferAttribute(t,s),Us.fromBufferAttribute(t,o),Ns.fromBufferAttribute(t,a);let f=Nw(i,Ls,Us,Ns,wc,c,l,u);if(f){let h=new I;rn.getBarycoord(wc,Ls,Us,Ns,h),n&&(vh.fromBufferAttribute(n,s),Mh.fromBufferAttribute(n,o),bh.fromBufferAttribute(n,a),f.uv=rn.getInterpolation(wc,Ls,Us,Ns,vh,Mh,bh,new nt)),r&&(vh.fromBufferAttribute(r,s),Mh.fromBufferAttribute(r,o),bh.fromBufferAttribute(r,a),f.uv1=rn.getInterpolation(wc,Ls,Us,Ns,vh,Mh,bh,new nt)),e&&(tx.fromBufferAttribute(e,s),ex.fromBufferAttribute(e,o),nx.fromBufferAttribute(e,a),f.normal=rn.getInterpolation(wc,Ls,Us,Ns,tx,ex,nx,new I),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:s,b:o,c:a,normal:new I,materialIndex:0};rn.getNormal(Ls,Us,Ns,d.normal),f.face=d,f.faceIndex=s,Uw&&(f.barycoord=h)}return f}function qo(i,t,e,n,r,s,o){let a=n*3,c=a+0,l=a+1,u=a+2,f=i.index;i.index&&(c=f.getX(c),l=f.getX(l),u=f.getX(u));let{position:h,normal:d,uv:g,uv1:x}=i.attributes,m=Fw(e,h,d,g,x,c,l,u,t,s,o);return m?(m.faceIndex=n,r&&r.push(m),m):null}function ve(i,t,e,n){let r=i.a,s=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),r.x=n.getX(a),r.y=n.getY(a),r.z=n.getZ(a),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function ix(i,t,e,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,f=n+r;u<f;u++)qo(c,t,e,u,s,o,a)}function rx(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let f=n,h=n+r;f<h;f++){let d;d=qo(a,t,e,f,null,s,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function sx(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let h;if(h=u,ve(o,h*3,c,l),o.needsUpdate=!0,n(o,h,r,s))return!0}return!1}function ox(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,c,l=0,u=i._roots;for(let h=0,d=u.length;h<d;h++)s=u[h],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),f(0,l),l+=s.byteLength;function f(h,d,g=!1){let x=h*2;if(a[x+15]===65535){let p=o[h+6],v=a[x+14],y=1/0,_=1/0,A=1/0,T=-1/0,w=-1/0,S=-1/0;for(let b=3*p,M=3*(p+v);b<M;b++){let R=n[b],D=r.getX(R),U=r.getY(R),N=r.getZ(R);D<y&&(y=D),D>T&&(T=D),U<_&&(_=U),U>w&&(w=U),N<A&&(A=N),N>S&&(S=N)}return c[h+0]!==y||c[h+1]!==_||c[h+2]!==A||c[h+3]!==T||c[h+4]!==w||c[h+5]!==S?(c[h+0]=y,c[h+1]=_,c[h+2]=A,c[h+3]=T,c[h+4]=w,c[h+5]=S,!0):!1}else{let p=h+8,v=o[h+6],y=p+d,_=v+d,A=g,T=!1,w=!1;t?A||(T=t.has(y),w=t.has(_),A=!T&&!w):(T=!0,w=!0);let S=A||T,b=A||w,M=!1;S&&(M=f(p,d,A));let R=!1;b&&(R=f(v,d,A));let D=M||R;if(D)for(let U=0;U<3;U++){let N=p+U,z=v+U,F=c[N],Z=c[N+3],H=c[z],K=c[z+3];c[h+U]=F<H?F:H,c[h+U+3]=Z>K?Z:K}return D}}}function ti(i,t,e,n,r){let s,o,a,c,l,u,f=1/e.direction.x,h=1/e.direction.y,d=1/e.direction.z,g=e.origin.x,x=e.origin.y,m=e.origin.z,p=t[i],v=t[i+3],y=t[i+1],_=t[i+3+1],A=t[i+2],T=t[i+3+2];return f>=0?(s=(p-g)*f,o=(v-g)*f):(s=(v-g)*f,o=(p-g)*f),h>=0?(a=(y-x)*h,c=(_-x)*h):(a=(_-x)*h,c=(y-x)*h),s>c||a>o||((a>s||isNaN(s))&&(s=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(A-m)*d,u=(T-m)*d):(l=(T-m)*d,u=(A-m)*d),s>u||l>o)?!1:((l>s||s!==s)&&(s=l),(u<o||o!==o)&&(o=u),s<=r&&o>=n)}function ax(i,t,e,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,f=n+r;u<f;u++){let h=l?l[u]:u;qo(c,t,e,h,s,o,a)}}function cx(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let f=n,h=n+r;f<h;f++){let d;d=qo(a,t,e,c?c[f]:f,null,s,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function lx(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let h;if(h=e.resolveTriangleIndex(u),ve(o,h*3,c,l),o.needsUpdate=!0,n(o,h,r,s))return!0}return!1}function ux(i,t,e,n,r,s,o){oe.setBuffer(i._roots[t]),fp(0,i,e,n,r,s,o),oe.clearBuffer()}function fp(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=oe,u=i*2;if(Ie(u,c)){let h=Oe(i,l),d=He(u,c);ix(t,e,n,h,d,r,s,o)}else{let h=Qe(i);ti(h,a,n,s,o)&&fp(h,t,e,n,r,s,o);let d=tn(i,l);ti(d,a,n,s,o)&&fp(d,t,e,n,r,s,o)}}var Bw=["x","y","z"];function hx(i,t,e,n,r,s){oe.setBuffer(i._roots[t]);let o=dp(0,i,e,n,r,s);return oe.clearBuffer(),o}function dp(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=oe,l=i*2;if(Ie(l,a)){let f=Oe(i,c),h=He(l,a);return rx(t,e,n,f,h,r,s)}else{let f=mh(i,c),h=Bw[f],g=n.direction[h]>=0,x,m;g?(x=Qe(i),m=tn(i,c)):(x=tn(i,c),m=Qe(i));let v=ti(x,o,n,r,s)?dp(x,t,e,n,r,s):null;if(v){let A=v.point[h];if(g?A<=o[m+f]:A>=o[m+f+3])return v}let _=ti(m,o,n,r,s)?dp(m,t,e,n,r,s):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var Sh=new ge,Yo=new an,Zo=new an,Tc=new Ot,fx=new Ue,wh=new Ue;function dx(i,t,e,n){oe.setBuffer(i._roots[t]);let r=pp(0,i,e,n);return oe.clearBuffer(),r}function pp(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=oe,c=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),fx.set(e.boundingBox.min,e.boundingBox.max,n),r=fx),Ie(c,o)){let u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,g=e.attributes.position,x=Oe(i,a),m=He(c,o);if(Tc.copy(n).invert(),e.boundsTree)return ye(i,s,wh),wh.matrix.copy(Tc),wh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>wh.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let y=x*3,_=(m+x)*3;y<_;y+=3)if(ve(Zo,y,f,h),Zo.needsUpdate=!0,v.intersectsTriangle(Zo))return!0;return!1}});for(let p=x*3,v=(m+x)*3;p<v;p+=3){ve(Yo,p,f,h),Yo.a.applyMatrix4(Tc),Yo.b.applyMatrix4(Tc),Yo.c.applyMatrix4(Tc),Yo.needsUpdate=!0;for(let y=0,_=d.count;y<_;y+=3)if(ve(Zo,y,d,g),Zo.needsUpdate=!0,Yo.intersectsTriangle(Zo))return!0}}else{let u=i+8,f=a[i+6];return ye(u,s,Sh),!!(r.intersectsBox(Sh)&&pp(u,t,e,n,r)||(ye(f,s,Sh),r.intersectsBox(Sh)&&pp(f,t,e,n,r)))}}var Th=new Ot,mp=new Ue,Ac=new Ue,Ow=new I,zw=new I,kw=new I,Vw=new I;function px(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),mp.set(t.boundingBox.min,t.boundingBox.max,e),mp.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,h=En.getPrimitive(),d=En.getPrimitive(),g=Ow,x=zw,m=null,p=null;r&&(m=kw,p=Vw);let v=1/0,y=null,_=null;return Th.copy(e).invert(),Ac.matrix.copy(Th),i.shapecast({boundsTraverseOrder:A=>mp.distanceToBox(A),intersectsBounds:(A,T,w)=>w<v&&w<o?(T&&(Ac.min.copy(A.min),Ac.max.copy(A.max),Ac.needsUpdate=!0),!0):!1,intersectsRange:(A,T)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:S=>Ac.distanceToBox(S),intersectsBounds:(S,b,M)=>M<v&&M<o,intersectsRange:(S,b)=>{for(let M=S,R=S+b;M<R;M++){ve(d,3*M,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let D=A,U=A+T;D<U;D++){ve(h,3*D,l,c),h.needsUpdate=!0;let N=h.distanceToTriangle(d,g,m);if(N<v&&(x.copy(g),p&&p.copy(m),v=N,y=D,_=M),N<s)return!0}}}});{let w=Ii(t);for(let S=0,b=w;S<b;S++){ve(d,3*S,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=A,R=A+T;M<R;M++){ve(h,3*M,l,c),h.needsUpdate=!0;let D=h.distanceToTriangle(d,g,m);if(D<v&&(x.copy(g),p&&p.copy(m),v=D,y=M,_=S),D<s)return!0}}}}}),En.releasePrimitive(h),En.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=y,r&&(r.point?r.point.copy(p):r.point=p.clone(),r.point.applyMatrix4(Th),x.applyMatrix4(Th),r.distance=x.sub(r.point).length(),r.faceIndex=_),n)}function mx(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,c,l=0,u=i._roots;for(let h=0,d=u.length;h<d;h++)s=u[h],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),f(0,l),l+=s.byteLength;function f(h,d,g=!1){let x=h*2;if(a[x+15]===65535){let p=o[h+6],v=a[x+14],y=1/0,_=1/0,A=1/0,T=-1/0,w=-1/0,S=-1/0;for(let b=p,M=p+v;b<M;b++){let R=3*i.resolveTriangleIndex(b);for(let D=0;D<3;D++){let U=R+D;U=n?n[U]:U;let N=r.getX(U),z=r.getY(U),F=r.getZ(U);N<y&&(y=N),N>T&&(T=N),z<_&&(_=z),z>w&&(w=z),F<A&&(A=F),F>S&&(S=F)}}return c[h+0]!==y||c[h+1]!==_||c[h+2]!==A||c[h+3]!==T||c[h+4]!==w||c[h+5]!==S?(c[h+0]=y,c[h+1]=_,c[h+2]=A,c[h+3]=T,c[h+4]=w,c[h+5]=S,!0):!1}else{let p=h+8,v=o[h+6],y=p+d,_=v+d,A=g,T=!1,w=!1;t?A||(T=t.has(y),w=t.has(_),A=!T&&!w):(T=!0,w=!0);let S=A||T,b=A||w,M=!1;S&&(M=f(p,d,A));let R=!1;b&&(R=f(v,d,A));let D=M||R;if(D)for(let U=0;U<3;U++){let N=p+U,z=v+U,F=c[N],Z=c[N+3],H=c[z],K=c[z+3];c[h+U]=F<H?F:H,c[h+U+3]=Z>K?Z:K}return D}}}function gx(i,t,e,n,r,s,o){oe.setBuffer(i._roots[t]),gp(0,i,e,n,r,s,o),oe.clearBuffer()}function gp(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=oe,u=i*2;if(Ie(u,c)){let h=Oe(i,l),d=He(u,c);ax(t,e,n,h,d,r,s,o)}else{let h=Qe(i);ti(h,a,n,s,o)&&gp(h,t,e,n,r,s,o);let d=tn(i,l);ti(d,a,n,s,o)&&gp(d,t,e,n,r,s,o)}}var Gw=["x","y","z"];function xx(i,t,e,n,r,s){oe.setBuffer(i._roots[t]);let o=xp(0,i,e,n,r,s);return oe.clearBuffer(),o}function xp(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=oe,l=i*2;if(Ie(l,a)){let f=Oe(i,c),h=He(l,a);return cx(t,e,n,f,h,r,s)}else{let f=mh(i,c),h=Gw[f],g=n.direction[h]>=0,x,m;g?(x=Qe(i),m=tn(i,c)):(x=tn(i,c),m=Qe(i));let v=ti(x,o,n,r,s)?xp(x,t,e,n,r,s):null;if(v){let A=v.point[h];if(g?A<=o[m+f]:A>=o[m+f+3])return v}let _=ti(m,o,n,r,s)?xp(m,t,e,n,r,s):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var Ah=new ge,Jo=new an,$o=new an,Ec=new Ot,_x=new Ue,Eh=new Ue;function yx(i,t,e,n){oe.setBuffer(i._roots[t]);let r=_p(0,i,e,n);return oe.clearBuffer(),r}function _p(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=oe,c=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),_x.set(e.boundingBox.min,e.boundingBox.max,n),r=_x),Ie(c,o)){let u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,g=e.attributes.position,x=Oe(i,a),m=He(c,o);if(Ec.copy(n).invert(),e.boundsTree)return ye(i,s,Eh),Eh.matrix.copy(Ec),Eh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Eh.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let y=x,_=m+x;y<_;y++)if(ve($o,3*t.resolveTriangleIndex(y),f,h),$o.needsUpdate=!0,v.intersectsTriangle($o))return!0;return!1}});for(let p=x,v=m+x;p<v;p++){let y=t.resolveTriangleIndex(p);ve(Jo,3*y,f,h),Jo.a.applyMatrix4(Ec),Jo.b.applyMatrix4(Ec),Jo.c.applyMatrix4(Ec),Jo.needsUpdate=!0;for(let _=0,A=d.count;_<A;_+=3)if(ve($o,_,d,g),$o.needsUpdate=!0,Jo.intersectsTriangle($o))return!0}}else{let u=i+8,f=a[i+6];return ye(u,s,Ah),!!(r.intersectsBox(Ah)&&_p(u,t,e,n,r)||(ye(f,s,Ah),r.intersectsBox(Ah)&&_p(f,t,e,n,r)))}}var Ch=new Ot,yp=new Ue,Cc=new Ue,Hw=new I,Ww=new I,Xw=new I,qw=new I;function vx(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),yp.set(t.boundingBox.min,t.boundingBox.max,e),yp.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,h=En.getPrimitive(),d=En.getPrimitive(),g=Hw,x=Ww,m=null,p=null;r&&(m=Xw,p=qw);let v=1/0,y=null,_=null;return Ch.copy(e).invert(),Cc.matrix.copy(Ch),i.shapecast({boundsTraverseOrder:A=>yp.distanceToBox(A),intersectsBounds:(A,T,w)=>w<v&&w<o?(T&&(Cc.min.copy(A.min),Cc.max.copy(A.max),Cc.needsUpdate=!0),!0):!1,intersectsRange:(A,T)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:S=>Cc.distanceToBox(S),intersectsBounds:(S,b,M)=>M<v&&M<o,intersectsRange:(S,b)=>{for(let M=S,R=S+b;M<R;M++){let D=w.resolveTriangleIndex(M);ve(d,3*D,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let U=A,N=A+T;U<N;U++){let z=i.resolveTriangleIndex(U);ve(h,3*z,l,c),h.needsUpdate=!0;let F=h.distanceToTriangle(d,g,m);if(F<v&&(x.copy(g),p&&p.copy(m),v=F,y=U,_=M),F<s)return!0}}}})}else{let w=Ii(t);for(let S=0,b=w;S<b;S++){ve(d,3*S,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=A,R=A+T;M<R;M++){let D=i.resolveTriangleIndex(M);ve(h,3*D,l,c),h.needsUpdate=!0;let U=h.distanceToTriangle(d,g,m);if(U<v&&(x.copy(g),p&&p.copy(m),v=U,y=M,_=S),U<s)return!0}}}}}),En.releasePrimitive(h),En.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=y,r&&(r.point?r.point.copy(p):r.point=p.clone(),r.point.applyMatrix4(Ch),x.applyMatrix4(Ch),r.distance=x.sub(r.point).length(),r.faceIndex=_),n)}function Mx(){return typeof SharedArrayBuffer<"u"}var Rc=new oe.constructor,Rh=new oe.constructor,Nr=new Lr(()=>new ge),Ko=new ge,jo=new ge,vp=new ge,Mp=new ge,bp=!1;function bx(i,t,e,n){if(bp)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");bp=!0;let r=i._roots,s=t._roots,o,a=0,c=0,l=new Ot().copy(e).invert();for(let u=0,f=r.length;u<f;u++){Rc.setBuffer(r[u]),c=0;let h=Nr.getPrimitive();ye(0,Rc.float32Array,h),h.applyMatrix4(l);for(let d=0,g=s.length;d<g&&(Rh.setBuffer(s[d]),o=fi(0,0,e,l,n,a,c,0,0,h),Rh.clearBuffer(),c+=s[d].length,!o);d++);if(Nr.releasePrimitive(h),Rc.clearBuffer(),a+=r[u].length,o)break}return bp=!1,o}function fi(i,t,e,n,r,s=0,o=0,a=0,c=0,l=null,u=!1){let f,h;u?(f=Rh,h=Rc):(f=Rc,h=Rh);let d=f.float32Array,g=f.uint32Array,x=f.uint16Array,m=h.float32Array,p=h.uint32Array,v=h.uint16Array,y=i*2,_=t*2,A=Ie(y,x),T=Ie(_,v),w=!1;if(T&&A)u?w=r(Oe(t,p),He(t*2,v),Oe(i,g),He(i*2,x),c,o+t,a,s+i):w=r(Oe(i,g),He(i*2,x),Oe(t,p),He(t*2,v),a,s+i,c,o+t);else if(T){let S=Nr.getPrimitive();ye(t,m,S),S.applyMatrix4(e);let b=Qe(i),M=tn(i,g);ye(b,d,Ko),ye(M,d,jo);let R=S.intersectsBox(Ko),D=S.intersectsBox(jo);w=R&&fi(t,b,n,e,r,o,s,c,a+1,S,!u)||D&&fi(t,M,n,e,r,o,s,c,a+1,S,!u),Nr.releasePrimitive(S)}else{let S=Qe(t),b=tn(t,p);ye(S,m,vp),ye(b,m,Mp);let M=l.intersectsBox(vp),R=l.intersectsBox(Mp);if(M&&R)w=fi(i,S,e,n,r,s,o,a,c+1,l,u)||fi(i,b,e,n,r,s,o,a,c+1,l,u);else if(M)if(A)w=fi(i,S,e,n,r,s,o,a,c+1,l,u);else{let D=Nr.getPrimitive();D.copy(vp).applyMatrix4(e);let U=Qe(i),N=tn(i,g);ye(U,d,Ko),ye(N,d,jo);let z=D.intersectsBox(Ko),F=D.intersectsBox(jo);w=z&&fi(S,U,n,e,r,o,s,c,a+1,D,!u)||F&&fi(S,N,n,e,r,o,s,c,a+1,D,!u),Nr.releasePrimitive(D)}else if(R)if(A)w=fi(i,b,e,n,r,s,o,a,c+1,l,u);else{let D=Nr.getPrimitive();D.copy(Mp).applyMatrix4(e);let U=Qe(i),N=tn(i,g);ye(U,d,Ko),ye(N,d,jo);let z=D.intersectsBox(Ko),F=D.intersectsBox(jo);w=z&&fi(b,U,n,e,r,o,s,c,a+1,D,!u)||F&&fi(b,N,n,e,r,o,s,c,a+1,D,!u),Nr.releasePrimitive(D)}}return w}var Ih=new Ue,Sx=new ge,Yw={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},Ic=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,r=t._roots,s=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:r.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:s?s.slice():null}:a={roots:r,index:o?o.array:null,indirectBuffer:s},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:r,roots:s,indirectBuffer:o}=t,a=new i(e,{...n,[fh]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let l=new xe(t.index,1,!1);e.setIndex(l)}else c.array!==r&&(c.array.set(r),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...Yw,[fh]:!1},e),e.useSharedArrayBuffer&&!Mx())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[fh]||($0(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ge))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?mx:ox)(this,t)}traverse(t,e=0){let n=this._roots[e],r=new Uint32Array(n),s=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=s[l+15]===65535;if(u){let f=r[a+6],h=s[l+14];t(c,u,new Float32Array(n,a*4,6),f,h)}else{let f=a+32/4,h=r[a+6],d=r[a+7];t(c,u,new Float32Array(n,a*4,6),d)||(o(f,c+1),o(h,c+1))}}}raycast(t,e=$n,n=0,r=1/0){let s=this._roots,o=this.geometry,a=[],c=e.isMaterial,l=Array.isArray(e),u=o.groups,f=c?e.side:e,h=this.indirect?gx:ux;for(let d=0,g=s.length;d<g;d++){let x=l?e[u[d].materialIndex].side:f,m=a.length;if(h(this,d,x,t,a,n,r),l){let p=u[d].materialIndex;for(let v=m,y=a.length;v<y;v++)a[v].face.materialIndex=p}}return a}raycastFirst(t,e=$n,n=0,r=1/0){let s=this._roots,o=this.geometry,a=e.isMaterial,c=Array.isArray(e),l=null,u=o.groups,f=a?e.side:e,h=this.indirect?xx:hx;for(let d=0,g=s.length;d<g;d++){let x=c?e[u[d].materialIndex].side:f,m=h(this,d,x,t,n,r);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(t,e){let n=!1,r=this._roots,s=this.indirect?yx:dx;for(let o=0,a=r.length;o<a&&(n=s(this,o,t,e),!n);o++);return n}shapecast(t){let e=En.getPrimitive(),n=this.indirect?lx:sx,{boundsTraverseOrder:r,intersectsBounds:s,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let f=o;o=(h,d,g,x,m)=>f(h,d,g,x,m)?!0:n(h,d,this,a,g,x,e)}else o||(a?o=(f,h,d,g)=>n(f,h,this,a,d,g,e):o=(f,h,d)=>d);let c=!1,l=0,u=this._roots;for(let f=0,h=u.length;f<h;f++){let d=u[f];if(c=j0(this,f,s,o,r,l),c)break;l+=d.byteLength}return En.releasePrimitive(e),c}bvhcast(t,e,n){let{intersectsRanges:r,intersectsTriangles:s}=n,o=En.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let x=this.resolveTriangleIndex(g);ve(o,x*3,a,c)}:g=>{ve(o,g*3,a,c)},u=En.getPrimitive(),f=t.geometry.index,h=t.geometry.attributes.position,d=t.indirect?g=>{let x=t.resolveTriangleIndex(g);ve(u,x*3,f,h)}:g=>{ve(u,g*3,f,h)};if(s){let g=(x,m,p,v,y,_,A,T)=>{for(let w=p,S=p+v;w<S;w++){d(w),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let b=x,M=x+m;b<M;b++)if(l(b),o.needsUpdate=!0,s(o,u,b,w,y,_,A,T))return!0}return!1};if(r){let x=r;r=function(m,p,v,y,_,A,T,w){return x(m,p,v,y,_,A,T,w)?!0:g(m,p,v,y,_,A,T,w)}}else r=g}return bx(this,t,e,r)}intersectsBox(t,e){return Ih.set(t.min,t.max,e),Ih.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Ih.intersectsBox(n),intersectsTriangle:n=>Ih.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},r={},s=0,o=1/0){return(this.indirect?vx:px)(this,t,e,n,r,s,o)}closestPointToPoint(t,e={},n=0,r=1/0){return Q0(this,t,e,n,r)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ye(0,new Float32Array(n),Sx),t.union(Sx)}),t}};function Sp(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var oR=parseInt("174")>=166,Ph=new gr,wx=new I,Tx=new Ot,Zw=te.prototype.raycast,Jw=Na.prototype.raycast,Ax=new I,cn=new te,Dh=[];function Ex(i,t){this.isBatchedMesh?$w.call(this,i,t):Kw.call(this,i,t)}function $w(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,r=this._drawRanges||this._geometryInfo,s=this.matrixWorld;cn.material=this.material,cn.geometry=this.geometry;let o=cn.geometry.boundsTree,a=cn.geometry.drawRange;cn.geometry.boundingSphere===null&&(cn.geometry.boundingSphere=new sn);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;let u=n[c].geometryIndex;if(cn.geometry.boundsTree=e[u],this.getMatrixAt(c,cn.matrixWorld).premultiply(s),!cn.geometry.boundsTree){this.getBoundingBoxAt(u,cn.geometry.boundingBox),this.getBoundingSphereAt(u,cn.geometry.boundingSphere);let f=r[u];cn.geometry.setDrawRange(f.start,f.count)}cn.raycast(i,Dh);for(let f=0,h=Dh.length;f<h;f++){let d=Dh[f];d.object=this,d.batchId=c,t.push(d)}Dh.length=0}cn.geometry.boundsTree=o,cn.geometry.drawRange=a,cn.material=null,cn.geometry=null}else Jw.call(this,i,t)}function Kw(i,t){if(this.geometry.boundsTree){if(this.material===void 0)return;Tx.copy(this.matrixWorld).invert(),Ph.copy(i.ray).applyMatrix4(Tx),Ax.setFromMatrixScale(this.matrixWorld),wx.copy(Ph.direction).multiply(Ax);let e=wx.length(),n=i.near/e,r=i.far/e,s=this.geometry.boundsTree;if(i.firstHitOnly===!0){let o=Sp(s.raycastFirst(Ph,this.material,n,r),this,i);o&&t.push(o)}else{let o=s.raycast(Ph,this.material,n,r);for(let a=0,c=o.length;a<c;a++){let l=Sp(o[a],this,i);l&&t.push(l)}}}else Zw.call(this,i,t)}var Cx=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Rx=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var fR=`
	${Cx}
	${Rx}
`;var Qw=new nt,Fr=Et(),Xn=new Qa,wp=[],Ep=[],Rp=[],Qo=[];Xn.layers.enableAll();Xn.firstHitOnly=!0;var Fs=535;function Pc(i,t,e,n,r){Xn.set(t,e),Xn.near=n,Xn.far=r,wp.length=0,Xn.intersectObjects(i,!1,wp);for(let s of wp)if(s.object.visible&&!s.object.userData.target?.off)return s}var Dx={value:null};function Lx(i){Dx.value=i}function tT(i){let t=new te(i,new Ne({uniforms:{background:Dx,elapsed:{value:0},distanceNow:{value:0}},transparent:!0,depthTest:!0,depthWrite:!1,vertexShader:`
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
   }`,fragmentShader:`
   uniform sampler2D background;
   varying vec2 refraction;
   varying float density,ember;
   void main(){
    vec2 px=1./vec2(textureSize(background,0));
    vec2 uv=(gl_FragCoord.xy+refraction*2.27*density)*px;
    vec3 c=texture2D(background,uv).rgb;
    c+=vec3(.16,.126,.071)*density+ember*vec3(.31,.192,.044);
    gl_FragColor=vec4(c,density*.53);
   }`}));return t.name="AirWake",t.visible=!1,t.frustumCulled=!1,t.renderOrder=-1,_e.add(t),t}function Ux(){for(let n of Wn)if(n.userData.target||n.userData.fragile)Rp.push(n);else{Ep.push(n);let r=n.geometry;(r.index||r.attributes.position).count>600?(r.boundsTree||(r.boundsTree=new Ic(r,{indirect:!0})),n.raycast=Ex):r.boundingBox||r.computeBoundingBox()}let i=new ui(1,32,20).scale(.061,.021,.49),t=new Ne({vertexShader:`
   varying vec3 n;
   varying vec3 eye;
   void main(){
    vec4 v=modelViewMatrix*vec4(position,1.);
    n=normalMatrix*normal;
    eye=-v.xyz;
    gl_Position=projectionMatrix*v;
   }`,fragmentShader:`
   varying vec3 n;
   varying vec3 eye;
   void main(){
    float f=max(0.,dot(normalize(n),normalize(eye)));
    vec3 gold=mix(vec3(.93,.60,.12),vec3(1.36,.99,.37),smoothstep(.0,.9,f));
    gl_FragColor=vec4(gold,1.);
   }`}),e=new mn(1,1,1,10,268,!0).translate(0,.5,0).rotateX(Math.PI*.5);for(let n=0;n<4;n++){let r=new te(i,t);r.name="ArcadeRound",r.visible=!1,_e.add(r),Qo.push({node:r,wake:tT(e),start:Et(),direction:Et(),distance:0,age:0,limit:0,stop:null})}}function Nx(){for(let i of Qo)i.node.visible=i.wake.visible=!1,i.stop=null}var Cp=Et(.115,5.715,-24.95),Tp=Et();function Ip(i){Tp.subVectors(i,Cp);let t=Tp.length();return!Pc(Wn,Cp,Tp.normalize(),0,t)}var ei=null;function Fx(i){ei=i}var sr=Et(),Ix=Et(),Ap=Et(),Px=Et();function eT(i,t,e){if(i.zone=null,!ei?.active||!ei.zones)return 1/0;let n=e-i.distance;if(n<=0||i.node.position.distanceTo(ei.pos)>n+4)return 1/0;Px.copy(i.direction).multiplyScalar(n);let r=(t-i.distance)/n;for(let s of ei.zones){sr.subVectors(i.node.position,s.last),Ix.subVectors(s.now,s.last),Ap.subVectors(Px,Ix);let o=Ap.lengthSq(),a=sr.dot(Ap),c=sr.lengthSq()-s.r*s.r;if(c>0&&(o<1e-12||a>=0))continue;let l=a*a-o*c;if(l<0)continue;let u=c<=0?0:c/(-a+Math.sqrt(l));u>=0&&u<=r&&(r=u,i.zone=s)}return i.zone?i.distance+n*r:1/0}var Bx=null;function Ox(){return Bx}function zx(i,t){let e=Qo.find(n=>!n.node.visible);e&&(e.age=e.distance=0,e.limit=Fs,e.stop=null,e.passed=!1,e.replay=!0,e.start.fromArray(i),e.direction.fromArray(t).normalize(),e.node.position.copy(e.start),e.node.lookAt(Fr.copy(e.start).add(e.direction)),e.wake.position.copy(e.start),e.wake.quaternion.copy(e.node.quaternion),e.wake.visible=!1,e.node.scale.setScalar(ei?.runner?1.32:1),e.node.visible=!0)}function kx(){for(let i of Qo)i.replay&&(i.node.visible=!1)}function Dc(i=null){let t=Qo.find(r=>!r.node.visible);if(!t)return!1;ee.updateMatrixWorld();for(let r of Rp)r.updateWorldMatrix(!0,!1);let e;if(i)Fr.copy(i),t.start.copy(Cp);else{if(Xn.setFromCamera(Qw,ee),e=Pc(Wn,Xn.ray.origin,Xn.ray.direction,0,Fs),e?Fr.copy(e.point):Xn.ray.at(Fs,Fr),ei?.active&&ei.zones){let r=e?.distance??Fs;for(let s of ei.zones){sr.subVectors(s.now,Xn.ray.origin);let o=sr.dot(Xn.ray.direction);o<=0||o>=r||sr.lengthSq()-o*o>s.r*s.r||(r=o,Xn.ray.at(o,Fr),e=null)}}t.start.set(.115,-.465,-.84).applyMatrix4(ee.matrixWorld)}t.direction.subVectors(Fr,t.start).normalize();let n=Pc(Ep,t.start,t.direction,0,Fs);if(e&&!e.object.userData.fragile&&!e.object.userData.target){let r=Fr.distanceTo(t.start);(!n||r+1e-5<n.distance)&&(n={...e,distance:r})}return!n&&t.direction.y<0&&(sr.copy(t.start),sr.x+=1e-5,n=Pc(Ep,sr,t.direction,0,Fs)),t.limit=n?.distance??Fs,t.stop=n,t.age=t.distance=0,t.passed=!1,t.node.position.copy(t.start),t.node.lookAt(Fr),t.wake.position.copy(t.start),t.wake.quaternion.copy(t.node.quaternion),t.wake.visible=!1,t.node.scale.setScalar(ei?.runner?1.32:1),t.node.visible=!0,t.replay=!1,Bx=[t.start.toArray(),t.direction.toArray()],!0}var Lh=Et(),Uh=Et();function nT(i,t,e){if(!e||!ei?.runner||i.passed)return;Uh.copy(ei.pos),Uh.y+=1.46;let n=Lh.subVectors(Uh,i.start).dot(i.direction);if(n<i.distance-1||n>t+2.9)return;Lh.copy(i.start).addScaledVector(i.direction,Math.min(t,n));let r=Lh.distanceTo(Uh);r>5.6||(i.passed=!0,e(Lh,r))}function Vx(i,t,e){for(let n of Qo){let r=n.wake.material.uniforms;if(!n.node.visible){n.wake.visible&&(r.elapsed.value+=i,r.elapsed.value>n.age+.1&&(n.wake.visible=!1));continue}n.age+=i;let s=n.age*(205+406*n.age),o=Math.min(n.limit,s),a=n.replay?null:Pc(Rp,n.start,n.direction,n.distance,o),c=n.replay?1/0:eT(n,o,s),l=Math.min(o,a?.distance??1/0,c);if(r.distanceNow.value=l,r.elapsed.value=n.age,n.wake.visible=l>3,nT(n,l,e),c<=o&&c<Math.min(n.limit,a?.distance??1/0)){n.distance=c,n.node.position.copy(n.start).addScaledVector(n.direction,c),n.node.visible=!1,n.stop=null,t(null,"runner",n.node.position,n.zone,n.direction);continue}if(n.distance=a?.distance??o,n.node.position.copy(n.start).addScaledVector(n.direction,n.distance),a||o>=n.limit){if(n.node.visible=!1,n.replay)continue;let u=a||n.stop,f=u?.object.userData;t(f?.target,f?.target?"target":f?.type,n.node.position,u,n.direction),n.stop=null}}}var ta=null,Lc=null,Fh=new Map,Nh=Et(),Bh=new Set,iT={reload:["action",.49,.78],latch:["action",.51,1.16],far:["distant",.5,1],whiz:["whiz",.64,1],fire:["report",1.05,1],ok:["steel",.5,1.08],metal:["steel",.59,.79],wood:["wood",.99,1],drum:["drum",1.13,1],glass:["glass",.95,1],sand:["sand",.79,1],rock:["gravel",.93,.82],wall:["gravel",.89,1.09]};async function Gx(){try{let i=new OfflineAudioContext(2,1,32e3);await Promise.allSettled(["report","action","distant","whiz","wood","steel","drum","glass","gravel","sand"].map(async t=>{let e=await fetch("./a/"+t+".wav");e.ok&&Fh.set(t,await i.decodeAudioData(await e.arrayBuffer()))}))}catch{}}function Hx(i,t){let e=i.createDynamicsCompressor();e.threshold.value=-8,e.knee.value=5,e.ratio.value=7,e.attack.value=.002,e.release.value=.148;let n=i.createWaveShaper(),r=new Float32Array(4097);for(let s=0;s<r.length;s++){let o=s/2048-1;r[s]=Math.abs(o)<.76?o:Math.sign(o)*(.76+.19*Math.tanh((Math.abs(o)-.76)/.19))}n.curve=r,t.connect(e),e.connect(n),n.connect(i.destination)}function Wx(){for(let i of Bh)try{i.stop()}catch{}Bh.clear(),Lc=ta=null}function Xx(i,t,e,n,r=0){let s=iT[e];if(!s||!Fh.has(s[0]))return!1;let o=i.currentTime;function a(u,f,h,d,g){if(!Fh.has(u))return;let x=i.createBufferSource(),m=i.createGain(),p=i.createStereoPanner();return x.buffer=Fh.get(u),x.playbackRate.value=h*(.979+Math.random()*.042),p.pan.value=g,m.gain.value=f,x.connect(p),p.connect(m),m.connect(t),Bh.add(x),x.retire=v=>{let y=i.currentTime;m.gain.cancelScheduledValues(y),m.gain.setValueAtTime(f,y),m.gain.exponentialRampToValueAtTime(1e-4,y+v),x.stop(y+v+.002)},x.onended=()=>{x===ta&&(ta=null),x===Lc&&(Lc=null),Bh.delete(x),x.disconnect(),p.disconnect(),m.disconnect()},x.sweep=p.pan,x.start(o+d),x}let c=0;if(n&&(Nh.copy(n).applyMatrix4(ee.matrixWorldInverse),c=Math.max(-.8,Math.min(.8,Nh.x/Math.max(1,Math.abs(Nh.z))*2.8))),e==="far"){let u=Math.min(1,r/145);return a("distant",.77-.42*u,1.02-.12*u,u*.145,c),!0}if(e==="whiz"){let u=Math.max(.12,1-r/6),f=Math.max(-.95,Math.min(.95,Nh.x*.74)),h=a("whiz",.34+.51*u,.85+.31*u,0,f*.52);return h.sweep.linearRampToValueAtTime(f,o+.075),h.sweep.linearRampToValueAtTime(.42*f,o+.29),!0}e==="reload"&&ta?.retire(.03);let l=a(s[0],s[1],s[2],0,c);return e==="fire"&&(Lc?.retire(.164),ta?.retire(.025),Lc=l,ta=a("action",.29,1,.455,.14)),!0}var Yx=[],Zx=[],Np=[],ze=(i,t)=>i+(t-i)*Math.random(),rT=new Dt,ea=new we,Jx=Et(0,0,1),Fp,zh,kh,Br,Up=0;function Pp(i,t,e,n,r,s,o=0){let a=new te(i,t);return a.position.set(n,r,s),a.rotation.y=o,a.layers.set(1),a.userData.type=e,a.userData.fragile=!0,a.name=e,a.castShadow=e!=="glass",a.receiveShadow=!0,_e.add(a),a.updateMatrixWorld(),Wn.push(a),Yx.push(a),a}function Dp(i,t,e){let n=new Ti(i,t,e);return n.instanceMatrix.setUsage(cc),n.count=0,n.frustumCulled=!1,n.setColorAt(0,new Dt(16777215)),n.receiveShadow=!0,_e.add(n),Zx.push(n),n}function Oh(i,t){let e=[],n=new Dt(t);for(let r=0;r<i.attributes.position.count;r++)e.push(n.r,n.g,n.b);return i.setAttribute("color",new Qt(e,3)),i}function $x(){let i=new wn({color:4346202,roughness:.24,metalness:.58,emissive:1121060,side:Be});function t(d,g,x,m,p,v=0){let y=Pp(new Fe(m,p),i,"glass",d,g,x,v);y.userData.span=[m,p]}for(let d=-3;d<3;d++)t(16.45+(d+.5)*.82,10.22,-38.437,.799,1.215);for(let d=-2;d<2;d++)t(13.971,10.22,-40.6+(d+.5)*1.05,1.03,1.215,-Math.PI*.5);for(let d=0;d<4;d++)for(let g of[-1,1])t(16.45+g*1.19,1.01+d*2,-38.23,.327,.79);for(let d=-3;d<0;d++)t(-17+d,be(-17,-84)+2.4,-81.38,.896,.998);let e=Rr(256,256,d=>{d.fillStyle="#e5d8c4",d.fillRect(0,0,256,256);for(let g=0;g<430;g++)d.fillStyle=g%7?"#65351c22":"#fef2d844",d.fillRect(ze(-50,220),ze(0,256),ze(5,170),ze(.5,3));for(let g of[12,244])for(let x of[26,230])d.fillStyle="#523523",d.beginPath(),d.arc(g,x,4,0,7),d.fill()}),n=new Kn({map:e,vertexColors:!0}),r=[],s=[];function o(d,g,x,m,p,v,y,_=0,A=0){let T=Oh(new Sn(m,p,v),y);T.rotateZ(_),T.rotateY(A),T.translate(d,g,x),s.push(T),r.push({x:d,y:g,z:x,w:m,h:p,d:v,color:y,rz:_,ry:A})}for(let d of[-1,1]){for(let g=-2;g<=2;g++)o(0,g*.21,.56*d,1.19,.204,.064,g%2?12288084:13736289),o(.56*d,g*.21,0,1.05,.204,.068,g%2?11106384:12617296,0,Math.PI/2);for(let g of[-.44,.44])o(0,g,.628*d,1.24,.113,.084,15251573);o(0,0,.629*d,1.347,.122,.085,14000741,.57*d)}o(0,.548,0,1.16,.068,1.13,12160344);let a=Ss(s);for(let[d,g,x]of[[-10.65,-33,.23],[11.48,-36,-.38],[-9.58,-62,.51]]){let m=Pp(a,n,"wood",d,be(d,g)+.56,g,x);m.userData.boards=r}let c=new wn({vertexColors:!0,roughness:.61,metalness:.26}),l=Ss([Oh(new mn(.514,.514,1.44,28),10696475),...[-.699,-.31,.31,.699].map(d=>Oh(new mn(.538,.538,.055,28).translate(0,d,0),5193784)),...[-.19,.19].map(d=>Oh(new mn(.519,.519,.082,28).translate(0,d,0),16045460))]);for(let[d,g]of[[-9.04,-34.2],[9.93,-36.8],[-11.23,-63.3]])Pp(l,c,"drum",d,be(d,g)+.742,g);let u=new Co;u.moveTo(-.49,-.41),u.lineTo(.46,-.365),u.lineTo(.27,.32),u.lineTo(.14,.58),u.closePath();let f=new qa(u,{depth:.024,bevelEnabled:!0,bevelSegments:1,bevelThickness:.022,bevelSize:.029});zh=Dp(f,new wn({side:Be,roughness:.09,metalness:.5,emissive:1848892}),480),Fp=Dp(new Sn,new Kn({map:e}),90),kh=Dp(new mn(.51,.51,1,6,1,!0,-Math.PI/8,Math.PI/4).translate(0,0,-.47),new wn({side:Be,metalness:.3,roughness:.65}),64);let h=Rr(128,128,d=>{let g=d.createRadialGradient(64,64,0,64,64,60);for(let[x,m]of[[0,"#120d0afe"],[.27,"#211910eb"],[.31,"#e4cfacbd"],[.38,"#58402fbd"],[1,"#15120f00"]])g.addColorStop(x,m);d.fillStyle=g,d.fillRect(0,0,128,128);for(let x=0;x<200;x++){let m=ze(0,6.29),p=ze(12,53);d.fillStyle=x%5?"#24170f99":"#d2ac8477",d.fillRect(64+Math.cos(m)*p,64+Math.sin(m)*p,ze(1,5),ze(1,4))}});Br=new Ti(new Fe,new Vn({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),56),Br.count=0,Br.frustumCulled=!1,_e.add(Br)}function Kx(){E0();for(let i of Yx)i.visible=!0;for(let i of Zx)i.count=0;Np.length=Br.count=Up=0,ce.shadowMap.needsUpdate=!0}function qx(i,t,e){if(!t||e==="target"||e==="glass"||e==="wood")return;let n=e==="drum"?3.8:e==="sand"?1.08:e==="metal"?.21:.43;ea.position.copy(i).addScaledVector(t,.011),ea.quaternion.setFromUnitVectors(Jx,t),ea.rotateZ(ze(0,6.28)),ea.scale.set(n,n*.89,1),ea.updateMatrix(),Br.setMatrixAt(Up++%56,ea.matrix),Br.count=Math.min(Up,56),Br.instanceMatrix.needsUpdate=!0}function Lp(i,t,e,n,r,s,o=0,a=0){let c=new we;c.position.copy(e).applyMatrix4(i.matrixWorld),c.scale.copy(n),c.rotation.set(0,a,o),c.quaternion.premultiply(i.quaternion);let l=c.position.clone().sub(s).normalize().multiplyScalar(ze(.9,3.1));l.add(Et(ze(-1.8,1.8),ze(2,6),ze(-.4,2))),t===zh&&(l.multiplyScalar(.57),l.add(Jx.clone().applyQuaternion(i.quaternion).multiplyScalar(ze(.75,2.3)))),t===kh&&l.multiplyScalar(1.44);let u={obj:c,v:l,batch:t,age:0,spin:Et(ze(-8,8),ze(-9,9),ze(-8,8)),settled:!1,color:new Dt(r),id:t.count++};Np.push(u),t.setColorAt(u.id,u.color),t.instanceColor.needsUpdate=!0}function Bp(i,t){let e=i?.object;if(!e)return!1;let n=e.userData.type;if(e.userData.panel!==void 0){let r=e.userData.panel;return i.cell=i.cell??Oo[r].lookup[i.faceIndex],A0(r,i.cell)?(ce.shadowMap.needsUpdate=!0,!0):!1}if(!e.userData.fragile)return n&&i.face&&qx(t,i.face.normal.clone().transformDirection(e.matrixWorld),n),!1;if(e.visible=!1,n==="glass"){let[r,s]=e.userData.span;for(let o=0;o<20;o++){let a=(o%4-1.5)*r/4,c=(Math.floor(o/4)-2)*s/5;Lp(e,zh,Et(a,c,0),Et(r*ze(.19,.41),s*ze(.16,.37),.15),o%3?9551052:16055039,t,ze(-3,3))}}else if(n==="wood")for(let r of e.userData.boards)Lp(e,Fp,Et(r.x,r.y,r.z),Et(r.w,r.h,r.d),r.color,t,r.rz,r.ry);else{for(let s=0;s<16;s++){let o=s*.785398;Lp(e,kh,Et(.47*Math.sin(o),s<8?.32:-.32,.47*Math.cos(o)),Et(1,.71,1),s%4?8400920:3481111,t,0,o)}let r=e.position.clone();r.y=be(r.x,r.z)+.04,qx(r,Et(0,1,0),n)}return ce.shadowMap.needsUpdate=!0,!0}function jx(i){for(let t of Np){if(t.settled)continue;let{obj:e,v:n,spin:r,batch:s,id:o}=t,a=e.position;if(t.age+=i,s===zh){let l=Math.max(0,Math.cos(t.age*17+o*1.43))**20*Math.max(0,1-t.age*1.55);s.setColorAt(o,rT.copy(t.color).multiplyScalar(1+8*l)),s.instanceColor.needsUpdate=!0}n.y-=15*i,a.addScaledVector(n,i),e.rotateX(r.x*i),e.rotateY(r.y*i),e.rotateZ(r.z*i);let c=be(a.x,a.z)+(s===kh?.13:.066);a.y<c&&n.y<0&&(a.y=c,n.y*=-.28,n.x*=.57,n.z*=.57,r.multiplyScalar(.56),n.y<.87&&(t.settled=!0,e.rotation.set(s===Fp&&e.scale.y<e.scale.z?0:Math.PI*.5,ze(-3,3),0,"YXZ"))),e.updateMatrix(),s.setMatrixAt(o,e.matrix),s.instanceMatrix.needsUpdate=!0}}var zs,Nc,Vh,Xh,na,qh=!0,Li=1,ks,Gh,kp,Vp,Gp,e_=Et(),n_=Et(),Or=0,i_=1,Yh=1,r_=4;function Ui(){qh=!0}function Uc(i,t,e=!1){let n=new te(new Fe(2,2),new Ne({depthTest:e,depthWrite:e,depthFunc:Po,uniforms:i,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D base;"+t}));return n.frustumCulled=!1,n}function Zh(i){Li=i;let t=innerWidth,e=innerHeight,n=Math.min([.76,1,1.42,1.8][i],devicePixelRatio,Math.sqrt([74e4,157e4,279e4,418e4][i]/(t*e)));if(t=Math.max(2,Math.round(t*n)),e=Math.max(2,Math.round(e*n)),!zs){let a=ce.extensions.has("EXT_color_buffer_float")?Hn:Qn;zs=new Ln(t,e,{depthTexture:new ls(t,e)}),Nc=new Ln(t,e,{type:a}),ks=new Ln(32,32,{type:a,depthBuffer:!1}),Gh=ks.clone(),na=new ps(-1,1,1,-1,0,2),Vh=Uc({base:{value:zs.texture},dep:{value:zs.depthTexture},power:{value:0},spot:{value:n_},radius:{value:1},inv:{value:ee.projectionMatrixInverse}},`
 uniform sampler2D dep;uniform vec3 spot;uniform mat4 inv;uniform float power,radius;
 void main(){
 vec3 c=texture2D(base,v).rgb;float d=texture2D(dep,v).r;
 if(power>0.){
 vec4 p=inv*vec4(v*2.-1.,d*2.-1.,1.);vec3 diff=(p.xyz/p.w-spot)/radius;
 c+=(c+.25)*vec3(1.,.39,.074)*power/(1.+dot(diff,diff)*2.);
 }
 gl_FragColor=vec4(c,1.);gl_FragDepth=d;}`,!0),kp=Uc({base:{value:Nc.texture},px:{value:new nt}},`
 uniform vec2 px;
 void main(){
 vec2 a=vec2(px.x,-px.y);
 vec3 c=.25*(texture2D(base,v+px).rgb+texture2D(base,v-px).rgb+texture2D(base,v+a).rgb+texture2D(base,v-a).rgb);
 gl_FragColor=vec4(c*smoothstep(.68,1.38,max(c.r,max(c.g,c.b))),1.);}`);let c=`uniform vec2 dir;
 void main(){
 vec3 c=texture2D(base,v).rgb*.227;
 c+=(texture2D(base,v+dir*1.385).rgb+texture2D(base,v-dir*1.385).rgb)*.316;
 c+=(texture2D(base,v+dir*3.231).rgb+texture2D(base,v-dir*3.231).rgb)*.0705;
 gl_FragColor=vec4(c,1.);}`;Vp=Uc({base:{value:ks.texture},dir:{value:new nt}},c),Gp=Uc({base:{value:Gh.texture},dir:{value:new nt}},c),Xh=Uc({kick:{value:Et()},base:{value:Nc.texture},bloom:{value:ks.texture},amount:{value:0},dim:{value:new nt},game:{value:0},tm:{value:0},blur:{value:0},heat:{value:0}},`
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
 }`)}zs.setSize(t,e),Nc.setSize(t,e),Lx(zs.texture);let r=[20,5,4,3][i],s=Math.ceil(t/r),o=Math.ceil(e/r);ks.setSize(s,o),Gh.setSize(s,o),kp.material.uniforms.px.value.set(1.23/t,1.23/e),Vp.material.uniforms.dir.value.set(1.44/s,0),Gp.material.uniforms.dir.value.set(0,1.44/o),Xh.material.uniforms.dim.value.set(t,e),ce.setSize(t,e,!1),qh=!0}function Hp(i,t,e,n,r=0,s=0,o=0){qh&&(ce.autoClear=!0,ce.setRenderTarget(zs),ee.layers.set(1),ce.render(_e,ee),qh=!1),ee.layers.set(0),n_.copy(e_).applyMatrix4(ee.matrixWorldInverse),Vh.material.uniforms.power.value=Or*Or*Yh,Vh.material.uniforms.radius.value=2.3*i_,ce.setRenderTarget(Nc),ce.autoClear=!0,ce.render(Vh,na),ce.autoClear=!1,ce.render(_e,ee);let a=Xh.material.uniforms;a.kick.value.set(r,s,o),a.amount.value=Li?.58:0,ce.autoClear=!0,Li&&(ce.setRenderTarget(ks),ce.render(kp,na),ce.setRenderTarget(Gh),ce.render(Vp,na),ce.setRenderTarget(ks),ce.render(Gp,na)),a.game.value=+t,a.tm.value=i,a.blur.value=+e,a.heat.value=n&&Li?1:0,ce.setRenderTarget(null),ce.render(Xh,na)}var Bc=[],sT=Et(0,1,0),oT=0,Pi=new we,aT=Et(),ia=new Dt,di,Vs,Fc,zr,Oc=[],cT=new Sn(1,1,1),lT=0;function uT(){let t=new Uint8Array(110592),e=new ko,n=0;for(let s=0;s<48;s++)for(let o=0;o<48;o++)for(let a=0;a<48;a++){let c=e.noise(a*.089,o*.077,s*.092)+.54*e.noise(a*.18,o*.21,s*.18)+.21*e.noise(a*.43,o*.4,s*.41);t[n++]=Math.min(255,Math.max(0,126+147*c))}let r=new bo(t,48,48,48);r.format=Lo,r.minFilter=r.magFilter=Xe,r.wrapR=r.wrapT=r.wrapS=_o,r.unpackAlignment=1,r.needsUpdate=!0;for(let s=0;s<6;s++){let o={field:{value:r},progress:{value:0},tone:{value:new Dt},steps:{value:12},offset:{value:Et()}},a=new te(cT,new Ne({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
 varying vec3 origin,ray;
 void main(){
 origin=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
 ray=position-origin;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`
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
 }`.replace("smoothstep(.5,.37,abs(p.y))","(1.-smoothstep(.37,.5,abs(p.y)))")}));a.visible=!1,_e.add(a),Oc.push({volume:a,uniforms:o,t:0,pos:Et()})}}function hT(i,t,e){if(Li===0||e!=="drum")return;let n=Oc[lT++%Oc.length],r=n.uniforms;n.pos.copy(i),n.t=.001,n.s=t*.62,n.sand=e==="sand",n.hot=e==="drum",n.life=n.hot?1.26:n.sand?1.36:.94,r.offset.value.set(Math.random(),Math.random(),Math.random()),r.tone.value.set(Hh[e].tone),r.steps.value=[0,10,16,22][Li]}function fT(i){for(let t of Oc){if(!t.t)continue;if(t.t+=i,t.t>t.life){t.t=0,t.volume.visible=!1;continue}let e=t.t/t.life,n=t.s,r=n*(.08+Math.sqrt(e));if(t.hot){let s=Math.max(0,1-e*4.9)**2;t.uniforms.tone.value.setRGB(.073+12*s,.054+2.86*s*s,.046+.29*s*s*s)}t.volume.visible=Li!==0,t.uniforms.progress.value=e,t.volume.position.copy(t.pos),t.volume.position.x+=e*e*n*2.2,t.volume.position.z+=.34*n,t.volume.position.y+=n*(t.hot?3.9:t.sand?3.4:1.98)*Math.pow(e,.64),t.volume.scale.set(r*(2.4+2.46*e),r*(t.sand?6.5:3.8),r*3.1)}}function Op(i,t,e){let n=new Ti(i,t,e);return n.instanceMatrix.setUsage(cc),n.frustumCulled=!1,n.count=0,n.setColorAt(0,ia),_e.add(n),n}async function s_(){let i=Gx(),t=new ds,[e,n,r]=await Promise.all(["smoke_05","smoke_03","smoke_08"].map(s=>t.loadAsync("./a/"+s+".png")));await i,uT(),$x(),Ux(),zr=new ja(16753749,0,9,1.8),_e.add(zr),Vs=Op(new ui(1,8,6),new Ne({transparent:!0,blending:hi,depthWrite:!1,vertexShader:`varying vec3 tint;varying float ramp;void main(){
    tint=instanceColor;ramp=.5+.5*position.y;
    vec3 p=position;p.xz*=.53+ramp*.64;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
   }`,fragmentShader:`varying vec3 tint;varying float ramp;void main(){
    vec3 c=tint*mix(vec3(.93,.26,.08),vec3(1.),ramp);
    gl_FragColor=vec4(c+pow(ramp,6.)*tint.r*.54,smoothstep(.01,.89,ramp));
   }`}),768),Fc=Op(new yr(1,0),new Kn,768),di=Op(new Fe(1,1),new Ne({uniforms:{puffs:{value:e},fine:{value:n},fluff:{value:r}},transparent:!0,depthWrite:!1,vertexShader:`attribute float opacityFX;varying float alphaFX;varying vec2 tuv;varying vec3 col;varying float kind;
 void main(){alphaFX=opacityFX;tuv=uv;kind=mod(float(gl_InstanceID),3.);col=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying float alphaFX;varying vec2 tuv;varying vec3 col;varying float kind;uniform sampler2D puffs,fine,fluff;void main(){
 vec4 c=kind<.5?texture2D(puffs,tuv):kind<1.5?texture2D(fine,tuv):texture2D(fluff,tuv);
 float density=pow(c.r*c.a,.79)*alphaFX;
 vec3 v=col*(.42+.68*tuv.y+.45*density);
 gl_FragColor=vec4(v,min(.57,density*.84));}`}),768),di.geometry.setAttribute("opacityFX",new _r(new Float32Array(768),1)),di.renderOrder=1,Vs.renderOrder=2;for(let s=0;s<768;s++)Bc.push({p:Et(),v:Et(),axis:Et(),c:new Dt,t:0})}function o_(){Wx(),zr.intensity=0,Or=0,Nx(),Kx(),Ui();for(let i of Bc)i.t=0;for(let i of Oc)i.t=0,i.volume.visible=!1;Vs.count=Fc.count=di.count=0}var dT={wood:[13931353,9524011,15843200],drum:[16766529,16728324,7349777],rock:[11233092,13468243,15187844],sand:[16762744,11627833,16702628],wall:[12167841,9271396,16768158],metal:[16765523,16745259,14660473],glass:[13238271,7916287,16775935],target:[16766841,16746007,16774839]},Hh={sand:{size:1.21,tone:13140803,dust:.125,sparks:0,gain:.43},wall:{size:.83,tone:10388846,dust:.107,sparks:2,gain:.94},rock:{size:.91,tone:11494208,dust:.115,sparks:1,gain:.52},wood:{size:.93,tone:10574631,dust:.1,sparks:0,gain:.66},metal:{size:.69,tone:6640711,dust:.085,sparks:8,gain:2.64},target:{size:.76,tone:11973809,dust:.1,sparks:8,gain:2.2},glass:{size:.52,tone:12246266,dust:0,sparks:6,gain:.27},drum:{size:1.72,tone:4207410,dust:.14,sparks:7,gain:6.8}},Fn=Et(),Bs=Et(),Qx=Et(),t_=new Dt,zp=new Dt,pT=new Yt;function a_(i,t,e,n){if(!Hh[t])return;let r=t==="sand"||t==="rock"||t==="wall",s=t==="sand",o=e?.object.geometry.attributes.color,a=e?.face;Fn.set(0,1,0),a&&n&&(Fn.copy(a.normal).applyNormalMatrix(pT.getNormalMatrix(e.object.matrixWorld)),Fn.dot(n)>0&&Fn.negate()),zp.set(Hh[t].tone),a&&o&&r&&a.a<o.count&&(t_.fromBufferAttribute(o,a.a),zp.lerp(t_,.38)),n?Bs.copy(n).addScaledVector(Fn,-n.dot(Fn)):Bs.set(0,0,0);let c=Bs.length();c<.001&&Bs.set(0,Math.abs(Fn.y)>.9?0:1,Math.abs(Fn.y)>.9?1:0).cross(Fn),Bs.normalize(),Qx.crossVectors(Fn,Bs).normalize();let l=dT[t],u=t==="metal"||t==="target",f=t==="glass",h=t==="sand",d=Hh[t],g=d.size,x=t==="drum";hT(i,g,t),zr.position.copy(i),zr.position.z+=.44,zr.position.y+=x?.36:.14,zr.color.set(f?12186623:x?16742439:16760949),e_.copy(i),i_=x?g*.91:g,Or=1,Yh=d.gain,r_=x?2.54:5.1;let m=r?(s?[91,153,207,260]:[74,132,185,227])[Li]:x?[71,106,143,176][Li]:[31,54,74,93][Li];for(let p=0;p<m;p++){let v=Bc[oT++%Bc.length],y=p<m*d.dust,_=!y&&p%10<d.sparks;v.kind=y?0:_?1:2,v.p.copy(i).addScaledVector(Fn,.032+Math.random()*.04);let A=Math.random(),T=Math.random()*Math.PI*2,w=.28+A*.64,b=(p%5<2?-1:1)*(.35+Math.random()*.87)*c,M=(.38+Math.random()*.87)*(y?2.68:u?8.25:s?5.95:5.3);v.v.copy(Fn).multiplyScalar(.31+Math.random()*.78),v.v.addScaledVector(Bs,Math.cos(T)*w+b).addScaledVector(Qx,Math.sin(T)*w),v.v.multiplyScalar(M),!y&&Fn.y<.68&&(v.v.y+=1.6),x&&y&&(v.v.y+=2.52),v.hot=x,v.glass=f,v.wood=t==="wood",v.grain=s,v.ground=r,v.base=i.y,v.bounce=r&&Fn.y>.65&&!y&&!_,v.t=v.life=y?(x?.76:.29)+Math.random()*(x?.44:.39):(f?.14:.32)+Math.random()*(f?.32:.57),v.sz=g,v.rnd=Math.random(),y?v.c.copy(zp).multiplyScalar(.69+Math.random()*.51):v.c.set(_?f?l[p%3]:[16746273,16761672,16769932][p%3]:l[p%3]),_&&v.c.multiplyScalar(3.15)}}function Wp(i,t,e,n,r){let s=Wn[i];if(!s||!s.visible)return;let o=s.userData.type,a={object:s,cell:t,face:{normal:Et().fromArray(e),a:0}};a_(n,o,a,r),Bp(a,n)&&Ui(),yn(o,n)}function c_(i,t){Or=Math.max(0,Or-i*r_),Vx(i,(e,n,r,s,o)=>{if(n==="runner"){Or=0,t(null,n,r,s,o);return}n&&a_(r,n,s,o),Bp(s,r)&&Ui(),e&&(e.off=2.23),t(e,n,r,s,o)},(e,n)=>yn("whiz",e,n)),zr.intensity=Yh*Or**2*(Yh>5?5.5:1.65),jx(i),fT(i),Vs.count=Fc.count=di.count=0;for(let e of Bc){if(!e.t)continue;e.t=Math.max(0,e.t-i);let n=e.t/e.life,r=e.sz,s=e.kind===0?di:e.kind===1?Vs:Fc;if(e.p.addScaledVector(e.v,i),Pi.position.copy(e.p),ia.copy(e.c),s===di){Pi.quaternion.copy(ee.quaternion),Pi.rotateZ(e.rnd*6.28+n*.32);let o=r*(.13+(.57+e.rnd*.57)*Math.sqrt(1-n));if(di.geometry.attributes.opacityFX.setX(s.count,Math.min(1,n*1.85)*(.34+.54*e.rnd)),Pi.scale.set(o*1.32,o*(.7+e.rnd*.42),1),e.v.multiplyScalar(Math.exp(-4.7*i)),e.v.x+=r*i*1.47,ia.multiplyScalar(.64+n*.21),e.hot){let a=Math.max(0,1-(1-n)*(3.25+e.rnd*3.61));ia.setRGB(.048+a*6.2,.032+a*a*1.62,.022+.151*a*a*a)}}else if(e.v.y-=(e.ground?20:r*12)*i,e.bounce&&e.p.y<e.base&&e.v.y<0&&(e.p.y=e.base+.024,e.v.y*=-.31,e.v.x*=.58,e.v.z*=.58,e.t=Math.min(e.t,.21),e.bounce=!1),s===Vs){Pi.quaternion.setFromUnitVectors(sT,aT.copy(e.v).normalize());let o=(.014+e.rnd*.018)*r*n;Pi.scale.set(o,(e.glass?.117:e.hot?.315:.425)*r*(n+.1)*(.42+.86*e.rnd),o),ia.multiplyScalar(n)}else{Pi.rotation.set(e.rnd*7,n*12,e.rnd+n*8);let o=(e.grain?.014+.049*e.rnd**2:e.ground?.029+.089*e.rnd**1.6:.026+.07*e.rnd)*r*Math.sqrt(n);Pi.scale.set(e.wood?o*2.68:o,o*(.54+.37*e.rnd),e.glass?o*.12:o*(e.ground?.61:.33))}Pi.updateMatrix(),s.setColorAt(s.count,ia),s.setMatrixAt(s.count++,Pi.matrix)}di.count&&(di.geometry.attributes.opacityFX.needsUpdate=!0);for(let e of[Vs,Fc,di])e.visible=!!e.count,e.count&&(e.instanceColor.needsUpdate=!0,e.instanceMatrix.needsUpdate=!0)}var Ce,Di,Os,Wh;function l_(i,t,e=!1){if(!Ce)try{Ce=new(window.AudioContext||window.webkitAudioContext),Di=Ce.createGain(),Hx(Ce,Di);let n=Ce.sampleRate*3;Wh=Ce.createBuffer(1,n,Ce.sampleRate);let r=Wh.getChannelData(0);for(let l=0;l<n;l++)r[l]=Math.random()*2-1;let s=Ce.createBufferSource();s.buffer=Wh,s.loop=!0,Os=Ce.createBiquadFilter(),Os.type="lowpass",Os.frequency.value=570;let o=Ce.createOscillator(),a=Ce.createGain();a.gain.value=210,o.frequency.value=.19,o.connect(a),a.connect(Os.frequency),o.start();let c=Ce.createGain();c.gain.value=.18,s.connect(Os),Os.connect(c),c.connect(Di),s.start()}catch{return}Di&&(i&&Ce.state==="suspended"&&Ce.resume().catch(()=>{}),Di.gain.setTargetAtTime(i?t/100:0,Ce.currentTime,.028),Os.frequency.setTargetAtTime(e?1640:495,Ce.currentTime,.1))}function yn(i,t,e){if(Di&&Xx(Ce,Di,i,t,e)||!Di)return;let n={fire:[3740,97,.76,.59],ok:[1640,285,.54,.29],metal:[3150,560,.46,.29],drum:[2600,68,.88,1.21],wall:[1750,155,.63,.4],rock:[2420,190,.58,.47],sand:[915,218,.42,.54],wood:[3860,362,.66,.31],glass:[8800,2140,.38,.58]}[i];if(n){let[s,o,a,c]=n,l=Ce.currentTime,u=Ce.createBiquadFilter(),f=Ce.createBufferSource(),h=Ce.createGain();f.buffer=Wh,u.type="lowpass",u.frequency.setValueAtTime(s,l),u.frequency.exponentialRampToValueAtTime(o,l+c*.81),h.gain.setValueAtTime(.001,l),h.gain.exponentialRampToValueAtTime(a,l+.012),h.gain.exponentialRampToValueAtTime(.001,l+c),f.connect(u),u.connect(h),h.connect(Di),f.start(l),f.stop(l+c+.01),f.onended=()=>{f.disconnect(),u.disconnect(),h.disconnect()}}({drum:[[116,33,.86,.7],[73,31,1.12,.56],[860,71,.39,.19],[288,42,.72,.22]],wood:[[427,131,.19,.38],[238,83,.23,.4],[337,98,.16,.29],[172,63,.25,.21]],rock:[[241,84,.31,.38],[733,187,.11,.15],[435,158,.12,.12]],fire:[[141,43,.42,.61],[247,64,.17,.19],[94,47,.52,.24]],metal:[[1190,876,.21,.13]],wall:[[159,73,.15,.19]],sand:[[84,49,.18,.14]],glass:[[2067,1729,.26,.12],[2754,2667,.33,.08],[3927,3134,.24,.091],[3157,2166,.32,.064],[1528,1344,.39,.061]],ok:[[153,41,.47,.47],[1229,1143,.32,.19],[799,737,.27,.14]],start:[[349,392,.12,.17],[523,587,.21,.2]],end:[[588,519,.23,.2],[441,352,.43,.24]],click:[[780,582,.078,.1]]}[i]||[]).forEach(([s,o,a,c],l)=>{let u=Ce.currentTime+l*.059,f=Ce.createOscillator(),h=Ce.createGain();f.type=i==="fire"?"triangle":"sine",f.frequency.setValueAtTime(s,u),f.frequency.exponentialRampToValueAtTime(o,u+a),h.gain.setValueAtTime(1e-4,u),h.gain.linearRampToValueAtTime(c,u+.009),h.gain.exponentialRampToValueAtTime(1e-4,u+a),f.connect(h),h.connect(Di),f.start(u),f.stop(u+a+.01),f.onended=()=>{f.disconnect(),h.disconnect()}})}function Xp(){let i=new bi,t=new bi;i.add(t),_e.add(i);let e=new wn({vertexColors:!0,roughness:.86}),n=2827552,r=5584417,s=3680292,o=3556179,a=5793141,c=10775346,l=15776359,u=14829591,f=15054715,h=(w,S,b,M,R)=>{let D=[];function U(K,rt,dt,wt,ct,V=0,Y=0,ut=0){K.rotateX(V),K.rotateY(Y),K.rotateZ(ut),K.translate(dt,wt,ct);let it=K.getAttribute("position").count,bt=new Float32Array(3*it),Ut=new Dt(rt);for(let _t=0;_t<it;_t++)Ut.toArray(bt,3*_t);K.setAttribute("color",new xe(bt,3)),D.push(K.index?K.toNonIndexed():K)}R((K,rt,dt,wt,...ct)=>U(new Sn(rt,dt,wt),K,...ct),(K,rt,dt,wt,ct,...V)=>U(new mn(rt,dt,wt,10).scale(1,1,ct),K,...V),(K,rt,dt,wt,...ct)=>U(new ui(1,10,7).scale(rt,dt,wt),K,...ct));let Z=Ss(D);Z.computeVertexNormals();let H=new te(Z,e);return w.add(H),H.position.set(S,b,M),H},d=h(t,0,0,0,(w,S,b)=>{S(o,.296,.245,.602,.7,0,.287,0),S(o,.245,.317,.274,.68,0,-.055,0),S(n,.257,.268,.102,.8,0,.094,0),b(a,.324,.165,.192,0,.517,0);for(let M of[-1,1])w(r,.12,.155,.172,.255*M,.075,-.014),w(n,.068,.63,.09,M*.177,.352,-.143),w(r,.091,.21,.137,M*.269,.334,.265);w(r,.46,.49,.216,0,.375,.256),w(c,.431,.39,.21,0,.374,.303),w(12550984,.443,.137,.246,0,.473,.305,.064),w(n,.293,.135,.033,0,.272,.422),w(c,.281,.082,.033,0,.302,.44),S(f,.088,.088,.513,1,0,.639,.281,0,0,1.571);for(let M of[-1,1])w(r,.036,.282,.032,.141*M,.422,.437),w(l,.059,.051,.03,.141*M,.361,.454),S(r,.094,.094,.047,1,.141*M,.639,.281,0,0,1.571);S(u,.199,.241,.182,1,0,.718,-.045,-.145,0,-.1),S(11282956,.23,.217,.055,.958,0,.651,-.05,-.156,0,.091)}),g=h(d,0,.693,-.032,(w,S,b)=>{b(3153432,.171,.219,.171,0,.862,-.034),b(12268561,.191,.162,.197,0,.951,-.041),S(u,.202,.19,.105,.994,0,.948,-.044,-.053,0,.12),w(n,.334,.077,.069,0,.852,-.165);for(let M of[-1,1])w(11831368,.114,.062,.056,M*.075,.857,-.2)});g.geometry.translate(0,-.693,.032);let x=h(d,-.14,.72,.14,(w,S)=>{S(u,.082,.057,.49,.26,0,-.235,0),w(16753477,.122,.039,.033,0,-.42,0)}),m=[-1,1].map(w=>{let S=h(d,w*.33,.53,0,(U,N,z)=>{z(a,.115,.122,.113,0,0,0),N(o,.116,.093,.324,.92,0,-.155,0),N(13585701,.113,.109,.067,.978,0,-.121,0)}),b=h(S,0,-.305,0,(U,N,z)=>{N(a,.099,.073,.269,1,0,-.121,0),N(r,.092,.083,.107,1,0,-.231,0),z(s,.08,.101,.079,0,-.323,0)}),M=h(t,w*.135,0,0,(U,N)=>{N(4998206,.143,.119,.434,.95,0,-.213,0),U(7430219,.095,.137,.195,w*.099,-.218,0)}),R=h(M,0,-.407,0,(U,N,z)=>{z(4602674,.12,.123,.126,0,0,-.011),N(6575429,.11,.091,.358,1,0,-.162,0),N(s,.111,.103,.245,1,0,-.288,0),N(r,.114,.115,.049,1,0,-.193,0)}),D=h(R,0,-.374,0,(U,N,z)=>{z(s,.103,.083,.181,0,-.026,-.065),U(n,.196,.058,.319,0,-.082,-.069)});return{upper:S,elbow:b,leg:M,knee:R,foot:D,i:w}}),p=new te(new Fe(1.85,1.23).rotateX(-Math.PI/2),new Vn({map:Ds,transparent:!0,color:1247489,opacity:.81,depthWrite:!1}));i.add(p),p.position.y=.102;let v=0,y=[];function _(w,S,b,M,R,D,U=0){y.push({part:w,bone:S,side:U,offset:new I(b,M,R),now:new I,last:new I,r:D})}_("head",g,0,.195,-.014,.203),_("head",g,0,.275,-.006,.173);for(let w of[-1,1])_("body",d,w*.112,.478,0,.179),_("body",d,w*.096,.262,0,.163),_("body",d,w*.101,.044,0,.161);for(let{upper:w,elbow:S,leg:b,knee:M,foot:R,i:D}of m){for(let U=0;U<3;U++)_("arm",w,0,-U*.121,0,.113,D),_("arm",S,0,-U*.15,0,.104,D),_("leg",b,0,-.087-U*.133,0,.135,D),_("leg",M,0,-U*.14,0,.109,D);_("leg",R,0,-.02,-.095,.113,D)}function A(w=!1){i.updateMatrixWorld(!0);for(let S of y)S.last.copy(S.now),S.now.copy(S.offset).applyMatrix4(S.bone.matrixWorld),w&&S.last.copy(S.now)}function T(){v=0,t.position.set(0,0,0),t.rotation.set(0,Math.PI,0),g.rotation.set(0,0,0),p.position.set(0,.102,0),p.scale.set(1,1,1),e.emissive.set(0)}return{root:i,body:t,coat:d,pairs:m,head:g,shade:p,scarf:x,cloth:e,zones:y,sample:A,reset:T,pose(w,S,b,M,R,D=null){v+=w*S*2.66;let U=Math.min(1,S*.23),N=Math.sin(v);t.position.y=.904+U*(.009-.041*Math.cos(v*2))+.006*Math.sin(4*R),S>.04&&(t.rotation.y+=Math.atan2(Math.sin(b-t.rotation.y),Math.cos(b-t.rotation.y))*(1-Math.exp(-w*14))),d.rotation.set(-.07-.26*U-M*.43,N*U*.121,.042*U*N+M*.081),x.rotation.set(-1.53-U*.61+.18*Math.sin(15*R),.2,-.55+.14*Math.sin(17*R));for(let{upper:z,elbow:F,leg:Z,knee:H,foot:K,i:rt}of m){let dt=D?.limp>0&&D.leg===rt,wt=D?.weak>0&&D.arm===rt,ct=N*rt;z.rotation.set((-.39-.77*ct)*U,0,rt*.18),F.rotation.x=.26+U*(.92+.16*ct),Z.rotation.x=U*(.23+.748*ct),H.rotation.x=-.037-U*(.19+Math.max(0,Math.cos(v)*rt)*1.08),dt&&(Z.rotation.x*=.54,H.rotation.x-=.28,t.position.y-=.052*Math.max(0,-ct)),wt&&(z.rotation.x*=.35,F.rotation.x=1.44),K.rotation.x=-(Z.rotation.x+H.rotation.x)*.52}e.emissive.setRGB(M*.38,M*.16,M*.04)}}}var Hc=(i,t,e)=>Math.max(t,Math.min(e,i)),Wc=new Set,Ni={x:0,y:0},ni,Gs,zc,ra=[],Vc=0,Xs=0,d_=1,Hs=0,Vr=0,qp=!1,Ws=0,$h=0,Gr=0,Hr=0,pi=0,mi=0,Gc=null,Yp=5,kr=Et(),kc=Et(),Jh=(i,t)=>Number(Wc.has(i)||Wc.has(t)),Vt={pos:Et(),previous:Et(),active:!1,runner:!1,hp:100,hits:0,limp:0,weak:0,stun:0,grace:0,age:0,done:"",status:"",warn:0},lt=Vt;function Kh(){Wc.clear(),Ni.x=Ni.y=0}function p_(i){Wc.add(i)}function Zp(){!lt.runner||!lt.active||Hr>0||(Gr=.41,Hr=lt.weak>0?3.6:2.35)}window.addEventListener("keyup",i=>Wc.delete(i.code));window.addEventListener("blur",Kh);function m_(){let i=document.getElementById("stick"),t=i.firstElementChild;function e(n){let r=i.getBoundingClientRect(),s=n.clientX-r.x-r.width/2,o=n.clientY-r.y-r.height/2,a=1/Math.max(Math.hypot(s,o),r.width*.31);Ni.x=s*a,Ni.y=o*a,t.style.transform="translate("+Ni.x*29+"px,"+Ni.y*29+"px)"}i.onpointerdown=n=>{i.setPointerCapture(n.pointerId),e(n)},i.onpointermove=n=>{i.hasPointerCapture(n.pointerId)&&e(n)},i.onlostpointercapture=()=>{Ni.x=Ni.y=0,t.style.transform=""},document.getElementById("dash").onpointerdown=n=>{n.preventDefault(),Zp()}}var g_=(i,t)=>be(i,t)+.041;function Jp(i,t){lt.pos.set(i,g_(i,t),t)}function gT(){ra=[];for(let[i,t,e]of[...Ir].reverse()){let n=(Math.random()<.74?-1:1)*Math.sign(i),r=Hc(i+n*(e/2+1.05),-_c,_c);ra.push([r,t-3,0],[r,t+1.46,0],[i+n*.44,t+2.7,.25+Math.random()*.86])}ra.push([Math.random()*2-1,-31,0],[0,xc+1,0])}function x_(i,t){if(!ni){ni=Xp(),Gs=Xp(),Gs.root.position.set(0,4.54,-23.91),Gs.pose(1,.2,0,0,0);let e=new te(new mn(.046,.046,1.62,10).rotateX(1.57),new wn({color:2170139}));e.position.set(.115,1.28,-.62),Gs.root.add(e),zc=new Ji(new wi({map:Ds,color:16746529,blending:hi,depthWrite:!1})),zc.position.set(.115,1.28,-1.46),Gs.root.add(zc)}Gs.root.visible=i&&t,zc.scale.setScalar(.4),ni.root.visible=i,Object.assign(lt,{active:i,runner:t,age:0,hp:100,hits:0,limp:0,weak:0,stun:0,grace:0,done:"",status:"",warn:0}),Gc=null,Yp=5,lt.status="",lt.zones=ni.zones,ni.reset(),Fx(lt),Jp(0,Ri),lt.previous.copy(lt.pos),Vc=Xs=Ws=$h=Gr=Hr=pi=mi=Vr=0,qp=!1,Hs=1.65,ni.root.position.copy(lt.pos),ni.pose(.5,.1,Math.PI,0,0),ni.sample(!0),gT(),Kh(),ee.position.set(0,i?6.18:7.89,i?-24.15:-10.1)}function __(){lt.runner||(Xs=.74,d_=Math.random()<.5?-1:1)}function jh(i,t,e){if(!i||lt.done)return;let{part:n,side:r}=i,s={head:100,body:56,arm:24,leg:32}[n];lt.hp=Math.max(0,lt.hp-s),lt.hits++,lt.grace=.59,Ws=.25,Xs=.81,Vc=0,n==="leg"&&(lt.limp=4.8,lt.leg=r,Gr=0),n==="arm"&&(lt.weak=5.2,lt.arm=r,Hr=Math.max(Hr,1.4)),n==="body"&&(lt.stun=.47,Gr=0),yn("sand",lt.pos),lt.hp||(v_("caught"),lt.status="\u0110\xE3 b\u1ECB ch\u1EB7n",Gc=B0(ni,t,e,pi,mi))}var u_=Et(),h_=Et(),f_=new kn;function y_(i){if(!Gc||(Gc.step(i),!lt.runner))return;let t=Gc.hip,e=1-Math.exp(-6*i);u_.set(t.x,t.y+.32,t.z),h_.set(t.x-.9,t.y+2.13,Math.min(lt.pos.z-1.86,t.z-2.7)),ee.position.lerp(h_,e),f_.copy(ee.quaternion),ee.lookAt(u_),ee.quaternion.slerp(f_,1-e),ee.updateMatrixWorld(),Ui()}function v_(i){lt.done=i,lt.active=!1,lt.warn=0}function M_(i,t,e){let n=lt.pos,r=lt.stun>0?.24:lt.limp>0?.66:1;i*=r,t*=r;let s=Hc(n.x+i*e,-_c,_c),o=Hc(n.z+t*e,Ri,xc);Math.abs(s)>1.54&&o>-24.56&&(o=-24.56);for(let a of Ir){let[c,l,u]=a;Math.abs(n.z-l)<.599&&zo(a,s,.29)&&(s=n.x),Math.abs(o-l)<.6&&zo(a,s,.29)&&(o=l+Math.sign(n.z-l)*.6)}Jp(s,o),pi=(n.x-lt.previous.x)/e,mi=(n.z-lt.previous.z)/e}function xT(i){if(lt.age<.58||Vc>0){Vc-=i,pi=mi=0;return}let[t,e,n]=ra[0],r=t-lt.pos.x,s=e-lt.pos.z,o=Math.hypot(r,s);if(o<.23&&ra.length>1){ra.shift(),Vc=n,pi=mi=0;return}let a=(Xs>0?7.45:5.85)+.52*Math.sin(lt.age*2),c=0;Math.abs(s)>4.3&&Ir.every(([,u])=>Math.abs(lt.pos.z-u)>2.6)&&(c=1.65*Math.sin(lt.age*3.3)+(Xs>0?d_*4.2:0));let l=Math.min(a/Math.max(o,.001),1/i);M_(l*r+c,l*s,i)}function _T(i){Hs-=i;let t=lt.pos;kc.copy(t),kc.y+=1.15;let e=t.z<-26&&Ip(kc);if(e?Hs<=0&&(Vr+=i):Vr=0,lt.warn=Hc(Vr/1.16,0,1),Vr>=.88&&Vr-i<.88){kr.copy(kc);let n=.5*(Math.sqrt(42025+1624*(-24.95-t.z))-205)/406;kr.x+=pi*(n+.265)+(Math.random()-.5)*.46,kr.z=Math.min(-25.6,kr.z+mi*(n+.265)),kr.y+=g_(kr.x,kr.z)-t.y}Vr>=1.16&&(Dc(kr)&&(yn("far",Gs.root.position,Math.max(1,-t.z-24)),Hs=2.12+Math.random()*.52,--Yp===0&&(Hs+=2.65,Yp=5)),Vr=0,lt.warn=0),zc.scale.setScalar(.41+lt.warn**2*2.25+(Hs>2.25?2.5:0)),lt.status=e?lt.warn>.75?"N\xE9 ngay":lt.warn>0?"\u0110ang b\u1ECB ng\u1EAFm":Hs>1.95?"V\u1EEBa khai h\u1ECFa":"\u0110ang b\u1ECB theo d\xF5i":"\u0110\xE3 khu\u1EA5t t\u1EA7m nh\xECn"}function yT(i){let t=Ni.x+Jh("KeyD","ArrowRight")-Jh("KeyA","ArrowLeft"),e=Ni.y+Jh("KeyS","ArrowDown")-Jh("KeyW","ArrowUp"),n=Math.hypot(t,e);n>.09&&(qp=!0);let r=(Gr>0?14:6.45)/Math.max(1,n);if(M_(-t*r,-(Gr>0&&n<.09?-1:e)*r,i),lt.online){lt.status=Ip(kc.copy(lt.pos).addScalar(0).setY(lt.pos.y+1.15))?"\u0110ang l\u1ED9 di\u1EC7n":"\u0110\xE3 khu\u1EA5t t\u1EA7m nh\xECn";return}qp||lt.age>3?_T(i):lt.status="V\xE0o nh\xE0 A-3"}function $p(i,t=!0){let e=lt.pos,n=0;for(let o of Ir){let[a,c,l]=o;zo(o,e.x-.33)&&Math.abs(e.x-.33-a)<l/2+.86&&c<e.z&&e.z-c<3.1&&(n=Math.max(n,1.83*(1-Hc((e.z-c-1.9)/1.2,0,1))))}$h=i?Math.max(n,$h-6*i):n;let r=t?Math.sin(Ws*52)*Ws*.24:0,s=ee.aspect<.75?.416:.67;ee.position.set(e.x-s,e.y+1.866+$h+r,e.z-2.09),ee.lookAt(e.x-s+.16,e.y+1.13,e.z+5.28),ee.updateMatrixWorld(),Ui()}function b_(i,t){if(!(!lt.active||i<=0)){if(lt.limp=Math.max(0,lt.limp-i),lt.weak=Math.max(0,lt.weak-i),lt.stun=Math.max(0,lt.stun-i),lt.age+=i,lt.previous.copy(lt.pos),Xs=Math.max(0,Xs-i),lt.grace=Math.max(0,lt.grace-i),Ws=Math.max(0,Ws-i),Gr=Math.max(0,Gr-i),Hr=Math.max(0,Hr-i),lt.runner)yT(i);else if(lt.online){let e=1-Math.exp(-30*i);Jp(lt.pos.x+(lt.remote[0]-lt.pos.x)*e,lt.pos.z+(lt.remote[2]-lt.pos.z)*e),pi=(lt.pos.x-lt.previous.x)/i,mi=(lt.pos.z-lt.previous.z)/i,Math.hypot(pi,mi)<.12&&(pi=mi=0)}else xT(i);ni.root.position.copy(lt.pos),ni.pose(i,Math.hypot(pi,mi),Math.atan2(-pi,-mi),Ws/.28,lt.age,lt),ni.sample(),lt.runner&&$p(i,t),!lt.online&&lt.pos.z>=xc&&v_("escaped")}}function Kp(){return Math.ceil(Math.hypot(xc-Vt.pos.z,Math.max(0,Math.abs(Vt.pos.x)-1.54)))}function S_(){return Hr}var he=i=>document.getElementById(i),Wr,A_,sa,ke,tf,E_,C_=0,jp=0,Qh,w_=0,gi=()=>!!ke,Xc=()=>ke&&(!ke.connected||Wr?.readyState!==1),Fi=i=>{Wr?.readyState===1&&Wr.send(JSON.stringify({...i,round:ke?.round}))};function Xr(i){he("notice").textContent=i}function Qp(){if(!ke)return;let i=ke.id;he("network").textContent=Xc()?"\u0110ang ch\u1EDD k\u1EBFt n\u1ED1i l\u1EA1i\u2026":ke.score[i]+" \u2013 "+ke.score[1-i]+"   \xB7   "+C_+" ms"}function qc(){Fi({op:"leave"}),clearTimeout(E_),clearInterval(Qh);let i=Wr;Wr=ke=null,i?.close(),he("network").hidden=!0,he("connect").hidden=!1,he("lobby").hidden=!0,he("restart").textContent="Ch\u01A1i l\u1EA1i",he("back").textContent="V\u1EC1 m\xE0n h\xECnh ch\xEDnh",he("join").disabled=he("create").disabled=!1,Vt.online=!1}function R_(i){qc(),tf.home(),tf.room(),Xr(i)}function MT(i){if(i.op==="error")return R_(i.message);if(i.op==="pong"){C_=Math.round(performance.now()-i.time),Qp();return}if(i.op==="state"){let t=ke;ke=i,Qp();let e=i.id,n=i.run===e;he("connect").hidden=!0,he("lobby").hidden=!1,he("digits").textContent=sa,he("players").textContent="B\u1EA1n \xB7 "+(n?"K\u1EBB ngo\u1EA1i lai":"X\u1EA1 th\u1EE7")+(i.ready[e]?" \xB7 S\u1EB5n s\xE0ng":"")+`
`+(i.connected?"\u0110\u1ED1i th\u1EE7 \xB7 "+(n?"X\u1EA1 th\u1EE7":"K\u1EBB ngo\u1EA1i lai")+(i.ready[1-e]?" \xB7 S\u1EB5n s\xE0ng":" \xB7 \u0110ang ch\u1EDD"):"\u0110ang ch\u1EDD ng\u01B0\u1EDDi th\u1EE9 hai\u2026"),he("chooseRun").classList.toggle("on",n),he("chooseShot").classList.toggle("on",!n),he("readyBtn").textContent=i.ready[e]?"H\u1EE7y s\u1EB5n s\xE0ng":"S\u1EB5n s\xE0ng",Xr(i.connected?"\u0110\xE3 k\u1EBFt n\u1ED1i":"G\u1EEDi m\xE3 ph\xF2ng cho b\u1EA1n ch\u01A1i."),i.phase==="play"&&i.round!==t?.round&&(Vt.online=!0,Vt.remote=i.pos,jp=0,tf.play(n),he("network").hidden=!1,he("back").textContent="R\u1EDDi ph\xF2ng"),i.phase==="play"&&(Vt.hp=i.hp,Vt.age=i.elapsed),i.phase==="result"&&(Vt.age=i.finished,Vt.done=i.winner===i.run?"escaped":"caught",Vt.active=!1,he("restart").textContent=i.ready[e]?"\u0110ang ch\u1EDD \u0111\u1ED1i th\u1EE7\u2026":"Ch\u01A1i l\u1EA1i \xB7 \u0110\u1ED5i vai");return}if(ke){if(i.op==="restore"){i.pos&&(Vt.remote=i.pos,Vt.runner&&Vt.pos.fromArray(i.pos));for(let t of i.events)Wp(t.index,t.cell,t.n,Et().fromArray(t.p),Et().fromArray(t.d));return}if(i.round===ke.round&&(i.op==="pos"&&!Vt.runner&&(Vt.remote=i.p),!!Vt.runner&&(i.op==="fire"&&(zx(i.start,i.dir),yn("far",Et().fromArray(i.start),Math.abs(Vt.pos.z+24))),i.op==="hit"))){kx();let t=Et().fromArray(i.p),e=Et().fromArray(i.d);i.part?jh(i,t,e):Wp(i.index,i.cell,i.n,t,e)}}}function I_(i=!1){let t=Wr=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/room/"+sa+"?key="+A_+(i?"&create=1":""));t.onmessage=e=>{t===Wr&&(w_=0,MT(JSON.parse(e.data)))},t.onopen=()=>{clearInterval(Qh),Qh=setInterval(()=>Fi({op:"ping",time:performance.now()}),4e3),Fi({op:"ping",time:performance.now()})},t.onclose=()=>{if(t===Wr){if(clearInterval(Qh),!ke||++w_>8)return R_("Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i. H\xE3y ki\u1EC3m tra m\u1EA1ng v\xE0 th\u1EED l\u1EA1i.");ke.connected=!1,Qp(),Xr("\u0110ang k\u1EBFt n\u1ED1i l\u1EA1i\u2026"),E_=setTimeout(()=>I_(),1250)}}}function T_(i){if(sa=i?String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5):he("code").value.trim(),!/^\d{6}$/.test(sa))return Xr("Nh\u1EADp \u0111\u1EE7 6 ch\u1EEF s\u1ED1.");A_=Array.from(crypto.getRandomValues(new Uint8Array(16)),t=>t.toString(16).padStart(2,"0")).join(""),he("join").disabled=he("create").disabled=!0,Xr("\u0110ang k\u1EBFt n\u1ED1i\u2026"),I_(i)}function P_(i){tf=i,he("online").onclick=()=>{Xr(""),i.room()},he("create").onclick=()=>T_(!0),he("join").onclick=()=>T_(!1),he("chooseRun").onclick=()=>Fi({op:"role",run:!0}),he("chooseShot").onclick=()=>Fi({op:"role",run:!1}),he("readyBtn").onclick=tm,he("leave").onclick=()=>{qc(),i.home()},he("copy").onclick=async()=>{try{await navigator.clipboard.writeText(sa),Xr("\u0110\xE3 sao ch\xE9p m\xE3 ph\xF2ng")}catch{Xr("M\xE3 ph\xF2ng "+sa)}}}function tm(){Fi({op:"ready"})}function D_(i){Vt.runner&&i-jp>.046&&(jp=i,Fi({op:"pos",p:Vt.pos.toArray()}))}function L_(){let[i,t]=Ox();Fi({op:"fire",start:i,dir:t})}function U_(i,t,e,n){if(!e||Vt.runner)return;let r={op:"hit",p:t.toArray(),d:n.toArray()};Fi(i==="runner"?{...r,part:e.part,side:e.side}:{...r,index:Wn.indexOf(e.object),cell:e.cell,n:e.face.normal.toArray(),persist:!!e.object.userData.fragile})}function N_(){return ke?" \xB7 "+ke.score[ke.id]+" \u2013 "+ke.score[1-ke.id]:""}function F_(){return ke?.phase==="result"}var ft=i=>document.getElementById(i),Yr=i=>[...document.querySelectorAll(i)],em=(i,t,e)=>Math.min(e,Math.max(t,i)),ST={run:"M15 5a2 2 0 1 1 .01 0M3 10l5-3 5 2 2 4 6-1M12 9l-3 6 6 2 1 5M9 15l-3 4H1",eye:"M2 12Q12 -3 22 12Q12 27 2 12Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",bolt:"M14 2 4 14h7l-1 8 10-12h-7z",gear:"M10 3l.5-1h3L14 3l.6 2.1 2.3 1.3 2.3-.5 1.9 3.3-1.6 1.7v2.3l1.6 1.7-1.9 3.3-2.3-.5-2.3 1.3-.6 2.1-.5 1h-3l-.5-1-.6-2.1-2.3-1.3-2.3.5-1.9-3.3 1.6-1.7v-2.3L2.9 9.2l1.9-3.3 2.3.5 2.3-1.3z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",expand:"M8 3H3v5M16 3h5v5M3 16v5h5m8 0h5v-5",shrink:"M3 8h5V3m8 0v5h5M8 21v-5H3m13 5v-5h5",sound:"M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8 M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5",play:"M6 4Q6 2 8 3L21 11Q22.5 12 21 13L8 21Q6 22 6 20Z",cup:"M6 3h12v6a6 6 0 0 1-12 0z M6 5H2q0 7 5 7M18 5h4q0 7-5 7m-5 3v4m-4 2h8m-6 0 2-2 2 2",book:"M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",arrows:"M5 6l6 6-6 6m8-12 6 6-6 6",left:"m15 5-7 7 7 7",right:"m9 5 7 7-7 7",close:"M5 5l14 14M5 19 19 5",pause:"M6 4h4v16H6zM14 4h4v16h-4z",plus:"M5 12h14M12 5v14",minus:"M5 12h14",replay:"M3 4v6h6M4 9a9 9 0 1 1 0 7",home:"M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9",moon:"M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z",noon:"M12 7a5 5 0 1 0 .01 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",sunset:"M1 17h22M5 21h14M6 17a6 6 0 0 1 12 0M2 10l2 1m16 0 2-1M12 2v6m-3-3 3 3 3-3",dawn:"M1 17h22M5 21h14M6 17a6 6 0 0 1 12 0M2 10l2 1m16 0 2-1M12 2v6M9 5l3-3 3 3"},rf=i=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="'+(["play","pause"].includes(i)?"currentColor":"none")+'"><path d="'+ST[i]+'"/></svg>';for(let i of Yr("[data-icon]"))i.innerHTML=rf(i.dataset.icon);for(let i=1;i<6;i++)ft("iris").insertAdjacentHTML("afterend",'<use href="#iris" transform="rotate('+i*60+' 20 20)"/>');var im=matchMedia("(pointer:coarse)").matches,Te=!1,B_=0,Nt={calm:!1,sense:100,quality:1,shake:!0,blur:!0,volume:60,audio:!0,hours:2,best:0};try{Object.assign(Nt,JSON.parse(localStorage.getItem("optics-1978")))}catch{}Object.defineProperties(Nt,{storm:{value:!0,enumerable:!0,writable:!1,configurable:!1},kick:{value:150,enumerable:!0,writable:!1,configurable:!1}});function k_(){try{localStorage.setItem("optics-1978",JSON.stringify(Nt))}catch{}}var rm="load",Pe="",sf="",sm=!1,lf=!1,Zc=1,Jc=0,_i=1,$c=0,Kc=-.047,om=0,xi=0,or=0,of=0,nm=0,We=()=>rm==="play";function aa(){l_(Nt.audio&&!document.hidden,Nt.volume,Nt.storm)}function V_(){for(let i of["blur","shake","audio","calm"])ft(i).classList.toggle("on",Nt[i]),ft(i).setAttribute("aria-pressed",Nt[i]);for(let i of["hours","quality"])Yr("#"+i+" button").forEach((t,e)=>{t.classList.toggle("on",e===Nt[i]),t.setAttribute("aria-pressed",e===Nt[i])});for(let i of Yr(".sound"))i.innerHTML=rf(Nt.audio&&Nt.volume?"sound":"mute"),i.setAttribute("aria-label",Nt.audio?"T\u1EAFt \xE2m thanh":"B\u1EADt \xE2m thanh");ft("audition").disabled=!Nt.audio||!Nt.volume,ft("strength").textContent=Nt.kick+"% \xB7 C\u1ED1 \u0111\u1ECBnh",ft("sens").textContent=Nt.sense+"%",ft("sense").value=Nt.sense,ft("volume").value=Nt.volume,ft("vol").textContent=Nt.volume+"%",ft("sun").innerHTML=rf(["dawn","noon","sunset","moon"][Nt.hours]),ft("day").textContent=hh[Nt.hours][0],k_()}function Zr(i,t){Nt[i]=t,qs=!0,i==="hours"&&(Kd(Nt.hours,Nt.storm),Ui()),i==="quality"&&($d(t),Zh(t),jd(_i)),i==="audio"&&t&&!Nt.volume&&(Nt.volume=60),i==="volume"&&(Nt.audio=!!t),V_(),aa()}ft("hours").innerHTML=hh.map(i=>"<button>"+i[0]+"</button>").join("");for(let i of["quality","hours"])Yr("#"+i+" button").forEach((t,e)=>t.onclick=()=>Zr(i,e));for(let i of["blur","shake","audio","calm"])ft(i).onclick=()=>Zr(i,!Nt[i]);var O_=-1e3;ft("audition").onclick=()=>{!Nt.audio||!Nt.volume||performance.now()-O_<610||(O_=performance.now(),aa(),yn("fire"))};ft("sense").oninput=i=>Zr("sense",+i.target.value);ft("volume").oninput=i=>Zr("volume",+i.target.value);ft("prev").onclick=()=>Zr("hours",(Nt.hours+3)%4);ft("next").onclick=()=>Zr("hours",(Nt.hours+1)%4);for(let i of Yr(".sound"))i.onclick=()=>Zr("audio",!Nt.audio);for(let i of Yr(".expand"))document.fullscreenEnabled||(i.hidden=!0),i.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}},document.addEventListener("fullscreenchange",()=>i.innerHTML=rf(document.fullscreenElement?"shrink":"expand"));var am=.56,G_=1.25,H_=2.65,oa=5,qr=oa,qn=0,Ys=!1,af=1;function W_(){if(!We()||Te)return;let i=am-xi,t=xi>0?Math.min(1,xi/.09):0,e=Nt.kick*.01*t/Math.pow(_i,.72),n=1-Math.exp(-135*i),r=n*Math.exp(-6.92*i)*Math.cos(11.7*i),s=Math.exp(-17*i)*Math.sin(112*i),o=af*n*Math.exp(-9.7*i)*Math.sin(26*i);ee.rotation.set(Kc+e*(.096*r+.015*s),$c+e*(.037*o+.007*af*s),e*(.048*o-.019*s),"YXZ"),ee.updateMatrixWorld(),Ui()}function uf(){let i=innerWidth/innerHeight,t=rm==="home",e=t?Math.max(36,Math.min(71,2*Math.atan(.625/i)*180/Math.PI)):Math.max(49,Math.min(72,2*Math.atan(.33/i)*180/Math.PI)),n=ee;n.aspect=i,n.fov=2*Math.atan(Math.tan(e*Math.PI/360)/_i)*180/Math.PI,n.rotation.set(t?i<.81?-.113:-.074:Kc,t?i<.81?-.308:i<1.52?-.139:-.102:$c,0,"YXZ"),We()&&Te?(n.fov=innerWidth<innerHeight?71:58,$p(0,Nt.shake)):We()&&W_(),jd(_i),qs=!0,n.updateProjectionMatrix(),n.updateMatrixWorld(),Ui(),ft("zoom").textContent=_i.toFixed(1).replace(".",",")+"\xD7"}function X_(i){_i=em(Math.round(i*100)/100,1,10),uf()}var Bi=new Map,ef=0,Yc=null,cf=!1,qs=!0,vn=ft("hud"),q_=()=>{let[i,t]=Bi.values();return Math.hypot(i.x-t.x,i.y-t.y)},ar=()=>document.pointerLockElement===vn;function Y_(i){ft("tip").textContent=i,ft("tip").style.opacity=1,of=4.3}function Z_(){if(!(Te||im||!We()||Pe||ar()||cf)){if(!vn.requestPointerLock)return nf();cf=!0;try{vn.requestPointerLock()?.catch(nf)}catch{nf()}}}function nf(){cf=!1,!Te&&We()&&!Pe&&!ar()&&Y_("K\xE9o \u0111\u1EC3 quan s\xE1t \xB7 Tr\xECnh duy\u1EC7t ch\u01B0a cho ph\xE9p kh\xF3a chu\u1ED9t")}document.addEventListener("pointerlockerror",nf);document.addEventListener("pointerlockchange",()=>{cf=!1,vn.classList.toggle("grabbed",ar()),ar()?(!We()||Pe)&&document.exitPointerLock():We()&&!Te&&!Pe&&yi("menu")});function yi(i){if(qs=!0,i&&!Pe&&(Yc=document.activeElement),Pe==="menu"&&i==="options"&&(sf="menu"),i&&ar()&&document.exitPointerLock(),Kh(),Pe=i,Bi.clear(),Jc=performance.now(),ft("overlay").hidden=!i,ft("home").inert=ft("hud").inert=!!i,!i){sf="",Yc&&!Yc.closest("[hidden]")&&Yc.focus({preventScroll:!0}),Yc=null;return}for(let t of["menu","options","result","rules","room"])ft(t).hidden=t!==i;ft("exit").hidden=!["menu","result"].includes(i),ft("restart").hidden=gi()&&i==="menu",ft("restart").classList.toggle("primary",i==="result"),ft("close").hidden=i==="result",ft("title").textContent={room:"Online \xB7 1 vs 1",menu:gi()?"Online \xB7 Tr\u1EADn v\u1EABn ch\u1EA1y":"T\u1EA1m d\u1EEBng",options:"C\xE0i \u0111\u1EB7t",rules:"H\u01B0\u1EDBng d\u1EABn",result:"K\u1EBFt qu\u1EA3"}[i],ft("panel").scrollTop=0,ft(i==="result"?"restart":"close").focus({preventScroll:!0})}function cm(){if(Pe==="room"&&qc(),Pe==="result")return;let i=sf;sf="",yi(i),!Pe&&We()&&(vn.focus({preventScroll:!0}),Z_())}ft("close").onclick=ft("ok").onclick=ft("resume").onclick=cm;ft("overlay").onclick=i=>{i.target===ft("overlay")&&cm()};ft("help").onclick=()=>yi("rules");ft("pause").onclick=()=>yi("menu");for(let i of Yr(".settings"))i.onclick=()=>yi("options");m_();P_({home:()=>Zs(!1,!1),room:()=>yi("room"),play:i=>Zs(!0,i)});function hf(){let i=Vt.stun>0?"Kh\u1EF1ng l\u1EA1i":Vt.limp>0?"Ch\u1EA1y ch\u1EADm":Vt.weak>0?"H\u1ED3i s\u1EE9c ch\u1EADm":"",t=qn>0||Ys;if(ft("ammo").textContent=qr+" / "+oa,ft("reserve").textContent=t?"\u0110ang n\u1EA1p":or>0?"H\u1ED3i s\xFAng":im?"N\u1EA1p":"R \xB7 N\u1EA1p",ft("rounds").style.setProperty("--fill",(t?qn?1-qn/H_:0:Math.min(1,1-or/G_))*100+"%"),ft("emit").disabled=t||or>0||Vt.done!=="",ft("rounds").disabled=t||qr===oa||!!Vt.done,ft("score").textContent=Te?Kp()+" m":Vt.hits+" tr\xFAng",ft("streak").textContent=Te?"Th\u1EC3 l\u1EF1c "+Vt.hp+"%"+(i?" \xB7 "+i:""):"C\xE1ch nh\xE0 "+Kp()+" m",ft("stain").style.opacity=Te?Math.max(0,Vt.grace*3.9-1.38):0,!Te)return;ft("threatText").textContent=Vt.status||"V\xE0o nh\xE0 A-3",ft("threat").classList.toggle("hot",Vt.warn>.58),ft("meter").firstElementChild.style.transform="scaleX("+Vt.warn+")";let e=S_();ft("dash").classList.toggle("wait",e>0),ft("dash").textContent=e>0?e.toFixed(1)+" s":"B\u1EE8T T\u1ED0C"}function lm(){$c=0,Kc=-.025,_i=We()&&!Te?4:1,uf()}function Zs(i,t){Te=t,yi(""),o_(),rm=i?"play":"home",Zc=1,nm=om=xi=or=qn=0,Ys=!1,qr=oa,vn.hidden=!i,ft("home").hidden=i,ft("mode").textContent=t?"K\u1EBB ngo\u1EA1i lai":"X\u1EA1 th\u1EE7",vn.classList.toggle("escape",t),vn.tabIndex=-1,x_(i,t),Y_(t?"WASD \u0111\u1EC3 ch\u1EA1y \xB7 Shift \u0111\u1EC3 b\u1EE9t t\u1ED1c \xB7 V\xE0o nh\xE0 A-3":im?"K\xE9o \u0111\u1EC3 xoay \xB7 Ch\u1EE5m \u0111\u1EC3 thu ph\xF3ng \xB7 Ch\u1EA1m B\u1EAEN":"Cu\u1ED9n \u0111\u1EC3 ph\xF3ng to \xB7 R n\u1EA1p \u0111\u1EA1n \xB7 Home \u0111\u1EB7t l\u1EA1i g\xF3c nh\xECn"),hf(),lm(),i&&(vn.focus({preventScroll:!0}),sm=!0,aa(),yn("start"),Z_())}ft("runner").onclick=()=>Zs(!0,!0);ft("sniper").onclick=()=>Zs(!0,!1);ft("back").onclick=()=>{qc();let i=Te?"runner":"sniper";Zs(!1,!1),ft(i).focus({preventScroll:!0})};ft("restart").onclick=()=>gi()?tm():Zs(!0,Te);ft("resetView").onclick=lm;function jc(i){X_(_i+i*(_i>=4&&i>0||_i>4&&i<0?1:.5))}ft("less").onclick=()=>jc(-1);ft("more").onclick=()=>jc(1);document.addEventListener("click",i=>{i.target.closest("button")&&!i.target.closest("#emit,#audition,#rounds")&&(aa(),yn("click"))});document.addEventListener("visibilitychange",()=>{document.hidden&&We()&&!Pe&&yi("menu"),sm&&aa(),Jc=performance.now(),qs=!0});function um(i,t,e=1){if(Te||Vt.done)return;let n=2*Math.tan(ee.fov*Math.PI/360)/innerHeight*e;$c=em($c-i*n,-1.54,1.54),Kc=em(Kc-t*n,-1.47,.215),uf()}window.addEventListener("keydown",i=>{if(!(!lf||i.ctrlKey||i.metaKey||i.altKey)){if(Pe&&i.key==="Tab"){let t=Yr("#panel button,#panel input,#panel a").filter(r=>r.getClientRects().length),e=t[0],n=t.at(-1);i.shiftKey&&document.activeElement===e?(i.preventDefault(),n.focus()):!i.shiftKey&&document.activeElement===n&&(i.preventDefault(),e.focus());return}if(i.key==="Escape"&&!i.repeat){Pe?cm():We()&&yi("menu");return}!We()||Pe||(i.code==="KeyP"&&!i.repeat?yi("menu"):i.code==="KeyM"&&!i.repeat?Zr("audio",!Nt.audio):Te?["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(i.code)?(i.preventDefault(),p_(i.code)):["ShiftLeft","ShiftRight","Space"].includes(i.code)&&(i.preventDefault(),i.repeat||Zp()):i.code==="KeyR"&&!i.repeat?hm():i.code==="Home"?(i.preventDefault(),lm()):i.key==="+"||i.key==="="?jc(1):i.key==="-"?jc(-1):i.code==="Space"&&!i.target.closest("button")?(i.preventDefault(),ff()):i.key.startsWith("Arrow")&&(i.preventDefault(),um((i.key==="ArrowRight")*10-(i.key==="ArrowLeft")*10,(i.key==="ArrowDown")*10-(i.key==="ArrowUp")*10,i.shiftKey?.25:1)))}});function hm(){if(!(Te||Pe||!We()||Vt.done||qn>0||qr===oa)){if(or>.69){Ys=!0;return}Ys=!1,qn=H_,yn("reload"),hf()}}ft("rounds").onclick=hm;function wT(i){if(Te||Vt.done||(Ys&&or<=.69&&hm(),qn<=0))return;let t=qn;qn=Math.max(0,qn-i),t>.64&&qn<=.64&&yn("latch"),qn||(qr=oa)}function ff(){Te||!We()||Pe||or>0||qn||Ys||!qr||Vt.done||Xc()||!Dc()||(gi()&&L_(),__(),om++,af=(Math.random()<.5?-1:1)*(.78+Math.random()*.32),or=G_,qr--,qr||(Ys=!0),xi=am,yn("fire"),of=0,hf())}ft("emit").onclick=ff;vn.onpointerdown=i=>{if(!(Te||i.target.closest("button,.zoom")||i.button!==0||Pe)){if(ar()){ff();return}if(vn.setPointerCapture(i.pointerId),Bi.set(i.pointerId,{x:i.clientX,y:i.clientY,drag:!1,dx:0,dy:0}),Bi.size===2){ef=q_();for(let t of Bi.values())t.drag=!0}}};document.addEventListener("mousemove",i=>{ar()&&!Pe&&We()&&(i.movementX||i.movementY)&&um(i.movementX,i.movementY,Nt.sense*.007)});vn.onpointermove=i=>{if(ar())return;let t=Bi.get(i.pointerId);if(!t)return;let e=i.clientX,n=i.clientY,r=e-t.x,s=n-t.y;if(t.dx+=r,t.dy+=s,t.x=e,t.y=n,Bi.size===2){let o=q_();ef>5&&X_(_i*o/ef),ef=o;return}!t.drag&&Math.hypot(t.dx,t.dy)>4&&(t.drag=!0),t.drag&&um(-r,-s,i.pointerType==="mouse"?Nt.sense/100:1)};vn.onpointerup=i=>{let t=Bi.get(i.pointerId);Bi.delete(i.pointerId),t&&!t.drag&&i.pointerType!=="touch"&&ff()};vn.onpointercancel=vn.onlostpointercapture=i=>Bi.delete(i.pointerId);vn.onwheel=i=>{Te||i.ctrlKey||i.target.closest("button,.zoom")||Pe||(i.preventDefault(),jc(-Math.sign(i.deltaY)))};function TT(i,t,e,n,r){if(gi()&&U_(t,e,n,r),t==="runner"){jh(n,e,r);return}t&&yn(t,e)}function AT(){let i=Te?Vt.done==="escaped":Vt.done!=="escaped";ft("total").textContent=(i?"TH\u1EAENG":"THUA")+N_(),ft("stats").textContent=(Te?"Th\u1EC3 l\u1EF1c "+Vt.hp+"%":"\u0110\xE3 tr\xFAng "+Vt.hits+" / "+om+" ph\xE1t")+"  \xB7  "+Vt.age.toFixed(1).replace(".",",")+" gi\xE2y",ft("best").textContent=Vt.done==="caught"?"K\u1EBB ngo\u1EA1i lai \u0111\xE3 b\u1ECB ch\u1EB7n":"K\u1EBB ngo\u1EA1i lai \u0111\xE3 v\xE0o nh\xE0 A-3",yi("result"),ft("title").textContent=Te?"K\u1EBB ngo\u1EA1i lai":"X\u1EA1 th\u1EE7",yn("end")}function J_(i){if(!lf||(requestAnimationFrame(J_),document.hidden||Pe&&!qs&&!gi())||!We()&&!qs&&i-B_<49)return;B_=i,qs=!1;let t=Math.max(0,(i-Jc)*.001);if(Jc=i,document.hidden)return;let e=Pe&&!gi()||Xc()?0:Math.min(.08,t);(!Pe||gi()&&Pe!=="result")&&!Xc()&&(Zc+=e,or-=e,xi>0&&(xi=Math.max(0,xi-e),W_()),We()&&(of-=t,of<=0&&(ft("tip").style.opacity=0),wT(e),Vt.done?y_(e):(b_(e,Nt.shake),gi()&&D_(Zc)),c_(e,TT),hf(),Vt.done&&(nm+=e,(!gi()||F_())&&nm>(Vt.done==="caught"?2.25:.46)&&AT())),Qd(Zc,e,We()&&Te,Nt.calm));let n=We()&&xi>0?Nt.kick*.01:0,r=am-xi,s=n*Math.exp(-r*14)*Math.min(1,xi/.14);Hp(Zc,We()&&!Te,Nt.blur,Nt.hours!==3&&!Nt.storm&&!Nt.calm,s,af*s*Math.sin(48*r),s*Math.cos(57*r))}function z_(i){ar()&&document.exitPointerLock(),lf=!1,ft("overlay").hidden=!0,ft("recover").hidden=!1,ft("recover").onclick=()=>{Nt.quality=0,k_(),location.reload()},ft("load").hidden=!1,ft("message").textContent=i,ft("track").hidden=!0}async function ET(){let i=0;try{await L0(ft("view"),()=>{ft("track").firstChild.style.width=++i*5+"%"}),await s_(),$d(Nt.quality),Kd(Nt.hours,Nt.storm),Zh(Nt.quality),V_(),Zs(!1,!1),ft("track").firstChild.style.width="100%",Qd(1,.01,!1,Nt.calm),Hp(1,!1,!1,!1),window.addEventListener("resize",()=>{Zh(Nt.quality),uf()}),ft("view").addEventListener("webglcontextlost",t=>{t.preventDefault(),z_("K\u1EBFt n\u1ED1i WebGL b\u1ECB gi\xE1n \u0111o\u1EA1n. T\u1EA3i l\u1EA1i \u0111\u1EC3 kh\xF4i ph\u1EE5c c\u1EA3nh v\u1EDBi \xEDt b\u1ED9 nh\u1EDB h\u01A1n.")}),document.addEventListener("pointerdown",()=>{sm=!0,aa()},{once:!0}),requestAnimationFrame(()=>{lf=!0,ft("load").hidden=!0,Jc=performance.now(),requestAnimationFrame(J_)})}catch(t){console.error(t),z_(ce?"Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c c\u1EA3nh. H\xE3y ki\u1EC3m tra th\u01B0 m\u1EE5c t\xE0i nguy\xEAn v\xE0 t\u1EA3i l\u1EA1i trang.":"Tr\xECnh duy\u1EC7t ch\u01B0a h\u1ED7 tr\u1EE3 WebGL 2. H\xE3y b\u1EADt t\u0103ng t\u1ED1c \u0111\u1ED3 h\u1ECDa ho\u1EB7c d\xF9ng tr\xECnh duy\u1EC7t m\u1EDBi h\u01A1n.")}}ET();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
