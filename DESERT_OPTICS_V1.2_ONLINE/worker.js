import {DurableObject} from 'cloudflare:workers'
export default {async fetch(req,env){
 const u=new URL(req.url)
 if(!u.pathname.startsWith('/room/'))return env.ASSETS.fetch(req)
 if(req.headers.get('Upgrade')!=='websocket'||req.headers.get('Origin')!==u.origin)return new Response('Denied',{status:403})
 const code=u.pathname.slice(6)
 if(!/^\d{6}$/.test(code))return new Response('Code',{status:400})
 return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(req)
}}
const send=(w,data)=>{try{w.send(JSON.stringify(data))}catch{}}
const valid=v=>Array.isArray(v)&&v.length===3&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<600)
export class Room extends DurableObject{
 constructor(ctx,env){
  super(ctx,env);this.db=ctx.storage
  ctx.blockConcurrencyWhile(async()=>{this.s=await this.db.get('room')})
 }
 socket(i){return this.ctx.getWebSockets(String(i)).find(w=>w.readyState===1)}
 both(){return !!(this.socket(0)&&this.socket(1))}
 save(){this.db.put('room',this.s)}
 state(){
  this.save()
  for(let i=0;i<2;i++)send(this.socket(i),{op:'state',...this.s,tokens:undefined,events:undefined,elapsed:this.s.start?(Date.now()-this.s.start)/1000:0,id:i,connected:this.both()})
 }
 async fetch(req){
  const q=new URL(req.url).searchParams
  const [client,w]=Object.values(new WebSocketPair())
  const reject=message=>{w.accept();send(w,{op:'error',message});w.close(1000);return new Response(null,{status:101,webSocket:client})}
  const token=q.get('key')
  if(!/^[a-f0-9]{32}$/.test(token))return reject('Phiên không hợp lệ')
  if(!this.s){
   if(!q.has('create'))return reject('Không tìm thấy phòng')
   this.s={tokens:[token],score:[0,0],ready:[false,false],round:0,run:1,phase:'wait',events:[]}
  }else if(q.has('create'))return reject('Mã đã có người dùng. Hãy tạo lại.')
  const s=this.s
  if(!s.tokens.includes(token)){
   if(s.tokens.length>=2)return reject('Phòng đã đầy')
   s.tokens.push(token)
  }
  const id=s.tokens.indexOf(token)
  this.socket(id)?.close(1000)
  this.ctx.acceptWebSocket(w,[String(id)])
  w.serializeAttachment(id);s.last=Date.now()
  this.db.setAlarm(s.last+600000)
  this.state()
  send(w,{op:'restore',events:s.events,pos:s.pos})
  return new Response(null,{status:101,webSocket:client})
 }
 end(winner){
  const s=this.s;s.finished=(Date.now()-s.start)/1000;s.score[winner]++;s.phase='result';s.winner=winner;s.ready=[false,false];this.state()
 }
 webSocketMessage(w,raw){
  if(typeof raw!=='string'||raw.length>900)return
  let a;try{a=JSON.parse(raw)}catch{return}
  const s=this.s,i=w.deserializeAttachment(),other=this.socket(1-i),now=Date.now()
  if(!s||!a||this.socket(i)!==w)return
  if(a.op==='ping'){send(w,{op:'pong',time:a.time});return}
  if(a.op==='leave'){this.clear();return}
  s.last=now
  if(a.op==='role'&&s.phase==='wait'){s.run=a.run?i:1-i;s.ready=[false,false];this.state();return}
  if(a.op==='ready'&&s.phase!=='play'){
   s.ready[i]=!s.ready[i]
   if(s.ready.every(Boolean)&&this.both()){
    if(s.round)s.run=1-s.run
    Object.assign(s,{phase:'play',round:s.round+1,start:now,events:[],hp:100,finished:0,pos:[0,1.47,-170],shot:0,pending:false,ready:[false,false]})
   }
   this.state();return
  }
  if(!other||s.phase!=='play'||a.round!==s.round)return
  if(i===s.run){
   if(a.op!=='pos'||!valid(a.p)||Math.abs(a.p[0])>8||a.p[2]<-171||a.p[2]>-23||Math.abs(a.p[2]-s.pos[2])>7)return
   s.pos=a.p;send(other,a)
   if(s.pos[2]>=-23.66&&Math.abs(s.pos[0])<=1.55)this.end(i)
   else if(!s.saved||now-s.saved>1500){s.saved=now;this.save()}
   return
  }
  if(a.op==='fire'&&valid(a.start)&&valid(a.dir)&&now-s.shot>1100){
   s.shot=now;s.pending=true;send(other,a);return
  }
  if(a.op!=='hit'||!s.pending||now-s.shot>4000||!valid(a.p)||!valid(a.d))return
  s.pending=false
  if(a.part){
   const damage={head:100,body:56,arm:24,leg:32}[a.part]
   if(!Number.isFinite(damage)||Math.hypot(a.p[0]-s.pos[0],a.p[2]-s.pos[2])>5)return
   s.hp=Math.max(0,s.hp-damage);a.hp=s.hp;send(other,a)
   if(!s.hp)this.end(i);else this.state()
  }else if(Number.isInteger(a.index)&&valid(a.n)){
   if(a.persist&&s.events.length<450)s.events.push(a)
   send(other,a);this.save()
  }
 }
 webSocketClose(w){
  try{w.close(1000)}catch{}
  if(!this.s||this.socket(w.deserializeAttachment()))return
  this.s.last=Date.now();this.state();this.db.setAlarm(Date.now()+61000)
 }
 webSocketError(w){this.webSocketClose(w)}
 alarm(){
  if(!this.s)return
  const until=this.s.last+(this.both()?600000:60000)
  if(Date.now()>=until)this.clear();else this.db.setAlarm(until)
 }
 clear(){
  this.s=null;this.db.deleteAll()
  for(const w of this.ctx.getWebSockets()){send(w,{op:'error',message:'Phòng đã đóng'});w.close(1000)}
 }
}
