/* 化学：くわしい解説（riron・後半：溶液とコロイド〜＋α） */
(() => {
/* ---- 共通の小道具 ---- */
const A = (g, a, f) => { g.ctx.save(); g.ctx.globalAlpha = a; f(); g.ctx.restore(); };
const cl = (x, a, b) => Math.max(a, Math.min(b, x));
const gs = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
const clip = (g, x, y, w, h, f) => { const k = g.ctx; k.save(); k.beginPath(); k.rect(x, y, w, h); k.clip(); f(); k.restore(); };
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const fe = (x, d = 1) => { if (!x) return '0'; const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9); if (e >= -2 && e < 4) return x.toFixed(Math.max(0, d - e)); return (x / 10 ** e).toFixed(d) + '×10' + String(e).split('').map(ch => SUP[ch]).join(''); };
/* でたらめに揺れる粒子 */
const jig = (q, dt, amp) => { q.vx = (q.vx + gs() * amp) * .9; q.vy = (q.vy + gs() * amp) * .9; q.x += q.vx * dt; q.y += q.vy * dt; };
const box = (q, x0, x1, y0, y1) => { if (q.x < x0) { q.x = x0; q.vx = Math.abs(q.vx); } if (q.x > x1) { q.x = x1; q.vx = -Math.abs(q.vx); } if (q.y < y0) { q.y = y0; q.vy = Math.abs(q.vy); } if (q.y > y1) { q.y = y1; q.vy = -Math.abs(q.vy); } };
/* 再現できる乱数 */
const rnd = (a, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 17.3) * 43758.5453; return x - Math.floor(x); };

/* ================= 溶液とコロイド ================= */
PDEEP.add('riron-u8', {
  t: 'なぜ溶質の種類ではなく「粒子の数」で沸点・凝固点・浸透圧が決まり、コロイドは光を散らすのか',
  sims: [{
    h: 250, cap: '中央の点線が半透膜。小さい点（溶媒）は膜を通れるが、大きい点（溶質）は通れない。液面差による圧力が $\\Pi=cRT$ に等しくなると正味の移動が止まる。濃度や温度を上げると液面差が大きくなる（高さは縮めて描いてある）。',
    params: [{ k: 'c', l: '濃度 $c$', min: .002, max: .02, step: .002, v: .01, u: 'mol/L' }, { k: 'T', l: '温度 $T$', min: 280, max: 360, step: 10, v: 300, u: 'K' }],
    init(g) {
      const s = g.state, x0 = 14, x1 = Math.min(212, g.W - 128), xm = (x0 + x1) / 2, yb = g.H - 18; s.P = [];
      for (let i = 0; i < 44; i++) s.P.push({ x: x0 + 4 + Math.random() * (x1 - x0 - 8), y: yb - 4 - Math.random() * 80, vx: 0, vy: 0, k: 0 });
      const n = 3 + Math.round(g.p.c * 500);
      for (let i = 0; i < n; i++) s.P.push({ x: xm + 8 + Math.random() * (x1 - xm - 16), y: yb - 8 - Math.random() * 70, vx: 0, vy: 0, k: 1 });
    },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, x0 = 14, x1 = Math.min(212, W - 128), xm = (x0 + x1) / 2, yb = H - 18, top = 24;
      const Pi = p.c * 8.31 * p.T, heq = Math.min(100, Pi * 1.6), tt = g.t % 12, h = heq * (1 - Math.exp(-tt / 2)), y0 = yb - 112, yL = y0 + h / 2, yR = y0 - h / 2;
      A(g, .2, () => { g.rect(x0, yL, xm - x0, yb - yL, c.a2); g.rect(xm, yR, x1 - xm, yb - yR, c.a2); });
      A(g, .1, () => g.rect(xm, yR, x1 - xm, yb - yR, c.acc));
      g.line(x0, top, x0, yb, c.ink, 2); g.line(x1, top, x1, yb, c.ink, 2); g.line(x0, yb, x1, yb, c.ink, 2);
      g.line(xm, top + 8, xm, yb, c.mut, 2, [4, 3]);
      g.line(x0, yL, xm, yL, c.a2, 2); g.line(xm, yR, x1, yR, c.a2, 2);
      const dt = Math.min(g.dt, .05);
      for (const q of s.P) {
        jig(q, dt, q.k ? 16 : 40);
        const lo = q.k ? xm + 7 : x0 + 3, hi = q.k ? x1 - 7 : x1 - 3, yt = (q.x < xm ? yL : yR) + (q.k ? 7 : 3);
        box(q, lo, hi, yt, yb - (q.k ? 7 : 3));
      }
      for (const q of s.P) if (!q.k) g.circle(q.x, q.y, 2.5, c.a2);
      for (const q of s.P) if (q.k) g.circle(q.x, q.y, 5.5, c.acc, c.ink, 1);
      const f = heq > 0 ? (heq - h) / heq : 0;
      g.text(f > .06 ? '水が溶液側へ移動中' : '出入りがつり合った', x0, 14, { size: 12, b: 1, col: f > .06 ? c.a2 : c.ok });
      if (f > .06) g.arrow(xm - 18, yb - 44, xm + 6 + 26 * f, yb - 44, c.fc, 2.5);
      const bx = x1 + 9; g.line(xm, yL, bx + 3, yL, c.mut, 1, [2, 3]);
      if (h > 3) { g.line(bx, yR, bx, yL, c.ink, 1.5); g.line(bx - 3, yR, bx + 3, yR, c.ink, 1.5); g.line(bx - 3, yL, bx + 3, yL, c.ink, 1.5); g.text('h', bx + 5, (yL + yR) / 2 + 4, { size: 12, b: 1 }); }
      const px = x1 + 24;
      g.text('Π = cRT', px, 44, { b: 1 });
      g.text(`= ${Pi.toFixed(1)} kPa`, px, 62, { size: 12 });
      g.text(`水柱 約${(Pi / 9.8).toFixed(1)} m`, px, 80, { size: 12, col: c.mut });
      g.circle(px + 5, 112, 2.5, c.a2); g.text('溶媒：通る', px + 14, 116, { size: 11 });
      g.circle(px + 5, 134, 5.5, c.acc, c.ink, 1); g.text('溶質：通れない', px + 14, 138, { size: 11 });
      g.text('純水', (x0 + xm) / 2, H - 4, { al: 'center', size: 11, col: c.mut }); g.text('溶液', (xm + x1) / 2, H - 4, { al: 'center', size: 11, col: c.mut });
    }
  }, {
    h: 240, cap: '青：純水、橙：溶液の蒸気圧曲線（ラウールの法則で純水の $x_A$ 倍）。1 atm の線と交わる温度が沸点。動く縦線は各温度での蒸気圧降下 $\\Delta P$。$\\Delta T_b$ は $K_b\\,i\\,m$（$K_b=0.515$）とほぼ一致する。',
    params: [{ k: 'm', l: '質量モル濃度 $m$', min: .2, max: 2, step: .1, v: 1, u: 'mol/kg' }, { k: 'i', l: '溶質1個から生じる粒子数 $i$', min: 1, max: 3, step: 1, v: 2 }],
    draw(g) {
      const { W, H, p, c } = g, a = 40660 / 8.314, T0 = 373.15, xA = 1 / (1 + p.i * p.m * .018015);
      const P = t => 101.3 * Math.exp(-a * (1 / (t + 273.15) - 1 / T0)), Tb = 1 / (1 / T0 + Math.log(xA) / a) - 273.15;
      const o = { x: 40, y: 38, w: W - 54, h: H - 64, xmin: 96, xmax: 106, ymin: 75, ymax: 125 };
      const G = g.axes(o);
      g.text('蒸気圧 kPa', 4, 30, { size: 11, col: c.mut });
      for (let t = 98; t <= 104; t += 2) g.text(t + '', G.X(t), o.y + o.h + 14, { al: 'center', size: 11, col: c.mut });
      g.text('℃', o.x + o.w, o.y + o.h + 14, { al: 'right', size: 11, col: c.mut });
      g.line(o.x, G.Y(101.3), o.x + o.w, G.Y(101.3), c.mut, 1, [5, 4]); g.text('1atm', o.x - 3, G.Y(101.3) + 4, { al: 'right', size: 11, col: c.mut });
      clip(g, o.x, o.y, o.w, o.h, () => {
        const p1 = [], p2 = []; for (let i = 0; i <= 80; i++) { const t = 96 + 10 * i / 80; p1.push([G.X(t), G.Y(P(t))]); p2.push([G.X(t), G.Y(xA * P(t))]); }
        g.poly(p1, c.a2, 2.5); g.poly(p2, c.acc, 2.5);
      });
      g.line(G.X(100), G.Y(101.3), G.X(100), o.y + o.h, c.a2, 1, [3, 3]); g.line(G.X(Tb), G.Y(101.3), G.X(Tb), o.y + o.h, c.acc, 1, [3, 3]);
      g.circle(G.X(100), G.Y(101.3), 4, c.a2); g.circle(G.X(Tb), G.Y(101.3), 4, c.acc);
      g.arrow(G.X(100), o.y + o.h - 10, G.X(Tb), o.y + o.h - 10, c.ink, 1.5);
      const tc = 96.5 + (g.t * 1.1) % 9, X = G.X(tc), y1 = G.Y(P(tc)), y2 = G.Y(xA * P(tc));
      g.line(X, o.y, X, o.y + o.h, c.line, 1);
      g.line(X + 6, y1, X + 6, y2, c.ink, 1.5); g.circle(X, y1, 3.5, c.a2); g.circle(X, y2, 3.5, c.acc);
      g.text(`ΔTb = ${(Tb - 100).toFixed(2)} K（Kb·i·m = ${(.515 * p.i * p.m).toFixed(2)} K）`, W - 8, 14, { al: 'right', size: 12, b: 1 });
      g.text(`ΔP = ${(P(tc) * (1 - xA)).toFixed(1)} kPa（蒸気圧の ${((1 - xA) * 100).toFixed(1)}%）`, W - 8, 30, { al: 'right', size: 11, col: c.mut });
    }
  }, {
    h: 250, cap: '上：横から光を当てると、コロイド溶液だけ光の通り道が光って見える（チンダル現象）。下：コロイド粒子のブラウン運動（細い点は水分子）。直径を変えると、散乱の強さ（$d^6$ に比例）とゆれの激しさ（小さいほど激しい）が変わる。',
    params: [{ k: 'd', l: '粒子の直径 $d$', min: 1, max: 100, step: 1, v: 30, u: 'nm' }],
    init(g) { const s = g.state; s.x = g.W / 2; s.y = 196; s.tr = []; s.m = []; for (let i = 0; i < 40; i++) s.m.push({ x: 16 + Math.random() * (g.W - 32), y: 140 + Math.random() * (g.H - 152), vx: gs() * 90, vy: gs() * 90 }); },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, rel = (p.d / 100) ** 6, br = cl(1 + Math.log10(rel) / 12, 0, 1);
      const bw = (W - 50) / 2, by = 22, bh = 80, yb = 60, bx1 = 28, bx2 = 28 + bw + 12;
      g.rect(4, yb - 6, 16, 12, c.ng); A(g, .4, () => g.line(20, yb, W - 6, yb, c.ng, 1, [3, 4]));
      [[bx1, '真の溶液（食塩水）', 0], [bx2, 'コロイド溶液', 1]].forEach(([bx, lab, col]) => {
        A(g, .13, () => g.rect(bx, by, bw, bh, c.a2));
        g.poly([[bx, by - 8], [bx, by + bh], [bx + bw, by + bh], [bx + bw, by - 8]], c.ink, 1.5);
        g.text(lab, bx + bw / 2, by + bh + 14, { al: 'center', size: 11, col: c.mut });
        if (col && br > 0) {
          A(g, .5 * br, () => g.rect(bx + 1, yb - 5, bw - 2, 10, c.acc));
          for (let i = 0; i < 16; i++) if (Math.random() < br) { const x = bx + 3 + Math.random() * (bw - 6); A(g, br, () => g.circle(x, yb + gs() * 3, 1.7, c.acc)); }
        }
      });
      const t0 = 134, r = cl(2 + p.d / 7, 3, 16), dt = Math.min(g.dt, .05), sg = 45 * Math.sqrt(dt / p.d);
      g.rect(10, t0, W - 20, H - t0 - 4, null, c.line);
      for (const q of s.m) { q.x += q.vx * dt; q.y += q.vy * dt; box(q, 13, W - 13, t0 + 3, H - 7); g.circle(q.x, q.y, 1.4, c.mut); }
      s.x = cl(s.x + gs() * sg, 14 + r, W - 14 - r); s.y = cl(s.y + gs() * sg, t0 + 4 + r, H - 8 - r);
      s.tr.push([s.x, s.y]); if (s.tr.length > 160) s.tr.shift();
      A(g, .6, () => g.poly(s.tr, c.a2, 1));
      g.circle(s.x, s.y, r, c.a2, c.ink, 1);
      g.text('ブラウン運動', 16, t0 + 15, { size: 11, b: 1 });
      g.text(`散乱の強さ ${fe(rel)}（100 nm を1）`, W - 16, t0 + 15, { al: 'right', size: 11, col: c.mut });
    }
  }],
  b: `
<h4>出発点：溶液では溶媒分子の「割合」が減る</h4>
<p>溶質が溶けると、液面にいる溶媒分子の割合（モル分率 $x_A$）が減ります。蒸発できるのは溶媒分子だけなので、蒸発の速さも $x_A$ 倍になり、つり合う蒸気圧も $x_A$ 倍になります（ラウールの法則）。</p>
<div class="eq">$P=x_AP^{*},\\qquad \\Delta P=x_BP^{*}$</div>
<p>$\\Delta P$ は溶質の<b>種類によらず</b>、溶質粒子の割合 $x_B$ だけで決まります。NaCl は Na<sup>+</sup> と Cl<sup>−</sup> の2粒子、CaCl<sub>2</sub> は3粒子と数えるのはこのためです（0.10 mol/kg なら凝固点は CaCl<sub>2</sub> が最も低い）。酢酸はベンゼン中で水素結合により2分子会合し、粒子数が半分になるので、見かけの分子量は 60×2≒120 になります。</p>
<sim1>
<div class="key">沸点上昇・凝固点降下・浸透圧はすべて「溶媒は溶液の中にいるほうが安定（蒸気圧が下がる）」ことの言い換えです。だから3つとも<b>全溶質粒子の数</b>に比例し、種類によりません。<br>
・沸点：蒸気圧が下がった分、大気圧に届く温度が上がる<br>
・凝固点：液体が安定になった分、固体とつり合う温度が下がる<br>
・浸透：純溶媒側の溶媒のほうが「出ていきたがる」ので溶液側へ流れる</div>
<div class="uni"><b>化学ポテンシャルで導く</b> 溶液中の溶媒の化学ポテンシャル（1 mol あたりのギブスエネルギー）は $\\mu_A=\\mu_A^{*}+RT\\ln x_A$ で、混ざってエントロピーが増えた分だけ純溶媒より低くなります。沸点では液体と気体の $\\mu$ が等しいので、これを解いて $x_B\\ll1$ で近似すると
$\\displaystyle \\Delta T_b=\\frac{RT_b^{2}M_A}{\\Delta_{\\mathrm{vap}}H}\\,m$。
水では $\\frac{8.31\\times373^2\\times0.0180}{40.7\\times10^3}\\approx0.51$ K·kg/mol となり、表の $K_b=0.515$ とほぼ一致します。融解熱 6.0 kJ/mol と 273 K を使えば $K_f\\approx1.86$。融解熱が小さいので $K_f>K_b$ なのです。<br>
<b>浸透圧</b>：溶液に余分な圧力 $\\Pi$ をかけると溶媒の $\\mu$ は $V_m\\Pi$ 上がります。純溶媒とつり合う条件は $V_m\\Pi=-RT\\ln x_A\\approx RTx_B\\approx RT\\frac{n_B}{n_A}$。$n_AV_m=V$ とおけば $\\Pi V=n_BRT$（ファントホッフの法則）。気体の式と同じ形なのは、どちらも粒子の「散らばりたがり」（エントロピー）が原因だからです。</div>
<h4>浸透：なぜ溶液側へ流れ、温めると液面差が増えるのか</h4>
<p>膜を通れるのは溶媒分子だけで、膜に当たる溶媒分子は純溶媒側のほうが多いので、正味では<b>純溶媒側→溶液側</b>へ移ります。液面差の圧力が浸透圧と等しくなると止まります。$\\Pi=cRT$ は $T$ に比例するので、温めると液面差は大きくなります。溶液側を $\\Pi$ より大きい圧力で押すと水が逆に押し出されます（逆浸透）。押し続けると溶液が濃くなって $\\Pi$ が増え、圧力差と等しくなったところで止まります。</p>
<sim0>
<h4>冷却曲線・密閉容器・減圧沸騰・再結晶</h4>
<ul><li>溶液が凍るとき氷になるのは<b>溶媒だけ</b>。残りの溶液が濃くなるので凝固点が下がり続け、グラフが右下がりになります。凝固点は直線部を左へ延ばして読みます。凝固前に温度が凝固点より下がるのは過冷却で、結晶の核ができると凝固熱で温度が上がります。</li>
<li>純水とスクロース水溶液を密閉容器に置くと、蒸気圧の高い純水から蒸発した水が溶液側で凝縮し続けます。</li>
<li>$\\Delta T_b=8$ K の溶液が 90℃ で沸騰する圧力では純水は 82℃ で沸騰するので、圧力＝82℃の水の蒸気圧です。</li>
<li>再結晶：KNO<sub>3</sub> は溶解度の温度変化が大きく、少量の NaCl は冷やしても飽和に達しないので溶液に残ります。</li></ul>
<h4>気体の溶解：ヘンリーの法則の根拠</h4>
<p>溶けこむ速さは液面に当たる気体分子の数＝分圧 $P$ に比例し、出ていく速さは溶けている濃度に比例します。つり合うと $c=kP$。物質量は $P$ に比例しますが、その圧力で測った体積 $V=nRT/P$ は変わりません。NH<sub>3</sub> や HCl は水と反応（電離）して別の粒子になるので成り立ちません。気体の溶解は分子間力で安定化する発熱変化で、飛び回れなくなるのでエントロピーは減ります。$\\Delta G=\\Delta H-T\\Delta S$ の $-T\\Delta S$（正）が高温ほど大きく効くので、温めると溶けにくくなります。</p>
<h4>コロイド：大きさ 1〜100 nm がすべてを決める</h4>
<p>直径 $10^{-9}$〜$10^{-7}$ m の粒子は、ろ紙の目は通るが半透膜は通れません（透析で小さいイオンを除ける）。光の波長に近いので光をよく散乱し（チンダル現象）、まわりの水分子の衝突が打ち消し合わないのでブラウン運動をします。</p>
<sim2>
<div class="uni"><b>散乱と凝析の理論</b> 波長より小さい粒子の散乱強度は直径の6乗に比例します（レイリー散乱 $I\\propto d^6/\\lambda^4$）。イオン（約 0.2 nm）と 10 nm のコロイドでは $50^6\\approx10^{10}$ 倍の差です。<br>
疎水コロイドは同符号に帯電し、まわりに反対符号のイオンの雲（電気二重層）をまとって反発し合います（だから電気泳動もする）。電解質を加えると雲が縮んで反発が届かなくなり、ファンデルワールス力でくっつきます（DLVO 理論）。凝析に必要な濃度は反対符号イオンの価数の約6乗に反比例するので（シュルツェ・ハーディの規則）、正コロイドの Fe(OH)<sub>3</sub> には Cl<sup>−</sup> より SO<sub>4</sub><sup>2−</sup> がはるかに効きます。</div>
<p>親水コロイド（タンパク質・デンプン）は水和水の層で安定なので、少量の電解質では沈まず、多量の電解質で水和水を奪うと沈みます（塩析）。親水コロイドで疎水コロイドを包むと凝析しにくくなります（保護コロイド：墨汁のにかわ）。セッケンは疎水基を内側に向けて集まりミセルをつくります。分散媒が気体ならエーロゾル（霧・煙）、液体中に固体なら懸濁液、液体なら乳濁液。流動性を失ったのがゲル、乾かしたのがキセロゲル（シリカゲル）です。</p>
<h4>試験での使い方</h4>
<ul><li>$\\Delta T=Km$、$\\Pi=cRT$ の濃度は<b>電離・会合後の粒子数</b>で数える</li>
<li>浸透の液面差：$\\Pi$＝液柱の圧力。溶媒が移動して濃度が変わることに注意</li>
<li>凝析は反対符号で価数の大きいイオン。塩析は親水コロイドに多量の電解質</li>
<li>ヘンリー：「その圧力で測った体積」は圧力によらず一定</li></ul>`
});

