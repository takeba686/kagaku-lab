/* 化学：くわしい解説（yuki・後半）　有機の反応式ステージ yuki-r0〜yuki-r10
   反応機構は「段階ごとのフレーム」で書き、mech() が原子の移動・結合の組みかえ・巻き矢印をアニメーションする。
   フレーム：{ s:段階の見出し, t:下の説明, a:{id:[x,y,'ラベル',色]}, b:[[id,id,次数]], c:[[始点,終点,曲がり,'h'=片羽]],
             q:{id:電荷}, l:{id:[非共有電子対の角度°]}, r:{id:不対電子の角度°}, o:[[円の中心x,y,半径]], x:[[x,y,'文字',色,大きさ,揃え]] }
   始点・終点：'A'=原子, 'A-B'=2原子の中点, 'A@角度'=原子のまわり, [x,y]=座標。座標は幅 340 を基準に書く。 */
(() => {
const ez = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const lerp = (a, b, f) => a + (b - a) * f;
const FONT = '"M PLUS Rounded 1c","Hiragino Sans",sans-serif';
const CK = (g, k) => !k ? g.c.ink : (g.c[k] || k);
function alpha(g, a, fn) { if (a <= 0.01) return; const k = g.ctx; k.save(); k.globalAlpha *= Math.min(1, a); fn(); k.restore(); }
function tw(g, s, size, b) { const k = g.ctx; k.save(); k.font = `${b ? 800 : 500} ${size}px ${FONT}`; const w = k.measureText(s).width; k.restore(); return w; }
function lines(g, s, mw, size, b) {
  const out = []; let line = '';
  for (const ch of s) {
    if (ch === '\n') { out.push(line); line = ''; continue; }
    const t = line + ch;
    if (line && tw(g, t, size, b) > mw && !'、。）」・ ,.'.includes(ch)) { out.push(line); line = ch; } else line = t;
  }
  if (line) out.push(line); return out;
}
function wrap(g, s, x, y, mw, o = {}) { const size = o.size || 12, lh = o.lh || size + 4; lines(g, s, mw, size, o.b).forEach((l, i) => g.text(l, x, y + i * lh, { ...o, size })); }
function elemCol(s) { if (!s) return ''; if (/^Na|^K|^Ca|^Hg|^Cu|^Ag|^Fe|^Pd|^Sn/.test(s)) return 'mut'; if (/^Cl/.test(s)) return 'a3'; if (/^Br|^I/.test(s)) return 'a4'; if (/^N/.test(s)) return 'a2'; if (/^H?O|^HO/.test(s)) return 'ng'; return ''; }
function bond(g, a, b, n, col, w) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, px = -dy / L, py = dx / L;
  if (n === 0.5) { g.line(a[0], a[1], b[0], b[1], col, w || 1.6, [3, 3]); return; }
  const offs = n === 2 ? [-2.6, 2.6] : n === 3 ? [-4.2, 0, 4.2] : [0];
  offs.forEach(o => g.line(a[0] + px * o, a[1] + py * o, b[0] + px * o, b[1] + py * o, col, w || 1.6));
}
function atomL(g, x, y, s, col, size) { if (!s) return; size = size || 14; const w = tw(g, s, size, 1); g.rect(x - w / 2 - 2, y - size / 2 - 1, w + 4, size + 2, g.c.bg); g.text(s, x, y + 1, { al: 'center', bl: 'middle', size, b: 1, col }); }
function rad(g, s, ang) { const w = s ? tw(g, s, 14, 1) : 0, a = ang * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a); return [c, sn, s ? Math.abs(c) * (w / 2 + 5) + Math.abs(sn) * 11 : 7]; }
function lp(g, x, y, s, ang, col) { const [c, sn, r] = rad(g, s, ang); const cx = x + c * r, cy = y + sn * r; g.circle(cx - sn * 2.7, cy + c * 2.7, 1.7, col); g.circle(cx + sn * 2.7, cy - c * 2.7, 1.7, col); }
function dot(g, x, y, s, ang, col) { const [c, sn, r] = rad(g, s, ang); g.circle(x + c * r, y + sn * r, 2.4, col); }
function chg(g, x, y, s, col) {
  if (s[0] === 'δ') { g.text(s, x, y, { size: 11, col, al: 'center', bl: 'middle', b: 1 }); return; }
  g.circle(x, y, 5.5, g.c.bg, col, 1.2); g.line(x - 3, y, x + 3, y, col, 1.4); if (s === '+') g.line(x, y - 3, x, y + 3, col, 1.4);
}
function curl(g, p1, p2, bend, col, pr, half, s1, s2) {
  const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2, dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy) || 1;
  const cx = mx - dy / L * bend, cy = my + dx / L * bend;
  const sh = (p, d) => { const vx = cx - p[0], vy = cy - p[1], l = Math.hypot(vx, vy) || 1; return [p[0] + vx / l * d, p[1] + vy / l * d]; };
  const a = sh(p1, s1 || 0), b = sh(p2, s2 || 0);
  const Q = t => [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * cx + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * cy + t * t * b[1]];
  const ctx = g.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath();
  const N = 28; for (let i = 0; i <= N * pr; i++) { const q = Q(i / N); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke();
  if (pr >= .98) { const e = Q(1), d = Q(.86), an = Math.atan2(e[1] - d[1], e[0] - d[0]); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(e[0] - 8 * Math.cos(an - .45), e[1] - 8 * Math.sin(an - .45)); if (half) ctx.lineTo(e[0] - 5 * Math.cos(an), e[1] - 5 * Math.sin(an)); else ctx.lineTo(e[0] - 8 * Math.cos(an + .45), e[1] - 8 * Math.sin(an + .45)); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
/* 段階ラベル（色帯＋見出し） */
function head(g, tag, title) {
  const w = tw(g, tag, 12, 1) + 10; g.rect(4, 4, w, 18, g.c.fc); g.text(tag, 9, 17, { size: 12, b: 1, col: '#fff' });
  if (title) { const L = lines(g, title, g.W - w - 16, 12, 1); g.text(L[0] + (L.length > 1 ? '…' : ''), w + 10, 17, { size: 12, b: 1 }); }
}
function caption(g, s, col) { if (!s) return; const L = lines(g, s, g.W - 16, 12); const y0 = g.H - 9 - (L.length - 1) * 15; L.forEach((l, i) => g.text(l, 8, y0 + i * 15, { size: 12, col: col || g.c.mut })); }
/* ベンゼン環の原子（id: p0〜p5）。rot=-90 で p0 が真上、時計回り */
function hex(p, cx, cy, r, rot) { const o = {}; rot = rot == null ? -90 : rot; for (let i = 0; i < 6; i++) { const a = (rot + 60 * i) * Math.PI / 180; o[p + i] = [cx + r * Math.cos(a), cy + r * Math.sin(a), '']; } return o; }
function kek(p, dbl) { const b = []; for (let i = 0; i < 6; i++) b.push([p + i, p + ((i + 1) % 6), dbl.includes(i) ? 2 : 1]); return b; }
/* フレームを補間して描く */
function mech(g, F, o = {}) {
  const D = o.dur || 3.8, n = F.length - 1, hold = o.hold || 3, tot = n * D + hold;
  const T = g.t % tot; let k = Math.floor(T / D), f = T / D - k; if (k >= n) { k = n; f = 0; }
  const A = F[k], B = F[Math.min(n, k + 1)], m = k < n ? ez((f - .55) / .3) : 0, c = g.c, ctx = g.ctx;
  ctx.save(); ctx.translate((g.W - 340) / 2, o.dy || 0);
  const P = {}, al = {}, Aa = A.a, Ba = B.a;
  new Set([...Object.keys(Aa), ...Object.keys(Ba)]).forEach(id => { const a = Aa[id], b = Ba[id]; if (a && b) { P[id] = [lerp(a[0], b[0], m), lerp(a[1], b[1], m)]; al[id] = 1; } else if (a) { P[id] = [a[0], a[1]]; al[id] = 1 - m; } else { P[id] = [b[0], b[1]]; al[id] = m; } });
  const bm = fr => { const r = {}; (fr.b || []).forEach(([x, y, nn]) => r[x < y ? x + '|' + y : y + '|' + x] = nn); return r; };
  const BA = bm(A), BB = bm(B);
  new Set([...Object.keys(BA), ...Object.keys(BB)]).forEach(key => {
    const [x, y] = key.split('|'), na = BA[key] || 0, nb = BB[key] || 0; if (!P[x] || !P[y]) return;
    if (na === nb) alpha(g, Math.min(al[x], al[y]), () => bond(g, P[x], P[y], na, c.ink));
    else { if (na) alpha(g, 1 - m, () => bond(g, P[x], P[y], na, c.ink)); if (nb) alpha(g, m, () => bond(g, P[x], P[y], nb, c.ink)); }
  });
  const same = (u, v) => JSON.stringify(u) === JSON.stringify(v);
  const both = (ua, ub, fn) => { if (ua != null && same(ua, ub)) fn(ua, 1); else { if (ua != null) alpha(g, 1 - m, () => fn(ua, 1)); if (ub != null) alpha(g, m, () => fn(ub, 1)); } };
  /* 芳香環の円・補助の文字 */
  const ex = (fa, fb, fn) => { const xa = fa || [], xb = fb || []; xa.forEach(it => xb.some(v => same(v, it)) ? fn(it) : alpha(g, 1 - m, () => fn(it))); xb.forEach(it => xa.some(v => same(v, it)) || alpha(g, m, () => fn(it))); };
  ex(A.o, B.o, it => g.circle(it[0], it[1], it[2], null, it[3] ? CK(g, it[3]) : c.ink, 1.5));
  const lab = id => { const a = Aa[id] || Ba[id]; return a; };
  Object.keys(P).forEach(id => {
    const a = Aa[id], b = Ba[id], la = a && a[2], lb = b && b[2];
    const draw = (t, ck, aa) => alpha(g, aa, () => atomL(g, P[id][0], P[id][1], t, CK(g, ck || elemCol(t)), (a || b)[4]));
    if (a && b && la === lb && a[3] === b[3]) draw(la, a[3], 1);
    else { if (a) draw(la, a[3], 1 - m); if (b) draw(lb, b[3], m); }
  });
  const sOf = id => { const a = Aa[id] || Ba[id]; return m > .5 && Ba[id] ? Ba[id][2] : a[2]; };
  const each = (key, fn) => { const ka = A[key] || {}, kb = B[key] || {}; new Set([...Object.keys(ka), ...Object.keys(kb)]).forEach(id => { if (!P[id]) return; const u = ka[id], v = kb[id]; const ok = (val, aa) => alpha(g, aa, () => fn(id, val)); if (u != null && same(u, v)) ok(u, Math.min(1, al[id] * 1)); else { if (u != null) ok(u, 1 - m); if (v != null) ok(v, m); } }); };
  each('l', (id, v) => v.forEach(an => lp(g, P[id][0], P[id][1], sOf(id), an, c.ink)));
  each('r', (id, v) => dot(g, P[id][0], P[id][1], sOf(id), v, c.acc));
  each('q', (id, v) => { const s = Array.isArray(v) ? v[0] : v, w = sOf(id) ? tw(g, sOf(id), 14, 1) : 0; const dx = Array.isArray(v) ? v[1] : w / 2 + 6, dy = Array.isArray(v) ? v[2] : -9; chg(g, P[id][0] + dx, P[id][1] + dy, s, s.includes('+') ? c.ng : c.a2); });
  ex(A.x, B.x, it => g.text(it[2], it[0], it[1], { col: CK(g, it[3]), size: it[4] || 12, al: it[5] || 'center', b: 1 }));
  /* 巻き矢印 */
  if (k < n && A.c) {
    const pt = s => { if (Array.isArray(s)) return [s, 0]; if (s.includes('@')) { const [id, an] = s.split('@'); const [cc, sn, r] = rad(g, sOf(id), +an); return [[P[id][0] + cc * (r + 2), P[id][1] + sn * (r + 2)], 0]; } if (s.includes('-')) { const [x, y] = s.split('-'); return [[(P[x][0] + P[y][0]) / 2, (P[x][1] + P[y][1]) / 2], 0]; } return [P[s], sOf(s) ? 11 : 4]; };
    const pr = ez(f / .42);
    alpha(g, 1 - m, () => A.c.forEach(([s1, s2, bend, fl]) => { const [p1, d1] = pt(s1), [p2, d2] = pt(s2); curl(g, p1, p2, bend || 0, fl && fl.includes('x') ? c.mut : c.a4, pr, fl && fl.includes('h'), d1, d2); }));
  }
  ctx.restore();
  head(g, k < n ? `段階${k + 1}/${n}` : (o.end || '結果'), k < n ? A.s : F[n].s);
  caption(g, k < n ? A.t : F[n].t);
}
const SIM = (h, cap, F, o) => ({ h, cap, draw(g) { mech(g, typeof F === 'function' ? F(g) : F, o); } });
/* pKa のはしご：強い酸 → 弱い酸の共役塩基へ H⁺ が移るか */
function pkaSim(items, cases, o) {
  return { h: o.h || 250, cap: o.cap, params: [{ k: 'c', l: '組み合わせ', min: 1, max: cases.length, step: 1, v: 1 }], draw(g) {
    const { c, H, W } = g, cs = cases[Math.round(g.p.c) - 1], A = items[cs[0]], B = items[cs[1]];
    const y0 = 40, y1 = H - 24, Y = k => y0 + (y1 - y0) * (k - o.min) / (o.max - o.min), ax = 36;
    g.line(ax, y0 - 8, ax, y1 + 8, c.mut, 1.5);
    g.text('pKa 小＝強い酸', 6, 30, { size: 11, col: c.mut }); g.text('pKa 大＝弱い酸', 6, H - 6, { size: 11, col: c.mut });
    const L = Object.keys(items).map(id => ({ id, y: Y(items[id].k), ly: Y(items[id].k) })).sort((a, b) => a.y - b.y);
    for (let it = 0; it < 30; it++) for (let i = 1; i < L.length; i++) { const d = L[i].ly - L[i - 1].ly; if (d < 13) { L[i].ly += (13 - d) / 2; L[i - 1].ly -= (13 - d) / 2; } }
    L.forEach(e => { const it = items[e.id], hl = e.id === cs[0] ? c.acc : e.id === cs[1] ? c.a2 : null;
      g.line(ax - 4, e.y, ax + 4, e.y, hl || c.mut, hl ? 2.5 : 1.2); g.line(ax + 4, e.y, ax + 9, e.ly, c.line, 1);
      g.text(`${it.a}  ${it.k}`, ax + 11, e.ly + 4, { size: 11, col: hl || c.ink, b: !!hl }); });
    const X0 = 174, X1 = W - 40, yb = 104, u = (g.t % 4.5) / 4.5, d = B.k - A.k, okR = d > 0;
    wrap(g, cs[2], X0 - 10, 16, W - X0 + 4, { size: 12, b: 1 });
    const tr = ez((u - .25) / .35), back = okR ? 0 : ez((u - .65) / .25), pos = okR ? tr : Math.min(tr, .5) * (1 - back);
    const done = okR && tr >= 1;
    g.circle(X0 + 10, yb, 15, null, c.acc, 2); g.circle(X1 - 4, yb, 15, null, c.a2, 2);
    g.text(done ? A.b : A.a, X0 + 10, yb + 32, { al: 'center', size: 12, b: 1, col: c.acc });
    g.text(done ? B.a : B.b, X1 - 4, yb + 32, { al: 'center', size: 12, b: 1, col: c.a2 });
    const hx = lerp(X0 + 10, X1 - 4, pos), hy = yb - Math.sin(pos * Math.PI) * 26;
    g.circle(hx, hy, 9, c.fc); g.text('H⁺', hx, hy + 4, { al: 'center', size: 11, b: 1, col: '#fff' });
    g.text(`pKa ${A.k} → ${B.k}`, X0 - 8, yb + 62, { size: 12 });
    g.text(`K ≈ 10の${d >= 0 ? '' : '−'}${Math.abs(d).toFixed(1)}乗`, X0 - 8, yb + 80, { size: 12, b: 1 });
    g.text(okR ? (d > 2 ? '右へほぼ完全に進む' : '右へ進む') : (d > -1 ? 'ほとんど進まない' : '進まない'), X0 - 8, yb + 98, { size: 13, b: 1, col: okR ? c.ok : c.ng });
  } };
}

/* ================= r0 アルカンとアルケン ================= */
const R0a = [
  { s: '開始：光で Cl–Cl が切れる', a: { Cl1: [110, 104, 'Cl'], Cl2: [160, 104, 'Cl'], C: [272, 106, 'C'], Ha: [226, 106, 'H'], Hb: [272, 70, 'H'], Hc: [306, 106, 'H'], Hd: [272, 142, 'H'] },
    b: [['Cl1', 'Cl2', 1], ['C', 'Ha', 1], ['C', 'Hb', 1], ['C', 'Hc', 1], ['C', 'Hd', 1]], c: [['Cl1-Cl2', 'Cl1', 22, 'h'], ['Cl1-Cl2', 'Cl2', -22, 'h']],
    x: [[135, 60, 'hν（光）', 'acc', 13]], t: 'Cl–Cl の結合は 243 kJ/mol と弱く、光1粒で切れる。電子は1個ずつ両方へ分かれる（均等開裂）。' },
  { s: '成長①：Cl· が H を引き抜く', a: { Cl1: [46, 150, 'Cl'], Cl2: [168, 106, 'Cl'], C: [272, 106, 'C'], Ha: [222, 106, 'H'], Hb: [272, 70, 'H'], Hc: [306, 106, 'H'], Hd: [272, 142, 'H'] }, r: { Cl1: 0, Cl2: 0 },
    b: [['C', 'Ha', 1], ['C', 'Hb', 1], ['C', 'Hc', 1], ['C', 'Hd', 1]], c: [['Cl2@0', 'Cl2-Ha', -16, 'h'], ['C-Ha', 'Cl2-Ha', -16, 'h'], ['C-Ha', 'C', 16, 'h']],
    t: 'Cl· は電子が1個足りず不安定。C–H の電子1個とペアを作って H–Cl（432 kJ/mol）になり、C 側に電子が1個残る。' },
  { s: '成長②：·CH₃ が Cl₂ から Cl を奪う', a: { Cl1: [30, 64, 'Cl'], Cl2: [40, 180, 'Cl'], Ha: [76, 180, 'H'], C: [276, 106, 'C'], Hb: [276, 70, 'H'], Hc: [310, 106, 'H'], Hd: [276, 142, 'H'], Cl3: [140, 106, 'Cl'], Cl4: [196, 106, 'Cl'] },
    r: { Cl1: 0, C: 180 }, b: [['Cl2', 'Ha', 1], ['Cl3', 'Cl4', 1], ['C', 'Hb', 1], ['C', 'Hc', 1], ['C', 'Hd', 1]],
    c: [['C@180', 'C-Cl4', 16, 'h'], ['Cl3-Cl4', 'C-Cl4', 16, 'h'], ['Cl3-Cl4', 'Cl3', -16, 'h']],
    t: 'メチルラジカルは次の Cl₂ にぶつかり、Cl 原子を1個奪って CH₃Cl になる。' },
  { s: 'Cl· が再生 → 成長①へ戻る（連鎖）', a: { Cl1: [30, 64, 'Cl'], Cl2: [40, 180, 'Cl'], Ha: [76, 180, 'H'], C: [276, 106, 'C'], Hb: [276, 70, 'H'], Hc: [310, 106, 'H'], Hd: [276, 142, 'H'], Cl3: [140, 106, 'Cl'], Cl4: [236, 106, 'Cl'] },
    r: { Cl1: 0, Cl3: 0 }, b: [['Cl2', 'Ha', 1], ['Cl4', 'C', 1], ['C', 'Hb', 1], ['C', 'Hc', 1], ['C', 'Hd', 1]],
    x: [[140, 142, 'この Cl· が次の CH₄ へ', 'acc', 12]], t: '1個の Cl· が何千回も反応をくり返す。止まるのは Cl· + Cl· → Cl₂ のようにラジカルどうしが出会ったとき。' }];
const R0b = [
  { s: 'π電子が Br を攻撃', a: { C1: [130, 140, 'C'], C2: [180, 140, 'C'], H1: [106, 120, 'H'], H2: [106, 162, 'H'], H3: [204, 120, 'H'], H4: [204, 162, 'H'], Ba: [155, 94, 'Br'], Bb: [155, 52, 'Br'] },
    b: [['C1', 'C2', 2], ['C1', 'H1', 1], ['C1', 'H2', 1], ['C2', 'H3', 1], ['C2', 'H4', 1], ['Ba', 'Bb', 1]], q: { Ba: ['δ+', -20, 0], Bb: ['δ−', -20, 0] },
    c: [['C1-C2', 'Ba', -20], ['Ba-Bb', 'Bb', 20]], t: 'Br₂ が π 電子に近づくと分極し（δ+／δ−）、π 電子が δ+ 側の Br を攻撃。Br–Br の電子対は δ− 側へ。' },
  { s: 'Br⁻ が反対側から攻撃', a: { C1: [130, 140, 'C'], C2: [180, 140, 'C'], H1: [106, 120, 'H'], H2: [106, 162, 'H'], H3: [204, 120, 'H'], H4: [204, 162, 'H'], Ba: [155, 102, 'Br'], Bb: [226, 194, 'Br'] },
    b: [['C1', 'C2', 1], ['C1', 'H1', 1], ['C1', 'H2', 1], ['C2', 'H3', 1], ['C2', 'H4', 1], ['Ba', 'C1', 1], ['Ba', 'C2', 1]], q: { Ba: '+', Bb: '−' }, l: { Bb: [0, 90, 180] },
    c: [['Bb@270', 'C2', 22], ['C2-Ba', 'Ba', -14]], t: 'ブロモニウムイオン（3員環）。Br⁻ は Br⁺ がふさいでいない裏側からしか近づけない。' },
  { s: '1,2-ジブロモエタン（アンチ付加）', a: { C1: [130, 140, 'C'], C2: [180, 140, 'C'], H1: [100, 140, 'H'], H2: [130, 174, 'H'], H3: [180, 106, 'H'], H4: [210, 140, 'H'], Ba: [112, 108, 'Br'], Bb: [200, 172, 'Br'] },
    b: [['C1', 'C2', 1], ['C1', 'H1', 1], ['C1', 'H2', 1], ['C2', 'H3', 1], ['C2', 'H4', 1], ['Ba', 'C1', 1], ['Bb', 'C2', 1]],
    x: [[270, 110, 'Br₂ の赤褐色が', 'a4', 12], [270, 126, '消える', 'a4', 12]], t: '2個の Br は二重結合の反対側に付く。赤褐色の Br₂ が消費されるので、不飽和結合の検出に使える。' }];

PDEEP.add('yuki-r0', {
  t: 'アルカンは置換、アルケンは付加。なぜ反応の型がちがうのか',
  sims: [SIM(230, 'メタンの光塩素化（ラジカル連鎖反応）。片羽の矢印は電子1個の動き。光が必要なのは最初の Cl–Cl を切る段階だけで、あとは Cl· が再生して連鎖が続く。', R0a, { end: '連鎖' }),
    SIM(260, 'エチレンへの Br₂ 付加。π 電子が求電子剤 Br を攻撃してブロモニウムイオンができ、Br⁻ が裏側から攻撃する（アンチ付加）。', R0b, { end: '生成物' })],
  b: `
<h4>アルカンには「攻めどころ」がない</h4>
<p>アルカンは C–C と C–H の σ 結合だけでできています。σ 結合の電子は2つの原子核の間にしっかり収まっていて、C と H の電気陰性度もほぼ同じ（2.6 と 2.2）なので、分子のどこにも電荷の偏りがありません。イオンや極性分子が近づいても反応のきっかけがないので、アルカンは酸・塩基・酸化剤（KMnO<sub>4</sub>）にも反応しません。</p>
<p>反応させるには、<b>電子を1個だけもつ非常に反応性の高い粒子（ラジカル）</b>を使うか、燃やしてしまうしかありません。</p>
<div class="eq">C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O</div>
<p>燃焼では C はすべて CO<sub>2</sub>、H はすべて H<sub>2</sub>O になるので、C<sub>n</sub>H<sub>2n+2</sub> に必要な O<sub>2</sub> は $n+\\frac{n+1}{2}=\\frac{3n+1}{2}$ です。</p>
<h4>光が必要な理由：ラジカル連鎖反応</h4>
<sim0>
<div class="key">CH<sub>4</sub> + Cl<sub>2</sub> → CH<sub>3</sub>Cl + HCl が<b>光で</b>進むのは、光が Cl–Cl 結合（243 kJ/mol）を均等に切って Cl· をつくるからです。Cl· が H を1個引き抜き、できた ·CH<sub>3</sub> が Cl<sub>2</sub> から Cl を奪うと Cl· が再生します。この2段階が鎖のようにくり返されるので「連鎖反応」とよびます。</div>
<p>生成した CH<sub>3</sub>Cl にも C–H が残っているので、Cl· はそれも攻撃します。だから CH<sub>2</sub>Cl<sub>2</sub>、CHCl<sub>3</sub>、CCl<sub>4</sub> まで混ざって進みます。Cl<sub>2</sub> を少なめにすれば一置換体の割合が増えます。</p>
<div class="uni"><b>結合エネルギーで見る</b>　成長①は C–H（435）を切って H–Cl（432）をつくるのでほぼ ±0、成長②は Cl–Cl（243）を切って C–Cl（約 350）をつくるので大きく発熱します。2段の合計 $\\Delta H\\approx -100$ kJ/mol。どちらの段階も障壁が小さいので、ラジカルが1個できれば連鎖が速く回ります。一方 Cl–Cl を切る開始段階だけは 243 kJ/mol 必要で、熱では数百℃が要ります。光（波長 約 490 nm 以下）なら1光子のエネルギー $E=\\frac{hc}{\\lambda}$ でこれを超えられるので、室温で反応が始まります。</div>
<h4>アルケンは π 電子が「むき出し」</h4>
<p>C=C は σ 結合1本と π 結合1本からできています。π 電子は分子平面の上下に雲のように広がっていて、σ 電子よりずっと外にあります。そのため、電子を欲しがる粒子（<b>求電子剤</b>：Br<sub>2</sub>、Cl<sub>2</sub>、H<sup>+</sup>）に攻撃されやすく、π 結合（約 270 kJ/mol）が開いて σ 結合が2本できる<b>付加反応</b>が起こります。σ 結合2本のほうが π 結合1本よりずっと安定なので、付加は発熱的に進みます。</p>
<sim1>
<div class="eq">CH<sub>2</sub>=CH<sub>2</sub> + Br<sub>2</sub> → CH<sub>2</sub>BrCH<sub>2</sub>Br</div>
<p>触媒なしで室温で進み、Br<sub>2</sub> の赤褐色が消えます。Cl<sub>2</sub> でも同じしくみで 1,2-ジクロロエタンができます。プロペンに付加すると CH<sub>2</sub>BrCHBrCH<sub>3</sub> の2位の C は H、CH<sub>3</sub>、CH<sub>2</sub>Br、Br の4種と結合するので不斉炭素原子になります。</p>
<h4>H<sub>2</sub>・H<sub>2</sub>O の付加と、HCl の脱離</h4>
<ul><li><b>H<sub>2</sub> の付加（Pt・Ni）</b>　H<sub>2</sub> は極性がなく π 電子を攻撃できません。金属表面に吸着させると H–H が切れて H 原子になり、表面に寝たアルケンへ同じ側から2個付きます。触媒は活性化エネルギーを下げるだけです。</li>
<li><b>H<sub>2</sub>O の付加（リン酸）</b>　水そのものは求電子剤になれません。酸の H<sup>+</sup> が π 電子に付いてカルボカチオンができ、そこへ水の O が攻撃し、最後に H<sup>+</sup> が外れます。H<sup>+</sup> は戻ってくるので触媒です。</li>
<li><b>CH<sub>2</sub>ClCH<sub>2</sub>Cl → CH<sub>2</sub>=CHCl + HCl</b>　付加の逆向き（脱離）です。脱離は1分子から2分子になるのでエントロピーが増え、$\\Delta G=\\Delta H-T\\Delta S$ の $-T\\Delta S$ が効く高温（約 500 ℃）ほど有利になります。</li></ul>
<h4>ヘキスト・ワッカー法</h4>
<div class="eq">CH<sub>2</sub>=CH<sub>2</sub> + PdCl<sub>2</sub> + H<sub>2</sub>O<br>→ CH<sub>3</sub>CHO + Pd + 2HCl<br>Pd + 2CuCl<sub>2</sub> → PdCl<sub>2</sub> + 2CuCl<br>2CuCl + 2HCl + ½O<sub>2</sub> → 2CuCl<sub>2</sub> + H<sub>2</sub>O</div>
<p>3式を足すと 2CH<sub>2</sub>=CH<sub>2</sub> + O<sub>2</sub> → 2CH<sub>3</sub>CHO になり、PdCl<sub>2</sub> と CuCl<sub>2</sub> は元に戻ります（どちらも触媒）。Pd<sup>2+</sup> が π 電子を引きつけて水を付け、途中で CH<sub>2</sub>=CH–OH に相当する形を経てアルデヒドになります。Pd が直接 O<sub>2</sub> と反応しにくいので、Cu が電子の運び役をしているのです。</p>
<h4>試験での使い方</h4>
<ul><li>「光」とあればラジカル置換（アルカン）か、ベンゼンへの付加。「触媒なし・脱色」なら付加。</li>
<li>燃焼の O<sub>2</sub> は $\\frac{3n+1}{2}$（アルカン）、$\\frac{3n}{2}$（アルケン）。</li>
<li>付加では二重結合の C に1個ずつ付く。生成物の不斉炭素も確認する。</li></ul>`
});
/* ================= r1 アルキン ================= */
const R1a = [
  { s: 'Hg²⁺ が三重結合を活性化し、水が攻撃', a: { Ha: [60, 116, 'H'], C1: [96, 116, 'C'], C2: [140, 116, 'C'], Hb: [176, 116, 'H'], Hg: [118, 66, 'Hg²⁺', 'a2'], O: [146, 180, 'O'], Hc: [116, 196, 'H'], Hd: [176, 196, 'H'] },
    b: [['Ha', 'C1', 1], ['C1', 'C2', 3], ['C2', 'Hb', 1], ['O', 'Hc', 1], ['O', 'Hd', 1]], l: { O: [235, 305] },
    c: [['C1-C2', 'Hg', 18], ['O@305', 'C2', -18]], t: 'Hg²⁺ が π 電子を引き寄せて C を δ+ にし、そこへ水の O の非共有電子対が攻撃する。' },
  { s: 'エノール → ケト形（互変異性）', a: { Ha: [88, 96, 'H'], C1: [110, 130, 'C'], C2: [150, 130, 'C'], Hb: [174, 104, 'H'], Hg: [300, 50, 'Hg²⁺', 'a2'], O: [176, 158, 'O'], Hc: [86, 160, 'H'], Hd: [208, 158, 'H'], Hx: [62, 196, 'H⁺'] },
    b: [['Ha', 'C1', 1], ['C1', 'C2', 2], ['C2', 'Hb', 1], ['C2', 'O', 1], ['O', 'Hd', 1], ['C1', 'Hc', 1]], l: { O: [90, 250] },
    c: [['O@250', 'C2-O', -14], ['C1-C2', 'Hx', 24], ['O-Hd', 'O', -16]], x: [[290, 76, 'ビニルアルコール', 'mut', 12]],
    t: 'ビニルアルコール（エノール形）。O の電子が押し出され、C=C の π 電子が H⁺ をつかむ。O–H の H⁺ は外れる。' },
  { s: 'アセトアルデヒド', a: { Ha: [88, 108, 'H'], C1: [110, 130, 'C'], C2: [150, 130, 'C'], Hb: [176, 152, 'H'], Hg: [300, 50, 'Hg²⁺', 'a2'], O: [164, 96, 'O'], Hc: [80, 144, 'H'], Hd: [250, 190, 'H⁺'], Hx: [104, 164, 'H'] },
    b: [['Ha', 'C1', 1], ['C1', 'C2', 1], ['C2', 'Hb', 1], ['C2', 'O', 2], ['C1', 'Hc', 1], ['C1', 'Hx', 1]], l: { O: [200, 340] },
    x: [[264, 120, 'ケト形が', 'ok', 12], [264, 136, '約 10⁶ 倍多い', 'ok', 12]], t: 'C=O（約 740 kJ/mol）は C=C（約 615）より強いので、ケト形のほうがずっと安定。' }];
const R1items = { H2O: { a: 'H₂O', b: 'OH⁻', k: 15.7 }, EtOH: { a: 'C₂H₅OH', b: 'C₂H₅O⁻', k: 16 }, Ac: { a: 'HC≡CH', b: 'HC≡C⁻', k: 25 }, NH3: { a: 'NH₃', b: 'NH₂⁻', k: 38 }, Et: { a: 'CH₂=CH₂', b: 'CH₂=CH⁻', k: 44 }, Me: { a: 'CH₄', b: 'CH₃⁻', k: 50 } };
PDEEP.add('yuki-r1', {
  t: 'アルキンに付加するとき、なぜ「ビニル」で止まり、水だけはアルデヒドになるのか',
  sims: [SIM(250, 'アセチレンの水和。いったんビニルアルコール（エノール）ができるが、H が O から C へ移ってアセトアルデヒド（ケト形）になる。', R1a, { end: '生成物' }),
    pkaSim(R1items, [['H2O', 'Ac', 'アセチリドイオン + 水'], ['Ac', 'NH3', 'アセチレン + NH₂⁻'], ['Ac', 'H2O', 'アセチレン + OH⁻'], ['Et', 'NH3', 'エチレン + NH₂⁻']],
      { min: 10, max: 52, cap: '酸の強さのはしご。H⁺ は pKa の小さい酸から、pKa の大きい酸の共役塩基へ移る。アセチレンの C–H は sp 混成で、エチレン・メタンの C–H よりずっと酸性が強い。' })],
  b: `
<h4>三重結合＝σ 1本 ＋ π 2本</h4>
<p>C≡C の2本の π 結合は、それぞれアルケンと同じように求電子剤に攻撃されます。1回付加すると C=C（ビニル基 CH<sub>2</sub>=CH–）が残ります。触媒と量を調節すれば1回目で止められるので、アセチレンは「ビニル化合物の素」になります。</p>
<div class="key">H–X が付加するとき、<b>H は一方の C に、X は他方の C に</b>付きます。切れるのは H–X の結合なので、X は「H とつながっていた原子」で C と結合します。<br>
・HCl → CH<sub>2</sub>=CHCl（Cl で結合）<br>
・HCN → CH<sub>2</sub>=CHCN（H–C≡N の C で結合）<br>
・CH<sub>3</sub>COOH → CH<sub>2</sub>=CH–O–COCH<sub>3</sub>（H が付いていたのは O なので <b>O 側で</b>結合）</div>
<p>酢酸ビニルを「CH<sub>2</sub>=CH–COOCH<sub>3</sub>」と書くのはよくある誤りです（それはアクリル酸メチル）。</p>
<h4>水を付加するとアルデヒドになる理由</h4>
<p>水も H–OH として付加し、まず CH<sub>2</sub>=CH–OH（ビニルアルコール）ができます。しかし C=C に OH が直接付いた形（<b>エノール</b>）は不安定で、H が O から C へ移ってアセトアルデヒドになります。</p>
<sim0>
<div class="eq">CH≡CH + H<sub>2</sub>O → [CH<sub>2</sub>=CH–OH] → CH<sub>3</sub>CHO</div>
<div class="uni"><b>ケト–エノール互変異性</b>　H の位置と二重結合の位置だけが違う2つの構造が、平衡で行き来する現象です。ケト形は C–C・C=O・C–H、エノール形は C=C・C–O・O–H をもちます。O–H（463 kJ/mol）は C–H（413）より強いものの、C=O（約 740）が強すぎるので、結合エネルギーの合計はケト形が約 60 kJ/mol 大きくなります（実測の差は約 35 kJ/mol）。$K=e^{-\\Delta G/RT}$ に入れると、アセトアルデヒドではエノールはおよそ 100 万分の1しか存在しません。酸や塩基があると H<sup>+</sup> の受け渡しが速くなり、すぐに平衡に達します。<br>
同じ理由で「ビニルアルコール」は単量体として取り出せず、ポリビニルアルコールはポリ酢酸ビニルのけん化でつくります（→ 高分子）。</div>
<p>触媒の Hg<sup>2+</sup> は π 電子を強く引きつけて C を δ+ にし、弱い求核剤である水の攻撃を助けます。水俣病は、この反応でアセトアルデヒドをつくる工場から出たメチル水銀が原因でした。現在はエチレンのワッカー酸化（→ アルカンとアルケン）が使われます。</p>
<h4>工業的製法がアセチレンから離れた理由</h4>
<div class="eq">2CH<sub>2</sub>=CHCH<sub>3</sub> + 2NH<sub>3</sub> + 3O<sub>2</sub><br>→ 2CH<sub>2</sub>=CHCN + 6H<sub>2</sub>O<br>2CH<sub>2</sub>=CH<sub>2</sub> + 2CH<sub>3</sub>COOH + O<sub>2</sub><br>→ 2CH<sub>2</sub>=CHOCOCH<sub>3</sub> + 2H<sub>2</sub>O</div>
<p>アセチレンは炭化カルシウムを電気炉でつくる必要があり、エネルギーが高くつきます。石油から大量に得られるプロペン・エチレンを O<sub>2</sub> で酸化する方法（アンモ酸化、Pd 触媒の酸化）のほうが安上がりです。どちらも、O<sub>2</sub> が受け取った H を H<sub>2</sub>O にして取り去っています。</p>
<h4>カーバイド：C<sub>2</sub><sup>2−</sup> は強い塩基</h4>
<div class="eq">CaO + 3C → CaC<sub>2</sub> + CO（約 2000 ℃）<br>CaC<sub>2</sub> + 2H<sub>2</sub>O → CH≡CH + Ca(OH)<sub>2</sub></div>
<p>CaC<sub>2</sub> は Ca<sup>2+</sup> と [C≡C]<sup>2−</sup> からなるイオン結晶です。C の酸化数は、CaC<sub>2</sub> 中で −1、CO 中で +2。3個の C のうち2個が還元され1個が酸化される反応で、大きな吸熱を伴い、気体の CO が生じてエントロピーも増えるので、電気炉の超高温で進めます。</p>
<sim1>
<p>C<sub>2</sub><sup>2−</sup> は、酸としてとても弱いアセチレン（pKa 約 25）の共役塩基なので、水（pKa 15.7）から H<sup>+</sup> を奪います。「弱い酸の塩 ＋ 強い酸 → 弱い酸の遊離」と同じ形です。sp 混成の C は s 性が 50 % と大きく、電子対を原子核の近くに引きつけるので、アルキンの C–H は他の炭化水素より酸性が強いのです。</p>
<h4>試験での使い方</h4>
<ul><li>付加する相手の「H が付いている原子」で C と結合する（酢酸ビニルは O 側）。</li>
<li>OH が C=C に付いた形が出たら、ただちにケト形（アルデヒド・ケトン）に書きかえる。プロピンの水和ならアセトン。</li>
<li>カーバイドの反応は酸塩基反応。CaC<sub>2</sub> 1 mol で C<sub>2</sub>H<sub>2</sub> 1 mol。</li></ul>`
});

/* ================= r2 アルコール ================= */
function R2aF(g) {
  const T = g.p.T, ether = T < 150, lab = [[290, 44, `${T} ℃`, 'acc', 15], [290, 62, ether ? '分子間脱水' : '分子内脱水', ether ? 'a2' : 'a3', 12]];
  const base = { Ca: [130, 150, 'CH₂'], Cb: [130, 108, 'H₂C'], Hb: [102, 84, 'H'], O: [176, 150, 'O'], Ho: [210, 150, 'H'] };
  const bb = [['Ca', 'Cb', 1], ['Cb', 'Hb', 1], ['Ca', 'O', 1], ['O', 'Ho', 1]];
  const P0 = { s: 'H⁺ が OH に付く', a: { ...base, Hp: [196, 102, 'H⁺'] }, b: bb, l: { O: [90, 290] }, c: [['O@290', 'Hp', -12]], x: lab, t: '濃硫酸の H⁺ が O の非共有電子対に付く。OH⁻ は外れにくいが、H₂O なら外れやすい。' };
  const ox = { ...base, Hp: [192, 120, 'H'] }, ob = [...bb, ['O', 'Hp', 1]];
  if (ether) return [
    { ...P0, a: { ...P0.a, O2: [72, 150, 'O'], R2: [46, 122, 'C₂H₅'], H2: [48, 178, 'H'] }, b: [...bb, ['O2', 'R2', 1], ['O2', 'H2', 1]], l: { O: [90, 290], O2: [0] } },
    { s: '別のエタノールが背面から攻撃', a: { ...ox, O2: [80, 150, 'O'], R2: [52, 122, 'C₂H₅'], H2: [54, 178, 'H'] }, b: [...ob, ['O2', 'R2', 1], ['O2', 'H2', 1]], q: { O: '+' }, l: { O: [90], O2: [0] },
      c: [['O2@0', 'Ca', -14], ['Ca-O', 'O', -16]], x: lab, t: '130〜140 ℃ では、もう1分子のエタノールの O が C を攻撃し、H₂O を押し出す（置換）。' },
    { s: 'H⁺ が外れる', a: { Ca: [126, 150, 'CH₂'], Cb: [126, 108, 'H₂C'], Hb: [98, 84, 'H'], O: [256, 166, 'O'], Ho: [286, 176, 'H'], Hp: [240, 140, 'H'], O2: [86, 150, 'O'], R2: [58, 122, 'C₂H₅'], H2: [60, 178, 'H'] },
      b: [['Ca', 'Cb', 1], ['Cb', 'Hb', 1], ['O', 'Ho', 1], ['O', 'Hp', 1], ['Ca', 'O2', 1], ['O2', 'R2', 1], ['O2', 'H2', 1]], q: { O2: ['+', 4, 16] }, l: { O: [90, 300] },
      c: [['O2-H2', 'O2', 16]], x: lab, t: 'H₂O が外れる。最後に H⁺ が外れて触媒の H⁺ が戻る。' },
    { s: 'ジエチルエーテル', a: { Ca: [126, 150, 'CH₂'], Cb: [126, 108, 'H₂C'], Hb: [98, 84, 'H'], O: [256, 166, 'O'], Ho: [286, 176, 'H'], Hp: [240, 140, 'H'], O2: [86, 150, 'O'], R2: [58, 122, 'C₂H₅'], H2: [40, 206, 'H⁺'] },
      b: [['Ca', 'Cb', 1], ['Cb', 'Hb', 1], ['O', 'Ho', 1], ['O', 'Hp', 1], ['Ca', 'O2', 1], ['O2', 'R2', 1]], l: { O: [90, 300], O2: [90] }, x: lab,
      t: '2分子から H₂O が1個とれて C₂H₅–O–C₂H₅。分子の数は 2 → 2 で変わらない。' }];
  return [
    { ...P0, a: { ...P0.a, Bs: [48, 58, 'HSO₄'] }, q: { Bs: '−' } },
    { s: 'H を引き抜き、同時に H₂O が外れる', a: { ...ox, Bs: [48, 58, 'HSO₄'] }, b: ob, q: { O: '+', Bs: '−' }, l: { O: [90] },
      c: [['Bs@40', 'Hb', -14], ['Cb-Hb', 'Ca-Cb', 18], ['Ca-O', 'O', -16]], x: lab, t: '160〜170 ℃ では、隣の C の H が引き抜かれ、C=C ができながら H₂O が外れる（脱離）。' },
    { s: 'エチレン', a: { Ca: [130, 150, 'CH₂'], Cb: [130, 108, 'H₂C'], O: [256, 166, 'O'], Ho: [286, 176, 'H'], Hp: [240, 140, 'H'], Bs: [48, 58, 'H₂SO₄'] },
      b: [['Ca', 'Cb', 2], ['O', 'Ho', 1], ['O', 'Hp', 1]], l: { O: [90, 300] }, x: lab, t: '1分子から CH₂=CH₂ と H₂O の2分子。分子の数が増える（ΔS > 0）ので高温ほど有利。' }];
}
const R2b = [
  { s: 'CH₄ → CH₃OH', a: { C: [120, 130, 'C'], Hu: [120, 94, 'H'], Hd: [120, 166, 'H'], Hl: [84, 130, 'H'], Hr: [156, 130, 'H'] }, b: [['C', 'Hu', 1], ['C', 'Hd', 1], ['C', 'Hl', 1], ['C', 'Hr', 1]],
    x: [[266, 110, 'CH₄', 'ink', 18], [266, 138, '酸化数 −4', 'acc', 15]], t: 'C–H の電子対は C 側に寄る（C は −1 と数える）。C–H が4本で −4。' },
  { s: 'CH₃OH → HCHO', a: { C: [120, 130, 'C'], Hu: [120, 94, 'H'], Hd: [120, 166, 'H'], Hl: [84, 130, 'H'], O1: [158, 130, 'O'], Hr: [192, 130, 'H'] }, b: [['C', 'Hu', 1], ['C', 'Hd', 1], ['C', 'Hl', 1], ['C', 'O1', 1], ['O1', 'Hr', 1]], l: { O1: [270, 90] },
    x: [[266, 110, 'CH₃OH', 'ink', 18], [266, 138, '酸化数 −2', 'acc', 15]], t: 'C–H が C–O に変わると、その結合の電子は O 側へ。−1 が +1 になり、差は +2。' },
  { s: 'HCHO → HCOOH', a: { C: [120, 130, 'C'], Hu: [98, 106, 'H'], Hd: [98, 154, 'H'], O1: [160, 130, 'O'] }, b: [['C', 'Hu', 1], ['C', 'Hd', 1], ['C', 'O1', 2]], l: { O1: [300, 60] },
    x: [[266, 110, 'HCHO', 'ink', 18], [266, 138, '酸化数 0', 'acc', 15]], t: 'H を2個（2H⁺ と 2e⁻）失って C=O。第一級アルコール → アルデヒド。' },
  { s: 'HCOOH → CO₂', a: { C: [120, 130, 'C'], Hu: [86, 130, 'H'], O1: [146, 102, 'O'], O2: [148, 158, 'O'], Ho: [180, 166, 'H'] }, b: [['C', 'Hu', 1], ['C', 'O1', 2], ['C', 'O2', 1], ['O2', 'Ho', 1]], l: { O1: [270, 0] },
    x: [[266, 110, 'HCOOH', 'ink', 18], [266, 138, '酸化数 +2', 'acc', 15]], t: 'アルデヒドの C–H にさらに O が入るとカルボン酸。' },
  { s: 'CO₂（これ以上は酸化されない）', a: { C: [120, 130, 'C'], O1: [120, 92, 'O'], O2: [120, 168, 'O'] }, b: [['C', 'O1', 2], ['C', 'O2', 2]], l: { O1: [210, 330], O2: [30, 150] },
    x: [[266, 110, 'CO₂', 'ink', 18], [266, 138, '酸化数 +4', 'acc', 15]], t: 'C の4本の結合相手がすべて O。アルコール → アルデヒド → カルボン酸 → CO₂ の順に酸化数が 2 ずつ上がる。' }];
PDEEP.add('yuki-r2', {
  t: 'エタノールの脱水は、なぜ 130 ℃ ならエーテル、170 ℃ ならエチレンになるのか',
  sims: [{ h: 250, cap: '温度を変えると反応の道すじが切りかわる。どちらも最初に H⁺ が O に付き、H₂O という外れやすい形にするところは共通。', params: [{ k: 'T', l: '温度', min: 120, max: 180, step: 10, v: 170, u: '℃' }],
    draw(g) { mech(g, R2aF(g), { end: '生成物' }); } },
    SIM(220, '炭素の酸化数のはしご。C–H を C–O に1本変えるごとに +2。アルコールの酸化は、OH の付いた C の H を奪う反応。', R2b, { end: '最終' })],
  b: `
<h4>O–H の H は H<sup>+</sup> として出ていける</h4>
<p>アルコールの O–H は、O の電気陰性度が大きいので H がわずかに + を帯びています。Na のような強い還元剤（電子を出す物質）は、この H<sup>+</sup> を H<sub>2</sub> に還元します。</p>
<div class="eq">2CH<sub>3</sub>CH<sub>2</sub>OH + 2Na → 2CH<sub>3</sub>CH<sub>2</sub>ONa + H<sub>2</sub></div>
<p>OH 1個から H 原子1個、H<sub>2</sub> 1分子には OH が2個必要です。エーテル（C–O–C）には O–H がないので反応せず、区別に使えます。</p>
<p>エタノール（pKa 約 16）は水（15.7）よりわずかに弱い酸です。だから C<sub>2</sub>H<sub>5</sub>O<sup>−</sup> は水から H<sup>+</sup> を奪い返し、C<sub>2</sub>H<sub>5</sub>ONa + H<sub>2</sub>O → C<sub>2</sub>H<sub>5</sub>OH + NaOH となります。逆にエタノールに NaOH を加えても、ナトリウムエトキシドはほとんどできません。</p>
<h4>脱水：温度で生成物が変わるしくみ</h4>
<sim0>
<div class="key">共通の第1段階：H<sup>+</sup> が OH に付いて –OH<sub>2</sub><sup>+</sup> になる（OH<sup>−</sup> は外れにくいが H<sub>2</sub>O は外れやすい）。<br>
<b>130〜140 ℃</b>：別のエタノールの O が C を攻撃して H<sub>2</sub>O を追い出す（置換）→ ジエチルエーテル。<br>
<b>160〜170 ℃</b>：隣の C の H が引き抜かれて C=C ができる（脱離）→ エチレン。</div>
<div class="eq">2C<sub>2</sub>H<sub>5</sub>OH → C<sub>2</sub>H<sub>5</sub>OC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O<br>C<sub>2</sub>H<sub>5</sub>OH → CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O</div>
<div class="uni"><b>なぜ高温で脱離が勝つか</b>　$\\Delta G=\\Delta H-T\\Delta S$ で考えます。置換は「2分子 → 2分子」で $\\Delta S\\approx0$。脱離は「1分子 → 2分子」で $\\Delta S>0$ なので、$T$ が大きいほど $-T\\Delta S$ が効いて有利になります。速さの面でも、脱離は C–H を切る分だけ活性化エネルギーが大きく、アレニウスの式 $k=Ae^{-E_a/RT}$ より、$E_a$ の大きい反応ほど温度を上げたときの伸びが大きくなります。低温では $E_a$ の小さい置換が先に進み、高温では脱離が追い抜くのです。</div>
<h4>アルコールの酸化＝「OH の付いた C から H を奪う」</h4>
<sim1>
<p>有機物の酸化は「C に O が増える／C から H が減る」こと、還元はその逆です。酸化剤は OH の付いた C の H を（O–H の H とともに）奪い、C=O をつくります。</p>
<ul><li>第一級 RCH<sub>2</sub>OH → アルデヒド RCHO → カルボン酸 RCOOH（C に H が2個）</li>
<li>第二級 R<sub>2</sub>CHOH → ケトン R<sub>2</sub>CO（H が1個なのでここで止まる）</li>
<li>第三級 R<sub>3</sub>COH → 奪える H がないので酸化されにくい</li></ul>
<div class="eq">CH<sub>3</sub>OH + CuO → HCHO + H<sub>2</sub>O + Cu</div>
<p>C の酸化数は −2 → 0（2e<sup>−</sup> を失う）、Cu は +2 → 0（2e<sup>−</sup> を得る）。黒い CuO が赤い Cu に戻るのは、Cu が電子を受け取った印です。Cu を触媒にして空気酸化する方法（2CH<sub>3</sub>OH + O<sub>2</sub> → 2HCHO + 2H<sub>2</sub>O）は、できた Cu が O<sub>2</sub> で CuO に戻るので Cu が触媒としてはたらく、と見ることができます。</p>
<div class="eq">Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O<br>C<sub>3</sub>H<sub>7</sub>OH → C<sub>2</sub>H<sub>5</sub>CHO + 2H<sup>+</sup> + 2e<sup>−</sup></div>
<p>電子を 6 でそろえるとアルコールが3分子。橙赤色（Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>）が緑色（Cr<sup>3+</sup>）に変わります。アルデヒドで止めたいときは、沸点の低いアルデヒド（プロパナール 48 ℃。分子間に水素結合がない）を、沸点の高いアルコール（1-プロパノール 97 ℃）から蒸留で追い出しながら反応させます。</p>
<h4>メタノール合成と発酵</h4>
<div class="eq">CO + 2H<sub>2</sub> ⇄ CH<sub>3</sub>OH（発熱）</div>
<p>気体 3 mol → 1 mol なので、ルシャトリエの原理より高圧が有利。発熱反応なので平衡だけなら低温が有利ですが、遅すぎるので触媒（ZnO・Cu）を使って 250 ℃ 前後で行います。</p>
<p>アルコール発酵では、グルコース → ピルビン酸 2 分子（解糖系）→ 脱炭酸でアセトアルデヒド ＋ CO<sub>2</sub> → 還元でエタノール、と進みます。乳酸発酵はピルビン酸を脱炭酸せずにそのまま還元するので、CO<sub>2</sub> は出ません。どちらも C 6 個が 3 個ずつに割れるので「1分子から2分子」です。</p>
<h4>試験での使い方</h4>
<ul><li>温度が低い（130〜140 ℃）→ 分子間脱水（エーテル）、高い（160〜170 ℃）→ 分子内脱水（アルケン）。</li>
<li>酸化の可否は「OH の付いた C の H の数」で判定（2個→アルデヒド、1個→ケトン、0個→×）。</li>
<li>酸化還元の係数は電子の数で合わせる（二クロム酸 6e<sup>−</sup>、アルコール 2e<sup>−</sup>）。</li></ul>`
});
/* ================= r3 アルデヒドとケトン ================= */
const R3k = { R: [62, 140, 'H₃C'], C: [100, 140, 'C'], O: [100, 102, 'O'] };
const R3a = [
  { s: 'OH⁻ が α 位の H を引き抜く', a: { ...R3k, Ca: [140, 140, 'C'], Ha: [140, 178, 'H'], Hb: [162, 114, 'H'], Hc: [174, 152, 'H'], Ob: [196, 204, 'HO'] },
    b: [['R', 'C', 1], ['C', 'O', 2], ['C', 'Ca', 1], ['Ca', 'Ha', 1], ['Ca', 'Hb', 1], ['Ca', 'Hc', 1]], q: { Ob: '−' }, l: { O: [210, 330], Ob: [200] },
    c: [['Ob@200', 'Ha', 16], ['Ca-Ha', 'C-Ca', -22], ['C-O', 'O', 16]], t: 'C=O の隣（α位）の H は、抜けたあとの負電荷が O まで広がれるので抜けやすい。' },
  { s: 'エノラートが I₂ を攻撃', a: { ...R3k, Ca: [140, 140, 'C'], Hb: [160, 114, 'H'], Hc: [166, 166, 'H'], Ob: [226, 206, 'H₂O'], I1: [204, 100, 'I'], I2: [246, 100, 'I'] },
    b: [['R', 'C', 1], ['C', 'O', 1], ['C', 'Ca', 2], ['Ca', 'Hb', 1], ['Ca', 'Hc', 1], ['I1', 'I2', 1]], q: { O: '−' }, l: { O: [210, 330, 270] },
    c: [['O@330', 'C-O', 18], ['C-Ca', 'I1', -26], ['I1-I2', 'I2', -16]], t: '電子の豊富な C=C 部分が I₂ を攻撃し、I⁻ を押し出す。' },
  { s: 'これをさらに2回くり返す', a: { ...R3k, Ca: [140, 140, 'C'], I1: [160, 110, 'I'], Hb: [176, 148, 'H'], Hc: [140, 178, 'H'], I2: [264, 196, 'I'] },
    b: [['R', 'C', 1], ['C', 'O', 2], ['C', 'Ca', 1], ['Ca', 'I1', 1], ['Ca', 'Hb', 1], ['Ca', 'Hc', 1]], q: { I2: '−' }, l: { O: [210, 330] }, x: [[262, 120, '×2', 'a4', 16]],
    t: 'I が付くと電子が引かれ、残りの H はもっと抜けやすくなる。だから3個とも I に置きかわる。' },
  { s: 'OH⁻ が C=O の C を攻撃', a: { ...R3k, Ca: [140, 140, 'C'], I1: [160, 110, 'I'], I3: [176, 150, 'I'], I4: [140, 180, 'I'], Oh: [48, 88, 'O'], Hh: [24, 70, 'H'] },
    b: [['R', 'C', 1], ['C', 'O', 2], ['C', 'Ca', 1], ['Ca', 'I1', 1], ['Ca', 'I3', 1], ['Ca', 'I4', 1], ['Oh', 'Hh', 1]], q: { Oh: ['−', 0, 15] }, l: { O: [270, 330], Oh: [20] },
    c: [['Oh@20', 'C', -18], ['C-Ca', 'Ca', -16]], t: 'CI₃ は電子を強く引くので C は強い δ+。OH⁻ が付いたあと、安定な CI₃⁻ が追い出される。' },
  { s: 'H⁺ の受け渡し', a: { C: [100, 140, 'C'], R: [64, 162, 'H₃C'], O: [100, 102, 'O'], Oh: [134, 162, 'O'], Hh: [162, 176, 'H'], Ca: [236, 130, 'C'], I1: [236, 94, 'I'], I3: [270, 146, 'I'], I4: [212, 158, 'I'] },
    b: [['R', 'C', 1], ['C', 'O', 2], ['C', 'Oh', 1], ['Oh', 'Hh', 1], ['Ca', 'I1', 1], ['Ca', 'I3', 1], ['Ca', 'I4', 1]], q: { Ca: ['−', 0, -18] }, l: { O: [270, 330], Ca: [160] },
    c: [['Ca@160', 'Hh', -14], ['Oh-Hh', 'Oh', 16]], t: 'カルボン酸の H⁺ は CI₃⁻ に移る（カルボン酸のほうがずっと強い酸）。' },
  { s: 'ヨードホルム ＋ 酢酸イオン', a: { C: [100, 140, 'C'], R: [64, 162, 'H₃C'], O: [100, 102, 'O'], Oh: [134, 162, 'O'], Hh: [204, 120, 'H'], Ca: [236, 130, 'C'], I1: [236, 94, 'I'], I3: [270, 146, 'I'], I4: [212, 158, 'I'] },
    b: [['R', 'C', 1], ['C', 'O', 2], ['C', 'Oh', 1], ['Ca', 'Hh', 1], ['Ca', 'I1', 1], ['Ca', 'I3', 1], ['Ca', 'I4', 1]], q: { Oh: '−' }, l: { O: [270, 330] },
    x: [[244, 190, 'CHI₃（黄色沈殿）', 'acc', 12], [92, 200, 'CH₃COO⁻', 'mut', 12]], t: '黄色の CHI₃ が沈殿し、C が1個減ったカルボン酸イオンが残る。' }];
function R3bF(g) {
  const ket = g.p.k > .5, X = ket ? 'CH₃' : 'H', base = { R: [70, 140, 'H₃C'], C: [110, 140, 'C'] };
  const F0 = { s: 'OH⁻ が C=O の C に付加', a: { ...base, O: [110, 102, 'O'], H: [150, 154, X], Oh: [184, 96, 'O'], Hh: [212, 82, 'H'] }, b: [['R', 'C', 1], ['C', 'O', 2], ['C', 'H', 1], ['Oh', 'Hh', 1]],
    q: { Oh: ['−', 0, 15] }, l: { O: [210, 330], Oh: [200] }, c: [['Oh@200', 'C', -14], ['C-O', 'O', 16]], x: [[290, 50, ket ? 'ケトン' : 'アルデヒド', ket ? 'a2' : 'acc', 15]],
    t: 'C=O の C は δ+。電子の豊富な OH⁻（求核剤）が攻撃し、π 電子は O へ移る。' };
  const tet = { ...base, R: [76, 160, 'H₃C'], O: [104, 102, 'O'], Oh: [146, 118, 'O'], Hh: [176, 108, 'H'], H: [124, 178, X] };
  const tb = [['R', 'C', 1], ['C', 'O', 1], ['C', 'Oh', 1], ['Oh', 'Hh', 1], ['C', 'H', 1]];
  if (!ket) return [F0,
    { s: 'C–H の電子対が酸化剤へ', a: { ...tet, Ox: [258, 178, '2Ag⁺'] }, b: tb, q: { O: '−' }, l: { O: [210, 330, 270] }, x: F0.x,
      c: [['O@330', 'C-O', 16], ['C-H', 'Ox', 22]], t: 'O⁻ の電子が戻って C=O をつくり直すとき、C–H の電子2個が酸化剤（Ag⁺、Cu²⁺）へ渡る。' },
    { s: 'カルボン酸（塩基性なので RCOO⁻）', a: { ...tet, O: [104, 102, 'O'], Oh: [146, 154, 'O'], Hh: [176, 166, 'H'], Ox: [258, 178, '2Ag'] }, b: [['R', 'C', 1], ['C', 'O', 2], ['C', 'Oh', 1], ['Oh', 'Hh', 1]], l: { O: [210, 330] },
      x: [...F0.x, [258, 154, '銀が析出（銀鏡）', 'mut', 12], [250, 110, 'H⁺', 'mut', 12]], t: 'アルデヒドは C=O に H が直接付いているので、その電子を酸化剤に渡せる＝還元性がある。' }];
  return [F0,
    { s: 'C–C の電子対は渡せない', a: tet, b: tb, q: { O: '−' }, l: { O: [210, 330, 270] }, x: [...F0.x, [250, 190, 'C–C は切れない', 'ng', 13]],
      c: [['O@330', 'C-O', 16], ['C-Oh', 'Oh', -16]], t: 'ケトンには C=O に付いた H がない。C–C の電子は出ていけないので、OH⁻ が外れて元に戻るだけ。' },
    { s: '元のケトンに戻る（酸化されない）', a: F0.a, b: F0.b, q: F0.q, l: F0.l, x: F0.x, t: 'だからケトンはフェーリング液も銀鏡反応も陰性。' }];
}
PDEEP.add('yuki-r3', {
  t: 'アルデヒドだけが還元性を示し、CH₃CO– だけがヨードホルム反応をするのはなぜか',
  sims: [{ h: 230, cap: 'C=O への求核付加。アルデヒドは C=O に H が付いているので、その電子を酸化剤に渡してカルボン酸になれる。ケトンでは C–C を切れない。', params: [{ k: 'k', l: '0 アルデヒド／1 ケトン', min: 0, max: 1, step: 1, v: 0 }],
    draw(g) { mech(g, R3bF(g), { end: '結果' }); } },
    SIM(250, 'アセトンのヨードホルム反応。α位の H が I に置きかわる → CI₃⁻ が追い出される → CHI₃。CH₃CO– の CH₃ が CHI₃ になり、残りはカルボン酸イオン。', R3a, { end: '生成物', dur: 3.6 })],
  b: `
<h4>C=O は「C が δ+、O が δ−」</h4>
<p>カルボニル基 C=O では、電気陰性度の大きい O が π 電子を引き寄せています。C は δ+ なので、電子の豊富な粒子（<b>求核剤</b>：OH<sup>−</sup>、H<sup>−</sup>、アルコールの O など）に攻撃されます。これが C=C との大きな違いで、C=C は求電子剤に、C=O は求核剤に攻撃されます。</p>
<sim0>
<div class="key">アルデヒド R–CHO は C=O の C に <b>H が直接付いています</b>。求核付加で C が4本の手を使う形になったあと、C=O がつくり直されるときに C–H の電子2個を酸化剤へ渡せます。ケトン R–CO–R′ は C–C しかもたず、C–C は切れないので酸化されません。</div>
<h4>フェーリング反応と銀鏡反応：電子の数で係数が決まる</h4>
<div class="eq">CH<sub>3</sub>CHO + 3OH<sup>−</sup><br>→ CH<sub>3</sub>COO<sup>−</sup> + 2H<sub>2</sub>O + 2e<sup>−</sup></div>
<p>アルデヒド1個が出す電子は2個（C の酸化数 +1 → +3）。受け取る側は</p>
<ul><li>Cu<sup>2+</sup> + e<sup>−</sup> → Cu<sup>+</sup>：2個の Cu<sup>2+</sup> で受け取り、Cu<sub>2</sub>O（赤色）1個。</li>
<li>[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> + e<sup>−</sup> → Ag：Ag が 2個（銀鏡）。</li></ul>
<p>だから「アルデヒド 1 mol → Cu<sub>2</sub>O 1 mol、Ag 2 mol」です。どちらも塩基性の液なので、できるのはカルボン酸ではなくカルボン酸イオン。フェーリング液の酒石酸イオンは、塩基性で Cu(OH)<sub>2</sub> が沈殿しないよう Cu<sup>2+</sup> を錯イオンにしておく役目です。</p>
<div class="uni"><b>実際の電子の受け渡し</b>　水溶液中のアルデヒドは水や OH<sup>−</sup> が付加した R–CH(OH)O<sup>−</sup> と平衡にあり、この形の C–H が Ag<sup>+</sup> や Cu<sup>2+</sup> に電子を渡します（細部は金属の種類で異なり、銀鏡では銀の表面が反応を助けます）。どの経路でも「C=O に付いた H の電子が酸化剤へ行く」という本質は同じです。ギ酸 HCOOH や、鎖状構造に CHO をもつグルコースが還元性を示すのも同じ理由です。</div>
<h4>ヨードホルム反応：CH<sub>3</sub>CO– が必要な理由</h4>
<sim1>
<ol><li>C=O の隣（α位）の H は、OH<sup>−</sup> で引き抜かれます。残った負電荷が C=O の O まで広がって安定化するからです（エノラート）。</li>
<li>エノラートが I<sub>2</sub> を攻撃して C–I ができます。I は電子を引くので、残りの H はさらに抜けやすくなり、CH<sub>3</sub> は一気に CI<sub>3</sub> まで進みます。</li>
<li>CI<sub>3</sub> に引かれて C=O の C が強く δ+ になり、OH<sup>−</sup> が付加します。3個の I で負電荷を分散できる CI<sub>3</sub><sup>−</sup> は安定なので、C–C が切れて追い出されます。</li></ol>
<div class="eq">CH<sub>3</sub>COCH<sub>3</sub> + 3I<sub>2</sub> + 4NaOH<br>→ CHI<sub>3</sub> + CH<sub>3</sub>COONa + 3NaI + 3H<sub>2</sub>O</div>
<p>H を3個置換するので I<sub>2</sub> 3分子。NaOH は、生じる HI 3個の中和と、最後の OH<sup>−</sup> の攻撃に1個で計4個です。CH<sub>3</sub>CH(OH)– をもつ化合物（2-プロパノール、エタノール）は、まず I<sub>2</sub> で CH<sub>3</sub>CO– に酸化されるので陽性。この酸化に I<sub>2</sub> がもう1分子（2e<sup>−</sup> 分）、生じる HI 2個の中和に NaOH がもう2個要るので、</p>
<div class="eq">CH<sub>3</sub>CH(OH)CH<sub>3</sub> + 4I<sub>2</sub> + 6NaOH<br>→ CHI<sub>3</sub> + CH<sub>3</sub>COONa + 5NaI + 5H<sub>2</sub>O</div>
<h4>アルデヒドの空気酸化と、H<sub>2</sub> による還元</h4>
<div class="eq">2CH<sub>3</sub>CHO + O<sub>2</sub> → 2CH<sub>3</sub>COOH<br>CH<sub>3</sub>CHO + H<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>OH<br>CH<sub>3</sub>COCH<sub>3</sub> + H<sub>2</sub> → CH<sub>3</sub>CH(OH)CH<sub>3</sub></div>
<p>空気酸化は、アルデヒドの C–H から H が引き抜かれてできるアシルラジカル RC·=O が O<sub>2</sub> と結びつくラジカル連鎖反応です（Mn などの塩が触媒）。H<sub>2</sub> の付加（Ni）は C=O を C–OH にする還元で、アルデヒドからは第一級、ケトンからは第二級アルコールができます。アルコールの酸化のちょうど逆向きです。</p>
<h4>試験での使い方</h4>
<ul><li>還元性（フェーリング・銀鏡）＝ –CHO（ギ酸・グルコースも含む）。ケトンは陰性。</li>
<li>ヨードホルム陽性＝ CH<sub>3</sub>CO– または CH<sub>3</sub>CH(OH)–。エタノールは陽性、メタノールは陰性。</li>
<li>生成物は「C が1個減ったカルボン酸の塩 ＋ CHI<sub>3</sub>」。係数は I<sub>2</sub>＝置換3＋酸化分。</li></ul>`
});

/* ================= r4 カルボン酸 ================= */
const R4items = { HCl: { a: 'HCl', b: 'Cl⁻', k: -7 }, Bz: { a: 'C₆H₅COOH', b: 'C₆H₅COO⁻', k: 4.2 }, Ac: { a: 'CH₃COOH', b: 'CH₃COO⁻', k: 4.8 }, CA: { a: 'H₂CO₃', b: 'HCO₃⁻', k: 6.4 },
  Ph: { a: 'C₆H₅OH', b: 'C₆H₅O⁻', k: 10.0 }, HC: { a: 'HCO₃⁻', b: 'CO₃²⁻', k: 10.3 }, W: { a: 'H₂O', b: 'OH⁻', k: 15.7 } };
function R4bF(g) {
  if (g.p.m > .5) {
    const a = { C1: [140, 140, 'C'], C2: [190, 140, 'C'], H1: [116, 116, 'H'], H2: [214, 164, 'H'], Ca: [118, 174, 'C'], Oa1: [84, 168, 'O'], Oa2: [130, 206, 'OH'], Cb: [212, 106, 'C'], Ob1: [246, 112, 'O'], Ob2: [200, 74, 'OH'] };
    const b = [['C1', 'C2', 2], ['C1', 'H1', 1], ['C2', 'H2', 1], ['C1', 'Ca', 1], ['Ca', 'Oa1', 2], ['Ca', 'Oa2', 1], ['C2', 'Cb', 1], ['Cb', 'Ob1', 2], ['Cb', 'Ob2', 1]];
    return [{ s: 'フマル酸（トランス形）', a, b, c: [['Ob2', 'Ca', 70, 'x']], x: [[290, 60, '届かない', 'ng', 14]], t: 'トランス形では2つの COOH が二重結合の反対側。C=C は回転できないので届かない。' },
      { s: 'フマル酸は分子内脱水しない', a, b, x: [[290, 60, '届かない', 'ng', 14]], t: '分子内で脱水できないので酸無水物はできない（強く加熱すると昇華する）。' }];
  }
  const C = { C1: [140, 170, 'C'], C2: [190, 170, 'C'], H1: [116, 194, 'H'], H2: [214, 194, 'H'] };
  return [{ s: 'OH の O が隣の C を攻撃', a: { ...C, Ca: [120, 134, 'C'], Oa1: [86, 126, 'O'], Oa2: [140, 102, 'O'], Ha: [130, 72, 'H'], Cb: [210, 134, 'C'], Ob1: [244, 126, 'O'], Ob2: [190, 102, 'O'], Hb: [200, 72, 'H'] },
    b: [['C1', 'C2', 2], ['C1', 'H1', 1], ['C2', 'H2', 1], ['C1', 'Ca', 1], ['Ca', 'Oa1', 2], ['Ca', 'Oa2', 1], ['Oa2', 'Ha', 1], ['C2', 'Cb', 1], ['Cb', 'Ob1', 2], ['Cb', 'Ob2', 1], ['Ob2', 'Hb', 1]],
    l: { Ob2: [200] }, c: [['Ob2@200', 'Ca', -18], ['Ca-Oa2', 'Oa2', 14]], x: [[300, 160, 'マレイン酸', 'acc', 13], [300, 176, '（シス形）', 'acc', 12]], t: 'シス形では2つの COOH が同じ側で近い。一方の O が他方の C を攻撃し、H₂O が外れる。' },
  { s: '無水マレイン酸 ＋ H₂O', a: { ...C, Ca: [126, 136, 'C'], Oa1: [92, 124, 'O'], Oa2: [286, 86, 'O'], Ha: [262, 74, 'H'], Cb: [204, 136, 'C'], Ob1: [238, 124, 'O'], Ob2: [165, 110, 'O'], Hb: [310, 74, 'H'] },
    b: [['C1', 'C2', 2], ['C1', 'H1', 1], ['C2', 'H2', 1], ['C1', 'Ca', 1], ['Ca', 'Oa1', 2], ['Ca', 'Ob2', 1], ['Oa2', 'Ha', 1], ['Oa2', 'Hb', 1], ['C2', 'Cb', 1], ['Cb', 'Ob1', 2], ['Cb', 'Ob2', 1]],
    l: { Ob2: [270] }, t: 'ひずみの小さい5員環ができるので、加熱だけで進む。フタル酸（オルト位）も同じ。' }];
}
PDEEP.add('yuki-r4', {
  t: 'カルボン酸の強さの順番と、加熱で起こる脱水・脱炭酸の根拠は何か',
  sims: [pkaSim(R4items, [['Bz', 'W', '安息香酸 + NaOH'], ['HCl', 'Bz', '安息香酸Na + HCl'], ['Bz', 'CA', '安息香酸 + NaHCO₃'], ['Ph', 'CA', 'フェノール + NaHCO₃']],
      { min: -8, max: 17, cap: '酸の強さのはしご。H⁺ は「強い酸」から「弱い酸の共役塩基」へ移る。カルボン酸は炭酸より強く、フェノールは炭酸より弱い。' }),
    { h: 250, cap: 'マレイン酸（シス）は加熱で分子内脱水して酸無水物になる。フマル酸（トランス）は COOH どうしが届かない。', params: [{ k: 'm', l: '0 マレイン酸／1 フマル酸', min: 0, max: 1, step: 1, v: 0 }],
      draw(g) { mech(g, R4bF(g), { end: '結果' }); } }],
  b: `
<h4>カルボン酸が酸である理由：共鳴で負電荷が分散</h4>
<p>R–COOH が H<sup>+</sup> を出すと R–COO<sup>−</sup> になります。この負電荷は2個の O に半分ずつ広がり（共鳴）、2本の C–O 結合は同じ長さになります。電荷が広がった陰イオンは安定なので、H<sup>+</sup> を出しやすい＝酸性が強いのです。アルコールの RO<sup>−</sup> は負電荷が O 1個に集中しているので不安定で、アルコールは中性です。</p>
<div class="key">酸の強さ：HCl ≫ <b>カルボン酸</b>（pKa 4〜5）＞ <b>炭酸</b>（6.4）＞ <b>フェノール</b>（10.0）＞ HCO<sub>3</sub><sup>−</sup>（10.3）＞ 水<br>
反応は「強い酸 ＋ 弱い酸の塩 → 弱い酸 ＋ 強い酸の塩」の向きにだけ進みます。</div>
<sim0>
<div class="eq">C<sub>6</sub>H<sub>5</sub>COOH + NaOH → C<sub>6</sub>H<sub>5</sub>COONa + H<sub>2</sub>O<br>C<sub>6</sub>H<sub>5</sub>COONa + HCl → C<sub>6</sub>H<sub>5</sub>COOH + NaCl<br>C<sub>6</sub>H<sub>5</sub>COOH + NaHCO<sub>3</sub><br>→ C<sub>6</sub>H<sub>5</sub>COONa + H<sub>2</sub>O + CO<sub>2</sub></div>
<p>安息香酸は分子だと水に溶けにくいのに、塩（イオン）になると水和されて溶けます。塩酸を加えると、より強い酸 HCl が H<sup>+</sup> を渡して安息香酸が析出します（弱酸の遊離）。NaHCO<sub>3</sub> と反応して CO<sub>2</sub> を出すのは「炭酸より強い酸」だけなので、カルボン酸とフェノールの区別に使えます。</p>
<p>サリチル酸の COOH（pKa 3.0）は炭酸より強い酸ですが、フェノール性 OH（pKa 約 13）はずっと弱い酸なので、NaHCO<sub>3</sub> とは COOH だけが反応します。NaOH なら両方が中和されます。</p>
<div class="uni"><b>平衡定数で見る</b>　HA + B<sup>−</sup> ⇄ A<sup>−</sup> + HB の平衡定数は $K=\\dfrac{K_a(\\mathrm{HA})}{K_a(\\mathrm{HB})}=10^{\\,\\mathrm{p}K_a(\\mathrm{HB})-\\mathrm{p}K_a(\\mathrm{HA})}$ です。安息香酸と HCO<sub>3</sub><sup>−</sup> なら $10^{6.4-4.2}\\approx160$ で右へ進み、さらに H<sub>2</sub>CO<sub>3</sub> が CO<sub>2</sub> として逃げるので完全に進みます。フェノールと HCO<sub>3</sub><sup>−</sup> なら $10^{6.4-10.0}\\approx3\\times10^{-4}$ で進みません。</div>
<h4>2分子から H<sub>2</sub>O：酸無水物</h4>
<div class="eq">2CH<sub>3</sub>COOH → (CH<sub>3</sub>CO)<sub>2</sub>O + H<sub>2</sub>O</div>
<p>一方の COOH の O が、もう一方の C=O の C（δ+）を攻撃し、OH が H<sub>2</sub>O として外れます。平衡は左に偏っているので、P<sub>4</sub>O<sub>10</sub> などの脱水剤で水を取り除いて進めます。</p>
<sim1>
<p>マレイン酸は2つの COOH が二重結合の同じ側（シス）にあるので、分子内で脱水でき、ひずみの小さい5員環の無水マレイン酸になります。フマル酸はトランス形で、C=C は回転できない（回すには π 結合を切る必要がある）ので脱水できません。フタル酸も、オルト位の COOH どうしが近いので5員環の無水フタル酸になります。メタ・パラ位では届きません。</p>
<h4>ギ酸は「H<sub>2</sub>O ＋ CO」</h4>
<div class="eq">HCOOH → CO + H<sub>2</sub>O（濃硫酸・加熱）</div>
<p>濃硫酸の H<sup>+</sup> が OH に付き、H<sub>2</sub>O が外れると H–C≡O<sup>+</sup> が残ります。これが H<sup>+</sup> を放すと CO です。C の酸化数は +2 のままなので酸化還元ではなく、濃硫酸の脱水作用による反応です。</p>
<h4>COO<sup>−</sup> が CO<sub>2</sub> として外れる：脱炭酸</h4>
<div class="eq">CH<sub>3</sub>COONa + NaOH → CH<sub>4</sub> + Na<sub>2</sub>CO<sub>3</sub><br>(CH<sub>3</sub>COO)<sub>2</sub>Ca → CaCO<sub>3</sub> + CH<sub>3</sub>COCH<sub>3</sub></div>
<p>強く加熱すると、CH<sub>3</sub>–COO<sup>−</sup> の C–C 結合が切れて CO<sub>2</sub> 部分が外れ、CH<sub>3</sub> 部分は NaOH の H を受け取ってメタンになります。外れた CO<sub>2</sub> は塩基と結びついて炭酸塩として残ります（CO<sub>2</sub> + 2NaOH → Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O と見ると原子の数が合います）。酢酸カルシウムでは、一方の CH<sub>3</sub> がもう一方の C=O の C に移り、CaCO<sub>3</sub> とアセトンになります。</p>
<h4>試験での使い方</h4>
<ul><li>酸の強さの順「塩酸・硫酸 ＞ カルボン酸 ＞ 炭酸 ＞ フェノール」で、弱酸の遊離を判断する。</li>
<li>NaHCO<sub>3</sub> で CO<sub>2</sub> → カルボン酸（スルホン酸）。フェノールは溶けない。</li>
<li>分子内脱水できるのはシス形・オルト位だけ（5員環ができるか）。</li></ul>`
});
/* ================= r5 エステルとアミド ================= */
const R5lab = [[262, 40, 'O ＝エタノール由来', 'acc', 12]];
const R5a = [
  { s: 'H⁺ が C=O の O に付く', a: { R: [70, 140, 'H₃C'], C: [110, 140, 'C'], O1: [110, 104, 'O'], O2: [146, 160, 'O'], H2: [176, 170, 'H'], Eo: [222, 100, 'O', 'acc'], Et: [256, 84, 'C₂H₅'], He: [228, 70, 'H'], Hp: [58, 80, 'H⁺'] },
    b: [['R', 'C', 1], ['C', 'O1', 2], ['C', 'O2', 1], ['O2', 'H2', 1], ['Eo', 'Et', 1], ['Eo', 'He', 1]], l: { O1: [225, 315], Eo: [180, 120] },
    c: [['O1@225', 'Hp', 12]], x: R5lab, t: '濃硫酸の H⁺ が C=O の O に付くと、C の δ+ がさらに強くなる（弱い求核剤でも攻撃できる）。' },
  { s: 'エタノールの O が C を攻撃', a: { R: [70, 140, 'H₃C'], C: [110, 140, 'C'], O1: [110, 104, 'O'], O2: [146, 160, 'O'], H2: [176, 170, 'H'], Eo: [200, 112, 'O', 'acc'], Et: [234, 96, 'C₂H₅'], He: [206, 82, 'H'], Hp: [84, 84, 'H'] },
    b: [['R', 'C', 1], ['C', 'O1', 2], ['C', 'O2', 1], ['O2', 'H2', 1], ['Eo', 'Et', 1], ['Eo', 'He', 1], ['O1', 'Hp', 1]], q: { O1: '+' }, l: { Eo: [180, 120] },
    c: [['Eo@180', 'C', 16], ['C-O1', 'O1', -16]], x: R5lab, t: 'アルコールの O の非共有電子対が C を攻撃し、C=O の π 電子は O へ。C が4本の単結合をもつ「四面体中間体」になる。' },
  { s: 'H⁺ が OH のほうへ移る', a: { R: [72, 154, 'H₃C'], C: [110, 140, 'C'], O1: [96, 106, 'O'], Hp: [70, 90, 'H'], O2: [140, 174, 'O'], H2: [170, 184, 'H'], Eo: [150, 116, 'O', 'acc'], Et: [184, 102, 'C₂H₅'], He: [156, 84, 'H'] },
    b: [['R', 'C', 1], ['C', 'O1', 1], ['O1', 'Hp', 1], ['C', 'O2', 1], ['O2', 'H2', 1], ['C', 'Eo', 1], ['Eo', 'Et', 1], ['Eo', 'He', 1]], q: { Eo: '+' }, l: { O2: [60, 300] },
    c: [['O2@300', 'He', -30], ['Eo-He', 'Eo', 14]], x: R5lab, t: '+ を帯びた O から H⁺ が離れ、別の OH に付く（溶媒を介したやりとり）。' },
  { s: 'H₂O が外れ、C=O が戻る', a: { R: [72, 154, 'H₃C'], C: [110, 140, 'C'], O1: [96, 106, 'O'], Hp: [70, 90, 'H'], O2: [140, 174, 'O'], H2: [170, 184, 'H'], He: [120, 202, 'H'], Eo: [150, 116, 'O', 'acc'], Et: [184, 102, 'C₂H₅'] },
    b: [['R', 'C', 1], ['C', 'O1', 1], ['O1', 'Hp', 1], ['C', 'O2', 1], ['O2', 'H2', 1], ['O2', 'He', 1], ['C', 'Eo', 1], ['Eo', 'Et', 1]], q: { O2: ['+', 14, -10] }, l: { O1: [150, 250] },
    c: [['O1@150', 'C-O1', -16], ['C-O2', 'O2', 16]], x: R5lab, t: 'O の電子が戻って C=O をつくり直し、外れやすい H₂O を押し出す。酸の OH が水になる。' },
  { s: 'H⁺ が外れる（触媒の再生）', a: { R: [72, 150, 'H₃C'], C: [110, 140, 'C'], O1: [104, 104, 'O'], Hp: [78, 86, 'H'], O2: [240, 186, 'O'], H2: [268, 196, 'H'], He: [214, 196, 'H'], Eo: [148, 128, 'O', 'acc'], Et: [182, 112, 'C₂H₅'] },
    b: [['R', 'C', 1], ['C', 'O1', 2], ['O1', 'Hp', 1], ['C', 'Eo', 1], ['Eo', 'Et', 1], ['O2', 'H2', 1], ['O2', 'He', 1]], q: { O1: '+' }, l: { O2: [270, 330] },
    c: [['O1-Hp', 'O1', 14]], x: R5lab, t: '最後に H⁺ が外れてエステルになる。H⁺ は元に戻るので触媒。' },
  { s: '酢酸エチル ＋ 水', a: { R: [72, 150, 'H₃C'], C: [110, 140, 'C'], O1: [104, 104, 'O'], Hp: [44, 80, 'H⁺'], O2: [240, 186, 'O'], H2: [268, 196, 'H'], He: [214, 196, 'H'], Eo: [148, 128, 'O', 'acc'], Et: [182, 112, 'C₂H₅'] },
    b: [['R', 'C', 1], ['C', 'O1', 2], ['C', 'Eo', 1], ['Eo', 'Et', 1], ['O2', 'H2', 1], ['O2', 'He', 1]], l: { O1: [225, 315], O2: [270, 330] },
    x: R5lab, t: 'エステルの O はアルコール由来、水の O は酸由来（¹⁸O を使った実験で確かめられている）。' }];
const R5b = { h: 220, cap: '酢酸 1 mol に対するエタノールの量を変える。エステル化（K = 4）は平衡で止まるが、けん化は最後まで進む。', params: [{ k: 'r', l: 'エタノール／酢酸', min: 1, max: 5, step: .5, v: 1, u: '倍' }],
  draw(g) {
    const { W, H, c, p } = g, r = p.r, xe = (4 * (1 + r) - Math.sqrt(16 * (1 + r) * (1 + r) - 48 * r)) / 6, tt = Math.min(10, (g.t * 1.4) % 13);
    const A = g.axes({ x: 36, y: 30, w: W - 50, h: H - 64, xmax: 10, ymax: 100, xl: '時間', yl: '収率 [%]' });
    [50, 100].forEach(v => { g.line(A.X(0), A.Y(v), A.X(10), A.Y(v), c.line, 1, [3, 3]); g.text(String(v), 32, A.Y(v) + 4, { size: 11, al: 'right', col: c.mut }); });
    const cur = (f, col) => { const pts = []; for (let i = 0; i <= 60; i++) { const t = tt * i / 60; pts.push([A.X(t), A.Y(100 * f(t))]); } g.poly(pts, col, 2.5); return pts[pts.length - 1]; };
    const e1 = cur(t => xe * (1 - Math.exp(-t / 2)), c.a2), e2 = cur(t => 1 - Math.exp(-t / 1.1), c.acc);
    g.circle(e1[0], e1[1], 4, c.a2); g.circle(e2[0], e2[1], 4, c.acc);
    g.line(A.X(0), A.Y(100 * xe), A.X(10), A.Y(100 * xe), c.a2, 1, [5, 4]);
    g.text(`エステル化：平衡で ${(100 * xe).toFixed(0)} %`, W - 12, A.Y(100 * xe) + 15, { al: 'right', size: 12, b: 1, col: c.a2 });
    g.text('けん化：100 % まで', W - 12, A.Y(100) - 6, { al: 'right', size: 12, b: 1, col: c.acc });
    g.text(`x²/((1−x)(${r}−x)) = 4`, 44, H - 12, { size: 12, col: c.mut });
  } };
PDEEP.add('yuki-r5', {
  t: 'エステル化はなぜ「酸から OH、アルコールから H」で、けん化はなぜ最後まで進むのか',
  sims: [SIM(250, 'フィッシャーのエステル化（求核アシル置換：付加 → 脱離）。色つきの O を追うと、エステルに入るのはアルコールの O で、水になるのは酸の OH だとわかる。', R5a, { end: '生成物', dur: 3.6 }), R5b],
  b: `
<h4>エステル化は「C=O への付加 → 脱離」</h4>
<p>カルボン酸の C=O の C は δ+ ですが、アルコールは弱い求核剤なので、そのままではほとんど反応しません。濃硫酸の H<sup>+</sup> が C=O の O に付くと C の δ+ が強まり、アルコールの O が攻撃できるようになります。</p>
<sim0>
<div class="key">アルコールの O が C に付き（付加）、酸の OH が H<sub>2</sub>O として外れる（脱離）。だから<b>エステルの –O– はアルコール由来、水の O は酸由来</b>。「酸から OH、アルコールから H」は、この機構をまとめた言い方です。</div>
<div class="eq">CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH<br>⇄ CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O</div>
<p>乳酸（OH と COOH をもつ）とエタノールなら、反応するのは乳酸の COOH とエタノールの OH です。サリチル酸とメタノールでも COOH がエステル化され、サリチル酸メチルになります（フェノール性 OH は残る）。</p>
<h4>平衡で止まる反応と、最後まで進む反応</h4>
<sim1>
<p>エステル化の平衡定数は約 4。酢酸とエタノールを 1 mol ずつ使うと $\\frac{x^2}{(1-x)^2}=4$ より $x=\\frac23$ で止まります。濃硫酸は触媒であると同時に水を吸収し、平衡を右へずらします。アルコールを過剰に使うのも同じ目的です。</p>
<div class="uni"><b>けん化が不可逆な理由</b>　OH<sup>−</sup> も同じように C=O を攻撃し（付加）、四面体中間体から C<sub>2</sub>H<sub>5</sub>O<sup>−</sup> が外れて（脱離）カルボン酸ができます。ところが、できた RCOOH（pKa 4.8）と C<sub>2</sub>H<sub>5</sub>O<sup>−</sup>（共役酸の pKa 16）が出会うと、H<sup>+</sup> がただちに移って RCOO<sup>−</sup> になります。この酸塩基反応の平衡定数は $10^{16-4.8}\\approx10^{11}$。カルボン酸イオンは負電荷をもつので、もう求核剤に攻撃されません。こうして逆反応の入口がふさがれ、けん化は100 % 進みます。</div>
<div class="eq">CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + NaOH → CH<sub>3</sub>COONa + C<sub>2</sub>H<sub>5</sub>OH</div>
<h4>フェノールとアミンは無水酢酸で</h4>
<p>フェノールの O の非共有電子対はベンゼン環に引き込まれていて（共鳴）、求核性が弱く、酢酸とのエステル化は平衡が大きく左に偏ります。そこで<b>無水酢酸</b>を使います。</p>
<div class="eq">C<sub>6</sub>H<sub>5</sub>OH + (CH<sub>3</sub>CO)<sub>2</sub>O<br>→ C<sub>6</sub>H<sub>5</sub>OCOCH<sub>3</sub> + CH<sub>3</sub>COOH</div>
<p>無水酢酸から外れるのは CH<sub>3</sub>COO<sup>−</sup>（酢酸の共役塩基）で、OH<sup>−</sup> よりずっと安定に外れられます。<b>外れる部分が安定な陰イオンほど反応しやすい</b>ので、反応性は 酸塩化物 ＞ 酸無水物 ＞ エステル ＞ アミド の順。アセチルサリチル酸（OH のアセチル化）や、アニリン + 無水酢酸 → アセトアニリド（N がアシル化されてアミド結合）も同じしくみです。N は O より電子を出しやすい（求核性が強い）ので、アニリンは触媒なしで反応します。</p>
<h4>NaOH の数は「生じる酸性基の数」</h4>
<div class="eq">C<sub>6</sub>H<sub>4</sub>(OCOCH<sub>3</sub>)COOH + 3NaOH<br>→ C<sub>6</sub>H<sub>4</sub>(ONa)COONa + CH<sub>3</sub>COONa + 2H<sub>2</sub>O</div>
<p>アセチルサリチル酸は、COOH の中和で1、エステルのけん化で1（酢酸ナトリウムになる）、けん化で現れたフェノール性 OH の中和で1、計3。サリチル酸メチルは、けん化で1（メタノールは中性で NaOH を使わない）とフェノール性 OH の中和で1、計2です。</p>
<h4>試験での使い方</h4>
<ul><li>エステル化：酸の OH ＋ アルコールの H → H<sub>2</sub>O。平衡（K ≈ 4）なので収率計算は平衡定数で。</li>
<li>けん化：不可逆。必要な NaOH ＝ エステル結合の数 ＋ 生じる酸性 OH・COOH の数。</li>
<li>フェノール・アミンのアシル化は無水酢酸（酸塩化物）。副生成物は酢酸。</li></ul>`
});

/* ================= r6 ベンゼンとトルエン ================= */
const R6r = hex('p', 130, 136, 30);
const R6a = [
  { s: 'π 電子が NO₂⁺ を攻撃', a: { ...R6r, H0: [130, 76, 'H'], N: [210, 78, 'NO₂'] }, b: [...kek('p', [0, 2, 4]), ['p0', 'H0', 1]], q: { N: '+' },
    c: [['p0-p1', 'N', -24]], t: 'HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻ でできた NO₂⁺（求電子剤）を π 電子が攻撃する。' },
  { s: 'σ錯体から H⁺ が抜ける', a: { ...R6r, H0: [112, 82, 'H'], N: [152, 78, 'NO₂'], Bs: [50, 56, 'HSO₄'] }, b: [...kek('p', [2, 4]), ['p0', 'H0', 1], ['p0', 'N', 1]], q: { p1: ['+', 12, 0], Bs: '−' },
    c: [['Bs@20', 'H0', -14], ['p0-H0', 'p0-p1', 18]], x: [[130, 184, 'δ+', 'ng', 11], [92, 116, 'δ+', 'ng', 11], [250, 136, 'σ錯体（芳香族性が', 'mut', 12], [250, 152, 'いったん失われる）', 'mut', 12]],
    t: '+ は 2・4・6 位に分散している。HSO₄⁻ が H⁺ を引き抜くと、その電子対が環に戻る。' },
  { s: 'ニトロベンゼン（置換で芳香族性が復活）', a: { ...R6r, N: [130, 72, 'NO₂'], Bs: [50, 56, 'H₂SO₄'] }, b: [...kek('p', [0, 2, 4]), ['p0', 'N', 1]], o: [],
    x: [[250, 136, '付加して止まらず', 'ok', 12], [250, 152, 'H⁺ を放して戻る', 'ok', 12]], t: '付加で止まると芳香族の安定化（約 150 kJ/mol）を失う。H⁺ を放せば取り戻せるので、置換になる。' }];
const R6b = { h: 230, cap: 'トルエンの σ 錯体の共鳴構造。攻撃位置を変えると、+ が CH₃ の付いた C に来る形があるか（オルト・パラ）、ないか（メタ）がわかる。', params: [{ k: 'a', l: '1 オルト／2 メタ／3 パラ', min: 1, max: 3, step: 1, v: 1 }],
  draw(g) {
    const { W, c, p } = g, a = p.a | 0, R = 24, cy = 112, act = Math.floor(g.t / 1.6) % 3;
    const V = (cx, i) => { const an = (-90 + 60 * (((i % 6) + 6) % 6)) * Math.PI / 180; return [cx + R * Math.cos(an), cy + R * Math.sin(an)]; };
    const plus = [a + 1, a + 3, a + 5].map(v => v % 6), dbl = [[[a + 2, a + 3], [a + 4, a + 5]], [[a + 1, a + 2], [a + 4, a + 5]], [[a + 1, a + 2], [a + 3, a + 4]]];
    let good = false;
    [0, 1, 2].forEach(j => {
      const cx = W * (2 * j + 1) / 6, on = j === act, st = plus[j] === 0;
      if (st) good = true;
      if (on) { g.ctx.save(); g.ctx.globalAlpha = .14; g.circle(cx, cy, R + 22, st ? c.ok : c.mut); g.ctx.restore(); }
      for (let i = 0; i < 6; i++) { const u = V(cx, i), v = V(cx, i + 1); g.line(u[0], u[1], v[0], v[1], c.ink, 1.6); }
      dbl[j].forEach(([i1, i2]) => { const u = V(cx, i1), v = V(cx, i2), s = .78; g.line(cx + (u[0] - cx) * s, cy + (u[1] - cy) * s, cx + (v[0] - cx) * s, cy + (v[1] - cy) * s, c.ink, 1.6); });
      const t0 = V(cx, 0); g.line(t0[0], t0[1], t0[0], t0[1] - 16, c.ink, 1.6); g.text('CH₃', t0[0], t0[1] - 20, { al: 'center', size: 12, b: 1 });
      const va = V(cx, a), ox = (va[0] - cx) / R, oy = (va[1] - cy) / R;
      g.text('H', va[0] + ox * 12 - oy * 8, va[1] + oy * 12 + ox * 8 + 4, { al: 'center', size: 11, col: c.mut });
      g.text('E', va[0] + ox * 12 + oy * 8, va[1] + oy * 12 - ox * 8 + 4, { al: 'center', size: 11, b: 1, col: c.a2 });
      const vp = V(cx, plus[j]); chg(g, cx + (vp[0] - cx) * .55, cy + (vp[1] - cy) * .55, '+', st ? c.ok : c.ng);
      if (j < 2) g.text('↔', W * (j + 1) / 3, cy + 4, { al: 'center', size: 14, col: c.mut });
      if (st) g.text('第三級型', cx, cy + R + 34, { al: 'center', size: 12, b: 1, col: c.ok });
    });
    g.text(['', 'オルト位を攻撃', 'メタ位を攻撃', 'パラ位を攻撃'][a], 8, 18, { size: 13, b: 1 });
    wrap(g, good ? '+ が CH₃ の付いた C に来る形がある。CH₃ が電子を押し出して + を安定化 → 速い' : 'どの形でも + は CH₃ の隣にしか来ない → 安定化されず遅い', 8, g.H - 26, g.W - 16, { size: 12, b: 1, col: good ? c.ok : c.ng });
  } };
PDEEP.add('yuki-r6', {
  t: 'ベンゼンはなぜ付加せず置換し、トルエンはなぜ 2,4,6 位に置換されるのか',
  sims: [SIM(230, 'ニトロ化（求電子置換）。NO₂⁺ が付いた σ 錯体は + をもち芳香族性を失っているが、H⁺ を放すと芳香族性が戻る。', R6a, { end: '生成物' }), R6b],
  b: `
<h4>ベンゼンの特別な安定さ</h4>
<p>シクロヘキセン（C=C 1個）に H<sub>2</sub> を付加すると 120 kJ/mol の発熱です。C=C が3個あるなら 360 kJ/mol のはずですが、ベンゼンの実測は 208 kJ/mol。約 150 kJ/mol だけ、ベンゼンは「3個の C=C」より安定です。π 電子6個が環全体に広がっていること（<b>芳香族性</b>）によるこの安定化が、ベンゼンの反応のすべてを決めています。</p>
<h4>求電子置換：付加しかけて、H<sup>+</sup> を放す</h4>
<sim0>
<div class="key">求電子剤 E<sup>+</sup> が π 電子を攻撃すると、+ をもつ <b>σ 錯体</b>ができます（ここまではアルケンへの付加と同じ）。このあと陰イオンが付加すると芳香族性を失ったままですが、H<sup>+</sup> を放せば芳香族性が戻ります。だから付加ではなく置換になるのです。</div>
<p>ベンゼンの π 電子はアルケンほど攻撃的でないので、Br<sub>2</sub> や HNO<sub>3</sub> のままでは反応しません。<b>強い求電子剤をつくる</b>のが触媒の役目です。</p>
<ul><li><b>ニトロ化</b>：HNO<sub>3</sub> + 2H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup> + H<sub>3</sub>O<sup>+</sup> + 2HSO<sub>4</sub><sup>−</sup>。より強い酸の硫酸が硝酸に H<sup>+</sup> を渡し、H<sub>2</sub>O が外れて NO<sub>2</sub><sup>+</sup> ができます。温度を上げすぎるとジニトロ化が進むので約 60 ℃。</li>
<li><b>スルホン化</b>：濃硫酸中の SO<sub>3</sub>（S が強い δ+）が求電子剤。逆反応も起こる珍しい置換です。</li>
<li><b>ハロゲン化（Fe）</b>：Fe と Cl<sub>2</sub> から FeCl<sub>3</sub> ができ、Cl–Cl–FeCl<sub>3</sub> と結合して Cl を強い δ+ にします（ルイス酸）。</li></ul>
<div class="eq">C<sub>6</sub>H<sub>6</sub> + HNO<sub>3</sub> → C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub> + H<sub>2</sub>O<br>C<sub>6</sub>H<sub>6</sub> + Cl<sub>2</sub> → C<sub>6</sub>H<sub>5</sub>Cl + HCl</div>
<h4>光・高圧なら付加になる理由</h4>
<p>紫外線を当てると Cl· ができ、ラジカルが π 電子に付加します。ラジカル付加には「H<sup>+</sup> を放して芳香族に戻る」道がなく、次々に Cl が付いて C<sub>6</sub>H<sub>6</sub>Cl<sub>6</sub>（ヘキサクロロシクロヘキサン）になります。HCl は出ません。Ni 触媒・高圧の H<sub>2</sub> 付加も、芳香族の安定化を失ってでも進むよう、強い条件で押し切っています（3H<sub>2</sub> 付加全体では発熱）。V<sub>2</sub>O<sub>5</sub> による空気酸化では環そのものが壊れ、C 4個が無水マレイン酸、2個が CO<sub>2</sub> になります。</p>
<h4>配向性：CH<sub>3</sub> はオルト・パラ</h4>
<sim1>
<p>σ 錯体の + は、攻撃された C から見てオルト・パラの位置に分散します。トルエンのオルト位やパラ位を攻撃すると、+ がちょうど CH<sub>3</sub> の付いた C に来る共鳴構造が現れます。アルキル基は電子を押し出して隣の + を安定化する（第三級カルボカチオンが安定なのと同じ理由）ので、この σ 錯体はできやすく、反応が速くなります。メタ位ではこの形がありません。</p>
<div class="uni"><b>超共役と遷移状態</b>　CH<sub>3</sub> の C–H 結合の σ 電子が、隣の空の p 軌道に少し流れ込むのが「超共役」です。σ 錯体と、そこへ至る遷移状態のエネルギーは近い（ハモンドの仮説）ので、σ 錯体が安定な位置ほど活性化エネルギーが小さく速く反応します。OH、NH<sub>2</sub> は非共有電子対を直接環に与えるので、さらに強いオルト・パラ配向性です。NO<sub>2</sub>、COOH、SO<sub>3</sub>H は電子を引くので + が隣に来る形が不利になり、メタ配向性になります。</div>
<div class="eq">C<sub>6</sub>H<sub>5</sub>CH<sub>3</sub> + 3HNO<sub>3</sub><br>→ C<sub>6</sub>H<sub>2</sub>(CH<sub>3</sub>)(NO<sub>2</sub>)<sub>3</sub> + 3H<sub>2</sub>O</div>
<p>CH<sub>3</sub> から見てオルト2か所とパラ1か所で、2,4,6-トリニトロトルエン（TNT）です。</p>
<h4>側鎖の酸化</h4>
<div class="eq">C<sub>6</sub>H<sub>5</sub>CH<sub>3</sub> + 2KMnO<sub>4</sub><br>→ C<sub>6</sub>H<sub>5</sub>COOK + 2MnO<sub>2</sub> + KOH + H<sub>2</sub>O</div>
<p>環の隣の C–H（ベンジル位）は、H が抜けたあとのラジカルや陽イオンが環と共鳴して安定なので酸化されやすく、側鎖の長さにかかわらず COOH まで酸化されます。CH<sub>3</sub> の C は −3 → +3 で 6e<sup>−</sup>、MnO<sub>4</sub><sup>−</sup> → MnO<sub>2</sub>（中性）は 3e<sup>−</sup> なので KMnO<sub>4</sub> は2個。中性〜塩基性なので安息香酸は塩になり、塩酸で遊離させます。</p>
<h4>試験での使い方</h4>
<ul><li>触媒（Fe・濃硫酸）→ 置換、光・Ni 高圧 → 付加。付加では HCl・H<sub>2</sub>O が出ない。</li>
<li>CH<sub>3</sub>・OH・NH<sub>2</sub>・ハロゲンはオルト・パラ、NO<sub>2</sub>・COOH・SO<sub>3</sub>H はメタ。</li>
<li>側鎖はどんな長さでも COOH 1個に（C 数が減る）。</li></ul>`
});
/* ================= r7 フェノール ================= */
const R7items = { Pic: { a: 'ピクリン酸', b: 'ピクラート⁻', k: 0.4 }, CA: { a: 'H₂CO₃', b: 'HCO₃⁻', k: 6.4 }, Ph: { a: 'C₆H₅OH', b: 'C₆H₅O⁻', k: 10.0 }, HC: { a: 'HCO₃⁻', b: 'CO₃²⁻', k: 10.3 },
  W: { a: 'H₂O', b: 'OH⁻', k: 15.7 }, Et: { a: 'C₂H₅OH', b: 'C₂H₅O⁻', k: 16 } };
const R7r = hex('p', 110, 156, 28);
const R7b = [
  { s: 'オルト位の C が CO₂ を攻撃', a: { ...R7r, O: [110, 96, 'O'], Na: [62, 78, 'Na⁺'], H1: [156, 140, 'H'], Cc: [196, 112, 'C'], Oc1: [196, 78, 'O'], Oc2: [196, 146, 'O'] },
    b: [...kek('p', [0, 2, 4]), ['p0', 'O', 1], ['p1', 'H1', 1], ['Cc', 'Oc1', 2], ['Cc', 'Oc2', 2]], q: { O: '−' }, l: { O: [180, 270] },
    c: [['O@180', 'O-p0', -16], ['p0-p1', 'Cc', -14], ['Cc-Oc1', 'Oc1', 14]], x: [[290, 50, '約125℃', 'acc', 13], [290, 66, '約100気圧', 'acc', 13]],
    t: 'O⁻ の電子が環に押し込まれ、オルト位の C が CO₂ の C（δ+）を攻撃する。Na⁺ が O⁻ と CO₂ の O を両方つかまえて近づける。' },
  { s: 'H が移って芳香族に戻る', a: { ...R7r, O: [110, 96, 'O'], Na: [126, 58, 'Na⁺'], H1: [150, 176, 'H'], Cc: [168, 116, 'C'], Oc1: [160, 84, 'O'], Oc2: [204, 124, 'O'] },
    b: [...kek('p', [2, 4]), ['p0', 'O', 2], ['p1', 'H1', 1], ['p1', 'Cc', 1], ['Cc', 'Oc1', 1], ['Cc', 'Oc2', 2]], q: { Oc1: ['−', 10, -8] },
    c: [['p1-H1', 'p0-p1', -18], ['p0-O', 'O', 16]], x: [[290, 50, '約125℃', 'acc', 13], [290, 66, '約100気圧', 'acc', 13]],
    t: '芳香族性を失った中間体。C–H の H⁺ が外れ、最終的に O に移ると環が芳香族に戻る（互変異性）。' },
  { s: 'サリチル酸ナトリウム', a: { ...R7r, O: [110, 96, 'O'], Na: [126, 58, 'Na⁺'], H1: [84, 80, 'H'], Cc: [168, 116, 'C'], Oc1: [160, 84, 'O'], Oc2: [204, 124, 'O'] },
    b: [...kek('p', [0, 2, 4]), ['p0', 'O', 1], ['O', 'H1', 1], ['p1', 'Cc', 1], ['Cc', 'Oc1', 1], ['Cc', 'Oc2', 2]], q: { Oc1: ['−', 10, -8] },
    x: [[280, 150, 'COONa はオルト位', 'ok', 12]], t: 'OH と COO⁻ がオルト位に並ぶ。希硫酸を加えるとサリチル酸が遊離する。' }];
PDEEP.add('yuki-r7', {
  t: 'フェノールはなぜ弱い酸で、なぜ触媒なしで臭素と反応し、なぜ CO₂ でオルト位にカルボキシ基が入るのか',
  sims: [pkaSim(R7items, [['Ph', 'W', 'フェノール + NaOH'], ['Et', 'W', 'エタノール + NaOH'], ['CA', 'Ph', 'フェノキシド + CO₂ + H₂O'], ['HC', 'Ph', 'フェノキシド + HCO₃⁻'], ['Pic', 'CA', 'ピクリン酸 + NaHCO₃']],
      { min: -1, max: 17, cap: 'フェノール（pKa 10.0）は炭酸（6.4）より弱く、HCO₃⁻（10.3）よりわずかに強い。だから CO₂ を通じると NaHCO₃ ができて止まる。' }),
    SIM(250, 'コルベ・シュミット反応。高温・高圧で CO₂ を押し込むと、フェノキシドのオルト位が CO₂ を攻撃する。', R7b, { end: '生成物' })],
  b: `
<h4>フェノールが酸になる理由</h4>
<p>フェノールが H<sup>+</sup> を出してできる C<sub>6</sub>H<sub>5</sub>O<sup>−</sup> では、O の負電荷がベンゼン環のオルト・パラ位に広がります（共鳴）。負電荷が分散するので、エトキシド C<sub>2</sub>H<sub>5</sub>O<sup>−</sup>（負電荷が O に集中）より安定です。その分だけフェノールは H<sup>+</sup> を出しやすく、pKa 10.0 の弱い酸になります。</p>
<div class="key">酸の強さ：カルボン酸（4〜5）＞ 炭酸（6.4）＞ <b>フェノール（10.0）</b>＞ HCO<sub>3</sub><sup>−</sup>（10.3）＞ 水（15.7）≒ アルコール（16）<br>
・NaOH と中和する（アルコールはしない）<br>・NaHCO<sub>3</sub> とは反応しない<br>・フェノキシドに CO<sub>2</sub> を通じると遊離する</div>
<sim0>
<div class="eq">C<sub>6</sub>H<sub>5</sub>OH + NaOH → C<sub>6</sub>H<sub>5</sub>ONa + H<sub>2</sub>O<br>C<sub>6</sub>H<sub>5</sub>ONa + CO<sub>2</sub> + H<sub>2</sub>O<br>→ C<sub>6</sub>H<sub>5</sub>OH + NaHCO<sub>3</sub></div>
<p>なぜ Na<sub>2</sub>CO<sub>3</sub> ではなく NaHCO<sub>3</sub> か：C<sub>6</sub>H<sub>5</sub>O<sup>−</sup> は H<sub>2</sub>CO<sub>3</sub>（6.4）からは H<sup>+</sup> を受け取れますが、HCO<sub>3</sub><sup>−</sup>（10.3）からは受け取れません（K ≈ 10<sup>−0.3</sup>）。だから CO<sub>3</sub><sup>2−</sup> まで進まないのです。Na との反応（2C<sub>6</sub>H<sub>5</sub>OH + 2Na → 2C<sub>6</sub>H<sub>5</sub>ONa + H<sub>2</sub>）はアルコールと同じく O–H の H<sup>+</sup> の還元です。サリチル酸は COOH と OH の両方が NaOH と反応するので NaOH 2 mol。</p>
<p>ピクリン酸（2,4,6-トリニトロフェノール）は、電子を強く引く NO<sub>2</sub> が3個あって負電荷をさらに分散させるので、pKa 0.4 の強い酸です。</p>
<h4>臭素水に触媒なしで反応し、3置換まで進む</h4>
<div class="eq">C<sub>6</sub>H<sub>5</sub>OH + 3Br<sub>2</sub> → C<sub>6</sub>H<sub>2</sub>Br<sub>3</sub>OH↓ + 3HBr</div>
<p>OH の O は非共有電子対を環に与え、オルト・パラ位の電子密度を大きく上げます。σ 錯体の + も O の電子対で直接打ち消せるので、ベンゼンでは必要だった Fe 触媒なしで Br<sub>2</sub> が反応し、2・4・6 位がすべて置換されます（2,4,6-トリブロモフェノールの白色沈殿）。ニトロ化でピクリン酸ができるのも同じ配向性です。</p>
<h4>フェノールのつくり方</h4>
<div class="eq">C<sub>6</sub>H<sub>5</sub>SO<sub>3</sub>Na + 2NaOH<br>→ C<sub>6</sub>H<sub>5</sub>ONa + Na<sub>2</sub>SO<sub>3</sub> + H<sub>2</sub>O</div>
<p><b>アルカリ融解</b>：約 300 ℃ で OH<sup>−</sup> が SO<sub>3</sub><sup>−</sup> の付いた C を攻撃し、C–S 結合の電子対を S 側が持って SO<sub>3</sub><sup>2−</sup>（亜硫酸イオン）が外れます。だから硫酸塩ではなく亜硫酸塩。生じたフェノールはさらに NaOH で中和されるので、NaOH は 2 mol です。</p>
<p><b>クメン法</b>：</p>
<ol><li>プロペン + H<sup>+</sup> → (CH<sub>3</sub>)<sub>2</sub>CH<sup>+</sup>。H<sup>+</sup> は端の C に付き、安定な第二級カルボカチオンができる（マルコフニコフ則）。これがベンゼンを攻撃するので、プロピル基ではなくイソプロピル基（クメン）になります。</li>
<li>クメンの第三級・ベンジル位の C–H は弱く、O<sub>2</sub> によるラジカル連鎖で C–OOH になります。</li>
<li>酸で –O–OH の O–O が切れるとき、フェニル基が O 上へ移り（転位）、加水分解でフェノールとアセトンに分かれます。</li></ol>
<h4>コルベ・シュミット反応</h4>
<sim1>
<div class="eq">C<sub>6</sub>H<sub>5</sub>ONa + CO<sub>2</sub> → C<sub>6</sub>H<sub>4</sub>(OH)COONa</div>
<div class="uni"><b>なぜ高温・高圧で、なぜオルト位か</b>　CO<sub>2</sub> の C は δ+ ですが、求電子剤としては弱く、しかも気体なので常圧では濃度が低すぎます。高圧（約 100 気圧）で濃度を上げ、高温（約 125 ℃）で活性化エネルギーを超えさせます。フェノキシドの O<sup>−</sup> が電子を押し込んでオルト・パラ位が求核的になり、さらに Na<sup>+</sup> が O<sup>−</sup> と CO<sub>2</sub> の O を同時に配位して CO<sub>2</sub> をオルト位のすぐそばに固定するので、オルト体が主生成物になります（K<sup>+</sup> 塩ではパラ体が増えることが知られています）。水溶液に常圧で CO<sub>2</sub> を通じても、起こるのは上の酸塩基反応（フェノールの遊離）だけです。</div>
<h4>試験での使い方</h4>
<ul><li>「NaOH に溶けて NaHCO<sub>3</sub> に溶けない」＝フェノール類。CO<sub>2</sub> を通じると遊離。</li>
<li>臭素水で白色沈殿・FeCl<sub>3</sub> で紫色 → フェノール性 OH。置換は 2,4,6 位。</li>
<li>CO<sub>2</sub>：水溶液・常圧なら弱酸の遊離、固体・高温高圧ならサリチル酸ナトリウム。</li></ul>`
});

/* ================= r8 アニリン ================= */
const R8A = hex('a', 54, 80, 22, 0), R8B = hex('b', 166, 134, 24);
const R8b = [
  { s: 'パラ位の C が N を攻撃', a: { ...R8A, ...R8B, N1: [104, 80, 'N'], N2: [132, 80, 'N'], O: [166, 188, 'O'], Hb: [166, 82, 'H'] },
    b: [...kek('a', [0, 2, 4]), ...kek('b', [0, 2, 4]), ['a0', 'N1', 1], ['N1', 'N2', 3], ['b3', 'O', 1], ['b0', 'Hb', 1]], q: { N1: ['+', 0, -15], O: '−' }, l: { O: [0, 180, 90] },
    c: [['O@0', 'O-b3', -16], ['b0-b1', 'N2', 20], ['N1-N2', 'N1', -16]], x: [[290, 60, '0〜5 ℃', 'a2', 13]],
    t: 'Ar–N≡N⁺ は弱い求電子剤。O⁻ の電子が環を通ってパラ位へ押し出され、そこが N を攻撃する。' },
  { s: 'H⁺ が抜けて芳香族に戻る', a: { ...R8A, ...R8B, N1: [104, 80, 'N'], N2: [136, 92, 'N'], O: [166, 188, 'O'], Hb: [190, 90, 'H'] },
    b: [...kek('a', [0, 2, 4]), ...kek('b', [1, 4]), ['a0', 'N1', 1], ['N1', 'N2', 2], ['b3', 'O', 2], ['b0', 'Hb', 1], ['b0', 'N2', 1]], l: { O: [0, 180], N1: [270], N2: [90] },
    c: [['b0-Hb', 'b0-b1', 18], ['b3-O', 'O', 16]], x: [[290, 60, '0〜5 ℃', 'a2', 13]], t: 'σ 錯体。C–H の H⁺ が抜けると、その電子対が環に戻って芳香族性が回復する。' },
  { s: 'p-ヒドロキシアゾベンゼン', a: { ...R8A, ...R8B, N1: [104, 80, 'N'], N2: [136, 92, 'N'], O: [166, 188, 'OH'] },
    b: [...kek('a', [0, 2, 4]), ...kek('b', [0, 2, 4]), ['a0', 'N1', 1], ['N1', 'N2', 2], ['b3', 'O', 1], ['b0', 'N2', 1]], l: { N1: [270], N2: [90] },
    x: [[270, 130, '橙赤色', 'acc', 14], [270, 148, '（アゾ化合物）', 'acc', 12]], t: '–N=N– が2つのベンゼン環をつなぎ、長くつながった π 電子が可視光（青）を吸収するので色がつく。' }];
const R8a = { h: 220, cap: '塩化ベンゼンジアゾニウムの分解（モデル：活性化エネルギー 100 kJ/mol、25 ℃ の半減期 3 時間とした目安）。温度が 20 ℃ 上がると速さは十数倍になる。', params: [{ k: 'T', l: '温度', min: 0, max: 40, step: 5, v: 5, u: '℃' }],
  draw(g) {
    const { W, H, c, p } = g, Ea = 100000, Rg = 8.314, k = Math.log(2) / 3 * Math.exp(-Ea / Rg * (1 / (p.T + 273) - 1 / 298)), tt = Math.min(6, (g.t * 1.2) % 8.5);
    const A = g.axes({ x: 34, y: 30, w: W - 130, h: H - 66, xmax: 6, ymax: 115, xl: '時間 [h]', yl: '残り [%]' });
    for (let h = 1; h <= 5; h++) g.text(String(h), A.X(h), A.Y(0) + 13, { al: 'center', size: 11, col: c.mut });
    const pts = []; for (let i = 0; i <= 60; i++) { const t = tt * i / 60; pts.push([A.X(t), A.Y(100 * Math.exp(-k * t))]); }
    g.poly(pts, p.T <= 5 ? c.ok : p.T <= 20 ? c.acc : c.ng, 2.5); const e = pts[pts.length - 1]; g.circle(e[0], e[1], 4, c.ink);
    const th = Math.log(2) / k;
    g.text(`半減期 約 ${th >= 10 ? th.toFixed(0) : th >= 1 ? th.toFixed(1) : (th * 60).toFixed(0)} ${th >= 1 ? '時間' : '分'}`, 44, 22, { size: 13, b: 1 });
    const bx = W - 82, by = 48, bw = 66, bh = 110;
    g.poly([[bx, by], [bx, by + bh], [bx + bw, by + bh], [bx + bw, by]], c.ink, 1.5);
    g.ctx.save(); g.ctx.globalAlpha = .25; g.rect(bx + 1, by + 30, bw - 2, bh - 31, c.a2); g.ctx.restore();
    const nb = Math.min(24, Math.round(k * 10));
    for (let i = 0; i < nb; i++) { const ph = (g.t * (0.6 + (i % 5) * .15) + i * .37) % 1; g.circle(bx + 8 + ((i * 37) % (bw - 16)), by + bh - 6 - ph * (bh - 40), 2.5, null, c.ink, 1); }
    g.text('N₂ の泡', bx + bw / 2, by + bh + 16, { al: 'center', size: 12, col: c.mut });
    g.text(p.T <= 5 ? '氷冷：ほぼ安定' : p.T <= 20 ? 'ゆっくり分解' : 'フェノールに分解', bx + bw / 2, by + bh + 32, { al: 'center', size: 12, b: 1, col: p.T <= 5 ? c.ok : c.ng });
  } };
PDEEP.add('yuki-r8', {
  t: 'アニリンはなぜ弱い塩基で、ジアゾ化はなぜ氷冷で行い、カップリングはなぜパラ位で起こるのか',
  sims: [R8a, SIM(250, 'ジアゾカップリング。弱い求電子剤のジアゾニウムイオンは、電子の豊富なフェノキシドのパラ位だけを攻撃できる。', R8b, { end: '生成物' })],
  b: `
<h4>アニリンは弱い塩基</h4>
<p>アニリンの N の非共有電子対はベンゼン環の π 電子と共鳴して環に広がっているので、H<sup>+</sup> を受け取りにくくなっています。共役酸 C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub><sup>+</sup> の pKa は 4.6 で、NH<sub>4</sub><sup>+</sup>（9.3）よりずっと小さい（＝アニリンはアンモニアより弱い塩基）。それでも塩酸には H<sup>+</sup> を受け取って溶けます。</p>
<div class="eq">C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + HCl → C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub>Cl<br>C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub>Cl + NaOH<br>→ C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + NaCl + H<sub>2</sub>O</div>
<p>2つ目は「弱塩基の遊離」。強い塩基 OH<sup>−</sup> が H<sup>+</sup> を奪い返し、水に溶けにくいアニリンが油状で分離します。</p>
<h4>ニトロベンゼンの還元：電子 6 個</h4>
<div class="eq">C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub> + 6H<sup>+</sup> + 6e<sup>−</sup> → C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + 2H<sub>2</sub>O<br>Sn → Sn<sup>4+</sup> + 4e<sup>−</sup></div>
<div class="key">N の酸化数は +3（NO<sub>2</sub>）→ −3（NH<sub>2</sub>）で 6e<sup>−</sup>、Sn は 0 → +4 で 4e<sup>−</sup>。最小公倍数 12 にそろえて <b>ニトロベンゼン 2 : Sn 3</b>。濃塩酸が大量にあるので、できたアニリンは H<sup>+</sup> を受け取って塩酸塩になります。</div>
<div class="eq">2C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub> + 3Sn + 14HCl<br>→ 2C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub>Cl + 3SnCl<sub>4</sub> + 4H<sub>2</sub>O</div>
<p>H<sub>2</sub>（Ni 触媒）で還元すれば、酸がないので直接アニリンになります（C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub> + 3H<sub>2</sub> → C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + 2H<sub>2</sub>O。H<sub>2</sub> 1個が 2e<sup>−</sup> なので 3個）。</p>
<h4>ジアゾ化と、氷冷の理由</h4>
<div class="eq">C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + Na&#8288;NO<sub>2</sub> + 2HCl<br>→ C<sub>6</sub>H<sub>5</sub>N<sub>2</sub>Cl + NaCl + 2H<sub>2</sub>O</div>
<p>Na&#8288;NO<sub>2</sub> + HCl で生じた HNO<sub>2</sub> に H<sup>+</sup> が付き、H<sub>2</sub>O が外れて NO<sup>+</sup> ができます。アニリンの N が NO<sup>+</sup> を攻撃し、H の移動と H<sub>2</sub>O の脱離をくり返して Ar–N≡N<sup>+</sup> になります。HCl 2個は、HNO<sub>2</sub> をつくる分と、Cl<sup>−</sup> を供給して塩にする分です。</p>
<sim0>
<div class="uni"><b>N<sub>2</sub> は最高の「脱離基」</b>　Ar–N<sub>2</sub><sup>+</sup> から N<sub>2</sub> が外れると、N≡N（結合エネルギー 945 kJ/mol）という極めて安定な分子が気体として出ていきます。$\\Delta H$ が大きく負で、気体が生じて $\\Delta S$ も大きく正なので、分解はいったん始まると戻りません。ベンゼンジアゾニウムは、環との共鳴で少し安定化されているので低温なら水中で数時間〜数日もちますが、アレニウスの式 $k=Ae^{-E_a/RT}$ に従って温度とともに急速に分解が速くなり、生じた陽イオンに水が付いてフェノールになります。</div>
<div class="eq">C<sub>6</sub>H<sub>5</sub>N<sub>2</sub>Cl + H<sub>2</sub>O → C<sub>6</sub>H<sub>5</sub>OH + N<sub>2</sub> + HCl</div>
<h4>ジアゾカップリング：パラ位で起こる理由</h4>
<sim1>
<p>ジアゾニウムイオンの末端 N は + を帯びていますが、正電荷が環に分散しているので求電子剤としては弱く、ベンゼンそのものは攻撃できません。フェノキシドイオンは O<sup>−</sup> が環に電子を強く押し込み、オルト・パラ位が非常に求核的です。大きな Ar–N<sub>2</sub><sup>+</sup> は立体的に混み合ったオルト位より、空いているパラ位を攻撃します。</p>
<div class="eq">C<sub>6</sub>H<sub>5</sub>N<sub>2</sub>Cl + C<sub>6</sub>H<sub>5</sub>ONa<br>→ C<sub>6</sub>H<sub>5</sub>–N=N–C<sub>6</sub>H<sub>4</sub>–OH + NaCl</div>
<p>カップリングも、ジアゾニウム塩が分解しないよう冷やしたまま行います。</p>
<h4>アミドの加水分解</h4>
<div class="eq">C<sub>6</sub>H<sub>5</sub>NHCOCH<sub>3</sub> + H<sub>2</sub>O + HCl<br>→ C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub>Cl + CH<sub>3</sub>COOH</div>
<p>アミドはエステルより安定（N の電子対が C=O と共鳴）なので、酸とともに加熱が必要です。機構はエステルの加水分解と同じ付加 → 脱離で、外れたアニリンが HCl と塩をつくるため逆戻りしません。</p>
<h4>試験での使い方</h4>
<ul><li>Sn + HCl の還元：ニトロベンゼン 2 : Sn 3、生成物は塩酸塩。NaOH で遊離。</li>
<li>ジアゾ化・カップリングは 5 ℃ 以下。温めるとフェノール ＋ N<sub>2</sub>。</li>
<li>カップリングの相手はフェノキシド（塩基性）、結合するのはパラ位。</li></ul>`
});
/* ================= r9 高分子 ================= */
const R9pos = { R: [26, 110], A1: [62, 130], B1: [98, 110], A2: [134, 130], B2: [170, 110], A3: [206, 130], B3: [242, 110] };
function R9fr(n) {
  const a = { R: [...R9pos.R, 'R'] }, b = [], add = (k, x, y, inChain) => { a['A' + k] = [x, y, 'CH₂']; a['B' + k] = [x + 36, inChain ? y - 20 : y, 'CH']; a['Cl' + k] = [x + 36, inChain ? y - 52 : y + 30, 'Cl']; };
  for (let k = 1; k <= 3; k++) {
    if (k <= n) { a['A' + k] = [...R9pos['A' + k], 'CH₂']; a['B' + k] = [...R9pos['B' + k], 'CH']; a['Cl' + k] = [R9pos['B' + k][0], 78, 'Cl']; b.push([k === 1 ? 'R' : 'B' + (k - 1), 'A' + k, 1], ['A' + k, 'B' + k, 1], ['B' + k, 'Cl' + k, 1]); }
    else { add(k, R9pos['A' + k][0] + (k === n + 1 ? 6 : 30), k === n + 1 ? 168 : 196, false); b.push(['A' + k, 'B' + k, 2], ['B' + k, 'Cl' + k, 1]); }
  }
  const end = n === 0 ? 'R' : 'B' + n, nx = n + 1;
  return { a, b, r: { [end]: n === 0 ? 0 : 20 }, c: n < 3 ? [[end + '@' + (n === 0 ? 0 : 20), end + '-A' + nx, -14, 'h'], ['A' + nx + '-B' + nx, end + '-A' + nx, 14, 'h'], ['A' + nx + '-B' + nx, 'B' + nx, -14, 'h']] : null };
}
const R9a = [
  { ...R9fr(0), s: '開始剤のラジカルが C=C に付加', t: '開始剤から生じたラジカル R· が、塩化ビニルの π 電子1個とペアをつくる。残りの1個は反対側の C へ。' },
  { ...R9fr(1), s: '新しいラジカルが次の単量体へ', t: 'ラジカルは Cl の付いた C 側にできる（Cl が不対電子を安定化）。だから必ず CH₂ 側から次の単量体に付く（頭–尾結合）。' },
  { ...R9fr(2), s: 'くり返し（連鎖成長）', t: '付加のたびに末端に新しいラジカルが生まれる。原子は1個も外れない（副生成物なし）。' },
  { ...R9fr(3), s: '数千回くり返してポリ塩化ビニル', x: [[290, 160, '…数千回', 'acc', 14]], t: 'ラジカルどうしが出会うと停止。分子量が数万〜数十万の高分子になる。' }];
const R9b = { h: 240, cap: '1粒が単量体1個。付加重合では成長中の末端（印）だけが次々に単量体を取りこむ。縮合重合では、どの分子どうしもつながれるので、全体が少しずつ長くなる。', params: [{ k: 'm', l: '0 付加重合／1 縮合重合', min: 0, max: 1, step: 1, v: 0 }],
  draw(g) {
    const { W, c, p } = g, cols = 10, rows = 4, N = cols * rows, sx = 30, sy = 30, x0 = (W - sx * (cols - 1)) / 2, y0 = 62, cond = p.m > .5, S = g.state;
    if (!S.par || (S.doneAt != null && g.t - S.doneAt > 2.5)) { Object.assign(S, { par: [...Array(N).keys()], deg: Array(N).fill(0), bonds: [], act: [], used: Array(N).fill(false), w: 0, last: g.t, doneAt: null }); }
    const find = i => S.par[i] === i ? i : (S.par[i] = find(S.par[i]));
    const nb = i => { const r = Math.floor(i / cols), q = i % cols, o = []; if (q > 0) o.push(i - 1); if (q < cols - 1) o.push(i + 1); if (r > 0) o.push(i - cols); if (r < rows - 1) o.push(i + cols); return o; };
    const link = (i, j) => { S.bonds.push([i, j]); S.deg[i]++; S.deg[j]++; S.par[find(i)] = find(j); S.used[i] = S.used[j] = true; };
    if (S.doneAt == null && g.t - S.last > .3) {
      S.last = g.t;
      if (cond) {
        for (let k = 0; k < 2; k++) { const cand = []; for (let i = 0; i < N; i++) if (S.deg[i] < 2) nb(i).forEach(j => { if (j > i && S.deg[j] < 2 && find(i) !== find(j)) cand.push([i, j]); });
          if (!cand.length) { S.doneAt = g.t; break; } const [i, j] = cand[Math.floor(Math.random() * cand.length)]; link(i, j); S.w++; }
      } else {
        const free = i => !S.used[i];
        if (S.act.length < 1) { const fs = [...Array(N).keys()].filter(free); if (fs.length < 2) S.doneAt = g.t; else { const i = fs[Math.floor(Math.random() * fs.length)]; S.used[i] = true; S.act.push(i); } }
        const na = []; S.act.forEach(e => { const fn = nb(e).filter(free); if (fn.length) { const n = fn[Math.floor(Math.random() * fn.length)]; link(e, n); na.push(n); } }); S.act = na;
      }
    }
    S.bonds.forEach(([i, j]) => g.line(x0 + (i % cols) * sx, y0 + Math.floor(i / cols) * sy, x0 + (j % cols) * sx, y0 + Math.floor(j / cols) * sy, c.ink, 3));
    for (let i = 0; i < N; i++) { const x = x0 + (i % cols) * sx, y = y0 + Math.floor(i / cols) * sy, typ = cond ? ((i % cols) + Math.floor(i / cols)) % 2 : 0;
      g.circle(x, y, 7, typ ? c.acc : c.a2, S.used[i] ? c.ink : null, 1); }
    if (!cond) S.act.forEach(e => g.circle(x0 + (e % cols) * sx, y0 + Math.floor(e / cols) * sy, 11, null, c.ng, 2));
    const roots = new Set(); for (let i = 0; i < N; i++) roots.add(find(i));
    const size = {}; for (let i = 0; i < N; i++) size[find(i)] = (size[find(i)] || 0) + 1;
    const chains = [...roots].filter(r => size[r] > 1), mono = [...roots].length - chains.length;
    g.text(cond ? '縮合重合（ジカルボン酸 ＋ ジアミン）' : '付加重合（連鎖重合）', 8, 20, { size: 13, b: 1 });
    if (cond) { g.text(`分子の数 ${roots.size}　平均 ${(N / roots.size).toFixed(1)} 量体　H₂O ×${S.w}`, 8, 40, { size: 12, col: c.mut }); }
    else g.text(`鎖 ${chains.length} 本（平均 ${chains.length ? ((N - mono) / chains.length).toFixed(0) : 0} 量体）＋ 単量体 ${mono} 個`, 8, 40, { size: 12, col: c.mut });
    wrap(g, cond ? '途中ではどれも短い。ほぼ全部が反応して初めて長くなる（平均重合度 = 1/(1−p)）' : '途中でも、長い鎖と未反応の単量体が混在する', 8, g.H - 30, W - 16, { size: 12, b: 1, col: cond ? c.acc : c.a2 });
  } };
PDEEP.add('yuki-r9', {
  t: '付加重合と縮合重合は何がちがい、なぜ副生成物の有無や「2n」が決まるのか',
  sims: [SIM(270, '塩化ビニルのラジカル付加重合。片羽の矢印は電子1個の動き。末端のラジカルが単量体の π 結合を開いて付き、新しい末端ラジカルができる。', R9a, { end: '成長' }), R9b],
  b: `
<h4>2種類の「つなぎ方」</h4>
<div class="key"><b>付加重合</b>：C=C の π 結合を開いて、単量体どうしを σ 結合でつなぐ。原子は1個も外れない → 副生成物なし、重合体の組成式＝単量体。<br>
<b>縮合重合</b>：–COOH と –NH<sub>2</sub>（–OH）のような官能基どうしが反応し、H<sub>2</sub>O などが外れながらつながる。<br>
<b>開環重合</b>：環の中の結合を開いてつなぐ。外れる原子はない。</div>
<h4>付加重合：ラジカルの連鎖</h4>
<sim0>
<div class="eq">nCH<sub>2</sub>=CHCl → [CH<sub>2</sub>–CHCl]<sub>n</sub></div>
<p>開始剤（過酸化物など）が分解してできたラジカルが C=C に付くと、末端に新しいラジカルが生まれ、それがまた次の単量体に付きます。メタンの塩素化と同じ「連鎖反応」です。ラジカルは置換基（Cl、C<sub>6</sub>H<sub>5</sub>、OCOCH<sub>3</sub>）の付いた C 側にできたほうが安定なので、単量体はいつも同じ向き（–CH<sub>2</sub>–CHX–CH<sub>2</sub>–CHX–）につながります。スチレン、酢酸ビニルも同じです。</p>
<p>イソプレン CH<sub>2</sub>=C(CH<sub>3</sub>)–CH=CH<sub>2</sub> では、端の C にラジカルが付くと不対電子が3つの C に広がり（アリル型）、反対の端の C で次とつながります（1,4-付加）。そのため二重結合は真ん中に移り、[CH<sub>2</sub>–C(CH<sub>3</sub>)=CH–CH<sub>2</sub>]<sub>n</sub> になります。天然ゴムはこの二重結合がすべてシス形です。</p>
<h4>縮合重合：両端に官能基が2個ずつ</h4>
<sim1>
<div class="eq">nHOOC(CH<sub>2</sub>)<sub>4</sub>COOH + nH<sub>2</sub>N(CH<sub>2</sub>)<sub>6</sub>NH<sub>2</sub><br>→ [CO(CH<sub>2</sub>)<sub>4</sub>CONH(CH<sub>2</sub>)<sub>6</sub>NH]<sub>n</sub> + 2nH<sub>2</sub>O</div>
<p>くり返し単位1つの中にアミド結合が2個あるので、水は 2n 個（厳密には両端が残るので 2n−1 個）。アミド化は「C=O への付加 → OH の脱離」で、エステル化と同じしくみです。カルボン酸のままでは反応が遅く平衡もあるので、加熱して水を追い出します。アジピン酸ジクロリドを使うと、外れるのが安定な Cl<sup>−</sup> なので室温ですばやく進み、出てくるのは HCl です（界面重合）。</p>
<div class="uni"><b>平均重合度 $\\bar{X}_n=\\dfrac{1}{1-p}$（カロザースの式）</b>　官能基の反応した割合を $p$ とします。最初 $N_0$ 個の単量体があると、結合が1本できるごとに分子が1個減るので、分子数は $N_0(1-p)$。平均の長さは $\\dfrac{N_0}{N_0(1-p)}=\\dfrac1{1-p}$ です。90 % 反応しても平均 10 量体、99 % で 100 量体。縮合重合で長い分子をつくるには、2種の単量体を正確に 1:1 にし、99 % 以上反応させる必要があります。付加重合では、末端ラジカルが1個あれば一気に数千個つながるので、途中でも長い鎖ができています。</div>
<h4>開環重合・PET・セルロースのエステル</h4>
<p>ε-カプロラクタム（7員環のアミド）は、少量の水で一部が開いてアミノ酸になり、その NH<sub>2</sub> が別の環の C=O を攻撃して環を開きながらつながります。外れる原子がないので副生成物はなく、ナイロン6 [NH(CH<sub>2</sub>)<sub>5</sub>CO]<sub>n</sub> の組成は単量体と同じです。PET はテレフタル酸とエチレングリコールのエステル化による縮合重合です（水 2n）。</p>
<div class="eq">[C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OH)<sub>3</sub>]<sub>n</sub> + 3nHNO<sub>3</sub><br>→ [C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(ONO<sub>2</sub>)<sub>3</sub>]<sub>n</sub> + 3nH<sub>2</sub>O</div>
<p>セルロースのグルコース単位には OH が3個あるので、HNO<sub>3</sub>（濃硫酸は NO<sub>2</sub><sup>+</sup> の生成と脱水）や無水酢酸が 3n 個反応します。</p>
<h4>単量体が使えないとき：ポリビニルアルコール</h4>
<div class="eq">[CH<sub>2</sub>CH(OCOCH<sub>3</sub>)]<sub>n</sub> + nNaOH<br>→ [CH<sub>2</sub>CH(OH)]<sub>n</sub> + nCH<sub>3</sub>COONa</div>
<p>ビニルアルコールは単量体の状態ではすぐアセトアルデヒドに変わってしまう（ケト–エノール互変異性 → アルキン）ので、酢酸ビニルを重合してからけん化します。デンプンの加水分解 [C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>]<sub>n</sub> + nH<sub>2</sub>O → nC<sub>6</sub>H<sub>12</sub>O<sub>6</sub> では、単位あたり水1個が入るので 162 g → 180 g です。</p>
<h4>試験での使い方</h4>
<ul><li>付加・開環重合 → 副生成物なし。縮合重合 → くり返し単位内の結合の数だけ H<sub>2</sub>O（HCl）。</li>
<li>重合度 n ＝ 分子量 ÷ くり返し単位の式量。アミド結合の数はナイロン66 なら 2n。</li>
<li>PVA はポリ酢酸ビニルのけん化で。セルロースは OH 3個／単位。</li></ul>`
});

/* ================= r10 一覧にない＋α ================= */
const R10a = [
  { s: 'H⁺ が端の C に付く', a: { C1: [80, 140, 'H₂C'], C2: [120, 118, 'CH'], C3: [162, 140, 'CH₃'], Hp: [96, 76, 'H'], Ow: [62, 60, 'OH₂'] },
    b: [['C1', 'C2', 2], ['C2', 'C3', 1], ['Hp', 'Ow', 1]], q: { Ow: '+' }, c: [['C1-C2', 'Hp', 16], ['Hp-Ow', 'Ow', -14]],
    t: 'π 電子が H₃O⁺ の H⁺ をつかむ。どちらの C に H が付くかで、できる陽イオンの安定さが変わる。' },
  { s: '水が第二級カルボカチオンを攻撃', a: { C1: [80, 140, 'H₂C'], C2: [120, 118, 'CH'], C3: [162, 140, 'CH₃'], Hp: [80, 176, 'H'], Ow: [120, 64, 'OH₂'] },
    b: [['C1', 'C2', 1], ['C2', 'C3', 1], ['C1', 'Hp', 1]], q: { C2: ['+', 16, -12] }, l: { Ow: [90] }, c: [['Ow@90', 'C2', -14]],
    x: [[270, 100, 'CH₃ 2個に挟まれた', 'ok', 12], [270, 116, '第二級 C⁺（安定）', 'ok', 12]], t: 'H は H の多い端の C に付き、+ は CH₃ が2つ結合した真ん中の C（第二級）にできる。' },
  { s: 'H⁺ が外れる', a: { C1: [80, 140, 'H₂C'], C2: [120, 118, 'CH'], C3: [162, 140, 'CH₃'], Hp: [80, 176, 'H'], Ow: [120, 80, 'OH₂'] },
    b: [['C1', 'C2', 1], ['C2', 'C3', 1], ['C1', 'Hp', 1], ['C2', 'Ow', 1]], q: { Ow: '+' }, t: '最後に H⁺ が外れ、触媒の H⁺ が戻る。' },
  { s: '2-プロパノール（主生成物）', a: { C1: [80, 140, 'H₃C'], C2: [120, 118, 'CH'], C3: [162, 140, 'CH₃'], Ow: [120, 80, 'OH'], Hx: [200, 66, 'H⁺'] },
    b: [['C1', 'C2', 1], ['C2', 'C3', 1], ['C2', 'Ow', 1]], x: [[270, 110, 'OH は真ん中の C', 'ok', 12]], t: 'CH₃CH(OH)CH₃。1-プロパノールはほとんどできない（マルコフニコフ則）。' }];
const R10b = { h: 220, cap: 'プロペン + H⁺ のエネルギー図（目安）。第二級カルボカチオンへの道は山が低いので、ほとんどの分子がこちらを通る。',
  draw(g) {
    const { W, H, c } = g, X0 = 30, X1 = W - 12, Yb = H - 28, sc = 1.15;
    const pts = (pk, mid) => [[0, 0], [.38, pk], [.62, mid], [1, mid - 30]];
    const E = (P, s) => { for (let i = 0; i < P.length - 1; i++) if (s <= P[i + 1][0]) { const f = (s - P[i][0]) / (P[i + 1][0] - P[i][0]), u = (1 - Math.cos(Math.PI * f)) / 2; return P[i][1] + (P[i + 1][1] - P[i][1]) * u; } return P[P.length - 1][1]; };
    const XY = (s, e) => [X0 + (X1 - X0) * s, Yb - 56 - e * sc];
    g.line(X0, 24, X0, Yb, c.mut, 1); g.line(X0, Yb, X1, Yb, c.mut, 1);
    g.text('エネルギー', X0 + 4, 20, { size: 11, col: c.mut }); g.text('反応の進み具合', X1, Yb + 14, { al: 'right', size: 11, col: c.mut });
    const P1 = pts(55, 25), P2 = pts(95, 62);
    [[P2, c.ng], [P1, c.ok]].forEach(([P, col]) => { const L = []; for (let i = 0; i <= 80; i++) { const s = i / 80; L.push(XY(s, E(P, s))); } g.poly(L, col, 2.5); });
    const u = (g.t % 4) / 4, s1 = Math.min(1, u * 1.2), up = u < .5 ? u * 2 * .3 : (1 - u) * 2 * .3;
    const b1 = XY(s1 * .62, E(P1, s1 * .62)), b2 = XY(up, E(P2, up));
    g.circle(b1[0], b1[1] - 6, 6, c.ok); g.circle(b2[0], b2[1] - 6, 6, c.ng);
    const t1 = XY(.62, E(P1, .62)), t2 = XY(.62, E(P2, .62));
    g.circle(t1[0], t1[1], 3, c.ok); g.circle(t2[0], t2[1], 3, c.ng);
    g.text('→ 第一級 CH₃CH₂CH₂⁺', X1, Yb - 22, { size: 12, b: 1, col: c.ng, al: 'right' });
    g.text('→ 第二級 CH₃C⁺HCH₃', X1, Yb - 6, { size: 12, b: 1, col: c.ok, al: 'right' });
    g.text('山が低い', XY(.38, 55)[0] + 30, XY(.38, 55)[1] + 24, { size: 11, b: 1, col: c.ok });
    g.text('プロペン + H⁺', X0 + 4, XY(0, 0)[1] + 16, { size: 12 });
  } };
PDEEP.add('yuki-r10', {
  t: '教科書の一覧にない反応も、同じ根拠から予想できるか（マルコフニコフ則ほか）',
  sims: [SIM(220, 'プロペンへの水の付加（酸触媒）。H⁺ が付いてできるカルボカチオンは、より安定な第二級のほうになる。', R10a, { end: '生成物', dur: 3.4 }), R10b],
  b: `
<h4>マルコフニコフ則の根拠：安定なカルボカチオン</h4>
<div class="eq">CH<sub>2</sub>=CHCH<sub>3</sub> + H<sub>2</sub>O → CH<sub>3</sub>CH(OH)CH<sub>3</sub></div>
<sim0>
<div class="key">非対称なアルケンに HX や H<sub>2</sub>O（酸触媒）が付加するとき、まず H<sup>+</sup> が付いてカルボカチオンができます。+ の C にアルキル基が多く付いているほど安定（第三級 ＞ 第二級 ＞ 第一級）なので、<b>H は H の多い C に付き、+（→ X や OH）は H の少ない C に付きます</b>。</div>
<sim1>
<div class="uni"><b>なぜアルキル基が + を安定にするか</b>　隣の C–H 結合の σ 電子が、+ の C の空の p 軌道へ少し流れ込みます（超共役）。CH<sub>3</sub> が多いほど流れ込む電子が多く、正電荷が分散します。安定な中間体に至る遷移状態ほどエネルギーが低い（ハモンドの仮説）ので、$k=Ae^{-E_a/RT}$ の $E_a$ が小さく、こちらが圧倒的に速く進みます。生成物の比は平衡ではなく<b>速さの比</b>で決まっているのです。</div>
<h4>アセチレンの三量化と、末端アルキンの検出</h4>
<div class="eq">3CH≡CH → C<sub>6</sub>H<sub>6</sub>（Fe・高温）<br>CH≡CH + 2[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup><br>→ AgC≡CAg↓ + 2NH<sub>3</sub> + 2NH<sub>4</sub><sup>+</sup></div>
<p>三量化では π 結合3本が σ 結合3本に置きかわり、さらに芳香族の安定化も得るので大きく発熱します。銀アセチリドは、sp 混成の C–H が酸性を示す（pKa 約 25 → アルキン）ことを利用した反応で、H を Ag に置換しています。酸化還元ではないので銀鏡反応とは別物です。</p>
<h4>ギ酸の銀鏡、エタノールのヨードホルム</h4>
<div class="eq">HCOOH + 2[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> + 2OH<sup>−</sup><br>→ CO<sub>2</sub> + 2Ag + 4NH<sub>3</sub> + 2H<sub>2</sub>O</div>
<p>ギ酸 H–COOH の C には H が直接付いているので、アルデヒドと同じく電子2個を出して酸化されます（C：+2 → +4）。エタノールは I<sub>2</sub> でアセトアルデヒドに酸化されてから CH<sub>3</sub>CO– の反応をするので、残るのはギ酸イオン（C 1個）です。メタノールは CH<sub>3</sub>–C の骨格がないので陰性です。</p>
<h4>油脂・セッケン・アミノ酸・糖</h4>
<ul><li><b>けん化</b> C<sub>3</sub>H<sub>5</sub>(OCOR)<sub>3</sub> + 3NaOH：エステル結合3個に NaOH 3個（不可逆 → エステルとアミド）。</li>
<li><b>硬化油</b>：シス形の二重結合は鎖を折り曲げて分子が密に並ぶのを妨げます。H<sub>2</sub> 付加でまっすぐな飽和鎖にすると、分子間力が強まり融点が上がります。</li>
<li><b>硬水</b>：RCOO<sup>−</sup> は Ca<sup>2+</sup> と電荷 2:1 で結びつき、水に溶けない (RCOO)<sub>2</sub>Ca になります。</li>
<li><b>ペプチド・マルトース</b>：アミド化・アセタール形成の逆（加水分解）。結合1本につき H<sub>2</sub>O 1個。</li></ul>
<h4>ベンゼン環まわりの応用</h4>
<ul><li><b>C<sub>6</sub>H<sub>5</sub>Cl + 2NaOH</b>（高温高圧）：ベンゼン環の C–Cl は、Cl の電子対が環と共鳴して強く、裏側からの攻撃も環にふさがれるので、普通の条件では置換されません。高温では HCl が抜けてベンザイン（環に三重結合）を経る道が開きます。生じたフェノールはすぐ中和されるので NaOH 2個。</li>
<li><b>ナフタレンの酸化</b>（V<sub>2</sub>O<sub>5</sub>）：片方の環が壊れて無水フタル酸と CO<sub>2</sub> 2個に。ベンゼン → 無水マレイン酸と同じ考え方です。</li>
<li><b>フェノール + 3H<sub>2</sub> → シクロヘキサノール → シクロヘキセン</b>：環への付加は高圧で押し切り、脱水はエタノールと同じく H<sup>+</sup> を付けて H<sub>2</sub>O を外す脱離です。</li>
<li><b>ベンズアルデヒドの自動酸化</b>：アルデヒドの C–H から H が抜けたアシルラジカルが O<sub>2</sub> と連鎖反応し、放置するだけで安息香酸の結晶ができます。</li>
<li><b>スルホン酸 + NaOH</b>：スルホン酸は強酸（カルボン酸より強い）なので、普通の中和です。</li></ul>
<h4>試験での使い方</h4>
<ul><li>見たことのない反応は「求電子剤か求核剤か・ラジカルか」「中間体はどれが安定か」「外れる部分は安定か」で予想する。</li>
<li>非対称アルケンへの付加 → マルコフニコフ則で主生成物を決める。</li>
<li>係数は原子数・電子数・中和する酸性基の数の3つで確かめる。</li></ul>`
});
/*END*/
})();
