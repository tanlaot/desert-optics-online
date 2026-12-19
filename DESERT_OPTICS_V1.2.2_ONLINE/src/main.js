import * as Net from './net'
import * as D from './duel'
import {match as round} from './duel'
import * as S from './scene'
import * as E from './effects'
const $=id=>document.getElementById(id),all=x=>[...document.querySelectorAll(x)],clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const paths={
 run:'M15 5a2 2 0 1 1 .01 0M3 10l5-3 5 2 2 4 6-1M12 9l-3 6 6 2 1 5M9 15l-3 4H1',
 eye:'M2 12Q12 -3 22 12Q12 27 2 12Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
 gear:'M10 3l.5-1h3L14 3l.6 2.1 2.3 1.3 2.3-.5 1.9 3.3-1.6 1.7v2.3l1.6 1.7-1.9 3.3-2.3-.5-2.3 1.3-.6 2.1-.5 1h-3l-.5-1-.6-2.1-2.3-1.3-2.3.5-1.9-3.3 1.6-1.7v-2.3L2.9 9.2l1.9-3.3 2.3.5 2.3-1.3z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 expand:'M8 3H3v5M16 3h5v5M3 16v5h5m8 0h5v-5',shrink:'M3 8h5V3m8 0v5h5M8 21v-5H3m13 5v-5h5',
 sound:'M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8 M19 5a10 10 0 0 1 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',
 play:'M6 4Q6 2 8 3L21 11Q22.5 12 21 13L8 21Q6 22 6 20Z',
 cup:'M6 3h12v6a6 6 0 0 1-12 0z M6 5H2q0 7 5 7M18 5h4q0 7-5 7m-5 3v4m-4 2h8m-6 0 2-2 2 2',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 arrows:'M5 6l6 6-6 6m8-12 6 6-6 6',left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',
 close:'M5 5l14 14M5 19 19 5',pause:'M6 4h4v16H6zM14 4h4v16h-4z',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 replay:'M3 4v6h6M4 9a9 9 0 1 1 0 7',home:'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 noon:'M12 7a5 5 0 1 0 .01 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 sunset:'M1 17h22M5 21h14M6 17a6 6 0 0 1 12 0M2 10l2 1m16 0 2-1M12 2v6m-3-3 3 3 3-3',
 dawn:'M1 17h22M5 21h14M6 17a6 6 0 0 1 12 0M2 10l2 1m16 0 2-1M12 2v6M9 5l3-3 3 3'}