/* ================= 熱とエネルギー ================= */
PDEEP.add('riron-u9', {
  t: 'なぜ反応エンタルピーは経路によらず、吸熱反応でも自然に進むことがあるのか',
  sims: [{
    h: 250, cap: 'メタンの燃焼の2つの経路。直接燃える経路①も、いったん単体に分けてから CO₂ と H₂O をつくる経路②も、ΔH の合計は同じ（高さの差だけで決まる）。H₂O を気体にすると、凝縮熱 2×44 kJ の分だけ発熱量が小さくなる。',
    params: [{ k: 'ws', l: 'H₂O（0 液体・1 気体）', min: 0, max: 1, step: 1, v: 0 }],
    draw(g) {
      const { W, H, p, c } = g, Pp = p.ws ? -878 : -966, Po = p.ws ? -966 : -878, Y = e => 34 + (40 - e) * (H - 64) / 1040;
      const rx = [14, 104], ex = [124, 214], px = [W - 106, W - 8];
      g.line(rx[0], Y(-75), rx[1], Y(-75), c.ink, 3); g.line(ex[0], Y(0), ex[1], Y(0), c.ink, 3); g.line(px[0], Y(Pp), px[1], Y(Pp), c.ink, 3);
      g.line(px[0], Y(Po), px[1], Y(Po), c.mut, 1.5, [4, 3]);
      g.text('CH₄ + 2O₂', rx[0], Y(-75) - 6, { size: 11, b: 1 }); g.text('−75 kJ', rx[0], Y(-75) + 14, { size: 11, col: c.mut });
      g.text('C + 2H₂ + 2O₂（単体）', ex[0], Y(0) - 6, { size: 11, b: 1 }); g.text('0（基準）', ex[0], Y(0) + 14, { size: 11, col: c.mut });
      g.text(p.ws ? 'CO₂ + 2H₂O(気)' : 'CO₂ + 2H₂O(液)', px[0], Y(Pp) + (p.ws ? -6 : 15), { size: 11, b: 1 }); g.text(`${Pp}`, px[0] - 4, Y(Pp) + 4, { al: 'right', size: 11, b: 1 });
      g.text(p.ws ? '液体なら −966' : '気体なら −878', px[0] - 4, Y(Po) + 4, { al: 'right', size: 11, col: c.mut });
      const R = [(rx[0] + rx[1]) / 2, Y(-75)], E = [(ex[0] + ex[1]) / 2, Y(0)], P = [(px[0] + px[1]) / 2, Y(Pp)];
      g.line(R[0], R[1], P[0], P[1], c.a2, 1.5, [5, 4]); g.poly([R, E, P], c.acc, 1.5, null, [5, 4]);
      const tt = g.t % 9, dH = Pp + 75, lerp = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      let pos, sum, col, mv = true;
      if (tt < 4) { const f = Math.min(1, tt / 3.2); mv = f < 1; pos = lerp(R, P, f); sum = dH * f; col = c.a2; }
      else { const f = Math.min(1, (tt - 4) / 4); col = c.acc; mv = f < 1; if (f < .3) { pos = lerp(R, E, f / .3); sum = 75 * f / .3; } else { pos = lerp(E, P, (f - .3) / .7); sum = 75 + (Pp) * (f - .3) / .7; } }
      g.circle(pos[0], pos[1], 7, col, c.ink, 1);
      if (mv) g.text(`${sum > 0 ? '+' : ''}${sum.toFixed(0)}`, pos[0] + 10, pos[1] + 4, { size: 12, b: 1, col });
      const ty = H - 56;
      g.text(`① 直接：ΔH = ${dH} kJ`, 14, ty, { size: 12, b: 1, col: c.a2 });
      g.text(`② +75（単体へ）${Pp}（生成）`, 14, ty + 18, { size: 12, b: 1, col: c.acc });
      g.text(`　 = ${dH} kJ`, 14, ty + 34, { size: 12, b: 1, col: c.acc });
    }
  }, {
    h: 250, cap: '$\\Delta G=\\Delta H-T\\Delta S$ を温度の関数として描いた。緑の範囲（$\\Delta G<0$）で自発的に進む。初期値はアンモニア合成に近い値（$\\Delta H<0,\\ \\Delta S<0$）で、低温でだけ自発的。符号の組み合わせを変えて4通りを確かめよう。',
    params: [{ k: 'dH', l: '$\\Delta H$', min: -100, max: 100, step: 10, v: -90, u: 'kJ' }, { k: 'dS', l: '$\\Delta S$', min: -300, max: 300, step: 20, v: -200, u: 'J/K' }],
    draw(g) {
      const { W, H, p, c } = g, o = { x: 40, y: 40, w: W - 54, h: H - 66, xmax: 1000, ymin: -400, ymax: 400 }, G = g.axes({ ...o, xl: 'T [K]' });
      const dG = T => p.dH - T * p.dS / 1000;
      A(g, .1, () => g.rect(o.x, G.Y(0), o.w, G.Y(-400) - G.Y(0), c.ok));
      g.text('ΔG [kJ]', 4, 34, { size: 11, col: c.mut });
      g.text('ΔG < 0：自発的', o.x + o.w - 4, o.y + o.h - 6, { al: 'right', size: 11, col: c.ok });
      g.text('ΔG > 0：進まない', o.x + o.w - 4, o.y + 14, { al: 'right', size: 11, col: c.ng });
      clip(g, o.x, o.y, o.w, o.h, () => { for (let i = 0; i < 100; i++) { const t1 = i * 10, t2 = t1 + 10, v = dG(t1 + 5); g.line(G.X(t1), G.Y(dG(t1)), G.X(t2), G.Y(dG(t2)), v < 0 ? c.ok : c.ng, 3); } });
      if (p.dS) { const Ts = p.dH * 1000 / p.dS; if (Ts > 0 && Ts < 1000) { g.circle(G.X(Ts), G.Y(0), 4, c.ink); g.text(`${Ts.toFixed(0)} K`, G.X(Ts), G.Y(0) + 15, { al: 'center', size: 11, b: 1 }); } }
      const T = (g.t * 110) % 1000, v = dG(T);
      g.line(G.X(T), o.y, G.X(T), o.y + o.h, c.line, 1);
      if (v > -400 && v < 400) g.circle(G.X(T), G.Y(v), 5, c.fc);
      g.text(`T = ${T.toFixed(0)} K：ΔG = ${v.toFixed(0)} kJ → ${v < 0 ? '自発的に進む' : '進まない'}`, 8, 16, { size: 12, b: 1, col: v < 0 ? c.ok : c.ng });
    }
  }, {
    h: 230, cap: '発熱反応の温度変化。熱は測定中も逃げ続けるので、実測の最高温度は真の温度上昇（10 K）より低い。後半の直線部分を混合した時刻（$t=0$）まで延ばすと、「一瞬で反応し、熱が逃げなかった」場合の値に近づく。',
    params: [{ k: 'k', l: '熱の逃げやすさ', min: 0, max: 6, step: 1, v: 3 }],
    draw(g) {
      const { W, H, p, c } = g, k = p.k * .0008, tau = 10, Q = 10, T = [0];
      for (let t = 0; t < 300; t++) { let x = T[t]; for (let j = 0; j < 4; j++) { const tm = t + j / 4; x += ((Q / tau) * Math.exp(-tm / tau) - k * x) / 4; } T.push(x); }
      const o = { x: 34, y: 34, w: W - 46, h: H - 60, xmax: 300, ymax: 12 }, G = g.axes({ ...o, xl: 't [s]', yl: '温度上昇 K' });
      g.line(o.x, G.Y(10), o.x + o.w, G.Y(10), c.ok, 1, [5, 4]); g.text('真の値 10 K', o.x + o.w, G.Y(10) - 4, { al: 'right', size: 11, col: c.ok });
      const tc = Math.min(300, (g.t % 10) * 45), pts = []; for (let t = 0; t <= tc; t++) pts.push([G.X(t), G.Y(T[t])]);
      g.poly(pts, c.fc, 2.5);
      let mx = 0, tm = 0; T.forEach((v, i) => { if (v > mx) { mx = v; tm = i; } });
      const m = (T[300] - T[150]) / 150, b0 = T[150] - m * 150;
      if (tc >= 300) {
        g.line(G.X(0), G.Y(b0), G.X(300), G.Y(b0 + m * 300), c.acc, 1.5, [6, 4]); g.circle(G.X(0), G.Y(b0), 5, c.acc);
        g.circle(G.X(tm), G.Y(mx), 4, c.a4);
        g.text(`外挿 ${b0.toFixed(1)} K`, G.X(0) + 8, G.Y(b0) + 16, { size: 12, b: 1, col: c.acc });
      }
      g.text(`実測の最高 ${mx.toFixed(1)} K　外挿 ${b0.toFixed(1)} K`, W - 8, 16, { al: 'right', size: 12, b: 1 });
    }
  }],
  b: `
<h4>ΔH は「系の持ち物」の変化</h4>
<p>エンタルピー $H$ は物質がもつエネルギーの量で、温度・圧力・物質の種類と状態だけで決まる<b>状態量</b>です。発熱反応では系の $H$ が減り、減った分が熱として外へ出るので $\\Delta H<0$。符号は「系から見た」向きです。−1630 kJ と −930 kJ では、値は −1630 kJ のほうが小さく、発熱量は大きいことに注意します。</p>
<div class="uni"><b>なぜ定圧の反応熱が ΔH なのか</b> 熱力学第一法則 $\\Delta U=q+w$。定圧で体積が $\\Delta V$ 変わると系は $w=-P\\Delta V$ の仕事をされるので、$q_p=\\Delta U+P\\Delta V=\\Delta(U+PV)$。$H=U+PV$ と定義すれば $q_p=\\Delta H$。ビーカーの中はほぼ定圧なので、測る熱がそのまま $\\Delta H$ です。</div>
<div class="key">ヘスの法則は「$H$ が状態量である」ことそのものです。山の高さの差が登る道によらないように、最初と最後の物質が同じなら $\\Delta H$ は経路によりません。逆に、途中で H<sub>2</sub> を使って H<sub>2</sub>O ができる経路のように<b>全体の反応式が違えば</b>、値は等しくなりません。</div>
<h4>3つの計算式の向きがちがう理由</h4>
<p>エネルギー図の「基準の高さ」をどこに置くかの違いです。</p>
<ul><li><b>生成エンタルピー</b>：基準は単体（高さ 0）。反応物→単体→生成物とたどるので「生成物 − 反応物」。安定な単体が 0 なのは、そこを基準にしたからです。</li>
<li><b>燃焼エンタルピー</b>：基準は燃焼生成物（CO<sub>2</sub>, H<sub>2</sub>O）。反応物→燃焼生成物→生成物とたどるので「反応物 − 生成物」。</li>
<li><b>結合エネルギー</b>：基準はばらばらの気体原子（一番上）。反応物の結合を切る（+）→生成物の結合をつくる（−）ので「反応物 − 生成物」。結合エネルギーは<b>気体分子</b>の値なので、H<sub>2</sub>O(液) が出てきたら蒸発エンタルピー（44 kJ/mol）で気体に直します。</li></ul>
<sim0>
<p>例：CH<sub>4</sub> −75、CO<sub>2</sub> −394、H<sub>2</sub>O(液) −286 kJ/mol から $\\Delta H=(-394)+2(-286)-(-75)=-891$ kJ。水を気体（−242）とすると −803 kJ で、凝縮熱の分だけ絶対値が小さくなります。</p>
<h4>中和・状態変化・格子エネルギー</h4>
<ul><li>強酸・強塩基は完全に電離しているので、実際の反応はどれも H<sup>+</sup> + OH<sup>−</sup> → H<sub>2</sub>O。だから種類によらず生成する水 1 mol あたり約 −56.5 kJ。酢酸では電離（吸熱）にエネルギーが使われるので、発熱量が少し小さくなります。</li>
<li>融解・蒸発・昇華は粒子間の引力を断ち切る変化なので $\\Delta H>0$（$H$ は 固体 &lt; 液体 &lt; 気体）。</li>
<li>NaCl の格子エネルギーは直接測れないので、ボルン・ハーバーサイクルで Na の昇華 107 ＋ イオン化 496 ＋ ½Cl<sub>2</sub> の解離 122 − 電子親和力 349 ＋ 生成の逆 411 ＝ 787 kJ/mol と求めます。</li></ul>
<h4>実験：なぜ温度を外挿するのか</h4>
<p>熱は測定中も周囲へ逃げ続けるので、実測の最高温度は本当の値より低くなります。冷えていく直線部分を混合した時刻まで延ばせば、熱が逃げなかった場合の温度上昇がわかり、これを $Q=mc\\Delta t$ に使います。</p>
<sim2>
<h4>自然に進むかを決めるのは ΔG</h4>
<p>硝酸アンモニウムの溶解は吸熱なのに自然に進みます。決め手は散らばり具合＝エントロピー $S$ です。</p>
<div class="uni"><b>ΔG = ΔH − TΔS の由来</b> 自然な変化では、系と周囲を合わせたエントロピーが増えます（第二法則）。系が熱 $\\Delta H$ を出すと、温度 $T$ の周囲のエントロピーは $-\\Delta H/T$ 増えるので
$\\Delta S_{\\mathrm{total}}=\\Delta S-\\dfrac{\\Delta H}{T}>0\\iff\\Delta H-T\\Delta S<0$。
この左辺が $\\Delta G$ です。$\\Delta G=0$ は進む駆動力がない＝平衡状態。$S=k\\ln W$（$W$ は粒子の並び方の数）なので、固体→液体→気体、溶解、分子数の増加で $S$ は増えます。</div>
<sim1>
<ul><li>$\\Delta H<0,\\ \\Delta S<0$（NH<sub>3</sub> 合成）：$T$ が小さいほど $-T\\Delta S$ の不利が小さく、低温で自発的</li>
<li>$\\Delta H>0,\\ \\Delta S>0$（NH<sub>4</sub>NO<sub>3</sub> の溶解）：$T\\Delta S$ が $\\Delta H$ を上回れば自発的</li></ul>
<p>逆反応の活性化エネルギーは生成物から山の頂上までの高さ $E_a-\\Delta H$（例：$100-(-40)=140$ kJ）です。</p>
<h4>光と化学反応</h4>
<p>ルミノール反応では、生成した分子が励起状態で生まれ、基底状態に戻るときに青い光を出します（化学発光）。ネオンサインは放電で原子を励起するだけで、反応は起きていません。TiO<sub>2</sub> はバンドギャップ約 3.2 eV で、$\\lambda=hc/E\\approx390$ nm 以下の紫外線を吸収し、生じた正孔が強い酸化力を示します（光触媒）。光合成は光のエネルギーを蓄える吸熱反応です。</p>
<h4>試験での使い方</h4>
<ul><li>生成エンタルピーは「生成物 − 反応物」、燃焼・結合エネルギーは「反応物 − 生成物」</li>
<li>結合エネルギーは気体で。液体があれば蒸発エンタルピーをはさむ</li>
<li>迷ったらエネルギー図を描き、基準からの高さで考える</li>
<li>自発性は $\\Delta G=\\Delta H-T\\Delta S<0$。温度は $T\\Delta S$ の項に効く</li></ul>`
});

