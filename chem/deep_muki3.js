/* 無機：分野別のくわしい解説（3）　muki-f0 アルカリ金属／f1 2族元素／f2 アルミニウムと亜鉛／f3 スズと鉛
   本文の «…» は化学式として変換：数字→下付き、^2+ ^- →上付き（例 «[Zn(OH)4]^2-»） */
(() => {
const fx = s => s.replace(/\^(\d*)([+-])/g, (m, d, sg) => '<sup>' + d + (sg === '-' ? '−' : '+') + '</sup>').replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>');
const X = s => String(s || '').replace(/«([^»]+)»/g, (m, x) => fx(x));
const A = (k, o) => { o.t = X(o.t); o.b = X(o.b); (o.sims || []).forEach(s => { if (s.cap) s.cap = X(s.cap); }); PDEEP.add(k, o); };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const ease = x => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, s) => a + (b - a) * s;
function AL(g, a, f) { g.ctx.save(); g.ctx.globalAlpha = cl(a); f(); g.ctx.restore(); }
const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
const SUP = s => String(s).replace(/[-0-9]/g, ch => ch === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+ch]);
function sci(x) {
  if (x >= 1) return x.toFixed(1); if (x >= .1) return x.toFixed(2); if (x >= .01) return x.toPrecision(2);
  const e = Math.floor(Math.log10(x) + 1e-9), m = x / Math.pow(10, e);
  return (Math.abs(m - 1) < .05 ? '' : m.toFixed(1) + '×') + '10' + SUP(e);
}
/* 光の色（波長 nm → RGB） */
function rgbA(l) {
  let r = 0, g = 0, b = 0;
  if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
  else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else r = 1;
  const f = cl(l < 420 ? .3 + .7 * (l - 380) / 40 : l > 700 ? .3 + .7 * (780 - l) / 80 : 1);
  return [r * f, g * f, b * f].map(v => cl(v));
}
const wl = l => `rgb(${rgbA(l).map(x => Math.round(255 * Math.pow(x, .8))).join(',')})`;
/* 試験管 */
function tubePath(k, x, y, w, h) { k.beginPath(); k.moveTo(x, y); k.lineTo(x, y + h - w / 2); k.arc(x + w / 2, y + h - w / 2, w / 2, Math.PI, 0, true); k.lineTo(x + w, y); }
function tube(g, x, y, w, h, o = {}) {
  const k = g.ctx; k.save(); tubePath(k, x, y, w, h); k.closePath(); k.clip();
  const lv = y + h * (1 - (o.lvl == null ? .7 : o.lvl));
  if (o.liq) { k.fillStyle = o.liq; k.fillRect(x, lv, w, h); }
  if (o.cloud) { k.fillStyle = o.cloud; k.fillRect(x, lv, w, h); }
  if (o.ppt && o.pa > 0) { k.fillStyle = o.ppt; const ph = h * .26 * o.pa; k.fillRect(x, y + h - ph, w, ph); }
  k.restore(); k.save(); tubePath(k, x, y, w, h); k.strokeStyle = g.c.ink; k.lineWidth = 1.5; k.stroke(); k.restore();
  return lv;
}
/* 縦の目盛り（E°）。ラベルは重ならないようにずらす */
function ladder(g, o) {
  const Y = v => o.y + (v - o.top) / (o.bot - o.top) * o.h;
  g.line(o.x, o.y, o.x, o.y + o.h, g.c.mut, 2);
  if (o.title) g.text(o.title, o.x, o.y - 8, { al: 'center', size: 11, col: g.c.mut });
  const its = o.items.map(i => Object.assign({}, i, { yy: Y(i.v) })).sort((a, b) => a.yy - b.yy);
  its.forEach((i, k) => { i.ly = k ? Math.max(i.yy, its[k - 1].ly + 13) : i.yy; });
  const lim = o.y + o.h + 6; for (let k = its.length - 1; k >= 0; k--) { const mx = k === its.length - 1 ? lim : its[k + 1].ly - 13; if (its[k].ly > mx) its[k].ly = mx; }
  its.forEach(i => { g.line(o.x - 5, i.yy, o.x + 5, i.yy, i.col || g.c.ink, i.b ? 3 : 1.5); g.line(o.x + 6, i.yy, o.x + 12, i.ly, g.c.line, 1); g.text(i.l, o.x + 14, i.ly + 4, { size: 11, col: i.col || g.c.ink, b: i.b }); });
  return Y;
}
function bub(g, x, y, i, ph, rise) { g.circle(x + 4 * Math.sin(g.t * 5 + i), y - rise * ph, 1.6 + 1.6 * rnd(i * 3), null, g.c.mut, 1.2); }

/* ================= 共通シミュ：炎色反応 ================= */
const FL = [
  ['Li', '赤', '#e3242b', [[670.8, 1], [610.4, .25]]],
  ['Na', '黄', '#ffc21a', [[589.0, 1], [589.6, 1]]],
  ['K', '赤紫', '#b77ce6', [[766.5, 1], [769.9, .8], [404.4, .6]]],
  ['Na＋K', '黄（K の色が隠れる）', '#ffc21a', [[589.0, 1], [589.6, 1], [766.5, .4], [769.9, .3], [404.4, .25]]],
  ['Ca', '橙赤', '#ff5a1f', [[622, 1], [554, .45], [422.7, .3]]],
  ['Sr', '紅（深赤）', '#e0102f', [[606, .5], [640, .7], [662, 1], [682, .6], [460.7, .4]]],
  ['Ba', '黄緑', '#a6d63a', [[513, .8], [524, .8], [553.5, 1]]],
  ['Cu', '青緑', '#22c4a6', [[427, .5], [435, .5], [444, .5], [510, .6], [522, .8], [538, .6]]]
];
const passG = l => l < 495 || l > 690;
function flameSim(v) {
  return {
    h: 236, cap: '元素（1 Li・2 Na・3 K・4 Na＋K・5 Ca・6 Sr・7 Ba・8 Cu）を選ぶと炎の色と発光スペクトル（明るい線＝出てくる光の波長）が出ます。光子のエネルギーは $E=h\\nu=hc/\\lambda$ で、線の位置は元素ごとのエネルギー準位の差で決まります。コバルトガラス（青）を 1 にすると 495〜690 nm がさえぎられ、Na の黄は消え、K の紫と深赤だけが通ります。',
    params: [{ k: 'e', l: '元素', min: 1, max: 8, step: 1, v }, { k: 'gl', l: 'コバルトガラス', min: 0, max: 1, step: 1, v: 0 }],
    draw(g) {
      const { W, H, c } = g, [n, cn, col, lines] = FL[g.p.e - 1], glass = g.p.gl === 1;
      /* ガラス越しに見える色 */
      let bl = 0, rd = 0; lines.forEach(([l, a]) => { if (passG(l)) { if (l < 495) bl += a; else rd += a; } });
      const seen = !glass ? col : bl > 0 && rd > 0 ? '#9a5cff' : bl > 0 ? '#5a6cff' : rd > 0 ? '#a01838' : null;
      const sa = !glass ? .9 : cl((bl + rd) * .7, 0, .9);
      /* バーナーと炎 */
      const fx0 = 48, base = H - 34, k = g.ctx;
      g.rect(fx0 - 13, base, 26, 30, c.line, c.ink);
      if (seen) AL(g, sa, () => {
        k.fillStyle = seen; k.beginPath(); k.moveTo(fx0 - 18, base);
        const tip = 40 + 8 * Math.sin(g.t * 7) + 4 * Math.sin(g.t * 13);
        k.quadraticCurveTo(fx0 - 22, base - 70, fx0 + 3 * Math.sin(g.t * 9), tip);
        k.quadraticCurveTo(fx0 + 22, base - 70, fx0 + 18, base); k.closePath(); k.fill();
      });
      AL(g, .7, () => { k.fillStyle = '#3d6cff'; k.beginPath(); k.moveTo(fx0 - 7, base); k.quadraticCurveTo(fx0, base - 40, fx0 + 7, base); k.fill(); });
      if (glass) { AL(g, .45, () => g.rect(6, 30, 84, base - 34, '#1e3cc8')); g.rect(6, 30, 84, base - 34, null, c.a2); g.text('コバルトガラス', 48, 24, { al: 'center', size: 11, col: c.a2, b: 1 }); }
      /* 右側：名前・スペクトル */
      const sx = 104, sw = W - sx - 10;
      g.text(`${n}：${cn}`, sx, 20, { b: 1, size: 14 });
      const main = lines.reduce((a, b) => b[1] > a[1] ? b : a);
      g.text(`主な線 ${main[0].toFixed(0)} nm → E = ${(1240 / main[0]).toFixed(2)} eV`, sx, 40, { size: 11, col: c.mut });
      const sy = 52, sh = 24, Lx = l => sx + sw * (l - 380) / 400;
      g.rect(sx, sy, sw, sh, '#0b0b12', c.line);
      lines.forEach(([l, a]) => { const blk = glass && !passG(l); AL(g, blk ? .15 : .35 + .65 * a, () => g.rect(Lx(l) - 1.3, sy + 1, 2.6, sh - 2, wl(l))); });
      if (glass) { AL(g, .5, () => g.rect(Lx(495), sy + 1, Lx(690) - Lx(495), sh - 2, '#1e3cc8')); g.text('ガラスが吸収', (Lx(495) + Lx(690)) / 2, sy + sh + 26, { al: 'center', size: 11, col: c.a2 }); }
      [400, 500, 600, 700].forEach(l => g.text(String(l), Lx(l), sy + sh + 12, { al: 'center', size: 11, col: c.mut }));
      g.text('nm', sx + sw, sy + sh + 12, { al: 'right', size: 11, col: c.mut });
      /* エネルギー準位と電子の動き */
      const ex = sx + 6, ew = 54, yu = 128, yl = 180, ph = (g.t % 2.4) / 2.4;
      g.line(ex, yu, ex + ew, yu, c.ink, 2); g.line(ex, yl, ex + ew, yl, c.ink, 2);
      g.text('励起状態', ex + ew + 6, yu + 4, { size: 11, col: c.mut }); g.text('基底状態', ex + ew + 6, yl + 4, { size: 11, col: c.mut });
      const ey = ph < .35 ? lerp(yl, yu, ease(ph / .35)) : ph < .55 ? yu : lerp(yu, yl, ease((ph - .55) / .2));
      g.circle(ex + ew / 2, ey - 5, 5, c.a2);
      if (ph < .35) g.text('炎の熱', ex - 2, yl + 18, { size: 11, col: c.acc, b: 1 });
      if (ph > .58 && ph < .95) { const L = main[0], pc = wl(Math.min(L, 760)), x0 = ex + ew / 2 + 10, len = (W - 14 - x0) * cl((ph - .58) / .3); k.save(); k.strokeStyle = glass && !passG(L) ? c.line : pc; k.lineWidth = 2.4; k.beginPath(); for (let i = 0; i <= 40; i++) { const xx = x0 + len * i / 40; k.lineTo(xx, (yu + yl) / 2 + 6 * Math.sin(i * .9 - g.t * 8)); } k.stroke(); k.restore(); }
      g.text('戻るときに ΔE = hc/λ の光', ex, H - 12, { size: 12, b: 1 });
    }
  };
}

