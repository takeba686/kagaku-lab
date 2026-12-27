/* 化学：くわしい解説（muki）
   本文・見出し・説明文の «…» は化学式として変換する：数字→下付き、^2+ ^- →上付き（例 «[Cu(NH3)4]^2+»） */
(() => {
const fx = s => s.replace(/\^(\d*[+-])/g, '<sup>$1</sup>').replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>');
const X = s => String(s || '').replace(/«([^»]+)»/g, (m, x) => fx(x));
const A = (k, o) => { o.t = X(o.t); o.b = X(o.b); (o.sims || []).forEach(s => { if (s.cap) s.cap = X(s.cap); }); PDEEP.add(k, o); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pr = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };

/* ---- 光の色（波長 nm → RGB） ---- */
function rgbA(l) {
  let r = 0, g = 0, b = 0;
  if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
  else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else r = 1;
  const f = clamp(l < 420 ? .3 + .7 * (l - 380) / 40 : l > 700 ? .3 + .7 * (780 - l) / 80 : 1, 0, 1);
  return [r * f, g * f, b * f].map(v => clamp(v, 0, 1));
}
const wl = l => { const v = rgbA(l); return `rgb(${v.map(x => Math.round(255 * Math.pow(x, .8))).join(',')})`; };
/* 白色光から λ0 付近（幅 sg）を吸収したときに見える色 */
function seen(l0, sg, dep) {
  let s = [0, 0, 0], s0 = [0, 0, 0];
  for (let l = 380; l <= 780; l += 5) { const c = rgbA(l), a = 1 - dep * Math.exp(-(((l - l0) / sg) ** 2) / 2); for (let i = 0; i < 3; i++) { s[i] += c[i] * a; s0[i] += c[i]; } }
  return `rgb(${s.map((v, i) => Math.round(255 * clamp(1 - (1 - v / s0[i]) * 2.4, 0, 1))).join(',')})`;
}
/* スペクトルの帯 */
function spec(g, x, y, w, h) { for (let i = 0; i < w; i++) g.rect(x + i, y, 1.2, h, wl(380 + 400 * i / w)); }
const L2X = (x, w, l) => x + w * (l - 380) / 400;
/* 試験管 */
function tubePath(k, x, y, w, h) { k.beginPath(); k.moveTo(x, y); k.lineTo(x, y + h - w / 2); k.arc(x + w / 2, y + h - w / 2, w / 2, Math.PI, 0, true); k.lineTo(x + w, y); }
function tube(g, x, y, w, h, o = {}) {
  const k = g.ctx; k.save(); tubePath(k, x, y, w, h); k.closePath(); k.clip();
  const lv = y + h * (1 - (o.lvl == null ? .72 : o.lvl));
  if (o.liq) { k.fillStyle = o.liq; k.fillRect(x, lv, w, h); }
  if (o.cloud) { k.fillStyle = o.cloud; k.fillRect(x, lv, w, h); }
  if (o.ppt && o.pa > 0) { k.fillStyle = o.ppt; const ph = h * .3 * o.pa; k.fillRect(x, y + h - ph, w, ph); }
  k.restore(); k.save(); tubePath(k, x, y, w, h); k.strokeStyle = g.c.ink; k.lineWidth = 1.5; k.stroke(); k.restore();
}
/* ゆらぐ粒 */
function dots(g, x1, x2, y1, y2, n, col, seed, r) {
  if (y2 - y1 < 3) return;
  for (let i = 0; i < n; i++) g.circle(x1 + 3 + (x2 - x1 - 6) * pr(i + seed) + Math.sin(g.t * 3 + i) * 1.5, y1 + 3 + (y2 - y1 - 6) * pr(i * 7 + seed + 3) + Math.cos(g.t * 2.6 + i * 1.7) * 1.5, r || 2.3, col);
}
function fillA(g, pts, col, a) { g.ctx.save(); g.ctx.globalAlpha = a; g.poly(pts, null, 0, col); g.ctx.restore(); }

/* ---- 共通シミュ：d 軌道の分裂と色（遷移金属・色クイズで使う） ---- */
const SECT = [['赤', 700, '#e0322a'], ['橙', 605, '#f08a1c'], ['黄', 580, '#f2d21b'], ['緑', 530, '#3aa64a'], ['青', 470, '#2a6fd6'], ['紫', 415, '#7c3cc4']];
const sect = l => l >= 620 ? 0 : l >= 590 ? 1 : l >= 570 ? 2 : l >= 495 ? 3 : l >= 450 ? 4 : 5;
const DEX = [[12.5, '[Cu(H₂O)₄]²⁺ 水色'], [16.7, '[Cu(NH₃)₄]²⁺ 深青'], [17.4, '[Cr(H₂O)₆]³⁺ 青紫'], [20.3, '[Ti(H₂O)₆]³⁺ 赤紫'], [21.5, '[Cr(NH₃)₆]³⁺ 黄'], [22.9, '[Co(NH₃)₆]³⁺ 黄橙']];
const DSPLIT = {
  h: 280, cap: '配位子の場で d 軌道が2組に分かれ、そのエネルギー差 $\\Delta$ に等しい光（$\\lambda=hc/\\Delta$）が吸収される。見える色は吸収された色の<b>補色</b>（色相環の反対側）。$\\Delta$ を大きくすると吸収が短波長側へ動き、色が「水色 → 深青 → 紫 → 黄」と変わる。',
  params: [{ k: 'D', l: '$\\Delta$（千cm⁻¹）', min: 10, max: 26, step: .1, v: 16.7 }],
  draw(g) {
    const { W, c, p } = g, lam = 1e4 / p.D, s = sect(lam), ph = (g.t % 2.6) / 2.6;
    /* エネルギー図 */
    const ex = 14, ew = Math.min(150, W * .44), mid = 92, gap = p.D * 3.4;
    g.text('自由イオン', ex, 18, { size: 11, col: c.mut }); g.text('八面体錯体', ex + ew * .55, 18, { size: 11, col: c.mut });
    for (let i = 0; i < 5; i++) g.line(ex + i * 9, mid, ex + i * 9 + 7, mid, c.ink, 2);
    const ux = ex + ew * .55, yE = mid - gap * .6, yT = mid + gap * .4;
    for (let i = 0; i < 2; i++) g.line(ux + i * 16, yE, ux + i * 16 + 13, yE, c.ink, 2);
    for (let i = 0; i < 3; i++) g.line(ux + i * 16 - 8, yT, ux + i * 16 + 5, yT, c.ink, 2);
    g.line(ex + 46, mid, ux - 10, yE, c.line, 1, [3, 3]); g.line(ex + 46, mid, ux - 10, yT, c.line, 1, [3, 3]);
    g.text('eg', ux + 34, yE + 4, { size: 11, col: c.mut }); g.text('t₂g', ux + 42, yT + 4, { size: 11, col: c.mut });
    g.arrow(ux + 60, yT, ux + 60, yE, c.acc, 1.5); g.text('Δ', ux + 64, mid + 4, { size: 13, b: 1, col: c.acc });
    const up = ph > .45; g.circle(up ? ux + 6 : ux - 2, up ? yE - 5 : yT - 5, 4, c.a2);
    if (ph < .45) { const k = g.ctx, x0 = ux - 70, x1 = ux - 12, yy = yT - 22; k.save(); k.strokeStyle = wl(clamp(lam, 385, 775)); k.lineWidth = 2.5; k.beginPath();
      for (let i = 0; i <= 40; i++) { const xx = x0 + (x1 - x0) * i / 40 * (ph / .45); k.lineTo(xx, yy + 5 * Math.sin(i * .9)); } k.stroke(); k.restore(); g.text('光', x0, yy - 9, { size: 11, col: c.mut }); }
    /* 色相環 */
    const cx = W - 74, cy = 86, R = 52;
    SECT.forEach((q, i) => { const a0 = -Math.PI / 2 + i * Math.PI / 3 - Math.PI / 6, a1 = a0 + Math.PI / 3; const pts = [[cx, cy]]; for (let j = 0; j <= 10; j++) { const a = a0 + (a1 - a0) * j / 10; pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
      fillA(g, pts, q[2], i === s ? 1 : i === (s + 3) % 6 ? .95 : .35); const am = (a0 + a1) / 2; g.text(q[0], cx + R * .72 * Math.cos(am), cy + R * .72 * Math.sin(am) + 4, { size: 12, b: 1, al: 'center', col: '#fff' }); });
    const as = -Math.PI / 2 + s * Math.PI / 3, ao = as + Math.PI;
    g.text('吸収', Math.min(W - 16, cx + (R + 12) * Math.cos(as)), cy + (R + 12) * Math.sin(as) + 4, { size: 11, al: 'center', b: 1, col: c.ng });
    g.text('見える', Math.min(W - 20, cx + (R + 14) * Math.cos(ao)), cy + (R + 14) * Math.sin(ao) + 4, { size: 11, al: 'center', b: 1, col: c.ok });
    const col = seen(lam, 50, .95); g.circle(cx, cy, 20, col, c.ink, 1.5);
    /* スペクトル */
    const sx = 14, sw = W - 28, sy = 180; spec(g, sx, sy, sw, 16);
    const k = g.ctx; k.save(); for (let i = 0; i < sw; i++) { const l = 380 + 400 * i / sw, a = .92 * Math.exp(-(((l - lam) / 50) ** 2) / 2); k.fillStyle = `rgba(0,0,0,${a})`; k.fillRect(sx + i, sy, 1.2, 16); } k.restore();
    g.rect(sx, sy, sw, 16, null, c.line);
    if (lam <= 780) g.arrow(L2X(sx, sw, lam), sy - 12, L2X(sx, sw, lam), sy - 1, c.ink, 1.5);
    g.text('400', L2X(sx, sw, 400), sy + 29, { size: 11, al: 'center', col: c.mut }); g.text('550', L2X(sx, sw, 550), sy + 29, { size: 11, al: 'center', col: c.mut }); g.text('700 nm', L2X(sx, sw, 700), sy + 29, { size: 11, al: 'center', col: c.mut });
    g.text(`吸収 ${lam.toFixed(0)} nm（${SECT[s][0]}）→ 見える色は${SECT[(s + 3) % 6][0]}系`, 14, 246, { size: 12, b: 1 });
    const near = DEX.reduce((a, q) => Math.abs(q[0] - p.D) < Math.abs(a[0] - p.D) ? q : a);
    g.text(Math.abs(near[0] - p.D) < .8 ? `例：${near[1]}（Δ≈${near[0]}）` : '例に近づけると錯イオン名が出ます', 14, 266, { size: 12, col: c.mut });
  }
};

/* ================= 気体 ================= */
const GAS = [['H₂', 2, .018, 'w'], ['O₂', 32, .031, 'w'], ['N₂', 28, .016, 'w'], ['NO', 30, .047, 'w', '空気中の O₂ とすぐ反応するので空気と置換しない'], ['CO', 28, .023, 'w', '分子量が空気とほぼ同じで有毒'], ['CO₂', 44, .88, 'd', '溶けにくさは中程度。水上置換でも集められる'], ['Cl₂', 71, 2.3, 'd', '水と一部反応（HCl＋HClO）'], ['H₂S', 34, 2.6, 'd'], ['SO₂', 64, 39, 'd'], ['NO₂', 46, null, 'd', '水と反応して HNO₃ と NO になる'], ['HCl', 36.5, 440, 'd'], ['NH₃', 17, 700, 'u']];
A('muki-k0', {
  t: '気体の捕集法・検出反応・製法の条件は、なぜそう決まるのか',
  sims: [{
    h: 270, cap: '気体を選ぶと、判断の順序（①溶けやすさ → ②空気 29 との比較）と捕集のようすが動く。気体の密度は $\\rho=\\dfrac{PM}{RT}$ なので、同じ温度・圧力なら分子量 $M$ に比例する。',
    params: [{ k: 'gs', l: '気体の番号', min: 1, max: 12, step: 1, v: 12 }],
    draw(g) {
      const { W, c, p } = g, [n, M, s, m, note] = GAS[p.gs - 1];
      g.text(`${n}　分子量 ${M}`, 10, 18, { b: 1, size: 14 });
      g.text(s == null ? '① 水と反応してよく溶ける' : `① 水1体積に約 ${s} 体積溶ける（20℃）`, 10, 38, { size: 12 });
      g.text(m === 'w' ? '⇒ 溶けにくいので 水上置換' : `② ${M} ${M > 29 ? '>' : '<'} 空気 29 ⇒ ${m === 'd' ? '重いので 下方置換' : '軽いので 上方置換'}`, 10, 56, { size: 12, b: 1, col: c.acc });
      if (note) g.text('※ ' + note, 10, 73, { size: 11, col: c.mut });
      const x0 = 12, y0 = 86, ph = clamp((g.t % 4.5) / 3.8, 0, 1), cx = x0 + 88, gc = n === 'Cl₂' ? '#b4c41e' : n === 'NO₂' ? '#a0461e' : c.a2, wc = 'rgba(70,150,215,.33)';
      if (m === 'w') {
        g.rect(x0, y0 + 70, 150, 85, wc); g.poly([[x0, y0 + 55], [x0, y0 + 155], [x0 + 150, y0 + 155], [x0 + 150, y0 + 55]], c.ink, 1.5);
        const wv = y0 + 12 + 100 * ph; g.rect(cx - 17, wv, 34, y0 + 120 - wv, wc); dots(g, cx - 17, cx + 17, y0 + 10, wv, Math.round(14 * ph), gc, 3);
        g.poly([[cx - 17, y0 + 120], [cx - 17, y0 + 8], [cx + 17, y0 + 8], [cx + 17, y0 + 120]], c.ink, 1.5);
        g.poly([[x0 + 14, y0], [x0 + 14, y0 + 140], [cx, y0 + 140], [cx, y0 + 124]], c.ink, 3);
        for (let i = 0; i < 4; i++) { const b = (g.t * 1.3 + i / 4) % 1, by = y0 + 122 - b * (y0 + 122 - wv); if (by > wv + 3) g.circle(cx + Math.sin(i * 2 + g.t * 6) * 3, by, 3, null, gc, 1.5); }
        g.text('水上置換', x0, y0 + 174, { size: 12, b: 1 });
      } else if (m === 'd') {
        const gt = y0 + 150 - 116 * ph; fillA(g, [[cx - 18, gt], [cx + 18, gt], [cx + 18, y0 + 150], [cx - 18, y0 + 150]], gc, .2);
        dots(g, cx - 18, cx + 18, gt, y0 + 150, Math.round(16 * ph), gc, 5); dots(g, cx - 18, cx + 18, y0 + 32, gt, Math.round(12 * (1 - ph)), c.mut, 9);
        g.poly([[cx - 18, y0 + 30], [cx - 18, y0 + 150], [cx + 18, y0 + 150], [cx + 18, y0 + 30]], c.ink, 1.5);
        g.poly([[x0 + 10, y0 + 12], [cx + 5, y0 + 12], [cx + 5, y0 + 142]], c.ink, 3);
        g.arrow(cx - 8, y0 + 28, cx - 26, y0 + 4, c.mut, 1.5); g.text('空気が出る', x0, y0 + 40, { size: 11, col: c.mut });
        g.text('下方置換', x0, y0 + 174, { size: 12, b: 1 });
      } else {
        const gb = y0 + 20 + 116 * ph; fillA(g, [[cx - 18, y0 + 20], [cx + 18, y0 + 20], [cx + 18, gb], [cx - 18, gb]], gc, .2);
        dots(g, cx - 18, cx + 18, y0 + 20, gb, Math.round(16 * ph), gc, 5); dots(g, cx - 18, cx + 18, gb, y0 + 138, Math.round(12 * (1 - ph)), c.mut, 9);
        g.poly([[cx - 18, y0 + 140], [cx - 18, y0 + 18], [cx + 18, y0 + 18], [cx + 18, y0 + 140]], c.ink, 1.5);
        g.poly([[x0 + 10, y0 + 162], [cx + 5, y0 + 162], [cx + 5, y0 + 28]], c.ink, 3);
        g.arrow(cx - 10, y0 + 142, cx - 28, y0 + 156, c.mut, 1.5); g.text('空気', x0 + 10, y0 + 150, { size: 11, col: c.mut });
        g.text('上方置換', x0, y0 + 182, { size: 12, b: 1 });
      }
      /* 右：重さと溶けやすさ */
      const rx = 180, rw = W - rx - 10, sc = rw / 75;
      g.text('密度 ∝ 分子量', rx, y0 + 12, { size: 12, b: 1 });
      g.rect(rx, y0 + 20, 29 * sc, 12, c.mut); g.text('空気 29', rx + 29 * sc + 4, y0 + 31, { size: 11, col: c.mut });
      g.rect(rx, y0 + 38, M * sc, 12, gc); g.text(`${n} ${M}`, rx + M * sc + 4, y0 + 49, { size: 11 });
      g.text('水への溶けやすさ', rx, y0 + 80, { size: 12, b: 1 });
      const lv = s == null ? 3.2 : Math.log10(s) + 2; g.rect(rx, y0 + 88, rw, 12, null, c.line); g.rect(rx, y0 + 88, rw * clamp(lv / 5, .02, 1), 12, s != null && s < 1 ? c.a3 : c.ng);
      g.text('0.01', rx, y0 + 113, { size: 11, col: c.mut }); g.text('1', rx + rw * .4, y0 + 113, { size: 11, col: c.mut, al: 'center' }); g.text('1000倍', rx + rw, y0 + 113, { size: 11, col: c.mut, al: 'right' });
      g.text(s != null && s < 1 ? '溶けにくい' : '溶ける', rx, y0 + 132, { size: 12, b: 1, col: s != null && s < 1 ? c.a3 : c.ng });
    }
  }, {
    h: 220, cap: '石灰水 «Ca(OH)2» に «CO2» を通じ続ける。沈殿量は «CO2» が «Ca(OH)2» と同じ物質量のとき最大で、2倍で再び 0（すべて «Ca(HCO3)2» として溶ける）。',
    draw(g) {
      const { W, c } = g, T = 9, t = g.t % T, x = Math.min(2, t * 2 / 7), pa = x <= 1 ? x : 2 - x;
      g.text(x <= 1 ? 'Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O' : 'CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂', 10, 16, { size: 12, b: 1, col: x <= 1 ? c.acc : c.a2 });
      tube(g, 30, 40, 38, 150, { liq: 'rgba(170,215,240,.45)', cloud: `rgba(255,255,255,${.9 * pa})` });
      dots(g, 32, 66, 84, 186, Math.round(30 * pa), '#ffffff', 11, 2.6);
      for (let i = 0; i < 30 * pa; i++) g.circle(35 + 28 * pr(i + 11) + Math.sin(g.t * 3 + i) * 1.5, 87 + 96 * pr(i * 7 + 14) + Math.cos(g.t * 2.6 + i * 1.7) * 1.5, 2.6, null, c.mut, .7);
      g.line(49, 22, 49, 175, c.ink, 2.5);
      if (t < 7) for (let i = 0; i < 4; i++) { const b = (g.t * 1.1 + i / 4) % 1; g.circle(49 + Math.sin(i * 3 + g.t * 5) * 4, 178 - b * 92, 2.5, null, c.a2, 1.2); }
      g.text('CO₂', 56, 34, { size: 11, col: c.a2 });
      const Ax = g.axes({ x: 100, y: 34, w: W - 116, h: 140, xmax: 2, ymax: 1.15, xl: 'CO₂（mol比）', yl: 'CaCO₃ の沈殿量' });
      g.poly([[Ax.X(0), Ax.Y(0)], [Ax.X(1), Ax.Y(1)], [Ax.X(2), Ax.Y(0)]], c.line, 1.5, null, [4, 4]);
      const pts = []; for (let i = 0; i <= 40; i++) { const v = x * i / 40; pts.push([Ax.X(v), Ax.Y(v <= 1 ? v : 2 - v)]); } g.poly(pts, c.fc, 2.5);
      g.circle(Ax.X(x), Ax.Y(pa), 5, c.acc);
      g.line(Ax.X(1), Ax.Y(0), Ax.X(1), Ax.Y(0) + 5, c.mut, 1); g.text('1', Ax.X(1), Ax.Y(0) + 16, { size: 11, al: 'center', col: c.mut });
      g.text(x <= 1 ? '白濁していく' : 'HCO₃⁻ になって溶ける', Ax.X(1.05), Ax.Y(1.08), { size: 12, b: 1 });
    }
  }],
  b: `
<h4>捕集法：まず「水に溶けるか」、次に「空気より重いか」</h4>
<p>水上置換は、集めた気体に空気が混ざらず、量も目で見えるので最もよい方法です。だから<b>使えるなら必ず水上置換</b>を選びます。水に溶けてしまう気体だけ、しかたなく空気と入れかえます。</p>
<div class="key">同じ温度・圧力では、理想気体の状態方程式から密度は $\\rho=\\dfrac{PM}{RT}$、つまり<b>分子量に比例</b>します。空気の平均分子量は $0.78\\times28+0.21\\times32+0.01\\times40\\approx29$。<br>
«NH3»（17）だけが軽い ⇒ 上方置換。«HCl»（36.5）«Cl2»（71）«SO2»（64）«NO2»（46）«H2S»（34）«CO2»（44）は重い ⇒ 下方置換。</div>
<sim0>
<p><b>溶けやすさの理由</b>：«H2»・«O2»・«N2» は無極性で、水と弱い分散力しかはたらかないので溶けにくい。«NH3» は水と水素結合をつくり、«HCl» は水中で電離（強い水和）するので、1体積の水に数百体積も溶けます。«SO2»・«Cl2»・«CO2»・«NO2» は水と<b>反応</b>して溶けます。</p>
<p><b>NO と CO が水上置換なのは</b>、どちらも水に溶けにくいからです。加えて NO は空気中で «2NO + O2 → 2NO2» とすぐ反応し、CO は分子量 28 が空気とほぼ同じなので、空気と置換する方法はどのみち使えません。</p>
<h4>検出反応は「酸化還元」と「酸塩基」で説明できる</h4>
<ul><li><b>ヨウ化カリウムデンプン紙</b>：«I^-» を «I2» に酸化できる気体が青紫にする。標準電極電位は «Cl2»（1.36 V）・«O3»（2.07 V）が «I2»（0.54 V）より高いので、電子は «I^-» から移ります。<div class="eq">«Cl2 + 2KI → 2KCl + I2»<br>«O3 + 2KI + H2O → I2 + O2 + 2KOH»</div></li>
<li><b>«NH3» と濃塩酸の白煙</b>：気体どうしの中和 «NH3 + HCl → NH4Cl» で、できたイオン結晶の微粒子が煙に見えます。«NH3» は N の非共有電子対で «H^+» を受け取るので、高校で扱う唯一の塩基性気体です。</li>
<li><b>«H2S» と «Pb^2+»</b>：黒色の «PbS»。理由は下の「大学範囲」。</li>
<li><b>«SO2» と «H2S»</b>：S の酸化数は «SO2» で +4、«H2S» で −2。+4 は中間の酸化数なので、より強い還元剤の «H2S» が相手だと «SO2» が酸化剤になります。<div class="eq">«SO2 + 2H2S → 3S + 2H2O»</div></li></ul>
<h4>石灰水が白濁し、やがて透明に戻るわけ</h4>
<sim1>
<p>«CO3^2-»（2価）と «Ca^2+» の結晶は格子エネルギーが大きく、水に溶けません。«CO2» をさらに通じると «CO3^2-» が «HCO3^-»（1価）に変わり、電荷が小さく格子エネルギーが小さい «Ca(HCO3)2» は溶けます。鍾乳洞はこの逆反応（«CO2» が抜けて «CaCO3» が析出）でできます。</p>
<h4>製法で使う薬品の役割</h4>
<ul><li><b>塩素の洗気</b>：«MnO2 + 4HCl → MnCl2 + Cl2 + 2H2O»（加熱）。出てくる気体には揮発した «HCl» と水蒸気が混じります。«HCl» は水に «Cl2» の約200倍も溶けるので、<b>先に水</b>で «HCl» だけを除き、<b>後で濃硫酸</b>で乾燥します。逆にすると、乾かした後に水を通るので水蒸気が戻ってしまいます。塩基性の液を使わないのは «Cl2 + 2NaOH → NaCl + NaClO + H2O» で塩素自体が吸収されるからです。</li>
<li><b>«MnO2» の二つの顔</b>：«H2O2» の分解では反応の前後で変化しない<b>触媒</b>（活性化エネルギーを下げるだけ）。濃塩酸との反応では Mn が +4 → +2 になる<b>酸化剤</b>です。</li>
<li><b>ギ酸と濃硫酸</b>：«HCOOH → CO + H2O»。濃硫酸は水との結合（水和）のエネルギーが非常に大きく、分子から H と O を 2:1 で引き抜く<b>脱水剤</b>です。</li></ul>
<div class="uni"><b>HSAB（硬い・軟らかい酸塩基）</b>：«Pb^2+»・«Cu^2+»・«Ag^+» のように大きく分極しやすい陽イオンは「軟らかい酸」、«S^2-» は「軟らかい塩基」で、軟らかいどうしは共有結合性の強い結合をつくります。そのため «PbS» の溶解度積は約 $10^{-28}$ と極端に小さく、ごく微量の «H2S» でも沈殿します。黒いのは «PbS» のバンドギャップが約 0.4 eV と小さく、可視光（1.6〜3.3 eV）をすべて吸収するからです。<br>
<b>塩素の発生に加熱と濃塩酸が要る理由</b>：標準電位は «MnO2/Mn^2+» 1.23 V ＜ «Cl2/Cl^-» 1.36 V で、標準状態では反応は進みません。ネルンストの式 $E=E^\\circ-\\dfrac{RT}{nF}\\ln Q$ より、«[H^+]» と «[Cl^-]» を大きくし（濃塩酸）、温度を上げて «Cl2» を追い出すと、反応が進む向きに傾きます。</div>
<h4>試験での使い方</h4>
<ul><li>捕集法：溶けにくい（«H2, O2, N2, NO, CO»）→ 水上。溶ける → 29 と比べる。軽いのは «NH3» だけ。</li>
<li>洗気の順は「水 → 濃硫酸」。乾燥剤は気体と反応しないもの（«NH3» にはソーダ石灰）。</li>
<li>「酸化剤か還元剤か」は酸化数の高低で判断。中間の酸化数（«SO2» の S、«H2O2» の O）は相手しだい。</li></ul>`
});


/* ================= 工業的製法 ================= */
const Kp = T => Math.exp(-27.47 + 12625 / T); /* N2+3H2⇄2NH3 の Kp [atm^-2]（実測値に合わせた近似式） */
function yeq(P, T) { const K = Kp(T) * P * P * 27 / 256; let a = 0, b = .999; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (m * m / Math.pow(1 - m, 4) < K) a = m; else b = m; } return a; }
const EL = [['Cu₂O', -337, .150, '#c0392b'], ['FeO', -544, .138, '#8d5a2b'], ['ZnO', -701, .201, '#7f8c8d'], ['Al₂O₃', -1117, .209, '#2e86c1'], ['MgO', -1203, .217, '#8e44ad']];
A('muki-k1', {
  t: 'ハーバー法・接触法・溶融塩電解…工業的製法の条件と触媒は、なぜそう選ばれるのか',
  sims: [{
    h: 275, cap: '上：平衡時の «NH3» の割合（«N2»：«H2» = 1：3）。圧力を上げると増え、温度を上げると減る。細い点線は 100 atm（下）と 400 atm（上）。下：その条件で平衡に近づく速さ（点線は同じ圧力・450℃）。低温ほど平衡収率は高いが、ほとんど進まない。速さはアレニウスの式（活性化エネルギー 120 kJ/mol と仮定）による模式。',
    params: [{ k: 'P', l: '圧力', min: 50, max: 400, step: 50, v: 200, u: 'atm' }, { k: 'T', l: '温度', min: 300, max: 700, step: 25, v: 450, u: '℃' }],
    draw(g) {
      const { W, p, c } = g, TK = p.T + 273, y = yeq(p.P, TK), k = Math.exp(-14434 * (1 / TK - 1 / 723));
      g.text(`平衡収率 ${(y * 100).toFixed(1)} %　速さ ×${k < 10 ? k.toFixed(k < .1 ? 3 : 2) : k.toFixed(0)}（450℃比）`, 10, 15, { size: 12, b: 1 });
      const A1 = g.axes({ x: 34, y: 28, w: W - 48, h: 92, xmin: 300, xmax: 700, ymin: 0, ymax: 70, yl: '平衡時の NH₃ [%]' });
      [100, 400].forEach(P => { const pts = []; for (let T = 300; T <= 700; T += 10) pts.push([A1.X(T), A1.Y(100 * yeq(P, T + 273))]); g.poly(pts, c.line, 1, null, [3, 3]); });
      const pts = []; for (let T = 300; T <= 700; T += 5) pts.push([A1.X(T), A1.Y(100 * yeq(p.P, T + 273))]); g.poly(pts, c.fc, 2.5);
      fillA(g, [[A1.X(400), A1.Y(70)], [A1.X(500), A1.Y(70)], [A1.X(500), A1.Y(0)], [A1.X(400), A1.Y(0)]], c.acc, .12);
      g.text('実際の操業', A1.X(450), A1.Y(4), { size: 11, al: 'center', col: c.acc });
      g.circle(A1.X(p.T), A1.Y(100 * y), 5, c.acc);
      [300, 400, 500, 600].forEach(T => g.text(T, A1.X(T), A1.Y(0) + 13, { size: 11, al: 'center', col: c.mut })); g.text('[℃]', A1.X(700), A1.Y(0) + 13, { size: 11, al: 'right', col: c.mut });
      const A2 = g.axes({ x: 34, y: 160, w: W - 48, h: 88, xmax: 10, ymax: 70, xl: '時間（相対）', yl: 'NH₃ [%]' });
      const yr = yeq(p.P, 723), q = []; for (let i = 0; i <= 60; i++) { const s = 10 * i / 60; q.push([A2.X(s), A2.Y(100 * yr * (1 - Math.exp(-.5 * s)))]); } g.poly(q, c.mut, 1.5, null, [4, 3]);
      g.line(A2.X(0), A2.Y(100 * y), A2.X(10), A2.Y(100 * y), c.acc, 1, [2, 3]);
      const tt = clamp((g.t % 7) / 5, 0, 1) * 10, r = []; for (let i = 0; i <= 60; i++) { const s = tt * i / 60; r.push([A2.X(s), A2.Y(100 * y * (1 - Math.exp(-.5 * k * s)))]); } g.poly(r, c.fc, 2.5);
      g.text(`${p.T}℃`, A2.X(tt) + 4, A2.Y(100 * y * (1 - Math.exp(-.5 * k * tt))) - 4, { size: 11, b: 1, col: c.fc });
    }
  }, {
    h: 260, cap: 'エリンガム図：酸素 1 mol と反応して酸化物ができるときの $\\Delta G^\\circ$。<b>下の線ほど酸化物が安定</b>。オレンジの «2C + O2 → 2CO» の線より上にある酸化物は、その温度で炭素に還元される。Al と Mg は図の範囲では還元できない ⇒ 電気分解でつくる。',
    params: [{ k: 'T', l: '温度', min: 0, max: 1800, step: 50, v: 900, u: '℃' }],
    draw(g) {
      const { W, H, p, c } = g, TK = p.T + 273, G = (a, b, t) => a + b * (t + 273), gC = t => -221 - .179 * (t + 273);
      const Ax = g.axes({ x: 40, y: 30, w: W - 82, h: H - 62, xmin: 0, xmax: 1800, ymin: -1200, ymax: 0 });
      [0, 600, 1200, 1800].forEach(v => g.text(v + (v === 1800 ? '℃' : ''), Ax.X(v), H - 18, { size: 11, al: 'center', col: c.mut }));
      g.text('ΔG° [kJ/mol O₂]', 42, 26, { size: 11, col: c.mut });
      [-1000, -500].forEach(v => { g.text(v, 36, Ax.Y(v) + 4, { size: 11, al: 'right', col: c.mut }); g.line(40, Ax.Y(v), W - 42, Ax.Y(v), c.line, .5, [2, 4]); });
      const red = [];
      EL.forEach(([n, a, b, col], i) => {
        g.line(Ax.X(0), Ax.Y(G(a, b, 0)), Ax.X(1800), Ax.Y(G(a, b, 1800)), col, 2);
        if (i === 0) g.text(n, W - 40, Ax.Y(G(a, b, 1800)) + 4, { size: 11, b: 1, col });
        else g.text(n, Ax.X(30), Ax.Y(G(a, b, 0)) - 4, { size: 11, b: 1, col });
        const ok = G(a, b, p.T) > gC(p.T); if (ok) red.push(n.replace(/O.*$|₂O.*$/, ''));
        g.circle(Ax.X(p.T), Ax.Y(G(a, b, p.T)), ok ? 4 + 1.5 * Math.sin(g.t * 6) : 3, ok ? c.ok : c.mut);
      });
      g.line(Ax.X(0), Ax.Y(gC(0)), Ax.X(1800), Ax.Y(gC(1800)), c.acc, 3);
      g.text('C→CO', W - 40, Ax.Y(gC(1800)) + 4, { size: 11, b: 1, col: c.acc });
      g.line(Ax.X(p.T), Ax.Y(0), Ax.X(p.T), Ax.Y(-1200), c.ink, 1, [4, 3]);
      g.text(`${p.T}℃：C で還元できる → ${red.join('・') || 'なし'}`, 10, 14, { size: 12, b: 1, col: c.ok });
    }
  }],
  b: `
<h4>ハーバー・ボッシュ法：平衡と速さの「妥協」</h4>
<div class="eq">«N2 + 3H2 ⇄ 2NH3»　(発熱 92 kJ)</div>
<p>条件は約 400〜600℃、$1\\sim3\\times10^7$ Pa、«Fe3O4» を主成分とする触媒です。</p>
<div class="key"><b>高圧</b>：左辺 4 分子 → 右辺 2 分子。圧平衡定数 $K_p=\\dfrac{p_{\\rm NH_3}^2}{p_{\\rm N_2}\\,p_{\\rm H_2}^3}$ に全圧 $P$ を入れると、モル分率 $x$ について $\\dfrac{x_{\\rm NH_3}^2}{x_{\\rm N_2}x_{\\rm H_2}^3}=K_pP^2$。<b>圧力を2倍にすると右辺は4倍</b>になり、«NH3» の割合が増えます（ル・シャトリエの原理の中身）。<br>
<b>高温</b>：発熱反応なので温度を上げると $K_p$ は小さくなり、収率だけなら損です。それでも高温にするのは、«N≡N» の結合エネルギーが 945 kJ/mol と非常に大きく、低温では触媒があっても<b>遅すぎる</b>からです。</div>
<sim0>
<p>さらに、出てきた混合気体を冷やして «NH3»（沸点 −33℃。水素結合で液化しやすい）だけを液体として抜き、残りの «N2»・«H2» を戻して再び反応させます。生成物を取り除くので、平衡は右へ動き続けます。</p>
<div class="uni"><b>なぜ温度で K が変わるか</b>：$\\Delta G^\\circ=\\Delta H^\\circ-T\\Delta S^\\circ=-RT\\ln K$。この反応は分子数が減るので $\\Delta S^\\circ<0$（約 −0.2 kJ/(mol·K)）。$T$ が大きいと $-T\\Delta S^\\circ$ の正の寄与が勝ち、$K$ が小さくなります（ファントホッフの式 $\\dfrac{d\\ln K}{dT}=\\dfrac{\\Delta H^\\circ}{RT^2}<0$）。<br>
<b>触媒の役割</b>：鉄の表面で «N2» が解離吸着する段階が律速です。触媒は正反応と逆反応の活性化エネルギーを同じだけ下げるので、<b>平衡の位置（収率）は変えず、平衡に達するまでの時間だけを縮めます</b>。«N» を強く吸着しすぎる金属は生成物を離さず、弱すぎる金属は «N2» を切れない。中間の鉄が適当（サバティエの原理）。</div>
<h4>オストワルト法と接触法：触媒は「選択性」と「速さ」のため</h4>
<div class="eq">«4NH3 + 5O2 → 4NO + 6H2O»（Pt）<br>«2NO + O2 → 2NO2»<br>«3NO2 + H2O → 2HNO3 + NO»</div>
<p>«NH3» を触媒なしで燃やすと、熱力学的にもっと有利な «4NH3 + 3O2 → 2N2 + 6H2O» が進んでしまいます。白金網に約 800℃で<b>ごく短時間（千分の数秒）</b>だけ触れさせると、NO ができる経路だけが速く進みます。触媒は「どの生成物ができるか」を選ぶこともできるのです。出た NO は再び酸化して使うので、全体をまとめると «NH3 + 2O2 → HNO3 + H2O»、«NH3» 1 mol から «HNO3» 1 mol です。</p>
<div class="eq">«2SO2 + O2 ⇄ 2SO3»（«V2O5»、約 450℃、発熱）</div>
<p>«V2O5» は自分が «SO2» を酸化して «V2O4»（V は +5 → +4）になり、それを «O2» が元に戻す、という酸化還元のサイクルで働きます。«SO3» を水に直接吹き込むと、激しい発熱で硫酸の細かい霧になり、液に吸収されません。そこで濃硫酸に吸収させて発煙硫酸にし、希硫酸で薄めます。原料の «SO2» は硫黄や黄鉄鉱 «FeS2» を燃やしてつくります。</p>
<h4>アンモニアソーダ法：「いちばん溶けにくい塩」が沈む</h4>
<div class="eq">«NaCl + NH3 + CO2 + H2O»<br>→ «NaHCO3↓ + NH4Cl»</div>
<p>溶液中には «Na^+, NH4^+, Cl^-, HCO3^-» があり、組み合わせの4つの塩のうち、20℃の溶解度が最も小さいのが «NaHCO3»（約 10 g/100 g 水。«NaCl・NH4Cl» は約 37）です。だから «NaHCO3» だけが沈殿します。先に «NH3» を溶かすのは、中性の食塩水には «CO2» がわずかしか溶けないからで、塩基性にすると «CO2» が «HCO3^-» として大量に溶けます。«2NaHCO3 → Na2CO3 + H2O + CO2» の «CO2» も、«NH4Cl» から回収する «NH3» も再利用されます。全体は «2NaCl + CaCO3 → Na2CO3 + CaCl2» ですが、水中では逆向き（«CaCO3» の沈殿）が起こるので、直接は反応させられません。</p>
<h4>電気分解でしかつくれない金属・物質</h4>
<p><b>Al が水溶液から得られない理由</b>：«Al^3+/Al» の標準電位は −1.66 V、水の還元（中性で約 −0.41 V）よりはるかに低いので、陰極では «H2» が先に出ます。そこで融かした «Al2O3» を電解します。«Al2O3» の融点は約 2050℃と高すぎるので、氷晶石 «Na3AlF6» に溶かして約 960℃で電解します（凝固点降下と同じ考え方）。陽極の炭素は «O^2-» と反応して «CO・CO2» になり、消耗します。</p>
<p><b>イオン交換膜法</b>：陽極 «2Cl^- → Cl2 + 2e^-»、陰極 «2H2O + 2e^- → H2 + 2OH^-»。膜には負電荷の基（«−SO3^-» など）が固定されていて陰イオンを反発し、«Na^+» だけを通します。«Cl^-» が陰極側に入らないので純粋な «NaOH» が得られ、«Cl2» と «OH^-» も混ざりません。</p>
<sim1>
<p><b>鉄は炭素で還元できる</b>：溶鉱炉ではコークスからできた CO が «Fe2O3 + 3CO → 2Fe + 3CO2» と還元し、生じた «CO2» は高温のコークスで «CO2 + C → 2CO» と CO に戻ります（この反応は気体分子が増える＝$\\Delta S>0$ なので高温で有利）。«CaCO3» は «CaO» になり、«SiO2» と «CaSiO3»（スラグ）をつくって不純物を除きます。銑鉄は炭素を約 4％含み硬くもろいので、転炉で «O2» を吹き込んで炭素を燃やし、鋼にします。</p>
<p><b>銅の電解精錬</b>：粗銅を陽極、純銅を陰極に、0.3 V 程度の低い電圧で電解します。Cu よりイオン化傾向の大きい Zn・Fe・Ni は陽極でイオンになりますが、陰極では Cu のほうが還元されやすいので析出せず、溶液に残ります。Ag・Au はイオンにならずに陽極泥として沈み、Pb は «PbSO4» として沈みます。</p>
<h4>試験での使い方</h4>
<ul><li>「なぜ高圧？」→ 分子数の減る向きに平衡が移動。「なぜ高温？」→ 速さのため（収率は下がる）。触媒は収率を変えない。</li>
<li>イオン化傾向が Al 以上の金属は溶融塩電解。Zn〜Pb は C・CO で還元。</li>
<li>オストワルト法の物質量は全体の式 «NH3 + 2O2 → HNO3 + H2O» で一気に計算する。</li></ul>`
});


/* ================= 典型金属 ================= */
const G2 = [['Mg', 72, .0009, 33.7], ['Ca', 100, .17, .21], ['Sr', 118, .8, .013], ['Ba', 135, 3.9, .00024]];
A('muki-k2', {
  t: 'アルカリ金属・2族・両性金属の性質は、なぜそうなるのか',
  sims: [{
    h: 260, cap: '2族の水酸化物は下へ行くほど溶けやすく、硫酸塩は逆に溶けにくくなる（縦軸は対数、g/100 g 水、20℃付近）。左はイオンの大きさ（pm）を同じ縮尺で描いたもの。小さい陰イオン «OH^-» と大きい陰イオン «SO4^2-» で、陽イオンの大きさの効き方が逆になる。',
    draw(g) {
      const { W, c } = g, i = Math.floor(g.t / 2.2) % 4, [m, r] = G2[i], sc = .085;
      g.text(`${m}²⁺（${r} pm）`, 10, 18, { size: 13, b: 1 });
      const cy1 = 70, cy2 = 170, x0 = 16;
      g.circle(x0 + 12 + r * sc, cy1, r * sc, c.fc); g.circle(x0 + 12 + 2 * r * sc + 137 * sc, cy1, 137 * sc, c.a3);
      g.text('OH⁻', x0 + 12 + 2 * r * sc + 137 * sc, cy1 + 4, { size: 11, al: 'center', col: '#fff', b: 1 });
      g.circle(x0 + 12 + r * sc, cy2, r * sc, c.fc); g.circle(x0 + 12 + 2 * r * sc + 258 * sc, cy2, 258 * sc, c.a4);
      g.text('SO₄²⁻', x0 + 12 + 2 * r * sc + 258 * sc, cy2 + 4, { size: 11, al: 'center', col: '#fff', b: 1 });
      g.text('小さい陽イオンほど', 10, 108, { size: 11, col: c.mut }); g.text('格子が強く固まる', 10, 122, { size: 11, col: c.mut });
      g.text('陰イオンが大きいと', 10, 220, { size: 11, col: c.mut }); g.text('水和の強さが勝つ', 10, 234, { size: 11, col: c.mut });
      const bx = Math.max(140, W - 190), bw = W - bx - 8;
      [['M(OH)₂', 2, 26], ['MSO₄', 3, 140]].forEach(([lab, k, y]) => {
        g.text(lab, bx, y, { size: 12, b: 1 }); const y0 = y + 90;
        g.line(bx, y0, bx + bw, y0, c.mut, 1);
        G2.forEach((q, j) => { const v = Math.log10(q[k]) + 4, h = v * 13.5, xx = bx + 8 + j * bw / 4; g.rect(xx, y0 - h, bw / 4 - 14, h, j === i ? c.acc : c.line);
          g.text(q[0], xx + (bw / 4 - 14) / 2, y0 + 13, { size: 11, al: 'center', col: c.mut });
          if (j === i) g.text(q[k] >= .1 ? q[k] + ' g' : q[k].toExponential(0).replace('e', '×10^'), bx + bw, y + 0, { size: 11, al: 'right', b: 1, col: c.acc }); });
      });
    }
  }, {
    h: 230, cap: '金属イオンの水溶液に塩基を少しずつ加える。«Al^3+» は «NaOH» の過剰で «[Al(OH)4]^-»、«Zn^2+» は «NaOH» でも «NH3» でも錯イオンになって溶ける。«Al(OH)3» は «NH3» 水には溶けない。',
    params: [{ k: 'm', l: '金属 1/2', min: 1, max: 2, step: 1, v: 1 }, { k: 'r', l: '塩基 1/2', min: 1, max: 2, step: 1, v: 1 }],
    draw(g) {
      const { W, c, p } = g, T = 10, t = g.t % T, x = Math.min(5, t * 5 / 8), Al = p.m === 1, Na = p.r === 1;
      const n = Al ? 3 : 2, f = v => v <= n ? v / n : Na ? Math.max(0, (4 - v) / (4 - n)) : Al ? 1 : Math.max(0, 1 - (v - 2) / 3);
      const pa = f(x);
      const sp = x < .15 ? (Al ? 'Al³⁺' : 'Zn²⁺') : pa > .98 ? (Al ? 'Al(OH)₃↓' : 'Zn(OH)₂↓') : x <= n ? (Al ? 'Al³⁺ と Al(OH)₃↓' : 'Zn²⁺ と Zn(OH)₂↓') : pa > .02 ? '沈殿が溶けていく' : Na ? (Al ? '[Al(OH)₄]⁻（無色）' : '[Zn(OH)₄]²⁻（無色）') : '[Zn(NH₃)₄]²⁺（無色）';
      g.text(`${Al ? '1: Al³⁺' : '2: Zn²⁺'} に ${Na ? '1: NaOH' : '2: NH₃'} 水溶液を加える`, 10, 16, { size: 12, col: c.mut });
      g.text(sp, 10, 206, { size: 13, b: 1, col: pa > .02 ? c.ink : c.ok });
      tube(g, 26, 36, 38, 150, { liq: 'rgba(170,215,240,.45)', cloud: `rgba(255,255,255,${.9 * pa})` });
      for (let i = 0; i < 34 * pa; i++) g.circle(30 + 30 * pr(i + 5) + Math.sin(g.t * 3 + i) * 1.2, 82 + 96 * pr(i * 7 + 8) + Math.cos(g.t * 2.6 + i) * 1.2, 2.6, '#fff', c.mut, .7);
      if (t < 8) { const dy = (g.t * 2) % 1; g.circle(45, 30 + dy * 50, 3, c.a2); }
      g.text(Na ? 'NaOH' : 'NH₃', 70, 34, { size: 11, col: c.a2 });
      const Ax = g.axes({ x: 96, y: 34, w: W - 110, h: 140, xmax: 5.6, ymax: 1.15, xl: Na ? 'OH⁻ の量' : 'NH₃ の量', yl: '沈殿の量' });
      const pts = []; for (let i = 0; i <= 100; i++) { const v = 5 * i / 100; pts.push([Ax.X(v), Ax.Y(f(v))]); } g.poly(pts, c.line, 1.5, null, [4, 4]);
      const q = []; for (let i = 0; i <= 100; i++) { const v = x * i / 100; q.push([Ax.X(v), Ax.Y(f(v))]); } g.poly(q, c.fc, 2.5); g.circle(Ax.X(x), Ax.Y(pa), 5, c.acc);
      if (Na) [n, 4].forEach(v => { g.line(Ax.X(v), Ax.Y(0), Ax.X(v), Ax.Y(0) + 4, c.mut, 1); g.text(v, Ax.X(v), Ax.Y(0) + 15, { size: 11, al: 'center', col: c.mut }); });
      g.text(Al ? (Na ? 'Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻' : 'Al³⁺ はアンミン錯体をつくらない') : (Na ? 'Zn(OH)₂ + 2OH⁻ → [Zn(OH)₄]²⁻' : 'Zn(OH)₂ + 4NH₃ → [Zn(NH₃)₄]²⁺ + 2OH⁻'), 10, 225, { size: 12, col: c.a2 });
    }
  }],
  b: `
<h4>アルカリ金属：価電子1個が「遠くて弱い」</h4>
<div class="key">原子番号が大きくなると電子殻が1つずつ増え、最外殻の s 電子は核から遠く、内側の電子に遮へいされます。<br>
⇒ <b>イオン化エネルギーが小さくなり、電子を失いやすい＝反応性が高くなる</b>（Li 520 → Cs 376 kJ/mol）。<br>
⇒ 金属結合は「陽イオンと自由電子の引き合い」なので、1個の電子が広い体積に薄まると結合が弱くなり、<b>融点が下がります</b>（Li 181℃ → Na 98℃ → K 64℃ → Cs 28℃）。</div>
<p>だから同じ周期表の縦の傾向でも、反応性は上がり、融点は下がります。単体は空気中の «O2»・水と «2Na + 2H2O → 2NaOH + H2» のように反応するので、O–H を持たず反応しない石油（灯油）中に保存します（Li は石油より軽く浮いてしまうので、流動パラフィンなどに封じます）。</p>
<p><b>体心立方格子</b>：価電子が1個しかなく結合が方向性のない弱いものなので、最密構造（充填率 74％）と体心立方（68％）のエネルギー差がごく小さく、室温では原子が振動しやすい体心立方のほうがわずかに安定になります。</p>
<h4>風解と潮解：水蒸気圧の「綱引き」</h4>
<p>«Na2CO3·10H2O» の結晶は、水和水を手放そうとする固有の水蒸気圧を持ちます。これが空気中の水蒸気の分圧より大きいと水が抜けて粉になります（<b>風解</b>）。逆に、«NaOH» や «CaCl2» の飽和水溶液の水蒸気圧が空気中の分圧より小さいと、空気から水を吸い続けて溶けます（<b>潮解</b>）。</p>
<h4>2族：Mg だけが仲間はずれの理由</h4>
<p>Mg は 2族の中で最も小さく、価電子が強く引きつけられています。</p>
<ul><li><b>炎色反応を示さない</b>：Mg の 3s → 3p の励起エネルギーは紫外線（285 nm）に相当し、目に見える光を出しません（Ca 以下の色は「色」のページ参照）。</li>
<li><b>冷水と反応しにくい</b>：イオン化エネルギーが大きいうえ、表面にできる «Mg(OH)2» が水に溶けず膜になるからです。熱水なら反応します。</li>
<li><b>水酸化物は難溶、硫酸塩は易溶</b>：Ca・Sr・Ba とまったく逆の傾向です。</li></ul>
<sim0>
<div class="key">溶けるかどうかは、結晶をばらす<b>格子エネルギー</b>と、イオンが水に囲まれて安定になる<b>水和エネルギー</b>の差で決まります。<br>
格子エネルギーは $\\propto\\dfrac{1}{r_++r_-}$。陰イオンが小さい «OH^-» なら、陽イオンが小さくなると $r_++r_-$ が大きく減り、格子が非常に強くなる ⇒ «Mg(OH)2» は難溶。<br>
陰イオンが大きい «SO4^2-» だと、陽イオンが小さくなっても $r_++r_-$ はあまり変わらず格子は強くならないのに、水和エネルギー（$\\propto 1/r_+$）は大きく増える ⇒ «MgSO4» は易溶。<br>
「大きさのそろった陽イオンと陰イオンは溶けにくい」と覚えると、«BaSO4» の難溶性も説明できます。</div>
<p><b>石灰の仲間</b>：«CaCO3 → CaO + CO2» は気体が生じ $\\Delta S>0$ なので約 900℃の高温で進みます。«CaO + H2O → Ca(OH)2» は大きな発熱を伴います。セッコウ «CaSO4·2H2O» を約 130℃に加熱すると焼きセッコウ «CaSO4·1/2H2O» になり、水を加えると針状の «CaSO4·2H2O» の結晶が絡み合いながら成長して固まり、わずかに膨張するので型どりに向きます。</p>
<h4>両性金属：水酸化物が «OH^-» をさらに受け取れる</h4>
<sim1>
<p>Al・Zn・Sn・Pb の水酸化物は酸にも強塩基にも溶けます。強塩基に溶けるのは、金属イオンが «OH^-» の非共有電子対を受け取って<b>ヒドロキシド錯イオン</b>をつくるからです。</p>
<div class="eq">«Al(OH)3 + NaOH → Na[Al(OH)4]»<br>«Zn(OH)2 + 2NaOH → Na2[Zn(OH)4]»</div>
<div class="uni"><b>なぜこの4元素が両性なのか</b>：周期表で金属と非金属の境目付近にあり、陽イオンの電荷 / 半径（電荷密度）が中くらいです。«Na^+» のように電荷密度が小さいと、M–O–H は M–O で切れて «OH^-» を出す（塩基）だけ。Cl や S のように電気陰性度が大きいと、O–H で切れて «H^+» を出す（酸）だけ。中間の Al・Zn では両方の切れ方がありえます。«[Al(H2O)6]^3+» の水が «H^+» を放す（pKa ≈ 5）のも同じ理由で、ミョウバン水溶液が弱酸性になります。<br>
<b>HSAB で見る «NH3» 水との違い</b>：«Al^3+» は小さく電荷が大きい「硬い酸」で、硬い塩基の O（«H2O・OH^-»）とだけ強く結合し、N の «NH3» とは錯体をつくりません。また «NH3» 水は弱塩基で «[OH^-]» が小さく、«[Al(OH)4]^-» をつくるほどではない ⇒ «Al(OH)3» は «NH3» 水に溶けない。«Zn^2+»（中間の酸、d<sup>10</sup>）は «NH3» と «[Zn(NH3)4]^2+» をつくれるので溶けます。</div>
<p><b>アルマイト</b>：Al は本来イオン化傾向が大きいのに錆びにくいのは、表面の «Al2O3» 膜が緻密で、内部への «O2» の侵入を防ぐからです。電解で人工的にこの膜を厚くしたものがアルマイトです。</p>
<h4>Pb と Sn：同じ 14 族でも安定な酸化数が違う</h4>
<p>«PbCl2» は冷水には溶けにくいが、溶解が吸熱なので温度を上げると溶解度が大きくなり（20℃ 約 1 g → 100℃ 約 3.3 g/100 g 水）、熱湯に溶けます。«AgCl» は溶解度積が $1.8\\times10^{-10}$ と桁違いに小さく、熱湯でも溶けません。Pb が希塩酸・希硫酸にほとんど溶けないのは、反応してできた難溶性の «PbCl2・PbSO4» が表面を覆うからです。</p>
<div class="uni"><b>不活性電子対効果</b>：Pb（第6周期）の 6s 電子は、相対論的効果で核に引き寄せられて安定になり、結合に使われにくくなります。そのため Pb は +2 が安定で、+4 の «PbO2» は強い酸化剤（鉛蓄電池の正極）。一方、Sn は +4 が安定なので、«Sn^2+» は電子を出して «Sn^4+» になりやすい還元剤です（«SnCl2» はニトロベンゼンの還元に使う）。</div>
<h4>試験での使い方</h4>
<ul><li>反応性・融点の傾向は「最外殻電子が遠い」の一言から両方出す。</li>
<li>2族は「Mg だけ逆」：炎色なし・冷水と反応しにくい・«Mg(OH)2» 難溶・«MgSO4» 易溶。</li>
<li>«NaOH» 過剰で溶ける → Al・Zn・Sn・Pb。«NH3» 過剰で溶ける → Cu・Zn・Ag（・Ni）。両方 → Zn。</li></ul>`
});


/* ================= 遷移金属 ================= */
const s3 = 1 / Math.sqrt(3), TET = [[s3, s3, s3], [s3, -s3, -s3], [-s3, s3, -s3], [-s3, -s3, s3]];
const SH = [['[Ag(NH₃)₂]⁺', '直線形', '配位数 2・Ag⁺ は d¹⁰', '5s と 4d が混ざり、2方向の結合が強くなる', [[1, 0, 0], [-1, 0, 0]], 'N', '#a9b4bd'],
  ['[Zn(NH₃)₄]²⁺', '正四面体形', '配位数 4・Zn²⁺ は d¹⁰（d 軌道が満杯）', 'd 電子の得がなく、配位子が最も離れる形', TET, 'N', '#8b97a3'],
  ['[Cu(NH₃)₄]²⁺', '正方形', '配位数 4・Cu²⁺ は d⁹', 'ヤーン・テラー効果で上下が遠のく', [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]], 'N', '#c8743a'],
  ['[Fe(CN)₆]³⁻', '正八面体形', '配位数 6', '6本の結合が最も離れる向き（VSEPR）', [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], 'C', '#9a5b34']];
A('muki-k3', {
  t: '遷移金属イオンは、なぜ色がつき、錯イオンはなぜその形・その反応になるのか',
  sims: [DSPLIT, {
    h: 235, cap: '錯イオンの形を回して見る。配位数 2 は直線、6 は正八面体。配位数 4 は、d 電子の数によって正四面体（«Zn^2+»）と正方形（«Cu^2+»）に分かれる。«Cu^2+» の上下の点線は、遠くに弱く結合する水分子の位置。',
    params: [{ k: 's', l: '錯イオン', min: 1, max: 4, step: 1, v: 3 }],
    draw(g) {
      const { W, c, p } = g, [nm, shp, l1, l2, V, at, mc] = SH[p.s - 1], a = g.t * .7, b = .42, cx = W / 2, cy = 110, R = 62;
      const P = ([x, y, z]) => { const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a), y2 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b); return [cx + x1 * R, cy - y2 * R, z2]; };
      g.text(`${nm}　${shp}`, 10, 18, { size: 14, b: 1 });
      const L = V.map(v => [...P(v), 0]);
      if (p.s === 3) [[0, 1.5, 0], [0, -1.5, 0]].forEach(v => { const q = P(v); g.line(cx, cy, q[0], q[1], c.mut, 1.2, [3, 4]); g.circle(q[0], q[1], 10, null, c.mut, 1); g.text('H₂O', q[0] + 13, q[1] + 4, { size: 11, col: c.mut }); });
      if (V.length === 4 && p.s === 2) for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) g.line(L[i][0], L[i][1], L[j][0], L[j][1], c.line, 1, [2, 3]);
      if (p.s === 3) g.poly([L[0], L[2], L[1], L[3], L[0]].map(q => [q[0], q[1]]), c.line, 1, null, [2, 3]);
      const lig = q => { const r = 13 * (1 + .18 * q[2]); g.line(cx, cy, q[0], q[1], c.ink, 3); g.circle(q[0], q[1], r, c.a2, c.ink, 1); g.text(at, q[0], q[1] + 4, { size: 11, b: 1, al: 'center', col: '#fff' }); };
      L.filter(q => q[2] < 0).sort((u, v) => u[2] - v[2]).forEach(lig);
      g.circle(cx, cy, 17, mc, c.ink, 1.5); g.text(nm.match(/^\[([A-Z][a-z]?)/)[1], cx, cy + 5, { size: 13, b: 1, al: 'center', col: '#fff' });
      L.filter(q => q[2] >= 0).sort((u, v) => u[2] - v[2]).forEach(lig);
      g.text(l1, 10, 204, { size: 12, b: 1, col: c.acc }); g.text(l2, 10, 223, { size: 12 });
    }
  }],
  b: `
<h4>遷移元素の共通点：d 軌道が「途中まで」埋まっている</h4>
<p>遷移元素は内側の d 軌道に電子が入っていく元素で、最外殻の電子は1〜2個とほぼ一定です。そのため族が違っても性質が似ていて、4s と 3d のエネルギーが近いので<b>複数の酸化数</b>をとります（Fe²⁺/Fe³⁺、Cu⁺/Cu²⁺、Mn は +2〜+7）。</p>
<h4>色の正体：d–d 遷移と補色</h4>
<div class="key">自由な原子では5つの d 軌道は同じエネルギーです。ところが6個の配位子が正八面体に並ぶと、配位子の方向を向いた2つ（e<sub>g</sub>）は配位子の電子と反発して高くなり、間を向いた3つ（t<sub>2g</sub>）は低くなります。<br>
このエネルギー差 $\\Delta$ が可視光（約 1.6〜3.3 eV）と同じくらいなので、$\\Delta=h\\nu=\\dfrac{hc}{\\lambda}$ を満たす光を吸収して電子が上の軌道に移ります。<b>私たちが見るのは、白色光から吸収された色を除いた残り（補色）</b>です。</div>
<sim0>
<p>配位子によって $\\Delta$ の大きさが変わります（<b>分光化学系列</b>：«I^-» ＜ «Cl^-» ＜ «OH^-» ＜ «H2O» ＜ «NH3» ＜ «CN^-»）。«[Cu(H2O)4]^2+» は赤〜近赤外（約 800 nm）を吸収して水色、«NH3» に置きかわると $\\Delta$ が大きくなり吸収が橙（約 600 nm）へ移って<b>深青色</b>になります。d 軌道が空（d<sup>0</sup>：«Al^3+», «Ca^2+»）や満杯（d<sup>10</sup>：«Zn^2+», «Ag^+»）のイオンは d–d 遷移が起こらず<b>無色</b>です。</p>
<h4>錯イオンの形：配位数と d 電子の数で決まる</h4>
<sim1>
<ul><li><b>配位数 6 → 正八面体、2 → 直線</b>：電子対どうしの反発が最小になる向き。VSEPR と同じです。</li>
<li><b>«[Zn(NH3)4]^2+» は正四面体</b>：d<sup>10</sup> では d 軌道がすべて埋まっていて、どう並べても d 電子のエネルギーは得をしません。だから単純に配位子どうしの反発が最小の正四面体になります。</li>
<li><b>«[Cu(NH3)4]^2+» は正方形</b>：d<sup>9</sup> では e<sub>g</sub> の2つの軌道に電子が 2 個と 1 個入ります。上下の配位子を遠ざけると、上下を向いた軌道（電子2個）が下がり、全体として得をします（<b>ヤーン・テラー効果</b>）。その極端な形が「平面4本＋遠い上下」の正方形です。</li></ul>
<p><b>名前と電荷</b>：錯イオンの電荷＝金属の酸化数＋配位子の電荷の合計。«[Fe(CN)6]^4-» は $x+6\\times(-1)=-4$ より Fe は +2 で「ヘキサシアニド鉄(II)酸イオン」。陰イオンの錯イオンは「〜酸イオン」、«OH^-» はヒドロキシド、«NH3» はアンミン、«H2O» はアクアです。</p>
<h4>鉄イオンの検出：電荷移動による強い色</h4>
<div class="key"><b>濃青色（ベルリンブルー）は「Fe(II) と Fe(III) が隣り合う」ときだけ出ます。</b><br>
«Fe^3+ + [Fe(CN)6]^4-»、«Fe^2+ + [Fe(CN)6]^3-» のどちらからも、同じ化合物（Fe(III)–N≡C–Fe(II) の格子）ができます。可視光を吸収して電子が Fe(II) から隣の Fe(III) へ移る（<b>原子価間電荷移動</b>、吸収 約 700 nm）ので、濃い青に見えます。<br>
Fe³⁺ と «[Fe(CN)6]^3-» は Fe(III) どうし、Fe²⁺ と «[Fe(CN)6]^4-» は Fe(II) どうしなので電子の移る相手がなく、褐色の溶液や青白色の沈殿にとどまります。</div>
<p><b>«KSCN» で血赤色</b>：«[Fe(SCN)]^2+» では、«SCN^-» の電子が光を吸収して «Fe^3+» へ移ります（配位子→金属の電荷移動）。«Fe^3+» は電子を受け取りやすいので吸収が青緑の可視光まで下がりますが、«Fe^2+» では紫外線に外れるので色がつきません。電荷移動は d–d 遷移より数百倍強く吸収するので、ごく微量でも色が分かります。</p>
<h4>溶ける・溶けないは「沈殿」と「錯イオン」の綱引き</h4>
<div class="uni">«AgX + 2L ⇄ [AgL2] + X^-» の平衡定数は、溶解度積 $K_{\\rm sp}$ と錯イオンの生成定数 $\\beta$ の積 $K=K_{\\rm sp}\\beta$ です。<br>
«AgCl»（$K_{\\rm sp}=1.8\\times10^{-10}$）＋ «NH3»（$\\beta=1.6\\times10^7$）：$K\\approx3\\times10^{-3}$ ⇒ 溶ける。<br>
«AgI»（$8.5\\times10^{-17}$）＋ «NH3»：$K\\approx1\\times10^{-9}$ ⇒ 溶けない。<br>
«AgI» ＋ «S2O3^2-»（$\\beta=2.9\\times10^{13}$）：$K\\approx2\\times10^{-3}$ ⇒ 溶ける。<br>
«I^-» は軟らかい塩基で軟らかい «Ag^+» と特に強く結合するので $K_{\\rm sp}$ が極端に小さい。それに勝てるのは、同じく軟らかい S で結合するチオ硫酸イオンだけ、というわけです。</div>
<h4>金属としての鉄・銅・合金</h4>
<ul><li><b>不動態</b>：Al・Fe・Ni を濃硝酸に入れると、強い酸化力で表面に緻密な酸化物の膜が一気にでき、それ以上溶けなくなります。希硝酸では膜ができる前に溶けます。</li>
<li><b>トタンとブリキ</b>：トタン（Zn めっき）は傷がついても、イオン化傾向の大きい Zn が先に溶けて電子を鉄に送り、鉄を守ります。ブリキ（Sn めっき）は傷がつくと、鉄のほうが先に溶ける局部電池になります。Sn 自体はさびにくく無害なので缶詰に使います。</li>
<li><b>合金が硬い・さびない理由</b>：大きさの違う原子が混ざると、原子の面がすべる（変形する）のを妨げるので硬くなります（黄銅 Cu–Zn、青銅 Cu–Sn、白銅 Cu–Ni）。ステンレス鋼は Cr が表面に «Cr2O3» の緻密な膜をつくり、傷ついてもすぐ再生します。</li>
<li><b>鉄の鉱石</b>：赤鉄鉱 «Fe2O3»、磁鉄鉱 «Fe3O4»（«Fe^2+» と «Fe^3+» を含み、磁石になる）、黄鉄鉱 «FeS2»（«S2^2-» を含む）。銅の緑青は «CuCO3·Cu(OH)2» などの塩基性塩です。</li></ul>
<p><b>系統分析で硝酸を加える理由</b>：«H2S» は還元剤なので «Fe^3+» を «Fe^2+» にしてしまいます。«Fe(OH)3» は溶解度積が約 $10^{-38}$ と極めて小さく、«NH4Cl» で «[OH^-]» を抑えた弱塩基性（pH 8 程度）でも完全に沈殿しますが、«Fe(OH)2»（約 $10^{-16}$）は沈殿しきれず次の属に混ざります。そこで煮沸して «H2S» を追い出し（残っていると硝酸と反応し、後で硫化物が早く沈む）、硝酸で «Fe^3+» に戻します。</p>
<h4>試験での使い方</h4>
<ul><li>濃青色沈殿 ⇔ 2価と3価の組み合わせ。同じ価数どうしは濃青にならない。</li>
<li>形：2 直線（Ag）、4 正四面体（Zn）・正方形（Cu）、6 正八面体（Fe, Co, Ni）。</li>
<li>色の理由を聞かれたら「d 軌道の分裂幅に当たる光を吸収し、補色が見える」。</li></ul>`
});


