(function(){
"use strict";
const TK="vo.token",TAB=Math.random().toString(36).slice(2,9);
const TCS=[{k:"60+0",n:"1+0",c:"bullet"},{k:"180+0",n:"3+0",c:"blitz"},{k:"180+2",n:"3+2",c:"blitz"},{k:"300+0",n:"5+0",c:"blitz"},{k:"600+0",n:"10+0",c:"rapid"},{k:"900+10",n:"15+10",c:"rapid"},{k:"1800+0",n:"30+0",c:"classical"}];
const tok=()=>{try{return localStorage.getItem(TK)||""}catch(e){return""}};
const setTok=v=>{try{v?localStorage.setItem(TK,v):localStorage.removeItem(TK)}catch(e){}};
const rd=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let live=false,ws=null,room=null,myColor="w",seeking=false,seekT0=0,seekTimer=null,tickInt=null,srvClock=null,srvTick=0,srvInc=0,oppMeta=null,curTck="600+0",curRated=1,pendingDraw=false;
const M={tck:"600+0",win:"100",rated:1};
try{Object.assign(M,rd("vo.mm",{}))}catch(e){}
const saveM=()=>wr("vo.mm",M);
function api(p,m,b){const h={"content-type":"application/json"};if(tok())h.authorization="Bearer "+tok();
return fetch("/api/"+p,{method:m||"GET",headers:h,body:b?JSON.stringify(b):undefined,cache:"no-store"})
.then(r=>r.json().catch(()=>null).then(j=>{if(!r.ok)throw new Error((j&&j.error)||("HTTP "+r.status));return j}))}
const say=(m,k)=>{try{toast(m,k||"")}catch(e){}};
function mirror(u,games){const L=rd("vo.accounts",[]),i=L.findIndex(x=>x.id===u.id);
const rec={id:u.id,name:u.name,ava:u.ava,img:u.img,country:u.country,bio:u.bio,created:u.created,ratings:u.ratings,srv:1};
if(i>=0)L[i]=Object.assign(L[i],rec);else L.push(rec);
wr("vo.accounts",L);try{localStorage.setItem("vo.session",u.id)}catch(e){}
if(games){const key="vo.games."+u.id,loc=rd(key,[]),map={};
games.forEach(g=>map[g.id]=g);loc.forEach(g=>{if(!map[g.id])map[g.id]=g});
wr(key,Object.keys(map).map(k=>map[k]).sort((a,b)=>b.date-a.date))}
try{renderProfile();renderGames();renderHome();paintAva(document.getElementById("btnAva"),me())}catch(e){}}
async function pull(reload){if(!tok())return;const j=await api("me");mirror(j.user,j.games);
if(reload&&!sessionStorage.getItem("vo.mp.sync")){sessionStorage.setItem("vo.mp.sync","1");location.reload()}}
function wsUrl(p){const l=location;return (l.protocol==="https:"?"wss://":"ws://")+l.host+"/api/ws/"+p}
function openLobby(){closeWs();
ws=new WebSocket(wsUrl("lobby?token="+encodeURIComponent(tok())+"&tab="+TAB));
ws.onopen=()=>{sendSeek()};
ws.onmessage=e=>{let d;try{d=JSON.parse(e.data)}catch(x){return}
if(d.t==="queue"){const el=document.getElementById("mmQ");if(el)el.textContent=d.n}
if(d.t==="match"){stopSeek();openRoom(d.room,d.color,d.opp,d.tck,d.rated)}};
ws.onclose=()=>{if(seeking){stopSeek();say("Связь с сервером потеряна","bad")}};
ws.onerror=()=>{}}
function closeWs(){try{if(ws){ws.onclose=null;ws.close()}}catch(e){}ws=null}
function sendSeek(){if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:"seek",tck:M.tck,win:M.win,rated:M.rated}))}
function openRoom(code,color,opp,tck,rated){
myColor=color;oppMeta=opp;curTck=tck;curRated=rated;
room=new WebSocket(wsUrl("room/"+code+"?token="+encodeURIComponent(tok())));
room.onmessage=e=>{let d;try{d=JSON.parse(e.data)}catch(x){return}onRoom(d)};
room.onclose=()=>{if(G.mode==="net"&&!over){say("Соединение закрыто","warn")}};
room.onerror=()=>{}}
function rsend(o){try{if(room&&room.readyState===1)room.send(JSON.stringify(o))}catch(e){}}
function beginNet(g){
clearTimeout(botTimer);botBusy=false;over=null;sel=null;arrow=null;pendingPromo=null;drawPending=false;pendingDraw=false;
pauseUser=false;pauseNav=false;started=true;epoch++;
P=newPos();HIST=[];cur=-1;REP=[C.key(P)];
(g.moves||[]).forEach((u,i)=>{const m=legal(P).find(x=>uci(x)===u);if(!m)return;
HIST.push({move:m,san:(g.sans&&g.sans[i])||toSAN(P,m),uci:u,badge:null});doMove(P,m);cur++;REP.push(C.key(P))});
refreshLegal();G.mode="net";G.side=myColor;G.savedId=null;
flipped=myColor==="b";lastEval=0;
S.tc=parseInt(curTck,10)||600;
srvClock=g.clock||{w:S.tc*1000,b:S.tc*1000};srvTick=g.tick||Date.now();srvInc=g.inc||0;
clock={w:Math.ceil(srvClock.w/1000),b:Math.ceil(srvClock.b/1000)};
go("play");fitBoard();renderBoard();startTick();
setStatus(P.turn===myColor?"Ваш ход":"Ход соперника","play");
say("Соперник: "+(oppMeta?oppMeta.name:"?")+" ("+(oppMeta?oppMeta.rating:300)+")","ok")}
function startTick(){stopTick();tickInt=setInterval(()=>{
if(G.mode!=="net"||over)return;
pauseUser=false;pauseNav=false;
const v=document.getElementById("pauseVeil");if(v)v.classList.remove("on");
if(!srvClock)return;const el=Date.now()-srvTick;
const w=myTurnNow()==="w"?srvClock.w-el:srvClock.w,b=myTurnNow()==="b"?srvClock.b-el:srvClock.b;
clock={w:Math.max(0,Math.ceil(w/1000)),b:Math.max(0,Math.ceil(b/1000))};
try{renderClocks()}catch(e){}},250)}
function stopTick(){if(tickInt){clearInterval(tickInt);tickInt=null}}
function myTurnNow(){return (HIST.length%2===0)?"w":"b"}
function onRoom(d){
if(d.t==="start"){beginNet(d.g);return}
if(d.t==="state"){if(G.mode!=="net")beginNet(d.g);else{srvClock=d.g.clock;srvTick=d.g.tick;srvInc=d.g.inc||0;if(d.g.over)netOver(d.g.over,d.g)}return}
if(d.t==="move"){
const m=LEGA.find(x=>uci(x)===d.u);if(!m)return;
srvClock=d.clock;srvTick=d.tick;
applyMove(m);
clock={w:Math.ceil(d.clock.w/1000),b:Math.ceil(d.clock.b/1000)};renderClocks();
setStatus(P.turn===myColor?"Ваш ход":"Ход соперника","play");return}
if(d.t==="over"){netOver(d.over,d.g);return}
if(d.t==="draw?"){if(d.from===myColor)return;pendingDraw=true;
const box=document.getElementById("mbox");
box.innerHTML="<h3>Ничья</h3><p>Соперник предлагает ничью.</p><div class='ess'><button class='btn pri' id='mpDy'>Принять</button><button class='btn' id='mpDn'>Отклонить</button></div>";
document.getElementById("modal").classList.add("on");
box.querySelector("#mpDy").onclick=()=>{document.getElementById("modal").classList.remove("on");pendingDraw=false;rsend({t:"draw+"})};
box.querySelector("#mpDn").onclick=()=>{document.getElementById("modal").classList.remove("on");pendingDraw=false;rsend({t:"draw-"})};return}
if(d.t==="draw-"){pendingDraw=false;say("Ничья отклонена","warn");return}
if(d.t==="away"){say("Соперник отключился — ждём 60 с","warn");return}
if(d.t==="illegal"){say("Ход отклонён сервером","bad");renderBoard();return}}
function netOver(st,g){
if(over)return;stopTick();clearTimeout(botTimer);botBusy=false;
const why={mate:"Мат",flag:"Время вышло",resign:"Сдача",agree:"Ничья по соглашению",stale:"Пат — ничья","50":"Ничья: 50 ходов",rep:"Ничья: повторение",mat:"Ничья: мало материала"}[st.why]||st.why;
const res=st.res==="draw"?"draw":(st.res===myColor?"win":"loss");
over={res:res==="win"?"win":res==="loss"?"loss":"draw",why:why+(st.res==="draw"?"":(res==="win"?" — вы победили":" — вы проиграли"))};
try{stopClock()}catch(e){}
renderBoard();setStatus(over.why,res==="draw"?"half":"check");
say(over.why,res==="win"?"ok":res==="loss"?"bad":"warn");
if(HIST.length){const rec={id:"n"+Date.now(),date:Date.now(),opp:oppMeta?oppMeta.name:"Соперник",res,why:over.why,
moves:HIST.map(h=>h.san),tc:S.tc,acc:null,opening:detectOpening(),side:myColor,note:"",demo:false,srv:1,rated:!!curRated};
const key="vo.games."+(me()?me().id:"guest"),a=rd(key,[]);a.unshift(rec);wr(key,a);
try{renderGames()}catch(e){}}
pull(false).catch(()=>{});
const box=document.getElementById("mbox");
box.innerHTML="<h3>"+over.why+"</h3><p>"+HIST.length+" · "+detectOpening()+"</p><div class='ess'><button class='btn pri' id='mpAgain'>Новый поиск</button><button class='btn' id='mpClose'>Закрыть</button></div>";
document.getElementById("modal").classList.add("on");
box.querySelector("#mpAgain").onclick=()=>{document.getElementById("modal").classList.remove("on");leaveNet();go("online");startSeek()};
box.querySelector("#mpClose").onclick=()=>{document.getElementById("modal").classList.remove("on");leaveNet();go("online")}}
function leaveNet(){stopTick();try{if(room){room.onclose=null;room.close()}}catch(e){}room=null;
if(G.mode==="net"){G.mode=S.mode==="watch"?"self":S.mode;over=null;renderBoard()}}
function startSeek(){if(!tok()){say("Сначала войдите в аккаунт","warn");go("profile");return}
seeking=true;seekT0=Date.now();overlay(true);openLobby();
seekTimer=setInterval(()=>{const el=Math.floor((Date.now()-seekT0)/1000);
const w=M.win==="any"?1e9:+M.win,r=myRating();
const range=el>26||M.win==="any"?"любая":el>12?(r-Math.min(100,w))+"–"+(r+Math.min(100,w)):(r-Math.min(50,w))+"–"+(r+Math.min(50,w));
const m=document.getElementById("skMeta");if(m)m.innerHTML="Время: <b>"+tcName(M.tck)+"</b> · Диапазон: <b>"+range+"</b><br>Рейтинг: <b>"+r+"</b> · Ожидание: <b>"+el+"s</b>";
sendSeek()},1000)}
function stopSeek(){seeking=false;clearInterval(seekTimer);seekTimer=null;overlay(false);closeWs()}
function myRating(){const m=me(),c=catOfTck(M.tck);return m&&m.ratings?(m.ratings[c]||300):300}
function catOfTck(k){const t=TCS.find(x=>x.k===k);return t?t.c:"blitz"}
function tcName(k){const t=TCS.find(x=>x.k===k);return t?t.n:k}
function overlay(on){let el=document.getElementById("mpSeek");
if(!on){if(el)el.remove();return}
if(el)return;
el=document.createElement("div");el.id="mpSeek";
el.style.cssText="position:fixed;inset:0;z-index:250;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.9);backdrop-filter:blur(6px)";
el.innerHTML='<div style="text-align:center;max-width:380px;width:100%"><div style="width:58px;height:58px;margin:0 auto 16px;border:4px solid var(--over);border-top-color:var(--a1);border-radius:50%;animation:mpspin 1s linear infinite"></div><h3 style="font-size:19px;margin-bottom:6px">Ищем соперника…</h3><div id="skMeta" class="mono" style="font-size:12px;line-height:1.7;color:var(--dim);margin-bottom:16px"></div><div class="hint" style="margin-bottom:14px">В очереди: <b id="mmQ">0</b></div><button class="btn dg w" id="mpCancel">Отменить поиск</button></div>';
document.body.appendChild(el);
if(!document.getElementById("mpSpinStyle")){const s=document.createElement("style");s.id="mpSpinStyle";s.textContent="@keyframes mpspin{to{transform:rotate(360deg)}}";document.head.appendChild(s)}
document.getElementById("mpCancel").onclick=()=>{stopSeek();say("Поиск отменён","warn")}}
function paintOnline(){const sec=document.getElementById("s-online");if(!sec)return;
const pb=sec.querySelector(".pb");if(!pb)return;
pb.innerHTML='<div class="note ok" id="mpSrv">Сервер подключён. Подбор идёт среди всех игроков онлайн.</div>'+
'<div class="crow"><div class="clab"><span>Контроль времени</span></div><div class="tcgrid" id="mpTC" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px"></div></div>'+
'<div class="crow"><div class="clab"><span>Разница рейтинга</span></div><div class="seg" id="mpWin"><button data-w="50">±50</button><button data-w="100">±100</button><button data-w="any">Любая</button></div></div>'+
'<div class="tog"><span>Рейтинговая партия</span><button class="sw" id="mpRated"></button></div>'+
'<div class="kv" id="mpK"></div>'+
'<button class="btn pri w" id="mpFind" style="padding:13px">Найти игру</button>'+
'<div class="hint" id="mpHint"></div>';
const tc=document.getElementById("mpTC");
tc.innerHTML=TCS.map(x=>'<button data-k="'+x.k+'" style="padding:9px 4px;border-radius:9px;background:var(--pitch);border:1px solid var(--line2);display:flex;flex-direction:column;align-items:center;gap:2px"><b class="mono" style="font-size:15px">'+x.n+'</b><span class="mono" style="font-size:9px;color:var(--dim2);text-transform:uppercase">'+x.c+'</span></button>').join("");
tc.onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;M.tck=b.dataset.k;saveM();paintOnline()};
tc.querySelectorAll("[data-k]").forEach(b=>{if(b.dataset.k===M.tck){b.style.borderColor="var(--a1)";b.querySelector("b").style.color="var(--a1)"}});
const wn=document.getElementById("mpWin");
wn.querySelectorAll("button").forEach(b=>{b.classList.toggle("on",b.dataset.w===M.win);
b.onclick=()=>{M.win=b.dataset.w;saveM();paintOnline()}});
const rt=document.getElementById("mpRated");rt.classList.toggle("on",!!M.rated);
rt.onclick=()=>{M.rated=M.rated?0:1;saveM();paintOnline()};
document.getElementById("mpK").innerHTML='<div class="kpi"><div class="k">Ваш рейтинг</div><div class="v">'+myRating()+'</div></div><div class="kpi" style="--kc:var(--a2)"><div class="k">'+catOfTck(M.tck)+'</div><div class="v" style="font-size:15px">'+tcName(M.tck)+'</div></div>';
document.getElementById("mpFind").onclick=()=>startSeek();
document.getElementById("mpHint").textContent=tok()?"Подбор соединяет двух живых игроков с одинаковым контролем времени и совместимым рейтингом.":"Войдите в аккаунт на вкладке «Профиль», чтобы искать игру."}
function paintAuth(){const gate=document.getElementById("profGate");if(!gate)return;
let box=document.getElementById("mpAuth");
if(tok()){if(box)box.remove();return}
if(box)return;
box=document.createElement("div");box.id="mpAuth";box.className="panel";box.style.marginBottom="13px";
box.innerHTML='<div class="ph"><h2>Сетевой аккаунт</h2></div><div class="pb ctl">'+
'<div class="seg" id="mpTab"><button data-t="reg" class="on">Регистрация</button><button data-t="log">Вход</button></div>'+
'<div class="crow"><div class="clab"><span>Ник</span></div><input type="text" id="mpN" maxlength="18" placeholder="Knight_88"></div>'+
'<div class="crow"><div class="clab"><span>Пароль</span></div><input type="password" id="mpP" maxlength="64"></div>'+
'<div class="crow" id="mpP2row"><div class="clab"><span>Повторите пароль</span></div><input type="password" id="mpP2" maxlength="64"></div>'+
'<div class="hint" id="mpMsg"></div>'+
'<button class="btn pri w" id="mpGo" style="padding:11px">Создать аккаунт</button>'+
'<div class="hint">Ник должен быть свободен. Старт 300 ELO. Аккаунт общий для всех устройств.</div></div>';
gate.parentNode.insertBefore(box,gate);
let mode="reg";
const tabs=box.querySelectorAll("#mpTab button");
tabs.forEach(b=>b.onclick=()=>{mode=b.dataset.t;tabs.forEach(x=>x.classList.toggle("on",x===b));
document.getElementById("mpP2row").style.display=mode==="reg"?"":"none";
document.getElementById("mpGo").textContent=mode==="reg"?"Создать аккаунт":"Войти"});
document.getElementById("mpGo").onclick=async()=>{
const n=document.getElementById("mpN").value.trim(),p=document.getElementById("mpP").value,p2=document.getElementById("mpP2").value;
const msg=document.getElementById("mpMsg");
if(n.length<2){msg.textContent="Ник минимум 2 символа";return}
if(p.length<4){msg.textContent="Пароль минимум 4 символа";return}
if(mode==="reg"&&p!==p2){msg.textContent="Пароли не совпадают";return}
msg.textContent="…";
try{const j=await api(mode==="reg"?"register":"login","POST",{name:n,pass:p});
setTok(j.token);mirror(j.user,[]);await pull(true)}
catch(e){const m=e.message;
msg.textContent=m==="taken"?"Ник занят":m==="bad"?"Неверный ник или пароль":m==="name"?"Ник 2–18 символов":m==="pass"?"Пароль от 4 символов":"Ошибка: "+m}};
document.getElementById("mpP").onkeydown=e=>{if(e.key==="Enter")document.getElementById("mpGo").click()}}
function paintLogout(){const body=document.getElementById("profBody");if(!body)return;
let b=document.getElementById("mpOut");
if(!tok()||!me()||!me().srv){if(b)b.remove();return}
if(b)return;
b=document.createElement("button");b.id="mpOut";b.className="btn w";b.style.marginTop="8px";b.textContent="Выйти из сетевого аккаунта";
b.onclick=async()=>{try{await api("logout","POST")}catch(e){}setTok("");sessionStorage.removeItem("vo.mp.sync");
try{localStorage.removeItem("vo.session")}catch(e){}location.reload()};
const ess=body.querySelector(".ess");if(ess&&ess.parentNode)ess.parentNode.appendChild(b)}
function addLeaders(){
if(document.getElementById("s-leaders"))return;
try{I18N.ru.lead="Лидеры";I18N.en.lead="Leaders"}catch(e){}
const sec=document.createElement("section");sec.className="screen";sec.id="s-leaders";
sec.innerHTML='<div class="wrap"><div class="panel"><div class="ph"><h2>Таблица лидеров</h2><span class="grow"></span><span class="n" id="ldN">0</span></div><div class="pb">'+
'<div class="seg" id="ldCat" style="margin-bottom:9px"><button data-c="bullet">Пуля</button><button data-c="blitz" class="on">Блиц</button><button data-c="rapid">Рапид</button><button data-c="classical">Классика</button></div>'+
'<div class="tblwrap"><table class="tbl" style="min-width:420px"><thead><tr><th style="width:34px">#</th><th>Игрок</th><th>Рейтинг</th><th>Партий</th><th>Побед</th></tr></thead><tbody id="ldRows"></tbody></table></div>'+
'<div class="empty" id="ldEmpty" style="display:none">Пока никого.</div></div></div></div>';
document.querySelector("main").appendChild(sec);
try{NAV.splice(NAV.length-1,0,["leaders","lead","i-globe"]);renderTabs()}catch(e){}
sec.querySelector("#ldCat").onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;
sec.querySelectorAll("#ldCat button").forEach(x=>x.classList.toggle("on",x===b));loadLeaders(b.dataset.c)};
loadLeaders("blitz")}
async function loadLeaders(cat){try{const j=await api("leaders?cat="+cat);
const tb=document.getElementById("ldRows");if(!tb)return;
const sid=me()?me().id:null;
tb.innerHTML=j.list.map((x,i)=>'<tr'+(x.id===sid?' class="sel"':'')+'><td class="mono" style="color:'+(i===0?"#ffd54a":i===1?"#cfd8dc":i===2?"#d8a06a":"var(--dim2)")+';font-weight:800">'+(i+1)+'</td><td><span style="display:inline-flex;align-items:center;gap:7px"><span class="ava" style="width:22px;height:22px;font-size:13px">'+(x.img?'<img src="'+x.img+'">':esc(x.ava||"♞"))+'</span>'+esc(x.name)+'</span></td><td class="mono" style="color:var(--a1);font-weight:700">'+x.rating+'</td><td class="mono">'+(x.games||0)+'</td><td class="mono">'+(x.wins||0)+'</td></tr>').join("");
document.getElementById("ldN").textContent=j.list.length;
document.getElementById("ldEmpty").style.display=j.list.length?"none":""}catch(e){}}
const _go=go;
go=function(v){_go(v);
if(G.mode==="net"){pauseUser=false;pauseNav=false;const el=document.getElementById("pauseVeil");if(el)el.classList.remove("on")}
if(v==="online")paintOnline();
if(v==="profile"){paintAuth();paintLogout()}
if(v==="leaders")loadLeaders(document.querySelector("#ldCat button.on")?document.querySelector("#ldCat button.on").dataset.c:"blitz")};
const _commit=commitMove;
commitMove=function(mv){if(G.mode!=="net")return _commit(mv);
if(over||P.turn!==myColor)return;
const use=mv.promotion?(LEGA.find(m=>m.from===mv.from&&m.to===mv.to&&m.promotion===5)||mv):mv;
sel=null;rsend({t:"move",u:uci(use)});renderBoard()};
const _start=startGame;
startGame=function(a,b){leaveNet();return _start(a,b)};
const _finish=finish;
finish=function(){if(G.mode==="net")return;return _finish()};
const _startClock=startClock;
startClock=function(){if(G.mode==="net")return;return _startClock()};
document.addEventListener("click",e=>{
const b=e.target.closest("[data-act]");if(!b||G.mode!=="net")return;
const a=b.dataset.act;
if(a==="resign"){e.stopPropagation();e.preventDefault();if(!over)rsend({t:"resign"})}
else if(a==="drawOffer"){e.stopPropagation();e.preventDefault();if(!over){pendingDraw=true;rsend({t:"draw?"});say("Ничья предложена","ok")}}
else if(a==="undo"||a==="pause"||a==="hint"){e.stopPropagation();e.preventDefault();say("Недоступно в сетевой партии","warn")}
else if(a==="nav"){e.stopPropagation();e.preventDefault()}
},true);
async function boot(){
try{const r=await fetch("/api/leaders?cat=blitz",{cache:"no-store"});live=r.ok}catch(e){live=false}
if(!live)return;
if(tok()){try{await pull(true)}catch(e){setTok("")}}
addLeaders();paintOnline();paintAuth();paintLogout();
const st=document.getElementById("onlineStatus");if(st){st.className="note ok";st.innerHTML="<b>Сервер подключён.</b> Подбор соединяет живых игроков."}
const fb=document.querySelector('[data-act="findGame"]');if(fb){fb.disabled=false;fb.onclick=()=>{go("online");startSeek()}}
setInterval(()=>{if(tok()&&!seeking&&G.mode!=="net")pull(false).catch(()=>{})},45000);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&seeking)stopSeek()});
window.addEventListener("beforeunload",()=>{if(seeking)stopSeek();if(room)rsend({t:"bye"})})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
