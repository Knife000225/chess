<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0b0908">
<title>VoChess</title>
<style>
:root{--void:#0b0908;--pitch:#120e0b;--surf:#1b1511;--surf2:#241c16;--over:#30251c;--line:#3a2c21;--line2:#4d3a2b;--text:#ece0ca;--dim:#a5947c;--dim2:#7b6a57;--sqL:#efd9b4;--sqD:#a97a52;--pcW:#fffaf0;--pcB:#2a211a;--ok:#7fc93f;--warn:#ffbf3c;--bad:#ff5247;--info:#49b6ff;--bril:#1fc8a9;--excel:#2f6bff;--best:#81b64c;--good:#4caf50;--decent:#9ecb45;--inacc:#f0b429;--mist:#ff9800;--blun:#cf3b34;--bookc:#9c8b7a;--forcedc:#a8d08d;--a1:#ffab2e;--a2:#31d7f0;--a3:#ff4f9a;--glow:.6;--grain:.05;--bs:640px;--head:56px;--navw:214px;--rad:12px;--fs:1;--psc:93;--mono:ui-monospace,"Cascadia Mono",Consolas,Menlo,monospace;--sans:"Segoe UI Variable Display","Segoe UI",system-ui,-apple-system,Arial,sans-serif}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
input,textarea,.sel-ok{-webkit-user-select:text;user-select:text}
body{background:var(--void);color:var(--text);font:calc(15px*var(--fs))/1.5 var(--sans);min-height:100vh;overflow-x:hidden;-webkit-font-smoothing:antialiased;padding-left:var(--navw)}
button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer;background:none;border:none;touch-action:manipulation}
.bg,.bgg,.bgn{position:fixed;inset:0;pointer-events:none}
.bg{z-index:-3;background:radial-gradient(120% 90% at 6% -12%,color-mix(in srgb,var(--a1) 15%,var(--pitch)) 0,transparent 55%),radial-gradient(90% 80% at 102% -4%,color-mix(in srgb,var(--a2) 13%,var(--pitch)) 0,transparent 52%),linear-gradient(180deg,var(--pitch),var(--void) 60%)}
.bg::after{content:"";position:absolute;inset:-22%;filter:blur(48px);opacity:.5;background:radial-gradient(36% 30% at 18% 28%,color-mix(in srgb,var(--a1) 30%,transparent) 0,transparent 70%),radial-gradient(32% 26% at 80% 20%,color-mix(in srgb,var(--a2) 24%,transparent) 0,transparent 70%),radial-gradient(40% 34% at 58% 84%,color-mix(in srgb,var(--a3) 16%,transparent) 0,transparent 70%);animation:drift 36s ease-in-out infinite alternate}
@keyframes drift{0%{transform:translate3d(-2%,-1%,0)}50%{transform:translate3d(3%,2%,0) scale(1.08)}100%{transform:translate3d(-1%,3%,0) scale(1.03)}}
.bgg{z-index:-2;opacity:.4;background-image:repeating-conic-gradient(from 0deg at 0 0,color-mix(in srgb,var(--a1) 7%,transparent) 0 25%,transparent 0 50%);background-size:112px 112px;-webkit-mask-image:radial-gradient(125% 92% at 50% 0,#000 0,transparent 78%);mask-image:radial-gradient(125% 92% at 50% 0,#000 0,transparent 78%)}
.bgn{z-index:-1;opacity:var(--grain);mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
[data-motion="0"] *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
*{scrollbar-width:thin;scrollbar-color:var(--line2) var(--pitch)}
::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-track{background:var(--pitch)}
::-webkit-scrollbar-thumb{background:linear-gradient(180deg,var(--a1),var(--line2));border:2px solid var(--pitch);border-radius:8px}
::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,var(--a2),var(--a1))}
nav.tabs{position:fixed;left:0;top:0;bottom:0;width:var(--navw);display:flex;flex-direction:column;gap:4px;padding:10px 8px;overflow-y:auto;overflow-x:hidden;background:color-mix(in srgb,var(--pitch) 96%,transparent);backdrop-filter:blur(16px);border-right:1px solid var(--line);z-index:95}
nav.tabs::-webkit-scrollbar{width:6px}
.tab{padding:9px 10px;border-radius:calc(var(--rad)*.66);font-size:calc(12.5px*var(--fs));font-weight:650;color:var(--dim);white-space:nowrap;border:1px solid transparent;transition:.15s;display:flex;align-items:center;gap:10px;width:100%;text-align:left}
.tab:hover{color:var(--text);background:var(--surf)}
.tab.on{color:var(--pitch);background:linear-gradient(140deg,var(--a1),color-mix(in srgb,var(--a1) 60%,var(--a3)))}
.tab.locked{color:var(--dim2);background:#0f0d0b;border-color:#241d17;opacity:.62}
.tab.owner{color:var(--a2);border-color:color-mix(in srgb,var(--a2) 45%,var(--line2))}
.tab .ico{width:18px;height:18px;flex:none;pointer-events:none}.tab span{overflow:hidden;text-overflow:ellipsis;pointer-events:none}
header.top{position:fixed;top:0;left:var(--navw);right:0;height:var(--head);z-index:90;display:flex;align-items:center;gap:9px;padding:0 12px;background:color-mix(in srgb,var(--pitch) 93%,transparent);backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}
.mark{width:33px;height:33px;flex:none;display:grid;place-items:center;border-radius:9px;background:linear-gradient(145deg,var(--a1),color-mix(in srgb,var(--a1) 40%,var(--pitch)));box-shadow:0 0 calc(20px*var(--glow)) color-mix(in srgb,var(--a1) 55%,transparent)}
.mark svg{width:22px;height:22px}
.brand{display:flex;flex-direction:column;line-height:1.05;flex:none}
.brand b{font-size:calc(15px*var(--fs));font-weight:800;letter-spacing:.05em}.brand b i{color:var(--a1);font-style:normal}
.brand span{font:9px/1.2 var(--mono);color:var(--dim2);letter-spacing:.07em}
.topr{display:flex;align-items:center;gap:6px;flex:none;margin-left:auto}
.chip{font:10px/1 var(--mono);letter-spacing:.05em;text-transform:uppercase;padding:5px 8px;border-radius:999px;border:1px solid var(--line2);color:var(--dim);background:var(--surf);white-space:nowrap}
.chip.ok{color:var(--ok);border-color:color-mix(in srgb,var(--ok) 45%,var(--line2))}
.chip.net{color:var(--a2);border-color:color-mix(in srgb,var(--a2) 50%,var(--line2))}
.chip.own{color:var(--a3);border-color:color-mix(in srgb,var(--a3) 50%,var(--line2))}
.ib{width:33px;height:33px;flex:none;display:grid;place-items:center;border-radius:9px;background:var(--surf);border:1px solid var(--line2);color:var(--text);transition:.15s}
.ib:hover{background:var(--over);border-color:var(--a1);color:var(--a1)}
.ib.live{color:var(--a1);border-color:color-mix(in srgb,var(--a1) 55%,var(--line2))}
.ico{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;display:block}
.ava{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;font-size:17px;flex:none;border:1px solid var(--line2);overflow:hidden;background:var(--surf)}
.ava img,.avabig img{width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;pointer-events:none}
.ava.mini{width:22px;height:22px;font-size:12px;display:inline-grid;vertical-align:-6px;margin-right:6px;border-radius:6px}
.ticker{position:fixed;top:var(--head);left:var(--navw);right:0;height:25px;z-index:89;display:flex;align-items:center;gap:11px;padding:0 12px;font:11px/1 var(--mono);color:var(--dim);overflow:hidden;white-space:nowrap;background:linear-gradient(90deg,color-mix(in srgb,var(--a1) 13%,var(--pitch)),var(--pitch) 46%);border-bottom:1px solid var(--line)}
.ticker b{color:var(--text)}.ticker .s{color:var(--line2)}
.pulse{width:7px;height:7px;border-radius:50%;background:var(--ok);flex:none;box-shadow:0 0 9px var(--ok)}
.pulse.hold{background:var(--warn);box-shadow:0 0 9px var(--warn)}
main{max-width:1180px;margin:0 auto;padding:calc(var(--head) + 36px) 12px 88px}
.screen{display:none}.screen.on{display:block;animation:vin .36s cubic-bezier(.2,.8,.2,1)}
@keyframes vin{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.panel{background:linear-gradient(168deg,var(--surf),var(--pitch));border:1px solid var(--line);border-radius:var(--rad);position:relative;overflow:hidden}
.panel::before{content:"";position:absolute;inset:0 0 auto;height:1px;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--a1) 65%,transparent),transparent)}
.ph{display:flex;align-items:center;gap:8px;padding:11px 13px;border-bottom:1px solid var(--line);background:color-mix(in srgb,var(--surf2) 65%,transparent)}
.ph h2,.ph h3{font-size:calc(11px*var(--fs));font-weight:800;letter-spacing:.15em;text-transform:uppercase}
.ph .grow{flex:1}.ph .n{font:10px/1 var(--mono);color:var(--a1);border:1px solid color-mix(in srgb,var(--a1) 40%,var(--line2));padding:3px 6px;border-radius:5px}
.pb{padding:13px}.hint{font-size:calc(12.5px*var(--fs));color:var(--dim2);line-height:1.55}.mono{font-family:var(--mono)}
.stg>*{animation:rise .45s cubic-bezier(.2,.8,.2,1) backwards}
.stg>*:nth-child(2){animation-delay:.06s}.stg>*:nth-child(3){animation-delay:.12s}.stg>*:nth-child(4){animation-delay:.18s}.stg>*:nth-child(5){animation-delay:.24s}.stg>*:nth-child(6){animation-delay:.3s}
@keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:8px 13px;border-radius:calc(var(--rad)*.75);font-size:calc(13px*var(--fs));font-weight:650;background:var(--surf2);border:1px solid var(--line2);color:var(--text);transition:.15s;white-space:nowrap}
.btn:hover:not(:disabled){background:var(--over);border-color:var(--a1);color:var(--a1);transform:translateY(-1px)}
.btn:disabled{opacity:.4;cursor:not-allowed}
.btn.pri{background:linear-gradient(140deg,var(--a1),color-mix(in srgb,var(--a1) 55%,var(--a3)));color:var(--pitch);border-color:transparent;box-shadow:0 6px 20px color-mix(in srgb,var(--a1) calc(26%*var(--glow)),transparent)}
.btn.pri:hover:not(:disabled){color:var(--pitch);filter:brightness(1.08)}
.btn.sm{padding:5px 9px;font-size:calc(12px*var(--fs))}.btn.w{width:100%}
.btn.dg:hover:not(:disabled){border-color:var(--bad);color:var(--bad)}
.btn .ico{width:15px;height:15px;pointer-events:none}.btn span{pointer-events:none}
.hero{text-align:center;padding:14px 0 20px}
.hero h1{font-size:clamp(36px,9vw,62px);font-weight:800;letter-spacing:.02em;line-height:1}
.hero h1 i{color:var(--a1);font-style:normal;text-shadow:0 0 calc(40px*var(--glow)) color-mix(in srgb,var(--a1) 60%,transparent)}
.hero p{color:var(--dim);font-size:calc(13.5px*var(--fs));margin:9px auto 0;max-width:62ch}
.hero .row{display:flex;gap:7px;justify-content:center;flex-wrap:wrap;margin-top:13px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(238px,1fr));gap:12px;max-width:980px;margin:0 auto}
.card{text-align:left;padding:16px;border-radius:calc(var(--rad)*1.1);background:linear-gradient(160deg,var(--surf2),var(--pitch));border:1px solid var(--line);transition:.18s;position:relative;overflow:hidden;display:flex;gap:12px;align-items:flex-start}
.card:hover{transform:translateY(-3px);border-color:var(--a1)}
.card::after{content:"";position:absolute;right:-26px;top:-26px;width:88px;height:88px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--cc,var(--a1)) 30%,transparent),transparent 70%);pointer-events:none}
.card .ci{width:38px;height:38px;flex:none;border-radius:11px;display:grid;place-items:center;background:color-mix(in srgb,var(--cc,var(--a1)) 16%,var(--surf));border:1px solid color-mix(in srgb,var(--cc,var(--a1)) 40%,var(--line2));color:var(--cc,var(--a1))}
.card b{display:block;font-size:calc(15px*var(--fs));margin-bottom:3px}
.card span{font-size:calc(12.5px*var(--fs));color:var(--dim2);line-height:1.45}
.card.big{grid-column:1/-1;background:linear-gradient(140deg,color-mix(in srgb,var(--a1) 20%,var(--surf2)),var(--pitch))}
.card *{pointer-events:none}
.wrap{max-width:680px;margin:0 auto}
.wrapwide{max-width:940px;margin:0 auto}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:13px}
.grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(168px,1fr));gap:11px}
.playwrap{max-width:820px;margin:0 auto;display:flex;flex-direction:column;gap:8px}
.brow{display:flex;gap:8px;align-items:stretch;justify-content:center}
.ebar{width:18px;flex:none;border-radius:8px;border:1px solid var(--line2);background:var(--pitch);position:relative;overflow:hidden}
.ebar .wf{position:absolute;left:0;right:0;bottom:0;height:50%;background:linear-gradient(180deg,var(--sqL),color-mix(in srgb,var(--sqL) 70%,#000));transition:height .5s cubic-bezier(.2,.8,.2,1)}
.ebar .mid{position:absolute;left:0;right:0;top:50%;height:1px;background:color-mix(in srgb,var(--a1) 70%,transparent);z-index:2}
.ebar .num{position:absolute;left:0;right:0;text-align:center;font:700 8.5px/1 var(--mono);z-index:3;color:#241a10;bottom:3px}
.ebar.neg .num{color:#e8dcc6;bottom:auto;top:3px}
.frame{width:var(--bs);max-width:100%;aspect-ratio:1;flex:none;position:relative;background:linear-gradient(150deg,color-mix(in srgb,var(--sqD) 70%,#000),color-mix(in srgb,var(--sqD) 40%,#000));border-radius:var(--rad);padding:7px;box-shadow:0 16px 40px rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,255,255,.09)}
.frame.dragging{box-shadow:0 22px 54px rgba(0,0,0,.65),0 0 0 2px color-mix(in srgb,var(--a1) 60%,transparent)}
.pvframe{width:100%;max-width:420px;margin:0 auto}
.board{width:100%;height:100%;display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);border-radius:calc(var(--rad)*.4);overflow:hidden;border:2px solid color-mix(in srgb,var(--sqD) 50%,#000);position:relative;touch-action:manipulation;-webkit-user-select:none;user-select:none}
.cell{position:relative;display:flex;align-items:center;justify-content:center}
.cell.l{background:var(--sqL)}.cell.d{background:var(--sqD)}
.cell.last::before{content:"";position:absolute;inset:0;background:color-mix(in srgb,var(--a1) 38%,transparent)}
.cell.sel::before{content:"";position:absolute;inset:0;background:color-mix(in srgb,var(--a1) 46%,transparent);box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--a1) 85%,transparent)}
.cell.pre::before{content:"";position:absolute;inset:0;background:color-mix(in srgb,var(--a2) 36%,transparent);box-shadow:inset 0 0 0 2px var(--a2);animation:prep 1.3s ease-in-out infinite}
@keyframes prep{0%,100%{opacity:1}50%{opacity:.5}}
.cell.chk::before{content:"";position:absolute;inset:0;background:radial-gradient(circle,rgba(255,60,50,.85),transparent 72%);animation:chkp 1.1s infinite}
@keyframes chkp{0%,100%{opacity:1}50%{opacity:.55}}
.cell.dot::after{content:"";position:absolute;width:26%;height:26%;border-radius:50%;background:rgba(20,14,8,.3);z-index:3;animation:pop .22s ease}
.cell.cap::after{content:"";position:absolute;width:88%;height:88%;border-radius:50%;border:5px solid rgba(20,14,8,.28);z-index:3}
.cell.hov{cursor:pointer}[data-drag="1"] .cell.hov{cursor:grab}
.cell.drop{box-shadow:inset 0 0 0 3px var(--a1);z-index:5}
.cell .pc{width:calc(var(--psc)*1%);height:calc(var(--psc)*1%);z-index:2;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45));transition:transform .13s,opacity .13s}
.cell.hov:hover .pc{transform:translateY(-2px) scale(1.05)}
.cell.ghosted .pc{opacity:.22;transform:scale(.9)}
.cell .gl{font-size:calc(var(--bs)/11);line-height:1;z-index:2;pointer-events:none}
.gl.w{color:var(--pcW);text-shadow:0 1px 2px #000,0 0 3px #000}.gl.b{color:var(--pcB);text-shadow:0 1px 1px rgba(255,255,255,.35)}
.co{position:absolute;font:700 9px/1 var(--mono);opacity:.7;z-index:4;pointer-events:none}
.cell.l .co{color:color-mix(in srgb,var(--sqD) 80%,#000)}.cell.d .co{color:var(--sqL)}
.co.f{bottom:2px;right:3px}.co.r{top:2px;left:3px}
@keyframes pop{from{transform:scale(0)}to{transform:scale(1)}}
.mvb{vertical-align:-3px;margin-left:3px;flex:none}
.cell .mvb{position:absolute;top:1px;right:1px;width:16px;height:16px;margin:0;z-index:6;pointer-events:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.55));animation:pop .3s cubic-bezier(.2,1.5,.4,1)}
#ratingNote,#profHint,#onlineStatus,#onlineHint{display:none!important}
.fx,.arrows{position:absolute;inset:7px;pointer-events:none}.fx{z-index:8}.arrows{z-index:7}
.pauseveil{position:absolute;inset:7px;z-index:11;display:none;place-items:center;text-align:center;border-radius:calc(var(--rad)*.4);background:color-mix(in srgb,var(--pitch) 86%,transparent);backdrop-filter:blur(5px);padding:16px}
.pauseveil.on{display:grid;animation:vin .25s ease}
.pauseveil b{display:block;font-size:calc(22px*var(--fs));margin-bottom:5px}
.pauseveil span{display:block;font-size:calc(12.5px*var(--fs));color:var(--dim);margin-bottom:14px;max-width:32ch}
#dragLayer{position:fixed;inset:0;z-index:150;pointer-events:none}
.dragpc{position:absolute;will-change:transform;filter:drop-shadow(0 14px 18px rgba(0,0,0,.6))}
.dragpc>*{width:100%;height:100%;display:block}
.dragring{position:absolute;border-radius:50%;border:2px solid color-mix(in srgb,var(--a1) 70%,transparent);animation:ring .9s ease-out infinite}
@keyframes ring{0%{transform:scale(.7);opacity:.8}100%{transform:scale(1.25);opacity:0}}
.spark{position:absolute;width:5px;height:5px;border-radius:50%;background:var(--a1);opacity:.8}
.tray{display:flex;align-items:center;gap:9px;min-height:38px;padding:5px 10px;background:var(--surf);border:1px solid var(--line);border-radius:calc(var(--rad)*.75)}
.tray .who{font-size:calc(12.5px*var(--fs));font-weight:700;flex:none;max-width:46%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tray .who em{font-style:normal;color:var(--dim2);font-family:var(--mono);font-size:11px;font-weight:600}
.pcs{display:flex;flex-wrap:wrap;gap:1px;flex:1;min-width:0;align-items:center}
.pcs>*{width:20px;height:20px;flex:none}.traypc{width:20px;height:20px;object-fit:contain;flex:none}
.adv{font:800 12px/1 var(--mono);padding:3px 6px;border-radius:5px;background:color-mix(in srgb,var(--a1) 18%,transparent);color:var(--a1);flex:none}
.clock{font:700 15px/1 var(--mono);padding:5px 8px;border-radius:7px;background:var(--pitch);border:1px solid var(--line2);flex:none}
.clock.on{background:linear-gradient(140deg,var(--a1),var(--a3));color:var(--pitch);border-color:transparent}
.clock.low{background:var(--bad);color:#fff;animation:chkp 1s infinite}
.clock.hold{border-color:var(--warn);color:var(--warn)}
.status{padding:9px 11px;border-radius:calc(var(--rad)*.75);background:var(--pitch);border:1px solid var(--line);text-align:center;font-weight:650;font-size:calc(13.5px*var(--fs));display:flex;align-items:center;justify-content:center;gap:7px;min-height:40px}
.status .ico{width:16px;height:16px;color:var(--a1);flex:none}
.pmbar{display:flex;align-items:center;gap:9px;padding:7px 10px;border-radius:calc(var(--rad)*.75);border:1px dashed var(--a2);background:color-mix(in srgb,var(--a2) 13%,var(--pitch));font-size:12.5px}
.pmbar .pmi{color:var(--a2);font-weight:900;font-size:15px}.pmbar b{font-family:var(--mono);color:var(--a2)}.pmbar .grow{flex:1}
.ess{display:flex;gap:5px}.ess .btn{flex:1;padding:9px 3px}
.moves{max-height:210px;overflow-y:auto;padding:3px}
.mrow{display:grid;grid-template-columns:30px 1fr 1fr;align-items:center;border-bottom:1px solid var(--line);font:calc(12.5px*var(--fs))/1.4 var(--mono)}
.mrow .no{text-align:right;padding-right:6px;color:var(--dim2);font-size:11px}
.mv{padding:5px 6px;border-radius:5px;display:flex;align-items:center;gap:5px;cursor:pointer}
.mv:hover{background:color-mix(in srgb,var(--text) 6%,transparent)}
.mv.on{background:color-mix(in srgb,var(--a1) 26%,transparent);font-weight:700}
.ctl{display:flex;flex-direction:column;gap:11px}
.crow{display:flex;flex-direction:column;gap:5px}
.clab{display:flex;align-items:center;justify-content:space-between;font:calc(10px*var(--fs))/1.3 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--dim2)}
.clab b{color:var(--a1);font-size:11px}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:20px;background:transparent;cursor:pointer}
input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:4px;background:linear-gradient(90deg,var(--a1) var(--p,50%),var(--over) var(--p,50%));border:1px solid var(--line2)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-6px;border-radius:50%;background:var(--a1);border:2px solid var(--pitch)}
input[type=range]::-moz-range-track{height:6px;border-radius:4px;background:var(--over)}
input[type=range]::-moz-range-progress{height:6px;border-radius:4px;background:var(--a1)}
input[type=range]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:var(--a1);border:2px solid var(--pitch)}
select,input[type=text],input[type=search],input[type=number],textarea{width:100%;padding:7px 9px;border-radius:calc(var(--rad)*.66);background:var(--pitch);border:1px solid var(--line2);color:var(--text);font-size:calc(13px*var(--fs))}
select:focus,input:focus,textarea:focus{outline:none;border-color:var(--a1);box-shadow:0 0 0 3px color-mix(in srgb,var(--a1) 16%,transparent)}
textarea{font:calc(12px*var(--fs))/1.5 var(--mono);resize:vertical;min-height:104px}
input[type=color]{-webkit-appearance:none;appearance:none;width:100%;height:34px;padding:0;border:1px solid var(--line2);border-radius:calc(var(--rad)*.66);background:var(--pitch);cursor:pointer}
input[type=color]::-webkit-color-swatch-wrapper{padding:3px}
input[type=color]::-webkit-color-swatch{border:none;border-radius:calc(var(--rad)*.45)}
.seg{display:flex;gap:4px;flex-wrap:wrap}
.seg button{flex:1;min-width:52px;padding:7px 5px;border-radius:calc(var(--rad)*.6);background:var(--pitch);border:1px solid var(--line2);font-size:calc(12px*var(--fs));font-weight:650;color:var(--dim);transition:.14s}
.seg button:hover{color:var(--text);border-color:var(--a1)}
.seg button.on{background:linear-gradient(140deg,var(--a1),var(--a3));color:var(--pitch);border-color:transparent}
.tog{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:6px 9px;border-radius:calc(var(--rad)*.66);background:var(--pitch);border:1px solid var(--line);font-size:calc(12.5px*var(--fs))}
.tog.off{opacity:.5}
.sw{width:38px;height:21px;border-radius:999px;background:var(--over);border:1px solid var(--line2);position:relative;flex:none;transition:.18s}
.sw::after{content:"";position:absolute;top:2px;left:2px;width:15px;height:15px;border-radius:50%;background:var(--dim);transition:.18s}
.sw.on{background:linear-gradient(90deg,var(--a1),var(--a3));border-color:transparent}
.sw.on::after{left:19px;background:#fff}
.sws{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:5px}
.sws button{height:28px;border-radius:calc(var(--rad)*.55);border:2px solid var(--line2);overflow:hidden;display:flex;transition:.14s}
.sws button:hover{transform:translateY(-2px)}
.sws button.on{border-color:var(--a1);box-shadow:0 0 10px color-mix(in srgb,var(--a1) 45%,transparent)}
.sws i{flex:1}
.sws.themes button{height:44px;flex-direction:column}
.sws.themes .tt{flex:1;display:flex}
.sws.themes .nm{font:8.5px/1 var(--mono);padding:3px 2px;background:var(--pitch);color:var(--dim);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sws.themes button.on .nm{color:var(--a1)}
.accents{display:grid;grid-template-columns:repeat(auto-fill,minmax(30px,1fr));gap:5px}
.accents button{aspect-ratio:1;border-radius:50%;border:2px solid var(--line2);transition:.14s}
.accents button:hover{transform:scale(1.12)}
.accents button.on{border-color:var(--text);box-shadow:0 0 0 2px var(--a1)}
.pset{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px}
.pset button{padding:7px 4px;border-radius:calc(var(--rad)*.66);background:var(--pitch);border:1px solid var(--line2);display:flex;flex-direction:column;align-items:center;gap:4px;transition:.14s}
.pset button:hover{border-color:var(--a1);transform:translateY(-2px)}
.pset button.on{border-color:var(--a1);background:color-mix(in srgb,var(--a1) 12%,var(--pitch))}
.pset .row{display:flex;gap:1px;height:24px;align-items:center}
.pset .row>*{width:22px;height:22px;flex:none;object-fit:contain}
.pset .row span{font-size:19px;line-height:22px}
.pset .nm{font:9.5px/1.2 var(--mono);color:var(--dim);text-align:center}
.pset button.on .nm{color:var(--a1)}
.kv{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}
.kpi{background:linear-gradient(160deg,var(--surf2),var(--pitch));border:1px solid var(--line);border-radius:calc(var(--rad)*.75);padding:8px 9px}
.kpi .k{font:9px/1.3 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--dim2);display:flex;align-items:center}
.kpi .v{font:800 18px/1.2 var(--mono);color:var(--kc,var(--a1))}
.olist{display:flex;flex-direction:column;gap:6px;max-height:520px;overflow-y:auto;padding:3px}
.oitem{padding:10px 12px;border-radius:calc(var(--rad)*.75);background:var(--surf2);border:1px solid var(--line);border-left:3px solid transparent;text-align:left;transition:.15s;width:100%}
.oitem:hover{background:var(--over);border-left-color:var(--a1)}
.oitem.on{border-left-color:var(--a1);background:var(--over)}
.oitem b{display:block;font-size:calc(13.5px*var(--fs));margin-bottom:2px}
.oitem span{font:10.5px/1.3 var(--mono);color:var(--dim2)}
.oitem .eco{float:right;font:9.5px/1 var(--mono);color:var(--a1);border:1px solid color-mix(in srgb,var(--a1) 40%,var(--line2));padding:3px 5px;border-radius:4px}
.tblwrap{max-height:430px;overflow:auto}
.tbl{width:100%;border-collapse:collapse;font-size:calc(13px*var(--fs));min-width:560px}
.tbl th{text-align:left;font:10px/1.3 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--dim2);padding:7px 8px;border-bottom:1px solid var(--line2);position:sticky;top:0;background:var(--pitch);z-index:2}
.tbl td{padding:8px;border-bottom:1px solid var(--line)}
.tbl tr:hover td{background:color-mix(in srgb,var(--text) 4%,transparent)}
.tbl tr.sel td{background:color-mix(in srgb,var(--a1) 12%,transparent)}
.tbl tr.drag td{opacity:.4}
.tbl .num{font-family:var(--mono);font-weight:700}
.tbl .hot{color:var(--a1)}
.pill{display:inline-flex;align-items:center;gap:4px;font:10px/1 var(--mono);padding:4px 7px;border-radius:999px;border:1px solid var(--line2);color:var(--dim)}
.pill.w{color:var(--ok);border-color:color-mix(in srgb,var(--ok) 45%,var(--line2))}
.pill.l{color:var(--bad);border-color:color-mix(in srgb,var(--bad) 45%,var(--line2))}
.pill.d{color:var(--warn);border-color:color-mix(in srgb,var(--warn) 45%,var(--line2))}
.pill.srv{color:var(--a2);border-color:color-mix(in srgb,var(--a2) 45%,var(--line2))}
.bar{height:8px;border-radius:5px;background:var(--over);overflow:hidden;display:flex}.bar i{display:block;height:100%}
.ach{display:flex;gap:10px;align-items:center;padding:9px;border-radius:calc(var(--rad)*.75);background:var(--surf2);border:1px solid var(--line);opacity:.5}
.ach.got{opacity:1;border-color:color-mix(in srgb,var(--a1) 45%,var(--line2))}
.ach .em{font-size:21px;flex:none}.ach b{display:block;font-size:calc(12.5px*var(--fs))}
.graph{width:100%;height:128px;display:block;background:var(--pitch);border-radius:calc(var(--rad)*.75);border:1px solid var(--line)}
.glegend{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.glegend span{display:inline-flex;align-items:center;gap:5px;font:10.5px/1 var(--mono);color:var(--dim)}
.drawer{position:fixed;top:0;right:0;bottom:0;width:min(430px,100%);z-index:120;background:linear-gradient(180deg,var(--surf),var(--pitch));border-left:1px solid var(--line2);transform:translateX(103%);transition:transform .3s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column}
.drawer.on{transform:none}
.drawer .dh{display:flex;align-items:center;gap:8px;padding:12px 13px;border-bottom:1px solid var(--line)}
.drawer .db{flex:1;overflow-y:auto;padding:13px;display:flex;flex-direction:column;gap:11px}
.scrim{position:fixed;inset:0;background:rgba(0,0,0,.68);backdrop-filter:blur(3px);z-index:110;opacity:0;pointer-events:none;transition:.25s}
.scrim.on{opacity:1;pointer-events:auto}
.modal{position:fixed;inset:0;z-index:185;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.84);backdrop-filter:blur(4px)}
.modal.on{display:flex}
.mbox{background:linear-gradient(160deg,var(--surf2),var(--pitch));border:1px solid var(--line2);border-radius:calc(var(--rad)*1.2);padding:20px;max-width:470px;width:100%;max-height:88vh;overflow-y:auto;animation:pop .26s cubic-bezier(.2,1.3,.4,1)}
.mbox h3{font-size:calc(17px*var(--fs));margin-bottom:6px}.mbox p{font-size:calc(13px*var(--fs));color:var(--dim);margin-bottom:14px}
.promos{display:flex;gap:10px;justify-content:center}
.promos button{width:64px;height:64px;border-radius:calc(var(--rad)*.8);background:var(--surf);border:2px solid var(--line2);display:grid;place-items:center}
.promos button:hover{border-color:var(--a1);transform:scale(1.06)}
.promos button>*{width:48px;height:48px;object-fit:contain}
.avapick{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
.avapick button{aspect-ratio:1;border-radius:calc(var(--rad)*.8);border:2px solid var(--line2);font-size:20px;display:grid;place-items:center}
.avapick button.on{border-color:var(--a1)}
.avabig{width:88px;height:88px;border-radius:calc(var(--rad)*1.2);overflow:hidden;border:2px solid var(--line2);display:grid;place-items:center;font-size:42px;background:var(--surf2);flex:none}
.toasts{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:200;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none;width:min(94vw,440px)}
.toast{pointer-events:auto;display:flex;align-items:center;gap:10px;padding:10px 13px;border-radius:calc(var(--rad)*.8);background:linear-gradient(140deg,var(--surf2),var(--pitch));border:1px solid var(--line2);font-size:calc(13px*var(--fs));animation:tin .3s cubic-bezier(.2,1.3,.4,1);width:100%}
.toast.ok{border-color:color-mix(in srgb,var(--ok) 50%,var(--line2))}
.toast.bad{border-color:color-mix(in srgb,var(--bad) 50%,var(--line2))}
.toast.warn{border-color:color-mix(in srgb,var(--warn) 50%,var(--line2))}
.toast .grow{flex:1}
@keyframes tin{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
.empty{padding:24px 14px;text-align:center;color:var(--dim2);font-size:calc(13px*var(--fs))}
.empty .big{font-size:32px;margin-bottom:8px;opacity:.5}
.srch{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
.srch input[type=search]{flex:1;min-width:140px}.srch select{width:auto;min-width:112px}
.views{display:flex;gap:5px;flex-wrap:wrap}
.views button{padding:5px 10px;border-radius:999px;background:var(--pitch);border:1px solid var(--line2);font-size:11.5px;color:var(--dim)}
.views button.on{background:color-mix(in srgb,var(--a1) 22%,transparent);color:var(--a1);border-color:var(--a1)}
.bulk{display:flex;align-items:center;gap:8px;padding:8px 11px;border-radius:calc(var(--rad)*.75);background:color-mix(in srgb,var(--a1) 12%,var(--pitch));border:1px solid color-mix(in srgb,var(--a1) 40%,var(--line2));font-size:12.5px}
.bulk .grow{flex:1}
input[type=checkbox]{width:16px;height:16px;accent-color:var(--a1);cursor:pointer}
.omoves{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px}
.omoves button{font:11.5px/1 var(--mono);padding:5px 7px;border-radius:6px;background:var(--pitch);border:1px solid var(--line2);color:var(--dim)}
.omoves button.on{background:color-mix(in srgb,var(--a1) 26%,transparent);color:var(--text);border-color:var(--a1);font-weight:700}
.note{padding:10px 12px;border-radius:calc(var(--rad)*.75);font-size:calc(12.5px*var(--fs));line-height:1.55;border:1px solid var(--line2);background:var(--pitch)}
.note.warn{border-color:color-mix(in srgb,var(--warn) 45%,var(--line2));background:color-mix(in srgb,var(--warn) 10%,var(--pitch))}
.swatchrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(126px,1fr));gap:9px}
#disclaimer{position:fixed;inset:0;z-index:300;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.88);backdrop-filter:blur(6px);cursor:pointer}
#disclaimer.on{display:flex;animation:vin .3s ease}
#disclaimer .dbox{background:linear-gradient(160deg,var(--surf2),var(--pitch));border:1px solid color-mix(in srgb,var(--a1) 45%,var(--line2));border-radius:calc(var(--rad)*1.2);padding:22px;max-width:520px;width:100%;box-shadow:0 24px 60px rgba(0,0,0,.7)}
#disclaimer h3{font-size:calc(19px*var(--fs));margin-bottom:12px}
#disclaimer ul{list-style:none;display:flex;flex-direction:column;gap:8px}
#disclaimer li{font-size:calc(13px*var(--fs));line-height:1.5;color:var(--dim);display:flex;gap:8px}
#disclaimer li b{color:var(--a1);flex:none}
#disclaimer .df{margin-top:14px;font:10.5px/1 var(--mono);color:var(--dim2);text-align:center}
@media(max-width:900px){:root{--navw:56px}nav.tabs{padding:8px 5px}.tab{justify-content:center;padding:11px 0;gap:0}.tab span{display:none}}
@media(max-width:760px){.brand span{display:none}select,input[type=text],input[type=search],input[type=number],textarea{font-size:16px}}
@media(max-width:520px){.topr .chip{display:none}.tray .who{max-width:40%}}
</style>
</head>
<body data-motion="1" data-drag="1">
<div class="bg"></div><div class="bgg"></div><div class="bgn"></div>
<svg style="display:none" aria-hidden="true">
<symbol id="i-play" viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></symbol>
<symbol id="i-pause" viewBox="0 0 24 24"><path d="M8 4v16M16 4v16"/></symbol>
<symbol id="i-home" viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1z"/></symbol>
<symbol id="i-cog" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></symbol>
<symbol id="i-book" viewBox="0 0 24 24"><path d="M4 5a2 2 0 012-2h12v18H6a2 2 0 01-2-2z"/><path d="M8 3v18"/></symbol>
<symbol id="i-chart" viewBox="0 0 24 24"><path d="M3 20h18M6 16V9M11 16V5M16 16v-4M21 16v-7"/></symbol>
<symbol id="i-lib" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></symbol>
<symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></symbol>
<symbol id="i-key" viewBox="0 0 24 24"><circle cx="8" cy="12" r="4"/><path d="M12 12h9M17 12v4M20 12v3"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18"/></symbol>
<symbol id="i-crown" viewBox="0 0 24 24"><path d="M4 18h16M4 8l4 4 4-7 4 7 4-4v10H4z"/></symbol>
<symbol id="i-snd" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 8a5 5 0 010 8"/></symbol>
<symbol id="i-mute" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/></symbol>
<symbol id="i-undo" viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h9a7 7 0 010 14H8"/></symbol>
<symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3 11v3h6v-3a6 6 0 00-3-11z"/></symbol>
<symbol id="i-flip" viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></symbol>
<symbol id="i-flag" viewBox="0 0 24 24"><path d="M6 21V4M6 4h11l-2 4 2 4H6"/></symbol>
<symbol id="i-half" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 3a9 9 0 010 18z" fill="currentColor" stroke="none"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h8"/></symbol>
<symbol id="i-dl" viewBox="0 0 24 24"><path d="M12 3v12M7 11l5 5 5-5M4 21h16"/></symbol>
<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 21V9M7 13l5-5 5 5M4 3h16"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></symbol>
<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 12a8 8 0 11-3-6.2"/><path d="M20 4v5h-5"/></symbol>
<symbol id="i-dice" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 15h.01M12 12h.01"/></symbol>
<symbol id="i-trash" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/></symbol>
<symbol id="i-prev" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></symbol>
<symbol id="i-next" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></symbol>
<symbol id="i-first" viewBox="0 0 24 24"><path d="M18 5l-7 7 7 7M6 5v14"/></symbol>
<symbol id="i-last" viewBox="0 0 24 24"><path d="M6 5l7 7-7 7M18 5v14"/></symbol>
<symbol id="i-edit" viewBox="0 0 24 24"><path d="M4 20h4l10-10-4-4L4 16z"/><path d="M14 6l4 4"/></symbol>
<symbol id="i-img" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M4 18l5-5 4 4 3-3 4 4"/></symbol>
<symbol id="i-brush" viewBox="0 0 24 24"><path d="M4 20c3 1 6-1 6-4 0-2-2-3-3-2s-2 4-3 6z"/><path d="M10 14l9-9 2 2-9 9"/><path d="M17 3l4 4"/></symbol>
<symbol id="mv-book" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#9c8b7a"/><path d="M6.3 6.5h4.5a1.7 1.7 0 011.7 1.7v9.2a1.5 1.5 0 00-1.5-1.5H6.3z" fill="#fff"/><path d="M17.7 6.5h-4.5a1.7 1.7 0 00-1.7 1.7v9.2a1.5 1.5 0 011.5-1.5h4.7z" fill="#efe4d6"/></symbol>
<symbol id="mv-brilliant" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1fc8a9"/><text x="12" y="16.9" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12.5" font-weight="900" fill="#fff">!!</text></symbol>
<symbol id="mv-excellent" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2f6bff"/><text x="12" y="16.9" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12.5" font-weight="900" fill="#fff">!</text></symbol>
<symbol id="mv-best" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#81b64c"/><path d="M12 5.3l2 4.1 4.5.6-3.3 3.2.8 4.5-4-2.2-4 2.2.8-4.5-3.3-3.2 4.5-.6z" fill="#fff"/></symbol>
<symbol id="mv-good" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#4caf50"/><path transform="translate(4.8 5.4) scale(0.6 0.6)" d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" fill="#fff"/></symbol>
<symbol id="mv-decent" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#9ecb45"/><path d="M6.8 12.4l3.4 3.4 7-7.5" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="mv-forced" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#a8d08d"/><path d="M7 12.4l3.3 3.3 6.7-7.2" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="mv-inacc" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#f0b429"/><text x="12" y="17" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="13.5" font-weight="900" fill="#fff" stroke="#9a6200" stroke-width=".7" paint-order="stroke">?</text></symbol>
<symbol id="mv-mistake" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#ff9800"/><text x="12" y="16.9" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11.5" font-weight="900" fill="#fff">?!</text></symbol>
<symbol id="mv-blunder" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#cf3b34"/><text x="12" y="16.9" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12.5" font-weight="900" fill="#fff">??</text></symbol>
</svg>
<nav class="tabs" id="tabs"></nav>
<header class="top">
<div class="mark"><svg viewBox="0 0 45 45"><path d="M21.5 9.5c6.4 0 11.6 5.4 11.6 12.6 0 9.4-3.2 12.4-3.2 15.4H14.6c0-6.4 3.2-9.6 7.4-12.6 2-1.5 2.2-3 1-4.2l-4.4 3.2-4-3.2 3.2-6.4z" fill="currentColor" style="color:var(--pitch)"/></svg></div>
<div class="brand"><b>Vo<i>Chess</i></b><span id="brandSub">free · custom</span></div>
<div class="topr">
<span class="chip own" id="chipOwn" style="display:none">OWNER</span>
<span class="chip net" id="chipNet" style="display:none">NET</span>
<span class="chip ok" id="chipBook">BOOK</span>
<span class="chip ok" id="chipBot">Vorty 1000</span>
<button type="button" class="ib live" id="btnSound"><svg class="ico"><use href="#i-snd"/></svg></button>
<button type="button" class="ava" id="btnAva" data-act="go" data-v="profile">♟</button>
</div>
</header>
<div class="ticker" id="ticker"><span class="pulse"></span><b>VoChess</b></div>
<main>
<section class="screen on" id="s-home">
<div class="hero"><h1>Vo<i>Chess</i></h1><p id="heroTag"></p>
<div class="row"><span class="chip ok" id="heroFree"></span><span class="chip ok" id="heroThemes"></span><span class="chip ok" id="heroBoards"></span><span class="chip ok" id="heroPieces"></span><span class="chip" id="heroAcc"></span></div></div>
<div class="cards stg" id="homeCards"></div>
</section>
<section class="screen" id="s-new">
<div class="wrap"><div class="panel stg">
<div class="ph"><svg class="ico" style="color:var(--a1)"><use href="#i-play"/></svg><h2 id="ngTitle"></h2></div>
<div class="pb ctl">
<div class="crow"><div class="clab"><span id="lbMode"></span></div><div class="seg" id="segMode">
<button type="button" data-act="mode" data-v="bot"></button><button type="button" data-act="mode" data-v="self"></button><button type="button" data-act="mode" data-v="watch"></button></div></div>
<div class="crow" id="rowSide"><div class="clab"><span id="lbColor"></span></div><div class="seg" id="segSide">
<button type="button" data-act="side" data-v="w"></button><button type="button" data-act="side" data-v="b"></button><button type="button" data-act="side" data-v="r"></button></div></div>
<div class="crow"><div class="clab"><span id="lbTime"></span></div><div class="seg" id="segTC">
<button type="button" data-act="tc" data-v="0">∞</button><button type="button" data-act="tc" data-v="60">1+0</button><button type="button" data-act="tc" data-v="180">3+0</button><button type="button" data-act="tc" data-v="300">5+0</button><button type="button" data-act="tc" data-v="600">10+0</button><button type="button" data-act="tc" data-v="1800">30+0</button></div></div>
<div class="note" id="newNote"></div>
<button type="button" class="btn pri w" data-act="start" style="padding:12px"><svg class="ico"><use href="#i-play"/></svg><span id="btnStartT"></span></button>
</div></div></div>
</section>
<section class="screen" id="s-play">
<div class="playwrap stg">
<div class="tray"><span class="who" id="whoTop"></span><div class="pcs" id="capTop"></div><span class="adv" id="advTop" style="display:none"></span><span class="clock" id="clkTop">10:00</span></div>
<div class="brow">
<div class="ebar" id="ebar"><div class="wf" id="ebw"></div><div class="mid"></div><div class="num" id="ebn">0.0</div></div>
<div class="frame" id="frame">
<div class="board" id="board"></div><svg class="arrows" id="arrows"></svg><div class="fx" id="fx"></div>
<div class="pauseveil" id="pauseVeil"><div><b id="pvT"></b><span id="pvS"></span><button type="button" class="btn pri" data-act="resume"><svg class="ico"><use href="#i-play"/></svg><span id="pvB"></span></button></div></div>
</div></div>
<div class="tray"><span class="who" id="whoBot"></span><div class="pcs" id="capBot"></div><span class="adv" id="advBot" style="display:none"></span><span class="clock" id="clkBot">10:00</span></div>
<div class="status" id="status"></div>
<div class="pmbar" id="pmBar" style="display:none"><span class="pmi">⇢</span><b id="pmTxt"></b><span class="grow"></span><button type="button" class="btn sm" data-act="pmCancel"><svg class="ico"><use href="#i-x"/></svg><span id="pmCancelT"></span></button></div>
<div class="ess">
<button type="button" class="btn" data-act="nav" data-d="first"><svg class="ico"><use href="#i-first"/></svg></button>
<button type="button" class="btn" data-act="nav" data-d="prev"><svg class="ico"><use href="#i-prev"/></svg></button>
<button type="button" class="btn" data-act="nav" data-d="next"><svg class="ico"><use href="#i-next"/></svg></button>
<button type="button" class="btn" data-act="nav" data-d="last"><svg class="ico"><use href="#i-last"/></svg></button>
<button type="button" class="btn" data-act="flip"><svg class="ico"><use href="#i-flip"/></svg></button>
<button type="button" class="btn" data-act="undo"><svg class="ico"><use href="#i-undo"/></svg></button>
</div>
<div class="ess">
<button type="button" class="btn" id="btnPause" data-act="pause"><svg class="ico"><use href="#i-pause"/></svg></button>
<button type="button" class="btn" data-act="hint"><svg class="ico"><use href="#i-bulb"/></svg></button>
<button type="button" class="btn" data-act="drawOffer"><svg class="ico"><use href="#i-half"/></svg></button>
<button type="button" class="btn dg" data-act="resign"><svg class="ico"><use href="#i-flag"/></svg></button>
<button type="button" class="btn" data-act="pgn"><svg class="ico"><use href="#i-copy"/></svg></button>
<button type="button" class="btn pri" data-act="go" data-v="new"><svg class="ico"><use href="#i-refresh"/></svg></button>
</div>
<div class="panel"><div class="ph"><h3 id="movesT"></h3><span class="grow"></span><span class="n" id="mvCount">0</span></div><div class="moves" id="moves"></div></div>
<div class="hint" id="playHint" style="text-align:center"></div>
</div>
</section>
<section class="screen" id="s-pult">
<div class="grid2 stg">
<div class="panel">
<div class="ph"><svg class="ico" style="color:var(--a1)"><use href="#i-brush"/></svg><h2 id="pvHead"></h2><span class="grow"></span><span class="n" id="pvName">—</span></div>
<div class="pb">
<div class="frame pvframe"><div class="board" id="pvBoard"></div></div>
<div class="hint" id="pvNote" style="text-align:center;margin-top:10px"></div>
<div class="swatchrow" style="margin-top:11px">
<div class="kpi"><div class="k" id="kBg"></div><div class="v mono" id="pvBg" style="font-size:13px">—</div></div>
<div class="kpi" style="--kc:var(--a2)"><div class="k" id="kAcc"></div><div class="v mono" id="pvAcc" style="font-size:13px">—</div></div>
<div class="kpi" style="--kc:var(--ok)"><div class="k" id="kCon"></div><div class="v mono" id="pvContrast" style="font-size:13px">—</div></div>
<div class="kpi" style="--kc:var(--a3)"><div class="k" id="kPcs"></div><div class="v" id="pvPieces" style="font-size:12px">—</div></div>
</div>
<div class="ess" style="margin-top:11px">
<button type="button" class="btn" data-act="randomTheme"><svg class="ico"><use href="#i-dice"/></svg></button>
<button type="button" class="btn" data-act="exportTheme"><svg class="ico"><use href="#i-dl"/></svg></button>
<button type="button" class="btn" data-act="importTheme"><svg class="ico"><use href="#i-up"/></svg></button>
<button type="button" class="btn" data-act="shareTheme"><svg class="ico"><use href="#i-copy"/></svg></button>
<button type="button" class="btn dg" data-act="resetTheme"><svg class="ico"><use href="#i-refresh"/></svg></button>
</div></div></div>
<div style="display:flex;flex-direction:column;gap:13px">
<div class="panel"><div class="ph"><h2 id="hAppearance"></h2><span class="grow"></span><span class="n" id="themeCount">—</span></div>
<div class="pb ctl">
<div class="sws themes" id="stThemes"></div>
<div class="crow"><div class="clab"><span id="lbAccent"></span><b id="stAccVal">—</b></div><div class="accents" id="stAccents"></div><input type="color" id="stAcc"></div>
<div class="crow"><div class="clab"><span id="lbBg"></span><b id="stBgVal">—</b></div><div class="accents" id="stBgs"></div><input type="color" id="stBg"></div>
<div class="tog"><span id="lbAutoSurf"></span><button type="button" class="sw" data-act="th" data-k="autoSurf"></button></div>
<div class="crow" id="surfRow"><div class="clab"><span id="lbPanel"></span></div><input type="color" id="stSurf"></div>
<div class="tog"><span id="lbAutoText"></span><button type="button" class="sw" data-act="th" data-k="autoText"></button></div>
<div class="crow" id="textRow"><div class="clab"><span id="lbText"></span></div><input type="color" id="stText"></div>
</div></div>
<div class="panel"><div class="ph"><h2 id="hBoard"></h2><span class="grow"></span><span class="n" id="boardCount">—</span></div>
<div class="pb ctl">
<div class="sws" id="stBoards"></div>
<div class="swatchrow">
<div class="crow"><div class="clab"><span id="lbLight"></span></div><input type="color" id="stSqL"></div>
<div class="crow"><div class="clab"><span id="lbDark"></span></div><input type="color" id="stSqD"></div>
</div>
<div class="crow"><div class="clab"><span id="lbBoardSize"></span><b id="lblSize">640</b></div><input type="range" id="rSize" min="280" max="820" step="10" value="640"></div>
<div class="tog"><span id="lbCoords"></span><button type="button" class="sw" data-act="th" data-k="coords"></button></div>
<div class="tog"><span id="lbEvalBar"></span><button type="button" class="sw" data-act="th" data-k="evalBar"></button></div>
</div></div>
<div class="panel"><div class="ph"><h2 id="hPieces"></h2><span class="grow"></span><span class="n" id="pieceCount">—</span></div>
<div class="pb ctl">
<div class="pset" id="stPieces"></div>
<div class="swatchrow">
<div class="crow"><div class="clab"><span id="lbWhiteP"></span></div><input type="color" id="stPcW"></div>
<div class="crow"><div class="clab"><span id="lbBlackP"></span></div><input type="color" id="stPcB"></div>
</div>
<div class="crow"><div class="clab"><span id="lbOutline"></span></div><input type="color" id="stPcO"></div>
<div class="crow"><div class="clab"><span id="lbPScale"></span><b id="lblPsc">93%</b></div><input type="range" id="rPsc" min="70" max="100" step="1" value="93"></div>
</div></div>
<div class="panel"><div class="ph"><h2 id="hIface"></h2></div>
<div class="pb ctl">
<div class="crow"><div class="clab"><span id="lbLang"></span></div><select id="selLang"></select></div>
<div class="crow"><div class="clab"><span id="lbFont"></span><b id="lblFs">100%</b></div><input type="range" id="rFs" min="85" max="130" step="5" value="100"></div>
<div class="crow"><div class="clab"><span id="lbRadius"></span><b id="lblRad">12</b></div><input type="range" id="rRad" min="0" max="24" step="2" value="12"></div>
<div class="crow"><div class="clab"><span id="lbGlow"></span><b id="lblGlow">60%</b></div><input type="range" id="rGlow" min="0" max="100" step="5" value="60"></div>
<div class="crow"><div class="clab"><span id="lbGrain"></span><b id="lblGrain">5%</b></div><input type="range" id="rGrain" min="0" max="15" step="1" value="5"></div>
<div class="crow"><div class="clab"><span id="lbAnim"></span><b id="lblAnim">100%</b></div><input type="range" id="rAnim" min="0" max="200" step="10" value="100"></div>
<div class="crow"><div class="clab"><span id="lbVol"></span><b id="lblVol">60%</b></div><input type="range" id="rVol" min="0" max="100" step="5" value="60"></div>
<div class="crow"><div class="clab"><span id="lbDepth"></span><b id="lblDepth">8</b></div><input type="range" id="rDepth" min="3" max="12" step="1" value="8"></div>
<div class="crow"><div class="clab"><span id="lbThink"></span><b id="lblThink">1800</b></div><input type="range" id="rThink" min="300" max="4000" step="100" value="1800"></div>
<div class="crow"><div class="clab"><span id="lbTrade"></span><b id="lblTrade">70</b></div><input type="range" id="rTrade" min="0" max="150" step="5" value="70"></div>
<div class="tog"><span id="lbPre"></span><button type="button" class="sw" data-act="th" data-k="premove"></button></div>
<div class="tog"><span id="lbMotion"></span><button type="button" class="sw" data-act="th" data-k="motion"></button></div>
<div class="tog"><span id="lbSound"></span><button type="button" class="sw" data-act="th" data-k="sound"></button></div>
<div class="tog"><span id="lbFx"></span><button type="button" class="sw" data-act="th" data-k="dragFx"></button></div>
<div class="tog" id="togDrag"><span id="lbDrag"></span><button type="button" class="sw" data-act="th" data-k="drag"></button></div>
<div class="note" id="dragNote"></div>
<div class="tog"><span id="lbAutoQ"></span><button type="button" class="sw" data-act="th" data-k="autoQueen"></button></div>
<div class="tog"><span id="lbBook"></span><button type="button" class="sw" data-act="th" data-k="useBook"></button></div>
<div class="tog"><span id="lbTactics"></span><button type="button" class="sw" data-act="th" data-k="tactics"></button></div>
<button type="button" class="btn w" data-act="bookReload"><svg class="ico"><use href="#i-refresh"/></svg><span id="btnBookReload"></span></button>
</div></div>
</div></div>
</section>
<section class="screen" id="s-open">
<div class="grid2 stg">
<div class="panel"><div class="ph"><svg class="ico" style="color:var(--a1)"><use href="#i-book"/></svg><h2 id="hOpen"></h2><span class="grow"></span><span class="n" id="bookCount">0</span></div>
<div class="pb"><div class="srch" style="margin-bottom:10px"><input type="search" id="oSearch"><select id="oSide"><option value="all"></option><option value="white"></option><option value="black"></option></select></div><div class="olist" id="oList"></div></div></div>
<div class="panel"><div class="ph"><h2 id="oTitle">—</h2><span class="grow"></span><span class="n" id="oEco">—</span><span class="n" id="oStep">0/0</span></div>
<div class="pb"><p class="hint" id="oDesc" style="margin-bottom:10px"></p><div class="omoves" id="oMoves"></div>
<div class="frame" id="oFrame" style="margin:0 auto 11px"><div class="board" id="oboard"></div></div>
<div class="ess" style="margin-bottom:9px">
<button type="button" class="btn" data-act="onav" data-d="first"><svg class="ico"><use href="#i-first"/></svg></button>
<button type="button" class="btn" data-act="onav" data-d="prev"><svg class="ico"><use href="#i-prev"/></svg></button>
<button type="button" class="btn" data-act="onav" data-d="next"><svg class="ico"><use href="#i-next"/></svg></button>
<button type="button" class="btn" data-act="onav" data-d="last"><svg class="ico"><use href="#i-last"/></svg></button>
<button type="button" class="btn" data-act="oauto" id="btnOAuto">▶</button>
<button type="button" class="btn" data-act="oflip"><svg class="ico"><use href="#i-flip"/></svg></button>
</div>
<button type="button" class="btn pri w" data-act="oplay"><svg class="ico"><use href="#i-play"/></svg><span id="btnPlayHere"></span></button>
</div></div></div>
</section>
<section class="screen" id="s-analyze">
<div class="grid2 stg">
<div class="panel"><div class="ph"><svg class="ico" style="color:var(--a1)"><use href="#i-chart"/></svg><h2 id="hAn"></h2><span class="grow"></span><span class="n" id="anState">—</span></div>
<div class="pb"><p class="hint" id="anHint" style="margin-bottom:8px"></p><textarea id="pgnIn" placeholder="1. e4 e5 2. Nf3 Nc6 3. Bb5 a6"></textarea>
<div class="ess" style="margin-top:10px"><button type="button" class="btn pri" data-act="anPgn" id="btnAnPgn"></button><button type="button" class="btn" data-act="anCur" id="btnAnCur"></button></div>
<div id="anProg" style="margin-top:10px;display:none"><div class="bar"><i id="anBar" style="width:0;background:linear-gradient(90deg,var(--a1),var(--a2))"></i></div><div class="hint mono" id="anTxt" style="margin-top:6px"></div></div>
</div></div>
<div class="panel"><div class="ph"><h2 id="hGraph"></h2><span class="grow"></span><span class="n" id="anAcc">—</span></div>
<div class="pb"><svg class="graph" id="graph" viewBox="0 0 600 128" preserveAspectRatio="none"></svg><div class="glegend" id="anLegend"></div><div class="grid3" id="anSummary" style="margin-top:11px"></div></div></div>
</div>
<div class="panel" style="margin-top:13px"><div class="ph"><h2 id="hAnBoard"></h2><span class="grow"></span><span class="n" id="anStep">0/0</span></div>
<div class="pb" style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start">
<div class="frame pvframe" style="max-width:400px;flex:1 1 300px;margin:0"><div class="board" id="anBoard"></div></div>
<div style="flex:1 1 220px;display:flex;flex-direction:column;gap:9px">
<div class="ess">
<button type="button" class="btn" data-act="anNav" data-d="first"><svg class="ico"><use href="#i-first"/></svg></button>
<button type="button" class="btn" data-act="anNav" data-d="prev"><svg class="ico"><use href="#i-prev"/></svg></button>
<button type="button" class="btn" data-act="anNav" data-d="next"><svg class="ico"><use href="#i-next"/></svg></button>
<button type="button" class="btn" data-act="anNav" data-d="last"><svg class="ico"><use href="#i-last"/></svg></button>
</div><div class="hint" id="anBoardHint"></div></div></div></div>
<div class="panel" style="margin-top:13px"><div class="ph"><h2 id="hAnMoves"></h2><span class="grow"></span><button type="button" class="btn sm" data-act="anExport"><svg class="ico"><use href="#i-dl"/></svg>PGN</button></div>
<div class="pb tblwrap" style="max-height:330px"><table class="tbl"><thead><tr><th>№</th><th id="thW"></th><th id="thEw"></th><th id="thB"></th><th id="thEb"></th><th id="thLoss"></th></tr></thead><tbody id="anRows"></tbody></table></div></div>
</section>
<section class="screen" id="s-games">
<div class="panel stg"><div class="ph"><svg class="ico" style="color:var(--a1)"><use href="#i-lib"/></svg><h2 id="hGames"></h2><span class="grow"></span><span class="n" id="gCount">0</span></div>
<div class="pb">
<div class="srch" style="margin-bottom:9px"><input type="search" id="gSearch">
<select id="gRes"><option value="all"></option><option value="win"></option><option value="loss"></option><option value="draw"></option></select>
<select id="gSort"><option value="date"></option><option value="old"></option><option value="acc"></option><option value="moves"></option><option value="manual"></option></select></div>
<div class="views" id="gViews" style="margin-bottom:9px"></div>
<div class="bulk" id="gBulk" style="display:none;margin-bottom:9px"><span class="grow" id="gBulkTxt"></span><button type="button" class="btn sm" data-act="gSaveView" id="btnSaveFilter"></button><button type="button" class="btn sm dg" data-act="gDel"><svg class="ico"><use href="#i-trash"/></svg></button><button type="button" class="btn sm" data-act="gClear" id="btnClearSel"></button></div>
<div class="tblwrap"><table class="tbl"><thead><tr><th style="width:30px"><input type="checkbox" id="gAll"></th><th id="thDate"></th><th id="thOpp"></th><th id="thRes"></th><th id="thMoves"></th><th id="thAcc"></th><th id="thOpen"></th><th></th></tr></thead><tbody id="gRows"></tbody></table></div>
<div class="empty" id="gEmpty" style="display:none"><div class="big">♟</div><span id="gEmptyT"></span></div>
</div></div>
</section>
<section class="screen" id="s-engine">
<div class="wrapwide stg">
<div class="panel">
<div class="ph"><svg class="ico" style="color:var(--a3)"><use href="#i-key"/></svg><h2 id="hEngine"></h2><span class="grow"></span><span class="n" id="ownBadge"></span><button type="button" class="btn sm" data-act="engRefresh"><svg class="ico"><use href="#i-refresh"/></svg></button></div>
<div class="pb ctl">
<div class="crow"><div class="clab"><span id="lbEngPlayer"></span></div><select id="engPlayer"></select></div>
<div class="crow"><div class="clab"><span id="lbEngCat"></span></div><div class="seg" id="segEngCat">
<button type="button" data-act="engCat" data-v="bullet"></button><button type="button" data-act="engCat" data-v="blitz"></button><button type="button" data-act="engCat" data-v="rapid"></button><button type="button" data-act="engCat" data-v="classical"></button></div></div>
<div class="crow"><div class="clab"><span id="lbEngElo"></span><b id="lblEngElo">300</b></div><input type="range" id="rEngElo" min="100" max="3500" step="10" value="300"></div>
<div class="ess">
<button type="button" class="btn pri" data-act="engApply"><svg class="ico"><use href="#i-check"/></svg><span id="btnEngApply"></span></button>
<button type="button" class="btn" data-act="engReset"><span id="btnEngReset"></span></button>
<button type="button" class="btn" data-act="engMax"><span id="btnEngMax"></span></button>
</div>
<div class="panel"><div class="ph"><h3 id="hEngTable"></h3><span class="grow"></span><span class="n" id="engCount">0</span><button type="button" class="btn sm" data-act="engExport"><svg class="ico"><use href="#i-dl"/></svg></button></div>
<div class="pb tblwrap" style="max-height:420px"><table class="tbl"><thead><tr><th id="thEngName"></th><th id="thEngBu"></th><th id="thEngBl"></th><th id="thEngRa"></th><th id="thEngCl"></th><th></th></tr></thead><tbody id="engRows"></tbody></table></div></div>
</div></div>
</div>
</section>
<section class="screen" id="s-profile">
<div id="profGate" class="wrap stg" style="display:none">
<div class="panel"><div class="ph"><svg class="ico" style="color:var(--a1)"><use href="#i-user"/></svg><h2 id="hProf"></h2></div>
<div class="pb ctl">
<p class="hint" id="profHint"></p>
<div class="crow"><div class="clab"><span id="lbName"></span></div><input type="text" id="regName" maxlength="18"></div>
<div class="crow"><div class="clab"><span id="lbAvatar"></span></div>
<div style="display:flex;gap:12px;align-items:center"><div class="avabig" id="regAvaBig">♞</div>
<div style="flex:1;display:flex;flex-direction:column;gap:6px">
<button type="button" class="btn w" data-act="avaPickFile"><svg class="ico"><use href="#i-img"/></svg><span id="btnUpload"></span></button>
<button type="button" class="btn sm w" data-act="avaClear" id="btnRemoveImg"></button><div class="hint" id="imgHint"></div></div></div>
<div class="avapick" id="avaPick" style="margin-top:8px"></div></div>
<div class="crow"><div class="clab"><span id="lbCountry"></span></div><select id="regCountry"></select></div>
<div class="crow"><div class="clab"><span id="lbBio"></span></div><input type="text" id="regBio" maxlength="80"></div>
<button type="button" class="btn pri w" data-act="regCreate" style="padding:11px" id="btnCreate"></button>
</div></div>
<div class="panel" style="margin-top:13px"><div class="ph"><h3 id="hProfilesHere"></h3><span class="grow"></span><span class="n" id="accN">0</span></div>
<div class="pb" id="accList" style="display:flex;flex-direction:column;gap:7px"></div></div>
</div>
<div id="profBody" style="display:none">
<div class="grid2 stg">
<div class="panel"><div class="ph"><svg class="ico" style="color:var(--a1)"><use href="#i-user"/></svg><h2 id="hProf2"></h2><span class="grow"></span><button type="button" class="btn sm" data-act="profEdit"><svg class="ico"><use href="#i-edit"/></svg></button></div>
<div class="pb">
<div style="display:flex;gap:13px;align-items:center;margin-bottom:12px"><div class="avabig" id="pAva">♞</div>
<div style="min-width:0"><div style="font-size:calc(19px*var(--fs));font-weight:800" id="pName"></div>
<div class="mono" style="color:var(--a1);font-size:13px">ELO <b id="pElo">300</b> · <span id="pTitle"></span></div><div class="hint" id="pMeta"></div></div></div>
<p class="hint" id="pBio" style="margin-bottom:11px"></p>
<div class="ess" style="margin-bottom:11px"><button type="button" class="btn" data-act="avaPickFile"><svg class="ico"><use href="#i-img"/></svg></button><button type="button" class="btn" data-act="avaClear"><svg class="ico"><use href="#i-x"/></svg></button></div>
<svg id="spark" viewBox="0 0 300 34" preserveAspectRatio="none" style="width:100%;height:34px;display:block"></svg>
<div class="grid3" style="margin-top:11px" id="pStats"></div><div class="grid3" style="margin-top:9px" id="pRatings"></div>
<div class="note" id="ratingNote" style="margin-top:11px"></div>
<div class="ess" style="margin-top:11px"><button type="button" class="btn" data-act="go" data-v="games"><svg class="ico"><use href="#i-lib"/></svg></button><button type="button" class="btn" data-act="profSwitch" id="btnSwitch"></button></div>
<div class="ess" style="margin-top:6px"><button type="button" class="btn" data-act="profExport"><svg class="ico"><use href="#i-dl"/></svg></button><button type="button" class="btn dg" data-act="profDelete"><svg class="ico"><use href="#i-trash"/></svg></button></div>
</div></div>
<div class="panel"><div class="ph"><h2 id="hAch"></h2><span class="grow"></span><span class="n" id="achN">0/8</span></div>
<div class="pb" style="display:flex;flex-direction:column;gap:8px" id="achList"></div></div>
</div>
<div class="panel" style="margin-top:13px"><div class="ph"><h3 id="hRecent"></h3></div><div class="pb" id="pRecent" style="display:flex;flex-direction:column;gap:6px"></div></div>
</div>
<input type="file" id="avaFile" accept="image/*" style="display:none">
</section>
<section class="screen" id="s-online">
<div class="wrap stg"><div class="panel">
<div class="ph"><svg class="ico" style="color:var(--a1)"><use href="#i-globe"/></svg><h2 id="hOnline"></h2><span class="grow"></span><span class="n" id="winChip">±50</span></div>
<div class="pb ctl">
<div class="crow"><div class="clab"><span id="lbWindow"></span><b id="winNow">±50</b></div><div class="seg" id="segWin">
<button type="button" data-act="win" data-v="50"></button><button type="button" data-act="win" data-v="100"></button><button type="button" data-act="win" data-v="any"></button></div></div>
<div class="crow"><div class="clab"><span id="lbCat"></span><b id="catNow"></b></div><div class="seg" id="segCat">
<button type="button" data-act="cat" data-v="bullet"></button><button type="button" data-act="cat" data-v="blitz"></button><button type="button" data-act="cat" data-v="rapid"></button><button type="button" data-act="cat" data-v="classical"></button></div></div>
<div class="crow"><div class="clab"><span id="lbRated"></span><b id="ratedNow"></b></div><div class="seg" id="segRated">
<button type="button" data-act="rated" data-v="1"></button><button type="button" data-act="rated" data-v="0"></button></div></div>
<div class="note warn" id="onlineStatus"></div>
<button type="button" class="btn pri w" data-act="findGame"><svg class="ico"><use href="#i-globe"/></svg><span id="btnFind"></span></button>
<div class="hint" id="onlineHint"></div>
</div></div></div>
</section>
</main>
<div id="dragLayer"></div>
<div class="scrim" id="scrim" data-act="closeDrawer"></div>
<aside class="drawer" id="drawer"><div class="dh"><h3 id="dTitle" style="font-size:14px;flex:1"></h3><button type="button" class="ib" data-act="closeDrawer"><svg class="ico"><use href="#i-x"/></svg></button></div><div class="db" id="dBody"></div></aside>
<div class="modal" id="modal"><div class="mbox" id="mbox"></div></div>
<div class="toasts" id="toasts"></div>
<div id="disclaimer"><div class="dbox"><h3 id="discT"></h3><ul id="discList"></ul><div class="df" id="discHint"></div></div></div>
<script>
"use strict";
var drawPending=false;
const I18N={
ru:{home:"Меню",play:"Игра",pult:"Пульт",open:"Дебюты",analyze:"Разбор",games:"Партии",profile:"Профиль",online:"Онлайн",lead:"Лидеры",engine:"Движок",close:"Закрыть",save:"Сохранить",cancel:"Отмена",undo:"Отменить ход",reset:"Сброс",random:"Случайно",export:"Экспорт",import:"Импорт",copy:"Копировать",copied:"Скопировано",search:"Поиск",free:"100% бесплатно",guest:"Гость",playMenu:"Играть",playMenuS:"С ботом или по сети — выберите режим",playBot:"С ботом",playNet:"По сети",newGame:"Новая партия",mode:"Режим",vsBot:"🤖 Против Vorty",selfPlay:"🤝 Сам с собой",watch:"👁 Vorty vs Vorty",color:"Ваш цвет",white:"Белые",black:"Чёрные",rnd:"Случайно",time:"Контроль времени",start:"Начать партию",yourTurn:"Ваш ход",botThink:"Vorty думает",oppThink:"Соперник думает",paused:"Пауза",pausedLong:"Часы остановлены, Vorty не ходит. Партия ждёт вас.",resume:"Продолжить",resign:"Сдаться",draw:"Ничья",hint:"Подсказка",flip:"Перевернуть",moves:"Ходы",check:"Шах!",mateW:"Мат! Победа белых",mateB:"Мат! Победа чёрных",stale:"Пат — ничья",d50:"Ничья: правило 50 ходов",dRep:"Ничья: троекратное повторение",dMat:"Ничья: недостаточно материала",timeout:"Время вышло",resignedS:"Партия сдана",agreedDraw:"Ничья по соглашению",noMoves:"Нет ходов",undone:"Ход отменён",offerSent:"Ничья предложена — соперник думает",offerAuto:"Предложение снято: соперник сделал ход",appearance:"Тема сайта",accent:"Акцент",bg:"Цвет заднего фона",autoSurf:"🎨 Панели от фона автоматически",panelC:"Цвет панелей",autoText:"🔤 Текст автоматически",textC:"Цвет текста",board:"Доска",lightSq:"Светлые клетки",darkSq:"Тёмные клетки",boardSize:"Размер доски в партии",pieces:"Фигуры",whiteP:"Белые фигуры",blackP:"Чёрные фигуры",outline:"Обводка",pScale:"Размер фигур",iface:"Интерфейс и атмосфера",fontS:"Масштаб текста",radius:"Скругление углов",glow:"Свечение",grain:"Зерно фона",anim:"Скорость анимации",vol:"Громкость",depth:"Глубина поиска",think:"Время на ход, мс",trade:"Тяга к разменам",premove:"⇢ Преход (ход заранее)",coords:"🔤 Координаты на доске",evalBar:"📊 Полоса оценки",autoQ:"♛ Авто-ферзь",bookOn:"Дебютная книга",tactics:"🛡 Тактический контроль",dragM:"🖐 Перетаскивание мышью",dragTouch:"На телефоне перетаскивание отключено: конфликтует с прокруткой. Ходите двумя касаниями.",dragMouse:"Перетаскивание работает мышью: зажмите фигуру и тяните.",lang:"Язык интерфейса",preview:"Живой предпросмотр",previewNote:"Начальная позиция. Доска выглядит точно как в партии — та же рамка, клетки, фигуры и координаты.",contrast:"Контраст текста",locked:"У вас нет нужных прав для использования этой функции",onlineT:"Онлайн-подбор",windowR:"Разброс по рейтингу",anyRange:"любой рейтинг",wAny:"Любая",category:"Категория времени",bullet:"Пуля",blitz:"Блиц",rapid:"Рапид",classical:"Классика",rated:"Рейтинговая",unrated:"Без рейтинга",findGame:"Найти игру",createP:"Создать профиль",name:"Имя игрока",avatar:"Аватар",upload:"Загрузить свою картинку",removeImg:"Убрать картинку",imgHint:"JPG, PNG, WebP или GIF до 8 МБ. Обрежется по центру до 160×160 и сохранится.",country:"Страна",bio:"О себе",signIn:"Войти",signOut:"Сменить профиль",delProf:"Удалить профиль",editP:"Изменить",profilesHere:"Профили на этом устройстве",noProfiles:"Пока нет ни одного профиля.",rating:"Рейтинг",wins:"Победы",losses:"Поражения",draws:"Ничьи",gamesN:"Партий",avgAcc:"Ср. точность",streak:"Серия",achv:"Достижения",recent:"Последние партии",library:"Библиотека партий",result:"Результат",date:"Дата",opponent:"Соперник",accuracy:"Точность",opening:"Дебют",note:"Заметка",saveNote:"Сохранить заметку",toBoard:"На доску",analyzeThis:"Разобрать",deleted:"Удалено партий",selected:"выбрано",emptyG:"Партий пока нет. Сыграйте партию — она сохранится в вашем профиле.",analyzeT:"Разбор партии",pastePgn:"Вставьте PGN или разберите текущую партию. Каждый ход сравнивается с лучшим ходом Vorty.",anPgn:"Разобрать PGN",anCur:"Текущую партию",analyzing:"идёт",graph:"График оценки",anBoard:"Просмотр партии",anBoardHint:"Мотайте партию стрелками или кликайте по строкам таблицы: оценка хода показывается маленьким SVG-значком в углу клетки, куда сделан ход.",brilliant:"Бриллиантовый",excellent:"Блестящий",best:"Лучший ход",good:"Хороший ход",decent:"Неплохой ход",theory:"Теоретический ход",inacc:"Неточность",mistake:"Ошибка",blunder:"Зевок",forced:"Вынужденный",needPgn:"Вставьте PGN",noGame:"Сначала сыграйте партию",openingsT:"Изучение дебютов",asWhite:"За белых",asBlack:"За чёрных",playHere:"Играть отсюда",pm:"Преход",pmSet:"Преход записан",pmCanceled:"Преход отменён",pmIllegal:"Преход невозможен — отменён",hideResign:"Соперник свернул партию — сдача",youResigned:"Вы свернули партию — сдача",oppResigned:"Соперник сдался — ваша победа",youWin:"Победа!",youLose:"Поражение",drawResult:"Ничья",drawIncoming:"Соперник предлагает ничью",accept:"Принять",decline:"Отклонить",drawAccepted:"Ничья принята",oppDeclined:"Соперник отклонил ничью",botAccepted:"Vorty принял ничью",botDeclined:"Vorty моментально отклонил ничью — он выигрывает",matched:"Соперник найден",bookReady:"Книга готова",bookMissing:"Книга не найдена — Vorty играет поиском",bookLines:"линий",bookReload:"Перезагрузить книгу",ready:"Готово",demo:"демо",newest:"Сначала новые",oldest:"Сначала старые",byAcc:"По точности",byLen:"По длине",manual:"Свой порядок",allRes:"Любой результат",vAll:"Все",vWins:"Победы",vClean:"Точность >85%",vWeek:"За неделю",loss:"Потеря",evalT:"Оценка",done:"готово",saveFilter:"Сохранить фильтр",tagline:"Начинающий шахматный проект. Полностью бесплатный и настраивается под себя целиком: цвета сайта, фон, доска, фигуры, аватар.",themesN:"тем",boardsN:"досок",piecesN:"фигур",continueG:"Продолжить партию",pausedS:"на паузе · часы стоят",runningS:"партия идёт",mouseHint:"🖱 Зажмите фигуру и тяните либо нажмите на неё, потом на клетку.",touchHint:"📱 Тап по фигуре → тап по клетке. Перетаскивание на телефоне отключено.",pauseHint:"⏸ Выход в меню или на другую вкладку ставит партию на паузу: часы стоят, Vorty не ходит.",imgBad:"Нужна картинка: JPG, PNG, WebP или GIF",imgBig:"Файл больше 8 МБ",nameShort:"Имя минимум 2 символа",nameTaken:"Такое имя уже есть",restored:"Восстановлено",achA:"Первая победа",achB:"Без зевков",achC:"Знаток теории",achD:"Три победы",achE:"Серия из трёх",achF:"Марафон",achG:"Рейтинг 400",achH:"Свой стиль",discT:"⚠️ Добро пожаловать в VoChess",disc1:"Проект начинающий: рейтинг может отниматься и постоянно меняться.",disc2:"В разделе «Дебюты» возможны ошибки.",disc3:"За читерство и нечестную накрутку рейтинг сбрасывается до 100.",disc4:"Популярные шахматисты могут получить свой ник и титул — напишите тикет с доказательством.",discHint:"Закроется через 2.5 сек · нажмите, чтобы закрыть",cPult:"Пульт и настройки",cPultS:"Темы, фон, доска, фигуры, язык, звук и поведение — всё в одном месте.",cOpen:"Дебюты",cOpenS:"20 дебютов с кодами ECO, точными линиями и объяснением каждого хода.",cAn:"Разбор партии",cAnS:"Вставьте PGN — получите оценку каждого хода, график и точность.",cProf:"Профиль",cProfS:"Свой аватар картинкой, ник, рейтинг, статистика и достижения.",cGames:"Библиотека партий",cGamesS:"Поиск, фильтры, заметки, разбор, свой порядок и удаление с отменой.",cLead:"Лидеры",cLeadS:"Все аккаунты и их рейтинг во всех режимах.",leadT:"Лидеры",players:"игроков",you:"это вы",ldEmpty:"Аккаунтов пока нет.",ldByName:"По имени",ldAll:"Рейтинг во всех режимах",ldSrv:"сервер",ldLocal:"локально",ldFix:"правка владельца",owner:"Владелец",engineT:"Движок",engPlayer:"Игрок",engCat:"Категория",engElo:"Новый рейтинг",engApply:"Применить",engReset:"Сброс 300",engMax:"Макс 3500",engTable:"Все игроки",engName:"Игрок",applied:"Рейтинг обновлён",engPick:"Выбрать",cEng:"Движок",cEngS:"Панель владельца: рейтинги игроков и параметры Vorty."},
en:{home:"Menu",play:"Play",pult:"Console",open:"Openings",analyze:"Analysis",games:"Games",profile:"Profile",online:"Online",lead:"Leaders",engine:"Engine",close:"Close",save:"Save",cancel:"Cancel",undo:"Undo move",reset:"Reset",random:"Random",export:"Export",import:"Import",copy:"Copy",copied:"Copied",search:"Search",free:"100% free",guest:"Guest",playMenu:"Play",playMenuS:"Against the bot or online — pick a mode",playBot:"Vs bot",playNet:"Online",newGame:"New game",mode:"Mode",vsBot:"🤖 vs Vorty",selfPlay:"🤝 Play yourself",watch:"👁 Vorty vs Vorty",color:"Your colour",white:"White",black:"Black",rnd:"Random",time:"Time control",start:"Start game",yourTurn:"Your turn",botThink:"Vorty is thinking",oppThink:"Opponent is thinking",paused:"Paused",pausedLong:"Clock stopped, Vorty is waiting. The game is on hold for you.",resume:"Resume",resign:"Resign",draw:"Draw",hint:"Hint",flip:"Flip",moves:"Moves",check:"Check!",mateW:"Checkmate! White wins",mateB:"Checkmate! Black wins",stale:"Stalemate — draw",d50:"Draw: 50-move rule",dRep:"Draw: threefold repetition",dMat:"Draw: insufficient material",timeout:"Time out",resignedS:"Game resigned",agreedDraw:"Draw by agreement",noMoves:"No moves",undone:"Move undone",offerSent:"Draw offered — opponent is thinking",offerAuto:"Offer withdrawn: the opponent moved",appearance:"Site theme",accent:"Accent",bg:"Background colour",autoSurf:"🎨 Derive panels from background",panelC:"Panel colour",autoText:"🔤 Automatic text colour",textC:"Text colour",board:"Board",lightSq:"Light squares",darkSq:"Dark squares",boardSize:"Board size in game",pieces:"Pieces",whiteP:"White pieces",blackP:"Black pieces",outline:"Outline",pScale:"Piece size",iface:"Interface & atmosphere",fontS:"Text scale",radius:"Corner radius",glow:"Glow",grain:"Background grain",anim:"Animation speed",vol:"Volume",depth:"Search depth",think:"Time per move, ms",trade:"Trade appetite",premove:"⇢ Premove",coords:"🔤 Board coordinates",evalBar:"📊 Evaluation bar",autoQ:"♛ Auto-queen",bookOn:"Opening book",tactics:"🛡 Tactical check",dragM:"🖐 Mouse dragging",dragTouch:"Dragging is disabled on phones: it fights with scrolling. Use two taps.",dragMouse:"Dragging works with a mouse: hold a piece and drag.",lang:"Interface language",preview:"Live preview",previewNote:"Starting position. The board looks exactly like in a game — same frame, squares, pieces and coordinates.",contrast:"Text contrast",locked:"You do not have the required permissions to use this feature",onlineT:"Online matchmaking",windowR:"Rating spread",anyRange:"any rating",wAny:"Any",category:"Time category",bullet:"Bullet",blitz:"Blitz",rapid:"Rapid",classical:"Classical",rated:"Rated",unrated:"Unrated",findGame:"Find game",createP:"Create profile",name:"Player name",avatar:"Avatar",upload:"Upload your own picture",removeImg:"Remove picture",imgHint:"JPG, PNG, WebP or GIF up to 8 MB. Centre-cropped to 160×160 and stored.",country:"Country",bio:"About you",signIn:"Sign in",signOut:"Switch profile",delProf:"Delete profile",editP:"Edit",profilesHere:"Profiles on this device",noProfiles:"No profiles yet.",rating:"Rating",wins:"Wins",losses:"Losses",draws:"Draws",gamesN:"Games",avgAcc:"Avg accuracy",streak:"Streak",achv:"Achievements",recent:"Recent games",library:"Game library",result:"Result",date:"Date",opponent:"Opponent",accuracy:"Accuracy",opening:"Opening",note:"Note",saveNote:"Save note",toBoard:"To board",analyzeThis:"Analyse",deleted:"Games deleted",selected:"selected",emptyG:"No games yet. Play one — it will be saved to your profile.",analyzeT:"Game analysis",pastePgn:"Paste a PGN or analyse the current game. Every move is compared with Vorty's best move.",anPgn:"Analyse PGN",anCur:"Current game",analyzing:"running",graph:"Evaluation graph",anBoard:"Game view",anBoardHint:"Scroll the game with the arrows or click table rows: each move's verdict appears as a tiny SVG badge in the corner of the destination square.",brilliant:"Brilliant",excellent:"Excellent",best:"Best move",good:"Good move",decent:"Decent move",theory:"Theoretical move",inacc:"Inaccuracy",mistake:"Mistake",blunder:"Blunder",forced:"Forced",needPgn:"Paste a PGN",noGame:"Play a game first",openingsT:"Opening study",asWhite:"As White",asBlack:"As Black",playHere:"Play from here",pm:"Premove",pmSet:"Premove queued",pmCanceled:"Premove cancelled",pmIllegal:"Premove illegal — cancelled",hideResign:"Opponent minimised the game — resigned",youResigned:"You minimised the game — resigned",oppResigned:"Opponent resigned — you win",youWin:"Victory!",youLose:"Defeat",drawResult:"Draw",drawIncoming:"Opponent offers a draw",accept:"Accept",decline:"Decline",drawAccepted:"Draw accepted",oppDeclined:"Opponent declined the draw",botAccepted:"Vorty accepted the draw",botDeclined:"Vorty instantly declined — it is winning",matched:"Opponent found",bookReady:"Book ready",bookMissing:"Book not found — Vorty plays by search",bookLines:"lines",bookReload:"Reload book",ready:"Ready",demo:"demo",newest:"Newest first",oldest:"Oldest first",byAcc:"By accuracy",byLen:"By length",manual:"Custom order",allRes:"Any result",vAll:"All",vWins:"Wins",vClean:"Accuracy >85%",vWeek:"This week",loss:"Loss",evalT:"Eval",done:"done",saveFilter:"Save filter",tagline:"A young chess project. Completely free and fully customisable: site colours, background, board, pieces, avatar.",themesN:"themes",boardsN:"boards",piecesN:"piece sets",continueG:"Continue game",pausedS:"paused · clock stopped",runningS:"game running",mouseHint:"🖱 Hold a piece and drag, or tap it and then the target square.",touchHint:"📱 Tap a piece → tap a square. Dragging is disabled on phones.",pauseHint:"⏸ Leaving to the menu or another tab pauses the game: the clock stops and Vorty waits.",imgBad:"Need an image: JPG, PNG, WebP or GIF",imgBig:"File is larger than 8 MB",nameShort:"Name needs at least 2 characters",nameTaken:"That name already exists",restored:"Restored",achA:"First win",achB:"No blunders",achC:"Theory expert",achD:"Three wins",achE:"Streak of three",achF:"Marathon",achG:"Rating 400",achH:"Own style",discT:"⚠️ Welcome to VoChess",disc1:"This is a young project: rating may be deducted and keep changing.",disc2:"The Openings section may contain mistakes.",disc3:"Cheating or unfair rating boosting resets your rating to 100.",disc4:"Popular chess players can claim their nickname and title — send a ticket with proof.",discHint:"Closes in 2.5 s · tap to close",cPult:"Console & settings",cPultS:"Themes, background, board, pieces, language, sound and behaviour — all in one place.",cOpen:"Openings",cOpenS:"20 openings with ECO codes, verified lines and an explanation for every move.",cAn:"Game analysis",cAnS:"Paste a PGN — get a verdict for every move, a graph and accuracy.",cProf:"Profile",cProfS:"Your own picture avatar, nickname, rating, stats and achievements.",cGames:"Game library",cGamesS:"Search, filters, notes, analysis, custom order and delete with undo.",cLead:"Leaders",cLeadS:"Every account and its rating in all modes.",leadT:"Leaders",players:"players",you:"this is you",ldEmpty:"No accounts yet.",ldByName:"By name",ldAll:"Rating in all modes",ldSrv:"server",ldLocal:"local",ldFix:"owner edit",owner:"Owner",engineT:"Engine",engPlayer:"Player",engCat:"Category",engElo:"New rating",engApply:"Apply",engReset:"Reset 300",engMax:"Max 3500",engTable:"All players",engName:"Player",applied:"Rating updated",engPick:"Select",cEng:"Engine",cEngS:"Owner console: player ratings and Vorty parameters."}
};
const LANGS={ru:"🇷🇺 Русский",en:"🇬🇧 English"};
const COUNTRIES=["🇷🇺 Россия","🇺🇦 Україна","🇧🇾 Беларусь","🇰🇿 Қазақстан","🇺🇸 USA","🇬🇧 UK","🇩🇪 Deutschland","🇫🇷 France","🇪🇸 España","🇮🇹 Italia","🇵🇱 Polska","🇮🇳 India","🇨🇳 中国","🇯🇵 日本","🇰🇷 한국","🌍 Other"];
function detectLang(){try{const l=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];for(const raw of l){if(!raw)continue;const b=String(raw).toLowerCase().split('-')[0];if(I18N[b])return b}}catch(e){}return 'en'}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const COARSE=(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)||(navigator.maxTouchPoints||0)>0;
const t=k=>(I18N[S.lang]&&I18N[S.lang][k])||I18N.en[k]||I18N.ru[k]||k;
function h2r(h){h=String(h).replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255]}
function r2h(r,g,b){return '#'+[r,g,b].map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('')}
function mix(a,b,x){const A=h2r(a),B=h2r(b);return r2h(A[0]+(B[0]-A[0])*x,A[1]+(B[1]-A[1])*x,A[2]+(B[2]-A[2])*x)}
function lum(h){const c=h2r(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function ratio(a,b){const L1=lum(a),L2=lum(b);return (Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05)}
function r2hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0;const l=(mx+mn)/2,d=mx-mn;if(d){s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4);h*=60}return[h,s,l]}
function hsl2h(h,s,l){h=((h%360)+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let r=0,g=0,b=0;if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}return r2h((r+m)*255,(g+m)*255,(b+m)*255)}
function rotate(hex,deg,ds,dl){const[r,g,b]=h2r(hex);const[h,s,l]=r2hsl(r,g,b);return hsl2h(h+deg,clamp(s+(ds||0),0,1),clamp(l+(dl||0),.08,.92))}
const THEMES=[{id:'espresso',n:'Espresso',bg:'#0b0908',acc:'#ffab2e',sqL:'#efd9b4',sqD:'#a97a52',pw:'#fffaf0',pb:'#2a211a',po:'#4a3524'},{id:'midnight',n:'Midnight',bg:'#070a10',acc:'#31d7f0',sqL:'#dee3e6',sqD:'#5f7d99',pw:'#f2f7ff',pb:'#1b2735',po:'#33465c'},{id:'forest',n:'Forest',bg:'#070c08',acc:'#9ede3f',sqL:'#e8f0d8',sqD:'#5f8d5a',pw:'#f4fbe8',pb:'#1d2b1c',po:'#38512f'},{id:'royal',n:'Royal',bg:'#0a0714',acc:'#a78bfa',sqL:'#e9e2f5',sqD:'#7c6a9c',pw:'#f6f0ff',pb:'#241a38',po:'#463366'},{id:'crimson',n:'Crimson',bg:'#0d0708',acc:'#ff5247',sqL:'#fbe6d4',sqD:'#a8503c',pw:'#fff2ea',pb:'#2e1512',po:'#5a2a22'},{id:'slate',n:'Slate',bg:'#0a0c0d',acc:'#7dd3fc',sqL:'#e3eaee',sqD:'#6b7c88',pw:'#f4f9ff',pb:'#1e262b',po:'#3a464d'},{id:'ocean',n:'Ocean',bg:'#04101a',acc:'#22d3ee',sqL:'#dff2fb',sqD:'#3d7f96',pw:'#effcff',pb:'#0f2b38',po:'#1d4a5c'},{id:'rose',n:'Rose',bg:'#100810',acc:'#ff4f9a',sqL:'#f8e2ee',sqD:'#9c5478',pw:'#fff0f7',pb:'#2c1424',po:'#54283f'},{id:'ember',n:'Ember',bg:'#100a06',acc:'#ff7a18',sqL:'#f5dfc0',sqD:'#96603a',pw:'#fff4e4',pb:'#2a1a10',po:'#4d3018'},{id:'jade',n:'Jade',bg:'#05100e',acc:'#2dd4bf',sqL:'#dff5ef',sqD:'#3f8577',pw:'#eefff9',pb:'#0f2b26',po:'#1d4a42'},{id:'plum',n:'Plum',bg:'#0e0714',acc:'#c084fc',sqL:'#efe4f7',sqD:'#7a5a94',pw:'#f9f0ff',pb:'#251636',po:'#452a60'},{id:'cobalt',n:'Cobalt',bg:'#060912',acc:'#5b8cff',sqL:'#dfe6f7',sqD:'#4f649c',pw:'#f0f5ff',pb:'#151f38',po:'#2a3a60'},{id:'graphite',n:'Graphite',bg:'#0c0c0d',acc:'#d4d4d8',sqL:'#e8e8ea',sqD:'#6b6b70',pw:'#fafafa',pb:'#232326',po:'#3f3f46'},{id:'sand',n:'Sand',bg:'#efe6d6',acc:'#c2711b',sqL:'#fff8ea',sqD:'#c9a26a',pw:'#fffdf7',pb:'#5a4327',po:'#8a6a3d'},{id:'paper',n:'Paper',bg:'#f4f4f2',acc:'#1f6feb',sqL:'#f7f7f5',sqD:'#9aa4b2',pw:'#ffffff',pb:'#2b3138',po:'#5b6470'},{id:'mint',n:'Mint',bg:'#e8f3ee',acc:'#0f766e',sqL:'#f4fbf7',sqD:'#7fae9f',pw:'#ffffff',pb:'#20443c',po:'#3d6b60'},{id:'lavender',n:'Lavender',bg:'#efeaf7',acc:'#7c3aed',sqL:'#f8f4ff',sqD:'#a08cc0',pw:'#ffffff',pb:'#33244d',po:'#5b4577'},{id:'peach',n:'Peach',bg:'#f7ebe4',acc:'#d9480f',sqL:'#fff5ee',sqD:'#c98f6e',pw:'#fffaf6',pb:'#4d2c1c',po:'#7a4a30'}];
const BOARDS=[{id:'walnut',n:'Walnut',l:'#efd9b4',d:'#a97a52'},{id:'lichess',n:'Lichess',l:'#dee3e6',d:'#8ca2ad'},{id:'classic',n:'Classic',l:'#ffffdd',d:'#86a666'},{id:'blue',n:'Blue',l:'#dce3eb',d:'#7d9ec0'},{id:'night',n:'Night',l:'#4c4239',d:'#2c251f'},{id:'emerald',n:'Emerald',l:'#e8f0d8',d:'#5f8d5a'},{id:'coral',n:'Coral',l:'#fbe6d4',d:'#c96f4a'},{id:'ice',n:'Ice',l:'#eef6fb',d:'#6f93ad'},{id:'purple',n:'Purple',l:'#e9e2f5',d:'#7c6a9c'},{id:'tournament',n:'Tournament',l:'#eeeed2',d:'#769656'},{id:'marble',n:'Marble',l:'#f0efe9',d:'#9c9a92'},{id:'carbon',n:'Carbon',l:'#3a3f44',d:'#22262a'},{id:'sandb',n:'Sand',l:'#f7e9cf',d:'#c2a06a'},{id:'rosewood',n:'Rosewood',l:'#f2dcc8',d:'#8c4a3c'},{id:'sky',n:'Sky',l:'#e6f2ff',d:'#5b8fc9'},{id:'mono',n:'Mono',l:'#e8e8e8',d:'#5a5a5a'},{id:'plumb',n:'Plum',l:'#f0e4f7',d:'#8a5fa8'},{id:'teal',n:'Teal',l:'#ddf5f2',d:'#3f8f86'}];
const PSETS=[{id:'vo',n:'VoChess',kind:'svg',style:'grad'},{id:'flat',n:'Flat',kind:'svg',style:'flat'},{id:'outline',n:'Line',kind:'svg',style:'outline'},{id:'neo',n:'Geo',kind:'svg',style:'neo'},{id:'neoflat',n:'Geo Flat',kind:'svg',style:'neoflat'},{id:'glyph',n:'♞ Symbols',kind:'glyph'},{id:'cburnett',n:'cburnett',kind:'cdn'},{id:'alpha',n:'alpha',kind:'cdn'},{id:'merida',n:'merida',kind:'cdn'},{id:'pixel',n:'pixel',kind:'cdn'},{id:'maestro',n:'maestro',kind:'cdn'},{id:'leipzig',n:'leipzig',kind:'cdn'},{id:'chess7',n:'chess7',kind:'cdn'},{id:'staunty',n:'staunty',kind:'cdn'}];
const ACCENTS=['#ffab2e','#ff7a18','#ff5247','#ff4f9a','#c084fc','#a78bfa','#7c3aed','#5b8cff','#31d7f0','#22d3ee','#2dd4bf','#9ede3f','#7fc93f','#f4bf30','#d4d4d8','#1f6feb'];
const BGS=['#0b0908','#070a10','#070c08','#0a0714','#0d0708','#0a0c0d','#04101a','#100810','#100a06','#05100e','#0e0714','#060912','#0c0c0d','#1a1a1e','#efe6d6','#f4f4f2','#e8f3ee','#efeaf7','#f7ebe4','#ffffff'];
const TDEF={theme:'espresso',acc:'#ffab2e',bg:'#0b0908',autoSurf:1,surf:'#1b1511',autoText:1,text:'#ece0ca',board:'walnut',sqL:'#efd9b4',sqD:'#a97a52',piece:'vo',pcW:'#fffaf0',pcB:'#2a211a',pcO:'#4a3524',psc:93,fs:100,rad:12,glow:60,grain:5,anim:100,size:640,coords:1,evalBar:1,motion:1,sound:1,vol:60,dragFx:1,drag:1,autoQueen:1,useBook:1,tactics:1,premove:1,depth:8,think:1800,trade:70};
let T=Object.assign({},TDEF);
try{const r=localStorage.getItem('vo.theme');if(r)Object.assign(T,JSON.parse(r))}catch(e){}
['premove','depth','think','trade'].forEach(k=>{if(T[k]===undefined)T[k]=TDEF[k]});
if(COARSE)T.drag=0;
const saveT=()=>{try{localStorage.setItem('vo.theme',JSON.stringify(T))}catch(e){}};
const SDEF={lang:null,mode:'bot',side:'w',tc:0,win:'50',cat:'blitz',rated:1};
let S=Object.assign({},SDEF);
try{const r=localStorage.getItem('vo.set');if(r)Object.assign(S,JSON.parse(r))}catch(e){}
if(!S.lang||!I18N[S.lang])S.lang=detectLang();
S.win=String(S.win);if(['50','100','any'].indexOf(S.win)<0)S.win='50';
const saveS=()=>{try{localStorage.setItem('vo.set',JSON.stringify(S))}catch(e){}};
document.documentElement.lang=S.lang;
function applyTheme(){const bg=T.bg,dark=lum(bg)<.42,up=dark?'#ffffff':'#000000';const pitch=mix(bg,up,dark?.035:.02);const surf=T.autoSurf?mix(bg,up,dark?.075:.045):T.surf;const st=document.documentElement.style;
st.setProperty('--void',bg);st.setProperty('--pitch',pitch);st.setProperty('--surf',surf);st.setProperty('--surf2',mix(surf,up,dark?.05:.03));st.setProperty('--over',mix(surf,up,dark?.11:.07));st.setProperty('--line',mix(surf,up,dark?.16:.12));st.setProperty('--line2',mix(surf,up,dark?.26:.2));
const text=T.autoText?(dark?mix('#ffffff',T.acc,.08):mix('#000000',T.acc,.1)):T.text;
st.setProperty('--text',text);st.setProperty('--dim',mix(text,bg,.34));st.setProperty('--dim2',mix(text,bg,.52));st.setProperty('--a1',T.acc);st.setProperty('--a2',rotate(T.acc,150,.05,.02));st.setProperty('--a3',rotate(T.acc,265,.08,.03));st.setProperty('--sqL',T.sqL);st.setProperty('--sqD',T.sqD);st.setProperty('--pcW',T.pcW);st.setProperty('--pcB',T.pcB);st.setProperty('--glow',T.glow/100);st.setProperty('--grain',T.grain/100);st.setProperty('--bs',T.size+'px');st.setProperty('--rad',T.rad+'px');st.setProperty('--fs',T.fs/100);st.setProperty('--psc',T.psc);
document.body.dataset.motion=T.motion?'1':'0';document.body.dataset.drag=(T.drag&&!COARSE)?'1':'0';
const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.setAttribute('content',bg)}
function VortexCore(){
var VAL=[0,100,320,330,500,900,0],MATE=30000,INF=1e9;
var PST={1:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
2:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
3:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
4:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
5:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
6:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]};
var KE=[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50];
var PASS=[0,8,16,28,48,80,120,0];
var START=[12,10,11,13,14,11,10,12,9,9,9,9,9,9,9,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,4,2,3,5,6,3,2,4];
var KM=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],DIAG=[[-1,-1],[-1,1],[1,-1],[1,1]],ORTH=[[-1,0],[1,0],[0,-1],[0,1]];
function pt(p){return p>8?p-8:p}function pc(p){return p>8?"b":(p>0?"w":null)}
function sval(p){return pt(p)===6?10000:VAL[pt(p)]}
function sqName(i){return "abcdefgh"[i%8]+(8-Math.floor(i/8))}
function sqIndex(s){return (8-parseInt(s[1],10))*8+(s.charCodeAt(0)-97)}
function newPos(){return{b:new Int8Array(START),turn:"w",cas:{wK:1,wQ:1,bK:1,bQ:1},ep:-1,half:0,full:1}}
function mk(s){return{b:new Int8Array(s.b),turn:s.turn,cas:{wK:s.cas.wK?1:0,wQ:s.cas.wQ?1:0,bK:s.cas.bK?1:0,bQ:s.cas.bQ?1:0},ep:s.ep,half:s.half||0,full:s.full||1}}
function snap(p){return{b:Array.prototype.slice.call(p.b),turn:p.turn,cas:{wK:p.cas.wK,wQ:p.cas.wQ,bK:p.cas.bK,bQ:p.cas.bQ},ep:p.ep,half:p.half,full:p.full}}
function key(p){var s="",i;for(i=0;i<64;i++)s+=String.fromCharCode(p.b[i]+40);return s+p.turn+p.cas.wK+p.cas.wQ+p.cas.bK+p.cas.bQ+p.ep}
function attacked(b,sq,by){var r=Math.floor(sq/8),c=sq%8,W=by==="w",pv=W?1:9,pd=W?1:-1,q,i,nr,nc,d,rr,cc,dr,dc;
if(c>0){q=sq+pd*8-1;if(q>=0&&q<64&&b[q]===pv)return true}
if(c<7){q=sq+pd*8+1;if(q>=0&&q<64&&b[q]===pv)return true}
var kv=W?2:10;for(i=0;i<8;i++){nr=r+KM[i][0];nc=c+KM[i][1];if(nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kv)return true}
var kg=W?6:14;for(dr=-1;dr<=1;dr++)for(dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;nr=r+dr;nc=c+dc;if(nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kg)return true}
var rv=W?4:12,bv=W?3:11,qv=W?5:13;
for(d=0;d<4;d++){rr=r+DIAG[d][0];cc=c+DIAG[d][1];while(rr>=0&&rr<8&&cc>=0&&cc<8){q=b[rr*8+cc];if(q){if(q===bv||q===qv)return true;break}rr+=DIAG[d][0];cc+=DIAG[d][1]}}
for(d=0;d<4;d++){rr=r+ORTH[d][0];cc=c+ORTH[d][1];while(rr>=0&&rr<8&&cc>=0&&cc<8){q=b[rr*8+cc];if(q){if(q===rv||q===qv)return true;break}rr+=ORTH[d][0];cc+=ORTH[d][1]}}
return false}
function cheapest(b,sq,by){var r=Math.floor(sq/8),c=sq%8,W=by==="w",pv=W?1:9,pd=W?1:-1,q,i,nr,nc,d,rr,cc,p,dr,dc;
if(c>0){q=sq+pd*8-1;if(q>=0&&q<64&&b[q]===pv)return q}
if(c<7){q=sq+pd*8+1;if(q>=0&&q<64&&b[q]===pv)return q}
var kv=W?2:10;for(i=0;i<8;i++){nr=r+KM[i][0];nc=c+KM[i][1];if(nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kv)return nr*8+nc}
var bv=W?3:11,rv=W?4:12,qv=W?5:13,kg=W?6:14,cand=-1,cv=1e9;
for(d=0;d<4;d++){rr=r+DIAG[d][0];cc=c+DIAG[d][1];while(rr>=0&&rr<8&&cc>=0&&cc<8){p=b[rr*8+cc];if(p){if(p===bv&&330<cv){cv=330;cand=rr*8+cc}else if(p===qv&&900<cv){cv=900;cand=rr*8+cc}break}rr+=DIAG[d][0];cc+=DIAG[d][1]}}
for(d=0;d<4;d++){rr=r+ORTH[d][0];cc=c+ORTH[d][1];while(rr>=0&&rr<8&&cc>=0&&cc<8){p=b[rr*8+cc];if(p){if(p===rv&&500<cv){cv=500;cand=rr*8+cc}else if(p===qv&&900<cv){cv=900;cand=rr*8+cc}break}rr+=ORTH[d][0];cc+=ORTH[d][1]}}
for(dr=-1;dr<=1;dr++)for(dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;nr=r+dr;nc=c+dc;if(nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kg&&10000<cv){cv=10000;cand=nr*8+nc}}
return cand}
function seeRec(b,sq,side,depth){if(depth>10)return 0;var a=cheapest(b,sq,side);if(a<0)return 0;var mover=b[a],victim=b[sq],gain=sval(victim),reply;b[sq]=mover;b[a]=0;reply=seeRec(b,sq,side==="w"?"b":"w",depth+1);b[a]=mover;b[sq]=victim;return Math.max(0,gain-reply)}
function seeGain(p,m){if(!m.captured&&!m.promotion)return 0;var victim=m.captured?sval(m.captured):0;var u=doMove(p,m);var g=victim-seeRec(p.b,m.to,pc(m.piece)==="w"?"b":"w",0);undoMove(p,m,u);return g}
function hangingLoss(b,us){var opp=us==="w"?"b":"w",loss=0,i,q,g;for(i=0;i<64;i++){q=b[i];if(!q||pc(q)!==us||pt(q)===6)continue;if(!attacked(b,i,opp))continue;g=seeRec(b,i,opp,0);if(g>loss)loss=g}return loss>900?900:loss}
function findKing(b,cl){var k=cl==="w"?6:14,i;for(i=0;i<64;i++)if(b[i]===k)return i;return -1}
function inCheck(p,cl){var k=findKing(p.b,cl);return k<0?true:attacked(p.b,k,cl==="w"?"b":"w")}
function gen(p){var b=p.b,cl=p.turn,W=cl==="w",dir=W?-8:8,sr=W?6:1,pr=W?0:7,M=[],ep=p.ep,cas=p.cas,PS=[5,4,3,2];var i,q,Tp,r,c,k,u,tt,z,s,dx,f,d2,off,dr,dc,ds,st;
for(i=0;i<64;i++){q=b[i];if(!q||pc(q)!==cl)continue;Tp=pt(q);r=Math.floor(i/8);c=i%8;
if(Tp===1){f=i+dir;if(f>=0&&f<64&&!b[f]){if(Math.floor(f/8)===pr){for(z=0;z<4;z++)M.push({from:i,to:f,piece:q,promotion:PS[z]})}else{M.push({from:i,to:f,piece:q});if(r===sr){d2=i+2*dir;if(d2>=0&&d2<64&&!b[d2])M.push({from:i,to:d2,piece:q,dbl:1})}}}
for(s=0;s<2;s++){dx=s?1:-1;u=i+dir+dx;if(u<0||u>63||c+dx<0||c+dx>7)continue;tt=b[u];if(tt&&pc(tt)!==cl&&pt(tt)!==6){if(Math.floor(u/8)===pr){for(z=0;z<4;z++)M.push({from:i,to:u,piece:q,captured:tt,promotion:PS[z]})}else M.push({from:i,to:u,piece:q,captured:tt})}else if(ep>=0&&u===ep)M.push({from:i,to:u,piece:q,captured:b[u-dir],isEp:1})}}
else if(Tp===2){off=[-17,-15,-10,-6,6,10,15,17];for(k=0;k<8;k++){u=i+off[k];if(u<0||u>63)continue;dr=Math.abs(Math.floor(u/8)-r);dc=Math.abs(u%8-c);if(dr+dc!==3||dr>2||dc>2)continue;tt=b[u];if(tt&&pc(tt)===cl)continue;if(tt&&pt(tt)===6)continue;M.push({from:i,to:u,piece:q,captured:tt})}}
else if(Tp===6){off=[-9,-8,-7,-1,1,7,8,9];for(k=0;k<8;k++){u=i+off[k];if(u<0||u>63)continue;dr=Math.abs(Math.floor(u/8)-r);dc=Math.abs(u%8-c);if(dr>1||dc>1)continue;tt=b[u];if(tt&&pc(tt)===cl)continue;if(tt&&pt(tt)===6)continue;M.push({from:i,to:u,piece:q,captured:tt})}
if(W&&i===60){if(cas.wK&&!b[61]&&!b[62]&&b[63]===4&&!attacked(b,60,"b")&&!attacked(b,61,"b")&&!attacked(b,62,"b"))M.push({from:60,to:62,piece:q,isCastle:"K"});if(cas.wQ&&!b[59]&&!b[58]&&!b[57]&&b[56]===4&&!attacked(b,60,"b")&&!attacked(b,59,"b")&&!attacked(b,58,"b"))M.push({from:60,to:58,piece:q,isCastle:"Q"})}
if(!W&&i===4){if(cas.bK&&!b[5]&&!b[6]&&b[7]===12&&!attacked(b,4,"w")&&!attacked(b,5,"w")&&!attacked(b,6,"w"))M.push({from:4,to:6,piece:q,isCastle:"K"});if(cas.bQ&&!b[3]&&!b[2]&&!b[1]&&b[0]===12&&!attacked(b,4,"w")&&!attacked(b,3,"w")&&!attacked(b,2,"w"))M.push({from:4,to:2,piece:q,isCastle:"Q"})}}
else{ds=Tp===3?[-9,-7,7,9]:Tp===4?[-8,-1,1,8]:[-9,-8,-7,-1,1,7,8,9];for(k=0;k<ds.length;k++){st=ds[k];u=i+st;while(u>=0&&u<64){if(Math.abs(Math.floor(u/8)-Math.floor((u-st)/8))>1||Math.abs(u%8-(u-st)%8)>1)break;tt=b[u];if(!tt)M.push({from:i,to:u,piece:q});else{if(pc(tt)!==cl&&pt(tt)!==6)M.push({from:i,to:u,piece:q,captured:tt});break}u+=st}}}}
return M}
function doMove(p,m){var b=p.b,u={cap:m.captured||0,wK:p.cas.wK,wQ:p.cas.wQ,bK:p.cas.bK,bQ:p.cas.bQ,ep:p.ep,half:p.half,full:p.full,capSq:-1,capPc:0};var piece=b[m.from],W=pc(piece)==="w",cs;
if(m.isEp){cs=m.to+(W?8:-8);u.capSq=cs;u.capPc=b[cs];b[cs]=0}
b[m.to]=m.promotion?(W?m.promotion:m.promotion+8):piece;b[m.from]=0;
if(m.isCastle==="K"){b[m.to-1]=b[m.to+1];b[m.to+1]=0}
if(m.isCastle==="Q"){b[m.to+1]=b[m.to-2];b[m.to-2]=0}
if(pt(piece)===6){if(W){p.cas.wK=0;p.cas.wQ=0}else{p.cas.bK=0;p.cas.bQ=0}}
if(m.from===0||m.to===0)p.cas.bQ=0;if(m.from===7||m.to===7)p.cas.bK=0;if(m.from===56||m.to===56)p.cas.wQ=0;if(m.from===63||m.to===63)p.cas.wK=0;
p.ep=m.dbl?(m.from+m.to)/2:-1;p.half=(pt(piece)===1||m.captured||m.isEp)?0:p.half+1;if(p.turn==="b")p.full++;p.turn=p.turn==="w"?"b":"w";return u}
function undoMove(p,m,u){var b=p.b,moved;p.turn=p.turn==="w"?"b":"w";moved=b[m.to];if(m.promotion)moved=p.turn==="w"?1:9;b[m.from]=moved;b[m.to]=(u.cap&&!m.isEp)?u.cap:0;
if(m.isEp){b[m.to]=0;b[u.capSq]=u.capPc}if(m.isCastle==="K"){b[m.to+1]=b[m.to-1];b[m.to-1]=0}if(m.isCastle==="Q"){b[m.to-2]=b[m.to+1];b[m.to+1]=0}
p.cas.wK=u.wK;p.cas.wQ=u.wQ;p.cas.bK=u.bK;p.cas.bQ=u.bQ;p.ep=u.ep;p.half=u.half;p.full=u.full}
function legal(p){var M=gen(p),out=[],cl=p.turn,i,u;for(i=0;i<M.length;i++){u=doMove(p,M[i]);if(!inCheck(p,cl))out.push(M[i]);undoMove(p,M[i],u)}return out}
function perft(p,d){if(d===0)return 1;var M=legal(p),n=0,i,u;for(i=0;i<M.length;i++){u=doMove(p,M[i]);n+=perft(p,d-1);undoMove(p,M[i],u)}return n}
function toFEN(p){var s="",r,c,e,q,cs;for(r=0;r<8;r++){e=0;for(c=0;c<8;c++){q=p.b[r*8+c];if(!q)e++;else{if(e){s+=e;e=0}s+=(pc(q)==="w"?"PNBRQK":"pnbrqk")[pt(q)-1]}}if(e)s+=e;if(r<7)s+="/"}cs=(p.cas.wK?"K":"")+(p.cas.wQ?"Q":"")+(p.cas.bK?"k":"")+(p.cas.bQ?"q":"");return s+" "+p.turn+" "+(cs||"-")+" "+(p.ep>=0?sqName(p.ep):"-")+" "+p.half+" "+p.full}
function fromFEN(f){var a=String(f).trim().split(/\s+/),p=newPos(),rows=a[0].split("/"),i=0,r,j,ch,k,cs;p.b=new Int8Array(64);
for(r=0;r<8&&r<rows.length;r++)for(j=0;j<rows[r].length;j++){ch=rows[r][j];if(ch>="1"&&ch<="8")i+=+ch;else{k="PNBRQK".indexOf(ch.toUpperCase());if(k>=0&&i<64)p.b[i]=(ch===ch.toUpperCase()?k+1:k+9);i++}}
p.turn=a[1]==="b"?"b":"w";cs=a[2]||"-";p.cas={wK:cs.indexOf("K")>=0?1:0,wQ:cs.indexOf("Q")>=0?1:0,bK:cs.indexOf("k")>=0?1:0,bQ:cs.indexOf("q")>=0?1:0};
p.ep=(a[3]&&a[3]!=="-")?sqIndex(a[3]):-1;p.half=+(a[4]||0)||0;p.full=+(a[5]||1)||1;return p}
function uci(m){return sqName(m.from)+sqName(m.to)+(m.promotion?"pnbrqk"[m.promotion-1]:"")}
function toSAN(p,m){if(m.isCastle)return m.isCastle==="K"?"O-O":"O-O-O";var Tp=pt(m.piece),M=legal(p),s="",i,o,same=[],sf=false,sr=false,u;
if(Tp===1){if(m.captured||m.isEp)s="abcdefgh"[m.from%8]+"x"}else{s="PNBRQK"[Tp-1];for(i=0;i<M.length;i++){o=M[i];if(o.from!==m.from&&o.to===m.to&&pt(o.piece)===Tp)same.push(o)}
if(same.length){for(i=0;i<same.length;i++){if(same[i].from%8===m.from%8)sf=true;if(Math.floor(same[i].from/8)===Math.floor(m.from/8))sr=true}if(!sf)s+="abcdefgh"[m.from%8];else if(!sr)s+=(8-Math.floor(m.from/8));else s+=sqName(m.from)}if(m.captured)s+="x"}
s+=sqName(m.to);if(m.promotion)s+="="+"PNBRQK"[m.promotion-1];u=doMove(p,m);if(inCheck(p,p.turn))s+=legal(p).length?"+":"#";undoMove(p,m,u);return s}
function parseSAN(p,san){var s=String(san).replace(/[+#!?]+$/g,"").replace(/0/g,"O").trim(),M=legal(p),i,m,rest=s,promo=null,eq,target,to,head,Tp;
if(s==="O-O"||s==="O-O-O"){for(i=0;i<M.length;i++)if(M[i].isCastle===(s==="O-O"?"K":"Q"))return M[i];return null}
eq=rest.indexOf("=");if(eq>=0){promo="PNBRQK".indexOf(rest[eq+1])+1;rest=rest.slice(0,eq)}
rest=rest.replace("x","");target=rest.slice(-2);if(!/^[a-h][1-8]$/.test(target))return null;to=sqIndex(target);head=rest.slice(0,-2);Tp=1;
if(head&&"PNBRQK".indexOf(head[0])>=0){Tp="PNBRQK".indexOf(head[0])+1;head=head.slice(1)}
for(i=0;i<M.length;i++){m=M[i];if(m.to!==to||pt(m.piece)!==Tp)continue;if(promo&&m.promotion!==promo)continue;if(!promo&&m.promotion)continue;
if(head.length===1){if("abcdefgh".indexOf(head)>=0){if("abcdefgh"[m.from%8]!==head)continue}else if("12345678".indexOf(head)>=0){if(8-Math.floor(m.from/8)!==+head)continue}}
else if(head.length===2&&sqName(m.from)!==head)continue;return m}return null}
function c01(v){return v<0?0:v>1?1:v}
function evalWhite(p,tw){var b=p.b,mg=0,eg=0,npm=0,wp=[0,0,0,0,0,0,0,0],bp=[0,0,0,0,0,0,0,0],wb=0,bb=0,i,q,Tp,W,idx,v,f,wk,bk,s,c,rr,df,ff,passed,own,open,semi,qq,sh,r2,r3,r4,mob=0,cen,mgW=0,mgB=0,pieceW=0,pieceB=0,k2=(tw==null?70:tw)/70;
for(i=0;i<64;i++){q=b[i];if(!q)continue;Tp=pt(q);W=pc(q)==="w";idx=W?i:(i^56);
if(Tp!==1&&Tp!==6){npm+=VAL[Tp];if(W){pieceW++;mgW+=VAL[Tp]}else{pieceB++;mgB+=VAL[Tp]}}else if(Tp===1){if(W)mgW+=VAL[Tp];else mgB+=VAL[Tp]}
v=VAL[Tp]+(Tp===6?0:PST[Tp][idx]);if(W){mg+=v;if(Tp===1)wp[i%8]++;if(Tp===3)wb++}else{mg-=v;if(Tp===1)bp[i%8]++;if(Tp===3)bb++}
if(Tp===2||Tp===3){cen=(3.5-Math.abs(3.5-(i%8)))+(3.5-Math.abs(3.5-Math.floor(i/8)));mob+=W?cen*1.6:-cen*1.6}}
f=c01(1-npm/6200);wk=findKing(b,"w");bk=findKing(b,"b");if(wk>=0)eg+=KE[wk];if(bk>=0)eg-=KE[bk^56];s=mg*(1-f)+eg*f+mob;
if(wb>=2)s+=32;if(bb>=2)s-=32;var pw=0,pb=0;
for(c=0;c<8;c++){pw+=wp[c];pb+=bp[c];if(wp[c]>1)s-=13*(wp[c]-1);if(bp[c]>1)s+=13*(bp[c]-1);if(wp[c]&&!(c>0&&wp[c-1])&&!(c<7&&wp[c+1]))s-=15;if(bp[c]&&!(c>0&&bp[c-1])&&!(c<7&&bp[c+1]))s+=15}
for(i=0;i<64;i++){q=b[i];if(!q)continue;Tp=pt(q);W=pc(q)==="w";rr=Math.floor(i/8);c=i%8;
if(Tp===1){passed=true;if(W){for(r2=rr-1;r2>=0;r2--)for(df=-1;df<=1;df++){ff=c+df;if(ff>=0&&ff<8&&b[r2*8+ff]===9)passed=false}if(passed)s+=PASS[6-rr]}else{for(r3=rr+1;r3<8;r3++)for(df=-1;df<=1;df++){ff=c+df;if(ff>=0&&ff<8&&b[r3*8+ff]===1)passed=false}if(passed)s-=PASS[rr]}}
if(Tp===4){own=W?1:9;open=true;semi=true;for(r4=0;r4<8;r4++){qq=b[r4*8+c];if(qq===own)open=false;if(qq===(W?9:1))semi=false}s+=W?(open?20:semi?10:0):(open?-20:semi?-10:0)}}
if(wk>=0){sh=0;for(df=-1;df<=1;df++){ff=wk%8+df;if(ff>=0&&ff<8&&wk-8+df>=0&&b[wk-8+df]===1)sh++}s+=sh*10}
if(bk>=0){sh=0;for(df=-1;df<=1;df++){ff=bk%8+df;if(ff>=0&&ff<8&&bk+8+df<64&&b[bk+8+df]===9)sh++}s-=sh*10}
var lead=mgW-mgB,pieces=pieceW+pieceB,pawns=pw+pb;
if(lead>=0)s+=((16-pieces)*3.4-(16-pawns)*1.6)*k2;else s-=((16-pieces)*2.4-(16-pawns)*1.6)*k2;
return Math.round(s)}
function evalSide(p,tw){var s=evalWhite(p,tw);return p.turn==="w"?s:-s}
function quick(p){var M=legal(p),i,m,u,s,best,bs=-INF;if(!M.length)return{uci:null,score:inCheck(p,p.turn)?-MATE:0,depth:0,nodes:0,ms:0,pv:[]};best=M[0];for(i=0;i<M.length;i++){m=M[i];u=doMove(p,m);s=-evalSide(p);undoMove(p,m,u);if(s>bs){bs=s;best=m}}return{uci:uci(best),score:bs,depth:1,nodes:M.length,ms:0,pv:[uci(best)]}}
function rawSearch(p,o,onInfo){var t0=Date.now(),limit=o.time||1800,maxD=o.depth||8,nodes=0,stop=false,tactics=o.tactics!==false,tw=o.trade==null?70:o.trade,TT=new Map(),kill=[],hist=new Int32Array(4096),rep=o.rep||[];
function now(){return Date.now()-t0}
function tick(){if((++nodes&1023)===0&&now()>limit)stop=true;return stop}
function mvv(m){var s=0;if(m.captured)s=1e5+VAL[pt(m.captured)]*10-VAL[pt(m.piece)];if(m.promotion)s+=9e4+VAL[m.promotion];return s}
function order(M,ttm,ply){var i,m,s,K;for(i=0;i<M.length;i++){m=M[i];s=mvv(m);if(ttm&&m.from===ttm.from&&m.to===ttm.to&&m.promotion===ttm.promotion)s+=1e7;else if(!m.captured&&!m.promotion){K=kill[ply];if(K){if(K[0]&&K[0].from===m.from&&K[0].to===m.to)s+=8e4;else if(K[1]&&K[1].from===m.from&&K[1].to===m.to)s+=7e4}s+=hist[m.from*64+m.to]}m._s=s}M.sort(function(a,b){return b._s-a._s})}
function quies(alpha,beta,ply){if(tick())return 0;var chk=inCheck(p,p.turn),M,i,m,u,s,stand,caps,best;
if(chk){M=legal(p);if(!M.length)return -MATE+ply;if(ply>22)return evalSide(p,tw);best=-INF;for(i=0;i<M.length;i++){m=M[i];u=doMove(p,m);s=-quies(-beta,-alpha,ply+1);undoMove(p,m,u);if(stop)return 0;if(s>best)best=s;if(s>alpha)alpha=s;if(alpha>=beta)break}return best}
stand=evalSide(p,tw);if(stand>=beta)return beta;if(stand>alpha)alpha=stand;if(ply>24)return alpha;
M=legal(p);caps=[];for(i=0;i<M.length;i++)if(M[i].captured||M[i].promotion)caps.push(M[i]);caps.sort(function(a,b){return mvv(b)-mvv(a)});
for(i=0;i<caps.length;i++){m=caps[i];if(m.captured&&seeGain(p,m)<-60)continue;if(stand+VAL[pt(m.captured||0)]+220<alpha)continue;u=doMove(p,m);s=-quies(-beta,-alpha,ply+1);undoMove(p,m,u);if(stop)return 0;if(s>=beta)return beta;if(s>alpha)alpha=s}return alpha}
function ab(depth,alpha,beta,ply,canNull){if(tick())return 0;var chk=inCheck(p,p.turn),k,e,ttm=null,i,lim,heavy,qq,sv,ns,M,best,bm,flag,m,u,s,quiet,R,K;
if(chk&&ply<18)depth++;if(depth<=0)return quies(alpha,beta,ply);if(p.half>=100)return 0;k=key(p);
if(ply>0){lim=Math.max(0,rep.length-6);for(i=rep.length-1;i>=lim;i--)if(rep[i]===k)return 0}
e=TT.get(k);if(e){ttm=e.best;if(e.depth>=depth&&ply>0){if(e.flag===0)return e.score;if(e.flag===1&&e.score>=beta)return e.score;if(e.flag===2&&e.score<=alpha)return e.score}}
if(canNull&&!chk&&depth>=3&&ply>0){heavy=false;for(i=0;i<64;i++){qq=p.b[i];if(qq&&pc(qq)===p.turn&&pt(qq)!==1&&pt(qq)!==6){heavy=true;break}}
if(heavy&&evalSide(p,tw)>=beta){sv={turn:p.turn,ep:p.ep,wK:p.cas.wK,wQ:p.cas.wQ,bK:p.cas.bK,bQ:p.cas.bQ,half:p.half};p.turn=p.turn==="w"?"b":"w";p.ep=-1;ns=-ab(depth-3,-beta,-beta+1,ply+1,false);p.turn=sv.turn;p.ep=sv.ep;p.cas.wK=sv.wK;p.cas.wQ=sv.wQ;p.cas.bK=sv.bK;p.cas.bQ=sv.bQ;p.half=sv.half;if(stop)return 0;if(ns>=beta)return beta}}
M=legal(p);if(!M.length)return chk?-MATE+ply:0;order(M,ttm,ply);best=-INF;bm=null;flag=2;
for(i=0;i<M.length;i++){m=M[i];u=doMove(p,m);quiet=!m.captured&&!m.promotion;
if(i===0)s=-ab(depth-1,-beta,-alpha,ply+1,true);else{R=(depth>=3&&i>=4&&quiet&&!chk)?1:0;s=-ab(depth-1-R,-alpha-1,-alpha,ply+1,true);if(s>alpha&&R)s=-ab(depth-1,-alpha-1,-alpha,ply+1,true);if(s>alpha&&s<beta)s=-ab(depth-1,-beta,-alpha,ply+1,true)}
undoMove(p,m,u);if(stop)return 0;if(s>best){best=s;bm=m}if(s>alpha){alpha=s;flag=0}
if(alpha>=beta){flag=1;if(quiet){K=kill[ply]||[];K[1]=K[0];K[0]=m;kill[ply]=K;hist[m.from*64+m.to]+=depth*depth}break}}
if(TT.size>200000)TT.clear();TT.set(k,{depth:depth,score:best,flag:flag,best:bm});return best}
var root=legal(p),d,i,m,u,s,alpha,lb,ls,scores,best,bs,done=0,pv=[],cp,guard,kk,ee,lg,found,z,us=p.turn,lastScores=null;
if(!root.length)return{uci:null,score:inCheck(p,us)?-MATE:0,depth:0,nodes:0,ms:now(),pv:[]};
order(root,null,0);best=root[0];bs=0;
for(d=1;d<=maxD;d++){alpha=-INF;lb=null;ls=-INF;scores=[];
for(i=0;i<root.length;i++){m=root[i];u=doMove(p,m);if(lb===null)s=-ab(d-1,-INF,-alpha,1,true);else{s=-ab(d-1,-alpha-1,-alpha,1,true);if(s>alpha&&!stop)s=-ab(d-1,-INF,-alpha,1,true)}undoMove(p,m,u);if(stop)break;scores.push({m:m,s:s});if(s>ls){ls=s;lb=m}if(s>alpha)alpha=s}
if(!lb)break;best=lb;bs=ls;done=d;lastScores=scores.slice();scores.sort(function(a,b){return b.s-a.s});root=scores.map(function(x){return x.m});
if(onInfo)onInfo({depth:d,score:bs,nodes:nodes,ms:now(),pv:[]});if(stop||Math.abs(bs)>MATE-200||now()>limit*.55)break}
var chosen=best;
if(lastScores&&lastScores.length>1&&Math.abs(bs)<MATE-200){
var quietBest=!chosen.captured&&!chosen.promotion,threat=false;
if(quietBest){var opp=us==="w"?"b":"w";threat=attacked(p.b,chosen.from,opp)}
var win=threat?90:(tw>=100?60:tw>=50?34:14),cand=null,cs=-INF;
for(i=0;i<lastScores.length;i++){var x=lastScores[i];if(!x.m.captured)continue;if(x.s<bs-win)continue;if(seeGain(p,x.m)<-20)continue;if(x.s>cs){cs=x.s;cand=x.m}}
if(cand&&(quietBest||seeGain(p,cand)>seeGain(p,chosen)+40)){chosen=cand;bs=cs}}
if(tactics&&lastScores&&lastScores.length>1){var uu=doMove(p,chosen),loss=hangingLoss(p.b,us),g0=seeGain(p,chosen);undoMove(p,chosen,uu);
if(loss-g0>=350){var pool=lastScores.slice().sort(function(a,b){return b.s-a.s}).slice(0,12),j,y,l2,alt=null,altS=-INF;
for(j=0;j<pool.length;j++){y=pool[j];if(y.m.from===chosen.from&&y.m.to===chosen.to)continue;if(y.s<bs-70)continue;uu=doMove(p,y.m);l2=hangingLoss(p.b,us);undoMove(p,y.m,uu);if(l2-seeGain(p,y.m)<60&&y.s>altS){altS=y.s;alt=y.m}}
if(alt){chosen=alt;bs=altS}}}
cp=mk(snap(p));doMove(cp,chosen);guard=0;pv=[uci(chosen)];
while(guard++<(done||1)+2){kk=key(cp);ee=TT.get(kk);if(!ee||!ee.best)break;lg=legal(cp);found=null;
for(z=0;z<lg.length;z++)if(lg[z].from===ee.best.from&&lg[z].to===ee.best.to&&lg[z].promotion===ee.best.promotion){found=lg[z];break}
if(!found)break;pv.push(uci(found));doMove(cp,found)}
return{uci:uci(chosen),score:bs,depth:done||1,nodes:nodes,ms:now(),pv:pv}}
function search(p,o,onInfo){var r=null;try{r=rawSearch(p,o||{},onInfo)}catch(e){r=null}if(r&&r.uci)return r;try{return quick(p)}catch(e2){return{uci:null,score:0,depth:0,nodes:0,ms:0,pv:[]}}}
return{VAL:VAL,newPos:newPos,mk:mk,snap:snap,key:key,pt:pt,pc:pc,sqName:sqName,sqIndex:sqIndex,legal:legal,doMove:doMove,undoMove:undoMove,inCheck:inCheck,findKing:findKing,toFEN:toFEN,fromFEN:fromFEN,uci:uci,toSAN:toSAN,parseSAN:parseSAN,perft:perft,search:search,quick:quick,evalWhite:evalWhite,evalSide:evalSide,hangingLoss:hangingLoss,seeGain:seeGain}}
const C=VortexCore();
const pt=C.pt,pc=C.pc,sqName=C.sqName,sqIndex=C.sqIndex,legal=C.legal,doMove=C.doMove,undoMove=C.undoMove,inCheck=C.inCheck,findKing=C.findKing,toFEN=C.toFEN,fromFEN=C.fromFEN,uci=C.uci,toSAN=C.toSAN,parseSAN=C.parseSAN,newPos=C.newPos,cloneP=p=>C.mk(C.snap(p)),seeGain=C.seeGain;
const fenKey=p=>{const f=toFEN(p).split(" ");return f[0]+" "+f[1]+" "+f[2]+" "+f[3]};
let WK=null,wkJobs=new Map(),wkId=0;
(function(){try{const glue='var C=('+VortexCore.toString()+')();self.onmessage=function(e){var d=e.data,r;if(d.t==="p"){self.postMessage({id:d.id,t:"d",r:{n:C.perft(C.mk(d.p),d.d)}});return}try{r=C.search(C.mk(d.p),d.o,function(i){self.postMessage({id:d.id,t:"i",i:i})})}catch(x){r=C.quick(C.mk(d.p))}self.postMessage({id:d.id,t:"d",r:r})};';
WK=new Worker(URL.createObjectURL(new Blob([glue],{type:"text/javascript"})));
WK.onmessage=e=>{const d=e.data,j=wkJobs.get(d.id);if(!j)return;if(d.t==="i"){if(j.info)j.info(d.i);return}wkJobs.delete(d.id);clearTimeout(j.to);j.res(d.r)};
WK.onerror=()=>{WK=null}}catch(e){WK=null}})();
function calc(p,opts,info){const st=C.snap(p),o=Object.assign({tactics:!!T.tactics,trade:T.trade},opts);const fb=()=>C.search(cloneP(p),Object.assign({},o,{time:420,depth:4}));
if(WK)return new Promise(res=>{const id=++wkId;const to=setTimeout(()=>{wkJobs.delete(id);res(fb())},(o.time||1800)+4500);wkJobs.set(id,{res:r=>{clearTimeout(to);res(r)},info,to});try{WK.postMessage({id,p:st,o})}catch(e){wkJobs.delete(id);clearTimeout(to);res(fb())}});
return new Promise(res=>setTimeout(()=>res(C.search(cloneP(p),Object.assign({},o,{time:Math.min(o.time||600,600)}),info)),10))}
function perftAsync(fen,d){if(!WK)return Promise.resolve(C.perft(fromFEN(fen),d));return new Promise(res=>{const id=++wkId;const to=setTimeout(()=>{wkJobs.delete(id);res(C.perft(fromFEN(fen),Math.min(d,3)))},8000);wkJobs.set(id,{res:r=>{clearTimeout(to);res(r.n)},info:null,to});try{WK.postMessage({id,t:"p",p:C.snap(fromFEN(fen)),d})}catch(e){wkJobs.delete(id);clearTimeout(to);res(0)}})}
window.voPerft=perftAsync;
const SHAPES={P:'<circle cx="22.5" cy="13" r="5.6"/><path d="M17.4 19h10.2l-1.4 6c3 3 4.6 7 5.1 12H13.7c.5-5 2.1-9 5.1-12z"/><rect x="11" y="36.5" width="23" height="5" rx="2.2"/>',R:'<path d="M12 11H16.5V14.3H20.25V11H24.75V14.3H28.5V11H33V19.5L28 22.5V33.5L31 37H14L17 33.5V22.5L12 19.5Z"/><rect x="10.5" y="36.5" width="24" height="5" rx="2.2"/>',N:'<path d="M21.5 9.5c6.4 0 11.6 5.4 11.6 12.6 0 9.4-3.2 12.4-3.2 15.4H14.6c0-6.4 3.2-9.6 7.4-12.6 2-1.5 2.2-3 1-4.2l-4.4 3.2-4-3.2 3.2-6.4z"/><rect x="11" y="36.5" width="23" height="5" rx="2.2"/>',B:'<circle cx="22.5" cy="8.6" r="2.7"/><path d="M22.5 12c5.2 4.2 8.2 8.4 8.2 13.2 0 4.2-3.2 7.2-8.2 7.2s-8.2-3-8.2-7.2C14.3 20.4 17.3 16.2 22.5 12z"/><path d="M15.4 32h14.2l1.8 4.5H13.6z"/><rect x="11" y="36.5" width="23" height="5" rx="2.2"/>',Q:'<circle cx="9" cy="12.4" r="2.5"/><circle cx="16" cy="9.4" r="2.5"/><circle cx="22.5" cy="7.8" r="2.7"/><circle cx="29" cy="9.4" r="2.5"/><circle cx="36" cy="12.4" r="2.5"/><path d="M9 15.6l3.2 13.6h20.6L36 15.6l-6 6.2-3.8-9.2-3.7 9.2-3.7-9.2-3.8 9.2z"/><path d="M12.6 30.4h19.8l1.2 6.1H11.4z"/><rect x="10.5" y="36.5" width="24" height="5" rx="2.2"/>',K:'<path d="M22.5 5.4v8.4M18.6 9.4h7.8" stroke-width="3"/><path d="M22.5 14.2c-6.2-4.2-12.4 0-12.4 6.2 0 5.2 5.2 8.2 12.4 12.4 7.2-4.2 12.4-7.2 12.4-12.4 0-6.2-6.2-10.4-12.4-6.2z"/><rect x="10.5" y="36.5" width="24" height="5" rx="2.2"/>'};
const NEO={P:'<circle cx="22.5" cy="15" r="6"/><path d="M16 22h13l3 12H13z"/><rect x="11" y="34" width="23" height="4"/>',R:'<path d="M12 10h4v4h5v-4h3v4h5v-4h4v8H12z"/><rect x="16" y="18" width="13" height="16"/><rect x="12" y="34" width="21" height="4"/>',N:'<path d="M15 34V23l7-8-3-4 4-5h5l6 8v20z"/><rect x="12" y="34" width="21" height="4"/>',B:'<path d="M22.5 7l7.5 13-7.5 8-7.5-8z"/><rect x="15" y="28" width="15" height="4"/><rect x="12" y="34" width="21" height="4"/>',Q:'<path d="M11 13l4 9 3.5-11 4 11 4-11 3.5 11 4-9-3 21H14z"/><rect x="12" y="34" width="21" height="4"/>',K:'<path d="M20 5h5v5h5v5h-5v5h-5v-5h-5v-5h5z"/><path d="M14 21h17l-2 13H16z"/><rect x="12" y="34" width="21" height="4"/>'};
const GLYPH={w:{P:"♙",N:"♘",B:"♗",R:"♖",Q:"♕",K:"♔"},b:{P:"♟",N:"♞",B:"♝",R:"♜",Q:"♛",K:"♚"}};
let gid=0;
function pieceNode(code,cls,setOverride){const set=PSETS.find(p=>p.id===(setOverride||T.piece))||PSETS[0];const L="PNBRQK"[pt(code)-1],W=pc(code)==="w";
if(set.kind==='glyph'){const s=document.createElement("span");s.className=(cls?cls+" ":"")+"gl "+(W?"w":"b");s.textContent=GLYPH[W?"w":"b"][L];return s}
if(set.kind==='cdn'){const img=document.createElement("img");img.className=cls||"pc";img.alt="";img.draggable=false;img.width=45;img.height=45;img.src="https://cdn.jsdelivr.net/gh/lichess-org/lila@master/public/piece/"+set.id+"/"+(W?"w":"b")+L+".svg";img.onerror=function(){this.replaceWith(pieceNode(code,cls,'vo'))};return img}
const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 45 45");svg.setAttribute("class",cls||"pc");
const shapes=(set.style==='neo'||set.style==='neoflat')?NEO:SHAPES,base=W?T.pcW:T.pcB;
if(set.style==='outline')svg.innerHTML='<g fill="none" stroke="'+base+'" stroke-width="2.4" stroke-linejoin="round">'+shapes[L]+'</g>';
else if(set.style==='flat'||set.style==='neoflat')svg.innerHTML='<g fill="'+base+'" stroke="'+T.pcO+'" stroke-width="1.1" stroke-linejoin="round">'+shapes[L]+'</g>';
else{const id="pg"+(++gid);svg.innerHTML='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+mix(base,'#ffffff',.18)+'"/><stop offset="1" stop-color="'+mix(base,'#000000',.16)+'"/></linearGradient></defs><g fill="url(#'+id+')" stroke="'+T.pcO+'" stroke-width="1.5" stroke-linejoin="round">'+shapes[L]+'</g>'}
return svg}
let AC=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==="suspended")AC.resume();return AC}
function tone(f,d,g,type,delay,slide){const c=ac();if(!c||!T.sound)return;const t0=c.currentTime+(delay||0),o=c.createOscillator(),v=c.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t0);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(40,slide),t0+d);v.gain.setValueAtTime(0,t0);v.gain.linearRampToValueAtTime(g*(T.vol/100),t0+.008);v.gain.exponentialRampToValueAtTime(.0008,t0+d);o.connect(v).connect(c.destination);o.start(t0);o.stop(t0+d+.02)}
function noise(d,g,f,delay,q){const c=ac();if(!c||!T.sound)return;const t0=c.currentTime+(delay||0),len=Math.max(1,Math.floor(c.sampleRate*d)),buf=c.createBuffer(1,len,c.sampleRate),ch=buf.getChannelData(0);for(let i=0;i<len;i++)ch[i]=(Math.random()*2-1)*(1-i/len);const src=c.createBufferSource();src.buffer=buf;const bp=c.createBiquadFilter();bp.type="bandpass";bp.frequency.value=f;bp.Q.value=q||1.1;const v=c.createGain();v.gain.setValueAtTime(g*(T.vol/100),t0);v.gain.exponentialRampToValueAtTime(.0008,t0+d);src.connect(bp).connect(v).connect(c.destination);src.start(t0)}
const SFX={move(){noise(.05,.42,980);tone(196,.07,.14,"triangle")},capture(){noise(.045,.2,1700,0,.8);tone(146,.17,.2,"sine",0,74);tone(392,.2,.115,"triangle",.014);tone(587.33,.26,.075,"sine",.032);tone(784,.16,.035,"sine",.05)},castle(){noise(.05,.4,900);noise(.05,.4,780,.085)},check(){tone(720,.13,.18,"square");tone(970,.16,.14,"square",.06)},book(){tone(880,.1,.11,"sine");tone(1320,.12,.07,"sine",.05)},mate(){[523,659,784,1046].forEach((f,i)=>tone(f,.42,.18,"sine",i*.13))},err(){tone(150,.16,.18,"sawtooth",0,90)},ui(){noise(.03,.2,1600)},pick(){tone(660,.06,.09,"sine")},low(){tone(1200,.05,.09,"square")},pause(){tone(440,.12,.1,"sine");tone(330,.16,.08,"sine",.07)},resume(){tone(330,.12,.1,"sine");tone(494,.16,.09,"sine",.07)}};
const sfx=n=>{try{SFX[n]&&SFX[n]()}catch(e){}};
function toast(msg,kind,undo){const box=document.createElement("div");box.className="toast "+(kind||"");box.innerHTML='<span class="grow">'+esc(msg)+"</span>";
if(undo){const b=document.createElement("button");b.type="button";b.className="btn sm";b.textContent=t('undo');b.onclick=()=>{undo();box.remove();toast(t('restored'),"ok")};box.appendChild(b)}
$("toasts").appendChild(box);setTimeout(()=>{box.style.transition="opacity .3s,transform .3s";box.style.opacity="0";box.style.transform="translateY(10px)";setTimeout(()=>box.remove(),320)},undo?7000:3200)}
const OPENINGS=[
{id:"italian",side:"white",eco:"C54",moves:["e4","e5","Nf3","Nc6","Bc4","Bc5","c3","Nf6","d4","exd4","cxd4","Bb4+"],name:{ru:"Итальянская · Джьоко Пиано",en:"Italian · Giuoco Piano"},desc:{ru:"Главная линия: 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ — центр и борьба за темп.",en:"Main line 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ — the centre and a fight for tempo."},exru:["Захват центра и линии для слона и ферзя.","Симметричный ответ: чёрные держат e5.","Конь атакует пешку e5.","Конь защищает e5 и борется за d4.","Слон прицеливается к слабой f7.","Симметричное развитие слона — Джьоко Пиано.","c3 готовит прорыв d4.","Конь выходит с темпом, атакуя e4.","Прорыв, пока чёрные не рокировали.","Размен, чтобы не отдать центр даром.","Пешка возвращается: центр e4+d4.","Шах с темпом."],exen:["Seizes the centre and opens lines.","Symmetrical reply, holding e5.","Knight attacks e5.","Knight defends e5 and fights for d4.","Bishop eyes the weak f7 square.","Symmetrical bishop — the Giuoco Piano.","c3 prepares the d4 break.","Knight develops with tempo on e4.","The break before Black castles.","Exchange to avoid losing the centre.","Pawn returns: the e4+d4 centre.","A check that gains tempo."]},
{id:"ruy",side:"white",eco:"C84",moves:["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6","O-O","Be7"],name:{ru:"Испанская партия",en:"Ruy Lopez"},desc:{ru:"Закрытая испанская: слон давит на c6, чёрные играют a6 и Nf6.",en:"Closed Ruy Lopez: the bishop pressures c6, Black plays a6 and Nf6."},exru:["Захват центра.","Чёрные отвечают тем же.","Конь атакует e5.","Конь защищает e5.","Давление на коня c6 — косвенно на e5.","Морфи: пешка прогоняет слона.","Слон сохраняет диагональ.","Конь атакует e4 с темпом.","Король в безопасности.","Слон развивается, готовя рокировку."],exen:["Seizes the centre.","Black answers in kind.","Knight attacks e5.","Knight defends e5.","Pressure on c6, indirectly on e5.","Morphy's move, chasing the bishop.","The bishop keeps its diagonal.","Knight hits e4 with tempo.","King to safety.","Bishop develops, ready to castle."]},
{id:"scotch",side:"white",eco:"C45",moves:["e4","e5","Nf3","Nc6","d4","exd4","Nxd4","Nf6","Nxc6","bxc6","e5","Qe7"],name:{ru:"Шотландская · Мизес",en:"Scotch · Mieses"},desc:{ru:"Линия Мизеса: 4…Nf6 5.Nxc6 bxc6 6.e5 Qe7 — связка по линии e.",en:"Mieses line 4…Nf6 5.Nxc6 bxc6 6.e5 Qe7 — a pin down the e-file."},exru:["Захват центра.","Симметричный ответ.","Конь атакует e5.","Конь защищает e5.","Ранний d4 вскрывает центр.","Единственный верный размен.","Конь возвращается в центр.","Конь атакует e4, вынуждая размен.","У чёрных сдвоенные пешки c.","Взамен — полуоткрытая линия b.","Пешка гонит коня.","Ферзь связывает пешку e5 с королём."],exen:["Seizes the centre.","Symmetrical reply.","Knight attacks e5.","Knight defends e5.","Early d4 opens the centre.","The only correct exchange.","Knight returns to the centre.","Knight hits e4, forcing the trade.","Black gets doubled c-pawns.","In return, a half-open b-file.","The pawn kicks the knight.","The queen pins e5 to the king."]},
{id:"sicilian",side:"white",eco:"B90",moves:["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","a6"],name:{ru:"Сицилианская · открытая",en:"Sicilian · Open"},desc:{ru:"Открытая сицилианка: белые меняют пешку d на пешку c.",en:"Open Sicilian: White trades the d-pawn for the c-pawn."},exru:["Захват центра.","Борьба за d4 с фланга.","Развитие коня, подготовка d4.","d6 держит e5 и открывает слону линию.","Центр вскрывается.","Размен фланговой пешки на центральную.","Конь занимает центр.","Конь атакует e4.","Конь защищает e4.","a6 — Найдорф: контроль b5."],exen:["Seizes the centre.","Fights for d4 from the flank.","Knight develops, preparing d4.","d6 holds e5 and opens the bishop.","The centre opens.","Flank pawn traded for a centre pawn.","Knight takes the centre.","Knight attacks e4.","Knight defends e4.","a6 — the Najdorf, controlling b5."]},
{id:"french",side:"white",eco:"C14",moves:["e4","e6","d4","d5","Nc3","Nf6","Bg5","Be7","e5","Nfd7"],name:{ru:"Французская · классика",en:"French · Classical"},desc:{ru:"3…Nf6 сразу атакует пешку e4, дальше Bg5 Be7 e5 Nfd7 и подрыв c5.",en:"3…Nf6 attacks e4 at once, then Bg5 Be7 e5 Nfd7 and the c5 break."},exru:["Захват центра.","Подготовка d5.","Белые строят полный центр.","Удар по e4 — идея французской.","Конь защищает e4.","Конь атакует именно e4.","Слон связывает коня f6.","Слон разрывает связку.","Пешка гонит коня.","Конь на d7 готовит подрыв c5 или f6."],exen:["Seizes the centre.","Prepares d5.","White builds the full centre.","Hitting e4 — the French idea.","Knight defends e4.","The knight attacks e4 specifically.","Bishop pins the f6 knight.","Bishop breaks the pin.","The pawn kicks the knight.","Nd7 prepares the c5 or f6 break."]},
{id:"caro",side:"white",eco:"B18",moves:["e4","c6","d4","d5","Nc3","dxe4","Nxe4","Bf5","Ng3","Bg6","h4","h6"],name:{ru:"Каро-Канн · классика",en:"Caro-Kann · Classical"},desc:{ru:"Слон выходит ДО пешечной цепи — главное отличие от французской.",en:"The bishop comes out BEFORE the pawn chain."},exru:["Захват центра.","c6 готовит d5, не запирая слона.","Белые строят центр.","Удар по e4.","Конь защищает e4.","Размен в центре.","Конь возвращается.","Слон вне пешечной цепи.","Конь гонит слона с темпом.","Слон остаётся активным.","h4 грозит запереть слона.","h6 даёт убежище на h7."],exen:["Seizes the centre.","c6 prepares d5 without locking the bishop.","White builds the centre.","Hitting e4.","Knight defends e4.","Exchange in the centre.","Knight returns.","Bishop outside the pawn chain.","Knight chases the bishop with tempo.","The bishop stays active.","h4 threatens to trap it.","h6 gives the h7 hideout."]},
{id:"scandi",side:"white",eco:"B01",moves:["e4","d5","exd5","Qxd5","Nc3","Qa5","d4","Nf6","Nf3","Bf5"],name:{ru:"Скандинавская защита",en:"Scandinavian Defense"},desc:{ru:"Главная линия 3…Qa5: ферзь активен, слон выходит до e6.",en:"Main line 3…Qa5: the queen stays active."},exru:["Захват центра.","Чёрные сразу бьют по центру.","Размен обязателен.","Ферзь возвращает пешку рано.","Конь развивается с темпом.","Qa5 — ферзь остаётся активным.","Белые строят полный центр.","Конь контролирует e4 и d5.","Естественное развитие.","Слон выходит до e6."],exen:["Seizes the centre.","Black strikes the centre at once.","The exchange is forced.","The queen recovers early.","Knight develops with tempo.","Qa5 keeps the queen active.","White builds the full centre.","Knight covers e4 and d5.","Natural development.","Bishop out before e6."]},
{id:"pirc",side:"white",eco:"B08",moves:["e4","d6","d4","Nf6","Nc3","g6","Nf3","Bg7","Be2","O-O"],name:{ru:"Защита Пирца",en:"Pirc Defense"},desc:{ru:"Чёрные отдают центр, фианкеттируют слона и подрывают его c5 или e5.",en:"Black concedes the centre, fianchettoes and strikes with c5 or e5."},exru:["Захват центра.","Гибкий ход без определения структуры.","Белые занимают центр.","Конь атакует e4.","Конь защищает e4.","Подготовка фианкетто.","Естественное развитие.","Слон на большой диагонали.","Надёжное развитие слона.","Рокировка перед ударом по центру."],exen:["Seizes the centre.","A flexible move, structure undecided.","White occupies the centre.","Knight attacks e4.","Knight defends e4.","Preparing the fianchetto.","Natural development.","Bishop on the long diagonal.","A safe bishop development.","Castling before striking the centre."]},
{id:"alekhine",side:"white",eco:"B04",moves:["e4","Nf6","e5","Nd5","d4","d6","Nf3"],name:{ru:"Защита Алехина",en:"Alekhine Defense"},desc:{ru:"Конь провоцирует пешки вперёд, а d6 подрывает пешку e5.",en:"The knight provokes pawns forward and d6 undermines e5."},exru:["Захват центра.","Конь провоцирует пешку вперёд.","Белые гонят коня.","Конь на сильном центральном поле.","Белые строят широкий центр.","d6 подрывает именно e5.","Спокойное развитие — современный вариант."],exen:["Seizes the centre.","The knight provokes the pawn forward.","White chases the knight.","The knight lands on a strong central square.","White builds a broad centre.","d6 undermines e5 specifically.","Quiet development — the modern line."]},
{id:"qgd",side:"white",eco:"D35",moves:["d4","d5","c4","e6","Nc3","Nf6","cxd5","exd5","Bg5","Be7"],name:{ru:"Ферзевый гамбит отказанный",en:"Queen's Gambit Declined"},desc:{ru:"Разменный вариант: 3…Nf6 защищает d5 и борется за e4.",en:"Exchange variation: 3…Nf6 defends d5 and fights for e4."},exru:["Захват центра ферзевой пешкой.","Симметричный ответ.","Гамбит: пешка ради центра.","e6 держит d5 — гамбит отказан.","Конь давит на d5.","Конь защищает d5 и борется за e4.","Разменный вариант.","Пешка возвращает материал, линия e открыта.","Слон связывает коня f6.","Слон разрывает связку."],exen:["Seizes the centre with the queen's pawn.","Symmetrical reply.","The gambit: a pawn for the centre.","e6 holds d5 — gambit declined.","Knight pressures d5.","Knight defends d5 and fights for e4.","The exchange variation.","Material returns, the e-file opens.","Bishop pins the f6 knight.","Bishop breaks the pin."]},
{id:"dragon",side:"black",eco:"B72",moves:["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","g6","Be3","Bg7"],name:{ru:"Сицилианский дракон",en:"Sicilian Dragon"},desc:{ru:"Слон g7 бьёт по диагонали a1–h8; белые идут в югославскую атаку.",en:"The g7 bishop rakes a1–h8; White heads for the Yugoslav Attack."},exru:["Белые захватывают центр.","Борьба за d4 с фланга.","Развитие коня.","d6 держит e5.","Белые вскрывают центр.","Размен фланговой пешки.","Конь в центре.","Конь атакует e4.","Конь защищает e4.","g6 — подготовка фианкетто.","Слон e3: белые готовят f3 и атаку.","Слон g7 — сердце дракона."],exen:["White seizes the centre.","Fighting for d4 from the flank.","Knight develops.","d6 holds e5.","White opens the centre.","Flank pawn traded.","Knight in the centre.","Knight attacks e4.","Knight defends e4.","g6 prepares the fianchetto.","Be3: White prepares f3 and an attack.","Bg7 — the heart of the Dragon."]},
{id:"najdorf",side:"black",eco:"B92",moves:["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","a6","Bg5","e6","f4","Be7"],name:{ru:"Сицилианский Найдорф",en:"Sicilian Najdorf"},desc:{ru:"5…a6 — оружие Фишера и Каспарова. Старая главная линия 6.Bg5.",en:"5…a6 — Fischer's and Kasparov's weapon. Old main line 6.Bg5."},exru:["Белые захватывают центр.","Борьба за d4 с фланга.","Развитие коня.","d6 держит e5.","Открытая сицилианка.","Размен пешек.","Конь в центре.","Конь атакует e4.","Конь защищает e4.","a6 — контроль b5 и гибкость.","Слон связывает коня f6.","e6 держит d5.","f4 берёт пространство.","Слон развивается, чёрные готовы рокировать."],exen:["White seizes the centre.","Fighting for d4 from the flank.","Knight develops.","d6 holds e5.","The Open Sicilian.","Pawns exchanged.","Knight in the centre.","Knight attacks e4.","Knight defends e4.","a6 controls b5 and stays flexible.","Bishop pins the f6 knight.","e6 holds d5.","f4 grabs space.","Bishop develops, Black is ready to castle."]},
{id:"winawer",side:"black",eco:"C18",moves:["e4","e6","d4","d5","Nc3","Bb4","e5","c5","a3","Bxc3+","bxc3"],name:{ru:"Французский Винавер",en:"French Winawer"},desc:{ru:"Связка коня c3, затем e5 c5 a3 Bxc3+ bxc3 — сдвоенные пешки.",en:"The c3 knight is pinned, then e5 c5 a3 Bxc3+ bxc3."},exru:["Белые захватывают центр.","Подготовка d5.","Белые строят центр.","Удар по e4.","Конь защищает e4.","Слон связывает коня c3.","Белые закрывают центр.","Подрыв основания цепи d4.","Белые прогоняют слона.","Размен: сдвоенные пешки c.","Слабость, но и открытая линия b."],exen:["White seizes the centre.","Prepares d5.","White builds the centre.","Hitting e4.","Knight defends e4.","The bishop pins c3.","White closes the centre.","Undermining the base of the d4 chain.","White chases the bishop.","The trade doubles the c-pawns.","A weakness — but also the open b-file."]},
{id:"caroClass",side:"black",eco:"B19",moves:["e4","c6","d4","d5","Nc3","dxe4","Nxe4","Bf5","Ng3","Bg6","h4","h6","Nf3","Nd7"],name:{ru:"Каро-Канн · Спасский",en:"Caro-Kann · Spassky"},desc:{ru:"Классика Спасского: 6.h4 h6 7.Nf3 Nd7 — самая надёжная расстановка.",en:"Spassky's classical: 6.h4 h6 7.Nf3 Nd7."},exru:["Белые захватывают центр.","c6 готовит d5.","Белые строят центр.","Удар по e4.","Конь защищает e4.","Размен в центре.","Конь возвращается.","Слон вне пешечной цепи.","Конь гонит слона.","Слон остаётся активным.","Белые грозят h5.","h6 — убежище на h7.","Конь держит e5.","Nd7 поддерживает f6 и готовит c5."],exen:["White seizes the centre.","c6 prepares d5.","White builds the centre.","Hitting e4.","Knight defends e4.","Exchange in the centre.","Knight returns.","Bishop outside the chain.","Knight chases the bishop.","The bishop stays active.","White threatens h5.","h6 gives the h7 hideout.","The knight covers e5.","Nd7 supports f6 and prepares c5."]},
{id:"grunfeld",side:"black",eco:"D86",moves:["d4","Nf6","c4","g6","Nc3","d5","cxd5","Nxd5","e4","Nxc3","bxc3","Bg7"],name:{ru:"Грюнфельд · разменный",en:"Grünfeld · Exchange"},desc:{ru:"Чёрные отдают идеальный центр, чтобы разрушить его давлением фигур.",en:"Black hands over the ideal centre to destroy it with piece pressure."},exru:["Белые захватывают центр.","Конь контролирует e4 и d5.","Расширение на ферзевом фланге.","Подготовка фианкетто.","Конь развивается.","Удар по центру до укрепления.","Разменный вариант.","Конь возвращает материал.","Белые строят идеальный центр.","Размен коней обязателен.","Пешки c3+d4+e4 — мишень.","Слон g7 давит на d4."],exen:["White seizes the centre.","Knight covers e4 and d5.","Expansion on the queenside.","Preparing the fianchetto.","Knight develops.","Striking the centre before it solidifies.","The exchange variation.","The knight recovers material.","White builds the ideal centre.","Trading knights is mandatory.","c3+d4+e4 — a target.","Bg7 pressures d4."]},
{id:"kid",side:"black",eco:"E92",moves:["d4","Nf6","c4","g6","Nc3","Bg7","e4","d6","Nf3","O-O","Be2","e5"],name:{ru:"Староиндийская защита",en:"King's Indian Defense"},desc:{ru:"d6 не пускает пешку на e5 и готовит собственный прорыв …e5.",en:"d6 stops e5 and prepares Black's own …e5 break."},exru:["Белые захватывают центр.","Конь контролирует e4.","Расширение.","Подготовка фианкетто.","Конь развивается.","Слон на большой диагонали.","Белые строят идеальный центр.","d6 не пускает e5 и готовит …e5.","Естественное развитие.","Рокировка перед ударом.","Классическое развитие слона.","Прорыв e5 — главная идея."],exen:["White seizes the centre.","Knight covers e4.","Expansion.","Preparing the fianchetto.","Knight develops.","Bishop on the long diagonal.","White builds the ideal centre.","d6 stops e5 and prepares …e5.","Natural development.","Castling before the strike.","Classical bishop development.","The e5 break — the main idea."]},
{id:"nimzo",side:"black",eco:"E41",moves:["d4","Nf6","c4","e6","Nc3","Bb4","e3","O-O","Bd3","d5"],name:{ru:"Нимцо-индийская · Рубинштейн",en:"Nimzo-Indian · Rubinstein"},desc:{ru:"Связка коня c3 не даёт провести e4; 4.e3 — система Рубинштейна.",en:"Pinning c3 prevents e4; 4.e3 is Rubinstein's system."},exru:["Белые захватывают центр.","Конь контролирует e4.","Расширение.","e6 готовит слона и держит d5.","Конь развивается.","Связка не даёт провести e4.","Рубинштейн: белые укрепляют центр.","Рокировка.","Слон на активную диагональ.","Удар d5 — борьба за e4."],exen:["White seizes the centre.","Knight covers e4.","Expansion.","e6 prepares the bishop and holds d5.","Knight develops.","The pin prevents e4.","Rubinstein: White fortifies the centre.","Castling.","Bishop to an active diagonal.","The d5 strike fights for e4."]},
{id:"slav",side:"black",eco:"D17",moves:["d4","d5","c4","c6","Nf3","Nf6","Nc3","dxc4","a4","Bf5"],name:{ru:"Славянская · чешская",en:"Slav · Czech"},desc:{ru:"c6 держит d5, не запирая слона; чешский вариант 4…dxc4 5.a4 Bf5.",en:"c6 holds d5 without locking the bishop; Czech line 4…dxc4 5.a4 Bf5."},exru:["Белые захватывают центр.","Симметричный ответ.","Ферзевый гамбит.","c6 держит d5 и не запирает слона.","Конь развивается.","Конь держит e4 и d5.","Конь давит на d5.","Чистая славянская: пешка взята.","a4 не даёт закрепить пешку ходом b5.","Слон на f5 до e6 — чешский вариант."],exen:["White seizes the centre.","Symmetrical reply.","The Queen's Gambit.","c6 holds d5 without locking the bishop.","Knight develops.","Knight covers e4 and d5.","Knight pressures d5.","The pure Slav: the pawn is taken.","a4 stops b5 from holding it.","Bf5 before e6 — the Czech variation."]},
{id:"benoni",side:"black",eco:"A61",moves:["d4","Nf6","c4","c5","d5","e6","Nc3","exd5","cxd5","d6"],name:{ru:"Бенони · модернистская",en:"Modern Benoni"},desc:{ru:"Асимметричная структура и контригра на ферзевом фланге.",en:"An asymmetric structure and queenside counterplay."},exru:["Белые захватывают центр.","Конь контролирует e4.","Расширение.","c5 сразу бьёт по d4.","Белые берут пространство.","e6 подрывает пешку d5.","Конь развивается.","Размен: полуоткрытая линия e.","Структура асимметрична.","d6 держит e5 и готовит g6."],exen:["White seizes the centre.","Knight covers e4.","Expansion.","c5 hits d4 immediately.","White gains space.","e6 undermines d5.","Knight develops.","Exchange: a half-open e-file.","The structure is asymmetric.","d6 holds e5 and prepares g6."]},
{id:"dutch",side:"black",eco:"A90",moves:["d4","f5","c4","Nf6","Nc3","e6","Nf3","Be7"],name:{ru:"Голландская защита",en:"Dutch Defense"},desc:{ru:"f5 сразу заявляет права на e4 — рискованно, но агрессивно.",en:"f5 immediately claims e4 — risky but aggressive."},exru:["Белые захватывают центр.","f5 заявляет права на e4.","Расширение.","Конь контролирует e4 и d5.","Конь развивается.","e6 поддерживает f5 и открывает слона.","Естественное развитие.","Классическая голландская."],exen:["White seizes the centre.","f5 claims the e4 square.","Expansion.","Knight covers e4 and d5.","Knight develops.","e6 supports f5 and frees the bishop.","Natural development.","The classical Dutch."]}];
const opName=o=>o.name[S.lang]||o.name.en,opDesc=o=>o.desc[S.lang]||o.desc.en,opEx=o=>S.lang==='ru'?o.exru:o.exen;
const BOOK_FILES=['a.tsv','b.tsv','c.tsv','d.tsv','e.tsv'];
let BOOK={},BOOKSTAT={lines:0,pos:0,ms:0,skipped:0};
function bookAddLine(tokens){const p=newPos();let n=0;
for(const san of tokens){const m=parseSAN(p,san);if(!m)break;const k=fenKey(p),u=uci(m);
const arr=BOOK[k]||(BOOK[k]=[]);const e=arr.find(x=>x.uci===u);if(e)e.w++;else arr.push({uci:u,w:1});
doMove(p,m);n++}
return n>0}
function bookParseText(txt){let lines=0;const raw=txt.split(/\r?\n/);
for(let i=0;i<raw.length;i++){const L=raw[i];if(!L||L[0]==='#')continue;
const cols=L.split('\t');if(cols.length<3)continue;
const toks=cols[2].replace(/\d+\.(\.\.)?/g,' ').replace(/[{}]/g,'').split(/\s+/).filter(x=>x&&x!=='*');
if(!toks.length)continue;
if(bookAddLine(toks))lines++}
return lines}
async function loadBook(){const t0=performance.now();BOOK={};BOOKSTAT={lines:0,pos:0,ms:0,skipped:0};renderBookChip();
for(const f of BOOK_FILES){let txt=null;
try{const r=await fetch(f,{cache:'force-cache'});if(r.ok)txt=await r.text()}catch(e){}
if(txt==null){BOOKSTAT.skipped++;continue}
BOOKSTAT.lines+=bookParseText(txt);
await new Promise(r=>setTimeout(r,0));renderBookChip()}
BOOKSTAT.pos=Object.keys(BOOK).length;BOOKSTAT.ms=Math.round(performance.now()-t0);renderBookChip();return BOOKSTAT}
function renderBookChip(){const c=$("chipBook");if(c){c.textContent="BOOK "+BOOKSTAT.pos;c.title=BOOKSTAT.lines+" "+t('bookLines')+" · "+BOOKSTAT.ms+" ms"}}
function detectOpening(){let best="—",bn=0;for(const o of OPENINGS){const q=newPos();let ok=0;for(let i=0;i<o.moves.length&&i<HIST.length;i++){const m=parseSAN(q,o.moves[i]);if(!m||uci(m)!==HIST[i].uci)break;doMove(q,m);ok++}if(ok>=3&&ok>bn){bn=ok;best=opName(o)}}return best}
const AVATARS=["♞","♜","♝","♛","♚","♟","🦁","🐺","🦅","🐉","🔥","⚡","🌊","🗿","🎯","👑","🧠","🛰"];
const accounts=()=>{try{return JSON.parse(localStorage.getItem("vo.accounts")||"[]")}catch(e){return[]}};
const setAccounts=a=>{try{localStorage.setItem("vo.accounts",JSON.stringify(a))}catch(e){}};
const sessionId=()=>{try{return localStorage.getItem("vo.session")}catch(e){return null}};
const setSession=id=>{try{if(id)localStorage.setItem("vo.session",id);else localStorage.removeItem("vo.session")}catch(e){}};
const me=()=>accounts().find(a=>a.id===sessionId())||null;
const OWNER_NAMES=["knife"];
const isOwner=()=>{const m=me();return !!m&&OWNER_NAMES.indexOf(String(m.name||"").trim().toLowerCase())>=0};
const avaStore=id=>{try{return id?localStorage.getItem("vo.ava."+id):null}catch(e){return null}};
const avaSave=(id,v)=>{try{if(!id)return;if(v)localStorage.setItem("vo.ava."+id,v);else localStorage.removeItem("vo.ava."+id)}catch(e){}};
const AVA_REG=window.VO_AVA=window.VO_AVA||{};
window.voRememberAva=(id,img)=>{if(id&&img)AVA_REG[String(id)]=img};
function isImg(s){return typeof s==="string"&&/^(data:image\/|https?:\/\/|blob:)/i.test(s.trim())}
function avaSrc(u){if(!u)return null;if(typeof u==="string")return isImg(u)?u:null;const id=u.id||u.uid;if(id&&AVA_REG[String(id)])return AVA_REG[String(id)];const d=u.img||u.avatar||u.photo;if(isImg(d))return d;if(id){const s=avaStore(String(id));if(s)return s}const nm=String(u.name||u.nick||"").toLowerCase();if(nm){const h=accounts().find(x=>String(x.name||"").toLowerCase()===nm);if(h){const s=avaStore(h.id)||h.img;if(s)return s}}return null}
function avaGlyph(u){const g=u&&(u.ava||u.emoji);return typeof g==="string"&&g&&g.length<=4&&!isImg(g)?g:"♟"}
function avaHTML(u){const s=avaSrc(u);return s?'<img src="'+esc(s)+'" alt="">':esc(avaGlyph(u))}
window.voAvaHTML=avaHTML;
function paintAva(el,u){if(el)el.innerHTML=avaHTML(u||{ava:'♞'})}
function normalizeAvatars(root){(root||document).querySelectorAll(".ava,.avabig").forEach(el=>{if(el.id==="btnAva")return;const txt=(el.textContent||"").trim();if(isImg(txt)&&!el.querySelector("img")){el.innerHTML='<img src="'+esc(txt)+'" alt="">';return}if(txt.length>24&&!el.querySelector("img")){el.textContent="♟";return}
const u={id:el.dataset.id||"",name:el.dataset.name||"",img:el.dataset.img||null,ava:txt};const src=avaSrc(u),img=el.querySelector("img");
if(src){if(!img)el.innerHTML='<img src="'+esc(src)+'" alt="">';else if(img.getAttribute("src")!==src)img.setAttribute("src",src)}else if(!img&&!txt)el.textContent="♟";
const im=el.querySelector("img");if(im&&!im.dataset.g){im.dataset.g="1";im.onerror=()=>{im.remove();el.textContent=avaGlyph(u)}}})}
function updMe(patch){const a=accounts(),i=a.findIndex(x=>x.id===sessionId());if(i<0)return null;a[i]=Object.assign(a[i],patch);setAccounts(a);if("img" in patch){avaSave(a[i].id,patch.img||null);if(patch.img)AVA_REG[a[i].id]=patch.img}return a[i]}
const gamesKey=()=>"vo.games."+(me()?me().id:"guest");
const getGames=()=>{try{return JSON.parse(localStorage.getItem(gamesKey())||"[]")}catch(e){return[]}};
const setGames=a=>{try{localStorage.setItem(gamesKey(),JSON.stringify(a))}catch(e){}};
function saveGameRec(g){const a=getGames(),i=a.findIndex(x=>x.id===g.id);if(i>=0)a[i]=g;else a.unshift(g);setGames(a)}
const SEED=[{id:"seed1",date:Date.parse("2026-11-28T19:12:00"),opp:"Vorty (1000)",res:"loss",why:"mateB",moves:["f3","e5","g4","Qh4#"],acc:22.4,opening:"Fool's mate",note:"",demo:true,tc:0,side:"w"},{id:"seed2",date:Date.parse("2026-12-01T21:05:00"),opp:"Vorty (1000)",res:"win",why:"mateW",moves:["e4","e5","Bc4","Nc6","Qh5","Nf6","Qxf7#"],acc:91.2,opening:"Scholar's mate",note:"",demo:true,tc:0,side:"w"},{id:"seed3",date:Date.parse("2026-12-03T11:40:00"),opp:"Vorty (1000)",res:"win",why:"mateW",moves:["e4","e5","Nf3","Nc6","Bc4","d6","Nc3","Bg4","Nxe5","Bxd1","Bxf7+","Ke7","Nd5#"],acc:88.6,opening:"Légal trap",note:"",demo:true,tc:0,side:"w"}];
function ensureSeed(){if(localStorage.getItem(gamesKey())===null)setGames(SEED.map(g=>Object.assign({},g)))}
const titleOf=e=>e<400?"I":e<700?"II":e<1000?"III":e<1400?"IV":e<1900?"V":"VI";
const CATS=["bullet","blitz","rapid","classical"];
const ROSTER_KEY="vo.roster";
let ROSTER={},SRV_OK=false;
function rosterLoad(){try{const r=JSON.parse(localStorage.getItem(ROSTER_KEY)||"{}");ROSTER=r&&typeof r==="object"?r:{}}catch(e){ROSTER={}}}
function rosterSave(){try{localStorage.setItem(ROSTER_KEY,JSON.stringify(ROSTER))}catch(e){}}
function rosterKey(p){return String((p&&p.id)||"").trim()?("id:"+p.id):("nm:"+String(p&&p.name||"").toLowerCase())}
function rosterFind(name){const k=String(name||"").toLowerCase();
for(const key in ROSTER){const r=ROSTER[key];if(r&&String(r.name).toLowerCase()===k)return r}return null}
function rosterPut(p,cat){if(!p)return;const nm=String(p.name||p.nick||p.username||"").trim();if(!nm)return;
const key=rosterKey(p);const cur=ROSTER[key]||{name:nm,ava:"♞",img:null,id:p.id||null,ratings:{},games:0,wins:0,srv:1};
cur.name=nm;if(p.ava)cur.ava=p.ava;if(p.img)cur.img=p.img;if(p.id)cur.id=p.id;cur.srv=1;
cur.ratings=cur.ratings||{};
if(cat&&p.rating!=null&&isFinite(+p.rating))cur.ratings[cat]=clamp(Math.round(+p.rating),0,4000);
CATS.forEach(c=>{if(p[c]!=null&&isFinite(+p[c]))cur.ratings[c]=clamp(Math.round(+p[c]),0,4000);
else if(p.ratings&&p.ratings[c]!=null&&isFinite(+p.ratings[c]))cur.ratings[c]=clamp(Math.round(+p.ratings[c]),0,4000)});
if(p.games!=null)cur.games=Math.max(cur.games||0,+p.games||0);
if(p.wins!=null)cur.wins=Math.max(cur.wins||0,+p.wins||0);
ROSTER[key]=cur}
function rosterDrop(name){const k=String(name||"").toLowerCase();let ch=false;
for(const key in ROSTER){if(ROSTER[key]&&String(ROSTER[key].name).toLowerCase()===k){delete ROSTER[key];ch=true}}
if(ch)rosterSave()}
async function rosterFetch(){let ok=false;
for(const c of CATS){try{const r=await fetch("/api/leaders?cat="+c,{cache:"no-store"});if(!r.ok)continue;
const j=await r.json();if(j&&Array.isArray(j.list)){ok=true;j.list.forEach(p=>rosterPut(p,c))}}catch(e){}}
if(ok){SRV_OK=true;rosterSave()}
return ok}
function mp(){return window.MP||window.mp||window.MPAPI||null}
function mpCall(fn,arg){const M=mp();if(M&&typeof M[fn]==="function"){try{return M[fn](arg)}catch(e){}}return undefined}
const eloFix=()=>{try{return JSON.parse(localStorage.getItem("vo.eloFix")||"{}")}catch(e){return{}}};
const setEloFix=m=>{try{localStorage.setItem("vo.eloFix",JSON.stringify(m))}catch(e){}};
function allPlayers(){const out=[],seen=new Set();
for(const key in ROSTER){const r=ROSTER[key];if(!r||!r.name)continue;const k=String(r.name).toLowerCase();if(seen.has(k))continue;seen.add(k);
out.push({name:r.name,ava:r.ava,img:r.img,id:r.id,srv:1,games:r.games||0,wins:r.wins||0})}
accounts().forEach(a=>{const k=String(a.name).toLowerCase();if(seen.has(k))return;seen.add(k);
out.push({name:a.name,ava:a.ava,id:a.id,img:avaStore(a.id)||a.img,srv:a.srv?1:0})});
return out}
function playerElo(name,cat){const key=String(name).toLowerCase();
const f=eloFix();if(f[key]&&f[key][cat]!=null)return Math.round(f[key][cat]);
const r=rosterFind(name);if(r&&r.ratings&&r.ratings[cat]!=null)return Math.round(r.ratings[cat]);
const a=accounts().find(x=>String(x.name).toLowerCase()===key);if(a&&a.ratings&&a.ratings[cat]!=null)return Math.round(a.ratings[cat]);
return 300}
function eloSource(name,cat){const key=String(name).toLowerCase();const f=eloFix();
if(f[key]&&f[key][cat]!=null)return "fix";
const r=rosterFind(name);if(r&&r.ratings&&r.ratings[cat]!=null)return "srv";
return "local"}
function setPlayerElo(name,cat,val){const key=String(name).toLowerCase();val=clamp(Math.round(val),100,3500);
const f=eloFix();f[key]=Object.assign({},f[key]);f[key][cat]=val;setEloFix(f);
const r=rosterFind(name);if(r){r.ratings=r.ratings||{};r.ratings[cat]=val;rosterSave()}
const list=accounts();const i=list.findIndex(x=>String(x.name).toLowerCase()===key);
if(i>=0){list[i].ratings=Object.assign({bullet:300,blitz:300,rapid:300,classical:300},list[i].ratings||{});list[i].ratings[cat]=val;setAccounts(list)}
mpCall("setRating",{name:name,cat:cat,elo:val})}
function myElo(){return playerElo(me()?me().name:"guest",S.cat)}
function stats(){const gs=getGames().filter(g=>!g.demo).sort((a,b)=>a.date-b.date);let wins=0,loss=0,draws=0,streak=0,best=0,bestAcc=0,as=0,an=0;
for(const g of gs){if(g.acc!=null){as+=g.acc;an++;bestAcc=Math.max(bestAcc,g.acc)}if(g.res==="win"){wins++;streak++;best=Math.max(best,streak)}else if(g.res==="loss"){loss++;streak=0}else draws++}
const m=me();const r=m&&m.ratings?m.ratings:{bullet:300,blitz:300,rapid:300,classical:300};
return{wins,loss,draws,total:gs.length,elo:myElo(),streak:best,bestAcc,avgAcc:an?as/an:0,games:gs,ratings:r}}
function bumpElo(res){const m=me();if(!m||!S.rated)return;const d=res==="win"?16:res==="loss"?-16:0;if(!d)return;setPlayerElo(m.name,S.cat,playerElo(m.name,S.cat)+d)}
const ACH=[{em:"🎯",k:"achA",f:s=>s.wins>=1},{em:"💎",k:"achB",f:s=>s.bestAcc>=90},{em:"📖",k:"achC",f:s=>s.total>=10},{em:"🔥",k:"achD",f:s=>s.wins>=3},{em:"⚡",k:"achE",f:s=>s.streak>=3},{em:"⏱",k:"achF",f:s=>s.total>=25},{em:"🏆",k:"achG",f:s=>s.elo>=400},{em:"🎨",k:"achH",f:()=>T.theme!=='espresso'||T.acc!=='#ffab2e'}];
let regAva=AVATARS[0],regImg=null;
function renderProfile(){const m=me();$("profGate").style.display=m?"none":"";$("profBody").style.display=m?"":"none";paintAva($("btnAva"),m||{ava:'♟'});
$("chipOwn").style.display=isOwner()?"":"none";if(isOwner())$("chipOwn").textContent=t('owner');
$("heroAcc").textContent=m?m.name:t('guest');$("heroAcc").className="chip"+(m?" ok":"");
if(!m){$("accN").textContent=accounts().length;paintAva($("regAvaBig"),{ava:regAva,img:regImg});
$("avaPick").innerHTML=AVATARS.map(a=>'<button type="button" data-act="regAva" data-v="'+a+'" class="'+(!regImg&&regAva===a?"on":"")+'">'+a+"</button>").join("");
if(!$("regCountry").options.length)$("regCountry").innerHTML=COUNTRIES.map(c=>"<option>"+esc(c)+"</option>").join("");
const list=accounts();$("accList").innerHTML=list.length?list.map(a=>'<button type="button" class="oitem" data-act="accLogin" data-id="'+a.id+'" style="display:flex;gap:10px;align-items:center"><span class="ava" style="width:34px;height:34px" data-id="'+a.id+'">'+avaHTML(a)+'</span><span style="flex:1;min-width:0"><b>'+esc(a.name)+'</b><span>'+esc(a.country||"")+'</span></span><span class="eco">'+esc(t('signIn'))+'</span></button>').join(""):'<div class="hint">'+esc(t('noProfiles'))+'</div>';normalizeAvatars($("accList"));renderTabs();return}
if(m.img&&!avaStore(m.id))avaSave(m.id,m.img);if(m.img)AVA_REG[m.id]=m.img;
const s=stats();paintAva($("pAva"),m);$("pName").textContent=m.name;$("pElo").textContent=s.elo;$("pTitle").textContent=titleOf(s.elo);
$("pMeta").textContent=(m.country||"")+" · "+new Date(m.created).toLocaleDateString(S.lang);$("pBio").textContent=m.bio||"";
$("pStats").innerHTML=[[t('wins'),s.wins,"var(--ok)"],[t('losses'),s.loss,"var(--bad)"],[t('draws'),s.draws,"var(--warn)"],[t('gamesN'),s.total,"var(--a1)"],[t('avgAcc'),s.avgAcc?s.avgAcc.toFixed(1)+"%":"—","var(--a2)"],[t('streak'),s.streak,"var(--a3)"]].map(x=>'<div class="kpi" style="--kc:'+x[2]+'"><div class="k">'+esc(x[0])+'</div><div class="v">'+x[1]+"</div></div>").join("");
$("pRatings").innerHTML=CATS.map(c=>'<div class="kpi"><div class="k">'+esc(t(c))+'</div><div class="v" style="font-size:16px">'+playerElo(m.name,c)+"</div></div>").join("");
const got=ACH.filter(a=>a.f(s)).length;$("achN").textContent=got+"/"+ACH.length;
$("achList").innerHTML=ACH.map(a=>'<div class="ach'+(a.f(s)?" got":"")+'"><span class="em">'+a.em+"</span><div><b>"+esc(t(a.k))+"</b></div>"+(a.f(s)?'<svg class="ico" style="color:var(--ok);margin-left:auto"><use href="#i-check"/></svg>':"")+"</div>").join("");
let e=300,pts=[];s.games.forEach(g=>{e+=g.res==="win"?16:g.res==="loss"?-16:0;pts.push(clamp(e,100,3500))});if(pts.length<2)pts=[300,300];
const mn=Math.min.apply(null,pts),mx=Math.max.apply(null,pts),rg=Math.max(40,mx-mn);
$("spark").innerHTML='<polyline points="'+pts.map((v,i)=>(i/(pts.length-1)*300).toFixed(1)+","+(32-(v-mn)/rg*28).toFixed(1)).join(" ")+'" fill="none" stroke="var(--a1)" stroke-width="2"/>';
const rec=getGames().slice(0,6);$("pRecent").innerHTML=rec.length?rec.map(g=>'<button type="button" class="oitem" data-act="gopen" data-id="'+g.id+'"><b>'+esc(g.opp)+'</b><span>'+new Date(g.date).toLocaleDateString(S.lang)+" · "+esc(g.opening||"—")+" · "+(g.acc!=null?g.acc.toFixed(0)+"%":"—")+"</span></button>").join(""):'<div class="hint">'+esc(t('emptyG'))+'</div>';
normalizeAvatars($("profBody"));renderTabs()}
function handleAvaFile(file){if(!file)return;if(!/^image\//.test(file.type)){toast(t('imgBad'),"bad");return}if(file.size>8*1024*1024){toast(t('imgBig'),"bad");return}
const rd=new FileReader();rd.onerror=()=>toast(t('imgBad'),"bad");
rd.onload=()=>{const img=new Image();img.onerror=()=>toast(t('imgBad'),"bad");img.onload=()=>{try{const SZ=160,cv=document.createElement('canvas');cv.width=SZ;cv.height=SZ;const ctx=cv.getContext('2d'),side=Math.min(img.width,img.height);ctx.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,SZ,SZ);let url;try{url=cv.toDataURL('image/webp',.86)}catch(e){url=cv.toDataURL('image/jpeg',.86)}if(url.length>200000)url=cv.toDataURL('image/jpeg',.7);const m=me();if(m){updMe({img:url});renderProfile();renderBoard();renderLeaders();toast(t('avatar')+" ✓","ok")}else{regImg=url;renderProfile()}}catch(e){toast(t('imgBad'),"bad")}};img.src=rd.result};rd.readAsDataURL(file)}
let P=newPos(),HIST=[],cur=-1,sel=null,LEGA=[],over=null,flipped=false,botBusy=false,botTimer=null,watchdog=null;
let REP=[],clock={w:600,b:600},clockInt=null,lastEval=0,arrow=null,pendingPromo=null,lastDragEnd=0,DR=null;
let pauseUser=false,pauseNav=false,started=false,epoch=0,premove=null;
const G={side:"w",mode:"bot",savedId:null};
const MU=[0,1,3,3,5,9,0];
const NET={on:false,side:"w",opp:{name:"Opponent",elo:300,ava:"♟"},drawOut:false,gid:null};
const isNetMode=()=>NET.on||G.mode==="net";
const mySide=()=>NET.on?NET.side:G.side;
const isPaused=()=>(pauseUser||pauseNav)&&!isNetMode();
const atLive=()=>cur===HIST.length-1;
const stateAt=i=>{const p=newPos();for(let k=0;k<=i&&k<HIST.length;k++)doMove(p,HIST[k].move);return p};
const refreshLegal=()=>{LEGA=legal(P)};
function pushRep(){REP.push(C.key(P));if(REP.length>80)REP.shift()}
function isRep(){const k=C.key(P);let n=0;for(const x of REP)if(x===k)n++;return n>=3}
function insufficient(){const b=P.b,list=[];for(let i=0;i<64;i++){const q=b[i];if(q&&pt(q)!==6)list.push(pt(q))}if(list.length===0)return true;if(list.length===1&&(list[0]===2||list[0]===3))return true;if(list.length===2&&list.every(x=>x===3))return true;return false}
const shouldBot=()=>!over&&!isPaused()&&atLive()&&!isNetMode()&&(G.mode==="watch"||(G.mode==="bot"&&P.turn!==G.side));
const canPlay=()=>!over&&!isPaused()&&!botBusy&&atLive()&&G.mode!=="watch"&&(G.mode==="self"||(NET.on?P.turn===NET.side:P.turn===G.side));
const canPre=()=>!!T.premove&&!over&&started&&atLive()&&!isPaused()&&!botBusy&&(NET.on||G.mode==="bot")&&P.turn!==mySide();
function pushMatchState(){try{if(window.M&&typeof window.M==="object"){window.M.win=S.win;window.M.cat=S.cat;window.M.rated=S.rated;window.M.tck=(S.tc||0)+"+0"}}catch(e){}
mpCall("setMatch",{win:S.win,cat:S.cat,rated:S.rated,tc:S.tc,elo:myElo()});
try{window.dispatchEvent(new CustomEvent("vo:match",{detail:{win:S.win,cat:S.cat,rated:S.rated,tc:S.tc}}))}catch(e){}}
function netSendMove(u){mpCall("sendMove",u)}
function netSendResign(){mpCall("resign")}
function netSendDraw(kind){mpCall(kind)}
function fitBoard(){const vw=document.documentElement.clientWidth,vh=window.innerHeight;const avail=Math.min(vw-24-26,820);const bs=Math.round(clamp(Math.min(T.size,avail,Math.max(vh-320,300)),232,820));document.documentElement.style.setProperty("--bs",bs+"px");const of=$("oFrame");if(of)of.style.width=Math.min(bs,vw<760?vw-60:420)+"px"}
function playerLabel(color){const mini=u=>'<span class="ava mini">'+avaHTML(u)+"</span>";
if(NET.on){const mine=color===NET.side;const u=mine?(me()||{ava:'♟'}):NET.opp;return mini(u)+esc(mine?(me()?me().name:t('guest')):(NET.opp.name||"Opponent"))+' <em>'+(mine?myElo():(NET.opp.elo||300))+'</em>'}
if(G.mode==="self"){const m=me();return mini(m||{ava:'♟'})+(m?esc(m.name):esc(t('guest')))+' <em>'+esc(color==="w"?t('white'):t('black'))+'</em>'}
const botSide=G.mode==="watch"?null:(G.side==="w"?"b":"w");
if(botSide===null||color===botSide)return '<span class="ava mini">♞</span>Vorty <em>(1000)</em>';
const m=me();return mini(m||{ava:'♟'})+(m?esc(m.name):esc(t('guest')))+' <em>'+myElo()+'</em>'}
const mvSVG=(id,size)=>'<svg class="mvb" viewBox="0 0 24 24" width="'+size+'" height="'+size+'"><use href="#'+id+'"/></svg>';
function renderBoard(){const el=$("board");if(!el)return;el.innerHTML="";
const chk=inCheck(P,P.turn),ks=chk?findKing(P.b,P.turn):-1;const last=cur>=0&&HIST[cur]?HIST[cur].move:null;
const movable=canPlay()||canPre();const targets=sel!==null?LEGA.filter(m=>m.from===sel):[];
const preTargets=sel!==null&&canPre()&&!canPlay()?legal(cloneP(P)).filter(m=>m.from===sel&&pc(m.piece)===mySide()):[];
for(let v=0;v<64;v++){const i=flipped?63-v:v,r=Math.floor(i/8),c=i%8;
const d=document.createElement("div");d.className="cell "+((r+c)%2===0?"l":"d");d.dataset.i=i;
if(movable&&P.b[i]&&pc(P.b[i])===mySide())d.classList.add("hov");
if(last&&(i===last.from||i===last.to))d.classList.add("last");
if(sel===i)d.classList.add("sel");if(i===ks)d.classList.add("chk");
if(premove&&(i===premove.from||i===premove.to))d.classList.add("pre");
const tm=targets.find(m=>m.to===i)||preTargets.find(m=>m.to===i);if(tm)d.classList.add(tm.captured||tm.isEp?"cap":"dot");
if(T.coords){if(c===0){const s=document.createElement("div");s.className="co r";s.textContent=8-r;d.appendChild(s)}if(r===7){const s=document.createElement("div");s.className="co f";s.textContent="abcdefgh"[c];d.appendChild(s)}}
if(P.b[i])d.appendChild(pieceNode(P.b[i]));
if(cur>=0&&HIST[cur]&&HIST[cur].move.to===i&&HIST[cur].badge&&HIST[cur].badge.svg)d.insertAdjacentHTML("beforeend",mvSVG(HIST[cur].badge.svg,16));
el.appendChild(d)}
$("arrows").innerHTML=arrow?arrowSVG(arrow):"";renderTrays();renderEval();renderMoves();renderClocks();renderPm();updatePauseUI()}
function arrowSVG(u){const f=sqIndex(u.slice(0,2)),t2=sqIndex(u.slice(2,4));const q=i=>{const v=flipped?63-i:i;return[(v%8)*12.5+6.25,Math.floor(v/8)*12.5+6.25]};const a=q(f),b=q(t2);
return '<svg viewBox="0 0 100 100" style="width:100%;height:100%"><defs><marker id="ah" markerWidth="4" markerHeight="4" refX="2.4" orient="auto"><path d="M0 0 L4 2 L0 4 z" fill="var(--a1)"/></marker></defs><line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="var(--a1)" stroke-width="2.4" opacity=".85" marker-end="url(#ah)" stroke-linecap="round"/></svg>'}
function renderTrays(){let wv=0,bv=0,wp=[],bp=[];
for(let i=0;i<=cur&&i<HIST.length;i++){const m=HIST[i].move;if(!m.captured)continue;const Tp=pt(m.captured),W=pc(m.captured)==="w";if(W){bv+=MU[Tp];bp.push(m.captured)}else{wv+=MU[Tp];wp.push(m.captured)}}
const topColor=flipped?"w":"b";const tc=topColor==="w"?wp:bp,bc=topColor==="w"?bp:wp;
const fill=(el,arr)=>{if(!el)return;el.innerHTML="";arr.sort((a,b)=>MU[pt(a)]-MU[pt(b)]).forEach(c=>el.appendChild(pieceNode(c,"traypc")))};
fill($("capTop"),tc);fill($("capBot"),bc);$("whoTop").innerHTML=playerLabel(topColor);$("whoBot").innerHTML=playerLabel(topColor==="w"?"b":"w");
const ta=topColor==="w"?wv-bv:bv-wv,ba=-ta;$("advTop").style.display=ta>0?"":"none";$("advTop").textContent="+"+ta;$("advBot").style.display=ba>0?"":"none";$("advBot").textContent="+"+ba;
normalizeAvatars($("whoTop"));normalizeAvatars($("whoBot"))}
function renderEval(){const e=$("ebar");if(!e)return;e.style.display=T.evalBar?"":"none";$("ebw").style.height=(50+clamp(lastEval,-1000,1000)/1000*46)+"%";$("ebn").textContent=Math.abs(lastEval)>29000?(lastEval>0?"M":"-M"):((lastEval>0?"+":"")+(lastEval/100).toFixed(1));e.classList.toggle("neg",lastEval<0)}
function renderMoves(){const el=$("moves");if(!el)return;el.innerHTML="";
for(let i=0;i<HIST.length;i+=2){const row=document.createElement("div");row.className="mrow";const n=document.createElement("span");n.className="no";n.textContent=(i/2+1)+".";row.appendChild(n);
for(let k=0;k<2;k++){const idx=i+k,c=document.createElement("span");if(idx<HIST.length){const h=HIST[idx];c.className="mv"+(cur===idx?" on":"");c.innerHTML=esc(h.san)+(h.badge&&h.badge.svg?mvSVG(h.badge.svg,12):"");c.onclick=()=>goto(idx)}row.appendChild(c)}el.appendChild(row)}
$("mvCount").textContent=HIST.length;const on=el.querySelector(".mv.on");if(on)el.scrollTop=Math.max(0,on.parentElement.offsetTop-el.clientHeight/2+16)}
function renderClocks(){const show=S.tc>0;$("clkTop").style.display=show?"":"none";$("clkBot").style.display=show?"":"none";if(!show)return;
const topColor=flipped?"w":"b",f=s=>Math.floor(Math.max(0,s)/60)+":"+String(Math.max(0,s)%60).padStart(2,"0");
const tv=topColor==="w"?clock.w:clock.b,bv=topColor==="w"?clock.b:clock.w;$("clkTop").textContent=f(tv);$("clkBot").textContent=f(bv);const p=isPaused();
$("clkTop").className="clock"+(!p&&P.turn===topColor&&!over?" on":"")+(tv<30?" low":"")+(p?" hold":"");
$("clkBot").className="clock"+(!p&&P.turn!==topColor&&!over?" on":"")+(bv<30?" low":"")+(p?" hold":"")}
function renderPm(){const bar=$("pmBar");if(!bar)return;if(!premove){bar.style.display="none";return}bar.style.display="";$("pmTxt").textContent=t('pm')+": "+sqName(premove.from)+"→"+sqName(premove.to)+(premove.promo?"="+("PNBRQK"[premove.promo-1]):"");$("pmCancelT").textContent=t('cancel')}
function setStatus(txt,icon){const s=$("status");if(s)s.innerHTML='<svg class="ico"><use href="#i-'+(icon||"play")+'"/></svg><span>'+esc(txt)+"</span>"}
function ticker(txt){const el=$("ticker");if(!el)return;const p=isPaused();el.innerHTML='<span class="pulse'+(p?' hold':'')+'"></span><b>'+esc(txt)+"</b><span class='s'>│</span>"+(NET.on?"NET · "+esc(NET.opp.name||""):"Vorty 1000")+"<span class='s'>│</span>"+esc(me()?me().name:t('guest'))+(isOwner()?"<span class='s'>│</span>"+esc(t('owner')):"")}
function updatePauseUI(){const p=isPaused();const veil=$("pauseVeil");if(veil)veil.classList.toggle("on",p&&curScreen==='play'&&!over);const b=$("btnPause");if(b)b.innerHTML='<svg class="ico"><use href="#i-'+(p?'play':'pause')+'"/></svg>';$("chipNet").style.display=isNetMode()?"":"none";ticker(p?t('paused'):t('ready'))}
function syncPause(){const p=isPaused();if(p){stopClock();clearTimeout(botTimer);clearTimeout(watchdog);epoch++;botBusy=false;if(DR)dragEnd(false)}else if(started&&!over&&atLive()){if(S.tc>0)startClock();if(shouldBot())scheduleBot()}
updatePauseUI();if(!over&&curScreen==='play'){if(p)setStatus(t('paused'),'pause');else setStatus(shouldBot()?t('botThink'):(isNetMode()&&P.turn!==mySide()?t('oppThink'):t('yourTurn')),shouldBot()?'bulb':'play')}renderHome()}
function burst(u,capture){if(!T.motion||T.anim===0||!T.dragFx)return;const box=$("fx");if(!box)return;const rect=box.getBoundingClientRect(),sz=rect.width/8;const idx=sqIndex(u.slice(2,4)),v=flipped?63-idx:idx,x=(v%8)*sz+sz/2,y=Math.floor(v/8)*sz+sz/2;
for(let i=0;i<(capture?16:6);i++){const p=document.createElement("div"),s=capture?4+Math.random()*4:3;p.style.cssText="position:absolute;left:"+x+"px;top:"+y+"px;width:"+s+"px;height:"+s+"px;border-radius:2px;background:"+(capture?"var(--a1)":"var(--text)")+";opacity:.9";box.appendChild(p);const ang=Math.random()*Math.PI*2,d=(capture?30:15)+Math.random()*22;
p.animate([{transform:"translate(-50%,-50%) scale(1)",opacity:.9},{transform:"translate("+(Math.cos(ang)*d-s/2)+"px,"+(Math.sin(ang)*d-s/2)+"px) scale(0)",opacity:0}],{duration:(capture?560:340)/(T.anim/100),easing:"cubic-bezier(.2,.8,.2,1)"}).onfinish=()=>p.remove()}
if(capture){const ring=document.createElement("div");ring.style.cssText="position:absolute;left:"+x+"px;top:"+y+"px;width:"+sz*.7+"px;height:"+sz*.7+"px;margin:"+(-sz*.35)+"px 0 0 "+(-sz*.35)+"px;border-radius:50%;border:2px solid var(--a1)";box.appendChild(ring);ring.animate([{transform:"scale(.4)",opacity:.85},{transform:"scale(1.5)",opacity:0}],{duration:420/(T.anim/100),easing:"cubic-bezier(.2,.8,.2,1)"}).onfinish=()=>ring.remove()}}
function cellAt(x,y){const el=document.elementFromPoint(x,y);if(!el)return null;const c=el.closest(".cell");return c&&c.parentElement===$("board")?+c.dataset.i:null}
function cellRect(i){const v=flipped?63-i:i;const c=$("board").children[v];return c?c.getBoundingClientRect():null}
function dragStart(i,x,y){const code=P.b[i],r=cellRect(i);if(!r)return;sel=i;renderBoard();const v=flipped?63-i:i,cell=$("board").children[v];if(cell)cell.classList.add("ghosted");
const layer=$("dragLayer"),ghost=document.createElement("div");ghost.className="dragpc";const size=r.width*1.16;ghost.style.width=size+"px";ghost.style.height=size+"px";ghost.appendChild(pieceNode(code,""));layer.appendChild(ghost);
const ring=document.createElement("div");ring.className="dragring";ring.style.cssText="left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";if(T.dragFx&&T.motion)layer.appendChild(ring);
const pool=canPre()&&!canPlay()?legal(cloneP(P)).filter(m=>pc(m.piece)===mySide()):LEGA;
DR={from:i,ghost,ring,size,px:x,py:y,tilt:0,hover:null,lastSpark:0,targets:pool.filter(m=>m.from===i)};$("frame").classList.add("dragging");dragMove(x,y);sfx("pick")}
function dragMove(x,y){if(!DR)return;const dx=x-DR.px;DR.tilt=clamp(DR.tilt*.7+dx*.5,-14,14);DR.px=x;DR.py=y;DR.ghost.style.transform="translate("+(x-DR.size/2)+"px,"+(y-DR.size/2)+"px) rotate("+DR.tilt.toFixed(1)+"deg)";
const i=cellAt(x,y);if(i!==DR.hover){document.querySelectorAll(".cell.drop").forEach(c=>c.classList.remove("drop"));DR.hover=i;if(i!==null&&DR.targets.some(m=>m.to===i)){const v=flipped?63-i:i,c=$("board").children[v];if(c)c.classList.add("drop")}}
if(T.dragFx&&T.motion&&T.anim>0){const now=performance.now();if(now-DR.lastSpark>55&&Math.abs(dx)>3){DR.lastSpark=now;const s=document.createElement("div");s.className="spark";s.style.left=(x-2.5+(Math.random()*16-8))+"px";s.style.top=(y-2.5+(Math.random()*16-8))+"px";$("dragLayer").appendChild(s);s.animate([{opacity:.75,transform:"scale(1)"},{opacity:0,transform:"scale(0) translateY(14px)"}],{duration:420,easing:"ease-out"}).onfinish=()=>s.remove()}}}
function dragEnd(commit){if(!DR)return;const d=DR;DR=null;lastDragEnd=performance.now();$("frame").classList.remove("dragging");document.querySelectorAll(".cell.drop").forEach(c=>c.classList.remove("drop"));if(d.ring)d.ring.remove();
const mv=commit&&d.hover!==null?d.targets.find(m=>m.to===d.hover):null;const fin=()=>{d.ghost.remove();document.querySelectorAll(".cell.ghosted").forEach(c=>c.classList.remove("ghosted"))};
if(mv){const r=cellRect(mv.to);if(r&&T.motion&&T.anim>0)d.ghost.animate([{transform:d.ghost.style.transform},{transform:"translate("+(r.left+r.width/2-d.size/2)+"px,"+(r.top+r.height/2-d.size/2)+"px) rotate(0deg) scale(.92)"}],{duration:110/(T.anim/100),easing:"cubic-bezier(.3,.9,.3,1)"}).onfinish=()=>{fin();commitMove(mv)};else{fin();commitMove(mv)}}
else{const r=cellRect(d.from);if(r&&T.motion&&T.anim>0)d.ghost.animate([{transform:d.ghost.style.transform},{transform:"translate("+(r.left+r.width/2-d.size/2)+"px,"+(r.top+r.height/2-d.size/2)+"px) rotate(0deg) scale(1)"}],{duration:170/(T.anim/100),easing:"cubic-bezier(.2,1.3,.4,1)"}).onfinish=()=>{fin();renderBoard()};else{fin();renderBoard()}if(commit)sfx("err")}}
function commitMove(mv){if(canPre()&&!canPlay()){setPremove(mv);return}
if(mv.promotion&&!T.autoQueen){pendingPromo=LEGA.filter(m=>m.from===mv.from&&m.to===mv.to);sel=null;renderBoard();showPromo(pc(mv.piece));return}
sel=null;const use=mv.promotion?(LEGA.find(m=>m.from===mv.from&&m.to===mv.to&&m.promotion===5)||mv):mv;
if(NET.on)netSendMove(uci(use));applyMove(use)}
function setPremove(mv){premove={from:mv.from,to:mv.to,promo:mv.promotion||0};sel=null;renderBoard();sfx("pick");toast(t('pmSet')+": "+sqName(mv.from)+"→"+sqName(mv.to),"ok")}
function clearPremove(silent){if(!premove)return;premove=null;renderBoard();if(!silent){toast(t('pmCanceled'),"warn");sfx("ui")}}
function tryPremove(){if(!premove||over||isPaused()||!atLive()||P.turn!==mySide())return;const pm=premove;premove=null;renderPm();
const m=LEGA.find(x=>x.from===pm.from&&x.to===pm.to&&(pm.promo?x.promotion===pm.promo:!x.promotion))||LEGA.find(x=>x.from===pm.from&&x.to===pm.to&&!x.promotion);
if(!m){toast(t('pmIllegal'),"warn");sfx("err");renderBoard();return}
if(NET.on)netSendMove(uci(m));applyMove(m)}
function initPointer(){const board=$("board");
board.addEventListener("click",e=>{const c=e.target.closest(".cell");if(!c)return;if(performance.now()-lastDragEnd<420)return;ac();tapCell(+c.dataset.i)});
board.addEventListener("pointerdown",e=>{if(!T.drag||COARSE)return;if(e.pointerType==="touch"||e.pointerType==="pen")return;if(e.button!==0)return;
const c=e.target.closest(".cell");if(!c)return;const i=+c.dataset.i;if(!canPlay()&&!canPre())return;const q=P.b[i];if(!q||pc(q)!==mySide())return;e.preventDefault();ac();
const st={i,x:e.clientX,y:e.clientY,active:false,id:e.pointerId};DR=null;
const hold=setTimeout(()=>{if(!DR&&st.id!==null){dragStart(st.i,st.x,st.y);st.active=true}},130);
const move=ev=>{if(ev.pointerId!==st.id)return;if(!st.active&&Math.hypot(ev.clientX-st.x,ev.clientY-st.y)>5){clearTimeout(hold);dragStart(st.i,st.x,st.y);st.active=true}if(st.active){ev.preventDefault();dragMove(ev.clientX,ev.clientY)}};
const up=ev=>{if(ev.pointerId!==st.id)return;clearTimeout(hold);window.removeEventListener("pointermove",move);window.removeEventListener("pointerup",up);window.removeEventListener("pointercancel",cancel);if(st.active)dragEnd(true);st.id=null};
const cancel=()=>{clearTimeout(hold);window.removeEventListener("pointermove",move);window.removeEventListener("pointerup",up);window.removeEventListener("pointercancel",cancel);if(st.active)dragEnd(false);st.id=null};
window.addEventListener("pointermove",move,{passive:false});window.addEventListener("pointerup",up);window.addEventListener("pointercancel",cancel)})}
function tapCell(i){const pre=canPre()&&!canPlay();if(!canPlay()&&!pre)return;const q=P.b[i];
if(sel===null){if(q&&pc(q)===mySide()){sel=i;arrow=null;renderBoard()}return}
if(sel===i){sel=null;renderBoard();return}
const pool=pre?legal(cloneP(P)).filter(m=>pc(m.piece)===mySide()):LEGA;const cands=pool.filter(m=>m.from===sel&&m.to===i);
if(!cands.length){if(q&&pc(q)===mySide()){sel=i;renderBoard()}else{sfx("err");sel=null;renderBoard()}return}
commitMove(cands[0])}
function showPromo(color){const box=$("mbox");box.innerHTML="<h3>"+esc(t('autoQ').replace('♛ ',''))+"</h3><div class='promos' id='pr'></div>";const row=box.querySelector("#pr");
[5,4,3,2].forEach(Tp=>{const b=document.createElement("button");b.type="button";b.appendChild(pieceNode(color==="w"?Tp:Tp+8));b.onclick=()=>{const m=pendingPromo.find(x=>x.promotion===Tp)||pendingPromo[0];pendingPromo=null;$("modal").classList.remove("on");sel=null;if(NET.on)netSendMove(uci(m));applyMove(m)};row.appendChild(b)});$("modal").classList.add("on")}
function applyMove(m){if(NET.on&&NET.drawOut){NET.drawOut=false;toast(t('offerAuto'),"warn")}
const san=toSAN(P,m),u=uci(m);doMove(P,m);HIST.push({move:m,san,uci:u,badge:null});cur=HIST.length-1;pushRep();refreshLegal();sel=null;arrow=null;
if(!started){started=true;if(S.tc>0&&!isPaused())startClock()}
const chk=inCheck(P,P.turn);if(m.isCastle)sfx("castle");else if(m.captured)sfx("capture");else sfx("move");if(chk)sfx("check");
lastEval=C.evalWhite(P,T.trade);burst(u,!!m.captured);renderBoard();saveLive();afterMove(chk)}
function afterMove(chk){if(!LEGA.length){const w=P.turn==="w"?"b":"w";over={res:w===mySide()?"win":"loss",why:P.turn==="w"?t('mateB'):t('mateW')};sfx("mate");finish();return}
if(P.half>=100){over={res:"draw",why:t('d50')};finish();return}
if(isRep()){over={res:"draw",why:t('dRep')};finish();return}
if(insufficient()){over={res:"draw",why:t('dMat')};finish();return}
if(shouldBot()){scheduleBot();return}
if(P.turn===mySide()&&premove){tryPremove();if(over)return}
setStatus(chk?t('check')+" "+t('yourTurn'):(isNetMode()&&P.turn!==mySide()?t('oppThink'):t('yourTurn')),"play")}
function resignSide(side,why){if(over||!started)return;premove=null;renderPm();
over={res:side===mySide()?"loss":"win",why:why||(side===mySide()?t('resignedS'):t('oppResigned'))};
if(NET.on)netSendResign();sfx("err");finish()}
function endDraw(why){if(over)return;premove=null;renderPm();over={res:"draw",why:why||t('agreedDraw')};if(NET.on)NET.drawOut=false;finish()}
function finish(){stopClock();clearTimeout(botTimer);clearTimeout(watchdog);botBusy=false;epoch++;premove=null;
const res=over.res;renderBoard();setStatus(over.why,res==="draw"?"half":"check");
toast(res==="win"?t('youWin')+" "+over.why:res==="loss"?t('youLose')+" "+over.why:t('drawResult')+" · "+over.why,res==="win"?"ok":res==="loss"?"bad":"warn");
if(started&&HIST.length){const g={id:"g"+Date.now(),date:Date.now(),opp:NET.on?(NET.opp.name||"Opponent"):(G.mode==="bot"?"Vorty (1000)":G.mode==="watch"?"Vorty vs Vorty":t('selfPlay')),res,why:over.why,moves:HIST.map(h=>h.san),tc:S.tc,acc:null,opening:detectOpening(),side:mySide(),note:"",demo:false,net:NET.on};
G.savedId=g.id;saveGameRec(g);if(G.mode!=="self"&&G.mode!=="watch")bumpElo(res);renderGames();renderProfile();renderLeaders()}
const box=$("mbox");box.innerHTML="<h3>"+esc(res==="win"?t('youWin'):res==="loss"?t('youLose'):t('drawResult'))+"</h3><p>"+esc(over.why)+" · "+HIST.length+" "+esc(t('moves').toLowerCase())+" · "+esc(detectOpening())+"</p><div class='ess'><button type='button' class='btn pri' id='mRe'>"+esc(t('newGame'))+"</button><button type='button' class='btn' id='mAn'>"+esc(t('analyzeThis'))+"</button><button type='button' class='btn' id='mCl'>"+esc(t('close'))+"</button></div>";
$("modal").classList.add("on");box.querySelector("#mRe").onclick=()=>{$("modal").classList.remove("on");NET.on?go("online"):startGame()};
box.querySelector("#mAn").onclick=()=>{$("modal").classList.remove("on");go("analyze");analyzeCurrent()};
box.querySelector("#mCl").onclick=()=>$("modal").classList.remove("on");
if(NET.on){NET.on=false;NET.gid=null;$("chipNet").style.display="none";updatePauseUI()}}
function scheduleBot(){clearTimeout(botTimer);if(isPaused())return;botTimer=setTimeout(runBot,150)}
function pickLegal(u){if(!u)return null;return LEGA.find(x=>uci(x)===u)||null}
function bestCapture(){let bm=null,bs=0;for(const x of LEGA)if(x.captured){const sv=seeGain(P,x);if(sv>bs){bs=sv;bm=x}}return bm?{m:bm,sv:bs}:null}
async function runBot(){if(botBusy||!shouldBot())return;const myEp=epoch;botBusy=true;arrow=null;setStatus(t('botThink'),"bulb");renderBoard();
clearTimeout(watchdog);watchdog=setTimeout(()=>{if(botBusy&&myEp===epoch){botBusy=false;safeFallback()}},T.think+9000);
let chosen=null;
try{if(!LEGA.length){botBusy=false;clearTimeout(watchdog);return}
const cap=bestCapture();
if(T.useBook&&HIST.length<24&&(!cap||cap.sv<120)){const bk=BOOK[fenKey(P)];if(bk&&bk.length){const tot=bk.reduce((a,x)=>a+x.w,0);let r=Math.random()*tot,pick=bk[0];for(const x of bk){r-=x.w;if(r<=0){pick=x;break}}
const m=pickLegal(pick.uci);if(m){const us=P.turn,uu=doMove(P,m),bl=C.hangingLoss(P.b,us);undoMove(P,m,uu);if(bl-seeGain(P,m)<80){chosen=m;sfx("book")}}}}
if(!chosen){const r=await calc(P,{depth:T.depth,time:T.think,trade:T.trade,rep:REP.slice(-10),tactics:!!T.tactics},i=>{if(myEp!==epoch)return;lastEval=(P.turn==="w"?i.score:-i.score);renderEval()});
if(myEp!==epoch||isPaused()){botBusy=false;clearTimeout(watchdog);return}
chosen=r&&pickLegal(r.uci)}}catch(e){}
clearTimeout(watchdog);botBusy=false;if(myEp!==epoch||isPaused())return;if(!chosen){safeFallback();return}
try{applyMove(chosen)}catch(e){safeFallback()}}
function safeFallback(){clearTimeout(watchdog);botBusy=false;if(isPaused()||!shouldBot()||!LEGA.length){renderBoard();return}
let m=null;try{const r=C.quick(cloneP(P));m=pickLegal(r&&r.uci)}catch(e){}if(!m){const cap=bestCapture();m=cap?cap.m:(LEGA.find(x=>x.captured)||LEGA[0])}try{applyMove(m)}catch(e){renderBoard()}}
function goto(i){if(i<-1||i>=HIST.length)return;if(isNetMode()&&!over){toast(t('noMoves'),"warn");return}
clearTimeout(botTimer);clearTimeout(watchdog);botBusy=false;epoch++;cur=i;P=stateAt(i);sel=null;arrow=null;refreshLegal();
REP=[C.key(newPos())];const p=newPos();for(let k=0;k<=i;k++){doMove(p,HIST[k].move);REP.push(C.key(p))}
over=null;syncPause();renderBoard();setStatus(i>=0?HIST[i].san:t('ready'),"chart")}
function nav(d){if(d==="first")goto(-1);else if(d==="last")goto(HIST.length-1);else if(d==="prev")goto(cur-1);else goto(cur+1)}
function undoUI(){if(isNetMode()){toast(t('noMoves'),"warn");return}if(!HIST.length){toast(t('noMoves'),"warn");return}
clearTimeout(botTimer);clearTimeout(watchdog);botBusy=false;epoch++;premove=null;
const n=(G.mode==="bot"&&HIST.length>=2&&P.turn===G.side)?2:1;for(let k=0;k<n&&HIST.length;k++)HIST.pop();
cur=HIST.length-1;P=stateAt(cur);over=null;sel=null;arrow=null;refreshLegal();REP=[C.key(newPos())];const p=newPos();for(let k=0;k<=cur;k++){doMove(p,HIST[k].move);REP.push(C.key(p))}
syncPause();renderBoard();saveLive();sfx("ui");toast(t('undone'),"ok")}
async function hint(){if(over||botBusy||!atLive()||isPaused())return;setStatus(t('hint'),"bulb");
try{const r=await calc(P,{depth:Math.max(5,T.depth-2),time:900,trade:T.trade,rep:REP.slice(-8),tactics:true});if(isPaused())return;if(r&&pickLegal(r.uci)){arrow=r.uci;renderBoard();setStatus(t('hint')+": "+r.uci,"bulb");sfx("book")}}catch(e){}}
function startGame(fen,forceFlip){clearTimeout(botTimer);clearTimeout(watchdog);botBusy=false;over=null;sel=null;arrow=null;pendingPromo=null;premove=null;NET.on=false;NET.gid=null;
pauseUser=false;pauseNav=false;started=true;epoch++;P=fen?fromFEN(fen):newPos();HIST=[];cur=-1;REP=[C.key(P)];refreshLegal();
G.side=S.side==="r"?(Math.random()<.5?"w":"b"):S.side;G.mode=S.mode;G.savedId=null;
flipped=forceFlip!==undefined?forceFlip:(G.side==="b"&&G.mode==="bot");lastEval=0;clock={w:S.tc||600,b:S.tc||600};
go("play");fitBoard();renderBoard();saveLive();syncPause()}
function startNetGame(o){o=o||{};NET.on=true;NET.side=o.side||"w";NET.opp=o.opp||{name:"Opponent",elo:300};NET.gid=o.gid||null;NET.drawOut=false;
if(NET.opp.img)AVA_REG["peer:"+NET.opp.name]=NET.opp.img;
clearTimeout(botTimer);clearTimeout(watchdog);botBusy=false;over=null;sel=null;arrow=null;premove=null;pendingPromo=null;
pauseUser=false;pauseNav=false;started=true;epoch++;P=o.fen?fromFEN(o.fen):newPos();HIST=[];cur=-1;REP=[C.key(P)];refreshLegal();
G.mode="net";G.savedId=null;if(o.tc!=null)S.tc=o.tc;flipped=(NET.side==="b");lastEval=0;clock={w:S.tc||600,b:S.tc||600};
$("chipNet").style.display="";go("play");fitBoard();renderBoard();syncPause();sfx("book");
toast(t('matched')+": "+(NET.opp.name||"")+" ("+(NET.opp.elo||300)+")","ok")}
window.voNetStart=startNetGame;
window.voNetMove=u=>{if(!NET.on||over)return;if(P.turn===NET.side)return;const m=LEGA.find(x=>uci(x)===u);if(m)applyMove(m)};
window.voNetResign=side=>{if(!NET.on||over)return;if(side&&side!==NET.side){over={res:"win",why:t('oppResigned')};sfx("mate");finish()}else resignSide(NET.side||side,t('resignedS'))};
window.voNetDrawOffer=()=>{if(!NET.on||over)return;incomingDraw()};
window.voNetDrawAccept=()=>{if(NET.drawOut){toast(t('drawAccepted'),"ok");endDraw(t('agreedDraw'))}};
window.voNetDrawDecline=()=>{if(NET.drawOut){NET.drawOut=false;toast(t('oppDeclined'),"warn");sfx("err")}};
window.voNetEnd=(res,why)=>{if(!NET.on)return;over={res:res,why:why||""};finish()};
function startClock(){stopClock();if(!S.tc||isPaused()||over||!started||!atLive())return;
clockInt=setInterval(()=>{if(over||isPaused()){stopClock();return}clock[P.turn]--;renderClocks();if(clock[P.turn]===10)sfx("low");if(clock[P.turn]<=0)resignSide(P.turn,t('timeout'))},1000)}
function stopClock(){if(clockInt){clearInterval(clockInt);clockInt=null}}
function saveLive(){if(isNetMode())return;try{localStorage.setItem("vo.live",JSON.stringify({ucis:HIST.map(h=>h.uci),mode:G.mode,side:G.side,clock,tc:S.tc}))}catch(e){}}
function loadLive(){let live=null;try{live=JSON.parse(localStorage.getItem("vo.live")||"null")}catch(e){}if(!live||!live.ucis||!live.ucis.length)return false;
clearTimeout(botTimer);botBusy=false;over=null;sel=null;arrow=null;epoch++;premove=null;NET.on=false;P=newPos();HIST=[];cur=-1;REP=[C.key(P)];
for(const u of live.ucis){const m=legal(P).find(x=>uci(x)===u);if(!m)break;HIST.push({move:m,san:toSAN(P,m),uci:u,badge:null});doMove(P,m);cur++;REP.push(C.key(P))}
refreshLegal();G.mode=live.mode||"bot";G.side=live.side||"w";S.mode=G.mode;S.side=G.side;if(live.tc!=null)S.tc=live.tc;clock=live.clock||{w:S.tc||600,b:S.tc||600};
started=true;pauseUser=false;pauseNav=false;flipped=(G.side==="b"&&G.mode==="bot");go("play");fitBoard();renderBoard();syncPause();return true}
function pgnOf(sans,res,wn,bn){const d=new Date(),ds=d.getFullYear()+"."+String(d.getMonth()+1).padStart(2,"0")+"."+String(d.getDate()).padStart(2,"0");
let s='[Event "VoChess"]\n[Site "VoChess"]\n[Date "'+ds+'"]\n[White "'+wn+'"]\n[Black "'+bn+'"]\n[Result "'+res+'"]\n\n',body="";
for(let i=0;i<sans.length;i++){if(i%2===0)body+=(i/2+1)+". ";body+=sans[i]+" ";if((i+1)%8===0)body+="\n"}return s+body+res}
function copyPGN(){if(!HIST.length){toast(t('noMoves'),"warn");return}
const res=over?(over.res==="draw"?"1/2-1/2":(over.res==="win"?(mySide()==="w"?"1-0":"0-1"):(mySide()==="w"?"0-1":"1-0"))):"*";
const pn=me()?me().name:t('guest'),on=NET.on?(NET.opp.name||"Opponent"):"Vorty (1000)";
copy(pgnOf(HIST.map(h=>h.san),res,mySide()==="b"?on:pn,mySide()==="w"?on:pn))}
function copy(txt){const ok=()=>toast(t('copied'),"ok");if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok).catch(fb);else fb();
function fb(){const ta=document.createElement("textarea");ta.value=txt;ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");ok()}catch(e){}ta.remove()}}
function download(name,data,type){const b=new Blob([data],{type:type||"text/plain;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function offerDraw(){if(over||!atLive()||isPaused()||!started)return;
if(NET.on){if(NET.drawOut){toast(t('offerSent'),"warn");return}NET.drawOut=true;netSendDraw('offerDraw');toast(t('offerSent'),"ok");sfx("book");return}
if(G.mode==="bot"){const botSide=G.side==="w"?"b":"w";const ev=botSide==="w"?C.evalWhite(P,T.trade):-C.evalWhite(P,T.trade);
if(ev<=40){sfx("book");toast(t('botAccepted'),"ok");endDraw(t('agreedDraw'))}else{sfx("err");toast(t('botDeclined'),"warn")}return}
endDraw(t('agreedDraw'))}
function incomingDraw(){if(over||!NET.on)return;sfx("book");const box=$("mbox");
box.innerHTML="<h3>"+esc(t('drawIncoming'))+"</h3><p>"+esc(NET.opp.name||"")+" · "+HIST.length+" "+esc(t('moves').toLowerCase())+"</p><div class='ess'><button type='button' class='btn pri' id='dA'>"+esc(t('accept'))+"</button><button type='button' class='btn' id='dD'>"+esc(t('decline'))+"</button></div>";
$("modal").classList.add("on");
box.querySelector("#dA").onclick=()=>{$("modal").classList.remove("on");netSendDraw('acceptDraw');toast(t('drawAccepted'),"ok");endDraw(t('agreedDraw'))};
box.querySelector("#dD").onclick=()=>{$("modal").classList.remove("on");netSendDraw('declineDraw');sfx("ui")}}
function hideResign(){if(NET.on&&started&&!over){resignSide(NET.side,t('youResigned'))}}
const BAD={brilliant:{color:"var(--bril)",svg:"mv-brilliant"},excellent:{color:"var(--excel)",svg:"mv-excellent"},best:{color:"var(--best)",svg:"mv-best"},good:{color:"var(--good)",svg:"mv-good"},decent:{color:"var(--decent)",svg:"mv-decent"},book:{color:"var(--bookc)",svg:"mv-book"},forced:{color:"var(--forcedc)",svg:"mv-forced"},inacc:{color:"var(--inacc)",svg:"mv-inacc"},mistake:{color:"var(--mist)",svg:"mv-mistake"},blunder:{color:"var(--blun)",svg:"mv-blunder"}};
const HIER=["brilliant","excellent","best","good","decent","book","forced","inacc","mistake","blunder"];
const badLabel=k=>k==="book"?t('theory'):t(k);
let AN={rows:[],src:"",step:0};
function renderLegend(){const h=HIER.map(k=>'<span>'+mvSVG(BAD[k].svg,13)+" "+esc(badLabel(k))+"</span>").join("");const b=$("anLegend");if(b)b.innerHTML=h}
function anReplay(step){const p=newPos();let lm=null;for(let i=0;i<step&&i<AN.rows.length;i++){const m=parseSAN(p,AN.rows[i].san);if(!m)break;doMove(p,m);lm=m}return{p,lm}}
function renderAnBoard(){const el=$("anBoard");if(!el)return;el.innerHTML="";const step=clamp(AN.step||0,0,AN.rows.length);const rp=anReplay(step),p=rp.p,lm=rp.lm;const bdg=step>0?AN.rows[step-1].badge:null;
for(let v=0;v<64;v++){const i=flipped?63-v:v,r=Math.floor(i/8),c=i%8;const d=document.createElement("div");d.className="cell "+((r+c)%2===0?"l":"d");
if(lm&&(i===lm.from||i===lm.to))d.classList.add("last");
if(T.coords){if(c===0){const s=document.createElement("div");s.className="co r";s.textContent=8-r;d.appendChild(s)}if(r===7){const s=document.createElement("div");s.className="co f";s.textContent="abcdefgh"[c];d.appendChild(s)}}
if(p.b[i])d.appendChild(pieceNode(p.b[i]));if(lm&&bdg&&i===lm.to)d.insertAdjacentHTML("beforeend",mvSVG(bdg.svg,16));el.appendChild(d)}
$("anStep").textContent=step+"/"+AN.rows.length}
function anNav(d){if(d==="first")AN.step=0;else if(d==="last")AN.step=AN.rows.length;else AN.step=clamp((AN.step||0)+(d==="next"?1:-1),0,AN.rows.length);renderAnBoard();sfx("ui")}
async function analyzeMoves(sans,label){if(!sans.length){toast(t('noMoves'),"warn");return}
$("anState").textContent=t('analyzing');$("anProg").style.display="";const rows=[],p=newPos(),rep=[C.key(p)];
for(let i=0;i<sans.length;i++){const m=parseSAN(p,sans[i]);if(!m)break;const san=toSAN(p,m),u=uci(m),L=legal(p);
const inBook=!!(BOOK[fenKey(p)]&&BOOK[fenKey(p)].find(x=>x.uci===u));const evB=C.evalWhite(p,T.trade);let best=u;
if(!inBook){try{const r=await calc(p,{depth:5,time:300,trade:T.trade,rep:rep.slice(-8),tactics:true});if(r&&r.uci)best=r.uci}catch(e){}}
const mover=p.turn;doMove(p,m);rep.push(C.key(p));const evA=C.evalWhite(p,T.trade),w=i%2===0,before=w?evB:-evB,after=w?evA:-evA;
const cpl=Math.max(0,Math.round(before-after)),missed=before>29000&&after<29000;let hl=0;try{hl=C.hangingLoss(p.b,mover)}catch(e){}
let kind;if(inBook)kind="book";else if(L.length<=1)kind="forced";else if(missed||cpl>=300)kind="blunder";else if(cpl>=150)kind="mistake";else if(cpl>=60)kind="inacc";
else if(u===best&&hl>=250&&cpl<=40)kind="brilliant";else if(u===best&&cpl<=12)kind="excellent";else if(u===best)kind="best";else if(cpl<=25)kind="good";else kind="decent";
const bd=Object.assign({},BAD[kind]);bd.kind=kind;rows.push({i,san,cpl,badge:bd,evalWhite:evA,side:w?"w":"b"});
$("anBar").style.width=Math.round((i+1)/sans.length*100)+"%";$("anTxt").textContent=(i+1)+" / "+sans.length+" · "+san+" · "+badLabel(kind);
await new Promise(r=>setTimeout(r,0))}
AN.rows=rows;AN.src=label;AN.step=rows.length;$("anState").textContent=t('done');renderAnalysis();renderAnBoard();
const acc=accOf(rows);toast(t('accuracy')+" "+acc.toFixed(1)+"%","ok");
if(label==="current"){rows.forEach(r=>{if(HIST[r.i])HIST[r.i].badge=r.badge});renderBoard();if(G.savedId){const g=getGames().find(x=>x.id===G.savedId);if(g){g.acc=acc;saveGameRec(g);renderGames();renderProfile()}}}}
function accOf(rows){if(!rows.length)return 0;const mine=rows.filter(r=>r.side===mySide()),use=mine.length?mine:rows;const avg=use.reduce((a,r)=>a+Math.min(400,r.cpl),0)/use.length;return clamp(103.1668*Math.exp(-0.04354*avg)-3.1669,0,100)}
function renderAnalysis(){const rows=AN.rows,acc=accOf(rows);$("anAcc").textContent=acc.toFixed(1)+"%";
const W=600,H=128,mid=H/2;let path="M0 "+mid,area="M0 "+mid,marks="";
rows.forEach((r,i)=>{const x=(i+1)/Math.max(1,rows.length)*W,y=mid-clamp(r.evalWhite,-800,800)/800*(mid-8);path+=" L"+x.toFixed(1)+" "+y.toFixed(1);area+=" L"+x.toFixed(1)+" "+y.toFixed(1);
if(["inacc","mistake","blunder"].includes(r.badge.kind))marks+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3.4" fill="'+r.badge.color+'" stroke="var(--pitch)" stroke-width="1"/>'});
area+=" L"+W+" "+mid+" Z";
$("graph").innerHTML='<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--text)" stop-opacity=".4"/><stop offset=".5" stop-color="var(--a1)" stop-opacity=".18"/><stop offset="1" stop-color="var(--a1)" stop-opacity=".04"/></linearGradient></defs><line x1="0" y1="'+mid+'" x2="'+W+'" y2="'+mid+'" stroke="var(--line2)"/><path d="'+area+'" fill="url(#ga)"/><path d="'+path+'" fill="none" stroke="var(--a1)" stroke-width="2"/>'+marks;
const cnt=k=>rows.filter(r=>r.badge.kind===k).length;
$("anSummary").innerHTML=HIER.filter(k=>k!=="book"&&k!=="forced").map(k=>'<div class="kpi" style="--kc:'+BAD[k].color+'"><div class="k">'+mvSVG(BAD[k].svg,12)+" "+esc(badLabel(k))+'</div><div class="v">'+cnt(k)+"</div></div>").join("")+'<div class="kpi" style="--kc:var(--a2)"><div class="k">'+esc(t('accuracy'))+'</div><div class="v">'+acc.toFixed(1)+"%</div></div>";
const tb=$("anRows");tb.innerHTML="";
for(let i=0;i<rows.length;i+=2){const a=rows[i],b=rows[i+1],tr=document.createElement("tr");
const cell=r=>r?'<td><span class="mono sel-ok">'+esc(r.san)+'</span>'+mvSVG(r.badge.svg,14)+'</td><td class="mono sel-ok">'+(r.evalWhite/100).toFixed(2)+"</td>":"<td>—</td><td>—</td>";
tr.innerHTML='<td class="mono">'+(i/2+1)+"</td>"+cell(a)+cell(b)+'<td class="mono">'+(a?a.cpl:0)+(b?" / "+b.cpl:"")+"</td>";
tr.onclick=()=>{AN.step=a.i+1;renderAnBoard()};tr.ondblclick=()=>{if(AN.src==="current"){go("play");goto(a.i)}};tb.appendChild(tr)}}
function analyzeCurrent(){if(!HIST.length){toast(t('noGame'),"warn");return}go("analyze");analyzeMoves(HIST.map(h=>h.san),"current")}
function analyzePGN(){const raw=$("pgnIn").value.trim();if(!raw){toast(t('needPgn'),"warn");return}
const clean=raw.replace(/\[[^\]]*\]/g," ").replace(/\{[^}]*\}/g," ").replace(/\([^)]*\)/g," ").replace(/\d+\.(\.\.)?/g," ").replace(/1-0|0-1|1\/2-1\/2|\*/g," ");
analyzeMoves(clean.split(/\s+/).filter(x=>x&&!/^\d+$/.test(x)),"pgn")}
let gSel=new Set(),gView="all",gViews=[];
try{gViews=JSON.parse(localStorage.getItem("vo.views")||"[]")}catch(e){}
function filteredGames(){const q=($("gSearch").value||"").toLowerCase(),res=$("gRes").value,sort=$("gSort").value;
let a=getGames().filter(g=>{if(gView==="wins"&&g.res!=="win")return false;if(gView==="clean"&&(g.acc==null||g.acc<85))return false;if(gView==="week"&&Date.now()-g.date>7*864e5)return false;if(res!=="all"&&g.res!==res)return false;
if(q&&!((g.opp||"").toLowerCase().includes(q)||(g.opening||"").toLowerCase().includes(q)||(g.note||"").toLowerCase().includes(q)))return false;return true});
if(sort==="manual")return a;
a.sort((x,y)=>sort==="old"?x.date-y.date:sort==="acc"?(y.acc||0)-(x.acc||0):sort==="moves"?y.moves.length-x.moves.length:y.date-x.date);return a}
function renderGames(){const all=getGames(),arr=filteredGames();$("gCount").textContent=all.length;
const views=[["all",t('vAll')],["wins",t('vWins')],["clean",t('vClean')],["week",t('vWeek')]].concat(gViews.map(v=>[v.id,v.name]));
$("gViews").innerHTML=views.map(v=>'<button type="button" class="'+(gView===v[0]?"on":"")+'" data-act="gview" data-v="'+v[0]+'">'+esc(v[1])+"</button>").join("");
const tb=$("gRows");tb.innerHTML="";$("gEmpty").style.display=arr.length?"none":"";
arr.forEach(g=>{const tr=document.createElement("tr");tr.draggable=true;tr.dataset.id=g.id;if(gSel.has(g.id))tr.className="sel";
const rp=g.res==="win"?"w":g.res==="loss"?"l":"d",rt=g.res==="win"?t('wins'):g.res==="loss"?t('losses'):t('draws');
tr.innerHTML='<td><input type="checkbox" data-act="gsel" data-id="'+g.id+'"'+(gSel.has(g.id)?" checked":"")+'></td><td class="mono">'+new Date(g.date).toLocaleDateString(S.lang)+(g.demo?' <span class="pill">'+esc(t('demo'))+'</span>':'')+(g.net?' <span class="pill">NET</span>':'')+'</td><td><span class="ava mini" data-name="'+esc(g.opp)+'">'+avaHTML({name:g.opp})+"</span>"+esc(g.opp)+"</td><td><span class='pill "+rp+"'>"+esc(rt)+"</span></td><td class='mono'>"+g.moves.length+"</td><td class='mono'>"+(g.acc!=null?g.acc.toFixed(1)+"%":"—")+"</td><td>"+esc(g.opening||"—")+'</td><td><button type="button" class="btn sm" data-act="gopen" data-id="'+g.id+'">'+esc(t('toBoard'))+"</button></td>";
tr.addEventListener("dragstart",e=>{tr.classList.add("drag");e.dataTransfer.setData("text/plain",g.id)});
tr.addEventListener("dragend",()=>tr.classList.remove("drag"));
tr.addEventListener("dragover",e=>e.preventDefault());
tr.addEventListener("drop",e=>{e.preventDefault();const from=e.dataTransfer.getData("text/plain");if(!from||from===g.id)return;const a=getGames(),fi=a.findIndex(x=>x.id===from),ti=a.findIndex(x=>x.id===g.id);if(fi<0||ti<0)return;const[m]=a.splice(fi,1);a.splice(ti,0,m);setGames(a);$("gSort").value="manual";renderGames()});
tb.appendChild(tr)});
normalizeAvatars(tb);$("gBulk").style.display=gSel.size?"":"none";$("gBulkTxt").textContent=gSel.size+" "+t('selected');$("gAll").checked=arr.length>0&&arr.every(g=>gSel.has(g.id))}
function openGame(id){const g=getGames().find(x=>x.id===id);if(!g)return;$("dTitle").textContent=g.opp;
const p=newPos(),sans=[];for(const s of g.moves){const m=parseSAN(p,s);if(!m)break;sans.push(toSAN(p,m));doMove(p,m)}
let mv="";for(let i=0;i<sans.length;i+=2)mv+='<div class="mrow"><span class="no">'+(i/2+1)+'.</span><span class="mv">'+esc(sans[i])+'</span><span class="mv">'+esc(sans[i+1]||"")+"</span></div>";
$("dBody").innerHTML='<div class="kv"><div class="kpi"><div class="k">'+esc(t('result'))+'</div><div class="v" style="font-size:14px;color:'+(g.res==="win"?"var(--ok)":g.res==="loss"?"var(--bad)":"var(--warn)")+'">'+esc(g.res==="win"?t('wins'):g.res==="loss"?t('losses'):t('draws'))+'</div></div><div class="kpi" style="--kc:var(--a2)"><div class="k">'+esc(t('accuracy'))+'</div><div class="v">'+(g.acc!=null?g.acc.toFixed(1)+"%":"—")+"</div></div></div>"+
'<div class="hint">'+esc(g.why||"")+" · "+esc(g.opening||"")+" · "+new Date(g.date).toLocaleString(S.lang)+'</div><div class="crow"><div class="clab"><span>'+esc(t('note'))+'</span></div><textarea id="dNote" style="min-height:66px">'+esc(g.note||"")+'</textarea><button type="button" class="btn sm" data-act="gNote" data-id="'+g.id+'">'+esc(t('saveNote'))+'</button></div><div class="panel"><div class="ph"><h3>'+esc(t('moves'))+'</h3></div><div class="moves" style="max-height:240px">'+mv+'</div></div><div class="ess"><button type="button" class="btn pri" data-act="gload" data-id="'+g.id+'">'+esc(t('toBoard'))+'</button><button type="button" class="btn" data-act="gan" data-id="'+g.id+'">'+esc(t('analyzeThis'))+'</button></div><div class="ess"><button type="button" class="btn" data-act="gpgn" data-id="'+g.id+'">PGN</button><button type="button" class="btn dg" data-act="gdel1" data-id="'+g.id+'"><svg class="ico"><use href="#i-trash"/></svg></button></div>';
$("drawer").classList.add("on");$("scrim").classList.add("on");normalizeAvatars($("dBody"))}
function delGames(ids){const all=getGames(),rm=all.filter(g=>ids.includes(g.id));setGames(all.filter(g=>!ids.includes(g.id)));gSel.clear();renderGames();renderProfile();closeDrawer();
toast(t('deleted')+": "+rm.length,"warn",()=>{setGames(getGames().concat(rm));renderGames();renderProfile()})}
let ldSortBy="blitz",ldQuery="";
function leadersFallback(){if($("s-leaders"))return;
const sec=document.createElement("section");sec.className="screen";sec.id="s-leaders";
sec.innerHTML='<div class="wrapwide stg"><div class="panel"><div class="ph"><svg class="ico" style="color:var(--a1)"><use href="#i-crown"/></svg><h2>'+esc(t('leadT'))+'</h2></div><div class="pb"></div></div></div>';
const mn=document.querySelector("main");if(mn)mn.appendChild(sec);
if(!NAV.some(v=>v[0]==="leaders")){NAV.splice(Math.max(0,NAV.length-1),0,["leaders","lead","i-crown"]);renderTabs()}}
function mountLeadersPanel(){const sec=$("s-leaders");if(!sec)return null;
let w=$("voLdWrap");if(w)return w;
const host=sec.querySelector(".pb")||sec;
w=document.createElement("div");w.id="voLdWrap";w.style.marginTop="13px";
w.innerHTML='<div class="panel"><div class="ph"><svg class="ico" style="color:var(--a2)"><use href="#i-chart"/></svg><h3 id="voLdTitle"></h3><span class="grow"></span><span class="n" id="voLdCount">0</span><button type="button" class="btn sm" data-act="ldRefresh"><svg class="ico"><use href="#i-refresh"/></svg></button></div>'+
'<div class="pb"><div class="srch" style="margin-bottom:9px"><input type="search" id="voLdSearch"><select id="voLdSort">'+
'<option value="bullet"></option><option value="blitz"></option><option value="rapid"></option><option value="classical"></option><option value="name"></option></select></div>'+
'<div class="tblwrap" style="max-height:520px"><table class="tbl"><thead><tr><th style="width:38px">№</th><th id="voThName"></th><th id="voThBu"></th><th id="voThBl"></th><th id="voThRa"></th><th id="voThCl"></th><th id="voThG"></th></tr></thead><tbody id="voLdRows"></tbody></table></div>'+
'<div class="empty" id="voLdEmpty" style="display:none"><div class="big">♟</div><span id="voLdEmptyT"></span></div></div></div>';
host.appendChild(w);
const s=w.querySelector("#voLdSearch"),sel=w.querySelector("#voLdSort");
s.oninput=()=>{ldQuery=s.value||"";renderLeaders()};
sel.onchange=()=>{ldSortBy=sel.value;renderLeaders()};
sel.value=ldSortBy;
return w}
function renderLeaders(){const sec=$("s-leaders");if(!sec)return;const w=mountLeadersPanel();if(!w)return;
const m=me();
w.querySelector("#voLdTitle").textContent=t('ldAll');
w.querySelector("#voThName").textContent=t('name');
w.querySelector("#voThBu").textContent=t('bullet');w.querySelector("#voThBl").textContent=t('blitz');
w.querySelector("#voThRa").textContent=t('rapid');w.querySelector("#voThCl").textContent=t('classical');
w.querySelector("#voThG").textContent=t('gamesN');
w.querySelector("#voLdEmptyT").textContent=t('ldEmpty');
const s=w.querySelector("#voLdSearch");if(s){s.placeholder=t('search');if(s.value!==ldQuery)s.value=ldQuery}
const sel=w.querySelector("#voLdSort");
if(sel){const o=sel.options;o[0].textContent=t('bullet');o[1].textContent=t('blitz');o[2].textContent=t('rapid');o[3].textContent=t('classical');o[4].textContent=t('ldByName');sel.value=ldSortBy}
let rows=allPlayers().map(p=>{const r={name:p.name,ava:p.ava,img:p.img,id:p.id,srv:p.srv,games:p.games||0,
me:!!(m&&String(p.name).toLowerCase()===String(m.name).toLowerCase())};
CATS.forEach(c=>{r[c]=playerElo(p.name,c)});
r.fix=CATS.some(c=>eloSource(p.name,c)==="fix");return r});
const q=ldQuery.toLowerCase();if(q)rows=rows.filter(r=>r.name.toLowerCase().includes(q));
if(ldSortBy==="name")rows.sort((a,b)=>a.name.localeCompare(b.name));
else rows.sort((a,b)=>b[ldSortBy]-a[ldSortBy]||a.name.localeCompare(b.name));
w.querySelector("#voLdCount").textContent=rows.length;
w.querySelector("#voLdEmpty").style.display=rows.length?"none":"";
const tb=w.querySelector("#voLdRows");
tb.innerHTML=rows.map((r,i)=>'<tr'+(r.me?' class="sel"':'')+'><td class="num">'+(i+1)+'</td>'+
'<td><span class="ava mini">'+avaHTML(r)+'</span><b>'+esc(r.name)+'</b>'+(r.me?' <span class="pill">'+esc(t('you'))+'</span>':'')+(r.fix?' <span class="pill d">'+esc(t('ldFix'))+'</span>':'')+'</td>'+
CATS.map(c=>'<td class="num'+(c===ldSortBy?' hot':'')+'">'+r[c]+'</td>').join("")+
'<td class="num">'+r.games+'</td></tr>').join("");
normalizeAvatars(tb)}
window.renderLeaders=renderLeaders;
const ENG={player:"",cat:"blitz"};
function renderEngine(){if(!isOwner())return;const sel=$("engPlayer");if(!sel)return;
const players=allPlayers();if(!ENG.player||!players.some(p=>p.name===ENG.player))ENG.player=players[0]?players[0].name:"";
sel.innerHTML=players.map(p=>'<option value="'+esc(p.name)+'"'+(p.name===ENG.player?" selected":"")+">"+esc(p.name)+(p.srv?" · "+t('ldSrv'):"")+"</option>").join("");
$("segEngCat").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v===ENG.cat));
const cur=ENG.player?playerElo(ENG.player,ENG.cat):300;const r=$("rEngElo");r.value=cur;r.style.setProperty("--p",((cur-100)/3400*100)+"%");$("lblEngElo").textContent=cur;
$("ownBadge").textContent=t('owner')+" · "+(me()?me().name:"");
$("engCount").textContent=players.length;
const tb=$("engRows");tb.innerHTML="";
players.forEach(p=>{const tr=document.createElement("tr");if(p.name===ENG.player)tr.className="sel";
tr.innerHTML='<td><span class="ava mini">'+avaHTML(p)+"</span>"+esc(p.name)+(p.srv?' <span class="pill srv">'+esc(t('ldSrv'))+'</span>':'')+"</td>"+
CATS.map(c=>{const src=eloSource(p.name,c);return '<td class="num'+(c===ENG.cat?' hot':'')+'" style="'+(src==="fix"?"color:var(--warn)":"")+'">'+playerElo(p.name,c)+"</td>"}).join("")+
'<td><button type="button" class="btn sm" data-act="engPick" data-v="'+esc(p.name)+'">'+esc(t('engPick'))+"</button></td>";
tb.appendChild(tr)});
normalizeAvatars(tb)}
let curOpen=null,oStep=0,oAuto=null,oFlip=false;
function renderOpenings(){const q=($("oSearch").value||"").toLowerCase(),side=$("oSide").value,list=$("oList");list.innerHTML="";$("bookCount").textContent=OPENINGS.length;
const arr=OPENINGS.filter(o=>(side==="all"||o.side===side)&&(opName(o).toLowerCase().includes(q)||o.eco.toLowerCase().includes(q)));
if(!arr.length){list.innerHTML='<div class="empty"><div class="big">📖</div>—</div>';return}
arr.forEach(o=>{const b=document.createElement("button");b.type="button";b.className="oitem"+(curOpen&&curOpen.id===o.id?" on":"");
b.innerHTML='<span class="eco">'+o.eco+'</span><b>'+esc(opName(o))+"</b><span>"+o.moves.join(" ")+"</span>";
b.onclick=()=>{curOpen=o;oStep=0;oFlip=(o.side==="black");renderOpenings();renderOpening()};list.appendChild(b)})}
function renderOpening(){if(!curOpen){$("oboard").innerHTML="";$("oMoves").innerHTML="";return}
$("oTitle").textContent=opName(curOpen);$("oEco").textContent=curOpen.eco;const p=newPos();let last=null;
for(let i=0;i<oStep;i++){const m=parseSAN(p,curOpen.moves[i]);if(m){doMove(p,m);last=m}}
const ex=opEx(curOpen);$("oDesc").textContent=oStep>0&&ex[oStep-1]?ex[oStep-1]:opDesc(curOpen);$("oStep").textContent=oStep+"/"+curOpen.moves.length;
$("oMoves").innerHTML=curOpen.moves.map((s,i)=>'<button type="button" data-act="ostep" data-v="'+(i+1)+'" class="'+(oStep===i+1?"on":"")+'">'+(i%2===0?(Math.floor(i/2)+1)+".":"")+esc(s)+"</button>").join("");
const el=$("oboard");el.innerHTML="";
for(let v=0;v<64;v++){const i=oFlip?63-v:v,r=Math.floor(i/8),c=i%8;const d=document.createElement("div");d.className="cell "+((r+c)%2===0?"l":"d");
if(last&&(i===last.from||i===last.to))d.classList.add("last");
if(T.coords){if(c===0){const s=document.createElement("div");s.className="co r";s.textContent=8-r;d.appendChild(s)}if(r===7){const s=document.createElement("div");s.className="co f";s.textContent="abcdefgh"[c];d.appendChild(s)}}
if(p.b[i])d.appendChild(pieceNode(p.b[i]));el.appendChild(d)}}
function oNav(d){if(!curOpen)return;oStep=d==="first"?0:d==="last"?curOpen.moves.length:clamp(oStep+(d==="next"?1:-1),0,curOpen.moves.length);renderOpening();sfx("ui")}
function renderPult(){$("themeCount").textContent=THEMES.length;$("boardCount").textContent=BOARDS.length;$("pieceCount").textContent=PSETS.length;
$("stThemes").innerHTML=THEMES.map(x=>'<button type="button" data-act="theme" data-v="'+x.id+'" class="'+(T.theme===x.id?'on':'')+'" title="'+esc(x.n)+'"><span class="tt"><i style="background:'+x.bg+'"></i><i style="background:'+x.acc+'"></i><i style="background:'+x.sqD+'"></i></span><span class="nm">'+esc(x.n)+'</span></button>').join('');
$("stAccents").innerHTML=ACCENTS.map(c=>'<button type="button" data-act="acc" data-v="'+c+'" class="'+(T.acc.toLowerCase()===c.toLowerCase()?'on':'')+'" style="background:'+c+'"></button>').join('');
$("stBgs").innerHTML=BGS.map(c=>'<button type="button" data-act="bg" data-v="'+c+'" class="'+(T.bg.toLowerCase()===c.toLowerCase()?'on':'')+'" style="background:'+c+';border-radius:6px"></button>').join('');
$("stBoards").innerHTML=BOARDS.map(b=>'<button type="button" data-act="board" data-v="'+b.id+'" class="'+(T.board===b.id?'on':'')+'" title="'+esc(b.n)+'"><i style="background:'+b.l+'"></i><i style="background:'+b.d+'"></i></button>').join('');
$("stPieces").innerHTML=PSETS.map(s=>{const wrap=document.createElement('div');const btn=document.createElement('button');btn.type="button";btn.dataset.act='piece';btn.dataset.v=s.id;if(T.piece===s.id)btn.className='on';
const row=document.createElement('div');row.className='row';[6,5,2].forEach(code=>row.appendChild(pieceNode(code,"",s.id)));btn.appendChild(row);const nm=document.createElement('div');nm.className='nm';nm.textContent=s.n;btn.appendChild(nm);wrap.appendChild(btn);return wrap.innerHTML}).join('');
$("stAcc").value=T.acc;$("stBg").value=T.bg;$("stSurf").value=T.surf;$("stText").value=T.text;$("stSqL").value=T.sqL;$("stSqD").value=T.sqD;$("stPcW").value=T.pcW;$("stPcB").value=T.pcB;$("stPcO").value=T.pcO;
$("stAccVal").textContent=T.acc.toUpperCase();$("stBgVal").textContent=T.bg.toUpperCase();$("surfRow").style.display=T.autoSurf?'none':'';$("textRow").style.display=T.autoText?'none':'';
$("selLang").value=S.lang;renderPreview()}
function renderPreview(){const el=$("pvBoard");if(!el)return;el.innerHTML="";const p=newPos();
for(let i=0;i<64;i++){const r=Math.floor(i/8),c=i%8;const d=document.createElement("div");d.className="cell "+((r+c)%2===0?"l":"d");
if(T.coords){if(c===0){const s=document.createElement("div");s.className="co r";s.textContent=8-r;d.appendChild(s)}if(r===7){const s=document.createElement("div");s.className="co f";s.textContent="abcdefgh"[c];d.appendChild(s)}}
if(p.b[i])d.appendChild(pieceNode(p.b[i]));el.appendChild(d)}
const th=THEMES.find(x=>x.id===T.theme);$("pvName").textContent=th?th.n:"custom";$("pvBg").textContent=T.bg.toUpperCase();$("pvAcc").textContent=T.acc.toUpperCase();
const dark=lum(T.bg)<.42,text=T.autoText?(dark?mix('#ffffff',T.acc,.08):mix('#000000',T.acc,.1)):T.text;const cr=ratio(text,T.bg),cel=$("pvContrast");cel.textContent=cr.toFixed(1)+":1";cel.style.color=cr>=4.5?'var(--ok)':cr>=3?'var(--warn)':'var(--bad)';
const ps=PSETS.find(x=>x.id===T.piece);$("pvPieces").textContent=ps?ps.n:"—"}
function winHalf(){if(S.win==='any')return null;const v=parseInt(S.win,10);return isFinite(v)&&v>0?v:50}
function winLabel(){const h=winHalf();return h==null?t('wAny'):('±'+h)}
function renderWinInfo(){const w=$("winNow");if(w)w.textContent=winLabel();const c=$("winChip");if(c)c.textContent=winLabel();
const b=$("btnFind");if(b)b.textContent=t('findGame')+" · "+winLabel();const cn=$("catNow");if(cn)cn.textContent=t(S.cat);
const rn=$("ratedNow");if(rn)rn.textContent=S.rated?t('rated'):t('unrated')}
function applyTexts(){document.documentElement.lang=S.lang;$("brandSub").textContent=t('free');$("heroTag").textContent=t('tagline');$("heroFree").textContent=t('free');
$("heroThemes").textContent=THEMES.length+" "+t('themesN');$("heroBoards").textContent=BOARDS.length+" "+t('boardsN');$("heroPieces").textContent=PSETS.length+" "+t('piecesN');
$("ngTitle").textContent=t('newGame');$("lbMode").textContent=t('mode');const mb=$("segMode").children;mb[0].textContent=t('vsBot');mb[1].textContent=t('selfPlay');mb[2].textContent=t('watch');
$("lbColor").textContent=t('color');const sb=$("segSide").children;sb[0].textContent="⚪ "+t('white');sb[1].textContent="⚫ "+t('black');sb[2].textContent="🎲 "+t('rnd');
$("lbTime").textContent=t('time');$("btnStartT").textContent=t('start');$("newNote").innerHTML=esc(COARSE?t('touchHint'):t('mouseHint'))+"<br>"+esc(t('pauseHint'));
$("pvT").textContent=t('paused');$("pvS").textContent=t('pausedLong');$("pvB").textContent=t('resume');$("movesT").textContent=t('moves');
$("playHint").textContent=COARSE?t('touchHint'):t('mouseHint');$("pmCancelT").textContent=t('cancel');
$("pvHead").textContent=t('preview');$("pvNote").textContent=t('previewNote');$("kBg").textContent=t('bg');$("kAcc").textContent=t('accent');$("kCon").textContent=t('contrast');$("kPcs").textContent=t('pieces');
$("hAppearance").textContent=t('appearance');$("lbAccent").textContent=t('accent');$("lbBg").textContent=t('bg');$("lbAutoSurf").textContent=t('autoSurf');$("lbPanel").textContent=t('panelC');$("lbAutoText").textContent=t('autoText');$("lbText").textContent=t('textC');
$("hBoard").textContent=t('board');$("lbLight").textContent=t('lightSq');$("lbDark").textContent=t('darkSq');$("lbBoardSize").textContent=t('boardSize');$("lbCoords").textContent=t('coords');$("lbEvalBar").textContent=t('evalBar');
$("hPieces").textContent=t('pieces');$("lbWhiteP").textContent=t('whiteP');$("lbBlackP").textContent=t('blackP');$("lbOutline").textContent=t('outline');$("lbPScale").textContent=t('pScale');
$("hIface").textContent=t('iface');$("lbLang").textContent=t('lang');$("lbFont").textContent=t('fontS');$("lbRadius").textContent=t('radius');$("lbGlow").textContent=t('glow');$("lbGrain").textContent=t('grain');$("lbAnim").textContent=t('anim');$("lbVol").textContent=t('vol');
$("lbDepth").textContent=t('depth');$("lbThink").textContent=t('think');$("lbTrade").textContent=t('trade');$("btnBookReload").textContent=t('bookReload');
$("lbPre").textContent=t('premove');$("lbMotion").textContent="✨ "+t('anim');$("lbSound").textContent="🔊 "+t('vol');$("lbFx").textContent="✨ "+t('pScale');$("lbDrag").textContent=t('dragM');$("lbAutoQ").textContent=t('autoQ');$("lbBook").textContent=t('bookOn');$("lbTactics").textContent=t('tactics');
$("dragNote").textContent=COARSE?t('dragTouch'):t('dragMouse');$("dragNote").className="note"+(COARSE?" warn":"");$("togDrag").classList.toggle("off",COARSE);
$("hOpen").textContent=t('openingsT');$("oSearch").placeholder=t('search');const os=$("oSide").options;os[0].textContent=t('vAll');os[1].textContent=t('asWhite');os[2].textContent=t('asBlack');$("btnPlayHere").textContent=t('playHere');
$("hAn").textContent=t('analyzeT');$("anHint").textContent=t('pastePgn');$("btnAnPgn").textContent=t('anPgn');$("btnAnCur").textContent=t('anCur');$("hGraph").textContent=t('graph');$("hAnMoves").textContent=t('moves');$("hAnBoard").textContent=t('anBoard');$("anBoardHint").textContent=t('anBoardHint');
$("thW").textContent=t('white');$("thB").textContent=t('black');$("thEw").textContent=t('evalT');$("thEb").textContent=t('evalT');$("thLoss").textContent=t('loss');$("anState").textContent=t('ready');
$("hGames").textContent=t('library');$("gSearch").placeholder=t('search');const gr=$("gRes").options;gr[0].textContent=t('allRes');gr[1].textContent=t('wins');gr[2].textContent=t('losses');gr[3].textContent=t('draws');
const gs=$("gSort").options;gs[0].textContent=t('newest');gs[1].textContent=t('oldest');gs[2].textContent=t('byAcc');gs[3].textContent=t('byLen');gs[4].textContent=t('manual');$("btnSaveFilter").textContent=t('saveFilter');$("btnClearSel").textContent=t('cancel');
$("thDate").textContent=t('date');$("thOpp").textContent=t('opponent');$("thRes").textContent=t('result');$("thMoves").textContent=t('moves');$("thAcc").textContent=t('accuracy');$("thOpen").textContent=t('opening');$("gEmptyT").textContent=t('emptyG');
$("hEngine").textContent=t('engineT');$("lbEngPlayer").textContent=t('engPlayer');$("lbEngCat").textContent=t('engCat');$("lbEngElo").textContent=t('engElo');
$("btnEngApply").textContent=t('engApply');$("btnEngReset").textContent=t('engReset');$("btnEngMax").textContent=t('engMax');$("hEngTable").textContent=t('engTable');$("thEngName").textContent=t('engName');
$("thEngBu").textContent=t('bullet');$("thEngBl").textContent=t('blitz');$("thEngRa").textContent=t('rapid');$("thEngCl").textContent=t('classical');
const ec=$("segEngCat").children;ec[0].textContent=t('bullet');ec[1].textContent=t('blitz');ec[2].textContent=t('rapid');ec[3].textContent=t('classical');
$("hProf").textContent=t('profile');$("hProf2").textContent=t('profile');$("lbName").textContent=t('name');$("lbAvatar").textContent=t('avatar');$("btnUpload").textContent=t('upload');$("btnRemoveImg").textContent=t('removeImg');$("imgHint").textContent=t('imgHint');
$("lbCountry").textContent=t('country');$("lbBio").textContent=t('bio');$("btnCreate").textContent=t('createP');$("hProfilesHere").textContent=t('profilesHere');$("btnSwitch").textContent=t('signOut');$("hAch").textContent=t('achv');$("hRecent").textContent=t('recent');
$("regName").placeholder="Knight_88";$("regBio").placeholder=t('bio');$("hOnline").textContent=t('onlineT');$("lbWindow").textContent=t('windowR');
const wb=$("segWin").children;wb[0].textContent="±50";wb[1].textContent="±100";wb[2].textContent=t('wAny');$("lbCat").textContent=t('category');
const cb=$("segCat").children;cb[0].textContent=t('bullet');cb[1].textContent=t('blitz');cb[2].textContent=t('rapid');cb[3].textContent=t('classical');$("lbRated").textContent=t('rated');
const rb=$("segRated").children;rb[0].textContent=t('rated');rb[1].textContent=t('unrated');
$("discT").textContent=t('discT');$("discList").innerHTML=[t('disc1'),t('disc2'),t('disc3'),t('disc4')].map((x,i)=>'<li><b>'+(i+1)+'.</b><span>'+esc(x)+'</span></li>').join("");$("discHint").textContent=t('discHint');
$("chipBot").textContent="Vorty 1000";renderTabs();renderWinInfo();renderBookChip()}
const NAV=[["home","home","i-home"],["play","play","i-play"],["pult","pult","i-cog"],["open","open","i-book"],["analyze","analyze","i-chart"],["games","games","i-lib"],["profile","profile","i-user"],["online","online","i-globe"]];
let curScreen="home";
function renderTabs(){const own=isOwner();
$("tabs").innerHTML=NAV.map(v=>'<button type="button" class="tab'+(curScreen===v[0]?" on":"")+'" data-act="go" data-v="'+v[0]+'"><svg class="ico"><use href="#'+v[2]+'"/></svg><span>'+esc(t(v[1]))+"</span></button>").join("")+
(own?'<button type="button" class="tab owner'+(curScreen==="engine"?" on":"")+'" data-act="go" data-v="engine"><svg class="ico"><use href="#i-key"/></svg><span>'+esc(t('engine'))+"</span></button>"
:'<button type="button" class="tab locked" data-act="locked"><svg class="ico"><use href="#i-lock"/></svg><span>'+esc(t('engine'))+"</span></button>")}
window.voRenderTabs=renderTabs;
function go(v){if(v==="engine"&&!isOwner()){toast(t('locked'),"warn");return}
const wasPlay=curScreen==='play';curScreen=v;document.querySelectorAll(".screen").forEach(s=>s.classList.remove("on"));const el=$("s-"+v);if(el)el.classList.add("on");renderTabs();
if(v==='play')pauseNav=false;else if(wasPlay&&!isNetMode())pauseNav=true;
window.scrollTo({top:0,behavior:T.motion?"smooth":"auto"});syncPause();
if(v==="games")renderGames();if(v==="profile")renderProfile();
if(v==="leaders"){renderLeaders();if(!$("voLdWrap"))setTimeout(()=>{if(curScreen==="leaders")renderLeaders()},700)}
if(v==="engine")renderEngine();
if(v==="open"){renderOpenings();renderOpening()}if(v==="analyze")renderAnBoard();if(v==="online"){renderWinInfo();pushMatchState()}if(v==="home")renderHome();if(v==="pult")renderPult();
fitBoard();if(v==="play")renderBoard();normalizeAvatars(el||document);sfx("ui")}
function showPlayMenu(){const box=$("mbox");box.innerHTML="<h3>"+esc(t('playMenu'))+"</h3><p>"+esc(t('playMenuS'))+'</p><div class="ess" style="flex-direction:column;gap:8px"><button type="button" class="btn pri w" id="pmBot" style="padding:13px">🤖 '+esc(t('playBot'))+'</button><button type="button" class="btn w" id="pmNet" style="padding:13px">🌐 '+esc(t('playNet'))+'</button><button type="button" class="btn w" id="pmX">'+esc(t('cancel'))+'</button></div>';
$("modal").classList.add("on");box.querySelector("#pmBot").onclick=()=>{$("modal").classList.remove("on");go("new")};box.querySelector("#pmNet").onclick=()=>{$("modal").classList.remove("on");go("online")};box.querySelector("#pmX").onclick=()=>$("modal").classList.remove("on")}
function renderHome(){const live=(()=>{try{return JSON.parse(localStorage.getItem("vo.live")||"null")}catch(e){return null}})();
const cards=[{v:"play",i:"i-play",c:"var(--a1)",b:t('playMenu'),s:t('playMenuS'),big:true},{v:"pult",i:"i-cog",c:"var(--a2)",b:t('cPult'),s:t('cPultS')},{v:"open",i:"i-book",c:"var(--ok)",b:t('cOpen'),s:t('cOpenS')},{v:"analyze",i:"i-chart",c:"var(--a3)",b:t('cAn'),s:t('cAnS')},{v:"leaders",i:"i-crown",c:"var(--warn)",b:t('cLead'),s:t('cLeadS')},{v:"profile",i:"i-user",c:"var(--info)",b:t('cProf'),s:t('cProfS')},{v:"games",i:"i-lib",c:"var(--decent)",b:t('cGames'),s:t('cGamesS')}];
if(isOwner())cards.push({v:"engine",i:"i-key",c:"var(--a3)",b:t('cEng'),s:t('cEngS')});
let html=cards.map(c=>'<button type="button" class="card'+(c.big?" big":"")+'" style="--cc:'+c.c+'" data-act="'+(c.v==="play"?"playMenu":"go")+'" data-v="'+c.v+'"><span class="ci"><svg class="ico"><use href="#'+c.i+'"/></svg></span><span><b>'+esc(c.b)+"</b><span>"+esc(c.s)+"</span></span></button>").join("");
const resumable=(started&&HIST.length&&!over&&!isNetMode())||(live&&live.ucis&&live.ucis.length);
if(resumable){const paused=isPaused()&&started&&HIST.length&&!over;html+='<button type="button" class="card" style="--cc:var(--warn)" data-act="continue"><span class="ci"><svg class="ico"><use href="#i-'+(paused?'play':'refresh')+'"/></svg></span><span><b>'+esc(t('continueG'))+'</b><span>'+HIST.length+" · "+esc(paused?t('pausedS'):t('runningS'))+'</span></span></button>'}
$("homeCards").innerHTML=html}
function refreshAll(){applyTheme();applyTexts();renderPult();renderBoard();renderOpening();renderProfile();renderHome();renderGames();renderLeaders();renderLegend();renderAnBoard();fitBoard();normalizeAvatars(document)}
function setTheme(id){const th=THEMES.find(x=>x.id===id);if(!th)return;T.theme=th.id;T.bg=th.bg;T.acc=th.acc;T.sqL=th.sqL;T.sqD=th.sqD;T.pcW=th.pw;T.pcB=th.pb;T.pcO=th.po;T.autoSurf=1;T.autoText=1;const bi=BOARDS.findIndex(b=>b.l===th.sqL&&b.d===th.sqD);T.board=bi>=0?BOARDS[bi].id:'custom';saveT();refreshAll()}
function randomTheme(){const th=THEMES[Math.floor(Math.random()*THEMES.length)],b=BOARDS[Math.floor(Math.random()*BOARDS.length)];T.theme=th.id;T.bg=th.bg;T.acc=ACCENTS[Math.floor(Math.random()*ACCENTS.length)];T.sqL=b.l;T.sqD=b.d;T.board=b.id;T.autoSurf=1;T.autoText=1;T.pcW=lum(b.l)>.5?'#fffaf0':'#f0f0f0';T.pcB=mix(th.acc,'#000000',.72);T.pcO=mix(T.pcB,'#ffffff',.35);saveT();refreshAll();toast(t('random')+" ✓","ok");sfx("book")}
function bindRange(id,get,set,fmt,after){const el=$(id);if(!el)return;el.value=get();const upd=()=>{const v=+el.value;set(v);el.style.setProperty("--p",((v-el.min)/(el.max-el.min)*100)+"%");const l=$("lbl"+id.slice(1));if(l)l.textContent=fmt?fmt(v):v;saveT();if(after)after(v)};el.oninput=upd;upd()}
function closeDrawer(){$("drawer").classList.remove("on");$("scrim").classList.remove("on")}
function showDisclaimer(){let seen=false;try{seen=localStorage.getItem('vo.disc')==='1'}catch(e){}if(seen)return;const el=$("disclaimer");el.classList.add("on");let done=false;
const close=()=>{if(done)return;done=true;el.style.transition="opacity .4s";el.style.opacity="0";setTimeout(()=>{el.classList.remove("on");el.style.opacity="";el.style.transition=""},420);try{localStorage.setItem('vo.disc','1')}catch(e){}};el.onclick=close;setTimeout(close,2500)}
function initUI(){$("selLang").innerHTML=Object.keys(LANGS).map(k=>'<option value="'+k+'">'+LANGS[k]+"</option>").join("");
bindRange("rSize",()=>T.size,v=>T.size=v,null,()=>{fitBoard();renderPreview()});
bindRange("rPsc",()=>T.psc,v=>T.psc=v,v=>v+"%",()=>{applyTheme();renderPreview();renderBoard()});
bindRange("rFs",()=>T.fs,v=>T.fs=v,v=>v+"%",()=>applyTheme());
bindRange("rRad",()=>T.rad,v=>T.rad=v,null,()=>applyTheme());
bindRange("rGlow",()=>T.glow,v=>T.glow=v,v=>v+"%",()=>applyTheme());
bindRange("rGrain",()=>T.grain,v=>T.grain=v,v=>v+"%",()=>applyTheme());
bindRange("rAnim",()=>T.anim,v=>T.anim=v,v=>v+"%");
bindRange("rVol",()=>T.vol,v=>T.vol=v,v=>v+"%");
bindRange("rDepth",()=>T.depth,v=>T.depth=v);
bindRange("rThink",()=>T.think,v=>T.think=v);
bindRange("rTrade",()=>T.trade,v=>T.trade=v,null,()=>{lastEval=C.evalWhite(P,T.trade);renderEval()});
const re=$("rEngElo");re.oninput=()=>{const v=+re.value;re.style.setProperty("--p",((v-100)/3400*100)+"%");$("lblEngElo").textContent=v};
$("engPlayer").onchange=e=>{ENG.player=e.target.value;renderEngine()};
const colorBind=(id,key)=>{const el=$(id);if(!el)return;el.value=T[key];el.oninput=()=>{T[key]=el.value;if(key==='acc'||key==='bg')T.theme='custom';if(key==='sqL'||key==='sqD')T.board='custom';saveT();applyTheme();renderPult();renderBoard();renderOpening()}};
colorBind("stAcc","acc");colorBind("stBg","bg");colorBind("stSurf","surf");colorBind("stText","text");colorBind("stSqL","sqL");colorBind("stSqD","sqD");colorBind("stPcW","pcW");colorBind("stPcB","pcB");colorBind("stPcO","pcO");
$("selLang").onchange=e=>{S.lang=e.target.value;saveS();refreshAll();renderOpenings()};
["oSearch","oSide"].forEach(id=>$(id).oninput=renderOpenings);$("oSide").onchange=renderOpenings;
["gSearch","gRes","gSort"].forEach(id=>$(id).oninput=renderGames);
$("gAll").onchange=e=>{const a=filteredGames();if(e.target.checked)a.forEach(g=>gSel.add(g.id));else gSel.clear();renderGames()};
$("avaFile").onchange=e=>{const f=e.target.files[0];if(f)handleAvaFile(f);e.target.value=""};
initPointer();
document.addEventListener("pointerdown",()=>ac(),{once:true});
document.addEventListener("visibilitychange",()=>{if(document.hidden){hideResign();if(curScreen==='play'&&!isNetMode()){pauseNav=true;syncPause()}}else if(curScreen==='play'){pauseNav=false;syncPause()}});
window.addEventListener("pagehide",hideResign);
$("btnSound").onclick=()=>{T.sound=T.sound?0:1;saveT();$("btnSound").innerHTML='<svg class="ico"><use href="#i-'+(T.sound?'snd':'mute')+'"/></svg>';$("btnSound").classList.toggle("live",!!T.sound);document.querySelectorAll('[data-act="th"][data-k="sound"]').forEach(b=>b.classList.toggle("on",!!T.sound));if(T.sound){ac();sfx("capture")}};
$("modal").onclick=e=>{if(e.target===$("modal")&&!pendingPromo)$("modal").classList.remove("on")};
document.addEventListener("keydown",e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const k=e.key.toLowerCase();
if(k==="m"){$("btnSound").click();return}
if(k==="escape"){if(premove){clearPremove();return}closeDrawer();$("modal").classList.remove("on");if(DR)dragEnd(false);return}
if(curScreen==='analyze'){if(k==="arrowleft"){anNav("prev");e.preventDefault();return}if(k==="arrowright"){anNav("next");e.preventDefault();return}if(k==="home"){anNav("first");e.preventDefault();return}if(k==="end"){anNav("last");e.preventDefault();return}}
if(curScreen!=='play')return;
if(k==="p"&&!isNetMode()){pauseUser=!pauseUser;syncPause();sfx(pauseUser?'pause':'resume');return}
if(isPaused())return;
if(k==="arrowleft")nav("prev");else if(k==="arrowright")nav("next");else if(k==="home")nav("first");else if(k==="end")nav("last");
else if(k==="f"){flipped=!flipped;renderBoard()}else if(k==="h")hint();else if(k==="u"||k==="z")undoUI()});
let rt=null;window.addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{fitBoard();if(curScreen==="play")renderBoard();renderOpening();renderPreview()},120)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act,v=b.dataset.v,id=b.dataset.id,k=b.dataset.k;
if(a==="go")go(v);
else if(a==="playMenu")showPlayMenu();
else if(a==="locked")toast(t('locked'),"warn");
else if(a==="pmCancel")clearPremove();
else if(a==="ldRefresh"){rosterFetch().then(()=>{renderLeaders();if(curScreen==="engine")renderEngine()});sfx("ui")}
else if(a==="engRefresh"){rosterFetch().then(()=>{renderEngine();renderLeaders()});sfx("ui")}
else if(a==="bookReload"){loadBook().then(s=>toast((s.pos?t('bookReady'):t('bookMissing'))+": "+s.lines+" "+t('bookLines'),s.pos?"ok":"warn"))}
else if(a==="pause"){if(isNetMode()){toast(t('pauseHint'),"warn");return}pauseUser=!pauseUser;syncPause();sfx(pauseUser?'pause':'resume')}
else if(a==="resume"){pauseUser=false;pauseNav=false;syncPause();sfx("resume")}
else if(a==="theme")setTheme(v);
else if(a==="acc"){T.acc=v;T.theme='custom';saveT();refreshAll()}
else if(a==="bg"){T.bg=v;T.theme='custom';saveT();refreshAll()}
else if(a==="board"){const bd=BOARDS.find(x=>x.id===v);if(bd){T.board=bd.id;T.sqL=bd.l;T.sqD=bd.d;saveT();refreshAll()}}
else if(a==="piece"){T.piece=v;saveT();refreshAll()}
else if(a==="th"){if(k==='drag'&&COARSE){toast(t('dragTouch'),"warn");return}T[k]=T[k]?0:1;saveT();b.classList.toggle("on",!!T[k]);applyTheme();
if(k==='premove'&&!T.premove)clearPremove(true);
if(k==='coords'||k==='evalBar'){renderBoard();renderOpening();renderPreview();renderAnBoard()}
if(k==='sound'){$("btnSound").innerHTML='<svg class="ico"><use href="#i-'+(T.sound?'snd':'mute')+'"/></svg>';$("btnSound").classList.toggle("live",!!T.sound);if(T.sound)sfx("ui")}
if(k==='drag')document.body.dataset.drag=(T.drag&&!COARSE)?'1':'0';if(k==='motion')document.body.dataset.motion=T.motion?'1':'0';renderHome()}
else if(a==="mode"){S.mode=v;saveS();$("segMode").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.v===v));$("rowSide").style.display=v==="bot"?"":"none"}
else if(a==="side"){S.side=v;saveS();$("segSide").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.v===v))}
else if(a==="tc"){S.tc=+v;saveS();$("segTC").querySelectorAll("button").forEach(x=>x.classList.toggle("on",+x.dataset.v===v));pushMatchState()}
else if(a==="win"){S.win=String(v);saveS();$("segWin").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.v===S.win));renderWinInfo();pushMatchState()}
else if(a==="cat"){S.cat=v;saveS();$("segCat").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.v===v));renderProfile();renderWinInfo();pushMatchState()}
else if(a==="rated"){S.rated=+v;saveS();$("segRated").querySelectorAll("button").forEach(x=>x.classList.toggle("on",+x.dataset.v===S.rated));renderWinInfo();pushMatchState()}
else if(a==="findGame"){pushMatchState();mpCall("seek",{win:S.win,cat:S.cat,rated:S.rated,tc:S.tc,elo:myElo()})}
else if(a==="engCat"){ENG.cat=v;renderEngine()}
else if(a==="engPick"){ENG.player=v;renderEngine();sfx("ui")}
else if(a==="engApply"){if(!isOwner()){toast(t('locked'),"warn");return}if(!ENG.player)return;const val=+$("rEngElo").value;setPlayerElo(ENG.player,ENG.cat,val);toast(t('applied')+": "+ENG.player+" · "+t(ENG.cat)+" → "+clamp(Math.round(val),100,3500),"ok");sfx("book");renderEngine();renderLeaders();renderProfile();renderHome()}
else if(a==="engReset"){if(!isOwner()||!ENG.player)return;setPlayerElo(ENG.player,ENG.cat,300);toast(t('applied')+": "+ENG.player+" → 300","ok");renderEngine();renderLeaders();renderProfile()}
else if(a==="engMax"){if(!isOwner()||!ENG.player)return;setPlayerElo(ENG.player,ENG.cat,3500);toast(t('applied')+": "+ENG.player+" → 3500","ok");renderEngine();renderLeaders();renderProfile()}
else if(a==="engExport"){if(!isOwner())return;const out={};allPlayers().forEach(p=>{const o={};CATS.forEach(c=>{o[c]=playerElo(p.name,c)});out[p.name]=o});download("vochess-ratings.json",JSON.stringify(out,null,2),"application/json");toast(t('export')+" ✓","ok")}
else if(a==="start")startGame();
else if(a==="continue"){if(started&&HIST.length&&!over)go("play");else if(loadLive())go("play");else toast(t('noGame'),"warn")}
else if(a==="undo")undoUI();
else if(a==="hint")hint();
else if(a==="nav")nav(b.dataset.d);
else if(a==="anNav")anNav(b.dataset.d);
else if(a==="flip"){flipped=!flipped;renderBoard();sfx("ui")}
else if(a==="pgn")copyPGN();
else if(a==="drawOffer")offerDraw();
else if(a==="resign"){if(over||!started)return;if(HIST.length<2&&!isNetMode()){endDraw(t('agreedDraw'));return}resignSide(mySide(),t('resignedS'))}
else if(a==="randomTheme")randomTheme();
else if(a==="exportTheme"){download("vochess-theme.json",JSON.stringify(T,null,2),"application/json");toast(t('export')+" ✓","ok")}
else if(a==="shareTheme"){try{const enc=btoa(unescape(encodeURIComponent(JSON.stringify(T)))).replace(/\+/g,'-').replace(/\//g,'_');copy(location.origin+location.pathname+"#t="+enc)}catch(e){}}
else if(a==="importTheme"){const inp=document.createElement("input");inp.type="file";inp.accept="application/json,.json";inp.onchange=()=>{const f=inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{Object.assign(T,JSON.parse(rd.result));if(COARSE)T.drag=0;saveT();refreshAll();toast(t('import')+" ✓","ok")}catch(e){toast(t('imgBad'),"bad")}};rd.readAsText(f)};inp.click()}
else if(a==="resetTheme"){const old=Object.assign({},T);Object.assign(T,TDEF);if(COARSE)T.drag=0;saveT();refreshAll();toast(t('reset'),"warn",()=>{Object.assign(T,old);saveT();refreshAll()})}
else if(a==="anCur")analyzeCurrent();
else if(a==="anPgn")analyzePGN();
else if(a==="anExport"){if(!AN.rows.length){toast(t('noGame'),"warn");return}copy(pgnOf(AN.rows.map(r=>r.san),"*","White","Black"))}
else if(a==="onav")oNav(b.dataset.d);
else if(a==="ostep"){oStep=+v;renderOpening();sfx("ui")}
else if(a==="oflip"){oFlip=!oFlip;renderOpening();sfx("ui")}
else if(a==="oauto"){if(oAuto){clearInterval(oAuto);oAuto=null;b.textContent="▶";return}b.textContent="⏸";oAuto=setInterval(()=>{if(!curOpen||oStep>=curOpen.moves.length){clearInterval(oAuto);oAuto=null;b.textContent="▶";return}oNav("next")},700)}
else if(a==="oplay"){if(!curOpen)return;const p=newPos();for(let i=0;i<oStep;i++){const m=parseSAN(p,curOpen.moves[i]);if(m)doMove(p,m)}const bs=curOpen.side==="black";if(bs){S.mode="bot";S.side="w";saveS()}startGame(toFEN(p),bs)}
else if(a==="gview"){gView=v;renderGames()}
else if(a==="gsel"){if(gSel.has(id))gSel.delete(id);else gSel.add(id);renderGames()}
else if(a==="gClear"){gSel.clear();renderGames()}
else if(a==="gDel"){if(gSel.size)delGames([...gSel])}
else if(a==="gSaveView"){const n=prompt(t('saveFilter'),"");if(!n)return;gViews.push({id:"v"+Date.now(),name:n});try{localStorage.setItem("vo.views",JSON.stringify(gViews))}catch(e){}renderGames();toast(t('save')+" ✓","ok")}
else if(a==="gopen")openGame(id);
else if(a==="gdel1")delGames([id]);
else if(a==="gpgn"){const g=getGames().find(x=>x.id===id);if(g)copy(pgnOf(g.moves,"*","White","Black"))}
else if(a==="gNote"){const g=getGames().find(x=>x.id===id);if(!g)return;g.note=$("dNote").value;saveGameRec(g);renderGames();toast(t('save')+" ✓","ok")}
else if(a==="gload"){const g=getGames().find(x=>x.id===id);if(!g)return;closeDrawer();clearTimeout(botTimer);botBusy=false;over=null;epoch++;started=false;pauseUser=false;premove=null;NET.on=false;
P=newPos();HIST=[];cur=-1;REP=[C.key(P)];for(const s of g.moves){const m=parseSAN(P,s);if(!m)break;HIST.push({move:m,san:toSAN(P,m),uci:uci(m),badge:null});doMove(P,m);cur++;REP.push(C.key(P))}
refreshLegal();G.mode="self";S.mode="self";saveS();go("play");renderBoard()}
else if(a==="gan"){const g=getGames().find(x=>x.id===id);if(!g)return;closeDrawer();go("analyze");analyzeMoves(g.moves,"pgn")}
else if(a==="closeDrawer")closeDrawer();
else if(a==="avaPickFile")$("avaFile").click();
else if(a==="avaClear"){const m=me();if(m){updMe({img:null});renderProfile();renderBoard();renderLeaders()}else{regImg=null;renderProfile()}}
else if(a==="regAva"){regAva=v;regImg=null;renderProfile()}
else if(a==="regCreate"){const name=($("regName").value||"").trim();if(name.length<2){toast(t('nameShort'),"warn");return}
if(accounts().some(x=>x.name.toLowerCase()===name.toLowerCase())){toast(t('nameTaken'),"warn");return}
const acc={id:"a"+Date.now(),name,ava:regAva,img:regImg,country:$("regCountry").value,bio:($("regBio").value||"").trim(),created:Date.now(),ratings:{bullet:300,blitz:300,rapid:300,classical:300}};
const list=accounts();list.push(acc);setAccounts(list);setSession(acc.id);if(regImg)avaSave(acc.id,regImg);ensureSeed();
$("regName").value="";$("regBio").value="";regImg=null;renderProfile();renderGames();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),acc);toast(t('createP')+" ✓","ok");sfx("book")}
else if(a==="accLogin"){setSession(id);ensureSeed();renderProfile();renderGames();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),me());toast(t('signIn')+" ✓","ok")}
else if(a==="profSwitch"){setSession(null);ensureSeed();renderProfile();renderGames();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),null);if(curScreen==="engine")go("home")}
else if(a==="profEdit"){const m=me();if(!m)return;const box=$("mbox");
box.innerHTML="<h3>"+esc(t('editP'))+'</h3><div class="crow"><div class="clab"><span>'+esc(t('name'))+'</span></div><input type="text" id="edName" maxlength="18" value="'+esc(m.name)+'"></div><div class="crow" style="margin-top:9px"><div class="clab"><span>'+esc(t('avatar'))+'</span></div><div class="avapick">'+AVATARS.map(x=>'<button type="button" data-av="'+x+'" class="'+(!avaStore(m.id)&&m.ava===x?"on":"")+'">'+x+"</button>").join("")+'</div></div><div class="crow" style="margin-top:9px"><div class="clab"><span>'+esc(t('country'))+'</span></div><select id="edCountry">'+COUNTRIES.map(c=>'<option'+(c===m.country?" selected":"")+">"+esc(c)+"</option>").join("")+'</select></div><div class="crow" style="margin-top:9px"><div class="clab"><span>'+esc(t('bio'))+'</span></div><input type="text" id="edBio" maxlength="80" value="'+esc(m.bio||"")+'"></div><div class="ess" style="margin-top:13px"><button type="button" class="btn pri" id="edSave">'+esc(t('save'))+'</button><button type="button" class="btn" id="edCancel">'+esc(t('cancel'))+"</button></div>";
$("modal").classList.add("on");let ava=m.ava,clearImg=false;const oldName=m.name;
box.querySelectorAll("[data-av]").forEach(btn=>btn.onclick=()=>{ava=btn.dataset.av;clearImg=true;box.querySelectorAll("[data-av]").forEach(x=>x.classList.toggle("on",x===btn))});
box.querySelector("#edCancel").onclick=()=>$("modal").classList.remove("on");
box.querySelector("#edSave").onclick=()=>{const nm=(box.querySelector("#edName").value||"").trim();if(nm.length<2){toast(t('nameShort'),"warn");return}
const patch={name:nm,ava,country:box.querySelector("#edCountry").value,bio:(box.querySelector("#edBio").value||"").trim()};if(clearImg)patch.img=null;
if(nm.toLowerCase()!==String(oldName).toLowerCase()){const f=eloFix();const ok=String(oldName).toLowerCase();if(f[ok]){f[nm.toLowerCase()]=f[ok];delete f[ok];setEloFix(f)}rosterDrop(oldName)}
updMe(patch);$("modal").classList.remove("on");renderProfile();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),me());toast(t('save')+" ✓","ok")}}
else if(a==="profExport"){const m=me();if(!m)return;download("vochess-"+m.name+".json",JSON.stringify({profile:m,games:getGames()},null,2),"application/json")}
else if(a==="profDelete"){const m=me();if(!m)return;const list=accounts(),bak=list.find(x=>x.id===m.id),games=getGames(),bakAva=avaStore(m.id),bakName=m.name;
setAccounts(list.filter(x=>x.id!==m.id));setSession(null);avaSave(m.id,null);rosterDrop(bakName);
const f=eloFix();delete f[String(bakName).toLowerCase()];setEloFix(f);
try{localStorage.removeItem("vo.games."+m.id)}catch(e){}
renderProfile();renderGames();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),null);if(curScreen==="engine")go("home");
toast(t('delProf'),"warn",()=>{const l=accounts();l.push(bak);setAccounts(l);setSession(bak.id);setGames(games);avaSave(bak.id,bakAva);renderProfile();renderGames();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),me())})}
})}
rosterLoad();ensureSeed();initUI();applyTheme();applyTexts();
$("segMode").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.v===S.mode));
$("segSide").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.v===S.side));
$("segTC").querySelectorAll("button").forEach(x=>x.classList.toggle("on",+x.dataset.v===S.tc));
$("segWin").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.v===S.win));
$("segCat").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.v===S.cat));
$("segRated").querySelectorAll("button").forEach(x=>x.classList.toggle("on",+x.dataset.v===S.rated));
$("rowSide").style.display=S.mode==="bot"?"":"none";
$("btnSound").innerHTML='<svg class="ico"><use href="#i-'+(T.sound?'snd':'mute')+'"/></svg>';$("btnSound").classList.toggle("live",!!T.sound);
document.querySelectorAll('[data-act="th"]').forEach(b=>{const k=b.dataset.k;b.classList.toggle("on",k==='drag'?!!T.drag&&!COARSE:!!T[k])});
renderLegend();renderPult();renderOpenings();renderGames();renderProfile();renderHome();renderAnBoard();
refreshLegal();fitBoard();renderBoard();renderOpening();setStatus(t('yourTurn'),"play");paintAva($("btnAva"),me());
(function(){const m=me();if(m&&m.img)AVA_REG[m.id]=m.img;accounts().forEach(a=>{const s=avaStore(a.id)||a.img;if(s)AVA_REG[a.id]=s})})();
pushMatchState();
loadBook().then(()=>{renderBoard();renderPult()});
rosterFetch().then(ok=>{if(!ok)leadersFallback();renderLeaders();if(curScreen==="engine")renderEngine()});
window.addEventListener("vo:leaders",e=>{const l=e&&e.detail;if(Array.isArray(l)){l.forEach(p=>rosterPut(p,null));rosterSave();renderLeaders();if(curScreen==="engine")renderEngine()}});
window.voSetLeaders=l=>{if(Array.isArray(l)){l.forEach(p=>rosterPut(p,null));rosterSave();renderLeaders();if(curScreen==="engine")renderEngine()}};
window.voAddLeader=p=>{rosterPut(p,null);rosterSave();renderLeaders();if(curScreen==="engine")renderEngine()};
showDisclaimer();window.addEventListener("beforeunload",()=>{hideResign();saveLive()});
</script>
<script src="mp.js?v=29"></script>
</body>
</html>
