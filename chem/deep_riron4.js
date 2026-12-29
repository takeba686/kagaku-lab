/* 理論：単元別のくわしい解説 */
/* 化学：くわしい解説（riron：電気分解・混合気体と分圧・周期表と周期律・分子の形と分子間力） */
(() => {
/* ---- 共通の小道具 ---- */
const A = (g, a, f) => { g.ctx.save(); g.ctx.globalAlpha = a; f(); g.ctx.restore(); };
const cl = (x, a, b) => Math.max(a, Math.min(b, x));
const gs = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
const clip = (g, x, y, w, h, f) => { const k = g.ctx; k.save(); k.beginPath(); k.rect(x, y, w, h); k.clip(); f(); k.restore(); };
const jig = (q, dt, amp) => { q.vx = (q.vx + gs() * amp) * .9; q.vy = (q.vy + gs() * amp) * .9; q.x += q.vx * dt; q.y += q.vy * dt; };
const box = (q, x0, x1, y0, y1) => { if (q.x < x0) { q.x = x0; q.vx = Math.abs(q.vx); } if (q.x > x1) { q.x = x1; q.vx = -Math.abs(q.vx); } if (q.y < y0) { q.y = y0; q.vy = Math.abs(q.vy); } if (q.y > y1) { q.y = y1; q.vy = -Math.abs(q.vy); } };
const rnd = (a, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const sg = (e, d = 2) => (e > 0 ? '+' : e < 0 ? '−' : '') + Math.abs(e).toFixed(d);
/* 3次元の点を y 軸まわりに ay、x 軸まわりに ax 回して投影 → [x, y, 奥行き] */
function P3(x, y, z, ay, ax) {
  const c = Math.cos(ay), s = Math.sin(ay), X = x * c + z * s, Z1 = -x * s + z * c, c2 = Math.cos(ax), s2 = Math.sin(ax);
  return [X, y * c2 - Z1 * s2, y * s2 + Z1 * c2];
}
/* 水の飽和蒸気圧 kPa（アントワン式） */
const pvW = T => .133322 * 10 ** (8.07131 - 1730.63 / (233.426 + T));

/* ================= 電気分解 ================= */
/* 候補：[反応, 電位(V), 生成物, 過電圧] */
const EC = [
  { n: 'CuSO₄ 水溶液｜Pt 電極', note: 'SO₄²⁻ の S は最高酸化数 +6 → 酸化されない', k: [['Cu²⁺ → Cu', .34, 'Cu が析出'], ['H₂O → H₂', -.41, 'H₂']], a: [['H₂O → O₂', .82, 'O₂（H⁺ が増える）']] },
  { n: 'CuSO₄ 水溶液｜Cu 電極', note: '電極の Cu 自身が H₂O より酸化されやすい', k: [['Cu²⁺ → Cu', .34, 'Cu が析出'], ['H₂O → H₂', -.41, 'H₂']], a: [['Cu → Cu²⁺', .34, 'Cu が溶ける'], ['H₂O → O₂', .82, 'O₂']] },
  { n: 'AgNO₃ 水溶液｜Pt 電極', note: 'NO₃⁻ の N は最高酸化数 +5 → 酸化されない', k: [['Ag⁺ → Ag', .80, 'Ag が析出'], ['H₂O → H₂', -.41, 'H₂']], a: [['H₂O → O₂', .82, 'O₂']] },
  { n: 'NaCl 水溶液｜C 電極', note: 'O₂ の発生は過電圧が大きく、Cl⁻ が先に酸化される', k: [['H₂O → H₂', -.41, 'H₂（OH⁻ が増える）'], ['Na⁺ → Na', -2.71, 'Na']], a: [['H₂O → O₂', .82, 'O₂', .7], ['Cl⁻ → Cl₂', 1.36, 'Cl₂']] },
  { n: 'KI 水溶液｜C 電極', note: 'I⁻ は H₂O より酸化されやすい（褐色の I₂）', k: [['H₂O → H₂', -.41, 'H₂'], ['K⁺ → K', -2.93, 'K']], a: [['I⁻ → I₂', .54, 'I₂'], ['H₂O → O₂', .82, 'O₂']] },
  { n: 'NaOH 水溶液｜Pt 電極', note: '塩基性では水の電位が両極とも下がる（pH 14）', k: [['H₂O → H₂', -.83, 'H₂'], ['Na⁺ → Na', -2.71, 'Na']], a: [['OH⁻ → O₂', .40, 'O₂']] },
  { n: '希硫酸｜Pt 電極', note: '酸性（pH 0）。両極の差 1.23 V が水の分解電圧', k: [['H⁺ → H₂', 0, 'H₂']], a: [['H₂O → O₂', 1.23, 'O₂']] },
  { n: 'Na₂SO₄ 水溶液｜Pt 電極', note: 'Na⁺ も SO₄²⁻ も反応せず、水だけが分解される', k: [['H₂O → H₂', -.41, 'H₂'], ['Na⁺ → Na', -2.71, 'Na']], a: [['H₂O → O₂', .82, 'O₂']] },
  { n: 'AlCl₃ 水溶液｜C 電極', note: 'Al³⁺ は H₂O より還元されにくい → Al は出ない', k: [['H₂O → H₂', -.41, 'H₂'], ['Al³⁺ → Al', -1.66, 'Al']], a: [['H₂O → O₂', .82, 'O₂', .7], ['Cl⁻ → Cl₂', 1.36, 'Cl₂']] },
  { n: '融解 NaCl｜C 電極', note: '水がないので Na⁺ が還元される（電位は目安）', k: [['Na⁺ → Na', -2.71, 'Na']], a: [['Cl⁻ → Cl₂', 1.36, 'Cl₂']] }
];
/* ラベルの重なりをずらす */
function spread(ys, gap) { const o = ys.map((y, i) => [y, i]).sort((a, b) => a[0] - b[0]), r = ys.slice(); let last = -1e9; for (const [y, i] of o) { const v = Math.max(y, last + gap); r[i] = v; last = v; } return r; }
/* 電解精錬の陽極をつくる */
function refineInit(s) {
  s.at = []; s.ion = []; s.mud = []; s.dep = Array(10).fill(0); s.cat = []; s.acc = 0; s.T = 0; s.bub = [];
  for (let r = 0; r < 10; r++) for (let k = 0; k < 6; k++) {
    const u = rnd(r + 1, k + 1), t = u < .08 ? 'Zn' : u < .15 ? 'Ni' : u < .21 ? 'Ag' : u < .25 ? 'Au' : 'Cu';
    s.at.push({ r, k, t, on: true });
  }
}
const MC = { Cu: '#d07a3a', Zn: '#8a9aa6', Ni: '#3aa36b', Ag: '#c3ccd3', Au: '#e3b51c' };

PDEEP.add('riron-u19', {
  t: 'なぜ電気分解では「どの物質が反応するか」が決まり、生成量は電気量だけで決まるのか',
  sims: [{
    h: 300, cap: '電位のはしご（縦軸は標準電極電位 V、水の値は中性 pH 7 で計算）。陰極の電位を上から下げていくと、最初に届いた（最も上の）ものが還元される。陽極の電位を下から上げていくと、最初に届いた（最も下の）ものが酸化される。＊と点線は O₂ 発生の過電圧（実際にはこの分だけ高い電位が要る）。',
    params: [{ k: 'sel', l: '水溶液と電極', min: 1, max: 10, step: 1, v: 1 }],
    draw(g) {
      const { W, H, p, c } = g, X = EC[p.sel - 1], y0 = 60, y1 = H - 44, Emax = 2, Emin = -3.1, Y = e => y0 + (Emax - e) / (Emax - Emin) * (y1 - y0), cx = W / 2;
      g.text(`${p.sel}. ${X.n}`, W / 2, 16, { al: 'center', b: 1, size: 13 });
      g.text(X.note, W / 2, 33, { al: 'center', size: 11, col: c.mut });
      g.text('陰極の候補（還元）', cx - 8, 52, { al: 'right', size: 11, b: 1, col: c.a2 });
      g.text('陽極の候補（酸化）', cx + 8, 52, { size: 11, b: 1, col: c.ng });
      g.line(cx, y0, cx, y1, c.mut, 1.2);
      for (let e = -3; e <= 2; e++) { g.line(cx - 3, Y(e), cx + 3, Y(e), c.mut, 1); g.text(e === 0 ? '0 V' : sg(e, 0), cx + 5, Y(e) + 4, { size: 11, col: c.line }); }
      const kE = X.k.map(q => q[1]), kSel = kE.indexOf(Math.max(...kE)), aEff = X.a.map(q => q[1] + (q[3] || 0)), aSel = aEff.indexOf(Math.min(...aEff));
      const Ek = X.k[kSel][1], Ea = X.a[aSel][1], u = cl((g.t % 8) / 3.5, 0, 1), done = u >= 1;
      const ky = spread(X.k.map(q => Y(q[1])), 14), ay = spread(X.a.map(q => Y(q[1])), 14);
      X.k.forEach((q, i) => {
        const on = done && i === kSel, y = Y(q[1]);
        g.line(cx - 30, y, cx - 4, y, on ? c.a2 : c.mut, on ? 3 : 1.5);
        if (Math.abs(ky[i] - y) > 1) g.line(cx - 30, y, cx - 34, ky[i] - 4, c.line, 1);
        g.text(`${q[0]} ${sg(q[1])}`, cx - 36, ky[i] + 4, { al: 'right', size: 11, b: on, col: on ? c.a2 : c.ink });
      });
      X.a.forEach((q, i) => {
        const on = done && i === aSel, y = Y(q[1]);
        g.line(cx + 4, y, cx + 30, y, on ? c.ng : c.mut, on ? 3 : 1.5);
        if (q[3]) { g.line(cx + 22, y, cx + 22, Y(q[1] + q[3]), c.ng, 1.2, [3, 3]); g.line(cx + 16, Y(q[1] + q[3]), cx + 28, Y(q[1] + q[3]), c.ng, 1.2, [3, 3]); }
        g.text(`${q[0]} ${sg(q[1])}${q[3] ? '＊' : ''}`, cx + 34, ay[i] + 4, { size: 11, b: on, col: on ? c.ng : c.ink });
      });
      /* 動く電位 */
      const ek = Emax - u * (Emax - Ek), ea = Emin + u * (Ea + (X.a[aSel][3] || 0) * 0 - Emin);
      if (!done) {
        A(g, .35, () => { g.line(10, Y(ek), cx - 2, Y(ek), c.a2, 2, [6, 3]); g.line(cx + 2, Y(ea), W - 10, Y(ea), c.ng, 2, [6, 3]); });
        g.arrow(cx - 17, Y(ek) - 16, cx - 17, Y(ek), c.a2, 2.5); g.arrow(cx + 17, Y(ea) + 16, cx + 17, Y(ea), c.ng, 2.5);
        g.text('陰極の電位 ↓', 12, Y(ek) - 4, { size: 11, b: 1, col: c.a2 }); g.text('陽極の電位 ↑', W - 12, Y(ea) + 14, { al: 'right', size: 11, b: 1, col: c.ng });
      }
      if (done) {
        g.circle(cx - 17, Y(Ek), 5, c.a2); g.circle(cx + 17, Y(Ea), 5, c.ng);
        g.arrow(cx, (Y(Ek) + Y(Ea)) / 2, cx, Y(Ea) + 2, c.acc, 2.5); g.arrow(cx, (Y(Ek) + Y(Ea)) / 2, cx, Y(Ek) - 2, c.acc, 2.5);
        g.text(`陰極：${X.k[kSel][2]}　陽極：${X.a[aSel][2]}`, W / 2, H - 24, { al: 'center', size: 12, b: 1 });
        g.text(`必要な電圧の目安 ≈ ${(Ea - Ek).toFixed(2)} V＋過電圧`, W / 2, H - 7, { al: 'center', size: 11, col: c.mut });
      }
    }
  }, {
    h: 270, cap: 'CuSO₄（Pt）・AgNO₃（Pt）・NaCl（C）の電解槽を直列につないだ。電子は電源の負極 → 右の槽の陰極、各槽の陽極 → となりの槽の陰極…と一本道を流れるので、どの槽にも同じ物質量の電子が流れる。設定した時間までを早送りで進める（標準状態 22.4 L/mol、Cu = 64、Ag = 108）。',
    params: [{ k: 'I', l: '電流 $I$', min: .5, max: 5, step: .5, v: .5, u: 'A' }, { k: 't', l: '時間 $t$', min: 5, max: 120, step: 1, v: 32, u: '分' }],
    init(g) { g.state.b = []; g.state.sp = 0; },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, dt = Math.min(g.dt, .05), f = cl((g.t % 9) / 6, 0, 1), Q = p.I * p.t * 60 * f, ne = Q / 96500;
      const m = 6, cw = (W - 2 * m - 12) / 3, by0 = 80, by1 = 170, ey0 = 62, ey1 = 160, wy = 22, wy2 = 48, cxm = W / 2;
      const cells = [{ n: 'CuSO₄（Pt）', k: 'Cu', kc: MC.Cu, a: 'O₂' }, { n: 'AgNO₃（Pt）', k: 'Ag', kc: MC.Ag, a: 'O₂' }, { n: 'NaCl（C）', k: 'H₂', a: 'Cl₂' }];
      const ax = [], kx = [];
      cells.forEach((q, i) => {
        const bx = m + i * (cw + 6); ax.push(bx + cw * .28); kx.push(bx + cw * .72);
        A(g, .14, () => g.rect(bx, by0, cw, by1 - by0, i === 2 ? c.a3 : i ? c.line : c.a2));
        g.poly([[bx, by0 - 8], [bx, by1], [bx + cw, by1], [bx + cw, by0 - 8]], c.ink, 1.5);
        g.rect(ax[i] - 3, ey0, 6, ey1 - ey0, c.mut, c.ink); g.rect(kx[i] - 3, ey0, 6, ey1 - ey0, c.mut, c.ink);
        if (q.kc) { const th = Math.min(5, 6 * ne * (i ? 1 : .5) / .02 + (ne > 0 ? .6 : 0)); g.rect(kx[i] - 3 - th, by0 + 3, th, ey1 - by0 - 3, q.kc); g.rect(kx[i] + 3, by0 + 3, th, ey1 - by0 - 3, q.kc); }
        g.text('+', ax[i], ey0 - 3, { al: 'center', size: 11, b: 1, col: c.ng }); g.text('−', kx[i], ey0 - 3, { al: 'center', size: 11, b: 1, col: c.a2 });
        g.text(q.n, bx + cw / 2, by1 + 15, { al: 'center', size: 11, b: 1 });
      });
      /* 配線（電子の通り道） */
      const paths = [[[cxm + 6, wy], [kx[2], wy], [kx[2], ey0]], [[ax[2], ey0], [ax[2], wy2], [kx[1], wy2], [kx[1], ey0]], [[ax[1], ey0], [ax[1], wy2], [kx[0], wy2], [kx[0], ey0]], [[ax[0], ey0], [ax[0], wy], [cxm - 6, wy]]];
      paths.forEach(P => g.poly(P, c.ink, 1.5));
      g.line(cxm - 6, wy - 10, cxm - 6, wy + 10, c.ink, 2.5); g.line(cxm + 6, wy - 5, cxm + 6, wy + 5, c.ink, 4);
      g.text('電源', cxm, wy - 12, { al: 'center', size: 11, col: c.mut });
      if (f < 1) paths.forEach(P => {
        const L = []; let tot = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
        for (let d = (g.t * 40 * Math.sqrt(p.I)) % 18; d < tot; d += 18) {
          let r = d, i = 0; while (i < L.length - 1 && r > L[i]) { r -= L[i]; i++; }
          const t = L[i] ? r / L[i] : 0; g.circle(P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t, 2.3, c.acc);
        }
      });
      /* 泡 */
      if (f < 1) { s.sp += dt * p.I; while (s.sp > .3) { s.sp -= .3; [[ax[0], c.ink], [ax[1], c.ink], [ax[2], c.a3], [kx[2], c.ink]].forEach(([x, col]) => { if (Math.random() < .7) s.b.push({ x: x + (Math.random() < .5 ? -5 : 5), y: ey1 - Math.random() * 60, col }); }); } }
      s.b = s.b.filter(q => { q.y -= 30 * dt; if (q.y < by0 + 3) return false; g.circle(q.x, q.y, 2.2, null, q.col, 1); return true; });
      const vol = n => { const v = n * 22400; return v >= 1000 ? (v / 1000).toFixed(2) + ' L' : v.toFixed(1) + ' mL'; };
      const r1 = [`Cu ${(ne / 2 * 64).toFixed(3)} g`, `Ag ${(ne * 108).toFixed(3)} g`, `H₂ ${vol(ne / 2)}`], r2 = [`O₂ ${vol(ne / 4)}`, `O₂ ${vol(ne / 4)}`, `Cl₂ ${vol(ne / 2)}`];
      cells.forEach((q, i) => { const x = m + i * (cw + 6) + cw / 2; g.text('陰 ' + r1[i], x, by1 + 32, { al: 'center', size: 11, col: c.a2 }); g.text('陽 ' + r2[i], x, by1 + 48, { al: 'center', size: 11, col: c.ng }); });
      g.text(`経過 ${(p.t * f).toFixed(1)} 分　Q = It = ${Q.toFixed(0)} C`, W / 2, H - 28, { al: 'center', size: 12, b: 1 });
      g.text(`電子 = Q/F = ${ne.toFixed(4)} mol（どの槽も共通）`, W / 2, H - 9, { al: 'center', size: 12, b: 1, col: c.acc });
    }
  }, {
    h: 290, cap: '銅の電解精錬（CuSO₄ の硫酸酸性水溶液）。左が粗銅（陽極）、右が純銅（陰極）。電圧の半分ずつが両極にかかるとした模式図。電圧が低いと、陽極では Cu より酸化されやすい Zn・Ni だけが Cu と一緒に溶け、Ag・Au は落ちて陽極泥になる。陰極では最も還元されやすい Cu²⁺ だけが析出する。電圧を上げすぎると何が起こるか確かめよう。',
    params: [{ k: 'V', l: 'かける電圧', min: .1, max: 1.6, step: .1, v: .3, u: 'V' }],
    init(g) { refineInit(g.state); },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, dt = Math.min(g.dt, .05), Ea = .34 + p.V / 2, Ek = .34 - p.V / 2, xk = W - 50, tx0 = 14, tx1 = W - 14, ty0 = 56, ty1 = 214;
      s.T += dt; if (s.T > 20) refineInit(s);
      A(g, .16, () => g.rect(tx0, ty0 + 6, tx1 - tx0, ty1 - ty0 - 6, c.a2));
      g.poly([[tx0, ty0 - 4], [tx0, ty1], [tx1, ty1], [tx1, ty0 - 4]], c.ink, 1.5);
      const AX = k => 30 + k * 9, AY = r => 70 + r * 11;
      /* 溶かす */
      s.acc += dt * 4 * Math.min(1, p.V / .3 + .3);
      while (s.acc > 1) {
        s.acc -= 1; const rows = [...new Set(s.at.filter(a => a.on).map(a => a.r))]; if (!rows.length) break;
        const r = rows[Math.floor(Math.random() * rows.length)], a = s.at.filter(q => q.on && q.r === r).sort((x, y) => y.k - x.k)[0]; a.on = false;
        const x = AX(a.k), y = AY(a.r);
        if (a.t === 'Au' || (a.t === 'Ag' && Ea < .80)) s.mud.push({ x, y, t: a.t, ty: ty1 - 5 - Math.floor(s.mud.length / 7) * 7, tx: 28 + (s.mud.length % 7) * 8 });
        else s.ion.push({ x, y, t: a.t, vx: 0, vy: 0 });
      }
      s.at.forEach(a => { if (a.on) g.circle(AX(a.k), AY(a.r), 4, MC[a.t], c.ink, .6); });
      s.mud.forEach(q => { q.x += (q.tx - q.x) * Math.min(1, dt * 3); q.y += (q.ty - q.y) * Math.min(1, dt * 2.5); g.circle(q.x, q.y, 3.5, MC[q.t], c.ink, .6); });
      g.rect(xk, ty0 + 2, 8, ty1 - ty0 - 20, MC.Cu, c.ink);
      const red = t => t === 'Cu' || t === 'Ag' || (t === 'Ni' && Ek < -.26);
      s.ion = s.ion.filter(q => {
        jig(q, dt, 30); if (red(q.t)) q.x += 34 * dt;
        box(q, 34, xk - 4, ty0 + 10, ty1 - 6);
        const row = cl(Math.round((q.y - 70) / 11), 0, 9);
        if (red(q.t) && q.x >= xk - 6 - s.dep[row] * 8) { s.cat.push({ r: row, l: s.dep[row], t: q.t }); s.dep[row]++; return false; }
        g.circle(q.x, q.y, 3.2, MC[q.t]); return true;
      });
      s.cat.forEach(q => g.circle(xk - 4 - q.l * 8, 70 + q.r * 11, 4, MC[q.t], c.ink, .6));
      if (Ek < 0) { if (Math.random() < dt * 8 * (-Ek + .2)) s.bub.push({ x: xk + 12, y: ty1 - 25 - Math.random() * 60 }); }
      s.bub = s.bub.filter(q => { q.y -= 30 * dt; if (q.y < ty0 + 8) return false; g.circle(q.x, q.y, 2.5, null, c.ink, 1); return true; });
      g.text('粗銅（陽極 +）', 22, ty0 - 8, { size: 11, b: 1, col: c.ng }); g.text('純銅（陰極 −）', W - 14, ty0 - 8, { al: 'right', size: 11, b: 1, col: c.a2 });
      g.text(`陽極の電位 ≈ ${sg(Ea)} V　陰極の電位 ≈ ${sg(Ek)} V`, W / 2, 16, { al: 'center', size: 12, b: 1 });
      g.text('（Zn −0.76, Ni −0.26, H₂ 0, Cu +0.34, Ag +0.80）', W / 2, 33, { al: 'center', size: 11, col: c.mut });
      g.text(Ea >= .8 ? '陽極：Ag まで溶け出す → 陰極に析出して純度が下がる' : '陽極：Cu・Zn・Ni は溶け、Ag・Au は陽極泥に', 12, H - 52, { size: 11, b: 1, col: Ea >= .8 ? c.ng : c.ok });
      g.text(Ek < -.26 ? '陰極：Ni も析出し、H₂ も発生する' : Ek < 0 ? '陰極：H₂ も発生する（電力のむだ）' : '陰極：Cu²⁺ だけが析出（Zn²⁺・Ni²⁺ は溶液に残る）', 12, H - 34, { size: 11, b: 1, col: Ek < 0 ? c.ng : c.ok });
      let lx = 12; [['Cu', 'Cu'], ['Zn', 'Zn'], ['Ni', 'Ni'], ['Ag', 'Ag'], ['Au', 'Au']].forEach(([k, t]) => { g.circle(lx + 4, H - 13, 4, MC[k], c.ink, .6); g.text(t, lx + 11, H - 9, { size: 11 }); lx += 44; });
    }
  }],
  b: `
<h4>陽極は酸化、陰極は還元：電源が電子を出し入れする</h4>
<p>電源の負極につないだ電極（陰極）には電子が押し込まれ、そこで溶液中の何かが電子を受け取ります（還元）。正極につないだ電極（陽極）からは電子が引き抜かれるので、そこで何かが電子を失います（酸化）。電池の負極も「電子を失う側＝酸化」で、英語ではどちらもアノードです。</p>
<div class="key">陰極では<b>最も還元されやすいもの</b>、陽極では<b>最も酸化されやすいもの</b>が反応します。還元されやすさは標準電極電位 $E^\\circ$ が高いほど、酸化されやすさは $E^\\circ$ が低いほど大きい。陰極の電位を下げていくと最初に届いた候補が、陽極の電位を上げていくと最初に届いた候補が反応し、それ以上は電位が動かなくなります。</div>
<sim0>
<h4>陰極：金属が出るか、H<sub>2</sub> が出るか</h4>
<ul><li>Ag<sup>+</sup>（+0.80 V）、Cu<sup>2+</sup>（+0.34 V）は水より還元されやすく、金属が析出します。</li>
<li>酸性なら H<sup>+</sup> が、中性・塩基性なら水が還元されて H<sub>2</sub> が出ます。</li></ul>
<div class="eq">2H<sub>2</sub>O + 2e<sup>−</sup> → H<sub>2</sub> + 2OH<sup>−</sup></div>
<p>OH<sup>−</sup> ができるので、フェノールフタレインを入れた NaCl 水溶液は<b>陰極付近</b>が赤くなります。Al<sup>3+</sup>（−1.66 V）や Na<sup>+</sup>（−2.71 V）は水（中性で −0.41 V）より還元されにくく、水溶液からは析出しません。これらは水のない<b>溶融塩電解</b>でつくります（融解 NaCl なら陰極で Na<sup>+</sup> + e<sup>−</sup> → Na）。</p>
<h4>陽極：電極か、陰イオンか、水か</h4>
<ul><li><b>Pt・C 以外の金属電極</b>：Cu → Cu<sup>2+</sup>（+0.34 V）は水の酸化（中性で +0.82 V）より起こりやすく、電極自身が溶けます。両極が銅なら陽極で溶けた Cu と同じ物質量が陰極に析出し、陽極が 0.32 g 減れば陰極は 0.32 g 増え、Cu<sup>2+</sup> の濃度は変わりません。</li>
<li><b>ハロゲン化物イオン</b>：I<sup>−</sup>（+0.54 V）は水より酸化されやすく I<sub>2</sub>（褐色）に。Cl<sup>−</sup> も Cl<sub>2</sub> になります（理由は下の過電圧）。</li>
<li><b>SO<sub>4</sub><sup>2−</sup>・NO<sub>3</sub><sup>−</sup></b>：S は +6、N は +5 で最高酸化数なので、もう電子を出せません。代わりに水が酸化されます。</li></ul>
<div class="eq">2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>−</sup></div>
<p>H<sup>+</sup> が増えるので、Pt 電極で CuSO<sub>4</sub> 水溶液を電気分解すると溶液は H<sub>2</sub>SO<sub>4</sub> を含むようになり pH が下がります（全体で 2CuSO<sub>4</sub> + 2H<sub>2</sub>O → 2Cu + O<sub>2</sub> + 2H<sub>2</sub>SO<sub>4</sub>）。塩基性の水溶液では、多量にある OH<sup>−</sup> が直接酸化されます。</p>
<div class="eq">4OH<sup>−</sup> → O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup></div>
<div class="uni"><b>電位は pH で動き、反応の遅さ（過電圧）も効く</b> ネルンストの式から、水の2つの反応の電位は
$E_{\\mathrm{O_2}}=1.23-0.059\\,\\mathrm{pH}$、$E_{\\mathrm{H_2}}=-0.059\\,\\mathrm{pH}$（V、25℃）。pH 7 で +0.82 と −0.41、pH 14 で +0.40 と −0.83 になります。差はいつも 1.23 V で、これは $\\Delta G^\\circ=237$ kJ/mol を $nF$（$n=2$）で割った値 $237000/(2\\times96500)\\approx1.23$ V、つまり水を分解する最低限の電圧です。<br>
ただし電位は「起こりうるか」だけを決めます。O<sub>2</sub> の発生は4電子が関わる多段階反応で遅く、大きな余分の電圧（過電圧）が必要です。そのため電位だけなら水が先のはずなのに、2電子で済む Cl<sup>−</sup> の酸化が勝ちます。逆に陰極では H<sub>2</sub> の過電圧のおかげで Zn<sup>2+</sup>（−0.76 V）も析出できるので、「水溶液から出ないのは Al より左」という線引きになります。</div>
<h4>ファラデーの法則：電子の数がすべてを決める</h4>
<p>電気量は $Q=It$（C＝A×s）。電子 1 mol の電気量がファラデー定数で、電子1個の電荷 $1.60\\times10^{-19}$ C にアボガドロ定数を掛けた $F=9.65\\times10^4$ C/mol です。</p>
<div class="key">① 電子の物質量 $n_e=\\dfrac{It}{F}$（時間は秒に直す）<br>② 半反応式で「電子何 mol で何 mol できるか」を読む：Cu<sup>2+</sup> は 2、Ag<sup>+</sup> は 1、O<sub>2</sub> は 4、H<sub>2</sub>・Cl<sub>2</sub> は 2<br>③ 質量＝物質量×モル質量、体積＝物質量×22.4 L/mol<br>逆向きなら $I=\\dfrac{n_eF}{t}$、$t=\\dfrac{n_eF}{I}$。</div>
<p>たとえば 0.50 A で 1930 s（32分10秒）なら 965 C＝電子 0.0100 mol で、Cu は半分の 0.00500 mol＝0.32 g。Ag 1.08 g（0.0100 mol）が出たときの陽極の O<sub>2</sub> は 0.0100/4 mol＝56 mL です。<b>直列</b>の電解槽には同じ電子が順に流れるので、Cu : Ag ＝ $\\frac12$ : 1 ＝ 1 : 2。水の電気分解では H<sub>2</sub> : O<sub>2</sub> ＝ $\\frac{n_e}{2}$ : $\\frac{n_e}{4}$ ＝ 2 : 1、NaCl 水溶液に 9650 C なら Cl<sub>2</sub> と H<sub>2</sub> が 0.0500 mol ずつ、計 2.24 L です。</p>
<sim1>
<h4>工業での電気分解</h4>
<p><b>イオン交換膜法</b>：陽極で Cl<sub>2</sub>、陰極で H<sub>2</sub> と OH<sup>−</sup> ができます。陰極側は OH<sup>−</sup> が増えて負に、陽極側は Cl<sup>−</sup> が減って正に偏るので、陽イオンだけを通す膜を通って Na<sup>+</sup> が陰極側へ移ります。Cl<sup>−</sup> は通れないので、NaCl の混ざらない純度の高い NaOH が得られます。</p>
<p><b>アルミニウム</b>：Al<sub>2</sub>O<sub>3</sub> の融点は約 2000℃ と高すぎるので、融解した氷晶石 Na<sub>3</sub>AlF<sub>6</sub> に溶かして約 1000℃ で電解します。陰極で Al<sup>3+</sup> が還元され、陽極では O<sup>2−</sup> が酸化されます。高温の酸素は炭素電極と反応して CO・CO<sub>2</sub> として出ていくので、陽極は消耗します。</p>
<div class="eq">C + O<sup>2−</sup> → CO + 2e<sup>−</sup><br>C + 2O<sup>2−</sup> → CO<sub>2</sub> + 4e<sup>−</sup></div>
<p><b>銅の電解精錬</b>：約 0.3 V の低い電圧に保つと、陽極の電位は Cu の電位をわずかに超えるだけです。Cu より酸化されやすい Zn・Ni・Fe は溶けて溶液に残り、酸化されにくい Ag・Au は単体のまま陽極の下に落ちます（陽極泥）。陰極では溶液中で最も還元されやすい Cu<sup>2+</sup> だけが析出します。電圧を上げると Ag まで溶けたり、H<sub>2</sub> や不純物の金属が出たりします。</p>
<sim2>
<h4>試験での使い方</h4>
<ul><li>陰極：Ag・Cu は析出、Al より左（イオン化傾向が大）は H<sub>2</sub>。融解塩なら金属が出る</li>
<li>陽極：Pt・C 以外は電極が溶ける。I<sup>−</sup>・Cl<sup>−</sup> はハロゲン、SO<sub>4</sub><sup>2−</sup>・NO<sub>3</sub><sup>−</sup> なら水から O<sub>2</sub>（塩基性なら OH<sup>−</sup> から）</li>
<li>計算は必ず電子の物質量 $It/F$ を経由。直列は電子が共通</li>
<li>pH 変化：O<sub>2</sub> の出る陽極付近は酸性、H<sub>2</sub> の出る陰極付近は塩基性</li></ul>`
});

/* ================= 混合気体と分圧 ================= */
PDEEP.add('riron-u20', {
  t: 'なぜ混合気体の各成分は「ひとりでいるとき」と同じ圧力を示し、全圧はその和になるのか',
  sims: [{
    h: 270, cap: '左に N₂（青）、右に O₂（橙）。温度一定でコックを開くと、それぞれが全体積に広がる。各成分の分圧は、その成分だけで全体積を占めたときの圧力 $p_iV_i/(V_1+V_2)$ で、全圧はその和。粒子の数は物質量に比例させてある。',
    params: [{ k: 'V1', l: '左の体積 $V_1$', min: 1, max: 5, step: 1, v: 2, u: 'L' }, { k: 'P1', l: 'N₂ の圧力', min: 1, max: 5, step: .5, v: 3, u: '×10⁵Pa' }, { k: 'V2', l: '右の体積 $V_2$', min: 1, max: 5, step: 1, v: 3, u: 'L' }, { k: 'P2', l: 'O₂ の圧力', min: 1, max: 5, step: .5, v: 2, u: '×10⁵Pa' }],
    init(g) {
      const s = g.state, p = g.p, k = Math.min(30, (g.W - 40) / 10), w = (p.V1 + p.V2) * k + 14, xa = (g.W - w) / 2, xb1 = xa + p.V1 * k, xb2 = xb1 + 14; s.P = [];
      const n1 = Math.round(p.P1 * p.V1 * 2.2), n2 = Math.round(p.P2 * p.V2 * 2.2), sp = () => (Math.random() < .5 ? -1 : 1) * (60 + Math.random() * 80);
      for (let i = 0; i < n1; i++) s.P.push({ x: xa + 4 + Math.random() * (xb1 - xa - 8), y: 30 + Math.random() * 82, vx: sp(), vy: sp(), t: 0 });
      for (let i = 0; i < n2; i++) s.P.push({ x: xb2 + 4 + Math.random() * (p.V2 * k - 8), y: 30 + Math.random() * 82, vx: sp(), vy: sp(), t: 1 });
    },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, dt = Math.min(g.dt, .04), k = Math.min(30, (W - 40) / 10), w = (p.V1 + p.V2) * k + 14, xa = (W - w) / 2, xb1 = xa + p.V1 * k, xb2 = xb1 + 14, xc = xb2 + p.V2 * k;
      const yt = 26, yb = 116, hy0 = 60, hy1 = 84, open = g.t % 16 > 2.5;
      g.rect(xa, yt, xb1 - xa, yb - yt, null, c.ink); g.rect(xb2, yt, xc - xb2, yb - yt, null, c.ink);
      g.line(xb1, hy0, xb2, hy0, c.ink, 1.5); g.line(xb1, hy1, xb2, hy1, c.ink, 1.5);
      if (!open) { g.line(xb1, hy0, xb1, hy1, c.ink, 1.5); g.line(xb2, hy0, xb2, hy1, c.ink, 1.5); g.rect(xb1 + 4, hy0 - 6, 6, hy1 - hy0 + 12, c.ng); }
      else { A(g, .9, () => g.rect(xb1 + 1, hy0 + 1, 12, hy1 - hy0 - 2, c.bg)); g.rect(xb1 + 4, hy0 - 12, 6, 7, c.ok); }
      let nl = [0, 0], nr = [0, 0];
      for (const q of s.P) {
        const px = q.x; q.x += q.vx * dt; q.y += q.vy * dt; const r = 2.5;
        const inTube = x => x > xb1 - r && x < xb2 + r, ok = open && q.y > hy0 + r && q.y < hy1 - r;
        if (inTube(q.x) && !ok) { q.x = px; q.vx = -q.vx; }
        if (q.x > xb1 && q.x < xb2) { if (q.y < hy0 + r || q.y > hy1 - r) { q.vy = -q.vy; q.y = cl(q.y, hy0 + r, hy1 - r); } }
        else box(q, xa + r, xc - r, yt + r, yb - r);
        if (q.x < xb1) nl[q.t]++; else if (q.x > xb2) nr[q.t]++;
        g.circle(q.x, q.y, r, q.t ? c.acc : c.a2);
      }
      g.text(`N₂ ${nl[0]}・O₂ ${nl[1]}`, xa, yb + 14, { size: 11, col: c.mut }); g.text(`N₂ ${nr[0]}・O₂ ${nr[1]}`, xc, yb + 14, { al: 'right', size: 11, col: c.mut });
      g.text(open ? 'コック開' : 'コック閉', W / 2, yt - 6, { al: 'center', size: 11, b: 1, col: open ? c.ok : c.ng });
      const Vt = p.V1 + p.V2, q1 = p.P1 * p.V1 / Vt, q2 = p.P2 * p.V2 / Vt, bx = 96, sc = (W - bx - 70) / 5, y0 = 146;
      const bar = (y, a, b, lab) => { g.text(lab, bx - 6, y + 11, { al: 'right', size: 11 }); g.rect(bx, y, a * sc, 14, c.a2); if (b) g.rect(bx + a * sc, y, b * sc, 14, c.acc); g.text(((a + b) * 1).toFixed(2), bx + (a + b) * sc + 4, y + 11, { size: 11, b: 1 }); };
      bar(y0, p.P1, 0, `前 N₂（${p.V1} L）`); bar(y0 + 22, 0, p.P2, `前 O₂（${p.V2} L）`);
      A(g, open ? 1 : .25, () => { bar(y0 + 50, q1, 0, `後 N₂ 分圧`); bar(y0 + 72, 0, q2, `後 O₂ 分圧`); bar(y0 + 94, q1, q2, '後 全圧'); });
      g.line(bx, y0 - 4, bx, y0 + 112, c.mut, 1);
      g.text('×10⁵ Pa', W - 6, y0 + 10, { al: 'right', size: 11, col: c.mut });
    }
  }, {
    h: 290, cap: '水上置換で H₂ を集めた。メスシリンダー内には水蒸気も飽和蒸気圧だけ含まれる。内側の水面が外より $h$ だけ高いと、その水柱の分だけ内側の気体の圧力は大気圧より低い（1 cm ≒ 0.098 kPa）。右の棒は 90 kPa から上を拡大している。',
    params: [{ k: 'T', l: '水温', min: 5, max: 45, step: 1, v: 27, u: '℃' }, { k: 'h', l: '水面差 $h$（内が高い＋）', min: -10, max: 30, step: 1, v: 0, u: 'cm' }],
    init(g) { const s = g.state; s.P = []; for (let i = 0; i < 46; i++) s.P.push({ x: 80 + Math.random() * 50, y: 50 + Math.random() * 40, vx: 0, vy: 0, i }); },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, dt = Math.min(g.dt, .05), Pa = 101.3, pw = pvW(p.T), rgh = .098 * p.h, Pg = Pa - rgh, pH = Pg - pw;
      const tx0 = 10, tx1 = 196, yw = 132, ybt = 182, cx0 = 66, cx1 = 140, ctop = 30, cbot = 172, yi = yw - p.h * 2.2;
      A(g, .2, () => { g.rect(tx0, yw, tx1 - tx0, ybt - yw, c.a2); g.rect(cx0, yi, cx1 - cx0, cbot - yi, c.a2); });
      g.poly([[tx0, yw - 30], [tx0, ybt], [tx1, ybt], [tx1, yw - 30]], c.ink, 1.5);
      g.poly([[cx0, cbot], [cx0, ctop], [cx1, ctop], [cx1, cbot]], c.ink, 2);
      g.line(tx0, yw, cx0, yw, c.a2, 1.5); g.line(cx1, yw, tx1, yw, c.a2, 1.5); g.line(cx0, yi, cx1, yi, c.a2, 1.5);
      if (Math.abs(p.h) > 0) { g.line(cx1 + 8, yi, cx1 + 8, yw, c.ink, 1.2); g.line(cx1 + 4, yi, cx1 + 12, yi, c.ink, 1.2); g.text('h', cx1 + 12, (yi + yw) / 2 + 4, { size: 11, b: 1 }); }
      const nw = Math.round(46 * pw / Pg);
      for (const q of s.P) { jig(q, dt, 30); box(q, cx0 + 4, cx1 - 4, ctop + 4, yi - 4); g.circle(q.x, q.y, q.i < nw ? 2.3 : 3, q.i < nw ? c.acc : c.a2); }
      g.circle(18, 18, 3, c.a2); g.text('H₂', 25, 22, { size: 11 }); g.circle(58, 18, 2.3, c.acc); g.text('H₂O(気)', 64, 22, { size: 11 });
      /* 拡大した棒 */
      const bx = Math.max(214, W - 110), bw = 26, Yp = v => ybt - (v - 90) / 15 * (ybt - 24);
      g.rect(bx, Yp(pH), bw, Yp(90) - Yp(pH), c.a2); g.rect(bx, Yp(Pg), bw, Yp(pH) - Yp(Pg), c.acc);
      if (rgh > 0) A(g, .35, () => g.rect(bx, Yp(Pa), bw, Yp(Pg) - Yp(Pa), c.mut));
      g.line(bx - 6, Yp(Pa), bx + bw + 6, Yp(Pa), c.ink, 1.5, [4, 3]);
      g.text('大気圧', bx + bw + 4, Yp(Pa) - 4, { size: 11, b: 1 });
      g.text('H₂', bx + bw + 4, (Yp(pH) + Yp(90)) / 2 + 4, { size: 11, col: c.a2 }); g.text('H₂O', bx + bw + 4, (Yp(pH) + Yp(Pg)) / 2 + 8, { size: 11, col: c.acc });
      g.text('90', bx - 4, Yp(90) + 4, { al: 'right', size: 11, col: c.mut }); g.line(bx - 2, Yp(90), bx + bw + 2, Yp(90), c.mut, 1);
      const n = pH * 1e3 * .83e-3 / (8.31 * (p.T + 273));
      g.text(`大気圧 ${Pa} kPa ＝ H₂ ＋ H₂O ＋ 水柱`, 10, 206, { size: 12, b: 1 });
      g.text(`飽和水蒸気圧（${p.T}℃）${pw.toFixed(2)} kPa`, 10, 224, { size: 11, col: c.acc });
      g.text(`水柱 ${p.h} cm → ${sg(rgh)} kPa`, 10, 241, { size: 11, col: c.mut });
      g.text(`H₂ の分圧 = ${pH.toFixed(2)} kPa`, 10, 260, { size: 12, b: 1, col: c.a2 });
      g.text(`V = 0.83 L なら n = pV/RT = ${(n * 100).toFixed(2)}×10⁻² mol`, 10, 280, { size: 11 });
    }
  }, {
    h: 270, cap: 'N₂ 0.040 mol と水 0.020 mol を入れたピストン付き容器。体積を小さくすると N₂ の分圧はボイルの法則で上がるが、水蒸気の分圧は飽和蒸気圧で頭打ちになり、超えた分は凝縮する（左の水の層は誇張して描いた）。グラフの折れ目が凝縮の始まる体積。',
    params: [{ k: 'V', l: '体積 $V$', min: 1, max: 20, step: .5, v: 8, u: 'L' }, { k: 'T', l: '温度', min: 20, max: 80, step: 5, v: 60, u: '℃' }],
    init(g) { const s = g.state; s.P = []; for (let i = 0; i < 40; i++) s.P.push({ x: 30 + Math.random() * 60, y: 150 + Math.random() * 60, vx: 0, vy: 0, i }); },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, dt = Math.min(g.dt, .05), T = p.T + 273.15, R = 8.314, nN = .04, nW = .02, ps = pvW(p.T);
      const st = V => { const pN = nN * R * T / V, pf = nW * R * T / V; return { pN, pW: Math.min(pf, ps), liq: pf > ps ? (nW - ps * V / (R * T)) / nW : 0 }; };
      const S = st(p.V), Vd = nW * R * T / ps;
      const x0 = 12, x1 = 106, yb = H - 20, yp = yb - p.V * 9, lh = S.liq * 26;
      g.poly([[x0, yb - 186], [x0, yb], [x1, yb], [x1, yb - 186]], c.ink, 2);
      g.rect(x0 + 2, yp - 8, x1 - x0 - 4, 8, c.mut, c.ink); g.line((x0 + x1) / 2, yp - 8, (x0 + x1) / 2, yb - 196, c.ink, 3);
      if (lh > .5) A(g, .5, () => g.rect(x0 + 1, yb - lh, x1 - x0 - 2, lh, c.a2));
      const nv = Math.round(16 * (1 - S.liq));
      for (const q of s.P) { if (q.i >= 24 + nv) continue; jig(q, dt, 40); box(q, x0 + 4, x1 - 4, yp + 4, yb - lh - 4); g.circle(q.x, q.y, q.i < 24 ? 3 : 2.5, q.i < 24 ? c.a2 : c.acc); }
      g.text(`N₂ ${S.pN.toFixed(1)} kPa`, 12, 16, { size: 12, b: 1, col: c.a2 });
      g.text(`H₂O ${S.pW.toFixed(1)} kPa${S.liq > 0 ? '（飽和）' : ''}`, 12, 33, { size: 12, b: 1, col: c.acc });
      g.text(`全圧 ${(S.pN + S.pW).toFixed(1)} kPa`, W - 8, 16, { al: 'right', size: 12, b: 1 });
      g.text(`${p.T}℃ の飽和蒸気圧 ${ps.toFixed(1)} kPa`, W - 8, 33, { al: 'right', size: 11, col: c.mut });
      const o = { x: 140, y: 48, w: W - 152, h: H - 82, xmin: 0, xmax: 20, ymin: 0, ymax: 170 }, G = g.axes(o);
      [0, 5, 10, 15].forEach(v => g.text(v + '', G.X(v), o.y + o.h + 13, { al: 'center', size: 11, col: c.mut }));
      g.text('20 L', G.X(20), o.y + o.h + 13, { al: 'right', size: 11, col: c.mut });
      [50, 100, 150].forEach(v => g.text(v + '', o.x - 3, G.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      g.text('kPa', o.x + 4, o.y - 2, { size: 11, col: c.mut });
      clip(g, o.x, o.y, o.w, o.h, () => {
        const a = [], b = [], d = []; for (let i = 0; i <= 120; i++) { const V = .8 + 19.2 * i / 120, q = st(V); a.push([G.X(V), G.Y(q.pN + q.pW)]); b.push([G.X(V), G.Y(q.pN)]); d.push([G.X(V), G.Y(q.pW)]); }
        g.poly(b, c.a2, 1.5, null, [4, 3]); g.poly(d, c.acc, 2); g.poly(a, c.ink, 2.2);
      });
      if (Vd < 20) { g.line(G.X(Vd), o.y, G.X(Vd), o.y + o.h, c.mut, 1, [2, 3]); g.text('凝縮開始', G.X(Vd) + 3, o.y + 10, { size: 11, col: c.mut }); }
      const Vm = 20 - (g.t * 3) % 19.2, Sm = st(Vm); A(g, .5, () => g.circle(G.X(Vm), G.Y(Sm.pN + Sm.pW), 3, c.ink));
      g.circle(G.X(p.V), G.Y(S.pN + S.pW), 5, c.ng); g.circle(G.X(p.V), G.Y(S.pW), 4, c.acc); g.circle(G.X(p.V), G.Y(S.pN), 4, c.a2);
    }
  }],
  b: `
<h4>分圧とは：その成分だけで全体積を占めたときの圧力</h4>
<p>理想気体の分子は互いに力を及ぼさず、大きさも無視できます。だから混合気体の中でも、各成分は<b>ほかの気体がいないかのように</b>容器全体を飛び回り、自分の物質量に応じた圧力を壁に及ぼします。これが分圧で、成分 $i$ について $p_i=\\dfrac{n_iRT}{V}$。足し合わせると</p>
<div class="eq">$P=\\sum p_i=\\dfrac{(\\sum n_i)RT}{V}$（ドルトンの分圧の法則）</div>
<div class="key">$\\dfrac{p_i}{P}=\\dfrac{n_i}{n_{\\text{全}}}=x_i$（モル分率）なので、<b>分圧＝全圧×モル分率</b>。同温・同体積なら分圧の比は<b>物質量の比</b>で、質量や分子量の比ではありません。<br>
同じ理由で、成分を全圧のもとで取り出したときの体積（分体積）$v_i=\\dfrac{n_iRT}{P}$ も $x_i$ に比例し、分体積の和が全体積になります。だから<b>体積百分率＝モル百分率</b>です。</div>
<p>例：N<sub>2</sub> 1.0 mol と H<sub>2</sub> 3.0 mol で全圧 8.0×10<sup>5</sup> Pa なら、H<sub>2</sub> は 3/4 で 6.0×10<sup>5</sup> Pa。全圧 1.0×10<sup>5</sup> Pa・10 L 中で O<sub>2</sub> の分圧が 2.0×10<sup>4</sup> Pa なら $x=0.20$、分体積 2.0 L。乾燥空気は体積で N<sub>2</sub> 約78％、O<sub>2</sub> 約21％、Ar 約0.9％なので N<sub>2</sub> : O<sub>2</sub> ≒ 4 : 1、大気圧 1.0×10<sup>5</sup> Pa の O<sub>2</sub> の分圧は 0.21 倍の 2.1×10<sup>4</sup> Pa です。</p>
<div class="uni"><b>分子運動論と化学ポテンシャル</b> 圧力は分子が壁にぶつかる運動量の流れで、$P=\\frac{1}{3V}\\sum_i N_im_i\\overline{v_i^2}$。各成分の寄与は独立に足されるだけなので、分圧の和が全圧になります。分子間力が無視できないと、他の分子に引かれて壁へのぶつかり方が変わり、ずれが出ます。<br>
混合気体中の成分の化学ポテンシャルは $\\mu_i=\\mu_i^\\circ+RT\\ln\\dfrac{p_i}{p^\\circ}$ で、<b>分圧だけ</b>で決まります。圧平衡定数 $K_p$、蒸気圧、ヘンリーの法則がどれも分圧で書かれるのはこのためです。混合のエントロピー $\\Delta S=-nR\\sum x_i\\ln x_i>0$ により、気体はひとりでに混ざります。</div>
<h4>平均分子量：1 mol あたりの質量</h4>
<p>平均分子量＝全質量÷全物質量＝$\\sum x_iM_i$。モル分率で重みをつける点が大切です。空気は 28×0.8＋32×0.2 ≒ 28.8、CO<sub>2</sub> と O<sub>2</sub> の 1 : 1 は 38。逆に He–O<sub>2</sub> で 18 なら $4x+32(1-x)=18$ から $x=0.50$。N<sub>2</sub>–O<sub>2</sub> で 30 なら物質量は 1 : 1、質量は 28 : 32 なので O<sub>2</sub> の質量分率は 32/60 ≒ 53％。密度からは $pV=\\frac{w}{M}RT$ より $M=\\dfrac{\\rho RT}{p}$、0℃・1.013×10<sup>5</sup> Pa なら $M=\\rho\\times22.4$（1.0 g/L → 22）。</p>
<h4>容器をつなぐ・圧縮する・別の気体を加える</h4>
<p>コックを開くと、各成分はほかの成分と無関係に全体積へ広がります。成分ごとにボイルの法則 $p_iV_i=p_i'(V_1+V_2)$ を使い、最後に足します。2.0 L・3.0×10<sup>5</sup> Pa の N<sub>2</sub> と 3.0 L・2.0×10<sup>5</sup> Pa の O<sub>2</sub> なら、どちらも 1.2×10<sup>5</sup> Pa で全圧 2.4×10<sup>5</sup> Pa です。</p>
<sim0>
<ul><li>温度一定で体積を半分：各成分がボイルの法則で 2 倍。モル分率は不変。</li>
<li>体積・温度一定で反応しない気体を追加：$p_i=n_iRT/V$ のどれも変わらないので、もとの分圧は<b>不変</b>（全圧だけ増える）。</li>
<li>全圧・温度一定で追加：体積が増え、もとの成分のモル分率が下がるので分圧は<b>減る</b>（平衡移動で効いてきます）。</li></ul>
<h4>水上置換：集めた気体には水蒸気が混ざる</h4>
<p>水面に接した気体には水が蒸発し、その温度の飽和水蒸気圧 $p_{\\mathrm{H_2O}}$ を分圧としてもちます。内外の水面をそろえると内側の全圧＝大気圧なので、</p>
<div class="eq">$p_{\\text{気体}}=P_{\\text{大気}}-p_{\\mathrm{H_2O}}$</div>
<p>水面がそろっていないと水柱の圧力の分だけずれるので、そろえてから体積を読みます。27℃・1.0×10<sup>5</sup> Pa・0.83 L で飽和水蒸気圧 4.0×10<sup>3</sup> Pa なら、H<sub>2</sub> は 9.6×10<sup>4</sup> Pa で $n=\\frac{pV}{RT}=3.2\\times10^{-2}$ mol です。</p>
<sim1>
<h4>液体と共存する蒸気：分圧の上限は飽和蒸気圧</h4>
<p>液体の水が残っている限り、水蒸気の分圧は飽和蒸気圧に固定されます。圧縮すれば凝縮し、膨張すれば蒸発して、同じ値に戻るからです。N<sub>2</sub>（4.0×10<sup>4</sup> Pa）と水が共存する容器を半分にすると、N<sub>2</sub> は 8.0×10<sup>4</sup> Pa、水蒸気は 1.0×10<sup>4</sup> Pa のままで、全圧 9.0×10<sup>4</sup> Pa です。凝縮するかどうか分からないときは「全部気体」と仮定して $p=nRT/V$ を計算し、飽和蒸気圧を超えたら飽和蒸気圧に置きかえ、残りを液体とします。</p>
<sim2>
<h4>反応する気体：反応後の物質量から計算し直す</h4>
<p>NO と O<sub>2</sub> のように反応すると全物質量が変わるので、混合前の分圧をそのまま足せません。反応前・変化量・反応後の物質量の表をつくり、同温・同体積なら圧力は全物質量に比例することを使います（生じた水は液体として除く）。</p>
<div class="eq">2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O<br>2.0＋2.0 mol → O<sub>2</sub> 1.0 mol：1/4 倍</div>
<div class="eq">CH<sub>4</sub> + 2O<sub>2</sub> → CO<sub>2</sub> + 2H<sub>2</sub>O<br>1.0＋3.0 mol → O<sub>2</sub> 1.0・CO<sub>2</sub> 1.0：$x_{\\mathrm{O_2}}$ = 0.50</div>
<div class="eq">2NO + O<sub>2</sub> → 2NO<sub>2</sub><br>2.0＋2.0 mol → NO<sub>2</sub> 2.0・O<sub>2</sub> 1.0：計 3.0 mol</div>
<h4>試験での使い方</h4>
<ul><li>分圧＝全圧×モル分率。分圧の比＝物質量の比＝分体積の比</li>
<li>容器をつなぐ・圧縮は成分ごとにボイルの法則、最後に足す</li>
<li>水上置換・液体と共存：水蒸気の分圧は飽和蒸気圧で一定</li>
<li>反応するなら反応後の物質量で。追加の気体は「体積一定か圧力一定か」を確認</li></ul>`
});