/* ================= f0 アルカリ金属 ================= */
const AK = [['Li', 520, 181, -3.04, .53, .16, 519], ['Na', 496, 98, -2.71, .97, .5, 406], ['K', 419, 64, -2.93, .86, .85, 322], ['Rb', 403, 39, -2.98, 1.53, 1.1, 296], ['Cs', 376, 28, -3.03, 1.93, 1.35, 264]];
const SIM_ALK = {
  h: 276, cap: 'フェノールフタレイン入りの水にアルカリ金属を入れたようす（左）と、第一イオン化エネルギー・融点・M⁺ の水和の強さ（右。単位 kJ/mol）。下へ行くほど電子を出しやすく融点が低いので反応は激しくなります。Li は水和が強いので $E^\\circ$ は最も負ですが、固体のまま表面だけで反応するのでおだやかです。Rb・Cs は水より重く、沈んで爆発的に反応します。',
  params: [{ k: 'e', l: '元素', min: 1, max: 5, step: 1, v: 2 }],
  draw(g) {
    const { W, c } = g, i = g.p.e - 1, [n, ie, mp, E, rho, rate] = AK[i], t = g.t % 14, k = g.ctx;
    const bx = 10, by = 46, bw = Math.min(140, W * .41), bh = 148, ly = by + bh * .22;
    g.text(`${n} を水に入れる`, bx, 18, { b: 1, size: 13 });
    g.text(`密度 ${rho} g/cm³ → ${rho < 1 ? '浮く' : '沈む'}`, bx, 35, { size: 11, col: c.mut });
    AL(g, .4, () => g.rect(bx + 2, ly, bw - 4, by + bh - ly - 2, '#9fd3f0'));
    AL(g, cl(t * rate * .07, 0, .55), () => g.rect(bx + 2, ly, bw - 4, by + bh - ly - 2, '#ff2d8f'));
    g.poly([[bx - 4, by], [bx, by + 3], [bx, by + bh], [bx + bw, by + bh], [bx + bw, by + 3], [bx + bw + 4, by]], c.ink, 2);
    const sink = rho > 1, sp = .5 + rate * 2.2, amp = i === 0 ? .15 : .8;
    const mx = bx + bw / 2 + (bw / 2 - 18) * amp * Math.sin(t * sp) + (i === 0 ? 0 : 6 * Math.sin(t * sp * 2.3));
    const my = sink ? Math.min(by + bh - 9, ly + t * 120) : ly - 2;
    /* 気泡（H₂） */
    const nb = Math.round(3 + rate * 12);
    for (let j = 0; j < nb; j++) {
      const ph = (g.t * (0.6 + rate) * (.5 + rnd(j)) + rnd(j * 7)) % 1;
      if (sink) bub(g, mx + 14 * (rnd(j * 5) - .5), my, j, ph, my - ly); else bub(g, mx + 16 * (rnd(j * 5) - .5), my - 2, j, ph, 26);
    }
    if (i === 0) g.rect(mx - 8, my - 6, 16, 10, '#c6cad0', c.ink); else g.circle(mx, my, 6.5, '#dfe2e6', c.ink, 1.2);
    if (i === 2) AL(g, .8, () => { k.fillStyle = '#b77ce6'; k.beginPath(); k.moveTo(mx - 7, my - 4); k.quadraticCurveTo(mx, my - 40 - 6 * Math.sin(g.t * 11), mx + 7, my - 4); k.fill(); });
    if (i >= 3 && sink && my >= by + bh - 10) { const f = (g.t * 1.4) % 1; if (f < .18) { AL(g, .8 * (1 - f / .18), () => g.circle(mx, ly - 4, 14 + 70 * f, '#ffd23f')); g.text('パン！', mx, ly - 16, { al: 'center', b: 1, size: 13, col: c.ng }); } }
    g.text(`2${n} + 2H₂O → 2${n}OH + H₂`, bx, by + bh + 18, { size: 12, b: 1 });
    g.text(`融点 ${mp}℃：${mp < 100 ? '反応熱で融けて玉になる' : '融けずに固体のまま'}`, bx, by + bh + 36, { size: 11, col: c.mut });
    g.text(`E°(${n}⁺/${n}) = ${E.toFixed(2).replace('-', '−')} V`, bx, by + bh + 54, { size: 11, col: c.mut });
    g.text('赤くなるのは NaOH などの強塩基ができたしるし', bx, by + bh + 72, { size: 11, col: c.mut });
    /* 右：棒グラフ3つ */
    const cx = bx + bw + 16, cw = W - cx - 6, bwid = cw / 5;
    [['イオン化エネルギー', 1, 560, ''], ['融点（℃）', 2, 200, ''], ['M⁺ の水和の強さ', 6, 560, '']].forEach(([tl, col, mx2, u], j) => {
      const y0 = 14 + j * 70, hh = 36;
      g.text(tl, cx, y0, { size: 11, col: c.mut });
      AK.forEach((a, q) => { const v = a[col], h = hh * v / mx2, x = cx + q * bwid + 2; g.rect(x, y0 + 8 + hh - h, bwid - 5, h, q === i ? c.acc : c.line); });
      const v = AK[i][col]; g.text(v + u, cx + cw, y0, { al: 'right', size: 11, b: 1, col: c.acc });
      AK.forEach((a, q) => g.text(a[0], cx + q * bwid + bwid / 2, y0 + hh + 20, { al: 'center', size: 11, col: q === i ? c.acc : c.mut }));
    });
  }
};

