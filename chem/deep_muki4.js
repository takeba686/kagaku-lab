/* 無機：分野別のくわしい解説　muki-f4 鉄 / muki-f5 銅と銀 / muki-f6 クロム・マンガンと錯イオン
   本文・説明文の «…» は化学式として変換する：数字→下付き、^2+ ^- →上付き（例 «[Cu(NH3)4]^2+»） */
(() => {
const fx = s => s.replace(/\^(\d*[+-])/g, '<sup>$1</sup>').replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>');
const X = s => String(s || '').replace(/«([^»]+)»/g, (m, x) => fx(x));
const ADD = (k, o) => { o.t = X(o.t); o.b = X(o.b); (o.sims || []).forEach(s => { if (s.cap) s.cap = X(s.cap); }); PDEEP.add(k, o); };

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
  if (+ms >= 10) { m /= 10; ms = m.toFixed(d); return ms + '×10' + SUP(e + 1); }
  return ms + '×10' + SUP(e);
}
function lum(c) { let r, gg, b; if (c[0] === '#') { const n = parseInt(c.slice(1, 7), 16); r = n >> 16; gg = n >> 8 & 255; b = n & 255; } else[r, gg, b] = (c.match(/\d+/g) || [0, 0, 0]).map(Number); return .299 * r + .587 * gg + .114 * b; }
const onC = c => lum(c) > 150 ? '#1a1a1a' : '#ffffff';
function mix(a, b, s) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), P = p(a), Q = p(b); s = cl(s); return `rgb(${P.map((v, i) => Math.round(v + (Q[i] - v) * s)).join(',')})`; }
function A(g, a, f) { g.ctx.save(); g.ctx.globalAlpha = a; f(); g.ctx.restore(); }
function ball(g, x, y, r, fill, lab, o = {}) { g.circle(x, y, r, fill, o.st || g.c.ink, 1); if (lab) g.text(lab, x, y + 1, { al: 'center', bl: 'middle', size: o.size || 11, b: 1, col: o.col || onC(fill) }); }
function beaker(g, x, y, w, h, liq, lv = .7, a = .5) { const ly = y + h * (1 - lv); A(g, a, () => g.rect(x + 2, ly, w - 4, y + h - ly - 2, liq)); g.poly([[x - 4, y], [x, y + 3], [x, y + h], [x + w, y + h], [x + w, y + 3], [x + w + 4, y]], g.c.ink, 2); return ly; }
function wrap(g, s, x, y, mw, lh, o = {}) {
  const k = g.ctx; k.save(); k.font = `${o.b ? 800 : 500} ${o.size || 12}px "M PLUS Rounded 1c","Hiragino Sans",sans-serif`;
  const L = []; let line = '';
  for (const ch of s) { if (line && k.measureText(line + ch).width > mw && !'、。）)」，'.includes(ch)) { L.push(line); line = ch; } else line += ch; }
  if (line) L.push(line); k.restore();
  L.forEach((l, i) => g.text(l, x, y + i * lh, o)); return y + L.length * lh;
}
function ladder(g, o) {
  const Y = v => o.y + (v - o.top) / (o.bot - o.top) * o.h;
  g.line(o.x, o.y, o.x, o.y + o.h, g.c.mut, 2);
  if (o.title) g.text(o.title, o.x, o.y - 8, { al: 'center', size: 11, col: g.c.mut });
  ['L', 'R'].forEach(sd => {
    const its = o.items.filter(i => (i.side || 'R') === sd).map(i => Object.assign({}, i, { yy: Y(i.v) })).sort((a, b) => a.yy - b.yy);
    its.forEach((i, k) => { i.ly = k ? Math.max(i.yy, its[k - 1].ly + 13) : i.yy; });
    its.forEach(i => { const s = sd === 'R' ? 1 : -1; g.line(o.x - 5, i.yy, o.x + 5, i.yy, i.col || g.c.ink, i.b ? 3 : 1.5); g.line(o.x + 6 * s, i.yy, o.x + 12 * s, i.ly, g.c.line, 1); g.text(i.l, o.x + 14 * s, i.ly + 4, { size: 11, al: s > 0 ? 'left' : 'right', col: i.col || g.c.ink, b: i.b }); });
  });
  return Y;
}
function tubePath(k, x, y, w, h) { k.beginPath(); k.moveTo(x, y); k.lineTo(x, y + h - w / 2); k.arc(x + w / 2, y + h - w / 2, w / 2, Math.PI, 0, true); k.lineTo(x + w, y); }
/* 折れ線の上の位置（0〜1） */
function along(P, q) {
  const seg = []; let tot = 0; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(l); tot += l; }
  let d = q * tot; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const s = d / seg[i]; return [lerp(P[i][0], P[i + 1][0], s), lerp(P[i][1], P[i + 1][1], s)]; } d -= seg[i]; }
  return P[P.length - 1];
}

/* ======================================================================
   muki-f4 鉄
   ====================================================================== */
