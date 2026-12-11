const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const rid=n=>{const a="abcdefghijklmnopqrstuvwxyz0123456789",b=crypto.getRandomValues(new Uint8Array(n));let s="";for(let i=0;i<n;i++)s+=a[b[i]%a.length];return s};
const sha=async s=>{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")};
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const CATS=["bullet","blitz","rapid","classical"];
const catOf=k=>{const p=String(k||"600+0").split("+"),e=(+p[0]||600)+40*(+p[1]||0);return e<180?"bullet":e<600?"blitz":e<1800?"rapid":"classical"};
const pub=u=>({id:u.id,name:u.name,ava:u.ava,img:u.img,country:u.country,bio:u.bio,created:u.created,r:{bullet:u.r_bullet,blitz:u.r_blitz,rapid:u.r_rapid,classical:u.r_classical}});
let ready=false;
async function schema(db){
  if(ready)return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY,name TEXT NOT NULL,name_lc TEXT NOT NULL UNIQUE,salt TEXT NOT NULL,hash TEXT NOT NULL,ava TEXT DEFAULT '♞',img TEXT,country TEXT DEFAULT '',bio TEXT DEFAULT '',created INTEGER NOT NULL,r_bullet INTEGER NOT NULL DEFAULT 300,r_blitz INTEGER NOT NULL DEFAULT 300,r_rapid INTEGER NOT NULL DEFAULT 300,r_classical INTEGER NOT NULL DEFAULT 300)"),
    db.prepare("CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY,user_id TEXT NOT NULL,created INTEGER NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS games (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,opp TEXT,res TEXT,why TEXT,moves TEXT,tck TEXT,cat TEXT,acc REAL,opening TEXT,note TEXT DEFAULT '',rated INTEGER DEFAULT 0,date INTEGER NOT NULL)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_games_user ON games(user_id,date DESC)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id)")
  ]);
  ready=true;
}
async function userOf(env,req,url){
  const h=req.headers.get("authorization")||"";
  const tok=h.startsWith("Bearer ")?h.slice(7):(url.searchParams.get("token")||"");
  if(!tok)return null;
  const s=await env.DB.prepare("SELECT user_id FROM sessions WHERE token=?").bind(tok).first();
  if(!s)return null;
  return await env.DB.prepare("SELECT * FROM users WHERE id=?").bind(s.user_id).first();
}
export async function onRequest(ctx){
  const {request,env}=ctx,url=new URL(request.url);
  if(request.method==="OPTIONS")return new Response(null,{status:204});
  if(!env.DB)return J({error:"DB binding missing"},500);
  try{await schema(env.DB)}catch(e){return J({error:"schema",detail:String(e.message||e)},500)}
  let seg=ctx.params.path;if(typeof seg==="string")seg=seg.split("/");
  const route=(seg||[]).filter(Boolean).join("/"),M=request.method;
  let body={};if(M==="POST"||M==="PATCH"){try{body=await request.json()}catch(e){}}
  try{
    if(route==="register"&&M==="POST"){
      const name=String(body.name||"").trim(),pass=String(body.pass||"");
      if(name.length<2||name.length>18)return J({error:"name"},400);
      if(pass.length<4)return J({error:"pass"},400);
      const lc=name.toLowerCase();
      if(await env.DB.prepare("SELECT id FROM users WHERE name_lc=?").bind(lc).first())return J({error:"taken"},409);
      const id="u"+rid(14),salt=rid(16),hash=await sha(salt+":"+pass);
      const img=typeof body.img==="string"&&body.img.length<300000?body.img:null;
      await env.DB.prepare("INSERT INTO users (id,name,name_lc,salt,hash,ava,img,country,bio,created) VALUES (?,?,?,?,?,?,?,?,?,?)")
        .bind(id,name,lc,salt,hash,String(body.ava||"♞").slice(0,8),img,String(body.country||"").slice(0,40),String(body.bio||"").slice(0,80),Date.now()).run();
      const token=rid(40);
      await env.DB.prepare("INSERT INTO sessions (token,user_id,created) VALUES (?,?,?)").bind(token,id,Date.now()).run();
      return J({token,user:pub(await env.DB.prepare("SELECT * FROM users WHERE id=?").bind(id).first())});
    }
    if(route==="login"&&M==="POST"){
      const u=await env.DB.prepare("SELECT * FROM users WHERE name_lc=?").bind(String(body.name||"").trim().toLowerCase()).first();
      if(!u)return J({error:"bad"},401);
      if(await sha(u.salt+":"+String(body.pass||""))!==u.hash)return J({error:"bad"},401);
      const token=rid(40);
      await env.DB.prepare("INSERT INTO sessions (token,user_id,created) VALUES (?,?,?)").bind(token,u.id,Date.now()).run();
      return J({token,user:pub(u)});
    }
    if(route==="leaders"&&M==="GET"){
      const cat=CATS.includes(url.searchParams.get("cat"))?url.searchParams.get("cat"):"blitz";
      const rows=await env.DB.prepare("SELECT id,name,ava,img,r_"+cat+" AS rating,(SELECT COUNT(*) FROM games g WHERE g.user_id=u.id AND g.rated=1) AS games,(SELECT COUNT(*) FROM games g WHERE g.user_id=u.id AND g.rated=1 AND g.res='win') AS wins FROM users u ORDER BY rating DESC,wins DESC LIMIT 100").all();
      return J({cat,list:rows.results||[]});
    }
    if(route==="logout"&&M==="POST"){
      const h=request.headers.get("authorization")||"",tok=h.startsWith("Bearer ")?h.slice(7):"";
      if(tok)await env.DB.prepare("DELETE FROM sessions WHERE token=?").bind(tok).run();
      return J({ok:1});
    }
    const u=await userOf(env,request,url);
    if(!u)return J({error:"auth"},401);
    if(route==="me"&&M==="GET"){
      const g=await env.DB.prepare("SELECT id,opp,res,why,moves,tck,cat,acc,opening,note,rated,date FROM games WHERE user_id=? ORDER BY date DESC LIMIT 300").bind(u.id).all();
      return J({user:pub(u),games:(g.results||[]).map(x=>Object.assign({},x,{moves:JSON.parse(x.moves||"[]"),rated:!!x.rated,srv:1}))});
    }
    if(route==="me"&&M==="PATCH"){
      const p={};
      if(typeof body.name==="string"){
        const nm=body.name.trim();
        if(nm.length<2||nm.length>18)return J({error:"name"},400);
        if(nm.toLowerCase()!==u.name_lc&&await env.DB.prepare("SELECT id FROM users WHERE name_lc=?").bind(nm.toLowerCase()).first())return J({error:"taken"},409);
        p.name=nm;p.name_lc=nm.toLowerCase();
      }
      if(typeof body.ava==="string")p.ava=body.ava.slice(0,8);
      if(body.img===null)p.img=null;else if(typeof body.img==="string"&&body.img.length<300000)p.img=body.img;
      if(typeof body.country==="string")p.country=body.country.slice(0,40);
      if(typeof body.bio==="string")p.bio=body.bio.slice(0,80);
      const ks=Object.keys(p);
      if(ks.length)await env.DB.prepare("UPDATE users SET "+ks.map(k=>k+"=?").join(",")+" WHERE id=?").bind(...ks.map(k=>p[k]),u.id).run();
      return J({user:pub(await env.DB.prepare("SELECT * FROM users WHERE id=?").bind(u.id).first())});
    }
    if(route==="password"&&M==="POST"){
      if(await sha(u.salt+":"+String(body.old||""))!==u.hash)return J({error:"bad"},401);
      const np=String(body.next||"");if(np.length<4)return J({error:"pass"},400);
      const salt=rid(16);
      await env.DB.prepare("UPDATE users SET salt=?,hash=? WHERE id=?").bind(salt,await sha(salt+":"+np),u.id).run();
      await env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(u.id).run();
      return J({ok:1});
    }
    if(route==="game"&&M==="POST"){
      const tck=String(body.tck||"600+0"),cat=catOf(tck);
      const res=["win","loss","draw"].includes(body.res)?body.res:"draw";
      const rated=body.rated?1:0;
      if(body.id&&await env.DB.prepare("SELECT id FROM games WHERE id=? AND user_id=?").bind(String(body.id),u.id).first())return J({ok:1,dup:1});
      const gid=String(body.id||"g"+rid(16));
      const col="r_"+cat,cur=u[col]||300;let delta=0,next=cur;
      if(rated){
        const c=await env.DB.prepare("SELECT COUNT(*) AS n FROM games WHERE user_id=? AND rated=1").bind(u.id).first();
        const big=((c&&c.n)||0)<7,diff=Math.abs(cur-(+body.oppRating||300));
        const step=big?(diff>=100?20:16):(diff>=100?10:8);
        delta=res==="win"?step:res==="loss"?-step:0;next=clamp(cur+delta,100,3500);
      }
      await env.DB.batch([
        env.DB.prepare("INSERT INTO games (id,user_id,opp,res,why,moves,tck,cat,acc,opening,note,rated,date) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
          .bind(gid,u.id,String(body.opp||"").slice(0,40),res,String(body.why||"").slice(0,80),JSON.stringify(Array.isArray(body.moves)?body.moves.slice(0,600):[]),tck,cat,typeof body.acc==="number"?body.acc:null,String(body.opening||"").slice(0,60),String(body.note||"").slice(0,500),rated,+body.date||Date.now()),
        env.DB.prepare("UPDATE users SET "+col+"=? WHERE id=?").bind(next,u.id)
      ]);
      return J({id:gid,delta,rating:next,cat});
    }
    if(route==="note"&&M==="POST"){
      await env.DB.prepare("UPDATE games SET note=? WHERE id=? AND user_id=?").bind(String(body.note||"").slice(0,500),String(body.id||""),u.id).run();
      return J({ok:1});
    }
    if(route==="game"&&M==="DELETE"){
      await env.DB.prepare("DELETE FROM games WHERE id=? AND user_id=?").bind(String(url.searchParams.get("id")||""),u.id).run();
      return J({ok:1});
    }
    return J({error:"route"},404);
  }catch(e){return J({error:"server",detail:String(e&&e.message||e)},500)}
}