/* ================= 電池と電気分解 ================= */
const EL = [
  { n: 'CuSO₄ 水溶液（Pt 電極）', note: 'SO₄²⁻ の S は最高酸化数 +6 → 水が酸化される', a: 'O₂', ae: '2H₂O → O₂ + 4H⁺ + 4e⁻', af: 1 / 4, at: 'g', k: 'Cu', ke: 'Cu²⁺ + 2e⁻ → Cu', kf: 1 / 2, kt: 'm', M: 63.5 },
  { n: 'NaCl 水溶液（C 電極）', note: 'Cl⁻ は酸化される・Na⁺ は還元されない', a: 'Cl₂', ae: '2Cl⁻ → Cl₂ + 2e⁻', af: 1 / 2, at: 'g', k: 'H₂', ke: '2H₂O + 2e⁻ → H₂ + 2OH⁻', kf: 1 / 2, kt: 'g' },
  { n: 'Na₂SO₄ 水溶液（Pt 電極）', note: '実質は水の電気分解（O₂ : H₂ = 1 : 2）', a: 'O₂', ae: '2H₂O → O₂ + 4H⁺ + 4e⁻', af: 1 / 4, at: 'g', k: 'H₂', ke: '2H₂O + 2e⁻ → H₂ + 2OH⁻', kf: 1 / 2, kt: 'g' },
  { n: 'AgNO₃ 水溶液（Pt 電極）', note: 'NO₃⁻ の N は最高酸化数 +5 → 水が酸化される', a: 'O₂', ae: '2H₂O → O₂ + 4H⁺ + 4e⁻', af: 1 / 4, at: 'g', k: 'Ag', ke: 'Ag⁺ + e⁻ → Ag', kf: 1, kt: 'm', M: 108 },
  { n: 'CuSO₄ 水溶液（Cu 電極）', note: '陽極の Cu 自身が溶ける（電解精錬の原理）', a: 'Cu', ae: 'Cu → Cu²⁺ + 2e⁻', af: 1 / 2, at: 'd', k: 'Cu', ke: 'Cu²⁺ + 2e⁻ → Cu', kf: 1 / 2, kt: 'm', M: 63.5 }];