const FE_RG = ['K₃[Fe(CN)₆]', 'K₄[Fe(CN)₆]', 'KSCN', 'NaOH'];
/* [溶液の色, 沈殿の色, 結果, 理由] */
const FE_RES = [[
  ['#cfe8b0', '#1f3c8f', '濃青色沈殿', 'Fe(II) と Fe(III) が –C≡N– でつながる。光で電子が Fe(II)→Fe(III) へ移り、赤〜橙を強く吸収'],
  ['#cfe8b0', '#dfe8f2', '青白色沈殿', 'Fe(II) どうしで電子の移る相手がない（空気で酸化されると青みを帯びる）'],
  ['#cfe8b0', null, '変化なし（淡緑色のまま）', 'Fe²⁺ は SCN⁻ から電子を受け取りにくく、電荷移動の吸収が紫外線に外れる'],
  ['#cfe8b0', '#b9cfa0', '緑白色沈殿 Fe(OH)₂', '空気中の O₂ で Fe(OH)₃ に酸化され、しだいに赤褐色へ']
], [
  ['#9a6a24', null, '褐色の溶液（沈殿しない）', 'Fe(III) どうしで電子の移る相手がない。濃青色にはならない'],
  ['#e0b060', '#1f3c8f', '濃青色沈殿', 'Fe(III) と Fe(II) が隣り合う。2価と3価の組み合わせなら同じ濃青色'],
  ['#a0101e', null, '血赤色の溶液', 'SCN⁻ の電子が光で Fe³⁺ へ移る（電荷移動）。吸収が強く微量でも見える'],
  ['#e0b060', '#8a3b17', '赤褐色沈殿 Fe(OH)₃', '両性ではないので過剰の NaOH にも溶けない']
]];
const SIM_FE_TEST = {
  h: 250, cap: '鉄イオン（1: «Fe^2+»、2: «Fe^3+»）と試薬（1: «K3[Fe(CN)6]»、2: «K4[Fe(CN)6]»、3: «KSCN»、4: «NaOH»）を選ぶと、試験管の変化と理由が出ます。濃青色になるのは「2価と3価の組み合わせ」のときだけです。',
  params: [{ k: 'i', l: '鉄イオン', min: 1, max: 2, step: 1, v: 1 }, { k: 'r', l: '試薬', min: 1, max: 4, step: 1, v: 1 }],
  draw(g) {
    const { W, c, p } = g, [sol, ppt, res, why] = FE_RES[p.i - 1][p.r - 1], per = 6.5, ph = (g.t % per) / per;
    const base = p.i === 1 ? '#cfe8b0' : '#e0b060', x = 30, y = 56, w = 46, h = 160, lv = y + h * .3, k = g.ctx;
    const s = ease((ph - .16) / .3);
    /* スポイトと滴 */
    g.rect(x + 17, 14, 12, 24, c.line, c.ink); g.circle(x + 23, 12, 7, c.mut);
    if (ph < .18) { const q = ph / .18; g.circle(x + 23, lerp(42, lv, q), 4, p.r === 4 ? '#e8f1f8' : '#f2e07a', c.ink, 1); }
    /* 液と沈殿 */
    k.save(); tubePath(k, x, y, w, h); k.closePath(); k.clip();
    let liq = mix(base, sol, s);
    k.fillStyle = liq; k.fillRect(x, lv, w, h);
    if (ppt) {
      let pc = ppt; if (p.i === 1 && p.r === 4) pc = mix('#b9cfa0', '#8a3b17', ease((ph - .55) / .4));
      if (p.i === 1 && p.r === 2) pc = mix('#dfe8f2', '#8fa4d0', ease((ph - .6) / .4));
      A(g, .35 * s * (1 - ease((ph - .5) / .3)), () => g.rect(x, lv, w, h, pc));
      for (let i = 0; i < 46; i++) {
        const q = ease((ph - .2 - .25 * rnd(i)) / .35); if (q <= 0) continue;
        const px = x + 6 + (w - 12) * rnd(i * 3 + 1), py0 = lv + 10 + 80 * rnd(i * 7 + 2), py1 = y + h - 6 - 22 * rnd(i * 5 + 3) * (1 - Math.abs(px - x - w / 2) / w);
        g.circle(px, lerp(py0, py1, q), 2.6, pc);
      }
    }
    k.restore(); k.save(); tubePath(k, x, y, w, h); k.strokeStyle = c.ink; k.lineWidth = 1.5; k.stroke(); k.restore();
    /* 説明 */
    const tx = 96, mw = W - tx - 6;
    g.text(p.i === 1 ? 'Fe²⁺（淡緑色）' : 'Fe³⁺（黄褐色）', tx, 30, { size: 13, b: 1 });
    g.text('＋ ' + FE_RG[p.r - 1], tx, 50, { size: 13, b: 1, col: c.fc });
    A(g, .25 + .75 * s, () => {
      const yy = wrap(g, '→ ' + res, tx, 78, mw, 18, { size: 13, b: 1, col: c.acc });
      wrap(g, why, tx, yy + 6, mw, 17, { size: 12 });
    });
    const ox = p.r === 1 ? 'Fe(III)' : p.r === 2 ? 'Fe(II)' : '';
    if (ox) g.text(`試薬の鉄：${ox}　イオン：Fe(${p.i === 1 ? 'II' : 'III'})`, tx, 236, { size: 11, col: c.mut });
  }
};
const SIM_RUST = {
  h: 268, cap: '鉄板の上の水滴に傷が届いたときの局部電池。1: めっきなし、2: トタン（Zn めっき）、3: ブリキ（Sn めっき）。赤い印が陽極（溶ける金属）、青い印が陰極（«O2» が電子を受け取る所）。右の目盛りで標準電極電位の低い金属が陽極になります。',
  params: [{ k: 'm', l: 'めっき', min: 1, max: 3, step: 1, v: 2 }],
  draw(g) {
    const { W, c, p } = g, m = p.m, pr = (g.t % 9) / 9;
    const x0 = 8, x1 = W - 104, sx = (x0 + x1) / 2, top = 156, bot = 200, coat = m > 1, sy = coat ? top - 10 : top;
    g.text(['めっきなしの鉄', 'トタン（Zn めっき）', 'ブリキ（Sn めっき）'][m - 1], x0, 18, { size: 13, b: 1 });
    /* 水滴 */
    const wc = c.dark ? '#2b5f86' : '#bfe0f4'; A(g, .7, () => { g.ctx.beginPath(); g.ctx.ellipse(sx, sy, 88, 58, 0, Math.PI, 0); g.ctx.fillStyle = wc; g.ctx.fill(); });
    /* 鉄（穴） */
    g.rect(x0, top, x1 - x0, bot - top, '#9aa0a8', c.ink); g.text('Fe', x0 + 6, bot - 8, { size: 12, b: 1, col: '#1a1a1a' });
    const pit = m === 3 ? 4 + 24 * pr : m === 1 ? 2 + 9 * pr : 0, pw = m === 3 ? 12 : 36;
    if (pit > 0) { g.ctx.save(); g.ctx.beginPath(); g.ctx.ellipse(sx, top, pw, pit, 0, 0, Math.PI); g.ctx.fillStyle = wc; g.ctx.fill(); g.ctx.restore(); }
    /* めっき */
    let gw = 14;
    if (coat) {
      gw = m === 2 ? 14 + 20 * pr : 14; const cc = m === 2 ? '#a9b8cf' : '#e6e8ec';
      g.rect(x0, sy, sx - gw - x0, 10, cc, c.ink); g.rect(sx + gw, sy, x1 - sx - gw, 10, cc, c.ink);
      g.text(m === 2 ? 'Zn' : 'Sn', x1 - 22, sy + 8, { size: 11, b: 1, col: '#1a1a1a' });
    }
    /* 陽極・陰極 */
    const an = m === 2 ? [sx - gw - 8, sx + gw + 8] : [sx], ca = m === 2 ? [sx] : [sx - 62, sx + 62];
    const ion = m === 2 ? 'Zn²⁺' : 'Fe²⁺', ay = m === 2 ? sy : (m === 3 ? top + pit * .6 : top + pit * .5);
    an.forEach((a, j) => { g.circle(a, ay, 6, null, c.ng, 2.5); for (let k = 0; k < 3; k++) { const q = (g.t * .45 + k / 3 + rnd(j + 4) * .3) % 1; A(g, 1 - q, () => g.circle(a + 5 * Math.sin(g.t * 2 + k), ay - 6 - 40 * q, 4, c.ng)); } });
    ca.forEach((x, j) => { const yy = m === 2 ? top + 2 : sy; g.circle(x, yy, 6, null, c.a2, 2.5); for (let k = 0; k < 2; k++) { const q = (g.t * .35 + k / 2 + j * .25) % 1; g.circle(x + 4 * Math.sin(k + g.t), lerp(sy - 52, yy - 6, q), 3.5, null, c.a2, 1.5); } });
    /* 電子の流れ（金属の中） */
    const ey = top + 14;
    an.forEach(a => ca.forEach(k => { if (Math.abs(a - k) > 110) return; for (let j = 0; j < 4; j++) { const q = (g.t * .5 + j / 4) % 1; g.circle(lerp(a, k, q), ey, 3, c.acc); } }));
    g.text('e⁻', sx + 34, ey + 16, { size: 11, b: 1, col: c.acc });
    /* さび */
    if (m !== 2) { const rs = 3 + 6 * pr; [-1, 1].forEach(sg => g.circle(sx + sg * (m === 3 ? 34 : 38), sy - 8 - 4 * rnd(sg + 3), rs, '#9a4a22')); }
    g.text(`陽極：${m === 2 ? 'Zn → Zn²⁺ + 2e⁻' : 'Fe → Fe²⁺ + 2e⁻'}`, x0, 40, { size: 11, b: 1, col: c.ng });
    g.text('陰極：O₂ + 2H₂O + 4e⁻ → 4OH⁻', x0, 56, { size: 11, b: 1, col: c.a2 });
    ladder(g, { x: W - 16, y: 44, h: 150, top: -.05, bot: -.85, title: 'E°/V', items: [
      { v: -.76, l: 'Zn −0.76', side: 'L', col: m === 2 ? c.ng : c.ink, b: m === 2 },
      { v: -.44, l: 'Fe −0.44', side: 'L', col: m === 2 ? c.ok : c.ng, b: 1 },
      { v: -.14, l: 'Sn −0.14', side: 'L', col: m === 3 ? c.ok : c.ink, b: m === 3 }] });
    wrap(g, ['水滴の中央（O₂ が届きにくい）が陽極になって Fe が溶け、縁が陰極になる。', '傷で Fe が出ても溶けるのは Zn。電子が Fe へ流れ込み、Fe は守られる。', '傷の Fe が陽極、広い Sn 面が陰極。小さな傷に腐食が集中し、穴が深くなる。'][m - 1], x0, 222, W - 16, 17, { size: 12 });
  }
};
ADD('muki-f4', {
  t: '鉄：イオンの色・検出反応・さびは、なぜそうなるのか',
  sims: [SIM_FE_TEST, SIM_RUST],
  b: `
<h4>鉄の原子と結晶</h4>
<p>Fe（原子番号 26）の電子は K殻 2・L殻 8・<b>M殻 14</b>・N殻 2 個です。M殻は 3s<sup>2</sup>3p<sup>6</sup>3d<sup>6</sup>。遷移元素では外側の N殻（4s）より先に、内側の 3d に電子が入っていきます。4s の2個を失うと «Fe^2+»（3d<sup>6</sup>）、さらに 3d から1個失うと «Fe^3+»（3d<sup>5</sup>）。4s と 3d のエネルギーが近いので、複数の酸化数をとります。</p>
<p>常温の鉄（α鉄）は<b>体心立方格子</b>（単位格子に 2 個）です。912℃以上では面心立方格子の γ鉄に変わります。Cu・Ag・Al は常温で面心立方格子です。</p>
<h4>«Fe^2+» と «Fe^3+» の行き来は電位で決まる</h4>
<p>標準電極電位 $E^\\circ$（V）：«Fe^2+»/Fe −0.44、«H^+»/«H2» 0、S/«H2S» +0.14、«I2»/«I^-» +0.54、«Fe^3+»/«Fe^2+» +0.77、«MnO4^-»/«Mn^2+» +1.51、«H2O2»/«H2O» +1.78。</p>
<div class="key">酸化剤の $E^\\circ$ が還元剤の $E^\\circ$ より高ければ反応は進みます。<br>
・«H^+»（0 V）は Fe（−0.44 V）を «Fe^2+» にできますが、+0.77 V の «Fe^3+» までは酸化できません。だから<b>希酸に溶かすと «Fe^2+»</b>。<br>
・«H2O2»（+1.78 V）は «Fe^2+» を酸化できる：淡緑色 → 黄褐色。<br>
・«Fe^3+»（+0.77 V）は «I^-»（+0.54 V）や «H2S»（+0.14 V）を酸化できる。</div>
<div class="eq">2«Fe^2+» + «H2O2» + 2«H^+» → 2«Fe^3+» + 2«H2O»<br>2«Fe^3+» + 2«I^-» → 2«Fe^2+» + «I2»（褐色）<br>2«Fe^3+» + «H2S» → 2«Fe^2+» + S↓ + 2«H^+»（白濁）</div>
<p>酸性で黒い FeS が沈殿しないのは、«H2S ⇄ 2H^+ + S^2-» が «H^+» で左へ押され «[S^2-]» がごく小さいからです。FeS の $K_{\\rm sp}$（約 $10^{-18}$）は CuS（約 $10^{-36}$）ほど小さくないので、中性〜塩基性でしか沈殿しません。</p>
<div class="uni">$\\Delta G^\\circ=-nFE^\\circ$ で、電位差がそのまま反応の進みやすさになります。«Fe^3+» と «I^-» では $\\Delta E^\\circ=0.77-0.54=0.23$ V、$n=2$ なので $\\Delta G^\\circ\\approx-44$ kJ/mol、$\\log K=\\dfrac{2\\times0.23}{0.059}\\approx7.8$。ほぼ完全に進みます。</div>
<p><b>量の計算</b>：鉄 5.6 g（0.10 mol）＋希塩酸では «Fe + 2HCl → FeCl2 + H2» より «H2» 0.10 mol＝2.24 L。«KMnO4» との滴定では «MnO4^-» が 5 個、«Fe^2+» が 1 個の電子をやりとりするので «MnO4^-» 1 mol に «Fe^2+» 5 mol。0.020 mol/L × 10 mL ＝ 2.0×10<sup>−4</sup> mol の 5 倍で 1.0×10<sup>−3</sup> mol です。</p>
<h4>色：淡緑色と黄褐色、水酸化物</h4>
<p>«Fe^2+» の水溶液の淡緑色は «[Fe(H2O)6]^2+» の弱い d–d 吸収（赤〜近赤外）によるものです。«Fe^3+» は電荷が大きく小さいので水分子の電子を強く引き、«H^+» を放します（加水分解、液は酸性）。できた «[Fe(OH)(H2O)5]^2+» では «OH^-» の電子が光で «Fe^3+» へ移る吸収が青〜紫にかかり、<b>黄褐色</b>に見えます。</p>
<p>«Fe^2+» に NaOH で<b>緑白色</b>の «Fe(OH)2»、«Fe^3+» で<b>赤褐色</b>の水酸化鉄(III)。塩基性では Fe(III)/Fe(II) の電位が約 −0.56 V まで下がるので、«Fe(OH)2» は空気中の «O2» ですぐ酸化され赤褐色に変わります。水酸化鉄(III) は Al・Zn と違ってヒドロキシド錯イオンをつくらず、<b>過剰の NaOH にも溶けません</b>。<br>
沸騰水に «FeCl3» を加えると、吸熱の加水分解が進み «HCl» が出ていくので、水酸化鉄(III) の<b>赤褐色のコロイド</b>（正に帯電した疎水コロイド）ができます。</p>
<h4>検出反応：2価と3価の組み合わせが濃青色</h4>
<sim0>
<div class="key">«K4[Fe(CN)6]» の Fe は $4+x-6=0$ より <b>+2</b>、«K3[Fe(CN)6]» は <b>+3</b>。<br>
濃青色（ベルリンブルー）は Fe(II)–C≡N–Fe(III) の格子で、光で電子が Fe(II) から隣の Fe(III) へ移る吸収が赤〜橙にかかります。だから «Fe^2+» には «K3[Fe(CN)6]»、«Fe^3+» には «K4[Fe(CN)6]»。同じ価数どうし（«Fe^3+» ＋ «K3[Fe(CN)6]»）は褐色の溶液のままです。<br>
«KSCN» の血赤色は «SCN^-» → «Fe^3+» の電荷移動で、«Fe^2+» では起こりません。</div>
<h4>鉱石と酸化物</h4>
<ul><li><b>赤鉄鉱 «Fe2O3»</b>：Fe の割合は 112/160 ＝ 70％。</li>
<li><b>磁鉄鉱 «Fe3O4»</b> ＝ «FeO·Fe2O3»：«Fe^2+» 1 個と «Fe^3+» 2 個（1：2）。正電荷 2＋6＝8 が «O^2-» 4 個と釣り合います。23.2 g（0.100 mol）には Fe が 0.300 mol、還元すると 16.8 g。</li>
<li><b>黄鉄鉱 «FeS2»</b>：«S2^2-» を含みます。</li></ul>
<p>高温の鉄に水蒸気を当てると «3Fe + 4H2O → Fe3O4 + 4H2»。«Fe3O4» は黒さびの主成分で緻密なので内部を守ります。</p>
<div class="uni">«Fe3O4» は逆スピネル構造で、同じ八面体の位置に «Fe^2+» と «Fe^3+» が並びます。電子がその間を跳び移れるので、黒色で電気を通し、鉄のスピンがそろって強い磁性をもちます。</div>
<h4>さびの仕組みと防ぎ方</h4>
<p>鉄のさびは小さな電池です。陽極で «Fe → Fe^2+ + 2e^-»、陰極で «O2 + 2H2O + 4e^- → 4OH^-»。«Fe^2+» と «OH^-» が出会い、«O2» でさらに酸化されて赤さび（«Fe2O3·nH2O»、FeO(OH) など）になります。<b>«O2»（電子の受け手）と «H2O»（イオンの通り道）の両方</b>が要るので、乾いた空気中や酸素を除いた水中ではほとんどさびません。赤さびは多孔質ではがれやすく、内部まで腐食が進みます。</p>
<p><b>ステンレス鋼</b>は Fe に Cr と Ni を加えた合金。Cr が表面に緻密な «Cr2O3» の膜（不動態）をつくり、傷ついてもすぐ再生します。Ni は耐食性と加工性をさらに高めます。</p>
<sim1>
<div class="key">$E^\\circ$：Zn −0.76 ＜ Fe −0.44 ＜ Sn −0.14。局部電池では<b>電位の低い金属が陽極になって溶けます</b>。トタンは傷があっても Zn が先に溶けて鉄を守り（犠牲防食）、ブリキは傷がつくと鉄のほうが溶けます。傷がなければ Sn はさびにくく無害なので缶詰の内側に使います。</div>
<h4>試験での使い方</h4>
<ul><li>酸化剤・還元剤の判断は $E^\\circ$ の上下で。希酸 → «Fe^2+»、«H2O2»・«O2» → «Fe^3+»、«Fe^3+» は «I^-»・«H2S» を酸化。</li>
<li>濃青色は2価と3価の組み合わせ。血赤色は «Fe^3+» ＋ «KSCN»。</li>
<li>«Fe3O4» は «FeO·Fe2O3»、さびには «O2» と «H2O»、トタンは Zn が犠牲。</li></ul>`
});