/* ================= 周期表と周期律 ================= */
const SYM = ' H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
const RADc = [null, 31, null, 128, 96, 84, 76, 71, 66, 57, null, 166, 141, 121, 111, 107, 105, 102, null, 203, 176, 170, 160, 153, 139, 139, 132, 126, 124, 132, 122, 122, 120, 119, 120, 120, null];
const IE1 = [null, 1312, 2372, 520, 900, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 787, 1012, 1000, 1251, 1521, 419, 590, 633, 659, 651, 653, 717, 763, 760, 737, 746, 906, 579, 762, 947, 941, 1140, 1351];
const ENP = [null, 2.20, null, .98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98, null, .93, 1.31, 1.61, 1.90, 2.19, 2.58, 3.16, null, .82, 1.00, 1.36, 1.54, 1.63, 1.66, 1.55, 1.83, 1.88, 1.91, 1.90, 1.65, 1.81, 2.01, 2.18, 2.55, 2.96, null];
const EAf = [null, 73, 0, 60, 0, 27, 122, 0, 141, 328, 0, 53, 0, 42, 134, 72, 200, 349, 0, 48, 2, 18, 8, 51, 65, 0, 15, 64, 112, 119, 0, 41, 119, 78, 195, 325, 0];
const SUB = [['1s', 1, 2], ['2s', 2, 2], ['2p', 2, 6], ['3s', 3, 2], ['3p', 3, 6], ['4s', 4, 2], ['3d', 3, 10], ['4p', 4, 6]];
function subcfg(z) {
  const r = SUB.map(() => 0); let e = z;
  for (let i = 0; i < SUB.length && e > 0; i++) { const k = Math.min(e, SUB[i][2]); r[i] = k; e -= k; }
  if (z === 24) { r[5] = 1; r[6] = 5; } if (z === 29) { r[5] = 1; r[6] = 10; }
  return r;
}
/* スレーターの規則：最外殻の s, p 電子が感じる有効核電荷（Z: 核電荷、ne: 電子数） */
function zeffS(z, ne = z) {
  const r = subcfg(ne); let n = 1; SUB.forEach((s, i) => { if (r[i] && s[0][1] !== 'd') n = Math.max(n, s[1]); });
  let S = 0;
  SUB.forEach((s, i) => { const k = r[i]; if (!k) return; if (s[1] === n && s[0][1] !== 'd') S += (n === 1 ? .30 : .35) * k; else if (s[1] === n - 1) S += .85 * k; else if (s[1] < n - 1) S += k; });
  return z - (S - (n === 1 ? .30 : .35));
}
const ZE = SYM.map((_, z) => z ? zeffS(z) : null);
const PROP = [
  ['原子半径（共有結合半径）', 'pm', RADc, 220, [50, 100, 150, 200]],
  ['第一イオン化エネルギー', 'kJ/mol', IE1, 2650, [500, 1000, 1500, 2000]],
  ['電気陰性度（ポーリング）', '', ENP, 4.2, [1, 2, 3, 4]],
  ['電子親和力', 'kJ/mol', EAf, 360, [100, 200, 300]],
  ['有効核電荷（スレーター）', '', ZE, 7, [2, 4, 6]]
];
const ATI = [['Li', 3, 3, 128, 520], ['Be', 4, 4, 96, 900], ['B', 5, 5, 84, 801], ['C', 6, 6, 76, 1086], ['N', 7, 7, 71, 1402], ['O', 8, 8, 66, 1314], ['F', 9, 9, 57, 1681],
  ['Na', 11, 11, 166, 496], ['Mg', 12, 12, 141, 738], ['Al', 13, 13, 121, 578], ['Si', 14, 14, 111, 787], ['P', 15, 15, 107, 1012], ['S', 16, 16, 105, 1000], ['Cl', 17, 17, 102, 1251],
  ['K', 19, 19, 203, 419], ['Ca', 20, 20, 176, 590], ['O²⁻', 8, 10, 140], ['F⁻', 9, 10, 133], ['Na⁺', 11, 10, 102], ['Mg²⁺', 12, 10, 72], ['Al³⁺', 13, 10, 54]];
