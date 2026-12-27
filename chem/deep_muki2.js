/* 化学：くわしい解説（muki・後半）　無機の反応式ステージ muki-r0〜r14（r5 は別ページ） */
(() => {
/* ---------- 共通の描画部品 ---------- */
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, s) => a + (b - a) * s;
const SUP = s => String(s).replace(/[-0-9]/g, ch => ch === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+ch]);
function sci(x, d = 1) {
  if (!isFinite(x) || x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9);
  if (e >= -2 && e <= 2) return (+x.toPrecision(2)).toString();
  let m = x / Math.pow(10, e), ms = m.toFixed(d);
  if (+ms >= 10) { m /= 10; ms = m.toFixed(d); return (ms === '1.0' ? '' : ms + '×') + '10' + SUP(e + 1); }
  return (ms === '1.0' || ms === '1' ? '' : ms + '×') + '10' + SUP(e);
}
function lum(c) { let r, gg, b; if (c[0] === '#') { const n = parseInt(c.slice(1, 7), 16); r = n >> 16; gg = n >> 8 & 255; b = n & 255; } else[r, gg, b] = (c.match(/\d+/g) || [0, 0, 0]).map(Number); return .299 * r + .587 * gg + .114 * b; }
const onC = c => lum(c) > 150 ? '#1a1a1a' : '#ffffff';
function A(g, a, f) { g.ctx.save(); g.ctx.globalAlpha = a; f(); g.ctx.restore(); }
function clip(g, x, y, w, h, f) { const k = g.ctx; k.save(); k.beginPath(); k.rect(x, y, w, h); k.clip(); f(); k.restore(); }
function ball(g, x, y, r, fill, lab, o = {}) { g.circle(x, y, r, fill, o.st || g.c.ink, 1); if (lab) g.text(lab, x, y + 1, { al: 'center', bl: 'middle', size: o.size || 11, b: 1, col: o.col || onC(fill) }); }
function pill(g, x, y, w, h, fill, lab, o = {}) { const k = g.ctx; k.save(); k.beginPath(); if (k.roundRect) k.roundRect(x - w / 2, y - h / 2, w, h, h / 2.6); else k.rect(x - w / 2, y - h / 2, w, h); if (fill) { k.fillStyle = fill; k.fill(); } k.strokeStyle = o.st || g.c.ink; k.lineWidth = o.lw || 1; k.stroke(); k.restore(); if (lab) g.text(lab, x, y + 1, { al: 'center', bl: 'middle', size: o.size || 11, b: o.b !== false, col: o.col || onC(fill || g.c.bg) }); }
function hop(g, x1, y1, x2, y2, s, lab, col, hg = 26, r = 8) { s = ease(s); const x = lerp(x1, x2, s), y = lerp(y1, y2, s) - Math.sin(Math.PI * s) * hg; ball(g, x, y, r, col, lab, { size: 10 }); }
function beaker(g, x, y, w, h, liq, lv = .7, a = .5) { const ly = y + h * (1 - lv); A(g, a, () => g.rect(x + 2, ly, w - 4, y + h - ly - 2, liq)); g.poly([[x - 4, y], [x, y + 3], [x, y + h], [x + w, y + h], [x + w, y + 3], [x + w + 4, y]], g.c.ink, 2); return ly; }
function bubbles(g, x, w, yb, yt, n, col, sp = 1, sd = 0) { for (let i = 0; i < n; i++) { const ph = (g.t * sp * (.35 + .5 * rnd(i + sd)) + rnd(i * 7 + sd)) % 1, y = yb - (yb - yt) * ph, xx = x + w * rnd(i * 3 + sd) + 3 * Math.sin(g.t * 3 + i); g.circle(xx, y, 2 + 2.2 * rnd(i * 5 + sd), null, col, 1.4); } }
function fplot(g, X, Y, f, a, b, col, w = 2, dash, n = 90) { const p = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); if (isFinite(y)) p.push([X(x), Y(y)]); } g.poly(p, col, w, null, dash); }
/* 縦の目盛り（pKa や E°）。ラベルは重ならないようにずらす */
function ladder(g, o) {
  const Y = v => o.y + (v - o.top) / (o.bot - o.top) * o.h;
  g.line(o.x, o.y, o.x, o.y + o.h, g.c.mut, 2);
  if (o.title) g.text(o.title, o.x, o.y - 6, { al: 'center', size: 11, col: g.c.mut });
  ['L', 'R'].forEach(sd => {
    const its = o.items.filter(i => (i.side || 'R') === sd).map(i => Object.assign({}, i, { yy: Y(i.v) })).sort((a, b) => a.yy - b.yy);
    its.forEach((i, k) => { i.ly = k ? Math.max(i.yy, its[k - 1].ly + 13) : i.yy; });
    const lim = o.y + o.h + 8; for (let k = its.length - 1; k >= 0; k--) { const mx = k === its.length - 1 ? lim : its[k + 1].ly - 13; if (its[k].ly > mx) its[k].ly = mx; }
    its.forEach(i => { const s = sd === 'R' ? 1 : -1; g.line(o.x - 5, i.yy, o.x + 5, i.yy, i.col || g.c.ink, i.b ? 3 : 1.5); g.line(o.x + 6 * s, i.yy, o.x + 12 * s, i.ly, g.c.line, 1); g.text(i.l, o.x + 14 * s, i.ly + 4, { size: 11, al: s > 0 ? 'left' : 'right', col: i.col || g.c.ink, b: i.b }); });
  });
  return Y;
}
/* 電子の受け渡し：還元剤 nr 個（各 er 個の e⁻ を出す）→ 酸化剤 no 個（各 eo 個受け取る） */
function etr(g, o) {
  const per = o.per || 5, ph = (g.t % per) / per, E = o.nr * o.er, x1 = o.x1, x2 = o.x2;
  const ry = i => o.y + (i - (o.nr - 1) / 2) * (o.gap || 34), oy = i => o.y + (i - (o.no - 1) / 2) * (o.gap || 34);
  const tE = j => .08 + .62 * j / E, dur = .62 / E * 1.6;
  for (let i = 0; i < o.nr; i++) { const dn = ph > tE((i + 1) * o.er - 1) + dur; if (dn && o.hide) continue; ball(g, x1, ry(i), o.rr || 17, dn ? (o.crP || o.cr) : o.cr, dn ? o.redP : o.red, { size: 11 }); }
  for (let i = 0; i < o.no; i++) { const dn = ph > tE((i + 1) * o.eo - 1) + dur; ball(g, x2, oy(i), o.ro || 19, dn ? (o.coP || o.co) : o.co, dn ? o.oxP : o.ox, { size: 11 }); }
  if (o.fail) { const s = (ph * 2) % 1; hop(g, x1 + 18, ry(0), lerp(x1, x2, .5), oy(0), s < .5 ? s * 2 : 2 - s * 2, 'e⁻', g.c.acc, 22, 7); g.text('×', lerp(x1, x2, .5) + 14, oy(0) - 18, { size: 18, b: 1, col: g.c.ng }); return; }
  for (let j = 0; j < E; j++) { const s = (ph - tE(j)) / dur; if (s > 0 && s < 1) hop(g, x1 + 18, ry(Math.floor(j / o.er)), x2 - 20, oy(Math.floor(j / o.eo)), s, 'e⁻', g.c.acc, 20 + 4 * (j % 3), 7); }
  return ph;
}

/* ================= r0 中和 ================= */
PDEEP.add('muki-r0', {
  t: '中和はなぜ最後まで進み、相手が弱酸でも止まらないのか',
  sims: [{
    h: 236, cap: '酸を選ぶと、H⁺ が OH⁻ へ移る反応の平衡定数 $K=K_a/K_w$ と、0.1 mol/L どうしを等量混ぜたときにどれだけ進むかが出ます。目盛りで上にある酸ほど H⁺ を手放しやすく、下の H₂O との差が大きいほど $K$ が大きくなります。',
    params: [{ k: 'a', l: '酸', min: 1, max: 4, step: 1, v: 2 }],
    draw(g) {
      const { W, H, c } = g, L = [['H₃O⁺', 0, 'H₂O'], ['CH₃COOH', 4.76, 'CH₃COO⁻'], ['NH₄⁺', 9.25, 'NH₃'], ['HCO₃⁻', 10.33, 'CO₃²⁻']][g.p.a - 1];
      const Y = ladder(g, { x: 26, y: 24, h: H - 44, top: -1, bot: 15, title: 'pKa', items: [{ v: L[1], l: L[0] + ' ' + L[1], col: c.ng, b: 1 }, { v: 14, l: 'H₂O 14', col: c.a2, b: 1 }] });
      g.arrow(18, Y(L[1]) + 3, 18, Y(14) - 4, c.acc, 2);
      const K = Math.pow(10, 14 - L[1]), cc = .05, r = (-1 + Math.sqrt(1 + 4 * K * cc)) / (2 * K * cc), per = 3.6, ph = (g.t % per) / per;
      const xa = W * .55, xb = W * .86, y = 92, dn = ph > .62;
      ball(g, xa, y, 26, '#e98aa6', dn ? L[2] : L[0], { size: L[0].length > 5 ? 10 : 12 });
      ball(g, xb, y, 22, '#7fb3e8', dn ? 'H₂O' : 'OH⁻', { size: 12 });
      if (ph > .2 && ph < .62) hop(g, xa + 18, y - 10, xb - 16, y - 10, (ph - .2) / .42, 'H⁺', c.acc, 34, 9);
      g.text('H⁺ の受け渡し', W * .7, 30, { al: 'center', size: 12, b: 1 });
      g.text('K = Ka/Kw = ' + sci(K), W * .7, 148, { al: 'center', size: 13, b: 1, col: c.fc });
      const bx = W * .45, bw = W * .5, by = 172;
      g.rect(bx, by, bw, 14, null, c.line); g.rect(bx, by, bw * (1 - r), 14, c.ok);
      g.text(`中和の進み具合 ${((1 - r) * 100).toFixed(1)} %`, bx + bw / 2, by + 32, { al: 'center', size: 12, b: 1 });
    }
  }, {
    h: 230, cap: '酸を加えていったときの電気伝導度。Ba(OH)₂＋H₂SO₄ では、中和点で H⁺・OH⁻ だけでなく Ba²⁺・SO₄²⁻ も沈殿で消えるので伝導度がほぼ 0 になります。NaOH＋HCl では Na⁺・Cl⁻ が残るので 0 になりません（1: Ba(OH)₂＋H₂SO₄、2: NaOH＋HCl）。',
    params: [{ k: 'm', l: '組み合わせ', min: 1, max: 2, step: 1, v: 1 }],
    draw(g) {
      const { W, H, c } = g, m = g.p.m, x = Math.min(2, (g.t * .3) % 2.4);
      const k = m === 1 ? v => v < 1 ? (1 - v) * 525 : (v - 1) * 860 : v => v < 1 ? 50 + (1 - v) * 199 + v * 76 : 50 + v * 76 + (v - 1) * 350;
      const Ax = g.axes({ x: 30, y: 16, w: W - 140, h: H - 48, xmax: 2, ymax: 900, xl: '加えた酸', yl: '伝導度' });
      g.line(Ax.X(1), Ax.Y(0), Ax.X(1), Ax.Y(900), c.mut, 1, [4, 4]); g.text('中和点', Ax.X(1), H - 18, { al: 'center', size: 11, col: c.mut });
      fplot(g, Ax.X, Ax.Y, k, 0, x, c.fc, 2.5);
      g.circle(Ax.X(x), Ax.Y(k(x)), 5, c.acc);
      const bx = W - 96, by = 60, ly = beaker(g, bx, by, 80, 110, '#bfe3f5', .78);
      const n = Math.round(k(x) / 30);
      for (let i = 0; i < n; i++) { const px = bx + 8 + 64 * rnd(i * 3 + 1) + 4 * Math.sin(g.t * 2 + i), py = ly + 8 + (by + 110 - ly - 26) * rnd(i * 5 + 2) + 4 * Math.cos(g.t * 1.7 + i); g.circle(px, py, 2.6, i % 2 ? c.ng : c.a2); }
      if (m === 1) { const pp = Math.min(x, 1); A(g, .95, () => g.rect(bx + 3, by + 108 - 14 * pp, 74, 14 * pp, '#f4f4f4')); if (pp > 0) g.rect(bx + 3, by + 108 - 14 * pp, 74, 14 * pp, null, c.mut); g.text('BaSO₄↓', bx + 40, by + 128, { al: 'center', size: 11, col: c.mut }); }
      g.text('イオンの数', bx + 40, by - 12, { al: 'center', size: 11, col: c.mut });
    }
  }],
  b: `
<h4>中和の正体は H<sup>+</sup> の受け渡し</h4>
<p>ブレンステッドの定義では、酸は H<sup>+</sup> を渡すもの、塩基は受け取るものです。塩酸と水酸化ナトリウム水溶液を混ぜたとき、実際に反応しているのは次の1組だけで、Na<sup>+</sup> と Cl<sup>−</sup> は見ているだけ（傍観イオン）です。</p>
<div class="eq">H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</div>
<div class="key">H<sup>+</sup> は<b>強い酸</b>から<b>弱い酸の相手（共役塩基）</b>へ移ります。H<sub>3</sub>O<sup>+</sup> は非常に強い酸、H<sub>2</sub>O は非常に弱い酸なので、平衡定数は $K=1/K_w=10^{14}$。ほぼ完全に右へ進みます。</div>
<sim0>
<h4>弱酸でも強塩基となら最後まで進む</h4>
<p>酢酸は水中ではわずかしか電離していませんが、OH<sup>−</sup> と直接 H<sup>+</sup> をやりとりします。</p>
<div class="eq">CH<sub>3</sub>COOH + OH<sup>−</sup> → CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O</div>
<p>$K=K_a/K_w=10^{-4.76}/10^{-14}\\approx10^{9.2}$ なので、これも実質100%進みます。中和点で塩基性になるのは、生じた CH<sub>3</sub>COO<sup>−</sup> がほんの少し逆向きに反応するからです。シュウ酸の2段目（$K_{a2}\\approx10^{-4.3}$）も同じ理由で進むので、NaOH は2倍必要です。</p>
<h4>固体の水酸化物も H<sup>+</sup> を受け取る</h4>
<p>Al(OH)<sub>3</sub> や Zn(OH)<sub>2</sub> は水に溶けませんが、固体中の OH<sup>−</sup> が H<sup>+</sup> を受け取ります。OH が3個なら H<sup>+</sup> も3個、つまり HCl が3個。残った Al<sup>3+</sup> と Cl<sup>−</sup> で AlCl<sub>3</sub> を組みます。</p>
<div class="uni">
<b>平衡定数の組み立て：</b>H<sup>+</sup> の移動の $K$ は「渡す側の $K_a$ ÷ 受け取った側の $K_a$」で、$\\Delta G^\\circ=-RT\\ln K$ より pKa が1違うごとに 25℃ で約 5.7 kJ/mol の差になります。<br>
<b>沈殿が相手のとき：</b>Al(OH)<sub>3</sub> + 3H<sup>+</sup> ⇄ Al<sup>3+</sup> + 3H<sub>2</sub>O の $K$ は $K_{sp}/K_w^{\\,3}$。$K_{sp}\\approx10^{-33}$ でも $K\\approx10^{9}$ となり、溶けると分かります。<br>
<b>気体どうし：</b>NH<sub>3</sub> + HCl → NH<sub>4</sub>Cl は水がなくても H<sup>+</sup> が NH<sub>3</sub> の非共有電子対へ移ります。$\\Delta H^\\circ\\approx-176$ kJ/mol、$\\Delta S^\\circ\\approx-285$ J/(K·mol) なので、$\\Delta G^\\circ<0$ となるのは約 620 K 以下。常温では白煙ができ、強く熱すると逆に分解します。</div>
<h4>沈殿ができると伝導度が0になる</h4>
<p>Ba(OH)<sub>2</sub> と H<sub>2</sub>SO<sub>4</sub> では、H<sup>+</sup>＋OH<sup>−</sup> → H<sub>2</sub>O と同時に Ba<sup>2+</sup>＋SO<sub>4</sub><sup>2−</sup> → BaSO<sub>4</sub>↓ が起こり、溶液からイオンがほぼ消えます。</p>
<sim1>
<h4>試験での使い方</h4>
<ol><li>酸が出せる H<sup>+</sup> の数と、塩基が受け取れる数（OH<sup>−</sup> の数、NH<sub>3</sub> は1）をそろえる。</li>
<li>残った陽イオンと陰イオンで塩を組む（Al<sup>3+</sup>＋3Cl<sup>−</sup>）。</li>
<li>H<sup>+</sup> と OH<sup>−</sup> が出会った数だけ H<sub>2</sub>O を書く。NH<sub>3</sub> が相手なら H<sub>2</sub>O はできない。</li>
<li>酸の強弱は問わない。弱酸・不溶性の水酸化物でも、強酸・強塩基が相手なら最後まで進む。</li></ol>`
});