PDEEP.add('riron-u10', {
  t: 'なぜ電池の負極では酸化が起こり、電気分解では何がどの極に出るのか',
  sims: [{
    h: 260, cap: 'ダニエル電池。電子（e⁻）は導線を Zn → Cu へ、溶液中では陰イオン SO₄²⁻ が素焼き板を通って Zn 側へ、陽イオンが Cu 側へ動いて電荷のかたよりを打ち消す。濃度を変えるとネルンストの式で起電力が変わる。',
    params: [{ k: 'zn', l: '$[\\mathrm{Zn^{2+}}]$', min: .01, max: 2, step: .01, v: .1, u: 'mol/L' }, { k: 'cu', l: '$[\\mathrm{Cu^{2+}}]$', min: .01, max: 2, step: .01, v: 1, u: 'mol/L' }],
    init(g) { g.state.I = []; g.state.sp = 0; g.state.n = 0; },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, E = 1.10 - .0296 * Math.log10(p.zn / p.cu), dt = Math.min(g.dt, .05);
      const x0 = 16, x1 = W - 16, xm = W / 2, yt = 98, yb = H - 42, zx = 42, cx = W - 52, pw = 10, ptop = 72, pbot = yb - 12;
      A(g, .12, () => g.rect(x0, yt, xm - x0, yb - yt, c.mut)); A(g, .18, () => g.rect(xm, yt, x1 - xm, yb - yt, c.a2));
      g.poly([[x0, yt - 16], [x0, yb], [x1, yb], [x1, yt - 16]], c.ink, 2);
      g.line(xm, yt - 10, xm, yb, c.mut, 4, [3, 3]);
      g.text('素焼き板', xm, yb + 13, { al: 'center', size: 11, col: c.mut });
      g.rect(zx, ptop, pw, pbot - ptop, c.mut, c.ink); g.rect(cx, ptop, pw, pbot - ptop, c.acc, c.ink);
      g.text('Zn 負極', zx + 14, yt - 4, { size: 11, b: 1 }); g.text('Cu 正極', cx - 4, yt - 4, { al: 'right', size: 11, b: 1 });
      const path = [[zx + 5, ptop], [zx + 5, 30], [cx + 5, 30], [cx + 5, ptop]]; g.poly(path, c.ink, 2);
      g.circle(xm, 30, 14, c.bg, c.ink, 2); g.text('V', xm, 35, { al: 'center', b: 1 });
      g.text(`起電力 ${E.toFixed(3)} V`, xm, 64, { al: 'center', b: 1 });
      const segs = []; let L = 0; for (let i = 0; i < 3; i++) { const l = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); segs.push(l); L += l; }
      const n = 12, off = (g.t * 40 * E) % (L / n);
      for (let j = 0; j < n; j++) { let d = off + j * L / n, i = 0; while (i < 2 && d > segs[i]) { d -= segs[i]; i++; } const f = d / segs[i], x = path[i][0] + (path[i + 1][0] - path[i][0]) * f, y = path[i][1] + (path[i + 1][1] - path[i][1]) * f; if (Math.abs(x - xm) > 15 || Math.abs(y - 30) > 15) g.circle(x, y, 3.2, c.ink); }
      g.text('e⁻ →', xm - 56, 24, { size: 12, b: 1 });
      s.sp += dt * E; while (s.sp > .3) {
        s.sp -= .3; const k = s.n++ % 3, y = yt + 8 + Math.random() * (yb - yt - 16);
        if (k === 0) s.I.push({ t: 'zn', x: zx + pw + 3, y, l: 0 });
        if (k === 1) s.I.push({ t: 'cu', x: xm + 10 + Math.random() * (cx - xm - 24), y, l: 0 });
        if (k === 2) s.I.push({ t: 'so', x: xm + 6 + Math.random() * (cx - xm - 20), y, l: 0 });
      }
      const col = { zn: c.a3, cu: c.a2, so: c.a4 };
      s.I = s.I.filter(q => {
        q.l += dt; q.x += (q.t === 'so' ? -14 : q.t === 'cu' ? 12 : 13) * dt * E + gs() * .5; q.y = cl(q.y + gs() * .6, yt + 5, yb - 5);
        if (q.t === 'cu' && q.x > cx - 4) return false;
        if (q.x < x0 + 5 || q.x > x1 - 5 || q.l > 8) return false;
        if (q.t === 'zn' && q.x > cx - 6) return false;
        const a = q.l > 7 ? 8 - q.l : 1; A(g, a, () => g.circle(q.x, q.y, q.t === 'so' ? 4.5 : 4, col[q.t], c.ink, .8)); return true;
      });
      const ly = H - 8;[['Zn²⁺', c.a3, 20], ['Cu²⁺', c.a2, 96], ['SO₄²⁻', c.a4, 172], ['e⁻', c.ink, 256]].forEach(([t, cc, x]) => { g.circle(x, ly - 4, 4, cc); g.text(t, x + 8, ly, { size: 11 }); });
    }
  }, {
    h: 282, cap: '水溶液と電極の組み合わせ（1〜5）を選ぶ。陰極では最も還元されやすいもの、陽極では最も酸化されやすいものが反応する。時間は早送り（1秒 ≒ 16分）で、流れた電子の物質量から生成量を計算している。',
    params: [{ k: 'sel', l: '組み合わせ', min: 1, max: 5, step: 1, v: 1 }, { k: 'I', l: '電流 $I$', min: .5, max: 5, step: .5, v: 2, u: 'A' }],
    init(g) { g.state.b = []; g.state.sp = 0; },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, x = EL[p.sel - 1], dt = Math.min(g.dt, .05), ts = (g.t % 10) * 965, ne = p.I * ts / 96500, fr = (g.t % 10) / 10;
      g.text(`${p.sel}. ${x.n}`, W / 2, 16, { al: 'center', size: 13, b: 1 });
      g.text(x.note, W / 2, 33, { al: 'center', size: 11, col: c.mut });
      const bx0 = 40, bx1 = W - 40, by0 = 86, by1 = 204, ax = 92, kx = W - 102, ey0 = 62, ey1 = 192;
      A(g, .14, () => g.rect(bx0, by0, bx1 - bx0, by1 - by0, c.a2));
      g.poly([[bx0, by0 - 12], [bx0, by1], [bx1, by1], [bx1, by0 - 12]], c.ink, 2);
      const aw = x.at === 'd' ? 10 - 6 * fr : 10, ew = x.kt === 'm' ? 3.5 * fr : 0;
      g.rect(ax + (10 - aw) / 2, ey0, aw, ey1 - ey0, x.at === 'd' ? c.acc : c.mut, c.ink);
      g.rect(kx, ey0, 10, ey1 - ey0, p.sel === 5 ? c.acc : c.mut, c.ink);
      if (ew > .3) { const dc = x.k === 'Cu' ? c.acc : c.line; g.rect(kx - ew, by0 + 2, ew, ey1 - by0 - 2, dc); g.rect(kx + 10, by0 + 2, ew, ey1 - by0 - 2, dc); }
      const cxm = W / 2, wy = 48;
      g.poly([[ax + 5, ey0], [ax + 5, wy], [cxm - 6, wy]], c.ink, 2); g.poly([[cxm + 6, wy], [kx + 5, wy], [kx + 5, ey0]], c.ink, 2);
      g.line(cxm - 6, wy - 12, cxm - 6, wy + 12, c.ink, 2.5); g.line(cxm + 6, wy - 6, cxm + 6, wy + 6, c.ink, 4);
      g.text('+', cxm - 16, wy - 6, { al: 'center', size: 12, b: 1 }); g.text('−', cxm + 16, wy - 6, { al: 'center', size: 12, b: 1 });
      const off = (g.t * 30) % 20;
      for (let d = off; d < 90; d += 20) { const t1 = d / 90; g.circle(ax + 5, ey0 - (ey0 - wy) * Math.min(1, t1 * 3), 2.6, c.ink); }
      for (let d = off; d < 140; d += 20) { const xx = ax + 5 + d; if (xx < cxm - 10) g.circle(xx, wy, 2.6, c.ink); }
      for (let d = off; d < 160; d += 20) { const xx = cxm + 10 + d; if (xx < kx + 5) g.circle(xx, wy, 2.6, c.ink); }
      g.text('e⁻', ax + 14, wy - 6, { size: 11, b: 1 }); g.text('e⁻', kx - 8, wy - 6, { al: 'right', size: 11, b: 1 });
      s.sp += dt * p.I; while (s.sp > .25) { s.sp -= .25; if (x.at === 'g') s.b.push({ x: ax + (Math.random() < .5 ? -3 : 13), y: ey1 - Math.random() * 90, r: 2 + Math.random() * 2 }); if (x.kt === 'g') s.b.push({ x: kx + (Math.random() < .5 ? -3 : 13), y: ey1 - Math.random() * 90, r: 2 + Math.random() * 2 }); }
      s.b = s.b.filter(q => { q.y -= 34 * dt; q.x += gs() * .3; if (q.y < by0 + 2) return false; g.circle(q.x, q.y, q.r, null, c.ink, 1); return true; });
      const amt = (f, t, M) => t === 'g' ? `${(ne * f).toFixed(3)} mol 発生` : t === 'd' ? `${(ne * f * M).toFixed(2)} g 溶ける` : `${(ne * f * M).toFixed(2)} g 析出`;
      const lx = 10, rx = W / 2 + 4, y0 = 222;
      g.text(`陽極（＋）：${x.at === 'd' ? 'Cu が溶ける' : x.a}`, lx, y0, { size: 12, b: 1, col: c.ng });
      g.text(x.ae, lx, y0 + 16, { size: 11 }); g.text(amt(x.af, x.at, x.M), lx, y0 + 32, { size: 11, col: c.mut });
      g.text(`陰極（−）：${x.k}`, rx, y0, { size: 12, b: 1, col: c.a2 });
      g.text(x.ke, rx, y0 + 16, { size: 11 }); g.text(amt(x.kf, x.kt, x.M), rx, y0 + 32, { size: 11, col: c.mut });
      g.text(`流れた電子 ${ne.toFixed(3)} mol（${(p.I * ts).toFixed(0)} C）`, W / 2, H - 6, { al: 'center', size: 12, b: 1 });
    }
  }],
  b: `
<h4>電子は「出したい側」から「受け取りたい側」へ流れる</h4>
<p>Zn は Cu よりイオン化傾向が大きく、電子を手放して Zn<sup>2+</sup> になりたがります。Zn 板に残った電子が導線を通って Cu 板へ行き、そこで溶液中の Cu<sup>2+</sup> が受け取ります。電子を出す（酸化）側が負極、受け取る（還元）側が正極です。</p>
<div class="eq">負極：Zn → Zn<sup>2+</sup> + 2e<sup>−</sup><br>正極：Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu</div>
<sim0>
<div class="key">電流が流れ続けるには、どこにも電荷がたまらないことが必要です。負極側では陽イオン Zn<sup>2+</sup> が増え、正極側では Cu<sup>2+</sup> が減るので、そのままでは負極側が正に、正極側が負に帯電し、電子の流れが止まります。素焼き板（塩橋）は溶液が混ざるのを防ぎながらイオンを通し、SO<sub>4</sub><sup>2−</sup> が負極側へ、Zn<sup>2+</sup> が正極側へ移動して電荷を打ち消します。</div>
<div class="uni"><b>起電力と ΔG：ネルンストの式</b> 電子 $n$ mol を電位差 $E$ で運ぶ電気的な仕事は $nFE$。これが反応から取り出せる最大の仕事 $-\\Delta G$ に等しいので $\\Delta G=-nFE$。標準電極電位 Cu $+0.34$ V、Zn $-0.76$ V の差でダニエル電池は $E^\\circ=1.10$ V、$\\Delta G^\\circ=-2\\times96500\\times1.10\\approx-212$ kJ。<br>
$\\Delta G=\\Delta G^\\circ+RT\\ln Q$ を $-nF$ で割るとネルンストの式（25℃）
$\\displaystyle E=E^\\circ-\\frac{0.059}{n}\\log_{10}\\frac{[\\mathrm{Zn^{2+}}]}{[\\mathrm{Cu^{2+}}]}$。
ZnSO<sub>4</sub> を薄く CuSO<sub>4</sub> を濃くすると電圧が高く保たれ、消費される Cu<sup>2+</sup> も多く用意できるので長持ちします。</div>
<h4>電気分解：電源が電子を押し込み、引き抜く</h4>
<p>電源の負極につないだ陰極には電子が押し込まれて何かが還元され、正極につないだ陽極からは電子が引き抜かれて何かが酸化されます。候補が複数あれば、<b>最も反応しやすいもの</b>（電位的に最も少ないエネルギーで済むもの）が反応します。</p>
<ul><li><b>陰極</b>：Ag<sup>+</sup>, Cu<sup>2+</sup> は水より還元されやすく析出。Al<sup>3+</sup>（標準電位 −1.66 V）やそれよりイオン化傾向が大きい金属のイオンは、水の還元（中性で約 −0.41 V）に負け、H<sub>2</sub> が出ます。Al は水のない溶融塩電解でつくります（氷晶石で融点を下げる）。</li>
<li><b>陽極（Pt, C）</b>：Cl<sup>−</sup> などのハロゲン化物イオンは酸化されます。SO<sub>4</sub><sup>2−</sup> の S（+6）、NO<sub>3</sub><sup>−</sup> の N（+5）は<b>すでに最高酸化数</b>でこれ以上酸化できないので、水が酸化されて O<sub>2</sub> が出ます。塩基性なら OH<sup>−</sup> が酸化されます。</li>
<li><b>陽極（Cu, Ag など）</b>：Cu → Cu<sup>2+</sup>（+0.34 V）は水の酸化（+1.23 V）よりずっと起こりやすいので、電極自身が溶けます。溶液の Cu<sup>2+</sup> 濃度は一定です。</li></ul>
<sim1>
<div class="uni"><b>過電圧</b> 電位だけなら、Cl<sup>−</sup> の酸化（+1.36 V）より水の酸化（+1.23 V）のほうが起こりやすいはずです。しかし O<sub>2</sub> の発生は4電子がかかわる多段階反応で、電極上で大きな余分の電圧（過電圧）が必要です。そのため実際は Cl<sub>2</sub> が出ます。電気分解の生成物は、熱力学（電位）と反応速度（過電圧）の両方で決まります。</div>
<h4>ファラデーの法則</h4>
<p>電子1個の電荷 $1.60\\times10^{-19}$ C に $N_A$ を掛けた $F=9.65\\times10^4$ C/mol が電子 1 mol の電気量です。生成量は電子の物質量 $It/F$ と半反応式の係数だけで決まります。</p>
<ul><li>直列の電解槽には同じ電子が流れる：Ag 2.16 g＝0.020 mol＝電子 0.020 mol → Cu 0.010 mol＝0.64 g</li>
<li>水の電気分解：O<sub>2</sub> 1個に電子4個、H<sub>2</sub> 1個に2個なので、O<sub>2</sub> : H<sub>2</sub> = 1 : 2。陽極付近は H<sup>+</sup> ができて BTB 黄、陰極付近は OH<sup>−</sup> で青</li>
<li>粗銅の電解精錬：陽極では Zn も溶けて電子を出すが、陰極では Cu<sup>2+</sup> だけが析出するので Cu<sup>2+</sup> は少しずつ減る</li>
<li>イオン交換膜法：電子 1 mol で陰極に OH<sup>−</sup> 1 mol、膜を通って Na<sup>+</sup> 1 mol が来て NaOH 1 mol</li></ul>
<h4>実用電池：二次電池になれる理由</h4>
<p>充電できるのは、放電の生成物が電極にとどまり、逆向きの電流で元に戻せるからです。鉛蓄電池では両極とも水に溶けにくい PbSO<sub>4</sub> になって付着します。</p>
<div class="eq">Pb + PbO<sub>2</sub> + 2H<sub>2</sub>SO<sub>4</sub><br>→ 2PbSO<sub>4</sub> + 2H<sub>2</sub>O</div>
<p>電子 2 mol あたり負極は SO<sub>4</sub> 分 96 g、正極は SO<sub>2</sub> 分 64 g 重くなり、硫酸が減って水が増えるので密度は下がります。充電は放電と逆向きに電流を流すので、正極を電源の正極につなぎます。ニッケル・カドミウム電池では Cd 1 mol（電子 2 mol）につき正極で水 2 mol を使います。燃料電池で水ができる極は電解液中を運ばれるイオンで決まり、リン酸型では H<sup>+</sup> が正極へ運ばれて正極で、アルカリ型では OH<sup>−</sup> が負極へ運ばれて負極でできます。リチウムイオン電池は Li<sup>+</sup> が黒鉛（負極）と Li<sub>1−x</sub>CoO<sub>2</sub>（正極）の層の間を行き来するだけで、金属 Li を負極にするリチウム電池（一次電池）とは別物です。アルカリマンガン乾電池の電解質は KOH です。</p>
<h4>試験での使い方</h4>
<ul><li>まず電子の物質量 $It/F$ を出し、半反応式の係数で各物質へ</li>
<li>陰極：Ag, Cu は析出、Al 以上は H<sub>2</sub>。陽極：Cl<sup>−</sup> → Cl<sub>2</sub>、硫酸塩・硝酸塩なら O<sub>2</sub>、Pt・C 以外の金属電極は溶ける</li>
<li>電池の質量変化は「電極に付いた原子団」の式量 × 物質量</li></ul>`
});