const shellOf = ne => { const r = [], cap = [2, 8, 8, 2]; let e = ne; for (const k of cap) { if (e <= 0) break; r.push(Math.min(e, k)); e -= k; } return r; };
const OXA = [['Na', 1, .93, 'NaOH', 'Na₂O', 'b', 0, 1, '強塩基'], ['Mg', 2, 1.31, 'Mg(OH)₂', 'MgO', 'b', 0, 2, '弱塩基'], ['Al', 3, 1.61, 'Al(OH)₃', 'Al₂O₃', 'm', 0, 3, '両性'],
  ['Si', 4, 1.90, 'H₂SiO₃', 'SiO₂', 'a', 1, 2, 'ごく弱い酸'], ['P', 5, 2.19, 'H₃PO₄', 'P₄O₁₀', 'a', 1, 3, '中程度の酸'], ['S', 6, 2.58, 'H₂SO₄', 'SO₃', 'a', 2, 2, '強酸'], ['Cl', 7, 3.16, 'HClO₄', 'Cl₂O₇', 'a', 3, 1, '最も強い酸']];

PDEEP.add('riron-u21', {
  t: 'なぜ原子の性質は周期的にくり返し、周期表の「右上」と「左下」で反対になるのか',
  sims: [{
    h: 260, cap: '原子番号 1〜36 の性質。周期の中では右へ行くほど有効核電荷が増えて半径が縮み、イオン化エネルギー・電気陰性度が上がる。周期が変わると外側の殻に移るので、急に元に戻る。網かけは遷移元素（21〜30）。貴ガスの半径・電気陰性度は比べないので省いた。',
    params: [{ k: 'q', l: '性質（1〜5）', min: 1, max: 5, step: 1, v: 2 }],
    draw(g) {
      const { W, H, p, c } = g, [nm, un, D, ym, tk] = PROP[p.q - 1], o = { x: 42, y: 46, w: W - 52, h: H - 76, xmin: .5, xmax: 36.5, ymin: 0, ymax: ym };
      g.text(nm, 8, 16, { b: 1, size: 13 });
      A(g, .1, () => g.rect(o.x + (20.5 - .5) / 36 * o.w, o.y, 10 / 36 * o.w, o.h, c.mut));
      const G = g.axes(o);
      g.text('遷移元素', G.X(25.5), o.y + o.h - 4, { al: 'center', size: 11, col: c.mut });
      tk.forEach(v => { g.line(o.x, G.Y(v), o.x + o.w, G.Y(v), c.line, .5, [2, 3]); g.text(v + '', o.x - 3, G.Y(v) + 4, { al: 'right', size: 11, col: c.mut }); });
      if (un) g.text(un, o.x + 3, o.y - 4, { size: 11, col: c.mut });
      [2.5, 10.5, 18.5].forEach(x => g.line(G.X(x), o.y, G.X(x), o.y + o.h, c.mut, 1, [4, 3]));
      [[1.5, '1'], [6.5, '2'], [14.5, '3'], [27.5, '4周期']].forEach(([x, t]) => g.text('第' + t, G.X(x), H - 12, { al: 'center', size: 11, col: c.mut }));
      [[1, 2], [3, 10], [11, 18], [19, 36]].forEach(([a, b]) => { let pts = []; for (let z = a; z <= b; z++) { if (D[z] == null) { g.poly(pts, c.fc, 1.8); pts = []; continue; } pts.push([G.X(z), G.Y(D[z])]); } g.poly(pts, c.fc, 1.8); });
      const lab = { 1: c.ink, 2: c.mut, 3: c.a2, 9: c.a3, 10: c.mut, 11: c.a2, 17: c.a3, 18: c.mut, 19: c.a2, 35: c.a3, 36: c.mut, 7: c.ink, 8: c.ink };
      for (let z = 1; z <= 36; z++) if (D[z] != null) { const col = lab[z] || c.fc; g.circle(G.X(z), G.Y(D[z]), lab[z] ? 3.5 : 2.5, col); if (lab[z] && z !== 7 && z !== 8) g.text(SYM[z], G.X(z), G.Y(D[z]) - 6, { al: 'center', size: 11, b: 1, col }); }
      const z = 1 + Math.floor(g.t * 2) % 36, v = D[z];
      g.line(G.X(z), o.y, G.X(z), o.y + o.h, c.acc, 1.2);
      if (v != null) g.circle(G.X(z), G.Y(v), 5, null, c.acc, 2);
      g.text(`${z} ${SYM[z]}：${v == null ? '—' : (ym < 10 ? v.toFixed(2) : v)} ${v == null ? '' : un}`, W - 8, 16, { al: 'right', size: 12, b: 1, col: c.acc });
      g.text(p.q === 4 ? '0 は電子を受け取ると不安定なもの' : p.q === 5 ? '最外殻の電子1個が感じる核電荷' : '', W - 8, 34, { al: 'right', size: 11, col: c.mut });
    }
  }, {
    h: 250, cap: '原子・イオンを選ぶ（1〜16 は原子、17〜21 は電子10個のイオン）。橙の点が最外殻の電子。内側の電子が核の正電荷をさえぎる（遮蔽）ので、最外殻の電子が感じるのは有効核電荷。円の大きさは半径の大小を圧縮して描いた。',
    params: [{ k: 'i', l: '原子・イオン', min: 1, max: 21, step: 1, v: 7 }],
    draw(g) {
      const { W, H, p, c } = g, [nm, Z, ne, r, ie] = ATI[p.i - 1], sh = shellOf(ne), n = sh.length, ze = zeffS(Z, ne), R = 22 + r * .34, cx = Math.min(108, W * .32), cy = H / 2 + 6;
      A(g, cl(.05 + ze * .035, .05, .35), () => g.circle(cx, cy, R + 6, c.acc));
      sh.forEach((k, i) => {
        const rr = i === n - 1 ? R : 16 + (R - 16) * (i + 1) / n * .8, last = i === n - 1;
        g.circle(cx, cy, rr, null, last ? c.acc : c.line, last ? 1.8 : 1);
        for (let j = 0; j < k; j++) { const a = 2 * Math.PI * j / k + g.t * (last ? .6 : 1.4 / (i + 1)) * (i % 2 ? -1 : 1); g.circle(cx + rr * Math.cos(a), cy + rr * Math.sin(a), last ? 3.6 : 2.6, last ? c.acc : c.a2); }
      });
      g.circle(cx, cy, 12, c.ng); g.text('+' + Z, cx, cy + 4, { al: 'center', size: 11, b: 1, col: '#fff' });
      const a = g.t * .6, ex = cx + R * Math.cos(a), ey = cy + R * Math.sin(a), L = cl(ze / (R * R) * 2600, 8, R - 14);
      g.arrow(ex, ey, ex - L * Math.cos(a), ey - L * Math.sin(a), c.ink, 2);
      const tx = Math.max(cx + 100, W - 138); let y = 22;
      const line = (s, o = {}) => { g.text(s, tx, y, Object.assign({ size: 12 }, o)); y += o.gap || 20; };
      line(nm + (ne !== Z ? '（イオン）' : ''), { b: 1, size: 15, gap: 24 });
      line(`核電荷 +${Z}`); line(`電子 ${ne} 個（${sh.join(', ')}）`);
      line(`内側の電子 ${ne - sh[n - 1]} 個`, { col: c.a2 });
      line(`有効核電荷 ≈ ${ze.toFixed(2)}`, { b: 1, col: c.acc });
      line(`${ne !== Z ? 'イオン半径' : '半径'} ${r} pm`, { b: 1 });
      if (ie) line(`IE₁ ${ie} kJ/mol`, { col: c.mut });
      g.text('矢印：最外殻の電子が受ける引力（目安）', 8, H - 6, { size: 11, col: c.mut });
    }
  }, {
    h: 270, cap: '第3周期の水酸化物・オキソ酸を X–O–H と見る。X の電気陰性度と酸化数が小さいと X–O が切れて OH⁻ を出し（塩基）、大きいと X と =O が O の電子を引き寄せ、O–H が切れて H⁺ を出す（酸）。Al はその中間で、相手によってどちらにもなる（両性）。',
    params: [{ k: 'i', l: '元素（Na〜Cl）', min: 1, max: 7, step: 1, v: 1 }],
    draw(g) {
      const { W, H, p, c } = g, [X, ox, en, hy, oxd, ty, nO, nOH, lab] = OXA[p.i - 1], cyc = Math.floor(g.t / 4), ph = g.t % 4, sep = cl((ph - 1.5) / 1.5, 0, 1);
      const mode = ty === 'm' ? (cyc % 2 ? 'a' : 'b') : ty, cx = W * .36, cy = 116, r1 = 40, r2 = 64;
      g.text(`${hy}（酸化物 ${oxd}）`, 10, 18, { b: 1, size: 14 });
      g.text(`${X} の酸化数 +${ox}　電気陰性度 ${en.toFixed(2)}`, 10, 38, { size: 12 });
      g.text(lab, W - 10, 18, { al: 'right', b: 1, size: 13, col: ty === 'b' ? c.a2 : ty === 'a' ? c.ng : c.a3 });
      const ang = [180, 90, 270, 135, 225].map(d => d * Math.PI / 180); let k = 0;
      const atom = (x, y, t, col, r = 13, tc = '#fff') => { g.circle(x, y, r, col, c.ink, 1); g.text(t, x, y + 4, { al: 'center', size: 11, b: 1, col: tc }); };
      for (let j = 0; j < nO; j++, k++) { const a = ang[k], x = cx + r1 * Math.cos(a), y = cy - r1 * Math.sin(a); const dx = Math.cos(a) * 3, dy = Math.sin(a) * 3; g.line(cx - dy, cy - dx, x - dy, y - dx, c.mut, 2); g.line(cx + dy, cy + dx, x + dy, y + dx, c.mut, 2); atom(x, y, 'O', '#d23b3b'); }
      for (let j = 0; j < nOH - 1; j++, k++) { const a = ang[k], x = cx + r1 * Math.cos(a), y = cy - r1 * Math.sin(a), hx = cx + r2 * Math.cos(a), hy2 = cy - r2 * Math.sin(a); g.line(cx, cy, x, y, c.mut, 2); g.line(x, y, hx, hy2, c.mut, 2); atom(x, y, 'O', '#d23b3b'); atom(hx, hy2, 'H', c.bg, 9, c.ink); }
      const d1 = mode === 'b' ? sep * 40 : 0, d2 = mode === 'a' ? sep * 46 : 0, Ox = cx + 50 + d1, Hx = Ox + 34 + d2;
      const pull = cl((en - .8) * .9 + nO * .7, .2, 4);
      if (!d1) g.line(cx, cy, Ox, cy, c.mut, 2.5); else A(g, .4, () => g.line(cx, cy, Ox, cy, c.mut, 1, [3, 3]));
      if (!d2) g.line(Ox, cy, Hx, cy, c.mut, 2.5); else A(g, .4, () => g.line(Ox, cy, Hx, cy, c.mut, 1, [3, 3]));
      atom(cx, cy, X, '#555e66', 17); atom(Ox, cy, 'O', '#d23b3b'); atom(Hx, cy, 'H', c.bg, 9, c.ink);
      if (mode === 'a') g.arrow(Ox - 2, cy - 17, cx + 17, cy - 17, c.ng, 1 + pull);
      else g.arrow(cx + 17, cy - 17, Ox - 2, cy - 17, c.a2, 1.5);
      g.text('電子の偏り', (cx + Ox) / 2 + 22, cy - 30, { al: 'center', size: 11, col: c.mut });
      if (sep > .3) {
        if (mode === 'b') { g.text('OH⁻', (Ox + Hx) / 2, cy + 30, { al: 'center', size: 12, b: 1, col: c.a2 }); g.text(X + ['', '⁺', '²⁺', '³⁺'][ox], cx, cy + 34, { al: 'center', size: 11, b: 1, col: c.a2 }); }
        else g.text('H⁺', Hx, cy + 26, { al: 'center', size: 12, b: 1, col: c.ng });
      }
      g.text(ty === 'm' ? (mode === 'b' ? '酸と反応するとき：塩基としてはたらく' : '強塩基と反応するとき：酸としてはたらく') : mode === 'b' ? 'X–O が切れる → OH⁻ を出す' : 'O–H が切れる → H⁺ を出す', W / 2, 206, { al: 'center', size: 12, b: 1 });
      const bx0 = 40, bx1 = W - 40, by = H - 34;
      g.line(bx0, by, bx1, by, c.mut, 3); g.text('塩基性', bx0, by + 18, { al: 'center', size: 11, col: c.a2 }); g.text('両性', (bx0 + bx1) / 2, by + 18, { al: 'center', size: 11, col: c.a3 }); g.text('酸性', bx1, by + 18, { al: 'center', size: 11, col: c.ng });
      OXA.forEach((q, j) => { const x = bx0 + (bx1 - bx0) * j / 6; g.circle(x, by, j === p.i - 1 ? 7 : 3.5, j === p.i - 1 ? c.acc : c.mut); g.text(q[0], x, by - 10, { al: 'center', size: 11, b: j === p.i - 1 }); });
    }
  }],
  b: `
<h4>周期律の正体：有効核電荷と殻の大きさ</h4>
<p>最外殻の電子は、原子核の正電荷 $+Z$ をそのまま感じるわけではありません。内側の電子が間に入って正電荷の一部を打ち消す（遮蔽）ので、実際に感じるのは<b>有効核電荷</b> $Z_{\\text{eff}}$ です。</p>
<div class="key"><b>同じ周期で右へ</b>：核電荷が1増え、増えた電子は<b>同じ殻</b>に入ります。同じ殻の電子は互いをほとんど遮蔽しない（1個あたり約 0.35）ので、$Z_{\\text{eff}}$ が約 0.65 ずつ増え、電子が強く引かれます → 半径が<b>小さく</b>、イオン化エネルギー・電気陰性度が<b>大きく</b>なる。<br>
<b>同じ族で下へ</b>：外側の新しい殻に電子が入り、核から遠くなります（$Z_{\\text{eff}}$ はあまり変わらない） → 半径が<b>大きく</b>、イオン化エネルギーが<b>小さく</b>なる。<br>
だから「電子を引きつける性質」は右上ほど強く（最大は F、イオン化エネルギー最大は He）、「電子を出す性質（陽性・金属性）」は左下ほど強いのです。</div>
<sim0>
<div class="uni"><b>スレーターの規則と水素型原子</b> 遮蔽定数は、同じ殻の電子 0.35（1s どうしは 0.30）、1つ内側の殻 0.85、さらに内側 1.00 と見積もれます。Na の 3s 電子なら $Z_{\\text{eff}}=11-(8\\times0.85+2\\times1.00)=2.2$、Cl の 3p 電子は $17-(6\\times0.35+8\\times0.85+2)=6.1$。水素型原子の式 $E=-13.6\\,\\dfrac{Z_{\\text{eff}}^2}{n^2}$ eV、軌道の大きさ $r\\propto\\dfrac{n^2}{Z_{\\text{eff}}}$ に入れると、周期の中で縮み、下の周期で広がる理由がそのまま出ます。<br>
例外も軌道で説明できます。<b>Be＞B</b>：B の5個目の電子は 2s より高いエネルギーの 2p に入り、2s ほど核に近づけない（貫入が小さい）ので取れやすい。<b>N＞O</b>：N の 2p 電子3個は別々の軌道にいますが、O では1つの軌道に2個目が入り、電子どうしの反発で取れやすくなります。</div>
<h4>イオン化エネルギーの「段差」から価電子を読む</h4>
<p>電子を1個ずつ取り去ると、価電子を取り終えた次で値が跳ね上がります。Na<sup>+</sup> は Ne と同じ閉殻で、2番目の電子は内側の L 殻（$n=2$、$Z_{\\text{eff}}$ が大きく核に近い）から取るからです（496 → 4562 kJ/mol）。第1〜第4が 578, 1817, 2745, 11577 なら4番目で跳ぶので価電子は3個、13族の Al です。</p>
<h4>同じ電子配置のイオン：核電荷だけが違う</h4>
<p>O<sup>2−</sup>, F<sup>−</sup>, Na<sup>+</sup>, Mg<sup>2+</sup>, Al<sup>3+</sup> はどれも電子10個（Ne 型）。電子の数と殻が同じなので、核電荷が大きいほど強く引き寄せて小さくなります：O<sup>2−</sup> 140 ＞ F<sup>−</sup> 133 ＞ Na<sup>+</sup> 102 ＞ Mg<sup>2+</sup> 72 ＞ Al<sup>3+</sup> 54 pm。</p>
<sim1>
<h4>電子親和力・電気陰性度・酸化力</h4>
<p>電子親和力は、原子が電子1個を受け取って陰イオンになるときに<b>放出する</b>エネルギーです。17族は1個受け取ると閉殻になり、$Z_{\\text{eff}}$ も大きいので最大級で、陰イオンになりやすい。ただし最大は F ではなく Cl です。F は小さすぎて 2p に電子が密集しており、入ってくる電子が強く反発されるからです。</p>
<p>電気陰性度は、結合した原子が共有電子対を引きつける強さで、イオン化エネルギーと電子親和力の平均に比例します（マリケンの定義）。最大は F（3.98）。O 3.44 ＞ Cl 3.16 ＞ N 3.04 で、Cl と N は近いが Cl がわずかに大きい。貴ガスはほとんど結合をつくらないので値を考えません。</p>
<p>ハロゲン単体の酸化力は F<sub>2</sub> ＞ Cl<sub>2</sub> ＞ Br<sub>2</sub> ＞ I<sub>2</sub>。F<sub>2</sub> は水さえ酸化します。</p>
<div class="eq">2F<sub>2</sub> + 2H<sub>2</sub>O → 4HF + O<sub>2</sub></div>
<p>電子親和力は Cl のほうが大きいのに F<sub>2</sub> が最強なのは、F–F 結合が弱く切れやすいことと、小さな F<sup>−</sup> が水に強く水和されて安定になることが効くからです。アルカリ金属は下ほどイオン化エネルギーが小さく（Li 520 → Rb 403 kJ/mol）、水との反応は Rb が最も激しい。</p>
<h4>周期表の左右：金属性と、酸化物・水酸化物の酸性・塩基性</h4>
<p>左の金属の酸化物は水と反応して塩基になり（Na<sub>2</sub>O + H<sub>2</sub>O → 2NaOH）、右の非金属の酸化物は酸になります。境目の Al<sub>2</sub>O<sub>3</sub> は酸とも強塩基とも反応する両性酸化物です。</p>
<div class="eq">Al<sub>2</sub>O<sub>3</sub> + 6HCl → 2AlCl<sub>3</sub> + 3H<sub>2</sub>O<br>Al<sub>2</sub>O<sub>3</sub> + 2NaOH + 3H<sub>2</sub>O<br>→ 2Na[Al(OH)<sub>4</sub>]</div>
<p>両性元素は Al, Zn, Sn, Pb で、単体・酸化物・水酸化物が酸とも強塩基とも反応します。水酸化物・オキソ酸を X–O–H と見ると、どの結合が切れるかで決まります。</p>
<sim2>
<p>陽性の強い Na は X–O がイオン結合的に切れて OH<sup>−</sup> を出すので、NaOH は最も強い塩基。Cl は電気陰性度が大きく酸化数も +7 で、さらに3個の =O が O–H の電子を引くので、HClO<sub>4</sub> は最も強い酸です。H<sup>+</sup> を出した後の ClO<sub>4</sub><sup>−</sup> では負電荷が4個の O に分散して安定なことも効きます。</p>
<h4>周期表の成り立ちと形</h4>
<p>メンデレーエフ（1869年）は、原子核の構造が知られていなかったので元素を<b>原子量の順</b>に並べ、性質のくり返しを示しました。合わないところは空欄にして性質を予言し、Si の下の「エカケイ素」（原子量約72、密度約 5.5 g/cm<sup>3</sup>）は 1886年に発見された Ge（72.6、5.35）とよく一致して、周期律が認められました。現在は X 線の研究で決まった<b>原子番号の順</b>です。</p>
<p>周期の長さは軌道の数で決まります。第4周期は 4s・3d・4p の 1＋5＋3＝9 軌道に2個ずつで 18 元素、4f（7軌道）が加わる第6周期は 32 元素。原子番号20は 2, 8, 8, 2 で最外殻が N 殻なので第4周期、価電子2個で2族（Ca）。3〜12族の遷移元素は、内側の d 軌道に電子が入っていくので最外殻電子は1〜2個のまま、すべて金属で、隣どうしの性質が似ます。d 軌道間で電子が移るときに可視光を吸収するので、有色のイオンや化合物が多いのも特徴です。</p>
<p>常温で液体の単体は Br<sub>2</sub>（融点 −7℃）と Hg（−39℃）。Ga は融点約 30℃ で、常温では固体です。大気中で最も多い貴ガスは Ar（約0.9％）で、岩石中の <sup>40</sup>K が電子捕獲で <sup>40</sup>Ar に変わり、長い年月で蓄積したものです。</p>
<h4>試験での使い方</h4>
<ul><li>右上ほど：イオン化エネルギー・電子親和力・電気陰性度が大、半径が小（貴ガスは除く）</li>
<li>例外：Be＞B、N＞O、電子親和力は Cl＞F</li>
<li>逐次イオン化エネルギーの跳ね上がりの直前までが価電子</li>
<li>同じ電子配置のイオンは原子番号が大きいほど小さい</li>
<li>左ほど塩基性、右ほど酸性。両性は Al, Zn, Sn, Pb</li></ul>`
});

