const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const rid=n=>{const a="abcdefghijklmnopqrstuvwxyz0123456789",b=crypto.getRandomValues(new Uint8Array(n));let s="";for(let i=0;i<n;i++)s+=a[b[i]%a.length];return s};
const sha=async s=>{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")};
const cl=(v,a,b)=>v<a?a:v>b?b:v;
const CATS=["bullet","blitz","rapid","classical"];
const catOf=k=>{const p=String(k||"600+0").split("+"),e=(+p[0]||600)+40*(+p[1]||0);return e<180?"bullet":e<600?"blitz":e<1800?"rapid":"classical"};
const pub=u=>({id:u.id,name:u.name,ava:u.ava,img:u.img,country:u.country,bio:u.bio,created:u.created,ratings:{bullet:u.r_bullet,blitz:u.r_blitz,rapid:u.r_rapid,classical:u.r_classical}});
const VAL=[0,100,320,330,500,900,0];
const KM=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],DG=[[-1,-1],[-1,1],[1,-1],[1,1]],OR=[[-1,0],[1,0],[0,-1],[0,1]],A8=DG.concat(OR);
const ST=[12,10,11,13,14,11,10,12,9,9,9,9,9,9,9,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,4,2,3,5,6,3,2,4];
const pt=p=>p>8?p-8:p,pc=p=>p>8?"b":(p>0?"w":null),sn=i=>"abcdefgh"[i&7]+(8-(i>>3));
const np=()=>({b:new Int8Array(ST),turn:"w",cas:{wK:1,wQ:1,bK:1,bQ:1},ep:-1,half:0,full:1});
function att(b,q,by){const r=q>>3,c=q&7,W=by==="w",pv=W?1:9,pd=W?1:-1;
if(c>0){const z=q+pd*8-1;if(z>=0&&z<64&&b[z]===pv)return 1}
if(c<7){const z=q+pd*8+1;if(z>=0&&q+pd*8+1<64&&b[z]===pv)return 1}
const kv=W?2:10;for(let i=0;i<8;i++){const nr=r+KM[i][0],nc=c+KM[i][1];if(nr>=0&&nr<8&&nc>=0&&nc<8&&b[(nr<<3)+nc]===kv)return 1}
const kg=W?6:14;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const nr=r+dr,nc=c+dc;if(nr>=0&&nr<8&&nc>=0&&nc<8&&b[(nr<<3)+nc]===kg)return 1}
const rv=W?4:12,bv=W?3:11,qv=W?5:13;
for(let d=0;d<4;d++){let rr=r+DG[d][0],cc=c+DG[d][1];while(rr>=0&&rr<8&&cc>=0&&cc<8){const z=b[(rr<<3)+cc];if(z){if(z===bv||z===qv)return 1;break}rr+=DG[d][0];cc+=DG[d][1]}}
for(let d=0;d<4;d++){let rr=r+OR[d][0],cc=c+OR[d][1];while(rr>=0&&rr<8&&cc>=0&&cc<8){const z=b[(rr<<3)+cc];if(z){if(z===rv||z===qv)return 1;break}rr+=OR[d][0];cc+=OR[d][1]}}return 0}
function kfind(b,c){const k=c==="w"?6:14;for(let i=0;i<64;i++)if(b[i]===k)return i;return -1}
function inC(p,c){const k=kfind(p.b,c);return k<0?1:att(p.b,k,c==="w"?"b":"w")}
function gen(p){const b=p.b,W=p.turn==="w",dir=W?-8:8,sr=W?6:1,pr=W?0:7,M=[],PS=[5,4,3,2];
for(let i=0;i<64;i++){const q=b[i];if(!q||pc(q)!==p.turn)continue;const T=pt(q),r=i>>3,c=i&7;
if(T===1){const f=i+dir;
if(f>=0&&f<64&&!b[f]){if((f>>3)===pr){for(const z of PS)M.push({from:i,to:f,piece:q,promotion:z})}else{M.push({from:i,to:f,piece:q});if(r===sr){const d2=i+2*dir;if(d2>=0&&d2<64&&!b[d2])M.push({from:i,to:d2,piece:q,dbl:1})}}}
for(const dx of[-1,1]){const u=i+dir+dx;if(u<0||u>63||c+dx<0||c+dx>7)continue;const t=b[u];
if(t&&pc(t)!==p.turn&&pt(t)!==6){if((u>>3)===pr){for(const z of PS)M.push({from:i,to:u,piece:q,captured:t,promotion:z})}else M.push({from:i,to:u,piece:q,captured:t})}
else if(p.ep>=0&&u===p.ep)M.push({from:i,to:u,piece:q,captured:b[u-dir],isEp:1})}}
else if(T===2){for(const o of[-17,-15,-10,-6,6,10,15,17]){const u=i+o;if(u<0||u>63)continue;const dr=Math.abs((u>>3)-r),dc=Math.abs((u&7)-c);if(dr+dc!==3||dr>2||dc>2)continue;const t=b[u];if(t&&pc(t)===p.turn)continue;if(t&&pt(t)===6)continue;M.push({from:i,to:u,piece:q,captured:t})}}
else if(T===6){for(const o of A8){const nr=r+o[0],nc=c+o[1];if(nr<0||nr>7||nc<0||nc>7)continue;const u=(nr<<3)+nc,t=b[u];if(t&&pc(t)===p.turn)continue;if(t&&pt(t)===6)continue;M.push({from:i,to:u,piece:q,captured:t})}
if(W&&i===60){if(p.cas.wK&&!b[61]&&!b[62]&&b[63]===4&&!att(b,60,"b")&&!att(b,61,"b")&&!att(b,62,"b"))M.push({from:60,to:62,piece:q,ck:"K"});
if(p.cas.wQ&&!b[59]&&!b[58]&&!b[57]&&b[56]===4&&!att(b,60,"b")&&!att(b,59,"b")&&!att(b,58,"b"))M.push({from:60,to:58,piece:q,ck:"Q"})}
if(!W&&i===4){if(p.cas.bK&&!b[5]&&!b[6]&&b[7]===12&&!att(b,4,"w")&&!att(b,5,"w")&&!att(b,6,"w"))M.push({from:4,to:6,piece:q,ck:"K"});
if(p.cas.bQ&&!b[3]&&!b[2]&&!b[1]&&b[0]===12&&!att(b,4,"w")&&!att(b,3,"w")&&!att(b,2,"w"))M.push({from:4,to:2,piece:q,ck:"Q"})}}
else{const ds=T===3?DG:T===4?OR:A8;
for(const d of ds){let rr=r+d[0],cc=c+d[1];while(rr>=0&&rr<8&&cc>=0&&cc<8){const u=(rr<<3)+cc,t=b[u];
if(!t)M.push({from:i,to:u,piece:q});else{if(pc(t)!==p.turn&&pt(t)!==6)M.push({from:i,to:u,piece:q,captured:t});break}rr+=d[0];cc+=d[1]}}}}
return M}
function doM(p,m){const b=p.b,u={cap:m.captured||0,wK:p.cas.wK,wQ:p.cas.wQ,bK:p.cas.bK,bQ:p.cas.bQ,ep:p.ep,half:p.half,full:p.full,cs:-1,cp:0};
const piece=b[m.from],W=pc(piece)==="w";
if(m.isEp){u.cs=m.to+(W?8:-8);u.cp=b[u.cs];b[u.cs]=0}
b[m.to]=m.promotion?(W?m.promotion:m.promotion+8):piece;b[m.from]=0;
if(m.ck==="K"){b[m.to-1]=b[m.to+1];b[m.to+1]=0}
if(m.ck==="Q"){b[m.to+1]=b[m.to-2];b[m.to-2]=0}
if(pt(piece)===6){if(W){p.cas.wK=0;p.cas.wQ=0}else{p.cas.bK=0;p.cas.bQ=0}}
if(m.from===0||m.to===0)p.cas.bQ=0;if(m.from===7||m.to===7)p.cas.bK=0;
if(m.from===56||m.to===56)p.cas.wQ=0;if(m.from===63||m.to===63)p.cas.wK=0;
p.ep=m.dbl?(m.from+m.to)/2:-1;p.half=(pt(piece)===1||m.captured||m.isEp)?0:p.half+1;
if(p.turn==="b")p.full++;p.turn=p.turn==="w"?"b":"w";return u}
function unM(p,m,u){const b=p.b;p.turn=p.turn==="w"?"b":"w";let mv=b[m.to];if(m.promotion)mv=p.turn==="w"?1:9;
b[m.from]=mv;b[m.to]=(u.cap&&!m.isEp)?u.cap:0;if(m.isEp){b[m.to]=0;b[u.cs]=u.cp}
if(m.ck==="K"){b[m.to+1]=b[m.to-1];b[m.to-1]=0}if(m.ck==="Q"){b[m.to-2]=b[m.to+1];b[m.to+1]=0}
p.cas.wK=u.wK;p.cas.wQ=u.wQ;p.cas.bK=u.bK;p.cas.bQ=u.bQ;p.ep=u.ep;p.half=u.half;p.full=u.full}
function legal(p){const M=gen(p),o=[],c=p.turn;for(const m of M){const u=doM(p,m);if(!inC(p,c))o.push(m);unM(p,m,u)}return o}
const uci=m=>sn(m.from)+sn(m.to)+(m.promotion?"pnbrqk"[m.promotion-1]:"");
function san(p,m){if(m.ck)return m.ck==="K"?"O-O":"O-O-O";const T=pt(m.piece),L=legal(p);let s="";
if(T===1){if(m.captured||m.isEp)s="abcdefgh"[m.from&7]+"x"}else{s="PNBRQK"[T-1];
const sm=L.filter(x=>x.from!==m.from&&x.to===m.to&&pt(x.piece)===T);
if(sm.length){const sf=sm.some(x=>(x.from&7)===(m.from&7)),sr=sm.some(x=>(x.from>>3)===(m.from>>3));s+=!sf?"abcdefgh"[m.from&7]:!sr?String(8-(m.from>>3)):sn(m.from)}
if(m.captured)s+="x"}
s+=sn(m.to);if(m.promotion)s+="="+"PNBRQK"[m.promotion-1];
const u=doM(p,m);if(inC(p,p.turn))s+=legal(p).length?"+":"#";unM(p,m,u);return s}
function insuf(b){const l=[];for(let i=0;i<64;i++){const q=b[i];if(q&&pt(q)!==6)l.push(pt(q))}
if(!l.length)return 1;if(l.length===1&&(l[0]===2||l[0]===3))return 1;if(l.length===2&&l.every(x=>x===3))return 1;return 0}
function pkey(p){let s="";for(let i=0;i<64;i++)s+=String.fromCharCode(p.b[i]+40);return s+p.turn+p.cas.wK+p.cas.wQ+p.cas.bK+p.cas.bQ+p.ep}
function replay(us){const p=np(),rep=[pkey(p)];for(const u of us||[]){const m=legal(p).find(x=>uci(x)===u);if(!m)break;doM(p,m);rep.push(pkey(p))}return{p,rep}}
let ready=false;
async function schema(db){if(ready)return;
await db.batch([
db.prepare("CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY,name TEXT NOT NULL,name_lc TEXT NOT NULL UNIQUE,salt TEXT NOT NULL,hash TEXT NOT NULL,ava TEXT DEFAULT '♞',img TEXT,country TEXT DEFAULT '',bio TEXT DEFAULT '',created INTEGER NOT NULL,r_bullet INTEGER NOT NULL DEFAULT 300,r_blitz INTEGER NOT NULL DEFAULT 300,r_rapid INTEGER NOT NULL DEFAULT 300,r_classical INTEGER NOT NULL DEFAULT 300)"),
db.prepare("CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY,user_id TEXT NOT NULL,created INTEGER NOT NULL)"),
db.prepare("CREATE TABLE IF NOT EXISTS games (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,opp TEXT,res TEXT,why TEXT,moves TEXT,tck TEXT,cat TEXT,acc REAL,opening TEXT,note TEXT DEFAULT '',rated INTEGER DEFAULT 0,date INTEGER NOT NULL)"),
db.prepare("CREATE INDEX IF NOT EXISTS idx_games_user ON games(user_id,date DESC)"),
db.prepare("CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id)")]);
ready=true}
async function auth(env,token){if(!token)return null;
const s=await env.DB.prepare("SELECT user_id FROM sessions WHERE token=?").bind(token).first();if(!s)return null;
return await env.DB.prepare("SELECT * FROM users WHERE id=?").bind(s.user_id).first()}

