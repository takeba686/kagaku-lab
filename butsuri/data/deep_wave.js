/* 波動：くわしい解説 */
(() => {
const TAU = 2 * Math.PI;
/* g.c の一部は CSS の light-dark(…) のまま渡ってくるので、キャンバス用に解決する。暗いモードでは fc を ink に置きかえる */
const fx = g => {
  const c = g.c; if (c._fx) return c;
  for (const k in c) { const v = c[k]; if (typeof v === 'string' && v.startsWith('light-dark(')) { const m = v.slice(11, -1).split(','); c[k] = (c.dark ? m[1] : m[0]).trim(); } }
  if (c.dark) c.fc = c.ink; /* 分野色は暗い背景で沈むので、主役の線は明るい色にする */
  c._fx = 1; return c;
};
/* y = f(x)（x はピクセル）を描く */
const curve = (g, f, x0, x1, col, w, dash, st) => { const p = []; for (let x = x0; x <= x1 + 1e-6; x += st || 2) p.push([x, f(x)]); g.poly(p, col, w, null, dash); };
const fade = (g, a, fn) => { g.ctx.save(); g.ctx.globalAlpha = a; fn(); g.ctx.restore(); };

/* ================= 波の基本・波の式 ================= */
PDEEP.add('w-basic', {
  t: '波の式 $y=A\\sin(\\omega t-kx)$ は、なぜマイナスで $x$ 軸正の向きに進むのか',
  sims: [{
    h: 270, cap: '上：$x$ 軸正の向きに進む波。青が原点 O、赤が $x=1.5$ m の点 P、矢印は P の速度。点線は少しあとの波形。下：O と P の $y$-$t$ グラフ。P は O と同じ振動を $x/v$ だけ遅れてくり返す。',
    params: [{ k: 'lam', l: '波長 $\\lambda$', min: 1, max: 4, step: 0.5, v: 3, u: 'm' }, { k: 'T', l: '周期 $T$', min: 1, max: 4, step: 0.5, v: 2, u: 's' }],
    draw(g) {
      const c = fx(g), { W, p } = g, lam = p.lam, T = p.T, v = lam / T, xP = 1.5, tw = 8, t = g.t % tw;
      const y = (x, s) => Math.sin(TAU * (s / T - x / lam));
      const A = g.axes({ x: 22, y: 26, w: W - 36, h: 96, xmin: 0, xmax: 6, ymin: -1.5, ymax: 1.5, xl: 'x [m]', yl: 'y' });
      const xs = px => (px - 22) / (W - 36) * 6;
      curve(g, px => A.Y(y(xs(px), t + T / 8)), 22, W - 14, c.line, 1.5, [4, 4]);
      curve(g, px => A.Y(y(xs(px), t)), 22, W - 14, c.fc, 2.5);
      const yO = y(0, t), yP = y(xP, t), vP = Math.cos(TAU * (t / T - xP / lam));
      g.arrow(A.X(xP), A.Y(yP), A.X(xP), A.Y(yP) - vP * 26, c.ng, 2);
      g.circle(A.X(0), A.Y(yO), 5.5, c.a2); g.circle(A.X(xP), A.Y(yP), 5.5, c.ng);
      g.text('P', A.X(xP) + 8, A.Y(yP) + 4, { size: 12, b: 1, col: c.ng });
      g.text(`v = λ/T = ${v.toFixed(2)} m/s →`, W - 12, 16, { al: 'right', size: 12, b: 1 });
      const B = g.axes({ x: 22, y: 160, w: W - 36, h: 88, xmin: 0, xmax: tw, ymin: -1.5, ymax: 1.5, xl: 't [s]', yl: 'y' });
      const ts = px => (px - 22) / (W - 36) * tw;
      curve(g, px => B.Y(y(0, ts(px))), 22, W - 14, c.line, 1, null, 1);
      curve(g, px => B.Y(y(0, ts(px))), 22, B.X(t), c.a2, 1.8, null, 1);
      curve(g, px => B.Y(y(xP, ts(px))), 22, B.X(t), c.ng, 2.2, null, 1);
      g.line(B.X(t), 156, B.X(t), 250, c.mut, 1, [3, 3]);
      g.text(`O（青）と P（赤）　P の遅れ x/v = ${(xP / v).toFixed(2)} s`, 22, 148, { size: 12 });
    }
  }, {
    h: 230, cap: '上：縦波の媒質の粒子（色のついた粒子を目で追うと、その場で左右に振動しているだけ）。下：右向きの変位を上向きに描いた横波表示。縦の点線が「密」の位置で、変位 0 かつグラフが右下がりの点にあたる。',
    draw(g) {
      const c = fx(g), { W, H } = g, lam = 120, A = 9, T = 3, t = g.t, x0 = 14, x1 = W - 14, yc = 165, sc = 2.6;
      const xi = x => A * Math.sin(TAU * (t / T - (x - x0) / lam)), ph = (t / T) % 1;
      for (let m = -3; m < 6; m++) {
        const xd = x0 + (ph - m) * lam, xs = xd - lam / 2;
        if (xd > x0 && xd < x1) { g.line(xd, 28, xd, H - 14, c.fc, 1, [3, 3]); g.text('密', xd, 22, { al: 'center', size: 12, b: 1, col: c.fc }); }
        if (xs > x0 && xs < x1) g.text('疎', xs, 22, { al: 'center', size: 12, col: c.mut });
      }
      for (let i = 0; ; i++) {
        const xr = x0 + i * 7; if (xr > x1) break;
        for (const r of [44, 60, 76]) g.circle(xr + xi(xr), r, 2.4, i % 12 === 6 ? c.acc : c.mut);
      }
      g.line(x0, yc, x1, yc, c.mut, 1);
      curve(g, x => yc - sc * xi(x), x0, x1, c.fc, 2.2);
      g.text('横波表示（右向きの変位を上に）', x0, 116, { size: 12, col: c.mut });
    }
  }],
  b: `
<h4>波は「振動のリレー」</h4>
<p>波が伝わるとき、媒質そのものは流れていきません。各点はその場で振動するだけで、隣の点を引っぱって<b>同じ振動を少し遅れて</b>させます。伝わっていくのは振動の状態（位相）とエネルギーです。媒質の振動の向きが波の進む向きと垂直なら横波、平行なら縦波（音波など）です。</p>
<h4>$v=f\\lambda$ の根拠</h4>
<p>波源が1回振動する時間（周期 $T$）の間に、波はちょうど1波長 $\\lambda$ だけ先へ進みます。1回振動すると山が1つ送り出され、次の山はその1周期後に出るからです。</p>
<div class="eq">$\\displaystyle v=\\frac{\\lambda}{T}=f\\lambda$</div>
<p>ここで大事なのは役割分担です。<b>速さ $v$ は媒質で決まり</b>（弦なら張力と線密度、音なら空気の温度）、<b>振動数 $f$ は波源で決まります</b>。波長はその結果として $\\lambda=\\dfrac{v}{f}$ で決まる量です。同じ弦で振動数を2倍にしても速さは変わらず、波長が $\\dfrac12$ 倍になるだけです。</p>
<h4>波の式は「時間の遅れ」を入れるだけ</h4>
<sim0>
<p>原点の媒質が $y=A\\sin\\dfrac{2\\pi t}{T}$ で振動しているとします。この振動が $x$ 軸正の向きに速さ $v$ で伝わると、位置 $x$ の点には $\\dfrac{x}{v}$ だけ遅れて同じ振動が届きます。つまり位置 $x$ の点は時刻 $t$ に、「原点が時刻 $t-\\dfrac{x}{v}$ にしていた振動」をしています。</p>
<div class="eq">$\\displaystyle y(x,t)=A\\sin\\frac{2\\pi}{T}\\Big(t-\\frac{x}{v}\\Big)$</div>
<div class="eq">$\\displaystyle =A\\sin2\\pi\\Big(\\frac{t}{T}-\\frac{x}{\\lambda}\\Big)=A\\sin(\\omega t-kx)$</div>
<p>$\\omega=\\dfrac{2\\pi}{T}$ を角振動数、$k=\\dfrac{2\\pi}{\\lambda}$ を波数といいます。</p>
<div class="key">マイナスは「遅れ」の印です。$x$ が大きい点ほど遅れて振動するので、$t$ から $\\dfrac{x}{v}$ を引きます。<br>
位相 $\\omega t-kx$ が一定の点（たとえば山）を追いかけると、$\\omega t-kx=$ 一定 より $x=\\dfrac{\\omega}{k}t+$ 一定。$t$ が増えると $x$ が増えるので $+x$ 向きに、速さ $v=\\dfrac{\\omega}{k}$ で進みます。$\\omega t+kx$ なら $-x$ 向きです。</div>
<p>例：$y=0.20\\sin\\pi(4t-2x)$ なら $\\omega=4\\pi$、$k=2\\pi$ なので $f=2$ Hz、$\\lambda=1$ m、$v=\\dfrac{\\omega}{k}=2$ m/s。$t$ と $x$ の係数の符号が逆なので $x$ 軸正の向きです。また、位相が $\\pi$ ずれた最も近い2点は $k\\Delta x=\\pi$ より $\\Delta x=\\dfrac{\\lambda}{2}$ 離れています。</p>
<h4>媒質の速度の向き：波形を少しずらす</h4>
<p>ある瞬間の波形から媒質の速度を知るには、波形を進む向きに少しだけずらして描き（図の点線）、各点が上下どちらへ移るかを見ます。式では、$y=A\\sin(\\omega t-kx)$ を $t$ と $x$ で偏微分して比べると</p>
<div class="eq">$\\displaystyle \\frac{\\partial y}{\\partial t}=-v\\,\\frac{\\partial y}{\\partial x}$</div>
<p>正の向きに進む波では、<b>波形が右下がりの点は上向き、右上がりの点は下向き</b>に動きます。山や谷の頂点（傾き 0）は一瞬止まり、変位 0 の点が最も速く動きます。</p>
<p>「$t=0$ の波形の図から原点の $y$-$t$ の式を作る」問題も同じ考えです。時刻 $t$ に原点に来ている状態は、$t=0$ に原点から $vt$ だけ<b>上流（$-x$ 側）</b>にあった状態なので、$y(0,t)=y(-vt,\\,0)$ と読み替えます。</p>
<h4>縦波の「密」はどこか</h4>
<sim1>
<p>縦波は、$x$ 正の向きの変位を上向きにして横波のように描きます。密になるのは、左側の媒質が右へ、右側の媒質が左へずれて<b>集まってくる点</b>、つまり変位が 0 でグラフが右下がりに横切る点です。長さ $\\Delta x$ の部分の両端が $\\xi(x)$ と $\\xi(x+\\Delta x)$ だけずれると長さは $\\Delta x\\big(1+\\frac{\\partial\\xi}{\\partial x}\\big)$ になるので、密度の変化は</p>
<div class="eq">$\\displaystyle \\frac{\\Delta\\rho}{\\rho}\\approx-\\frac{\\partial \\xi}{\\partial x}$</div>
<p>（$\\xi$：縦波の変位）。傾きが最も負の点が最も密、最も正の点が最も疎です。変位が最大の点は、密でも疎でもありません。</p>
<div class="uni"><b>波動方程式とダランベールの解：</b> 弦でも空気でも、運動方程式を立てると
<div class="eq">$\\displaystyle \\frac{\\partial^2 y}{\\partial t^2}=v^2\\frac{\\partial^2 y}{\\partial x^2}$</div>
という同じ形になります（波動方程式。導出は「音波・弦と気柱」の解説）。この方程式の一般解は、任意の関数 $F,\\,G$ を使って
<div class="eq">$\\displaystyle y=F(x-vt)+G(x+vt)$</div>
です。実際に代入すると、どちらの項も左辺と右辺がともに $v^2F''$（$v^2G''$）になります。$F(x-vt)$ は形を保ったまま $+x$ 向きに、$G(x+vt)$ は $-x$ 向きに進む波で、正弦波 $A\\sin(\\omega t-kx)=-A\\sin k(x-vt)$ は $F$ の特別な場合です。速さ $v$ は方程式の係数、つまり媒質の性質だけで決まり、振動数や波形によらないこともここから分かります。
<br><b>次元で速さを決める：</b> 浅い水の波の速さが $g$ [m/s²] と水深 $h$ [m] だけで決まるなら、m/s を作れる組み合わせは $\\sqrt{gh}$ しかありません。流体力学の浅水波の理論でも、実際に $v=\\sqrt{gh}$ が導かれます（津波が深い海で速いのはこのため）。</div>
<h4>試験での使い方</h4>
<ul><li>式が与えられたら $t$ と $x$ の係数を読み、$v=\\dfrac{\\omega}{k}$。符号が逆なら $+x$ 向き、同じなら $-x$ 向き</li>
<li>波の式を作るときは「原点の振動を $\\dfrac{x}{v}$ だけ遅らせる」</li>
<li>媒質の速度は「波形を進む向きに少しずらす」</li>
<li>振動数を変えても速さは変わらない（変わるのは波長）</li>
<li>縦波の密：変位 0 で、グラフが右下がりに横切る点</li></ul>`
});

/* ================= 重ね合わせ・定常波 ================= */
PDEEP.add('w-super', {
  t: '定常波はなぜ進まず、節が $\\lambda/2$ ごとに並ぶのか',
  sims: [{
    h: 240, cap: '細い線：右向き（青）と左向き（ピンク）に進む振幅 $A$ の波。太い線：その和。赤い点が節（いつも静止）、点線は振幅 $2A|\\cos kx|$ の包絡線。',
    params: [{ k: 'lam', l: '波長 $\\lambda$', min: 1, max: 4, step: 0.5, v: 2, u: 'm' }],
    draw(g) {
      const c = fx(g), { W, H, p } = g, lam = p.lam, k = TAU / lam, w = TAU / 2.5, t = g.t, a = 0.5;
      const Ax = g.axes({ x: 16, y: 34, w: W - 30, h: H - 64, xmin: 0, xmax: 4, ymin: -1.25, ymax: 1.25, xl: 'x [m]' });
      const X = px => (px - 16) / (W - 30) * 4;
      for (const sg of [1, -1]) curve(g, px => Ax.Y(sg * 2 * a * Math.abs(Math.cos(k * X(px)))), 16, W - 14, c.mut, 1, [3, 3]);
      curve(g, px => Ax.Y(a * Math.sin(w * t - k * X(px))), 16, W - 14, c.a2, 1.3);
      curve(g, px => Ax.Y(a * Math.sin(w * t + k * X(px))), 16, W - 14, c.a4, 1.3);
      curve(g, px => Ax.Y(2 * a * Math.cos(k * X(px)) * Math.sin(w * t)), 16, W - 14, c.fc, 2.8);
      for (let n = 0; (2 * n + 1) * lam / 4 <= 4; n++) g.circle(Ax.X((2 * n + 1) * lam / 4), Ax.Y(0), 4.5, c.ng);
      g.text('節', Ax.X(lam / 4), Ax.Y(0) + 20, { al: 'center', size: 12, b: 1, col: c.ng });
      g.text('腹', Ax.X(lam / 2 <= 4 ? lam / 2 : 0) + (lam / 2 <= 4 ? 0 : 8), Ax.Y(1.1), { al: 'center', size: 12, b: 1, col: c.mut });
      g.text(`節の間隔 λ/2 = ${(lam / 2).toFixed(2)} m　節と腹 λ/4 = ${(lam / 4).toFixed(2)} m`, 12, 18, { size: 12, b: 1 });
    }
  }, {
    h: 200, cap: 'パルスが右端で反射する。青：入射波、ピンク：反射波、太線：実際の弦（和）。端の向こうの点線は、端の条件を満たすように置いた「鏡像」のパルス。固定端では上下反転、自由端ではそのまま返ってくる。',
    params: [{ k: 'e', l: '端（0 固定・1 自由）', min: 0, max: 1, step: 1, v: 0 }],
    draw(g) {
      const c = fx(g), { W, H, p } = g, xe = W - 70, v = 75, wd = 16, h0 = 36, yb = H / 2 + 24, s = p.e ? 1 : -1;
      const Tl = (2 * xe + 120) / v, ctr = -50 + v * (g.t % Tl);
      const f = u => h0 * Math.exp(-((u / wd) ** 2));
      const inc = x => f(x - ctr), ref = x => s * f(2 * xe - x - ctr);
      g.line(8, yb, W - 8, yb, c.line, 1);
      curve(g, x => yb - inc(x), 8, xe, c.a2, 1.3);
      curve(g, x => yb - ref(x), 8, xe, c.a4, 1.3);
      curve(g, x => yb - inc(x) - ref(x), 8, xe, c.fc, 2.8);
      curve(g, x => yb - ref(x), xe, W - 8, c.a4, 1.2, [4, 4]);
      curve(g, x => yb - inc(x), xe, W - 8, c.a2, 1.2, [4, 4]);
      if (!p.e) { g.line(xe, yb - 50, xe, yb + 50, c.ink, 3); for (let yy = yb - 46; yy < yb + 50; yy += 10) g.line(xe, yy, xe + 7, yy + 7, c.ink, 1); }
      else { g.line(xe, yb - 86, xe, yb + 50, c.mut, 2); g.circle(xe, yb - 2 * f(xe - ctr), 5, null, c.ink, 2); }
      g.text(p.e ? '自由端：端の傾きは 0 → 反射波は反転しない' : '固定端：端の変位は常に 0 → 反射波は上下反転', 10, 18, { size: 12, b: 1 });
      g.text('点線：端の向こうの「鏡像」', W - 8, 36, { al: 'right', size: 11, col: c.mut });
    }
  }, {
    h: 240, cap: '上の2点（波源）から出た円形波の重ね合わせ。青が山、ピンクが谷。いつも静かな白い筋が節線で、そこでは経路差が半波長の奇数倍。逆位相にすると、強め合う線と節線が入れかわる。',
    params: [{ k: 'd', l: '波源の間隔', min: 1, max: 4, step: 0.5, v: 2.5, u: 'λ' }, { k: 'ph', l: '0 同位相・1 逆位相', min: 0, max: 1, step: 1, v: 0 }],
    draw(g) {
      const c = fx(g), { W, H, p, ctx } = g, lam = 22, k = TAU / lam, w = TAU / 1.2, t = g.t, st = 4;
      const sx1 = W / 2 - p.d * lam / 2, sx2 = W / 2 + p.d * lam / 2, sy = 14, phi = p.ph ? Math.PI : 0;
      ctx.save();
      for (let y = 0; y < H; y += st) for (let x = 0; x < W; x += st) {
        const cx = x + st / 2, cy = y + st / 2;
        const z = Math.cos(k * Math.hypot(cx - sx1, cy - sy) - w * t) + Math.cos(k * Math.hypot(cx - sx2, cy - sy) - w * t + phi);
        const a = Math.min(1, Math.abs(z) / 2); if (a < 0.05) continue;
        ctx.globalAlpha = a * 0.8; ctx.fillStyle = z > 0 ? c.fc : c.a4; ctx.fillRect(x, y, st, st);
      }
      ctx.restore();
      g.circle(sx1, sy, 5, c.ink); g.circle(sx2, sy, 5, c.ink);
      g.rect(6, H - 26, 176, 20, c.bg);
      g.text(p.ph ? '逆位相：中央の線は弱め合う' : '同位相：中央の線は強め合う', 10, H - 11, { size: 12, b: 1 });
    }
  }],
  b: `
<h4>重ね合わせの原理と波の独立性</h4>
<p>2つの波が同じ場所に来ると、媒質の変位は<b>それぞれの波の変位の和</b>になります。そして重なり合ったあとも、それぞれの波は何事もなかったように進み続けます（波の独立性）。</p>
<p>たとえば同じ形の山のパルスと谷のパルスが逆向きに進んで完全に重なった瞬間、変位はどこも 0 で弦はまっすぐになります。しかし波が消えたわけではありません。各点の<b>速度は打ち消さずに足し合わさる</b>（山の後ろ側も谷の前側も同じ向きに動いている）ので、弦はその瞬間も動いていて、エネルギーはすべて運動エネルギーとして残っています。だから次の瞬間、2つのパルスが再び現れて通り抜けていきます。</p>
<div class="uni"><b>なぜ足し算でよいのか：</b> 波動方程式 $\\dfrac{\\partial^2 y}{\\partial t^2}=v^2\\dfrac{\\partial^2 y}{\\partial x^2}$ は $y$ について<b>線形</b>（$y$ の1次の項だけ）です。$y_1$ と $y_2$ が解なら、微分は和と順番を入れかえられるので $y_1+y_2$ も解になります。これが重ね合わせの原理の正体です。振幅が大きすぎて復元力が変位に比例しなくなると方程式が非線形になり、重ね合わせは成り立たなくなります。
<br><b>複素数で計算すると楽：</b> $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$ を使い、$\\sin$ を虚部として扱うと
<div class="eq">$\\displaystyle e^{i(\\omega t-kx)}+e^{i(\\omega t+kx)}$</div>
<div class="eq">$\\displaystyle =e^{i\\omega t}\\big(e^{-ikx}+e^{ikx}\\big)=2\\cos kx\\;e^{i\\omega t}$</div>
虚部を取ると下の定常波の式がすぐ出ます。位相差 $\\delta$ の2つの波の合成振幅も、$|1+e^{i\\delta}|=2\\left|\\cos\\dfrac{\\delta}{2}\\right|$ と一行で求まります。</div>
<h4>逆向きに進む2つの波 → 定常波</h4>
<sim0>
<p>振幅・波長の等しい $y_1=A\\sin(\\omega t-kx)$ と $y_2=A\\sin(\\omega t+kx)$ を足し、和積の公式を使うと</p>
<div class="eq">$\\displaystyle y=2A\\cos kx\\,\\sin\\omega t$</div>
<div class="key">$x$ と $t$ が<b>別々の因子に分かれた</b>ことが「進まない」理由です。各点は $\\sin\\omega t$ で一斉に振動し、その振幅は場所だけで決まる $2A|\\cos kx|$ です。
<ul><li>節（いつも静止）：$\\cos kx=0$ → $x=\\dfrac{\\lambda}{4}(2n+1)$</li>
<li>腹（振幅 $2A$）：$|\\cos kx|=1$ → $x=\\dfrac{\\lambda}{2}n$</li></ul>
$\\cos kx$ は $kx$ が $\\pi$ 増えるごとに 0 になるので、節と節の間隔は $k\\Delta x=\\pi$ より $\\Delta x=\\dfrac{\\lambda}{2}$、節と隣の腹は $\\dfrac{\\lambda}{4}$ です。</div>
<p>節をまたぐと $\\cos kx$ の符号が変わるので、<b>節の両側は逆位相</b>、1つのループ（節と節の間）の中はすべて同位相です。波長 $0.40$ m なら節と腹の距離は $0.10$ m。波の速さが一定のまま振動数を上げると $\\lambda=\\dfrac{v}{f}$ が短くなり、節の間隔 $\\dfrac{v}{2f}$ も狭くなります。</p>
<h4>固定端は逆位相、自由端は同位相で反射する理由</h4>
<sim1>
<p>端で何が決まっているかを考えると、反射波の形が決まります。</p>
<ul><li><b>固定端</b>：端の変位はいつも 0。入射波と反射波の和が端で常に 0 になるには、反射波は入射波を<b>上下反転</b>したもの（位相が $\\pi$ ずれる）でなければなりません。だから固定端は節です。</li>
<li><b>自由端</b>（なめらかな棒にはめた軽い輪）：輪の質量は 0 なので、輪にはたらく張力の縦成分（$S\\dfrac{\\partial y}{\\partial x}$）も 0 でなければなりません（0 でないと加速度が無限大）。よって端の傾きはいつも 0。これを満たすのは<b>反転しない</b>反射波で、端では山と山が重なって腹になります。</li></ul>
<div class="key">固定端：$y=0$ → 反射波は逆位相 → 端は節<br>自由端：$\\dfrac{\\partial y}{\\partial x}=0$ → 反射波は同位相 → 端は腹<br>図の点線のように、端の向こうから「鏡像」のパルス（固定端なら上下反転したもの）が来ると考えると、どちらの条件も自動的に満たされます。式では、固定端 $x=L$ で $y=F(x-vt)-F(2L-x-vt)$、自由端で $y=F(x-vt)+F(2L-x-vt)$ です。</div>
<h4>2つの波源の干渉</h4>
<sim2>
<p>同位相で振動する2つの波源から点 P までの距離の差を $\\Delta l$ とすると、P に届く2つの波の位相差は $\\delta=2\\pi\\dfrac{\\Delta l}{\\lambda}$ です。届く時間の差 $\\Delta t$ で考えれば $\\delta=2\\pi\\dfrac{\\Delta t}{T}$。合成振幅は $2A\\left|\\cos\\dfrac{\\delta}{2}\\right|$ なので</p>
<ul><li>強め合う：$\\Delta l=m\\lambda$（時間差なら $\\Delta t=mT$）</li>
<li>弱め合う：$\\Delta l=\\left(m+\\dfrac12\\right)\\lambda$</li></ul>
<p>波源が<b>逆位相</b>なら、はじめから位相が $\\pi$ ずれているので条件が入れかわります。例：$f=8.0$ Hz、$v=4.0$ m/s なら $\\lambda=0.50$ m で、距離の差 $2.0$ m は $4\\lambda$ なので強め合います。</p>
<p>変位は足し算なので引き算もできます。A だけで振幅 $2.0$ cm、A と B の両方で（A と同じ位相の）振幅 $0.5$ cm なら、B だけの振動は $0.5-2.0=-1.5$ cm、つまり<b>振幅 $1.5$ cm で A と逆位相</b>です。</p>
<h4>試験での使い方</h4>
<ul><li>定常波：節–節 $\\dfrac{\\lambda}{2}$、節–腹 $\\dfrac{\\lambda}{4}$、腹の振幅 $2A$</li>
<li>位相：ループ内は同位相、節をまたぐと逆位相</li>
<li>固定端は節（反射で反転）、自由端は腹（反転しない）</li>
<li>干渉は「経路差 ÷ 波長」が整数か半整数か。波源が逆位相なら条件が逆</li></ul>`
});

/* ================= 音波・弦と気柱 ================= */
PDEEP.add('w-sound', {
  t: '弦や気柱は、なぜとびとびの振動数でしか鳴らないのか',
  sims: [{
    h: 230, cap: '弦は上下の変位、管は空気の粒子（点）の左右の変位で描いている。管のオレンジの線は変位を縦に表したもの。赤い点が節。閉管は右端が閉じていて、奇数倍の振動しか現れない。',
    params: [{ k: 'ty', l: '1 弦・2 開管・3 閉管', min: 1, max: 3, step: 1, v: 1 }, { k: 'n', l: '何番目の振動', min: 1, max: 5, step: 1, v: 1 }],
    draw(g) {
      const c = fx(g), { W, H, p } = g, x0 = 30, L = W - 60, yc = H / 2 + 14, n = p.n, ty = p.ty;
      const m = ty === 3 ? 2 * n - 1 : n;
      const s = ty === 3 ? (x => Math.cos(m * Math.PI * x / (2 * L))) : ty === 2 ? (x => Math.cos(m * Math.PI * x / L)) : (x => Math.sin(m * Math.PI * x / L));
      const ct = Math.cos(TAU * 0.35 * m * g.t);
      if (ty === 1) {
        g.rect(x0 - 8, yc - 30, 8, 60, c.mut); g.rect(x0 + L, yc - 30, 8, 60, c.mut);
        for (const sg of [1, -1]) curve(g, X => yc - sg * 40 * s(X - x0), x0, x0 + L, c.line, 1, [3, 3], 1);
        curve(g, X => yc - 40 * s(X - x0) * ct, x0, x0 + L, c.fc, 2.6, null, 1);
      } else {
        g.line(x0, yc - 36, x0 + L, yc - 36, c.ink, 2.5); g.line(x0, yc + 36, x0 + L, yc + 36, c.ink, 2.5);
        if (ty === 3) g.line(x0 + L, yc - 37, x0 + L, yc + 37, c.ink, 4);
        for (let X = x0 + 4; X < x0 + L - 2; X += 7) for (let r = -2; r <= 2; r++) g.circle(X + 6 * s(X - x0) * ct, yc + r * 12, 2.1, c.mut);
        for (const sg of [1, -1]) curve(g, X => yc - sg * 28 * s(X - x0), x0, x0 + L, c.line, 1, [3, 3], 1);
        curve(g, X => yc - 28 * s(X - x0) * ct, x0, x0 + L, c.acc, 1.6, null, 1);
        g.text('点：空気の粒子　オレンジ：変位を縦に表示', 10, H - 10, { size: 11, col: c.mut });
      }
      const nodes = [];
      if (ty === 1) for (let j = 0; j <= m; j++) nodes.push(j * L / m);
      else if (ty === 2) for (let j = 0; j < m; j++) nodes.push((j + 0.5) * L / m);
      else for (let j = 0; (2 * j + 1) * L / m <= L + 1e-6; j++) nodes.push((2 * j + 1) * L / m);
      nodes.forEach(x => g.circle(x0 + x, yc, 4, c.ng));
      g.text(['', '両端固定の弦', '開管（両端が腹）', '閉管（右端が閉、節）'][ty], 10, 18, { size: 13, b: 1 });
      g.text(ty === 3 ? `λ = 4L/${m}　f = ${m}·V/4L（基本の ${m} 倍）` : `λ = 2L/${m}　f = ${m}·v/2L（基本の ${m} 倍）`, 10, 36, { size: 12 });
      g.text('赤：節', W - 10, 18, { al: 'right', size: 11, b: 1, col: c.ng });
    }
  }, {
    h: 260, cap: 'おんさ 500 Hz（$\\lambda=68$ cm、開口端補正 $\\Delta=1.0$ cm）。水面の深さ $l$ を変えると、$l+\\Delta$ が $\\frac{\\lambda}{4}$ の奇数倍になる $l=16,\\,50,\\,84$ cm で共鳴する。管内の曲線は空気の変位の振幅（水面が節、管口の少し上が腹）。',
    params: [{ k: 'l', l: '水面の深さ $l$', min: 5, max: 95, step: 1, v: 30, u: 'cm' }],
    draw(g) {
      const c = fx(g), { W, H, p, ctx } = g, lam = 68, D = 1, k = TAU / lam, y0 = 30, s = 2.1, cx = 52, hw = 22, l = p.l;
      const Rn = L => Math.sqrt(0.012) / Math.sqrt(Math.cos(k * (L + D)) ** 2 + 0.012);
      fade(g, 0.3, () => g.rect(cx - hw + 1, y0 + l * s, 2 * hw - 2, (100 - l) * s, c.a2));
      g.line(cx - hw, y0 + l * s, cx + hw, y0 + l * s, c.a2, 2);
      g.line(cx - hw, y0, cx - hw, y0 + 100 * s, c.ink, 2); g.line(cx + hw, y0, cx + hw, y0 + 100 * s, c.ink, 2);
      g.line(cx + hw, y0 + 100 * s, cx - hw, y0 + 100 * s, c.ink, 2);
      const ct = Math.cos(TAU * 0.8 * g.t), amp = (hw - 3) * Rn(l);
      for (const sg of [1, -1]) {
        const e = [], m = [];
        for (let z = -D * 3; z <= l; z += 0.5) { const u = Math.sin(k * (l - z)), py = y0 + z * s; e.push([cx + sg * amp * Math.abs(u), py]); m.push([cx + sg * amp * u * ct, py]); }
        g.poly(e, c.line, 1, null, [3, 3]); g.poly(m, c.fc, 2);
      }
      g.text('おんさ', cx, 16, { al: 'center', size: 12, col: c.mut });
      g.text('↑Δ', cx + hw + 4, y0 + 4, { size: 11, col: c.mut });
      const Ax = g.axes({ x: 104, y: 26, w: W - 118, h: H - 64, xmin: 0, xmax: 100, ymin: 0, ymax: 1.3, xl: 'l [cm]', yl: '共鳴の強さ' });
      for (const q of [16, 50, 84]) { g.line(Ax.X(q), Ax.Y(0), Ax.X(q), Ax.Y(1.05), c.line, 1, [3, 3]); g.text(String(q), Ax.X(q), Ax.Y(1.05) - 4, { al: 'center', size: 11, col: c.mut }); }
      curve(g, px => Ax.Y(Rn((px - 104) / (W - 118) * 100)), 104, W - 14, c.fc, 2, null, 1);
      g.circle(Ax.X(l), Ax.Y(Rn(l)), 5.5, c.acc);
      g.text(`l = ${l} cm${Rn(l) > 0.8 ? '　共鳴！' : ''}`, W - 12, 16, { al: 'right', size: 13, b: 1, col: Rn(l) > 0.8 ? c.acc : c.ink });
    }
  }, {
    h: 210, cap: '上の2つの音（振動数 $f_1$ と $f_2=f_1+\\Delta f$）を足すと、下のように大きさが周期 $\\frac{1}{\\Delta f}$ でふくらんだりしぼんだりする。実際の音（数百 Hz）を見やすいように遅くして描いている。',
    params: [{ k: 'df', l: '振動数の差 $\\Delta f$', min: 0.5, max: 3, step: 0.5, v: 1, u: 'Hz' }],
    draw(g) {
      const c = fx(g), { W, H, p } = g, f1 = 10, f2 = f1 + p.df, tw = 3, x0 = 14, ww = W - 28, tc = g.t % tw, yc = 150, A = 24;
      const T = px => (px - x0) / ww * tw;
      curve(g, px => 36 - 10 * Math.sin(TAU * f1 * T(px)), x0, x0 + ww, c.a2, 1.2, null, 1);
      curve(g, px => 76 - 10 * Math.sin(TAU * f2 * T(px)), x0, x0 + ww, c.a4, 1.2, null, 1);
      for (const sg of [1, -1]) curve(g, px => yc - sg * A * 2 * Math.abs(Math.cos(Math.PI * p.df * T(px))), x0, x0 + ww, c.acc, 1, [3, 3], 1);
      curve(g, px => yc - A * (Math.sin(TAU * f1 * T(px)) + Math.sin(TAU * f2 * T(px))), x0, x0 + ww, c.fc, 1.6, null, 1);
      const xc = x0 + ww * tc / tw;
      g.line(xc, 22, xc, H - 4, c.mut, 1, [3, 3]);
      g.text('f₁ と f₂ の音', x0, 16, { size: 12, col: c.mut });
      g.text(`うなり ${p.df} 回/s（周期 ${(1 / p.df).toFixed(2)} s）`, W - 12, 16, { al: 'right', size: 12, b: 1 });
    }
  }],
  b: `
<h4>弦の波の速さ $v=\\sqrt{S/\\rho}$ の根拠</h4>
<p>張力 $S$ [N]、線密度 $\\rho$ [kg/m] の弦では、張力が強いほど元に戻そうとする力が大きく、重いほど動きにくいので、速さは $S$ とともに増え $\\rho$ とともに減るはずです。次元をそろえると m/s になる組み合わせは $\\sqrt{S/\\rho}$ しかありません（$S/\\rho$ の単位は kg·m/s² ÷ kg/m = m²/s²）。</p>
<div class="uni"><b>ニュートンの運動方程式から導く：</b> 弦の小さな部分（長さ $\\Delta x$、質量 $\\rho\\Delta x$）を考えます。両端を張力 $S$ が接線方向に引き、傾きが小さいときの縦成分は $S\\dfrac{\\partial y}{\\partial x}$ です。左右の端で傾きが違うと、その差が縦向きの合力になります。
<div class="eq">$\\displaystyle \\rho\\Delta x\\frac{\\partial^2y}{\\partial t^2}=S\\Big[\\frac{\\partial y}{\\partial x}\\Big]_{x+\\Delta x}-S\\Big[\\frac{\\partial y}{\\partial x}\\Big]_{x}$</div>
右辺は $S\\dfrac{\\partial^2y}{\\partial x^2}\\Delta x$ なので
<div class="eq">$\\displaystyle \\frac{\\partial^2y}{\\partial t^2}=\\frac{S}{\\rho}\\frac{\\partial^2y}{\\partial x^2}$</div>
これは波動方程式で、$v^2=\\dfrac{S}{\\rho}$ です。弦が曲がっているところほど（$\\frac{\\partial^2y}{\\partial x^2}$ が大きいほど）強く引き戻される、というのが波の本質です。
<br><b>音速 $\\sqrt{\\gamma P/\\rho}$：</b> 空気でも、圧力差が空気の層を押す運動方程式から $v=\\sqrt{K/\\rho}$（$K$：体積弾性率）が出ます。音の圧縮は速くて熱が移る暇がないので断熱変化で、$K=\\gamma P$。理想気体の $P=\\dfrac{\\rho RT}{M}$ を使うと
<div class="eq">$\\displaystyle V=\\sqrt{\\frac{\\gamma P}{\\rho}}=\\sqrt{\\frac{\\gamma RT}{M}}$</div>
空気（$\\gamma=1.40$、$M=0.029$ kg/mol）で $T=273$ K とすると約 $331$ m/s。$V\\propto\\sqrt T$ を $0$ ℃のまわりで1次近似すると、1 K あたり $\\dfrac{331}{2\\times273}\\approx0.6$ m/s 増えるので $V\\approx331.5+0.6t$ です。ヘリウム（$M=0.004$ kg/mol、$\\gamma=\\frac53$）では約 $970$ m/s になります。</div>
<h4>固有振動は「端の条件」で選ばれる</h4>
<sim0>
<p>弦や管の中を往復する波は、端で反射して逆向きの波と重なり、定常波になります。<b>端が節か腹か</b>という条件を満たす波長だけが、何度往復しても強め合って残ります。</p>
<ul><li><b>両端固定の弦</b>：両端が節。長さ $\\dfrac{\\lambda}{2}$ のループが整数個入る：$L=n\\dfrac{\\lambda}{2}$</li>
<li><b>開管</b>：両端が変位の腹（開口端は大気につながっていて圧力が変化できないので、空気は自由に動ける）：同じく $L=n\\dfrac{\\lambda}{2}$</li>
<li><b>閉管</b>：閉じた端が節、開いた端が腹。節から腹は $\\dfrac{\\lambda}{4}$ なので $L=(2m-1)\\dfrac{\\lambda}{4}$</li></ul>
<div class="key">$f=\\dfrac{v}{\\lambda}$ に入れると<br>弦・開管：$\\displaystyle f_n=\\frac{nv}{2L}$（$1:2:3:\\cdots$ すべての倍音）<br>閉管：$\\displaystyle f_m=\\frac{(2m-1)V}{4L}$（$1:3:5:\\cdots$ 奇数倍だけ）<br>閉管に偶数倍がないのは、「一端が節・他端が腹」にするには管の中に $\\dfrac{\\lambda}{4}$ が<b>奇数個</b>入るしかないからです。閉管の基本振動は $\\lambda=4L$、開管は $\\lambda=2L$。</div>
<p>波長は管や弦の<b>長さだけで決まり</b>、振動数は $f=\\dfrac{v}{\\lambda}$ で速さに比例します。だから張力を上げる・気温が上がる・ヘリウムに入れ替えると、波長はそのままで振動数（音の高さ）が上がります。長い開管にすると $f=\\dfrac{V}{2L}$ は下がります。弦の基本振動数は $f_1=\\dfrac{1}{2L}\\sqrt{\\dfrac{S}{\\rho}}$ で、次元もちゃんと 1/s です。</p>
<p>弦から空気に出た音は、空気を弦と<b>同じ振動数</b>でゆするので振動数は同じですが、速さが違うので空気中の波長 $\\dfrac{V}{f}$ は弦の上の波長と異なります。</p>
<h4>気柱共鳴と開口端補正</h4>
<sim1>
<p>実際の開口端では、腹は管口より少し外側（管の半径の約 0.6 倍）にできます。この距離が開口端補正 $\\Delta$ です。水面（閉端）を下げていくと、管口から水面までの長さ $l$ が</p>
<div class="eq">$\\displaystyle l_1+\\Delta=\\frac{\\lambda}{4},\\quad l_2+\\Delta=\\frac{3\\lambda}{4}$</div>
<p>のとき共鳴します。<b>差を取ると $\\Delta$ が消える</b>ので $\\lambda=2(l_2-l_1)$。$500$ Hz で $16.0$ cm、$50.0$ cm なら $\\lambda=68$ cm、$V=340$ m/s、$\\Delta=\\dfrac{\\lambda}{4}-l_1=1.0$ cm（一般には $\\Delta=\\dfrac{l_2-3l_1}{2}$）。水面は変位の節で、<b>圧力（密度）の変化が最も大きい点</b>です。前の単元で見たとおり密度変化は変位の傾きで決まるので、縦波では変位の節と密度変化の腹が一致します。</p>
<h4>うなり</h4>
<sim2>
<p>振動数 $f_1$、$f_2$ の音を重ねると、和積の公式で</p>
<div class="eq">$\\displaystyle \\sin2\\pi f_1t+\\sin2\\pi f_2t$</div>
<div class="eq">$\\displaystyle =2\\cos\\pi(f_1-f_2)t\\cdot\\sin\\pi(f_1+f_2)t$</div>
<p>速い振動 $\\sin\\pi(f_1+f_2)t$ の振幅が $2|\\cos\\pi(f_1-f_2)t|$ でゆっくり変わります。$|\\cos|$ は周期 $\\dfrac{1}{|f_1-f_2|}$ で大小をくり返すので、うなりは毎秒 $|f_1-f_2|$ 回（440 Hz と 443 Hz なら 3 回）です。</p>
<p>なお実際の弦の振動は、基本振動と倍振動の重ね合わせ（フーリエ級数）$\\displaystyle y=\\sum_n b_n\\sin\\frac{n\\pi x}{L}\\cos(2\\pi f_nt+\\phi_n)$ です。どの倍音がどれだけ混ざるか（$b_n$）が音色の違いになります。</p>
<h4>試験での使い方</h4>
<ul><li>図を描き、端が節か腹かを決めて「$\\dfrac{\\lambda}{4}$ が何個入るか」を数える</li>
<li>波長は長さで決まる。速さが変われば振動数が変わる</li>
<li>気柱共鳴は隣り合う共鳴位置の差 $=\\dfrac{\\lambda}{2}$ で開口端補正を消す</li>
<li>うなりの回数は振動数の差。音速は $331.5+0.6t$</li></ul>`
});

/* ================= ドップラー効果 ================= */
PDEEP.add('w-doppler', {
  t: 'ドップラー効果で、音源が動くと波長が、観測者が動くと出会う回数が変わるのはなぜか',
  sims: [{
    h: 250, cap: '音源（オレンジ）が右へ動きながら一定の周期で波面を出す。各波面は「出した位置」を中心に音速で広がる円。前方では間隔（波長）が詰まり、後方では広がる。音速を超えると波面が重なって円すい（衝撃波）になる。',
    params: [{ k: 'vs', l: '音源の速さ $v_s/V$', min: 0, max: 1.4, step: 0.1, v: 0.5 }],
    draw(g) {
      const c = fx(g), { W, H, p } = g, V = 42, T = 0.42, yc = H / 2 + 14, r = p.vs, vs = r * V;
      const Tl = vs > 0 ? Math.min(8, (W - 50) / vs) : 8, x0 = W / 2 - vs * Tl / 2, tau = g.t % Tl, xs = t => x0 + vs * t;
      for (let k = 0; k * T <= tau; k++) { const R = V * (tau - k * T); if (R < 450) g.circle(xs(k * T), yc, R, null, c.fc, 1.2); }
      g.circle(xs(tau), yc, 6, c.acc); if (vs > 0) g.arrow(xs(tau) + 6, yc, xs(tau) + 18 + vs * 0.4, yc, c.acc, 2);
      g.rect(0, 0, W, 42, c.bg);
      g.text(r < 0.999 ? `前方：λ′ = ${(1 - r).toFixed(1)}λ　f′ = ${(1 / (1 - r)).toFixed(2)} f` : '前方：音源が音を追い越す（衝撃波）', 10, 17, { size: 12, b: 1 });
      g.text(`後方：λ′ = ${(1 + r).toFixed(1)}λ　f′ = ${(1 / (1 + r)).toFixed(2)} f`, 10, 35, { size: 12 });
    }
  }, {
    h: 210, cap: '波面（縦線）は左の音源から音速で右へ進む。上の観測者（赤）は動き、下の観測者（緑）は止まっている。波面の間隔（波長）はどちらにとっても同じだが、出会う波面の数が違う。正の速さは音源に向かう向き。',
    params: [{ k: 'vo', l: '観測者の速さ $v_o/V$', min: -0.8, max: 0.8, step: 0.1, v: 0.5 }],
    draw(g) {
      const c = fx(g), { W, H, p } = g, V = 40, lam = 34, Tl = 7, tau = g.t % Tl, t0 = g.t - tau, xs0 = 14, top = 48, bot = H - 16;
      const psi = (x, t) => (V * t - (x - xs0)) / lam;
      for (let m = Math.ceil(psi(W, g.t)); m <= Math.floor(psi(xs0, g.t)); m++) { const x = xs0 + V * g.t - m * lam; g.line(x, top, x, bot, c.fc, 1.4); }
      g.circle(xs0, (top + bot) / 2, 6, c.acc);
      const vo = p.vo * V, xst = p.vo >= 0 ? W - 22 : 60, xo = t => xst - vo * t, xm = xo(tau), xr = W * 0.62, yA = 84, yB = 156;
      const nB = Math.floor(psi(xm, g.t)) - Math.floor(psi(xo(0), t0)), nA = Math.floor(psi(xr, g.t)) - Math.floor(psi(xr, t0));
      g.circle(xm, yA, 8, c.ng); if (vo) g.arrow(xm, yA - 15, xm - Math.sign(vo) * 22, yA - 15, c.ng, 2);
      g.circle(xr, yB, 8, c.a3);
      let xf = xs0 + V * g.t - Math.floor(psi(W * 0.25, g.t)) * lam;
      if (xf + lam < W) { g.arrow(xf + lam / 2, bot - 8, xf + 2, bot - 8, c.mut, 1); g.arrow(xf + lam / 2, bot - 8, xf + lam - 2, bot - 8, c.mut, 1); g.text('λ', xf + lam / 2, bot - 13, { al: 'center', size: 12, col: c.mut }); }
      g.rect(0, 0, W, 44, c.bg);
      g.text(`動く観測者（赤）：出会った波面 ${nB} 個`, 10, 17, { size: 12, b: 1, col: c.ng });
      g.text(`止まった観測者（緑）：${nA} 個　理論の比 ${(1 + p.vo).toFixed(1)} 倍`, 10, 35, { size: 12, col: c.a3 });
    }
  }],
  b: `
<h4>音の速さを決めるのは空気</h4>
<p>音は空気を伝わる波なので、その速さ $V$ は<b>空気に対して</b>決まっていて、音源がどう動いていても変わりません。ドップラー効果は、この1点から2つの別々の効果として出てきます。</p>
<h4>音源が動く → 空気中の波長が変わる</h4>
<sim0>
<p>音源が速さ $v_s$ で観測者へ向かうとします。音源がある山を出してから次の山を出すまでの1周期 $\\dfrac1f$ の間に、先の山は $\\dfrac{V}{f}$ 進みますが、音源自身も $\\dfrac{v_s}{f}$ だけ前に出ています。前方の山の間隔（波長）は</p>
<div class="eq">$\\displaystyle \\lambda'=\\frac{V-v_s}{f}$</div>
<p>に縮みます（後方では $\\dfrac{V+v_s}{f}$ に伸びる）。音速は変わらないので、静止した観測者が聞く振動数は $\\dfrac{V}{\\lambda'}=\\dfrac{V}{V-v_s}f$。$640$ Hz の音源が $20$ m/s で近づけば $\\dfrac{340}{320}\\times640=680$ Hz です。音源の前方の空気中で変わっているのは、音速ではなく<b>波長</b>です。</p>
<h4>観測者が動く → 波長は同じで、出会う回数が変わる</h4>
<sim1>
<p>観測者が動いても、空気中の波面の間隔は変わりません（波長は音源と空気で決まる）。変わるのは観測者から見た波面の近づく速さです。音源へ速さ $v_o$ で向かえば、波面は $V+v_o$ で迫ってくるので、1秒間に出会う波面の数は</p>
<div class="eq">$\\displaystyle f'=\\frac{V+v_o}{\\lambda}=\\frac{V+v_o}{V}f$</div>
<p>遠ざかる場合は $f'=\\dfrac{V-v_o}{V}f$ で、$v_o\\to V$ で $f'\\to0$。音と同じ速さで逃げれば音は追いつけないので当然です（$\\dfrac{V}{V+v}f$ は 0 にならないので、これは観測者の式ではなく遠ざかる音源の式）。</p>
<div class="key">一般の式は2つの効果の組み合わせです。音源から観測者へ向かう向きを正として速度 $v_s$、$v_o$ をとると
<div class="eq">$\\displaystyle f'=\\frac{V-v_o}{\\lambda'}=\\frac{V-v_o}{V-v_s}f$</div>
分母の $V-v_s$ は「音源の動きによる波長の変化」、分子の $V-v_o$ は「観測者から見た音の速さ」。音源が動く式 $\\dfrac{V}{V-v}f$ と観測者が動く式 $\\dfrac{V+v}{V}f$ は $v$ の1次までしか一致しない別物です（640 Hz、20 m/s で 680 Hz と約 678 Hz）。</div>
<h4>風・斜め・反射</h4>
<ul><li><b>風</b>（速さ $w$、音源→観測者の向き）：地面から見た音速が $V+w$、波長も $\\dfrac{V+w}{f}$ に伸びるので、振動数は $\\dfrac{V+w}{(V+w)/f}=f$ のまま。空気から見れば音源と観測者が同じ速度で動いているだけで、両者に相対運動がなければ振動数は変わりません。</li>
<li><b>斜め</b>：効くのは音を出した瞬間の、音源の速度の観測者へ向かう成分 $u\\cos\\theta$ だけです。$f'=\\dfrac{V}{V-u\\cos\\theta}f$。真横（$\\theta=90^\\circ$）なら変化しません。</li>
<li><b>反射板</b>：反射板はまず「近づく観測者」として $\\dfrac{V+u}{V}f$ を受け、次に「近づく音源」としてそれを送り返します。</li></ul>
<div class="eq">$\\displaystyle f''=\\frac{V}{V-u}\\cdot\\frac{V+u}{V}f=\\frac{V+u}{V-u}f$</div>
<p>直接音とのうなりは $f''-f=\\dfrac{2u}{V-u}f\\approx\\dfrac{2uf}{V}$（$u\\ll V$）。$u$ に比例するので、うなりから速さが測れます（スピードガンの原理）。</p>
<div class="uni"><b>位相で見るドップラー効果：</b> 観測者が数えているのは「通り過ぎた波面の数」、つまり位相の進み方です。空気中の波を $y=A\\sin(\\omega' t-k'x)$（$k'=\\dfrac{2\\pi}{\\lambda'}$、$\\omega'=Vk'$）とし、観測者が $x=x_0+v_ot$ と動くと、観測者の位置の位相は $\\omega't-k'(x_0+v_ot)$。その時間変化率が観測者の角振動数です。
<div class="eq">$\\displaystyle \\omega'-k'v_o=\\omega'\\Big(1-\\frac{v_o}{V}\\Big)$</div>
<b>音源が音より速いと：</b> $v_s\\gt V$ では音源が自分の出した波面を追い越し、波面の包絡面が円すい（衝撃波、マッハ円すい）になります。半頂角 $\\alpha$ は $\\sin\\alpha=\\dfrac{V}{v_s}$。
<br><b>光のドップラー効果：</b> 光には媒質がなく、光源と観測者の相対速度 $v$ だけが意味を持ちます。相対性理論では近づくとき $f'=f\\sqrt{\\dfrac{1+v/c}{1-v/c}}$。$v\\ll c$ では $f'\\approx\\big(1+\\frac{v}{c}\\big)f$ となり、音の2つの式と1次で一致します。遠ざかる銀河の光の赤方偏移はこれで測ります。</div>
<h4>試験での使い方</h4>
<ul><li>まず「誰が空気に対して動いているか」を確認。音源 → 波長、観測者 → 相対速度</li>
<li>符号は「近づくと高く、遠ざかると低く」で必ずチェック</li>
<li>反射は「観測者として受け、音源として返す」の2段階</li>
<li>斜めは視線方向の成分だけ。風は空気ごと動くと考える</li></ul>`
});

/* ================= 反射・屈折・レンズ ================= */
PDEEP.add('w-refr', {
  t: '光はなぜ境界で曲がり、凸レンズはなぜ1点に像を結ぶのか',
  sims: [{
    h: 250, cap: '上が媒質1、下（色つき）が媒質2。線は波面（山）、矢印は進む向き。境界の上下で山はつながったまま（振動数は同じ）で、波長だけが変わる。$n_2/n_1$ を 1 より小さくして入射角を大きくすると全反射になる。',
    params: [{ k: 'th', l: '入射角 $\\theta_1$', min: 0, max: 80, step: 5, v: 40, u: '°' }, { k: 'n', l: '屈折率比 $n_2/n_1$', min: 0.6, max: 2, step: 0.05, v: 1.5 }],
    draw(g) {
      const c = fx(g), { W, H, p, ctx } = g, yb = H / 2 + 14, l1 = 26, ft = g.t * 0.6, th1 = p.th * Math.PI / 180;
      const s1 = Math.sin(th1), c1 = Math.cos(th1), sn2 = s1 / p.n, tir = sn2 > 1, cn2 = tir ? 0 : Math.sqrt(1 - sn2 * sn2);
      fade(g, 0.1, () => g.rect(0, yb, W, H - yb, c.fc));
      const fronts = (y0, y1, s, cc, lam, col) => {
        ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, y1 - y0); ctx.clip();
        const R = W + H;
        for (let m = Math.floor(-R / lam - ft) - 1; m <= Math.ceil(R / lam - ft) + 1; m++) {
          const d = lam * (m + ft), px = s * d, py = yb + cc * d;
          g.line(px - cc * R, py + s * R, px + cc * R, py - s * R, col, 1.5);
        }
        ctx.restore();
      };
      fronts(44, yb, s1, c1, l1, c.a2);
      if (tir) fronts(44, yb, s1, -c1, l1, c.a4); else fronts(yb, H, sn2, cn2, l1 / p.n, c.a2);
      g.line(0, yb, W, yb, c.ink, 1.5);
      const ox = W / 2;
      g.line(ox, yb - 80, ox, yb + 80, c.mut, 1, [4, 4]);
      g.arrow(ox - s1 * 95, yb - c1 * 95, ox, yb, c.acc, 2.5);
      if (tir) g.arrow(ox, yb, ox + s1 * 95, yb - c1 * 95, c.acc, 2.5); else g.arrow(ox, yb, ox + sn2 * 95, yb + cn2 * 95, c.acc, 2.5);
      g.rect(0, 0, W, 42, c.bg);
      g.text(tir ? `θ₁ = ${p.th}°　sinθ₂ = ${sn2.toFixed(2)} > 1 → 全反射` : `θ₁ = ${p.th}°　θ₂ = ${(Math.asin(sn2) * 180 / Math.PI).toFixed(1)}°`, 10, 17, { size: 12, b: 1 });
      g.text(tir ? '屈折波は存在できず、すべて反射する' : `v₂/v₁ = λ₂/λ₁ = ${(1 / p.n).toFixed(2)}　振動数は同じ`, 10, 35, { size: 12 });
      g.text('媒質1', 8, yb - 6, { size: 11, col: c.mut }); g.text('媒質2', 8, yb + 16, { size: 11, col: c.mut });
    }
  }, {
    h: 250, cap: '波面 AB（青）の各点が境界に着くと、そこから媒質2の中へ素元波（半円）が広がる。素元波の共通接線（赤）が屈折波の波面。先に入った A 側が遅くなるので、波面の向きが変わる（入射角 50°）。',
    params: [{ k: 'n', l: '屈折率比 $n_2/n_1$', min: 1, max: 2.5, step: 0.1, v: 1.6 }],
    draw(g) {
      const c = fx(g), { W, H, p, ctx } = g, yb = Math.round(0.42 * H), th = 50 * Math.PI / 180, s1 = Math.sin(th), c1 = Math.cos(th), v1 = 38, v2 = v1 / p.n;
      const s2 = s1 / p.n, c2 = Math.sqrt(1 - s2 * s2), xA = 40, xB = Math.min(W - 60, 270), Wb = xB - xA, Ts = Wb * s1 / v1, Tl = Ts + 3.2, tau = g.t % Tl - 1.2;
      fade(g, 0.1, () => g.rect(0, yb, W, H - yb, c.fc));
      g.line(0, yb, W, yb, c.ink, 1.5);
      for (const x of [xA, xB]) g.line(x - s1 * 200, yb - c1 * 200, x, yb, c.line, 1, [4, 4]);
      g.line(xA, yb, xA + s2 * 300, yb + c2 * 300, c.line, 1, [4, 4]); g.line(xB, yb, xB + s2 * 300, yb + c2 * 300, c.line, 1, [4, 4]);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 22, W, yb - 22); ctx.clip();
      const PA = [xA + v1 * tau * s1, yb + v1 * tau * c1], e = v1 * tau - Wb * s1, PB = [xB + e * s1, yb + e * c1];
      g.line(PA[0], PA[1], PB[0], PB[1], c.a2, 2.6);
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(0, yb, W, H - yb); ctx.clip();
      for (let i = 0; i <= 10; i++) {
        const xi = xA + Wb * i / 10, ti = (xi - xA) * s1 / v1;
        if (tau > ti) { ctx.beginPath(); ctx.arc(xi, yb, v2 * (tau - ti), 0, Math.PI); ctx.strokeStyle = c.mut; ctx.lineWidth = 1; ctx.stroke(); }
      }
      if (tau > 0) {
        const QA = [xA + v2 * tau * s2, yb + v2 * tau * c2], QE = tau < Ts ? [xA + v1 * tau / s1, yb] : [xB + v2 * (tau - Ts) * s2, yb + v2 * (tau - Ts) * c2];
        g.line(QA[0], QA[1], QE[0], QE[1], c.ng, 2.6);
      }
      ctx.restore();
      g.text('A', xA - 6, yb - 6, { al: 'right', size: 12, b: 1 }); g.text('B′', xB + 6, yb - 6, { size: 12, b: 1 });
      g.text(`v₂ = v₁/${p.n.toFixed(1)}　θ₂ = ${(Math.asin(s2) * 180 / Math.PI).toFixed(1)}°`, W - 10, 16, { al: 'right', size: 12, b: 1 });
    }
  }, {
    h: 240, cap: '凸レンズ（焦点距離 $f=10$ cm）による像。①光軸に平行 → F′ を通る、②中心 → まっすぐ、③F を通る → 光軸に平行。$a$ が $f$ より小さいと光は広がり、点線（延長線）が交わる位置に正立の虚像ができる。',
    params: [{ k: 'a', l: '物体の位置 $a$', min: 3, max: 40, step: 1, v: 15, u: 'cm' }],
    draw(g) {
      const c = fx(g), { W, H, p, ctx } = g, s = 4, f = 10, a = p.a, Lx = Math.round(W * 0.5), yc = H / 2 + 18, ho = 30, fp = f * s;
      const xo = Lx - a * s, tip = [xo, yc - ho];
      g.line(0, yc, W, yc, c.mut, 1);
      ctx.save(); ctx.beginPath(); ctx.ellipse(Lx, yc, 7, 72, 0, 0, TAU); ctx.strokeStyle = c.a2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      for (const [x, lb] of [[Lx - fp, 'F'], [Lx + fp, 'F′']]) { g.circle(x, yc, 3, c.ink); g.text(lb, x, yc + 16, { al: 'center', size: 12 }); }
      const b = Math.abs(a - f) < 1e-9 ? null : a * f / (a - f);
      const rays = [{ p1: [Lx, yc - ho], d: [fp, ho] }, { p1: [Lx, yc], d: [a * s, ho] }];
      const y3 = Math.abs(a - f) > 1e-9 ? yc - ho * f / (f - a) : null;
      if (y3 !== null && Math.abs(y3 - yc) < 70) rays.push({ p1: [Lx, y3], d: [1, 0] });
      const u = (g.t * 0.4) % 1;
      rays.forEach(r => {
        const L = Math.hypot(r.d[0], r.d[1]), dx = r.d[0] / L, dy = r.d[1] / L;
        g.line(tip[0], tip[1], r.p1[0], r.p1[1], c.fc, 1.5);
        g.line(r.p1[0], r.p1[1], r.p1[0] + dx * 800, r.p1[1] + dy * 800, c.fc, 1.5);
        if (b !== null && b < 0) { const tb = (Lx - (Lx + b * s)) / dx; g.line(r.p1[0], r.p1[1], r.p1[0] - dx * tb, r.p1[1] - dy * tb, c.mut, 1, [4, 4]); }
        const q = u < 0.5 ? [tip[0] + (r.p1[0] - tip[0]) * u * 2, tip[1] + (r.p1[1] - tip[1]) * u * 2] : [r.p1[0] + dx * (u - 0.5) * 2 * 170, r.p1[1] + dy * (u - 0.5) * 2 * 170];
        g.circle(q[0], q[1], 3, c.acc);
      });
      g.arrow(xo, yc, xo, yc - ho, c.acc, 2.5);
      let msg;
      if (b === null) msg = 'a = f：平行光になり、像はできない';
      else {
        const xi = Lx + b * s, hi = -ho * b / a;
        if (xi > 2 && xi < W - 2 && Math.abs(hi) < H) g.arrow(xi, yc, xi, yc - hi, c.ng, 2.5);
        msg = b > 0 ? `b = ${b.toFixed(1)} cm　倒立実像　倍率 ${(b / a).toFixed(2)}${xi > W ? '（図の外）' : ''}` : `b = ${b.toFixed(1)} cm　正立虚像　倍率 ${(-b / a).toFixed(2)}${xi < 0 ? '（図の外）' : ''}`;
      }
      g.text(`a = ${a} cm`, 10, 18, { size: 12, b: 1 });
      g.text(msg, 10, 36, { size: 12, b: 1, col: c.ng });
    }
  }],
  b: `
<h4>境界で振動数は変わらない</h4>
<p>境界面の各点は、入ってくる波にゆすられて振動し、その振動が向こう側の波の源になります。境界の1点は1つの振動しかできないので、<b>両側の波の振動数は同じ</b>です。もし違えば、境界に波の山がたまり続けたり不足したりしてしまいます。変わるのは速さで、$\\lambda=\\dfrac{v}{f}$ より波長も速さに比例して変わります。光は屈折率 $n$ の物質中で速さ $\\dfrac{c}{n}$、波長 $\\dfrac{\\lambda}{n}$ になります（空気から水へ入ると振動数は不変、波長は短くなる）。</p>
<sim0>
<h4>ホイヘンスの原理で屈折の法則を導く</h4>
<p>波面の各点から素元波（小さな球面波）が出て、その包絡面が次の波面になる、というのがホイヘンスの原理です。斜めに来た波面 AB の端 A が境界に着いてから、反対の端 B が境界上の点 B′ に着くまでの時間を $t$ とします。その間に A から出た素元波は媒質2の中を半径 $v_2t$ まで広がり、屈折波の波面は B′ からこの円に引いた接線 A′B′ です。</p>
<sim1>
<p>直角三角形 ABB′ と AA′B′ で、斜辺 AB′ は共通なので</p>
<div class="eq">$\\displaystyle BB'=v_1t=AB'\\sin\\theta_1$</div>
<div class="eq">$\\displaystyle AA'=v_2t=AB'\\sin\\theta_2$</div>
<div class="key">2式を割ると
<div class="eq">$\\displaystyle \\frac{\\sin\\theta_1}{\\sin\\theta_2}=\\frac{v_1}{v_2}=\\frac{\\lambda_1}{\\lambda_2}=\\frac{n_2}{n_1}=n_{12}$</div>
遅い媒質に入ると、波面のうち先に入った部分にブレーキがかかり、波面が法線側へ向きを変えます。屈折率の大きい側ほど角度が小さくなります（$n_1\\sin\\theta_1=n_2\\sin\\theta_2$）。角度は境界面ではなく<b>法線から</b>測ります。</div>
<p>例：空気からガラスへ入射角 $60^\\circ$、屈折角 $30^\\circ$ なら $n=\\dfrac{\\sin60^\\circ}{\\sin30^\\circ}=\\sqrt3$。水からさらに屈折率の大きいガラスへ入るときも、屈折角は入射角より小さくなります。</p>
<h4>全反射は「大 → 小」でしか起きない</h4>
<p>屈折率の大きい側から小さい側へ出ると屈折角の方が大きいので、入射角を大きくすると、やがて屈折角が $90^\\circ$ に達します。そのときの入射角が臨界角です。</p>
<div class="eq">$\\displaystyle n\\sin\\theta_c=1\\cdot\\sin90^\\circ\\;\\Rightarrow\\;\\sin\\theta_c=\\frac1n$</div>
<p>それより大きな入射角では $\\sin\\theta_2\\gt1$ となり屈折波は存在できず、光はすべて反射します（光ファイバー）。逆向き（小 → 大）では屈折角はいつも入射角より小さいので、全反射は起きません。</p>
<h4>見かけの深さ $\\dfrac{h}{n}$</h4>
<p>真上近くから見ると角度は小さく、$\\sin\\theta\\approx\\tan\\theta\\approx\\theta$。水中の角度 $\\theta_w$、空気中の角度 $\\theta_a$ の光が水面の同じ点を通ることから $h\\tan\\theta_w=h'\\tan\\theta_a$。これと屈折の法則 $n\\theta_w=\\theta_a$ を合わせると $h'=\\dfrac{h}{n}$ で、浅く見えます。</p>
<h4>レンズの式の根拠</h4>
<sim2>
<p>物体（高さ $h$）から出た光のうち、レンズの中心を通る光はまっすぐ進み、光軸に平行な光は焦点 F′ を通ります。像の高さを $h'$ として、相似な三角形を2組使うと</p>
<div class="eq">$\\displaystyle \\frac{h'}{h}=\\frac{b}{a},\\qquad \\frac{h'}{h}=\\frac{b-f}{f}$</div>
<p>2式を等しいとおくと $bf=ab-af$。両辺を $abf$ で割ると</p>
<div class="key">$\\displaystyle \\frac1a+\\frac1b=\\frac1f$、倍率 $\\dfrac{b}{a}$<br>$a=15$ cm、$f=10$ cm なら $\\dfrac1b=\\dfrac1{10}-\\dfrac1{15}=\\dfrac1{30}$ で $b=30$ cm、2倍の倒立実像。<br>$a\\lt f$ だと $b\\lt0$：光は集まらずに広がり、その延長線が物体側で交わる位置に正立の虚像ができます（虫めがね）。同じ式が符号込みで使えます。</div>
<p>レンズの下半分を紙で覆っても、像は欠けません。物体の1点から出てレンズの上半分だけを通った光でも同じ像点に集まるので、<b>像の形と大きさは同じで、暗くなるだけ</b>です。</p>
<div class="uni"><b>フェルマーの原理：</b>「光は、かかる時間が極小（停留値）になる経路を通る」。境界から高さ $a$ の点 P（媒質1）から深さ $b$ の点 Q（媒質2）へ、境界上の点（P から水平距離 $x$、P と Q の水平距離は $D$）を通って進む時間は
<div class="eq">$\\displaystyle t(x)=\\frac{\\sqrt{a^2+x^2}}{v_1}+\\frac{\\sqrt{b^2+(D-x)^2}}{v_2}$</div>
$\\dfrac{dt}{dx}=0$ とおくと
<div class="eq">$\\displaystyle \\frac{x}{v_1\\sqrt{a^2+x^2}}=\\frac{D-x}{v_2\\sqrt{b^2+(D-x)^2}}$</div>
つまり $\\dfrac{\\sin\\theta_1}{v_1}=\\dfrac{\\sin\\theta_2}{v_2}$ で、屈折の法則が出ます。おぼれた人を助けに行くとき、速く走れる砂浜を長めに走ってから泳ぐのが最短時間になるのと同じ理屈です。
<br><b>レンズが像を結ぶ理由：</b> 凸レンズは中心ほど厚いので、まっすぐの短い経路ほどガラスの中を長く通って遅れます。うまく削ると、物点から像点への<b>どの経路も光路長 $\\sum nl$ が等しく</b>なり、すべての光が同じ位相で到着して強め合います。これが「1点に集まる」ことの波としての意味です。</div>
<h4>試験での使い方</h4>
<ul><li>屈折で変わらないのは振動数。速さと波長は $\\dfrac1n$ 倍</li>
<li>$n_1\\sin\\theta_1=n_2\\sin\\theta_2$、角度は法線から</li>
<li>全反射は屈折率の大きい側から出るときだけ、$\\sin\\theta_c=\\dfrac{n_2}{n_1}$</li>
<li>レンズは $\\dfrac1a+\\dfrac1b=\\dfrac1f$、$b\\lt0$ なら虚像</li></ul>`
});

