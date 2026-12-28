/* 化学：くわしい解説（分析ゲーム・思考問題）
   riron-unk（未知の水溶液）・muki-ion（未知イオン／混合溶液の分析）・muki-t（無機の思考問題）
   本文・見出し・説明文の «…» は化学式として変換する：数字→下付き、^2+ ^- →上付き */
(() => {
if (!window.PDEEP) return;
const fx = s => s.replace(/\^(\d*[+-])/g, '<sup>$1</sup>').replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>');
const X = s => String(s || '').replace(/«([^»]+)»/g, (m, x) => fx(x));
const A = (k, o) => { o.t = X(o.t); o.b = X(o.b); (o.sims || []).forEach(s => { if (s.cap) s.cap = X(s.cap); }); PDEEP.add(k, o); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pr = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const lerp = (a, b, f) => a + (b - a) * f;
const ease = f => { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); };

/* 試験管 */
function tubePath(k, x, y, w, h) { k.beginPath(); k.moveTo(x, y); k.lineTo(x, y + h - w / 2); k.arc(x + w / 2, y + h - w / 2, w / 2, Math.PI, 0, true); k.lineTo(x + w, y); }
function tube(g, x, y, w, h, o = {}) {
  const k = g.ctx; k.save(); tubePath(k, x, y, w, h); k.closePath(); k.clip();
  const lv = y + h * (1 - (o.lvl == null ? .72 : o.lvl));
  if (o.liq) { k.fillStyle = o.liq; k.fillRect(x, lv, w, h); }
  if (o.cloud) { k.fillStyle = o.cloud; k.fillRect(x, lv, w, h); }
  if (o.ppt && o.pa > 0) { k.fillStyle = o.ppt; const ph = h * .32 * o.pa; k.fillRect(x, y + h - ph, w, ph); if (o.pa < .98) for (let i = 0; i < 7; i++) { const yy = lv + ((g.t * 30 + i * 23) % Math.max(4, (y + h - ph) - lv)); k.fillRect(x + 3 + (w - 6) * pr(i + 3), yy, 2.5, 2.5); } }
  k.restore(); k.save(); tubePath(k, x, y, w, h); k.strokeStyle = g.c.ink; k.lineWidth = 1.5; k.stroke(); k.restore();
}
/* 線形で値を追いかける（沈殿量のアニメ） */
const chase = (g, key, target, rate) => { const s = g.state; if (s[key] == null) s[key] = 0; s[key] += clamp(target - s[key], -rate * g.dt, rate * g.dt); return s[key]; };

/* ================================================================
   1. 未知の水溶液（riron-unk）
   ================================================================ */
/* ゲームと同じ定数で pH を計算する（0.10 mol/L） */
const LAD = [['HCl', 1.0, '強酸：完全に電離', 'Cl⁻'], ['NaHSO₄', 1.57, 'HSO₄⁻ ⇄ H⁺ + SO₄²⁻（Ka≈10⁻²）', 'SO₄²⁻'], ['CH₃COOH', 2.79, '弱酸：一部だけ電離', 'CH₃COO⁻'], ['AlCl₃', 2.98, '[Al(H₂O)₆]³⁺ が H⁺ を出す', '[Al(OH)]²⁺'], ['CuSO₄', 4.5, '[Cu(H₂O)₄]²⁺ が H⁺ を出す', '[Cu(OH)]⁺'], ['NH₄Cl', 5.18, 'NH₄⁺ ⇄ NH₃ + H⁺', 'NH₃'], ['NaCl', 7.0, 'Na⁺ も Cl⁻ も水と反応しない', ''], ['NaHCO₃', 8.34, 'HCO₃⁻ + H₂O ⇄ H₂CO₃ + OH⁻（弱い）', 'H₂CO₃'], ['CH₃COONa', 8.78, 'CH₃COO⁻ + H₂O ⇄ CH₃COOH + OH⁻', 'CH₃COOH'], ['Na₂SO₃', 10.1, 'SO₃²⁻ + H₂O ⇄ HSO₃⁻ + OH⁻', 'HSO₃⁻'], ['NH₃', 11.18, 'NH₃ + H₂O ⇄ NH₄⁺ + OH⁻', 'NH₄⁺'], ['Na₂CO₃', 11.65, 'CO₃²⁻ + H₂O ⇄ HCO₃⁻ + OH⁻', 'HCO₃⁻'], ['NaOH', 13.0, '強塩基：完全に電離', 'Na⁺']];
const phCol = p => { const f = clamp(p / 14, 0, 1); const r = f < .5 ? 230 : Math.round(230 - (f - .5) * 2 * 170), gg = f < .5 ? Math.round(60 + f * 2 * 150) : Math.round(210 - (f - .5) * 2 * 120), b = f < .5 ? 60 : Math.round(60 + (f - .5) * 2 * 170); return `rgb(${r},${gg},${b})`; };
const SIM_LAD = {
  h: 250, cap: '物質を選ぶと、0.10 mol/L 水溶液の pH の位置と、液中で起こる反応が出る。<b>強酸・強塩基の相手</b>（«Na^+, K^+, Cl^-, NO3^-, SO4^2-»）は水と反応しないので、残りのイオンが弱酸・弱塩基の「相方」かどうかで pH が決まる。',
  params: [{ k: 'i', l: '物質', min: 1, max: 13, step: 1, v: 9 }],
  draw(g) {
    const { W, c, p } = g, [nm, ph, eq, pt] = LAD[p.i - 1], x0 = 16, x1 = W - 16, X = v => x0 + (x1 - x0) * v / 14;
    g.text(`${nm}　pH ${ph.toFixed(1)}`, 14, 22, { b: 1, size: 16 });
    /* 目盛り帯 */
    for (let i = 0; i < x1 - x0; i++) g.rect(x0 + i, 44, 1.2, 14, phCol(14 * i / (x1 - x0)));
    g.rect(x0, 44, x1 - x0, 14, null, c.line);
    [0, 7, 14].forEach(v => g.text(String(v), X(v), 72, { size: 11, al: 'center', col: c.mut }));
    g.text('酸性', X(2), 40, { size: 11, al: 'center', col: c.mut }); g.text('塩基性', X(12), 40, { size: 11, al: 'center', col: c.mut });
    LAD.forEach((q, j) => { const xx = X(q[1]); g.line(xx, 58, xx, 64, j === p.i - 1 ? c.ink : c.mut, j === p.i - 1 ? 2 : 1); });
    const xm = X(ph), bob = Math.sin(g.t * 4) * 2;
    g.poly([[xm, 42 + bob], [xm - 6, 32 + bob], [xm + 6, 32 + bob]], null, 0, c.acc);
    /* 液中のようす：水分子が割れて、相方イオンが H+ か OH- を拾う */
    const by = 86, bh = 110, bx = 16, bw = W - 32;
    g.rect(bx, by, bw, bh, c.dark ? 'rgba(111,195,255,.10)' : 'rgba(21,101,192,.06)', c.line);
    const kind = ph < 6.5 ? 'a' : ph > 7.5 ? 'b' : 'n';
    for (let i = 0; i < 6; i++) {
      const r = Math.floor(i / 2), cx = bx + bw * ((i % 2) + .5) / 2, cy = by + 26 + r * 32 + Math.sin(g.t * 1.6 + i) * 2, ph2 = (g.t * .4 + i / 6) % 1;
      if (kind === 'n' || (i + r) % 2) { g.text('H₂O', cx, cy, { size: 11, col: c.mut, al: 'center' }); continue; }
      const sp = 2 + ease(ph2 * 2.2) * 16;
      if (kind === 'a') { g.text('H⁺', cx + sp, cy, { size: 12, b: 1, col: c.ng }); g.text(pt, cx - sp, cy, { size: 11, col: c.a2, al: 'right' }); }
      else { g.text('OH⁻', cx + sp, cy, { size: 12, b: 1, col: c.a2 }); g.text(pt, cx - sp, cy, { size: 11, col: c.ng, al: 'right' }); }
    }
    g.text(eq, W / 2, by + bh + 22, { size: 12, b: 1, al: 'center' });
    g.text(kind === 'a' ? 'H⁺ が余る → 酸性' : kind === 'b' ? 'OH⁻ が余る → 塩基性' : 'H⁺ と OH⁻ が同数 → 中性', W / 2, by + bh + 42, { size: 12, al: 'center', col: kind === 'a' ? c.ng : kind === 'b' ? c.a2 : c.ok });
  }
};

/* 滴定曲線：電荷のつり合いを二分法で解く */
function solvePH(sa, sb, ws) {
  let lo = -1, hi = 15;
  for (let it = 0; it < 56; it++) {
    const pm = (lo + hi) / 2, h = 10 ** -pm; let q = h - 1e-14 / h + sb - sa;
    for (const [C, K, z0] of ws) { const d = [1]; for (let i = 0; i < K.length; i++) d.push(d[i] * K[i] / h); const s = d.reduce((a, b) => a + b, 0); let z = 0; d.forEach((v, i) => z += v / s * (z0 - i)); q += C * z; }
    if (q > 0) lo = pm; else hi = pm;
  }
  return (lo + hi) / 2;
}
const TIT = [
  { n: 'HCl（1価の強酸）', t: 'b', sa: .1, w: [], eqv: [10], note: '中和点の前後で pH が 3→11 と跳ぶ' },
  { n: 'CH₃COOH（弱酸）', t: 'b', w: [[.1, [2.7e-5], 0]], eqv: [10], note: '5 mL で pH = pKa、中和点は塩基性側' },
  { n: 'H₂SO₄（2価の強酸）', t: 'b', sa: .2, w: [], eqv: [20], note: '2価なので NaOH が 20 mL 要る' },
  { n: '(COOH)₂（2価の弱酸）', t: 'b', w: [[.1, [5.6e-2, 1.5e-4], 0]], eqv: [20], note: 'Ka₁ と Ka₂ が近く、跳びは 20 mL の1回' },
  { n: 'NH₃（弱塩基）', t: 'a', w: [[.1, [4.35e-10], 1]], eqv: [10], note: '中和点は酸性側 → メチルオレンジ' },
  { n: 'Na₂CO₃（2段階）', t: 'a', sb: .2, w: [[.1, [4.5e-7, 4.7e-11], 0]], eqv: [10, 20], note: '10 mL（フェノールフタレイン）と 20 mL（MO）' }];
const tph = (T, v) => { const f = 10 / (10 + v), add = .1 * v / (10 + v); return solvePH((T.sa || 0) * f + (T.t === 'a' ? add : 0), (T.sb || 0) * f + (T.t === 'b' ? add : 0), T.w.map(([C, K, z]) => [C * f, K, z])); };
const SIM_TIT = {
  h: 270, cap: '10 mL の試料（0.10 mol/L）に、酸なら 0.10 mol/L の NaOH 水溶液を、塩基なら 0.10 mol/L の塩酸を滴下する。曲線は電荷のつり合い $[\\mathrm{H^+}]+[\\text{陽イオン}]=[\\mathrm{OH^-}]+[\\text{陰イオン}]$ を数値的に解いて描いている。帯は指示薬の変色域（桃：フェノールフタレイン、橙：メチルオレンジ）。',
  params: [{ k: 'i', l: '試料', min: 1, max: 6, step: 1, v: 6 }],
  init(g) { const T = TIT[g.p.i - 1]; g.state.cv = []; for (let i = 0; i <= 150; i++) g.state.cv.push(tph(T, i * .2)); },
  draw(g) {
    const { W, c, p } = g, T = TIT[p.i - 1], cv = g.state.cv, tt = g.t % 9, v = clamp(tt / 6.5, 0, 1) * 30;
    g.text(T.n + '　←　' + (T.t === 'b' ? 'NaOH aq' : 'HCl aq'), 12, 18, { b: 1, size: 14 });
    const ox = 34, oy = 30, ow = W - 50, oh = 190, X = x => ox + ow * x / 30, Y = y => oy + oh - oh * y / 14;
    g.ctx.save(); g.ctx.globalAlpha = .22; g.rect(ox, Y(9.8), ow, Y(8.0) - Y(9.8), '#e0409a'); g.rect(ox, Y(4.4), ow, Y(3.1) - Y(4.4), '#f08a1c'); g.ctx.restore();
    g.line(ox, oy, ox, oy + oh, c.mut, 1); g.line(ox, oy + oh, ox + ow, oy + oh, c.mut, 1);
    [0, 7, 14].forEach(y => { g.text(String(y), ox - 6, Y(y) + 4, { size: 11, al: 'right', col: c.mut }); g.line(ox, Y(y), ox + ow, Y(y), c.line, .6, [2, 4]); });
    [0, 10, 20, 30].forEach(x => g.text(String(x), X(x), oy + oh + 14, { size: 11, al: 'center', col: c.mut }));
    g.text('pH', ox + 4, oy + 10, { size: 11, col: c.mut }); g.text('滴下量 mL', ox + ow, oy + oh + 28, { size: 11, al: 'right', col: c.mut });
    T.eqv.forEach(e => g.line(X(e), oy, X(e), oy + oh, c.a4, 1, [4, 3]));
    const n = Math.round(v / .2), pts = []; for (let i = 0; i <= n; i++) pts.push([X(i * .2), Y(cv[i])]);
    g.poly(pts, c.fc, 2.5);
    const cp = cv[n]; g.circle(X(n * .2), Y(cp), 5, c.acc);
    if (tt < 6.5) { const dy = (g.t * 3) % 1; g.circle(X(n * .2), oy + dy * (Y(cp) - oy - 8), 3, c.a2); }
    g.text(`${(n * .2).toFixed(1)} mL　pH ${cp.toFixed(2)}`, ox + ow - 4, oy + 14, { size: 12, b: 1, al: 'right' });
    g.text(T.note, 12, 262, { size: 12, col: c.mut });
  }
};

/* 候補の分かれ方と情報量 */
const SUB = { /* pH, 炎色, AgNO3, BaCl2, 塩酸, NaOH加熱, KMnO4, フェーリング, 滴定 */
  'NaCl': [7.0, '黄', '白↓', '', '', '', '', '', '終点なし'], 'KNO₃': [7.0, '赤紫', '', '', '', '', '', '', '終点なし'], 'Na₂SO₄': [7.0, '黄', '', '白↓', '', '', '', '', '終点なし'],
  'KI': [7.0, '赤紫', '黄↓', '', '', '', '褐色に', '', '終点なし'], 'CaCl₂': [7.0, '橙赤', '白↓', '', '', '白濁', '', '', '終点なし'], 'グルコース': [7.0, '', '', '', '', '', '', '赤↓', '終点なし'],
  'HCl': [1.0, '', '白↓', '', '', '', '', '', '10 mL 強'], 'HNO₃': [1.0, '', '', '', '', '', '', '', '10 mL 強'], 'H₂SO₄': [.7, '', '', '白↓', '', '', '', '', '20 mL'],
  'NaHSO₄': [1.6, '黄', '', '白↓', '', '', '', '', '10 mL 強'], '(COOH)₂': [1.3, '', '', '白↓', '', '', '脱色', '', '20 mL'], 'CH₃COOH': [2.8, '', '', '', '', '', '', '', '10 mL 弱'],
  'NH₃': [11.2, '', '', '', '', '刺激臭', '', '', '10 mL 弱'], 'Na₂CO₃': [11.7, '黄', '', '白↓', 'CO₂', '', '', '', '2段'], 'NaHCO₃': [8.3, '黄', '', '', 'CO₂', '', '', '', '10 mL 弱'],
  'CH₃COONa': [8.8, '黄', '', '', '', '', '', '', '不明瞭'], 'Na₂SO₃': [10.1, '黄', '', '白↓', 'SO₂', '', '脱色', '', '2段'], 'NaOH': [13.0, '黄', '', '', '', '', '', '', '10 mL 強'] };
const TN = ['pH', '炎色反応', 'AgNO₃', 'BaCl₂', '希塩酸', 'NaOH・加熱', 'KMnO₄', 'フェーリング液', '中和滴定'];
const SETS = [['NaCl', 'KNO₃', 'Na₂SO₄', 'KI', 'CaCl₂', 'グルコース'], ['HCl', 'HNO₃', 'H₂SO₄', 'NaHSO₄', '(COOH)₂', 'CH₃COOH'], ['NH₃', 'Na₂CO₃', 'NaHCO₃', 'CH₃COONa', 'Na₂SO₃', 'NaOH']];
const SIM_INFO = {
  h: 290, cap: '候補の組と測定を選ぶと、結果ごとに候補が箱に分かれる。<b>情報量</b> $H=-\\sum p_i\\log_2 p_i$（bit）が大きいほど、1回でたくさん絞れる。6つが1つに決まるには $\\log_2 6\\approx 2.58$ bit が必要。滴定は2回分なので bit を2で割って比べる。',
  params: [{ k: 's', l: '候補の組', min: 1, max: 3, step: 1, v: 1 }, { k: 'k', l: '測定', min: 1, max: 9, step: 1, v: 2 }],
  draw(g) {
    const { W, c, p } = g, set = SETS[p.s - 1], k = p.k - 1, N = set.length;
    const out = nm => { const v = SUB[nm][k]; return k === 0 ? 'pH ' + v.toFixed(1) : v || '変化なし'; };
    const grp = []; set.forEach(nm => { const o = out(nm); let G = grp.find(q => q.o === o); if (!G) grp.push(G = { o, m: [] }); G.m.push(nm); });
    const H = grp.reduce((a, G) => a + G.m.length / N * Math.log2(N / G.m.length), 0), E = grp.reduce((a, G) => a + G.m.length ** 2 / N, 0), cost = k === 8 ? 2 : 1;
    g.text(`${['中性の6つ', '強い酸性の6つ', '塩基性の6つ'][p.s - 1]}　測定：${TN[k]}`, 10, 18, { b: 1, size: 14 });
    g.text(`情報量 ${H.toFixed(2)} bit${cost > 1 ? `（1回分 ${(H / 2).toFixed(2)}）` : ''}　残る候補 平均 ${E.toFixed(1)} 個`, 10, 38, { size: 12, col: H > 1.9 ? c.ok : H < .7 ? c.ng : c.ink, b: 1 });
    const ng = grp.length, cols = Math.min(3, ng), rows = Math.ceil(ng / 3), top = 50, bh = rows === 1 ? 226 : 110, bw = (W - 16 - (cols - 1) * 6) / cols;
    const ph = g.t % 6, f = ease((ph - .8) / 1.1);
    const box = i => ({ x: 8 + (i % 3) * (bw + 6), y: top + Math.floor(i / 3) * (bh + 6) });
    g.ctx.save(); g.ctx.globalAlpha = .25 + .75 * f;
    grp.forEach((G, i) => { const b = box(i); g.rect(b.x, b.y, bw, bh, null, G.m.length === 1 ? c.ok : c.line); g.text(G.o, b.x + bw / 2, b.y + 15, { size: 11, b: 1, al: 'center', col: G.m.length === 1 ? c.ok : c.mut }); });
    g.ctx.restore();
    set.forEach((nm, j) => {
      const gi = grp.findIndex(G => G.m.includes(nm)), b = box(gi), r = grp[gi].m.indexOf(nm);
      const x0 = W / 2 - 60, y0 = top + 8 + j * 18, x1 = b.x + bw / 2 - 52, y1 = b.y + 24 + r * 17;
      const xx = lerp(x0, x1, f), yy = lerp(y0, y1, f), cw = Math.min(104, bw - 8);
      g.rect(xx + (104 - cw) / 2, yy, cw, 15, c.dark ? 'rgba(255,255,255,.10)' : 'rgba(29,82,150,.08)', c.fc);
      g.text(nm, xx + 52, yy + 12, { size: 11, al: 'center', b: 1 });
    });
  }
};

A('riron-unk', {
  t: '未知の水溶液：なぜその測定でその結果になり、どの測定から選ぶべきなのか',
  sims: [SIM_LAD, SIM_TIT, SIM_INFO],
  b: `
<p>このゲームの測定は、どれも「溶けているイオンが何と反応するか」を見ているだけです。陽イオンと陰イオンに分けて考えれば、28種類の結果を丸暗記する必要はありません。</p>
<h4>pH：残ったイオンが水から H⁺ を奪うか、渡すか</h4>
<sim0>
<p>«NaCl» の «Na^+» と «Cl^-» は、それぞれ強塩基 «NaOH» と強酸 «HCl» の「相方」です。強酸の陰イオンは «H^+» を受け取る力がほぼゼロ、強塩基の陽イオンは «OH^-» を受け取る力がほぼゼロなので、水と反応せず中性のままです。</p>
<p>ところが弱酸の陰イオン（«CH3COO^-, CO3^2-, SO3^2-»）は、«H^+» を受け取りたがる<b>弱い塩基</b>です。水から «H^+» を奪うので «OH^-» が余り、塩基性になります。逆に弱塩基の陽イオン «NH4^+» は «H^+» を渡す<b>弱い酸</b>です。これが<b>塩の加水分解</b>です。</p>
<div class="eq">«CH3COO^- + H2O ⇄ CH3COOH + OH^-»<br>«NH4^+ + H2O ⇄ NH3 + H3O^+»</div>
<p>«AlCl3»・«CuSO4»・«FeSO4» が酸性なのは、小さく電荷の大きい金属イオンに配位した水分子の O–H 結合が引っぱられて、«H^+» を放しやすくなるからです。電荷が大きい «Al^3+» ほど強く（pH 3.0）、«Cu^2+»（4.5）、«Fe^2+»（5.0）の順に弱くなります。</p>
<div class="key">「強い酸・塩基の相方は水と反応しない。弱い酸・塩基の相方は、相手の逆の性質をもつ」。<br>弱酸＋強塩基の塩 → 塩基性、強酸＋弱塩基の塩 → 酸性。«NaHCO3» は «H^+» を渡すことも受け取ることもでき、ほぼ中央の弱い塩基性（8.3）。</div>
<div class="uni"><b>加水分解定数</b>：«CH3COO^-» が塩基としてはたらく強さは $K_\\mathrm{b}=\\dfrac{K_\\mathrm{w}}{K_\\mathrm{a}}$ です。酢酸の $K_\\mathrm{a}=2.7\\times10^{-5}$ なら $K_\\mathrm{b}=3.7\\times10^{-10}$。0.10 mol/L では<br>$[\\mathrm{OH^-}]\\approx\\sqrt{K_\\mathrm{b}c}=6.1\\times10^{-6}$、pH ≈ 8.8。<br>酸が弱いほど（$K_\\mathrm{a}$ が小さいほど）相方の塩基は強くなります。«HCO3^-» の $K_{\\mathrm{a}}$ は 4.7×10⁻¹¹ ととても小さいので、«Na2CO3» は pH 11.7 にもなります。両性の «HCO3^-» は $\\mathrm{pH}\\approx\\tfrac12(\\mathrm{p}K_{\\mathrm{a1}}+\\mathrm{p}K_{\\mathrm{a2}})=\\tfrac12(6.35+10.33)$ です。</div>
<h4>炎色反応・沈殿・気体は「相手のイオン」で決まる</h4>
<ul><li><b>炎色</b>：炎の熱で励起された電子が元の軌道に戻るとき、元素ごとに決まったエネルギーの光を出します。«Na» 黄（589 nm）、«K» 赤紫、«Ca» 橙赤、«Ba» 黄緑、«Cu» 青緑。«NH4^+»・«Al^3+»・«H^+» には目立つ炎色がありません。</li>
<li><b>AgNO3</b>：«Ag^+» は大きく分極しやすいので、同じく分極しやすいハロゲン化物イオンと共有結合性の強い難溶塩をつくります。«AgCl» 白、«AgBr» 淡黄、«AgI» 黄。先に<b>硝酸で酸性</b>にするのは、«CO3^2-»・«SO3^2-»・«OH^-» を除いて «Ag2CO3» や «Ag2O» の沈殿と取り違えないためです（«NO3^-» の塩は沈殿しません）。</li>
<li><b>BaCl2</b>：«Ba^2+» は2価の陰イオン «SO4^2-, CO3^2-, SO3^2-, C2O4^2-» と、格子エネルギーの大きい難溶塩をつくります。1価の «HCO3^-» の塩は溶けるので、«NaHCO3» と «Na2CO3» はここで分かれます。</li>
<li><b>希塩酸</b>：弱酸の塩＋強酸 → 弱酸が遊離。遊離した弱酸が気体なら泡が出ます。«CO3^2-» → «CO2»（無臭）、«SO3^2-» → «SO2»（刺激臭）。«CH3COONa» は酢酸ができても気体は出ません。</li>
<li><b>NaOH で温める</b>：弱塩基の塩＋強塩基 → «NH3» が遊離し、温めると追い出されます。金属イオンは水酸化物になり、«Cu(OH)2» 青白、«Fe(OH)2» 緑白、«Al(OH)3» 白（<b>両性</b>なので過剰で «[Al(OH)4]^-» に溶ける）。«Ca(OH)2» はやや溶けるので、わずかに濁るだけです。</li>
<li><b>KMnO4・フェーリング液</b>：«MnO4^-» は相手から電子を5個奪って «Mn^2+»（ほぼ無色）になります。脱色させるのは還元剤 «Fe^2+, SO3^2-, C2O4^2-»（温めると速い）、«H2O2»（«O2» が出る）、«I^-»（«I2» で褐色）。フェーリング液はアルデヒド基をもつ還元糖だけが «Cu2O»（赤）に還元します。</li></ul>
<div class="eq">«MnO4^- + 8H^+ + 5e^- → Mn^2+ + 4H2O»</div>
<h4>滴定曲線の形から酸・塩基の種類がわかる</h4>
<sim1>
<p>強酸は中和点まで pH がほとんど動かず、中和点で一気に跳びます。弱酸は最初の pH が高く、途中に «CH3COOH» と «CH3COO^-» が共存する<b>緩衝域</b>があり、半分中和したところで $\\mathrm{pH}=\\mathrm{p}K_\\mathrm{a}$ になります。中和点では «CH3COO^-» が残るので塩基性です。</p>
<p>中和に要る体積は「何価か」を表します。«H2SO4»・«(COOH)2»・«Ba(OH)2» は 20 mL、«NaHSO4» は 10 mL。«Na2CO3» は «CO3^2- → HCO3^- → H2CO3» の2段階で、$K_\\mathrm{a}$ が10⁴倍ほど離れているので跳びが2回見えます。シュウ酸は $K_{\\mathrm{a1}}/K_{\\mathrm{a2}}$ が約370しかないので、1段目の跳びが埋もれます。</p>
<h4>どの測定から使うか：候補を均等に割る</h4>
<sim2>
<p>候補6つが全部 pH 7.0 なら、pH を測っても何もわかりません（0 bit）。逆に炎色反応なら「黄・赤紫・橙赤・なし」に分かれ、1回で約1.9 bit 得られます。測定前に「どの候補がどの結果になるか」を書き出し、<b>結果がばらける測定</b>から選ぶのが最短です。</p>
<div class="uni"><b>情報理論の見方</b>：$N$ 個の候補を1つに決めるのに必要な情報は $\\log_2 N$ bit。結果が $n_1, n_2,\\dots$ 個に分かれる測定の情報量は $H=\\sum\\dfrac{n_i}{N}\\log_2\\dfrac{N}{n_i}$ で、均等に分けるほど大きくなります。「はい／いいえ」で半分に割れる測定がちょうど 1 bit。20 の質問ゲームで、2²⁰ ≈ 100万通りから当てられるのと同じ理屈です。</div>
<h4>試験での使い方</h4>
<ul><li>塩の液性：もとの酸と塩基の強弱を書き出す。«NH4Cl» 酸性、«CH3COONa» 塩基性、«NaHSO4» は酸性塩で強い酸性、«NaHCO3» は弱い塩基性。</li>
<li>沈殿：«Ag^+» はハロゲン化物（«AgF» は除く）、«Ba^2+» は2価の陰イオン。気体：弱酸の塩＋強酸、弱塩基の塩＋強塩基。</li>
<li>滴定：中和体積で価数、最初の pH と中和点の pH で強弱、跳びの数で段階数を読む。</li></ul>`
});

/* ================================================================
   2. 未知イオン・混合溶液の分析（muki-ion）
   ================================================================ */
const K1 = 1e-7, K2 = 1.2e-14;
const logS2 = ph => { const h = 10 ** -ph; return Math.log10(.1 * K1 * K2 / (h * h + K1 * h + K1 * K2)); };
const SULF = [['CuS', -29.2, '#222'], ['PbS', -27.5, '#3a3a3a'], ['ZnS', -17.7, '#fafafa'], ['MnS', -12.6, '#f2c9c9']];
const SIM_S = {
  h: 304, cap: '«H2S» を飽和させた液（全硫化物 0.1 mol/L）で、pH を変えたときの $\\log[\\mathrm{S^{2-}}]$（曲線）。横線は金属イオン 0.01 mol/L のとき沈殿しはじめる高さ $\\log K_\\mathrm{sp}+2$。曲線が横線より上なら沈殿する。酸性側では傾き2で急に下がる。',
  params: [{ k: 'ph', l: 'pH', min: 0, max: 12, step: .1, v: .5 }],
  draw(g) {
    const { W, c, p } = g, ox = 38, oy = 16, ow = W - 96, oh = 168, X = x => ox + ow * x / 12, Y = y => oy + oh * (-y) / 32;
    g.line(ox, oy, ox, oy + oh, c.mut, 1); g.line(ox, oy + oh, ox + ow, oy + oh, c.mut, 1);
    [0, -10, -20, -30].forEach(y => g.text(String(y), ox - 5, Y(y) + 4, { size: 11, al: 'right', col: c.mut }));
    [0, 4, 8, 12].forEach(x => g.text(String(x), X(x), oy + oh + 13, { size: 11, al: 'center', col: c.mut }));
    g.text('pH', ox + ow + 16, oy + oh + 13, { size: 11, col: c.mut }); g.text('log[S²⁻]', ox + 4, oy + 10, { size: 11, col: c.mut });
    SULF.forEach(([n, ks, col], i) => { const y = Y(ks + 2); g.line(ox, y, ox + ow, y, i < 2 ? c.a4 : c.a3, 1.2, [5, 3]); g.text(n, ox + ow + 4, y + (i === 0 ? 8 : i === 1 ? -2 : 4), { size: 11, b: 1, col: i < 2 ? c.a4 : c.a3 }); });
    const pts = []; for (let x = 0; x <= 12.001; x += .1) pts.push([X(x), Y(logS2(x))]); g.poly(pts, c.fc, 2.5);
    const ls = logS2(p.ph); g.line(X(p.ph), oy, X(p.ph), oy + oh, c.mut, 1, [2, 3]); g.circle(X(p.ph), Y(ls), 4.5 + Math.sin(g.t * 5), c.acc);
    g.text(`pH ${p.ph.toFixed(1)}：[S²⁻] = 10^${ls.toFixed(1)}`, ox + 6, oy + oh - 8, { size: 12, b: 1 });
    /* 試験管 */
    const ty = 224; SULF.forEach(([n, ks, col], i) => {
      const x = 30 + i * (W - 60) / 4 + 8, on = ls > ks + 2, a = chase(g, 'a' + i, on ? 1 : 0, 1.2);
      tube(g, x, ty, 20, 58, { liq: c.dark ? 'rgba(150,200,230,.25)' : '#e3f1f7', ppt: col, pa: a });
      g.text(n.replace('S', '²⁺'), x + 10, ty - 6, { size: 11, al: 'center', col: c.mut });
      g.text(on ? n + '↓' : '溶けたまま', x + 10, ty + 76, { size: 11, al: 'center', b: on ? 1 : 0, col: on ? c.ink : c.mut });
    });
  }
};

const MIXES = [['ag', 'cu', 'fe', 'zn', 'na'], ['pb', 'fe', 'al', 'ba', 'k'], ['ag', 'cu', 'al', 'ca'], ['cu', 'zn', 'ba', 'na', 'k'], ['pb', 'cu', 'fe', 'zn', 'ca'], ['ag', 'al', 'zn', 'ba', 'na']];
const ION_N = { ag: 'Ag⁺', pb: 'Pb²⁺', cu: 'Cu²⁺', fe: 'Fe³⁺', al: 'Al³⁺', zn: 'Zn²⁺', ca: 'Ca²⁺', ba: 'Ba²⁺', na: 'Na⁺', k: 'K⁺' };
const STEPS = [
  { r: ['HCl', ''], pp: [['ag', 'AgCl', '#fff'], ['pb', 'PbCl₂', '#fff']], w: ['Cl⁻ と難溶塩をつくるのは', 'Ag⁺ と Pb²⁺ だけ'] },
  { r: ['H₂S', '酸性'], pp: [['cu', 'CuS', '#222']], w: ['酸性では [S²⁻] が極端に小さく、', 'Ksp の極小な CuS などだけ沈殿'] },
  { r: ['NH₃', '過剰'], pp: [['fe', 'Fe(OH)₃', '#a0471c'], ['al', 'Al(OH)₃', '#f6f6f6']], w: ['煮沸で H₂S を除き HNO₃ で Fe³⁺ に。', 'Fe・Al は水酸化物、Zn は錯イオン'] },
  { r: ['H₂S', '塩基性'], pp: [['zn', 'ZnS', '#fafafa']], w: ['塩基性で [S²⁻] が約10¹⁵倍に', '増え、ZnS も沈殿する'] },
  { r: ['(NH₄)₂', 'CO₃'], pp: [['ca', 'CaCO₃', '#fff'], ['ba', 'BaCO₃', '#fff']], w: ['2価の CO₃²⁻ と Ca²⁺・Ba²⁺ が', '難溶な炭酸塩をつくる'] },
  { r: ['炎色', '反応'], pp: [], w: ['Na⁺・K⁺ は何とも沈殿しない', 'ので、最後に炎色で確かめる'] }];
const SIM_FLOW = {
  h: 244, cap: '試料を選ぶと、系統分析の各段階で沈殿が生じ、ろ液が右へ送られる。ろ過で前の段階のイオンは除かれているので、各段階の沈殿は「その段階で初めて条件を満たしたイオン」だけ。',
  params: [{ k: 'm', l: '試料', min: 1, max: 6, step: 1, v: 1 }],
  draw(g) {
    const { W, c, p } = g, mx = MIXES[p.m - 1], has = id => mx.includes(id), cw = (W - 12) / 6, tt = g.t % 16, st = Math.floor(tt / 2.2), fr = (tt % 2.2) / 2.2;
    const liqOf = i => { /* i 段目の試験管に入っている液の色 */
      if (i === 0) return has('cu') && has('fe') ? '#b9cf8a' : has('cu') ? '#9cd0ee' : has('fe') ? '#ecd890' : '#e6f2f6';
      if (i === 1) return has('fe') ? '#e6f0d6' : has('cu') ? '#9cd0ee' : '#e6f2f6';
      return '#e6f2f6';
    };
    STEPS.forEach((S, i) => {
      const x = 6 + i * cw + cw / 2, act = i < st || (i === st), done = i < st, a = done ? 1 : i === st ? ease(fr * 1.4) : 0;
      g.text(S.r[0], x, 16, { size: 11, b: 1, al: 'center', col: act ? c.ink : c.mut }); g.text(S.r[1], x, 30, { size: 11, al: 'center', col: act ? c.ink : c.mut });
      if (i < 5) {
        const pp = S.pp.filter(q => has(q[0])), col = pp.length ? (pp.some(q => q[2] === '#222') ? '#222' : pp.some(q => q[2] === '#a0471c') ? '#a0471c' : '#f6f6f6') : null;
        const cloud = i === 1 && has('fe') && a > 0 ? 'rgba(250,245,200,.55)' : null;
        tube(g, x - 9, 40, 18, 76, { liq: act ? liqOf(i) : (c.dark ? 'rgba(255,255,255,.06)' : '#f4f8f9'), ppt: col, pa: a, cloud, lvl: act ? .7 : .7 });
        if (i === st && fr < .4) g.circle(x, 34 + fr * 30, 2.5, c.a2);
        pp.forEach((q, j) => g.text(q[1], x, 136 + j * 14, { size: 11, al: 'center', b: 1, col: a > .5 ? c.ink : c.line }));
        if (i === 1 && has('fe')) g.text('S の濁り', x, 136 + 14 * (pp.length), { size: 11, al: 'center', col: a > .5 ? c.mut : c.line });
        if (i < 5) g.arrow(x + 12, 86, x + cw - 12, 86, i < st ? c.fc : c.line, 1.5);
      } else {
        const na = has('na'), k = has('k'), on = act && a > 0, fl = na ? '#f5c400' : k ? '#b36bd6' : '#7fb2ff', hh = 40 + 6 * Math.sin(g.t * 9);
        g.rect(x - 7, 104, 14, 14, c.mut);
        if (on) g.poly([[x - 9, 104], [x, 104 - hh * a], [x + 9, 104]], null, 0, fl);
        g.text(na && k ? 'Na⁺ 黄' : na ? 'Na⁺ 黄' : k ? 'K⁺ 赤紫' : 'なし', x, 136, { size: 11, al: 'center', b: 1, col: on ? c.ink : c.line });
        if (na && k) g.text('K⁺ はCo', x, 150, { size: 11, al: 'center', col: on ? c.mut : c.line });
      }
    });
    g.text('煮沸', 6 + 2 * cw, 104, { size: 11, al: 'center', col: st >= 2 ? c.a4 : c.line });
    g.text('HNO₃', 6 + 2 * cw, 116, { size: 11, al: 'center', col: st >= 2 ? c.a4 : c.line });
    g.text('試料：' + mx.map(id => ION_N[id]).join(' '), 10, 186, { size: 13, b: 1 });
    const S = STEPS[Math.min(st, 5)];
    g.text(`${Math.min(st, 5) + 1}. ${S.w[0]}`, 10, 210, { size: 12 }); g.text('　' + S.w[1], 10, 228, { size: 12 });
  }
};

/* 水酸化物の溶解度と pH（両性・アンモニア錯体） */
const HYD = [
  { n: 'Fe³⁺', ks: -38, z: 3, hy: [-5, 1], am: null, p: '#a0471c', pn: 'Fe(OH)₃', liq: '#ecd27e' },
  { n: 'Al³⁺', ks: -33, z: 3, hy: [0, 1], am: null, p: '#f6f6f6', pn: 'Al(OH)₃', hn: '[Al(OH)₄]⁻' },
  { n: 'Zn²⁺', ks: -16.5, z: 2, hy: [0, 2], am: [9, 4], p: '#f6f6f6', pn: 'Zn(OH)₂', hn: '[Zn(OH)₄]²⁻', an: '[Zn(NH₃)₄]²⁺' },
  { n: 'Cu²⁺', ks: -19.7, z: 2, hy: [-3, 2], am: [13, 4], p: '#8ec5e6', pn: 'Cu(OH)₂', an: '[Cu(NH₃)₄]²⁺', liq: '#9cd0ee', aliq: '#2848c8' },
  { n: 'Ag⁺', ks: -7.7, z: 1, hy: null, am: [7.2, 2], p: '#6b4a2b', pn: 'Ag₂O', an: '[Ag(NH₃)₂]⁺' },
  { n: 'Mg²⁺', ks: -10.7, z: 2, hy: null, am: null, p: '#f6f6f6', pn: 'Mg(OH)₂' }];
const hydS = (M, ph, am) => { const lo = ph - 14, free = M.ks - M.z * lo; let fa = 10 ** free, ta = 0, th = 0;
  if (am && M.am) { const h = 10 ** -ph, nh3 = 5.6e-10 / (5.6e-10 + h); ta = 10 ** (free + M.am[0] + M.am[1] * Math.log10(nh3)); }
  if (M.hy) th = 10 ** (M.hy[0] + M.hy[1] * lo);
  const tot = fa + ta + th; return { l: Math.log10(tot), dom: ta >= fa && ta >= th ? 'a' : th >= fa ? 'h' : 'f' }; };
const SIM_HYD = {
  h: 270, cap: '水酸化物が溶けていられる最大濃度 $S$ の対数（曲線）。横線の 0.01 mol/L より下では沈殿する。$S=\\dfrac{K_\\mathrm{sp}}{[\\mathrm{OH^-}]^n}$ に、ヒドロキシド錯イオン（両性）とアンモニア錯イオンの分が加わる。「NH₃ 過剰」を1にすると、NH₃ を 1 mol/L 含む場合になる。',
  params: [{ k: 'm', l: '金属イオン', min: 1, max: 6, step: 1, v: 3 }, { k: 'ph', l: 'pH', min: 0, max: 14, step: .1, v: 11 }, { k: 'am', l: 'NH₃ 過剰', min: 0, max: 1, step: 1, v: 1 }],
  draw(g) {
    const { W, c, p } = g, M = HYD[p.m - 1], ox = 34, oy = 22, ow = W - 104, oh = 170, X = x => ox + ow * x / 14, Y = y => oy + oh * (1 - (clamp(y, -10, 1) + 10) / 11);
    g.ctx.save(); g.ctx.globalAlpha = .12; g.rect(ox, Y(-2), ow, Y(-10) - Y(-2), c.fc); g.ctx.restore();
    g.line(ox, oy, ox, oy + oh, c.mut, 1); g.line(ox, oy + oh, ox + ow, oy + oh, c.mut, 1);
    [0, -5, -10].forEach(y => g.text(String(y), ox - 5, Y(y) + 4, { size: 11, al: 'right', col: c.mut }));
    [0, 7, 14].forEach(x => g.text(String(x), X(x), oy + oh + 13, { size: 11, al: 'center', col: c.mut }));
    g.text('log S', ox + 4, oy - 8, { size: 11, col: c.mut }); g.text('pH', ox + ow, oy + oh + 26, { size: 11, al: 'right', col: c.mut });
    g.line(ox, Y(-2), ox + ow, Y(-2), c.ng, 1.2, [5, 3]); g.text('沈殿する', ox + 4, Y(-2) + 14, { size: 11, col: c.mut });
    [[11, 'NH₃水'], [13.5, 'NaOH']].forEach(([x, l]) => { g.line(X(x), oy + 4, X(x), oy + oh, c.line, 1, [2, 3]); g.text(l, X(x), oy + oh - 4 - (x > 12 ? 12 : 0), { size: 11, al: 'center', col: c.mut }); });
    const pts = []; for (let x = 0; x <= 14.001; x += .1) pts.push([X(x), Y(hydS(M, x, p.am).l)]); g.poly(pts, c.fc, 2.5);
    const r = hydS(M, p.ph, p.am); g.circle(X(p.ph), Y(r.l), 4.5 + Math.sin(g.t * 5), c.acc);
    /* 試験管 */
    const pptF = clamp(1 - 10 ** (r.l + 2), 0, 1), a = chase(g, 'a', pptF, 1), tx = W - 52;
    const liq = r.dom === 'a' && M.aliq ? M.aliq : r.dom === 'f' && M.liq && pptF < .9 ? M.liq : (c.dark ? 'rgba(150,200,230,.25)' : '#e6f2f6');
    tube(g, tx, 50, 24, 110, { liq, ppt: M.p, pa: a });
    g.text(M.n, tx + 12, 40, { size: 13, b: 1, al: 'center' });
    const sol = r.dom === 'a' ? M.an : r.dom === 'h' ? M.hn : M.n;
    g.text(`pH ${p.ph.toFixed(1)}　log S = ${clamp(r.l, -99, 9).toFixed(1)}`, 10, 232, { size: 12, b: 1 });
    g.text(pptF > .5 ? `${M.pn} が沈殿している` : `${sol} として溶けている`, 10, 254, { size: 12, col: pptF > .5 ? c.ink : c.ok, b: 1 });
  }
};

A('muki-ion', {
  t: '系統分析の順番と確認反応は、なぜそう決まっているのか',
  sims: [SIM_FLOW, SIM_S, SIM_HYD],
  b: `
<p>系統分析は「沈殿させる試薬を、溶けにくいものから順に1種類ずつ効かせていく」手順です。どの段階も、判断の基準はたった一つです。</p>
<div class="key">陽イオン M<sup>n+</sup> と陰イオン X<sup>−</sup> を混ぜたとき、イオン積 $Q=[\\mathrm{M}][\\mathrm{X}]$ が溶解度積 $K_\\mathrm{sp}$ を<b>超えたら沈殿</b>、超えなければ溶けたまま。<br>試薬の濃度や pH を変えて $[\\mathrm{X}]$ を調節すれば、$K_\\mathrm{sp}$ の小さいものから順に「ふるい分け」できます。</div>
<h4>全体の流れ</h4>
<sim0>
<div class="eq">«Ag^+ + Cl^- → AgCl»（白）　«Pb^2+ + 2Cl^- → PbCl2»（白）</div>
<p><b>① 希塩酸</b>：塩化物が沈殿するのは «Ag^+»（$K_\\mathrm{sp}\\approx1.8\\times10^{-10}$）と «Pb^2+» だけです。«PbCl2» は $K_\\mathrm{sp}\\approx1.7\\times10^{-5}$ と比較的溶けやすく、<b>熱湯に溶ける</b>ので «AgCl» と分けられます。溶けた «Pb^2+» は «K2CrO4» で黄色の «PbCrO4» になります。«AgCl» はアンモニア水に «[Ag(NH3)2]^+» となって溶けます。</p>
<h4>H₂S は、pH しだいで「別の試薬」になる</h4>
<sim1>
<p>«H2S» は2段階で電離する弱酸です。2つの式をかけ合わせると、«S^2-» の濃度が «H^+» の濃度の<b>2乗に反比例</b>することがわかります。</p>
<div class="uni"><b>pH による «S^2-» の制御</b>：<br>$K_1K_2=\\dfrac{[\\mathrm{H^+}]^2[\\mathrm{S^{2-}}]}{[\\mathrm{H_2S}]}\\approx1.2\\times10^{-21}$<br>$[\\mathrm{S^{2-}}]=\\dfrac{K_1K_2[\\mathrm{H_2S}]}{[\\mathrm{H^+}]^2}$<br>飽和 «H2S» 0.1 mol/L、pH 0.5（$[\\mathrm{H^+}]=0.32$）なら $[\\mathrm{S^{2-}}]\\approx1.2\\times10^{-21}$ mol/L。金属イオン 0.01 mol/L では $Q\\approx1.2\\times10^{-23}$ です。<br>・«CuS»（$K_\\mathrm{sp}\\approx6\\times10^{-30}$）：$Q\\gt K_\\mathrm{sp}$ → 沈殿<br>・«ZnS»（$K_\\mathrm{sp}\\approx2\\times10^{-18}$）：$Q\\lt K_\\mathrm{sp}$ → 溶けたまま<br>pH 9 にすると «HS^-» が主になり $[\\mathrm{S^{2-}}]\\approx10^{-6}$。酸性より約10¹⁵倍も増えるので、«ZnS・FeS・NiS・MnS» も沈殿します。</div>
<p>だから «H2S» は、酸性では「«CuS・PbS・Ag2S» のように極端に溶けにくい硫化物だけ」をつかまえる試薬、塩基性では「それ以外の遷移金属の硫化物も」つかまえる試薬になります。«Fe^3+» は酸性の «H2S» を酸化して «S»（白い濁り）を生じ、自分は «Fe^2+» に還元されます。</p>
<div class="eq">«2Fe^3+ + H2S → 2Fe^2+ + S + 2H^+»</div>
<h4>煮沸と硝酸を入れる理由</h4>
<p><b>煮沸</b>：気体の溶解度は高温で小さいので、加熱すると «H2S» が追い出されます。残したままアンモニア水を加えると、液が塩基性になった瞬間 $[\\mathrm{S^{2-}}]$ が急増し、本来は錯イオンでろ液に残す «Zn^2+» まで «ZnS» として一緒に沈殿してしまいます。</p>
<p><b>希硝酸</b>：«Fe^2+» を «Fe^3+» に戻します。«Fe(OH)3» は $K_\\mathrm{sp}\\approx10^{-38}$ と、«Fe(OH)2»（約10⁻¹⁶）よりけた違いに溶けにくく、pH 3 程度でもう沈殿します。弱塩基のアンモニア水でも、取り残しなく確実に分けられます。</p>
<div class="eq">«3Fe^2+ + NO3^- + 4H^+ → 3Fe^3+ + NO + 2H2O»</div>
<h4>過剰の NH₃ と過剰の NaOH で溶けるもの</h4>
<sim2>
<p>水酸化物の沈殿が溶けるのは、溶けた金属イオンが<b>別の相手と錯イオンをつくって液中から消える</b>からです。消えた分を補おうと沈殿が溶け続けます（ルシャトリエの原理）。</p>
<ul><li><b>アンモニア錯イオン</b>：«Cu^2+»（深青 «[Cu(NH3)4]^2+»）、«Zn^2+»（«[Zn(NH3)4]^2+»）、«Ag^+»（«[Ag(NH3)2]^+»）、«Ni^2+»（青紫 «[Ni(NH3)6]^2+»）。«Fe^3+・Al^3+» は、小さく電荷の大きい硬いイオンで O の配位子（«OH^-»）を強く好み、«NH3» の錯イオンをつくりません。だから沈殿のまま残ります。</li>
<li><b>ヒドロキシド錯イオン（両性）</b>：«Al・Zn・Sn・Pb» の水酸化物は、«OH^-» が多いと «[Al(OH)4]^-»、«[Zn(OH)4]^2-» などになって溶けます。アンモニア水の pH（約11）では «OH^-» が足りないので «Al(OH)3» は溶けません。</li></ul>
<div class="eq">«Cu(OH)2 + 4NH3 → [Cu(NH3)4]^2+ + 2OH^-»<br>«Al(OH)3 + OH^- → [Al(OH)4]^-»</div>
<div class="uni"><b>錯生成定数で計算する</b>：«Cu^2+ + 4NH3 ⇄ [Cu(NH3)4]^2+» の生成定数は $\\beta_4\\approx10^{13}$。上の溶解反応の平衡定数は $K=K_\\mathrm{sp}\\beta_4\\approx2\\times10^{-20}\\times10^{13}=2\\times10^{-7}$。$[\\mathrm{NH_3}]=1$、$[\\mathrm{OH^-}]=10^{-3}$ なら<br>$[\\mathrm{Cu(NH_3)_4^{2+}}]=\\dfrac{K[\\mathrm{NH_3}]^4}{[\\mathrm{OH^-}]^2}=0.2$ mol/L<br>と、沈殿はほぼ溶けます。«Fe^3+» には $\\beta$ に当たる項がないので、$S=K_\\mathrm{sp}/[\\mathrm{OH^-}]^3\\approx10^{-29}$ mol/L のままです。</div>
<p>このあと塩基性で «H2S» を通すと «ZnS»（白）、«(NH4)2CO3» で «CaCO3・BaCO3»（白）が沈殿し、最後に残る «Na^+・K^+» は炎色反応で確かめます（«Na» の黄が強いときは、黄色を吸収するコバルトガラス越しに «K» の赤紫を見ます）。</p>
<h4>確認反応が効くわけ</h4>
<ul><li><b>KSCN</b>：«Fe^3+» と «[Fe(SCN)]^2+» などの錯イオンをつくり血赤色。«Fe^2+» では起こりません。</li>
<li><b>«K4[Fe(CN)6]»＋«Fe^3+»、«K3[Fe(CN)6]»＋«Fe^2+»</b>：どちらも Fe(II) と Fe(III) が CN で橋かけされた同じ構造の濃青色沈殿になります。2つの酸化数の Fe の間を電子が行き来するときに赤い光を吸収するので、深い青に見えます。«Cu^2+» と «K4[Fe(CN)6]» では赤褐色の «Cu2[Fe(CN)6]»。</li>
<li><b>«K2CrO4»・希硫酸</b>：«PbCrO4・BaCrO4»（黄）、«Ag2CrO4»（暗赤）。«BaSO4・PbSO4・CaSO4・SrSO4»（白）。</li>
<li><b>液の色</b>：«Cu^2+» 青、«Fe^2+» 淡緑、«Fe^3+» 黄褐、«Ni^2+» 緑、«Mn^2+» 淡桃。不対 d 電子をもつイオンだけが色をもちます。</li></ul>
<h4>試験での使い方</h4>
<ul><li>順番は「HCl → H₂S（酸性）→ 煮沸・HNO₃ → NH₃ 過剰 → H₂S（塩基性）→ (NH₄)₂CO₃ → 炎色」。理由は「沈殿の $K_\\mathrm{sp}$ が小さい順に、陰イオン濃度を少しずつ上げる」。</li>
<li>H₂S の論述：$[\\mathrm{S^{2-}}]\\propto1/[\\mathrm{H^+}]^2$ を書き、酸性では $K_\\mathrm{sp}$ の小さい «CuS» だけが $Q\\gt K_\\mathrm{sp}$ になると述べる。</li>
<li>未知イオン1種なら、まず「NaOH 過剰」「NH₃ 過剰」で両性・錯イオンの有無を見て、沈殿しないなら炎色反応へ。</li></ul>`
});

/* ================================================================
   3. 無機の思考問題（muki-t）
   ================================================================ */
const SIM_GAS = {
  h: 250, cap: '«H2»（青）・«CO»（灰）・«N2»（緑）の混合気体を加熱した «CuO» に通す。«H2» は «H2O»（水色）、«CO» は «CO2»（橙）になる。塩化カルシウムは水だけ、ソーダ石灰は水と «CO2» の両方を吸収する。「順番」を1にすると管を逆にする。',
  params: [{ k: 'h', l: 'H₂（mmol）', min: 0, max: 300, step: 10, v: 100 }, { k: 'co', l: 'CO（mmol）', min: 0, max: 300, step: 10, v: 200 }, { k: 'sw', l: '順番', min: 0, max: 1, step: 1, v: 0 }],
  draw(g) {
    const { W, c, p } = g, y = 70, cuo = [48, 118], tA = [146, 196], tB = [222, 272], sw = p.sw === 1;
    const nmA = sw ? 'ソーダ石灰' : 'CaCl₂', nmB = sw ? 'CaCl₂' : 'ソーダ石灰';
    g.line(6, y, W - 8, y, c.line, 6); g.text('N₂ →', W - 8, y - 12, { size: 11, al: 'right', col: c.mut });
    g.rect(cuo[0], y - 16, cuo[1] - cuo[0], 32, c.dark ? '#3a3a3a' : '#555', c.ink);
    for (let i = 0; i < 4; i++) { const fx0 = cuo[0] + 10 + i * 17, hh = 10 + 4 * Math.sin(g.t * 8 + i); g.poly([[fx0 - 5, y + 30], [fx0, y + 30 - hh], [fx0 + 5, y + 30]], null, 0, '#f08a1c'); }
    [[tA, sw ? '#e8e2d2' : '#f4f4f4'], [tB, sw ? '#f4f4f4' : '#e8e2d2']].forEach(([t, col]) => g.rect(t[0], y - 14, t[1] - t[0], 28, col, c.ink));
    g.text('CuO（加熱）', (cuo[0] + cuo[1]) / 2, y + 48, { size: 11, al: 'center', col: c.mut });
    g.text(nmA, (tA[0] + tA[1]) / 2, y - 22, { size: 11, al: 'center', col: c.mut }); g.text(nmB, (tB[0] + tB[1]) / 2, y - 22, { size: 11, al: 'center', col: c.mut });
    const tot = p.h + p.co + 100, nP = 26;
    for (let i = 0; i < nP; i++) {
      const r = pr(i * 3 + 1) * tot, sp = r < p.h ? 'h' : r < p.h + p.co ? 'co' : 'n', x = 8 + ((g.t * 46 + i * (W / nP)) % (W - 16)), yy = y + Math.sin(i * 2.1 + g.t * 3) * 2;
      let s = sp; if (x > cuo[1] - 4) s = sp === 'h' ? 'w' : sp === 'co' ? 'c' : 'n';
      const absA = s === 'w' || (sw && s === 'c'), absB = s === 'c';
      if (x > (tA[0] + tA[1]) / 2 && absA) continue; if (x > (tB[0] + tB[1]) / 2 && absB) continue;
      g.circle(x, yy, 3.4, { h: '#3d7be0', co: '#8a8a8a', n: '#3aa64a', w: '#7fd0f0', c: '#f08a1c' }[s]);
    }
    const f = ease(g.t / 3), mW = p.h * 18 / 1000, mC = p.co * 44 / 1000, mA = (sw ? mW + mC : mW) * f, mB = (sw ? 0 : mC) * f;
    g.text(`+${mA.toFixed(2)} g`, (tA[0] + tA[1]) / 2, y + 30, { size: 11, b: 1, al: 'center' }); g.text(`+${mB.toFixed(2)} g`, (tB[0] + tB[1]) / 2, y + 30, { size: 11, b: 1, al: 'center' });
    g.text('«H₂ + CuO → Cu + H₂O»　«CO + CuO → Cu + CO₂»'.replace(/[«»]/g, ''), 10, 148, { size: 12 });
    if (!sw) {
      g.text(`H₂O ${(mW / 18).toFixed(3)} mol → もとの H₂ も同じ mol`, 10, 172, { size: 12 });
      g.text(`CO₂ ${(mC / 44).toFixed(3)} mol → もとの CO も同じ mol`, 10, 192, { size: 12 });
      g.text(p.h && p.co ? `H₂ : CO = 1 : ${(p.co / p.h).toFixed(2)}` : '片方が 0 mol', 10, 216, { size: 13, b: 1, col: c.ok });
    } else {
      g.text('ソーダ石灰が H₂O と CO₂ を両方吸収し、', 10, 172, { size: 12, col: c.ng }); g.text('CaCl₂ 管は増えない。2つの量を分けられない。', 10, 192, { size: 12, col: c.ng });
      g.text(`わかるのは合計 ${(mW + mC).toFixed(2)} g だけ`, 10, 216, { size: 13, b: 1, col: c.ng });
    }
  }
};

const TGS = [[100, 8, 36], [150, 8, 36], [250, 10, 18], [760, 22, 80]];
const tgM = T => 250 - TGS.reduce((a, [t0, w, d]) => a + d / (1 + Math.exp(-(T - t0) / w)), 0);
const SIM_TG = {
  h: 268, cap: '«CuSO4·5H2O»（式量250）を加熱したときの質量の変化。平らな部分ごとに「減った質量 ÷ 18 ÷ 結晶の物質量」で、1つの式単位から抜けた水の数がわかる。最後の減少 80 は «SO3» に当たる。',
  params: [{ k: 'm', l: 'はじめの質量 g', min: 1, max: 5, step: .05, v: 2.5 }],
  draw(g) {
    const { W, c, p } = g, n = p.m / 250, tt = g.t % 11, T = 25 + clamp(tt / 9, 0, 1) * 875, ox = 40, oy = 20, ow = W - 56, oh = 160, X = t => ox + ow * t / 900, Y = m => oy + oh - oh * m / (p.m * 1.08);
    g.line(ox, oy, ox, oy + oh, c.mut, 1); g.line(ox, oy + oh, ox + ow, oy + oh, c.mut, 1);
    [0, 300, 600, 900].forEach(t => g.text(String(t), X(t), oy + oh + 13, { size: 11, al: 'center', col: c.mut }));
    g.text('温度 ℃', ox + ow, oy + oh + 26, { size: 11, al: 'right', col: c.mut }); g.text('質量 g', ox + 4, oy + 8, { size: 11, col: c.mut });
    [250, 214, 178, 160, 80].forEach(v => { g.line(ox, Y(v * n), ox + ow, Y(v * n), c.line, .6, [2, 4]); g.text((v * n).toFixed(2), ox - 4, Y(v * n) + 4, { size: 11, al: 'right', col: c.mut }); });
    const pts = []; for (let t = 25; t <= T; t += 5) pts.push([X(t), Y(tgM(t) * n)]); g.poly(pts, c.fc, 2.5);
    const m = tgM(T) * n; g.circle(X(T), Y(m), 5, c.acc);
    const st = m / n > 232 ? [5, '#3d7fd6', 'CuSO₄·5H₂O'] : m / n > 196 ? [3, '#7fb2e6', 'CuSO₄·3H₂O'] : m / n > 169 ? [1, '#b9d6f0', 'CuSO₄·H₂O'] : m / n > 120 ? [0, '#f4f4f4', 'CuSO₄（無水物）'] : [-1, '#222', 'CuO'];
    g.rect(W - 40, oy + 22, 22, 22, st[1], c.ink);
    g.text(`${Math.round(T)} ℃　${m.toFixed(2)} g　→ ${st[2]}`, 10, 222, { size: 12, b: 1 });
    const loss = p.m - m;
    g.text(st[0] >= 0 ? `減少 ${loss.toFixed(2)} g ÷ 18 ÷ ${n.toFixed(4)} mol = 水 ${(loss / 18 / n).toFixed(1)} 個分` : `${m.toFixed(2)} g ÷ 80 = ${(m / 80).toFixed(4)} mol（Cu は保存）`, 10, 244, { size: 12, col: c.mut });
  }
};

const SIM_CAL = {
  h: 244, cap: '石灰石に酸を加えたときの «CO2» の発生。希硫酸では水に溶けにくい «CaSO4»（白い膜）が表面を覆い、酸が石灰石に届かなくなって反応が止まる。グラフは2つの酸の発生量の比較（太線が選んだ方）。',
  params: [{ k: 'a', l: '酸（1 塩酸 2 硫酸）', min: 1, max: 2, step: 1, v: 2 }],
  draw(g) {
    const { W, c, p } = g, tt = g.t % 9, hs = p.a === 2, crust = hs ? 1 - Math.exp(-tt / 1.4) : 0, rate = hs ? Math.exp(-tt / 1.2) : 1;
    const bx = 12, by = 30, bw = 120, bh = 160;
    g.rect(bx, by + 30, bw, bh - 30, c.dark ? 'rgba(111,195,255,.15)' : 'rgba(21,101,192,.08)'); g.line(bx, by, bx, by + bh, c.ink, 2); g.line(bx + bw, by, bx + bw, by + bh, c.ink, 2); g.line(bx, by + bh, bx + bw, by + bh, c.ink, 2);
    const cx = bx + bw / 2, cy = by + bh - 28, R = 24;
    const pts = []; for (let i = 0; i < 18; i++) { const a = Math.PI * 2 * i / 18, rr = R * (.85 + .25 * pr(i + 4)); pts.push([cx + rr * Math.cos(a), cy + rr * .75 * Math.sin(a)]); }
    g.poly(pts, c.ink, 1.5, '#d8d2c0');
    if (crust > .02) { g.ctx.save(); g.ctx.globalAlpha = crust; g.poly(pts, '#ffffff', 3 + 5 * crust, null); g.ctx.restore(); }
    const nb = Math.round(14 * rate);
    for (let i = 0; i < nb; i++) { const ph = (g.t * (1.2 + pr(i) * .6) + pr(i + 9)) % 1, a = Math.PI * (1.1 + .8 * pr(i + 2)); g.circle(cx + R * Math.cos(a) * (1 + ph * .4), cy + R * .75 * Math.sin(a) - ph * 96, 2.4 + ph * 1.5, null, c.a2, 1.2); }
    g.text(hs ? '希硫酸' : '希塩酸', cx, by + 20, { size: 13, b: 1, al: 'center' });
    g.text(hs ? (crust > .6 ? 'CaSO₄ の膜で停止' : 'CaSO₄ が表面に…') : 'CaCl₂ は溶ける', cx, by + bh + 20, { size: 12, al: 'center', col: hs ? c.ng : c.ok, b: 1 });
    const ox = 158, oy = 26, ow = W - ox - 12, oh = 150, X = t => ox + ow * t / 9, Y = v => oy + oh - oh * v;
    g.line(ox, oy, ox, oy + oh, c.mut, 1); g.line(ox, oy + oh, ox + ow, oy + oh, c.mut, 1);
    g.text('CO₂ の体積', ox + 4, oy - 6, { size: 11, col: c.mut }); g.text('時間', ox + ow, oy + oh + 14, { size: 11, al: 'right', col: c.mut });
    const VH = t => 1 - Math.exp(-t / 2.6), VS = t => .2 * (1 - Math.exp(-t / 1.2));
    [[VH, '塩酸', !hs], [VS, '硫酸', hs]].forEach(([fn, l, sel]) => { const q = []; for (let t = 0; t <= tt; t += .1) q.push([X(t), Y(fn(t))]); g.poly(q, sel ? c.fc : c.line, sel ? 3 : 1.5); g.text(l, X(Math.min(tt, 9)) - 2, Y(fn(tt)) - 6, { size: 11, al: 'right', col: sel ? c.fc : c.mut, b: sel ? 1 : 0 }); });
    g.text(hs ? 'CaCO₃ + H₂SO₄ → CaSO₄↓ + H₂O + CO₂' : 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂', 10, 236, { size: 12 });
  }
};

A('muki-t', {
  t: '実験データからの推理と論述は、どんな考え方で解けばよいのか',
  sims: [SIM_GAS, SIM_TG, SIM_CAL],
  b: `
<p>無機の思考問題は、見た目はばらばらでも、使う考え方はほぼ次の4つの型です。①観察を組み合わせて正体を決める、②原子や電子の数の保存で量を出す、③平衡の移動で「溶ける・現れる」を説明する、④操作の理由を「目的・じゃまもの・逆にしたら」で書く。</p>
<h4>型1：性質の表をつくり、消去法で決める</h4>
<p>「4つの白い粉末」では、«NaCl・Na2CO3・NaHCO3・CaCO3» について「水に溶けるか」「塩酸で泡が出るか」「加熱で分解するか」の表をつくります。水に溶けないのは «CaCO3»（C）、塩酸で泡が出ないのは炭酸イオンをもたない «NaCl»（D）、加熱で «CO2» を出して «Na2CO3» になるのは «NaHCO3»（A）と、一つの観察で一つずつ決まります。</p>
<div class="eq">«2NaHCO3 → Na2CO3 + H2O + CO2»</div>
<p>「正体不明の金属」も同じです。希塩酸に溶けない «Cu・Ag»、濃硝酸で<b>不動態</b>になる «Al・Fe»、NaOH に溶ける両性金属 «Al・Zn»。この3つの性質が重なる位置で、B = «Al»、C = «Fe»、D = «Zn» と決まります。「消える沈殿」も、«NH3» 過剰で溶ける（錯イオン）«AgCl・Zn(OH)2»、NaOH 過剰で溶ける（両性）«Al(OH)3・Zn(OH)2» の表で、両方に溶けるのが «Zn(OH)2» です。</p>
<div class="key">観察1つ ⇔ 性質1つ。性質ごとに「当てはまるもの」の集合を書き、集合の重なりで正体を決める。<br>決め手は「〜だけ」「〜も〜も」という言い回しの中にあります。</div>
<h4>型2：保存される量を追いかける</h4>
<sim0>
<p>「混合気体」では、«H2» の H 原子はすべて «H2O» に、«CO» の C 原子はすべて «CO2» に移ります。だから吸収管の質量増加を分子量で割れば、もとの物質量がそのまま出ます（«H2O» 1.8 g = 0.10 mol、«CO2» 8.8 g = 0.20 mol で 1：2）。管の順番が逆だと、ソーダ石灰（«NaOH» と «CaO»）が塩基として «CO2» も水も吸ってしまい、分けて量れません。</p>
<sim1>
<p>「青い結晶」では、Cu と «SO4» は加熱しても逃げず、水だけが抜けます。結晶 2.50 g は 0.0100 mol なので、1.78 g までの減少 0.72 g は水 0.0400 mol、つまり1つから4分子が抜けて «CuSO4·H2O» です。他の問題も同じ考え方で解けます。</p>
<ul><li><b>«NaHCO3» 8.4 g の加熱</b>：0.10 mol から «H2O» と «CO2» が 0.050 mol ずつ逃げ、62×0.050 = 3.1 g 減ります。</li>
<li><b>Al と Cu の粉末</b>：«2Al + 6HCl → 2AlCl3 + 3H2»。«H2» 0.300 mol → «Al» 0.200 mol = 5.4 g。</li>
<li><b>電解精錬</b>：電子の物質量を基準にします。陰極の «Cu» 1.00 mol ⇒ 電子 2.00 mol。陽極では «Cu» と «Ni» が合わせて 1.00 mol 溶け、溶液中の «Cu^2+» が減った 0.0200 mol 分が «Ni» です。</li>
<li><b>オストワルト法</b>：中間体を消去して «NH3 + 2O2 → HNO3 + H2O» にまとめれば、N 原子1個が «HNO3» 1個になることがすぐわかります。</li>
<li><b>鉄の滴定</b>：«MnO4^-» 1個が電子5個を受け取り、«Fe^2+» 1個が1個渡すので、物質量比は 1：5。</li></ul>
<div class="uni"><b>保存則は「何が逃げないか」から選ぶ</b>：反応式を全部書かなくても、着目する原子（C、H、N、Cu）や電子の数が保存されることだけで式が立ちます。化学工学の物質収支と同じ考え方です。中間体を足し合わせて全体の式にまとめるのは、ヘスの法則と同じ操作です。</div>
<h4>型3：平衡の移動で「溶ける・現れる」を説明する</h4>
<ul><li><b>クロム酸</b>：«2CrO4^2- + 2H^+ ⇄ Cr2O7^2- + H2O»。«Ba^2+» がわずかな «CrO4^2-» を «BaCrO4» として取り除くと、平衡は左へ動き続け、«H^+» が生じて pH が下がります。塩酸を加えると «CrO4^2-» が «Cr2O7^2-» に変わって減るので、«BaCrO4» は溶けます。強酸の陰イオン «SO4^2-» は «H^+» と結びつかないので、«BaSO4» は溶けません。</li>
<li><b>錯イオンを壊す</b>：«[Ag(NH3)2]^+» に硝酸を加えると、«NH3» が «NH4^+» になって配位できなくなり、«AgCl» が再び沈殿します。</li>
<li><b>弱酸で戻す</b>：«[Al(OH)4]^-» に «CO2» を通じると、«Al(OH)3» より強い酸である炭酸が «OH^-» を中和し、«Al(OH)3» が沈殿します。炭酸は弱いので «Al^3+» までは進みません。</li>
<li><b>«I2» が KI 水溶液に溶ける</b>：«I2» は無極性分子で水に溶けにくいのですが、«I2 + I^- ⇄ I3^-» で三ヨウ化物イオンになると、イオンとして水和されて溶けます。ヨウ素液（ヨウ素ヨウ化カリウム溶液）はこれを利用しています。</li></ul>
<h4>型4：操作の理由は「目的・じゃまもの・逆なら」で書く</h4>
<sim2>
<p>論述では「何のためか」だけでなく、<b>何が起こると困るのか</b>まで書くと得点になります。石灰石に希硫酸を使わないのは、«CaSO4» が水に溶けにくく、表面を覆って反応を止めるからです。この1文には「生成物の名前」「性質（難溶）」「結果（表面を覆って止まる）」の3要素が入っています。</p>
<ul><li><b>塩素の洗気</b>：水で «HCl» を、濃硫酸で水蒸気を除く。逆にすると最後に水を通って水蒸気が戻る。</li>
<li><b>系統分析の煮沸</b>：«H2S» を追い出さないと、塩基性にしたとき «ZnS» まで沈殿する。</li>
<li><b>«KMnO4» の滴定に塩酸を使わない</b>：«Cl^-» も «MnO4^-» に酸化され、滴定値が大きくなる（標準電位 1.36 V ＜ 1.51 V）。</li>
<li><b>«SO3» を濃硫酸に吸収</b>：水だと激しく発熱し、硫酸が霧になって吸収されにくい。</li>
<li><b>«AlCl3» 水溶液を電解しても Al が出ない</b>：«Al^3+» より水の方が還元されやすく、«H2» が出る。</li>
<li><b>アンモニア合成は 400〜500 ℃</b>：低温ほど平衡の収率は高いが速度が小さい。速度と収率の折り合い。</li>
<li><b>トタンとブリキ</b>：イオン化傾向 «Zn» ＞ «Fe» ＞ «Sn»。傷がつくと、イオン化傾向の大きい方が先に酸化される。</li></ul>
<div class="key">論述の型：「〈操作〉をすると〈物質〉が〈性質〉のため〈結果〉になるから」。<br>順番を問われたら「逆にすると何が残る（混ざる）か」まで書く。</div>
<h4>試験での使い方</h4>
<ul><li>推理問題：まず性質の表。「〜だけ」の観察から先に使うと、早く決まる。</li>
<li>計算問題：逃げない原子・電子を一つ選び、物質量で比べる。質量の差は「何が逃げたか」の式量で割る。</li>
<li>論述：生成物の名前と性質を必ず入れ、「逆なら・ないと」どうなるかで締める。</li></ul>`
});
})();