export class Lobby{
constructor(st,env){this.st=st;this.env=env}
async q(){return (await this.st.storage.get("q"))||[]}
async put(q){await this.st.storage.put("q",q)}
send(ws,o){try{ws.send(JSON.stringify(o))}catch(e){}}
bcast(o){for(const ws of this.st.getWebSockets())this.send(ws,o)}
async fetch(req){const url=new URL(req.url);
if(req.headers.get("Upgrade")!=="websocket")return J({ok:1,svc:"lobby"});
const u=await auth(this.env,url.searchParams.get("token"));if(!u)return new Response("auth",{status:401});
const pair=new WebSocketPair();this.st.acceptWebSocket(pair[1]);
pair[1].serializeAttachment({uid:u.id,tab:url.searchParams.get("tab")||rid(6)});
return new Response(null,{status:101,webSocket:pair[0]})}
async webSocketMessage(ws,msg){let d;try{d=JSON.parse(msg)}catch(e){return}
const a=ws.deserializeAttachment()||{};let q=await this.q();const now=Date.now();
q=q.filter(x=>now-x.ts<30000&&x.tab!==a.tab);
if(d.t==="leave"){await this.put(q);this.bcast({t:"queue",n:q.length});return}
if(d.t!=="seek"){await this.put(q);return}
const u=await this.env.DB.prepare("SELECT * FROM users WHERE id=?").bind(a.uid).first();if(!u)return;
const tck=String(d.tck||"600+0"),cat=catOf(tck);
const me={tab:a.tab,uid:u.id,name:u.name,ava:u.ava,img:u.img,rating:u["r_"+cat]||300,tck,win:d.win==="any"?1e9:+d.win||100,rated:d.rated?1:0,ts:now};
let opp=null;
for(const x of q){if(x.tck!==me.tck||x.rated!==me.rated)continue;if(Math.abs(x.rating-me.rating)>Math.min(x.win,me.win))continue;opp=x;break}
if(!opp){q.push(me);await this.put(q);this.bcast({t:"queue",n:q.length});return}
q=q.filter(x=>x.tab!==opp.tab);await this.put(q);
const room="r"+rid(10),hc=Math.random()<.5?"w":"b",oc=hc==="w"?"b":"w";
const seed={room,tck:me.tck,rated:me.rated,players:{},moves:[],sans:[],over:null,started:false,tick:0,clock:null,inc:0,left:{}};
seed.players[hc]={uid:me.uid,name:me.name,ava:me.ava,img:me.img,rating:me.rating};
seed.players[oc]={uid:opp.uid,name:opp.name,ava:opp.ava,img:opp.img,rating:opp.rating};
try{await this.env.ROOM.get(this.env.ROOM.idFromName(room)).fetch("https://seed/init",{method:"POST",body:JSON.stringify(seed)})}catch(e){}
for(const ws of this.st.getWebSockets()){const at=ws.deserializeAttachment()||{};
if(at.tab===me.tab)this.send(ws,{t:"match",room,color:hc,opp:seed.players[oc],tck:me.tck,rated:me.rated});
if(at.tab===opp.tab)this.send(ws,{t:"match",room,color:oc,opp:seed.players[hc],tck:me.tck,rated:me.rated})}
this.bcast({t:"queue",n:q.length})}
async webSocketClose(ws){const a=ws.deserializeAttachment()||{};const q=(await this.q()).filter(x=>x.tab!==a.tab);await this.put(q);this.bcast({t:"queue",n:q.length})}
async webSocketError(ws){await this.webSocketClose(ws)}}