/* ================= 光の干渉・回折 ================= */
PDEEP.add('w-interf', {
  t: '光の干渉縞は、なぜ「光路差」と「反射での位相のずれ」だけで決まるのか',
  sims: [{
    h: 250, cap: '左：2つのスリットから広がる円形波（模式図）。右：スクリーン上の明るさ（$L=1.00$ m、上下 $\\pm10$ mm を表示）。初期値は赤いレーザー（650 nm）、$d=0.25$ mm で $\\Delta x=2.6$ mm。屈折率 $n$ の液体中では波長が $\\lambda/n$ になり縞が詰まる。',
    params: [{ k: 'd', l: 'スリット間隔 $d$', min: 0.1, max: 0.5, step: 0.05, v: 0.25, u: 'mm' }, { k: 'lam', l: '波長 $\\lambda$', min: 400, max: 700, step: 10, v: 650, u: 'nm' }, { k: 'n', l: '屈折率 $n$', min: 1, max: 1.5, step: 0.01, v: 1 }],
    draw(g) {
      const c = fx(g), { W, H, p, ctx } = g, yc = H / 2 + 14, xb = 26, xsc = 196, half = H / 2 - 24;
      const dp = 16 + (p.d - 0.1) / 0.4 * 44, lp = (8 + (p.lam - 400) / 300 * 8) / p.n, fr = (g.t * 0.9) % 1;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 30, xb, H - 30); ctx.clip();
      for (let m = 0; m < 10; m++) { const x = xb - lp * (m + 1 - fr); g.line(x, 34, x, H - 6, c.fc, 1); }
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(xb, 30, xsc - xb, H - 30); ctx.clip(); ctx.globalAlpha = 0.6;
      for (const sy of [yc - dp / 2, yc + dp / 2]) for (let m = 0; m < 60; m++) { const r = lp * (m + fr); if (r > 260) break; g.circle(xb, sy, r, null, c.fc, 1); }
      ctx.restore();
      g.line(xb, 34, xb, yc - dp / 2 - 3, c.ink, 3); g.line(xb, yc - dp / 2 + 3, xb, yc + dp / 2 - 3, c.ink, 3); g.line(xb, yc + dp / 2 + 3, xb, H - 6, c.ink, 3);
      g.line(xsc, 34, xsc, H - 6, c.ink, 2);
      const I = py => Math.cos(Math.PI * p.d * ((py - yc) / half * 10) * p.n * 1000 / p.lam) ** 2;
      for (let py = yc - half; py <= yc + half; py += 2) fade(g, I(py), () => g.rect(xsc + 3, py, 10, 2, c.acc));
      const pts = []; for (let py = yc - half; py <= yc + half; py += 1) pts.push([xsc + 20 + I(py) * (W - xsc - 34), py]);
      g.poly(pts, c.fc, 1.8);
      g.line(xsc + 20, yc - half, xsc + 20, yc + half, c.mut, 1);
      g.rect(0, 0, W, 28, c.bg);
      g.text(`Δx = Lλ/(nd) = ${(p.lam * 1e-3 / (p.n * p.d)).toFixed(2)} mm`, 10, 18, { size: 12, b: 1 });
      g.text('明るさ', W - 10, 18, { al: 'right', size: 11, col: c.mut });
    }
  }, {
    h: 240, cap: '膜（屈折率 1.38）の上面と下面で反射した光の重ね合わせ。下の物質の屈折率 $n_3$ が 1.38 より大きいと、下面の反射でも位相が $\\pi$ ずれる。初期値（$d=100$ nm、$\\lambda=550$ nm、ガラス $n_3=1.5$）は反射防止膜で、反射光がほぼ消える。',
    params: [{ k: 'd', l: '膜の厚さ $d$', min: 0, max: 400, step: 5, v: 100, u: 'nm' }, { k: 'lam', l: '波長 $\\lambda$', min: 400, max: 700, step: 10, v: 550, u: 'nm' }, { k: 'n3', l: '下の物質 $n_3$', min: 1, max: 2, step: 0.1, v: 1.5 }],
    draw(g) {
      const c = fx(g), { W, H, p } = g, n = 1.38, opd = 2 * n * p.d, b2 = p.n3 > n + 1e-9;
      const ph1 = Math.PI, ph2 = TAU * opd / p.lam + (b2 ? Math.PI : 0), amp = Math.abs(Math.cos((ph2 - ph1) / 2));
      const y1 = 112, y2 = 146;
      fade(g, 0.22, () => g.rect(6, y1, 108, y2 - y1, c.fc));
      if (p.n3 > 1.001) fade(g, 0.18, () => g.rect(6, y2, 108, H - 40 - y2, c.mut));
      g.line(6, y1, 114, y1, c.ink, 1); g.line(6, y2, 114, y2, c.ink, 1);
      g.arrow(16, 52, 40, y1, c.acc, 1.8); g.arrow(40, y1, 62, 52, c.a2, 1.8);
      g.line(40, y1, 52, y2, c.acc, 1.5); g.line(52, y2, 64, y1, c.a4, 1.5); g.arrow(64, y1, 86, 52, c.a4, 1.8);
      g.text('n=1', 90, 72, { size: 11, col: c.mut }); g.text('1.38', 76, y1 + 22, { size: 11, col: c.mut }); g.text(`n₃=${p.n3.toFixed(1)}`, 60, y2 + 22, { size: 11, col: c.mut });
      g.text('上面：π ずれる', 6, H - 24, { size: 11, col: c.a2 });
      g.text(`下面：${b2 ? 'π ずれる' : 'ずれない'}`, 6, H - 8, { size: 11, col: c.a4 });
      const x0 = 130, x1 = W - 10, kk = TAU / 56, w = TAU * 0.8, t = g.t, A = 12;
      const wv = (x, ph) => Math.sin(kk * (x - x0) - w * t + ph);
      g.text('上面での反射', x0, 50, { size: 11, col: c.a2 });
      curve(g, x => 70 - A * wv(x, ph1), x0, x1, c.a2, 1.6);
      g.text('下面での反射', x0, 104, { size: 11, col: c.a4 });
      curve(g, x => 124 - A * wv(x, ph2), x0, x1, c.a4, 1.6);
      g.text('合成（反射光）', x0, 162, { size: 11, col: c.fc });
      curve(g, x => 196 - A * (wv(x, ph1) + wv(x, ph2)), x0, x1, c.fc, 2.4);
      g.text(`光路差 2nd = ${opd.toFixed(0)} nm = ${(opd / p.lam).toFixed(2)}λ`, 10, 18, { size: 12, b: 1 });
      g.text(amp > 0.9 ? '強め合う' : amp < 0.2 ? '弱め合う' : '中間', W - 10, 36, { al: 'right', size: 13, b: 1, col: amp > 0.9 ? c.ok : amp < 0.2 ? c.ng : c.ink });
      g.text(`反射光の強さ ${(amp * amp).toFixed(2)}`, 10, 36, { size: 12 });
    }
  }, {
    h: 260, cap: '$N$ 本のスリット（間隔 $d=4\\lambda$、幅 $a$）による回折光の強さ。点線は単スリットの包絡線 $(\\sin\\beta/\\beta)^2$。左上の矢印は、カーソル（オレンジ）の方向で各スリットからの光を位相の分だけ回してつないだもの。赤がその和（合成振幅）。',
    params: [{ k: 'N', l: 'スリットの数 $N$', min: 1, max: 10, step: 1, v: 3 }, { k: 'a', l: 'スリット幅 $a/\\lambda$', min: 0.5, max: 3, step: 0.25, v: 1 }],
    draw(g) {
      const c = fx(g), { W, H, p } = g, N = p.N, a = p.a, d = 4;
      const sinc = x => Math.abs(x) < 1e-6 ? 1 : Math.sin(x) / x;
      const grat = u => { const al = Math.PI * d * u, sa = Math.sin(al); return Math.abs(sa) < 1e-6 ? Math.cos(N * al) / Math.cos(al) : Math.sin(N * al) / (N * sa); };
      const I = u => (sinc(Math.PI * a * u) * grat(u)) ** 2;
      const Ax = g.axes({ x: 14, y: 104, w: W - 28, h: H - 134, xmin: -1, xmax: 1, ymin: 0, ymax: 1.08, xl: 'sinθ' });
      const U = px => (px - 14) / (W - 28) * 2 - 1;
      curve(g, px => Ax.Y(sinc(Math.PI * a * U(px)) ** 2), 14, W - 14, c.mut, 1, [3, 3], 1);
      curve(g, px => Ax.Y(I(U(px))), 14, W - 14, c.fc, 1.8, null, 0.5);
      for (let m = -3; m <= 3; m++) g.text(String(m), Ax.X(m / 4), Ax.Y(0) + 14, { al: 'center', size: 11, col: c.mut });
      const u = 0.95 * Math.sin(g.t * 0.3);
      g.line(Ax.X(u), 100, Ax.X(u), Ax.Y(0), c.acc, 1.5, [4, 3]);
      const ox = 62, oy = 52, L0 = 40 / N * sinc(Math.PI * a * u), del = TAU * d * u;
      let x = ox, y = oy;
      for (let j = 0; j < N; j++) { const nx = x + L0 * Math.cos(j * del), ny = y - L0 * Math.sin(j * del); g.arrow(x, y, nx, ny, c.a2, 1.5); x = nx; y = ny; }
      g.arrow(ox, oy, x, y, c.ng, 2.2); g.circle(ox, oy, 2.5, c.ink);
      g.text(`sinθ = ${u.toFixed(2)}`, 132, 30, { size: 12, b: 1 });
      g.text(`隣との位相差 ${(d * u).toFixed(2)}×2π`, 132, 50, { size: 12 });
      g.text(`強さ ${I(u).toFixed(2)}`, 132, 70, { size: 12 });
      g.text('数字：次数 m（dsinθ = mλ）', 132, 90, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>干渉の基本：位相差を数える</h4>
<p>同じ光源から分かれた2つの光が再び重なると、山と山が重なる点は明るく、山と谷が重なる点は暗くなります。決めるのは2つの光の位相差 $\\delta$ で、合成振幅は $2A\\left|\\cos\\dfrac{\\delta}{2}\\right|$、明るさ（強度）はその2乗に比例します。</p>
<div class="key">位相差は2つの原因の和です。
<ul><li><b>光路差</b>：屈折率 $n$ の中を距離 $l$ 進むと、波長が $\\dfrac{\\lambda}{n}$ に縮むので、その中に入る波の数は真空中を $nl$ 進んだときと同じ。そこで $nl$ を<b>光路長</b>とよび、位相の遅れは $2\\pi\\dfrac{nl}{\\lambda}$（$\\lambda$ は真空中の波長）。</li>
<li><b>反射による位相のずれ</b>：屈折率の小さい側から大きい側への境界で反射すると、位相が $\\pi$（半波長分）ずれる。大きい側から小さい側への反射と、透過ではずれない。</li></ul></div>
<p>反射の規則の根拠は、ひもの反射と同じです。軽いひもから重いひもへ伝わる波は、重いひもが動きにくいので固定端に近い反射（反転）をし、重いひもから軽いひもへは自由端に近い反射（反転なし）をします。光では屈折率の大きい物質が「重いひも」にあたります。</p>
<div class="uni"><b>フレネルの式：</b> 垂直入射する光の電場の反射係数と透過係数（振幅の比）は、電磁気学の境界条件から
<div class="eq">$\\displaystyle r=\\frac{n_1-n_2}{n_1+n_2},\\qquad t=\\frac{2n_1}{n_1+n_2}$</div>
$n_1\\lt n_2$ なら $r\\lt0$、つまり反射波は符号が反転（位相 $\\pi$）し、透過係数 $t$ はいつも正です。空気とガラス（$n=1.5$）なら $r=-0.2$ で、強度は $r^2=4\\%$ だけ反射します。ひもでも、屈折率を $\\sqrt{S\\rho}$（波動インピーダンス）におきかえた同じ形の式が成り立ちます。</div>
<h4>ヤングの実験</h4>
<sim0>
<p>スリット間隔 $d$、スクリーンまでの距離 $L$、中心 O から $x$ の点 P を考えます。三平方の定理と $\\sqrt{1+\\varepsilon}\\approx1+\\dfrac{\\varepsilon}{2}$ を使うと</p>
<div class="eq">$\\displaystyle S_1P\\approx L+\\frac{(x-d/2)^2}{2L}$</div>
<div class="eq">$\\displaystyle S_2P-S_1P\\approx\\frac{(x+d/2)^2-(x-d/2)^2}{2L}=\\frac{dx}{L}$</div>
<p>明線は $\\dfrac{dx}{L}=m\\lambda$ なので $x_m=\\dfrac{mL\\lambda}{d}$、間隔は</p>
<div class="eq">$\\displaystyle \\Delta x=\\frac{L\\lambda}{d}$</div>
<p>スクリーンを遠ざける・波長を長くする（赤）と広がり、スリット間隔を広げると狭まります（次元も長さ）。装置ごと屈折率 $n$ の液体に沈めると波長が $\\dfrac{\\lambda}{n}$ になり、$\\Delta x$ も $\\dfrac1n$ 倍です。$S_1$ の直後に屈折率 $n$、厚さ $D$ の薄板を置くと $S_1$ 側の光路長が $(n-1)D$ 増えるので、光路差 0 の点は $S_1$ 側へ $\\dfrac{(n-1)DL}{d}$ ずれますが、縞の間隔は変わりません。</p>
<h4>薄膜・くさび・ニュートンリング</h4>
<sim1>
<p>屈折率 $n$、厚さ $d$ の膜に垂直に光を当てると、上面と下面で反射した光の光路差は往復分の $2nd$ です。これに反射での位相のずれを加えます。</p>
<ul><li><b>空気中の膜</b>（シャボン玉）：上面（空気→膜）だけ $\\pi$ ずれ、下面（膜→空気）はずれない。差し引き半波長ずれるので、強め合いは $2nd=\\left(m+\\dfrac12\\right)\\lambda$、弱め合いは $2nd=m\\lambda$。</li>
<li><b>ガラス上の反射防止膜</b>（$n=1.38$、ガラス 1.5）：上面も下面も「小→大」で両方 $\\pi$ ずれ、打ち消し合う。弱め合いは $2nd=\\left(m+\\dfrac12\\right)\\lambda$、最小の厚さは $d=\\dfrac{\\lambda}{4n}$。</li>
<li><b>くさび形空気層</b>：O から $x$ での厚さは $\\dfrac{D}{L}x$。下のガラスの上面での反射だけ $\\pi$ ずれる。暗線は $\\dfrac{2D}{L}x=m\\lambda$ で、間隔は $\\dfrac{L\\lambda}{2D}$。すき間を屈折率 $n$ の液体で満たすと $\\dfrac1n$ 倍に狭まる。</li>
<li><b>ニュートンリング</b>：空気層の厚さは $R^2=r^2+(R-d)^2$ より $d\\approx\\dfrac{r^2}{2R}$。反射光の暗環は $2d=m\\lambda$ で $r_m=\\sqrt{mR\\lambda}$（外側ほど間隔が詰まる）。中心は厚さ 0 でも、反射1回分の $\\pi$ のずれで<b>暗い</b>。透過光では、そのまま通る光と2回反射した光（$\\pi+\\pi$）を比べるので中心は明るく、明暗が逆になります。</li></ul>
<h4>回折格子と単スリット</h4>
<sim2>
<p>格子定数 $d$ の回折格子では、隣り合うスリットからの経路差が $d\\sin\\theta$。これが $m\\lambda$ なら、すべてのスリットの光が同位相でそろいます。</p>
<div class="eq">$\\displaystyle d\\sin\\theta=m\\lambda$</div>
<p>1 mm に 500 本なら $d=2.0\\times10^{-6}$ m。$\\lambda=6.0\\times10^{-7}$ m で1次は $\\sin\\theta=0.30$。$|\\sin\\theta|\\le1$ なので見える次数は $|m|\\le\\dfrac{d}{\\lambda}$ まで（$\\lambda=6.5\\times10^{-7}$ m なら $m=0,\\pm1,\\pm2,\\pm3$ の7個）。スリットが多いほど、少し角度がずれるだけで多数の光が打ち消し合うので、明線は<b>鋭く明るく</b>なります。</p>
<p>幅 $a$ の単スリットでは、スリットを上下半分に分けると、$a\\sin\\theta=\\lambda$ の方向で上半分と下半分の対応する点どうしの経路差がちょうど $\\dfrac{\\lambda}{2}$ になり、すべてが対で打ち消し合います。これが最初の暗線で、中央の明るい部分の広がりは角度 $\\dfrac{\\lambda}{a}$ 程度。<b>幅を広げると回折は目立たなくなり</b>、中央の明部は狭くなります。</p>
<div class="uni"><b>フラウンホーファー回折：</b> スリット内の各点から出る素元波（ホイヘンス–フレネルの原理）を、遠方で位相込みで足し合わせます（積分）。幅 $a$ の単スリットでは
<div class="eq">$\\displaystyle I=I_0\\Big(\\frac{\\sin\\beta}{\\beta}\\Big)^2,\\quad \\beta=\\frac{\\pi a\\sin\\theta}{\\lambda}$</div>
$\\beta=\\pm\\pi$（$a\\sin\\theta=\\pm\\lambda$）で初めて 0 になります。間隔 $d$ の $N$ 本のスリットでは、各スリットの寄与 $e^{i\\cdot2j\\alpha}$ の和（等比級数）を計算して
<div class="eq">$\\displaystyle I\\propto\\Big(\\frac{\\sin\\beta}{\\beta}\\Big)^2\\Big(\\frac{\\sin N\\alpha}{\\sin\\alpha}\\Big)^2$</div>
<div class="eq">$\\displaystyle \\alpha=\\frac{\\pi d\\sin\\theta}{\\lambda}$</div>
$\\alpha=m\\pi$（$d\\sin\\theta=m\\lambda$）で主極大（高さは $N^2$ に比例）、その幅は $\\dfrac1N$ に比例して細くなります。図の左上の矢印は、この複素数の和を矢印のつなぎ合わせで表したものです。</div>
<h4>試験での使い方</h4>
<ul><li>(1) 光路差を求める (2) 2つの光それぞれで反射の $\\pi$ ずれを数える (3) ずれの回数の差が 0 か 2 なら「光路差 $=m\\lambda$ で強め合い」、1 なら条件が入れかわる</li>
<li>ヤング：$\\Delta x=\\dfrac{L\\lambda}{d}$、液体中は $\\lambda\\to\\dfrac{\\lambda}{n}$</li>
<li>回折格子：$d\\sin\\theta=m\\lambda$、見える数は $|m|\\le\\dfrac{d}{\\lambda}$</li>
<li>くさび $\\dfrac{L\\lambda}{2D}$、ニュートンリング $r=\\sqrt{mR\\lambda}$（反射光の中心は暗い）</li></ul>`
});
})();
