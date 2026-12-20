(function (global) {
"use strict";

function VoCore() {
  var VAL = [0, 100, 320, 330, 500, 900, 0], MATE = 30000, INF = 1e9;
  var PST = {
    1: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5,
        0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
    2: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30,
        -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30,
        -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
    3: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10,
        -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10,
        -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
    4: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5,
        -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
    5: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10,
        -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10,
        -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
    6: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30,
        -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10,
        20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20]
  };
  var EGP = {
    1: [0,0,0,0,0,0,0,0, 90,90,90,90,90,90,90,90, 55,55,55,55,55,55,55,55, 30,30,30,30,30,30,30,30,
        15,15,15,15,15,15,15,15, 5,5,5,5,5,5,5,5, 0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0],
    6: [-50,-40,-30,-20,-20,-30,-40,-50, -30,-20,-10,0,0,-10,-20,-30, -30,-10,20,30,30,20,-10,-30,
        -30,-10,30,40,40,30,-10,-30, -30,-10,30,40,40,30,-10,-30, -30,-10,20,30,30,20,-10,-30,
        -30,-30,0,0,0,0,-30,-30, -50,-30,-30,-30,-30,-30,-30,-50]
  };
  var PASS = [0, 6, 14, 26, 46, 78, 118, 0];
  var PHASE = [0, 0, 1, 1, 2, 4, 0], TOTAL_PHASE = 24;
  var START = [12,10,11,13,14,11,10,12, 9,9,9,9,9,9,9,9, 0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,
               0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0, 1,1,1,1,1,1,1,1, 4,2,3,5,6,3,2,4];
  var KM = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
  var DIAG = [[-1,-1],[-1,1],[1,-1],[1,1]], ORTH = [[-1,0],[1,0],[0,-1],[0,1]];
  var RED = [];
  for (var rd = 1; rd < 64; rd++) {
    RED[rd] = new Int8Array(64);
    for (var rm = 1; rm < 64; rm++) {
      var rv = Math.floor(0.77 + Math.log(rd) * Math.log(rm) / 2.36);
      RED[rd][rm] = rv > 6 ? 6 : (rv < 0 ? 0 : rv);
    }
  }

  function pt(p) { return p > 8 ? p - 8 : p; }
  function pc(p) { return p > 8 ? "b" : (p > 0 ? "w" : null); }
  function sval(p) { return pt(p) === 6 ? 10000 : VAL[pt(p)]; }
  function sqName(i) { return "abcdefgh"[i % 8] + (8 - Math.floor(i / 8)); }
  function sqIndex(s) { return (8 - parseInt(s[1], 10)) * 8 + (s.charCodeAt(0) - 97); }
  function newPos() { return { b: new Int8Array(START), turn: "w", cas: { wK:1, wQ:1, bK:1, bQ:1 }, ep: -1, half: 0, full: 1 }; }
  function mk(s) {
    return { b: new Int8Array(s.b), turn: s.turn,
      cas: { wK: s.cas.wK?1:0, wQ: s.cas.wQ?1:0, bK: s.cas.bK?1:0, bQ: s.cas.bQ?1:0 },
      ep: s.ep, half: s.half || 0, full: s.full || 1 };
  }
  function snap(p) {
    return { b: Array.prototype.slice.call(p.b), turn: p.turn,
      cas: { wK:p.cas.wK, wQ:p.cas.wQ, bK:p.cas.bK, bQ:p.cas.bQ }, ep: p.ep, half: p.half, full: p.full };
  }
  function key(p) {
    var lo = 0, hi = 0, i, q;
    for (i = 0; i < 64; i++) { q = p.b[i]; if (!q) continue; lo = (lo*31 + q*7 + i*13) >>> 0; hi = (hi*17 + q*11 + i*29) >>> 0; }
    lo = (lo ^ (p.turn === "b" ? 0x9e37 : 0)) >>> 0;
    lo = (lo ^ (p.cas.wK*3 + p.cas.wQ*5 + p.cas.bK*7 + p.cas.bQ*11)) >>> 0;
    if (p.ep >= 0) lo = (lo ^ ((p.ep + 1) * 2654435761)) >>> 0;
    return hi * 4294967296 + lo;
  }
  function findKing(b, cl) { var k = cl === "w" ? 6 : 14; for (var i = 0; i < 64; i++) if (b[i] === k) return i; return -1; }

  function attacked(b, sq, by) {
    var r = Math.floor(sq/8), c = sq%8, W = by === "w", pv = W?1:9, pd = W?1:-1, q, i, nr, nc, d, rr, cc, dr, dc;
    if (c > 0) { q = sq + pd*8 - 1; if (q >= 0 && q < 64 && b[q] === pv) return true; }
    if (c < 7) { q = sq + pd*8 + 1; if (q >= 0 && q < 64 && b[q] === pv) return true; }
    var kv = W?2:10;
    for (i = 0; i < 8; i++) { nr = r+KM[i][0]; nc = c+KM[i][1]; if (nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kv) return true; }
    var kg = W?6:14;
    for (dr=-1; dr<=1; dr++) for (dc=-1; dc<=1; dc++) {
      if (!dr && !dc) continue; nr = r+dr; nc = c+dc;
      if (nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kg) return true;
    }
    var rv = W?4:12, bv = W?3:11, qv = W?5:13;
    for (d=0; d<4; d++) { rr=r+DIAG[d][0]; cc=c+DIAG[d][1];
      while (rr>=0&&rr<8&&cc>=0&&cc<8) { q=b[rr*8+cc]; if (q) { if (q===bv||q===qv) return true; break; } rr+=DIAG[d][0]; cc+=DIAG[d][1]; } }
    for (d=0; d<4; d++) { rr=r+ORTH[d][0]; cc=c+ORTH[d][1];
      while (rr>=0&&rr<8&&cc>=0&&cc<8) { q=b[rr*8+cc]; if (q) { if (q===rv||q===qv) return true; break; } rr+=ORTH[d][0]; cc+=ORTH[d][1]; } }
    return false;
  }
  function inCheck(p, cl) { var k = findKing(p.b, cl); return k < 0 ? true : attacked(p.b, k, cl === "w" ? "b" : "w"); }

  function cheapest(b, sq, by) {
    var r = Math.floor(sq/8), c = sq%8, W = by === "w", pv = W?1:9, pd = W?1:-1, q, i, nr, nc, d, rr, cc, p, dr, dc;
    if (c > 0) { q = sq + pd*8 - 1; if (q >= 0 && q < 64 && b[q] === pv) return q; }
    if (c < 7) { q = sq + pd*8 + 1; if (q >= 0 && q < 64 && b[q] === pv) return q; }
    var kv = W?2:10;
    for (i=0; i<8; i++) { nr=r+KM[i][0]; nc=c+KM[i][1]; if (nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kv) return nr*8+nc; }
    var bv=W?3:11, rv=W?4:12, qv=W?5:13, kg=W?6:14, cand=-1, cv=1e9;
    for (d=0; d<4; d++) { rr=r+DIAG[d][0]; cc=c+DIAG[d][1];
      while (rr>=0&&rr<8&&cc>=0&&cc<8) { p=b[rr*8+cc];
        if (p) { if (p===bv&&330<cv) { cv=330; cand=rr*8+cc; } else if (p===qv&&900<cv) { cv=900; cand=rr*8+cc; } break; }
        rr+=DIAG[d][0]; cc+=DIAG[d][1]; } }
    for (d=0; d<4; d++) { rr=r+ORTH[d][0]; cc=c+ORTH[d][1];
      while (rr>=0&&rr<8&&cc>=0&&cc<8) { p=b[rr*8+cc];
        if (p) { if (p===rv&&500<cv) { cv=500; cand=rr*8+cc; } else if (p===qv&&900<cv) { cv=900; cand=rr*8+cc; } break; }
        rr+=ORTH[d][0]; cc+=ORTH[d][1]; } }
    for (dr=-1; dr<=1; dr++) for (dc=-1; dc<=1; dc++) {
      if (!dr && !dc) continue; nr=r+dr; nc=c+dc;
      if (nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kg&&10000<cv) { cv=10000; cand=nr*8+nc; }
    }
    return cand;
  }
  function seeRec(b, sq, side, depth) {
    if (depth > 12) return 0;
    var a = cheapest(b, sq, side); if (a < 0) return 0;
    var mover = b[a], victim = b[sq], gain = sval(victim), reply;
    b[sq] = mover; b[a] = 0;
    reply = seeRec(b, sq, side === "w" ? "b" : "w", depth + 1);
    b[a] = mover; b[sq] = victim;
    return Math.max(0, gain - reply);
  }
  function seeGain(p, m) {
    if (!m.captured && !m.promotion) return 0;
    var victim = m.captured ? sval(m.captured) : 0, u = doMove(p, m);
    var g = victim - seeRec(p.b, m.to, pc(m.piece) === "w" ? "b" : "w", 0);
    undoMove(p, m, u); return g;
  }
  function hangingLoss(b, us) {
    var opp = us === "w" ? "b" : "w", loss = 0, i, q, g;
    for (i = 0; i < 64; i++) {
      q = b[i]; if (!q || pc(q) !== us || pt(q) === 6) continue;
      if (!attacked(b, i, opp)) continue;
      g = seeRec(b, i, opp, 0); if (g > loss) loss = g;
    }
    return loss > 900 ? 900 : loss;
  }
  function matNet(p, m) {
    var us = p.turn, g = seeGain(p, m), u = doMove(p, m), risk = hangingLoss(p.b, us);
    undoMove(p, m, u); return g - risk;
  }

  function gen(p) {
    var b = p.b, cl = p.turn, W = cl === "w", dir = W ? -8 : 8, sr = W ? 6 : 1, pr = W ? 0 : 7;
    var M = [], ep = p.ep, cas = p.cas, PS = [5,4,3,2];
    var i, q, Tp, r, c, k, u, tt, z, s, dx, f, d2, off, dr, dc, ds, st;
    for (i = 0; i < 64; i++) {
      q = b[i]; if (!q || pc(q) !== cl) continue;
      Tp = pt(q); r = Math.floor(i/8); c = i%8;
      if (Tp === 1) {
        f = i + dir;
        if (f >= 0 && f < 64 && !b[f]) {
          if (Math.floor(f/8) === pr) { for (z=0; z<4; z++) M.push({from:i,to:f,piece:q,promotion:PS[z]}); }
          else {
            M.push({from:i,to:f,piece:q});
            if (r === sr) { d2 = i + 2*dir; if (d2>=0&&d2<64&&!b[d2]) M.push({from:i,to:d2,piece:q,dbl:1}); }
          }
        }
        for (s=0; s<2; s++) {
          dx = s ? 1 : -1; u = i + dir + dx;
          if (u<0||u>63||c+dx<0||c+dx>7) continue;
          tt = b[u];
          if (tt && pc(tt) !== cl && pt(tt) !== 6) {
            if (Math.floor(u/8) === pr) { for (z=0; z<4; z++) M.push({from:i,to:u,piece:q,captured:tt,promotion:PS[z]}); }
            else M.push({from:i,to:u,piece:q,captured:tt});
          } else if (ep >= 0 && u === ep) M.push({from:i,to:u,piece:q,captured:b[u-dir],isEp:1});
        }
      } else if (Tp === 2) {
        off = [-17,-15,-10,-6,6,10,15,17];
        for (k=0; k<8; k++) {
          u = i + off[k]; if (u<0||u>63) continue;
          dr = Math.abs(Math.floor(u/8)-r); dc = Math.abs(u%8-c);
          if (dr+dc !== 3 || dr>2 || dc>2) continue;
          tt = b[u]; if (tt && pc(tt) === cl) continue; if (tt && pt(tt) === 6) continue;
          M.push({from:i,to:u,piece:q,captured:tt});
        }
      } else if (Tp === 6) {
        off = [-9,-8,-7,-1,1,7,8,9];
        for (k=0; k<8; k++) {
          u = i + off[k]; if (u<0||u>63) continue;
          dr = Math.abs(Math.floor(u/8)-r); dc = Math.abs(u%8-c);
          if (dr>1||dc>1) continue;
          tt = b[u]; if (tt && pc(tt) === cl) continue; if (tt && pt(tt) === 6) continue;
          M.push({from:i,to:u,piece:q,captured:tt});
        }
        if (W && i === 60) {
          if (cas.wK && !b[61] && !b[62] && b[63]===4 && !attacked(b,60,"b") && !attacked(b,61,"b") && !attacked(b,62,"b"))
            M.push({from:60,to:62,piece:q,isCastle:"K"});
          if (cas.wQ && !b[59] && !b[58] && !b[57] && b[56]===4 && !attacked(b,60,"b") && !attacked(b,59,"b") && !attacked(b,58,"b"))
            M.push({from:60,to:58,piece:q,isCastle:"Q"});
        }
        if (!W && i === 4) {
          if (cas.bK && !b[5] && !b[6] && b[7]===12 && !attacked(b,4,"w") && !attacked(b,5,"w") && !attacked(b,6,"w"))
            M.push({from:4,to:6,piece:q,isCastle:"K"});
          if (cas.bQ && !b[3] && !b[2] && !b[1] && b[0]===12 && !attacked(b,4,"w") && !attacked(b,3,"w") && !attacked(b,2,"w"))
            M.push({from:4,to:2,piece:q,isCastle:"Q"});
        }
      } else {
        ds = Tp===3 ? [-9,-7,7,9] : Tp===4 ? [-8,-1,1,8] : [-9,-8,-7,-1,1,7,8,9];
        for (k=0; k<ds.length; k++) {
          st = ds[k]; u = i + st;
          while (u >= 0 && u < 64) {
            if (Math.abs(Math.floor(u/8)-Math.floor((u-st)/8))>1 || Math.abs(u%8-(u-st)%8)>1) break;
            tt = b[u];
            if (!tt) M.push({from:i,to:u,piece:q});
            else { if (pc(tt) !== cl && pt(tt) !== 6) M.push({from:i,to:u,piece:q,captured:tt}); break; }
            u += st;
          }
        }
      }
    }
    return M;
  }

  function doMove(p, m) {
    var b = p.b, u = { cap:m.captured||0, wK:p.cas.wK, wQ:p.cas.wQ, bK:p.cas.bK, bQ:p.cas.bQ,
      ep:p.ep, half:p.half, full:p.full, capSq:-1, capPc:0 };
    var piece = b[m.from], W = pc(piece) === "w", cs;
    if (m.isEp) { cs = m.to + (W ? 8 : -8); u.capSq = cs; u.capPc = b[cs]; b[cs] = 0; }
    b[m.to] = m.promotion ? (W ? m.promotion : m.promotion + 8) : piece;
    b[m.from] = 0;
    if (m.isCastle === "K") { b[m.to-1] = b[m.to+1]; b[m.to+1] = 0; }
    if (m.isCastle === "Q") { b[m.to+1] = b[m.to-2]; b[m.to-2] = 0; }
    if (pt(piece) === 6) { if (W) { p.cas.wK=0; p.cas.wQ=0; } else { p.cas.bK=0; p.cas.bQ=0; } }
    if (m.from===0||m.to===0) p.cas.bQ=0;
    if (m.from===7||m.to===7) p.cas.bK=0;
    if (m.from===56||m.to===56) p.cas.wQ=0;
    if (m.from===63||m.to===63) p.cas.wK=0;
    p.ep = m.dbl ? (m.from+m.to)/2 : -1;
    p.half = (pt(piece)===1 || m.captured || m.isEp) ? 0 : p.half + 1;
    if (p.turn === "b") p.full++;
    p.turn = p.turn === "w" ? "b" : "w";
    return u;
  }
  function undoMove(p, m, u) {
    var b = p.b, moved;
    p.turn = p.turn === "w" ? "b" : "w";
    moved = b[m.to];
    if (m.promotion) moved = p.turn === "w" ? 1 : 9;
    b[m.from] = moved;
    b[m.to] = (u.cap && !m.isEp) ? u.cap : 0;
    if (m.isEp) { b[m.to] = 0; b[u.capSq] = u.capPc; }
    if (m.isCastle === "K") { b[m.to+1] = b[m.to-1]; b[m.to-1] = 0; }
    if (m.isCastle === "Q") { b[m.to-2] = b[m.to+1]; b[m.to+1] = 0; }
    p.cas.wK=u.wK; p.cas.wQ=u.wQ; p.cas.bK=u.bK; p.cas.bQ=u.bQ;
    p.ep=u.ep; p.half=u.half; p.full=u.full;
  }
  function legal(p) {
    var M = gen(p), out = [], cl = p.turn, i, u;
    for (i = 0; i < M.length; i++) { u = doMove(p, M[i]); if (!inCheck(p, cl)) out.push(M[i]); undoMove(p, M[i], u); }
    return out;
  }
  function perft(p, d) {
    if (d === 0) return 1;
    var M = legal(p), n = 0, i, u;
    for (i = 0; i < M.length; i++) { u = doMove(p, M[i]); n += perft(p, d-1); undoMove(p, M[i], u); }
    return n;
  }

  function toFEN(p) {
    var s = "", r, c, e, q, cs;
    for (r = 0; r < 8; r++) {
      e = 0;
      for (c = 0; c < 8; c++) {
        q = p.b[r*8+c];
        if (!q) e++;
        else { if (e) { s += e; e = 0; } s += (pc(q)==="w"?"PNBRQK":"pnbrqk")[pt(q)-1]; }
      }
      if (e) s += e;
      if (r < 7) s += "/";
    }
    cs = (p.cas.wK?"K":"") + (p.cas.wQ?"Q":"") + (p.cas.bK?"k":"") + (p.cas.bQ?"q":"");
    return s + " " + p.turn + " " + (cs||"-") + " " + (p.ep>=0?sqName(p.ep):"-") + " " + p.half + " " + p.full;
  }
  function fromFEN(f) {
    var a = String(f).trim().split(/\s+/), p = newPos(), rows = a[0].split("/"), i = 0, r, j, ch, k, cs;
    p.b = new Int8Array(64);
    for (r = 0; r < 8 && r < rows.length; r++)
      for (j = 0; j < rows[r].length; j++) {
        ch = rows[r][j];
        if (ch >= "1" && ch <= "8") i += +ch;
        else { k = "PNBRQK".indexOf(ch.toUpperCase()); if (k >= 0 && i < 64) p.b[i] = (ch === ch.toUpperCase() ? k+1 : k+9); i++; }
      }
    p.turn = a[1] === "b" ? "b" : "w";
    cs = a[2] || "-";
    p.cas = { wK: cs.indexOf("K")>=0?1:0, wQ: cs.indexOf("Q")>=0?1:0, bK: cs.indexOf("k")>=0?1:0, bQ: cs.indexOf("q")>=0?1:0 };
    p.ep = (a[3] && a[3] !== "-") ? sqIndex(a[3]) : -1;
    p.half = +(a[4]||0) || 0; p.full = +(a[5]||1) || 1;
    return p;
  }
  function uci(m) { return sqName(m.from) + sqName(m.to) + (m.promotion ? "pnbrqk"[m.promotion-1] : ""); }
  function toSAN(p, m) {
    if (m.isCastle) return m.isCastle === "K" ? "O-O" : "O-O-O";
    var Tp = pt(m.piece), M = legal(p), s = "", i, o, same = [], sf = false, sr = false, u;
    if (Tp === 1) { if (m.captured || m.isEp) s = "abcdefgh"[m.from%8] + "x"; }
    else {
      s = "PNBRQK"[Tp-1];
      for (i = 0; i < M.length; i++) { o = M[i]; if (o.from !== m.from && o.to === m.to && pt(o.piece) === Tp) same.push(o); }
      if (same.length) {
        for (i = 0; i < same.length; i++) {
          if (same[i].from%8 === m.from%8) sf = true;
          if (Math.floor(same[i].from/8) === Math.floor(m.from/8)) sr = true;
        }
        if (!sf) s += "abcdefgh"[m.from%8];
        else if (!sr) s += (8 - Math.floor(m.from/8));
        else s += sqName(m.from);
      }
      if (m.captured) s += "x";
    }
    s += sqName(m.to);
    if (m.promotion) s += "=" + "PNBRQK"[m.promotion-1];
    u = doMove(p, m);
    if (inCheck(p, p.turn)) s += legal(p).length ? "+" : "#";
    undoMove(p, m, u);
    return s;
  }
  function parseSAN(p, san) {
    var s = String(san).replace(/[+#!?]+$/g, "").replace(/0/g, "O").trim(), M = legal(p), i, m, rest = s, promo = null, eq, target, to, head, Tp;
    if (s === "O-O" || s === "O-O-O") {
      for (i = 0; i < M.length; i++) if (M[i].isCastle === (s === "O-O" ? "K" : "Q")) return M[i];
      return null;
    }
    eq = rest.indexOf("=");
    if (eq >= 0) { promo = "PNBRQK".indexOf(rest[eq+1]) + 1; rest = rest.slice(0, eq); }
    rest = rest.replace("x", "");
    target = rest.slice(-2);
    if (!/^[a-h][1-8]$/.test(target)) return null;
    to = sqIndex(target); head = rest.slice(0, -2); Tp = 1;
    if (head && "PNBRQK".indexOf(head[0]) >= 0) { Tp = "PNBRQK".indexOf(head[0]) + 1; head = head.slice(1); }
    for (i = 0; i < M.length; i++) {
      m = M[i];
      if (m.to !== to || pt(m.piece) !== Tp) continue;
      if (promo && m.promotion !== promo) continue;
      if (!promo && m.promotion) continue;
      if (head.length === 1) {
        if ("abcdefgh".indexOf(head) >= 0) { if ("abcdefgh"[m.from%8] !== head) continue; }
        else if ("12345678".indexOf(head) >= 0) { if (8 - Math.floor(m.from/8) !== +head) continue; }
      } else if (head.length === 2 && sqName(m.from) !== head) continue;
      return m;
    }
    return null;
  }

  function evalWhite(p, tw) {
    var b = p.b, mg = 0, eg = 0, phase = 0, i, q, Tp, W, idx, v;
    var wp = [0,0,0,0,0,0,0,0], bp = [0,0,0,0,0,0,0,0], wb = 0, bb = 0;
    var wk = findKing(b, "w"), bk = findKing(b, "b");
    var k2 = (tw == null ? 70 : tw) / 70, mgW = 0, mgB = 0, pW = 0, pB = 0;
    var mobW = 0, mobB = 0, thrW = 0, thrB = 0, c, rr, s;
    for (i = 0; i < 64; i++) {
      q = b[i]; if (!q) continue;
      Tp = pt(q); W = pc(q) === "w"; idx = W ? i : (i ^ 56);
      var sg = W ? 1 : -1;
      if (Tp === 6) { mg += sg * PST[6][idx]; eg += sg * EGP[6][idx]; continue; }
      phase += PHASE[Tp];
      v = VAL[Tp] + PST[Tp][idx];
      mg += sg * v;
      eg += sg * (VAL[Tp] + (EGP[Tp] ? EGP[Tp][idx] : PST[Tp][idx]));
      if (Tp === 1) { if (W) { wp[i%8]++; mgW += 100; } else { bp[i%8]++; mgB += 100; } }
      else { if (W) { pW++; mgW += VAL[Tp]; } else { pB++; mgB += VAL[Tp]; } }
      if (Tp === 3) { if (W) wb++; else bb++; }
      var mob = 0, ds, k, u, st, tt;
      if (Tp === 2) {
        var off = [-17,-15,-10,-6,6,10,15,17], r0 = Math.floor(i/8), c0 = i%8;
        for (k = 0; k < 8; k++) {
          u = i+off[k]; if (u<0||u>63) continue;
          if (Math.abs(Math.floor(u/8)-r0)+Math.abs(u%8-c0) !== 3) continue;
          tt = b[u]; if (!tt || pc(tt) !== pc(q)) mob++;
        }
      } else if (Tp === 3 || Tp === 4 || Tp === 5) {
        ds = Tp===3 ? [-9,-7,7,9] : Tp===4 ? [-8,-1,1,8] : [-9,-8,-7,-1,1,7,8,9];
        for (k = 0; k < ds.length; k++) {
          st = ds[k]; u = i+st;
          while (u>=0&&u<64) {
            if (Math.abs(Math.floor(u/8)-Math.floor((u-st)/8))>1||Math.abs(u%8-(u-st)%8)>1) break;
            tt = b[u]; if (!tt) mob++; else { if (pc(tt) !== pc(q)) mob++; break; }
            u += st;
          }
        }
      }
      if (W) mobW += mob; else mobB += mob;
    }
    if (wb >= 2) { mg += 32; eg += 42; }
    if (bb >= 2) { mg -= 32; eg -= 42; }
    mg += (mobW - mobB) * 3; eg += (mobW - mobB) * 2;

    for (c = 0; c < 8; c++) {
      if (wp[c] > 1) { mg -= 13*(wp[c]-1); eg -= 20*(wp[c]-1); }
      if (bp[c] > 1) { mg += 13*(bp[c]-1); eg += 20*(bp[c]-1); }
      var wIso = wp[c] && !(c>0&&wp[c-1]) && !(c<7&&wp[c+1]);
      var bIso = bp[c] && !(c>0&&bp[c-1]) && !(c<7&&bp[c+1]);
      if (wIso) { mg -= 15; eg -= 12; }
      if (bIso) { mg += 15; eg += 12; }
    }
    for (i = 0; i < 64; i++) {
      q = b[i]; if (!q) continue;
      Tp = pt(q); W = pc(q) === "w"; rr = Math.floor(i/8); c = i%8;
      if (Tp === 1) {
        var passed = true, r2, df2, ff2;
        if (W) {
          for (r2 = rr-1; r2 >= 0 && passed; r2--) for (df2=-1; df2<=1; df2++) { ff2=c+df2; if (ff2>=0&&ff2<8&&b[r2*8+ff2]===9) { passed=false; break; } }
          if (passed) {
            var rel = 6 - rr, nx = i - 8, blk = nx >= 0 && b[nx];
            var pv = PASS[rel] * (blk ? 0.55 : 1);
            mg += pv * 0.6; eg += pv;
            if (!blk && rel >= 4) eg += 20;
          }
        } else {
          for (r2 = rr+1; r2 < 8 && passed; r2++) for (df2=-1; df2<=1; df2++) { ff2=c+df2; if (ff2>=0&&ff2<8&&b[r2*8+ff2]===1) { passed=false; break; } }