/* ================= r1 金属の酸化物 ================= */
const IONS = [['Na⁺', .99], ['Ca²⁺', 1.41], ['Cu²⁺', 1.65], ['Zn²⁺*', 1.64], ['Mg²⁺', 1.67], ['Fe³⁺', 2.16], ['Al³⁺', 2.37], ['Si⁴⁺', 3.16], ['P⁵⁺', 3.63], ['S⁶⁺', 4.55]];
PDEEP.add('muki-r1', {
  t: '金属の酸化物はなぜ水や酸と反応して塩基としてふるまうのか',
  sims: [{
    h: 250, cap: 'イオンを選ぶと、M–O–H の結合のどちらが切れるかが動きます。横軸は電荷 $z$ ÷ 半径 $r$（Å）の平方根。小さいと M–O が切れて OH⁻ が出る（塩基性）、大きいと O–H が切れて H⁺ が出る（酸性）、中間は両方（両性）。＊Zn²⁺ はこの目安の例外で、両性を示します。',
    params: [{ k: 'i', l: 'イオン', min: 1, max: 10, step: 1, v: 1 }],
    draw(g) {
      const { W, c } = g, x0 = 16, x1 = W - 14, X = v => x0 + (x1 - x0) * v / 5, yb = 70;
      [[0, 2.2, c.a2, '塩基性'], [2.2, 3.2, c.a3, '両性'], [3.2, 5, c.ng, '酸性']].forEach(z => { A(g, .18, () => g.rect(X(z[0]), yb - 14, X(z[1]) - X(z[0]), 28, z[2])); g.text(z[3], (X(z[0]) + X(z[1])) / 2, yb - 20, { al: 'center', size: 11, b: 1, col: z[2] }); });
      g.line(x0, yb, x1, yb, c.mut, 1); [0, 1, 2, 3, 4, 5].forEach(v => g.text(v, X(v), yb + 26, { al: 'center', size: 11, col: c.mut }));
      const sel = IONS[g.p.i - 1];
      IONS.forEach((o, k) => { const s = o === sel; g.circle(X(o[1]), yb, s ? 6 : 3.5, s ? c.acc : c.ink); });
      g.text(sel[0] + '　√(z/r) = ' + sel[1].toFixed(2), W / 2, yb + 44, { al: 'center', size: 13, b: 1 });
      const v = sel[1], mode = v < 2.2 ? 0 : v < 3.2 ? (Math.floor(g.t / 3) % 2 ? 2 : 0) : 2, ph = (g.t % 3) / 3, s = ease((ph - .3) / .4);
      const y = 178, xm = W * .3, xo = W * .5, xh = W * .66;
      const dM = mode === 0 ? -40 * s : 0, dH = mode === 2 ? 46 * s : 0, dO = mode === 0 ? 10 * s : 0;
      if (mode === 0 ? s < .5 : true) g.line(xm + dM, y, xo + dO, y, c.ink, 3);
      if (mode === 2 ? s < .5 : true) g.line(xo + dO, y, xh + dH + dO, y, c.ink, 3);
      ball(g, xm + dM, y, 20, '#8d99a6', sel[0].replace('*', ''), { size: 11 });
      ball(g, xo + dO, y, 15, '#e0533a', 'O'); ball(g, xh + dH + dO, y, 10, '#f2f2f2', 'H');
      if (s > .6) g.text(mode === 0 ? 'OH⁻ が出る → 塩基' : 'H⁺ が出る → 酸', W / 2, y + 48, { al: 'center', size: 13, b: 1, col: mode === 0 ? c.a2 : c.ng });
    }
  }, {
    h: 210, cap: '酸化物を選ぶと、O²⁻ 1個が H⁺ 2個を受け取って H₂O になる様子が動きます。O の数の2倍が HCl の数、O の数が H₂O の数です。金属イオンの電荷は変わりません。',
    params: [{ k: 'o', l: '酸化物', min: 1, max: 5, step: 1, v: 4 }],
    draw(g) {
      const { W, c } = g, D = [['Na₂O', 2, 1, 'Na⁺', 'NaCl'], ['CaO', 1, 1, 'Ca²⁺', 'CaCl₂'], ['CuO', 1, 1, 'Cu²⁺', 'CuCl₂'], ['Al₂O₃', 2, 3, 'Al³⁺', 'AlCl₃'], ['Fe₂O₃', 2, 3, 'Fe³⁺', 'FeCl₃']][g.p.o - 1];
      const m = D[1], n = D[2], per = 1.4 * n + 1.6, ph = g.t % per, y = 96;
      for (let i = 0; i < m; i++) ball(g, 40, y - 24 + i * 48 / Math.max(1, m - 1) * (m > 1 ? 1 : 0) + (m > 1 ? 0 : 24), 17, '#8d99a6', D[3]);
      for (let i = 0; i < n; i++) {
        const ox = W * .42 + i * 56, s = cl((ph - .3 - 1.4 * i) / 1);
        const dn = s >= 1;
        ball(g, ox, y, 15, dn ? '#7fb3e8' : '#e0533a', dn ? 'H₂O' : 'O²⁻', { size: 10 });
        if (!dn) for (let j = 0; j < 2; j++) { const hx = ox - 14 + 28 * j, sx = W - 20; if (s > 0) hop(g, sx, 30 + j * 14, hx, y - 10, s, 'H⁺', c.acc, 18, 7); else ball(g, sx - j * 18, 28, 7, c.acc, 'H⁺', { size: 9 }); }
      }
      const co = k => k === 1 ? '' : k;
      g.text('O が ' + n + ' 個 → H⁺ が ' + 2 * n + ' 個 → H₂O が ' + n + ' 個', W / 2, 150, { al: 'center', size: 12, b: 1, col: c.fc });
      g.text(`${D[0]} + ${2 * n}HCl → ${co(m * (D[3] === 'Na⁺' ? 1 : 1))}${D[4]} + ${co(n)}H₂O`, W / 2, 178, { al: 'center', size: 14, b: 1 });
    }
  }],
  b: `
<h4>主役は酸化物イオン O<sup>2−</sup></h4>
<p>Na<sub>2</sub>O や CaO は、金属イオンと O<sup>2−</sup> からなるイオン結晶です。O<sup>2−</sup> は極端に強い塩基で、水の中では一瞬で H<sup>+</sup> を奪います。</p>
<div class="eq">O<sup>2−</sup> + H<sub>2</sub>O → 2OH<sup>−</sup></div>
<p>だから Na<sub>2</sub>O + H<sub>2</sub>O → 2NaOH、CaO + H<sub>2</sub>O → Ca(OH)<sub>2</sub>。酸が相手なら O<sup>2−</sup> + 2H<sup>+</sup> → H<sub>2</sub>O です。</p>
<div class="key">金属の酸化物は「O<sup>2−</sup> をもった塩基」。<b>O 1個につき H<sup>+</sup> 2個、H<sub>2</sub>O 1個</b>。金属の酸化数は変わらないので、Fe<sub>2</sub>O<sub>3</sub> からは FeCl<sub>3</sub>（Fe<sup>3+</sup>）ができ、FeCl<sub>2</sub> にはなりません。</div>
<sim1>
<h4>なぜ金属なら塩基性、非金属なら酸性なのか</h4>
<p>酸化物が水と反応すると M–O–H という並びができます。どちらの結合が切れるかは、中心の陽イオンが O の電子をどれだけ強く引くかで決まります。</p>
<ul><li>電荷が小さく大きい陽イオン（Na<sup>+</sup>、Ca<sup>2+</sup>）：M–O は弱いイオン結合。M–O が切れて OH<sup>−</sup> が出る → 塩基性。</li>
<li>電荷が大きく小さい原子（S<sup>6+</sup>、P<sup>5+</sup>）：M–O は強い共有結合で、O の電子が中心に引かれて O–H が弱る。H<sup>+</sup> が出る → 酸性。</li>
<li>中間（Al<sup>3+</sup>、Zn<sup>2+</sup>）：どちらも切れる → 両性。</li></ul>
<sim0>
<div class="uni">
<b>イオンポテンシャル（Cartledge）：</b>$\\phi=z/r$ の平方根が約 2.2 未満なら塩基性、2.2〜3.2 で両性、3.2 より大きいと酸性という経験則があります。Zn<sup>2+</sup> や Pb<sup>2+</sup> は数値のわりに両性で、これは d 軌道まで詰まったイオンが相手を分極させやすいためです。<br>
<b>発熱の大きさ：</b>CaO + H<sub>2</sub>O → Ca(OH)<sub>2</sub> は $\\Delta H^\\circ=-986-(-635-286)\\approx-65$ kJ/mol。生石灰が発熱剤に使われる理由です。<br>
<b>Al<sub>2</sub>O<sub>3</sub> が溶けにくいとき：</b>高温で焼いたアルミナ（コランダム）は格子エネルギーが非常に大きく、熱力学的には溶けても<b>速さ</b>が極端に遅くなります。</div>
<h4>試験での使い方</h4>
<ol><li>酸化物の O の数 $n$ を数える。HCl なら $2n$ 個、H<sub>2</sub>SO<sub>4</sub> なら $n$ 個。</li>
<li>H<sub>2</sub>O は $n$ 個。</li>
<li>金属イオンの電荷はそのまま。陰イオンと電荷が釣り合うように塩を組む（Al<sup>3+</sup> と SO<sub>4</sub><sup>2−</sup> なら 2:3 で Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>）。</li>
<li>水が相手なら O<sup>2−</sup> 1個 → OH<sup>−</sup> 2個 と置き換えるだけ。</li></ol>`
});

