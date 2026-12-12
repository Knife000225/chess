(function(){
"use strict";
var TK="vo.token",TAB=Math.random().toString(36).slice(2,9);
var MAP={bullet:"60+0",blitz:"180+0",rapid:"600+0",classical:"1800+0"};
var MAT=[0,1,3,3,5,9,0];
var live=false,ws=null,room=null,myColor="w",oppMeta=null,curTck="600+0",curRated=1;
var seeking=false,seekT0=0,seekTimer=null,tickInt=null,srvClock=null,srvTick=0,srvInc=0,netOverData=null;
var M={tck:"600+0",win:"100",rated:1};
function sq(i){return "abcdefgh"[i&7]+(8-(i>>3))}
function uci(m){return sq(m.from)+sq(m.to)+(m.promotion?"pnbrqk"[m.promotion-1]:"")}
function pt(p){return p>8?p-8:p}
function pc(p){return p>8?"b":(p>0?"w":null)}
try{var sm=localStorage.getItem("vo.mm");if(sm)Object.assign(M,JSON.parse(sm))}catch(e){}
var VX={mod:null,ok:false,engine:"vort"};
try{var se=localStorage.getItem("vo.engine");if(se)VX.engine=se}catch(e){}
function saveM(){try{localStorage.setItem("vo.mm",JSON.stringify(M))}catch(e){}}
function tok(){try{return localStorage.getItem(TK)||""}catch(e){return""}}
function setTok(v){try{v?localStorage.setItem(TK,v):localStorage.removeItem(TK)}catch(e){}}
function rd(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function api(p,m,b){var h={"content-type":"application/json"};if(tok())h.authorization="Bearer "+tok();
return fetch("/api/"+p,{method:m||"GET",headers:h,body:b?JSON.stringify(b):undefined,cache:"no-store"})
.then(function(r){return r.json().catch(function(){return null}).then(function(j){if(!r.ok)throw new Error((j&&j.error)||("HTTP "+r.status));return j})})}
function say(m,k){try{toast(m,k||"")}catch(e){}}
function catOf(k){var e=String(k||"600+0").split("+"),v=(+e[0]||600)+40*(+e[1]||0);return v<180?"bullet":v<600?"blitz":v<1800?"rapid":"classical"}
function tcName(k){var p=String(k).split("+");return Math.floor((+p[0]||0)/60)+":"+String((+p[0]||0)%60).padStart(2,"0")+(+p[1]?"+"+p[1]:"")}
function myRating(c){var m=me();return m&&m.ratings?(m.ratings[c||catOf(M.tck)]||300):300}
function isNet(){return G.mode==="net"}
function syncM(){M.tck=MAP[S.cat]||"600+0";M.win=S.win||"100";M.rated=S.rated?1:0;saveM()}
function mirror(u,games){
var L=rd("vo.accounts",[]),i=-1,k;for(k=0;k<L.length;k++)if(L[k].id===u.id)i=k;
var rec={id:u.id,name:u.name,ava:u.ava,img:u.img,country:u.country,bio:u.bio,created:u.created,ratings:u.ratings,srv:1};
if(i>=0){for(var p in rec)L[i][p]=rec[p]}else L.push(rec);
wr("vo.accounts",L);try{localStorage.setItem("vo.session",u.id)}catch(e){}
if(games&&games.length!=null){var key="vo.games."+u.id,loc=rd(key,[]),map={},j;
for(j=0;j<games.length;j++)map[games[j].id]=games[j];
for(j=0;j<loc.length;j++)if(!map[loc[j].id])map[loc[j].id]=loc[j];
var out=[];for(var id in map)out.push(map[id]);
out.sort(function(a,b){return b.date-a.date});wr(key,out)}
try{renderProfile();renderGames();renderHome();paintAva(document.getElementById("btnAva"),me())}catch(e){}}
function pull(reload){if(!tok())return Promise.resolve();
return api("me").then(function(j){mirror(j.user,j.games);
if(reload&&!sessionStorage.getItem("vo.mp.sync")){sessionStorage.setItem("vo.mp.sync","1");location.reload()}})}
function wsUrl(p){return (location.protocol==="https:"?"wss://":"ws://")+location.host+"/api/ws/"+p}
function closeLobby(){try{if(ws){ws.onclose=null;ws.close()}}catch(e){}ws=null}
function openLobby(){closeLobby();
try{ws=new WebSocket(wsUrl("lobby?token="+encodeURIComponent(tok())+"&tab="+TAB))}catch(e){stopSeek();say("WebSocket недоступен","bad");return}
ws.onopen=function(){sendSeek()};
ws.onmessage=function(e){var d;try{d=JSON.parse(e.data)}catch(x){return}
if(d.t==="queue"){var q=document.getElementById("mpQ");if(q)q.textContent=d.n}
if(d.t==="match"){stopSeek();openRoom(d.room,d.color,d.opp,d.tck,d.rated)}};
ws.onclose=function(){if(seeking){stopSeek();say("Связь с сервером потеряна","bad")}};
ws.onerror=function(){}}
function sendSeek(){if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:"seek",tck:M.tck,win:M.win,rated:M.rated}))}
function openRoom(code,color,opp,tck,rated){
myColor=color;oppMeta=opp;curTck=tck;curRated=rated?1:0;netOverData=null;
try{room=new WebSocket(wsUrl("room/"+code+"?token="+encodeURIComponent(tok())))}catch(e){say("Не удалось открыть комнату","bad");return}
room.onmessage=function(e){var d;try{d=JSON.parse(e.data)}catch(x){return}onRoom(d)};
room.onclose=function(){if(isNet()&&!over)say("Соединение с комнатой закрыто","warn")};
room.onerror=function(){}}
function rsend(o){try{if(room&&room.readyState===1)room.send(JSON.stringify(o))}catch(e){}}
function leaveNet(){stopTick();try{if(room){room.onclose=null;room.close()}}catch(e){}room=null;netOverData=null;
if(isNet()){G.mode=S.mode;over=null;try{renderBoard()}catch(e){}}}
function stopTick(){if(tickInt){clearInterval(tickInt);tickInt=null}}
function turnNow(){return HIST.length%2===0?"w":"b"}
function startTick(){stopTick();tickInt=setInterval(function(){
if(!isNet())return;
pauseUser=false;pauseNav=false;
var v=document.getElementById("pauseVeil");if(v)v.classList.remove("on");
if(!srvClock||over)return;
var el=Date.now()-srvTick,tn=P.turn;
var w=tn==="w"?srvClock.w-el:srvClock.w,b=tn==="b"?srvClock.b-el:srvClock.b;
clock={w:Math.max(0,Math.ceil(w/1000)),b:Math.max(0,Math.ceil(b/1000))};
try{renderClocks()}catch(e){}},250)}
function beginNet(g){
try{stopClock()}catch(e){}clearTimeout(botTimer);botBusy=false;
over=null;sel=null;arrow=null;pendingPromo=null;drawPending=false;netOverData=null;
pauseUser=false;pauseNav=false;started=true;epoch++;
P=newPos();HIST=[];cur=-1;REP=[C.key(P)];
var mv=g.moves||[],sans=g.sans||[];
for(var i=0;i<mv.length;i++){var m=legal(P).find(function(x){return uci(x)===mv[i]});if(!m)break;
HIST.push({move:m,san:sans[i]||"",uci:mv[i],badge:null,cpl:null});doMove(P,m);cur++;REP.push(C.key(P))}
refreshLegal();G.mode="net";G.side=myColor;G.savedId=null;
flipped=myColor==="b";lastEval=0;S.tc=parseInt(curTck,10)||600;
srvClock=g.clock||{w:S.tc*1000,b:S.tc*1000};srvTick=g.tick||Date.now();srvInc=g.inc||0;
clock={w:Math.ceil(srvClock.w/1000),b:Math.ceil(srvClock.b/1000)};
go("play");fitBoard();renderBoard();startTick();
setStatus(P.turn===myColor?t("yourTurn"):t("botThink").replace("Vort","Соперник"),"play");
if(g.over)netOver(g.over);
else say("Соперник: "+(oppMeta?oppMeta.name:"?")+" ("+(oppMeta?oppMeta.rating:300)+")","ok")}
function onRoom(d){
if(d.t==="start"){beginNet(d.g);return}
if(d.t==="state"){if(!isNet())beginNet(d.g);else{srvClock=d.g.clock;srvTick=d.g.tick;srvInc=d.g.inc||0;if(d.g.over)netOver(d.g.over)}return}
if(d.t==="move"){
if(!isNet())return;
var m=LEGA.find(function(x){return uci(x)===d.u});if(!m)return;
srvClock=d.clock;srvTick=d.tick;
applyMove(m);
clock={w:Math.ceil(d.clock.w/1000),b:Math.ceil(d.clock.b/1000)};
try{renderClocks()}catch(e){}
setStatus(P.turn===myColor?t("yourTurn"):t("botThink").replace("Vort","Соперник"),"play");return}
if(d.t==="over"){netOver(d.over);return}
if(d.t==="draw?"){if(d.from===myColor)return;
var box=document.getElementById("mbox");
box.innerHTML="<h3>"+esc(t("draw"))+"</h3><p>Соперник предлагает ничью.</p><div class='ess'><button class='btn pri' id='mpDy'>"+esc(t("save")||"Принять")+"</button><button class='btn' id='mpDn'>"+esc(t("cancel"))+"</button></div>";
document.getElementById("modal").classList.add("on");
box.querySelector("#mpDy").onclick=function(){document.getElementById("modal").classList.remove("on");rsend({t:"draw+"})};
box.querySelector("#mpDn").onclick=function(){document.getElementById("modal").classList.remove("on");rsend({t:"draw-"})};return}
if(d.t==="draw-"){say("Ничья отклонена","warn");return}
if(d.t==="away"){say("Соперник отключился — 60 секунд на возврат","warn");return}
if(d.t==="illegal"){say("Ход отклонён сервером","bad");sel=null;renderBoard();return}}
var WHY={mate:"Мат",flag:"Время вышло",resign:"Сдача",agree:"Ничья по соглашению",stale:"Пат — ничья","50":"Ничья: 50 ходов",rep:"Ничья: повторение",mat:"Ничья: мало материала",leave:"Соперник не вернулся"};
function netOver(st){
if(!st||netOverData)return;netOverData=st;
stopTick();try{stopClock()}catch(e){}clearTimeout(botTimer);botBusy=false;drawPending=false;
var res=st.res==="draw"?"draw":(st.res===myColor?"win":"loss");
var label=(WHY[st.why]||st.why)+(st.res==="draw"?"":(res==="win"?" — вы победили":" — вы проиграли"));
over={res:res,why:label};
renderBoard();setStatus(label,res==="draw"?"half":"check");
say(label,res==="win"?"ok":res==="loss"?"bad":"warn");
pull(false).catch(function(){
if(HIST.length){var key="vo.games."+(me()?me().id:"guest"),a=rd(key,[]);
a.unshift({id:"n"+Date.now(),date:Date.now(),opp:oppMeta?oppMeta.name:"Соперник",res:res,why:label,
moves:HIST.map(function(h){return h.san}),tc:S.tc,acc:null,opening:detectOpening(),side:myColor,note:"",demo:false,srv:1,rated:!!curRated});
wr(key,a);try{renderGames();renderProfile()}catch(e){}}});
var box=document.getElementById("mbox");
box.innerHTML="<h3>"+esc(label)+"</h3><p>"+HIST.length+" · "+esc(detectOpening())+"</p><div class='ess'><button class='btn pri' id='mpAgain'>Новый поиск</button><button class='btn' id='mpClose'>"+esc(t("close"))+"</button></div>";
document.getElementById("modal").classList.add("on");
box.querySelector("#mpAgain").onclick=function(){document.getElementById("modal").classList.remove("on");leaveNet();go("online");startSeek()};
box.querySelector("#mpClose").onclick=function(){document.getElementById("modal").classList.remove("on");leaveNet();go("online")}}
function overlay(on){
var el=document.getElementById("mpSeek");
if(!on){if(el)el.remove();return}
if(el)return;
el=document.createElement("div");el.id="mpSeek";
el.style.cssText="position:fixed;inset:0;z-index:250;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.9);backdrop-filter:blur(6px)";
el.innerHTML='<div style="text-align:center;max-width:390px;width:100%"><div style="width:60px;height:60px;margin:0 auto 16px;border:4px solid var(--over);border-top-color:var(--a1);border-radius:50%;animation:mpspin 1s linear infinite"></div><h3 style="font-size:calc(19px*var(--fs));margin-bottom:6px">Ищем соперника…</h3><div id="mpMeta" class="mono" style="font-size:12px;line-height:1.7;color:var(--dim);margin-bottom:12px"></div><div class="hint" style="margin-bottom:14px">В очереди: <b id="mpQ">0</b></div><button class="btn dg w" id="mpCancel">Отменить поиск</button></div>';
document.body.appendChild(el);
if(!document.getElementById("mpSpinCss")){var s=document.createElement("style");s.id="mpSpinCss";s.textContent="@keyframes mpspin{to{transform:rotate(360deg)}}";document.head.appendChild(s)}
document.getElementById("mpCancel").onclick=function(){stopSeek();say("Поиск отменён","warn")}}
function seekInfo(){
var el=document.getElementById("mpMeta");if(!el)return;
var s=Math.floor((Date.now()-seekT0)/1000),r=myRating(),cap=M.win==="any"?1e9:+M.win;
var w=Math.min(cap,s>26?1e9:s>12?100:50);
var range=w>=1e9?"любая":(r-w)+"–"+(r+w);
el.innerHTML="Время: <b>"+tcName(M.tck)+"</b> · Диапазон: <b>"+range+"</b><br>Рейтинг: <b>"+r+"</b> · Ожидание: <b>"+s+"s</b>"}
function startSeek(){if(!tok()){say("Сначала войдите в сетевой аккаунт","warn");go("profile");return}
syncM();leaveNet();seeking=true;seekT0=Date.now();overlay(true);seekInfo();openLobby();
seekTimer=setInterval(function(){seekInfo();sendSeek()},1000)}
function stopSeek(){seeking=false;clearInterval(seekTimer);seekTimer=null;overlay(false);closeLobby()}
function prepOnline(){
syncM();
var st=document.getElementById("onlineStatus");
if(st&&live){st.className="note ok";st.innerHTML="<b>Сервер подключён.</b> Подбор соединяет двух живых игроков с одинаковой категорией времени и совместимым рейтингом."}
var fb=document.querySelector('[data-act="findGame"]');if(fb)fb.disabled=false}
function paintAuth(){
var gate=document.getElementById("profGate");if(!gate)return;
var box=document.getElementById("mpAuth");
if(tok()){if(box)box.remove();return}
if(box)return;
box=document.createElement("div");box.id="mpAuth";box.className="panel";box.style.marginBottom="13px";
var inp="width:100%;padding:7px 9px;border-radius:calc(var(--rad)*.66);background:var(--pitch);border:1px solid var(--line2);color:var(--text)";
box.innerHTML='<div class="ph"><svg class="ico" style="color:var(--a1)"><use href="#i-user"/></svg><h2>Сетевой аккаунт</h2></div><div class="pb ctl">'+
'<div class="seg" id="mpTab"><button data-t="reg" class="on">Регистрация</button><button data-t="log">Вход</button></div>'+
'<div class="crow"><div class="clab"><span>Ник</span></div><input type="text" id="mpN" maxlength="18" placeholder="Knight_88" style="'+inp+'"></div>'+
'<div class="crow"><div class="clab"><span>Пароль</span></div><input type="password" id="mpP" maxlength="64" style="'+inp+'"></div>'+
'<div class="crow" id="mpP2r"><div class="clab"><span>Повторите пароль</span></div><input type="password" id="mpP2" maxlength="64" style="'+inp+'"></div>'+
'<div class="hint" id="mpMsg"></div>'+
'<button class="btn pri w" id="mpGo" style="padding:11px">Создать аккаунт</button>'+
'<div class="hint">Ник должен быть свободен. Старт 300 ELO. Пароль хранится как хеш, аккаунт общий для всех устройств.</div></div>';
gate.parentNode.insertBefore(box,gate);
var mode="reg",tabs=box.querySelectorAll("#mpTab button");
tabs.forEach(function(b){b.onclick=function(){mode=b.dataset.t;
tabs.forEach(function(x){x.classList.toggle("on",x===b)});
document.getElementById("mpP2r").style.display=mode==="reg"?"":"none";
document.getElementById("mpGo").textContent=mode==="reg"?"Создать аккаунт":"Войти"}});
function go2(){
var n=document.getElementById("mpN").value.trim(),p=document.getElementById("mpP").value,p2=document.getElementById("mpP2").value;
var msg=document.getElementById("mpMsg");
if(n.length<2){msg.textContent="Ник минимум 2 символа";return}
if(p.length<4){msg.textContent="Пароль минимум 4 символа";return}
if(mode==="reg"&&p!==p2){msg.textContent="Пароли не совпадают";return}
msg.textContent="…";
api(mode==="reg"?"register":"login","POST",{name:n,pass:p}).then(function(j){
setTok(j.token);mirror(j.user,[]);return pull(true)}).catch(function(e){
var m=e.message;
msg.textContent=m==="taken"?"Ник занят":m==="bad"?"Неверный ник или пароль":m==="name"?"Ник 2–18 символов":m==="pass"?"Пароль от 4 символов":"Ошибка: "+m})}
document.getElementById("mpGo").onclick=go2;
document.getElementById("mpP").onkeydown=function(e){if(e.key==="Enter")go2()};
document.getElementById("mpP2").onkeydown=function(e){if(e.key==="Enter")go2()}}
function paintLogout(){
var body=document.getElementById("profBody");if(!body)return;
var b=document.getElementById("mpOut"),m=me();
if(!tok()||!m||!m.srv){if(b)b.remove();return}
if(b)return;
b=document.createElement("button");b.id="mpOut";b.className="btn w";b.style.marginTop="8px";
b.textContent="Выйти из сетевого аккаунта";
b.onclick=function(){api("logout","POST").catch(function(){}).then(function(){
setTok("");sessionStorage.removeItem("vo.mp.sync");try{localStorage.removeItem("vo.session")}catch(e){}location.reload()})};
body.appendChild(b)}
function addLeaders(){
if(document.getElementById("s-leaders"))return;
try{I18N.ru.lead="Лидеры";I18N.en.lead="Leaders";I18N.es.lead="Líderes";I18N.fr.lead="Classement";I18N.de.lead="Rangliste";I18N.pt.lead="Ranking";I18N.it.lead="Classifica";I18N.zh.lead="排行榜";I18N.ja.lead="ランキング";I18N.ko.lead="순위"}catch(e){}
var sec=document.createElement("section");sec.className="screen";sec.id="s-leaders";
sec.innerHTML='<div class="wrap"><div class="panel"><div class="ph"><svg class="ico" style="color:var(--a1)"><use href="#i-globe"/></svg><h2>Таблица лидеров</h2><span class="grow"></span><span class="n" id="ldN">0</span></div><div class="pb">'+
'<div class="seg" id="ldCat" style="margin-bottom:10px"><button data-c="bullet">Пуля</button><button data-c="blitz" class="on">Блиц</button><button data-c="rapid">Рапид</button><button data-c="classical">Классика</button></div>'+
'<div class="tblwrap"><table class="tbl" style="min-width:440px"><thead><tr><th style="width:36px">#</th><th>Игрок</th><th>Рейтинг</th><th>Партий</th><th>Побед</th></tr></thead><tbody id="ldRows"></tbody></table></div>'+
'<div class="empty" id="ldEmpty" style="display:none">Пока никого.</div></div></div></div>';
document.querySelector("main").appendChild(sec);
try{NAV.splice(NAV.length-1,0,["leaders","lead","i-globe"]);renderTabs()}catch(e){}
document.getElementById("ldCat").onclick=function(e){var b=e.target.closest("[data-c]");if(!b)return;
document.getElementById("ldCat").querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)});loadLeaders(b.dataset.c)};
loadLeaders("blitz")}
function loadLeaders(cat){
return api("leaders?cat="+cat).then(function(j){
var tb=document.getElementById("ldRows");if(!tb)return;
var sid=me()?me().id:null,html="";
for(var i=0;i<j.list.length;i++){var x=j.list[i];
var col=i===0?"#ffd54a":i===1?"#cfd8dc":i===2?"#d8a06a":"var(--dim2)";
html+='<tr'+(x.id===sid?' class="sel"':'')+'><td class="mono" style="color:'+col+';font-weight:800">'+(i+1)+'</td>'+
'<td><span style="display:inline-flex;align-items:center;gap:7px"><span class="ava" style="width:23px;height:23px;font-size:13px">'+(x.img?'<img src="'+esc(x.img)+'">':esc(x.ava||"♞"))+'</span>'+esc(x.name)+'</span></td>'+
'<td class="mono" style="color:var(--a1);font-weight:700">'+x.rating+'</td><td class="mono">'+(x.games||0)+'</td><td class="mono">'+(x.wins||0)+'</td></tr>'}
tb.innerHTML=html;
document.getElementById("ldN").textContent=j.list.length;
document.getElementById("ldEmpty").style.display=j.list.length?"none":""}).catch(function(){})}
var _go=go;
go=function(v){_go(v);
if(isNet()){pauseUser=false;pauseNav=false;var e=document.getElementById("pauseVeil");if(e)e.classList.remove("on")}
if(v==="online")prepOnline();
if(v==="profile"){paintAuth();paintLogout()}
if(v==="leaders"){var on=document.getElementById("ldCat")?document.getElementById("ldCat").querySelector("button.on"):null;loadLeaders(on?on.dataset.c:"blitz")}};
var _commit=commitMove;
commitMove=function(mv){if(!isNet())return _commit(mv);
if(over||P.turn!==myColor)return;
var use=mv.promotion?(LEGA.find(function(m){return m.from===mv.from&&m.to===mv.to&&m.promotion===5})||mv):mv;
sel=null;rsend({t:"move",u:uci(use)});renderBoard()};
var _after=afterMove;
afterMove=function(chk){
if(!isNet())return _after(chk);
setStatus(P.turn===myColor?(chk?t("check")+" "+t("yourTurn"):t("yourTurn")):t("botThink").replace("Vort","Соперник"),"play")};
var _finish=finish;
finish=function(){if(isNet()){if(netOverData)return;return}return _finish()};
var _startClock=startClock;
startClock=function(){if(isNet())return;return _startClock()};
var _saveLive=saveLive;
saveLive=function(){if(isNet())return;return _saveLive()};
var _start=startGame;
startGame=function(a,b){leaveNet();return _start(a,b)};
var _label=playerLabel;
playerLabel=function(color){
if(!isNet())return _label(color);
if(color===myColor){var m=me();return (m?esc(m.name):esc(t("guest")))+" <em>"+myRating(catOf(curTck))+"</em>"}
return esc(oppMeta?oppMeta.name:t("guest"))+" <em>"+(oppMeta?oppMeta.rating:300)+"</em>"};
var _ticker=ticker;
ticker=function(txt){
if(!isNet())return _ticker(txt);
var el=document.getElementById("ticker");if(!el)return;
el.innerHTML='<span class="pulse"></span><b>'+esc(txt)+"</b><span class='s'>│</span>Онлайн "+esc(tcName(curTck))+(curRated?" · рейтинговая":"")+"<span class='s'>│</span>"+esc(me()?me().name:t("guest"))};
var _trays=renderTrays;
renderTrays=function(){
var wv=0,bv=0,wp=[],bp=[],i;
for(i=0;i<=cur&&i<HIST.length;i++){var m=HIST[i].move;if(!m.captured)continue;
var Tp=pt(m.captured);if(pc(m.captured)==="w"){bv+=MAT[Tp];bp.push(m.captured)}else{wv+=MAT[Tp];wp.push(m.captured)}}
var top=flipped?"w":"b";
function fill(el,arr){if(!el)return;el.innerHTML="";
arr.sort(function(a,b){return MAT[pt(a)]-MAT[pt(b)]}).forEach(function(c){el.appendChild(pieceNode(c,"traypc"))})}
fill(document.getElementById("capTop"),top==="w"?wp:bp);fill(document.getElementById("capBot"),top==="w"?bp:wp);
document.getElementById("whoTop").innerHTML=playerLabel(top);document.getElementById("whoBot").innerHTML=playerLabel(top==="w"?"b":"w");
var ta=top==="w"?wv-bv:bv-wv;
var aT=document.getElementById("advTop"),aB=document.getElementById("advBot");
aT.style.display=ta>0?"":"none";aT.textContent="+"+ta;
aB.style.display=-ta>0?"":"none";aB.textContent="+"+(-ta)};
var _calc=calc;
calc=function(p,opts,info){
if(VX.ok&&VX.engine==="vortex"&&G.mode==="bot"&&!isNet()){
try{var u=VX.mod.ccall("get_best_move","string",["string","number"],[toFEN(p),6]);
if(u&&u!=="none")return Promise.resolve({uci:u,score:0,depth:6,nodes:0,ms:0,pv:[u]})}catch(e){VX.ok=false}}
return _calc(p,opts,info)};
document.addEventListener("click",function(e){
var b=e.target.closest("[data-act]");if(!b)return;
var a=b.dataset.act;
if(a==="playMenu"){e.stopPropagation();e.preventDefault();showPlayMenu();return}
if(a==="playBot"){e.stopPropagation();e.preventDefault();closePlayMenu();go("bot");return}
if(a==="playNet"){e.stopPropagation();e.preventDefault();closePlayMenu();if(live){go("online");startSeek()}else say("Сервер недоступен","bad");return}
if(a==="findGame"){e.stopPropagation();e.preventDefault();if(live){go("online");startSeek()}else say("Сервер недоступен","bad");return}
if(a==="hint"){e.stopPropagation();e.preventDefault();return}
if(a==="resign"){
e.stopPropagation();e.preventDefault();
if(over)return;
if(isNet()){rsend({t:"resign"});return}
over={res:G.mode==="bot"?"loss":(P.turn===G.side?"loss":"win"),why:t("resignedS")};finish();return}
if(!isNet())return;
if(a==="drawOffer"){e.stopPropagation();e.preventDefault();if(!over){rsend({t:"draw?"});say(t("offerSent"),"ok")}return}
if(a==="undo"||a==="pause"||a==="nav"||a==="resume"){e.stopPropagation();e.preventDefault();say("Недоступно в сетевой партии","warn");return}
},true);
document.addEventListener("click",function(e){
var b=e.target.closest("[data-act]");if(!b)return;
var a=b.dataset.act;
if(a==="win"||a==="cat"||a==="rated"){setTimeout(function(){syncM();if(curScreen==="online")prepOnline()},0)}
});
document.addEventListener("keydown",function(e){
if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
var k=e.key.toLowerCase();
if(k==="h"){e.stopPropagation();e.preventDefault();return}
if(k==="escape"&&seeking){stopSeek();return}
if(isNet()&&(k==="p"||k==="u"||k==="z"||k==="arrowleft"||k==="arrowright"||k==="home"||k==="end")){e.stopPropagation();e.preventDefault()}
},true);
function showPlayMenu(){
var ex=document.getElementById("playMenu");if(ex){ex.remove();return}
var el=document.createElement("div");el.id="playMenu";
el.style.cssText="position:fixed;inset:0;z-index:240;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.85);backdrop-filter:blur(4px)";
el.innerHTML='<div style="background:var(--bg2);border-radius:12px;padding:24px;max-width:320px;width:90%;text-align:center">'+
'<h2 style="margin:0 0 16px;font-size:20px">Играть</h2>'+
'<button class="btn pri w" data-act="playBot" style="margin-bottom:10px;padding:14px;font-size:16px">🤖 С ботом</button>'+
'<button class="btn w" data-act="playNet" style="padding:14px;font-size:16px">🌐 По сети</button>'+
'<button class="btn" style="margin-top:12px;padding:8px 16px" onclick="document.getElementById(\'playMenu\').remove()">Отмена</button></div>';
document.body.appendChild(el);
el.querySelector('[data-act="playBot"]').onclick=function(){closePlayMenu();go("bot")};
el.querySelector('[data-act="playNet"]').onclick=function(){closePlayMenu();if(live){go("online");startSeek()}else say("Сервер недоступен","bad")}}
function closePlayMenu(){var el=document.getElementById("playMenu");if(el)el.remove()}
function probeVortex(){
return new Promise(function(res){
var s=document.createElement("script");s.src="vortex.js";s.async=true;
var to=setTimeout(function(){res(false)},9000);
s.onload=function(){clearTimeout(to);
if(typeof window.VortexEngine!=="function"){res(false);return}
var p;try{p=window.VortexEngine({locateFile:function(f){return f}})}catch(e){res(false);return}
Promise.race([p,new Promise(function(_,rj){setTimeout(function(){rj(new Error("t"))},12000)})])
.then(function(mod){try{var out=mod.ccall("get_best_move","string",["string","number"],[toFEN(newPos()),4]);
if(out&&out!=="none"&&/^[a-h][1-8][a-h][1-8]/.test(out)){VX.mod=mod;VX.ok=true;res(true)}else res(false)}catch(e){res(false)}})
.catch(function(){res(false)})};
s.onerror=function(){clearTimeout(to);res(false)};
document.head.appendChild(s)})}
function boot(){
fetch("/api/leaders?cat=blitz",{cache:"no-store"}).then(function(r){live=r.ok;return r.ok?r.json():null}).then(function(j){
if(!live||!j||!Array.isArray(j.list))return;
addLeaders();paintAuth();paintLogout();prepOnline();
if(tok()){pull(true).catch(function(){setTok("")})}
setInterval(function(){if(tok()&&!seeking&&!isNet())pull(false).catch(function(){})},45000);
probeVortex().then(function(ok){if(ok)say("Vortex 1500 (C++/WASM) загружен","ok")});
}).catch(function(){live=false})}
window.addEventListener("beforeunload",function(){if(seeking)stopSeek();if(room)rsend({t:"bye"})});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