/* ================= 非金属 ================= */
const OX = [['HClO', 7.5, 'ClO⁻', '直線形', [[1, 0]], [[-1, 0], [0, -1], [0, 1]]],
  ['HClO₂', 2.0, 'ClO₂⁻', '折れ線形', [[.82, .57], [-.82, .57]], [[.5, -.86], [-.5, -.86]]],
  ['HClO₃', -1, 'ClO₃⁻', '三角錐形', [[.9, .35], [-.9, .35], [0, .78]], [[0, -1]]],
  ['HClO₄', -7, 'ClO₄⁻', '正四面体形', [[.9, .35], [0, -1], [-.9, .35], [0, .78]], []]];
const HX = [['HF', 20, 567, 3.2, 64, 92], ['HCl', -85, 431, -7, 99, 127], ['HBr', -67, 366, -9, 114, 141], ['HI', -35, 298, -10, 133, 161]];
A('muki-k4', {
  t: 'ハロゲン・オキソ酸・硫黄・リン・ケイ素の性質は、なぜそうなるのか',
  sims: [{
    h: 250, cap: '塩素のオキソ酸から «H^+» が離れたあと、残った負電荷は O 原子に<b>共鳴で分散</b>する。O が多いほど1個あたりの負電荷が小さく、陰イオンが安定 ⇒ «H^+» を放しやすい（強い酸）。Cl のまわりの電子対（O との結合＋非共有電子対）は常に4組なので、形はすべて四面体がもと。',
    params: [{ k: 'n', l: 'O の数', min: 1, max: 4, step: 1, v: 4 }],
    draw(g) {
      const { W, c, p } = g, n = p.n, [nm, pk, an, shp, Os, LP] = OX[n - 1], ph = (g.t % 5) / 5, cx = 98, cy = 122, bl = 48;
      g.text(`${nm} → ${an} + H⁺　${an} は${shp}`, 10, 18, { size: 13, b: 1 });
      const s = clamp((ph - .5) / .3, 0, 1), q = Os.map((_, i) => i === 0 ? 1 - s * (1 - 1 / n) : s / n);
      LP.forEach(([dx, dy]) => { const x = cx + dx * 26, y = cy + dy * 26, ox = -dy * 4, oy = dx * 4; g.circle(x + ox, y + oy, 2.2, c.mut); g.circle(x - ox, y - oy, 2.2, c.mut); });
      Os.forEach(([dx, dy], i) => { const x = cx + dx * bl, y = cy + dy * bl; g.line(cx, cy, x, y, c.ink, i === 3 ? 2 : 3);
        if (ph > .3) { g.ctx.save(); g.ctx.globalAlpha = .55 * Math.min(1, q[i] * 1.4); g.circle(x, y, 13 + 12 * q[i], c.ng); g.ctx.restore(); }
        g.circle(x, y, i === 3 ? 10 : 12, c.ng, c.ink, 1); g.text('O', x, y + 4, { size: 11, b: 1, al: 'center', col: '#fff' });
        if (ph > .55 && n > 1) g.text(`−1/${n}`, x + (dx >= 0 ? 14 : -14), y + (dy > .5 ? 26 : -16), { size: 11, b: 1, al: 'center', col: c.ng }); });
      g.circle(cx, cy, 15, c.a3, c.ink, 1); g.text('Cl', cx, cy + 4, { size: 12, b: 1, al: 'center', col: '#fff' });
      const [hx, hy] = Os[0], d = ph < .3 ? 0 : clamp((ph - .3) / .2, 0, 1) * 16, Hx = cx + hx * (bl + 20 + d), Hy = cy + hy * (bl + 20 + d);
      if (d < 1) g.line(cx + hx * (bl + 10), cy + hy * (bl + 10), Hx, Hy, c.ink, 2);
      g.circle(Hx, Hy, 8, '#e8eef0', c.ink, 1); g.text(d > 1 ? 'H⁺' : 'H', Hx, Hy + 4, { size: 11, b: 1, al: 'center', col: '#333' });
      const bx = Math.max(192, W - 150), bw = W - bx - 6, X0 = bx + bw * .5;
      g.text('pKa（小さいほど強酸）', bx, 44, { size: 11, col: c.mut });
      g.line(X0, 50, X0, 178, c.mut, 1);
      OX.forEach((o, i) => { const y = 58 + i * 30, w = o[1] / 20 * bw; g.rect(Math.min(X0, X0 + w), y, Math.abs(w), 16, i === n - 1 ? c.acc : c.line);
        g.text(o[0], o[1] > 0 ? X0 - 4 : X0 + 4, y + 12, { size: 11, al: o[1] > 0 ? 'right' : 'left', b: i === n - 1 });
        g.text(o[1], o[1] > 0 ? X0 + w + 4 : X0 + w - 4, y + 12, { size: 11, al: o[1] > 0 ? 'left' : 'right', col: c.mut }); });
      g.text('ポーリングの規則', 10, 214, { size: 12, b: 1, col: c.a2 });
      g.text(`pKa ≈ 8 − 5p（p = H のない O の数 = ${n - 1}）→ ${8 - 5 * (n - 1)}`, 10, 234, { size: 12 });
    }
  }, {
    h: 250, cap: 'ハロゲン化水素の沸点と H–X の結合エネルギー。HF だけ沸点が飛び抜けて高い（水素結合）。結合エネルギーは HF が最大で、«H^+» を放しにくい ⇒ HF だけ弱酸。',
    draw(g) {
      const { W, c } = g, i = Math.floor(g.t / 2.5) % 4, [nm, bp, E, pk, rX, d] = HX[i];
      g.text(`${nm}　沸点 ${bp}℃　pKa ${pk}`, 10, 18, { size: 13, b: 1 });
      const n = i === 0 ? 3 : 1;
      for (let k = 0; k < n; k++) { const x0 = (n === 1 ? W / 2 - 30 : 40 + k * 100), y0 = 62 + (i === 0 ? (k % 2 ? -12 : 12) : 0), vib = Math.sin(g.t * 14 + k) * 300 / E * 1.5, L = d * .32 + vib;
        g.circle(x0, y0, rX * .16, c.a3, c.ink, 1); g.text(nm.slice(1), x0, y0 + 4, { size: 11, b: 1, al: 'center', col: '#fff' });
        g.line(x0 + rX * .16, y0, x0 + L + 14, y0, c.ink, 2.5); g.circle(x0 + L + 20, y0, 7, '#e8eef0', c.ink, 1); g.text('H', x0 + L + 20, y0 + 4, { size: 11, b: 1, al: 'center', col: '#333' });
        if (i === 0 && k < 2) g.line(x0 + L + 28, y0, 40 + (k + 1) * 100 - rX * .16, 62 + ((k + 1) % 2 ? -12 : 12), c.acc, 2, [3, 3]); }
      if (i === 0) g.text('水素結合（点線）でつながる', 10, 100, { size: 11, col: c.acc });
      const half = (W - 30) / 2;
      [['沸点 [℃]', 1, v => (v + 100) * .78], ['結合エネルギー [kJ/mol]', 2, v => v * .165]].forEach(([lab, k, f], j) => {
        const x = 10 + j * (half + 10), y0 = 228; g.text(lab, x, 122, { size: 11, b: 1 });
        g.line(x, y0, x + half, y0, c.mut, 1);
        HX.forEach((q, m) => { const h = f(q[k]), bw = half / 4; g.rect(x + m * bw + 4, y0 - h, bw - 8, h, m === i ? c.acc : c.line);
          g.text(q[0], x + m * bw + bw / 2, y0 + 14, { size: 11, al: 'center', col: c.mut }); g.text(q[k], x + m * bw + bw / 2, y0 - h - 3, { size: 11, al: 'center', col: m === i ? c.acc : c.mut }); });
      });
    }
  }],
  b: `
<h4>ハロゲン：下へ行くほど「分子は大きく、原子は電子を取りにくく」</h4>
<ul><li><b>状態</b>：F<sub>2</sub>・Cl<sub>2</sub> は気体、Br<sub>2</sub> は液体、I<sub>2</sub> は固体。無極性分子どうしにはたらくのは分散力だけで、電子の数が多く電子雲が大きい（分極しやすい）分子ほど強くなるからです。</li>
<li><b>色</b>：淡黄 → 黄緑 → 赤褐 → 黒紫と濃くなります。分子の電子が光を吸収して上の軌道（反結合性軌道）に上がるエネルギーが、下ほど小さくなり、吸収が長波長側へずれるからです。</li></ul>
<div class="key"><b>酸化力 F<sub>2</sub> ＞ Cl<sub>2</sub> ＞ Br<sub>2</sub> ＞ I<sub>2</sub></b>（標準電位 2.87 ＞ 1.36 ＞ 1.07 ＞ 0.54 V）。<br>
水溶液中で «X2» が «2X^-» になるときのエネルギーの収支は「X–X 結合を切るのに要る分」と「電子を受け取る・水和するときに出る分」の差です。F は電子親和力こそ Cl よりわずかに小さいものの、F–F 結合が非常に弱く（非共有電子対どうしの反発、159 kJ/mol）、小さい «F^-» の水和が極めて強いので、合計で最も得をします。<br>
だから «Cl2 + 2KBr → 2KCl + Br2» は進み、逆は進みません。F<sub>2</sub> は水さえ酸化します（«2F2 + 2H2O → 4HF + O2»）。</div>
<h4>ハロゲン化水素：HF だけが例外になる2つの理由</h4>
<sim1>
<ul><li><b>沸点</b>：HF は F の電気陰性度が非常に大きく、分子間に強い水素結合ができて沸点 20℃。残りは分散力の大きさの順に HCl ＜ HBr ＜ HI。</li>
<li><b>酸の強さ</b>：H–F 結合（567 kJ/mol）は非常に強く、水中でも «H^+» を放しにくい弱酸です。HCl ＜ HBr ＜ HI と結合が弱くなるほど強酸になります。「電気陰性度が大きいほど強酸」ではない点が要注意です。</li>
<li><b>ガラスを溶かす</b>：«SiO2 + 6HF → H2SiF6 + 2H2O»。Si–F 結合（約 565 kJ/mol）が Si–O（約 450 kJ/mol）より強いので進みます。だからポリエチレン容器に保存します。</li></ul>
<p><b>«AgF» だけ水に溶ける</b>：«Ag^+» は大きく分極しやすい「軟らかい」イオンで、同じく分極しやすい «Cl^-, Br^-, I^-» とは共有結合性の強い結合をつくり、下ほど溶けにくくなります。«F^-» は小さく「硬い」ので «Ag^+» との結びつきが弱く、しかも水和がとても強いので溶けます。</p>
<p><b>«I2» が «KI» 水溶液に溶ける</b>：無極性の «I2» は水に溶けにくいが、«I^-» の電子対を受け取って直線形の «I3^-» という陰イオンになると水和されて溶けます（«I2 + I^- ⇄ I3^-»、褐色）。</p>
<h4>オキソ酸：O が多いほど強い酸</h4>
<sim0>
<div class="key">«HClO» ＜ «HClO2» ＜ «HClO3» ＜ «HClO4»。«H^+» が抜けた陰イオンでは、負電荷が H のついていない O 原子に<b>共鳴で分散</b>します。O が多いほど電荷が薄まり陰イオンが安定 ⇒ «H^+» を放しやすい。また電気陰性度の大きい O が多いほど、Cl を通して O–H の電子が引っぱられて切れやすくなります。<br>
«H2SO4»（p＝2）・«HNO3»（p＝2）が強酸、«H3PO4»・«H2SO3»（p＝1）が中程度の酸なのも同じ規則で説明できます。</div>
<h4>同素体：結合の仕方の違いが性質の違い</h4>
<ul><li><b>硫黄</b>：室温で安定なのは環状 «S8» が並んだ斜方硫黄。95℃以上では同じ «S8» の並び方が変わった単斜硫黄が安定になり、室温に戻すと斜方硫黄に戻ります。約 160℃以上で環が開いて長い鎖になり、急冷するとゴム状硫黄になります。</li>
<li><b>リン</b>：黄リン «P4» は正四面体で、結合角が 60° と、本来の角度（約 100°）から大きくひずんでいます。このひずみのため反応しやすく、空気中で自然発火するので水中に保存します（水とは反応せず溶けない）。赤リンは «P4» の結合が1本開いてつながった高分子で、ひずみが小さく安定なので、マッチの側薬に使えます。</li></ul>
<p><b>過リン酸石灰</b>：«Ca3(PO4)2 + 2H2SO4 → Ca(H2PO4)2 + 2CaSO4»。水に溶けない «PO4^3-»（3価）の塩を、電荷の小さい «H2PO4^-»（1価）の塩に変えると格子エネルギーが小さくなり、水に溶けて植物が吸収できるようになります。</p>
<h4>ケイ素：Si–O–Si の網目</h4>
<p>«SiO2» は Si が4つの O と、O が2つの Si と結合した巨大な網目です。«SiO2 + 2NaOH → Na2SiO3 + H2O» で網目を切るとケイ酸ナトリウムになり、水と加熱すると鎖状のケイ酸イオンが絡み合った粘い水ガラスになります。塩酸を加えると弱酸のケイ酸が遊離し（弱酸の塩＋強酸）、これを乾燥させたものがシリカゲルです。内部に細かい穴が無数にあり（1 g あたり数百 m²）、表面の Si–OH が水分子と水素結合するので乾燥剤になります。</p>
<p><b>ガラス</b>：«Na2CO3» の Na<sub>2</sub>O が Si–O–Si の網目を切るので、低い温度で軟らかくなり加工できます。ただし Na だけだと水ガラスのように水に溶けるので、«CaCO3»（CaO）を加えて水に強くします。«NO» と «CO» は水にも塩基にも反応しないので、非金属の酸化物でも酸性酸化物ではありません。</p>
<div class="uni"><b>ポーリングの規則</b>：オキソ酸 XO<sub>p</sub>(OH)<sub>q</sub> の pKa は、H のついていない O の数 p でほぼ決まり、$\\mathrm{p}K_a\\approx8-5p$。«HClO»（p＝0）→ 8（実測 7.5）、«HClO2»（1）→ 3（2.0）、«H3PO4»（1）→ 3（2.1）、«H2SO4»（2）→ −2（強酸）。中心原子の種類よりも、O が何個残っているかが支配的です。<br>
<b>VSEPR で見る形</b>：«ClO^-»〜«ClO4^-» のどれも Cl のまわりの電子対は4組（結合＋非共有電子対）で、四面体の頂点方向に並びます。非共有電子対を除いて原子だけを見ると、«ClO2^-» は折れ線、«ClO3^-» は三角錐、«ClO4^-» は正四面体です。</div>
<h4>試験での使い方</h4>
<ul><li>HF の3つの例外：沸点が最高・弱酸・ガラスを溶かす。«AgF» は水に溶ける。</li>
<li>オキソ酸の強さは「O の数」。同じ O の数なら中心原子の電気陰性度が大きいほど強い（«HClO» ＞ «HBrO» ＞ «HIO»）。</li>
<li>黄リンは水中、アルカリ金属は石油中。理由は「何と反応するか」。</li></ul>`
});