export class GameRoom{
constructor(st,env){this.st=st;this.env=env}
async g(){return await this.st.storage.get("g")}
async put(g){await this.st.storage.put("g",g)}
send(ws,o){try{ws.send(JSON.stringify(o))}catch(e){}}
bcast(o){for(const ws of this.st.getWebSockets())this.send(ws,o)}
view(g){return{tck:g.tck,rated:g.rated,players:g.players,moves:g.moves,sans:g.sans||[],clock:g.clock,turn:g.turn||"w",over:g.over,started:g.started,tick:g.tick,inc:g.inc||0}}
async fetch(req){const url=new URL(req.url);
if(req.method==="POST"&&url.pathname==="/init"){await this.put(await req.json());return J({ok:1})}
if(req.headers.get("Upgrade")!=="websocket")return J({ok:1,svc:"room"});
const u=await auth(this.env,url.searchParams.get("token"));if(!u)return new Response("auth",{status:401});
const g=await this.g();if(!g)return new Response("nogame",{status:404});
let color=null;
if(g.players.w&&g.players.w.uid===u.id)color="w";else if(g.players.b&&g.players.b.uid===u.id)color="b";
if(!color)return new Response("full",{status:403});
const pair=new WebSocketPair();this.st.acceptWebSocket(pair[1]);pair[1].serializeAttachment({uid:u.id,color});
g.left=g.left||{};delete g.left[color];
const tc=g.tck.split("+");
if(!g.clock)g.clock={w:(+tc[0]||600)*1000,b:(+tc[0]||600)*1000};
g.inc=(+tc[1]||0)*1000;
const live=this.st.getWebSockets().length;
if(!g.started&&live>=2){g.started=true;g.tick=Date.now();await this.put(g);await this.arm(g);this.bcast({t:"start",g:this.view(g)})}
else{await this.put(g);this.send(pair[1],{t:"state",g:this.view(g)});if(g.started)await this.arm(g)}
return new Response(null,{status:101,webSocket:pair[0]})}
async arm(g){try{await this.st.storage.deleteAlarm()}catch(e){}
if(g.over)return;
const times=[];
if(g.started&&g.clock)times.push(g.tick+g.clock[g.turn||"w"]+500);
for(const c in (g.left||{}))times.push(g.left[c]+60000);
if(times.length)await this.st.storage.setAlarm(Math.min.apply(null,times))}
async settle(g){
if(g.over)return;
const now=Date.now();
for(const c in (g.left||{})){if(now-g.left[c]>=60000){await this.finish(g,{res:c==="w"?"b":"w",why:"leave"});return}}
if(!g.started||!g.clock)return;
if(g.clock[g.turn]-(now-g.tick)<=0){g.clock[g.turn]=0;await this.finish(g,{res:g.turn==="w"?"b":"w",why:"flag"})}}
async webSocketMessage(ws,msg){let d;try{d=JSON.parse(msg)}catch(e){return}
const g=await this.g();if(!g)return;const a=ws.deserializeAttachment()||{};
await this.settle(g);
if(g.over){this.send(ws,{t:"state",g:this.view(g)});return}
if(d.t==="ping"||d.t==="bye"){this.send(ws,{t:"state",g:this.view(g)});return}
if(d.t==="resign"){await this.finish(g,{res:a.color==="w"?"b":"w",why:"resign"});return}
if(d.t==="draw?"){g.draw=a.color;await this.put(g);this.bcast({t:"draw?",from:a.color});return}
if(d.t==="draw-"&&g.draw&&g.draw!==a.color){g.draw=null;await this.put(g);this.bcast({t:"draw-"});return}
if(d.t==="draw+"&&g.draw&&g.draw!==a.color){await this.finish(g,{res:"draw",why:"agree"});return}
if(d.t!=="move"||!g.started||g.turn!==a.color)return;
const rp=replay(g.moves),p=rp.p,L=legal(p),m=L.find(x=>uci(x)===d.u);
if(!m){this.send(ws,{t:"illegal"});return}
const s=san(p,m),mover=g.turn;
g.clock[mover]=Math.max(0,g.clock[mover]-(Date.now()-g.tick))+g.inc;g.tick=Date.now();
doM(p,m);g.moves.push(d.u);g.sans=(g.sans||[]).concat(s);g.turn=p.turn;g.draw=null;
rp.rep.push(pkey(p));
const nl=legal(p);let st=null;
if(!nl.length)st=inC(p,p.turn)?{res:p.turn==="w"?"b":"w",why:"mate"}:{res:"draw",why:"stale"};
else if(p.half>=100)st={res:"draw",why:"50"};
else if(rp.rep.filter(x=>x===pkey(p)).length>=3)st={res:"draw",why:"rep"};
else if(insuf(p.b))st={res:"draw",why:"mat"};
await this.put(g);
if(st)await this.finish(g,st);
else{await this.arm(g);this.bcast({t:"move",u:d.u,san:s,clock:g.clock,turn:g.turn,tick:g.tick})}}
async alarm(){const g=await this.g();if(!g)return;await this.settle(g);await this.put(g);await this.arm(g)}
async finish(g,st){if(g.over)return;g.over=st;g.tick=Date.now();await this.put(g);
try{await this.st.storage.deleteAlarm()}catch(e){}
this.bcast({t:"over",over:st,g:this.view(g)});
try{await this.save(g,st)}catch(e){}}
async save(g,st){const W=g.players.w,B=g.players.b;if(!W||!B)return;
const cat=catOf(g.tck),moves=JSON.stringify(g.sans||[]),now=Date.now();
const wr=st.res==="draw"?"draw":st.res==="w"?"win":"loss",br=st.res==="draw"?"draw":st.res==="b"?"win":"loss";
const dw=await this.delta(g,W.uid,cat,wr,B.rating),db=await this.delta(g,B.uid,cat,br,W.rating);
await this.env.DB.batch([
this.env.DB.prepare("INSERT OR IGNORE INTO games (id,user_id,opp,res,why,moves,tck,cat,acc,opening,note,rated,date) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(g.room+"w",W.uid,B.name,wr,st.why,moves,g.tck,cat,null,"","",g.rated?1:0,now),
this.env.DB.prepare("INSERT OR IGNORE INTO games (id,user_id,opp,res,why,moves,tck,cat,acc,opening,note,rated,date) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(g.room+"b",B.uid,W.name,br,st.why,moves,g.tck,cat,null,"","",g.rated?1:0,now),
this.env.DB.prepare("UPDATE users SET r_"+cat+"=? WHERE id=?").bind(dw,W.uid),
this.env.DB.prepare("UPDATE users SET r_"+cat+"=? WHERE id=?").bind(db,B.uid)])}
async delta(g,uid,cat,res,oppR){
const u=await this.env.DB.prepare("SELECT * FROM users WHERE id=?").bind(uid).first();if(!u)return 300;
const cur=u["r_"+cat]||300;
if(!g.rated||res==="draw")return cur;
const c=await this.env.DB.prepare("SELECT COUNT(*) AS n FROM games WHERE user_id=? AND rated=1").bind(uid).first();
const big=((c&&c.n)||0)<7,diff=Math.abs(cur-(oppR||300)),step=big?(diff>=100?20:16):(diff>=100?10:8);
return cl(cur+(res==="win"?step:-step),100,3500)}
async webSocketClose(ws){const g=await this.g();if(!g||g.over)return;
const a=ws.deserializeAttachment()||{};
if(!g.started)return;
g.left=g.left||{};g.left[a.color]=Date.now();await this.put(g);
this.bcast({t:"away",color:a.color});await this.arm(g)}
async webSocketError(ws){await this.webSocketClose(ws)}}

export async function onRequest(ctx){
const {request,env}=ctx,url=new URL(request.url);
if(request.method==="OPTIONS")return new Response(null,{status:204});
if(!env.DB)return J({error:"DB binding missing"},500);
try{await schema(env.DB)}catch(e){return J({error:"schema",detail:String(e.message||e)},500)}
let seg=ctx.params.path;if(typeof seg==="string")seg=seg.split("/");seg=(seg||[]).filter(Boolean);
if(seg[0]==="ws"){
if(seg[1]==="lobby"){if(!env.LOBBY)return J({error:"LOBBY binding missing"},500);return env.LOBBY.get(env.LOBBY.idFromName("lobby")).fetch(request)}
if(seg[1]==="room"){if(!env.ROOM)return J({error:"ROOM binding missing"},500);return env.ROOM.get(env.ROOM.idFromName(seg[2]||"x")).fetch(request)}
return J({error:"route"},404)}
const route=seg.join("/"),M=request.method;
let body={};if(M==="POST"||M==="PATCH"){try{body=await request.json()}catch(e){}}
try{
if(route==="register"&&M==="POST"){
const name=String(body.name||"").trim(),pass=String(body.pass||"");
if(name.length<2||name.length>18)return J({error:"name"},400);
if(pass.length<4)return J({error:"pass"},400);
const lc=name.toLowerCase();
if(await env.DB.prepare("SELECT id FROM users WHERE name_lc=?").bind(lc).first())return J({error:"taken"},409);
const id="u"+rid(14),salt=rid(16),hash=await sha(salt+":"+pass);
await env.DB.prepare("INSERT INTO users (id,name,name_lc,salt,hash,ava,img,country,bio,created) VALUES (?,?,?,?,?,?,?,?,?,?)")
.bind(id,name,lc,salt,hash,String(body.ava||"♞").slice(0,8),typeof body.img==="string"&&body.img.length<300000?body.img:null,String(body.country||"").slice(0,40),String(body.bio||"").slice(0,80),Date.now()).run();
const token=rid(40);
await env.DB.prepare("INSERT INTO sessions (token,user_id,created) VALUES (?,?,?)").bind(token,id,Date.now()).run();
return J({token,user:pub(await env.DB.prepare("SELECT * FROM users WHERE id=?").bind(id).first())})}
if(route==="login"&&M==="POST"){
const u=await env.DB.prepare("SELECT * FROM users WHERE name_lc=?").bind(String(body.name||"").trim().toLowerCase()).first();
if(!u||await sha(u.salt+":"+String(body.pass||""))!==u.hash)return J({error:"bad"},401);
const token=rid(40);
await env.DB.prepare("INSERT INTO sessions (token,user_id,created) VALUES (?,?,?)").bind(token,u.id,Date.now()).run();
return J({token,user:pub(u)})}
if(route==="leaders"&&M==="GET"){
const cat=CATS.includes(url.searchParams.get("cat"))?url.searchParams.get("cat"):"blitz";
const r=await env.DB.prepare("SELECT id,name,ava,img,r_"+cat+" AS rating,(SELECT COUNT(*) FROM games g WHERE g.user_id=u.id AND g.rated=1) AS games,(SELECT COUNT(*) FROM games g WHERE g.user_id=u.id AND g.rated=1 AND g.res='win') AS wins FROM users u ORDER BY rating DESC,wins DESC LIMIT 100").all();
return J({cat,list:r.results||[]})}
if(route==="logout"&&M==="POST"){const h=request.headers.get("authorization")||"",tk=h.startsWith("Bearer ")?h.slice(7):"";
if(tk)await env.DB.prepare("DELETE FROM sessions WHERE token=?").bind(tk).run();return J({ok:1})}
const tk=(request.headers.get("authorization")||"").replace(/^Bearer /,"")||url.searchParams.get("token")||"";
const u=await auth(env,tk);if(!u)return J({error:"auth"},401);
if(route==="me"&&M==="GET"){
const g=await env.DB.prepare("SELECT id,opp,res,why,moves,tck,cat,acc,opening,note,rated,date FROM games WHERE user_id=? ORDER BY date DESC LIMIT 300").bind(u.id).all();
return J({user:pub(u),games:(g.results||[]).map(x=>Object.assign({},x,{moves:JSON.parse(x.moves||"[]"),rated:!!x.rated,srv:1}))})}
if(route==="me"&&M==="PATCH"){const p={};
if(typeof body.name==="string"){const nm=body.name.trim();if(nm.length<2||nm.length>18)return J({error:"name"},400);
if(nm.toLowerCase()!==u.name_lc&&await env.DB.prepare("SELECT id FROM users WHERE name_lc=?").bind(nm.toLowerCase()).first())return J({error:"taken"},409);
p.name=nm;p.name_lc=nm.toLowerCase()}
if(typeof body.ava==="string")p.ava=body.ava.slice(0,8);
if(body.img===null)p.img=null;else if(typeof body.img==="string"&&body.img.length<300000)p.img=body.img;
if(typeof body.country==="string")p.country=body.country.slice(0,40);
if(typeof body.bio==="string")p.bio=body.bio.slice(0,80);
const ks=Object.keys(p);
if(ks.length)await env.DB.prepare("UPDATE users SET "+ks.map(k=>k+"=?").join(",")+" WHERE id=?").bind(...ks.map(k=>p[k]),u.id).run();
return J({user:pub(await env.DB.prepare("SELECT * FROM users WHERE id=?").bind(u.id).first())})}
if(route==="password"&&M==="POST"){
if(await sha(u.salt+":"+String(body.old||""))!==u.hash)return J({error:"bad"},401);
const np2=String(body.next||"");if(np2.length<4)return J({error:"pass"},400);
const salt=rid(16);
await env.DB.prepare("UPDATE users SET salt=?,hash=? WHERE id=?").bind(salt,await sha(salt+":"+np2),u.id).run();
await env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(u.id).run();return J({ok:1})}
if(route==="note"&&M==="POST"){await env.DB.prepare("UPDATE games SET note=? WHERE id=? AND user_id=?").bind(String(body.note||"").slice(0,500),String(body.id||""),u.id).run();return J({ok:1})}
if(route==="game"&&M==="DELETE"){await env.DB.prepare("DELETE FROM games WHERE id=? AND user_id=?").bind(String(url.searchParams.get("id")||""),u.id).run();return J({ok:1})}
return J({error:"route"},404);
}catch(e){return J({error:"server",detail:String(e&&e.message||e)},500)}}