/* ================= 反応速度 ================= */
const erfc = x => { const t = 1 / (1 + .3275911 * x); return t * (.254829592 + t * (-.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-x * x); };
const over = x => erfc(Math.sqrt(x)) + 2 * Math.sqrt(x / Math.PI) * Math.exp(-x);  /* E ≥ xRT の分子の割合（3次元） */
PDEEP.add('riron-u11', {
  t: 'なぜ温度が少し上がるだけで反応が何倍も速くなり、触媒は生成量を変えないのか',
  sims: [{
    h: 270, cap: '上：分子の運動。橙色は $E_a$ 以上のエネルギーをもつ分子（衝突すれば反応できる）。下：エネルギー分布（マクスウェル・ボルツマン分布）。温度を上げると山は低く右へずれ、面積（分子の総数）は同じまま、$E_a$ より右の面積が大きく増える。点線は 300 K。',
    params: [{ k: 'T', l: '温度 $T$', min: 200, max: 800, step: 50, v: 300, u: 'K' }, { k: 'Ea', l: '活性化エネルギー $E_a$', min: 6, max: 24, step: 1, v: 12, u: 'kJ/mol' }],
    init(g) { const s = g.state; s.m = []; for (let i = 0; i < 36; i++) s.m.push({ x: 14 + Math.random() * (g.W - 28), y: 10 + Math.random() * 60, a: Math.random() * 7, E: 0, t: 0 }); },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, RT = .008314 * p.T, dt = Math.min(g.dt, .05);
      g.rect(10, 6, W - 20, 70, null, c.line);
      for (const q of s.m) {
        q.t -= dt; if (q.t <= 0) { q.E = RT * (gs() ** 2 + gs() ** 2 + gs() ** 2) / 2; q.a = Math.random() * 7; q.t = .4 + Math.random(); }
        const v = 22 * Math.sqrt(q.E); q.x += v * Math.cos(q.a) * dt; q.y += v * Math.sin(q.a) * dt;
        if (q.x < 14 || q.x > W - 14) { q.a = Math.PI - q.a; q.x = cl(q.x, 14, W - 14); } if (q.y < 10 || q.y > 72) { q.a = -q.a; q.y = cl(q.y, 10, 72); }
        const hot = q.E >= p.Ea; g.circle(q.x, q.y, hot ? 4.5 : 3, hot ? c.acc : c.a2, hot ? c.ink : null, 1);
      }
      const o = { x: 34, y: 92, w: W - 46, h: H - 116, xmax: 30, ymax: .3 }, G = g.axes({ ...o, xl: 'E [kJ/mol]', yl: '割合' });
      const f = (E, rt) => 1.1284 / Math.pow(rt, 1.5) * Math.sqrt(E) * Math.exp(-E / rt);
      const sh = [[G.X(p.Ea), G.Y(0)]]; for (let i = 0; i <= 40; i++) { const E = p.Ea + (30 - p.Ea) * i / 40; sh.push([G.X(E), G.Y(f(E, RT))]); } sh.push([G.X(30), G.Y(0)]);
      A(g, .4, () => g.poly(sh, null, 0, c.acc));
      const ref = [], cur = []; for (let i = 0; i <= 120; i++) { const E = 30 * i / 120; ref.push([G.X(E), G.Y(f(E, 2.494))]); cur.push([G.X(E), G.Y(f(E, RT))]); }
      if (p.T !== 300) g.poly(ref, c.mut, 1.2, null, [4, 3]);
      g.poly(cur, c.fc, 2.5);
      g.line(G.X(p.Ea), o.y + 6, G.X(p.Ea), o.y + o.h, c.ng, 1.5); g.text('Ea', G.X(p.Ea) + 4, o.y + 18, { size: 12, b: 1, col: c.ng });
      const F = over(p.Ea / RT), F0 = over(p.Ea / 2.494);
      g.text(`Ea 以上：${F * 100 >= .1 ? (F * 100).toFixed(1) : fe(F * 100)} %`, W - 10, o.y + 18, { al: 'right', size: 12, b: 1 });
      g.text(`300 K の ${F / F0 >= 10 ? (F / F0).toFixed(0) : (F / F0).toFixed(2)} 倍`, W - 10, o.y + 34, { al: 'right', size: 12, col: c.mut });
    }
  }, {
    h: 240, cap: 'エネルギー図。触媒を入れると山（遷移状態）が低い別の経路になる。反応物と生成物の高さは変わらないので、ΔH は同じで、正反応と逆反応の活性化エネルギーは同じだけ（40 kJ）下がる。',
    params: [{ k: 'dH', l: '反応エンタルピー $\\Delta H$', min: -50, max: 50, step: 10, v: -40, u: 'kJ' }, { k: 'cat', l: '触媒（0 なし・1 あり）', min: 0, max: 1, step: 1, v: 0 }],
    draw(g) {
      const { W, H, p, c } = g, Ea = p.cat ? 60 : 100, o = { x: 30, y: 40, w: W - 44, h: H - 64 }, Y = e => o.y + o.h * (110 - e) / 180, X = x => o.x + x * o.w;
      const E = (x, ea) => { const s = x * x * (3 - 2 * x); return s * p.dH + (ea - p.dH / 2) * Math.exp(-(((x - .5) / .13) ** 2)); };
      g.line(o.x, o.y - 6, o.x, o.y + o.h, c.mut, 1); g.line(o.x, o.y + o.h, o.x + o.w, o.y + o.h, c.mut, 1);
      g.text('エネルギー', o.x + 4, o.y - 10, { size: 11, col: c.mut }); g.text('反応の進行 →', o.x + o.w, o.y + o.h + 14, { al: 'right', size: 11, col: c.mut });
      const cv = ea => { const a = []; for (let i = 0; i <= 100; i++) a.push([X(i / 100), Y(E(i / 100, ea))]); return a; };
      g.line(X(0), Y(0), X(.97), Y(0), c.line, 1, [3, 3]);
      if (p.cat) { g.poly(cv(100), c.mut, 1.5, null, [5, 4]); g.poly(cv(60), c.a3, 3); } else g.poly(cv(100), c.fc, 3);
      g.line(X(.3), Y(Ea), X(.7), Y(Ea), c.line, 1, [3, 3]);
      g.arrow(X(.3), Y(0), X(.3), Y(Ea), c.acc, 2); g.text('Ea', X(.3) - 4, Y(Ea / 2) + 4, { al: 'right', size: 12, b: 1, col: c.acc });
      g.arrow(X(.7), Y(p.dH), X(.7), Y(Ea), c.a4, 2); g.text('Ea′', X(.7) + 4, Y((Ea + p.dH) / 2) + 4, { size: 12, b: 1, col: c.a4 });
      if (p.dH) { g.arrow(X(.95), Y(0), X(.95), Y(p.dH), c.a2, 2); g.text('ΔH', X(.95) - 4, Y(p.dH / 2) + 4, { al: 'right', size: 12, b: 1, col: c.a2 }); }
      g.text('反応物', X(.02), Y(0) + 15, { size: 11 }); g.text('生成物', X(.8), Y(p.dH) + 15, { size: 11 });
      const xb = Math.min(1, (g.t * .3) % 1.3); g.circle(X(xb), Y(E(xb, Ea)) - 7, 6, c.acc, c.ink, 1);
      g.text(`正反応 Ea = ${Ea}　逆反応 Ea′ = ${Ea - p.dH}　ΔH = ${p.dH} kJ`, 8, 16, { size: 12, b: 1 });
    }
  }, {
    h: 230, cap: '一次反応 $[\\mathrm A]=[\\mathrm A]_0e^{-kt}$。点線の間隔（半減期）はどこでも同じで、初濃度を変えても変わらない。$k$ を大きくすると半減期は短くなる。',
    params: [{ k: 'k', l: '速度定数 $k$', min: .1, max: 1, step: .05, v: .3, u: '/s' }, { k: 'A0', l: '初濃度 $[\\mathrm A]_0$', min: .5, max: 2, step: .25, v: 1.5, u: 'mol/L' }],
    draw(g) {
      const { W, H, p, c } = g, tm = 12, tc = Math.min(tm, (g.t * 1.5) % (tm + 3)), th = Math.LN2 / p.k;
      const o = { x: 40, y: 34, w: W - 52, h: H - 58, xmax: tm, ymax: 2.1 }, G = g.axes({ ...o, xl: 't [s]', yl: '[A] mol/L' });
      const full = [], pts = []; for (let i = 0; i <= 120; i++) { const t = tm * i / 120; full.push([G.X(t), G.Y(p.A0 * Math.exp(-p.k * t))]); if (t <= tc) pts.push([G.X(t), G.Y(p.A0 * Math.exp(-p.k * t))]); }
      g.poly(full, c.line, 1.2); g.poly(pts, c.fc, 2.5);
      for (let n = 1; n * th <= tm; n++) { const t = n * th, a = p.A0 / 2 ** n; g.line(G.X(t), G.Y(a), G.X(t), G.Y(0), c.acc, 1, [3, 3]); g.line(G.X(0), G.Y(a), G.X(t), G.Y(a), c.acc, 1, [3, 3]); if (n <= 3) g.text(['½', '¼', '⅛'][n - 1], G.X(t) + 3, G.Y(a) - 4, { size: 12, b: 1, col: c.acc }); }
      g.circle(G.X(tc), G.Y(p.A0 * Math.exp(-p.k * tc)), 4.5, c.fc);
      g.text(`半減期 = ln2 / k = ${th.toFixed(2)} s`, W - 8, 16, { al: 'right', size: 12, b: 1 });
      g.text('（初濃度によらない）', W - 8, 30, { al: 'right', size: 11, col: c.mut });
    }
  }],
  b: `
<h4>反応速度の定義と速度式</h4>
<p>速度は単位時間あたりの濃度変化です。$a$A + $b$B → $c$C では A が $a$ 個減るごとに C が $c$ 個増えるので、各物質の速さを係数で割るとそろいます。</p>
<div class="eq">$v=-\\dfrac{1}{a}\\dfrac{d[\\mathrm A]}{dt}=\\dfrac{1}{c}\\dfrac{d[\\mathrm C]}{dt}=k[\\mathrm A]^x[\\mathrm B]^y$</div>
<p>次数 $x,y$ は<b>実験で決めます</b>。[A] を2倍にして速度が $2^x$ 倍なら $x$ 次です。反応式の係数で決まらないのは、多くの反応が複数の素反応を経るからです。2NO<sub>2</sub> + F<sub>2</sub> → 2NO<sub>2</sub>F の速度式が $v=k[\\mathrm{NO_2}][\\mathrm{F_2}]$ なのは</p>
<div class="eq">NO<sub>2</sub> + F<sub>2</sub> → NO<sub>2</sub>F + F（遅い）<br>NO<sub>2</sub> + F → NO<sub>2</sub>F（速い）</div>
<p>の1段目が<b>律速段階</b>だからです。素反応では衝突する粒子の数がそのまま次数になり、3粒子が同時に衝突することはほとんどありません。</p>
<h4>衝突と活性化エネルギー</h4>
<p>反応するには分子が衝突し、しかも結合の組みかえに必要なエネルギー（活性化エネルギー $E_a$）以上をもつ必要があります。途中のエネルギーが最も高い不安定な状態が遷移状態（活性化状態）です。濃度を上げる、固体を粉末にして表面積を増やす（反応は表面で起こる）と、衝突回数が増えて速くなります。</p>
<sim0>
<div class="key">温度を上げて速くなる主な理由は、衝突回数の増加ではなく、<b>$E_a$ 以上のエネルギーをもつ分子の割合が指数関数的に増える</b>ことです。$E_a=50$ kJ/mol で 300 K → 310 K にすると、その割合は $e^{\\frac{E_a}{R}\\left(\\frac{1}{300}-\\frac{1}{310}\\right)}\\approx1.9$ 倍。一方、衝突回数は平均の速さ（$\\propto\\sqrt T$）に比例するので $\\sqrt{310/300}\\approx1.017$ 倍にすぎません。</div>
<div class="uni"><b>アレニウスの式の根拠</b> マクスウェル・ボルツマン分布では、エネルギー $E$ の状態をとる確率はボルツマン因子 $e^{-E/RT}$ に比例し、$E_a$ 以上で衝突する割合はおよそ $e^{-E_a/RT}$ です。これに衝突頻度と向きの因子 $A$（頻度因子）を掛けて
$\\displaystyle k=Ae^{-E_a/RT},\\qquad \\ln k=\\ln A-\\frac{E_a}{R}\\cdot\\frac1T$。
$\\ln k$ と $1/T$ のグラフは傾き $-E_a/R$、切片 $\\ln A$ の直線。傾きが急な反応ほど $E_a$ が大きく、温度の影響を強く受けます。遷移状態理論（アイリングの式）では、遷移状態との「平衡」を考えて $k=\\frac{k_BT}{h}e^{-\\Delta G^{\\ddagger}/RT}$ と同じ形が導かれます。</div>
<h4>触媒：山の低い別の道をつくる</h4>
<p>触媒は活性化エネルギーの低い別の経路をつくります。反応物と生成物のエネルギーは変わらない（$\\Delta H$ 不変）ので、山の頂上が下がった分だけ<b>正反応も逆反応も同じだけ</b> $E_a$ が下がります。平衡定数は変わらず、平衡に早く達するだけです。$k$ を変えるのは温度と触媒だけで、濃度を変えても $k$ は変わりません。</p>
<sim1>
<p>H<sub>2</sub>O<sub>2</sub> の分解で触媒を増やすと O<sub>2</sub> は速く出ますが、総量は H<sub>2</sub>O<sub>2</sub> の量で決まるので同じ。H<sub>2</sub>O<sub>2</sub> の濃度を半分にすると、はじめの速さ（一次反応）も総量も半分になります。</p>
<h4>一次反応と半減期</h4>
<div class="uni"><b>積分形</b> $-\\dfrac{d[\\mathrm A]}{dt}=k[\\mathrm A]$ を変数分離して積分すると
$\\ln\\dfrac{[\\mathrm A]}{[\\mathrm A]_0}=-kt$、つまり $[\\mathrm A]=[\\mathrm A]_0e^{-kt}$。
$[\\mathrm A]=\\frac12[\\mathrm A]_0$ とおくと $T_{1/2}=\\dfrac{\\ln2}{k}$ で、<b>初濃度を含みません</b>。「減る速さが残りの量に比例する」ので、いつから測っても同じ時間で半分になるのです。放射性壊変も一次反応です。二次反応では $T_{1/2}=\\frac{1}{k[\\mathrm A]_0}$ となり、初濃度に依存します。</div>
<sim2>
<h4>試験での使い方</h4>
<ul><li>次数は実験データから：濃度2倍で速度4倍なら2次</li>
<li>$k$ を変えるのは温度と触媒だけ</li>
<li>アレニウスプロットの傾き $=-E_a/R$。2温度なら $\\ln\\frac{k_2}{k_1}=\\frac{E_a}{R}\\left(\\frac{1}{T_1}-\\frac{1}{T_2}\\right)$</li>
<li>触媒：正逆の $E_a$ が同じだけ下がる。$\\Delta H$・平衡・最終的な生成量は変わらない</li></ul>`
});