A('muki-f0', {
  t: 'アルカリ金属：なぜ下ほど激しく反応し、なぜ炎に色がつくのか',
  sims: [SIM_ALK, flameSim(2)],
  b: `
<h4>価電子1個が「遠くて弱い」</h4>
<p>1族の Li・Na・K・Rb・Cs・Fr は価電子が 1 個で、それを失うと直前の貴ガスと同じ電子配置の 1 価の陽イオンになります。最外殻の s 電子は内側の閉殻に遮へいされ、核の引力をほとんど感じません。そのため第一イオン化エネルギーは同じ周期で最小です（Na 496、Mg 738、Ar 1521 kJ/mol）。2 個目は閉殻を壊すので Na でも 4562 kJ/mol と約 9 倍になり、+2 にはなりません。</p>
<p>H も 1族ですが、1s 電子は遮へいされず、イオン化エネルギーは 1312 kJ/mol と Li の 2.5 倍です。陽イオンになりにくく、«H2» 分子をつくる非金属なのでアルカリ金属に含めません。</p>
<div class="key">原子番号が大きいほど電子殻が増え、価電子は核から遠くなります。<br>
⇒ <b>イオン化エネルギーが小さくなり、電子を出しやすい＝反応性が上がる</b>。<br>
⇒ 金属結合は「陽イオンと自由電子の引き合い」です。1 個の電子を大きな陽イオンで分け合うので結合が弱く、<b>融点は下がります</b>（Li 181℃ → Cs 28℃）。</div>
<sim0>
<p>結晶はすべて<b>体心立方格子</b>（配位数 8、充填率 68％）です。結合が弱く、すき間の多い構造なので、密度が小さく、ナイフで切れるほど軟らかくなります。Li の密度 0.53 g/cm³ は金属で最小で、灯油（約 0.8）に浮いてしまいます。</p>
<h4>水・酸素との反応と保存法</h4>
<div class="eq">«2Na + 2H2O → 2NaOH + H2»<br>«4Na + O2 → 2Na2O»　«Na2O + H2O → 2NaOH»</div>
<p>Na が水の H に電子を渡し（水を還元し）、«H2» が出ます。生じた «NaOH» は強塩基なので、フェノールフタレインは赤くなります。Na を切ると銀白色の断面はすぐ曇ります。空気中の «O2» や水分とすぐ反応して表面が酸化されるからです。«Na2O» の «O^2-» は非常に強い塩基で、水から H<sup>+</sup> を奪って «OH^-» になります（塩基性酸化物）。そこで単体は、水も «O2» も含まない<b>石油（灯油）中</b>に保存します。«O2» とだけ反応する黄リンは水中に保存します。</p>
<p>計算：Na 2.3 g＝0.10 mol。«H2» は半分の 0.050 mol なので、0.050 × 22.4 ＝ 1.12 L。</p>
<div class="uni"><b>Li の E° が最も負なのに反応がおだやかな理由</b>：M(s) → M<sup>+</sup>(aq) を「昇華 → イオン化 → 水和」に分けると、Li は 159＋520−519 ≈ 160 kJ/mol、Na は 107＋496−406 ≈ 197 kJ/mol です。Li<sup>+</sup> はとても小さく、水和エンタルピーが特に大きいので、水中では最も強い還元剤になります（$E^\\circ=-3.04$ V）。ただし $E^\\circ$ は「どこまで進むか」（熱力学）を表すもので、「どれだけ速いか」は表しません。Li は融点が高く固体のまま表面だけで反応しますが、K は反応熱で融け、出てきた «H2» に火がつきます。</div>
<h4>単体の製法：溶融塩電解</h4>
<p>NaCl 水溶液を電気分解すると、陰極では «Na^+ + e^- → Na»（$E^\\circ=-2.71$ V）よりはるかに起こりやすい «2H2O + 2e^- → H2 + 2OH^-»（中性で約 −0.4 V）が先に起こり、Na は得られません。そこで水のない融解 NaCl を電解します（陰極 «Na^+ + e^- → Na»、陽極 «2Cl^- → Cl2 + 2e^-»）。</p>
<h4>炎色反応：電子が落ちるときの光</h4>
<p>炎の熱で電子が上の軌道へ上がり、元の軌道に戻るときにエネルギー差 $\\Delta E=hc/\\lambda$ の光を出します。準位の間隔は元素ごとに決まっているので色も決まります。Li は 671 nm の赤、Na は 589 nm の黄です。K は 766 nm の深赤と 404 nm の紫で赤紫になりますが、どちらも目の感度が低い波長なので、Na がわずかに混じっても黄色に隠れます。黄色を吸収するコバルトガラスを通して見ます。</p>
<sim1>
<h4>水酸化ナトリウムと炭酸塩</h4>
<p><b>潮解</b>：«NaOH» の飽和水溶液の水蒸気圧は空気中の水蒸気の分圧より小さいので、固体は空気から水を吸い続けて溶けます（«CaCl2» も同様）。その水溶液が «CO2» を吸収して «2NaOH + CO2 → Na2CO3 + H2O» となり、最終的に «Na2CO3» が残ります。このため «NaOH» は正確に量り取れません。純粋で安定に量れるシュウ酸 «(COOH)2·2H2O» の標準液で滴定して、濃度を決めます（標定）。</p>
<p><b>風解</b>：«Na2CO3·10H2O» の結晶が水和水を手放そうとする水蒸気圧は、空気中の分圧より大きいので、水が抜けて一水和物 «Na2CO3·H2O» の白い粉になります。無水物にするには加熱が必要です。</p>
<p><b>«Na2CO3» 水溶液は塩基性</b>：«CO3^2- + H2O ⇄ HCO3^- + OH^-»。$K_b=K_w/K_{a2}\\approx10^{-3.7}$ と大きく、0.1 mol/L で pH は約 11.6 です。</p>
<p><b>二段階滴定</b>：まず «Na2CO3 + HCl → NaHCO3 + NaCl»。このときの pH は $(\\mathrm{p}K_{a1}+\\mathrm{p}K_{a2})/2\\approx8.3$ なので、フェノールフタレイン（変色域 8.0〜9.8）が変色します。続く «NaHCO3 + HCl → NaCl + H2O + CO2» の終点は pH 約 4 なので、メチルオレンジで見ます。</p>
<div class="eq">«2NaHCO3 → Na2CO3 + H2O + CO2»</div>
<div class="uni"><b>«NaHCO3» だけが加熱で分解する理由</b>：上の反応は $\\Delta H^\\circ\\approx+136$ kJ ですが、気体が 2 分子できるので $\\Delta S^\\circ\\approx+334$ J/K です。$\\Delta G^\\circ=\\Delta H^\\circ-T\\Delta S^\\circ<0$ になるのは $T>\\Delta H^\\circ/\\Delta S^\\circ\\approx410$ K（約 130℃）。一方 «Na2CO3 → Na2O + CO2» は $\\Delta H^\\circ\\approx+323$ kJ、$\\Delta S^\\circ\\approx+154$ J/K で約 2100 K が必要です。融点（851℃）を超えても、ほとんど分解しません。</div>
<p>ベーキングパウダーは、加熱で出る «CO2» で生地をふくらませます。計算：«NaHCO3» 8.4 g（式量 84）＝0.10 mol から «Na2CO3»（式量 106）は 0.050 mol、つまり 5.3 g です。</p>
<h4>試験での使い方</h4>
<ul><li>縦の傾向は「半径↑ → イオン化エネルギー↓・反応性↑・融点↓」。</li>
<li>「水溶液の電解で得られない」は、水が先に還元されるから。</li>
<li>炎色：Li 赤・Na 黄・K 赤紫（コバルトガラスで見る）。</li>
<li>«Na2CO3» の滴定：第 1 中和点（フェノールフタレイン）＝«NaHCO3 + NaCl»。第 2 中和点（メチルオレンジ）で «CO2» が出る。</li>
<li>物質量：«2Na → H2»、«2NaHCO3 → Na2CO3»（ともに 2:1）。</li></ul>`
});

/* ================= f1 2族元素 ================= */
const G2 = [['Mg', 72, 1921], ['Ca', 100, 1577], ['Sr', 118, 1443], ['Ba', 135, 1305]];
const AN2 = [{ n: 'OH⁻', r: 133, U0: 2870, s: [1.1e-4, 2.3e-2, 8e-2, 2.3e-1], f: ['Mg(OH)₂', 'Ca(OH)₂', 'Sr(OH)₂', 'Ba(OH)₂'] },
  { n: 'SO₄²⁻', r: 230, U0: 2833, s: [2.8, 1.5e-2, 7e-4, 1.0e-5], f: ['MgSO₄', 'CaSO₄', 'SrSO₄', 'BaSO₄'] }];
const SIM_SOL = {
  h: 272, cap: '陰イオン 1 は OH⁻、2 は SO₄²⁻。上：25℃ 付近の溶解度（mol/L、目盛りは 10 倍ごと。およその値）。下：陽イオンと陰イオンを同じ縮尺で描いたもの。格子エネルギーはイオン間距離 $d=r_++r_-$ に反比例するとして Mg の値から見積もり、陽イオンの水和エンタルピーと比べています。陰イオンが大きい硫酸塩では $d$ がほとんど変わらず、格子はあまり弱まりません。',
  params: [{ k: 'an', l: '陰イオン', min: 1, max: 2, step: 1, v: 1 }],
  draw(g) {
    const { W, c } = g, a = AN2[g.p.an - 1], q = Math.floor(g.t / 2.2) % 4;
    g.text(`${a.n} の塩の溶解度（mol/L）`, 10, 14, { b: 1, size: 12 });
    const top = 24, hh = 94, Y = v => top + hh * (1 - (v + 6) / 7), x0 = 44, cw = W - x0 - 8, bw = cw / 4;
    [0, -2, -4, -6].forEach(v => { g.line(x0, Y(v), W - 8, Y(v), c.line, 1, [3, 3]); g.text(v ? '10' + SUP(v) : '1', x0 - 4, Y(v) + 4, { al: 'right', size: 11, col: c.mut }); });
    a.s.forEach((s, j) => { const lv = Math.log10(s), x = x0 + j * bw + 8; g.rect(x, Y(lv), bw - 16, Y(-6) - Y(lv), j === q ? c.acc : c.a2); if (j !== q) AL(g, .5, () => g.rect(x, Y(lv), bw - 16, Y(-6) - Y(lv), c.bg)); g.text(sci(s), x + (bw - 16) / 2, Y(lv) - 4, { al: 'center', size: 11, col: j === q ? c.acc : c.mut, b: j === q }); g.text(a.f[j], x + (bw - 16) / 2, Y(-6) + 15, { al: 'center', size: 11, b: j === q }); });
    /* 下：イオンの大きさ */
    const [nm, rc, hyd] = G2[q], sc = .11, ra = a.r * sc, rcp = rc * sc, cy = 188, ax = 14 + ra, cx = ax + ra + rcp;
    g.circle(ax, cy, ra, hexA('#c2185b', .35), c.a4, 1.5); g.circle(cx, cy, rcp, hexA('#1565c0', .4), c.a2, 1.5);
    g.text(a.n, ax, cy + ra + 14, { al: 'center', size: 11, col: c.a4 }); g.text(nm + '²⁺', cx, cy + rcp + 14, { al: 'center', size: 11, col: c.a2 });
    const yd = cy - Math.max(ra, rcp) - 6; g.line(ax, yd, cx, yd, c.ink, 1.2); g.line(ax, yd - 3, ax, yd + 3, c.ink, 1.2); g.line(cx, yd - 3, cx, yd + 3, c.ink, 1.2); g.text('d', (ax + cx) / 2, yd - 3, { al: 'center', size: 11, b: 1 });
    const d = rc + a.r, d0 = 72 + a.r, U = Math.round(a.U0 * d0 / d), dU = U - a.U0, dH = hyd - 1921, tx = 128;
    g.text(a.f[q], tx, 160, { b: 1, size: 13 });
    g.text(`d = ${d} pm（Mg比 +${Math.round((d / d0 - 1) * 100)}%）`, tx, 178, { size: 12 });
    g.text(`格子 ≈ ${U}（${dU ? '−' + (-dU) : '±0'}）`, tx, 196, { size: 12, col: c.fc, b: 1 });
    g.text(`水和 ${hyd}（${dH ? '−' + (-dH) : '±0'}）`, tx, 214, { size: 12, col: c.a2, b: 1 });
    let v = '', vc = c.ink;
    if (!q) v = a.r < 200 ? 'Mg²⁺ は小さく、OH⁻ と固い格子をつくる' : 'Mg²⁺ の強い水和が格子に勝って溶ける';
    else if (-dU > -dH + 15) { v = '格子のほうが大きく弱まる → 溶けやすくなる'; vc = c.ok; }
    else if (-dU < -dH - 15) { v = '水和のほうが大きく弱まる → 溶けにくくなる'; vc = c.ng; }
    else { v = 'ほぼ拮抗（エントロピーの差も効く）'; vc = c.mut; }
    g.text(v, 10, 246, { size: 12, b: 1, col: vc });
    g.text('単位 kJ/mol。（ ）は Mg との差', 10, 264, { size: 11, col: c.mut });
  }
};