const icon=k=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="'+(['play','pause'].includes(k)?'currentColor':'none')+'"><path d="'+paths[k]+'"/></svg>'
for(let e of all('[data-icon]'))e.innerHTML=icon(e.dataset.icon)
for(let j=1;j<6;j++)$('iris').insertAdjacentHTML('afterend','<use href="#iris" transform="rotate('+j*60+' 20 20)"/>')
const mobile=matchMedia('(pointer:coarse)').matches
let escaping=false, lastHome=0;let opt={calm:false,sense:100,quality:1,shake:true,blur:true,volume:60,audio:true,hours:2,best:0}
try{Object.assign(opt,JSON.parse(localStorage.getItem('optics-1978')))}catch{}
// Fixed match rules override preferences from earlier releases.
Object.defineProperties(opt,{
 storm:{value:true,enumerable:true,writable:false,configurable:false},
 kick:{value:150,enumerable:true,writable:false,configurable:false}
})
function save(){try{localStorage.setItem('optics-1978',JSON.stringify(opt))}catch{}}
let state='load',dialog='',returnTo='',started=false,ready=false,time=1,last=0,zoom=1,yaw=0,pitch=-.047,shots=0,recoil=0,cool=0,tip=0,ending=0
const game=()=>state==='play'
function audio(){E.sound(opt.audio&&!document.hidden,opt.volume,opt.storm)}
function refresh(){
 for(let k of ['blur','shake','audio','calm']){
 $(k).classList.toggle('on',opt[k]);$(k).setAttribute('aria-pressed',opt[k])
 }
 for(let k of ['hours','quality'])all('#'+k+' button').forEach((b,i)=>{b.classList.toggle('on',i===opt[k]);b.setAttribute('aria-pressed',i===opt[k])})
 for(let b of all('.sound')){b.innerHTML=icon(opt.audio&&opt.volume?'sound':'mute');b.setAttribute('aria-label',opt.audio?'Tắt âm thanh':'Bật âm thanh')}
 $('audition').disabled=!opt.audio||!opt.volume
 $('strength').textContent=opt.kick+'% · Cố định'
 $('sens').textContent=opt.sense+'%';$('sense').value=opt.sense;$('volume').value=opt.volume;$('vol').textContent=opt.volume+'%'
 $('sun').innerHTML=icon(['dawn','noon','sunset','moon'][opt.hours]);$('day').textContent=S.presets[opt.hours][0]
 save()
}
function change(k,v){
 opt[k]=v;dirtyUI=true
 if(k==='hours'){S.weather(opt.hours,opt.storm);E.invalidate()}
 if(k==='quality'){S.setQuality(v);E.resize(v);S.detail(zoom)}
 if(k==='audio'&&v&&!opt.volume)opt.volume=60
 if(k==='volume')opt.audio=!!v
 refresh();audio()
}
$('hours').innerHTML=S.presets.map(p=>'<button>'+p[0]+'</button>').join('')
for(let k of ['quality','hours'])all('#'+k+' button').forEach((b,i)=>b.onclick=()=>change(k,i))
for(let k of ['blur','shake','audio','calm'])$(k).onclick=()=>change(k,!opt[k])
let auditionTime=-1000
$('audition').onclick=()=>{
 if(!opt.audio||!opt.volume||performance.now()-auditionTime<610)return
 auditionTime=performance.now();audio();E.tone('fire')
}
$('sense').oninput=e=>change('sense',+e.target.value)
$('volume').oninput=e=>change('volume',+e.target.value)
$('prev').onclick=()=>change('hours',(opt.hours+3)%4)
$('next').onclick=()=>change('hours',(opt.hours+1)%4)
for(let b of all('.sound'))b.onclick=()=>change('audio',!opt.audio)
for(let b of all('.expand')){
 if(!document.fullscreenEnabled)b.hidden=true
 b.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}}
 document.addEventListener('fullscreenchange',()=>b.innerHTML=icon(document.fullscreenElement?'shrink':'expand'))
}
// Add recoil to the view only. Preserve the user's live yaw/pitch and the launch axis.
const recovery=.56,interval=1.25,refill=2.65,capacity=5
let ammo=capacity,loading=0,queued=false
let side=1
function viewPose(){
 if(!game()||escaping)return
 const t=recovery-recoil,env=recoil>0?Math.min(1,recoil/.09):0
 const power=opt.kick*.01*env/Math.pow(zoom,.72)
 const rise=1-Math.exp(-135*t)
 const pulse=rise*Math.exp(-6.92*t)*Math.cos(11.7*t)
 const shake=Math.exp(-17*t)*Math.sin(112*t)
 const drift=side*rise*Math.exp(-9.7*t)*Math.sin(26*t)
 S.cam.rotation.set(pitch+power*(.096*pulse+.015*shake),
  yaw+power*(.037*drift+.007*side*shake),power*(.048*drift-.019*shake),'YXZ')
 S.cam.updateMatrixWorld();E.invalidate()
}
function projection(){
 let a=innerWidth/innerHeight,home=state==='home'
 let f=home?Math.max(36,Math.min(71,2*Math.atan(.625/a)*180/Math.PI)):Math.max(49,Math.min(72,2*Math.atan(.33/a)*180/Math.PI))
 let c=S.cam;c.aspect=a;c.fov=2*Math.atan(Math.tan(f*Math.PI/360)/zoom)*180/Math.PI
 c.rotation.set(home?(a<.81?-.113:-.074):pitch,home?(a<.81?-.308:a<1.52?-.139:-.102):yaw,0,'YXZ')
 if(game()&&escaping){c.fov=innerWidth<innerHeight?71:58;D.follow(0,opt.shake)}
 else if(game())viewPose()
 S.detail(zoom);dirtyUI=true;c.updateProjectionMatrix();c.updateMatrixWorld();E.invalidate()
 $('zoom').textContent=zoom.toFixed(1).replace('.',',')+'×'
}
function scaling(v){zoom=clamp(Math.round(v*100)/100,1,10);projection()}
let pointers=new Map(),pinch=0,focusBefore=null,locking=false,dirtyUI=true
const hud=$('hud'),dist=()=>{let [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
const locked=()=>document.pointerLockElement===hud
function tipText(msg){$('tip').textContent=msg;$('tip').style.opacity=1;tip=4.3}
function lock(){
 if(escaping||mobile||!game()||dialog||locked()||locking)return
 if(!hud.requestPointerLock)return fallback()
 locking=true
 try{hud.requestPointerLock()?.catch(fallback)}catch{fallback()}
}
function fallback(){
 locking=false
 if(!escaping&&game()&&!dialog&&!locked())tipText('Kéo để quan sát · Trình duyệt chưa cho phép khóa chuột')
}
document.addEventListener('pointerlockerror',fallback)
document.addEventListener('pointerlockchange',()=>{
 locking=false;hud.classList.toggle('grabbed',locked())
 if(locked()){
 if(!game()||dialog)document.exitPointerLock()
 }else if(game()&&!escaping&&!dialog)modal('menu')
})
function modal(m){
 dirtyUI=true
 if(m&&!dialog)focusBefore=document.activeElement
 if(dialog==='menu'&&m==='options')returnTo='menu'
 if(m&&locked())document.exitPointerLock()
 D.release();dialog=m;pointers.clear();last=performance.now()
 $('overlay').hidden=!m
 $('home').inert=$('hud').inert=!!m
 if(!m){returnTo='';if(focusBefore&&!focusBefore.closest('[hidden]'))focusBefore.focus({preventScroll:true});focusBefore=null;return}
 for(let k of ['menu','options','result','rules','room'])$(k).hidden=k!==m
 $('exit').hidden=!['menu','result'].includes(m)
 $('restart').hidden=Net.active()&&m==='menu'
 $('restart').classList.toggle('primary',m==='result')
 $('close').hidden=m==='result'
 $('title').textContent=({room:'Online · 1 vs 1',menu:Net.active()?'Online · Trận vẫn chạy':'Tạm dừng',options:'Cài đặt',rules:'Hướng dẫn',result:'Kết quả'})[m]
 $('panel').scrollTop=0
 $(m==='result'?'restart':'close').focus({preventScroll:true})
}
function dismiss(){
 if(dialog==='room')Net.exit()
 if(dialog==='result')return
 let r=returnTo;returnTo='';modal(r)
 if(!dialog&&game()){hud.focus({preventScroll:true});lock()}
}
$('close').onclick=$('ok').onclick=$('resume').onclick=dismiss
$('overlay').onclick=e=>{if(e.target===$('overlay'))dismiss()}
$('help').onclick=()=>modal('rules')
$('pause').onclick=()=>modal('menu')
for(let b of all('.settings'))b.onclick=()=>modal('options')
D.controls()
Net.init({home:()=>start(false,false),room:()=>modal('room'),play:r=>start(true,r)})
function stats(){
 const condition=round.stun>0?'Khựng lại':round.limp>0?'Chạy chậm':round.weak>0?'Hồi sức chậm':''
 const waiting=loading>0||queued
 $('ammo').textContent=ammo+' / '+capacity
 $('reserve').textContent=waiting?'Đang nạp':cool>0?'Hồi súng':mobile?'Nạp':'R · Nạp'
 $('rounds').style.setProperty('--fill',(waiting?(loading?1-loading/refill:0):Math.min(1,1-cool/interval))*100+'%')
 $('emit').disabled=waiting||cool>0||round.done!==''
 $('rounds').disabled=waiting||ammo===capacity||!!round.done
 $('score').textContent=escaping?D.distance()+' m':round.hits+' trúng'
 $('streak').textContent=escaping?'Thể lực '+round.hp+'%'+(condition?' · '+condition:''):'Cách nhà '+D.distance()+' m'
 $('stain').style.opacity=escaping?Math.max(0,round.grace*3.9-1.38):0
 if(!escaping)return
 $('threatText').textContent=round.status||'Vào nhà A-3'
 $('threat').classList.toggle('hot',round.warn>.58)
 $('meter').firstElementChild.style.transform='scaleX('+round.warn+')'
 const wait=D.cooldown()
 $('dash').classList.toggle('wait',wait>0)
 $('dash').textContent=wait>0?wait.toFixed(1)+' s':'BỨT TỐC'
}
function reset(){
 yaw=0;pitch=-.025;zoom=game()&&!escaping?4:1;projection()
}
function start(play,run){
 escaping=run;modal('');E.clearFX()
 state=play?'play':'home';time=1
 ending=shots=recoil=cool=loading=0;queued=false;ammo=capacity
 hud.hidden=!play;$('home').hidden=play
 $('mode').textContent=run?'Kẻ ngoại lai':'Xạ thủ'
 hud.classList.toggle('escape',run);hud.tabIndex=-1
 D.begin(play,run)
 tipText(run?'WASD để chạy · Shift để bứt tốc · Vào nhà A-3':mobile?'Kéo để xoay · Chụm để thu phóng · Chạm BẮN':'Cuộn để phóng to · R nạp đạn · Home đặt lại góc nhìn')
 stats();reset()
 if(play){hud.focus({preventScroll:true});started=true;audio();E.tone('start');lock()}
}
$('runner').onclick=()=>start(true,true)
$('sniper').onclick=()=>start(true,false)
$('back').onclick=()=>{Net.exit();const last=escaping?'runner':'sniper';start(false,false);$(last).focus({preventScroll:true})}
$('restart').onclick=()=>Net.active()?Net.again():start(true,escaping)
$('resetView').onclick=reset
function zoomBy(d){scaling(zoom+d*(zoom>=4&&d>0||zoom>4&&d<0?1:.5))}
$('less').onclick=()=>zoomBy(-1);$('more').onclick=()=>zoomBy(1)
document.addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('#emit,#audition,#rounds')){audio();E.tone('click')}})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&game()&&!dialog)modal('menu')
 if(started)audio()
 last=performance.now();dirtyUI=true
})
function pan(dx,dy,scale=1){
 if(escaping||round.done)return
 let f=2*Math.tan(S.cam.fov*Math.PI/360)/innerHeight*scale
 yaw=clamp(yaw-dx*f,-1.54,1.54);pitch=clamp(pitch-dy*f,-1.47,.215)
 projection()
}
window.addEventListener('keydown',e=>{
 if(!ready||e.ctrlKey||e.metaKey||e.altKey)return
 if(dialog&&e.key==='Tab'){
 let items=all('#panel button,#panel input,#panel a').filter(el=>el.getClientRects().length)
 let first=items[0],last=items.at(-1)
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 return
 }
 if(e.key==='Escape'&&!e.repeat){
 if(dialog)dismiss()
 else if(game())modal('menu')
 return
 }
 if(!game()||dialog)return
 if(e.code==='KeyP'&&!e.repeat)modal('menu')
 else if(e.code==='KeyM'&&!e.repeat)change('audio',!opt.audio)
 else if(escaping){
  if(['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){
   e.preventDefault();D.hold(e.code)
  }else if(['ShiftLeft','ShiftRight','Space'].includes(e.code)){
   e.preventDefault();if(!e.repeat)D.dash()
  }
 }
 else if(e.code==='KeyR'&&!e.repeat)reload()
 else if(e.code==='Home'){e.preventDefault();reset()}
 else if(e.key==='+'||e.key==='=')zoomBy(1)
 else if(e.key==='-')zoomBy(-1)
 else if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();fire()}
 else if(e.key.startsWith('Arrow')){
 e.preventDefault();pan((e.key==='ArrowRight')*10-(e.key==='ArrowLeft')*10,(e.key==='ArrowDown')*10-(e.key==='ArrowUp')*10,e.shiftKey?.25:1)
 }
})
function reload(){
 if(escaping||dialog||!game()||round.done||loading>0||ammo===capacity)return
 if(cool>.69){queued=true;return}
 queued=false;loading=refill;E.tone('reload');stats()
}
$('rounds').onclick=reload
function animateReload(dt){
 if(escaping||round.done)return
 if(queued&&cool<=.69)reload()
 if(loading<=0)return
 const before=loading
 loading=Math.max(0,loading-dt)
 if(before>.64&&loading<=.64)E.tone('latch')
 if(!loading)ammo=capacity
}
function fire(){
 if(escaping||!game()||dialog||cool>0||loading||queued||!ammo||round.done)return
 if(Net.frozen()||!E.fire())return
 if(Net.active())Net.fired()
 D.onShot();shots++;side=(Math.random()<.5?-1:1)*(.78+Math.random()*.32);cool=interval;ammo--;if(!ammo)queued=true;recoil=recovery
 E.tone('fire');tip=0;stats()
}
$('emit').onclick=fire
hud.onpointerdown=e=>{
 if(escaping||e.target.closest('button,.zoom')||e.button!==0||dialog)return
 if(locked()){fire();return}
 hud.setPointerCapture(e.pointerId)
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,drag:false,dx:0,dy:0})
 if(pointers.size===2){pinch=dist();for(let k of pointers.values())k.drag=true}
}
document.addEventListener('mousemove',e=>{
 if(locked()&&!dialog&&game()&&(e.movementX||e.movementY))pan(e.movementX,e.movementY,opt.sense*.007)
})
hud.onpointermove=e=>{
 if(locked())return
 let p=pointers.get(e.pointerId);if(!p)return
 const x=e.clientX,y=e.clientY
 let dx=x-p.x,dy=y-p.y;p.dx+=dx;p.dy+=dy;p.x=x;p.y=y
 if(pointers.size===2){let d=dist();if(pinch>5)scaling(zoom*d/pinch);pinch=d;return}
 if(!p.drag&&Math.hypot(p.dx,p.dy)>4)p.drag=true
 if(p.drag)pan(-dx,-dy,e.pointerType==='mouse'?opt.sense/100:1)
}
hud.onpointerup=e=>{let p=pointers.get(e.pointerId);pointers.delete(e.pointerId);if(p&&!p.drag&&e.pointerType!=='touch')fire()}
hud.onpointercancel=hud.onlostpointercapture=e=>pointers.delete(e.pointerId)
hud.onwheel=e=>{
 if(escaping||e.ctrlKey||e.target.closest('button,.zoom')||dialog)return
 e.preventDefault();zoomBy(-Math.sign(e.deltaY))
}