/* ======================================================================
   muki-f5 銅と銀
   ====================================================================== */
const AGX = [['AgCl', 1.8e-10, '#f4f4f4', '白'], ['AgBr', 5.2e-13, '#f1e6a6', '淡黄'], ['AgI', 8.5e-17, '#f0cf3c', '黄']];
const AGL = [['NH₃', 1.6e7, '[Ag(NH₃)₂]⁺'], ['S₂O₃²⁻', 2.9e13, '[Ag(S₂O₃)₂]³⁻']];
const SIM_AGX = {
  h: 262, cap: 'ハロゲン化銀 0.020 mol を、配位子を含む液 1 L に入れたとき。«AgX + 2L ⇄ [AgL2] + X^-» の平衡定数は $K=K_{\\rm sp}\\times\\beta$（$\\beta$：錯イオンの生成定数）。溶ける量は $s=\\dfrac{\\sqrt K\\,c}{1+2\\sqrt K}$（$c$：配位子の濃度）。1: AgCl, 2: AgBr, 3: AgI ／ 配位子 1: «NH3», 2: «S2O3^2-»。',
  params: [{ k: 'x', l: 'ハロゲン化銀', min: 1, max: 3, step: 1, v: 1 }, { k: 'l', l: '配位子', min: 1, max: 2, step: 1, v: 1 }, { k: 'cc', l: '配位子の濃度', min: .1, max: 2, step: .1, v: 1, u: 'mol/L' }],
  draw(g) {
    const { W, c, p } = g, [nm, ksp, col] = AGX[p.x - 1], [ln, beta, cx] = AGL[p.l - 1];
    const K = ksp * beta, r = Math.sqrt(K), s = r * p.cc / (1 + 2 * r), f = Math.min(1, s / .02);
    const per = 7, ph = (g.t % per) / per, cur = f * ease((ph - .1) / .5);
    const bx = 14, by = 64, bw = 104, bh = 140;
    const ly = beaker(g, bx, by, bw, bh, c.dark ? '#33506a' : '#d8ecf8', .8, .6);
    const N = 40, left = Math.round(N * (1 - cur));
    for (let i = 0; i < left; i++) { const px = bx + 8 + (bw - 16) * rnd(i * 3 + 1), py = by + bh - 7 - 16 * rnd(i * 5 + 2) * (1 - Math.abs(px - bx - bw / 2) / bw); g.circle(px, py, 3.4, col, c.ink, .6); }
    const nI = Math.round(14 * cur); for (let i = 0; i < nI; i++) { const px = bx + 10 + (bw - 20) * rnd(i * 11 + 4) + 3 * Math.sin(g.t * 2 + i), py = ly + 10 + (by + bh - 40 - ly) * rnd(i * 13 + 7) + 3 * Math.cos(g.t * 1.6 + i); g.circle(px, py, 3, c.a2); }
    g.text(`${nm}（${AGX[p.x - 1][3]}）`, bx + bw / 2, by - 14, { al: 'center', size: 13, b: 1 });
    const tx = 132;
    g.text(`${nm} ＋ 2${ln}`, tx, 20, { size: 12, b: 1 });
    g.text(`⇄ ${cx} ＋ ${nm.slice(2)}⁻`, tx, 38, { size: 12, b: 1 });
    g.text(`Ksp = ${sci(ksp)}`, tx, 62, { size: 12 });
    g.text(`β = ${sci(beta)}`, tx, 80, { size: 12 });
    g.text(`K = Ksp×β = ${sci(K)}`, tx, 100, { size: 12, b: 1, col: c.fc });
    g.text(`溶ける量 s = ${sci(s)} mol/L`, tx, 122, { size: 12 });
    /* 対数のものさし */
    const ax = tx, aw = W - tx - 12, X = v => ax + aw * (v + 7) / 7, ay = 150;
    g.line(ax, ay, ax + aw, ay, c.mut, 1.5);
    [-6, -4, -2, 0].forEach(v => { g.line(X(v), ay - 3, X(v), ay + 3, c.mut, 1); g.text('10' + SUP(v), X(v), ay + 16, { al: 'center', size: 11, col: c.mut }); });
    g.line(X(Math.log10(.02)), ay - 10, X(Math.log10(.02)), ay + 4, c.ok, 2); g.text('0.02', X(Math.log10(.02)), ay - 13, { al: 'center', size: 11, col: c.ok });
    g.circle(X(cl(Math.log10(s), -7, 0)), ay, 5, c.acc);
    const ok = f >= .999;
    g.text(ok ? 'すべて溶ける' : f > .05 ? `${Math.round(f * 100)} ％だけ溶ける` : 'ほとんど溶けない', tx, 196, { size: 14, b: 1, col: ok ? c.ok : c.ng });
    wrap(g, p.l === 2 ? '軟らかい S で結合するので β が非常に大きい' : p.x === 3 ? 'AgI の Ksp が小さすぎて NH₃ では勝てない' : 'Ksp が大きいほど溶けやすい', tx, 218, W - tx - 6, 17, { size: 12 });
  }
};
const SIM_REFINE = {
  h: 276, cap: '銅の電解精錬。粗銅を陽極、純銅を陰極にして、硫酸酸性の «CuSO4» 水溶液中で 0.3 V 程度の低い電圧で電気分解します。陽極では Cu と、Cu よりイオンになりやすい Zn・Fe・Ni が溶け、Ag・Au は溶けずに陽極泥として沈みます。陰極では最も還元されやすい «Cu^2+» だけが析出します。',
  draw(g) {
    const { W, c } = g, pr = (g.t % 12) / 12, tx0 = 10, tx1 = W - 100, ty0 = 54, ty1 = 214;
    const ly = beaker(g, tx0, ty0, tx1 - tx0, ty1 - ty0, c.dark ? '#2f6aa0' : '#9cc8ee', .85, .45);
    const ax = 24, aw = 22, cxl = tx1 - 44, cw = 10 + 8 * pr;
    /* 電極 */
    g.rect(ax, 40, aw, 150, '#9b5a30', c.ink);
    for (let i = 0; i < 10; i++) g.circle(ax + 4 + 14 * rnd(i * 3), 52 + 130 * rnd(i * 7 + 1), 2, i % 3 ? '#d7b13a' : '#c8ccd2');
    g.rect(cxl, 40, cw, 150, '#d9824a', c.ink);
    g.text('粗銅', ax + aw / 2, ty1 + 14, { al: 'center', size: 11, b: 1 }); g.text('純銅', cxl + cw / 2, ty1 + 14, { al: 'center', size: 11, b: 1 });
    g.text('陽極', ax + aw / 2 + 4, 34, { al: 'left', size: 11, col: c.ng, b: 1 }); g.text('陰極', cxl - 4, 34, { al: 'right', size: 11, col: c.a2, b: 1 });
    /* 導線と電源 */
    const bx = (ax + cxl) / 2, wy = 18;
    const P = [[ax + aw / 2, 40], [ax + aw / 2, wy], [bx - 8, wy]], Q = [[bx + 8, wy], [cxl + cw / 2, wy], [cxl + cw / 2, 40]];
    g.poly(P, c.ink, 1.5); g.poly(Q, c.ink, 1.5);
    g.line(bx - 8, wy - 10, bx - 8, wy + 10, c.ink, 2); g.line(bx + 8, wy - 5, bx + 8, wy + 5, c.ink, 4);
    for (let j = 0; j < 3; j++) { const q = (g.t * .4 + j / 3) % 1; const pt = q < .5 ? along(P, q * 2) : along(Q, q * 2 - 1); g.circle(pt[0], pt[1], 3, c.acc); }
    /* Cu²⁺ の移動 */
    for (let i = 0; i < 8; i++) { const q = (g.t * .22 + i / 8) % 1, y = ly + 14 + (ty1 - ly - 40) * rnd(i * 13 + 2) + 6 * Math.sin(g.t * 2 + i); g.circle(lerp(ax + aw + 4, cxl - 4, q), y, 4.5, '#2a6fd6', c.ink, .8); }
    /* 溶液に残る不純物イオン */
    const ni = 2 + Math.floor(8 * pr);
    for (let i = 0; i < ni; i++) g.circle(ax + aw + 20 + (cxl - ax - aw - 40) * rnd(i * 5 + 9) + 4 * Math.sin(g.t + i), ly + 16 + (ty1 - ly - 50) * rnd(i * 17 + 3) + 4 * Math.cos(g.t * 1.3 + i), 4, '#6f9a5a', c.ink, .8);
    /* 陽極泥 */
    for (let k = 0; k < 5; k++) { const q = (g.t * .3 + k / 5) % 1; g.circle(ax + aw + 4 + 10 * rnd(k), lerp(120 + 50 * rnd(k + 9), ty1 - 6, ease(q)), 2.4, k % 2 ? '#d7b13a' : '#c8ccd2'); }
    const np = 6 + Math.floor(22 * pr); for (let j = 0; j < np; j++) g.circle(ax - 4 + 44 * rnd(j * 7 + 2), ty1 - 4 - 6 * rnd(j * 3 + 5), 2.4, j % 2 ? '#d7b13a' : '#c8ccd2');
    /* 目盛り */
    const hl = c.a4;
    ladder(g, { x: W - 16, y: 50, h: 160, top: 1.6, bot: -.9, title: 'E°/V', items: [
      { v: 1.5, l: 'Au +1.50', side: 'L', col: hl }, { v: .8, l: 'Ag +0.80', side: 'L', col: hl },
      { v: .34, l: 'Cu +0.34', side: 'L', col: c.acc, b: 1 }, { v: -.26, l: 'Ni −0.26', side: 'L', col: '#6f9a5a' },
      { v: -.44, l: 'Fe −0.44', side: 'L', col: '#6f9a5a' }, { v: -.76, l: 'Zn −0.76', side: 'L', col: '#6f9a5a' }] });
    const L = [['#2a6fd6', 'Cu²⁺ → 陰極で Cu として析出'], ['#6f9a5a', 'Zn²⁺・Fe²⁺・Ni²⁺ → 溶液に残る'], ['#d7b13a', 'Ag・Au → 溶けずに陽極泥']];
    L.forEach(([cc, s], i) => { g.circle(16, 238 + i * 16, 4.5, cc, c.ink, .8); g.text(s, 26, 242 + i * 16, { size: 11 }); });
  }
};
ADD('muki-f5', {
  t: '銅と銀：色・酸との反応・錯イオン・電解精錬は、なぜそうなるのか',
  sims: [SIM_AGX, SIM_REFINE],
  b: `
<h4>単体：d 軌道が満杯で s 電子が1個</h4>
<p>Cu・Ag・Au は 11 族で、電子配置は (n−1)d<sup>10</sup>ns<sup>1</sup>。1 原子あたり 1 個の s 電子が自由電子になり、満杯の d 軌道は電子の散乱に加わりにくいので、<b>電気・熱伝導性は Ag ＞ Cu ＞ Au ＞ Al</b>。展性・延性が最大なのは Au です。いずれも<b>面心立方格子</b>で、単位格子の原子は $\\frac18\\times8+\\frac12\\times6=4$ 個（体心立方なら 2 個）。</p>
<div class="uni"><b>金属の色</b>：満杯の d バンドから空いた s バンドへ電子が上がる吸収の端が、Cu では約 2.1 eV（590 nm）にあり、青〜緑を吸収して<b>赤みのある光</b>を反射します。Au は相対論効果で 6s が下がり約 2.4 eV、青を吸収して黄色。Ag は約 4 eV で紫外線なので、可視光を全部反射して銀白色です。</div>
<h4>合金とさび</h4>
<ul><li><b>黄銅</b>（真ちゅう）Cu–Zn：5円硬貨。<b>青銅</b> Cu–Sn：10円硬貨・銅像・鐘。<b>白銅</b> Cu–Ni：50円・100円硬貨（銀白色で耐食性がよい）。大きさの違う原子が混ざると原子の面がすべりにくくなり、銅より硬くなります。</li>
<li><b>緑青</b>：湿った空気中で «O2»・«H2O»・«CO2» と反応してできる «CuCO3·Cu(OH)2» などの塩基性塩。</li>
<li><b>銀の黒ずみ</b>：Ag は常温の «O2» とはほとんど反応しません（«Ag2O» の $\\Delta G^\\circ_f$ は約 −11 kJ/mol と小さく、反応も遅い）。ところが軟らかい «Ag^+» と軟らかい «S^2-» は極めて強く結びつき（«Ag2S» の $K_{\\rm sp}\\approx10^{-50}$）、温泉地などの微量の «H2S» で黒い «Ag2S» ができます。</li></ul>
<h4>銅の酸化物・水酸化物・硫酸塩</h4>
<p>空気中で加熱すると 1000℃未満では黒色の «CuO»。それ以上では «4CuO → 2Cu2O + O2» が進んで<b>赤色の «Cu2O»</b>。気体が生じる反応は $\\Delta S>0$ なので、$\\Delta G=\\Delta H-T\\Delta S$ は高温ほど負になります。</p>
<div class="eq">«Cu^2+» + 2«OH^-» → «Cu(OH)2»↓（青白色）<br>«Cu(OH)2» → «CuO»（黒）+ «H2O»（加熱で脱水）<br>«Cu(OH)2» + 4«NH3» → «[Cu(NH3)4]^2+»（深青色）+ 2«OH^-»</div>
<p>«Cu(OH)2» は両性ではないので過剰の NaOH には溶けませんが、«NH3» とは錯イオンをつくって溶けます（この液がシュバイツァー試薬）。フェーリング液の «Cu^2+» はアルデヒドに還元されて Cu(+1) の<b>赤色 «Cu2O»</b> になります。</p>
<div class="key">硫酸銅(II) 水溶液の青は «[Cu(H2O)4]^2+» の色です。«Cu^2+»（d<sup>9</sup>）は配位子の場で分かれた d 軌道の間で赤〜橙の光を吸収し、補色の青が見えます。無水物では水の配位子がなくなり、分裂が小さくなって吸収が近赤外へずれるので<b>白色</b>。水を加えると «CuSO4·5H2O» に戻って青くなるので、水の検出に使えます。<br>
«CuSO4·5H2O» 25.0 g は 25.0/250 ＝ 0.100 mol、無水物は 160 × 0.100 ＝ 16.0 g。</div>
<h4>酸との反応：«H^+» では溶けない</h4>
<p>«Cu^2+»/Cu の $E^\\circ$ は +0.34 V で «H^+»/«H2»（0 V）より高いので、塩酸や希硫酸では溶けず «H2» も出ません。酸化剤は硝酸イオンです。</p>
<div class="eq">3Cu + 8«HNO3» → 3«Cu(NO3)2» + 2NO + 4«H2O»（希）<br>Cu + 4«HNO3» → «Cu(NO3)2» + 2«NO2» + 2«H2O»（濃）</div>
<p>Cu は 2 個、N（+5 → +2）は 3 個の電子をやりとりするので Cu：NO ＝ 3：2。Cu 0.30 mol から NO 0.20 mol。濃度で気体が変わるのは «3NO2 + H2O ⇄ 2HNO3 + NO» の平衡のためで、水の多い希硝酸では右へ進んで無色の NO、濃硝酸では左へ進んで<b>赤褐色の «NO2»</b> になります。</p>
<h4>電気分解と電解精錬</h4>
<p>白金電極で «CuSO4» 水溶液を電気分解すると、陰極で «Cu^2+ + 2e^- → Cu»。陽極では S がすでに +6 の «SO4^2-» は酸化されにくく、水が酸化されて «O2» が出ます（«2H2O → O2 + 4H^+ + 4e^-»）。陽極を粗銅にすると、«O2» を出すより Cu が溶けるほうが楽（+0.34 V ＜ +1.23 V）なので、Cu が溶け出します。これが電解精錬です。</p>
<sim1>
<h4>銀イオンの反応とハロゲン化銀</h4>
<p>«Ag^+» に NaOH を加えると、AgOH はすぐ脱水して<b>褐色の «Ag2O»</b> になります（«2Ag^+ + 2OH^- → Ag2O + H2O»）。アンモニア水を少しずつ加えると、まず «Ag2O» が沈殿し、過剰の «NH3» で無色の «[Ag(NH3)2]^+»（直線形）になって溶けます。«Ag^+» は d<sup>10</sup> で d–d 遷移がないので無色です。</p>
<p>AgF は水に溶け、AgCl（白）・AgBr（淡黄）・AgI（黄）は沈殿します。«F^-» は小さく硬い塩基で強く水和するのに対し、«Cl^-» → «I^-» と大きく軟らかくなるほど軟らかい «Ag^+» との結合が共有結合的になり、$K_{\\rm sp}$ が小さくなります。«I^-» ほど電子を渡しやすいので、«X^-» → «Ag^+» の電荷移動の吸収が可視光の青側にかかり、色が濃くなります。</p>
<sim0>
<div class="uni">溶けるかどうかは「沈殿」と「錯イオン」の綱引きで、$K=K_{\\rm sp}\\beta$ の大きさで決まります。AgCl ＋ «NH3» は $K\\approx3\\times10^{-3}$ で溶け、AgI ＋ «NH3» は $K\\approx1\\times10^{-9}$ で溶けません。«S2O3^2-» は軟らかい S で配位するので $\\beta\\approx3\\times10^{13}$ と桁違いで、AgI まで «[Ag(S2O3)2]^3-» として溶かします（写真の定着）。</div>
<p><b>感光性</b>：銀の化合物は光のエネルギーで «Ag^+» が電子を受け取り、黒い Ag が析出します（«2AgNO3 → 2Ag + 2NO2 + O2»）。だから硝酸銀は褐色びんで保存します。</p>
<h4>試験での使い方</h4>
<ul><li>Cu は «H^+» で溶けない。希硝酸 → NO（3：2）、濃硝酸 → «NO2»、熱濃硫酸 → «SO2»。</li>
<li>«Cu(OH)2» 青白 → 加熱 «CuO» 黒、«NH3» 過剰で深青。«Cu2O» は赤（高温・フェーリング）。</li>
<li>«Ag^+» ＋ «OH^-» は «Ag2O»（褐）。AgCl は «NH3» でも «S2O3^2-» でも溶け、AgI は «S2O3^2-» だけ。</li>
<li>電解精錬：Cu より電位が高い Ag・Au は陽極泥、低い Zn・Fe・Ni は溶液に残る。</li></ul>`
});