A('muki-f1', {
  t: '2族元素：なぜ Mg は仲間はずれで、硫酸塩と水酸化物の溶けやすさは逆向きなのか',
  sims: [SIM_SOL, flameSim(5)],
  b: `
<h4>2 価の陽イオンになる・Mg だけ違う</h4>
<p>2族（Be・Mg・Ca・Sr・Ba・Ra）は価電子が 2 個で、«M^2+» になります。«Mg^2+» は Ne と同じ電子配置です。イオン化エネルギーの和（第一＋第二）は Mg 2189、Ca 1735、Ba 1468 kJ/mol と下ほど小さく、下ほど電子を出しやすくなります。</p>
<div class="eq">«Ca + 2H2O → Ca(OH)2 + H2»</div>
<p>Ca・Sr・Ba は常温の水を還元して溶けます（Ca 0.40 g＝0.010 mol から «H2» 0.010 mol＝0.224 L）。Mg も $E^\\circ=-2.37$ V で水を還元できる能力はありますが、表面にできる «Mg(OH)2» が水に溶けずに覆うので、冷水ではほとんど進まず、熱水で反応します。</p>
<div class="key"><b>Mg（と Be）が Ca・Sr・Ba と違う点</b><br>
① 炎色反応を示さない：Mg の電子は強く束縛されていて、励起して戻るときの光は 285 nm の<b>紫外線</b>です。目に見えません。<br>
② 常温の水とほとんど反応しない。<br>
③ 水酸化物が水に溶けにくい（«Mg(OH)2»）。<br>
④ 硫酸塩が水に溶けやすい（«MgSO4»。«CaSO4・SrSO4・BaSO4» は難溶）。<br>
③④ が逆向きになるのは、次の「格子と水和の綱引き」のためです。</div>
<h4>溶けやすさは「格子」と「水和」の綱引き</h4>
<p>塩が溶けるには、結晶をばらばらにするエネルギー（格子エネルギー）を、イオンが水に囲まれて安定になるエネルギー（水和エネルギー）で払う必要があります。陽イオンが Mg → Ba と大きくなると、どちらも弱まります。どちらが大きく弱まるかで、溶けやすさの傾向が決まります。</p>
<sim0>
<ul><li><b>«OH^-»（小さい陰イオン）</b>：イオン間距離 $d$ に陽イオンの半径が大きく効くので、格子が大きく弱まります。そのため下ほど溶けやすく、溶けた分だけ «OH^-» が増えて塩基性も強くなります。«Mg(OH)2» が最も溶けにくい理由です。</li>
<li><b>«SO4^2-»（大きい陰イオン）</b>：$d$ はほとんど陰イオンの大きさで決まるので、格子はあまり変わりません。一方、陽イオンの水和は小さいイオンほど強いので、下ほど水和が弱まって溶けにくくなります。</li></ul>
<div class="uni"><b>エンタルピーだけでは決まらない</b>：溶解の $\\Delta G=\\Delta H-T\\Delta S$ です。電荷が集中した小さな «Mg^2+» は周りの水分子を強く整列させるので、溶解のエントロピーが大きく負になります。«Mg(OH)2» と «Ca(OH)2» ではエンタルピーの差は小さく（上の図で「ほぼ拮抗」）、この $T\\Delta S$ の差も溶解度の大きな違いに効いています。一般則として、<b>陽イオンと陰イオンの大きさがそろった塩ほど溶けにくく、大きさが不釣り合いな塩ほど溶けやすい</b>と覚えると、«BaSO4»（大と大）が難溶で «MgSO4»（小と大）が易溶なことも説明できます。</div>
<h4>硫酸バリウム・電気伝導度・クロム酸塩</h4>
<p><b>«BaSO4» が造影剤になる理由</b>：Ba は原子番号 56 と重く、X 線をよく吸収します。«Ba^2+» は有毒ですが、«BaSO4» は $K_{sp}\\approx1\\times10^{-10}$ でほとんど溶けません。«SO4^2-» は «HSO4^-» の $K_a\\approx10^{-2}$ が大きい（＝«SO4^2-» は非常に弱い塩基）ので、胃酸の H<sup>+</sup> を受け取って溶けることもありません。«BaCO3» は «CO3^2-» が H<sup>+</sup> と反応して «CO2» になるので胃酸に溶け、«BaCl2» は水に溶けるので、どちらも使えません。</p>
<p><b>石灰石と希硫酸で «CO2» をつくらない理由</b>：難溶性の «CaSO4» が表面を覆い、反応が止まります。希塩酸なら «CaCl2» が溶けるので反応が続きます。</p>
<p><b>«Ba(OH)2» に希硫酸を加える</b>と、«H^+ + OH^- → H2O» と «Ba^2+ + SO4^2- → BaSO4↓» が同時に起こり、イオンがほぼ消えます。電気伝導度は中和点でほぼ 0 になり、その後は過剰の «H2SO4» で増えます。</p>
<p><b>«BaCrO4» は黄色</b>（$K_{sp}\\approx1\\times10^{-10}$）です。色は «CrO4^2-» の O から Cr(VI) への電荷移動吸収によるもので、«Ba^2+» 自身は無色です。«Ag2CrO4» は赤褐色になります。</p>
<h4>カルシウム化合物の変換と利用</h4>
<div class="eq">«CaCO3 → CaO + CO2»（強熱）<br>«CaO + H2O → Ca(OH)2»（発熱 65 kJ）<br>«Ca(OH)2 + CO2 → CaCO3 + H2O»<br>«CaCO3 + CO2 + H2O ⇄ Ca(HCO3)2»</div>
<p>石灰石（«CaCO3»）を強熱すると生石灰 «CaO» になります（10 g＝0.10 mol から «CO2» 2.24 L）。«CaO» に水を加えると激しく発熱して消石灰 «Ca(OH)2» になるので、発熱剤や乾燥剤に使います。しっくいは «Ca(OH)2» が空気中の «CO2» を吸収して硬い «CaCO3» になることで固まります。«CO2» を含む雨水は «CaCO3» を水に溶ける «Ca(HCO3)2» に変え、鍾乳洞をつくります。«CO2» が抜けると逆反応が起こり、鍾乳石ができます。</p>
<p><b>セッコウ</b>：«CaSO4·2H2O» を約 120〜140℃に加熱すると焼きセッコウ «CaSO4·1/2H2O» になります。水を加えると、針状の結晶がからみ合いながらセッコウに戻り、わずかに膨張して型のすみずみまで固まります。</p>
<p><b>«CaCl2»</b> は中性の乾燥剤ですが、«Ca^2+» に «NH3» が配位して «CaCl2·8NH3» になるので、«NH3» の乾燥には使えません（ソーダ石灰を使います）。</p>
<p><b>カーバイド</b>：«CaC2 + 2H2O → Ca(OH)2 + C2H2»。«C2^2-» はアセチレン（p$K_a\\approx25$）の共役塩基で非常に強い塩基なので、水から H<sup>+</sup> を奪います。</p>
<p><b>さらし粉</b>：«Ca(OH)2» に «Cl2» を吸収させた «CaCl(ClO)·H2O» です。«ClO^-»（Cl は +1）が電子を奪って −1 になろうとする酸化作用で、漂白・殺菌をします。</p>
<p><b>硬水</b>：«Ca^2+・Mg^2+» が多い水です。セッケンの «RCOO^-» と水に溶けない塩をつくるので、泡立ちが悪くなります。</p>
<p><b>Mg は «CO2» 中でも燃える</b>：«2Mg + CO2 → 2MgO + C»。$\\Delta H=2\\times(-602)-(-394)\\approx-810$ kJ。小さな 2 価イオンどうしの «MgO» の結合はとても強いので、Mg は «CO2» から O を奪い、黒い炭素が残ります。Mg の火災に «CO2» 消火器は使えません。</p>
<h4>炎色反応</h4>
<p>Ca は橙赤、Sr は紅（深赤）、Ba は黄緑です。炎の中では «CaOH・SrOH・BaCl» などの分子もできて、帯状の光を出します。Li の赤と Sr の紅、Ca の橙赤はまぎらわしいので注意しましょう。</p>
<sim1>
<h4>試験での使い方</h4>
<ul><li>Mg と Ca の違い 4 点（炎色・冷水・水酸化物・硫酸塩）をセットで。</li>
<li>溶解度：水酸化物は下ほど溶ける。硫酸塩は下ほど溶けにくい（«MgSO4» だけ易溶）。炭酸塩はすべて難溶。</li>
<li>Ca 化合物の変換サイクルを反応式で言えるように。«CaCO3» も Ca も «CO2・H2» と 1:1。</li>
<li>«Ba^2+» の検出：«SO4^2-» で白、«CrO4^2-» で黄の沈殿。</li></ul>`
});

