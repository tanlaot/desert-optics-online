import {match as m,onTag} from './duel'
import {vec,surfaces} from './scene'
import {flightPath,replay,endReplay} from './flight'
import {tone,sharedImpact} from './effects'
const $=id=>document.getElementById(id)
let ws,key,room,info,callbacks,retry,ping=0,last=0,heartbeat,attempt=0
export const active=()=>!!info
export const frozen=()=>info&&(!info.connected||ws?.readyState!==1)
const send=obj=>{if(ws?.readyState===1)ws.send(JSON.stringify({...obj,round:info?.round}))}
function text(s){$('notice').textContent=s}
function net(){
 if(!info)return
 const i=info.id
 $('network').textContent=frozen()?'Đang chờ kết nối lại…':info.score[i]+' – '+info.score[1-i]+'   ·   '+ping+' ms'
}
export function exit(){
 send({op:'leave'})
 clearTimeout(retry);clearInterval(heartbeat)
 const old=ws;ws=info=null;old?.close()
 $('network').hidden=true;$('connect').hidden=false;$('lobby').hidden=true
 $('restart').textContent='Chơi lại';$('back').textContent='Về màn hình chính'
 $('join').disabled=$('create').disabled=false;m.online=false
}
function error(s){
 exit();callbacks.home();callbacks.room();text(s)
}
function receive(a){
 if(a.op==='error')return error(a.message)
 if(a.op==='pong'){ping=Math.round(performance.now()-a.time);net();return}
 if(a.op==='state'){
  const old=info;info=a;net()
  const i=a.id,run=a.run===i
  $('connect').hidden=true;$('lobby').hidden=false;$('digits').textContent=room
  $('players').textContent='Bạn · '+(run?'Kẻ ngoại lai':'Xạ thủ')+(a.ready[i]?' · Sẵn sàng':'')+'\n'+(a.connected?'Đối thủ · '+(run?'Xạ thủ':'Kẻ ngoại lai')+(a.ready[1-i]?' · Sẵn sàng':' · Đang chờ'):'Đang chờ người thứ hai…')
  $('chooseRun').classList.toggle('on',run);$('chooseShot').classList.toggle('on',!run)
  $('readyBtn').textContent=a.ready[i]?'Hủy sẵn sàng':'Sẵn sàng'
  text(a.connected?'Đã kết nối':'Gửi mã phòng cho bạn chơi.')
  if(a.phase==='play'&&a.round!==old?.round){
   m.online=true;m.remote=a.pos;last=0;callbacks.play(run)
   $('network').hidden=false;$('back').textContent='Rời phòng'
  }
  if(a.phase==='play'){m.hp=a.hp;m.age=a.elapsed}
  if(a.phase==='result'){
   m.age=a.finished;m.done=a.winner===a.run?'escaped':'caught';m.active=false
   $('restart').textContent=a.ready[i]?'Đang chờ đối thủ…':'Chơi lại · Đổi vai'
  }
  return
 }
 if(!info)return
 if(a.op==='restore'){
  if(a.pos){m.remote=a.pos;if(m.runner)m.pos.fromArray(a.pos)}
  for(const e of a.events)sharedImpact(e.index,e.cell,e.n,vec().fromArray(e.p),vec().fromArray(e.d))
  return
 }
 if(a.round!==info.round)return
 if(a.op==='pos'&&!m.runner)m.remote=a.p
 if(!m.runner)return
 if(a.op==='fire'){replay(a.start,a.dir);tone('far',vec().fromArray(a.start),Math.abs(m.pos.z+24))}
 if(a.op==='hit'){
  endReplay()
  const p=vec().fromArray(a.p),dir=vec().fromArray(a.d)
  if(a.part)onTag(a,p,dir)
  else sharedImpact(a.index,a.cell,a.n,p,dir)
 }
}
function open(create=false){
 const w=ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/room/'+room+'?key='+key+(create?'&create=1':''))
 w.onmessage=e=>{if(w===ws){attempt=0;receive(JSON.parse(e.data))}}
 w.onopen=()=>{clearInterval(heartbeat);heartbeat=setInterval(()=>send({op:'ping',time:performance.now()}),4000);send({op:'ping',time:performance.now()})}
 w.onclose=()=>{
  if(w!==ws)return
  clearInterval(heartbeat)
  if(!info||++attempt>8)return error('Không thể kết nối. Hãy kiểm tra mạng và thử lại.')
  info.connected=false;net();text('Đang kết nối lại…');retry=setTimeout(()=>open(),1250)
 }
}
function connect(create){
 room=create?String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000):$('code').value.trim()
 if(!/^\d{6}$/.test(room))return text('Nhập đủ 6 chữ số.')
 key=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('')
 $('join').disabled=$('create').disabled=true;text('Đang kết nối…');open(create)
}
export function init(c){
 callbacks=c
 $('online').onclick=()=>{text('');c.room()}
 $('create').onclick=()=>connect(true);$('join').onclick=()=>connect(false)
 $('chooseRun').onclick=()=>send({op:'role',run:true});$('chooseShot').onclick=()=>send({op:'role',run:false})
 $('readyBtn').onclick=again
 $('leave').onclick=()=>{exit();c.home()}
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(room);text('Đã sao chép mã phòng')}catch{text('Mã phòng '+room)}}
}
export function again(){send({op:'ready'})}
export function tick(t){
 if(m.runner&&t-last>.046){last=t;send({op:'pos',p:m.pos.toArray()})}
}
export function fired(){
 const [start,dir]=flightPath();send({op:'fire',start,dir})
}
export function hit(k,p,h,d){
 if(!h||m.runner)return
 const packet={op:'hit',p:p.toArray(),d:d.toArray()}
 if(k==='runner')send({...packet,part:h.part,side:h.side})
 else send({...packet,index:surfaces.indexOf(h.object),cell:h.cell,n:h.face.normal.toArray(),persist:!!h.object.userData.fragile})
}
export function result(){
 return info?' · '+info.score[info.id]+' – '+info.score[1-info.id]:''
}
export function resultReady(){return info?.phase==='result'}
