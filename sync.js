(function(){
"use strict";
var TOK="vc.tok",ACC="vc.acc",SID="vc.sid";
function GK(id){return "vc.g."+id}
function tok(){try{return localStorage.getItem(TOK)||""}catch(e){return""}}
function setTok(v){try{if(v)localStorage.setItem(TOK,v);else localStorage.removeItem(TOK)}catch(e){}}
function rd(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var alive=false,busy=false,lastLead="";
function api(path,method,body){
  var h={"content-type":"application/json"};
  if(tok())h.authorization="Bearer "+tok();
  return fetch("/api/"+path,{method:method||"GET",headers:h,body:body?JSON.stringify(body):undefined,cache:"no-store"})
    .then(function(r){return r.json().catch(function(){return null}).then(function(j){
      if(!r.ok)throw new Error((j&&j.error)||("HTTP "+r.status));return j})});
}
function mirror(user,games){
  var list=rd(ACC,[]),i=-1,k;
  for(k=0;k<list.length;k++)if(list[k].id===user.id)i=k;
  var rec={id:user.id,name:user.name,ava:user.ava,img:user.img,country:user.country,bio:user.bio,created:user.created,r:user.r,salt:"",hash:"",srv:1};
  if(i>=0){for(var p in rec)list[i][p]=rec[p]}else list.push(rec);
  wr(ACC,list);
  try{localStorage.setItem(SID,user.id)}catch(e){}
  if(games&&games.length!=null){
    var local=rd(GK(user.id),[]),map={},j;
    for(j=0;j<games.length;j++)map[games[j].id]=games[j];
    for(j=0;j<local.length;j++)if(!map[local[j].id])map[local[j].id]=local[j];
    var out=[];for(var id in map)out.push(map[id]);
    out.sort(function(a,b){return b.date-a.date});
    wr(GK(user.id),out);
  }
}
function pull(reload){
  if(!tok())return Promise.resolve();
  return api("me").then(function(j){
    mirror(j.user,j.games);
    if(reload&&!sessionStorage.getItem("vc.synced")){sessionStorage.setItem("vc.synced","1");location.reload()}
  });
}
function push(){
  if(!tok()||busy)return Promise.resolve();
  busy=true;
  var uid=null;try{uid=localStorage.getItem(SID)}catch(e){}
  if(!uid){busy=false;return Promise.resolve()}
  var gs=rd(GK(uid),[]),chain=Promise.resolve(),changed=false;
  gs.forEach(function(g){
    if(g.srv||g.demo)return;
    chain=chain.then(function(){
      return api("game","POST",{id:g.id,opp:g.opp,res:g.res,why:g.why,moves:g.moves,tck:g.tck,acc:g.acc,opening:g.opening,note:g.note,rated:g.rated?1:0,date:g.date,oppRating:g.oppRating||300})
        .then(function(){g.srv=1;changed=true}).catch(function(){});
    });
  });
  return chain.then(function(){
    if(changed){wr(GK(uid),gs);return pull(false)}
  }).then(function(){busy=false},function(){busy=false});
}
function mk(tag,css,html){var e=document.createElement(tag);if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;return e}
function panel(){
  if(document.getElementById("vcSync"))return;
  var b=mk("button","position:fixed;left:12px;bottom:12px;z-index:240;width:42px;height:42px;border-radius:12px;border:1px solid var(--l2,#4d3a2b);background:var(--s2,#241c16);color:var(--a1,#ffab2e);font-size:18px;box-shadow:0 6px 18px rgba(0,0,0,.5);cursor:pointer",tok()?"✓":"☁");
  b.id="vcSync";b.title="Серверный аккаунт";
  b.onclick=modal;document.body.appendChild(b);
}
function modal(){
  var old=document.getElementById("vcSyncModal");if(old){old.remove();return}
  var wrap=mk("div","position:fixed;inset:0;z-index:260;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.85)");
  wrap.id="vcSyncModal";
  var box=mk("div","max-width:380px;width:100%;background:var(--s2,#241c16);border:1px solid var(--l2,#4d3a2b);border-radius:14px;padding:18px;color:var(--tx,#ece0ca);font:14px/1.5 system-ui,Arial,sans-serif");
  var logged=!!tok();
  var inp="padding:8px;border-radius:8px;border:1px solid var(--l2,#4d3a2b);background:var(--p,#120e0b);color:inherit;width:100%";
  var btn="flex:1;padding:9px;border-radius:9px;border:1px solid var(--l2,#4d3a2b);background:none;color:inherit;cursor:pointer";
  var pri="flex:1;padding:9px;border-radius:9px;border:none;background:var(--a1,#ffab2e);color:#120e0b;font-weight:700;cursor:pointer";
  box.innerHTML='<h3 style="font-size:16px;margin-bottom:10px">'+(logged?"Серверный аккаунт":"Вход на сервер")+"</h3>"+
    (logged
      ?'<div id="vcWho" style="font:12px/1.6 ui-monospace,monospace;opacity:.75;margin-bottom:12px">…</div><div style="display:flex;gap:6px"><button id="vcOut" style="'+btn+'">Выйти</button><button id="vcClose" style="'+pri+'">Закрыть</button></div>'
      :'<div style="display:flex;flex-direction:column;gap:8px"><input id="vcN" placeholder="Ник" maxlength="18" style="'+inp+'"><input id="vcP" type="password" placeholder="Пароль" maxlength="64" style="'+inp+'"><div id="vcMsg" style="font-size:12px;opacity:.8;min-height:18px"></div><div style="display:flex;gap:6px"><button id="vcReg" style="'+btn+'">Создать</button><button id="vcIn" style="'+pri+'">Войти</button></div><button id="vcClose" style="padding:7px;border:none;background:none;color:inherit;opacity:.6;cursor:pointer">Закрыть</button></div>');
  wrap.appendChild(box);document.body.appendChild(wrap);
  wrap.onclick=function(e){if(e.target===wrap)wrap.remove()};
  box.querySelector("#vcClose").onclick=function(){wrap.remove()};
  if(logged){
    api("me").then(function(j){
      var w=box.querySelector("#vcWho");
      if(w)w.textContent=j.user.name+" · "+(j.user.r.blitz||300)+" ELO · "+j.games.length+" партий";
    }).catch(function(){var w=box.querySelector("#vcWho");if(w)w.textContent="Нет связи с сервером"});
    box.querySelector("#vcOut").onclick=function(){
      api("logout","POST").catch(function(){}).then(function(){
        setTok("");sessionStorage.removeItem("vc.synced");location.reload();
      });
    };
    return;
  }
  var msg=box.querySelector("#vcMsg");
  function go(kind){
    var n=box.querySelector("#vcN").value.trim(),p=box.querySelector("#vcP").value;
    if(n.length<2){msg.textContent="Ник минимум 2 символа";return}
    if(p.length<4){msg.textContent="Пароль минимум 4 символа";return}
    msg.textContent="…";
    api(kind,"POST",{name:n,pass:p}).then(function(j){
      setTok(j.token);mirror(j.user,[]);return pull(true);
    }).catch(function(e){
      var m=e.message;
      msg.textContent=m==="taken"?"Ник занят":m==="bad"?"Неверный ник или пароль":m==="name"?"Ник 2–18 символов":m==="pass"?"Пароль от 4 символов":"Ошибка: "+m;
    });
  }
  box.querySelector("#vcReg").onclick=function(){go("register")};
  box.querySelector("#vcIn").onclick=function(){go("login")};
  box.querySelector("#vcP").onkeydown=function(e){if(e.key==="Enter")go("login")};
}
function leaders(){
  var tb=document.getElementById("ldRows");if(!tb||!alive)return;
  var cat="blitz",seg=document.getElementById("sgLd");
  if(seg){var on=seg.querySelector("button.on");if(on&&on.dataset.v)cat=on.dataset.v}
  api("leaders?cat="+cat).then(function(j){
    if(!j.list||!j.list.length)return;
    var sid=null;try{sid=localStorage.getItem(SID)}catch(e){}
    var html="";
    for(var i=0;i<j.list.length;i++){
      var x=j.list[i],nm=String(x.name).replace(/[<>&"]/g,"");
      html+="<tr"+(x.id===sid?' class="me"':"")+'><td><span class="rk'+(i<3?" g"+(i+1):"")+'">'+(i+1)+'</span></td><td><span style="display:inline-flex;align-items:center;gap:6px"><span class="av" style="width:21px;height:21px;font-size:12px">'+(x.img?'<img src="'+x.img+'">':(x.ava||"♞"))+"</span>"+nm+'</span></td><td class="mo" style="color:var(--a1,#ffab2e);font-weight:700">'+x.rating+'</td><td class="mo">'+(x.games||0)+'</td><td class="mo">'+(x.wins||0)+"</td></tr>";
    }
    if(html===lastLead)return;
    lastLead=html;tb.innerHTML=html;
    var n=document.getElementById("ldN");if(n)n.textContent=j.list.length;
    var nt=document.getElementById("ldNt");if(nt)nt.textContent="Общий рейтинг с сервера";
    var em=document.getElementById("ldE");if(em)em.style.display="none";
  }).catch(function(){});
}
function boot(){
  fetch("/api/leaders?cat=blitz",{cache:"no-store"}).then(function(r){
    alive=r.ok;if(!alive)return;
    panel();
    var start=tok()?pull(true).catch(function(){setTok("")}):Promise.resolve();
    start.then(function(){
      push();
      setInterval(push,20000);
      setInterval(leaders,4000);
      leaders();
    });
    document.addEventListener("click",function(e){
      var b=e.target.closest?e.target.closest("[data-act]"):null;
      if(b&&(b.dataset.act==="lc"||b.dataset.v==="lead")){lastLead="";setTimeout(leaders,300)}
    });
  }).catch(function(){alive=false});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
