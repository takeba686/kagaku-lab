/* 熱：くわしい解説 */
(() => {
// 標準正規乱数（Box–Muller）
const gs = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random()); };
// 半透明の塗り
const fillA = (g, pts, col, a) => { g.ctx.save(); g.ctx.globalAlpha = a == null ? .22 : a; g.poly(pts, null, 0, col); g.ctx.restore(); };
const cl = (x, a, b) => Math.max(a, Math.min(b, x));

/* ================= t-heat ================= */
PDEEP.add('t-heat', {
  t: '混ぜた後の温度は、なぜ「熱容量で重み付けした平均」になるのか',
  sims: [{
    h: 240, cap: '断熱容器の中で、金属 A と水 B（$100$ g、熱容量 $420$ J/K、$20$ ℃）を接触させる。熱の流れ（矢印の太さ）は温度差に比例するので、差が縮むほどゆっくりになり、最後は平衡温度 $T_f$ に落ち着く。初期値は「金属 $200$ g・比熱 $0.42$・$80$ ℃」の問題と同じ。',
    params: [{ k: 'CA', l: 'A の熱容量', min: 42, max: 840, step: 42, v: 84, u: 'J/K' }, { k: 'TA', l: 'A の温度', min: 40, max: 100, step: 5, v: 80, u: '℃' }],
    draw(g) {
      const { W, H, p, c } = g, CB = 420, TB = 20, Tf = (p.CA * p.TA + CB * TB) / (p.CA + CB);
      const per = 7, t = g.t % per, d = Math.exp(-1.1 * t);
      const ta = Tf + (p.TA - Tf) * d, tb = Tf + (TB - Tf) * d;
      g.text(`平衡温度 Tf = ${Tf.toFixed(1)} ℃`, 10, 18, { size: 13, b: 1 });
      g.text(`A が失った熱 ${(p.CA * (p.TA - ta)).toFixed(0)} J ＝ B が得た熱 ${(CB * (tb - TB)).toFixed(0)} J`, 10, 36, { size: 12 });
      // 温度計バー
      const yb = H - 34, yt = 58, sc = (yb - yt) / 100;
      [[24, ta, c.acc, 'A'], [80, tb, c.a2, 'B 水']].forEach(([x, T, col, nm]) => {
        g.rect(x, yt, 24, yb - yt, null, c.mut);
        g.rect(x, yb - T * sc, 24, T * sc, col);
        g.text(nm, x + 12, yb + 15, { al: 'center', size: 12, b: 1 });
        g.text(T.toFixed(0) + '℃', x + 12, yb + 29, { al: 'center', size: 11, col: c.mut });
      });
      g.line(18, yb - Tf * sc, 110, yb - Tf * sc, c.ink, 1, [3, 3]);
      const fr = (ta - tb) / Math.max(1, p.TA - TB);
      if (fr > .02) g.arrow(52, yt + 40, 76, yt + 40, c.a4, 1 + 6 * fr);
      g.text('熱', 64, yt + 28, { al: 'center', size: 12, col: c.a4 });
      // 温度の時間変化
      const A = g.axes({ x: 140, y: 50, w: W - 150, h: H - 84, xmax: per, ymin: 0, ymax: 100, xl: '時間', yl: 'T [℃]' });
      const pa = [], pb = [];
      for (let i = 0; i <= 60; i++) { const s = t * i / 60, e = Math.exp(-1.1 * s); pa.push([A.X(s), A.Y(Tf + (p.TA - Tf) * e)]); pb.push([A.X(s), A.Y(Tf + (TB - Tf) * e)]); }
      g.line(A.X(0), A.Y(Tf), A.X(per), A.Y(Tf), c.mut, 1, [4, 4]);
      g.text('Tf', A.X(per) - 2, A.Y(Tf) - 4, { al: 'right', size: 11, col: c.mut });
      g.poly(pa, c.acc, 2.5); g.poly(pb, c.a2, 2.5);
    }
  }, {
    h: 250, cap: '$100$ g の氷（$-20$ ℃）に一定の割合で熱を加える。横軸は加えた熱量。氷の区間は水の区間の2倍の傾き（比熱が半分）。平らな区間では、熱は分子どうしの結びつきを切るのに使われ、温度は上がらない。',
    init(g) { g.state.ms = Array.from({ length: 16 }, (_, i) => ({ lx: 32 + (i % 4) * 18, ly: 0, r: Math.floor(i / 4), fx: 32 + (i % 4) * 18, fy: 0, vx: gs(), vy: gs() })); },
    draw(g) {
      const { W, H, c } = g, Qm = 120, per = 8.5, Q = Math.min(Qm, (g.t % per) / (per - 1.5) * Qm), dt = g.dt;
      const TQ = q => q < 4.2 ? -20 + q / 0.21 : q < 37.6 ? 0 : q < 79.6 ? (q - 37.6) / 0.42 : 100;
      const T = TQ(Q);
      const A = g.axes({ x: 138, y: 26, w: W - 148, h: H - 52, xmin: 0, xmax: Qm, ymin: -30, ymax: 110, xl: 'Q [kJ]', yl: 'T [℃]' });
      g.line(A.X(0), A.Y(100), A.X(Qm), A.Y(100), c.line, 1, [3, 3]);
      g.text('100', A.X(0) - 3, A.Y(100) + 4, { al: 'right', size: 11, col: c.mut });
      g.text('0', A.X(0) - 3, A.Y(0) + 4, { al: 'right', size: 11, col: c.mut });
      g.text('-20', A.X(0) - 3, A.Y(-20) + 4, { al: 'right', size: 11, col: c.mut });
      const full = [], done = [];
      for (let i = 0; i <= 240; i++) { const q = Qm * i / 240; full.push([A.X(q), A.Y(TQ(q))]); if (q <= Q) done.push([A.X(q), A.Y(TQ(q))]); }
      done.push([A.X(Q), A.Y(T)]);
      g.poly(full, c.line, 1.5, null, [4, 4]); g.poly(done, c.acc, 2.5);
      g.circle(A.X(Q), A.Y(T), 5, c.acc);
      g.text('融解', A.X(21), A.Y(0) - 6, { al: 'center', size: 11, col: c.mut });
      g.text('水', A.X(52), A.Y(52), { size: 11, col: c.mut });
      g.text('沸騰', A.X(100), A.Y(100) - 6, { al: 'center', size: 11, col: c.mut });
      g.text('沸騰はさらに226 kJ続く', A.X(Qm), A.Y(22), { al: 'right', size: 11, col: c.mut });
      // 分子の箱
      const bx = 14, by = 30, bw = 102, bb = H - 26;
      g.rect(bx, by, bw, bb - by, null, c.mut);
      const fm = cl((Q - 4.2) / 33.4, 0, 1), fb = cl((Q - 79.6) / 225.7, 0, 1), amp = .5 + 2.6 * (T + 20) / 120;
      const s = g.state, liqTop = bb - 72;
      s.ms.forEach((m, i) => {
        m.ly = bb - 12 - m.r * 16;
        let x, y;
        if (i < Math.round(fb * 16 + .2) && fb > 0) {
          const sp = 110; m.fx += m.vx * sp * dt; m.fy += m.vy * sp * dt;
          if (m.fx < bx + 6 || m.fx > bx + bw - 6) m.vx *= -1; if (m.fy < by + 6) m.vy = Math.abs(m.vy); if (m.fy > liqTop - 8) m.vy = -Math.abs(m.vy);
          m.fx = cl(m.fx, bx + 6, bx + bw - 6); m.fy = cl(m.fy, by + 6, bb - 6); x = m.fx; y = m.fy;
        } else if (i < fm * 16) {
          const sp = 14 + T * .25; m.fx += m.vx * sp * dt; m.fy += m.vy * sp * dt;
          if (m.fx < bx + 6 || m.fx > bx + bw - 6) m.vx *= -1; if (m.fy < liqTop) m.vy = Math.abs(m.vy); if (m.fy > bb - 6) m.vy = -Math.abs(m.vy);
          m.fx = cl(m.fx, bx + 6, bx + bw - 6); m.fy = cl(m.fy, by + 6, bb - 6); x = m.fx; y = m.fy;
        } else {
          x = m.lx + amp * Math.sin(g.t * 23 + i * 7.1); y = m.ly + amp * Math.cos(g.t * 19 + i * 3.3);
          m.fx = x; m.fy = y;
        }
        g.circle(x, y, 5, i < fm * 16 ? c.a2 : c.fc);
      });
      const nm = Q < 4.2 ? '固体（氷）' : Q < 37.6 ? '融解中' : Q < 79.6 ? '液体（水）' : '沸騰中';
      g.text(nm, bx + bw / 2, 20, { al: 'center', size: 12, b: 1 });
      g.text(`${T.toFixed(0)} ℃`, bx + bw - 4, by + 14, { al: 'right', size: 11, col: c.mut });
    }
  }],
  b: `
<h4>熱量は「移動したエネルギー」、比熱は「温まりにくさ」</h4>
<p>熱は、温度差があるところで移動するエネルギーです。物体に熱が入ると、物体をつくる分子の運動が激しくなり、温度が上がります。温度変化があまり大きくない範囲では、必要な熱量は</p>
<ul><li>質量に比例する（同じ物体を2個並べれば、必要な熱は2倍）</li><li>温度変化に比例する（$10$ K 上げるには $1$ K の $10$ 倍）</li></ul>
<p>この2つの比例をまとめ、物質ごとの比例定数を比熱 $c$ と呼びます。物体全体についての比例定数が熱容量 $C$ です。</p>
<div class="eq">$\\displaystyle Q=mc\\,\\Delta T,\\qquad C=mc,\\qquad Q=C\\,\\Delta T$</div>
<p>$\\Delta T$ は温度の<b>差</b>です。℃ と K は目盛りの間隔が同じなので、差なら ℃ のまま使えます（水 $200$ g を $20$ ℃→$70$ ℃：$200\\times4.2\\times50=4.2\\times10^4$ J）。</p>
<h4>熱平衡の温度は「熱容量の重心」</h4>
<div class="key">断熱容器の中では外とのエネルギーのやりとりがないので、<b>高温側が失った熱＝低温側が得た熱</b>（エネルギー保存）です。熱容量 $C_1,\\ C_2$、温度 $T_1>T_2$ の物体が平衡温度 $T$ になるとき
<div class="eq">$C_1(T_1-T)=C_2(T-T_2)$</div>
<div class="eq">$\\displaystyle T=\\frac{C_1T_1+C_2T_2}{C_1+C_2}$</div>
これは「重さ $C_1,\\ C_2$ のおもりを $T_1,\\ T_2$ の位置に置いたときの重心」と同じ形です。熱容量の大きい側の温度に近づきます。</div>
<p>極限で検算できます。$C_2\\to0$（相手が熱をほとんど蓄えない）なら $T\\to T_1$、$C_1=C_2$ ならちょうど真ん中です。たとえば金属 $84$ J/K（$80$ ℃）と水 $420$ J/K（$20$ ℃）なら、重みは $1:5$ なので $T=20+60\\times\\frac16=30$ ℃。熱容量 $C$（$2T_0$）と $2C$（$T_0$）なら $T=\\frac43T_0$ です。</p>
<sim0>
<p>注意：比熱を2倍にしても、水の温度上昇は2倍になりません。金属側の温度の下がり方も同時に小さくなるからです。$250$ g・比熱 $0.90$ の球（$100$ ℃）を $700$ J/K・$20$ ℃ に入れると、$225(100-T)=700(T-20)$ より $T\\fallingdotseq39$ ℃ です。</p>
<h4>熱量計：容器も熱を吸い、逃げた熱は「延長」で補う</h4>
<ul><li><b>容器の熱容量</b>：容器（かくはん棒・温度計を含む）も一緒に温まるので、得た熱は $(m_{\\text{水}}c_{\\text{水}}+C_{\\text{容器}})\\Delta T$。湯 $50$ g が $28$ K 下がって出した $5880$ J が $(420+C)\\times12$ なら $C=70$ J/K です。</li>
<li><b>外挿（延長）</b>：最高温度に達した後にゆっくり下がるのは、周囲へ熱が逃げているからです。最高温度に達するまでの間にも熱は逃げているので、冷えていく直線を投入した時刻まで延長した温度が「逃げなかった場合」の推定値になります。</li>
<li><b>誤差の向き</b>：$c=\\dfrac{C_{\\text{全}}\\,\\Delta T_{\\text{水}}}{m\\,(100-T)}$ の形を見ます。投入前に球が冷めていた（実際に出した熱が小さい）→ 分子が小さくなり $c$ は小さく求まる。熱湯が付いていた（余分な熱が入る）→ 分子が大きくなり $c$ は大きく求まる。</li></ul>
<h4>状態変化の間、温度が一定なのはなぜか</h4>
<p>温度は分子の<b>運動エネルギーの平均</b>の目安です（「気体分子運動論」参照）。融解や沸騰の間、加えた熱は分子どうしを結びつけている力に逆らって引き離すこと、つまり<b>位置エネルギー</b>を増やすことに使われ、運動エネルギーは増えません。だから温度は一定です。この熱が潜熱で、$1$ g あたり融解熱は約 $334$ J、蒸発熱は約 $2.26\\times10^3$ J。気体では分子を完全に引き離すので、蒸発熱の方がずっと大きくなります。</p>
<sim1>
<p>一定の割合 $P$ [W] で加熱すると、温度の上がる速さは $\\dfrac{\\Delta T}{\\Delta t}=\\dfrac{P}{mc}$。同じ質量なら<b>傾きは比熱に反比例</b>します。氷の区間の傾きが水の区間の2倍なのは、氷の比熱（約 $2.1$）が水（$4.2$ J/(g·K)）の半分だからです。</p>
<div class="uni"><b>比熱の大きさを分子から説明する（等分配則）</b><br>
固体の原子は格子点のまわりで3方向に振動しています。統計力学の<b>エネルギー等分配則</b>（後述の「気体分子運動論」）によれば、運動エネルギー $\\frac12mv_x^2$ や位置エネルギー $\\frac12kx^2$ のような「2乗の項」1つあたり平均 $\\frac12k_BT$ のエネルギーが割り当てられます。振動1方向には運動と位置の2項があるので、1原子あたり $3\\times2\\times\\frac12k_BT=3k_BT$。1 mol では
<div class="eq">$U=3RT\\ \\Rightarrow\\ \\dfrac{dU}{dT}=3R\\fallingdotseq25$ J/(mol·K)</div>
（デュロン・プティの法則）。1 g あたりにすると $\\dfrac{3R}{M}$ で、銅（$M=63.5$）は $0.39$、アルミニウム（$27$）は $0.92$、鉛（$207$）は $0.12$ J/(g·K) と、実測値とよく合います。<b>重い原子ほど 1 g あたりの原子数が少ないので比熱が小さい</b>のです。水は $1$ mol あたり約 $75$ J/(mol·K) と大きく、水素結合のネットワークにもエネルギーが蓄えられるためです。</div>
<div class="uni"><b>なぜ熱は高温から低温へ流れ、温度が等しくなったら止まるのか</b><br>
熱 $dQ$ を受け取った物体のエントロピーは $dS=\\dfrac{dQ}{T}$ だけ増えます。高温 $T_1$ から低温 $T_2$ へ $dQ$ が移ると、全体では
<div class="eq">$\\displaystyle dS=\\frac{dQ}{T_2}-\\frac{dQ}{T_1}>0$</div>
熱力学第二法則（孤立系のエントロピーは減らない）により、熱はこの向きにだけ自然に流れます。$T_1=T_2$ でエントロピーが最大になり、流れは止まります。これが熱平衡です。</div>
<h4>試験での使い方</h4>
<ul><li>混合 → 「失った熱＝得た熱」を1本書く。答えは重み付き平均になるかで検算</li>
<li>容器・かくはん棒の熱容量を足し忘れない。g と kg、℃ の差は K の差</li>
<li>加熱曲線 → 平らな区間は潜熱、傾きは $\\dfrac{P}{mc}$</li>
<li>誤差の問題 → 求める式の分子・分母のどちらがずれるかを見る</li></ul>`
});