/* ================= f2 アルミニウムと亜鉛 ================= */
function pptF(m, r, x) {
  const k = m === 1 ? 3 : 2;
  if (x < k) return x / k;
  if (r === 1) return cl((4 - x) / (4 - k));
  return m === 1 ? 1 : cl(1 - (x - k) / 3);
}
const AMN = [{ i: 'Al³⁺', p: 'Al(OH)₃', c1: '[Al(OH)₄]⁻', e1: 'Al³⁺ + 3OH⁻ → Al(OH)₃↓', e2: 'Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻', n1: 'Al³⁺ + 3NH₃ + 3H₂O → Al(OH)₃↓ + 3NH₄⁺', n2: '過剰の NH₃ でも溶けない（錯イオンをつくらない）' },
  { i: 'Zn²⁺', p: 'Zn(OH)₂', c1: '[Zn(OH)₄]²⁻', c2: '[Zn(NH₃)₄]²⁺', e1: 'Zn²⁺ + 2OH⁻ → Zn(OH)₂↓', e2: 'Zn(OH)₂ + 2OH⁻ → [Zn(OH)₄]²⁻', n1: 'Zn²⁺ + 2NH₃ + 2H₂O → Zn(OH)₂↓ + 2NH₄⁺', n2: 'Zn(OH)₂ + 4NH₃ → [Zn(NH₃)₄]²⁺ + 2OH⁻' }];
const SIM_AMP = {
  h: 262, cap: '金属イオン（1 Al³⁺、2 Zn²⁺）1 に対して加えた試薬（1 NaOH、2 NH₃）の物質量（何倍か）と、沈殿の量。NaOH を Al³⁺ なら 3 倍、Zn²⁺ なら 2 倍加えると沈殿が最大になり、4 倍でヒドロキシド錯イオンになって消えます。NH₃ 水では Zn(OH)₂ だけがアンミン錯イオンになって溶けます。',
  params: [{ k: 'm', l: '金属イオン', min: 1, max: 2, step: 1, v: 1 }, { k: 'r', l: '加える試薬', min: 1, max: 2, step: 1, v: 1 }],
  draw(g) {
    const { W, c } = g, m = g.p.m, r = g.p.r, M = AMN[m - 1], t = g.t % 11, x = Math.min(6, t * .75), f = pptF(m, r, x), k0 = m === 1 ? 3 : 2;
    /* 試験管 */
    const tx = 24, ty = 44, tw = 38, th = 140;
    if (x < 6) { const dp = (g.t * 1.6) % 1; g.circle(tx + tw / 2, ty - 18 + 40 * dp, 3, c.a2); }
    g.rect(tx + tw / 2 - 4, 8, 8, 18, c.line, c.ink);
    const lv = tube(g, tx, ty, tw, th, { liq: 'rgba(150,205,240,.45)', cloud: `rgba(250,250,250,${.8 * f})`, lvl: .72 });
    for (let j = 0; j < 14 * f; j++) g.circle(tx + 5 + (tw - 10) * rnd(j * 3 + 1) + 2 * Math.sin(g.t * 2 + j), lv + 6 + (ty + th - lv - 14) * rnd(j * 5 + 2), 2.2, '#ffffff', c.mut, .8);
    g.text(r === 1 ? 'NaOH' : 'NH₃', tx + tw / 2 + 10, 20, { size: 11, b: 1, col: c.a2 });
    /* グラフ */
    const Ax = g.axes({ x: 92, y: 28, w: W - 104, h: 112, xmax: 6, ymax: 1.15, yl: '沈殿の量' });
    const pts = [], pt2 = []; for (let i = 0; i <= 120; i++) { const xx = 6 * i / 120; pts.push([Ax.X(xx), Ax.Y(pptF(m, r, xx))]); if (xx <= x) pt2.push([Ax.X(xx), Ax.Y(pptF(m, r, xx))]); }
    g.poly(pts, c.line, 1.5, null, [4, 4]); g.poly(pt2, c.fc, 2.5);
    g.circle(Ax.X(x), Ax.Y(f), 5, c.acc);
        [k0, 4].forEach(v => { g.line(Ax.X(v), Ax.Y(0), Ax.X(v), Ax.Y(0) + 4, c.mut, 1); g.text(v + '倍', Ax.X(v), Ax.Y(0) + 15, { al: 'center', size: 11, col: c.mut }); });
    /* 状態 */
    let st, eq;
    if (x < .15) { st = `${M.i}（無色）`; eq = r === 1 ? M.e1 : M.n1; }
    else if (x < k0) { st = `${M.p}↓ 白色沈殿が増える`; eq = r === 1 ? M.e1 : M.n1; }
    else if (r === 2 && m === 1) { st = `${M.p}↓ が残る`; eq = M.n2; }
    else { const cx = r === 1 ? M.c1 : M.c2; st = f > .02 ? `${cx} になって溶けていく` : `${cx}（無色）に溶けた`; eq = r === 1 ? M.e2 : M.n2; }
    g.text(st, 92, 178, { size: 13, b: 1, col: f > .02 ? c.ink : c.ok });
    g.text(eq, 10, 206, { size: 12 });
    g.text(m === 1 ? (r === 1 ? 'Al(OH)₃ は両性：強塩基の OH⁻ を受け取る' : 'NH₃ 水は OH⁻ が少なく、Al³⁺ は NH₃ と結合しない') : (r === 1 ? 'Zn(OH)₂ は両性：強塩基の OH⁻ を受け取る' : 'Zn²⁺（d¹⁰）は N に配位されて正四面体の錯イオン'), 10, 228, { size: 11, col: c.mut });
    g.text(`加えた量 ${x.toFixed(1)} 倍`, 10, 250, { size: 11, col: c.mut });
  }
};
const OX = [['Cu', 'CuO', -314.6, -186.4], ['Fe', 'Fe₂O₃', -549.5, -183.3], ['Zn', 'ZnO', -701, -201], ['Cr', 'Cr₂O₃', -759.8, -182.8], ['Al', 'Al₂O₃', -1117.1, -209], ['Mg', 'MgO', -1203.2, -216.6]];
const OXC = ['C', 'CO', -221, 178.8];
const TH = [[1, '2Al + Fe₂O₃ → Al₂O₃ + 2Fe'], [3, '2Al + Cr₂O₃ → Al₂O₃ + 2Cr'], [0, '2Al + 3CuO → Al₂O₃ + 3Cu'], [2, '2Al + 3ZnO → Al₂O₃ + 3Zn'], [5, '2Al + 3MgO → Al₂O₃ + 3Mg']];
const GO = (o, T) => o[2] - T * o[3] / 1000;
const SIM_ELL = {
  h: 276, cap: '相手は 1 Fe₂O₃・2 Cr₂O₃・3 CuO・4 ZnO・5 MgO。エリンガム図：O₂ 1 mol あたりの酸化物の生成ギブズエネルギー $\\Delta G^\\circ=\\Delta H^\\circ-T\\Delta S^\\circ$（相変化は無視した近似）。下にある線の金属ほど O と強く結びつき、上の線の酸化物から O を奪えます。テルミット反応は O₂ 1.5 mol 分の差 $\\Delta G^\\circ=1.5\\,(G_{\\rm Al}-G_{\\rm 相手})$。',
  params: [{ k: 'ox', l: '相手の酸化物', min: 1, max: 5, step: 1, v: 1 }, { k: 'T', l: '温度', min: 300, max: 2000, step: 50, v: 300, u: 'K' }],
  draw(g) {
    const { W, H, c } = g, [oi, eqs] = TH[g.p.ox - 1], T = g.p.T, o = OX[oi];
    const px = 44, pw = W - px - 62, py = 16, ph = H - 96, Xt = v => px + pw * (v - 300) / 1700, Yg = v => py + ph * (100 - v) / 1400;
    g.line(px, py, px, py + ph, c.mut, 1); g.line(px, Yg(0), px + pw, Yg(0), c.mut, 1);
    [0, -500, -1000].forEach(v => g.text(String(v).replace('-', '−'), px - 4, Yg(v) + 4, { al: 'right', size: 11, col: c.mut }));
    [500, 1000, 1500, 2000].forEach(v => g.text(String(v), Xt(v), py + ph + 14, { al: 'center', size: 11, col: c.mut }));
    g.text('T/K', px + pw, py + ph + 28, { al: 'right', size: 11, col: c.mut }); g.text('ΔG°/kJ', px + 4, py + 10, { size: 11, col: c.mut });
    const lab = [];
    [...OX, OXC].forEach(q => {
      const hi = q === o || q[0] === 'Al', col = q[0] === 'Al' ? c.acc : q === o ? c.a2 : q === OXC ? c.a3 : c.mut;
      g.line(Xt(300), Yg(GO(q, 300)), Xt(2000), Yg(GO(q, 2000)), col, hi ? 3 : 1.2, q === OXC ? [5, 4] : null);
      lab.push({ y: Yg(GO(q, 2000)), l: q[1], col, b: hi });
    });
    lab.sort((a, b) => a.y - b.y); lab.forEach((l, i) => { l.ly = i ? Math.max(l.y, lab[i - 1].ly + 12) : l.y; });
    lab.forEach(l => g.text(l.l, px + pw + 6, l.ly + 4, { size: 11, col: l.col, b: l.b }));
    const ya = Yg(GO(OX[4], T)), yo = Yg(GO(o, T)), xt = Xt(T);
    g.line(xt, py, xt, py + ph, c.line, 1, [2, 3]);
    g.circle(xt, ya, 4, c.acc); g.circle(xt, yo, 4, c.a2);
    const dG = 1.5 * (GO(OX[4], T) - GO(o, T)), ok = dG < 0;
    const ph2 = (g.t % 1.8) / 1.8, sd = T > 1150 ? -1 : 1; if (ok) g.circle(xt + 22 * sd, lerp(yo, ya, ease(ph2)), 4.5, '#e53935'); g.text('O', xt + 31 * sd, lerp(yo, ya, ok ? ease(ph2) : .5) + 4, { size: 11, b: 1, al: 'center', col: c.ng });
    g.arrow(xt + 10 * sd, yo, xt + 10 * sd, ya, ok ? c.ok : c.ng, 1.5);
    g.text(eqs, 10, H - 44, { size: 12, b: 1 });
    g.text(`ΔG° ≈ ${String(Math.round(dG)).replace('-', '−')} kJ（${T} K）`, 10, H - 25, { size: 12, col: ok ? c.ok : c.ng, b: 1 });
    g.text(ok ? '○ Al が O を奪う' : '× Al では奪えない', W - 10, H - 25, { al: 'right', size: 12, b: 1, col: ok ? c.ok : c.ng });
    g.text('C→CO の線（緑の破線）は高温ほど下がる', 10, H - 7, { size: 11, col: c.mut });
  }
};