function impact(o,k,pos,zone,dir){
 if(Net.active())Net.hit(k,pos,zone,dir)
 if(k==='runner'){D.onTag(zone,pos,dir);return}
 if(k)E.tone(k,pos)
}
function finish(){
 const won=escaping?round.done==='escaped':round.done!=='escaped'
 $('total').textContent=(won?'THẮNG':'THUA')+Net.result()
 $('stats').textContent=(escaping?'Thể lực '+round.hp+'%':'Đã trúng '+round.hits+' / '+shots+' phát')+'  ·  '+round.age.toFixed(1).replace('.',',')+' giây'
 $('best').textContent=round.done==='caught'?'Kẻ ngoại lai đã bị chặn':'Kẻ ngoại lai đã vào nhà A-3'
 modal('result');$('title').textContent=escaping?'Kẻ ngoại lai':'Xạ thủ';E.tone('end')
}
function loop(now){
 if(!ready)return
 requestAnimationFrame(loop)
 if(document.hidden||dialog&&!dirtyUI&&!Net.active())return
 if(!game()&&!dirtyUI&&now-lastHome<49)return
 lastHome=now;dirtyUI=false
 let delta=Math.max(0,(now-last)*.001);last=now
 if(document.hidden)return
 let dt=(dialog&&!Net.active())||Net.frozen()?0:Math.min(.08,delta)
 if((!dialog||Net.active()&&dialog!=='result')&&!Net.frozen()){
 time+=dt;cool-=dt
 if(recoil>0){recoil=Math.max(0,recoil-dt);viewPose()}
 if(game()){
 tip-=delta;if(tip<=0)$('tip').style.opacity=0
 animateReload(dt)
 if(!round.done){D.update(dt,opt.shake);if(Net.active())Net.tick(time)}
 else D.settleFall(dt)
 E.stepFX(dt,impact)
 stats()
 if(round.done){ending+=dt;if((!Net.active()||Net.resultReady())&&ending>(round.done==='caught'?2.25:.46))finish()}
 }
 S.animate(time,dt,game()&&escaping,opt.calm)
 }
 const k=game()&&recoil>0?opt.kick*.01:0
 const age=recovery-recoil
 const shock=k*Math.exp(-age*14)*Math.min(1,recoil/.14)
 E.render(time,game()&&!escaping,opt.blur,opt.hours!==3&&!opt.storm&&!opt.calm,
  shock,side*shock*Math.sin(48*age),shock*Math.cos(57*age))
}
function fail(msg){
 if(locked())document.exitPointerLock()
 ready=false;$('overlay').hidden=true;$('recover').hidden=false
 $('recover').onclick=()=>{opt.quality=0;save();location.reload()}
 $('load').hidden=false;$('message').textContent=msg
 $('track').hidden=true
}
async function init(){
 let i=0
 try{
 await S.build($('view'),()=>{$('track').firstChild.style.width=(++i*5)+'%'})
 await E.initFX();S.setQuality(opt.quality);S.weather(opt.hours,opt.storm)
 E.resize(opt.quality);refresh();start(false,false)
 $('track').firstChild.style.width='100%'
 S.animate(1,.01,false,opt.calm);E.render(1,false,false,false)
 window.addEventListener('resize',()=>{E.resize(opt.quality);projection()})
 $('view').addEventListener('webglcontextlost',e=>{e.preventDefault();fail('Kết nối WebGL bị gián đoạn. Tải lại để khôi phục cảnh với ít bộ nhớ hơn.')})
 document.addEventListener('pointerdown',()=>{started=true;audio()},{once:true})
 requestAnimationFrame(()=>{ready=true;$('load').hidden=true;last=performance.now();requestAnimationFrame(loop)})
 }catch(e){console.error(e);fail(S.renderer?'Không tải được cảnh. Hãy kiểm tra thư mục tài nguyên và tải lại trang.':'Trình duyệt chưa hỗ trợ WebGL 2. Hãy bật tăng tốc đồ họa hoặc dùng trình duyệt mới hơn.')}
}
init()
