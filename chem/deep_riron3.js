/* 化学：くわしい解説（riron-u15〜u18：緩衝液と加水分解・溶解度積・コロイド・平衡定数の計算） */
(() => {
/* ---- 共通の小道具 ---- */
const A = (g, a, f) => { g.ctx.save(); g.ctx.globalAlpha = a; f(); g.ctx.restore(); };
const cl = (x, a, b) => Math.max(a, Math.min(b, x));
const gs = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const fe = (x, d = 1) => { if (!x) return '0'; const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9); if (e >= -2 && e < 4) return x.toFixed(Math.max(0, d - e)); return (x / 10 ** e).toFixed(d) + '×10' + String(e).split('').map(ch => SUP[ch]).join(''); };
const jig = (q, dt, amp) => { q.vx = (q.vx + gs() * amp) * .9; q.vy = (q.vy + gs() * amp) * .9; q.x += q.vx * dt; q.y += q.vy * dt; };
const box = (q, x0, x1, y0, y1) => { if (q.x < x0) { q.x = x0; q.vx = Math.abs(q.vx); } if (q.x > x1) { q.x = x1; q.vx = -Math.abs(q.vx); } if (q.y < y0) { q.y = y0; q.vy = Math.abs(q.vy); } if (q.y > y1) { q.y = y1; q.vy = -Math.abs(q.vy); } };
const rnd = (a, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
/* 電荷のつり合い F(h)=0（F は [H⁺] について増加）を log[H⁺] の二分法で解く */
const solveH = F => { let lo = -16, hi = 1; for (let i = 0; i < 64; i++) { const m = (lo + hi) / 2; if (F(10 ** m) > 0) hi = m; else lo = m; } return 10 ** ((lo + hi) / 2); };
const Kw = 1e-14;
const phCol = ph => `hsl(${cl(ph, 0, 14) / 14 * 270},70%,50%)`;

/* ================= 緩衝液と塩の加水分解 ================= */
const KA = 1.8e-5, KB = 1.8e-5, KN = Kw / KB, K1 = 4.5e-7, K2 = 4.7e-11, KS = 1.0e-2, KCU = 1.0e-8;
const carb = (h, c) => c * (K1 * h + 2 * K1 * K2) / (h * h + K1 * h + K1 * K2);
const SALT = [
  { n: 'NaCl（KNO₃ も同じ）', F: (h, c) => h - Kw / h, eq: 'Na⁺ も Cl⁻ も水と H⁺ をやりとりしない', kh: '加水分解しない', ap: () => 7, af: '中性 pH = 7' },
  { n: 'CH₃COONa', F: (h, c) => h + c - c * KA / (KA + h) - Kw / h, eq: 'CH₃COO⁻ + H₂O ⇄ CH₃COOH + OH⁻', kh: 'Kh = Kw/Ka = 5.6×10⁻¹⁰', ap: c => 14 + .5 * Math.log10(c * Kw / KA), af: '[OH⁻] = √(cKw/Ka)' },
  { n: 'NH₄Cl', F: (h, c) => h + c * h / (KN + h) - c - Kw / h, eq: 'NH₄⁺ + H₂O ⇄ NH₃ + H₃O⁺', kh: 'Kh = Kw/Kb = 5.6×10⁻¹⁰', ap: c => -.5 * Math.log10(c * Kw / KB), af: '[H⁺] = √(cKw/Kb)' },
  { n: 'Na₂CO₃', F: (h, c) => h + 2 * c - carb(h, c) - Kw / h, eq: 'CO₃²⁻ + H₂O ⇄ HCO₃⁻ + OH⁻', kh: 'Kh = Kw/Ka₂ = 2.1×10⁻⁴（大きい）', ap: c => 14 + .5 * Math.log10(c * Kw / K2), af: '[OH⁻] = √(cKw/Ka₂)' },
  { n: 'NaHCO₃', F: (h, c) => h + c - carb(h, c) - Kw / h, eq: 'HCO₃⁻ + H₂O ⇄ H₂CO₃ + OH⁻ が優勢', kh: 'Kw/Ka₁ = 2.2×10⁻⁸ ＞ Ka₂ = 4.7×10⁻¹¹', ap: () => (-Math.log10(K1) - Math.log10(K2)) / 2, af: 'pH ≒ (pKa₁ + pKa₂)/2' },
  { n: 'NaHSO₄', F: (h, c) => h + c - c * (h + 2 * KS) / (h + KS) - Kw / h, eq: 'HSO₄⁻ ⇄ H⁺ + SO₄²⁻', kh: 'Ka = 1.0×10⁻²（かなり大きい）', ap: c => -Math.log10((-KS + Math.sqrt(KS * KS + 4 * KS * c)) / 2), af: 'x²/(c − x) = Ka を解く' },
  { n: 'CH₃COONH₄', F: (h, c) => h + c * h / (KN + h) - c * KA / (KA + h) - Kw / h, eq: '陽イオンも陰イオンも同じ程度に反応', kh: 'Ka(酢酸) ≒ Kb(NH₃) = 1.8×10⁻⁵', ap: () => 7 + (-Math.log10(KA) + Math.log10(KB)) / 2, af: 'pH ≒ 7 + (pKa − pKb)/2' },
  { n: 'CuSO₄', F: (h, c) => h + c * (2 * h + KCU) / (h + KCU) - 2 * c - Kw / h, eq: '[Cu(H₂O)₄]²⁺ ⇄ [Cu(OH)(H₂O)₃]⁺ + H⁺', kh: 'Ka ≒ 10⁻⁸（目安）', ap: c => -.5 * Math.log10(c * KCU), af: '[H⁺] = √(cKa)' }
];

PDEEP.add('riron-u15', {
  t: 'なぜ塩の水溶液は中性とは限らず、緩衝液は酸や塩基を加えても pH がほとんど変わらないのか',
  sims: [{
    h: 262, cap: '酢酸と酢酸ナトリウムを同じ濃度で含む緩衝液（太線）と純水（点線）に、HCl（右）または NaOH（左）を加えたときの pH（$K_a=2.0\\times10^{-5}$、体積変化は無視、電荷のつり合いから厳密に計算）。加えた量が緩衝液の成分の量を超えると、緩衝作用は急に失われる。',
    params: [{ k: 'c', l: '各成分の濃度', min: .02, max: .2, step: .02, v: .1, u: 'mol/L' }],
    draw(g) {
      const { W, H, p, c } = g, s = g.state, Ka = 2.0e-5, C = p.c;
      const pb = a => { const na = Math.max(a, 0), nb = Math.max(-a, 0); return -Math.log10(solveH(h => h + C + nb - 2 * C * Ka / (Ka + h) - Kw / h - na)); };
      const pw = a => -Math.log10(solveH(h => h - Kw / h - a));
      if (s.C !== C) { s.C = C; s.b = []; s.w = []; for (let i = 0; i <= 120; i++) { const a = -.15 + .3 * i / 120; s.b.push(pb(a)); s.w.push(pw(a)); } }
      const o = { x: 30, y: 56, w: W - 44, h: H - 96, xmin: -.15, xmax: .15, ymin: 0, ymax: 14 }, G = g.axes(o);
      [0, 7, 14].forEach(v => { g.text(v + '', o.x - 4, G.Y(v) + 4, { al: 'right', size: 11, col: c.mut }); g.line(o.x, G.Y(v), o.x + o.w, G.Y(v), c.line, 1, [2, 4]); });
      g.line(G.X(0), o.y, G.X(0), o.y + o.h, c.line, 1);
      g.text('pH', o.x - 4, o.y - 10, { size: 11, col: c.mut, al: 'right' });
      g.text('← NaOH を加える', o.x, o.y + o.h + 16, { size: 11, col: c.mut }); g.text('HCl を加える →', o.x + o.w, o.y + o.h + 16, { size: 11, col: c.mut, al: 'right' });
      g.text('0', G.X(0), o.y + o.h + 16, { size: 11, col: c.mut, al: 'center' });
      const X = i => G.X(-.15 + .3 * i / 120);
      g.poly(s.w.map((v, i) => [X(i), G.Y(v)]), c.a4, 1.6, null, [5, 4]);
      g.poly(s.b.map((v, i) => [X(i), G.Y(v)]), c.fc, 3);
      const a = .15 * Math.sin(g.t * .5), vb = pb(a), vw = pw(a);
      g.line(G.X(a), o.y, G.X(a), o.y + o.h, c.mut, 1);
      g.circle(G.X(a), G.Y(vb), 5, c.fc); g.circle(G.X(a), G.Y(vw), 5, c.a4);
      g.text(`加えた ${a >= 0 ? 'HCl' : 'NaOH'}：${Math.abs(a).toFixed(3)} mol/L`, 8, 16, { size: 12, b: 1 });
      g.text(`緩衝液 pH ${vb.toFixed(2)}`, 8, 34, { size: 12, b: 1, col: c.fc });
      g.text(`純水 pH ${vw.toFixed(2)}`, W - 8, 34, { size: 12, b: 1, col: c.a4, al: 'right' });
    }
  }, {
    h: 236, cap: '塩を選ぶと、どのイオンが水と H⁺ をやりとりするか、そのしやすさ（定数）、pH を示す。三角は電荷のつり合いから厳密に解いた pH、白丸は近似式の値。定数は実測に近い値（酢酸 $K_a$ = アンモニア $K_b$ = $1.8\\times10^{-5}$ など）。',
    params: [{ k: 'sel', l: '塩（1〜8）', min: 1, max: 8, step: 1, v: 2 }, { k: 'c', l: '濃度 $c$', min: .01, max: .5, step: .01, v: .1, u: 'mol/L' }],
    draw(g) {
      const { W, H, p, c } = g, S = SALT[p.sel - 1], ph = -Math.log10(solveH(h => S.F(h, p.c))), ap = S.ap(p.c);
      g.text(`${p.sel}. ${S.n}　${p.c.toFixed(2)} mol/L`, W / 2, 20, { al: 'center', size: 14, b: 1 });
      g.text(S.eq, W / 2, 44, { al: 'center', size: 12 });
      g.text(S.kh, W / 2, 64, { al: 'center', size: 12, col: c.mut });
      const x0 = 20, x1 = W - 20, y0 = 116, hh = 18, X = v => x0 + (x1 - x0) * v / 14;
      for (let i = 0; i < 140; i++) g.rect(X(i / 10), y0, (x1 - x0) / 140 + .6, hh, phCol(i / 10));
      g.rect(x0, y0, x1 - x0, hh, null, c.ink);
      for (let v = 0; v <= 14; v++) { g.line(X(v), y0 + hh, X(v), y0 + hh + 4, c.mut, 1); if (v % 2 === 0) g.text(v + '', X(v), y0 + hh + 16, { al: 'center', size: 11, col: c.mut }); }
      g.text('酸性', x0, y0 - 8, { size: 11, col: c.mut }); g.text('中性', X(7), y0 - 8, { size: 11, col: c.mut, al: 'center' }); g.text('塩基性', x1, y0 - 8, { size: 11, col: c.mut, al: 'right' });
      const bob = 3 * Math.sin(g.t * 3), xp = X(cl(ph, 0, 14));
      g.poly([[xp, y0 - 2 + bob - 14], [xp - 8, y0 - 2 + bob - 26], [xp + 8, y0 - 2 + bob - 26]], c.ink, 1, c.acc);
      g.circle(X(cl(ap, 0, 14)), y0 + hh / 2, 4, c.bg, c.ink, 1.5);
      g.text(`厳密に解いた pH = ${ph.toFixed(2)}`, W / 2, 184, { al: 'center', size: 13, b: 1, col: c.acc });
      g.text(`近似式 ${S.af} → pH ${ap.toFixed(2)}`, W / 2, 206, { al: 'center', size: 12 });
      g.text(ph > 7.05 ? '塩基性' : ph < 6.95 ? '酸性' : 'ほぼ中性', W / 2, 226, { al: 'center', size: 12, b: 1, col: phCol(ph) });
    }
  }, {
    h: 262, cap: '0.10 mol/L の弱酸 20 mL を 0.10 mol/L NaOH で滴定（厳密計算）。点線は同じ濃度の強酸（HCl）。網かけは緩衝作用が強い範囲（pH = p$K_a$ ± 1）。10 mL（半中和点）で pH = p$K_a$、20 mL（中和点）では生じた塩の加水分解で塩基性になる。',
    params: [{ k: 'pk', l: '弱酸の p$K_a$', min: 3, max: 7, step: .1, v: 4.7 }],
    draw(g) {
      const { W, H, p, c } = g, s = g.state, Ka = 10 ** -p.pk;
      const ph = (v, strong) => { const Ca = .1 * 20 / (20 + v), Na = .1 * v / (20 + v); return -Math.log10(solveH(h => h + Na - (strong ? Ca : Ca * Ka / (Ka + h)) - Kw / h)); };
      if (s.k !== p.pk) { s.k = p.pk; s.w = []; s.s = []; for (let i = 0; i <= 160; i++) { const v = 40 * i / 160; s.w.push(ph(v)); s.s.push(ph(v, 1)); } }
      const o = { x: 30, y: 40, w: W - 44, h: H - 84, xmax: 40, ymax: 14 }, G = g.axes(o);
      g.text('NaOH 滴下量（mL）', o.x + o.w, o.y + o.h + 28, { al: 'right', size: 11, col: c.mut });
      A(g, .15, () => g.rect(o.x, G.Y(p.pk + 1), o.w, G.Y(p.pk - 1) - G.Y(p.pk + 1), c.a3));
      [0, 7, 14].forEach(v => g.text(v + '', o.x - 4, G.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      [10, 20, 30].forEach(v => { g.line(G.X(v), o.y + o.h, G.X(v), o.y + o.h - 5, c.mut, 1); g.text(v + '', G.X(v), o.y + o.h + 13, { al: 'center', size: 11, col: c.mut }); });
      const X = i => G.X(40 * i / 160);
      g.poly(s.s.map((v, i) => [X(i), G.Y(v)]), c.mut, 1.3, null, [4, 4]);
      g.poly(s.w.map((v, i) => [X(i), G.Y(v)]), c.fc, 3);
      const peq = ph(20);
      g.circle(G.X(10), G.Y(p.pk), 5, null, c.a3, 2); g.text(`半中和点 pH = pKa = ${p.pk.toFixed(1)}`, G.X(10) + 8, G.Y(p.pk) + 18, { size: 11, b: 1, col: c.a3 });
      g.circle(G.X(20), G.Y(peq), 5, null, c.acc, 2); g.text(`中和点 pH ${peq.toFixed(1)}`, G.X(20) + 8, G.Y(peq) + 4, { size: 11, b: 1, col: c.acc });
      const v = (g.t * 3) % 40, pv = ph(v);
      g.circle(G.X(v), G.Y(pv), 4.5, c.ink);
      g.text(`滴下 ${v.toFixed(1)} mL　pH ${pv.toFixed(2)}`, 8, 18, { size: 12, b: 1 });
    }
  }],
  b: `
<h4>塩の液性は「もとの酸・塩基の強さ」で決まる</h4>
<p>塩は水中で陽イオンと陰イオンに電離します。そのイオンが<b>弱酸の共役塩基</b>（CH<sub>3</sub>COO<sup>−</sup>, CO<sub>3</sub><sup>2−</sup> など）なら水から H<sup>+</sup> を受け取って OH<sup>−</sup> を残し、<b>弱塩基の共役酸</b>（NH<sub>4</sub><sup>+</sup>、水和した Cu<sup>2+</sup> など）なら水に H<sup>+</sup> を渡します。これが<b>塩の加水分解</b>です。強酸の陰イオン（Cl<sup>−</sup>, NO<sub>3</sub><sup>−</sup>, SO<sub>4</sub><sup>2−</sup>）や強塩基の陽イオン（Na<sup>+</sup>, K<sup>+</sup>）は H<sup>+</sup> をほとんどやりとりしません。</p>
<div class="eq">CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O ⇄ CH<sub>3</sub>COOH + OH<sup>−</sup>（塩基性）<br>NH<sub>4</sub><sup>+</sup> + H<sub>2</sub>O ⇄ NH<sub>3</sub> + H<sub>3</sub>O<sup>+</sup>（酸性）</div>
<ul><li>強酸＋強塩基の塩（NaCl, KNO<sub>3</sub>）：中性</li>
<li>弱酸＋強塩基の塩（CH<sub>3</sub>COONa, CH<sub>3</sub>COOK, Na<sub>2</sub>CO<sub>3</sub>）：塩基性</li>
<li>強酸＋弱塩基の塩（NH<sub>4</sub>Cl, NH<sub>4</sub>NO<sub>3</sub>, CuSO<sub>4</sub>）：酸性</li>
<li>弱酸＋弱塩基の塩（CH<sub>3</sub>COONH<sub>4</sub>）：両方のイオンが加水分解します。酢酸の $K_a$ とアンモニアの $K_b$ がどちらも約 $1.8\\times10^{-5}$ で等しいので、生じる H<sup>+</sup> と OH<sup>−</sup> の量がつり合い、ほぼ中性になります。</li></ul>
<p>CuSO<sub>4</sub> の Cu<sup>2+</sup> は水中で [Cu(H<sub>2</sub>O)<sub>4</sub>]<sup>2+</sup> として存在し、正電荷に電子を引かれた配位水の O–H 結合が弱まって H<sup>+</sup> を放出します。Cu(OH)<sub>2</sub> が弱塩基であることの裏返しです。</p>
<sim1>
<div class="key"><b>加水分解定数 $K_h=K_w/K_a$</b><br>
水の濃度は一定なので式に入れず、$K_h=\\frac{[\\mathrm{CH_3COOH}][\\mathrm{OH^-}]}{[\\mathrm{CH_3COO^-}]}$。分子と分母に [H<sup>+</sup>] を掛けると
$K_h=\\frac{[\\mathrm{CH_3COOH}]}{[\\mathrm{CH_3COO^-}][\\mathrm{H^+}]}\\cdot[\\mathrm{H^+}][\\mathrm{OH^-}]=\\frac{K_w}{K_a}$。
共役な酸と塩基では $K_aK_b=K_w$ なので、<b>弱い酸ほどその共役塩基は強い</b>のです。<br>
加水分解した量を $x$ とすると $[\\mathrm{CH_3COOH}]=[\\mathrm{OH^-}]=x$、$K_h$ が小さいので $[\\mathrm{CH_3COO^-}]\\approx c$。よって $x^2/c=K_h$、
$[\\mathrm{OH^-}]=\\sqrt{cK_w/K_a}$。同様に NH<sub>4</sub>Cl では $[\\mathrm{H^+}]=\\sqrt{cK_w/K_b}$。</div>
<p>例：0.20 mol/L CH<sub>3</sub>COONa（$K_a=2.0\\times10^{-5}$）は $[\\mathrm{OH^-}]=\\sqrt{1.0\\times10^{-10}}=1.0\\times10^{-5}$ で pH 9。酢酸 0.10 mol/L 20 mL を同濃度の NaOH で中和した点では、体積が 2 倍になり塩は <b>0.050 mol/L</b> です。これを忘れずに代入すると $[\\mathrm{OH^-}]=5.0\\times10^{-6}$、pOH 5.3、pH 8.7。</p>
<h4>炭酸塩と酸性塩：どちらの反応が勝つか</h4>
<p>CO<sub>3</sub><sup>2−</sup> の共役酸 HCO<sub>3</sub><sup>−</sup> は $K_{a2}=4.7\\times10^{-11}$ と酢酸よりはるかに弱い酸です。そのため $K_h=K_w/K_{a2}\\approx2\\times10^{-4}$ と大きく、同じ濃度なら Na<sub>2</sub>CO<sub>3</sub> は CH<sub>3</sub>COONa や NaHCO<sub>3</sub> よりずっと pH が大きくなります（0.1 mol/L で約 11.6）。</p>
<p>HCO<sub>3</sub><sup>−</sup> は H<sup>+</sup> を出すことも（$K_{a2}=4.7\\times10^{-11}$）受け取ることも（$K_w/K_{a1}=2.2\\times10^{-8}$）できます。受け取る方が大きいので NaHCO<sub>3</sub> は弱塩基性（pH 約 8.3）。「酸性塩」は H を残した塩という<b>組成上の名前</b>で、液性とは関係ありません。一方 HSO<sub>4</sub><sup>−</sup> は硫酸の2段目で電離定数が約 $10^{-2}$ と大きく、HSO<sub>4</sub><sup>−</sup> ⇄ H<sup>+</sup> + SO<sub>4</sub><sup>2−</sup> によって NaHSO<sub>4</sub> は酸性です。</p>
<h4>緩衝液：H<sup>+</sup> も OH<sup>−</sup> も吸収するタンク</h4>
<p>弱酸とその塩（または弱塩基とその塩）を両方多量に含む溶液では、加えた H<sup>+</sup> や OH<sup>−</sup> が次の反応で消費されます。</p>
<div class="eq">CH<sub>3</sub>COO<sup>−</sup> + H<sup>+</sup> → CH<sub>3</sub>COOH<br>CH<sub>3</sub>COOH + OH<sup>−</sup> → CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O<br>NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup> → NH<sub>3</sub> + H<sub>2</sub>O</div>
<p>HCl と NaCl では Cl<sup>−</sup> が H<sup>+</sup> を受け取れないので緩衝液になりません。NH<sub>3</sub> と NH<sub>4</sub>Cl は弱塩基とその塩なのでなります。</p>
<sim0>
<div class="key"><b>$[\\mathrm{H^+}]=K_a\\dfrac{[\\mathrm{CH_3COOH}]}{[\\mathrm{CH_3COO^-}]}$</b><br>
酢酸の電離は多量の CH<sub>3</sub>COO<sup>−</sup> に抑えられる（共通イオン効果）ので、$[\\mathrm{CH_3COOH}]\\approx c_1$、$[\\mathrm{CH_3COO^-}]\\approx c_2$ とおけて $[\\mathrm{H^+}]=K_a c_1/c_2$。対数をとると $\\mathrm{pH}=\\mathrm{p}K_a+\\log_{10}(c_2/c_1)$（ヘンダーソン・ハッセルバルヒの式）。
<ul><li>$c_1=c_2$ なら pH = p$K_a$：0.10/0.10 なら pH = 5 − 0.30 = 4.7</li>
<li>0.20 mol と 0.10 mol なら $[\\mathrm{H^+}]=2K_a$、pH 4.4</li>
<li>HCl 0.050 mol を加えると酢酸 0.15、酢酸イオン 0.050 mol に組みかわり、$[\\mathrm{H^+}]=3K_a$、pH 4.2（純水なら pH 1.3）</li>
<li>水で薄めても $c_1/c_2$ は変わらないので pH はほぼ一定</li>
<li>弱酸の半中和点は酸と塩が等量なので pH = p$K_a$</li>
<li>NH<sub>3</sub> 系は $[\\mathrm{OH^-}]=K_b[\\mathrm{NH_3}]/[\\mathrm{NH_4^+}]$：$K_b=2.0\\times10^{-5}$ の等量混合で pOH 4.7、pH 9.3</li></ul></div>
<div class="uni"><b>緩衝能はなぜ 1:1 で最大か</b> 酸と塩の合計濃度を $C$ とすると、pH を 1 動かすのに必要な強塩基の量（緩衝能）は
$\\beta=2.303\\left([\\mathrm{H^+}]+[\\mathrm{OH^-}]+\\dfrac{CK_a[\\mathrm{H^+}]}{(K_a+[\\mathrm{H^+}])^2}\\right)$。
最後の項は $[\\mathrm{H^+}]=K_a$（酸：塩 = 1:1）で最大値 $C/4$ をとります。また $C$ に比例するので、濃い緩衝液ほど強く、有効なのは pH = p$K_a$ ± 1 程度です。</div>
<sim2>
<h4>血液の緩衝系</h4>
<p>血液では CO<sub>2</sub> + H<sub>2</sub>O ⇄ H<sub>2</sub>CO<sub>3</sub> ⇄ H<sup>+</sup> + HCO<sub>3</sub><sup>−</sup> が主な緩衝系です。実効的な p$K_a$ は約 6.1、[HCO<sub>3</sub><sup>−</sup>] : [CO<sub>2</sub>] ≒ 20 : 1 なので pH = 6.1 + log 20 ≒ 7.4。CO<sub>2</sub> は肺から吐き出され、HCO<sub>3</sub><sup>−</sup> は腎臓で調節されるため、外から H<sup>+</sup> と OH<sup>−</sup> のどちらが来ても強く打ち消せます。</p>
<h4>試験での使い方</h4>
<ul><li>塩：もとの酸・塩基の強弱で液性。弱い方のイオンが加水分解する</li>
<li>塩だけの水溶液：$[\\mathrm{OH^-}]=\\sqrt{cK_w/K_a}$、$[\\mathrm{H^+}]=\\sqrt{cK_w/K_b}$。中和点は体積の増加に注意</li>
<li>緩衝液：まず加えた酸・塩基で物質量を組みかえ、$[\\mathrm{H^+}]=K_a\\times$（酸）/（塩）。体積は約分される</li></ul>`
});

/* ================= 溶解度積 ================= */
const KAGCL = 1.8e-10, KCRO = 1.1e-12;
const SULF = [['CuS', 6.5e-30], ['PbS', 1e-28], ['MnS', 2.5e-13], ['ZnS', 2.2e-18]];
PDEEP.add('riron-u16', {
  t: 'なぜ難溶性塩は「イオン濃度の積」で沈殿が決まり、共通イオンがあると溶けにくくなるのか',
  sims: [{
    h: 250, cap: 'AgCl（$K_{sp}=1.8\\times10^{-10}$）を NaCl 水溶液に溶かす。横軸は NaCl の濃度、縦軸は AgCl の溶解度 $s$（どちらも対数）。$s(s+c)=K_{sp}$ を解いた曲線で、$c$ が $\\sqrt{K_{sp}}$ を超えると $s\\approx K_{sp}/c$ と反比例して下がる。左のビーカーの点は Ag⁺（橙）と Cl⁻（青）。',
    params: [{ k: 'lc', l: 'log c(NaCl)', min: -7, max: -1, step: .1, v: -7 }],
    init(g) { const s = g.state; s.P = []; for (let i = 0; i < 56; i++) s.P.push({ x: 20 + Math.random() * 80, y: 60 + Math.random() * 120, vx: 0, vy: 0, k: i < 16 ? 0 : 1 }); },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, cc = 10 ** p.lc, so = (-cc + Math.sqrt(cc * cc + 4 * KAGCL)) / 2, s0 = Math.sqrt(KAGCL);
      const bx0 = 12, bx1 = 108, by0 = 52, by1 = H - 30;
      A(g, .12, () => g.rect(bx0, by0, bx1 - bx0, by1 - by0, c.a2));
      g.poly([[bx0, by0 - 10], [bx0, by1], [bx1, by1], [bx1, by0 - 10]], c.ink, 2);
      g.rect(bx0 + 2, by1 - 10, bx1 - bx0 - 4, 8, c.line, c.mut);
      g.text('AgCl(固)', (bx0 + bx1) / 2, by1 + 14, { al: 'center', size: 11, col: c.mut });
      const nA = Math.round(16 * so / s0), nC = Math.min(40, Math.round(16 * (so + cc) / s0)); let ia = 0, ic = 0;
      for (const q of s.P) {
        jig(q, Math.min(g.dt, .05), 30); box(q, bx0 + 5, bx1 - 5, by0 + 4, by1 - 15);
        if (q.k === 0 && ia++ < nA) g.circle(q.x, q.y, 3.5, c.acc); if (q.k === 1 && ic++ < nC) g.circle(q.x, q.y, 3, c.a2);
      }
      const o = { x: 142, y: 60, w: W - 154, h: H - 102, xmin: -7, xmax: -1, ymin: -9, ymax: -4 }, G = g.axes(o);
      const pts = []; for (let i = 0; i <= 60; i++) { const l = -7 + 6 * i / 60, x = 10 ** l; pts.push([G.X(l), G.Y(Math.log10((-x + Math.sqrt(x * x + 4 * KAGCL)) / 2))]); }
      g.line(G.X(Math.log10(s0)), o.y, G.X(Math.log10(s0)), o.y + o.h, c.line, 1, [3, 3]);
      g.poly(pts, c.fc, 2.5); g.circle(G.X(p.lc), G.Y(Math.log10(so)), 5, c.acc, c.ink, 1);
      [-7, -5, -3, -1].forEach(v => g.text(v + '', G.X(v), o.y + o.h + 13, { al: 'center', size: 11, col: c.mut }));
      [-9, -7, -5].forEach(v => g.text(v + '', o.x - 3, G.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      g.text('log s', o.x + 4, o.y - 4, { size: 11, col: c.mut }); g.text('log c(NaCl)', o.x + o.w, o.y + o.h + 26, { al: 'right', size: 11, col: c.mut });
      g.text(`[Ag⁺] = s = ${fe(so)} mol/L（純水の ${fe(so / s0, 1)} 倍）`, 8, 16, { size: 12, b: 1 });
      g.text(`[Ag⁺][Cl⁻] = ${fe(so)} × ${fe(so + cc)} = ${fe(so * (so + cc))}`, 8, 34, { size: 11 });
    }
  }, {
    h: 268, cap: 'Cl⁻ と CrO₄²⁻ を含む溶液の [Ag⁺] を少しずつ上げる（横軸は溶液中の [Ag⁺] の対数）。線はそれぞれ溶液に残る割合。必要な [Ag⁺] がずっと小さい AgCl（白）が先に沈み、Cl⁻ がほぼ沈みきってから赤褐色の Ag₂CrO₄ が出る（モール法の終点）。$K_{sp}$：AgCl $1.8\\times10^{-10}$、Ag₂CrO₄ $1.1\\times10^{-12}$。',
    params: [{ k: 'cl', l: '$\\log_{10}[\\mathrm{Cl^-}]_0$', min: -3, max: -1, step: .1, v: -2 }, { k: 'cr', l: '$\\log_{10}[\\mathrm{CrO_4^{2-}}]_0$', min: -3, max: -1, step: .1, v: -2 }],
    draw(g) {
      const { W, H, p, c } = g, C0 = 10 ** p.cl, R0 = 10 ** p.cr;
      const fC = x => Math.min(1, KAGCL / (10 ** x * C0)), fR = x => Math.min(1, KCRO / (10 ** (2 * x) * R0));
      const x = -10 + 7 * ((g.t % 12) / 12), a1 = KAGCL / C0, a2 = Math.sqrt(KCRO / R0), left = KAGCL / a2;
      const bx0 = 12, bx1 = 84, by0 = 22, by1 = 92;
      A(g, .25, () => g.rect(bx0, by0, bx1 - bx0, by1 - by0, '#e0b400'));
      g.poly([[bx0, by0 - 8], [bx0, by1], [bx1, by1], [bx1, by0 - 8]], c.ink, 2);
      const h1 = 16 * (1 - fC(x)), h2 = 12 * (1 - fR(x));
      if (h1 > .3) g.rect(bx0 + 2, by1 - h1 - 1, bx1 - bx0 - 4, h1, c.dark ? '#e8e8e8' : '#f4f4f4', c.mut);
      if (h2 > .3) g.rect(bx0 + 2, by1 - h1 - h2 - 1, bx1 - bx0 - 4, h2, '#a8401c');
      g.text(`[Ag⁺] = ${fe(10 ** x)}`, 96, 22, { size: 12, b: 1 });
      g.text(`AgCl の沈殿開始 ${fe(a1)}`, 96, 42, { size: 11, col: c.a2 });
      g.text(`Ag₂CrO₄ の沈殿開始 ${fe(a2)}`, 96, 60, { size: 11, col: c.ng });
      g.text(`そのとき残る Cl⁻ ${(100 * Math.min(1, left / C0)).toFixed(2)} %`, 96, 78, { size: 11, b: 1 });
      const o = { x: 34, y: 112, w: W - 46, h: H - 148, xmin: -10, xmax: -3, ymin: 0, ymax: 1 }, G = g.axes(o);
      const pc = [], pr = []; for (let i = 0; i <= 140; i++) { const l = -10 + 7 * i / 140; pc.push([G.X(l), G.Y(fC(l))]); pr.push([G.X(l), G.Y(fR(l))]); }
      g.poly(pc, c.a2, 2.5); g.poly(pr, c.ng, 2.5);
      g.line(G.X(x), o.y, G.X(x), o.y + o.h, c.mut, 1, [3, 3]);
      [-10, -8, -6, -4].forEach(v => g.text(v + '', G.X(v), o.y + o.h + 13, { al: 'center', size: 11, col: c.mut }));
      g.text('1', o.x - 4, G.Y(1) + 4, { al: 'right', size: 11, col: c.mut }); g.text('0', o.x - 4, G.Y(0) + 4, { al: 'right', size: 11, col: c.mut });
      g.text('log[Ag⁺]', o.x + o.w, o.y + o.h + 26, { al: 'right', size: 11, col: c.mut });
      g.text('Cl⁻', G.X(-9.6), G.Y(1) + 14, { size: 11, b: 1, col: c.a2 }); g.text('CrO₄²⁻', G.X(-5.8), G.Y(1) + 14, { size: 11, b: 1, col: c.ng });
    }
  }, {
    h: 250, cap: 'H₂S 飽和水溶液（[H₂S] = 0.10 mol/L、$K_1K_2=1.0\\times10^{-21}$）の [S²⁻]（太線）と pH の関係。点線は [M²⁺] = 0.010 mol/L の金属イオンが沈殿し始める [S²⁻]（$K_{sp}$ は目安）。太線が点線より上なら沈殿する。H₂S をほぼ一定とみなせる酸性〜中性の範囲で描いた。',
    params: [{ k: 'ph', l: 'pH', min: 0, max: 7, step: .1, v: 1 }],
    draw(g) {
      const { W, H, p, c } = g, o = { x: 34, y: 28, w: W - 92, h: H - 104, xmin: 0, xmax: 7, ymin: -30, ymax: -6 }, G = g.axes(o);
      const ls = ph => -22 + 2 * ph, cols = [c.a2, c.a4, c.a3, c.acc];
      [-30, -22, -14, -6].forEach(v => g.text(v + '', o.x - 4, G.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      [0, 1, 3, 5, 7].forEach(v => g.text(v + '', G.X(v), o.y + o.h + 13, { al: 'center', size: 11, col: c.mut }));
      g.text('log[S²⁻]', o.x + 4, o.y - 8, { size: 11, col: c.mut }); g.text('pH', o.x + o.w + 6, o.y + o.h + 4, { size: 11, col: c.mut });
      SULF.forEach(([n, k], i) => { const y = G.Y(Math.log10(k / .01)); g.line(o.x, y, o.x + o.w, y, cols[i], 1.5, [5, 3]); g.text(n, o.x + o.w + 4, y + 4, { size: 11, b: 1, col: cols[i] }); });
      g.line(G.X(0), G.Y(ls(0)), G.X(7), G.Y(ls(7)), c.ink, 3);
      const pulse = 4.5 + 1.5 * Math.sin(g.t * 4);
      g.line(G.X(p.ph), o.y, G.X(p.ph), o.y + o.h, c.mut, 1, [2, 3]); g.circle(G.X(p.ph), G.Y(ls(p.ph)), pulse, c.ink);
      g.text(`pH ${p.ph.toFixed(1)}：[S²⁻] = ${fe(10 ** ls(p.ph))} mol/L`, 8, H - 36, { size: 12, b: 1 });
      SULF.forEach(([n, k], i) => { const ok = 10 ** ls(p.ph) * .01 > k; g.text(`${n} ${ok ? '沈殿' : 'なし'}`, 8 + i * ((W - 16) / 4), H - 16, { size: 12, b: ok, col: ok ? cols[i] : c.mut }); });
    }
  }],
  b: `
<h4>溶解平衡と溶解度積</h4>
<p>難溶性の塩も、ごくわずかは溶けて固体と平衡になります。</p>
<div class="eq">AgCl(固) ⇄ Ag<sup>+</sup> + Cl<sup>−</sup>　$K_{sp}=[\\mathrm{Ag^+}][\\mathrm{Cl^-}]$<br>Ag<sub>2</sub>CrO<sub>4</sub>(固) ⇄ 2Ag<sup>+</sup> + CrO<sub>4</sub><sup>2−</sup>　$K_{sp}=[\\mathrm{Ag^+}]^2[\\mathrm{CrO_4^{2-}}]$</div>
<p>係数は指数になり、固体は式に入れません。$K_{sp}$ は平衡定数の一種なので<b>温度だけで決まり</b>、共通イオンの濃度・水の量・沈殿の量では変わりません。</p>
<div class="key"><b>沈殿するかどうかは「仮の積」と $K_{sp}$ の比較</b><br>
沈殿が生じないと仮定したイオン濃度の積 $Q$ を計算します。
<ul><li>$Q>K_{sp}$：過飽和。積が $K_{sp}$ に下がるまで沈殿する</li>
<li>$Q=K_{sp}$：ちょうど飽和</li>
<li>$Q<K_{sp}$：沈殿しない（固体があれば溶ける）</li></ul>
$[\\mathrm{Ag^+}][\\mathrm{Cl^-}]=K_{sp}$ が成り立つのは<b>固体と溶液が共存しているときだけ</b>です。沈殿が残った飽和溶液に水を足しても、固体が溶け出して再び飽和し、$[\\mathrm{Ag^+}]=\\sqrt{K_{sp}}$ のままです。混合の問題は<b>まず薄まった濃度</b>を出します：$2.0\\times10^{-5}$ mol/L どうしの等体積混合では各 $1.0\\times10^{-5}$、積 $1.0\\times10^{-10}<1.8\\times10^{-10}$ で沈殿しません。</div>
<div class="uni"><b>固体が式に入らない理由</b> 熱力学では平衡定数は濃度ではなく<b>活量</b>で書きます。純粋な固体の活量は量によらず 1 なので消えます。$\\Delta G^\\circ=-RT\\ln K_{sp}$ で、ファントホッフの式 $\\dfrac{d\\ln K_{sp}}{dT}=\\dfrac{\\Delta H^\\circ}{RT^2}$ から、溶解が吸熱なら高温で $K_{sp}$ が増えます。PbCl<sub>2</sub> は溶解度が 20℃ の約 1 g/100 g 水から 100℃ の約 3 g へと大きく増えるので、熱水に溶け、ほとんど変わらない AgCl と分離できます。</div>
<h4>溶解度 $s$ と $K_{sp}$：組成の型で式が変わる</h4>
<ul><li>MX 型（AgCl, BaSO<sub>4</sub>）：$[\\mathrm{M}]=[\\mathrm{X}]=s$ で $K_{sp}=s^2$。$K_{sp}=1.0\\times10^{-10}$ なら $s=1.0\\times10^{-5}$ mol/L。BaSO<sub>4</sub> は $2.33\\times10^{-3}/233=1.0\\times10^{-5}$ mol/L 溶けるので $K_{sp}=1.0\\times10^{-10}$</li>
<li>MX<sub>2</sub>・M<sub>2</sub>X 型：$K_{sp}=s(2s)^2=4s^3$。$4.0\\times10^{-12}$ なら $s^3=1.0\\times10^{-12}$、$s=1.0\\times10^{-4}$ mol/L</li></ul>
<p>型が違うと $K_{sp}$ の大小と溶解度の大小は一致しません。実測では AgCl の $K_{sp}$（$1.8\\times10^{-10}$）は Ag<sub>2</sub>CrO<sub>4</sub>（$1.1\\times10^{-12}$）より大きいのに、溶解度は Ag<sub>2</sub>CrO<sub>4</sub>（$6.5\\times10^{-5}$）の方が AgCl（$1.3\\times10^{-5}$）より大きいのです。</p>
<h4>共通イオン効果</h4>
<sim0>
<p>NaCl を加えると Cl<sup>−</sup> が増え、ルシャトリエの原理で溶解平衡が左へ移り、AgCl は溶けにくくなります（$K_{sp}$ は不変）。0.10 mol/L NaCl 中では $[\\mathrm{Cl^-}]\\approx0.10$ なので $[\\mathrm{Ag^+}]=K_{sp}/0.10$。$K_{sp}=1.0\\times10^{-10}$ なら $1.0\\times10^{-9}$ mol/L で、純水中の 1/10000 です。</p>
<p><b>水酸化物と pH</b>：$[\\mathrm{Mg^{2+}}][\\mathrm{OH^-}]^2=K_{sp}$ より、0.10 mol/L の Mg<sup>2+</sup>（$K_{sp}=1.0\\times10^{-11}$）は $[\\mathrm{OH^-}]=1.0\\times10^{-5}$、pH 9 で沈殿し始めます。pH 12 なら共存できる Mg<sup>2+</sup> は $1.0\\times10^{-11}/(10^{-2})^2=1.0\\times10^{-7}$ mol/L まで。NH<sub>4</sub>Cl を多く含むアンモニア水では、NH<sub>4</sub><sup>+</sup> が NH<sub>3</sub> + H<sub>2</sub>O ⇄ NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup> を左へ押して $[\\mathrm{OH^-}]\\approx K_b$（約 $10^{-5}$）に抑えるので、Mg(OH)<sub>2</sub> は積が $K_{sp}$ に届きません。$K_{sp}$ が約 $10^{-38}$ の Fe(OH)<sub>3</sub> は、この程度の [OH<sup>−</sup>] でも十分沈殿します。</p>
<h4>硫化物の沈殿は pH で切りかえられる</h4>
<p>H<sub>2</sub>S の2段の電離をまとめると H<sub>2</sub>S ⇄ 2H<sup>+</sup> + S<sup>2−</sup>、$K_1K_2=\\dfrac{[\\mathrm{H^+}]^2[\\mathrm{S^{2-}}]}{[\\mathrm{H_2S}]}$ なので
$[\\mathrm{S^{2-}}]=\\dfrac{K_1K_2[\\mathrm{H_2S}]}{[\\mathrm{H^+}]^2}$。$[\\mathrm{H_2S}]=[\\mathrm{H^+}]=0.10$ なら $1.0\\times10^{-21}\\times0.10/0.010=1.0\\times10^{-20}$ mol/L。[S<sup>2−</sup>] は [H<sup>+</sup>]<sup>2</sup> に反比例するので、pH を 1 から 3 に上げると $10^4$ 倍、塩酸を加えると小さくなります。</p>
<sim2>
<p>CuS, PbS, Ag<sub>2</sub>S は $K_{sp}$ がきわめて小さく、[S<sup>2−</sup>] が小さい酸性でも積が $K_{sp}$ を超えます。ZnS（や FeS, MnS）は $K_{sp}$ が比較的大きく、中性〜塩基性で [S<sup>2−</sup>] が増えて初めて沈殿します。これが系統分析で酸性と塩基性に分けて H<sub>2</sub>S を通す理由です。</p>
<h4>分別沈殿とモール法</h4>
<sim1>
<p>Cl<sup>−</sup>, CrO<sub>4</sub><sup>2−</sup> 各 0.010 mol/L に Ag<sup>+</sup> を加えると、AgCl は $[\\mathrm{Ag^+}]=1.8\\times10^{-10}/0.010\\approx2\\times10^{-8}$、Ag<sub>2</sub>CrO<sub>4</sub> は $\\sqrt{1.1\\times10^{-12}/0.010}\\approx1\\times10^{-5}$ mol/L で沈殿し始めます。必要な [Ag<sup>+</sup>] が約 1/1000 の AgCl が先です。赤褐色が出た時点で残る Cl<sup>−</sup> は 0.2% 以下なので、これを終点にします（モール法）。</p>
<p>モール法を中性〜弱塩基性で行うのは、酸性では 2CrO<sub>4</sub><sup>2−</sup> + 2H<sup>+</sup> ⇄ Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + H<sub>2</sub>O で指示薬が減り、強塩基性では 2Ag<sup>+</sup> + 2OH<sup>−</sup> → Ag<sub>2</sub>O + H<sub>2</sub>O で Ag<sup>+</sup> が失われるからです。</p>
<h4>沈殿を溶かす・別の沈殿に変える</h4>
<ul><li>ハロゲン化銀の $K_{sp}$ は AgCl（$1.8\\times10^{-10}$）＞ AgBr（$5\\times10^{-13}$）＞ AgI（$8\\times10^{-17}$）。AgCl(固) + I<sup>−</sup> ⇄ AgI(固) + Cl<sup>−</sup> の平衡定数は $K_{sp}(\\mathrm{AgCl})/K_{sp}(\\mathrm{AgI})\\approx2\\times10^6$ と大きく、KI を加えると黄色の AgI に変わります</li>
<li>AgCl + 2NH<sub>3</sub> → [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> + Cl<sup>−</sup>：錯イオンができて遊離の [Ag<sup>+</sup>] が小さくなり、$[\\mathrm{Ag^+}][\\mathrm{Cl^-}]<K_{sp}$ となって溶けます。全体の平衡定数は $K_{sp}\\times K_f\\approx1.8\\times10^{-10}\\times1.6\\times10^7\\approx3\\times10^{-3}$。AgI では約 $10^{-9}$ と小さく、アンモニア水にほとんど溶けません</li></ul>
<h4>試験での使い方</h4>
<ul><li>混合したら先に希釈後の濃度。仮の積と $K_{sp}$ を比べる</li>
<li>溶解度は型に応じて $s^2$ か $4s^3$。共通イオンがあれば $[\\mathrm{X}]\\approx$ 加えた濃度</li>
<li>水酸化物は [OH<sup>−</sup>]、硫化物は [H<sup>+</sup>]<sup>2</sup> を通して pH で決まる</li></ul>`
});

/* ================= コロイド ================= */
const ANI = ['', 'Cl⁻', 'SO₄²⁻', 'PO₄³⁻'];
const coagInit = g => { const s = g.state, W = g.W || 340, H = g.H || 268; s.C = []; for (let i = 0; i < 16; i++) s.C.push({ x: 44 + (i % 4) * (W - 88) / 3 + gs() * 6, y: 80 + Math.floor(i / 4) * (H - 120) / 3 + gs() * 5, vx: 0, vy: 0, m: [[0, 0]] }); };
PDEEP.add('riron-u17', {
  t: 'なぜコロイドは光の通り道を見せ、少量の塩で沈むものと多量の塩でないと沈まないものがあるのか',
  sims: [{
    h: 210, cap: '左は食塩水（溶質は直径 1 nm 以下）、右はコロイド溶液。横からレーザー光を通すと、コロイド粒子が光を散乱して光の通り道が見える（チンダル現象）。1 個の粒子が散らす光は直径の 6 乗に比例し、同じ質量濃度なら全体でおよそ直径の 3 乗に比例する。',
    params: [{ k: 'd', l: '粒子の直径', min: 2, max: 100, step: 1, v: 30, u: 'nm' }],
    draw(g) {
      const { W, H, p, c } = g, by = 88, I = Math.min(1, (p.d / 40) ** 3);
      const b1 = [W * .14, W * .14 + W * .34], b2 = [W * .58, W * .58 + W * .34], yt = 40, yb = 150;
      [b1, b2].forEach(([x0, x1], i) => { A(g, .12, () => g.rect(x0, yt, x1 - x0, yb - yt, i ? c.acc : c.a2)); g.poly([[x0, yt - 10], [x0, yb], [x1, yb], [x1, yt - 10]], c.ink, 2); });
      g.rect(2, by - 7, 16, 14, c.ink); g.line(18, by, W - 4, by, c.ng, 1);
      A(g, .55 * I, () => g.rect(b2[0] + 1, by - 5, b2[1] - b2[0] - 2, 10, c.ng));
      const n = Math.round(40 * I), fr = Math.floor(g.t * 12);
      for (let i = 0; i < n; i++) { const x = b2[0] + 4 + rnd(i, fr) * (b2[1] - b2[0] - 8), y = by - 5 + rnd(i + 50, fr) * 10; g.circle(x, y, 1.6 + rnd(i + 9, fr), c.acc); }
      g.text('食塩水', (b1[0] + b1[1]) / 2, yb + 16, { al: 'center', size: 12, b: 1 }); g.text('コロイド', (b2[0] + b2[1]) / 2, yb + 16, { al: 'center', size: 12, b: 1 });
      g.text('光の道は見えない', (b1[0] + b1[1]) / 2, yb + 32, { al: 'center', size: 11, col: c.mut });
      g.text(I > .05 ? '光の道が見える' : 'ほとんど見えない', (b2[0] + b2[1]) / 2, yb + 32, { al: 'center', size: 11, col: I > .05 ? c.ng : c.mut });
      g.text(`散乱の強さ（相対） ${(100 * I).toFixed(0)}`, W / 2, 18, { al: 'center', size: 12, b: 1 });
      const ex = (b2[0] + b2[1]) / 2; g.arrow(ex, 30, ex, by - 10, c.mut, 1.2); g.text('横から見る', ex + 6, 32, { size: 11, col: c.mut });
    }
  }, {
    h: 220, cap: '小さな点が水分子、大きな円がコロイド粒子。水分子が四方からでたらめにぶつかり、その偏りで粒子がふらふら動く（ブラウン運動）。小さい粒子ほど大きく動く。拡散係数はストークス・アインシュタインの式 $D=k_BT/(6\\pi\\eta r)$（25℃の水）。',
    params: [{ k: 'r', l: '粒子の半径', min: 20, max: 200, step: 10, v: 50, u: 'nm' }],
    init(g) { const s = g.state; s.m = []; for (let i = 0; i < 90; i++) s.m.push({ x: Math.random() * 340, y: 30 + Math.random() * 180, vx: 0, vy: 0 }); s.x = 170; s.y = 115; s.tr = []; },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, dt = Math.min(g.dt, .05), R = 6 + p.r / 10, Dv = 1400 * 50 / p.r;
      for (const q of s.m) { jig(q, dt, 140); box(q, 2, W - 2, 30, H - 2); g.circle(q.x, q.y, 1.5, c.a2); }
      if (dt > 0) { const sg = Math.sqrt(2 * Dv * dt); s.x = cl(s.x + gs() * sg, R + 2, W - R - 2); s.y = cl(s.y + gs() * sg, 30 + R, H - R - 2); s.tr.push([s.x, s.y]); if (s.tr.length > 500) s.tr.shift(); }
      g.poly(s.tr, c.acc, 1.2); g.circle(s.x, s.y, R, c.fc, c.ink, 1);
      const D = 1.38e-23 * 298 / (6 * Math.PI * 0.89e-3 * p.r * 1e-9);
      g.text(`D = ${fe(D)} m²/s`, 8, 18, { size: 12, b: 1 });
      g.text(`1 秒で約 ${(Math.sqrt(2 * D) * 1e6).toFixed(1)} μm 動く`, W - 8, 18, { size: 12, al: 'right' });
    }
  }, {
    h: 268, cap: '正に帯電した水酸化鉄(III)のコロイド（淡い輪は反対符号のイオンの雲＝電気二重層）。電圧をかけると陰極へ動く（電気泳動）。陰イオンの塩を加えると輪が縮んで反発が弱まり、ある濃度を超えると粒子がくっついて沈む（凝析）。必要な濃度の目安は価数 $z$ の 6 乗に反比例するとして描いた（シュルツェ・ハーディの規則）。',
    params: [{ k: 'V', l: '電圧（0/1）', min: 0, max: 1, step: 1, v: 0 }, { k: 'z', l: '陰イオンの価数', min: 1, max: 3, step: 1, v: 1 }, { k: 'lc', l: '塩の濃度（log）', min: -2, max: 2, step: .1, v: -1 }],
    init(g) { g.state.t0 = 0; coagInit(g); },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, dt = Math.min(g.dt, .05), R = 7, cc = 10 ** p.lc, ccc = 50 / p.z ** 6, r = cc / ccc, rep = 1 - Math.min(1, r);
      if (g.t - s.t0 > 24) { s.t0 = g.t; coagInit(g); }
      const y0 = 56, y1 = H - 10, x0 = 26, x1 = W - 26;
      g.rect(10, y0, 8, y1 - y0, c.ng); g.rect(W - 18, y0, 8, y1 - y0, c.a2);
      g.text('＋', 14, y0 - 4, { al: 'center', size: 13, b: 1, col: c.ng }); g.text('−', W - 14, y0 - 4, { al: 'center', size: 13, b: 1, col: c.a2 });
      const ext = q => R + Math.max(...q.m.map(([a, b]) => Math.hypot(a, b)));
      for (const q of s.C) {
        const n = q.m.length; jig(q, dt, 36 / Math.sqrt(n));
        if (p.V) q.x += 45 * rep * dt;
        if (n > 1) q.y += 5 * n * dt;
        const e = ext(q); box(q, x0 + e, x1 - e, y0 + e, y1 - e);
      }
      for (let i = 0; i < s.C.length; i++) for (let j = i + 1; j < s.C.length; j++) {
        const A1 = s.C[i], B = s.C[j]; let nx = 0, ny = 0, dmin = 1e9;
        for (const [a, b] of A1.m) for (const [u, v] of B.m) { const dx = B.x + u - A1.x - a, dy = B.y + v - A1.y - b, d = Math.hypot(dx, dy); if (d < dmin) { dmin = d; nx = dx / (d || 1); ny = dy / (d || 1); } }
        const range = 2 * R + 16 * rep;
        if (dmin < 2 * R + 1 && r >= 1) { const ox = B.x - A1.x, oy = B.y - A1.y; B.m.forEach(([u, v]) => A1.m.push([u + ox, v + oy])); s.C.splice(j, 1); j--; }
        else if (dmin < range) { const push = (range - dmin) * .5; A1.x -= nx * push; A1.y -= ny * push; B.x += nx * push; B.y += ny * push; }
      }
      for (const q of s.C) for (const [a, b] of q.m) {
        if (rep > .02) A(g, .18, () => g.circle(q.x + a, q.y + b, R + 9 * rep, c.a2));
        g.circle(q.x + a, q.y + b, R, '#b5531d', c.ink, .8);
        if (rep > .02) g.text('+', q.x + a, q.y + b + 4, { al: 'center', size: 11, b: 1, col: '#fff' });
      }
      g.text(`${ANI[p.z]} を ${fe(cc)} mmol/L（目安の凝析濃度 ${fe(ccc)}）`, W / 2, 18, { al: 'center', size: 12, b: 1 });
      g.text(r >= 1 ? '凝析：電荷が打ち消され、くっついて沈む' : p.V ? '電気泳動：正コロイドは陰極へ' : '分散：同じ符号の電荷で反発', W / 2, 38, { al: 'center', size: 12, col: r >= 1 ? c.ng : c.fc });
    }
  }],
  b: `
<h4>コロイドは「物質の種類」ではなく「大きさ」</h4>
<p>直径がおよそ 1〜10<sup>2</sup> nm（10<sup>−9</sup>〜10<sup>−7</sup> m）の粒子が散らばった状態をコロイドといいます。ろ紙の目（約 1 μm）より小さいので<b>ろ紙は通りますが</b>、セロハンなどの半透膜の目（数 nm）より大きいので<b>半透膜は通れません</b>。水分子、小さなイオン、グルコースは半透膜を通ります。</p>
<ul><li>分散媒が液体で流動性がある：<b>ゾル</b>。網目構造をつくって流動性を失ったもの：<b>ゲル</b>（寒天・豆腐・ゼリー）。ゲルを乾燥させたもの：<b>キセロゲル</b>（シリカゲル・高野豆腐）</li>
<li>分散媒が気体：<b>エーロゾル</b>（霧は液体、煙は固体の粒）</li>
<li>液体の中に液体の粒：<b>乳濁液</b>（牛乳・マヨネーズ）。液体の中に固体の粒：<b>懸濁液</b>（泥水・墨汁）</li></ul>
<p>でき方でも分けます。デンプンやタンパク質は分子量が大きく 1 分子でコロイドの大きさをもつ<b>分子コロイド</b>。セッケンは一定濃度以上で、水になじまない炭化水素基（疎水基）を内側に、–COO<sup>−</sup>（親水基）を外側の水に向けて数十〜百個集まりミセルをつくる<b>会合コロイド</b>。金・硫黄・粘土・水酸化鉄(III) など本来溶けない物質が細かく散らばったものは<b>分散コロイド</b>です。</p>
<h4>チンダル現象とブラウン運動</h4>
<sim0>
<div class="key"><b>光を散らすのは、粒子が大きいから</b><br>
光の電場が粒子中の電子を揺さぶり、揺れた電子が同じ振動数の光を四方に出し直すのが散乱です。粒子 1 個が散乱する強さは直径の 6 乗に比例し、波長の 4 乗に反比例します（レイリー散乱）。直径 1 nm 以下の溶質しかない真の溶液ではほとんど散乱せず、コロイド粒子でははっきり見えるほど散乱します。限外顕微鏡で見える光の点も、この散乱光です。</div>
<sim1>
<p>ブラウン運動は粒子自身が動き回る力をもつのではなく、<b>熱運動する溶媒分子が不規則に衝突し</b>、その数の偏りで押される運動です。粒子が小さいほど偏りの影響が大きく、よく動きます。</p>
<div class="uni"><b>アインシュタインの理論</b> ブラウン粒子の変位の 2 乗平均は $\\langle x^2\\rangle=2Dt$ と時間に比例し、$D=\\dfrac{k_BT}{6\\pi\\eta r}$（$\\eta$ は粘度）。ペランはこれを測定して $k_B=R/N_A$ からアボガドロ定数を求め、分子の実在を確かめました。</div>
<h4>電荷・電気泳動・透析</h4>
<p>疎水コロイドは表面にイオンを吸着して帯電しています。水酸化鉄(III) は表面に Fe<sup>3+</sup> や H<sup>+</sup> を吸着した<b>正コロイド</b>、粘土・硫黄・金は<b>負コロイド</b>です。直流電圧をかけると反対符号の電極へ動き（電気泳動）、水酸化鉄(III) は<b>陰極</b>へ移動します。</p>
<div class="eq">FeCl<sub>3</sub> + 3H<sub>2</sub>O → Fe(OH)<sub>3</sub> + 3HCl</div>
<p>水酸化鉄(III) のコロイドは<b>沸騰水</b>に FeCl<sub>3</sub> 水溶液を少量加えてつくります。加水分解は吸熱的で、高温・希薄ほど進み、細かい赤褐色の粒子がそろってできます。NaOH を多量に加えると大きな沈殿になってしまいます。できた液をセロハン袋に入れて水に浸すと、H<sup>+</sup> や Cl<sup>−</sup> だけが膜を通って出ていきます。これが<b>透析</b>で、小さなイオンや分子を除いてコロイドを精製する操作です。</p>
<h4>凝析と塩析：安定化のしくみが違う</h4>
<sim2>
<div class="key"><b>疎水コロイドは電荷で、親水コロイドは水和で安定</b><br>
疎水コロイドの粒子は同じ符号の電荷どうしで反発して集まりません。電解質を<b>少量</b>加えると、反対符号のイオンが粒子のまわりに集まって電荷を打ち消し、反発が届く範囲が縮みます。するとファンデルワールス力で引き合ってくっつき、沈殿します（<b>凝析</b>）。反対符号で<b>価数が大きいイオンほど</b>電荷を打ち消す力が強く、少量で効きます。正コロイドには PO<sub>4</sub><sup>3−</sup> ＞ SO<sub>4</sub><sup>2−</sup> ＞ Cl<sup>−</sup>、負コロイドには Al<sup>3+</sup> ＞ Mg<sup>2+</sup> ＞ Na<sup>+</sup> の順です。<br>
親水コロイド（ゼラチン・デンプン・タンパク質・セッケン）は –OH, –COOH, –NH<sub>2</sub> などに多数の水分子が<b>水和</b>して安定しているので、電荷を少し打ち消しても沈みません。<b>多量</b>の電解質を加えると、イオンが水和水を奪って沈殿します（<b>塩析</b>）。</div>
<div class="uni"><b>DLVO 理論とシュルツェ・ハーディの規則</b> 粒子間のエネルギーは、ファンデルワールス引力と電気二重層の反発の和です。二重層の厚さ（デバイ長）は $1/\\sqrt{\\sum c_iz_i^2}$ に比例し、イオンが多く価数が大きいほど薄くなって反発の山が消えます。この理論から、凝析に必要な最小濃度は価数 $z$ のほぼ $z^{-6}$ に比例し、1 価：2 価：3 価で約 $1:\\frac{1}{64}:\\frac{1}{729}$ になります。</div>
<ul><li><b>浄水</b>：濁りの粘土は負コロイド。ミョウバンやポリ塩化アルミニウム（PAC）の Al<sup>3+</sup> は 3 価なので、少量で電荷を打ち消して凝析させます</li>
<li><b>三角州</b>：川の水に分散した粘土（負コロイド）が、海水の Na<sup>+</sup> や Mg<sup>2+</sup> で凝析して河口に積もります</li>
<li><b>保護コロイド</b>：疎水コロイドを親水コロイドが包むと、水和層のおかげで凝析しにくくなります。墨汁のにかわ、絵の具のアラビアゴムが例です</li></ul>
<h4>試験での使い方</h4>
<ul><li>大きさ 1〜10<sup>2</sup> nm：ろ紙は通る、半透膜は通らない（透析）</li>
<li>チンダル＝散乱、ブラウン＝溶媒分子の衝突、電気泳動＝帯電</li>
<li>凝析は疎水・少量・反対符号で高価数、塩析は親水・多量</li></ul>`
});

/* ================= 平衡定数の計算 ================= */
PDEEP.add('riron-u18', {
  t: 'なぜ平衡定数は物質量の表から決まり、$K_P$ と $K_c$ は $(RT)^{\\Delta n}$ でつながるのか',
  sims: [{
    h: 290, cap: 'H₂ + I₂ ⇄ 2HI の物質量の表。初めの量と $K$ を決めると、平衡の量を $\\frac{(n_{HI}+2x)^2}{(n_{H_2}-x)(n_{I_2}-x)}=K$ から解く（$x$ が負なら左向き）。棒は時間とともに平衡へ近づく様子で、反応比 $Q$ が $K$ に近づく。両辺の係数の和が等しいので体積は約分される。',
    params: [{ k: 'K', l: '平衡定数 $K$', min: 1, max: 100, step: 1, v: 64 }, { k: 'a', l: 'H₂ の初めの量', min: 0, max: 2, step: .1, v: 1, u: 'mol' }, { k: 'b', l: 'I₂ の初めの量', min: 0, max: 2, step: .1, v: 1, u: 'mol' }, { k: 'h', l: 'HI の初めの量', min: 0, max: 2, step: .1, v: 0, u: 'mol' }],
    draw(g) {
      const { W, H, p, c } = g, { K, a, b, h } = p;
      let x = 0;
      if (h > 0 || (a > 0 && b > 0)) { let lo = -h / 2, hi = Math.min(a, b); for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if ((h + 2 * m) ** 2 - K * (a - m) * (b - m) > 0) hi = m; else lo = m; } x = (lo + hi) / 2; }
      const cols = ['', 'H₂', 'I₂', 'HI'], cx = [0, 112, 112 + (W - 146) / 2, W - 34];
      const row = (y, lab, v, bold) => { g.text(lab, 8, y, { size: 12, b: 1 }); v.forEach((t, i) => g.text(t, cx[i + 1], y, { al: 'center', size: 12, b: bold })); };
      cols.slice(1).forEach((t, i) => g.text(t, cx[i + 1], 18, { al: 'center', size: 13, b: 1 }));
      g.line(8, 24, W - 8, 24, c.line, 1);
      const f = v => (Math.abs(v) < .005 ? 0 : v).toFixed(2);
      row(42, '初め', [f(a), f(b), f(h)]);
      row(60, '変化', [(x >= 0 ? '−' : '+') + Math.abs(x).toFixed(2), (x >= 0 ? '−' : '+') + Math.abs(x).toFixed(2), (x >= 0 ? '+' : '−') + Math.abs(2 * x).toFixed(2)]);
      row(78, '平衡', [f(a - x), f(b - x), f(h + 2 * x)], 1);
      g.line(8, 84, W - 8, 84, c.line, 1);
      const tt = g.t % 8, fr = 1 - Math.exp(-tt / 1.2), xt = x * fr, n = [a - xt, b - xt, h + 2 * xt];
      const top = Math.max(a, b, h + 2 * Math.max(x, 0), 1), by = 228, sc = 110 / top, bw = 34;
      ['a2', 'a4', 'acc'].forEach((k, i) => { const X = cx[i + 1] - bw / 2; g.rect(X, by - n[i] * sc, bw, n[i] * sc, c[k]); g.text(n[i].toFixed(2), cx[i + 1], by - n[i] * sc - 4, { al: 'center', size: 11 }); });
      g.line(8, by, W - 8, by, c.mut, 1);
      g.text('mol', 8, by - 4, { size: 11, col: c.mut });
      const Q = n[0] * n[1] > 1e-9 ? n[2] ** 2 / (n[0] * n[1]) : Infinity, Q0 = a * b > 1e-9 ? h * h / (a * b) : Infinity;
      g.text(`Q = ${isFinite(Q) ? Q.toFixed(1) : '∞'} → K = ${K}`, 8, by + 22, { size: 12, b: 1 });
      const dir = Math.abs(x) < 1e-4 ? 'Q₀ = K：はじめから平衡' : x > 0 ? `Q₀ = ${isFinite(Q0) ? Q0.toFixed(1) : '0'} < K → 右向き` : `Q₀ = ${isFinite(Q0) ? Q0.toFixed(1) : '∞'} > K → 左向き`;
      g.text(dir, 8, by + 42, { size: 12, col: x >= 0 ? c.fc : c.ng });
    }
  }, {
    h: 262, cap: 'N₂O₄ ⇄ 2NO₂。全圧 $P$ を保ったときの解離度 $\\alpha=\\sqrt{K_P/(K_P+4P)}$（$K_P=\\frac{4\\alpha^2P}{1-\\alpha^2}$ を解いた式）。左は初めの N₂O₄ 24 個のうち解離した分を NO₂（茶色）で示す。圧力を上げると分子数の少ない左向きに移る。$K_c$ は 300 K での値。',
    params: [{ k: 'Kp', l: '$K_P$（×10⁴ Pa）', min: 1, max: 20, step: 1, v: 5 }, { k: 'P', l: '全圧（×10⁵ Pa）', min: .2, max: 5, step: .1, v: 1 }],
    init(g) { const s = g.state; s.q = []; for (let i = 0; i < 24; i++) s.q.push({ x: 20 + Math.random() * 100, y: 50 + Math.random() * 150, vx: 0, vy: 0, th: Math.random() * 6, u: { x: 0, y: 0, vx: 0, vy: 0 } }); },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, dt = Math.min(g.dt, .05), Kp = p.Kp * 1e4, P = p.P * 1e5, al = Math.sqrt(Kp / (Kp + 4 * P)), nd = Math.round(24 * al);
      const x0 = 10, x1 = 136, y0 = 44, y1 = H - 40;
      g.rect(x0, y0, x1 - x0, y1 - y0, null, c.ink);
      s.q.forEach((q, i) => {
        jig(q, dt, 30); box(q, x0 + 8, x1 - 8, y0 + 8, y1 - 8); q.th += dt * 2;
        if (i < nd) { jig(q.u, dt, 30); q.u.x = cl(q.u.x, -14, 14); q.u.y = cl(q.u.y, -14, 14); const ax = cl(q.x + 6 + q.u.x, x0 + 5, x1 - 5), ay = cl(q.y + q.u.y, y0 + 5, y1 - 5); g.circle(q.x - 3, q.y, 4, '#a5481a'); g.circle(ax, ay, 4, '#a5481a'); }
        else { const dx = 4 * Math.cos(q.th), dy = 4 * Math.sin(q.th); g.line(q.x - dx, q.y - dy, q.x + dx, q.y + dy, c.mut, 2); g.circle(q.x - dx, q.y - dy, 3.5, c.line, c.mut, 1); g.circle(q.x + dx, q.y + dy, 3.5, c.line, c.mut, 1); }
      });
      const o = { x: 172, y: 44, w: W - 184, h: H - 84, xmin: 0, xmax: 5, ymin: 0, ymax: 1 }, G = g.axes(o);
      const pts = []; for (let i = 0; i <= 80; i++) { const Pp = .05 + 4.95 * i / 80; pts.push([G.X(Pp), G.Y(Math.sqrt(Kp / (Kp + 4 * Pp * 1e5)))]); }
      g.poly(pts, c.fc, 2.5); g.circle(G.X(p.P), G.Y(al), 5, c.acc, c.ink, 1);
      g.text('α', o.x + 4, o.y - 4, { size: 12, col: c.mut }); g.text('1', o.x - 4, G.Y(1) + 4, { al: 'right', size: 11, col: c.mut });
      [1, 3, 5].forEach(v => g.text(v + '', G.X(v), o.y + o.h + 13, { al: 'center', size: 11, col: c.mut }));
      g.text('P（×10⁵ Pa）', o.x + o.w, o.y + o.h + 28, { al: 'right', size: 11, col: c.mut });
      g.text(`解離度 α = ${al.toFixed(3)}　総物質量 ${(1 + al).toFixed(2)} 倍`, 8, 16, { size: 12, b: 1 });
      g.text(`Kc = Kp/(RT) = ${fe(Kp / (8.31e3 * 300), 2)} mol/L`, 8, 34, { size: 11 });
      g.text(`NO₂ ${2 * nd} 個・N₂O₄ ${24 - nd} 個`, x0, y1 + 16, { size: 11, col: c.mut });
    }
  }, {
    h: 250, cap: 'CaCO₃(固) ⇄ CaO(固) + CO₂。2 秒の時点で容器の体積を変える。一瞬 CO₂ の分圧が変わるが、固体が両方残っている限り CO₂ が CaO と反応して（または CaCO₃ が分解して）、分圧は $K_P$ に戻る。固体の量だけが変わる。',
    params: [{ k: 'r', l: '体積を何倍に', min: .25, max: 2, step: .25, v: .5 }],
    draw(g) {
      const { W, H, p, c } = g, tt = g.t % 10, r = p.r, V = tt < 2 ? 1 : r;
      const pr = t => t < 2 ? 1 : 1 + (1 / r - 1) * Math.exp(-(t - 2) / 1.1), pc = pr(tt), ngas = pc * V, dS = 1 - ngas;
      const x0 = 14, x1 = 104, yb = H - 30, full = 150, yp = yb - 24 - 70 * V;
      g.poly([[x0, yb - 170], [x0, yb], [x1, yb], [x1, yb - 170]], c.ink, 2);
      g.rect(x0 + 2, yp - 8, x1 - x0 - 4, 8, c.mut); g.line((x0 + x1) / 2, yp - 8, (x0 + x1) / 2, yb - 176, c.mut, 3);
      const ca = cl(.5 + dS * .4, 0, 1), sw = x1 - x0 - 4;
      g.rect(x0 + 2, yb - 22, sw * ca, 20, c.line, c.ink); g.rect(x0 + 2 + sw * ca, yb - 22, sw * (1 - ca), 20, c.bg, c.ink);
      g.text('CaCO₃', x0 + 4, yb + 14, { size: 11, col: c.mut }); g.text('CaO', x1 - 2, yb + 14, { size: 11, col: c.mut, al: 'right' });
      const nd = Math.round(18 * ngas);
      for (let i = 0; i < nd; i++) { const x = x0 + 8 + rnd(i, Math.floor(g.t * 6)) * (x1 - x0 - 16), y = yp + 6 + rnd(i + 40, Math.floor(g.t * 6)) * Math.max(4, yb - 30 - yp - 6); g.circle(x, y, 2.6, c.a2); }
      const o = { x: 140, y: 52, w: W - 152, h: H - 92, xmin: 0, xmax: 10, ymin: 0, ymax: 4.2 }, G = g.axes({ ...o, xl: '時間' });
      g.line(o.x, G.Y(1), o.x + o.w, G.Y(1), c.ok, 1, [4, 3]); g.text('Kp', o.x + o.w, G.Y(1) - 4, { al: 'right', size: 11, col: c.ok });
      const pts = []; for (let i = 0; i <= 100; i++) { const t = 10 * i / 100; if (t > tt) break; pts.push([G.X(t), G.Y(Math.min(4.2, pr(t)))]); } g.poly(pts, c.fc, 2.5);
      g.text('p(CO₂)/Kp', o.x + 4, o.y - 6, { size: 11, col: c.mut });
      g.text(`p(CO₂) = ${pc.toFixed(2)} Kp`, 8, 18, { size: 12, b: 1 });
      g.text(tt < 2 ? '平衡' : r < 1 ? '圧縮 → CO₂ が CaO と反応' : r > 1 ? '膨張 → CaCO₃ が分解' : '変化なし', W - 8, 18, { size: 12, al: 'right', col: c.fc });
    }
  }],
  b: `
<h4>平衡定数の式の決まり</h4>
<p>aA + bB ⇄ cC + dD が平衡にあるとき $K=\\dfrac{[\\mathrm{C}]^c[\\mathrm{D}]^d}{[\\mathrm{A}]^a[\\mathrm{B}]^b}$ は温度だけで決まる定数です（質量作用の法則）。<b>固体と溶媒の水は式に入れません</b>。純粋な固体の「濃さ」（活量）は量によらず一定（1）だからです。</p>
<ul><li>C(固) + CO<sub>2</sub> ⇄ 2CO：$K=[\\mathrm{CO}]^2/[\\mathrm{CO_2}]$</li>
<li>CaCO<sub>3</sub>(固) ⇄ CaO(固) + CO<sub>2</sub>：$K_P=p_{\\mathrm{CO_2}}$</li>
<li>単位は濃度の次数から：N<sub>2</sub> + 3H<sub>2</sub> ⇄ 2NH<sub>3</sub> は 2 − 4 = −2 で (mol/L)<sup>−2</sup></li></ul>
<h4>反応式を変えると $K$ はどう変わるか</h4>
<div class="key"><b>式の形から機械的に決まる</b>
<ul><li><b>逆向き</b>：分子と分母が入れかわるので逆数。H<sub>2</sub> + I<sub>2</sub> ⇄ 2HI が 64 なら 2HI ⇄ H<sub>2</sub> + I<sub>2</sub> は 1/64</li>
<li><b>係数を $n$ 倍</b>：すべての指数が $n$ 倍になるので $K^n$。HI ⇄ ½H<sub>2</sub> + ½I<sub>2</sub> は $(1/64)^{1/2}=1/8$</li>
<li><b>式の足し算</b>：A ⇄ B と B ⇄ C を足すと $\\frac{[\\mathrm{B}]}{[\\mathrm{A}]}\\cdot\\frac{[\\mathrm{C}]}{[\\mathrm{B}]}=\\frac{[\\mathrm{C}]}{[\\mathrm{A}]}$ で [B] が消えるので $K_1K_2$</li></ul></div>
<div class="uni"><b>$\\Delta G^\\circ=-RT\\ln K$</b> 平衡定数は標準反応ギブズエネルギーと $\\Delta G^\\circ=-RT\\ln K$ で結ばれます。反応式を足すと $\\Delta G^\\circ$ が足されるので $\\ln K$ が足され $K$ は積に、逆向きは符号が変わるので逆数に、$n$ 倍は $n$ 乗になります。$K$ は熱力学（どこまで進むか）で決まり、速さは活性化エネルギーで決まる別の量です。$K$ が $10^{10}$ のように大きくても、平衡時にほぼ生成物だけになるというだけで、速く進むとは限りません（H<sub>2</sub> と O<sub>2</sub> は室温で混ぜても反応しない）。</div>
<h4>物質量の表で解く</h4>
<p>①初めの物質量、②変化量（係数の比で $x$, $2x$ …）、③平衡の物質量を表にし、④濃度 = 物質量/体積を $K$ に代入します。</p>
<ul><li>H<sub>2</sub>, I<sub>2</sub> 各 1.0 mol から HI 1.6 mol：H<sub>2</sub>, I<sub>2</sub> は 0.20 mol ずつ残り、$K=1.6^2/(0.20\\times0.20)=64$</li>
<li>$K=36$ で各 1.0 mol から：$(2x)^2/(1.0-x)^2=36$ の平方根をとり $2x/(1.0-x)=6$、$x=0.75$、HI 1.5 mol</li>
<li>$K=64$ で HI 2.0 mol だけから：H<sub>2</sub> が $x$ 生じると $(2.0-2x)/x=8$、$x=0.20$ mol</li>
<li>エステル化：酢酸・エタノール各 1.0 mol から酢酸エチル 2/3 mol なら $K=(2/3)^2/(1/3)^2=4.0$。逆に $K=4.0$ なら $x/(1-x)=2$ で $x=2/3\\approx0.67$ mol</li></ul>
<p>両辺の係数の和が等しい反応では、濃度 $n/V$ の $V$ が分子と分母で約分されます。だから体積を 2 倍にしても各物質の物質量は変わらず、$K$ を物質量のまま計算できます。</p>
<sim0>
<p><b>どちらへ進むか</b>：平衡でない時点の濃度で同じ式を計算した値を反応比 $Q$ とよびます。$Q<K$ なら右向き、$Q>K$ なら左向きに進みます。[H<sub>2</sub>] = [I<sub>2</sub>] = 0.10、[HI] = 0.50 では $Q=0.25/0.010=25<64$ なので右向き。</p>
<h4>解離度と圧平衡定数</h4>
<p>N<sub>2</sub>O<sub>4</sub> ⇄ 2NO<sub>2</sub> で N<sub>2</sub>O<sub>4</sub> $n$ mol のうち割合 $\\alpha$ が解離すると、N<sub>2</sub>O<sub>4</sub> $n(1-\\alpha)$、NO<sub>2</sub> $2n\\alpha$、合計 $n(1+\\alpha)$。1.0 mol、$\\alpha=0.20$ なら合計 1.2 mol。1.0 L で NO<sub>2</sub> 0.40 mol なら N<sub>2</sub>O<sub>4</sub> は 0.80 mol 残り、$K_c=0.40^2/0.80=0.20$ mol/L。</p>
<p>分圧はモル分率 × 全圧なので $p_{\\mathrm{N_2O_4}}=\\frac{1-\\alpha}{1+\\alpha}P$、$p_{\\mathrm{NO_2}}=\\frac{2\\alpha}{1+\\alpha}P$。代入して
$K_P=\\dfrac{p_{\\mathrm{NO_2}}^2}{p_{\\mathrm{N_2O_4}}}=\\dfrac{4\\alpha^2P}{1-\\alpha^2}$。$K_P=5.0\\times10^4$、$P=1.0\\times10^5$ なら $4\\alpha^2/(1-\\alpha^2)=0.5$ より $\\alpha=1/3$。分圧が与えられれば直接 $K_P=(4.0\\times10^4)^2/(2.0\\times10^4)=8.0\\times10^4$ Pa。</p>
<sim1>
<h4>$K_P$ と $K_c$ の関係</h4>
<div class="key">気体の状態方程式から各気体の分圧は $p=\\frac{n}{V}RT=[\\;]RT$。これを $K_P$ に代入すると
$K_P=\\dfrac{([\\mathrm{C}]RT)^c([\\mathrm{D}]RT)^d}{([\\mathrm{A}]RT)^a([\\mathrm{B}]RT)^b}=K_c(RT)^{\\Delta n}$、$\\Delta n=(c+d)-(a+b)$（気体の係数のみ）。
<ul><li>N<sub>2</sub>O<sub>4</sub> ⇄ 2NO<sub>2</sub>：$\\Delta n=+1$、$K_P=0.20\\times8.3\\times10^3\\times300\\approx5.0\\times10^5$ Pa</li>
<li>2SO<sub>2</sub> + O<sub>2</sub> ⇄ 2SO<sub>3</sub>：$\\Delta n=-1$ で $K_P=K_c(RT)^{-1}$</li>
<li>H<sub>2</sub> + I<sub>2</sub> ⇄ 2HI：$\\Delta n=0$ なので $K_P=K_c$（$K_c=50$ なら $K_P=50$）</li></ul></div>
<h4>固体を含む平衡</h4>
<sim2>
<p>CaCO<sub>3</sub>(固) ⇄ CaO(固) + CO<sub>2</sub> では $K_P=p_{\\mathrm{CO_2}}$ そのものです。温度一定で体積を半分にすると、一瞬分圧は 2 倍になりますが、CO<sub>2</sub> の一部が CaO と反応して CaCO<sub>3</sub> に戻り、最終的な分圧は<b>元と同じ</b>になります。</p>
<h4>試験での使い方</h4>
<ul><li>表（初め・変化・平衡）をつくり、濃度に直して代入。$\\Delta n=0$ なら体積は約分</li>
<li>二乗の形は平方根をとって一次式に</li>
<li>解離度の問題は総物質量 $(1+\\alpha)$ 倍を忘れずに。$K_P=K_c(RT)^{\\Delta n}$</li></ul>`
});
})();