/* ================= r2 非金属の酸化物 ================= */
PDEEP.add('muki-r2', {
  t: '非金属の酸化物はなぜ水に溶けると酸になり、何の酸になるのか',
  sims: [{
    h: 270, cap: 'ポーリングの規則：オキソ酸 (HO)$_m$XO$_p$ の pKa₁ はおよそ $8-5p$（$p$ は H のついていない O の数）。点が実測値、破線が予想。H₂CO₃ は見かけの値（中空）と、本当の H₂CO₃ の値（塗り）を示しました。',
    draw(g) {
      const { W, H, c } = g, Ax = g.axes({ x: 34, y: 40, w: W - 50, h: H - 70, xmin: -.5, xmax: 3.5, ymin: -11, ymax: 11, yl: 'pKa₁' });
      fplot(g, Ax.X, Ax.Y, p => 8 - 5 * p, -.3, 3.3, c.mut, 1.5, [5, 4]);
      [-10, -5, 0, 5, 10].forEach(v => g.text(v, 30, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      [0, 1, 2, 3].forEach(v => g.text('p=' + v, Ax.X(v), H - 14, { al: 'center', size: 11, col: c.mut }));
      const D = [['HClO', 0, 7.5, 'Cl–OH'], ['H₄SiO₄', 0, 9.8, 'Si(OH)₄'], ['H₃PO₄', 1, 2.1, 'O=P(OH)₃'], ['H₂SO₃', 1, 1.9, 'O=S(OH)₂'], ['HNO₂', 1, 3.3, 'O=N–OH'], ['H₂CO₃', 1, 3.6, 'O=C(OH)₂'], ['H₂SO₄', 2, -3, 'O₂S(OH)₂'], ['HNO₃', 2, -1.4, 'O₂N–OH'], ['HClO₄', 3, -10, 'O₃Cl–OH']];
      const k = Math.floor(g.t / 1.8) % D.length, cnt = {};
      D.forEach((d, i) => { const j = cnt[d[1]] = (cnt[d[1]] || 0) + 1, x = Ax.X(d[1] + (j - 2) * .14), y = Ax.Y(d[2]); g.circle(x, y, i === k ? 7 : 4, i === k ? c.acc : c.fc); if (i === k) g.text(d[0], x + 10, y + 4, { size: 12, col: c.acc, b: 1 }); if (i === 5) { const y2 = Ax.Y(6.35); g.circle(x, y2, 4, null, c.fc, 1.5); g.line(x, y, x, y2, c.line, 1, [2, 2]); if (i === k) g.text('見かけ 6.35', x + 10, y2 + 4, { size: 11, col: c.mut }); } });
      const d = D[k]; g.text(`${d[0]}　${d[3]}　p = ${d[1]}`, W / 2, 16, { al: 'center', size: 13, b: 1 });
      g.text(`予想 8 − 5p = ${8 - 5 * d[1]}　実測 ${d[2]}`, W / 2, 32, { al: 'center', size: 12, col: c.fc });
    }
  }, {
    h: 230, cap: 'N の酸化数の数直線。NO₂（+4）には対応する安定な酸がないので、電子をやりとりして上下に分かれます（不均化）。冷水では +5 と +3、温水では HNO₂ がさらに分かれて +5 と +2 になります。',
    params: [{ k: 'w', l: '1冷水 2温水', min: 1, max: 2, step: 1, v: 2 }],
    draw(g) {
      const { W, c } = g, x0 = 22, x1 = W - 16, X = n => x0 + (x1 - x0) * (n + 3) / 8, yl = 150;
      g.line(x0, yl, x1, yl, c.mut, 1.5);
      for (let n = -3; n <= 5; n++) { g.line(X(n), yl - 4, X(n), yl + 4, c.mut, 1); g.text((n > 0 ? '+' : '') + n, X(n), yl + 18, { al: 'center', size: 11, col: c.mut }); }
      [[5, 'HNO₃'], [4, 'NO₂'], [3, 'HNO₂'], [2, 'NO'], [0, 'N₂'], [-3, 'NH₃']].forEach(q => g.text(q[1], X(q[0]), yl + 34, { al: 'center', size: 11, col: c.ink }));
      const warm = g.p.w === 2, tg = warm ? [5, 5, 2] : [5, 3], N = warm ? 3 : 2, per = 4, ph = (g.t % per) / per, s = ease((ph - .25) / .45);
      for (let i = 0; i < N; i++) {
        const x = lerp(X(4), X(tg[i]), s), y = 60 + i * 26; g.line(X(4), y, x, y, c.line, 1, [3, 3]);
        ball(g, x, y, 11, tg[i] > 4 ? '#e6a23c' : '#5aa0e0', 'N', { size: 11 });
        g.text(tg[i] > 4 ? `−1e⁻` : `+${4 - tg[i]}e⁻`, x + (tg[i] > 4 ? 16 : -16), y + 4, { size: 11, al: tg[i] > 4 ? 'left' : 'right', col: tg[i] > 4 ? c.ng : c.a2, b: 1 });
      }
      g.text(warm ? '3NO₂ + H₂O → 2HNO₃ + NO' : '2NO₂ + H₂O → HNO₃ + HNO₂', W / 2, 24, { al: 'center', size: 14, b: 1, col: c.fc });
      g.text(warm ? '失う e⁻ 1×2 ＝ 得る e⁻ 2×1' : '失う e⁻ 1 ＝ 得る e⁻ 1', W / 2, 40, { al: 'center', size: 11, col: c.mut });
    }
  }],
  b: `
<h4>水を足すだけ：酸化数はそのまま</h4>
<p>非金属の酸化物は「酸から水を抜いたもの（酸無水物）」です。水を足すと、<b>中心原子の酸化数が同じ</b>オキソ酸に戻ります。</p>
<div class="eq">C(+4)O<sub>2</sub> + H<sub>2</sub>O ⇄ H<sub>2</sub>C(+4)O<sub>3</sub><br>S(+4)O<sub>2</sub> + H<sub>2</sub>O ⇄ H<sub>2</sub>S(+4)O<sub>3</sub>（亜硫酸）<br>S(+6)O<sub>3</sub> + H<sub>2</sub>O → H<sub>2</sub>S(+6)O<sub>4</sub><br>P<sub>4</sub>O<sub>10</sub> + 6H<sub>2</sub>O → 4H<sub>3</sub>PO<sub>4</sub></div>
<div class="key">何の酸になるかは<b>酸化数で決まる</b>。SO<sub>2</sub> から硫酸ができないのは、S が +4 のままだからです（+6 にするには酸化剤が要る）。係数は「中心原子の数をそろえ、H の数を H<sub>2</sub>O で合わせる」だけ。</div>
<h4>NO<sub>2</sub> だけは「対応する酸」がない</h4>
<p>N が +4 の安定なオキソ酸は存在しません。そこで NO<sub>2</sub> どうしで電子をやりとりし、+5（HNO<sub>3</sub>）と +3（HNO<sub>2</sub>）に分かれます。温水では HNO<sub>2</sub> 自身も 3HNO<sub>2</sub> → HNO<sub>3</sub> + 2NO + H<sub>2</sub>O と分かれるので、まとめると 3NO<sub>2</sub> + H<sub>2</sub>O → 2HNO<sub>3</sub> + NO になります。</p>
<sim1>
<h4>塩基との反応は「酸ができてから中和」</h4>
<p>CO<sub>2</sub> + 2NaOH は、CO<sub>2</sub> + H<sub>2</sub>O → H<sub>2</sub>CO<sub>3</sub> と H<sub>2</sub>CO<sub>3</sub> + 2NaOH → Na<sub>2</sub>CO<sub>3</sub> + 2H<sub>2</sub>O を足して H<sub>2</sub>O を1個消したものです。SO<sub>2</sub> なら亜硫酸塩 K<sub>2</sub>SO<sub>3</sub>、Ca(OH)<sub>2</sub> や Ba(OH)<sub>2</sub> なら炭酸塩が沈殿します。</p>
<p>水がなくても進む CaO + SiO<sub>2</sub> → CaSiO<sub>3</sub>、K<sub>2</sub>O + SO<sub>3</sub> → K<sub>2</sub>SO<sub>4</sub> は、<b>O<sup>2−</sup> の受け渡し</b>と見ます。O<sup>2−</sup> + SiO<sub>2</sub> → SiO<sub>3</sub><sup>2−</sup>、O<sup>2−</sup> + SO<sub>3</sub> → SO<sub>4</sub><sup>2−</sup> です。</p>
<div class="uni">
<b>ルックス・フラッドの酸塩基：</b>O<sup>2−</sup> を出すものが塩基、受け取るものが酸。融解塩や製鉄のスラグではこの見方が便利です。<br>
<b>オキソ酸の強さ（ポーリングの規則）：</b>H のない O は電子を引きつけ、陰イオンの負電荷を分散させるので、$p$ が1増えるごとに pKa₁ は約5下がります。<br>
<b>炭酸が弱く見える理由：</b>溶けた CO<sub>2</sub> のうち H<sub>2</sub>CO<sub>3</sub> になるのは約 0.2%（$K_h\\approx1.7\\times10^{-3}$）。本当の H<sub>2</sub>CO<sub>3</sub> の pKa は約 3.6 ですが、溶けた CO<sub>2</sub> 全体で割ると $3.6+\\log(1/0.0017)\\approx6.35$ になります。CO<sub>2</sub> + H<sub>2</sub>O が「⇄」なのに、SO<sub>3</sub> + H<sub>2</sub>O（約 −130 kJ/mol）は一方向なのもこの差です。</div>
<sim0>
<h4>試験での使い方</h4>
<ol><li>中心原子の酸化数を求め、同じ酸化数のオキソ酸を思い出す（+4 の S → H<sub>2</sub>SO<sub>3</sub>、+5 の P → H<sub>3</sub>PO<sub>4</sub>）。</li>
<li>中心原子の数をそろえ、H<sub>2</sub>O で H を合わせる。</li>
<li>塩基が相手なら、その酸と塩基の中和を足し合わせて H<sub>2</sub>O を整理する。</li>
<li>酸化数に対応する酸がない（NO<sub>2</sub>）ときは不均化を疑い、電子の数で係数を決める。</li></ol>`
});

/* ================= r3 弱酸の遊離 ================= */
const PKA = [['HCl', -7, 'Cl⁻'], ['H₂SO₄', -3, 'HSO₄⁻'], ['H₂SO₃', 1.86, 'HSO₃⁻'], ['CH₃COOH', 4.76, 'CH₃COO⁻'], ['H₂CO₃', 6.35, 'HCO₃⁻'], ['H₂S', 7.0, 'HS⁻'], ['NH₄⁺', 9.25, 'NH₃'], ['H₂SiO₃', 9.8, 'HSiO₃⁻'], ['HCO₃⁻', 10.33, 'CO₃²⁻']];
PDEEP.add('muki-r3', {
  t: '弱酸の塩に強酸を加えると、なぜ弱酸が追い出されるのか',
  sims: [{
    h: 270, cap: '組み合わせを選ぶと、H⁺ が左の酸から右の陰イオンへ移ります。下向き（強い酸 → 弱い酸の陰イオン）なら進み、上向きなら進みません。$K=10^{\\,\\mathrm{pKa(できる酸)}-\\mathrm{pKa(使う酸)}}$。',
    params: [{ k: 'q', l: '組み合わせ', min: 1, max: 6, step: 1, v: 1 }],
    draw(g) {
      const { W, H, c } = g, P = [[0, 4, 'HCl + HCO₃⁻ → Cl⁻ + H₂CO₃（→ H₂O + CO₂↑）'], [1, 2, 'H₂SO₄ + HSO₃⁻ → HSO₄⁻ + H₂SO₃（→ SO₂↑）'], [3, 4, 'CH₃COOH + HCO₃⁻ → CH₃COO⁻ + CO₂↑'], [0, 7, 'HCl + HSiO₃⁻ → Cl⁻ + H₂SiO₃↓'], [4, 8, 'H₂CO₃ + CO₃²⁻ → 2HCO₃⁻'], [4, 3, 'H₂CO₃ + CH₃COO⁻ → ✕ 進まない']][g.p.q - 1];
      const a = PKA[P[0]], b = PKA[P[1]], x = W * .5, top = 64;
      const items = []; PKA.forEach((q, i) => { items.push({ v: q[1], l: q[0], side: 'L', col: i === P[0] ? c.ng : g.c.ink, b: i === P[0] }); items.push({ v: q[1], l: q[2], side: 'R', col: i === P[1] ? c.a2 : g.c.ink, b: i === P[1] }); });
      const Y = ladder(g, { x, y: top, h: H - top - 16, top: -8, bot: 11.5, title: '', items });
      g.text('酸', x - 40, top - 8, { al: 'center', size: 11, col: c.mut }); g.text('pKa', x, top - 8, { al: 'center', size: 11, col: c.mut }); g.text('共役塩基', x + 44, top - 8, { al: 'center', size: 11, col: c.mut });
      const ok = b[1] > a[1], ph = (g.t % 3) / 3, s = ease(cl((ph - .15) / .55));
      if (ok) { const yy = lerp(Y(a[1]), Y(b[1]), s), xx = x + Math.sin(Math.PI * s) * (W * .32) * (1 - .3 * s) - 6 * (1 - s); ball(g, xx, yy, 8, c.acc, 'H⁺', { size: 10 }); }
      else { const u = s < .5 ? s * 2 : 2 - s * 2, yy = lerp(Y(a[1]), Y(a[1]) - 30, u); ball(g, x - 8 + 30 * u, yy, 8, c.acc, 'H⁺', { size: 10 }); }
      g.text(P[2], W / 2, 16, { al: 'center', size: 11, b: 1, col: ok ? c.fc : c.ng });
      g.text('K = ' + sci(Math.pow(10, b[1] - a[1])) + (ok ? '　進む' : '　ほとんど進まない'), W / 2, 33, { al: 'center', size: 12, b: 1, col: ok ? c.ok : c.ng });
    }
  }, {
    h: 220, cap: '石灰石に塩酸を加えたとき。ふたを開けておくと CO₂ が逃げ続けるので最後まで溶けます（実線）。密閉すると CO₂ がたまり、途中で平衡に達して止まります（破線）。',
    params: [{ k: 'l', l: '1開放 2密閉', min: 1, max: 2, step: 1, v: 1 }],
    draw(g) {
      const { W, H, c } = g, t = (g.t % 12), open = g.p.l === 1, n = tt => open ? Math.exp(-.35 * tt) : .72 + .28 * Math.exp(-.8 * tt);
      const bx = 16, by = 60, ly = beaker(g, bx, by, 90, 120, '#cfe7f5', .7);
      if (!open) g.rect(bx - 6, by - 6, 102, 6, c.mut);
      const r = n(t);
      for (let i = 0; i < 5; i++) g.circle(bx + 16 + i * 15, by + 112 - 4 * (i % 2), 3 + 6 * r * (0.7 + .3 * rnd(i)), '#e8e2d0', c.mut, 1);
      const rate = open ? Math.exp(-.35 * t) : Math.max(0, .28 * .8 * Math.exp(-.8 * t)) * 4.5;
      bubbles(g, bx + 8, 74, by + 104, ly + 4, Math.round(14 * rate), c.ink, 1.2, 3);
      if (open) { for (let i = 0; i < Math.round(6 * rate); i++) { const ph = (g.t * .6 + rnd(i)) % 1; g.text('CO₂', bx + 20 + 50 * rnd(i * 2), by - 4 - 40 * ph, { size: 11, col: c.mut }); } }
      else { const p = 1 - r; g.text('CO₂ がたまる', bx + 45, by - 12, { al: 'center', size: 11, col: c.ng }); for (let i = 0; i < Math.round(30 * p); i++) g.circle(bx + 8 + 74 * rnd(i * 9), by + 4 + (ly - by - 8) * rnd(i * 4), 1.8, c.mut); }
      const Ax = g.axes({ x: 140, y: 18, w: W - 154, h: H - 50, xmax: 12, ymax: 1, xl: '時間', yl: '残った CaCO₃' });
      fplot(g, Ax.X, Ax.Y, tt => Math.exp(-.35 * tt), 0, 12, c.line, 1.5);
      fplot(g, Ax.X, Ax.Y, tt => .72 + .28 * Math.exp(-.8 * tt), 0, 12, c.line, 1.5, [5, 4]);
      fplot(g, Ax.X, Ax.Y, n, 0, t, c.fc, 2.5, open ? null : [5, 4]);
      g.circle(Ax.X(t), Ax.Y(r), 4.5, c.acc);
    }
  }],
  b: `
<h4>原理は中和と同じ：H<sup>+</sup> は強い酸から弱い酸の陰イオンへ</h4>
<p>弱酸の塩には、弱酸から H<sup>+</sup> がとれた陰イオン（CO<sub>3</sub><sup>2−</sup>、S<sup>2−</sup>、SO<sub>3</sub><sup>2−</sup> など）が入っています。強い酸を加えると、その陰イオンが H<sup>+</sup> を受け取り、弱酸に戻ります。</p>
<div class="eq">弱酸の塩 + 強酸 → 強酸の塩 + 弱酸</div>
<div class="key">A<sup>−</sup> + HB → HA + B<sup>−</sup> の平衡定数は $K=10^{\\,\\mathrm{pKa(HA)}-\\mathrm{pKa(HB)}}$。<b>使う酸のほうが pKa が小さい（強い）なら右へ進みます。</b>逆向き（弱酸で強酸を追い出す）は起こりません。</div>
<sim0>
<p>炭酸塩は2段階です。CO<sub>3</sub><sup>2−</sup> + H<sup>+</sup> → HCO<sub>3</sub><sup>−</sup>、HCO<sub>3</sub><sup>−</sup> + H<sup>+</sup> → H<sub>2</sub>CO<sub>3</sub> → H<sub>2</sub>O + CO<sub>2</sub>。Na<sub>2</sub>CO<sub>3</sub> の塩酸滴定で中和点が2つ現れるのはこのためです。</p>
<h4>気体が逃げると最後まで進む</h4>
<p>H<sub>2</sub>CO<sub>3</sub>・H<sub>2</sub>SO<sub>3</sub> は分解して CO<sub>2</sub>・SO<sub>2</sub> を出し、H<sub>2</sub>S も気体です。生成物が系から出ていくと、ルシャトリエの原理で平衡は右へずれ続けます。酢酸と重曹（$K\\approx10^{1.6}$ しかない）が盛大に泡立つのもこのためです。</p>
<sim1>
<div class="uni">
<b>ヘンリーの法則で見る：</b>CO<sub>2</sub> のヘンリー定数は 25℃ で約 0.034 mol/(L·atm)。空気中の CO<sub>2</sub> 分圧 $4\\times10^{-4}$ atm と釣り合う濃度は約 $1.4\\times10^{-5}$ mol/L しかないので、それより濃い CO<sub>2</sub> は逃げ続け、反応商 $Q$ は $K$ より小さいまま保たれます。<br>
<b>止まる例：</b>CaCO<sub>3</sub> に硫酸を加えると、CaSO<sub>4</sub>（$K_{sp}\\approx5\\times10^{-5}$）が表面を覆って酸が届かなくなります。熱力学ではなく<b>物質移動</b>の問題です。<br>
<b>硝酸を使わない理由：</b>FeS + 硝酸では、H<sub>2</sub>S（S は −2）が酸化されて S になってしまいます。H<sup>+</sup> の移動だけを起こしたいときは、酸化力のない希硫酸・塩酸を使います。</div>
<h4>同じ考え方で読める反応</h4>
<ul><li>CaCO<sub>3</sub> + H<sub>2</sub>O + CO<sub>2</sub> ⇄ Ca(HCO<sub>3</sub>)<sub>2</sub>：H<sub>2</sub>CO<sub>3</sub>（6.35）が CO<sub>3</sub><sup>2−</sup>（10.33）に H<sup>+</sup> を渡す。炭酸水素塩は水に溶けるので白濁が消えます。加熱で CO<sub>2</sub> を追い出すと逆向き。</li>
<li>Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub> + 2H<sub>2</sub>SO<sub>4</sub>：硫酸が PO<sub>4</sub><sup>3−</sup> を水溶性の H<sub>2</sub>PO<sub>4</sub><sup>−</sup> まで変える。</li>
<li>2NH<sub>4</sub>Cl + Ca(OH)<sub>2</sub>：<b>弱塩基の遊離</b>。強塩基 OH<sup>−</sup> が NH<sub>4</sub><sup>+</sup>（9.25）から H<sup>+</sup> を奪い、揮発する NH<sub>3</sub> が逃げる。</li>
<li>尿素の合成は例外で、NH<sub>3</sub> と CO<sub>2</sub> がカルバミン酸アンモニウムをつくり、高温高圧で脱水する反応です。</li></ul>
<h4>試験での使い方</h4>
<ol><li>塩を「陽イオン＋弱酸の陰イオン」に分け、陰イオンに H<sup>+</sup> を必要な数だけつけて弱酸にする（CO<sub>3</sub><sup>2−</sup> なら2個）。</li>
<li>強酸の残りの陰イオンと、もとの陽イオンで塩を組む。</li>
<li>H<sub>2</sub>CO<sub>3</sub> → H<sub>2</sub>O + CO<sub>2</sub>、H<sub>2</sub>SO<sub>3</sub> → H<sub>2</sub>O + SO<sub>2</sub> と書き直す。</li>
<li>酸の強さの順（塩酸・硫酸 ＞ 亜硫酸 ＞ 酢酸 ＞ 炭酸 ＞ 硫化水素 ＞ ケイ酸）を覚えておけば向きが決まる。</li></ol>`
});

/* ================= r4 酸化剤と還元剤 ================= */
const COUP = [['O₃', 'O₂', 2.07], ['H₂O₂', 'H₂O', 1.78], ['MnO₄⁻', 'Mn²⁺', 1.51], ['Cl₂', 'Cl⁻', 1.36], ['Cr₂O₇²⁻', 'Cr³⁺', 1.33], ['Br₂', 'Br⁻', 1.07], ['HNO₃', 'NO', .96], ['Fe³⁺', 'Fe²⁺', .77], ['O₂', 'H₂O₂', .70], ['I₂', 'I⁻', .54], ['SO₄²⁻', 'SO₂', .17], ['S', 'H₂S', .14], ['H⁺', 'H₂', 0], ['CO₂', '(COOH)₂', -.49]];
function eLadder(g, o) {
  const { H, c } = g, it = COUP.map((q, i) => ({ v: q[2], l: q[0] + '/' + q[1] + ' ' + q[2].toFixed(2), col: i === o.ox ? c.ng : i === o.red ? c.a2 : c.ink, b: i === o.ox || i === o.red }));
  return ladder(g, { x: o.x, y: o.y, h: H - o.y - 14, top: 2.2, bot: -.6, title: 'E°/V', items: it });
}
PDEEP.add('muki-r4', {
  t: '酸化還元の反応式は、なぜ暗記しなくても半反応式から組み立てられるのか',
  sims: [{
    h: 240, cap: '半反応式を4ステップで組み立てます。①酸化数の変化から e⁻ の数 ②O の過不足を H₂O で ③H の過不足を H⁺ で ④電荷を e⁻ で合わせる。最後の行が②〜④の結果と一致することを確かめてください。',
    params: [{ k: 's', l: '物質', min: 1, max: 5, step: 1, v: 1 }],
    draw(g) {
      const { W, c } = g, S = [
        ['MnO₄⁻（酸化剤）', '① Mn：+7 → +2　5e⁻ を受け取る', '② MnO₄⁻ → Mn²⁺ + 4H₂O', '③ MnO₄⁻ + 8H⁺ → Mn²⁺ + 4H₂O', '④ 電荷 左 +7・右 +2 → 左に 5e⁻', 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O'],
        ['Cr₂O₇²⁻（酸化剤）', '① Cr：+6 → +3 が2個　6e⁻', '② Cr₂O₇²⁻ → 2Cr³⁺ + 7H₂O', '③ Cr₂O₇²⁻ + 14H⁺ → 2Cr³⁺ + 7H₂O', '④ 電荷 左 +12・右 +6 → 左に 6e⁻', 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O'],
        ['H₂O₂（還元剤のとき）', '① O：−1 → 0 が2個　2e⁻ を失う', '② O はすでにそろっている', '③ H₂O₂ → O₂ + 2H⁺', '④ 電荷 左 0・右 +2 → 右に 2e⁻', 'H₂O₂ → O₂ + 2H⁺ + 2e⁻'],
        ['SO₂（還元剤）', '① S：+4 → +6　2e⁻ を失う', '② SO₂ + 2H₂O → SO₄²⁻', '③ SO₂ + 2H₂O → SO₄²⁻ + 4H⁺', '④ 電荷 左 0・右 +2 → 右に 2e⁻', 'SO₂ + 2H₂O → SO₄²⁻ + 4H⁺ + 2e⁻'],
        ['(COOH)₂（還元剤）', '① C：+3 → +4 が2個　2e⁻ を失う', '② O はすでにそろっている', '③ (COOH)₂ → 2CO₂ + 2H⁺', '④ 電荷 左 0・右 +2 → 右に 2e⁻', '(COOH)₂ → 2CO₂ + 2H⁺ + 2e⁻']][g.p.s - 1];
      const per = 1.1, k = Math.min(S.length, Math.floor((g.t % (per * (S.length + 2.5))) / per) + 1);
      g.text(S[0], 14, 24, { size: 14, b: 1, col: c.fc });
      for (let i = 1; i < k; i++) { const last = i === S.length - 1, y = 26 + i * 33; if (last) { A(g, .15, () => g.rect(8, y - 18, W - 16, 28, c.fc)); } g.text(S[i], 14, y, { size: last ? 13 : 12, b: last, col: last ? c.ink : (i === k - 1 ? c.acc : c.ink) }); }
      if (k >= 5 && k < S.length) for (let j = 0; j < 3; j++) ball(g, W - 30 - j * 20, 26 + 4 * 33 + 4 * Math.sin(g.t * 5 + j), 7, c.acc, 'e⁻', { size: 9 });
    }
  }, {
    h: 270, cap: '酸化剤（赤）と還元剤（青）を選びます。酸化剤の組の E° が還元剤の組の E° より高ければ、電子は還元剤から酸化剤へ流れ、反応が進みます。H₂O₂ は 1.78（酸化剤）と 0.70（還元剤）の2か所に出てきます。',
    params: [{ k: 'o', l: '酸化剤の組', min: 1, max: 14, step: 1, v: 3 }, { k: 'r', l: '還元剤の組', min: 1, max: 14, step: 1, v: 8 }],
    draw(g) {
      const { W, c } = g, oi = g.p.o - 1, ri = g.p.r - 1, Y = eLadder(g, { x: 22, y: 26, ox: oi, red: ri });
      const O = COUP[oi], R = COUP[ri], dE = O[2] - R[2], ok = dE > 0.001;
      if (oi !== ri) g.arrow(12, Y(R[2]), 12, Y(O[2]) + (ok ? 6 : -6), ok ? c.acc : c.ng, 2);
      const xr = W - 112, xo = W - 36, y = 100, ph = (g.t % 2.6) / 2.6;
      pill(g, xr, y, 66, 26, '#7fb3e8', ok && ph > .7 ? R[0] : R[1], { size: 11 });
      pill(g, xo, y, 62, 26, '#e98aa6', ok && ph > .7 ? O[1] : O[0], { size: 11 });
      if (ok) { if (ph > .15 && ph < .7) hop(g, xr + 30, y - 10, xo - 28, y - 10, (ph - .15) / .55, 'e⁻', c.acc, 26, 7); }
      else { const u = Math.sin(Math.PI * ((ph * 2) % 1)); hop(g, xr + 30, y - 10, xr + 30 + 30 * u, y - 10, u, 'e⁻', c.acc, 10, 7); }
      g.text('還元剤', xr, y + 30, { al: 'center', size: 11, col: c.a2 }); g.text('酸化剤', xo, y + 30, { al: 'center', size: 11, col: c.ng });
      g.text(`ΔE° = ${dE.toFixed(2)} V`, W - 74, 168, { al: 'center', size: 14, b: 1 });
      g.text(ok ? '反応する' : '反応しない', W - 74, 192, { al: 'center', size: 14, b: 1, col: ok ? c.ok : c.ng });
    }
  }],
  b: `
<h4>覚えるのは「何が何になるか」だけ</h4>
<p>酸化剤は電子を受け取り、還元剤は電子を渡します。反応全体では<b>渡した電子の数＝受け取った電子の数</b>。この1つの約束から、係数はすべて計算で決まります。</p>
<div class="key">半反応式の作り方（酸性溶液）<br>① 酸化数の変化 → e<sup>−</sup> の数　② O の不足を H<sub>2</sub>O で補う　③ H の不足を H<sup>+</sup> で補う　④ 両辺の電荷を e<sup>−</sup> で合わせる（①と一致すれば正解）<br>覚えるのは MnO<sub>4</sub><sup>−</sup>→Mn<sup>2+</sup>、Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>→Cr<sup>3+</sup>、H<sub>2</sub>O<sub>2</sub>→H<sub>2</sub>O または O<sub>2</sub>、O<sub>3</sub>→O<sub>2</sub>、SO<sub>2</sub>→SO<sub>4</sub><sup>2−</sup> または S、H<sub>2</sub>S→S、(COOH)<sub>2</sub>→CO<sub>2</sub>、Fe<sup>2+</sup>→Fe<sup>3+</sup>、I<sup>−</sup>→I<sub>2</sub> の組だけです。</div>
<sim0>
<h4>例1：KMnO<sub>4</sub> と FeSO<sub>4</sub></h4>
<div class="eq">MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e<sup>−</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O<br>Fe<sup>2+</sup> → Fe<sup>3+</sup> + e<sup>−</sup>（×5）<br>MnO<sub>4</sub><sup>−</sup> + 5Fe<sup>2+</sup> + 8H<sup>+</sup> → Mn<sup>2+</sup> + 5Fe<sup>3+</sup> + 4H<sub>2</sub>O</div>
<p>Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> を整数でつくるため全体を2倍し、相手のイオン（K<sup>+</sup>、SO<sub>4</sub><sup>2−</sup>）を両辺に足すと 2KMnO<sub>4</sub> + 10FeSO<sub>4</sub> + 8H<sub>2</sub>SO<sub>4</sub> → 2MnSO<sub>4</sub> + K<sub>2</sub>SO<sub>4</sub> + 5Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 8H<sub>2</sub>O。SO<sub>4</sub> は左右とも18個です。</p>
<h4>例2：中性で O<sub>3</sub> と KI</h4>
<p>O<sub>3</sub> + 2H<sup>+</sup> + 2e<sup>−</sup> → O<sub>2</sub> + H<sub>2</sub>O ですが、中性では H<sup>+</sup> がほとんどありません。両辺に 2OH<sup>−</sup> を足して H<sup>+</sup> を水に変えると O<sub>3</sub> + H<sub>2</sub>O + 2e<sup>−</sup> → O<sub>2</sub> + 2OH<sup>−</sup>。2I<sup>−</sup> → I<sub>2</sub> + 2e<sup>−</sup> と足して K<sup>+</sup> をつけると、O<sub>3</sub> + 2KI + H<sub>2</sub>O → I<sub>2</sub> + O<sub>2</sub> + 2KOH。KOH ができる理由が式から分かります。</p>
<h4>どちらが酸化剤になるか：E° で決まる</h4>
<p>H<sub>2</sub>O<sub>2</sub> は KI に対しては酸化剤、KMnO<sub>4</sub> に対しては還元剤です。決め手は標準電極電位 E° で、<b>E° の高い組の左側（酸化形）が、低い組の右側（還元形）から電子を奪います</b>。</p>
<sim1>
<div class="uni">
<b>E° と平衡定数：</b>$\\Delta G^\\circ=-nFE^\\circ$、25℃ で $\\log K=nE^\\circ/0.0592$。MnO<sub>4</sub><sup>−</sup>/Fe<sup>2+</sup> は $E^\\circ=1.51-0.77=0.74$ V、$n=5$ で $\\log K\\approx62$。I<sub>2</sub> と SO<sub>2</sub> は $0.54-0.17=0.37$ V、$n=2$ で $\\log K\\approx12.5$。どちらも完全に進みます。<br>
<b>H<sub>2</sub>O<sub>2</sub> の二面性：</b>O の酸化数 −1 は、O<sub>2</sub>（0）と H<sub>2</sub>O（−2）のちょうど中間。中間の酸化数をもつ物質は、相手しだいでどちらにもなれます（SO<sub>2</sub> も同じ）。<br>
<b>NaH + H<sub>2</sub>O：</b>H<sup>−</sup>（−1）と H<sup>+</sup>（+1）が出会って H<sub>2</sub>（0）。酸化還元とも、極端に強い塩基 H<sup>−</sup>（H<sub>2</sub> の pKa は約 35）の酸塩基反応とも見られます。</div>
<h4>試験での使い方</h4>
<ol><li>酸化剤・還元剤それぞれの半反応式を4ステップで作る。</li>
<li>e<sup>−</sup> の数の最小公倍数で両式を何倍かして足す（e<sup>−</sup> を消す）。</li>
<li>イオン反応式に、相手のイオン（K<sup>+</sup>、SO<sub>4</sub><sup>2−</sup>、Cl<sup>−</sup> など）を両辺に同じ数だけ足して化学反応式にする。</li>
<li>H<sup>+</sup> の供給源は硫酸（塩酸は Cl<sup>−</sup> が酸化され、硝酸は自分が酸化剤なので使わない）。</li></ol>`
});

/* ================= r6 ハロゲンと硫黄 ================= */
const HAL = [['F₂', 'F⁻', 2.87, '#e8eaa0'], ['Cl₂', 'Cl⁻', 1.36, '#b9cf3e'], ['Br₂', 'Br⁻', 1.07, '#c0531a'], ['I₂', 'I⁻', .54, '#7a3b1c']];
function nh3y(T, P) { const K = Math.exp(-(-98500 - T * -220) / (8.314 * T)); let lo = 0, hi = .999999; for (let i = 0; i < 60; i++) { const x = (lo + hi) / 2, f = 4 * x * x * (4 - 2 * x) * (4 - 2 * x) / ((1 - x) * Math.pow(3 - 3 * x, 3) * P * P); if (f > K) hi = x; else lo = x; } const x = (lo + hi) / 2; return 2 * x / (4 - 2 * x); }
PDEEP.add('muki-r6', {
  t: 'ハロゲンの強さの順、SO₂ の二面性、アンモニア合成の条件はなぜそうなるのか',
  sims: [{
    h: 230, cap: 'ハロゲン（酸化剤）とハロゲン化物イオンを選びます。E° が高いハロゲンだけが、低いほうのイオンから電子を奪えます。1: F 2: Cl 3: Br 4: I。',
    params: [{ k: 'x', l: 'ハロゲン X₂', min: 1, max: 4, step: 1, v: 2 }, { k: 'y', l: 'イオン Y⁻', min: 1, max: 4, step: 1, v: 4 }],
    draw(g) {
      const { W, H, c } = g, X = HAL[g.p.x - 1], Yh = HAL[g.p.y - 1], ok = X[2] > Yh[2];
      ladder(g, { x: 22, y: 26, h: H - 50, top: 3, bot: .3, title: 'E°/V', items: HAL.map(h => ({ v: h[2], l: h[0] + '/' + h[1] + ' ' + h[2], col: h === X ? c.ng : h === Yh ? c.a2 : c.ink, b: h === X || h === Yh })) });
      const bx = W * .4, by = 40, bw = W * .56, bh = 120;
      const ph = etr(g, { x1: bx + bw * .22, x2: bx + bw * .78, y: by + 62, nr: 2, no: 1, er: 1, eo: 2, red: Yh[1], redP: '', ox: X[0], oxP: '2' + X[1], cr: '#7fb3e8', crP: 'rgba(0,0,0,0)', co: X[3], coP: '#e98aa6', rr: 15, ro: 19, gap: 40, per: 4, fail: !ok, hide: 1 });
      if (ok && ph > .9) ball(g, bx + bw * .22, by + 62, 18, Yh[3], Yh[0], { size: 11 });
      g.text(ok ? `${X[0]} + 2${Yh[1]} → 2${X[1]} + ${Yh[0]}` : (X === Yh ? '同じハロゲン：変化なし' : `${X[0]} + ${Yh[1]} → 反応しない`), W * .4 + bw / 2, H - 30, { al: 'center', size: 13, b: 1, col: ok ? c.fc : c.ng });
      g.text(ok ? `ΔE° = ${(X[2] - Yh[2]).toFixed(2)} V` : '', W * .4 + bw / 2, H - 12, { al: 'center', size: 12, col: c.mut });
    }
  }, {
    h: 250, cap: 'N₂ + 3H₂ ⇄ 2NH₃ の平衡時の NH₃ の割合（理想気体の近似）。圧力を上げるほど、温度を下げるほど多くなります。ただし低温では反応が遅い（オレンジの破線は速さの目安）ので、触媒を使い 400〜500℃ で妥協します。',
    params: [{ k: 'P', l: '圧力', min: 10, max: 400, step: 10, v: 200, u: 'atm' }],
    draw(g) {
      const { W, H, c } = g, P = g.p.P, Ax = g.axes({ x: 34, y: 18, w: W - 50, h: H - 50, xmin: 200, xmax: 700, ymax: 100, yl: 'NH₃ %' });
      [200, 300, 400, 500, 600, 700].forEach(v => g.text(v + '℃', Ax.X(v), H - 16, { al: 'center', size: 11, col: c.mut }));
      [25, 50, 75, 100].forEach(v => g.text(v, 30, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      fplot(g, Ax.X, Ax.Y, t => 100 * nh3y(t + 273, 10), 200, 700, c.line, 1.2, [3, 3]);
      fplot(g, Ax.X, Ax.Y, t => 100 * nh3y(t + 273, 1000), 200, 700, c.line, 1.2, [3, 3]);
      g.text('10 atm', Ax.X(330), Ax.Y(100 * nh3y(603, 10)) - 6, { size: 11, col: c.mut });
      g.text('1000 atm', Ax.X(600), Ax.Y(100 * nh3y(873, 1000)) - 6, { size: 11, col: c.mut });
      clip(g, Ax.X(200), Ax.Y(100), W, Ax.Y(0) - Ax.Y(100), () => fplot(g, Ax.X, Ax.Y, t => 4 * Math.exp(-100000 / 8.314 * (1 / (t + 273) - 1 / 723)), 200, 700, c.acc, 1.5, [6, 4]));
      fplot(g, Ax.X, Ax.Y, t => 100 * nh3y(t + 273, P), 200, 700, c.fc, 2.5);
      const t = 200 + 500 * ((g.t * .08) % 1), y = 100 * nh3y(t + 273, P);
      g.line(Ax.X(t), Ax.Y(0), Ax.X(t), Ax.Y(y), c.mut, 1, [2, 3]); g.circle(Ax.X(t), Ax.Y(y), 5, c.acc);
      g.text(`${Math.round(t)}℃・${P} atm：NH₃ ${y.toFixed(0)} %`, W - 14, 30, { al: 'right', size: 12, b: 1 });
    }
  }],
  b: `
<h4>ハロゲンの酸化力：F<sub>2</sub> ＞ Cl<sub>2</sub> ＞ Br<sub>2</sub> ＞ I<sub>2</sub></h4>
<p>ハロゲン単体は電子を1個ずつ受け取って X<sup>−</sup> になる酸化剤です。標準電極電位は F<sub>2</sub> 2.87、Cl<sub>2</sub> 1.36、Br<sub>2</sub> 1.07、I<sub>2</sub> 0.54 V。<b>上のハロゲンは、下のハロゲン化物イオンから電子を奪えます。</b></p>
<div class="eq">Cl<sub>2</sub> + 2KBr → 2KCl + Br<sub>2</sub><br>Br<sub>2</sub> + 2KI → 2KBr + I<sub>2</sub></div>
<sim0>
<div class="uni">
<b>なぜこの順か：</b>½X<sub>2</sub> → X<sup>−</sup>(aq) を「原子にばらす → 電子を受け取る → 水和する」に分けると、エンタルピーの合計はおよそ F −755、Cl −592、Br −548、I −481 kJ/mol。F は電子親和力こそ Cl より小さいものの、F–F 結合が弱く（159 kJ/mol、小さい原子どうしの非共有電子対の反発）、F<sup>−</sup> が小さいので水和エネルギーが非常に大きくなります。<br>
<b>F<sub>2</sub> だけが水を酸化する：</b>O<sub>2</sub>/H<sub>2</sub>O は 1.23 V。F<sub>2</sub>（2.87 V）なら 2F<sub>2</sub> + 2H<sub>2</sub>O → 4HF + O<sub>2</sub>。Cl<sub>2</sub>（1.36 V）もわずかに上ですが、O<sub>2</sub> を出す反応は遅く（過電圧）、実際には不均化（Cl<sub>2</sub> + H<sub>2</sub>O ⇄ HCl + HClO）が起こります。<br>
<b>H<sub>2</sub> + Cl<sub>2</sub> に光が要る理由：</b>光で Cl–Cl（243 kJ/mol）が切れて Cl· ができると、Cl· + H<sub>2</sub> → HCl + H·、H· + Cl<sub>2</sub> → HCl + Cl· の連鎖反応が爆発的に進みます。</div>
<h4>SO<sub>2</sub> は「真ん中の酸化数」だから両方になれる</h4>
<p>S の酸化数は H<sub>2</sub>S（−2）、S（0）、SO<sub>2</sub>（+4）、H<sub>2</sub>SO<sub>4</sub>（+6）。+4 は上にも下にも動けます。</p>
<div class="key">相手が強い酸化剤（H<sub>2</sub>O<sub>2</sub>）なら SO<sub>2</sub> は還元剤として +6 へ、相手が強い還元剤（H<sub>2</sub>S）なら酸化剤として 0 へ。<br>SO<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>−</sup> → S + 2H<sub>2</sub>O と H<sub>2</sub>S → S + 2H<sup>+</sup> + 2e<sup>−</sup>（×2）を足すと SO<sub>2</sub> + 2H<sub>2</sub>S → 3S + 2H<sub>2</sub>O。上下から同じ S（0）に集まる<b>逆不均化</b>です。</div>
<h4>ハーバー・ボッシュ法の条件</h4>
<p>N<sub>2</sub> + 3H<sub>2</sub> ⇄ 2NH<sub>3</sub> は発熱（−92 kJ）で、気体が 4 mol → 2 mol に減ります。ルシャトリエの原理では低温・高圧が有利。しかし N≡N（945 kJ/mol）を切るのは遅いので、Fe<sub>3</sub>O<sub>4</sub> を主成分とする触媒を使い、400〜500℃・数百気圧で妥協します。</p>
<sim1>
<div class="uni">
$\\Delta G^\\circ=\\Delta H^\\circ-T\\Delta S^\\circ$ で $\\Delta S^\\circ\\approx-0.20$ kJ/K（気体が減る）。25℃ では $K\\approx10^{5.8}$ と有利ですが、450℃ では $K_p$ が $10^{-4}$ 程度まで下がります。$K_p=\\dfrac{x_{\\mathrm{NH_3}}^2}{x_{\\mathrm{N_2}}x_{\\mathrm{H_2}}^3}\\cdot\\dfrac{1}{P^2}$ なので、全圧 $P$ を上げるとモル分率の比が $P^2$ に比例して大きくなります。</div>
<h4>試験での使い方</h4>
<ol><li>ハロゲンどうしは E° の順（F ＞ Cl ＞ Br ＞ I）で向きを決め、X<sub>2</sub> + 2Y<sup>−</sup> → 2X<sup>−</sup> + Y<sub>2</sub> の形に。</li>
<li>Na + Cl<sub>2</sub>、H<sub>2</sub> + Cl<sub>2</sub> は電子の数をそろえるだけ（Na は1個、Cl<sub>2</sub> は2個）。</li>
<li>SO<sub>2</sub> は相手を見て、酸化剤なら S、還元剤なら SO<sub>4</sub><sup>2−</sup> の半反応式を使う。</li>
<li>平衡の条件は「発熱か吸熱か」「気体の物質量が増えるか減るか」の2つで判断する。</li></ol>`
});

/* ================= r7 銅・銀・塩素 ================= */
PDEEP.add('muki-r7', {
  t: '銅や銀はなぜ硝酸や熱濃硫酸には溶け、濃さで出る気体が変わるのか',
  sims: [{
    h: 240, cap: 'MnO₂ + 4HCl の向きをネルンストの式で見ます。HCl が薄いと MnO₂ の電位（赤）が Cl₂ の電位（緑）より低く、反応しません。約 5 mol/L より濃く、温度が高いほど赤が上回り、Cl₂ が出ます（E° の温度変化は無視）。',
    params: [{ k: 'c', l: 'HCl の濃さ', min: .5, max: 12, step: .5, v: 12, u: 'mol/L' }, { k: 'T', l: '温度', min: 25, max: 100, step: 5, v: 80, u: '℃' }],
    draw(g) {
      const { W, H, c } = g, k = .0592 * (g.p.T + 273) / 298, E1 = l => 1.23 + 2 * k * l, E2 = l => 1.36 - k * l, lc = Math.log10(g.p.c);
      const Ax = g.axes({ x: 36, y: 18, w: W - 150, h: H - 52, xmin: -1, xmax: 1.2, ymin: 1.0, ymax: 1.6, yl: 'E/V' });
      [[-1, '0.1'], [0, '1'], [1, '10']].forEach(q => g.text(q[1], Ax.X(q[0]), H - 18, { al: 'center', size: 11, col: c.mut }));
      g.text('HCl mol/L', Ax.X(1.2), H - 4, { al: 'right', size: 11, col: c.mut });
      [1.1, 1.3, 1.5].forEach(v => g.text(v.toFixed(1), 32, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      fplot(g, Ax.X, Ax.Y, E1, -1, 1.2, c.ng, 2.5); fplot(g, Ax.X, Ax.Y, E2, -1, 1.2, c.a3, 2.5);
      g.text('MnO₂/Mn²⁺', Ax.X(-.95), Ax.Y(E1(-.95)) + 14, { size: 11, col: c.ng, b: 1 }); g.text('Cl₂/Cl⁻', Ax.X(-.95), Ax.Y(E2(-.95)) - 6, { size: 11, col: c.a3, b: 1 });
      g.line(Ax.X(lc), Ax.Y(1), Ax.X(lc), Ax.Y(1.6), c.mut, 1, [3, 3]); g.circle(Ax.X(lc), Ax.Y(E1(lc)), 4.5, c.ng); g.circle(Ax.X(lc), Ax.Y(E2(lc)), 4.5, c.a3);
      const d = E1(lc) - E2(lc), bx = W - 96, by = 70;
      const ly = beaker(g, bx, by, 80, 100, '#e9e3cf', .6); for (let i = 0; i < 6; i++) g.circle(bx + 14 + i * 10, by + 94, 4, '#333', null);
      if (d > 0) { bubbles(g, bx + 6, 68, by + 92, ly + 2, Math.min(16, 4 + Math.round(d * 160)), '#9fb32a', 1.3, 5); A(g, .35, () => g.rect(bx + 2, by - 20, 76, 18, '#c8d86a')); }
      g.text(`ΔE = ${d >= 0 ? '+' : ''}${d.toFixed(3)} V`, bx + 40, by - 34, { al: 'center', size: 12, b: 1, col: d > 0 ? c.ok : c.ng });
      g.text(d > 0 ? 'Cl₂ 発生' : '反応しない', bx + 40, by + 124, { al: 'center', size: 12, b: 1, col: d > 0 ? c.ok : c.ng });
    }
  }, {
    h: 220, cap: '銅と硝酸。希硝酸では NO₃⁻ 1個が e⁻ を3個受け取って NO に、濃硝酸では1個だけ受け取って NO₂ になります。1: 希硝酸 2: 濃硝酸。',
    params: [{ k: 'n', l: '硝酸', min: 1, max: 2, step: 1, v: 1 }],
    draw(g) {
      const { W, H, c } = g, dil = g.p.n === 1;
      const ph = etr(g, { x1: W * .2, x2: W * .62, y: 88, nr: dil ? 3 : 1, no: 2, er: 2, eo: dil ? 3 : 1, red: 'Cu', redP: 'Cu²⁺', ox: 'NO₃⁻', oxP: dil ? 'NO' : 'NO₂', cr: '#c87533', crP: '#4aa3df', co: '#f0f0f0', coP: dil ? '#f7f7f7' : '#b5541c', gap: 40, per: 5 });
      const gx = W * .87; for (let i = 0; i < 6; i++) { const s = ((g.t * .5 + i / 6) % 1), y = 130 - 100 * s; g.circle(gx + 6 * Math.sin(i * 2 + g.t), y, 5, dil ? (s > .6 ? '#c0632a' : 'rgba(0,0,0,0)') : '#b5541c', c.mut, 1); }
      g.text(dil ? '無色→赤褐色' : '赤褐色', gx, 148, { al: 'center', size: 11, col: c.mut });
      g.text(dil ? '3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O' : 'Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O', W / 2, H - 34, { al: 'center', size: 13, b: 1, col: c.fc });
      g.text(dil ? 'e⁻：2×3 ＝ 3×2' : 'e⁻：2×1 ＝ 1×2', W / 2, H - 14, { al: 'center', size: 12, col: c.mut });
    }
  }],
  b: `
<h4>H<sup>+</sup> では銅を酸化できない</h4>
<p>E°(Cu<sup>2+</sup>/Cu) = +0.34 V、E°(Ag<sup>+</sup>/Ag) = +0.80 V は、E°(H<sup>+</sup>/H<sub>2</sub>) = 0 V より高いので、塩酸や希硫酸の H<sup>+</sup> は電子を奪えません。H<sup>+</sup> より強い酸化剤が必要です。</p>
<div class="eq">NO<sub>3</sub><sup>−</sup> + 4H<sup>+</sup> + 3e<sup>−</sup> → NO + 2H<sub>2</sub>O（希硝酸）<br>NO<sub>3</sub><sup>−</sup> + 2H<sup>+</sup> + e<sup>−</sup> → NO<sub>2</sub> + H<sub>2</sub>O（濃硝酸）<br>H<sub>2</sub>SO<sub>4</sub> + 2H<sup>+</sup> + 2e<sup>−</sup> → SO<sub>2</sub> + 2H<sub>2</sub>O（熱濃硫酸）</div>
<h4>例：銅と希硝酸</h4>
<p>Cu → Cu<sup>2+</sup> + 2e<sup>−</sup>（×3）と NO<sub>3</sub><sup>−</sup> の式（×2）を足すと 3Cu + 2NO<sub>3</sub><sup>−</sup> + 8H<sup>+</sup> → 3Cu<sup>2+</sup> + 2NO + 4H<sub>2</sub>O。Cu<sup>2+</sup> の相手として NO<sub>3</sub><sup>−</sup> を6個足すと 3Cu + 8HNO<sub>3</sub> → 3Cu(NO<sub>3</sub>)<sub>2</sub> + 2NO + 4H<sub>2</sub>O。</p>
<div class="key">硝酸には2つの役割があります。8個のうち<b>2個は酸化剤</b>（NO になる）、<b>6個は酸</b>（Cu(NO<sub>3</sub>)<sub>2</sub> の陰イオンになる）。係数 3・8・3・2・4 は暗記ではなく電子の数 2×3＝3×2 から出ます。</div>
<sim1>
<h4>なぜ濃いと NO<sub>2</sub>、薄いと NO なのか</h4>
<p>NO<sub>2</sub> と NO は 3NO<sub>2</sub> + H<sub>2</sub>O ⇄ 2HNO<sub>3</sub> + NO の関係で結ばれています。HNO<sub>3</sub> が多く水が少ない濃硝酸では平衡が左へ寄って NO<sub>2</sub> が、水の多い希硝酸では右へ寄って NO が主に出ます。</p>
<h4>熱濃硫酸：条件で電位を押し上げる</h4>
<div class="uni">
<b>ネルンストの式：</b>$E=E^\\circ-\\dfrac{0.0592}{n}\\log\\dfrac{[\\text{還元形}]}{[\\text{酸化形}][\\mathrm{H^+}]^m}$（25℃）。<br>
SO<sub>4</sub><sup>2−</sup>/SO<sub>2</sub> の E° は 0.17 V で Cu（0.34 V）より低いのに銅が溶けるのは、濃硫酸では H<sup>+</sup> の活量が非常に大きく水が少ないこと、SO<sub>2</sub> が気体で逃げること、生じた CuSO<sub>4</sub> が濃硫酸に溶けず白い固体として出ることで、電位差が逆転するからです。加熱は速さを上げます。<br>
<b>MnO<sub>2</sub> + 4HCl も同じ：</b>E°(MnO<sub>2</sub>/Mn<sup>2+</sup>) = 1.23 V は E°(Cl<sub>2</sub>/Cl<sup>−</sup>) = 1.36 V より低く、標準状態では進みません。$[\\mathrm{H^+}]=[\\mathrm{Cl^-}]=c$ とすると電位差は $-0.13+0.178\\log c$（V）で、$c$ が約 5 mol/L を超えると正になります。濃塩酸を使い、加熱して Cl<sub>2</sub> を追い出すのはこのためです。</div>
<sim0>
<p>MnO<sub>2</sub> + 4H<sup>+</sup> + 2e<sup>−</sup> → Mn<sup>2+</sup> + 2H<sub>2</sub>O と 2Cl<sup>−</sup> → Cl<sub>2</sub> + 2e<sup>−</sup> を足し、Mn<sup>2+</sup> の相手 2Cl<sup>−</sup> を加えると MnO<sub>2</sub> + 4HCl → MnCl<sub>2</sub> + Cl<sub>2</sub> + 2H<sub>2</sub>O。Mn は +4 → +2 なので MnO<sub>2</sub> は触媒ではなく酸化剤です。</p>
<p>さらし粉では ClO<sup>−</sup>（+1）と Cl<sup>−</sup>（−1）が Cl<sub>2</sub>（0）に集まります（ClO<sup>−</sup> + Cl<sup>−</sup> + 2H<sup>+</sup> → Cl<sub>2</sub> + H<sub>2</sub>O）。E°(HClO/Cl<sub>2</sub>) = 1.63 V が 1.36 V より十分高いので、加熱なしで進みます。</p>
<h4>試験での使い方</h4>
<ol><li>金属 → 金属イオン + ne<sup>−</sup> と、酸化剤の半反応式（希硝酸 3e<sup>−</sup>、濃硝酸 1e<sup>−</sup>、熱濃硫酸 2e<sup>−</sup>）を書く。</li>
<li>e<sup>−</sup> をそろえて足し、金属イオンの相手の陰イオン（NO<sub>3</sub><sup>−</sup>、SO<sub>4</sub><sup>2−</sup>、Cl<sup>−</sup>）を両辺に足す。</li>
<li>酸の総数＝酸化剤として使う分＋塩の陰イオンになる分、と確かめる。</li></ol>`
});

/* ================= r8 製錬と還元 ================= */
const ZnG = T => T < 1180 ? -696 + .201 * T : -696 + .201 * 1180 + .395 * (T - 1180);
const ELL = [['CuO', T => -314 + .186 * T, '#c0392b'], ['Fe₂O₃', T => -544 + .168 * T, '#8e44ad'], ['ZnO', ZnG, '#2980b9'], ['H₂O', T => -484 + .089 * T, '#16a085'], ['CO→CO₂', T => -566 + .173 * T, '#d35400'], ['C→CO₂', T => -394 - .003 * T, '#7f8c8d'], ['C→CO', T => -221 - .179 * T, '#27ae60'], ['SiO₂', T => -911 + .18 * T, '#b7950b'], ['Al₂O₃', T => -1117 + .209 * T, '#5d6d7e']];
PDEEP.add('muki-r8', {
  t: 'どの還元剤でどの金属を取り出せるかは、なぜエリンガム図で決まるのか',
  sims: [{
    h: 270, cap: 'エリンガム図（O₂ 1 mol あたりの酸化物の生成の ΔG°）。還元剤（太線）より上にある酸化物は、その温度で還元できます。C（→CO）の線だけが右下がりなので、高温ほど強い還元剤になります。1: C→CO 2: CO 3: H₂ 4: Al。',
    params: [{ k: 'r', l: '還元剤', min: 1, max: 4, step: 1, v: 1 }, { k: 'T', l: '温度', min: 0, max: 2000, step: 50, v: 1000, u: '℃' }],
    draw(g) {
      const { W, H, c } = g, Tc = g.p.T, TK = Tc + 273, R = ELL[[6, 4, 3, 8][g.p.r - 1]], Ax = g.axes({ x: 36, y: 34, w: W - 104, h: H - 64, xmin: 0, xmax: 2000, ymin: -1150, ymax: 0 });
      [0, 1000, 2000].forEach(v => g.text(v + '℃', Ax.X(v), H - 14, { al: 'center', size: 11, col: c.mut }));
      [-1000, -500, 0].forEach(v => g.text(v, 32, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      const oxs = ['CuO', 'Fe₂O₃', 'ZnO', 'SiO₂', 'Al₂O₃'], can = [];
      clip(g, Ax.X(0), Ax.Y(0), Ax.X(2000) - Ax.X(0), Ax.Y(-1150) - Ax.Y(0), () => ELL.forEach(e => fplot(g, Ax.X, Ax.Y, t => e[1](t + 273), 0, 2000, e[2], e === R ? 4 : 1.5)));
      const labs = ELL.map(e => ({ e, y: Ax.Y(cl(e[1](2273), -1150, 0)) })).sort((a, b) => a.y - b.y);
      labs.forEach((l, k) => { if (k && l.y < labs[k - 1].y + 12) l.y = labs[k - 1].y + 12; g.text(l.e[0], Ax.X(2000) + 4, l.y + 4, { size: 11, col: l.e[2], b: l.e === R }); });
      g.line(Ax.X(Tc), Ax.Y(0), Ax.X(Tc), Ax.Y(-1150), c.ink, 1, [3, 3]);
      const rv = R[1](TK);
      ELL.filter(e => oxs.includes(e[0]) && e !== R).forEach(e => { const v = e[1](TK), ok = v > rv; if (v < 0) g.circle(Ax.X(Tc), Ax.Y(v), 4.5, ok ? c.ok : c.ng); if (ok) can.push(e[0]); });
      if (can.length) { const tgt = ELL.find(e => e[0] === can[Math.floor(g.t / 2) % can.length]), v = Math.min(0, tgt[1](TK)), s = ease((g.t % 2) / 1.6); ball(g, Ax.X(Tc) + 10, lerp(Ax.Y(v), Ax.Y(rv), s), 7, '#e0533a', 'O', { size: 9 }); }
      g.text(`${Tc}℃・${R[0]}で還元できる：`, 8, 14, { size: 12, b: 1 });
      g.text(can.length ? can.join('、') : 'なし', 8, 29, { size: 12, b: 1, col: can.length ? c.ok : c.ng });
    }
  }, {
    h: 220, cap: 'ブドワール平衡 C + CO₂ ⇄ 2CO（1 atm）。吸熱で気体が増える反応なので、高温ほど CO が多くなります。製錬の炉の中で、炭素から主にできるのが CO なのはこのためです。',
    draw(g) {
      const { W, H, c } = g, xco = T => { const K = Math.exp(-(172000 - T * 176) / (8.314 * T)); return (-K + Math.sqrt(K * K + 4 * K)) / 2; };
      const Ax = g.axes({ x: 34, y: 16, w: W - 130, h: H - 46, xmin: 400, xmax: 1200, ymax: 1, yl: 'CO の割合' });
      [400, 800, 1200].forEach(v => g.text(v + '℃', Ax.X(v), H - 14, { al: 'center', size: 11, col: c.mut }));
      fplot(g, Ax.X, Ax.Y, t => xco(t + 273), 400, 1200, c.fc, 2.5);
      const t = 400 + 800 * ((g.t * .1) % 1), x = xco(t + 273); g.circle(Ax.X(t), Ax.Y(x), 5, c.acc);
      g.text(`${Math.round(t)}℃　CO ${Math.round(x * 100)} %`, Ax.X(800), 30, { al: 'center', size: 12, b: 1 });
      const bx = W - 84, by = 40, n = 24, nco = Math.round(n * x);
      g.rect(bx, by, 72, 110, null, c.ink);
      for (let i = 0; i < n; i++) { const px = bx + 10 + 52 * rnd(i * 3) + 5 * Math.sin(g.t * 2 + i), py = by + 10 + 78 * rnd(i * 7) + 5 * Math.cos(g.t * 1.6 + i); if (i < nco) { g.circle(px, py, 3.5, '#333', null); g.circle(px + 5, py, 3.5, '#e0533a', null); } else { g.circle(px - 5, py, 3, '#e0533a', null); g.circle(px, py, 3.5, '#333', null); g.circle(px + 5, py, 3, '#e0533a', null); } }
      A(g, .7, () => g.rect(bx + 1, by + 96, 70, 13, '#333'));
      g.text('CO   CO₂', bx + 36, by + 128, { al: 'center', size: 11, col: c.mut });
    }
  }],
  b: `
<h4>還元 ＝ 酸素の奪い合い</h4>
<p>酸化物 MO を還元剤 R で還元する反応は、2つの酸化物の生成反応の差として書けます。</p>
<div class="eq">2R + O<sub>2</sub> → 2RO（ΔG<sub>R</sub>）<br>2M + O<sub>2</sub> → 2MO（ΔG<sub>M</sub>）<br>2MO + 2R → 2M + 2RO（ΔG = ΔG<sub>R</sub> − ΔG<sub>M</sub>）</div>
<div class="key">O<sub>2</sub> 1 mol あたりの生成の ΔG° を温度に対して描いたのがエリンガム図です。<b>下にある線の物質ほど酸素と強く結びつき、上にある線の酸化物を還元できます。</b></div>
<sim0>
<h4>線の傾き ＝ −ΔS：気体が減ると右上がり</h4>
<p>$\\Delta G^\\circ=\\Delta H^\\circ-T\\Delta S^\\circ$ なので、傾きは $-\\Delta S^\\circ$。2M(固) + O<sub>2</sub> → 2MO(固) では気体の O<sub>2</sub> が消えて $\\Delta S^\\circ\\approx-0.2$ kJ/K、線は右上がりになります。C + O<sub>2</sub> → CO<sub>2</sub> は気体 1 mol → 1 mol でほぼ水平、2C + O<sub>2</sub> → 2CO は 1 mol → 2 mol で<b>右下がり</b>。</p>
<p>だから高温にすると炭素はどの酸化物にもいつか勝ちます。ZnO は約 950℃、SiO<sub>2</sub> は約 1650℃ で C の線より上になり、生成物は CO です（ZnO + C → Zn + CO、SiO<sub>2</sub> + 2C → Si + 2CO）。</p>
<sim1>
<div class="uni">
<b>数値で：</b>2C + O<sub>2</sub> → 2CO は $\\Delta G^\\circ\\approx-221-0.179T$、4/3Al + O<sub>2</sub> → 2/3Al<sub>2</sub>O<sub>3</sub> は $-1117+0.209T$（kJ、$T$ は K）。O<sub>2</sub> の標準エントロピー 205 J/(K·mol) が、どの金属でも傾きがほぼ同じになる理由です。<br>
<b>ブドワール反応：</b>C + CO<sub>2</sub> → 2CO は $\\Delta H^\\circ=+172$ kJ、$\\Delta S^\\circ=+176$ J/K で、約 700℃ 以上で $K>1$。<br>
<b>テルミット：</b>Al の線は Fe<sub>2</sub>O<sub>3</sub> よりはるかに下で、Fe<sub>2</sub>O<sub>3</sub> + 2Al → 2Fe + Al<sub>2</sub>O<sub>3</sub> の $\\Delta H^\\circ\\approx-850$ kJ。鉄の融点（1538℃）を超える熱が出ます。</div>
<h4>電子の数でも確かめる</h4>
<ul><li>Fe<sub>2</sub>O<sub>3</sub> + 3CO：Fe は +3 → 0 で 3e<sup>−</sup>×2 ＝ 6e<sup>−</sup>、CO → CO<sub>2</sub> は C が +2 → +4 で 2e<sup>−</sup>。だから CO は3個。</li>
<li>Cu<sub>2</sub>S + O<sub>2</sub>：S が −2 → +4 で 6e<sup>−</sup> を出し、Cu<sup>+</sup> 2個が 2e<sup>−</sup>、O<sub>2</sub> が 4e<sup>−</sup> を受け取る。6 ＝ 2 + 4 で 1:1 → 2Cu + SO<sub>2</sub>。</li>
<li>リンの製法：SiO<sub>2</sub>（揮発しにくい酸性酸化物）が Ca<sup>2+</sup> を CaSiO<sub>3</sub> として引き取り、P<sub>4</sub>O<sub>10</sub> を追い出す（濃硫酸が HCl を追い出すのと同じ型）。次に P が +5 → 0（5e<sup>−</sup>×2）、C → CO（2e<sup>−</sup>×5）で、係数 3・5・3・5・2 が出ます。</li></ul>
<h4>試験での使い方</h4>
<ol><li>何が酸素を受け取るか（C、CO、H<sub>2</sub>、Al）を決め、O の移動数で係数をそろえる。</li>
<li>高温の C から出る気体は CO（問題文に CO<sub>2</sub> とない限り）。</li>
<li>迷ったら酸化数の変化から e<sup>−</sup> の数をそろえて検算する。</li></ol>`
});

/* ================= r9 酸素との反応 ================= */
const FUEL = [['CH₄', [['C', -4, 4, 1]], 'CH₄ + 2O₂ → CO₂ + 2H₂O'], ['H₂S', [['S', -2, 4, 1]], '2H₂S + 3O₂ → 2SO₂ + 2H₂O'], ['FeS₂', [['Fe', 2, 3, 1], ['S', -1, 4, 2]], '4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂'], ['ZnS', [['S', -2, 4, 1]], '2ZnS + 3O₂ → 2ZnO + 2SO₂'], ['NH₃（Pt 触媒）', [['N', -3, 2, 1]], '4NH₃ + 5O₂ → 4NO + 6H₂O'], ['Al', [['Al', 0, 3, 1]], '4Al + 3O₂ → 2Al₂O₃'], ['P', [['P', 0, 5, 1]], '4P + 5O₂ → P₄O₁₀']];
function so3X(T, cat) { const K = Math.exp(-(-198000 + 188 * T) / (8.314 * T)); let lo = 0, hi = .99999; for (let i = 0; i < 50; i++) { const x = (lo + hi) / 2, f = x * x * (100 - 3.5 * x) / ((1 - x) * (1 - x) * (11 - 3.5 * x)); if (f > K) hi = x; else lo = x; } const xe = (lo + hi) / 2; if (cat == null) return xe; const kt = (cat ? 3 : .003) * Math.exp(-90000 / 8.314 * (1 / T - 1 / 723)); return xe * (1 - Math.exp(-kt)); }
PDEEP.add('muki-r9', {
  t: '燃焼で何ができるかは何で決まり、O₂ の係数はどう決まるのか',
  sims: [{
    h: 250, cap: '燃える物質を選ぶと、1分子（1原子）が出す電子の数が積み上がり、O₂ 1分子が 4e⁻ ずつ受け取っていきます。e⁻ の合計 ÷ 4 が O₂ の係数。分数なら全体を何倍かします。',
    params: [{ k: 'f', l: '物質', min: 1, max: 7, step: 1, v: 3 }],
    draw(g) {
      const { W, H, c } = g, F = FUEL[g.p.f - 1], sg = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
      g.text(F[0] + ' が出す電子', 12, 22, { size: 14, b: 1, col: c.fc });
      let tot = 0; F[1].forEach((q, i) => { const e = (q[2] - q[1]) * q[3]; tot += e; g.text(`${q[0]}：${sg(q[1])} → ${sg(q[2])}　${q[2] - q[1]}e⁻${q[3] > 1 ? ' × ' + q[3] : ''} = ${e}e⁻`, 12, 46 + i * 20, { size: 12 }); });
      const per = Math.max(5, tot * .45 + 2.5), ph = g.t % per, nshow = Math.min(tot, Math.floor(ph / .35)), bs = Math.min(22, (W - 24) / tot), y0 = 104;
      for (let i = 0; i < tot; i++) { const x = 12 + i * bs; g.rect(x, y0, bs - 3, 18, null, c.line); if (i < nshow) { g.rect(x, y0, bs - 3, 18, c.acc); g.text('e', x + (bs - 3) / 2, y0 + 13, { al: 'center', size: 11, b: 1, col: '#fff' }); } }
      for (let k = 0; k * 4 < tot; k++) { const x = 12 + k * 4 * bs, w = Math.min(4, tot - 4 * k) * bs - 3, full = nshow >= Math.min(tot, 4 * k + 4); g.line(x, y0 + 24, x + w, y0 + 24, full ? c.a2 : c.line, 2); if (full) pill(g, x + w / 2, y0 + 40, Math.min(46, w), 20, '#7fb3e8', Math.min(4, tot - 4 * k) < 4 ? '¼×' + (tot - 4 * k) : 'O₂', { size: 11 }); }
      g.text(`合計 ${tot}e⁻ → O₂ は ${tot}/4 ＝ ${(tot / 4).toString()} 個`, 12, 186, { size: 13, b: 1 });
      if (ph > tot * .35 + .6) g.text(F[2], W / 2, 222, { al: 'center', size: 14, b: 1, col: c.fc });
    }
  }, {
    h: 240, cap: '接触法 2SO₂ + O₂ ⇄ 2SO₃（SO₂ 7%・O₂ 11% の原料、1 atm）。灰色の線は平衡で到達できる転化率、太線は一定時間で実際に進む転化率。高温は平衡で不利、低温は遅すぎるので、触媒（V₂O₅）を使っておよそ 450〜500℃ が最適になります。1: 触媒あり 2: なし。',
    params: [{ k: 'k', l: '触媒', min: 1, max: 2, step: 1, v: 1 }],
    draw(g) {
      const { W, H, c } = g, cat = g.p.k === 1, Ax = g.axes({ x: 34, y: 20, w: W - 50, h: H - 52, xmin: 300, xmax: 900, ymax: 1, yl: 'SO₂ の転化率' });
      [300, 500, 700, 900].forEach(v => g.text(v + '℃', Ax.X(v), H - 16, { al: 'center', size: 11, col: c.mut }));
      [.5, 1].forEach(v => g.text(v * 100 + '%', 30, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      fplot(g, Ax.X, Ax.Y, t => so3X(t + 273), 300, 900, c.mut, 1.5, [5, 4]);
      fplot(g, Ax.X, Ax.Y, t => so3X(t + 273, cat), 300, 900, c.fc, 2.5);
      const t = 300 + 600 * ((g.t * .08) % 1), x = so3X(t + 273, cat), xe = so3X(t + 273);
      g.circle(Ax.X(t), Ax.Y(xe), 4, c.mut); g.circle(Ax.X(t), Ax.Y(x), 5.5, c.acc);
      g.text(`${Math.round(t)}℃　平衡 ${Math.round(xe * 100)}%　実際 ${Math.round(x * 100)}%`, W - 12, 34, { al: 'right', size: 12, b: 1 });
    }
  }],
  b: `
<h4>燃焼 ＝ O<sub>2</sub> が 4 個の電子を受け取る反応</h4>
<div class="eq">O<sub>2</sub> + 4e<sup>−</sup> → 2O<sup>2−</sup></div>
<p>燃える物質の各元素は、ふつう最も安定な酸化数まで酸化されます。H → +1（H<sub>2</sub>O）、C → +4（CO<sub>2</sub>）、S → +4（SO<sub>2</sub>）、P → +5（P<sub>4</sub>O<sub>10</sub>）、Na・Mg・Al・Zn はいつものイオンの電荷、Fe は +3（Fe<sub>2</sub>O<sub>3</sub>）。</p>
<div class="key"><b>O<sub>2</sub> の係数 ＝ 燃える物質が出す電子の数 ÷ 4。</b>FeS<sub>2</sub> なら Fe が +2 → +3 で 1e<sup>−</sup>、S が −1 → +4 で 5e<sup>−</sup>×2、合計 11e<sup>−</sup>。O<sub>2</sub> は 11/4 個なので全体を4倍して 4FeS<sub>2</sub> + 11O<sub>2</sub> → 2Fe<sub>2</sub>O<sub>3</sub> + 8SO<sub>2</sub>。</div>
<sim0>
<p>酸素原子だけで合わせる方法（O 以外の元素を先にそろえ、最後に O<sub>2</sub>）でも同じ答えになりますが、電子で数えると FeS<sub>2</sub> のような複雑な物質でも一発で決まります。</p>
<h4>なぜ SO<sub>3</sub> にならないのか</h4>
<p>2SO<sub>2</sub> + O<sub>2</sub> ⇄ 2SO<sub>3</sub> は発熱（$\\Delta H^\\circ\\approx-198$ kJ）で気体が減る（$\\Delta S^\\circ\\approx-188$ J/K）反応です。$K=1$ になるのは約 780℃。炎の中のような高温では平衡が SO<sub>2</sub> 側に寄り、低温では平衡は有利でも反応が遅すぎます。そこで接触法では V<sub>2</sub>O<sub>5</sub> 触媒を使います。</p>
<sim1>
<div class="uni">
<b>NH<sub>3</sub> の燃焼は「速さ」で生成物を選ぶ：</b>熱力学だけなら 4NH<sub>3</sub> + 3O<sub>2</sub> → 2N<sub>2</sub> + 6H<sub>2</sub>O（$\\Delta G^\\circ\\approx-1306$ kJ）のほうが 4NH<sub>3</sub> + 5O<sub>2</sub> → 4NO + 6H<sub>2</sub>O（約 −960 kJ）より有利です。白金網に数ミリ秒だけ触れさせると NO ができる道筋だけが速く進みます（速度論的支配）。<br>
<b>2NO + O<sub>2</sub> → 2NO<sub>2</sub>：</b>$\\Delta G^\\circ\\approx-71$ kJ で常温でも速い。速度式は $v=k[\\mathrm{NO}]^2[\\mathrm{O_2}]$ で、温度を上げるとかえって遅くなる珍しい反応です。<br>
<b>Al が空気中でさびきらない理由：</b>Al<sub>2</sub>O<sub>3</sub> の体積はもとの Al の約 1.3 倍（ピリング・ベッドワース比）で、すき間のない膜になり酸素を通しません。</div>
<h4>試験での使い方</h4>
<ol><li>各元素の燃焼後の形を決める（C→CO<sub>2</sub>、H→H<sub>2</sub>O、S→SO<sub>2</sub>、N→N<sub>2</sub>（Pt 触媒なら NO））。</li>
<li>酸化数の上昇の合計（出す e<sup>−</sup>）を数え、4 で割って O<sub>2</sub> の数に。</li>
<li>分数なら全体を整数倍。炭化水素 C<sub>n</sub>H<sub>2n+2</sub> なら CO<sub>2</sub> が $n$、H<sub>2</sub>O が $n+1$。</li></ol>`
});

/* ================= r10 自己酸化還元 ================= */
const FRA = { '-1': -1.36, '0': 0, '1': 1.63, '5': 7.34, '7': 9.76 }, FRB = { '-1': -1.36, '0': 0, '1': .42, '5': 2.36, '7': 3.12 };
PDEEP.add('muki-r10', {
  t: '同じ物質が酸化剤と還元剤を兼ねる反応（不均化）は、なぜ起こるのか',
  sims: [{
    h: 260, cap: '塩素のフロスト図（縦軸は酸化数×E°、低いほど安定）。Cl₂（酸化数0）が、両隣の Cl⁻ と HClO/ClO⁻ を結ぶ線より上にあると不均化し、下にあると逆に両隣から Cl₂ ができます（逆不均化）。pH を動かすと切り替わります。',
    params: [{ k: 'pH', l: 'pH', min: 0, max: 14, step: 1, v: 14 }],
    draw(g) {
      const { W, H, c } = g, f = g.p.pH / 14, N = [-1, 0, 1, 5, 7], v = n => lerp(FRA[n], FRB[n], f);
      const Ax = g.axes({ x: 34, y: 34, w: W - 60, h: H - 64, xmin: -1.5, xmax: 7.5, ymin: -2, ymax: 10, yl: 'N·E°/V' });
      N.forEach(n => g.text((n > 0 ? '+' : '') + n, Ax.X(n), H - 14, { al: 'center', size: 11, col: c.mut }));
      [0, 5, 10].forEach(y => g.text(y, 30, Ax.Y(y) + 4, { al: 'right', size: 11, col: c.mut }));
      g.poly(N.map(n => [Ax.X(n), Ax.Y(v(n))]), c.fc, 2);
      const nm = { '-1': 'Cl⁻', '0': 'Cl₂', '1': f < .5 ? 'HClO' : 'ClO⁻', '5': 'ClO₃⁻', '7': 'ClO₄⁻' };
      N.forEach(n => { g.circle(Ax.X(n), Ax.Y(v(n)), 4.5, c.fc); g.text(nm[n], Ax.X(n) + (n === 7 ? -6 : 6), Ax.Y(v(n)) - 8, { size: 11, b: 1, al: n === 7 ? 'right' : 'left' }); });
      const mid = (v(-1) + v(1)) / 2, disp = mid < 0;
      g.line(Ax.X(-1), Ax.Y(v(-1)), Ax.X(1), Ax.Y(v(1)), c.acc, 1.5, [4, 3]);
      const s = ease((g.t % 3) / 2.2);
      if (disp) { ball(g, lerp(Ax.X(0), Ax.X(-1), s), lerp(Ax.Y(0), Ax.Y(v(-1)), s), 7, '#b9cf3e', 'Cl', { size: 9 }); ball(g, lerp(Ax.X(0), Ax.X(1), s), lerp(Ax.Y(0), Ax.Y(v(1)), s), 7, '#b9cf3e', 'Cl', { size: 9 }); }
      else { ball(g, lerp(Ax.X(-1), Ax.X(0), s), lerp(Ax.Y(v(-1)), Ax.Y(0), s), 7, '#b9cf3e', 'Cl', { size: 9 }); ball(g, lerp(Ax.X(1), Ax.X(0), s), lerp(Ax.Y(v(1)), Ax.Y(0), s), 7, '#b9cf3e', 'Cl', { size: 9 }); }
      g.text(disp ? 'Cl₂ は線より上 → 不均化（Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O）' : 'Cl₂ は線より下 → 逆不均化（HClO + Cl⁻ + H⁺ → Cl₂ + H₂O）', W / 2, 16, { al: 'center', size: 11, b: 1, col: disp ? c.ng : c.a3 });
    }
  }, {
    h: 220, cap: '2H₂O₂ → 2H₂O + O₂ の O₂ 発生量。熱力学的には大きく進む反応（ΔG° ≈ −210 kJ）でも、触媒がないと遅くてほとんど泡が出ません。MnO₂ は活性化エネルギーを下げるだけで、自身は変化しません（ここでは 75 → 50 kJ/mol とした）。1: MnO₂ あり 2: なし。',
    params: [{ k: 'k', l: '触媒', min: 1, max: 2, step: 1, v: 1 }, { k: 'T', l: '温度', min: 20, max: 60, step: 5, v: 25, u: '℃' }],
    draw(g) {
      const { W, H, c } = g, cat = g.p.k === 1, T = g.p.T + 273, k = cat ? .25 * Math.exp(-50000 / 8.314 * (1 / T - 1 / 298)) : 1e-5 * Math.exp(-75000 / 8.314 * (1 / T - 1 / 298));
      const t = g.t % 22, Ax = g.axes({ x: 34, y: 18, w: W - 140, h: H - 48, xmax: 20, ymax: 1, xl: '時間', yl: 'O₂ の量' });
      fplot(g, Ax.X, Ax.Y, x => 1 - Math.exp(-k * x), 0, Math.min(t, 20), c.fc, 2.5);
      const bx = W - 92, by = 60, ly = beaker(g, bx, by, 76, 110, '#dff1fb', .7);
      if (cat) for (let i = 0; i < 6; i++) g.circle(bx + 12 + i * 10, by + 104, 3.5, '#333', null);
      bubbles(g, bx + 6, 64, by + 100, ly + 3, Math.min(20, Math.round(60 * k * Math.exp(-k * Math.min(t, 20)))), c.ink, 1.4, 9);
      g.text('k = ' + sci(k) + ' /s', bx + 38, by - 16, { al: 'center', size: 12, b: 1 });
    }
  }],
  b: `
<h4>不均化 ＝ 真ん中の酸化数が上下に分かれる</h4>
<p>Cl<sub>2</sub>（0）を水に通じると、一部が Cl<sup>−</sup>（−1）に、一部が HClO（+1）になります。同じ Cl<sub>2</sub> が酸化剤と還元剤を兼ねています。</p>
<div class="eq">Cl<sub>2</sub> + 2e<sup>−</sup> → 2Cl<sup>−</sup><br>Cl<sub>2</sub> + 2H<sub>2</sub>O → 2HClO + 2H<sup>+</sup> + 2e<sup>−</sup><br>足して2で割る：Cl<sub>2</sub> + H<sub>2</sub>O ⇄ HCl + HClO</div>
<div class="key">中間の酸化数の物質 X について、<b>X が還元される E°（右側）が、X が酸化される E°（左側）より大きければ不均化します</b>（ラチマー図）。<br>酸性：<br>HClO —1.63 V→ Cl<sub>2</sub> —1.36 V→ Cl<sup>−</sup><br>右 ＜ 左 なので Cl<sub>2</sub> は安定（K ≈ 4×10<sup>−4</sup> の平衡で少しだけ進む）。<br>塩基性：<br>ClO<sup>−</sup> —0.42 V→ Cl<sub>2</sub> —1.36 V→ Cl<sup>−</sup><br>右 ＞ 左 なので完全に不均化。</div>
<p>だから塩素は塩基に吸収させると最後まで反応し、Cl<sub>2</sub> + Ca(OH)<sub>2</sub> → CaCl(ClO)·H<sub>2</sub>O（さらし粉）や Cl<sub>2</sub> + 2NaOH → NaCl + NaClO + H<sub>2</sub>O ができます。H<sup>+</sup> を OH<sup>−</sup> が消費するので、ルシャトリエの原理でも説明できます。</p>
<sim0>
<div class="uni">
<b>フロスト図：</b>横軸に酸化数 N、縦軸に $NE^\\circ$（$=-\\Delta G^\\circ/F$、単体を0とする）をとった図。2点を結ぶ線の傾きがその組の E° になります。ある化学種が両隣を結ぶ線より<b>上</b>にあれば不均化、<b>下</b>にあれば逆不均化が起こります。酸性で Cl<sub>2</sub> が線の下に来ることが、「まぜるな危険」（ClO<sup>−</sup> + Cl<sup>−</sup> + 2H<sup>+</sup> → Cl<sub>2</sub> + H<sub>2</sub>O）の理由です。</div>
<h4>H<sub>2</sub>O<sub>2</sub>：不安定だが遅い</h4>
<p>O<sub>2</sub> —0.70 V→ H<sub>2</sub>O<sub>2</sub> —1.78 V→ H<sub>2</sub>O。右が左よりずっと大きいので、2H<sub>2</sub>O<sub>2</sub> → 2H<sub>2</sub>O + O<sub>2</sub> は $\\Delta G^\\circ=-2F(1.78-0.70)\\approx-208$ kJ で大きく進むはずの反応です。ところが活性化エネルギーが大きく、そのままでは遅い。MnO<sub>2</sub> は道筋を変えて速くするだけの<b>触媒</b>です。</p>
<sim1>
<h4>1つの物質の中で起こる酸化還元</h4>
<ul><li>2KClO<sub>3</sub> → 2KCl + 3O<sub>2</sub>：Cl が +5 → −1 で 6e<sup>−</sup> を受け取り、O が −2 → 0 で 2e<sup>−</sup> ずつ出す。KClO<sub>3</sub> 2個で 12e<sup>−</sup> ＝ O 6個 × 2e<sup>−</sup>。ここでも MnO<sub>2</sub> は触媒。</li>
<li>NH<sub>4</sub>NO<sub>2</sub> → N<sub>2</sub> + 2H<sub>2</sub>O：NH<sub>4</sub><sup>+</sup> の N（−3）と NO<sub>2</sub><sup>−</sup> の N（+3）が 3e<sup>−</sup> をやりとりして N<sub>2</sub>（0）へ。非常に強い N≡N ができるので大きく発熱します。</li>
<li>2AgBr → 2Ag + Br<sub>2</sub>：$\\Delta G^\\circ$ は正（AgBr 1 mol あたり約 +97 kJ）で自然には進みません。光（青い光は 1 mol あたり約 270 kJ）がエネルギーを与えて起こします。</li></ul>
<h4>試験での使い方</h4>
<ol><li>同じ元素の酸化数が上がる分と下がる分に分け、それぞれ半反応式を書く。</li>
<li>e<sup>−</sup> をそろえて足す（不均化なら最後に係数を整理）。</li>
<li>塩基性なら H<sup>+</sup> を OH<sup>−</sup> で中和した形にする。</li>
<li>「触媒」と書かれた物質（MnO<sub>2</sub>）は式に入れない。</li></ol>`
});

/* ================= r11 揮発性酸と分解 ================= */
const CARB = [['MgCO₃', 100.7, 175], ['CaCO₃', 178.3, 160.7], ['BaCO₃', 274.8, 173.8]];
PDEEP.add('muki-r11', {
  t: '揮発性の酸の遊離や熱分解は、なぜ一方向に進むのか',
  sims: [{
    h: 250, cap: '炭酸塩 MCO₃ ⇄ MO + CO₂ の平衡の CO₂ 圧（対数）。空気中の CO₂ 分圧（下の破線）を超えると分解が進み、1 atm（上の破線）を超えると激しく分解します。陽イオンが小さいほど低温で分解します。1: Mg 2: Ca 3: Ba。',
    params: [{ k: 'm', l: '炭酸塩', min: 1, max: 3, step: 1, v: 2 }, { k: 'T', l: '温度', min: 100, max: 1500, step: 25, v: 900, u: '℃' }],
    draw(g) {
      const { W, H, c } = g, lp = (d, T) => -(d[1] * 1000 - T * d[2]) / (2.303 * 8.314 * T), D = CARB[g.p.m - 1], Tc = g.p.T;
      const Ax = g.axes({ x: 34, y: 20, w: W - 130, h: H - 50, xmin: 0, xmax: 1500, ymin: -8, ymax: 2, yl: 'log P(CO₂)' });
      [0, 500, 1000, 1500].forEach(v => g.text(v, Ax.X(v), H - 16, { al: 'center', size: 11, col: c.mut }));
      [-6, -3, 0].forEach(v => g.text(v, 30, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      g.line(Ax.X(0), Ax.Y(0), Ax.X(1500), Ax.Y(0), c.ng, 1, [5, 4]); g.line(Ax.X(0), Ax.Y(-3.4), Ax.X(1500), Ax.Y(-3.4), c.a2, 1, [5, 4]);
      g.text('1 atm', Ax.X(1500), Ax.Y(0) - 4, { al: 'right', size: 11, col: c.ng }); g.text('空気', Ax.X(1500), Ax.Y(-3.4) - 4, { al: 'right', size: 11, col: c.a2 });
      clip(g, Ax.X(0), Ax.Y(2), Ax.X(1500) - Ax.X(0), Ax.Y(-8) - Ax.Y(2), () => CARB.forEach(d => fplot(g, Ax.X, Ax.Y, t => lp(d, t + 273), 0, 1500, d === D ? c.fc : c.line, d === D ? 2.5 : 1.2)));
      const v = lp(D, Tc + 273); g.circle(Ax.X(Tc), Ax.Y(cl(v, -8, 2)), 5, c.acc);
      const T1 = D[1] * 1000 / D[2] - 273; g.text(`${D[0]}：1 atm になるのは約 ${Math.round(T1)}℃`, 8, 14, { size: 12, b: 1 });
      const bx = W - 84, by = 80; g.poly([[bx, by], [bx + 8, by + 60], [bx + 56, by + 60], [bx + 64, by]], c.ink, 2);
      g.rect(bx + 10, by + 34, 44, 24, v > -3.4 ? '#f3efe6' : '#e8e2d0');
      if (v > -3.4) bubbles(g, bx + 10, 44, by + 34, by - 50, Math.min(14, Math.round((v + 3.6) * 3)), c.mut, 1, 4);
      for (let i = 0; i < 5; i++) { const y = by + 90 + 4 * Math.sin(g.t * 6 + i); g.line(bx + 12 + i * 10, by + 100, bx + 12 + i * 10, y - 8, '#e8732a', 2); }
      g.text(v > -3.4 ? 'CO₂ が出る' : '分解しない', bx + 32, by + 122, { al: 'center', size: 11, b: 1, col: v > -3.4 ? c.ok : c.mut });
    }
  }, {
    h: 220, cap: '濃硫酸と塩を加熱していくと、沸点の低い酸から気体になって逃げていきます。硫酸（沸点約 337℃）は残るので、平衡が逃げた酸の側へずれ続けます。',
    draw(g) {
      const { W, H, c } = g, B = [['HCl', -85], ['HF', 20], ['HNO₃', 83], ['H₂O', 100], ['H₂SO₄', 337]], ph = (g.t * .07) % 1, T = 20 + 330 * ph;
      const Ax = g.axes({ x: 40, y: 20, w: W - 56, h: H - 52, xmin: 0, xmax: 5, ymin: -100, ymax: 360 });
      [-100, 0, 100, 200, 300].forEach(v => g.text(v + '℃', 36, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      B.forEach((b, i) => { const x = Ax.X(i + .5), gas = T > b[1]; g.rect(x - 18, Math.min(Ax.Y(b[1]), Ax.Y(0)), 36, Math.abs(Ax.Y(b[1]) - Ax.Y(0)), gas ? c.acc : c.line); g.text(b[0], x, H - 16, { al: 'center', size: 11, b: 1 }); g.text(b[1], x, Ax.Y(b[1]) + (b[1] < 0 ? 14 : -4), { al: 'center', size: 11, col: c.mut });
        if (gas && i < 4) for (let j = 0; j < 3; j++) { const s = (g.t * .8 + j / 3 + i * .2) % 1; g.circle(x + 10 * Math.sin(j * 2 + g.t * 2), Ax.Y(b[1]) - 10 - 50 * s, 3, null, c.acc, 1.4); } });
      g.line(Ax.X(0), Ax.Y(T), Ax.X(5), Ax.Y(T), c.ng, 2); g.text(`加熱 ${Math.round(T)}℃`, Ax.X(5), Ax.Y(T) - 5, { al: 'right', size: 12, b: 1, col: c.ng });
    }
  }],
  b: `
<h4>酸の強さではなく「逃げやすさ」で決まる</h4>
<p>NaCl + H<sub>2</sub>SO<sub>4</sub> → NaHSO<sub>4</sub> + HCl は、酸の強さだけで考えると不思議な反応です。HCl（pKa ≈ −7）は H<sub>2</sub>SO<sub>4</sub>（pKa₁ ≈ −3）より強い酸だからです。決め手は沸点で、HCl は −85℃ で気体、H<sub>2</sub>SO<sub>4</sub> は約 337℃ まで沸騰しません。</p>
<div class="key">平衡定数が小さくても、<b>生成物の1つを系から取り除き続ければ、反応商 $Q$ が $K$ を超えないので反応は最後まで進みます</b>。不揮発性の酸（H<sub>2</sub>SO<sub>4</sub>）＋揮発性の酸の塩 → 揮発性の酸が気体で逃げる。</div>
<sim1>
<h4>NaHSO<sub>4</sub> で止まる理由、CaF<sub>2</sub> で CaSO<sub>4</sub> になる理由</h4>
<p>2段目の H<sup>+</sup> を出す HSO<sub>4</sub><sup>−</sup> は pKa ≈ 2.0 と弱く、NaCl + NaHSO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + HCl には 500℃ 以上の高温が必要です。実験室の加熱では1段目で止まります。CaF<sub>2</sub> の F<sup>−</sup> は弱酸 HF（pKa ≈ 3.2）の陰イオンなので H<sup>+</sup> を受け取りやすく、しかも CaSO<sub>4</sub> は水に溶けにくいので CaSO<sub>4</sub> + 2HF まで進みます。</p>
<h4>熱分解はエントロピーが勝つ反応</h4>
<p>CaCO<sub>3</sub> → CaO + CO<sub>2</sub> は吸熱（+178 kJ）ですが、固体から気体ができるので $\\Delta S^\\circ\\approx+161$ J/K と大きく増えます。$\\Delta G^\\circ=\\Delta H^\\circ-T\\Delta S^\\circ$ は温度が上がるほど小さくなり、約 830℃ で 0（CO<sub>2</sub> の圧力が 1 atm）になります。</p>
<sim0>
<div class="uni">
<b>平衡定数は CO<sub>2</sub> の圧力そのもの：</b>固体の活量は1なので $K_p=P_{\\mathrm{CO_2}}$。空気中では $P_{\\mathrm{CO_2}}\\approx4\\times10^{-4}$ atm なので、$\\Delta H^\\circ/(\\Delta S^\\circ-R\\ln P)$ から約 510℃ でゆっくり分解し始めます。<br>
<b>陽イオンの大きさ：</b>MgCO<sub>3</sub>（約 300℃）＜ CaCO<sub>3</sub> ＜ BaCO<sub>3</sub>（約 1300℃）。小さい陽イオンは小さい O<sup>2−</sup> と強い格子をつくり、CO<sub>3</sub><sup>2−</sup> から O<sup>2−</sup> を引き抜く力が強いからです。水酸化物の脱水（2OH<sup>−</sup> → O<sup>2−</sup> + H<sub>2</sub>O）も同じ傾向で、Cu(OH)<sub>2</sub> は 80℃ 程度で黒い CuO になりますが、NaOH は分解しません。</div>
<h4>同じ型の反応</h4>
<ul><li>Na<sub>2</sub>CO<sub>3</sub> + SiO<sub>2</sub> → Na<sub>2</sub>SiO<sub>3</sub> + CO<sub>2</sub>：不揮発性の酸性酸化物 SiO<sub>2</sub> が、揮発性の CO<sub>2</sub> を追い出す（濃硫酸と NaCl の酸化物版）。</li>
<li>2NaHCO<sub>3</sub> → Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O + CO<sub>2</sub>：HCO<sub>3</sub><sup>−</sup> 同士で H<sup>+</sup> を渡し（2HCO<sub>3</sub><sup>−</sup> → CO<sub>3</sub><sup>2−</sup> + H<sub>2</sub>CO<sub>3</sub>）、H<sub>2</sub>O と CO<sub>2</sub> が逃げる。Ca(HCO<sub>3</sub>)<sub>2</sub> も同じで、CaCO<sub>3</sub> が沈殿する。</li></ul>
<h4>試験での使い方</h4>
<ol><li>揮発性の酸（HCl、HNO<sub>3</sub>、HF）が出るときは、濃硫酸の H<sup>+</sup> を1個だけ使って NaHSO<sub>4</sub> にする（Ca<sup>2+</sup> なら CaSO<sub>4</sub>）。</li>
<li>熱分解は、気体（CO<sub>2</sub>、H<sub>2</sub>O）を抜いた残りが酸化物・炭酸塩になるように書く。</li>
<li>炭酸水素塩 2個 → 炭酸塩 + H<sub>2</sub>O + CO<sub>2</sub>、水酸化物 → 酸化物 + H<sub>2</sub>O。</li></ol>`
});

/* ================= r12 沈殿 ================= */
const SUL = [['CuS', -29.19, '#222', '黒'], ['FeS', -17.22, '#333', '黒'], ['ZnS', -17.66, '#f4f4f4', '白']];
PDEEP.add('muki-r12', {
  t: '沈殿ができるかどうかは、なぜイオン積と溶解度積で決まるのか',
  sims: [{
    h: 250, cap: '0.10 mol/L の H₂S 飽和水溶液に、各金属イオン 0.010 mol/L。pH を上げると [S²⁻] が 10 倍の2乗ずつ増え、イオン積 Q（太線）が各 Ksp（横線）を超えた硫化物から沈殿します（Ksp は入試でよく使う値。文献により桁が大きく違います）。',
    params: [{ k: 'pH', l: 'pH', min: 0, max: 10, step: .5, v: 1 }],
    draw(g) {
      const { W, H, c } = g, pH = g.p.pH, lq = p => -23.92 + 2 * p, Ax = g.axes({ x: 36, y: 18, w: W - 140, h: H - 50, xmin: 0, xmax: 10, ymin: -32, ymax: -2, yl: 'log' });
      [0, 5, 10].forEach(v => g.text('pH ' + v, Ax.X(v), H - 16, { al: 'center', size: 11, col: c.mut }));
      [-30, -20, -10].forEach(v => g.text(v, 32, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      SUL.forEach((s, i) => { g.line(Ax.X(0), Ax.Y(s[1]), Ax.X(10), Ax.Y(s[1]), c.mut, 1, [4, 3]); g.text(s[0], Ax.X(i ? 1.4 * i - 1 + 2 : 7.5), Ax.Y(s[1]) + (i === 1 ? -4 : 12), { size: 11, col: c.mut }); });
      fplot(g, Ax.X, Ax.Y, lq, 0, 10, c.fc, 2.5); g.text('Q', Ax.X(9.6), Ax.Y(lq(9.3)), { size: 12, b: 1, col: c.fc });
      g.line(Ax.X(pH), Ax.Y(-32), Ax.X(pH), Ax.Y(-2), c.acc, 1.5); g.circle(Ax.X(pH), Ax.Y(lq(pH)), 5, c.acc);
      const bx = W - 92, by = 40;
      SUL.forEach((s, i) => { const y = by + i * 64, on = lq(pH) > s[1]; g.rect(bx, y, 76, 52, null, c.ink); A(g, .4, () => g.rect(bx + 1, y + 1, 74, 50, '#cfe7f5'));
        if (on) { for (let j = 0; j < 8; j++) { const fy = y + 8 + ((g.t * 18 + j * 9) % 36); g.circle(bx + 8 + 60 * rnd(j + i * 9), Math.min(fy, y + 44), 2.2, s[2], c.mut, .6); } g.rect(bx + 2, y + 44, 72, 6, s[2], c.mut); }
        g.text(s[0].replace('S', '²⁺').replace('Cu²⁺', 'Cu²⁺'), bx + 6, y + 14, { size: 11, b: 1 }); g.text(on ? s[0] + '↓' + s[3] : '溶けたまま', bx + 38, y + 32, { size: 11, al: 'center', col: on ? c.ok : c.mut }); });
    }
  }, {
    h: 230, cap: 'モール法：Cl⁻ に AgNO₃ を滴下する。まず AgCl（白）が沈殿し、Cl⁻ がほぼなくなって [Ag⁺] が急に上がった瞬間に、Ag₂CrO₄（暗赤色）の Ksp を超えて色が変わります。横の破線が Ag₂CrO₄ が沈殿し始める [Ag⁺]。',
    draw(g) {
      const { W, H, c } = g, C = .05, Ks = 1.8e-10, a = x => { const d = C * (x - 1); return (d + Math.sqrt(d * d + 4 * Ks)) / 2; }, th = Math.sqrt(1.1e-12 / 5e-3);
      const x = Math.min(1.3, (g.t * .12) % 1.5), Ax = g.axes({ x: 34, y: 16, w: W - 140, h: H - 46, xmin: 0, xmax: 1.3, ymin: 1, ymax: 9, xl: '滴下量（当量）', yl: 'pAg' });
      [2, 5, 8].forEach(v => g.text(v, 30, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      g.line(Ax.X(0), Ax.Y(-Math.log10(th)), Ax.X(1.3), Ax.Y(-Math.log10(th)), c.ng, 1, [4, 3]);
      fplot(g, Ax.X, Ax.Y, v => -Math.log10(a(v)), 0, x, c.fc, 2.5, null, 200);
      const red = a(x) > th, bx = W - 92, by = 50, ly = beaker(g, bx, by, 76, 110, red ? '#c0392b' : '#f1d44a', .7, .6);
      for (let i = 0; i < Math.round(30 * Math.min(x, 1)); i++) g.circle(bx + 8 + 60 * rnd(i * 3), ly + 6 + (by + 104 - ly - 8) * rnd(i * 5 + 1), 2, '#ffffff', c.mut, .6);
      g.text(red ? '終点' : 'AgCl↓', bx + 38, by + 130, { al: 'center', size: 12, b: 1, col: red ? c.ng : c.mut });
    }
  }],
  b: `
<h4>沈殿は「溶ける反応」の逆向きの平衡</h4>
<p>AgCl(固) ⇄ Ag<sup>+</sup> + Cl<sup>−</sup> の平衡定数が溶解度積 $K_{sp}=[\\mathrm{Ag^+}][\\mathrm{Cl^-}]=1.8\\times10^{-10}$ です。2つの溶液を混ぜた直後の濃度の積（イオン積 $Q$）と比べます。</p>
<div class="key"><b>$Q>K_{sp}$ なら沈殿ができ、$Q=K_{sp}$ になるまで沈殿し続けます。$Q\\le K_{sp}$ なら溶けたまま。</b>反応式には沈殿をつくるイオンだけを書き（Ag<sup>+</sup> + Cl<sup>−</sup> → AgCl）、残りは傍観イオンです。</div>
<h4>硫化物の沈殿は pH で切り替わる</h4>
<p>H<sub>2</sub>S ⇄ 2H<sup>+</sup> + S<sup>2−</sup>（$K_1K_2=1.2\\times10^{-21}$）なので $[\\mathrm{S^{2-}}]=1.2\\times10^{-22}/[\\mathrm{H^+}]^2$。強酸性では [S<sup>2−</sup>] が極端に小さく、$K_{sp}$ の非常に小さい CuS・Ag<sub>2</sub>S だけが沈殿します。中性〜塩基性にすると [S<sup>2−</sup>] が大きくなり、ZnS・FeS も沈殿します。反応式の 2H<sup>+</sup> は、H<sub>2</sub>S が S<sup>2−</sup> を渡したあとに残る H<sup>+</sup> です。</p>
<sim0>
<div class="uni">
<b>HSAB（硬い・軟らかい酸塩基）：</b>Ag<sup>+</sup>、Cu<sup>2+</sup>、Pb<sup>2+</sup> は分極しやすい「軟らかい」陽イオンで、同じく軟らかい S<sup>2−</sup> や I<sup>−</sup> と共有結合性の強い結合をつくるので、硫化物やハロゲン化物が極端に溶けにくくなります。AgF は水によく溶け、AgCl ＞ AgBr ＞ AgI の順に溶けにくくなるのもこのためです。<br>
<b>大きさの釣り合い：</b>BaSO<sub>4</sub> が溶けにくく MgSO<sub>4</sub> がよく溶けるのは、大きな陽イオンと大きな陰イオンの組では格子が安定な一方、小さな Mg<sup>2+</sup> は水和エネルギーが非常に大きいからです。<br>
$\\Delta G^\\circ_{溶解}=-RT\\ln K_{sp}$。PbCl<sub>2</sub> の溶解は吸熱なので、熱湯で $K_{sp}$ が大きくなり溶けます。</div>
<h4>例：モール法で終点が分かる理由</h4>
<p>[CrO<sub>4</sub><sup>2−</sup>] = 5×10<sup>−3</sup> mol/L のとき、Ag<sub>2</sub>CrO<sub>4</sub>（$K_{sp}=1.1\\times10^{-12}$）が沈殿し始める [Ag<sup>+</sup>] は $\\sqrt{1.1\\times10^{-12}/5\\times10^{-3}}\\approx1.5\\times10^{-5}$ mol/L。そのときの [Cl<sup>−</sup>] は $1.8\\times10^{-10}/1.5\\times10^{-5}\\approx1.2\\times10^{-5}$ mol/L で、Cl<sup>−</sup> はほぼ全部沈殿し終わっています。</p>
<sim1>
<h4>そのほかの沈殿の読み方</h4>
<ul><li>2Ag<sup>+</sup> + 2OH<sup>−</sup> → Ag<sub>2</sub>O + H<sub>2</sub>O：AgOH は不安定で、2個から H<sub>2</sub>O が抜ける。</li>
<li>アンモニアソーダ法：NH<sub>3</sub> で塩基性にすると CO<sub>2</sub> が HCO<sub>3</sub><sup>−</sup> としてよく溶け、飽和食塩水の大量の Na<sup>+</sup> と組むと、溶解度の最も小さい NaHCO<sub>3</sub>（20℃ で約 10 g/100 g 水）の $Q$ が先に溶解度を超える。</li></ul>
<h4>試験での使い方</h4>
<ol><li>混ぜた溶液のイオンを全部書き出し、溶けにくい組（AgCl、BaSO<sub>4</sub>、硫化物、水酸化物、PbCrO<sub>4</sub> など）を探す。</li>
<li>電荷が釣り合う比で組む（2Ag<sup>+</sup> + CrO<sub>4</sub><sup>2−</sup>）。</li>
<li>H<sub>2</sub>S なら、S<sup>2−</sup> を渡したあとの 2H<sup>+</sup> を右辺に書く。酸性で沈殿するのは Cu・Ag・Pb などのイオン化傾向の小さい金属。</li></ol>`
});

/* ================= r13 錯イオン ================= */
const CPX = [['Cu²⁺', [4.3, 3.7, 3.0, 2.3], 'sq'], ['Zn²⁺', [2.4, 2.4, 2.5, 2.2], 'td'], ['Ag⁺', [3.3, 3.9], 'li']];
const AGX = [['AgCl', 1.8e-10], ['AgBr', 5.0e-13], ['AgI', 8.3e-17]];
PDEEP.add('muki-r13', {
  t: '錯イオンはなぜでき、沈殿がアンモニア水などに溶けるのはなぜか',
  sims: [{
    h: 240, cap: '金属イオンのまわりの H₂O が NH₃ に置き換わっていく様子。NH₃ の濃さを変えると、逐次生成定数から計算した分布（右の棒）に従って、配位している NH₃ の数がゆらぎます。1: Cu²⁺（正方形）2: Zn²⁺（正四面体）3: Ag⁺（直線）。',
    params: [{ k: 'm', l: '金属イオン', min: 1, max: 3, step: 1, v: 1 }, { k: 'L', l: 'log[NH₃]', min: -5, max: 0, step: .5, v: -2 }],
    draw(g) {
      const { W, H, c } = g, M = CPX[g.p.m - 1], L = g.p.L, n = M[1].length, al = [1];
      let lb = 0; for (let i = 0; i < n; i++) { lb += M[1][i]; al.push(Math.pow(10, lb + (i + 1) * L)); }
      const sum = al.reduce((a, b) => a + b, 0), fr = al.map(a => a / sum), nb = fr.reduce((a, f, i) => a + f * i, 0);
      const step = Math.floor(g.t / .9), r = rnd(step * 13 + g.p.m * 7 + L); let acc = 0, k = 0; for (let i = 0; i <= n; i++) { acc += fr[i]; if (r <= acc) { k = i; break; } k = i; }
      const cx = W * .3, cy = 112, R = 58, pos = M[2] === 'sq' ? [[1, 0], [0, 1], [-1, 0], [0, -1]] : M[2] === 'td' ? [[.9, .5], [-.9, .5], [0, -1], [.25, .2]] : [[1, 0], [-1, 0]];
      if (M[0] === 'Cu²⁺') A(g, .5, () => g.circle(cx, cy, R + 24, `rgb(${Math.round(150 - 120 * nb / 4)},${Math.round(200 - 120 * nb / 4)},${Math.round(240 - 40 * nb / 4)})`));
      pos.forEach((p, i) => { const x = cx + p[0] * R, y = cy + p[1] * R * .9, isN = i < k; g.line(cx, cy, x, y, c.mut, 2); ball(g, x, y, 15, isN ? '#3d6fd6' : '#bfe3f5', isN ? 'NH₃' : 'H₂O', { size: 10 }); });
      ball(g, cx, cy, 20, '#c87533', M[0], { size: 11 });
      const bx = W * .62, bw = (W - bx - 10) / (n + 1); g.text('分布', bx, 30, { size: 11, col: c.mut });
      fr.forEach((f, i) => { const h = 120 * f; g.rect(bx + i * bw + 2, 170 - h, bw - 4, h, i === k ? c.acc : c.fc); g.text(i, bx + i * bw + bw / 2, 184, { al: 'center', size: 11, col: c.mut }); });
      g.text('NH₃ の数', bx + (n + 1) * bw / 2, 200, { al: 'center', size: 11, col: c.mut });
      g.text(`平均 ${nb.toFixed(2)} 個　log β${n} = ${lb.toFixed(1)}`, W / 2, H - 14, { al: 'center', size: 12, b: 1 });
    }
  }, {
    h: 230, cap: 'ハロゲン化銀が配位子の溶液に溶ける量。平衡定数は $K=K_{sp}\\cdot\\beta_2$。棒が破線（0.01 mol/L）を超えれば「溶けた」と見えます。AgCl は NH₃ に溶け、AgI は溶けません。チオ硫酸イオンなら AgBr も溶けます。1: NH₃ 2: S₂O₃²⁻。',
    params: [{ k: 'l', l: '配位子', min: 1, max: 2, step: 1, v: 1 }, { k: 'c', l: '配位子の濃さ', min: 1, max: 6, step: 1, v: 6, u: 'mol/L' }],
    draw(g) {
      const { W, H, c } = g, be = g.p.l === 1 ? 1.7e7 : 2.9e13, Lc = g.p.c, Ax = g.axes({ x: 36, y: 20, w: W - 50, h: H - 56, xmin: 0, xmax: 3, ymin: -6, ymax: 0, yl: 'log 溶解量' });
      [-6, -4, -2, 0].forEach(v => g.text(v, 32, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      g.line(Ax.X(0), Ax.Y(-2), Ax.X(3), Ax.Y(-2), c.ng, 1, [5, 4]);
      AGX.forEach((x, i) => { const K = x[1] * be, sk = Math.sqrt(K), s = Lc * sk / (1 + 2 * sk), ls = Math.log10(s), gr = ease((g.t % 4) / 2), top = Ax.Y(-6 + (ls + 6) * gr), X = Ax.X(i + .5);
        g.rect(X - 22, top, 44, Ax.Y(-6) - top, ls > -2 ? c.ok : c.line); g.text(x[0], X, H - 22, { al: 'center', size: 12, b: 1 }); g.text('K=' + sci(K), X, H - 8, { al: 'center', size: 11, col: c.mut });
        const cr = 12 * (ls > -2 ? 1 - .8 * gr : 1); g.rect(X - cr / 2, Ax.Y(-6) - cr - 2, cr, cr, ['#f4f4f4', '#f3eab0', '#efd84a'][i], c.mut); });
    }
  }],
  b: `
<h4>錯イオン ＝ まわりの水が入れ替わったもの</h4>
<p>水溶液中の Cu<sup>2+</sup> は裸ではなく、H<sub>2</sub>O の非共有電子対を受け取った [Cu(H<sub>2</sub>O)<sub>4</sub>]<sup>2+</sup> などの形でいます。金属イオンは電子対を受け取るルイス酸、配位子は電子対を与えるルイス塩基です。より強く結びつく配位子が来ると、水が1個ずつ追い出されます。</p>
<div class="eq">[Cu(H<sub>2</sub>O)<sub>4</sub>]<sup>2+</sup> + 4NH<sub>3</sub> ⇄ [Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup> + 4H<sub>2</sub>O　$\\beta_4\\approx10^{13}$</div>
<sim0>
<h4>沈殿が溶ける ＝ 2つの平衡の掛け算</h4>
<div class="key">AgCl + 2NH<sub>3</sub> ⇄ [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> + Cl<sup>−</sup> は、AgCl ⇄ Ag<sup>+</sup> + Cl<sup>−</sup>（$K_{sp}$）と Ag<sup>+</sup> + 2NH<sub>3</sub> ⇄ [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>（$\\beta_2$）の和なので、<b>$K=K_{sp}\\beta_2$</b>。AgCl は $1.8\\times10^{-10}\\times1.7\\times10^{7}\\approx3\\times10^{-3}$ で、濃いアンモニア水によく溶けます。AgI は $\\approx1.4\\times10^{-9}$ で溶けません。</div>
<sim1>
<p>式の作り方：沈殿の陰イオン（Cl<sup>−</sup>、OH<sup>−</sup>）を配位子が追い出すと考えます。Cu(OH)<sub>2</sub> + 4NH<sub>3</sub> → [Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup> + 2OH<sup>−</sup>。Ag<sub>2</sub>O は「2AgOH から H<sub>2</sub>O が抜けたもの」なので、H<sub>2</sub>O を1個足して 2AgOH として扱います。</p>
<h4>両性の金属・酸化物・水酸化物と OH<sup>−</sup></h4>
<p>強塩基中では OH<sup>−</sup> 自身が配位子になり、[Al(OH)<sub>4</sub>]<sup>−</sup>、[Zn(OH)<sub>4</sub>]<sup>2−</sup> ができます。金属の場合は半反応式で組み立てます。</p>
<div class="eq">Al + 4OH<sup>−</sup> → [Al(OH)<sub>4</sub>]<sup>−</sup> + 3e<sup>−</sup>（×2）<br>2H<sub>2</sub>O + 2e<sup>−</sup> → H<sub>2</sub> + 2OH<sup>−</sup>（×3）<br>2Al + 2OH<sup>−</sup> + 6H<sub>2</sub>O → 2[Al(OH)<sub>4</sub>]<sup>−</sup> + 3H<sub>2</sub></div>
<p>Al が水だけでは溶けないのは表面の酸化被膜のためで、強塩基はこの被膜を [Al(OH)<sub>4</sub>]<sup>−</sup> として溶かします。</p>
<div class="uni">
<b>Al(OH)<sub>3</sub> がアンモニア水に溶けない理由：</b>アンモニア水の OH<sup>−</sup> は pH 11 程度で [Al(OH)<sub>4</sub>]<sup>−</sup> をつくるには足りず、Al<sup>3+</sup> は d 電子をもたない「硬い」イオンなので NH<sub>3</sub> とは錯イオンをつくりません。Zn<sup>2+</sup>（d<sup>10</sup>）は NH<sub>3</sub> と結合します（$\\beta_4\\approx10^{9.5}$）。<br>
<b>形：</b>Cu<sup>2+</sup>（d<sup>9</sup>）はヤーン・テラー効果で上下の配位子が遠のき正方形、Zn<sup>2+</sup>（d<sup>10</sup>）は電子の偏りがなく正四面体形、Ag<sup>+</sup> は直線形。<br>
<b>SiO<sub>2</sub> + 6HF：</b>Si–F（約 565 kJ/mol）は Si–O（約 452 kJ/mol）より強く、小さく硬い F<sup>−</sup> が Si<sup>4+</sup> に6個配位して [SiF<sub>6</sub>]<sup>2−</sup>（H<sub>2</sub>SiF<sub>6</sub>）になります。<br>
<b>チオ硫酸イオン：</b>軟らかい S で Ag<sup>+</sup> と結びつき $\\beta_2\\approx3\\times10^{13}$。AgBr でも $K\\approx15$ となり溶けます（写真の定着）。</div>
<h4>試験での使い方</h4>
<ol><li>配位数を思い出す：Ag<sup>+</sup> 2、Cu<sup>2+</sup>・Zn<sup>2+</sup> 4（NH<sub>3</sub>・OH<sup>−</sup>）、Al<sup>3+</sup> 4（OH<sup>−</sup>）、Fe 6（CN<sup>−</sup>）。</li>
<li>沈殿 ＋ 配位子 → 錯イオン ＋ 追い出された陰イオン、と書いて電荷と原子数を合わせる。</li>
<li>金属が強塩基に溶けるときは、上の半反応式で H<sub>2</sub> の数を決める（Al は 2:3、Zn は 1:1）。</li></ol>`
});

/* ================= r14 一覧にない＋α ================= */
const FLOW = [['塩素 + 冷 NaOH', [0, 1, 3], 'Cl₂ + 2NaOH → NaCl + NaClO + H₂O', 'Cl 0 → −1 と +1'], ['K₂Cr₂O₇ + H₂O₂', [0, 1, 4, 7], 'Cr₂O₇²⁻ + 3H₂O₂ + 8H⁺ → 2Cr³⁺ + 3O₂ + 7H₂O', '6e⁻ と 2e⁻×3'], ['Zn + CuSO₄', [0, 1, 4, 7], 'Zn + Cu²⁺ → Zn²⁺ + Cu', 'ΔE° = 1.10 V、K ≈ 10³⁷'], ['NaCl 水溶液の電気分解', [0, 1, 4, 8], '2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂', '理論分解電圧 約 2.2 V'], ['CaC₂ + H₂O', [0, 2, 5], 'CaC₂ + 2H₂O → Ca(OH)₂ + C₂H₂', 'C₂²⁻ が H₂O から H⁺ を奪う'], ['K₂CrO₄ + 酸', [0, 2, 5], '2CrO₄²⁻ + 2H⁺ → Cr₂O₇²⁻ + H₂O', 'Cr は +6 のまま'], ['HCOOH + 濃硫酸', [0, 2, 5], 'HCOOH → CO + H₂O', 'C は +2 のまま・脱水'], ['NO₂ を冷やす', [0, 2, 6], '2NO₂ ⇄ N₂O₄', 'ΔH < 0、気体が減る']];
PDEEP.add('muki-r14', {
  t: '一覧にない反応も、型を見抜けばなぜ自分で書けるのか',
  sims: [{
    h: 270, cap: '反応を選ぶと、判断の流れに沿って点が進みます。最初の質問「酸化数が変わるか」で、半反応式で組む反応と、H⁺・O²⁻ の受け渡しや平衡で考える反応に分かれます。',
    params: [{ k: 'r', l: '反応', min: 1, max: 8, step: 1, v: 1 }],
    draw(g) {
      const { W, H, c } = g, F = FLOW[g.p.r - 1];
      const N = [[.5, 22, '酸化数が変わる？', 1], [.27, 74, '同じ元素が上下？', 1], [.76, 74, 'H⁺・O²⁻ が移る？', 1], [.13, 132, '不均化', 0], [.42, 132, 'E° の差 > 0 ？', 1], [.64, 132, '酸塩基', 0], [.88, 132, '平衡・熱', 0], [.27, 190, '半反応式', 0], [.6, 190, '電気・光', 0]];
      const E = [[0, 1, 'はい'], [0, 2, 'いいえ'], [1, 3, 'はい'], [1, 4, 'いいえ'], [2, 5, 'はい'], [2, 6, 'いいえ'], [4, 7, 'はい'], [4, 8, 'いいえ']];
      const P = i => [N[i][0] * W, N[i][1]], path = F[1];
      E.forEach(e => { const a = P(e[0]), b = P(e[1]), on = path.includes(e[0]) && path.includes(e[1]); g.line(a[0], a[1] + 11, b[0], b[1] - 11, on ? c.acc : c.line, on ? 2.5 : 1.2); g.text(e[2], (a[0] + b[0]) / 2 + (b[0] > a[0] ? 4 : -4), (a[1] + b[1]) / 2 + 2, { size: 11, al: b[0] > a[0] ? 'left' : 'right', col: c.mut }); });
      N.forEach((n, i) => { const p = P(i), on = path.includes(i), leaf = !n[3], w = leaf ? 64 : Math.min(W * .3, 104); pill(g, p[0], p[1], w, 22, on ? (leaf ? c.fc : c.bg) : c.bg, n[2], { st: on ? c.acc : c.line, lw: on ? 2 : 1, size: 11, col: on && leaf ? '#fff' : c.ink }); });
      const seg = path.length - 1, per = 1, tt = (g.t % (seg * per + 1.5)) / per, si = Math.min(seg - 1, Math.floor(tt)), s = ease(Math.min(1, tt - si)), a = P(path[si]), b = P(path[si + 1]);
      g.circle(lerp(a[0], b[0], s), lerp(a[1], b[1], s), 6, c.acc);
      g.text(F[0], W / 2, 224, { al: 'center', size: 12, b: 1, col: c.fc });
      g.text(F[2], W / 2, 242, { al: 'center', size: 11, b: 1 });
      g.text(F[3], W / 2, 259, { al: 'center', size: 11, col: c.mut });
    }
  }, {
    h: 220, cap: '2CrO₄²⁻ + 2H⁺ ⇄ Cr₂O₇²⁻ + H₂O（$K\\approx10^{14.6}$、全クロム 0.1 mol/L）。pH を下げると橙赤色の Cr₂O₇²⁻ が増えます。Cr の酸化数は +6 のままで、酸化還元ではありません。',
    params: [{ k: 'pH', l: 'pH', min: 2, max: 12, step: .5, v: 7 }],
    draw(g) {
      const { W, H, c } = g, fr = p => { const kh = Math.pow(10, 14.6 - 2 * p), C = .1, a = (-1 + Math.sqrt(1 + 8 * kh * C)) / (4 * kh); return 1 - a / C; }, f = fr(g.p.pH);
      const Ax = g.axes({ x: 34, y: 18, w: W - 140, h: H - 48, xmin: 2, xmax: 12, ymax: 1, yl: 'Cr₂O₇²⁻ の割合' });
      [2, 7, 12].forEach(v => g.text('pH ' + v, Ax.X(v), H - 16, { al: 'center', size: 11, col: c.mut }));
      fplot(g, Ax.X, Ax.Y, fr, 2, 12, c.fc, 2.5); g.circle(Ax.X(g.p.pH), Ax.Y(f), 5, c.acc);
      const r = 245, gg = Math.round(lerp(212, 110, f)), bb = Math.round(lerp(40, 20, f)), bx = W - 92, by = 50;
      beaker(g, bx, by, 76, 110, `rgb(${r},${gg},${bb})`, .75, .85);
      const n = 12, nd = Math.round(n * f / 2);
      for (let i = 0; i < n - 2 * nd; i++) g.circle(bx + 12 + 52 * rnd(i * 3) + 3 * Math.sin(g.t * 2 + i), by + 40 + 60 * rnd(i * 5), 4, '#f5d300', c.mut, .8);
      for (let i = 0; i < nd; i++) { const x = bx + 14 + 46 * rnd(i * 7 + 2) + 3 * Math.sin(g.t * 1.5 + i), y = by + 40 + 60 * rnd(i * 11 + 3); g.circle(x, y, 4, '#ff6a00', c.mut, .8); g.circle(x + 7, y, 4, '#ff6a00', c.mut, .8); }
      g.text(`${Math.round(f * 100)} %`, bx + 38, by - 12, { al: 'center', size: 13, b: 1 });
    }
  }],
  b: `
<h4>最初の質問：酸化数は変わるか</h4>
<p>見たことのない反応でも、反応物と生成物の酸化数を比べれば、使う道具が決まります。</p>
<div class="key"><b>変わる</b> → 半反応式で e<sup>−</sup> をそろえる（同じ元素が上下に分かれるなら不均化、E° の差が負なら電気や光が必要）。<br><b>変わらない</b> → H<sup>+</sup>・O<sup>2−</sup> の受け渡し（pKa・揮発性・溶解度）か、平衡（ΔH・ΔS）で考える。</div>
<sim0>
<h4>例1：クロム酸イオンと二クロム酸イオン</h4>
<p>黄色 → 橙赤色と色が変わるので酸化還元に見えますが、Cr はどちらも +6。2個の CrO<sub>4</sub><sup>2−</sup> が H<sup>+</sup> を受け取り、H<sub>2</sub>O が抜けてつながる反応です。K<sup>+</sup> と SO<sub>4</sub><sup>2−</sup> を足すと 2K<sub>2</sub>CrO<sub>4</sub> + H<sub>2</sub>SO<sub>4</sub> → K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> + K<sub>2</sub>SO<sub>4</sub> + H<sub>2</sub>O。</p>
<sim1>
<h4>例2：K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> と H<sub>2</sub>O<sub>2</sub></h4>
<p>Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O と H<sub>2</sub>O<sub>2</sub> → O<sub>2</sub> + 2H<sup>+</sup> + 2e<sup>−</sup>（×3）を足すと、Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 3H<sub>2</sub>O<sub>2</sub> + 8H<sup>+</sup> → 2Cr<sup>3+</sup> + 3O<sub>2</sub> + 7H<sub>2</sub>O。2K<sup>+</sup> と 4SO<sub>4</sub><sup>2−</sup> を足して化学反応式にします。ヨウ素滴定も同じで、2S<sub>2</sub>O<sub>3</sub><sup>2−</sup> → S<sub>4</sub>O<sub>6</sub><sup>2−</sup> + 2e<sup>−</sup>（S の平均 +2 → +2.5）と I<sub>2</sub> + 2e<sup>−</sup> → 2I<sup>−</sup> です。</p>
<h4>例3：酸化数が変わらない意外な反応</h4>
<ul><li>CaC<sub>2</sub> + 2H<sub>2</sub>O：C<sub>2</sub><sup>2−</sup> はアセチレン（pKa ≈ 25）の陰イオンで、水（約 15.7）より弱い酸の相手なので H<sup>+</sup> を奪います。O<sup>2−</sup> + H<sub>2</sub>O と同じ型。</li>
<li>HCOOH → CO + H<sub>2</sub>O：C は +2 のまま。濃硫酸は脱水剤として H<sub>2</sub>O を引き抜くだけです。</li>
<li>3O<sub>2</sub> → 2O<sub>3</sub>：酸化数 0 のまま。$\\Delta G^\\circ_f(\\mathrm{O_3})\\approx+163$ kJ/mol なので放電でエネルギーを入れます。</li></ul>
<div class="uni">
<b>使う道具の一覧：</b>向きは E°（$\\Delta G^\\circ=-nFE^\\circ$）、pKa（$K=10^{\\Delta\\mathrm{pKa}}$）、$K_{sp}$、生成定数 $\\beta$、$\\Delta H^\\circ$ と $\\Delta S^\\circ$、エリンガム図で決まります。<br>
・Zn + Cu<sup>2+</sup>：$E^\\circ=0.34-(-0.76)=1.10$ V、$\\log K=2\\times1.10/0.0592\\approx37$。<br>
・C + H<sub>2</sub>O → CO + H<sub>2</sub>：$\\Delta H^\\circ=+131$ kJ、$\\Delta S^\\circ=+134$ J/K で、約 700℃ 以上で $\\Delta G^\\circ<0$（赤熱したコークスが必要）。<br>
・2NO<sub>2</sub> ⇄ N<sub>2</sub>O<sub>4</sub>：$\\Delta H^\\circ\\approx-57$ kJ、$\\Delta S^\\circ\\approx-176$ J/K。冷やすと右へ。<br>
・2Mg + CO<sub>2</sub>：エリンガム図で MgO の線は CO<sub>2</sub> よりはるかに下なので、Mg が CO<sub>2</sub> から O を奪います。<br>
・Fe(OH)<sub>2</sub> + O<sub>2</sub>：塩基性では Fe(OH)<sub>3</sub>/Fe(OH)<sub>2</sub> の電位が約 −0.56 V と低く、空気ですぐ酸化されます。FeCl<sub>3</sub> + H<sub>2</sub>S は Fe<sup>3+</sup>/Fe<sup>2+</sup>（0.77 V）＞ S/H<sub>2</sub>S（0.14 V）。</div>
<h4>試験での使い方</h4>
<ol><li>全元素の酸化数を比べ、変わるかどうかを最初に決める。</li>
<li>変わる → 半反応式（必要なら塩基性に直す）→ e<sup>−</sup> をそろえる → 相手のイオンを足す。</li>
<li>変わらない → H<sup>+</sup>・O<sup>2−</sup>・H<sub>2</sub>O の出入りで原子数を合わせる。</li>
<li>向きに迷ったら、気体が出る・沈殿ができる・E° の差・エネルギーの出入りを確認する。</li></ol>`
});
})();