A('muki-f2', {
  t: 'アルミニウムと亜鉛：なぜ酸にも塩基にも溶け、なぜ NH₃ 水では差が出るのか',
  sims: [SIM_AMP, SIM_ELL],
  b: `
<h4>両性：酸にも強塩基にも溶ける理由</h4>
<p>Al・Zn・Sn・Pb（「ああ、すんなり」）は単体・酸化物・水酸化物が酸とも強塩基とも反応します。これらの陽イオンは電荷に比べて小さく、O と結びつく力がイオン結合と共有結合の中間にあります。そのため M–OH の OH が H<sup>+</sup> を受け取ることも（塩基としてはたらく）、金属が «OH^-» をさらに受け入れてヒドロキシド錯イオンになることも（ルイス酸としてはたらく）できます。</p>
<div class="eq">«2Al + 6HCl → 2AlCl3 + 3H2»<br>«2Al + 2NaOH + 6H2O → 2Na[Al(OH)4] + 3H2»<br>«Zn + 2NaOH + 2H2O → Na2[Zn(OH)4] + H2»</div>
<p>どちらの場合も、金属が電子を出して H を還元するので «H2» が出ます。Al は 1 個で電子 3 個、«H2» 1 分子は 2 個なので、Al 2.7 g＝0.10 mol から «H2» は 0.15 mol です。Zn は 2 個なので、6.5 g＝0.10 mol から «H2» 0.10 mol＝2.24 L になります。</p>
<p><b>第 3 周期の酸化物</b>は、左から «Na2O・MgO»（塩基性）→ «Al2O3»（両性）→ «SiO2・P4O10・SO3・Cl2O7»（酸性）と変わります。元素の電気陰性度が大きくなると E–O 結合が共有結合的になり、E が O から電子を引くので、E–O–H の H が H<sup>+</sup> として離れやすくなる（酸性になる）からです。</p>
<sim0>
<div class="key"><b>NaOH と NH<sub>3</sub> 水で差が出る理由</b><br>
① NH<sub>3</sub> 水は弱塩基で «OH^-» が少なく、しかも生じた «NH4^+» が pH を 9〜10 程度に抑えます。ヒドロキシド錯イオンをつくるには «OH^-» が足りません。<br>
② そこで溶けるかどうかは<b>アンミン錯イオンをつくるか</b>で決まります。«Zn^2+・Cu^2+・Ag^+・Ni^2+» は NH<sub>3</sub> の N と結合しますが、«Al^3+» は O の配位子（«H2O・OH^-»）と強く結びつく「硬い」イオンなので、水中では NH<sub>3</sub> と錯イオンをつくりません。<br>
⇒ «Al(OH)3» は NaOH だけ、«Cu(OH)2» は NH<sub>3</sub> だけ、«Zn(OH)2» はどちらにも溶けます。</div>
<div class="uni"><b>[Zn(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup> が無色・正四面体なのは d<sup>10</sup> だから</b>：«Zn^2+» は 3d 軌道が 10 個の電子で満たされています。そのため d 軌道間の遷移（d–d 遷移）が起こらず、可視光を吸収しないので無色です（«ZnO・Zn(OH)2・ZnS» も白）。また、配位子場による安定化が 0 なので、形は配位子どうしの反発が最小になる正四面体に決まります。«Cu^2+» は d<sup>9</sup> で、ヤーン・テラー効果により平面正方形（«[Cu(NH3)4]^2+»、深青色）になります。<br>
<b>HSAB</b>：«Al^3+» は小さく電荷が大きい硬い酸で、硬い塩基の O を好みます。«Zn^2+» は中間の酸なので、N の配位子とも結合します。</div>
<p><b>ZnS は白色</b>：硫化物はふつう黒っぽいですが、ZnS はバンドギャップが約 3.7 eV と大きく、紫外線しか吸収しないので白く見えます。«H2S ⇄ 2H^+ + S^2-» なので、[S<sup>2−</sup>] は [H<sup>+</sup>]<sup>2</sup> に反比例します。pH 7 から pH 1 にすると [S<sup>2−</sup>] は $10^{-12}$ 倍に減り、ZnS のイオン積が $K_{sp}$ に届かなくなります。そのため、中性〜塩基性でないと沈殿しません。«Zn^2+» に少量の NaOH を加えると «Zn(OH)2» の白色沈殿ができ、過剰の NaOH では «[Zn(OH)4]^2-» になって溶けます。</p>
<h4>Al はなぜさびにくく、なぜ鉄を融かせるのか</h4>
<p>Al の $E^\\circ=-1.66$ V はとても低いのに、表面に数 nm の緻密な «Al2O3» の被膜ができて内部を守ります。酸化物の体積が元の金属よりわずかに大きいので、すき間なく覆えるのです（鉄さびははがれ落ちます）。この被膜を電解で人工的に厚くしたものがアルマイトです。粉末は表面積が大きく、空気中で強熱すると強い光を出して燃えます（«4Al + 3O2 → 2Al2O3»、«Al2O3» 1 mol あたり 1676 kJ の発熱）。</p>
<div class="eq">«2Al + Fe2O3 → Al2O3 + 2Fe»（発熱 約 850 kJ）</div>
<p><b>テルミット反応</b>では、Al と O の結合が Fe と O の結合よりはるかに強いので、Al が «Fe2O3» から O を奪います。反応熱が非常に大きく、生じた鉄（融点 1538℃）が融けて流れ出します。レールの溶接に使われます。</p>
<sim1>
<p>図で Al の線より下にあるのは Mg などわずかです。炭素の線（C → CO）も 2000 K では Al の線より上にあるので、«Al2O3» は炭素で還元できません。そのため Al は溶融塩電解でつくります。</p>
<h4>アルミニウム化合物</h4>
<p><b>バイヤー法</b>：ボーキサイトを濃 NaOH 水溶液で処理すると、両性の «Al2O3» だけが «[Al(OH)4]^-» として溶け、塩基性酸化物の «Fe2O3» は溶けずに残ります（赤泥）。その液から «Al(OH)3» を沈殿させ、加熱して純粋なアルミナ «Al2O3» にします。«[Al(OH)4]^-» の液に «CO2» を通じても «Al(OH)3» の白色沈殿が生じます。弱酸の «CO2» が «OH^-» を中和し、«[Al(OH)4]^- + CO2 → Al(OH)3 + HCO3^-» となるからです。また «Al^3+» に NH<sub>3</sub> 水を過剰に加えても、白色ゲル状の «Al(OH)3» は溶けずに残ります。</p>
<p><b>ミョウバン «AlK(SO4)2·12H2O»</b> は、水に溶かすと «Al^3+・K^+・SO4^2-» にばらばらになる<b>複塩</b>です（錯イオンのまま残る錯塩とは違います）。«[Al(H2O)6]^3+ ⇄ [Al(OH)(H2O)5]^2+ + H^+»（p$K_a\\approx5$）のため、水溶液は弱酸性です。</p>
<p><b>凝集剤</b>：硫酸アルミニウムの «Al^3+» が加水分解して、正に帯電した «Al(OH)3» のコロイドになります。これが負に帯電した粘土の粒子の電荷を打ち消し、吸着して沈めます。3 価のイオンは凝析させる力が特に強いのです。</p>
<p><b>ルビーとサファイア</b>：どちらも主成分はコランダム «Al2O3»（無色）です。«Al^3+» の位置に «Cr^3+» が少し入ると、緑〜黄と紫の光を吸収して赤（ルビー）になります。«Fe・Ti» が入ると、その間の電荷移動で青（サファイア）になります。</p>
<h4>亜鉛：トタン・乾電池・合金</h4>
<p>Zn（$E^\\circ=-0.76$ V）は Fe（−0.44 V）より酸化されやすいです。トタン（鋼板に亜鉛めっき）は傷がついても Zn が先に電子を出して溶け、鉄は電子を受け取る側になるので酸化されません（<b>犠牲防食</b>）。スズめっきはブリキです。マンガン乾電池でも、負極の Zn が «Zn → Zn^2+ + 2e^-» と酸化されます（正極活物質は «MnO2»）。黄銅（真ちゅう）は Cu と Zn の合金です。亜鉛華 «ZnO» は白色の両性酸化物で、«ZnO + 2HCl → ZnCl2 + H2O»、«ZnO + 2NaOH + H2O → Na2[Zn(OH)4]» のように反応します。</p>
<h4>試験での使い方</h4>
<ul><li>過剰の NaOH に溶ける：Al・Zn・Sn・Pb の水酸化物。過剰の NH<sub>3</sub> に溶ける：Zn・Cu・Ag・Ni の水酸化物（酸化物）。両方に溶けるのは Zn。</li>
<li>錯イオンは «[Al(OH)4]^-»、«[Zn(OH)4]^2-»、«[Zn(NH3)4]^2+»（無色・正四面体）。</li>
<li>«H2» の物質量は電子の数で：Al は 3/2 倍、Zn は 1 倍。</li>
<li>「酸化被膜」「犠牲防食」「テルミット＝Al と O の強い結合」を理由として書けるように。</li></ul>`
});