/* ================= 冊子で手薄な知識 ================= */
function crf(pH) { const Ct = .1, r = Math.pow(10, pH - 6.5), b = 1 + r, h = (-b + Math.sqrt(b * b + 280 * Ct)) / 140; return [h * r / Ct, h / Ct, 70 * h * h / Ct]; }
const CRC = [[240, 200, 0], [236, 150, 20], [232, 96, 18]];
A('muki-k6', {
  t: '乾燥剤・貴ガス・水の検出・クロム酸の色…「手薄な知識」の理由をまとめて',
  sims: [{
    h: 250, cap: '«2CrO4^2- + 2H^+ ⇄ Cr2O7^2- + H2O»（Cr 全体 0.1 mol/L）。pH を下げると «H^+» を受け取って二クロム酸イオンになり、黄 → 橙赤。Cr の酸化数は +6 のままで、<b>酸化還元ではなく酸塩基の平衡</b>。中間に «HCrO4^-» も少しある。',
    params: [{ k: 'pH', l: 'pH', min: 1, max: 12, step: .5, v: 8 }],
    draw(g) {
      const { W, c, p } = g, f = crf(p.pH), mix = [0, 1, 2].map(j => Math.round(f[0] * CRC[0][j] + f[1] * CRC[1][j] + f[2] * CRC[2][j]));
      g.text(`pH ${p.pH}：CrO₄²⁻ ${(f[0] * 100).toFixed(0)}%　Cr₂O₇²⁻ ${(f[2] * 100).toFixed(0)}%`, 10, 18, { size: 12, b: 1 });
      const bx = 14, by = 44, bw = 110, bh = 150;
      g.rect(bx, by + 24, bw, bh - 24, `rgba(${mix.join(',')},.85)`); g.poly([[bx, by], [bx, by + bh], [bx + bw, by + bh], [bx + bw, by]], c.ink, 1.5);
      const N = 20, n0 = Math.round(N * f[0]), n2 = Math.round(N * f[2] / 2), n1 = Math.max(0, N - n0 - 2 * n2);
      let k = 0; const pos = () => { const i = k++; return [bx + 12 + (bw - 24) * pr(i * 3 + 1) + Math.sin(g.t * 2 + i) * 3, by + 36 + (bh - 48) * pr(i * 5 + 2) + Math.cos(g.t * 1.7 + i) * 3]; };
      for (let i = 0; i < n0; i++) { const [x, y] = pos(); g.circle(x, y, 5, '#fff3a0', c.ink, 1); }
      for (let i = 0; i < n1; i++) { const [x, y] = pos(); g.circle(x, y, 5, '#ffc060', c.ink, 1); g.circle(x + 5, y - 4, 2, '#fff', c.ink, .8); }
      for (let i = 0; i < n2; i++) { const [x, y] = pos(); g.circle(x - 4, y, 5, '#ff8a3a', c.ink, 1); g.circle(x + 4, y, 5, '#ff8a3a', c.ink, 1); }
      g.text('○ CrO₄²⁻　○○ Cr₂O₇²⁻', bx, by + bh + 18, { size: 11, col: c.mut });
      const Ax = g.axes({ x: 150, y: 40, w: W - 160, h: 150, xmin: 1, xmax: 12, ymin: 0, ymax: 1.05, xl: 'pH', yl: '割合' });
      [[0, '#d9a800', 'CrO₄²⁻'], [1, '#d2801c', 'HCrO₄⁻'], [2, '#d84a10', 'Cr₂O₇²⁻']].forEach(([j, col, lb]) => { const pts = []; for (let q = 1; q <= 12; q += .1) pts.push([Ax.X(q), Ax.Y(crf(q)[j])]); g.poly(pts, col, 2.2);
        const lx = j === 0 ? 10.5 : j === 2 ? 2 : 5.4; g.text(lb, Ax.X(lx), Ax.Y(crf(lx)[j]) - 6, { size: 11, b: 1, col, al: 'center' }); });
      g.line(Ax.X(p.pH), Ax.Y(0), Ax.X(p.pH), Ax.Y(1.05), c.ink, 1, [3, 3]);
      [2, 7].forEach(v => g.text(v, Ax.X(v), Ax.Y(0) + 13, { size: 11, al: 'center', col: c.mut }));
      g.text(p.pH < 6 ? '酸性：橙赤' : p.pH > 8 ? '塩基性：黄' : '中間', 150, 226, { size: 12, b: 1 }); g.rect(220, 214, 16, 16, `rgb(${mix.join(',')})`, c.line);
    }
  }, {
    h: 240, cap: '塩化コバルト紙。Co²⁺ のまわりの «Cl^-» が水分子に置きかわると、配位子の場が強くなり分裂幅 $\\Delta$ が大きくなる。吸収が赤（約 670 nm）から緑（約 515 nm）へ移り、見える色が青 → 淡赤に変わる。',
    params: [{ k: 'w', l: '配位した H₂O', min: 0, max: 6, step: 1, v: 6, u: '個' }],
    draw(g) {
      const { W, c, p } = g, w = p.w, lam = 515 + 155 * Math.pow(1 - w / 6, 2), col = seen(lam, 45, .42), a = g.t * .6, b = .4, cx = 84, cy = 112, R = 52;
      const V = [[1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, 1, 0], [0, -1, 0]];
      const P = ([x, y, z]) => { const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a); return [cx + x1 * R, cy - (y * Math.cos(b) - z1 * Math.sin(b)) * R, y * Math.sin(b) + z1 * Math.cos(b)]; };
      const L = V.map((v, i) => [...P(v), i < 6 - w ? 0 : 1]);
      const lig = q => { g.line(cx, cy, q[0], q[1], c.ink, 2.5); const r = 12 * (1 + .15 * q[2]); g.circle(q[0], q[1], r, q[3] ? '#3d8fd6' : '#4caf50', c.ink, 1); g.text(q[3] ? 'H₂O' : 'Cl', q[0], q[1] + 4, { size: 11, b: 1, al: 'center', col: '#fff' }); };
      L.filter(q => q[2] < 0).forEach(lig); g.circle(cx, cy, 15, '#c03a7a', c.ink, 1.5); g.text('Co', cx, cy + 4, { size: 12, b: 1, al: 'center', col: '#fff' }); L.filter(q => q[2] >= 0).forEach(lig);
      g.text(w === 0 ? '無水 CoCl₂（Cl⁻ だけ）' : w === 6 ? '[Co(H₂O)₆]²⁺' : `Cl⁻ ${6 - w} 個＋H₂O ${w} 個`, 10, 18, { size: 13, b: 1 });
      const rx = Math.max(170, W - 150), rw = W - rx - 10;
      g.text('紙の色', rx, 44, { size: 11, col: c.mut }); g.rect(rx, 50, rw, 46, col, c.line);
      g.text('吸収する光', rx, 122, { size: 11, col: c.mut }); spec(g, rx, 128, rw, 14);
      const k = g.ctx; k.save(); for (let i = 0; i < rw; i++) { const l = 380 + 400 * i / rw; k.fillStyle = `rgba(0,0,0,${.9 * Math.exp(-(((l - lam) / 45) ** 2) / 2)})`; k.fillRect(rx + i, 128, 1.2, 14); } k.restore();
      g.arrow(L2X(rx, rw, lam), 160, L2X(rx, rw, lam), 145, c.ink, 1.5); g.text(`${lam.toFixed(0)} nm`, L2X(rx, rw, lam), 174, { size: 11, al: 'center' });
      g.text(w < 3 ? '水がない → 青' : '水を吸った → 淡赤', 10, 210, { size: 12, b: 1 });
      g.text('分裂幅：Cl⁻ ＜ H₂O（分光化学系列）', 10, 230, { size: 12, col: c.mut });
    }
  }],
  b: `
<h4>乾燥剤と濃硫酸：「相手と反応しないか」がすべて</h4>
<ul><li><b>乾燥剤の選び方</b>：酸性の乾燥剤（濃硫酸・«P4O10»）は塩基性の «NH3» を中和してしまい、塩基性の乾燥剤（ソーダ石灰）は酸性の気体を吸収してしまいます。中性の «CaCl2» も «NH3» とは «CaCl2·8NH3» という付加物（«NH3» が «Ca^2+» に配位）をつくるので使えません。</li>
<li><b>«H2S» に濃硫酸が使えない</b>：熱濃硫酸ほどでなくても濃硫酸には酸化力があり、還元剤の «H2S» を «S» に酸化します（«H2S + H2SO4 → S + SO2 + 2H2O»）。</li>
<li><b>水に濃硫酸を加える</b>：濃硫酸が水と混ざると大きな水和熱が出ます。濃硫酸（密度 1.8 g/cm³）に少量の水を注ぐと、軽い水が表面に浮いたまま一気に沸騰して飛び散ります。逆に、多量の水に濃硫酸を少しずつ加えると、重い濃硫酸は沈みながら混ざり、熱は熱容量の大きい水全体に広がります。</li>
<li><b>脱水作用</b>：«C12H22O11 → 12C + 11H2O»。濃硫酸は水和の力が強く、分子中の H と O を水の形で奪います。</li>
<li><b>キップの装置</b>：コックを閉じると発生した気体の圧力で液が押し下げられ、固体から離れて反応が止まります。粒状の固体と液体を加熱なしで反応させる場合にだけ使えます。</li></ul>
<h4>貴ガス・炭素・ケイ素：電子の入り方で決まる</h4>
<ul><li><b>貴ガスが単原子分子</b>：最外殻が閉殻で、結合をつくって得をしないからです（価電子 0 とみなす）。空気中に Ar が約 0.9％も多いのは、地殻中のカリウム <sup>40</sup>K が壊変して <sup>40</sup>Ar ができ続けてきたからです。</li>
<li><b>He の沸点が最低（約 −269℃）</b>：電子が2個だけで核に強く引かれ、分極しにくい（分散力が極めて弱い）うえに、質量が小さいからです。</li>
<li><b>黒鉛が電気を通す</b>：C の4個の価電子のうち3個で平面の結合をつくり、残る1個が層全体に広がって動けます。ダイヤモンドは4個すべてが結合に使われて動けないので絶縁体です。同素体は「同じ元素の単体」どうしで、水と過酸化水素は化合物どうしなので違います。</li>
<li><b>n 型半導体</b>：Si（価電子4）に P（価電子5）を入れると、結合に使われない電子が1個余り、わずかなエネルギーで動けるようになります。B（価電子3）なら電子が1個足りない穴（正孔）が動き、p 型になります。</li></ul>
<h4>金属の性質の理由</h4>
<p><b>Hg が液体</b>：Hg は 6s 電子2個が相対論的効果で核に強く引きつけられ、d 軌道も満杯で、金属結合に使える電子がほとんどないため、融点が −39℃と低くなります。多くの金属を溶かしてアマルガムをつくりますが、Fe とはほとんど溶け合わないので鉄の容器に保存できます。<b>電気伝導性 Ag ＞ Cu ＞ Au ＞ Al</b>、展性・延性は Au が最大。ニクロム（Ni–Cr）は、合金で原子の並びが乱れて電子が散乱されるので電気抵抗が大きく、Cr の酸化被膜で高温でも酸化されにくいので電熱線に向きます。</p>
<h4>水の検出：配位子が変わると色が変わる</h4>
<sim1>
<p>無水 «CuSO4» が白いのも同じ理由です。«Cu^2+» が «SO4^2-» の O に囲まれていると配位子の場が弱く、吸収が近赤外へ外れて目に見える色がほとんどつきません。水が配位すると吸収が赤い光の領域に入り、青くなります。«CuSO4·5H2O» では «Cu^2+» に4個の «H2O» が配位しています。</p>
<h4>酸化数と色：Mn と Cr</h4>
<sim0>
<div class="key">«MnO4^-»（Mn は +7）・«CrO4^2-»（Cr は +6）は d 電子を持たない（d<sup>0</sup>）ので d–d 遷移は起こりません。色の正体は <b>O から金属への電荷移動</b>で、酸化数が高く電子を強く欲しがる金属ほど吸収が長波長側に下がります。«MnO4^-» は黄緑（約 530 nm）を吸収して赤紫、«CrO4^2-» は紫〜青を吸収して黄、«Cr2O7^2-» は吸収がさらに少し長波長に広がって橙赤です。</div>
<p><b>«MnO4^-» の反応が pH で変わる</b>：酸性では «MnO4^- + 8H^+ + 5e^- → Mn^2+ + 4H2O»、中性・塩基性では «MnO4^- + 2H2O + 3e^- → MnO2 + 4OH^-»。«H^+» を8個も使う反応は、«H^+» が少ないと進みにくいのです。</p>
<h4>そのほかの理由</h4>
<ul><li><b>ミョウバン水溶液が弱酸性</b>：小さく電荷の大きい «Al^3+» に配位した水の O–H が引っぱられ、«[Al(H2O)6]^3+ ⇄ [Al(OH)(H2O)5]^2+ + H^+» と «H^+» を放します。</li>
<li><b>造影剤に «BaSO4»</b>：Ba は原子番号 56 と大きく電子が多いので X 線をよく吸収します。«BaSO4» は胃酸（塩酸）にも溶けませんが、«BaCO3» は胃酸に溶けて有毒な «Ba^2+» を出すので使えません。</li>
<li><b>第3周期の酸化物</b>：Na・Mg は電気陰性度が小さく M–O がイオン結合 → «O^2-» が塩基としてはたらく。Si・P・S・Cl は共有結合で、水と O–H をつくると «H^+» を出す → 酸性。中間の Al が両性です。</li>
<li><b>オゾン層と紫外線</b>：O<sub>3</sub> の O–O 結合は «O2» より弱く（結合次数 1.5）、紫外線のエネルギーで切れるので紫外線を吸収します。赤外線を吸収する温室効果は、«CO2» や «H2O» の分子振動による別の現象です。</li>
<li><b>«PbO2» が鉛蓄電池の正極</b>：Pb は +2 が安定なので、+4 の «PbO2» は電子を受け取りやすい酸化剤です（«PbO2 + 4H^+ + SO4^2- + 2e^- → PbSO4 + 2H2O»）。</li>
<li><b>肥料の三要素 N・P・K</b>：タンパク質・核酸・細胞内のイオンに必要なのに、土壌から不足しやすい元素です。</li>
<li><b>ファインセラミックス</b>：高純度の原料を精密に焼き固め、組成と粒の大きさをそろえることで、強さ・耐熱性・電気的性質を引き出した材料です。</li></ul>
<div class="uni"><b>光触媒 «TiO2»</b>：バンドギャップが約 3.2 eV で、波長 390 nm より短い紫外線だけを吸収します（可視光は吸収しないので白い）。吸収で生じた正孔は非常に強い酸化力を持ち、表面の水を «・OH» ラジカルに変えて有機物を分解します。<br>
<b>遷移元素が触媒になりやすい理由</b>：酸化数を変えやすいので、反応物と電子をやりとりしてまた元に戻れる（接触法の «V2O5»）。空いた d 軌道で分子を表面に吸着し、結合を弱めることもできます（ハーバー法の Fe）。<br>
<b>He は 1 atm では絶対零度でも固体にならない</b>：原子が軽く分子間力が弱いので、量子力学的な零点振動のエネルギーが結晶にまとまる力に勝つためです。</div>
<h4>試験での使い方</h4>
<ul><li>乾燥剤：«NH3» はソーダ石灰だけ。«H2S» は濃硫酸 ✕（酸化される）。</li>
<li>«CrO4^2- ⇄ Cr2O7^2-» は酸化還元ではない（Cr は +6 のまま）。</li>
<li>塩化コバルト紙は「青 → 淡赤」、硫酸銅(II)は「白 → 青」で水を検出。</li></ul>`
});