/* ======================================================================
   muki-f6 クロム・マンガンと錯イオン
   ====================================================================== */
const OCT = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const TET = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(x => x / Math.sqrt(3)));
const LG = { N: '#3f7fd0', C: '#5a5a5a', O: '#d04545', Cl: '#2f9a45' };
/* [式, 形, 名前, 酸化数, 理由, 配位子の向き, 配位原子, 中心, 色] */
const CX = [
  ['[Ag(NH₃)₂]⁺', '直線形', 'ジアンミン銀(I)イオン', 'x + 2×0 = +1 → +1', 'Ag⁺（d¹⁰）・配位数 2 → 一直線', [[1, 0, 0], [-1, 0, 0]], 'N', 'Ag', '#a9b4bd'],
  ['[Zn(NH₃)₄]²⁺', '正四面体形', 'テトラアンミン亜鉛(II)イオン', 'x + 4×0 = +2 → +2', 'Zn²⁺（d¹⁰）・配位数 4 → 正四面体', TET, 'N', 'Zn', '#8b97a3'],
  ['[Cu(NH₃)₄]²⁺', '正方形', 'テトラアンミン銅(II)イオン', 'x + 4×0 = +2 → +2', 'Cu²⁺（d⁹）・配位数 4 → 正方形', [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]], 'N', 'Cu', '#c8743a'],
  ['[Fe(CN)₆]³⁻', '正八面体形', 'ヘキサシアニド鉄(III)酸イオン', 'x + 6×(−1) = −3 → +3', '配位数 6 → 正八面体。陰イオンなので「〜酸」', OCT, 'C', 'Fe', '#9a5b34'],
  ['[Al(OH)₄]⁻', '正四面体形', 'テトラヒドロキシドアルミン酸イオン', 'x + 4×(−1) = −1 → +3', '配位数 4 → 正四面体。陰イオンなので「〜酸」', TET, 'O', 'Al', '#8c96a0'],
  ['[CoCl₂(NH₃)₄]⁺', '正八面体形・シス', 'テトラアンミンジクロリドコバルト(III)イオン', 'x + 2×(−1) + 4×0 = +1 → +3', '2 個の Cl⁻ が隣どうし（90°）＝シス形', OCT, ['Cl', 'N', 'Cl', 'N', 'N', 'N'], 'Co', '#4a5fa8'],
  ['[CoCl₂(NH₃)₄]⁺', '正八面体形・トランス', 'テトラアンミンジクロリドコバルト(III)イオン', 'x + 2×(−1) + 4×0 = +1 → +3', '2 個の Cl⁻ が向かい合う（180°）＝トランス形', OCT, ['N', 'N', 'Cl', 'Cl', 'N', 'N'], 'Co', '#4a5fa8']];
