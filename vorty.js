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
    var r = sq >> 3, c = sq & 7, W = by === "w", pv = W?1:9, q, i, nr, nc, d, rr, cc, dr, dc;
    if (W) {
      if (c < 7) { i = sq + 9; if (i < 64 && b[i] === pv) return true; }
      if (c > 0) { i = sq + 7; if (i < 64 && b[i] === pv) return true; }
    } else {
      if (c < 7) { i = sq - 7; if (i >= 0 && b[i] === pv) return true; }
      if (c > 0) { i = sq - 9; if (i >= 0 && b[i] === pv) return true; }
    }
    var kv = W?2:10;
    for (i = 0; i < 8; i++) { nr = r+KM[i][0]; nc = c+KM[i][1]; if (nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kv) return true; }
    var kg = W?6:14;
    for (dr=-1; dr<=1; dr++) for (dc=-1; dc<=1; dc++) {
      if (!dr && !dc) continue; nr = r+dr; nc = c+dc;
      if (nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kg) return true;
    }
    var bv = W?3:11, rv = W?4:12, qv = W?5:13;
    for (d=0; d<4; d++) { rr=r+DIAG[d][0]; cc=c+DIAG[d][1];
      while (rr>=0&&rr<8&&cc>=0&&cc<8) { q=b[rr*8+cc]; if (q) { if (q===bv||q===qv) return true; break; } rr+=DIAG[d][0]; cc+=DIAG[d][1]; } }
    for (d=0; d<4; d++) { rr=r+ORTH[d][0]; cc=c+ORTH[d][1];
      while (rr>=0&&rr<8&&cc>=0&&cc<8) { q=b[rr*8+cc]; if (q) { if (q===rv||q===qv) return true; break; } rr+=ORTH[d][0]; cc+=ORTH[d][1]; } }
    return false;
  }
  function inCheck(p, cl) { var k = findKing(p.b, cl); return k < 0 ? true : attacked(p.b, k, cl === "w" ? "b" : "w"); }

  function attackersTo(b, sq, by) {
    var out = [], r = sq >> 3, c = sq & 7, W = by === "w", i, nr, nc, d, rr, cc, q;
    if (W) {
      if (c < 7) { i = sq + 9; if (i < 64 && b[i] === 1) out.push(i); }
      if (c > 0) { i = sq + 7; if (i < 64 && b[i] === 1) out.push(i); }
    } else {
      if (c < 7) { i = sq - 7; if (i >= 0 && b[i] === 9) out.push(i); }
      if (c > 0) { i = sq - 9; if (i >= 0 && b[i] === 9) out.push(i); }
    }
    var kv = W?2:10;
    for (i = 0; i < 8; i++) { nr = r+KM[i][0]; nc = c+KM[i][1]; if (nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===kv) out.push(nr*8+nc); }
    var kg = W?6:14;
    for (nr=r-1; nr<=r+1; nr++) for (nc=c-1; nc<=c+1; nc++) {
      if (nr===r&&nc===c) continue; if (nr<0||nr>7||nc<0||nc>7) continue;
      if (b[nr*8+nc]===kg) out.push(nr*8+nc);
    }
    var bv = W?3:11, rv = W?4:12, qv = W?5:13;
    for (d=0; d<4; d++) { rr=r+DIAG[d][0]; cc=c+DIAG[d][1];
      while (rr>=0&&rr<8&&cc>=0&&cc<8) { q=b[rr*8+cc]; if (q) { if (q===bv||q===qv) out.push(rr*8+cc); break; } rr+=DIAG[d][0]; cc+=DIAG[d][1]; } }
    for (d=0; d<4; d++) { rr=r+ORTH[d][0]; cc=c+ORTH[d][1];
      while (rr>=0&&rr<8&&cc>=0&&cc<8) { q=b[rr*8+cc]; if (q) { if (q===rv||q===qv) out.push(rr*8+cc); break; } rr+=ORTH[d][0]; cc+=ORTH[d][1]; } }
    return out;
  }

  function see(b, to, side) {
    var bb = Int8Array.from(b);
    var victim = bb[to];
    if (!victim) return 0;
    var seq = [sval(victim)];
    bb[to] = 0;
    var stm = side, d = 0;
    while (d < 20) {
      var list = attackersTo(bb, to, stm);
      var bs = -1, bv = 1e9, bp = 0;
      for (var i = 0; i < list.length; i++) {
        var q = bb[list[i]], v = VAL[pt(q)];
        if (v < bv) { bv = v; bs = list[i]; bp = pt(q); }
      }
      if (bs < 0 || bp === 6) break;
      d++; seq[d] = bv; bb[bs] = 0;
      stm = stm === "w" ? "b" : "w";
    }
    if (d === 0) return 0;
    var e = 0;
    for (var k = d; k >= 2; k--) e = Math.max(0, seq[k-1] - e);
    return seq[0] - e;
  }
  function seeGain(p, m) {
    if (!m.captured && !m.promotion) return 0;
    var victim = m.captured ? sval(m.captured) : 0;
    var u = doMove(p, m);
    var g = victim - see(p.b, m.to, pc(m.piece) === "w" ? "b" : "w");
    undoMove(p, m, u);
    return g;
  }
  function hangingLoss(b, us) {
    var opp = us === "w" ? "b" : "w", loss = 0;
    for (var i = 0; i < 64; i++) {
      var q = b[i];
      if (!q || pc(q) !== us || pt(q) === 6) continue;
      if (!attackersTo(b, i, opp).length) continue;
      var g = see(b, i, opp);
      if (g > loss) loss = g;
    }
    return loss > 900 ? 900 : loss;
  }
  function matNet(p, m) {
    var us = p.turn, g = seeGain(p, m), u = doMove(p, m), risk = hangingLoss(p.b, us);
    undoMove(p, m, u);
    return g - risk;
  }

  function gen(p) {
    var b = p.b, cl = p.turn, W = cl === "w", dir = W ? -8 : 8, sr = W ? 6 : 1, pr = W ? 0 : 7;
    var M = [], ep = p.ep, cas = p.cas, PS = [5,4,3,2];
    var i, q, Tp, r, c, k, u, tt, z, s, dx, f, d2, off, dr, dc, ds, st;
    for (i = 0; i < 64; i++) {
      q = b[i]; if (!q || pc(q) !== cl) continue;
      Tp = pt(q); r = i >> 3; c = i & 7;
      if (Tp === 1) {
        f = i + dir;
        if (f >= 0 && f < 64 && !b[f]) {
          if ((f >> 3) === pr) { for (z = 0; z < 4; z++) M.push({from:i,to:f,piece:q,promotion:PS[z]}); }
          else {
            M.push({from:i,to:f,piece:q});
            if (r === sr) { d2 = i + 2*dir; if (d2>=0&&d2<64&&!b[d2]) M.push({from:i,to:d2,piece:q,dbl:1}); }
          }
        }
        for (s = 0; s < 2; s++) {
          dx = s ? 1 : -1; u = i + dir + dx;
          if (u<0||u>63||c+dx<0||c+dx>7) continue;
          tt = b[u];
          if (tt && pc(tt) !== cl && pt(tt) !== 6) {
            if ((u >> 3) === pr) { for (z = 0; z < 4; z++) M.push({from:i,to:u,piece:q,captured:tt,promotion:PS[z]}); }
            else M.push({from:i,to:u,piece:q,captured:tt});
          } else if (ep >= 0 && u === ep) M.push({from:i,to:u,piece:q,captured:b[u-dir],isEp:1});
        }
      } else if (Tp === 2) {
        off = [-17,-15,-10,-6,6,10,15,17];
        for (k = 0; k < 8; k++) {
          u = i + off[k]; if (u<0||u>63) continue;
          dr = Math.abs((u>>3)-r); dc = Math.abs((u&7)-c);
          if (dr+dc !== 3 || dr>2 || dc>2) continue;
          tt = b[u]; if (tt && pc(tt) === cl) continue; if (tt && pt(tt) === 6) continue;
          M.push({from:i,to:u,piece:q,captured:tt});
        }
      } else if (Tp === 6) {
        off = [-9,-8,-7,-1,1,7,8,9];
        for (k = 0; k < 8; k++) {
          u = i + off[k]; if (u<0||u>63) continue;
          dr = Math.abs((u>>3)-r); dc = Math.abs((u&7)-c);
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
        for (k = 0; k < ds.length; k++) {
          st = ds[k]; u = i + st;
          while (u >= 0 && u < 64) {
            if (Math.abs((u>>3)-((u-st)>>3))>1 || Math.abs((u&7)-((u-st)&7))>1) break;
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
          if ((same[i].from>>3) === (m.from>>3)) sr = true;
        }
        if (!sf) s += "abcdefgh"[m.from%8];
        else if (!sr) s += (8 - (m.from>>3));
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
        else if ("12345678".indexOf(head) >= 0) { if (8 - (m.from>>3) !== +head) continue; }
      } else if (head.length === 2 && sqName(m.from) !== head) continue;
      return m;
    }
    return null;
  }

  function evalWhite(p, tw) {
    var b = p.b, mg = 0, eg = 0, phase = 0, i, q, Tp, W, idx, v, s;
    var wp = [0,0,0,0,0,0,0,0], bp = [0,0,0,0,0,0,0,0], wb = 0, bb = 0;
    var wk = findKing(b, "w"), bk = findKing(b, "b");
    var k2 = (tw == null ? 70 : tw) / 70, mgW = 0, mgB = 0, pW = 0, pB = 0;
    var mobW = 0, mobB = 0, thrW = 0, thrB = 0, c, rr;
    for (i = 0; i < 64; i++) {
      q = b[i]; if (!q) continue;
      Tp = pt(q); W = pc(q) === "w"; idx = W ? i : (i ^ 56);
      var sg = W ? 1 : -1;
      if (Tp === 6) { mg += sg * PST[6][idx]; eg += sg * EGP[6][idx]; continue; }
      phase += PHASE[Tp];
      v = VAL[Tp] + PST[Tp][idx];
      mg += sg * v;
      eg += sg * (VAL[Tp] + (EGP[Tp] ? EGP[Tp][idx] : PST[Tp][idx]));
      if (Tp === 1) { if (W) { wp[i&7]++; mgW += 100; } else { bp[i&7]++; mgB += 100; } }
      else { if (W) { pW++; mgW += VAL[Tp]; } else { pB++; mgB += VAL[Tp]; } }
      if (Tp === 3) { if (W) wb++; else bb++; }
      var mob = 0, ds, k, u, st, tt;
      if (Tp === 2) {
        var off = [-17,-15,-10,-6,6,10,15,17], r0 = i>>3, c0 = i&7;
        for (k = 0; k < 8; k++) {
          u = i+off[k]; if (u<0||u>63) continue;
          if (Math.abs((u>>3)-r0)+Math.abs((u&7)-c0) !== 3) continue;
          tt = b[u]; if (!tt || pc(tt) !== pc(q)) mob++;
        }
      } else if (Tp === 3 || Tp === 4 || Tp === 5) {
        ds = Tp===3 ? [-9,-7,7,9] : Tp===4 ? [-8,-1,1,8] : [-9,-8,-7,-1,1,7,8,9];
        for (k = 0; k < ds.length; k++) {
          st = ds[k]; u = i+st;
          while (u>=0&&u<64) {
            if (Math.abs((u>>3)-((u-st)>>3))>1||Math.abs((u&7)-((u-st)&7))>1) break;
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
      if (wp[c] && !(c>0&&wp[c-1]) && !(c<7&&wp[c+1])) { mg -= 15; eg -= 12; }
      if (bp[c] && !(c>0&&bp[c-1]) && !(c<7&&bp[c+1])) { mg += 15; eg += 12; }
    }
    for (i = 0; i < 64; i++) {
      q = b[i]; if (!q) continue;
      Tp = pt(q); W = pc(q) === "w"; rr = i >> 3; c = i & 7;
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
          if (passed) {
            var rel2 = rr - 1, nx2 = i + 8, blk2 = nx2 < 64 && b[nx2];
            var pv2 = PASS[rel2] * (blk2 ? 0.55 : 1);
            mg -= pv2 * 0.6; eg -= pv2;
            if (!blk2 && rel2 >= 4) eg -= 20;
          }
        }
        var att = W ? [-9,-7] : [9,7];
        for (var z = 0; z < 2; z++) {
          var t2 = i + att[z];
          if (t2 < 0 || t2 > 63 || Math.abs((t2&7) - c) !== 1) continue;
          var v2 = b[t2];
          if (v2 && pc(v2) !== pc(q)) { var tv = pt(v2); if (tv >= 2 && tv <= 5) { if (W) thrW++; else thrB++; } }
        }
      }
      if (Tp === 2) {
        var outr = W ? (rr <= 3) : (rr >= 4);
        if (outr && c >= 2 && c <= 5) {
          var sup = W ? (b[i+7]===1 || b[i+9]===1) : (b[i-7]===9 || b[i-9]===9);
          var hole = W ? !attackersTo(b, i, "b").some(function(x){ return pt(b[x])===1; }) : !attackersTo(b, i, "w").some(function(x){ return pt(b[x])===1; });
          if (sup && hole) { if (W) { mg += 22; eg += 14; } else { mg -= 22; eg -= 14; } }
        }
      }
      if (Tp === 4) {
        var own = W ? 1 : 9, opp = W ? 9 : 1, open = true, semi = true;
        for (var r4 = 0; r4 < 8; r4++) { var qq = b[r4*8+c]; if (qq === own) open = false; if (qq === opp) semi = false; }
        var rb = open ? 24 : (semi ? 12 : 0);
        if (W) { mg += rb; if (rr === 1) eg += 22; } else { mg -= rb; if (rr === 6) eg -= 22; }
      }
      if (Tp === 3) {
        var rel3 = W ? (6 - rr) : (rr - 1);
        if (rel3 >= 2 && rel3 <= 4 && c >= 1 && c <= 6) {
          var sup2 = W ? (b[i+9]===1||b[i+7]===1) : (b[i-9]===9||b[i-7]===9);
          if (sup2) { if (W) { mg += 14; eg += 8; } else { mg -= 14; eg -= 8; } }
        }
      }
    }
    mg += (thrW - thrB) * 10; eg += (thrW - thrB) * 5;

    function shield(k, Wc) {
      if (k < 0) return 0;
      var kr = k >> 3, kf = k & 7, dir = Wc ? -1 : 1, n = 0, df3, r3, f3, qq;
      for (df3 = -1; df3 <= 1; df3++) {
        f3 = kf + df3; if (f3 < 0 || f3 > 7) continue;
        r3 = kr + dir;
        while (r3 >= 0 && r3 < 8) {
          qq = b[r3*8+f3];
          if (qq === (Wc ? 1 : 9)) { n++; break; }
          if (qq) break;
          r3 += dir;
        }
      }
      return n;
    }
    var shW = shield(wk, true), shB = shield(bk, false);
    mg += (shW - shB) * 12;
    if (wk >= 0 && shW === 0) mg -= 16;
    if (bk >= 0 && shB === 0) mg += 16;

    if (phase > TOTAL_PHASE) phase = TOTAL_PHASE;
    s = (mg * phase + eg * (TOTAL_PHASE - phase)) / TOTAL_PHASE;
    var lead = mgW - mgB, pieces = pW + pB, pawns = 0;
    for (c = 0; c < 8; c++) pawns += wp[c] + bp[c];
    if (lead >= 0) s += ((16 - pieces) * 3.4 - (16 - pawns) * 1.6) * k2;
    else s -= ((16 - pieces) * 2.4 - (16 - pawns) * 1.6) * k2;
    s += (p.turn === "w" ? 9 : -9);
    return Math.round(s);
  }
  function evalSide(p, tw) { var s = evalWhite(p, tw); return p.turn === "w" ? s : -s; }

  function quick(p) {
    var M = legal(p), i, m, u, s, best, bs = -INF;
    if (!M.length) return { uci: null, score: inCheck(p, p.turn) ? -MATE : 0, depth: 0, nodes: 0, ms: 0, pv: [], second: 0 };
    best = M[0];
    for (i = 0; i < M.length; i++) { m = M[i]; u = doMove(p, m); s = -evalSide(p); undoMove(p, m, u); if (s > bs) { bs = s; best = m; } }
    return { uci: uci(best), score: bs, depth: 1, nodes: M.length, ms: 0, pv: [uci(best)], second: bs };
  }

  function rawSearch(p, o, onInfo) {
    var t0 = Date.now(), limit = Math.max(o.time || 2000, 120), maxD = Math.max(o.depth || 14, 2);
    var nodes = 0, stop = false, tw = o.trade == null ? 70 : o.trade;
    var TT = new Map(), kill = [], hist = new Int32Array(4096), counter = new Int32Array(4096), rep = o.rep || [];
    function now() { return Date.now() - t0; }
    function tick() { if ((++nodes & 511) === 0 && now() > limit) stop = true; return stop; }
    function mvv(m) {
      var s = 0;
      if (m.captured) s = 1e5 + VAL[pt(m.captured)] * 10 - VAL[pt(m.piece)];
      if (m.promotion) s += 9e4 + VAL[m.promotion];
      return s;
    }
    function order(M, ttm, ply, prev) {
      var i, m, s, K, cm = prev >= 0 ? counter[prev] : 0;
      for (i = 0; i < M.length; i++) {
        m = M[i]; s = mvv(m);
        if (ttm && m.from === ttm.from && m.to === ttm.to && (m.promotion||0) === (ttm.promotion||0)) s += 1e7;
        else if (m.captured) { if (seeGain(p, m) < 0) s -= 2e5; }
        else if (!m.promotion) {
          K = kill[ply];
          if (K) { if (K[0] && K[0].from===m.from && K[0].to===m.to) s += 8e4; else if (K[1] && K[1].from===m.from && K[1].to===m.to) s += 7e4; }
          if (cm === m.from*64+m.to) s += 6e4;
          s += hist[m.from*64+m.to];
        }
        m._s = s;
      }
      M.sort(function(a,b){ return b._s - a._s; });
    }
    function quies(alpha, beta, ply) {
      if (tick()) return 0;
      var us = p.turn, chk = inCheck(p, us), M, i, m, u, s, best;
      if (chk) {
        if (ply > 40) return evalSide(p, tw);
        M = legal(p);
        if (!M.length) return -MATE + ply;
        best = -INF;
        order(M, null, ply, -1);
        for (i = 0; i < M.length; i++) {
          m = M[i]; u = doMove(p, m); s = -quies(-beta, -alpha, ply+1); undoMove(p, m, u);
          if (stop) return 0;
          if (s > best) best = s;
          if (s > alpha) alpha = s;
          if (alpha >= beta) break;
        }
        return best;
      }
      var stand = evalSide(p, tw);
      if (stand >= beta) return beta;
      if (stand > alpha) alpha = stand;
      if (ply > 40) return alpha;
      M = gen(p);
      var caps = [];
      for (i = 0; i < M.length; i++) if (M[i].captured || M[i].promotion) caps.push(M[i]);
      caps.sort(function(a,b){ return mvv(b) - mvv(a); });
      for (i = 0; i < caps.length; i++) {
        m = caps[i];
        var gain = (m.captured ? VAL[pt(m.captured)] : 0) + (m.promotion ? VAL[m.promotion] - 100 : 0);
        if (m.captured && seeGain(p, m) < -20) continue;
        if (stand + gain + 210 < alpha) continue;
        u = doMove(p, m);
        if (inCheck(p, us)) { undoMove(p, m, u); continue; }
        s = -quies(-beta, -alpha, ply+1);
        undoMove(p, m, u);
        if (stop) return 0;
        if (s >= beta) return beta;
        if (s > alpha) alpha = s;
      }
      return alpha;
    }
    function ab(depth, alpha, beta, ply, canNull, prev) {
      if (tick()) return 0;
      var us = p.turn, chk = inCheck(p, us), i;
      if (chk && ply < 60) depth++;
      if (depth <= 0) return quies(alpha, beta, ply);
      if (p.half >= 100) return 0;
      var k = key(p), e = TT.get(k), ttm = null;
      if (ply > 0) { var lim = Math.max(0, rep.length - 8); for (i = rep.length-1; i >= lim; i--) if (rep[i] === k) return 0; }
      if (e) {
        ttm = e.best;
        if (e.depth >= depth && ply > 0) {
          var sc = e.score;
          if (sc > MATE-2000) sc -= ply; else if (sc < -MATE+2000) sc += ply;
          if (e.flag === 0) return sc;
          if (e.flag === 1 && sc >= beta) return sc;
          if (e.flag === 2 && sc <= alpha) return sc;
        }
      }
      var se = 0, seD = false;
      if (!chk && depth <= 7) { se = evalSide(p, tw); seD = true; }
      if (!chk && depth <= 6 && ply > 0 && seD && Math.abs(beta) < MATE-2000 && se - 90*depth >= beta) return se;
      if (!chk && depth <= 2 && ply > 0 && seD && se + 300*depth <= alpha) return quies(alpha, beta, ply);
      if (depth >= 5 && !ttm && ply > 0) { ab(depth-2, alpha, beta, ply, false, prev); var e2 = TT.get(k); if (e2) ttm = e2.best; }
      if (canNull && !chk && depth >= 3 && ply > 0 && seD && se >= beta) {
        var heavy = false;
        for (i = 0; i < 64; i++) { var qq = p.b[i]; if (qq && pc(qq) === us && pt(qq) !== 1 && pt(qq) !== 6) { heavy = true; break; } }
        if (heavy) {
          var sv = { turn:p.turn, ep:p.ep, wK:p.cas.wK, wQ:p.cas.wQ, bK:p.cas.bK, bQ:p.cas.bQ, half:p.half };
          p.turn = us === "w" ? "b" : "w"; p.ep = -1;
          var R0 = 3 + Math.floor(depth/6); if (R0 > depth-1) R0 = depth-1;
          var ns0 = -ab(depth-1-R0, -beta, -beta+1, ply+1, false, -1);
          p.turn=sv.turn; p.ep=sv.ep; p.cas.wK=sv.wK; p.cas.wQ=sv.wQ; p.cas.bK=sv.bK; p.cas.bQ=sv.bQ; p.half=sv.half;
          if (stop) return 0;
          if (ns0 >= beta) return beta;
        }
      }
      var M = gen(p); order(M, ttm, ply, prev);
      var best = -INF, bm = null, n = 0, ao = alpha, fl = 2;
      for (i = 0; i < M.length; i++) {
        var m = M[i], quiet = !m.captured && !m.promotion;
        if (!chk && n > 0 && depth <= 6 && ply > 0) {
          if (quiet && depth <= 3 && i >= 4 + 3*depth) continue;
          if (quiet && depth <= 4 && hist[m.from*64+m.to] < -2200*depth) continue;
          if (m.captured && depth <= 5 && seeGain(p, m) < -50*depth) continue;
        }
        if (!chk && quiet && depth <= 2 && n > 0 && seD && se + 120 + 60*depth <= alpha) continue;
        var u = doMove(p, m);
        if (inCheck(p, us)) { undoMove(p, m, u); continue; }
        n++;
        var s, hx = m.from*64+m.to;
        if (n === 1) s = -ab(depth-1, -beta, -alpha, ply+1, true, hx);
        else {
          var R = 0;
          if (depth >= 3 && i >= 3 && quiet && !chk) { R = RED[Math.min(depth,63)][Math.min(i+1,63)]; if (R > depth-2) R = depth-2; if (R < 0) R = 0; }
          s = -ab(depth-1-R, -alpha-1, -alpha, ply+1, true, hx);
          if (s > alpha && R > 0) s = -ab(depth-1, -alpha-1, -alpha, ply+1, true, hx);
          if (s > alpha && s < beta) s = -ab(depth-1, -beta, -alpha, ply+1, true, hx);
        }
        undoMove(p, m, u);
        if (stop) return 0;
        if (s > best) { best = s; bm = m; }
        if (s > alpha) { alpha = s; fl = 0; }
        if (alpha >= beta) {
          fl = 1;
          if (quiet) {
            var K = kill[ply] || []; K[1] = K[0]; K[0] = m; kill[ply] = K;
            if (hist[hx] > 2e9) hist.fill(0);
            hist[hx] += depth*depth;
            if (prev >= 0) counter[prev] = hx;
          }
          break;
        }
      }
      if (n === 0) return chk ? -MATE + ply : 0;
      if (best <= ao) fl = 2; else if (best >= beta) fl = 1; else fl = 0;
      var st = best;
      if (st > MATE-2000) st += ply; else if (st < -MATE+2000) st -= ply;
      if (TT.size > 500000) TT.clear();
      TT.set(k, { depth: depth, score: st, flag: fl, best: bm });
      return best;
    }

    var us = p.turn, root = [], MG = gen(p), i, u, m;
    for (i = 0; i < MG.length; i++) { m = MG[i]; u = doMove(p, m); if (!inCheck(p, us)) root.push(m); undoMove(p, m, u); }
    if (!root.length) return { uci: null, score: inCheck(p, us) ? -MATE : 0, depth: 0, nodes: nodes, ms: now(), pv: [], second: 0 };
    var rk = key(p), re = TT.get(rk), rtm = re ? re.best : null;
    order(root, rtm, 0, -1);
    if (root.length === 1) return { uci: uci(root[0]), score: 0, depth: 1, nodes: nodes, ms: now(), pv: [uci(root[0])], second: 0, only: true };
    var best = root[0], bs = 0, done = 0, last = null, d;
    for (d = 1; d <= maxD; d++) {
      var A = -INF, B = INF;
      if (d >= 4 && Math.abs(bs) < MATE-200) { A = bs - 28; B = bs + 28; }
      var lb = null, ls = -INF, scores = [], pass = 0;
      while (pass < 4) {
        lb = null; ls = -INF; scores = []; var la = A;
        for (i = 0; i < root.length; i++) {
          m = root[i]; u = doMove(p, m);
          var s;
          if (lb === null) s = -ab(d-1, -B, -la, 1, true, m.from*64+m.to);
          else {
            s = -ab(d-1, -la-1, -la, 1, true, m.from*64+m.to);
            if (s > la && s < B && !stop) s = -ab(d-1, -B, -la, 1, true, m.from*64+m.to);
          }
          undoMove(p, m, u);
          if (stop) break;
          scores.push({ m: m, s: s });
          if (s > ls) { ls = s; lb = m; }
          if (s > la) la = s;
        }
        if (stop || !lb) break;
        if (ls <= A && A > -INF) { A = Math.max(-INF, A-56); B = Math.max(B, A+56); pass++; continue; }
        if (ls >= B && B < INF) { B = Math.min(INF, B+56); pass++; continue; }
        break;
      }
      if (!lb) break;
      best = lb; bs = ls; done = d; last = scores.slice();
      root = scores.slice().sort(function(a,b){ return b.s - a.s; }).map(function(x){ return x.m; });
      if (onInfo) onInfo({ depth: d, score: bs, nodes: nodes, ms: now(), pv: [] });
      if (stop || Math.abs(bs) > MATE-200 || now() > limit*0.6) break;
    }
    var chosen = best, second = bs;
    if (last && last.length > 1) {
      var so = last.slice().sort(function(a,b){ return b.s - a.s; });
      second = so[1] ? so[1].s : bs;
      if (Math.abs(bs) < MATE-200 && matNet(p, chosen) < 0) {
        var alt = null, aN = -INF, aS = -INF;
        for (var j = 0; j < so.length && j < 24; j++) {
          var y = so[j]; if (y.s < bs - 150) continue;
          var yn = matNet(p, y.m); if (yn < 0) continue;
          if (yn > aN || (yn === aN && y.s > aS)) { alt = y.m; aN = yn; aS = y.s; }
        }
        if (alt) { chosen = alt; bs = aS; }
      }
    }
    var cp = mk(snap(p)); doMove(cp, chosen);
    var guard = 0, pv = [uci(chosen)];
    while (guard++ < (done||1) + 4) {
      var kk = key(cp), ee = TT.get(kk); if (!ee || !ee.best) break;
      var lg = legal(cp), found = null, z;
      for (z = 0; z < lg.length; z++)
        if (lg[z].from === ee.best.from && lg[z].to === ee.best.to && (lg[z].promotion||0) === (ee.best.promotion||0)) { found = lg[z]; break; }
      if (!found) break;
      pv.push(uci(found)); doMove(cp, found);
    }
    return { uci: uci(chosen), score: bs, depth: done||1, nodes: nodes, ms: now(), pv: pv, mat: matNet(p, chosen), second: second };
  }

  function search(p, o, onInfo) {
    var r = null;
    try { r = rawSearch(p, o || {}, onInfo); } catch (e) { r = null; }
    if (r && r.uci) return r;
    try { return quick(p); } catch (e2) { return { uci: null, score: 0, depth: 0, nodes: 0, ms: 0, pv: [], second: 0 }; }
  }

  return {
    VAL: VAL, newPos: newPos, mk: mk, snap: snap, key: key, pt: pt, pc: pc,
    sqName: sqName, sqIndex: sqIndex, legal: legal, doMove: doMove, undoMove: undoMove,
    inCheck: inCheck, findKing: findKing, toFEN: toFEN, fromFEN: fromFEN, uci: uci,
    toSAN: toSAN, parseSAN: parseSAN, perft: perft, search: search, quick: quick,
    evalWhite: evalWhite, evalSide: evalSide, hangingLoss: hangingLoss, seeGain: seeGain, matNet: matNet,
    see: see, attackersTo: attackersTo
  };
}

var CORE = VoCore();
var WK = null, jobs = new Map(), jid = 0;
function flushJobs() {
  jobs.forEach(function (j) { clearTimeout(j.to); try { j.res(j.fb()); } catch (e) {} });
  jobs.clear();
}
try {
  var glue = 'var C=(' + VoCore.toString() + ')();' +
    'self.onmessage=function(e){var d=e.data,r;' +
    'if(d.t==="p"){self.postMessage({id:d.id,t:"d",r:{n:C.perft(C.fromFEN(d.fen),d.d)}});return;}' +
    'try{r=C.search(C.mk(d.p),d.o,function(i){self.postMessage({id:d.id,t:"i",i:i})})}' +
    'catch(x){r=C.quick(C.mk(d.p))}' +
    'self.postMessage({id:d.id,t:"d",r:r})};';
  WK = new Worker(URL.createObjectURL(new Blob([glue], { type: "text/javascript" })));
  WK.onmessage = function (e) {
    var d = e.data, j = jobs.get(d.id); if (!j) return;
    if (d.t === "i") { if (j.info) j.info(d.i); return; }
    jobs.delete(d.id); clearTimeout(j.to); j.res(d.r);
  };
  WK.onerror = function () { WK = null; flushJobs(); };
} catch (e) { WK = null; }

function calc(p, opts, info) {
  var o = Object.assign({ depth: 14, time: 2200, trade: 70, tactics: true }, opts || {});
  var st = CORE.snap(p);
  var fb = function () { return CORE.search(CORE.mk(st), Object.assign({}, o, { time: Math.min(o.time, 400), depth: 5 })); };
  if (WK) return new Promise(function (res) {
    var id = ++jid;
    var to = setTimeout(function () { jobs.delete(id); res(fb()); }, o.time + 7000);
    jobs.set(id, { res: function (r) { clearTimeout(to); res(r); }, info: info, to: to, fb: fb });
    try { WK.postMessage({ id: id, p: st, o: o }); }
    catch (e) { jobs.delete(id); clearTimeout(to); res(fb()); }
  });
  return new Promise(function (res) {
    setTimeout(function () { res(CORE.search(CORE.mk(st), Object.assign({}, o, { time: Math.min(o.time, 500) }), info)); }, 8);
  });
}
function perft(fen, d) {
  if (!WK) return Promise.resolve(CORE.perft(CORE.fromFEN(fen), d));
  return new Promise(function (res) {
    var id = ++jid;
    var fb = function () { return { n: CORE.perft(CORE.fromFEN(fen), Math.min(d, 3)) }; };
    var to = setTimeout(function () { jobs.delete(id); res(CORE.perft(CORE.fromFEN(fen), Math.min(d, 3))); }, 12000);
    jobs.set(id, { res: function (r) { clearTimeout(to); res(r.n); }, info: null, to: to, fb: fb });
    try { WK.postMessage({ id: id, t: "p", fen: fen, d: d }); }
    catch (e) { jobs.delete(id); clearTimeout(to); res(0); }
  });
}

global.VoCore = VoCore;
global.VoEngine = { name: "Vorty", version: "6.0", core: CORE, calc: calc, perft: perft, ready: true, worker: !!WK };
global.Vorty = global.VoEngine;
})(typeof window !== "undefined" ? window : this);