/* ================= 化学平衡 ================= */
PDEEP.add('riron-u12', {
  t: 'なぜ平衡定数は温度だけで決まり、ルシャトリエの原理が成り立つのか',
  sims: [{
    h: 250, cap: 'A ⇄ B。正反応の速さ $k_1[\\mathrm A]$ と逆反応の速さ $k_2[\\mathrm B]$ が等しくなると見かけの変化が止まる（平衡）。10 秒で A を追加すると、いったんずれるが、同じ比 $[\\mathrm B]/[\\mathrm A]=k_1/k_2$ に戻る。',
    params: [{ k: 'k1', l: '正反応 $k_1$', min: .1, max: 1, step: .1, v: .6 }, { k: 'k2', l: '逆反応 $k_2$', min: .1, max: 1, step: .1, v: .3 }],
    init(g) { const s = g.state; s.A = 1; s.B = 0; s.t = 0; s.ad = false; s.h = [[0, 1, 0]]; },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, tm = 20, tt = g.t % tm;
      if (tt < s.t) { s.A = 1; s.B = 0; s.t = 0; s.ad = false; s.h = [[0, 1, 0]]; }
      while (s.t < tt) { const d = Math.min(.02, tt - s.t); if (!s.ad && s.t + d >= 10) { s.h.push([10, s.A, s.B]); s.A += .6; s.ad = true; s.h.push([10, s.A, s.B]); } const r = p.k1 * s.A - p.k2 * s.B; s.A -= r * d; s.B += r * d; s.t += d; s.h.push([s.t, s.A, s.B]); }
      const o = { x: 34, y: 24, w: W - 60, h: 128, xmax: tm, ymax: 1.7 }, G = g.axes({ ...o, xl: 't [s]', yl: '濃度' });
      g.line(G.X(10), o.y, G.X(10), o.y + o.h, c.line, 1, [3, 3]); g.text('A を追加', G.X(10) + 4, o.y + 10, { size: 11, col: c.mut });
      g.poly(s.h.map(q => [G.X(q[0]), G.Y(q[1])]), c.a2, 2.5); g.poly(s.h.map(q => [G.X(q[0]), G.Y(q[2])]), c.acc, 2.5);
      g.text('A', G.X(s.t) + 5, G.Y(s.A) + 4, { size: 12, b: 1, col: c.a2 }); g.text('B', G.X(s.t) + 5, G.Y(s.B) + 4, { size: 12, b: 1, col: c.acc });
      const vf = p.k1 * s.A, vb = p.k2 * s.B, sc = (W - 150) / 1.2;
      g.text('正反応 k₁[A]', 8, 184, { size: 12, col: c.a2, b: 1 }); g.rect(100, 174, vf * sc, 12, c.a2); g.text(vf.toFixed(3), 104 + vf * sc, 185, { size: 11 });
      g.text('逆反応 k₂[B]', 8, 206, { size: 12, col: c.acc, b: 1 }); g.rect(100, 196, vb * sc, 12, c.acc); g.text(vb.toFixed(3), 104 + vb * sc, 207, { size: 11 });
      const eq = Math.abs(vf - vb) < .01;
      g.text(eq ? '平衡：正逆の速さが等しい' : '平衡へ向かう途中', 8, 230, { size: 12, b: 1, col: eq ? c.ok : c.ink });
      g.text(`[B]/[A] = ${(s.B / s.A).toFixed(2)}　k₁/k₂ = ${(p.k1 / p.k2).toFixed(2)}`, 8, 246, { size: 12 });
    }
  }, {
    h: 240, cap: 'N₂O₄（無色）⇄ 2NO₂（赤褐色）を3秒目に急に圧縮する。直後は NO₂ の濃度がそのまま上がって色が濃くなり、その後 NO₂ が減る向きに平衡が移動して少し薄くなる。それでも元よりは濃い。',
    params: [{ k: 'Vf', l: '圧縮後の体積', min: .3, max: .9, step: .1, v: .5, u: '倍' }],
    init(g) { const s = g.state; s.q = []; for (let i = 0; i < 12; i++) s.q.push({ u: Math.random(), v: Math.random(), u2: Math.random(), v2: Math.random() }); },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, K = .2, xe = V => (-K * V + Math.sqrt(K * K * V * V + 16 * K * V)) / 8, x1 = xe(1), x2 = xe(p.Vf);
      const st = t => { if (t < 3) return [1, x1]; if (t < 3.5) return [1 - (1 - p.Vf) * (t - 3) / .5, x1]; return [p.Vf, x2 + (x1 - x2) * Math.exp(-(t - 3.5) / 1.2)]; };
      const tt = g.t % 12, [V, x] = st(tt), no2 = 2 * x / V, n2o4 = (1 - x) / V;
      const cx0 = 14, cw = 120 * V, cy = 40, ch = 96;
      A(g, cl(no2 * .55, 0, .7), () => g.rect(cx0, cy, cw, ch, c.acc));
      g.poly([[cx0 + cw, cy], [cx0, cy], [cx0, cy + ch], [cx0 + cw, cy + ch]], c.ink, 2);
      g.rect(cx0 + cw, cy - 4, 7, ch + 8, c.mut, c.ink); g.line(cx0 + cw + 7, cy + ch / 2, cx0 + 140, cy + ch / 2, c.ink, 3);
      const nd = Math.round(12 * (1 - x)), P = (u, v) => [cx0 + 6 + u * (cw - 12), cy + 6 + v * (ch - 12)];
      s.q.forEach((q, i) => {
        ['u', 'v', 'u2', 'v2'].forEach(k => { q[k] = cl(q[k] + gs() * .012, 0, 1); });
        const [a, b] = P(q.u, q.v);
        if (i < nd) { g.circle(a - 3, b, 3.2, c.mut, c.ink, .8); g.circle(a + 3, b, 3.2, c.mut, c.ink, .8); }
        else { const [a2, b2] = P(q.u2, q.v2); g.circle(a, b, 3.6, c.acc, c.ink, .8); g.circle(a2, b2, 3.6, c.acc, c.ink, .8); }
      });
      g.text('色の濃さ＝[NO₂]', cx0, cy + ch + 16, { size: 11, col: c.mut });
      const o = { x: 172, y: 24, w: W - 182, h: 130, xmax: 12, ymax: 1 }, G = g.axes({ ...o, xl: 't', yl: '[NO₂]' });
      g.line(o.x, G.Y(2 * x1), o.x + o.w, G.Y(2 * x1), c.line, 1, [3, 3]);
      const pts = []; for (let t = 0; t <= tt; t += .05) { const [v2, x3] = st(t); pts.push([G.X(t), G.Y(2 * x3 / v2)]); } g.poly(pts, c.acc, 2.5);
      g.text(`Q/K = ${(no2 * no2 / n2o4 / K).toFixed(2)}`, o.x + o.w, o.y + o.h - 6, { al: 'right', size: 12, b: 1 });
      g.text(`[NO₂]：元 ${(2 * x1).toFixed(2)} → 圧縮直後 ${(2 * x1 / p.Vf).toFixed(2)}`, 8, H - 26, { size: 12 });
      g.text(`→ 平衡 ${(2 * x2 / p.Vf).toFixed(2)} mol/L（元より濃い）`, 8, H - 8, { size: 12, b: 1 });
    }
  }, {
    h: 230, cap: 'ファントホッフの式で $\\log_{10}K$ を温度に対して描いた（500 K で $K=1$ とした）。$\\Delta H^\\circ<0$（発熱）なら高温ほど $K$ が小さく、$\\Delta H^\\circ>0$（吸熱）なら大きい。$|\\Delta H^\\circ|$ が大きいほど温度の影響が大きい。',
    params: [{ k: 'dH', l: '$\\Delta H^\\circ$', min: -100, max: 100, step: 10, v: -50, u: 'kJ/mol' }],
    draw(g) {
      const { W, H, p, c } = g, lg = T => -p.dH * 1000 / 8.314 * (1 / T - 1 / 500) / Math.LN10;
      const o = { x: 40, y: 40, w: W - 52, h: H - 64, xmin: 300, xmax: 800, ymin: -7, ymax: 7 }, G = g.axes({ ...o, xl: 'T [K]', yl: 'log₁₀K' });
      [-6, -3, 3, 6].forEach(v => g.text(v + '', o.x - 4, G.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      clip(g, o.x, o.y, o.w, o.h, () => { const pts = []; for (let i = 0; i <= 100; i++) { const T = 300 + 5 * i; pts.push([G.X(T), G.Y(lg(T))]); } g.poly(pts, p.dH < 0 ? c.a2 : p.dH > 0 ? c.ng : c.mut, 2.5); });
      const T = 300 + (g.t * 80) % 500, L = lg(T); if (L > -7 && L < 7) g.circle(G.X(T), G.Y(L), 5, c.acc, c.ink, 1);
      g.text(`T = ${T.toFixed(0)} K：K = ${fe(10 ** L)}`, 8, 16, { size: 12, b: 1 });
      g.text(p.dH < 0 ? '発熱反応：高温ほど K は小さい' : p.dH > 0 ? '吸熱反応：高温ほど K は大きい' : 'ΔH° = 0：K は温度によらない', 8, 32, { size: 12, col: p.dH < 0 ? c.a2 : p.dH > 0 ? c.ng : c.mut });
    }
  }],
  b: `
<h4>平衡は「止まった」のではなく「つり合った」</h4>
<p>A ⇄ B で、正反応の速さ $k_1[\\mathrm A]$ は A が減ると小さく、逆反応の速さ $k_2[\\mathrm B]$ は B が増えると大きくなります。両者が等しくなると、見かけの変化が止まります（どちらの反応も起き続けている）。</p>
<div class="eq">$k_1[\\mathrm A]=k_2[\\mathrm B]\\ \\Rightarrow\\ K=\\dfrac{[\\mathrm B]}{[\\mathrm A]}=\\dfrac{k_1}{k_2}$</div>
<p>$k_1,k_2$ は温度だけで決まるので $K$ も温度だけで決まります。平衡は「反応物と生成物が等量」になることではありません。</p>
<sim0>
<div class="uni"><b>熱力学から見た平衡定数</b> 物質の化学ポテンシャルは $\\mu_i=\\mu_i^\\circ+RT\\ln a_i$（$a_i$ は分圧や濃度を標準値で割った活量）。これを反応式どおりに足すと、反応のギブスエネルギー変化は
$\\Delta G=\\Delta G^\\circ+RT\\ln Q$（$Q$ は今の濃度でつくった反応商）。$\\Delta G<0$ なら右へ進み、平衡では $\\Delta G=0$ なので
$\\displaystyle K=Q_{\\mathrm{eq}}=e^{-\\Delta G^\\circ/RT}$。
$\\Delta G^\\circ$ は温度で決まる値なので $K$ も温度だけで決まり、触媒は $\\Delta G^\\circ$ を変えないので $K$ を変えません。純粋な固体の活量は量によらず 1 なので、固体は式に入りません。</div>
<h4>ルシャトリエの原理は「Q と K の比べ合い」</h4>
<div class="key">条件を変えた直後の $Q$ を $K$ と比べます。$Q<K$ なら右へ、$Q>K$ なら左へ進んで $Q=K$ に戻ります。これがルシャトリエの原理の中身です。<br>
・濃度：生成物を除くと $Q$ が下がり右へ<br>
・圧縮：全濃度が $s$ 倍になると $Q$ は $s^{\\Delta n}$ 倍（$\\Delta n$ は気体分子数の増加量）。$\\Delta n<0$ なら $Q<K$ となり、分子数の減る向きへ。$\\Delta n=0$ なら動かない<br>
・温度：$K$ そのものが変わる<br>
・触媒：$Q$ も $K$ も変わらないので動かない</div>
<p>H<sub>2</sub> + I<sub>2</sub> ⇄ 2HI（$K=64$）に各 1.0 mol を入れると $Q=1<64$ なので右へ進みます。H<sub>2</sub> が $x$ mol 減るとすると $\\frac{(1+2x)^2}{(1-x)^2}=64$ より $x=0.70$、平衡時の HI は 2.4 mol です。</p>
<p>N<sub>2</sub>O<sub>4</sub> ⇄ 2NO<sub>2</sub> を急に半分の体積に圧縮すると、まず NO<sub>2</sub> の濃度が2倍になり（色が濃くなる）、その後 NO<sub>2</sub> が減る向きに移動します。しかし平衡では $[\\mathrm{NO_2}]^2=K[\\mathrm{N_2O_4}]$ で、$[\\mathrm{N_2O_4}]$ は元の2倍以上なので、$[\\mathrm{NO_2}]$ は元の $\\sqrt2$ 倍以上。<b>変化をやわらげるが、打ち消しはしない</b>のです。</p>
<sim1>
<h4>固体を含む平衡</h4>
<p>C(固) + CO<sub>2</sub> ⇄ 2CO の平衡定数は $\\frac{[\\mathrm{CO}]^2}{[\\mathrm{CO_2}]}$。炭素を追加しても平衡は動きません。CaCO<sub>3</sub>(固) ⇄ CaO(固) + CO<sub>2</sub> では $K_P=P_{\\mathrm{CO_2}}$ なので、固体が残っている限り CO<sub>2</sub> の圧力は体積によらず一定です（液体の蒸気圧と同じ考え方）。</p>
<h4>温度と K：ファントホッフの式</h4>
<div class="uni">$\\Delta G^\\circ=\\Delta H^\\circ-T\\Delta S^\\circ=-RT\\ln K$ より
$\\displaystyle \\ln K=-\\frac{\\Delta H^\\circ}{R}\\cdot\\frac1T+\\frac{\\Delta S^\\circ}{R}$。
正反応が吸熱（$\\Delta H^\\circ>0$）なら温度を上げると $K$ が増え、発熱なら減ります。$K$ が 300 K で 100、500 K で 2 なら発熱反応で、
$\\Delta H^\\circ=\\dfrac{R\\ln(2/100)}{1/300-1/500}\\approx-24$ kJ/mol。</div>
<sim2>
<p>圧平衡定数は $P_i=[i]RT$ を代入するだけで $K_P=K(RT)^{\\Delta n}$。気体分子数が変わらない反応では $K_P=K$ です。</p>
<p>アンモニア合成 N<sub>2</sub> + 3H<sub>2</sub> ⇄ 2NH<sub>3</sub>（発熱、$\\Delta n=-2$）は低温・高圧ほど平衡で有利ですが、低温では反応が遅すぎます。そこで 400〜600℃・高圧・鉄触媒で、速さと収率の折り合いをつけます。</p>
<h4>試験での使い方</h4>
<ul><li>移動の向きは $Q$ と $K$ を比べて判断する（暗記より確実）</li>
<li>$K$ を変えるのは温度だけ。触媒・圧力・濃度では変わらない</li>
<li>固体は式に入れない。量を変えても平衡は動かない</li>
<li>温度を上げて $K$ が増えれば正反応は吸熱</li></ul>`
});