/* ================= 色（沈殿・溶液・炎色・気体） ================= */
const FL = [['Li', '赤', '#e8243c', [[670.8, 1], [610.4, .25]], 'Li 原子 2p→2s（671 nm）'],
  ['Na', '黄', '#ffbf1a', [[589.0, 1], [589.6, .85]], 'Na 原子 3p→3s（589 nm）'],
  ['K', '赤紫', '#b45ad7', [[766.5, 1], [769.9, .8], [404.4, .45]], 'K 原子 766 nm（深い赤）＋404 nm（紫）'],
  ['Ca', '橙赤', '#ff6a2a', [[622, 1], [554, .55], [422.7, .35]], '主に炎の中の CaOH 分子（622 nm）'],
  ['Sr', '深赤', '#e3172f', [[606, .55], [651, .8], [662, .8], [674, .7], [682, .6], [460.7, .3]], 'SrOH・SrCl 分子（606〜682 nm）'],
  ['Ba', '黄緑', '#9ccc2a', [[488, .3], [513, .6], [524, .8], [553.5, 1]], 'BaOH・BaCl 分子と Ba 原子（513〜554 nm）'],
  ['Cu', '青緑', '#2ec4a5', [[435, .6], [444, .5], [510.5, .6], [515.3, .7], [521.8, .8], [578.2, .4]], 'Cu 原子（510〜578 nm）＋CuCl 分子（435 nm）']];