/* ================= f3 スズと鉛 ================= */
const EL = [[1.69, 'PbO₂/PbSO₄'], [1.46, 'PbO₂/Pb²⁺'], [1.36, 'Cl₂/Cl⁻'], [0.77, 'Fe³⁺/Fe²⁺'], [0.15, 'Sn⁴⁺/Sn²⁺'], [0, 'H⁺/H₂'], [-0.13, 'Pb²⁺/Pb'], [-0.14, 'Sn²⁺/Sn'], [-0.36, 'PbSO₄/Pb']];
const RX = [
  { n: 'Sn²⁺ が Fe³⁺ を還元', r: 4, o: 3, e: 'Sn²⁺ + 2Fe³⁺ → Sn⁴⁺ + 2Fe²⁺' },
  { n: 'PbO₂ が HCl を酸化', r: 2, o: 1, e: 'PbO₂ + 4HCl → PbCl₂ + Cl₂ + 2H₂O' },
  { n: 'Sn を塩酸に溶かす', r: 7, o: 5, e: 'Sn + 2HCl → SnCl₂ + H₂', x: { r: 4, o: 5, n: 'Sn²⁺→Sn⁴⁺' } },
  { n: '鉛蓄電池の放電', r: 8, o: 0, e: 'Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O' },
  { n: 'Cl₂ で Pb²⁺→Pb⁴⁺？', r: 1, o: 2, e: '酸性では Pb²⁺ を Cl₂ で PbO₂ にできない' }];
const SIM_INERT = {
  h: 286, cap: '反応 1〜5 を選べます。標準電極電位 $E^\\circ$ のはしご。電子は下の組の還元体から上の組の酸化体へ移り、$\\Delta E=E^\\circ_{\\rm 受け手}-E^\\circ_{\\rm 出し手}>0$ なら進みます（$\\Delta G^\\circ=-nF\\Delta E$）。Sn⁴⁺/Sn²⁺ は低い位置（+0.15 V）、PbO₂/Pb²⁺ は高い位置（+1.46 V）にあります。つまり Sn²⁺ は電子を出しやすく、PbO₂ は電子を奪いやすいのです。',
  params: [{ k: 'rx', l: '反応', min: 1, max: 5, step: 1, v: 1 }],
  draw(g) {
    const { W, H, c } = g, R = RX[g.p.rx - 1], lx = 50;
    const hl = new Set([R.r, R.o]); if (R.x) { hl.add(R.x.r); hl.add(R.x.o); }
    const Y = ladder(g, { x: lx, y: 26, h: H - 112, top: 1.8, bot: -.45, title: 'E°/V', items: EL.map(([v, l], i) => ({ v, l: `${l} ${v > 0 ? '+' : ''}${v.toFixed(2).replace('-', '−')}`, b: hl.has(i), col: i === R.o ? c.a2 : i === R.r ? c.acc : hl.has(i) ? c.ink : c.mut })) });
    const ph = (g.t % 2.4) / 2.4;
    const one = (r, o, ax) => {
      const y1 = Y(EL[r][0]), y2 = Y(EL[o][0]), dE = EL[o][0] - EL[r][0], ok = dE > 0;
      g.arrow(ax, y1, ax, y2, ok ? c.ok : c.ng, 2);
      const s = ok ? ease(ph) : (ph < .5 ? ease(ph * 2) * .45 : (1 - ease((ph - .5) * 2)) * .45);
      g.circle(ax - 9, lerp(y1, y2, s), 5, c.acc); g.text('e⁻', ax - 22, lerp(y1, y2, s) + 4, { size: 11, al: 'right', col: c.acc, b: 1 });
      if (!ok) g.text('×', ax - 4, (y1 + y2) / 2 + 5, { size: 16, b: 1, col: c.ng, al: 'right' });
      return dE;
    };
    const dE = one(R.r, R.o, 38);
    const px = Math.max(190, W - 150);
    g.text(R.n, px, 40, { b: 1, size: 12 });
    g.text(`ΔE = ${dE > 0 ? '+' : ''}${dE.toFixed(2).replace('-', '−')} V`, px, 62, { size: 12 });
    g.text(`ΔG° = ${String(Math.round(-2 * 96.5 * dE)).replace('-', '−')} kJ`, px, 80, { size: 12 });
    g.text(dE > 0 ? '○ 進む' : '× 進まない', px, 102, { size: 14, b: 1, col: dE > 0 ? c.ok : c.ng });
    if (R.x) { const d2 = EL[R.x.o][0] - EL[R.x.r][0]; g.text(`${R.x.n}：`, px, 128, { size: 11, col: c.mut }); g.text(`ΔE = ${d2.toFixed(2).replace('-', '−')} V ×`, px, 144, { size: 12, b: 1, col: c.ng }); g.text('H⁺ は Sn²⁺ を', px, 162, { size: 11, col: c.mut }); g.text('酸化できない', px, 177, { size: 11, col: c.mut }); }
    if (g.p.rx === 4) { g.text('起電力 ≈ 2.05 V', px, 128, { size: 12, b: 1, col: c.fc }); }
    g.text(R.e, 10, H - 54, { size: 12, b: 1 });
    g.text('Sn：+4 が安定 → Sn²⁺ は還元剤', 10, H - 32, { size: 12, col: c.acc });
    g.text('Pb：+2 が安定 → PbO₂（+4）は酸化剤', 10, H - 12, { size: 12, col: c.a2 });
  }
};
const PB = [
  ['HCl', 'PbCl₂', '#f4f4f4', '白', 'Pb²⁺ + 2Cl⁻ → PbCl₂↓', '熱水には溶ける', 1, 0],
  ['H₂SO₄', 'PbSO₄', '#f4f4f4', '白', 'Pb²⁺ + SO₄²⁻ → PbSO₄↓', '熱水にも溶けない', 0, 1],
  ['KI', 'PbI₂', '#f7cf1d', '黄', 'Pb²⁺ + 2I⁻ → PbI₂↓', '熱水に溶け、冷やすと金色の結晶', 1, 2],
  ['K₂CrO₄', 'PbCrO₄', '#f2b800', '黄', 'Pb²⁺ + CrO₄²⁻ → PbCrO₄↓', 'Pb²⁺ の確認に使う', 0, 3],
  ['H₂S（酸性）', 'PbS', '#1d1d1d', '黒', 'Pb²⁺ + H₂S → PbS↓ + 2H⁺', 'Ksp が極小なので酸性でも沈殿', 0, 4],
  ['NaOH 過剰', 'Pb(OH)₂', '#f4f4f4', '白', 'Pb(OH)₂ + 2OH⁻ → [Pb(OH)₄]²⁻', '両性なので溶ける', 0, 5],
  ['NH₃ 過剰', 'Pb(OH)₂', '#f4f4f4', '白', 'Pb²⁺ + 2NH₃ + 2H₂O → Pb(OH)₂↓ + 2NH₄⁺', 'アンミン錯イオンをつくらず残る', 0, 5]];
const KSP = [['PbCl₂', 4.77, '1.7×10⁻⁵'], ['PbSO₄', 7.74, '1.8×10⁻⁸'], ['PbI₂', 8.0, '9.8×10⁻⁹'], ['PbCrO₄', 12.55, '2.8×10⁻¹³'], ['PbS', 27.5, '≈10⁻²⁸'], ['Pb(OH)₂', 14.9, '1.2×10⁻¹⁵']];
const SIM_PB = {
  h: 290, cap: 'Pb²⁺ の水溶液に試薬（1 HCl・2 H₂SO₄・3 KI・4 K₂CrO₄・5 H₂S・6 NaOH・7 NH₃）を加えたときの沈殿と、その溶解度積 $K_{sp}$（25℃）。棒が長いほど溶けにくいことを表します（式の形が違う塩どうしの比較は目安です）。「加熱」を 1 にすると、PbCl₂ と PbI₂ は熱水に溶けます。',
  params: [{ k: 'rg', l: '試薬', min: 1, max: 7, step: 1, v: 1 }, { k: 'ht', l: '加熱', min: 0, max: 1, step: 1, v: 0 }],
  draw(g) {
    const { W, H, c } = g, i = g.p.rg - 1, R = PB[i], heat = g.p.ht === 1, t = g.t % 9;
    const grow = ease((t - .8) / 1.4);
    let f = grow;
    if (i === 5) f = grow * (1 - ease((t - 3.5) / 1.5));
    if (heat && R[6]) f = grow * (1 - ease((t - 3.5) / 1.5));
    const tx = 26, ty = 50, tw = 40, th = 150;
    g.rect(tx + tw / 2 - 4, 10, 8, 18, c.line, c.ink);
    if (t < 1.2) g.circle(tx + tw / 2, 32 + 40 * (t / 1.2), 3, c.a2);
    tube(g, tx, ty, tw, th, { liq: 'rgba(150,205,240,.4)', cloud: f > 0 ? hexA(R[2], .55 * f) : null, ppt: R[2], pa: f, lvl: .72 });
    if (R[2] === '#f4f4f4' && f > .05) { const ph = th * .26 * f; g.line(tx + 3, ty + th - ph, tx + tw - 3, ty + th - ph, c.mut, 1); }
    if (heat) { const k = g.ctx; AL(g, .85, () => { k.fillStyle = '#3d6cff'; k.beginPath(); k.moveTo(tx + 10, ty + th + 16); k.quadraticCurveTo(tx + tw / 2 + 3 * Math.sin(g.t * 9), ty + th - 4, tx + tw - 10, ty + th + 16); k.fill(); }); }
    g.text(R[0], tx + tw / 2 + 10, 24, { size: 11, b: 1, col: c.a2 });
    /* Ksp の棒 */
    const bx = 96, bw = W - bx - 10;
    g.text('pKsp（溶けにくさ）', bx, 36, { size: 11, col: c.mut });
    KSP.forEach(([n, pk, s], j) => {
      const y = 56 + j * 26, on = j === R[7];
      g.text(n, bx, y, { size: 11, b: on, col: on ? c.ink : c.mut }); g.text(s, W - 10, y, { size: 11, al: 'right', b: on, col: on ? c.ink : c.mut });
      g.rect(bx, y + 4, bw, 7, null, c.line); g.rect(bx, y + 4, bw * pk / 30, 7, on ? c.acc : c.line);
    });
    const dis = heat && R[6] && t > 4.5;
    g.text(`${R[1]}（${R[3]}色）${i === 5 && t > 4.5 ? '→ 溶けた' : dis ? '→ 熱水に溶けた' : ''}`, 10, H - 60, { size: 13, b: 1 });
    g.text(R[4], 10, H - 38, { size: 12 });
    g.text(R[5], 10, H - 16, { size: 11, col: c.mut });
  }
};