/* ================= 電離平衡と Ksp ================= */
/* 弱酸 HA（c_a）＋ Na⁺（c_b）の [H⁺] を電荷収支から二分法で求める */
const hplus = (ca, cb, Ka) => { let lo = -14.5, hi = .5; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, h = 10 ** m, f = h + cb - 1e-14 / h - ca * Ka / (Ka + h); if (f > 0) hi = m; else lo = m; } return 10 ** ((lo + hi) / 2); };
PDEEP.add('riron-u13', {
  t: 'なぜ弱酸は薄めるほど電離し、緩衝液は pH を保てるのか',
  sims: [{
    h: 250, cap: '弱酸の電離度 $\\alpha$ と濃度 $c$（横軸は $\\log_{10}c$）。実線は2次方程式の厳密解、点線は近似 $\\alpha=\\sqrt{K_a/c}$。薄めるほど $\\alpha$ は大きくなり、$\\alpha$ が大きい領域では近似がずれる（1 を超えてしまう）。右上は分子 20 個のうち電離したものの数。',
    params: [{ k: 'pKa', l: '$\\mathrm{p}K_a$', min: 3, max: 7, step: .1, v: 4.7 }],
    draw(g) {
      const { W, H, p, c } = g, Ka = 10 ** -p.pKa, al = cc => (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * cc)) / (2 * cc);
      const o = { x: 36, y: 44, w: W - 48, h: H - 70, xmin: -7, xmax: 0, ymin: 0, ymax: 1.05 }, G = g.axes(o);
      g.text('α', o.x + 4, o.y + 10, { size: 12, col: c.mut }); [-6, -4, -2, 0].forEach(v => g.text(v + '', G.X(v), o.y + o.h + 14, { al: 'center', size: 11, col: c.mut }));
      g.text('log₁₀c', o.x + o.w - 22, o.y + o.h + 14, { al: 'right', size: 11, col: c.mut });
      const e = [], ap = []; for (let i = 0; i <= 140; i++) { const l = -7 + 7 * i / 140, cc = 10 ** l; e.push([G.X(l), G.Y(al(cc))]); ap.push([G.X(l), G.Y(Math.sqrt(Ka / cc))]); }
      clip(g, o.x, o.y, o.w, o.h, () => { g.poly(ap, c.mut, 1.5, null, [5, 4]); g.poly(e, c.fc, 2.5); });
      const l = -6 + (g.t * .8) % 6, cc = 10 ** l, a = al(cc), apx = Math.sqrt(Ka / cc), pH = -Math.log10(cc * a);
      g.line(G.X(l), o.y, G.X(l), o.y + o.h, c.line, 1); g.circle(G.X(l), G.Y(a), 5, c.acc, c.ink, 1);
      g.text(`c = ${fe(cc)} mol/L　α = ${a.toFixed(3)}　pH ${pH.toFixed(2)}`, 8, 16, { size: 12, b: 1 });
      g.text(`近似 √(Ka/c) = ${apx < 10 ? apx.toFixed(3) : apx.toFixed(0)}${Math.abs(apx - a) / a > .05 ? '（ずれが大きい）' : ''}`, 8, 32, { size: 12, col: Math.abs(apx - a) / a > .05 ? c.ng : c.mut });
      const n = Math.round(20 * a), px = W - 124, py = 56;
      g.text('HA ⇄ H⁺ + A⁻', px, py - 2, { size: 11, col: c.mut });
      for (let i = 0; i < 20; i++) { const x = px + (i % 5) * 23 + 6, y = py + 12 + Math.floor(i / 5) * 14; if (i < n) { g.circle(x - 3, y, 4, c.a2); g.circle(x + 8, y - 2, 2.6, c.ng); } else { g.circle(x, y, 4, c.a2); g.circle(x + 5, y, 2.6, c.ng); } }
    }
  }, {
    h: 250, cap: '0.10 mol/L の弱酸 10 mL を 0.10 mol/L の NaOH で滴定（電荷収支で厳密に計算）。緑の帯が緩衝作用の強い範囲で、半中和点（5 mL）の pH は $\\mathrm{p}K_a$ に等しい。点線は同じ濃度の塩酸。',
    params: [{ k: 'pKa', l: '$\\mathrm{p}K_a$', min: 3, max: 7, step: .1, v: 4.7 }],
    draw(g) {
      const { W, H, p, c } = g, Ka = 10 ** -p.pKa, ph = (v, K) => -Math.log10(hplus(1 / (10 + v), .1 * v / (10 + v), K));
      const o = { x: 36, y: 34, w: W - 48, h: H - 60, xmax: 20, ymax: 14 }, G = g.axes({ ...o, xl: 'NaOH [mL]', yl: 'pH' });
      [7, 14].forEach(v => g.text(v + '', o.x - 4, G.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      A(g, .13, () => g.rect(G.X(2), o.y, G.X(8) - G.X(2), o.h, c.a3));
      g.line(G.X(10), o.y, G.X(10), o.y + o.h, c.line, 1, [3, 3]); g.text('中和点', G.X(10) + 3, o.y + o.h - 6, { size: 11, col: c.mut });
      const s1 = [], s2 = []; for (let i = 0; i <= 100; i++) { const v = 20 * i / 100; s1.push([G.X(v), G.Y(ph(v, 1e3))]); s2.push([G.X(v), G.Y(ph(v, Ka))]); }
      g.poly(s1, c.mut, 1.2, null, [4, 3]); g.poly(s2, c.fc, 2.5);
      g.line(o.x, G.Y(p.pKa), G.X(5), G.Y(p.pKa), c.acc, 1, [3, 3]); g.line(G.X(5), G.Y(p.pKa), G.X(5), o.y + o.h, c.acc, 1, [3, 3]); g.circle(G.X(5), G.Y(p.pKa), 4, c.acc);
      g.text('pH = pKa', G.X(5) - 4, G.Y(p.pKa) - 8, { al: 'right', size: 11, b: 1, col: c.acc });
      const v = Math.min(20, (g.t * 2.5) % 23), y = ph(v, Ka); g.circle(G.X(v), G.Y(y), 5, c.a4, c.ink, 1);
      g.text(`${v.toFixed(1)} mL　pH ${y.toFixed(2)}`, W - 8, 16, { al: 'right', size: 12, b: 1 });
    }
  }, {
    h: 250, cap: 'AgNO₃ 水溶液に NaCl を少しずつ加える（単位は ×10⁻⁵ mol/L、AgCl の $K_{sp}=1.8\\times10^{-10}$）。積が $K_{sp}$ の曲線に届くまでは沈殿しない。届いた後は曲線の上を動き、Cl⁻ が増えるほど [Ag⁺] が減る（共通イオン効果）。',
    params: [{ k: 'a0', l: '最初の $[\\mathrm{Ag^+}]$', min: 1, max: 5, step: .5, v: 3, u: '×10⁻⁵' }],
    draw(g) {
      const { W, H, p, c } = g, K = 1.8, a0 = p.a0, sol = C => { if (a0 * C <= K) return [a0, C, 0]; const S = a0 + C, s = (S - Math.sqrt(S * S - 4 * (a0 * C - K))) / 2; return [a0 - s, C - s, s]; };
      const C = Math.min(6, (g.t % 11) * .7), [ag, ci, s] = sol(C);
      const o = { x: 34, y: 30, w: W - 150, h: H - 58, xmax: 6, ymax: 6 }, G = g.axes({ ...o, xl: '[Cl⁻]', yl: '[Ag⁺]' });
      const cur = []; for (let i = 0; i <= 80; i++) { const x = .3 + 5.7 * i / 80; cur.push([G.X(x), G.Y(Math.min(6, K / x))]); }
      A(g, .1, () => g.poly([...cur, [G.X(6), G.Y(6)], [G.X(.3), G.Y(6)]], null, 0, c.ng));
      g.poly(cur, c.fc, 2.5); g.text('Ksp', G.X(5.6), G.Y(K / 5.6) - 6, { al: 'right', size: 11, b: 1, col: c.fc });
      g.text('沈殿する', G.X(5.8), o.y + 14, { al: 'right', size: 11, col: c.ng }); g.text('沈殿しない', o.x + 6, o.y + o.h - 6, { size: 11, col: c.ok });
      const tr = []; for (let x = 0; x <= C; x += .05) { const r = sol(x); tr.push([G.X(r[1]), G.Y(r[0])]); } g.poly(tr, c.acc, 2);
      g.circle(G.X(ci), G.Y(ag), 5, c.acc, c.ink, 1);
      const bx = W - 104, bw = 90, by = 34, bh = 92;
      A(g, .15, () => g.rect(bx, by + 10, bw, bh - 10, c.a2)); g.poly([[bx, by], [bx, by + bh], [bx + bw, by + bh], [bx + bw, by]], c.ink, 1.5);
      const n = Math.min(50, Math.round(s * 10)); for (let i = 0; i < n; i++) { const r = Math.floor(i / 10), x = bx + 8 + (i % 10) * 8 + (r % 2) * 4, y = by + bh - 5 - r * 6; g.circle(x, y, 3, c.line, c.ink, .8); }
      g.text(`加えた Cl⁻ ${C.toFixed(1)}`, bx, by + bh + 18, { size: 11 });
      g.text('[Ag⁺][Cl⁻] =', bx, by + bh + 36, { size: 11 }); g.text(`${(ag * ci).toFixed(2)}×10⁻¹⁰`, bx, by + bh + 52, { size: 12, b: 1 });
      g.text(s > 0 ? 'AgCl 沈殿あり' : '沈殿なし', bx, by + bh + 70, { size: 12, b: 1, col: s > 0 ? c.ng : c.ok });
      g.text('×10⁻⁵ mol/L', 8, 16, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>水のイオン積：温度で変わる理由</h4>
<p>H<sub>2</sub>O ⇄ H<sup>+</sup> + OH<sup>−</sup> は中和の逆反応なので、約 +56 kJ/mol の吸熱です。ファントホッフの式どおり高温ほど $K_w$ は大きく（25℃で $1.0\\times10^{-14}$、60℃で約 $1\\times10^{-13}$）、60℃の純水の pH は約 6.5。それでも $[\\mathrm{H^+}]=[\\mathrm{OH^-}]$ なので<b>中性</b>です。「pH 7 が中性」は 25℃ だけの話です。</p>
<h4>弱酸の電離：公式と近似の根拠</h4>
<div class="eq">$K_a=\\dfrac{c\\alpha\\cdot c\\alpha}{c(1-\\alpha)}=\\dfrac{c\\alpha^2}{1-\\alpha}\\approx c\\alpha^2$</div>
<div class="eq">$\\alpha=\\sqrt{\\dfrac{K_a}{c}},\\qquad [\\mathrm{H^+}]=c\\alpha=\\sqrt{cK_a}$</div>
<p>近似 $1-\\alpha\\approx1$ は $\\alpha$ がおよそ 0.05 以下のとき使えます。薄めると $\\alpha$ は大きくなりますが、$[\\mathrm{H^+}]$ は $\\sqrt c$ に比例して小さくなります。10倍に薄めると $[\\mathrm{H^+}]$ は $1/\\sqrt{10}$ 倍で、pH は 0.5 上がります。</p>
<div class="key">薄めると電離が進むのはルシャトリエの原理そのものです。体積を $s$ 倍にすると、すべての濃度が $1/s$ 倍になり、$Q=\\frac{[\\mathrm{H^+}][\\mathrm{A^-}]}{[\\mathrm{HA}]}$ は $1/s$ 倍に下がります。$Q<K_a$ になるので、粒子の数が増える向き、つまり電離の向きに進みます。</div>
<sim0>
<p>pH 3 の塩酸と酢酸（$K_a=1.8\\times10^{-5}$）を比べると、酢酸の濃度は $c=\\frac{(10^{-3})^2}{K_a}+10^{-3}\\approx0.057$ mol/L も必要です。電離していない分子が大量に残っていて、中和で H<sup>+</sup> が消えるたびに次々と電離するので、必要な NaOH は約57倍になります。</p>
<h4>塩の加水分解</h4>
<p>CH<sub>3</sub>COONa は完全に電離し、生じた CH<sub>3</sub>COO<sup>−</sup> の一部が水から H<sup>+</sup> を受け取ります。</p>
<div class="eq">CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O ⇄ CH<sub>3</sub>COOH + OH<sup>−</sup></div>
<p>この平衡定数の分母と分子に $[\\mathrm{H^+}]$ を掛けると $K_h=\\frac{[\\mathrm{CH_3COOH}][\\mathrm{OH^-}]}{[\\mathrm{CH_3COO^-}]}=\\frac{K_w}{K_a}$。弱酸と同じ近似で $[\\mathrm{OH^-}]=\\sqrt{cK_w/K_a}$。NH<sub>4</sub>Cl では同様に $[\\mathrm{H^+}]=\\sqrt{cK_w/K_b}$ です。</p>
<h4>緩衝液：酸と塩基の両方の「貯金」がある</h4>
<p>酢酸 $c_1$ と酢酸ナトリウム $c_2$ を混ぜると、多量の CH<sub>3</sub>COO<sup>−</sup> のために酢酸の電離はほぼ抑えられ（共通イオン効果）、$[\\mathrm{CH_3COOH}]\\approx c_1$、$[\\mathrm{CH_3COO^-}]\\approx c_2$ とおけます。</p>
<div class="eq">$[\\mathrm{H^+}]=K_a\\dfrac{c_1}{c_2},\\qquad \\mathrm{pH}=\\mathrm{p}K_a+\\log_{10}\\dfrac{c_2}{c_1}$</div>
<div class="key">pH は濃度の<b>比</b>だけで決まるので、水で薄めてもほとんど変わりません。H<sup>+</sup> を加えると多量の CH<sub>3</sub>COO<sup>−</sup> が受け止めて CH<sub>3</sub>COOH になり、OH<sup>−</sup> を加えると多量の CH<sub>3</sub>COOH が中和します。比がわずかしか変わらないので pH もほとんど動きません。半分中和した点では $c_1=c_2$ なので pH＝p$K_a$（pH 4.6 なら $K_a=10^{-4.6}\\approx2.5\\times10^{-5}$）。</div>
<sim1>
<div class="uni"><b>厳密な扱い：電荷収支</b> 近似が怪しいときは、溶液全体で正負の電荷が等しいこと（電荷収支）と平衡定数を連立します。$10^{-8}$ mol/L の塩酸では $[\\mathrm{H^+}]=c+[\\mathrm{OH^-}]=c+\\frac{K_w}{[\\mathrm{H^+}]}$ より
$\\displaystyle [\\mathrm{H^+}]=\\frac{c+\\sqrt{c^2+4K_w}}{2}\\approx1.05\\times10^{-7}$、pH ≈ 6.98。
水の電離による H<sup>+</sup> を無視できないので、酸を薄めても塩基性にはなりません。弱酸も $K_a=\\frac{x^2}{c-x}$ の2次方程式を解けば、薄くて $\\alpha$ が大きい領域まで正しく求まります（上の図の実線）。滴定曲線も、各点で電荷収支を解いて描いたものです。</div>
<h4>溶解度積：固体は「いくらあっても同じ」</h4>
<p>AgCl(固) ⇄ Ag<sup>+</sup> + Cl<sup>−</sup> の平衡定数で、固体の活量は 1 なので $K_{sp}=[\\mathrm{Ag^+}][\\mathrm{Cl^-}]$。平衡定数の一種なので温度だけで決まります。Ag<sub>2</sub>CrO<sub>4</sub> なら Ag<sup>+</sup> が2個できるので係数が指数になり、$[\\mathrm{Ag^+}]^2[\\mathrm{CrO_4^{2-}}]$ です。</p>
<ul><li>沈殿しないと仮定したイオン濃度の積が $K_{sp}$ を超えると、積が $K_{sp}$ に下がるまで沈殿します。$2.0\\times10^{-5}$ mol/L 同士を同体積混ぜると各 $1.0\\times10^{-5}$、積 $1.0\\times10^{-10}<1.8\\times10^{-10}$ で沈殿しません。</li>
<li>共通イオン効果：AgCl の溶解度は純水中で $\\sqrt{1.8\\times10^{-10}}\\approx1.3\\times10^{-5}$ mol/L、0.10 mol/L の NaCl 中では $1.8\\times10^{-9}$ mol/L まで下がります。</li>
<li>硫化物の分別沈殿：$[\\mathrm{S^{2-}}]=\\frac{K_1K_2[\\mathrm{H_2S}]}{[\\mathrm{H^+}]^2}$ なので、酸性では $[\\mathrm{S^{2-}}]$ がきわめて小さくなります。$K_{sp}$ の小さい CuS（約 $10^{-30}$）は沈殿しても、大きい ZnS（約 $10^{-18}$）には積が届きません。</li></ul>
<sim2>
<h4>試験での使い方</h4>
<ul><li>弱酸 $\\sqrt{cK_a}$、加水分解 $\\sqrt{cK_w/K_a}$、緩衝液 $K_a\\frac{c_1}{c_2}$ を使い分ける</li>
<li>非常に薄い・$\\alpha$ が大きいときは電荷収支から2次方程式</li>
<li>沈殿の判定は「沈殿しないと仮定した積」と $K_{sp}$ の比較</li></ul>`
});

/* ================= 冊子にない＋α ================= */
PDEEP.add('riron-u14', {
  t: '分離・原子核・電子配置・基本法則…ばらばらに見える知識を貫く原理は何か',
  sims: [{
    h: 250, cap: '分液ろうとで水中の物質をヘキサンに抽出する。ヘキサンの総量は水と同じにして、$n$ 回に分けて使う。1回ごとに水に残る割合は $\\frac{1}{1+D/n}$。棒グラフは各回の後に水に残った割合で、分けるほど少なくなる。',
    params: [{ k: 'D', l: '分配係数 $D$', min: 1, max: 10, step: 1, v: 3 }, { k: 'n', l: '分ける回数 $n$', min: 1, max: 5, step: 1, v: 2, u: '回' }],
    draw(g) {
      const { W, H, p, c } = g, r = 1 / (1 + p.D / p.n), N = 40, per = 2.4, tt = g.t % ((p.n + 1) * per), k = Math.floor(tt / per), ph = (tt % per) / per;
      const fx0 = 20, fx1 = 108, wy0 = 130, wy1 = 196, hh = 66 / p.n, hy0 = wy0 - hh;
      g.poly([[fx0, 40], [fx0, wy1], [(fx0 + fx1) / 2 + 5, wy1 + 22], [(fx0 + fx1) / 2 + 5, wy1 + 40]], c.ink, 1.5);
      g.poly([[fx1, 40], [fx1, wy1], [(fx0 + fx1) / 2 - 5, wy1 + 22], [(fx0 + fx1) / 2 - 5, wy1 + 40]], c.ink, 1.5);
      A(g, .16, () => g.rect(fx0, wy0, fx1 - fx0, wy1 - wy0, c.a2));
      g.text('水', fx1 - 4, wy1 - 6, { al: 'right', size: 11, col: c.mut });
      const nw = Math.round(N * r ** k), nh = k ? Math.round(N * r ** (k - 1)) - nw : 0, shake = k > 0 && ph < .35;
      if (k > 0) { A(g, .14, () => g.rect(fx0, hy0, fx1 - fx0, hh, c.a3)); g.line(fx0, wy0, fx1, wy0, c.mut, 1); if (hh >= 14) g.text('ヘキサン', fx1 - 4, wy0 - 3, { al: 'right', size: 11, col: c.mut }); }
      const tot = nw + nh;
      for (let i = 0; i < tot; i++) {
        let x, y; const u = rnd(i, k), v = rnd(i + 99, k);
        if (shake) { const top = hy0, all = wy1 - top; x = fx0 + 5 + Math.random() * (fx1 - fx0 - 10); y = top + 4 + Math.random() * (all - 8); }
        else if (i < nw) { x = fx0 + 5 + u * (fx1 - fx0 - 10); y = wy0 + 4 + v * (wy1 - wy0 - 8); }
        else { x = fx0 + 5 + u * (fx1 - fx0 - 10); y = hy0 + 3 + v * Math.max(1, hh - 6); }
        g.circle(x, y, 2.6, c.acc);
      }
      g.text(k === 0 ? '抽出前' : shake ? `${k} 回目：振る` : `${k} 回目：静置`, fx0, 30, { size: 12, b: 1 });
      const bx = 136, bw = W - bx - 10, base = 196, sc = 140, wbar = Math.min(28, bw / (p.n + 1) - 6);
      g.line(bx, base, bx + bw, base, c.mut, 1);
      for (let j = 0; j <= p.n; j++) { const f = r ** j, x = bx + j * (bw / (p.n + 1)) + 4; A(g, j <= k ? 1 : .25, () => g.rect(x, base - f * sc, wbar, f * sc, c.fc)); g.text(j + '', x + wbar / 2, base + 14, { al: 'center', size: 11, col: c.mut }); if (j <= k && j) g.text(f.toFixed(2), x + wbar / 2, base - f * sc - 4, { al: 'center', size: 11 }); }
      const y1 = base - sc / (1 + p.D), y2 = base - sc * Math.exp(-p.D);
      g.line(bx, y1, bx + bw, y1, c.ng, 1, [4, 3]); g.text(`1回で全部 ${(1 / (1 + p.D)).toFixed(2)}`, bx + bw, y1 - 3, { al: 'right', size: 11, col: c.ng });
      g.line(bx, y2, bx + bw, y2, c.ok, 1, [4, 3]); g.text(`無限に分けた極限 ${Math.exp(-p.D).toFixed(3)}`, bx + bw, y2 - 3, { al: 'right', size: 11, col: c.ok });
      g.text(`水に残る割合：${(r ** p.n).toFixed(3)}`, W - 8, 16, { al: 'right', size: 12, b: 1 });
      g.text('回数', bx + bw, base + 28, { al: 'right', size: 11, col: c.mut });
    }
  }, {
    h: 240, cap: '120 個の放射性原子核。1個ずつがいつ壊れるかはでたらめだが、単位時間に壊れる確率は一定なので、全体は一次反応と同じく半減期ごとに半分になる（点線は理論値）。',
    params: [{ k: 'T', l: '半減期 $T$', min: 1, max: 5, step: .5, v: 2, u: 's' }],
    init(g) { g.state.li = -1; },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, T = p.T, len = 5 * T + 2, li = Math.floor(g.t / len), tt = Math.min(5 * T, g.t % len);
      if (li !== s.li) { s.li = li; s.d = []; for (let i = 0; i < 120; i++) s.d.push(-T / Math.LN2 * Math.log(1 - Math.random())); }
      const gx = 12, gy = 40, cs = 11;
      s.d.forEach((d, i) => { const x = gx + (i % 10) * cs + 5, y = gy + Math.floor(i / 10) * cs + 5; if (d > tt) g.circle(x, y, 4, c.acc); else if (tt - d < .25) g.circle(x, y, 5, c.ng); else g.circle(x, y, 2, c.line); });
      const n = s.d.filter(d => d > tt).length;
      const o = { x: 150, y: 40, w: W - 160, h: H - 68, xmax: 5 * T, ymax: 120 }, G = g.axes({ ...o, xl: 't', yl: '残り' });
      const th = [], ac = []; for (let i = 0; i <= 100; i++) { const t = 5 * T * i / 100; th.push([G.X(t), G.Y(120 * .5 ** (t / T))]); if (t <= tt) ac.push([G.X(t), G.Y(s.d.filter(d => d > t).length)]); }
      g.poly(th, c.mut, 1.2, null, [4, 3]); g.poly(ac, c.fc, 2.5);
      for (let j = 1; j <= 4; j++) { g.line(G.X(j * T), o.y + o.h, G.X(j * T), o.y + o.h - 5, c.mut, 1); g.text(j + 'T', G.X(j * T), o.y + o.h + 14, { al: 'center', size: 11, col: c.mut }); }
      g.text(`経過 ${tt.toFixed(1)} s　残り ${n} 個（理論 ${(120 * .5 ** (tt / T)).toFixed(0)} 個）`, 8, 18, { size: 12, b: 1 });
    }
  }],
  b: `
<h4>分離操作：すべて「性質の差」を使う</h4>
<ul><li><b>蒸留・分留</b>：沸点（蒸気圧）の差を使います。温度計の球部は<b>枝の付け根</b>に置き、冷却器へ出ていく蒸気の温度を測ります（液の中では沸騰中の液温を測ってしまう）。冷却水は<b>下から上へ</b>流すと、冷却管の中が水で満たされ、しかも蒸気と逆向きの流れ（向流）になって出口まで温度差が保たれるので、よく冷えます。</li>
<li><b>昇華法</b>：ヨウ素は加熱すると固体から直接気体になり、冷えた面で固体に戻るので、砂と分けられます。</li>
<li><b>再結晶</b>：CuSO<sub>4</sub>·5H<sub>2</sub>O（式量 250）が $x$ g 析出すると、水和水 $\\frac{90}{250}x$ g の分だけ溶媒の水も減ります。</li>
<li><b>抽出</b>：溶媒への溶けやすさの差を使います。ヘキサンは水より軽い（密度約 0.66 g/cm<sup>3</sup>）ので上層です。</li></ul>
<div class="key">抽出の効率は分配平衡で決まります。ヘキサン中と水中の濃度の比 $D$ が一定なので、水 $V$、ヘキサン $V'$ で1回抽出すると、水に残る割合は $\\dfrac{1}{1+DV'/V}$。$D=3$、同体積なら $\\frac14$。同じ量のヘキサンを半分ずつ2回使うと $\\left(\\dfrac{1}{1+1.5}\\right)^2=0.16$ とさらに少なくなります。細かく分けるほど有利で、無限に分けた極限は $e^{-DV'/V}=e^{-3}\\approx0.05$ です。</div>
<sim0>
<h4>放射性壊変と半減期</h4>
<p>α 壊変では He の原子核（陽子2・中性子2）が飛び出すので、質量数 −4、原子番号 −2。β 壊変では原子核の中で中性子が陽子に変わって電子を放出する（n → p + e<sup>−</sup> + 反ニュートリノ）ので、質量数は変わらず原子番号が +1。<sup>14</sup>C は <sup>14</sup>N になります。</p>
<p>1個の原子核がいつ壊れるかは偶然ですが、単位時間に壊れる確率は一定です。だから壊れる数は残っている数に比例し（一次反応と同じ式）、$N=N_0\\left(\\frac12\\right)^{t/T}$。24 年で $\\frac18=\\left(\\frac12\\right)^3$ になったなら、半減期は 8 年です。</p>
<sim1>
<h4>電子配置と軌道</h4>
<p>主量子数 $n$ の電子殻には $n$ 種類の副殻があり、L 殻（$n=2$）は 2s と 2p（3つの軌道）からなります。1つの軌道に電子は逆向きのスピンで2個まで（パウリの排他原理）です。</p>
<div class="uni"><b>4s が 3d より先に埋まる理由</b> 多電子原子では、内側の電子が原子核の電荷をさえぎります（遮蔽）。s 軌道は原子核のすぐ近くまで入り込む確率がある（貫入）ため遮蔽されにくく、エネルギーが下がります。その結果、K や Ca では 4s のほうが 3d より低くなり、先に電子が入ります（$n+l$ の小さい順という経験則：4s は 4+0、3d は 3+2）。<br>
<b>混成軌道</b>：CH<sub>4</sub> の C は 2s と3つの 2p を混ぜた4つの sp<sup>3</sup> 混成軌道で、互いに最も離れる正四面体（109.5°）をつくります。C<sub>2</sub>H<sub>4</sub>・BF<sub>3</sub> は sp<sup>2</sup>（平面 120°）、C<sub>2</sub>H<sub>2</sub> は sp（直線）です。</div>
<h4>結合・分子間力・結晶</h4>
<ul><li>共有結合の極性は、電気陰性度の大きい原子のほうへ共有電子対が引き寄せられて生じます。</li>
<li>水素結合は、F, O, N（小さく電気陰性度が大きく、非共有電子対をもつ）に結合した H が、となりの分子の F, O, N に引き寄せられる結びつき。HF, H<sub>2</sub>O, NH<sub>3</sub> がつくります。ファンデルワールス力とともに分子間力で、共有結合よりずっと弱い力です。</li>
<li>共有結合の結晶（ダイヤモンド・SiO<sub>2</sub>）は全体が共有結合でつながるので融点が非常に高く、電子が結合に固定されて動けないので電気を通しにくい。黒鉛は層の中を動ける電子があるので例外です。イオン結晶は、融解液や水溶液でイオンが動けるようになると電気を通します。</li></ul>
<h4>気体・エントロピー・基本法則</h4>
<ul><li>気体の圧力は、分子が壁に衝突して運動量を渡すことで生じます。分子運動論では $PV=\\frac13Nm\\overline{v^2}$ で、温度が高いほど速く激しく衝突します。</li>
<li>エントロピーは粒子の並び方の数 $W$ を使って $S=k\\ln W$。氷が融けると $W$ が増えて $S$ が増加、凝縮・凝固・気体の溶解では減少します。</li>
<li>ラボアジエ（質量保存）、プルースト（定比例）、ドルトン（倍数比例：NO と NO<sub>2</sub> で N 14 g と結びつく O は 16 g : 32 g = 1 : 2）の法則は、「原子が整数個ずつ結びつく」ことの証拠です。気体反応の法則（ゲーリュサック）を説明するため、アボガドロは分子説を唱えました。</li>
<li>COD：KMnO<sub>4</sub> などで水中の有機物を酸化し、使った酸化剤を「同じ数の電子を受け取る O<sub>2</sub> の質量」に換算します（MnO<sub>4</sub><sup>−</sup> 1 mol は電子 5 mol、O<sub>2</sub> 1 mol は電子 4 mol を受け取る）。</li>
<li>透析ではコロイド粒子が膜を通れず、逆浸透では海水側に浸透圧より大きい圧力をかけて水だけを押し出します（溶液とコロイドの単元を参照）。</li></ul>
<h4>試験での使い方</h4>
<ul><li>抽出：1回あたり残る割合 $\\frac{1}{1+DV'/V}$ を回数分掛ける</li>
<li>半減期：$\\left(\\frac12\\right)^{t/T}$ の指数を数える</li>
<li>壊変：α は（質量数 −4、原子番号 −2）、β は（0、+1）</li>
<li>水和物の析出：水和水の分だけ溶媒の水も減る</li></ul>`
});
})();