/* ================= t-gas ================= */
PDEEP.add('t-gas', {
  t: 'なぜ $PV=nRT$ の1本で、ボイル・シャルルの法則がすべて表せるのか',
  sims: [{
    h: 240, cap: '温度一定で体積を変える（注射器の実験）。左の $P$-$V$ グラフは双曲線、右の $P$-$\\frac1V$ グラフは原点を通る直線。点は $300$ K での測定値、破線は $300$ K の曲線。',
    params: [{ k: 'T', l: '温度 $T$', min: 200, max: 600, step: 50, v: 300, u: 'K' }],
    draw(g) {
      const { W, H, p, c } = g, K = 1992 * p.T / 300, K0 = 1992, w = (W - 30) / 2;
      const vmin = Math.max(10, K / 250), v = vmin + (50 - vmin) * (.5 + .5 * Math.sin(g.t * .9)), P = K / v;
      g.text(`PV = ${K.toFixed(0)} kPa·mL（一定）`, 10, 18, { size: 13, b: 1 });
      const A = g.axes({ x: 28, y: 30, w: w - 20, h: H - 58, xmax: 60, ymax: 250, xl: 'V [mL]', yl: 'P [kPa]' });
      const B = g.axes({ x: 28 + w, y: 30, w: w - 20, h: H - 58, xmax: .1, ymax: 250, xl: '1/V', yl: 'P' });
      [[100, A], [200, A]].forEach(([y, X]) => g.text(String(y), X.X(0) - 2, X.Y(y) + 4, { al: 'right', size: 11, col: c.mut }));
      [20, 40].forEach(x => g.text(String(x), A.X(x), A.Y(0) + 14, { al: 'center', size: 11, col: c.mut }));
      const cur = (k, X, col, wd, d) => { const pts = []; for (let i = 0; i <= 60; i++) { const vv = Math.max(8, k / 250) + (60 - Math.max(8, k / 250)) * i / 60; pts.push([X.X(vv), X.Y(k / vv)]); } g.poly(pts, col, wd, null, d); };
      cur(K0, A, c.mut, 1, [4, 4]); cur(K, A, c.fc, 2.5);
      g.line(B.X(0), B.Y(0), B.X(Math.min(.1, 250 / K0)), B.Y(Math.min(250, K0 * .1)), c.mut, 1, [4, 4]);
      g.line(B.X(0), B.Y(0), B.X(Math.min(.1, 250 / K)), B.Y(Math.min(250, K * .1)), c.fc, 2.5);
      [[20, 100], [25, 80], [40, 50], [50, 40]].forEach(([vv, pp]) => { g.circle(A.X(vv), A.Y(pp), 3, c.ink); g.circle(B.X(1 / vv), B.Y(pp), 3, c.ink); });
      g.circle(A.X(v), A.Y(P), 6, c.acc); g.circle(B.X(1 / v), B.Y(P), 6, c.acc);
      g.text(`V=${v.toFixed(0)}, P=${P.toFixed(0)}`, A.X(60), A.Y(220), { al: 'right', size: 11, col: c.acc });
    }
  }, {
    h: 230, cap: '圧力一定で温度を変えたときの体積（$8.0\\times10^{-4}$ mol）。どの圧力の直線も、延長すると $-273$ ℃ で $V=0$ に集まる。だから $V$ は ℃ ではなく絶対温度 $T=t+273$ に比例する（点線部分は実際には液化する範囲）。',
    params: [{ k: 'P', l: '圧力 $P$', min: 50, max: 200, step: 10, v: 100, u: 'kPa' }],
    draw(g) {
      const { W, H, p, c } = g, Vof = (t, P) => 6.64 * (t + 273) / P;
      const A = g.axes({ x: 20, y: 44, w: W - 32, h: H - 70, xmin: -300, xmax: 200, ymin: 0, ymax: 70, xl: 't [℃]', yl: '' });
      g.line(A.X(0), A.Y(0), A.X(0), A.Y(70), c.line, 1, [3, 3]);
      g.text('0℃', A.X(0) + 3, A.Y(0) + 14, { size: 11, col: c.mut });
      g.text('-273℃', A.X(-273), A.Y(0) + 14, { al: 'center', size: 11, col: c.a4 });
      g.text('V [mL]', A.X(-300) + 4, A.Y(70) + 10, { size: 11, col: c.mut });
      [50, 100, 200].forEach(P => { g.line(A.X(-273), A.Y(0), A.X(200), A.Y(Math.min(70, Vof(200, P))), c.line, 1); });
      g.line(A.X(-273), A.Y(0), A.X(-150), A.Y(Vof(-150, p.P)), c.fc, 2, [3, 4]);
      const te = Math.min(200, 70 * p.P / 6.64 - 273);
      g.line(A.X(-150), A.Y(Vof(-150, p.P)), A.X(te), A.Y(Vof(te, p.P)), c.fc, 2.5);
      g.circle(A.X(-273), A.Y(0), 4, c.a4);
      const t = Math.round(-100 + 150 * (1 + Math.sin(g.t * .8)) * Math.min(1, (te + 100) / 300)), V = Vof(t, p.P);
      g.circle(A.X(t), A.Y(V), 6, c.acc);
      g.text(`t = ${t} ℃ → T = ${t + 273} K、V = ${V.toFixed(1)} mL`, 10, 18, { size: 12, b: 1 });
      g.text('27℃→127℃ で V は 400/300 倍（127/27 倍ではない）', 10, 36, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>出発点は3つの実験法則</h4>
<ul><li><b>ボイルの法則</b>：温度一定なら $PV=$ 一定</li>
<li><b>シャルルの法則</b>：圧力一定なら $V$ は絶対温度 $T$ に比例</li>
<li>体積一定なら $P$ は絶対温度 $T$ に比例</li></ul>
<p>ボイルの法則を確かめるには、$P$-$V$ グラフ（双曲線）ではなく、横軸に $\\frac1V$ をとって<b>原点を通る直線</b>になるかを見ます。「比例」は直線で確かめるのが確実だからです。</p>
<sim0>
<h4>絶対温度はなぜ必要か</h4>
<p>圧力一定で温度を変えると、体積は温度の1次関数になります。どの圧力でも、この直線を低温側へ延長すると約 $-273$ ℃ で $V=0$ になります。そこで $-273.15$ ℃ を原点に選び直した温度 $T=t+273$ が絶対温度です。こうすると「1次関数」が「比例」になります。</p>
<sim1>
<p>比例は原点のある目盛りでしか成り立ちません。$27$ ℃→$127$ ℃ で圧力（体積一定）は $\\frac{400}{300}=\\frac43$ 倍で、$\\frac{127}{27}$ 倍ではありません。差 $\\Delta T$ は ℃ でもよいが、<b>比や積には必ず K</b> を使います。</p>
<h4>状態方程式への組み立て</h4>
<p>3つの法則をまとめると、一定量の気体では</p>
<div class="eq">$\\displaystyle \\frac{PV}{T}=\\text{一定}$</div>
<p>（ボイル・シャルルの法則）。では、この「一定」の値は何で決まるでしょうか。同じ $P,\\ T$ の気体を2つ並べて1つにすると、$P,\\ T$ はそのままで $V$ だけが2倍になります。つまり $\\frac{PV}{T}$ は<b>気体の量に比例</b>します。比例定数を $R$ と書けば</p>
<div class="key">$\\displaystyle \\frac{PV}{T}=nR\\quad\\Longleftrightarrow\\quad PV=nRT$<br>
$PV/(RT)$ は<b>物質量 $n$ そのもの</b>です。だから「温度も圧力も体積も変わる」問題でも、閉じ込めた気体なら $\\frac{PV}{T}$ が一定、気体が移動するなら $\\sum\\frac{PV}{RT}$（物質量の和）が保存、と考えればすべて解けます。</div>
<p>$R$ の値は「$0$ ℃・$1$ 気圧で $1$ mol が $22.4$ L」から求まります：$R=\\dfrac{1.013\\times10^5\\times22.4\\times10^{-3}}{273}\\fallingdotseq8.31$ J/(mol·K)。$PV$ の単位 Pa·m³ $=$ N·m $=$ J なので、$R$ はエネルギー÷(mol·K) です。</p>
<h4>典型問題はすべて「$n=\\frac{PV}{RT}$」</h4>
<ul><li><b>容器をつなぐ（温度一定）</b>：物質量の和が保存。$PV+2P\\cdot2V=P_1\\cdot3V$ より $P_1=\\frac53P$。</li>
<li><b>温度の違う容器をつなぐ</b>：つながっていれば圧力は等しい。体積 $V$ どうしで $T$ と $2T$ なら $n_AT=n_B\\cdot2T$ より $n_A=\\frac23n$。<b>冷たい側に多く集まる</b>。</li>
<li><b>ピストンで仕切る</b>：静止 → 両側の圧力が等しい。$P,\\ T$ が同じなら $V\\propto n$。</li>
<li><b>$P$-$T$ グラフ</b>：$P=\\dfrac{nR}{V}T$ なので傾き $\\dfrac{nR}{V}$。傾きが小さいほど体積が大きい。</li>
<li><b>密度</b>：$\\rho=\\dfrac{nM}{V}=\\dfrac{PM}{RT}$。圧縮すれば増え、温めれば減る。</li>
<li><b>単位</b>：$1$ mL $=10^{-6}$ m³、$1$ L $=10^{-3}$ m³。$100$ kPa・$20$ mL なら $PV=2.0$ J、$300$ K で $n=\\frac{2.0}{8.3\\times300}\\fallingdotseq8.0\\times10^{-4}$ mol。</li></ul>
<div class="uni"><b>分子で見た状態方程式</b><br>
$n=\\dfrac{N}{N_A}$、ボルツマン定数 $k_B=\\dfrac{R}{N_A}$ を使うと
<div class="eq">$\\displaystyle P=\\frac{N}{V}k_BT$</div>
圧力は<b>単位体積あたりの分子数と温度だけ</b>で決まり、分子の種類（質量）によりません（理由は「気体分子運動論」で導きます）。ここから、同温・同圧・同体積の気体は同数の分子を含む（アボガドロの法則）こと、混合気体の圧力は各成分の分圧の和になる（ドルトンの分圧の法則）ことがすぐ出ます。</div>
<div class="uni"><b>実在気体と理想気体のずれ（ファンデルワールスの式）</b><br>
実際の分子には大きさがあり、互いに引き合います。これを補正したのが
<div class="eq">$\\displaystyle \\Big(P+\\frac{an^2}{V^2}\\Big)(V-nb)=nRT$</div>
$b$ は分子自身が占める体積、$a$ は引力で壁に当たる勢いが弱まる効果です。低圧（分子がまばら）・高温（引力が効かない）ほど補正は小さく、$PV=nRT$ に近づきます。低温で直線がずれ、液化するのはこの引力のためです。</div>
<h4>試験での使い方</h4>
<ul><li>まず「物質量が一定か、移動するか」を判断。一定なら $\\frac{PV}{T}$ 一定、移動するなら物質量の和を保存</li>
<li>ピストン・つながった容器 → 圧力が等しい（力のつり合い）</li>
<li>温度は K に直してから比をとる。体積は m³ に直してから $R$ を使う</li></ul>`
});

/* ================= t-kin ================= */
PDEEP.add('t-kin', {
  t: '気体の圧力と温度は、分子の運動からどう決まるのか',
  sims: [{
    h: 260, cap: '箱の中を飛ぶ分子（分子どうしは衝突しない理想気体）。右の壁（ピストン）が受けた力積を時間で割った「測定した力」が、理論値 $N m\\overline{v_x^2}/L$ に近づいていく。温度を上げると力は $T$ に比例し、$L$ を2倍にすると半分になる。',
    params: [{ k: 'T', l: '温度 $T$', min: 100, max: 600, step: 50, v: 300, u: 'K' }, { k: 'L', l: '箱の長さ $L$', min: 100, max: 220, step: 20, v: 180, u: '' }],
    init(g) {
      const s = g.state, sig = 55 * Math.sqrt(g.p.T / 300), h = g.H - 72;
      s.ps = Array.from({ length: 50 }, () => ({ x: Math.random() * g.p.L, y: Math.random() * h, vx: gs() * sig, vy: gs() * sig }));
      s.imp = 0; s.time = 0; s.fl = [];
    },
    draw(g) {
      const { H, p, c, dt } = g, s = g.state, x0 = 14, y0 = 58, h = H - 72, L = p.L;
      s.time += dt;
      for (const q of s.ps) {
        q.x += q.vx * dt; q.y += q.vy * dt;
        if (q.x < 0) { q.x = -q.x; q.vx = -q.vx; }
        if (q.x > L) { q.x = 2 * L - q.x; s.imp += 2 * Math.abs(q.vx); q.vx = -q.vx; s.fl.push({ y: q.y, t: g.t }); }
        if (q.y < 0) { q.y = -q.y; q.vy = -q.vy; }
        if (q.y > h) { q.y = 2 * h - q.y; q.vy = -q.vy; }
      }
      s.fl = s.fl.filter(f => g.t - f.t < .25);
      const th = s.ps.reduce((a, q) => a + q.vx * q.vx, 0) / L, ms = s.time > .3 ? s.imp / s.time : 0;
      g.text(`測定した力 F = ${s.time > .3 ? (ms / 100).toFixed(1) : '…'}`, 10, 18, { size: 13, b: 1, col: c.acc });
      g.text(`理論 N m⟨vx²⟩/L = ${(th / 100).toFixed(1)}`, 10, 36, { size: 13, b: 1, col: c.fc });
      if (s.time > .3) g.text(`比 ${(ms / th).toFixed(2)}`, g.W - 10, 18, { al: 'right', size: 12, col: c.mut });
      g.text(`経過 ${s.time.toFixed(0)} s`, g.W - 10, 36, { al: 'right', size: 12, col: c.mut });
      g.rect(x0, y0, L, h, null, c.mut);
      g.line(x0 + L, y0 - 4, x0 + L, y0 + h + 4, c.fc, 5);
      g.line(x0 + L, y0 + h / 2, Math.min(g.W - 4, x0 + L + 60), y0 + h / 2, c.fc, 3);
      for (const f of s.fl) { g.ctx.save(); g.ctx.globalAlpha = 1 - (g.t - f.t) / .25; g.circle(x0 + L, y0 + f.y, 7, null, c.acc, 2); g.ctx.restore(); }
      s.ps.forEach((q, i) => g.circle(x0 + q.x, y0 + q.y, i ? 3 : 4.5, i ? c.a2 : c.acc));
      g.text('L', x0 + L / 2, y0 + h + 13, { al: 'center', size: 11, col: c.mut });
    }
  }, {
    h: 250, cap: '分子の速さの分布（棒：800 個の分子を抽選し続けた結果、曲線：マクスウェル分布、破線：$300$ K）。温度を上げると山は速い側へ移って低く広がる（面積はいつも1）。分子量が小さいほど速い。',
    params: [{ k: 'T', l: '温度 $T$', min: 100, max: 1000, step: 50, v: 300, u: 'K' }, { k: 'M', l: '分子量 $M$', min: 4, max: 44, step: 4, v: 28, u: '' }],
    init(g) {
      const a = Math.sqrt(8.31 * g.p.T / (g.p.M * 1e-3));
      g.state.sp = Array.from({ length: 800 }, () => Math.hypot(gs() * a, gs() * a, gs() * a));
    },
    draw(g) {
      const { W, H, p, c } = g, s = g.state, a = Math.sqrt(8.31 * p.T / (p.M * 1e-3)), a0 = Math.sqrt(8.31 * 300 / (p.M * 1e-3));
      for (let k = 0; k < 12; k++) s.sp[Math.floor(Math.random() * 800)] = Math.hypot(gs() * a, gs() * a, gs() * a);
      const vmax = 3000, ym = .0046, A = g.axes({ x: 16, y: 40, w: W - 28, h: H - 64, xmax: vmax, ymax: ym, xl: 'v [m/s]', yl: '' });
      const bw = 100, nb = vmax / bw, cnt = new Array(nb).fill(0);
      s.sp.forEach(v => { const i = Math.floor(v / bw); if (i < nb) cnt[i]++; });
      cnt.forEach((n, i) => { const y = Math.min(ym, n / 800 / bw); g.ctx.save(); g.ctx.globalAlpha = .35; g.rect(A.X(i * bw) + 1, A.Y(y), A.X(bw) - A.X(0) - 2, A.Y(0) - A.Y(y), c.a2); g.ctx.restore(); });
      const f = (v, a) => Math.sqrt(2 / Math.PI) * v * v / (a * a * a) * Math.exp(-v * v / (2 * a * a));
      const cur = (a, col, w, d) => { const pts = []; for (let i = 0; i <= 150; i++) { const v = vmax * i / 150; pts.push([A.X(v), A.Y(Math.min(ym, f(v, a)))]); } g.poly(pts, col, w, null, d); };
      cur(a0, c.mut, 1.2, [4, 4]); cur(a, c.fc, 2.5);
      const vp = Math.SQRT2 * a, vr = Math.sqrt(3) * a;
      g.line(A.X(vp), A.Y(0), A.X(vp), A.Y(Math.min(ym, f(vp, a))), c.a3, 1.5, [3, 3]);
      g.line(A.X(vr), A.Y(0), A.X(vr), A.Y(Math.min(ym, f(vr, a))), c.acc, 2);
      const nm = { 4: 'He', 28: 'N₂', 32: 'O₂', 44: 'CO₂' }[p.M] || '';
      g.text(`${nm} ${p.T} K　最大確率の速さ ${vp.toFixed(0)} m/s`, 10, 16, { size: 12, col: c.a3 });
      g.text(`二乗平均速度 √(3RT/M) = ${vr.toFixed(0)} m/s`, 10, 32, { size: 12, b: 1, col: c.acc });
    }
  }],
  b: `
<h4>圧力は「壁に当たる分子の力積」の平均</h4>
<p>一辺 $L$ の立方体の容器に、質量 $m$ の分子が $N$ 個入っているとします。1個の分子に注目し、右の壁（面積 $L^2$）だけを考えます。</p>
<ol><li><b>1回の衝突</b>：弾性衝突で $v_x\\to-v_x$。分子の運動量変化は $-2mv_x$ なので、作用・反作用で壁は $2mv_x$ の力積を受けます（$mv_x$ ではない！）。</li>
<li><b>衝突の頻度</b>：往復 $2L$ を速さ $v_x$ で進むので、時間 $\\frac{2L}{v_x}$ ごとに1回、1秒あたり $\\frac{v_x}{2L}$ 回。</li>
<li><b>平均の力</b>：力積 × 回数 $=2mv_x\\cdot\\dfrac{v_x}{2L}=\\dfrac{mv_x^2}{L}$。</li>
<li><b>全分子で足す</b>：$F=\\dfrac{Nm\\overline{v_x^2}}{L}$。</li></ol>
<sim0>
<p>分子はどの向きにも同じように飛んでいるので $\\overline{v_x^2}=\\overline{v_y^2}=\\overline{v_z^2}=\\frac13\\overline{v^2}$。これが係数 $\\frac13$ の正体です。$P=\\dfrac{F}{L^2}$、$V=L^3$ として</p>
<div class="eq">$\\displaystyle P=\\frac{Nm\\overline{v^2}}{3V}$</div>
<p>「エネルギー÷体積」の形（J/m³ $=$ N/m²）になっていることも確かめられます。なお、分子どうしが衝突しても運動量の総和は変わらないので、壁が受ける力の平均は変わりません。</p>
<h4>温度とは「分子1個の運動エネルギー」</h4>
<p>上の式を $PV=nRT=Nk_BT$（$k_B=\\frac{R}{N_A}$）と比べると $\\frac13Nm\\overline{v^2}=Nk_BT$、つまり</p>
<div class="key">$\\displaystyle \\frac12m\\overline{v^2}=\\frac32k_BT$<br>
<b>絶対温度は、分子1個の並進運動エネルギーの平均に比例する量</b>です。$x,\\ y,\\ z$ 各方向に $\\frac12k_BT$ ずつ分配されています。分子の種類によらないので、同じ温度なら軽い分子ほど速く動きます。</div>
<p>ここから、単原子分子理想気体の内部エネルギー（分子の運動エネルギーの総和。分子間力がないので位置エネルギーはない）は</p>
<div class="eq">$\\displaystyle U=N\\cdot\\frac32k_BT=\\frac32nRT$</div>
<p>と、<b>温度だけで決まります</b>。また $k_B=\\dfrac{R}{N_A}=\\dfrac{8.31}{6.02\\times10^{23}}\\fallingdotseq1.38\\times10^{-23}$ J/K は「分子1個あたりの気体定数」です。</p>
<h4>二乗平均速度</h4>
<p>$m N_A=M$（モル質量 [kg/mol]）なので</p>
<div class="eq">$\\displaystyle \\sqrt{\\overline{v^2}}=\\sqrt{\\frac{3k_BT}{m}}=\\sqrt{\\frac{3RT}{M}}$</div>
<ul><li>$300$ K のヘリウム（$M=4.0\\times10^{-3}$ kg/mol）：$\\sqrt{\\frac{3\\times8.3\\times300}{4.0\\times10^{-3}}}\\fallingdotseq1.4\\times10^3$ m/s。g/mol のまま入れると $\\sqrt{1000}$ 倍ずれます。</li>
<li>$T$ を2倍 → $\\sqrt2$ 倍（$\\overline{v^2}\\propto T$ なので2倍ではない）。</li>
<li>同温の He と O₂：$\\sqrt{\\frac{32}{4}}=2\\sqrt2$ 倍。</li></ul>
<div class="uni"><b>マクスウェル・ボルツマン分布</b><br>
全部の分子が同じ速さではありません。温度 $T$ の熱平衡では、エネルギー $E$ の状態が実現する確率は<b>ボルツマン因子</b> $e^{-E/k_BT}$ に比例します。$E=\\frac12m(v_x^2+v_y^2+v_z^2)$ を入れ、半径 $v$ の球殻の体積 $4\\pi v^2dv$ を掛けると、速さの分布は
<div class="eq">$\\displaystyle f(v)\\propto v^2e^{-mv^2/2k_BT}$</div>
$v^2$ が「速さ $v$ の向きの数」、指数関数が「エネルギーの高い状態ほど起こりにくい」ことを表します。ここから
<div class="eq">$\\displaystyle v_{\\text{最大確率}}=\\sqrt{\\frac{2k_BT}{m}},\\ \\ \\bar v=\\sqrt{\\frac{8k_BT}{\\pi m}},\\ \\ \\sqrt{\\overline{v^2}}=\\sqrt{\\frac{3k_BT}{m}}$</div>
（比はおよそ $1.41:1.60:1.73$）。温度が上がると山は速い側へ移り、全体の面積（$=1$）は同じなので低く広がります。</div>
<sim1>
<div class="uni"><b>エネルギー等分配則と自由度</b><br>
上の分布で $v_x$ だけを見ると $e^{-mv_x^2/2k_BT}$ のガウス分布で、その平均は $\\overline{\\frac12mv_x^2}=\\frac12k_BT$。一般に、エネルギーの中の<b>2乗の項1つにつき平均 $\\frac12k_BT$</b> が分配されます（等分配則）。単原子分子は並進3つで $\\frac32k_BT$。二原子分子は回転2つが加わって $\\frac52k_BT$、$U=\\frac52nRT$ になります（分子軸まわりの回転と振動は、量子力学的にエネルギーの間隔が $k_BT$ より大きく、常温では効きません）。</div>
<h4>試験での使い方</h4>
<ul><li>圧力の導出は「力積 $2mv_x$ → 回数 $\\frac{v_x}{2L}$ → 3方向で $\\frac13$」の3段階を毎回書けるように</li>
<li>$\\frac12m\\overline{v^2}=\\frac32k_BT$ と $U=\\frac32nRT$ は単原子分子。二原子分子は $\\frac52$</li>
<li>速さの比は $\\sqrt{T/M}$ で。モル質量は kg/mol</li></ul>`
});

/* ================= t-first ================= */
PDEEP.add('t-first', {
  t: '熱力学第一法則はなぜ成り立ち、$Q$ と $W$ はなぜ経路で変わるのか',
  sims: [{
    h: 250, cap: '状態 A（$V_0,\\ 2P_0$）から B（$3V_0,\\ P_0$）へ、単原子分子理想気体を3通りの経路で変える（単位は $P_0V_0$）。経路1：定圧→定積、2：直線、3：定積→定圧。$\\Delta U$ は同じだが、$W$（塗った面積）と $Q$ は経路で変わる。',
    params: [{ k: 'r', l: '経路', min: 1, max: 3, step: 1, v: 1, u: '' }],
    draw(g) {
      const { W, H, p, c } = g;
      const paths = [[[1, 2], [3, 2], [3, 1]], [[1, 2], [3, 1]], [[1, 2], [1, 1], [3, 1]]], pt = paths[p.r - 1];
      const A = g.axes({ x: 34, y: 48, w: W - 50, h: H - 74, xmax: 3.6, ymax: 2.5, xl: 'V', yl: 'P' });
      [[1, 'V₀'], [2, '2V₀'], [3, '3V₀']].forEach(([v, s]) => g.text(s, A.X(v), A.Y(0) + 14, { al: 'center', size: 11, col: c.mut }));
      [[1, 'P₀'], [2, '2P₀']].forEach(([v, s]) => g.text(s, A.X(0) - 3, A.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      paths.forEach(q => g.poly(q.map(([v, P]) => [A.X(v), A.Y(P)]), c.line, 1.5, null, [4, 4]));
      // 進み具合（経路の長さに沿って）
      const segL = []; let tot = 0;
      for (let i = 1; i < pt.length; i++) { const l = Math.hypot(pt[i][0] - pt[i - 1][0], pt[i][1] - pt[i - 1][1]); segL.push(l); tot += l; }
      let rem = cl((g.t % 6.5) / 4.5, 0, 1) * tot, Wk = 0; const done = [pt[0]];
      for (let i = 1; i < pt.length && rem > 0; i++) {
        const f = Math.min(1, rem / segL[i - 1]), a = pt[i - 1], b = pt[i], q = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
        Wk += (a[1] + q[1]) / 2 * (q[0] - a[0]); done.push(q); rem -= segL[i - 1];
      }
      const cur = done[done.length - 1];
      fillA(g, [...done.map(([v, P]) => [A.X(v), A.Y(P)]), [A.X(cur[0]), A.Y(0)], [A.X(1), A.Y(0)]], c.fc, .25);
      g.poly(done.map(([v, P]) => [A.X(v), A.Y(P)]), c.fc, 3);
      g.circle(A.X(cur[0]), A.Y(cur[1]), 6, c.acc);
      g.text('A', A.X(1) - 12, A.Y(2) - 4, { size: 12, b: 1 }); g.text('B', A.X(3) + 6, A.Y(1) - 4, { size: 12, b: 1 });
      const dU = 1.5 * (cur[0] * cur[1] - 2);
      g.text(`ΔU = ${dU >= 0 ? '+' : ''}${dU.toFixed(2)}（B では +1.50：経路によらない）`, 10, 18, { size: 12, col: c.a3 });
      g.text(`W = ${Wk.toFixed(2)}　Q = ΔU + W = ${(dU + Wk).toFixed(2)}`, 10, 36, { size: 13, b: 1, col: c.fc });
    }
  }, {
    h: 210, cap: '断熱自由膨張。仕切りを外すと気体は真空側へ広がるが、押し返す相手がいないので仕事は $0$。壁との衝突は弾性的なので、分子の速さ（温度）は変わらない。',
    init(g) { g.state.cyc = -1; },
    draw(g) {
      const { W, H, c, dt } = g, s = g.state, per = 9, cyc = Math.floor(g.t / per), tt = g.t % per;
      const x0 = 16, x1 = W - 16, y0 = 50, y1 = H - 20, xm = (x0 + x1) / 2;
      if (cyc !== s.cyc) { s.cyc = cyc; s.ps = Array.from({ length: 40 }, () => ({ x: x0 + 4 + Math.random() * (xm - x0 - 8), y: y0 + 4 + Math.random() * (y1 - y0 - 8), vx: gs() * 60, vy: gs() * 60 })); s.e0 = s.ps.reduce((a, q) => a + q.vx * q.vx + q.vy * q.vy, 0); }
      const wall = tt < 1.5;
      for (const q of s.ps) {
        q.x += q.vx * dt; q.y += q.vy * dt;
        const R = wall ? xm : x1;
        if (q.x < x0) { q.x = 2 * x0 - q.x; q.vx *= -1; } if (q.x > R) { q.x = 2 * R - q.x; q.vx *= -1; }
        if (q.y < y0) { q.y = 2 * y0 - q.y; q.vy *= -1; } if (q.y > y1) { q.y = 2 * y1 - q.y; q.vy *= -1; }
      }
      g.rect(x0, y0, x1 - x0, y1 - y0, null, c.ink);
      if (wall) g.line(xm, y0, xm, y1, c.ink, 4); else g.line(xm, y0, xm, y1, c.line, 1, [4, 5]);
      if (wall) g.text('真空', (xm + x1) / 2, (y0 + y1) / 2 + 4, { al: 'center', size: 13, col: c.mut });
      s.ps.forEach(q => g.circle(q.x, q.y, 3.5, c.a2));
      const e = s.ps.reduce((a, q) => a + q.vx * q.vx + q.vy * q.vy, 0), nl = s.ps.filter(q => q.x < xm).length;
      g.text(`左側の分子 ${nl}/40　温度（平均運動エネルギー）×${(e / s.e0).toFixed(2)}`, 10, 18, { size: 12, b: 1 });
      g.text('Q = 0（断熱）、W = 0（真空は押せない）→ ΔU = 0', 10, 36, { size: 12, col: c.fc });
    }
  }],
  b: `
<h4>第一法則は「エネルギー保存則」そのもの</h4>
<p>気体の<b>内部エネルギー</b> $U$ は、気体をつくる分子の運動エネルギー（と分子間の位置エネルギー）の総和です。気体にエネルギーが出入りする方法は2通りしかありません。</p>
<ul><li><b>熱 $Q$</b>：温度差があるとき、境界で分子どうしがぶつかって、ばらばらな運動のエネルギーが移る</li>
<li><b>仕事 $W$</b>：ピストンなど境界そのものが動いて、力×移動距離の形でエネルギーが移る</li></ul>
<div class="key">吸収した熱 $Q$ のうち、外へした仕事 $W$ を除いた残りが手元に残る：
<div class="eq">$\\Delta U=Q-W$</div>
（$Q$：気体が吸収した熱、$W$：気体が外部に<b>した</b>仕事）。外部から<b>された</b>仕事 $w=-W$ を使う流儀では $\\Delta U=Q+w$ です。どちらの定義かを問題文で必ず確認します。</div>
<p>例：$500$ J 吸収して $200$ J の仕事をした → $\\Delta U=+300$ J。$300$ J の仕事をされ $100$ J 放出した → $Q=-100$、$W=-300$ で $\\Delta U=+200$ J。</p>
<h4>気体がする仕事 $=P\\Delta V=$ グラフの面積</h4>
<p>断面積 $S$ のピストンを圧力 $P$ で $\\Delta x$ 押すと、仕事は力×距離 $=PS\\cdot\\Delta x=P\\Delta V$。圧力が変わるときは細かく分けて足す（積分する）ので</p>
<div class="eq">$\\displaystyle W=\\int_{V_1}^{V_2}P\\,dV$</div>
<p>これは $P$-$V$ グラフと $V$ 軸の間の面積です。膨張なら $W>0$、圧縮なら $W<0$、体積一定なら $W=0$。直線 A（$V_0,\\ 2P_0$）→B（$3V_0,\\ P_0$）なら台形 $\\frac{(2P_0+P_0)\\cdot2V_0}{2}=3P_0V_0$ です。</p>
<sim0>
<h4>$\\Delta U$ は経路によらず、$Q$ と $W$ は経路による</h4>
<p>理想気体の内部エネルギーは温度だけで決まり（単原子分子なら $U=\\frac32nRT=\\frac32PV$）、温度は状態（$P,\\ V$）で決まります。だから始めと終わりが同じなら $\\Delta U$ は同じです。一方、$W$ は通った道の下の面積なので、上側を通るほど大きく、$Q=\\Delta U+W$ も大きくなります。上のシミュでは $\\Delta U=\\frac32(3-2)P_0V_0=1.5P_0V_0$ が共通で、$W=4,\\ 3,\\ 2$、$Q=5.5,\\ 4.5,\\ 3.5$（単位 $P_0V_0$）です。</p>
<h4>符号の決め方（毎回この順で）</h4>
<ol><li>$\\Delta U$：$T\\propto PV$ が増えたか減ったか</li>
<li>$W$：体積が増えたか減ったか</li>
<li>$Q=\\Delta U+W$ で決める</li></ol>
<p>例：ばね付きピストンで $P$ も $V$ も増えた → $\\Delta U>0$、$W>0$ なので $Q>0$。断熱圧縮 → $Q=0$、$W<0$ なので $\\Delta U=-W>0$（温度上昇）。</p>
<p>圧力そのものは<b>ピストンの力のつり合い</b>で求めます。大気圧 $P_0$ とばね（縮み $x$）が気体側へ押しているなら $PS=P_0S+kx$、$P=P_0+\\dfrac{kx}{S}$ です。</p>
<h4>真空への膨張では温度が変わらない</h4>
<sim1>
<p>断熱容器で真空へ広がる（断熱自由膨張）とき、$Q=0$。押し返すピストンも気体もないので、気体は何も押さず $W=0$。よって $\\Delta U=0$ で、理想気体の温度は変わりません。「膨張したから冷える」は、ピストンを押して仕事をする<b>断熱膨張</b>の話で、自由膨張とは別物です。</p>
<div class="uni"><b>状態量と経路の量（完全微分と不完全微分）</b><br>
$U$ は状態だけで決まる<b>状態量</b>で、その微小変化 $dU$ は「完全微分」です。一周して元に戻れば必ず $\\oint dU=0$。一方、熱と仕事は状態の量ではなく、移動の過程に伴う量なので、微小量を $\\delta Q,\\ \\delta W$ と書いて区別します。
<div class="eq">$dU=\\delta Q-P\\,dV$</div>
$\\oint P\\,dV$ はサイクルが囲む面積で、一般に $0$ ではありません。「$Q$ も $W$ も経路で変わるのに、差 $Q-W$ だけは経路によらない」のが第一法則の中身です。<br>
なお $W=\\int P\\,dV$ が使えるのは、気体全体の圧力が一様に決まる<b>準静的</b>（ゆっくりした）変化のときだけです。自由膨張の途中は圧力が場所ごとに違い、$P$-$V$ 図に線を引けません。</div>
<div class="uni"><b>熱がエネルギーだとどうして分かったか（ジュールの実験）</b><br>
おもりを落として水中の羽根車を回すと、水の温度が上がります。おもりがした仕事と温度上昇を比べると、$1$ cal（水 $1$ g を $1$ K 上げる熱）がいつも約 $4.19$ J の仕事に相当しました（熱の仕事当量）。熱と仕事が同じ単位で足し引きできる、つまり第一法則が成り立つ根拠です。</div>
<h4>試験での使い方</h4>
<ul><li>$\\Delta U=Q-W$ の $W$ が「した」か「された」かを最初に確認</li>
<li>仕事は $P$-$V$ 図の面積。符号は体積の増減</li>
<li>$\\Delta U$ は温度（$PV$）だけで決まり経路によらない</li>
<li>真空への膨張は $W=0$、$\\Delta T=0$</li></ul>`
});

/* ================= t-proc ================= */
PDEEP.add('t-proc', {
  t: '定積・定圧・等温・断熱で、熱と仕事の配分はなぜ違うのか',
  sims: [{
    h: 240, cap: '同じ状態から始めた4つの変化（単原子分子理想気体、単位は $nRT_0$）。体積または圧力を $1.5$ 倍にする。棒の長さで $Q=\\Delta U+W$ の配分を比べる。1：定積、2：定圧、3：等温、4：断熱。',
    params: [{ k: 'k', l: '変化の種類', min: 1, max: 4, step: 1, v: 2, u: '' }],
    draw(g) {
      const { W, H, p, c } = g, s = cl((g.t % 5) / 3.5, 0, 1);
      const nm = ['定積変化（加熱）', '定圧変化（膨張）', '等温変化（膨張）', '断熱変化（膨張）'][p.k - 1];
      const st = u => { // 進み u での (V, P)
        if (p.k === 1) return [1, 1 + .5 * u]; const V = 1 + .5 * u;
        return p.k === 2 ? [V, 1] : p.k === 3 ? [V, 1 / V] : [V, Math.pow(V, -5 / 3)];
      };
      const [V, P] = st(s);
      const dU = 1.5 * (P * V - 1), Wk = p.k === 1 ? 0 : p.k === 2 ? V - 1 : p.k === 3 ? Math.log(V) : -dU, Q = dU + Wk;
      g.text(nm, 10, 18, { size: 13, b: 1 });
      g.text('Q = ΔU + W', W - 10, 18, { al: 'right', size: 12, col: c.mut });
      const A = g.axes({ x: 30, y: 40, w: 120, h: H - 70, xmax: 2, ymax: 2, xl: 'V', yl: 'P' });
      g.circle(A.X(1), A.Y(1), 3, c.ink);
      const pts = []; for (let i = 0; i <= 30; i++) { const q = st(i / 30); pts.push([A.X(q[0]), A.Y(q[1])]); }
      g.poly(pts, c.line, 1.5, null, [4, 4]);
      const dn = []; for (let i = 0; i <= 30; i++) { const q = st(s * i / 30); dn.push([A.X(q[0]), A.Y(q[1])]); }
      if (p.k > 1) fillA(g, [...dn, [A.X(V), A.Y(0)], [A.X(1), A.Y(0)]], c.a3, .25);
      g.poly(dn, c.fc, 2.5); g.circle(A.X(V), A.Y(P), 5, c.acc);
      g.text(`T = ${(P * V).toFixed(2)} T₀`, A.X(2), A.Y(1.9), { al: 'right', size: 11, col: c.mut });
      const ym = 40 + (H - 70) * .55, k = 66, bx = Math.max(170, W - 165);
      g.line(bx - 8, ym, W - 8, ym, c.mut, 1);
      [[Q, 'Q', c.acc], [dU, 'ΔU', c.fc], [Wk, 'W', c.a3]].forEach(([v, l, col], i) => {
        const x = bx + i * 52, h = v * k;
        g.rect(x, h > 0 ? ym - h : ym, 34, Math.abs(h), col);
        g.text(l, x + 17, H - 12, { al: 'center', size: 12, b: 1, col });
        g.text((v >= 0 ? '+' : '') + v.toFixed(2), x + 17, h >= 0 ? ym - h - 5 : ym - h + 14, { al: 'center', size: 11 });
      });
    }
  }, {
    h: 250, cap: '同じ状態 A から等温膨張（$PV=$ 一定）と断熱膨張（$PV^\\gamma=$ 一定）。断熱では仕事をした分だけ温度が下がるので、同じ体積で圧力が低く、曲線が急になる。塗った面積がそれぞれの仕事（単位 $nRT_0$）。',
    params: [{ k: 'ga', l: '比熱比 $\\gamma$', min: 1.1, max: 1.67, step: .01, v: 1.67, u: '' }, { k: 'r', l: '体積比 $V/V_0$', min: 1.5, max: 3.5, step: .5, v: 3, u: '' }],
    draw(g) {
      const { W, H, p, c } = g, ga = p.ga, s = cl((g.t % 5) / 3.5, 0, 1), V = 1 + (p.r - 1) * s;
      const A = g.axes({ x: 30, y: 46, w: W - 44, h: H - 72, xmax: 4, ymax: 1.25, xl: 'V/V₀', yl: 'P/P₀' });
      [1, 2, 3].forEach(v => g.text(String(v), A.X(v), A.Y(0) + 14, { al: 'center', size: 11, col: c.mut }));
      const curve = (f, a, b) => { const pts = []; for (let i = 0; i <= 60; i++) { const v = a + (b - a) * i / 60; pts.push([A.X(v), A.Y(f(v))]); } return pts; };
      const fi = v => 1 / v, fa = v => Math.pow(v, -ga);
      fillA(g, [...curve(fi, 1, V), [A.X(V), A.Y(0)], [A.X(1), A.Y(0)]], c.acc, .15);
      fillA(g, [...curve(fa, 1, V), [A.X(V), A.Y(0)], [A.X(1), A.Y(0)]], c.a2, .3);
      g.poly(curve(fi, .82, 4), c.acc, 2); g.poly(curve(fa, Math.pow(1.25, -1 / ga), 4), c.a2, 2.5);
      g.circle(A.X(1), A.Y(1), 4, c.ink); g.text('A', A.X(1) + 6, A.Y(1) - 6, { size: 12, b: 1 });
      g.circle(A.X(V), A.Y(fi(V)), 5, c.acc); g.circle(A.X(V), A.Y(fa(V)), 5, c.a2);
      g.text('等温', A.X(4) - 2, A.Y(.25) - 6, { al: 'right', size: 11, col: c.acc });
      g.text('断熱', A.X(4) - 2, A.Y(Math.pow(4, -ga)) + 14, { al: 'right', size: 11, col: c.a2 });
      g.text(`等温：W = ln(V/V₀) = ${Math.log(V).toFixed(2)}、T = T₀`, 10, 16, { size: 12, col: c.acc });
      g.text(`断熱：W = ${((1 - Math.pow(V, 1 - ga)) / (ga - 1)).toFixed(2)}、T = ${Math.pow(V, 1 - ga).toFixed(2)} T₀`, 10, 34, { size: 12, b: 1, col: c.a2 });
    }
  }, {
    h: 220, cap: '断熱圧縮・断熱膨張を分子で見る。近づいてくるピストンに当たった分子は速くなって跳ね返り（温度上昇）、遠ざかるピストンに当たると遅くなる（温度低下）。',
    init(g) { g.state.cyc = -1; },
    draw(g) {
      const { W, H, c, dt } = g, s = g.state, per = 10, cyc = Math.floor(g.t / per), tt = g.t % per;
      const x0 = 14, y0 = 46, y1 = H - 14, Lx = Math.min(240, W - 70), Ln = Lx / 2;
      const Lf = t => t < 1 ? Lx : t < 5 ? Lx - (Lx - Ln) * (t - 1) / 4 : t < 6 ? Ln : Lx - (Lx - Ln) * (10 - t) / 4;
      const L = Lf(tt), u = (Lf(Math.min(per - 1e-3, tt + .01)) - L) / .01;
      if (cyc !== s.cyc) { s.cyc = cyc; s.ps = Array.from({ length: 40 }, () => ({ x: Math.random() * Lx, y: y0 + Math.random() * (y1 - y0), vx: gs() * 70, vy: gs() * 70 })); s.e0 = s.ps.reduce((a, q) => a + q.vx * q.vx + q.vy * q.vy, 0); }
      for (const q of s.ps) {
        q.x += q.vx * dt; q.y += q.vy * dt;
        if (q.x < 0) { q.x = -q.x; q.vx = Math.abs(q.vx); }
        if (q.x > L) { q.x = Math.max(0, 2 * L - q.x); q.vx = 2 * u - q.vx; }
        if (q.y < y0) { q.y = 2 * y0 - q.y; q.vy *= -1; } if (q.y > y1) { q.y = 2 * y1 - q.y; q.vy *= -1; }
        if (Math.random() < 1.5 * dt) { const v = Math.hypot(q.vx, q.vy), a = Math.random() * 6.283; q.vx = v * Math.cos(a); q.vy = v * Math.sin(a); } // 分子どうしの衝突で向きが混ざる
      }
      const e = s.ps.reduce((a, q) => a + q.vx * q.vx + q.vy * q.vy, 0) / s.e0;
      g.line(x0, y0, x0 + Lx + 10, y0, c.mut, 1); g.line(x0, y1, x0 + Lx + 10, y1, c.mut, 1); g.line(x0, y0, x0, y1, c.mut, 1);
      g.line(x0 + L, y0, x0 + L, y1, c.fc, 5);
      if (Math.abs(u) > 1) g.arrow(x0 + L + 8, (y0 + y1) / 2, x0 + L + 8 + Math.sign(u) * 26, (y0 + y1) / 2, c.fc, 2.5);
      s.ps.forEach(q => g.circle(x0 + q.x, q.y, 3.5, c.a2));
      const bx = W - 30, bh = y1 - y0, eh = Math.min(bh, bh * e / 3);
      g.rect(bx, y0, 16, bh, null, c.mut); g.rect(bx, y1 - eh, 16, eh, c.acc);
      g.line(bx - 3, y1 - bh / 3, bx + 19, y1 - bh / 3, c.ink, 1); g.text('1', bx - 5, y1 - bh / 3 + 4, { al: 'right', size: 11, col: c.mut });
      g.text(u < -1 ? '圧縮中：W < 0 → ΔU > 0' : u > 1 ? '膨張中：W > 0 → ΔU < 0' : '静止', 10, 16, { size: 12, b: 1, col: u < -1 ? c.a4 : u > 1 ? c.a2 : c.mut });
      g.text(`温度（平均運動エネルギー）×${e.toFixed(2)}`, 10, 34, { size: 12, col: c.acc });
    }
  }],
  b: `
<h4>どの変化も $Q=\\Delta U+W$ の配分が違うだけ</h4>
<p>単原子分子理想気体では $\\Delta U=\\frac32nR\\Delta T$ がいつも成り立ちます（$U$ は温度だけで決まる）。4つの変化の違いは、どの量が $0$ になるかです。</p>
<ul><li><b>定積</b>：$W=0$ → $Q=\\Delta U$。熱はすべて温度上昇に。</li>
<li><b>定圧</b>：$W=P\\Delta V=nR\\Delta T$ → $Q=\\frac52nR\\Delta T$。</li>
<li><b>等温</b>：$\\Delta U=0$ → $Q=W$。吸った熱をすべて仕事に（圧縮なら、された仕事と同じだけ放熱）。</li>
<li><b>断熱</b>：$Q=0$ → $\\Delta U=-W$。膨張すると冷え、圧縮すると温まる。</li></ul>
<sim0>
<h4>モル比熱：なぜ $C_P=C_V+R$ か</h4>
<p>$1$ mol を $1$ K 上げる熱がモル比熱です。定積では仕事をしないので $Q=\\Delta U$ より</p>
<div class="eq">$\\displaystyle C_V=\\frac{\\Delta U}{n\\Delta T}=\\frac32R$</div>
<div class="key">同じ $\\Delta T$ なら $\\Delta U$ は同じ（温度だけで決まる）。定圧ではそれに加えて、膨張して外を押す仕事 $W=P\\Delta V=nR\\Delta T$ の分だけ余分に熱が要る。だから
<div class="eq">$C_P=C_V+R=\\dfrac52R$</div>
（マイヤーの関係）。比熱比 $\\gamma=\\dfrac{C_P}{C_V}=\\dfrac53$（二原子分子なら $C_V=\\frac52R$ で $\\gamma=\\frac75$）。</div>
<p>定圧で吸った熱のうち仕事になる割合は $\\dfrac{W}{Q}=\\dfrac{R}{C_P}=\\dfrac25$、残り $\\dfrac35$ が内部エネルギーです。$2.0$ mol を定積で $10$ K 上げる熱は $2.0\\times\\frac32\\times8.3\\times10\\fallingdotseq2.5\\times10^2$ J。</p>
<h4>等温変化の仕事は対数になる</h4>
<p>等温では $P=\\dfrac{nRT}{V}$ が体積とともに変わるので、積分します。</p>
<div class="eq">$\\displaystyle W=\\int_{V_1}^{V_2}\\frac{nRT}{V}dV=nRT\\log\\frac{V_2}{V_1}$</div>
<p>$\\log$ は自然対数。$nRT$ がエネルギーなので残りは無次元、膨張（$V_2>V_1$）で正、と検算できます。</p>
<h4>断熱線は等温線より急</h4>
<sim1>
<p>同じ点から膨張すると、断熱では外へした仕事の分だけ内部エネルギー（温度）が下がります。同じ体積でも温度が低い分だけ圧力が低いので、断熱線は等温線より急に下がります。式では $PV^\\gamma=$ 一定、$TV^{\\gamma-1}=$ 一定です。傾きで比べると</p>
<div class="eq">$\\displaystyle \\text{等温}\\ \\frac{dP}{dV}=-\\frac{P}{V},\\qquad\\text{断熱}\\ \\frac{dP}{dV}=-\\gamma\\frac{P}{V}$</div>
<p>$\\gamma>1$ の分だけ急です。$\\gamma\\to1$（$C_V$ がとても大きい気体）では、仕事をしても温度がほとんど変わらず、断熱線は等温線に近づきます。</p>
<div class="uni"><b>$PV^\\gamma=$ 一定 を微分方程式から導く</b><br>
断熱変化を細かく分けると、各瞬間で $\\delta Q=0$ なので
<div class="eq">$nC_V\\,dT=-P\\,dV=-\\dfrac{nRT}{V}dV$</div>
変数を分けて
<div class="eq">$\\displaystyle \\frac{dT}{T}=-\\frac{R}{C_V}\\frac{dV}{V}=-(\\gamma-1)\\frac{dV}{V}$</div>
（$\\frac{R}{C_V}=\\frac{C_P-C_V}{C_V}=\\gamma-1$）。両辺を積分すると $\\log T+(\\gamma-1)\\log V=$ 一定、すなわち
<div class="eq">$TV^{\\gamma-1}=\\text{一定}$</div>
$T\\propto PV$ を代入すれば $PV^\\gamma=$ 一定。仕事は $W=-\\Delta U=nC_V(T_1-T_2)=\\dfrac{P_1V_1-P_2V_2}{\\gamma-1}$ です。</div>
<h4>断熱圧縮で温まる、分子の理由</h4>
<p>ボールを、こちらへ向かってくるバットで打ち返すと速くなって戻ります。近づいてくるピストンに当たった分子も同じで、壁の速さ $u$ に対し $v_x\\to2u-v_x$ と跳ね返り、速さが増えます。これが「外から仕事をされて内部エネルギーが増える」ことの中身です。注射器を素早く押すと熱が逃げる暇がなくほぼ断熱になり、温度が上がって $PV$ がボイルの法則の値より大きくなります。</p>
<sim2>
<div class="uni"><b>$C_V$ と $\\gamma$ を自由度から決める</b><br>
等分配則より、分子1個のエネルギーは自由度 $f$（2乗の項の数）1つにつき $\\frac12k_BT$。よって $U=\\frac f2nRT$、
<div class="eq">$\\displaystyle C_V=\\frac f2R,\\quad C_P=\\frac{f+2}{2}R,\\quad \\gamma=1+\\frac2f$</div>
単原子分子 $f=3$ で $\\gamma=\\frac53$、二原子分子 $f=5$（並進3＋回転2）で $\\gamma=\\frac75$。複雑な分子ほど $f$ が大きく、$\\gamma$ は $1$ に近づきます。</div>
<h4>グラフの読み方</h4>
<p>$V$-$T$ グラフで原点を通る直線は、$V=\\dfrac{nR}{P}T$ より<b>定圧</b>。$P$-$T$ グラフで原点を通る直線は定積。$T$ が一定の線（軸に平行）は等温です。</p>
<h4>試験での使い方</h4>
<ul><li>まず「どれが $0$ か」：定積 $W=0$、等温 $\\Delta U=0$、断熱 $Q=0$</li>
<li>定圧の熱は $nC_P\\Delta T$、定積の熱は $nC_V\\Delta T$。$\\Delta U$ はいつも $nC_V\\Delta T$</li>
<li>断熱は $PV^\\gamma$、$TV^{\\gamma-1}$ が一定。等温の仕事は $nRT\\log\\frac{V_2}{V_1}$</li>
<li>素早い変化 ≈ 断熱、ゆっくり（熱浴の中）≈ 等温</li></ul>`
});

/* ================= t-cycle ================= */
PDEEP.add('t-cycle', {
  t: 'サイクルの面積はなぜ正味の仕事で、熱効率はなぜ1にならないのか',
  sims: [{
    h: 270, cap: '長方形サイクル A→B→C→D→A（単原子分子理想気体、A は $V_0,\\ P_0$、単位 $P_0V_0$）。赤い区間で吸熱、青い区間で放熱。初期値は「C が $2V_0,\\ 2P_0$」の問題と同じで $e=\\frac{2}{13}$。',
    params: [{ k: 'rp', l: '圧力比', min: 1.5, max: 4, step: .5, v: 2, u: '倍' }, { k: 'rv', l: '体積比', min: 1.5, max: 4, step: .5, v: 2, u: '倍' }],
    draw(g) {
      const { W, H, p, c } = g, rp = p.rp, rv = p.rv;
      const pts = [[1, 1], [1, rp], [rv, rp], [rv, 1]], Qs = [1.5 * (rp - 1), 2.5 * rp * (rv - 1), -1.5 * (rp - 1) * rv, -2.5 * (rv - 1)];
      const A = g.axes({ x: 34, y: 62, w: W - 50, h: H - 86, xmax: rv + .7, ymax: rp + .7, xl: 'V', yl: 'P' });
      g.text('V₀', A.X(1), A.Y(0) + 14, { al: 'center', size: 11, col: c.mut }); g.text('P₀', A.X(0) - 3, A.Y(1) + 4, { al: 'right', size: 11, col: c.mut });
      fillA(g, pts.map(([v, P]) => [A.X(v), A.Y(P)]), c.fc, .18);
      const tt = g.t % 6.5, sp = Math.min(4, tt / 1.5);
      let qi = 0, qo = 0;
      for (let i = 0; i < 4; i++) {
        const a = pts[i], b = pts[(i + 1) % 4], f = cl(sp - i, 0, 1), col = Qs[i] > 0 ? c.a4 : c.a2;
        g.line(A.X(a[0]), A.Y(a[1]), A.X(b[0]), A.Y(b[1]), col, 1.5, [4, 4]);
        if (f > 0) g.line(A.X(a[0]), A.Y(a[1]), A.X(a[0] + (b[0] - a[0]) * f), A.Y(a[1] + (b[1] - a[1]) * f), col, 3.5);
        if (Qs[i] > 0) qi += Qs[i] * f; else qo -= Qs[i] * f;
      }
      const k = Math.min(3, Math.floor(sp)), f = sp - k, a = pts[k % 4], b = pts[(k + 1) % 4];
      g.circle(A.X(a[0] + (b[0] - a[0]) * f), A.Y(a[1] + (b[1] - a[1]) * f), 6, c.acc);
      ['A', 'B', 'C', 'D'].forEach((n, i) => g.text(n, A.X(pts[i][0]) + (i < 2 ? -14 : 5), A.Y(pts[i][1]) + (i % 3 ? -5 : 14), { size: 12, b: 1 }));
      const Wn = (rp - 1) * (rv - 1), Qin = Qs[0] + Qs[1];
      g.text(`吸熱 Qin = ${qi.toFixed(2)}　放熱 Qout = ${qo.toFixed(2)}`, 10, 16, { size: 12 });
      g.text(`W = Qin − Qout = 面積 = ${(qi - qo).toFixed(2)}`, 10, 33, { size: 12, b: 1, col: c.fc });
      g.text(`効率 e = W/Qin = ${(Wn / Qin * 100).toFixed(1)}%　（同じ最高・最低温度のカルノー ${((1 - 1 / (rp * rv)) * 100).toFixed(0)}%）`, 10, 50, { size: 11, col: c.mut });
    }
  }, {
    h: 260, cap: 'カルノーサイクル（等温膨張→断熱膨張→等温圧縮→断熱圧縮）。左が $P$-$V$ 図、右が $T$-$S$ 図。$T$-$S$ 図では長方形になり、高さ（温度差）の割合がそのまま効率 $1-\\frac{T_L}{T_H}$ になる。',
    params: [{ k: 'tau', l: '$T_H/T_L$', min: 1.2, max: 2.5, step: .1, v: 2, u: '' }],
    draw(g) {
      const { W, H, p, c } = g, tau = p.tau, l2 = Math.log(2), V4 = Math.pow(tau, 1.5), V3 = 2 * V4;
      const st = (k, s) => { // 区間 k, 進み s → [V, P, S, T]（単位 nR=1, T_L=1）
        if (k === 0) { const V = Math.pow(2, s); return [V, tau / V, s * l2, tau]; }
        if (k === 1) { const T = tau + (1 - tau) * s, V = 2 * Math.pow(tau / T, 1.5); return [V, T / V, l2, T]; }
        if (k === 2) { const V = V3 * Math.pow(V4 / V3, s); return [V, 1 / V, l2 * (1 - s), 1]; }
        const T = 1 + (tau - 1) * s, V = V4 * Math.pow(1 / T, 1.5); return [V, T / V, 0, T];
      };
      const w = (W - 40) / 2, y = 50, h = H - 74;
      const A = g.axes({ x: 22, y, w: w - 6, h, xmax: V3 * 1.08, ymax: tau * 1.08, xl: 'V', yl: 'P' });
      const B = g.axes({ x: 32 + w, y, w: w - 6, h, xmin: -.2, xmax: 1, ymax: 2.7, xl: 'S', yl: 'T' });
      const cyc = []; for (let k = 0; k < 4; k++) for (let i = 0; i <= 30; i++) cyc.push(st(k, i / 30));
      fillA(g, cyc.map(q => [A.X(q[0]), A.Y(q[1])]), c.fc, .2); fillA(g, cyc.map(q => [B.X(q[2]), B.Y(q[3])]), c.fc, .2);
      for (let k = 0; k < 4; k++) {
        const seg = []; for (let i = 0; i <= 30; i++) seg.push(st(k, i / 30));
        const col = k === 0 ? c.a4 : k === 2 ? c.a2 : c.mut;
        g.poly(seg.map(q => [A.X(q[0]), A.Y(q[1])]), col, 2.5); g.poly(seg.map(q => [B.X(q[2]), B.Y(q[3])]), col, 2.5);
      }
      const ph = (g.t % 8) / 2, k = Math.min(3, Math.floor(ph)), q = st(k, ph - k);
      g.circle(A.X(q[0]), A.Y(q[1]), 5, c.acc); g.circle(B.X(q[2]), B.Y(q[3]), 5, c.acc);
      g.text('TH', B.X(l2) + 4, B.Y(tau) + 4, { size: 11, col: c.a4 }); g.text('TL', B.X(l2) + 4, B.Y(1) + 4, { size: 11, col: c.a2 });
      g.text(['等温膨張（吸熱）', '断熱膨張', '等温圧縮（放熱）', '断熱圧縮'][k], W - 10, 16, { al: 'right', size: 12, col: k === 0 ? c.a4 : k === 2 ? c.a2 : c.mut });
      g.text(`e = 1 − TL/TH = ${((1 - 1 / tau) * 100).toFixed(0)}%`, 10, 16, { size: 13, b: 1 });
      g.text(`QH = ${(tau * l2).toFixed(2)}, QL = ${l2.toFixed(2)}, W = ${((tau - 1) * l2).toFixed(2)}（nRTL）`, 10, 34, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>1サイクルでは $\\Delta U=0$</h4>
<p>熱機関は同じ動きをくり返すので、1サイクルで気体は元の状態に戻ります。内部エネルギーは状態量なので $\\Delta U=0$。第一法則 $\\Delta U=Q-W$ から</p>
<div class="eq">$W=Q_{\\text{in}}-Q_{\\text{out}}$</div>
<p>（$Q_{\\text{in}}$：吸収した熱の合計、$Q_{\\text{out}}$：放出した熱の合計、どちらも正の量）。入れた熱のうち、仕事として取り出せた割合が熱効率です。</p>
<div class="eq">$\\displaystyle e=\\frac{W}{Q_{\\text{in}}}=1-\\frac{Q_{\\text{out}}}{Q_{\\text{in}}}$</div>
<p>分母は「吸収した熱だけ」の合計です（正味の熱 $Q_{\\text{in}}-Q_{\\text{out}}$ ではない）。$1000$ J 吸って $700$ J 捨てれば $W=300$ J、$e=0.30$。</p>
<h4>囲む面積が正味の仕事になる理由</h4>
<div class="key">膨張するときにした仕事は「上側の経路の下の面積」、圧縮するときにされた仕事は「下側の経路の下の面積」。差し引きの残りが<b>囲まれた面積</b>です。<br>
<b>時計回り</b>：圧力の高い上側で膨張し、低い下側で圧縮 → $W>0$（熱機関）。<br>
<b>反時計回り</b>：低い圧力で膨張し、高い圧力で圧縮 → $W<0$（冷凍機・ヒートポンプ）。</div>
<h4>どの区間で熱を吸うかを決める</h4>
<p>区間ごとに「$\\Delta U$（$PV$ の増減）→ $W$（$V$ の増減）→ $Q=\\Delta U+W$」の順で判定します。長方形サイクル A（$V_0,\\ P_0$）→B（$V_0,\\ 2P_0$）→C（$2V_0,\\ 2P_0$）→D（$2V_0,\\ P_0$）→A なら</p>
<ul><li>A→B 定積・昇圧：$Q=\\frac32V_0\\cdot P_0=\\frac32P_0V_0$（吸熱）</li>
<li>B→C 定圧・膨張：$Q=\\frac52\\cdot2P_0\\cdot V_0=5P_0V_0$（吸熱）</li>
<li>C→D 定積・降圧：$W=0$、温度が下がり放熱</li>
<li>D→A 定圧・圧縮：$\\Delta U<0$、$W<0$ で $Q<0$（放熱）</li></ul>
<p>$Q_{\\text{in}}=\\frac{13}{2}P_0V_0$、$W=$ 面積 $=P_0V_0$ なので $e=\\dfrac{2}{13}\\fallingdotseq15\\%$。</p>
<sim0>
<p>$V$-$T$ グラフで描かれたサイクルは、$V=\\dfrac{nR}{P}T$ を使って読み替えます。原点を通る直線上は $P$ 一定（定圧）、$T$ 一定の縦線は等温（圧縮なら $Q=W<0$ で放熱）です。</p>
<h4>なぜ効率 1 の熱機関はつくれないのか</h4>
<p>第一法則（エネルギー保存）だけなら、吸った熱をすべて仕事に変えても矛盾しません。それを禁じるのが<b>熱力学第二法則</b>です。</p>
<ul><li>（トムソン／ケルビン）一つの熱源から熱を受け取り、それをすべて仕事に変えて元に戻るサイクルはない</li>
<li>（クラウジウス）熱が低温物体から高温物体へ、ほかに何の変化も残さず自然に移ることはない</li></ul>
<p>2つは同じことの言いかえです。サイクルで元に戻るには、どこかで必ず圧縮しなければならず、そのとき熱を捨てる必要があります。</p>
<div class="uni"><b>エントロピーとカルノー効率</b><br>
準静的に熱 $\\delta Q$ を温度 $T$ で受け取ったときのエントロピーの変化を $dS=\\dfrac{\\delta Q}{T}$ と定義します。$S$ は $U$ と同じく状態量で、1サイクルで $\\Delta S=0$ です（理想気体なら $\\Delta S=nC_V\\log\\frac{T_2}{T_1}+nR\\log\\frac{V_2}{V_1}$ と状態だけで書ける）。<br>
高温 $T_H$ で $Q_H$ を受け取り、低温 $T_L$ で $Q_L$ を捨てる可逆サイクル（カルノーサイクル）では
<div class="eq">$\\displaystyle \\frac{Q_H}{T_H}-\\frac{Q_L}{T_L}=0$</div>
<div class="eq">$\\displaystyle e=1-\\frac{Q_L}{Q_H}=1-\\frac{T_L}{T_H}$</div>
熱源を含めた全体のエントロピーは減らない（第二法則）ので、どんな熱機関でも $\\frac{Q_L}{T_L}\\ge\\frac{Q_H}{T_H}$、つまり<b>$e\\le1-\\frac{T_L}{T_H}$</b>。$T_L>0$ である限り $e<1$ です。</div>
<sim1>
<div class="uni"><b>理想気体で直接確かめる</b><br>
等温膨張 $V_1\\to V_2$（$T_H$）で $Q_H=nRT_H\\log\\frac{V_2}{V_1}$、等温圧縮 $V_3\\to V_4$（$T_L$）で $Q_L=nRT_L\\log\\frac{V_3}{V_4}$。2本の断熱線で $T_HV_2^{\\gamma-1}=T_LV_3^{\\gamma-1}$、$T_HV_1^{\\gamma-1}=T_LV_4^{\\gamma-1}$ なので、割ると $\\frac{V_2}{V_1}=\\frac{V_3}{V_4}$。よって $\\frac{Q_L}{Q_H}=\\frac{T_L}{T_H}$ となり、エントロピーを使った結論と一致します。ヒートポンプとして逆に回すと、仕事 $W$ で $Q_H=\\frac{T_H}{T_H-T_L}W$ の熱を室内に運べ、$W$ より多くの熱が得られます。</div>
<h4>試験での使い方</h4>
<ul><li>1サイクル → $\\Delta U=0$、$W=Q_{\\text{in}}-Q_{\\text{out}}=$ 囲む面積（時計回りで正）</li>
<li>効率の分母は「吸熱した区間の $Q$ の合計」。区間ごとに符号を判定してから足す</li>
<li>$V$-$T$、$P$-$T$ 図は $P$-$V$ 図に描き直すと面積で考えられる</li>
<li>効率の上限は $1-\\frac{T_L}{T_H}$（絶対温度）。検算に使える</li></ul>`
});
})();