/* ================= 分子の形と分子間力 ================= */
const ENx = { H: 2.20, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, S: 2.58, Cl: 3.16, P: 2.19 };
const ACOL = { C: '#555e66', N: '#2f6fd6', O: '#d23b3b', F: '#4fb35a', Cl: '#3f9a4a', B: '#e08aa0', S: '#e0c22e', P: '#e0802e' };
const dg = Math.PI / 180, mul = (v, k) => v.map(x => x * k);
const tet = i => i === 0 ? [0, 1, 0] : [Math.sqrt(8) / 3 * Math.cos((i - 1) * 120 * dg), -1 / 3, Math.sqrt(8) / 3 * Math.sin((i - 1) * 120 * dg)];
const pyr = (ang, i) => { const cy = Math.sqrt((Math.cos(ang * dg) + .5) / 1.5), sn = Math.sqrt(1 - cy * cy); return [sn * Math.cos(i * 120 * dg), -cy, sn * Math.sin(i * 120 * dg)]; };
const P4v = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => mul(v, .62));
const MOLS = [
  { n: 'メタン CH₄', s: '正四面体形・109.5°', a: [['C', 0, 0, 0], ...[0, 1, 2, 3].map(i => ['H', ...tet(i)])], b: [[0, 1], [0, 2], [0, 3], [0, 4]], lp: [], D: 0 },
  { n: 'アンモニア NH₃', s: '三角錐形・約107°', a: [['N', 0, 0, 0], ...[0, 1, 2].map(i => ['H', ...pyr(107, i)])], b: [[0, 1], [0, 2], [0, 3]], lp: [[0, [0, 1, 0]]], D: 1.47 },
  { n: '水 H₂O', s: '折れ線形・約104.5°', a: [['O', 0, 0, 0], ['H', Math.sin(52.25 * dg), -Math.cos(52.25 * dg), 0], ['H', -Math.sin(52.25 * dg), -Math.cos(52.25 * dg), 0]], b: [[0, 1], [0, 2]], lp: [[0, [0, .58, .81]], [0, [0, .58, -.81]]], D: 1.85 },
  { n: 'アンモニウムイオン NH₄⁺', s: '正四面体形・109.5°（4本とも同じ）', a: [['N', 0, 0, 0], ...[0, 1, 2, 3].map(i => ['H', ...tet(i)])], b: [[0, 1], [0, 2], [0, 3], [0, 4]], lp: [], D: -1 },
  { n: '三フッ化ホウ素 BF₃', s: '正三角形・120°', a: [['B', 0, 0, 0], ...[90, 210, 330].map(d => ['F', Math.cos(d * dg), Math.sin(d * dg), 0])], b: [[0, 1], [0, 2], [0, 3]], lp: [], D: 0 },
  { n: '二酸化炭素 CO₂', s: '直線形・180°', a: [['C', 0, 0, 0], ['O', 1.15, 0, 0], ['O', -1.15, 0, 0]], b: [[0, 1, 2], [0, 2, 2]], lp: [], D: 0 },
  { n: '二酸化硫黄 SO₂', s: '折れ線形・約119°', a: [['S', 0, 0, 0], ['O', 1.15 * Math.sin(59.75 * dg), -1.15 * Math.cos(59.75 * dg), 0], ['O', -1.15 * Math.sin(59.75 * dg), -1.15 * Math.cos(59.75 * dg), 0]], b: [[0, 1, 2], [0, 2, 2]], lp: [[0, [0, 1, 0]]], D: 1.63 },
  { n: 'シアン化水素 HCN', s: '直線形・180°', a: [['C', 0, 0, 0], ['H', -1, 0, 0], ['N', 1.1, 0, 0]], b: [[0, 1], [0, 2, 3]], lp: [[2, [1, 0, 0]]], D: 2.98 },
  { n: '四塩化炭素 CCl₄', s: '正四面体形', a: [['C', 0, 0, 0], ...[0, 1, 2, 3].map(i => ['Cl', ...mul(tet(i), 1.2)])], b: [[0, 1], [0, 2], [0, 3], [0, 4]], lp: [], D: 0 },
  { n: 'クロロホルム CHCl₃', s: '四面体形（正四面体ではない）', a: [['C', 0, 0, 0], ['H', ...tet(0)], ...[1, 2, 3].map(i => ['Cl', ...mul(tet(i), 1.2)])], b: [[0, 1], [0, 2], [0, 3], [0, 4]], lp: [], D: 1.04 },
  { n: 'エチレン C₂H₄', s: '平面形（6原子が同一平面）', a: [['C', -.62, 0, 0], ['C', .62, 0, 0], ['H', -1.12, .86, 0], ['H', -1.12, -.86, 0], ['H', 1.12, .86, 0], ['H', 1.12, -.86, 0]], b: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], lp: [], D: 0 },
  { n: 'シス-1,2-ジクロロエチレン', s: '平面形・Cl が同じ側', a: [['C', -.62, 0, 0], ['C', .62, 0, 0], ['Cl', -1.25, 1.05, 0], ['H', -1.12, -.86, 0], ['Cl', 1.25, 1.05, 0], ['H', 1.12, -.86, 0]], b: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], lp: [], D: 1.9 },
  { n: 'トランス-1,2-ジクロロエチレン', s: '平面形・Cl が反対側', a: [['C', -.62, 0, 0], ['C', .62, 0, 0], ['Cl', -1.25, 1.05, 0], ['H', -1.12, -.86, 0], ['H', 1.12, .86, 0], ['Cl', 1.25, -1.05, 0]], b: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], lp: [], D: 0 },
  { n: '黄リン P₄', s: '正四面体形（P–P–P は 60°）', a: P4v.map(v => ['P', ...v]), b: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], lp: P4v.map((v, i) => [i, mul(v, 1 / Math.hypot(...v))]), D: 0 },
  { n: '斜方硫黄 S₈', s: '王冠形の環（S–S–S 約108°）', a: [0, 1, 2, 3, 4, 5, 6, 7].map(i => ['S', 1.25 * Math.cos(i * 45 * dg), i % 2 ? .42 : -.42, 1.25 * Math.sin(i * 45 * dg)]), b: [0, 1, 2, 3, 4, 5, 6, 7].map(i => [i, (i + 1) % 8]), lp: [], D: 0 }
];
const BPS = [
  ['14族の水素化合物（無極性）', [['CH₄', 16, -161, '分散力'], ['SiH₄', 32, -112, '分散力'], ['GeH₄', 77, -88, '分散力'], ['SnH₄', 123, -52, '分散力']]],
  ['16族の水素化合物', [['H₂O', 18, 100, '＋水素結合'], ['H₂S', 34, -60, '分散力＋極性'], ['H₂Se', 81, -41, '分散力＋極性'], ['H₂Te', 130, -2, '分散力＋極性']]],
  ['17族の水素化合物', [['HF', 20, 20, '＋水素結合'], ['HCl', 36.5, -85, '分散力＋極性'], ['HBr', 81, -67, '分散力＋極性'], ['HI', 128, -35, '分散力＋極性']]],
  ['分子量がほぼ同じ', [['F₂', 38, -188, '分散力のみ'], ['Ar', 40, -186, '分散力のみ'], ['HCl', 36.5, -85, '＋極性'], ['CH₃OH', 32, 65, '＋水素結合']]],
  ['C₅H₁₂ の異性体（M = 72）', [['ペンタン', 72, 36, '細長い'], ['2-メチルブタン', 72, 28, '枝1本'], ['ジメチルプロパン', 72, 10, '球に近い']]],
  ['1,2-ジクロロエチレン（M = 97）', [['シス形', 97, 60, '極性分子'], ['トランス形', 97, 48, '無極性分子']]],
  ['分子量 46 の異性体', [['エタノール', 46, 78, '＋水素結合'], ['ジメチルエーテル', 46, -24, '極性のみ']]],
  ['水素結合をつくる分子', [['H₂O', 18, 100, 'H 2・非共有 2'], ['HF', 20, 20, 'H 1・非共有 3'], ['NH₃', 17, -33, 'H 3・非共有 1']]]
];