A('muki-f3', {
  t: 'スズと鉛：なぜ Sn²⁺ は還元剤で PbO₂ は酸化剤なのか、なぜ鉛は沈殿をつくりやすいのか',
  sims: [SIM_INERT, SIM_PB],
  b: `
<h4>14族の下の方では +2 が安定になる</h4>
<p>Sn と Pb は C・Si と同じ 14族で、価電子は 4 個（ns<sup>2</sup>np<sup>2</sup>）です。下へ行くほど金属性が強くなり、Sn・Pb は金属です。C・Si は 4 個の価電子をすべて使って +4 になりますが、下の元素ほど s 電子の 2 個が結合に使われにくくなります。その結果、p 電子 2 個だけを失った +2 が安定になっていきます。</p>
<div class="key"><b>Sn は +4、Pb は +2 がより安定</b><br>
⇒ «Sn^2+» は安定な +4 になろうとして電子を出す<b>還元剤</b>です（«Sn^2+ → Sn^4+ + 2e^-»）。<br>
⇒ «PbO2»（Pb は +4）は安定な +2 になろうとして電子を奪う<b>強い酸化剤</b>です（«PbO2 + 4H^+ + 2e^- → Pb^2+ + 2H2O»）。«PbO2» は褐色（黒褐色）の固体です。</div>
<sim0>
<div class="uni"><b>不活性電子対効果</b>：Pb の 6s 電子は核の近くまで入り込み、そのうえ 4f・5d 電子による遮へいが弱く（ランタノイド収縮）、さらに相対論効果で 6s 軌道が縮んで安定化します。そのため 6s 電子は取りにくく、第三＋第四イオン化エネルギーの和は Sn 6873、Pb 7164 kJ/mol と、下の Pb のほうが大きくなります。原子が大きい Pb は結合も弱いので、結合を 2 本増やして得られるエネルギーでは、s 電子を使う代価を払いきれません。これが電位の差（Sn<sup>4+</sup>/Sn<sup>2+</sup> は +0.15 V、PbO<sub>2</sub>/Pb<sup>2+</sup> は +1.46 V）として表れます。</div>
<div class="eq">«Sn + 2HCl → SnCl2 + H2»<br>«Sn^2+ + 2Fe^3+ → Sn^4+ + 2Fe^2+»<br>«PbO2 + 4HCl → PbCl2 + Cl2 + 2H2O»</div>
<p>Sn を希塩酸に溶かすと «SnCl2» ができ、«SnCl4» にはなりません。H<sup>+</sup>/H<sub>2</sub>（0 V）は Sn（−0.14 V）を +2 にはできますが、+0.15 V の «Sn^4+/Sn^2+» より低いので、Sn<sup>2+</sup> を +4 まで酸化する力がないからです。«SnCl2» は «Fe^3+» を «Fe^2+» に還元します。ニトロベンゼンの還元にも Sn と濃塩酸を使います（«2C6H5NO2 + 3Sn + 14HCl → 2C6H5NH3Cl + 3SnCl4 + 4H2O»）。生じたアニリン塩酸塩に NaOH を加えると、アニリンが遊離します。</p>
<p>スズ石の主成分は «SnO2»（Sn は安定な +4）で、«SnO2 + 2C → Sn + 2CO» と炭素で還元します。鉛の鉱石は方鉛鉱 «PbS»（Pb は安定な +2）です。</p>
<h4>鉛は沈殿をつくりやすい</h4>
<sim1>
<ul><li><b>«PbCl2»（白）・«PbI2»（黄）</b>：どちらも熱水に溶けます（«PbCl2» の溶解度は 20℃ で約 1 g/100 g 水、100℃ で約 3 g）。«PbI2» の熱い溶液を冷やすと、金色の結晶が析出します。</li>
<li><b>«PbSO4»（白）・«PbCrO4»（黄）</b>：«PbCrO4» は «Pb^2+» の確認に使います。</li>
<li><b>«PbS»（黒）</b>：$K_{sp}\\approx10^{-28}$ と非常に小さいので、[S<sup>2−</sup>] の少ない酸性でも沈殿します。黒いのは、バンドギャップが約 0.4 eV と小さく、可視光をすべて吸収するからです（ZnS は約 3.7 eV で白、CdS は約 2.4 eV で黄）。</li>
<li><b>«Pb(OH)2»（白）</b>：両性なので、過剰の NaOH では «[Pb(OH)4]^2-» になって溶けます。NH<sub>3</sub> 水では «OH^-» が足りず、«Pb^2+» はアンミン錯イオンもつくらないので、沈殿が残ります。</li></ul>
<p><b>鉛が希塩酸・希硫酸に溶けにくい理由</b>：Pb の $E^\\circ=-0.13$ V は H<sub>2</sub> より低いので本来は溶けるはずですが、生じた «PbCl2・PbSO4» が表面を覆って反応が止まります（不動態とは別の現象です）。酸化力があり、«Pb(NO3)2» が水によく溶ける<b>希硝酸</b>なら溶けます：«3Pb + 8HNO3 → 3Pb(NO3)2 + 2NO + 4H2O»。</p>
<h4>鉛蓄電池：PbSO<sub>4</sub> が溶けないから充電できる</h4>
<div class="eq">負極　«Pb + SO4^2- → PbSO4 + 2e^-»<br>正極　«PbO2 + 4H^+ + SO4^2- + 2e^- → PbSO4 + 2H2O»<br>全体　«Pb + PbO2 + 2H2SO4 → 2PbSO4 + 2H2O»</div>
<p>放電すると、+0 の Pb と +4 の «PbO2» がどちらも安定な +2 になり、難溶性の «PbSO4» として電極の表面に付きます。«PbSO4» は溶けずにその場に残るので、充電すると元に戻ります。起電力は $1.69-(-0.36)\\approx2.05$ V で、約 2.0 V です（マンガン乾電池 1.5 V、ニッケル水素電池 1.2 V、リチウムイオン電池 3.7 V）。</p>
<p><b>質量の変化</b>：電子 2 mol で、負極は Pb → «PbSO4» で SO<sub>4</sub> の 96 g 増えます。電子 1 mol あたりでは 48 g です。正極は «PbO2»（239）→ «PbSO4»（303）で 64 g 増えるので、電子 1 mol あたり 32 g です。電解液では «H2SO4» が電子 1 mol あたり 1 mol 消費され、水ができるので、希硫酸の濃度（密度）は小さくなります。</p>
<h4>スズ・鉛の利用</h4>
<p><b>ブリキ</b>（鋼板にスズめっき）：Sn（−0.14 V）は Fe（−0.44 V）より酸化されにくいので、傷がなければ鉄を守り、缶詰の内面などに使われます。しかし傷がついて Fe が露出すると、Fe のほうが先に酸化されて、かえって腐食が速く進みます（トタンとは逆です）。<b>はんだ</b>は Sn と Pb の合金で、共晶組成（Sn 約 63％）では融点が 183℃ と低くなります。現在は Pb の毒性を避け、Sn に Ag・Cu を加えた無鉛はんだが主流です。<b>青銅</b>は Cu と Sn の合金で、硬く、さびにくい性質があります。<b>Pb</b> は原子番号 82 で電子が多く、密度も約 11 g/cm³ と大きいので、X 線や γ 線を強く吸収し、遮へい材に使われます。</p>
<h4>試験での使い方</h4>
<ul><li>「Sn は +4、Pb は +2 が安定」の 1 行から、«SnCl2» は還元剤、«PbO2» は酸化剤、Sn と希塩酸では «SnCl2» と導く。</li>
<li>鉛の沈殿の色：«PbCl2» 白（熱水に溶ける）、«PbI2・PbCrO4» 黄、«PbSO4» 白、«PbS» 黒。</li>
<li>鉛蓄電池の質量変化は、負極 +48 g、正極 +32 g（電子 1 mol あたり）。«H2SO4» は電子と同じ物質量が減る。</li>
<li>ブリキ（Sn）とトタン（Zn）の違いは、Fe とのイオン化傾向の大小で説明する。</li></ul>`
});
})();