const BG = [['ZnS', 3.6, '#f6f6f2', '白'], ['AgCl', 3.25, '#f4f4f0', '白'], ['AgBr', 2.7, '#efe7b0', '淡黄（間接遷移で吸収が弱い）'], ['AgI', 2.8, '#f2d84a', '黄'], ['CdS', 2.42, '#f5b80f', '黄'],
  ['Cu₂O', 2.1, '#c8281e', '赤'], ['Fe₂O₃', 2.1, '#9a3d1c', '赤褐'], ['CuO', 1.2, '#1d1b1c', '黒'], ['PbS', .4, '#1d1b1c', '黒'], ['CuS', 0, '#1d1b1c', '黒（金属に近い）']];
A('muki-c', {
  t: '沈殿・溶液・炎・気体の色は、なぜその色なのか',
  sims: [{
    h: 270, cap: '炎の熱で電子が上のエネルギー準位に上がり、戻るときに準位の差 $\\Delta E=h\\nu=\\dfrac{hc}{\\lambda}$ に当たる決まった波長の光を出す（輝線スペクトル）。準位の間隔は元素ごとに違うので、色が元素の「指紋」になる。',
    params: [{ k: 'e', l: '元素', min: 1, max: 7, step: 1, v: 2 }],
    draw(g) {
      const { W, c, p } = g, [el, cn, hex, lines, note] = FL[p.e - 1], k = g.ctx, t = g.t;
      g.text(`${el}：${cn}`, 10, 18, { size: 14, b: 1 });
      /* 炎 */
      const fx = 58, fy = 176; g.rect(fx - 10, fy, 20, 34, c.mut);
      for (let j = 0; j < 3; j++) { const hh = 110 - j * 28 + 6 * Math.sin(t * 9 + j), ww = 26 - j * 7; k.save(); k.globalAlpha = j === 2 ? .9 : .55; k.fillStyle = j === 2 ? '#bfe3ff' : hex; k.beginPath(); k.moveTo(fx - ww, fy);
        k.quadraticCurveTo(fx - ww * 1.1, fy - hh * .5, fx + 3 * Math.sin(t * 7 + j), fy - hh); k.quadraticCurveTo(fx + ww * 1.1, fy - hh * .5, fx + ww, fy); k.closePath(); k.fill(); k.restore(); }
      g.line(fx + 40, fy - 80, fx + 2, fy - 50, c.ink, 1.5); g.text('白金線', fx + 22, fy - 86, { size: 11, col: c.mut });
      /* エネルギー準位 */
      const [l0] = lines.reduce((a, b) => b[1] > a[1] ? b : a), dE = 1240 / l0, ex = 130, ew = Math.min(110, W - ex - 90), y0 = 170, y1 = y0 - dE * 42, ph = (t % 2.4) / 2.4;
      g.line(ex, y0, ex + ew, y0, c.ink, 2); g.line(ex, y1, ex + ew, y1, c.ink, 2);
      g.text('基底状態', ex + ew + 6, y0 + 4, { size: 11, col: c.mut }); g.text('励起状態', ex + ew + 6, y1 + 4, { size: 11, col: c.mut });
      g.arrow(ex + 14, y0, ex + 14, y1 + 2, c.ng, 1.5); g.text('熱', ex + 2, (y0 + y1) / 2, { size: 11, col: c.ng, al: 'right' });
      const ey = ph < .4 ? y0 - (y0 - y1) * ph / .4 : ph < .55 ? y1 : y1 + (y0 - y1) * Math.min(1, (ph - .55) / .1);
      g.circle(ex + ew * .5, ey - 5, 4, c.a2);
      if (ph > .55) { k.save(); k.strokeStyle = wl(clamp(l0, 385, 775)); k.lineWidth = 2.5; k.beginPath(); const L = 60 * Math.min(1, (ph - .55) / .3); for (let i = 0; i <= 30; i++) { const xx = ex + ew * .5 + 10 + L * i / 30; k.lineTo(xx, (y0 + y1) / 2 + 5 * Math.sin(i * 1.2)); } k.stroke(); k.restore(); }
      g.text(`ΔE = ${dE.toFixed(2)} eV`, ex + ew * .5 + 12, (y0 + y1) / 2 - 10, { size: 11, b: 1 });
      /* スペクトル */
      const sx = 14, sw = W - 28, sy = 212; g.rect(sx, sy, sw, 20, '#000');
      lines.forEach(([l, a]) => { const x = L2X(sx, sw, l); k.save(); k.globalAlpha = a; g.rect(x - 1.5, sy, 3, 20, wl(l)); k.restore(); });
      g.text('400', L2X(sx, sw, 400), sy + 32, { size: 11, al: 'center', col: c.mut }); g.text('550', L2X(sx, sw, 550), sy + 32, { size: 11, al: 'center', col: c.mut }); g.text('700 nm', L2X(sx, sw, 700), sy + 32, { size: 11, al: 'center', col: c.mut });
      g.text(note, 10, 262, { size: 11, col: c.mut });
    }
  }, {
    h: 260, cap: '固体の色はバンドギャップ $E_g$ で決まる。光子のエネルギー $E=\\dfrac{1240}{\\lambda\\,[\\mathrm{nm}]}$ eV が $E_g$ より大きい光は吸収され、小さい光は散乱されて目に届く。$E_g>3.1$ eV なら可視光をどれも吸収せず白、$E_g<1.6$ eV ならすべて吸収して黒。',
    params: [{ k: 'i', l: '物質', min: 1, max: 10, step: 1, v: 4 }],
    draw(g) {
      const { W, c, p } = g, [nm, Eg, hex, cn] = BG[p.i - 1], k = g.ctx, edge = Eg > 0 ? 1240 / Eg : 9999, weak = nm === 'AgBr';
      g.text(`${nm}　Eg ≈ ${Eg} eV → ${cn}`, 10, 18, { size: 13, b: 1 });
      /* バンド図 */
      const bx = 14, bw = 96, sc = 30, vb = 190, cb = vb - Eg * sc;
      g.rect(bx, vb, bw, 26, c.a2); g.text('価電子帯', bx + bw / 2, vb + 17, { size: 11, al: 'center', col: '#fff', b: 1 });
      g.rect(bx, cb - 26, bw, 26, null, c.a2); g.text('伝導帯', bx + bw / 2, cb - 9, { size: 11, al: 'center', col: c.a2, b: 1 });
      if (Eg > 0) { g.arrow(bx + bw + 6, vb, bx + bw + 6, cb, c.acc, 1.5); g.text('Eg', bx + bw + 10, (vb + cb) / 2 + 4, { size: 11, b: 1, col: c.acc }); }
      /* 光子 */
      const PH = [420, 470, 530, 580, 650], tx = 150, tw = W - tx - 70, sy = 54;
      g.rect(tx + tw, sy - 6, 22, 116, hex, c.line); g.text('固体', tx + tw + 11, sy + 126, { size: 11, al: 'center', col: c.mut });
      PH.forEach((l, j) => { const E = 1240 / l, abs = E > Eg, y = sy + j * 22, ph = ((g.t * .5 + j * .17) % 1);
        let x, yy = y; const t0 = tx + 30, tl = tw - 30; if (ph < .6) x = t0 + tl * ph / .6; else { x = abs ? tx + tw : tx + tw - tl * (ph - .6) / .4; }
        const show = !(abs && ph >= .6) || weak && ph < .8;
        if (show) { k.save(); k.globalAlpha = abs && ph >= .6 ? .4 : 1; k.strokeStyle = wl(l); k.lineWidth = 2.5; k.beginPath(); for (let i = 0; i <= 12; i++) k.lineTo(x - 24 + i * 2, yy + 3 * Math.sin(i * 1.4 + g.t * 8)); k.stroke(); k.restore(); }
        g.text(`${E.toFixed(1)}`, tx - 4, y + 4, { size: 11, al: 'right', col: abs ? c.ng : c.ok }); });
      g.text('eV', tx - 4, sy - 10, { size: 11, al: 'right', col: c.mut });
      /* スペクトル（吸収される範囲を暗く） */
      const sx = 14, sw = W - 28, yy = 226; spec(g, sx, yy, sw, 14);
      const xe = clamp(L2X(sx, sw, edge), sx, sx + sw); if (edge > 380) { k.save(); k.fillStyle = `rgba(0,0,0,${weak ? .45 : .85})`; k.fillRect(sx, yy, xe - sx, 14); k.restore(); }
      g.text(edge > 780 ? '可視光をすべて吸収' : edge < 380 ? '可視光は吸収しない' : `${edge.toFixed(0)} nm より短い光を吸収`, 14, 254, { size: 12, b: 1 });
    }
  }, DSPLIT],
  b: `
<h4>色はすべて「白色光から何を取り去ったか」</h4>
<div class="key">物質が光を吸収するのは、光子のエネルギー $E=h\\nu=\\dfrac{hc}{\\lambda}$ が、電子が移れる2つの状態のエネルギー差に一致するときです。可視光は約 1.6 eV（780 nm、赤）〜 3.3 eV（380 nm、紫）。<br>
吸収されなかった光が目に届くので、見える色は<b>吸収された色の補色</b>です（赤 ⇔ 青緑、橙 ⇔ 青、黄 ⇔ 青紫）。何も吸収しなければ、溶液は無色、粉末は細かい粒が光をあらゆる方向に散乱するので<b>白</b>（雪が白いのと同じ）になります。</div>
<p>「電子がどこからどこへ移るか」で、色の理由は次の4種類に分けられます。</p>
<h4>① 炎色反応：原子の輝線</h4>
<sim0>
<p>炎の中では化合物が分解して原子（や小さな分子）になり、熱で励起された電子が元の準位に戻るとき、準位の差に当たる光だけを出します。Na は 3p → 3s の 589 nm で黄。K は 766 nm の深い赤と 404 nm の紫が混ざって赤紫（Na が混じると黄に隠れるので、青いコバルトガラスで黄を除いて見る）。Ca・Sr・Ba は炎の中でできる CaOH・SrOH・BaCl などの<b>分子</b>の発光が主です。Mg・Be は準位の差が大きく、紫外線しか出さないので色が見えません。</p>
<h4>② d–d 遷移：遷移金属イオンの淡い色</h4>
<p>«Fe^2+»（淡緑）・«Cu^2+»（青）・«Ni^2+»（緑）・«Cr^3+»（緑）などは、配位子の場で分裂した d 軌道の間を電子が移るときに光を吸収します（「遷移金属」のページ）。この遷移は量子力学の規則でもともと起こりにくい（禁制）ので、色は比較的淡くなります。</p>
<sim2>
<ul><li><b>«Ni^2+» は緑、«[Ni(NH3)6]^2+» は淡紫</b>：«[Ni(H2O)6]^2+» は赤（約 720 nm）と紫（約 400 nm）を吸収し、間の緑が残ります。«NH3» は場が強いので吸収がそれぞれ短波長側（約 570 nm と 350 nm）へずれ、今度は黄緑を吸収して紫に見えます。</li>
<li><b>«Fe^3+» は黄褐色</b>：d<sup>5</sup> の «Fe^3+» の d–d 遷移はスピンの向きを変えねばならず極めて弱く、純粋な «[Fe(H2O)6]^3+» はほぼ無色（淡い紫）です。水溶液では «[Fe(OH)(H2O)5]^2+» ができ、そこでの O → Fe の電荷移動（③）の吸収が紫〜青にかかるので黄褐色に見えます。«Mn^2+» も d<sup>5</sup> で、«MnS» の淡桃色はこの弱い吸収です。</li>
<li><b>«Zn^2+, Al^3+, Ag^+, Ca^2+, Ba^2+, Pb^2+»</b> は d 軌道が空か満杯なので、その水酸化物・塩化物・硫酸塩・炭酸塩は白です。</li></ul>
<h4>③ 電荷移動：濃く鮮やかな色</h4>
<p>電子が配位子から金属へ（または金属から金属へ）移る吸収は「許される」遷移で、d–d より数百倍強く、濃い色になります。</p>
<ul><li><b>«CrO4^2-»（黄）・«Cr2O7^2-»（橙赤）・«MnO4^-»（赤紫）</b>：d<sup>0</sup> なのに濃い色なのは O → 金属の電荷移動のため。«BaCrO4»・«PbCrO4» が黄色なのは «CrO4^2-» 自身の色、«Ag2CrO4» が暗赤色なのは «Ag^+» との結合で吸収がさらに長波長へずれるからです。</li>
<li><b>«Fe(OH)3»・«Fe2O3»（赤褐）</b>：O → «Fe^3+» の電荷移動。«Fe(OH)2» は «Fe^2+» で電子を受け取りにくく、緑白色にとどまります（空気で酸化されると赤褐に）。</li>
<li><b>«[Fe(SCN)]^2+»（血赤）</b>：«SCN^-» → «Fe^3+»。<b>ベルリンブルー（濃青）</b>：Fe(II) → Fe(III) の原子価間電荷移動。</li></ul>
<h4>④ バンドギャップ：沈殿・固体の色</h4>
<sim1>
<div class="key">イオン結晶では、陰イオンの電子（価電子帯）が陽イオン側（伝導帯）へ移るのに $E_g$ が必要です。陰イオンが電子を手放しやすいほど $E_g$ は小さくなります。<br>
<b>«AgCl»（白）→ «AgBr»（淡黄）→ «AgI»（黄）</b>：Cl ＞ Br ＞ I の順に電気陰性度が小さく、電子を手放しやすいので $E_g$ が下がり、吸収が紫の可視光にかかってきます。<br>
<b>硫化物が黒いものが多い</b>：S は O より電気陰性度が小さく、«S^2-» の電子は手放しやすい。そのうえ «Cu^2+, Pb^2+, Ag^+» のような軟らかい陽イオンとは共有結合性が強く、$E_g$ がほとんどなくなって可視光をすべて吸収します。«Zn^2+» は $E_g$ が 3.6 eV と大きく «ZnS» は白、«CdS» は 2.4 eV で青〜紫を吸収して黄色です。</div>
<p>酸化物も同じで、«ZnO»（3.3 eV）は白、«Cu2O»（2.1 eV）は赤、«CuO»（約 1.2 eV）は黒。«Fe3O4» は «Fe^2+» と «Fe^3+» の間を電子が飛び移れるのであらゆる光を吸収して黒、«MnO2»・«Ag2O» も $E_g$ が小さく黒〜黒褐色です。«AgCl» が光で黒ずむのは «2AgCl → 2Ag + Cl2» でできる銀の微粒子のためです（写真の原理）。</p>
<h4>気体の色</h4>
<p>«F2»（淡黄）→ «Cl2»（黄緑）→ «Br2»（赤褐）→ «I2»（紫）：分子の電子が反結合性軌道へ移るエネルギーが、下のハロゲンほど小さく、吸収が紫 → 青 → 緑と長波長側へ移るからです。«NO2»（赤褐）は不対電子を持つ分子で、青〜緑を吸収します（無色の «N2O4» と平衡）。«O3» は橙〜赤をわずかに吸収するので淡青色です。</p>
<div class="uni"><b>なぜ d–d 遷移は淡く、電荷移動は濃いのか</b>：光の吸収は電子の分布を「偏らせる」遷移で起こりやすく、正八面体のように対称中心がある錯体では d 軌道どうしの遷移は対称性から禁じられます（ラポルテの規則）。分子の振動で対称性がわずかに崩れたときだけ起こるので、モル吸光係数は 1〜100 程度。電荷移動は電子が原子の間を移る許容遷移で 1000〜10000 以上です。対称中心のない正四面体錯体（«[CoCl4]^2-» など）の色が濃いのも、この規則がゆるむためです。<br>
<b>«AgBr» が «AgI» より淡い</b>：«AgBr» のバンドギャップ（2.7 eV）は «AgI»（2.8 eV）とほぼ同じですが、«AgBr» は運動量の変化を伴う「間接遷移」で吸収が弱く、«AgI» は「直接遷移」で強く吸収します。</div>
<h4>試験での使い方</h4>
<ul><li>白い沈殿 ⇔ d<sup>0</sup>・d<sup>10</sup> の陽イオン（«Zn, Al, Ag, Pb, Ba, Ca»）＋ 電子を手放しにくい陰イオン。«ZnS» は硫化物で唯一の白。</li>
<li>濃い色（«CrO4^2-, MnO4^-, Fe(OH)3», ベルリンブルー）は電荷移動、淡い色（«Fe^2+, Ni^2+, Mn^2+»）は d–d 遷移。</li>
<li>炎色反応：Li 赤・Na 黄・K 赤紫・Ca 橙赤・Sr 深赤・Ba 黄緑・Cu 青緑。Mg は色なし。</li></ul>`
});

})();