PDEEP.add('riron-u22', {
  t: 'なぜ分子の形は電子対の数で決まり、沸点は分子間力の種類と強さで決まるのか',
  sims: [{
    h: 270, cap: '分子を選ぶ（1〜15）。中心原子のまわりの電子対（ピンクは非共有電子対）はできるだけ離れて並ぶ。細い青矢印は結合の極性（δ+ → δ−）、太い矢印はそのベクトル和（分子の極性）。形が対称なら打ち消し合う。数値は実測の双極子モーメント（D）。',
    params: [{ k: 'm', l: '分子（1〜15）', min: 1, max: 15, step: 1, v: 2 }],
    draw(g) {
      const { W, H, p, c } = g, M = MOLS[p.m - 1], ay = g.t * .6, ax = .42, sc = Math.min(62, W * .18), cx = W / 2, cy = H / 2 + 22;
      const pr = v => { const q = P3(v[0], v[1], v[2], ay, ax); return [cx + q[0] * sc, cy - q[1] * sc, q[2]]; };
      const Q = M.a.map(a => pr(a.slice(1))), items = [];
      M.b.forEach(b => items.push({ z: (Q[b[0]][2] + Q[b[1]][2]) / 2 - .05, f: () => {
        const [x1, y1] = Q[b[0]], [x2, y2] = Q[b[1]], o = b[2] || 1, dx = y2 - y1, dy = x1 - x2, L = Math.hypot(dx, dy) || 1;
        for (let j = 0; j < o; j++) { const off = (j - (o - 1) / 2) * 5; g.line(x1 + dx / L * off, y1 + dy / L * off, x2 + dx / L * off, y2 + dy / L * off, c.mut, o > 1 ? 2 : 3); }
      } }));
      M.lp.forEach(([ai, v]) => { const a = M.a[ai], q = pr([a[1] + v[0] * .62, a[2] + v[1] * .62, a[3] + v[2] * .62]); items.push({ z: q[2], f: () => { A(g, .35, () => g.circle(q[0], q[1], 10, c.a4)); g.circle(q[0] - 3, q[1], 2.2, c.a4); g.circle(q[0] + 3, q[1], 2.2, c.a4); } }); });
      M.a.forEach((a, i) => items.push({ z: Q[i][2], f: () => {
        const h = a[0] === 'H', r = h ? 9 : a[0] === 'Cl' || a[0] === 'S' || a[0] === 'P' ? 14 : 12.5;
        g.circle(Q[i][0], Q[i][1], r, h ? c.bg : ACOL[a[0]], c.ink, 1.2);
        g.text(a[0], Q[i][0], Q[i][1] + 4, { al: 'center', size: 11, b: 1, col: h ? c.ink : a[0] === 'S' ? '#222' : '#fff' });
      } }));
      items.sort((u, v) => u.z - v.z).forEach(it => it.f());
      let sx = 0, sy = 0, sz = 0;
      M.b.forEach(b => {
        const a1 = M.a[b[0]], a2 = M.a[b[1]], d = ENx[a2[0]] - ENx[a1[0]];
        if (Math.abs(d) < .01) return;
        const v = [a2[1] - a1[1], a2[2] - a1[2], a2[3] - a1[3]], L = Math.hypot(...v);
        sx += d * v[0] / L; sy += d * v[1] / L; sz += d * v[2] / L;
        const m = [(a1[1] + a2[1]) / 2, (a1[2] + a2[2]) / 2, (a1[3] + a2[3]) / 2], s = Math.sign(d) * .24;
        const q1 = pr([m[0] - v[0] / L * s, m[1] - v[1] / L * s + .18, m[2] - v[2] / L * s]), q2 = pr([m[0] + v[0] / L * s, m[1] + v[1] / L * s + .18, m[2] + v[2] / L * s]);
        g.arrow(q1[0], q1[1], q2[0], q2[1], c.a2, 1.5);
      });
      M.lp.forEach(([ai, v]) => { if (M.a.length > 1 && ai === 0) { sx += .3 * v[0]; sy += .3 * v[1]; sz += .3 * v[2]; } });
      const mag = Math.hypot(sx, sy, sz), polar = M.D > 0;
      if (polar && mag > .01) { const k = 1.3 / mag, o = pr([0, 0, 0]), e = pr([sx * k, sy * k, sz * k]); g.arrow(o[0], o[1], e[0], e[1], c.acc, 4); }
      g.text(M.n, 10, 18, { b: 1, size: 14 }); g.text(M.s, 10, 37, { size: 12 });
      g.text(M.D < 0 ? 'イオン（電荷 +1）' : polar ? `極性分子 ${M.D} D` : '無極性分子', W - 10, 58, { al: 'right', b: 1, size: 12, col: M.D < 0 ? c.mut : polar ? c.ng : c.ok });
      const nlp = M.lp.filter(q => q[0] === 0).length;
      if (M.a.length <= 5 && p.m !== 14) g.text(`中心の非共有電子対 ${nlp} 組`, 10, 58, { size: 11, col: c.mut });
    }
  }, {
    h: 260, cap: '水素結合（点線）。H は F・O・N に結合するとほぼ裸の陽子になり、となりの分子の非共有電子対（ピンク）に引きつけられる。1分子がつくれる本数は「H の数」と「非共有電子対の数」の少ないほうで決まる。②は回転する立体図、④は氷を上から見た網目。',
    params: [{ k: 'm', l: '①HF ②H₂O ③酢酸 ④氷', min: 1, max: 4, step: 1, v: 2 }],
    draw(g) {
      const { W, H, p, c } = g, t = g.t, pulse = .55 + .45 * Math.sin(t * 3), cO = '#d23b3b', cF = ACOL.F;
      const at = (x, y, s, col, r = 12) => { g.circle(x, y, r, col, c.ink, 1); g.text(s, x, y + 4, { al: 'center', size: 11, b: 1, col: s === 'H' ? c.ink : '#fff' }); };
      const Hh = (x, y) => at(x, y, 'H', c.bg, 7.5);
      const hb = (x1, y1, x2, y2) => A(g, pulse, () => g.line(x1, y1, x2, y2, c.ng, 2, [3, 3]));
      if (p.m === 1) {
        g.text('HF：H が1個 → 1分子あたり水素結合は1本分（ジグザグの鎖）', W / 2, 18, { al: 'center', size: 11, b: 1 });
        const n = 5, dx = (W - 50) / (n - 1);
        for (let i = 0; i < n; i++) {
          const x = 25 + i * dx, y = 130 + (i % 2 ? -26 : 26) + Math.sin(t * 2 + i) * 2, nx = 25 + (i + 1) * dx, ny = 130 + ((i + 1) % 2 ? -26 : 26);
          if (i < n - 1) { const hx = x + (nx - x) * .36, hy = y + (ny - y) * .36; g.line(x, y, hx, hy, c.mut, 3); hb(hx, hy, nx, ny); Hh(hx, hy); }
          at(x, y, 'F', cF);
          for (let j = 0; j < 2; j++) A(g, .4, () => g.circle(x + (j ? 10 : -10), y + (i % 2 ? -14 : 14), 5, c.a4));
        }
        g.text('F の非共有電子対は3組あるが、受け取る H が足りない', W / 2, H - 30, { al: 'center', size: 11, col: c.mut });
        g.text('1本は強いが本数が少ない → 沸点 20℃', W / 2, H - 12, { al: 'center', size: 12, b: 1, col: c.ng });
      } else if (p.m === 2) {
        g.text('H₂O：H 2個＋非共有電子対2組 → 4本（正四面体）', W / 2, 18, { al: 'center', size: 11, b: 1 });
        const ay = t * .5, ax = .35, sc = 46, cx = W / 2, cy = 134, pr = v => { const q = P3(v[0], v[1], v[2], ay, ax); return [cx + q[0] * sc, cy - q[1] * sc, q[2]]; };
        const T = [0, 1, 2, 3].map(tet), items = [], C = pr([0, 0, 0]);
        T.forEach((v, i) => {
          const nb = pr(mul(v, 2)), donor = i < 2, hpos = pr(mul(v, donor ? .65 : 1.35));
          items.push({ z: (C[2] + nb[2]) / 2, f: () => { if (donor) { g.line(C[0], C[1], hpos[0], hpos[1], c.mut, 3); hb(hpos[0], hpos[1], nb[0], nb[1]); } else { hb(C[0], C[1], hpos[0], hpos[1]); g.line(hpos[0], hpos[1], nb[0], nb[1], c.mut, 3); } } });
          items.push({ z: hpos[2] + .01, f: () => Hh(hpos[0], hpos[1]) });
          items.push({ z: nb[2], f: () => at(nb[0], nb[1], 'O', cO, 10) });
        });
        items.push({ z: C[2], f: () => at(C[0], C[1], 'O', cO, 13) });
        items.sort((u, v) => u.z - v.z).forEach(it => it.f());
        g.text('1分子あたり 4本（2本は自分の H、2本は相手の H）', W / 2, H - 12, { al: 'center', size: 12, b: 1, col: c.ng });
      } else if (p.m === 3) {
        g.text('酢酸：2本の水素結合で二量体（8員環）', W / 2, 18, { al: 'center', size: 11, b: 1 });
        const cx = W / 2, cy = 128, s = 1 + .01 * Math.sin(t * 2), Hs = [];
        [[-1, 1], [1, -1]].forEach(([k, m]) => { const Ox = cx + k * 36, Oy = cy + m * 36, hx = cx + k * 12; g.line(Ox, Oy, hx, Oy, c.mut, 3); hb(hx, Oy, cx - k * 36, Oy); Hs.push([hx, Oy]); });
        [-1, 1].forEach(k => {
          const C = [cx + k * 62 * s, cy], Me = [cx + k * 108 * s, cy], Od = [cx + k * 36 * s, cy + k * 36], Oh = [cx + k * 36 * s, cy - k * 36];
          g.line(C[0], C[1], Me[0], Me[1], c.mut, 3);
          const dx = 3; g.line(C[0] - dx, C[1], Od[0] - dx, Od[1], c.mut, 2); g.line(C[0] + dx, C[1], Od[0] + dx, Od[1], c.mut, 2);
          g.line(C[0], C[1], Oh[0], Oh[1], c.mut, 3);
          at(Me[0], Me[1], 'CH₃', ACOL.C, 17); at(C[0], C[1], 'C', ACOL.C);
          at(Od[0], Od[1], 'O', cO); at(Oh[0], Oh[1], 'O', cO);
        });
        Hs.forEach(([x, y]) => Hh(x, y));
        g.text('ベンゼン中では二量体のまま → 見かけの分子量 120', W / 2, H - 30, { al: 'center', size: 11, b: 1, col: c.ng });
        g.text('水中では水と水素結合するので、ほどける', W / 2, H - 12, { al: 'center', size: 11, col: c.mut });
      } else {
        g.text('氷（上から見た図）：六角形の網目にすき間が多い', W / 2, 18, { al: 'center', size: 11, b: 1 });
        const a = 30, pts = [], cx = W / 2, cy = 124;
        for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) { const x = cx + i * a * Math.sqrt(3) / 2 * 1, y = cy + j * a * 1.5 + ((i + j) % 2 ? a * .25 : -a * .25); if (x > 12 && x < W - 12 && y > 34 && y < H - 40) pts.push([x + Math.sin(t * 3 + i * j) * .8, y + Math.cos(t * 3 + i) * .8]); }
        pts.forEach((q, i) => pts.forEach((r, j) => { if (j <= i) return; const d = Math.hypot(q[0] - r[0], q[1] - r[1]); if (d < a * 1.05) { const hx = q[0] + (r[0] - q[0]) * (((i + j) % 2) ? .3 : .7), hy = q[1] + (r[1] - q[1]) * (((i + j) % 2) ? .3 : .7); A(g, pulse, () => g.line(q[0], q[1], r[0], r[1], c.ng, 1.5, [3, 3])); g.circle(hx, hy, 3, c.bg, c.ink, 1); } }));
        pts.forEach(q => g.circle(q[0], q[1], 6.5, cO, c.ink, 1));
        g.text('密度 氷 0.917、水 1.000 g/cm³ → 氷は浮く', W / 2, H - 12, { al: 'center', size: 12, b: 1, col: c.ng });
      }
    }
  }, {
    h: 250, cap: '沸点を比べるセットを選ぶ。分散力（ファンデルワールス力）は分子が大きく、接触面が広いほど強い。極性分子ではそれに静電気的な引力が加わり、F・O・N–H をもつ分子では水素結合が加わる。縦の点線は 0℃。',
    params: [{ k: 's', l: '比べるセット（1〜8）', min: 1, max: 8, step: 1, v: 4 }],
    draw(g) {
      const { W, H, p, c } = g, [ti, L] = BPS[p.s - 1], x0 = 118, x1 = W - 44, Tmin = -200, Tmax = 110, X = v => x0 + (v - Tmin) / (Tmax - Tmin) * (x1 - x0), f = cl((g.t % 8) / 2.5, 0, 1);
      g.text(ti, 10, 18, { b: 1, size: 13 });
      g.line(X(0), 32, X(0), H - 22, c.mut, 1, [3, 3]); g.text('0℃', X(0), H - 8, { al: 'center', size: 11, col: c.mut });
      g.text('−200', x0, H - 8, { al: 'center', size: 11, col: c.mut }); g.text('100', X(100), H - 8, { al: 'center', size: 11, col: c.mut });
      const rh = Math.min(48, (H - 64) / L.length);
      L.forEach(([n, m, bp, why], i) => {
        const y = 38 + i * rh, v = Tmin + (bp - Tmin) * f, hb = /水素/.test(why), pol = /極性|\+極性|＋極性/.test(why) && !/無極性/.test(why);
        g.text(n, x0 - 6, y + 14, { al: 'right', size: 12, b: 1 });
        g.text(`M=${m} ${why}`, x0 - 6, y + 29, { al: 'right', size: 11, col: c.mut });
        g.rect(x0, y + 4, X(v) - x0, 16, hb ? c.ng : pol ? c.acc : c.a2);
        if (f >= 1) g.text(`${bp < 0 ? '−' + -bp : bp}℃`, X(bp) + 4, y + 17, { size: 12, b: 1 });
      });
      [[c.a2, '分散力', 184], [c.acc, '＋極性', 128], [c.ng, '＋水素結合', 72]].forEach(([col, t, d]) => { g.rect(W - d, H - 34, 8, 8, col); g.text(t, W - d + 11, H - 26, { size: 11 }); });
    }
  }],
  b: `
<h4>分子の形：電子対どうしの反発（VSEPR）</h4>
<div class="key">中心原子のまわりの<b>電子対のまとまり</b>（単結合・二重結合・三重結合はどれも1方向、非共有電子対も1方向）は、互いに反発してできるだけ離れます。4方向なら正四面体（109.5°）、3方向なら正三角形（120°）、2方向なら直線（180°）。そのうえで<b>原子の位置だけ</b>を見て形の名前をつけるので、非共有電子対の数で形が変わります。</div>
<ul><li>CH<sub>4</sub>：共有4 → 正四面体形。NH<sub>4</sub><sup>+</sup> も配位結合でできた N–H がほかの3本と区別できず、4組とも共有電子対 → 正四面体形</li>
<li>NH<sub>3</sub>：共有3＋非共有1 → 三角錐形（平面にならない）</li>
<li>H<sub>2</sub>O：共有2＋非共有2 → 折れ線形</li>
<li>BF<sub>3</sub>：B の価電子は3個で非共有電子対なし → 正三角形</li>
<li>CO<sub>2</sub>：C に二重結合が2方向 → 直線形。SO<sub>2</sub> は S に非共有電子対が1組残り3方向 → 折れ線形</li>
<li>HCN（H–C≡N）：C は2方向で非共有電子対なし → 直線形</li>
<li>C<sub>2</sub>H<sub>4</sub>：各 C が3方向 → 平面。二重結合をつくる p 軌道が平行に重なる必要があるので6原子すべてが同一平面（アセチレンは直線形）</li></ul>
<p>結合角が CH<sub>4</sub> 109.5° ＞ NH<sub>3</sub> 約107° ＞ H<sub>2</sub>O 約104.5° と小さくなるのは、非共有電子対が1つの原子核にしか引かれず中心原子の近くに広がっていて、共有電子対より反発が強いからです（非共有–非共有 ＞ 非共有–共有 ＞ 共有–共有）。非共有電子対が 0, 1, 2 組と増えるほど、共有電子対は押し縮められます。</p>
<p>単体でも同じです。黄リン P<sub>4</sub> は各 P が3本の結合と1組の非共有電子対をもつ正四面体形で、P–P–P が 60° と無理に曲がっているので反応性が高く、空気中で自然発火します（水中に保存）。赤リンは多数の P がつながった構造です。硫黄は各 S が2本の結合と2組の非共有電子対で折れ曲がるので、8個がつながった環は平らになれず<b>王冠形の S<sub>8</sub></b> になります。斜方硫黄も単斜硫黄も S<sub>8</sub> で、分子の並び方が違うだけ。ゴム状硫黄は環が開いてつながった長い鎖です。</p>
<sim0>
<h4>極性：結合の極性のベクトル和</h4>
<p>電気陰性度の差があると共有電子対が片寄り、結合に極性ができます。分子の極性は結合の極性を<b>向きも含めて足した</b>もので、形が対称なら打ち消し合います。</p>
<ul><li>CO<sub>2</sub>（直線）は無極性、SO<sub>2</sub>（折れ線）は極性</li>
<li>CCl<sub>4</sub>（正四面体）は無極性。1つを H に変えた CHCl<sub>3</sub> は打ち消し合わず極性</li>
<li>BF<sub>3</sub> は無極性、NH<sub>3</sub> は極性</li>
<li>1,2-ジクロロエチレン：トランス形は C–Cl の極性が反対向きで打ち消し合い無極性、シス形は極性。沸点はシス形（約60℃）＞トランス形（約48℃）</li></ul>
<div class="uni"><b>双極子モーメントと混成軌道</b> 極性の大きさは双極子モーメント $\\mu=q\\,d$（電荷×距離、単位 D）で測ります。H<sub>2</sub>O 1.85 D、NH<sub>3</sub> 1.47 D、CO<sub>2</sub> 0。原子の位置だけでなく非共有電子対も電子の片寄りとして寄与します。<br>
形は混成軌道でも説明できます。4方向は sp<sup>3</sup>、3方向は sp<sup>2</sup>、2方向は sp 混成。C<sub>2</sub>H<sub>4</sub> の C は sp<sup>2</sup> で、残った p 軌道どうしが横に重なって π 結合をつくり、ねじると重なりが失われるので回転できません。だからシス・トランス異性体が別の物質として存在します。</div>
<h4>分子間力：沸点の順を決めるもの</h4>
<p>分子間力（ファンデルワールス力と水素結合）は共有結合（数百 kJ/mol）よりずっと弱く、ファンデルワールス力は数 kJ/mol、水素結合は 10〜40 kJ/mol 程度です。沸騰では分子間力だけを切るので、沸点はその強さで決まります。</p>
<ul><li><b>分散力</b>：電子雲の瞬間的な片寄りどうしの引力で、すべての分子にはたらく。分子量が大きい（電子が多くゆがみやすい）ほど強い。CH<sub>4</sub> ＜ SiH<sub>4</sub> ＜ GeH<sub>4</sub> ＜ SnH<sub>4</sub> は、どれも無極性で水素結合もないので分子量の順。</li>
<li><b>接触面積</b>：同じ C<sub>5</sub>H<sub>12</sub> でも、細長いペンタン（約36℃）＞2-メチルブタン（28℃）＞球に近い 2,2-ジメチルプロパン（10℃）。</li>
<li><b>極性</b>：分子量がほぼ同じ F<sub>2</sub>（−188℃）と HCl（−85℃）では、極性分子の HCl に部分電荷どうしの引力が加わる。</li></ul>
<sim2>
<div class="uni"><b>引力の距離依存</b> 分散力（ロンドン力）のエネルギーは $-\\dfrac{\\alpha_1\\alpha_2}{r^6}$ に比例します（$\\alpha$ は分極率で、電子数が多く大きい分子ほど大きい）。$r^6$ で急に弱まるので、分子がぴったり接する面積が広いほど効きます。極性分子どうしの引力も熱運動で平均すると $-\\dfrac{\\mu_1^2\\mu_2^2}{r^6kT}$ の形です。水素結合はこれらと違い、H と相手の非共有電子対の間で電子が一部共有される性質（方向性：X–H…Y がほぼ一直線）をもつので、特に強くなります。</div>
<h4>水素結合：F・O・N の H だけが特別な理由</h4>
<p>H が電気陰性度の大きい F・O・N に結合すると、電子が強く引かれて H はほぼ裸の陽子になります。H は内側の電子をもたないので、となりの分子の F・O・N の非共有電子対にすぐ近くまで近づけ、強く引き合います。F・O・N は原子が小さく電荷が集中しているのも重要です（Cl は電気陰性度は大きいが原子が大きい）。そのため 16族・17族の水素化合物の沸点は H<sub>2</sub>O ≫ H<sub>2</sub>Te ＞ H<sub>2</sub>Se ＞ H<sub>2</sub>S、HF ＞ HI ＞ HBr ＞ HCl で、第2周期の化合物だけが分子量の順から外れます。</p>
<p>1本の水素結合は HF のほうが強いのに、沸点は H<sub>2</sub>O（100℃）が HF（20℃）より高い。H<sub>2</sub>O は H 2個と非共有電子対2組で1分子が最大4本（平均すると1分子あたり2本分）つくれますが、HF は H が1個しかなく鎖状に1本分しかつくれないからです。NH<sub>3</sub> は逆に非共有電子対が1組しかなく、N の電気陰性度も小さいので −33℃ にとどまります。</p>
<p>酢酸はカルボキシ基どうしが2本の水素結合で<b>二量体</b>をつくります。水素結合できないベンゼン中ではこれが保たれ、溶質粒子の数が半分になるので、凝固点降下から求めた分子量は 60×2＝約120 になります。</p>
<sim1>
<h4>氷が浮き、水は 4℃ で最も重い</h4>
<p>氷では各 H<sub>2</sub>O が4分子と正四面体の向きに水素結合し、六角形の網目をつくります。正四面体の角度で固定されるので<b>すき間の多い</b>構造になり、密度は 0.917 g/cm<sup>3</sup> です。融けると水素結合の一部が切れて網目が崩れ、すき間に分子が入り込むので密度が増えます（1.000 g/cm<sup>3</sup>）。</p>
<p>0〜4℃ の水にはまだ氷に似た網目の断片が残っており、温めるとそれが崩れて縮む効果が、分子の熱運動による膨張を上回ります。約 4℃ でこの2つがつり合って密度が最大になり、それより上では熱膨張が勝ちます。冬の湖が表面から凍り、底に 4℃ の水が残るのはこのためです。</p>
<h4>試験での使い方</h4>
<ul><li>形：中心原子のまわりの電子対の方向数 → 原子だけ見て名前をつける</li>
<li>結合角：非共有電子対が多いほど小さい（109.5° ＞ 107° ＞ 104.5°）</li>
<li>極性：結合の極性があっても形が対称なら無極性（CO<sub>2</sub>・CCl<sub>4</sub>・BF<sub>3</sub>・トランス形）</li>
<li>沸点：水素結合 ＞ 極性 ＞ 分散力。同じ種類なら分子量大、枝分かれ少ないほど高い</li>
<li>H<sub>2</sub>O・HF・NH<sub>3</sub> だけ同族の中で異常に高い沸点</li></ul>`
});
})();