const SIM_CX = {
  h: 262, cap: '錯イオンを回して形を見ます。1 «[Ag(NH3)2]^+»、2 «[Zn(NH3)4]^2+»、3 «[Cu(NH3)4]^2+»、4 «[Fe(CN)6]^3-»、5 «[Al(OH)4]^-»、6・7 «[CoCl2(NH3)4]^+» のシス形・トランス形。名前と、中心金属の酸化数の出し方も表示します。',
  params: [{ k: 's', l: '錯イオン', min: 1, max: 7, step: 1, v: 6 }],
  draw(g) {
    const { W, c, p } = g, [nm, shp, name, ox, why, V, at, M, mc] = CX[p.s - 1], a = g.t * .6 + .5, b = .45, cx = W / 2, cy = 112, R = 62;
    const P = ([x, y, z]) => { const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a), y2 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b); return [cx + x1 * R, cy - y2 * R, z2]; };
    g.text(nm, 10, 20, { size: 15, b: 1 }); g.text(shp, W - 10, 20, { size: 13, b: 1, al: 'right', col: c.fc });
    const L = V.map((v, i) => [...P(v), Array.isArray(at) ? at[i] : at]);
    if (V.length === 6) { const E = [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [3, 4], [3, 5]]; E.forEach(([i, j]) => g.line(L[i][0], L[i][1], L[j][0], L[j][1], c.line, 1, [2, 3])); }
    if (V.length === 4 && p.s !== 3) for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) g.line(L[i][0], L[i][1], L[j][0], L[j][1], c.line, 1, [2, 3]);
    if (p.s === 3) g.poly([L[0], L[2], L[1], L[3], L[0]].map(q => [q[0], q[1]]), c.line, 1, null, [2, 3]);
    const lig = q => { const r = 14 * (1 + .18 * q[2]), col = LG[q[3]]; g.line(cx, cy, q[0], q[1], c.ink, 3); g.circle(q[0], q[1], r, col, c.ink, 1); g.text(q[3], q[0], q[1] + 4, { size: 11, b: 1, al: 'center', col: '#fff' }); };
    L.filter(q => q[2] < 0).sort((u, v) => u[2] - v[2]).forEach(lig);
    g.circle(cx, cy, 18, mc, c.ink, 1.5); g.text(M, cx, cy + 5, { size: 13, b: 1, al: 'center', col: '#fff' });
    L.filter(q => q[2] >= 0).sort((u, v) => u[2] - v[2]).forEach(lig);
    if (p.s >= 6) { const cls = L.filter(q => q[3] === 'Cl'); g.text(p.s === 6 ? '∠Cl–Co–Cl = 90°' : '∠Cl–Co–Cl = 180°', 10, 46, { size: 12, b: 1, col: LG.Cl }); if (cls.length === 2) g.line(cls[0][0], cls[0][1], cls[1][0], cls[1][1], LG.Cl, 1.5, [5, 4]); }
    g.text(name, 10, 204, { size: 12, b: 1, col: c.acc });
    g.text('酸化数：' + ox, 10, 224, { size: 12 });
    g.text(why, 10, 244, { size: 12 });
  }
};
const SIM_CRMN = {
  h: 262, cap: '1: クロム酸イオンと二クロム酸イオンの平衡（Cr 合計 0.1 mol/L、$K=[{\\rm Cr_2O_7^{2-}}]/([{\\rm CrO_4^{2-}}]^2[{\\rm H^+}]^2)\\approx4\\times10^{14}$、«HCrO4^-» は省略）。2: «MnO4^-» に還元剤を加えたときの行き先（pH の境目は目安）。',
  params: [{ k: 'm', l: '表示', min: 1, max: 2, step: 1, v: 1 }, { k: 'ph', l: 'pH', min: 0, max: 14, step: .5, v: 4 }],
  draw(g) {
    const { W, c, p } = g, h = Math.pow(10, -p.ph);
    if (p.m === 1) {
      const K = 4e14, C = .1, fr = pH => { const hh = Math.pow(10, -pH), q = K * hh * hh, cc = (-1 + Math.sqrt(1 + 8 * q * C)) / (4 * q); return 1 - cc / C; };
      const f = fr(p.ph);
      const Ax = g.axes({ x: 30, y: 50, w: W - 160, h: 130, xmax: 14, ymax: 1 });
      g.text('Cr₂O₇²⁻ の割合', 24, 40, { size: 11, col: c.mut }); g.text('1', 22, 54, { al: 'right', size: 11, col: c.mut }); g.text('0', 22, 184, { al: 'right', size: 11, col: c.mut });
      [0, 7, 14].forEach(v => g.text(String(v), Ax.X(v), 196, { al: 'center', size: 11, col: c.mut })); g.text('pH', Ax.X(10.5), 196, { al: 'center', size: 11, col: c.mut });
      const pts = []; for (let i = 0; i <= 70; i++) { const x = i / 5; pts.push([Ax.X(x), Ax.Y(fr(x))]); } g.poly(pts, c.fc, 2.5);
      g.circle(Ax.X(p.ph), Ax.Y(f), 6, c.acc, c.ink, 1);
      const bx = W - 112, by = 60, col = mix('#f5d000', '#ee6400', f);
      const ly = beaker(g, bx, by, 96, 120, col, .8, .85);
      const nd = Math.round(10 * f), ns = Math.round(20 * (1 - f));
      for (let i = 0; i < ns; i++) g.circle(bx + 10 + 76 * rnd(i * 3 + 1) + 3 * Math.sin(g.t * 2 + i), ly + 10 + (by + 110 - ly - 14) * rnd(i * 7 + 2) + 3 * Math.cos(g.t * 1.7 + i), 4, '#f5d000', c.ink, .8);
      for (let i = 0; i < nd; i++) { const x = bx + 14 + 66 * rnd(i * 5 + 31) + 3 * Math.sin(g.t * 1.4 + i), y = ly + 12 + (by + 104 - ly - 18) * rnd(i * 9 + 17) + 3 * Math.cos(g.t * 1.9 + i); g.circle(x - 4, y, 4, '#ee6400', c.ink, .8); g.circle(x + 4, y, 4, '#ee6400', c.ink, .8); }
      g.text('2CrO₄²⁻ + 2H⁺ ⇄ Cr₂O₇²⁻ + H₂O', 10, 18, { size: 13, b: 1 });
      g.text(f > .5 ? '橙赤色' : '黄色', bx + 48, by + 140, { al: 'center', size: 11, b: 1, col: c.acc });
      g.text(`Cr₂O₇²⁻ ${Math.round(f * 100)} ％　Cr はどちらも +6（酸化還元ではない）`, 10, 222, { size: 12 });
      g.text('H⁺ を加える → 右へ、OH⁻ を加える → 左へ', 10, 244, { size: 12, col: c.fc });
    } else {
      const acid = p.ph <= 2, per = 7, ph = (g.t % per) / per, s = ease((ph - .15) / .45);
      const bx = 20, by = 54, bw = 120, bh = 140;
      const col = acid ? mix('#8b1a7a', '#f6e6ee', s) : mix('#8b1a7a', '#a89a8a', s);
      const ly = beaker(g, bx, by, bw, bh, col, .8, .85);
      if (ph < .15) g.circle(bx + bw / 2, lerp(30, ly, ph / .15), 4, '#cfe0ef', c.ink, 1);
      if (!acid) for (let i = 0; i < 40; i++) { const q = ease((ph - .25 - .25 * rnd(i)) / .35); if (q <= 0) continue; const px = bx + 8 + (bw - 16) * rnd(i * 3 + 1); g.circle(px, lerp(ly + 12 + 60 * rnd(i * 7), by + bh - 6 - 14 * rnd(i * 5) * (1 - Math.abs(px - bx - bw / 2) / bw), q), 2.8, '#3b2a1e'); }
      const tx = 152, mw = W - tx - 6;
      g.text(acid ? '強い酸性' : '中性〜塩基性', tx, 24, { size: 14, b: 1, col: c.fc });
      g.text('MnO₄⁻（Mn +7）', tx, 50, { size: 12, b: 1 });
      g.text(acid ? '→ Mn²⁺（Mn +2）' : '→ MnO₂（Mn +4）', tx, 70, { size: 13, b: 1, col: c.acc });
      g.text(acid ? '受け取る e⁻：5 個' : '受け取る e⁻：3 個', tx, 92, { size: 12 });
      wrap(g, acid ? '赤紫色 → ほぼ無色。O を H₂O として外すのに H⁺ が 8 個要る' : '赤紫色が消え、黒褐色の MnO₂ が沈殿。H⁺ が足りず +4 で止まる', tx, 116, mw, 17, { size: 12 });
      g.text(acid ? 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O' : 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻', 10, 222, { size: 12, b: 1 });
      g.text(`E = 1.51 − 0.095×pH = ${(1.51 - .0946 * p.ph).toFixed(2)} V（Mn²⁺ への式）`, 10, 244, { size: 12, col: c.mut });
    }
  }
};
ADD('muki-f6', {
  t: 'クロム・マンガン・錯イオン：形・名前・色・酸化剤の働きは、なぜそうなるのか',
  sims: [SIM_CX, SIM_CRMN],
  b: `
<h4>遷移元素の共通点</h4>
<p>遷移元素は内側の d 軌道に電子が入っていく元素で、<b>最外殻電子は 1〜2 個とほぼ一定</b>です。だから族が変わっても価電子の数は大きく変わらず、周期表の横どうしも性質が似ます（「族ごとに価電子が大きく変わる」は典型元素の特徴）。4s と 3d のエネルギーが近いので複数の酸化数をとり、d 電子の遷移で有色のイオンが多く、酸化数を変えながら電子をやりとりできるので触媒になるもの（«MnO2»、«V2O5»、Fe）が多くなります。</p>
<ul><li><b>«TiO2»（光触媒）</b>：バンドギャップ約 3.2 eV で紫外線だけを吸収し、生じた電子と正孔が水や «O2» から活性な種をつくって有機物を分解します。可視光は吸収せず屈折率が大きいので、白色顔料にもなります。</li>
<li><b>ニクロム（Ni–Cr）</b>：不規則に混ざった原子が電子を散乱して電気抵抗が大きく、Cr の酸化被膜で高温でも酸化されにくいので電熱線に使います。</li></ul>
<h4>錯イオン：配位結合と名前の規則</h4>
<p>配位子（«NH3»、«H2O»、«CN^-» など）が<b>非共有電子対を一方的に</b>金属イオンの空いた軌道に提供してできる結合が<b>配位結合</b>です。できてしまえば普通の共有結合と区別できません。</p>
<div class="key"><b>名前</b>：「配位子の数（ジ 2・テトラ 4・ペンタ 5・ヘキサ 6）＋配位子名＋金属名（酸化数）＋イオン」。<br>
配位子名：«NH3» アンミン、«H2O» アクア、«OH^-» ヒドロキシド、«Cl^-» クロリド、«CN^-» シアニド、«S2O3^2-» チオスルファト。陰イオンの配位子は語尾が「〜ド」（旧名シアノ・ヒドロキソ）。<br>
<b>錯イオン全体が陰イオンなら「〜酸イオン」</b>（鉄酸・アルミン酸・亜鉛酸）、陽イオンなら「酸」はつけません。<br>
<b>酸化数</b>：錯イオンの電荷＝金属の酸化数＋配位子の電荷の合計。«[Fe(CN)6]^4-» は $x-6=-4$ で +2 → ヘキサシアニド鉄(II)酸イオン。«[CoCl(NH3)5]^2+» は $x-1=+2$ で +3。«[Ag(S2O3)2]» は $+1+2\\times(-2)=-3$ で «[Ag(S2O3)2]^3-»。</div>
<h4>形と幾何異性体</h4>
<sim0>
<ul><li><b>配位数 2 → 直線</b>（«[Ag(NH3)2]^+»）、<b>6 → 正八面体</b>（«[Fe(CN)6]^3-»）：電子対の反発が最小の向き。</li>
<li><b>配位数 4</b> は d 電子で分かれます。d<sup>10</sup> の «Zn^2+»（«Al^3+» も）は d 軌道による得がないので反発最小の<b>正四面体</b>。d<sup>9</sup> の «Cu^2+» は、上下の配位子を遠ざけると電子 2 個の入った軌道が下がって得をする（ヤーン・テラー効果）ので<b>正方形</b>になります。</li>
<li>正八面体の «[CoCl2(NH3)4]^+» では、2 個の «Cl^-» が隣り合う（シス）か向かい合う（トランス）かの <b>2 通り</b>。6 つの頂点はすべて同等なので、隣り合う並べ方はどれも回せば重なります。</li></ul>
<h4>色：配位子場で分かれた d 軌道</h4>
<div class="uni">正八面体の配位子場では d 軌道が e<sub>g</sub>（2つ）と t<sub>2g</sub>（3つ）に分かれ、その差 $\\Delta$ に当たる光 $\\lambda=hc/\\Delta$ を吸収して<b>補色</b>が見えます。$\\Delta$ は配位子で変わり（«Cl^-» ＜ «H2O» ＜ «NH3» ＜ «CN^-»）、正四面体では八面体の約 4/9 と小さくなります。<br>
<b>塩化コバルト紙</b>：乾いた状態では «Cl^-» が配位して $\\Delta$ が小さく、橙〜赤を吸収して<b>青</b>。水を吸うと «[Co(H2O)6]^2+» になって $\\Delta$ が大きくなり、吸収が緑（約 510 nm）へ移って<b>淡赤</b>。だから青 → 淡赤で水を検出します。</div>
<h4>クロム：+6 のまま色が変わる平衡</h4>
<div class="eq">2«CrO4^2-»（黄）+ 2«H^+» ⇄ «Cr2O7^2-»（橙赤）+ «H2O»</div>
<p>Cr はどちらも +6 で、<b>酸化還元ではありません</b>。«H^+» を加えると右へ、塩基を加えると左へ移ります（ルシャトリエの原理）。Cr(VI) は d<sup>0</sup> なので色は d–d 遷移ではなく、O → Cr の電荷移動によるものです。</p>
<sim1>
<p>硫酸酸性の «Cr2O7^2-» は強い酸化剤で、Cr 1 個あたり +6 → +3 の 3 個、«Cr2O7^2-» 1 mol で <b>6 mol</b> の電子を受け取り、<b>橙赤色 → 緑色（«Cr^3+»）</b>に変わります。</p>
<div class="eq">«Cr2O7^2-» + 14«H^+» + 6«e^-» → 2«Cr^3+» + 7«H2O»</div>
<h4>マンガン：«MnO4^-» は pH で行き先が変わる</h4>
<div class="eq">酸性：«MnO4^-» + 8«H^+» + 5«e^-» → «Mn^2+» + 4«H2O»<br>中性・塩基性：«MnO4^-» + 2«H2O» + 3«e^-» → «MnO2» + 4«OH^-»</div>
<div class="key">«Mn^2+» まで還元するには、Mn から外れる 4 個の O を水にするため «H^+» が 8 個要ります。そのため電位はネルンストの式で $E=1.51-0.095\\,{\\rm pH}$（V）と、pH が上がると急に下がります。また «MnO2» を «Mn^2+» にする電位も $1.23-0.118\\,{\\rm pH}$ と下がり、さらに中性では «Mn^2+» が残りの «MnO4^-» と反応して «MnO2» に戻ります。だから<b>強い酸性でだけ «Mn^2+»</b>、中性・塩基性では黒褐色の «MnO2» が沈殿します。</div>
<p><b>色</b>：«MnO4^-» は Mn(VII)（d<sup>0</sup>）で、O → Mn の電荷移動が緑（約 525 nm）を強く吸収して<b>赤紫色</b>。«Mn^2+»（d<sup>5</sup>）は d–d 遷移がどれも電子スピンの向きを変える必要があり（スピン禁制）ごく弱いので、<b>ほぼ無色（淡桃色）</b>です。だから滴定では «MnO4^-» が残った瞬間に赤紫色が消えなくなり、<b>指示薬が要りません</b>。</p>
<p><b>塩酸を使わない理由</b>：«Cl2»/«Cl^-» の $E^\\circ$ は +1.36 V で «MnO4^-»（+1.51 V）より低いので、«Cl^-» が酸化されて «Cl2» が出てしまい、量関係が狂います。硝酸もそれ自体が酸化剤なので、<b>希硫酸</b>を使います。</p>
<p><b>«MnO2» の二つの顔</b>：濃塩酸と加熱すると «MnO2 + 4HCl → MnCl2 + Cl2 + 2H2O» で、Mn が +4 → +2 に還元される<b>酸化剤</b>。«H2O2» の分解（«2H2O2 → 2H2O + O2»）では変化せずに残る<b>触媒</b>です。</p>
<h4>試験での使い方</h4>
<ul><li>名前：数詞＋配位子＋金属（酸化数）＋イオン。陰イオンなら「〜酸イオン」。酸化数は電荷の合計から逆算。</li>
<li>形：2 直線、4 正四面体（Zn・Al）・正方形（Cu）、6 正八面体。«[CoCl2(NH3)4]^+» の異性体は 2 つ。</li>
<li>«CrO4^2-»/«Cr2O7^2-» は pH の平衡（酸化数不変）。«Cr2O7^2-» は 6«e^-» で緑の «Cr^3+»。</li>
<li>«MnO4^-»：酸性 5«e^-» で «Mn^2+»、中性・塩基性 3«e^-» で «MnO2»。酸性化は希硫酸。</li></ul>`
});
})();
