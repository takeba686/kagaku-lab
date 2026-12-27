/* 微積物理：くわしい解説 */
(() => {
// 半透明の塗り（g.c の色に透明度をつける）
const fa = (g, pts, col, a) => { g.ctx.save(); g.ctx.globalAlpha = a || .25; g.poly(pts, null, 0, col); g.ctx.restore(); };
// 関数 f のグラフの点列
const curve = (A, f, x0, x1, n) => { n = n || 90; const p = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; p.push([A.X(x), A.Y(f(x))]); } return p; };
// 長方形の中だけに描く
const clip = (g, x, y, w, h, fn) => { g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(x, y, w, h); g.ctx.clip(); fn(); g.ctx.restore(); };
// ばね（ジグザグ）
const spring = (g, x1, x2, y, n, amp, col) => { const pts = [[x1, y]], L = x2 - x1; for (let i = 1; i < 2 * n; i++) pts.push([x1 + L * i / (2 * n), y + (i % 2 ? -amp : amp)]); pts.push([x2, y]); g.poly(pts, col, 1.5); };
// --ink などが light-dark(…) のまま渡ると canvas では無効な色になるので、ここで明暗どちらかに解決する
const fix = g => { if (g.c._fx) return; for (const k in g.c) { const v = g.c[k]; if (typeof v === 'string' && /^light-dark\(/.test(v)) { const m = v.slice(11, -1).split(','); g.c[k] = (g.c.dark ? m[1] : m[0]).trim(); } } g.c._fx = 1; };
const f2 = v => (Math.abs(v) < .005 ? 0 : v).toFixed(2), f1 = v => (Math.abs(v) < .05 ? 0 : v).toFixed(1);

/* ===================== c-kin ===================== */
PDEEP.add('c-kin', {
  t: '位置・速度・加速度は、なぜ「傾き」と「面積」でつながるのか',
  sims: [{
    h: 280, cap: '上から $x$-$t$、$v$-$t$、$a$-$t$ グラフ。各グラフの接線の傾き（橙）が1つ下のグラフの値、塗った面積が1つ上のグラフの変化量。下の段で負の部分の面積（赤）は「引く」面積。',
    params: [{ k: 'b', l: '速度の平均 $b$', min: -2, max: 3, step: .5, v: 1, u: 'm/s' }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, T = 2 * Math.PI, t = Math.min(T, (g.t * 0.9) % (T + 1.2));
      const v = s => p.b + 2 * Math.sin(s), a = s => 2 * Math.cos(s), x = s => p.b * s + 2 * (1 - Math.cos(s));
      let lo = 0, hi = 0; for (let i = 0; i <= 80; i++) { const q = x(T * i / 80); lo = Math.min(lo, q); hi = Math.max(hi, q); }
      const ph = (H - 8) / 3, L = 30, w = W - L - 10, hh = ph - 16;
      const ys = [6, 6 + ph, 6 + 2 * ph];
      const P = [g.axes({ x: L, y: ys[0], w, h: hh, xmax: T, ymin: lo - 1, ymax: hi + 1.5, yl: 'x' }),
        g.axes({ x: L, y: ys[1], w, h: hh, xmax: T, ymin: -4.5, ymax: 6, yl: 'v' }),
        g.axes({ x: L, y: ys[2], w, h: hh, xmax: T, ymin: -2.6, ymax: 3.2, yl: 'a', xl: 't' })];
      const area = (A, f, sg, col) => { const pts = [[A.X(0), A.Y(0)]]; for (let i = 0; i <= 50; i++) { const s = t * i / 50, y = f(s); pts.push([A.X(s), A.Y(sg > 0 ? Math.max(0, y) : Math.min(0, y))]); } pts.push([A.X(t), A.Y(0)]); fa(g, pts, col, .32); };
      area(P[1], v, 1, c.a2); area(P[1], v, -1, c.ng); area(P[2], a, 1, c.a2); area(P[2], a, -1, c.ng);
      [[x, 0], [v, 1], [a, 2]].forEach(([f, i]) => g.poly(curve(P[i], f, 0, T), c.fc, 2));
      const tan = (i, f, df) => clip(g, L, ys[i], w, hh, () => g.line(P[i].X(t - .9), P[i].Y(f(t) - .9 * df(t)), P[i].X(t + .9), P[i].Y(f(t) + .9 * df(t)), c.acc, 2));
      tan(0, x, v); tan(1, v, a);
      const X = P[0].X(t); g.line(X, 4, X, H - 6, c.mut, 1, [3, 3]);
      [[x, 0], [v, 1], [a, 2]].forEach(([f, i]) => g.circle(X, P[i].Y(f(t)), 4.5, c.fc));
      g.text(`傾き ${f1(v(t))}`, W - 8, ys[0] + 11, { al: 'right', size: 11, col: c.acc, b: 1 });
      g.text(`x = ${f1(x(t))}`, W - 74, ys[0] + 11, { al: 'right', size: 11 });
      g.text(`傾き ${f1(a(t))}`, W - 8, ys[1] + 11, { al: 'right', size: 11, col: c.acc, b: 1 });
      g.text(`面積 ${f1(x(t))}`, W - 74, ys[1] + 11, { al: 'right', size: 11, col: c.a2, b: 1 });
      g.text(`面積 ${f1(v(t) - v(0))}`, W - 74, ys[2] + 11, { al: 'right', size: 11, col: c.a2, b: 1 });
    }
  }, {
    h: 230, cap: '$v=v_0e^{-t/\\tau}$ で減速する物体。速さは永遠に $0$ にならないのに、進む距離（塗った面積）は有限の $v_0\\tau$（点線の長方形の面積）に近づく。原点での接線は $t=\\tau$ で $t$ 軸と交わる。',
    params: [{ k: 'v0', l: '初速 $v_0$', min: 2, max: 5, step: .5, v: 4, u: 'm/s' }, { k: 'tau', l: '時定数 $\\tau$', min: .5, max: 2.5, step: .25, v: 1.5, u: 's' }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, tm = 8, t = Math.min(tm, (g.t * 1.2) % (tm + 1.5));
      const v = s => p.v0 * Math.exp(-s / p.tau), xs = s => p.v0 * p.tau * (1 - Math.exp(-s / p.tau));
      // 上：線路と物体
      const x0 = 30, sx = (W - 50) / 12.5, ty = 30;
      g.line(x0, ty, W - 12, ty, c.mut, 1);
      const goal = x0 + p.v0 * p.tau * sx; g.line(goal, ty - 14, goal, ty + 6, c.acc, 2, [3, 2]); g.text('v₀τ', goal, ty - 17, { al: 'center', size: 11, col: c.acc, b: 1 });
      g.rect(x0 + xs(t) * sx - 9, ty - 12, 18, 12, c.fc);
      g.text(`進んだ距離 ${f2(xs(t))} m`, W - 10, 54, { al: 'right', size: 12, b: 1 });
      const A = g.axes({ x: 30, y: 62, w: W - 46, h: H - 84, xmax: tm, ymin: 0, ymax: 5.5, xl: 't [s]', yl: 'v [m/s]' });
      const pts = [[A.X(0), A.Y(0)]]; for (let i = 0; i <= 60; i++) { const s = t * i / 60; pts.push([A.X(s), A.Y(v(s))]); } pts.push([A.X(t), A.Y(0)]);
      fa(g, pts, c.a2, .35);
      g.rect(A.X(0), A.Y(p.v0), A.X(p.tau) - A.X(0), A.Y(0) - A.Y(p.v0), null, c.acc);
      g.line(A.X(0), A.Y(p.v0), A.X(p.tau), A.Y(0), c.acc, 1.5, [4, 3]);
      g.poly(curve(A, v, 0, tm), c.fc, 2.5);
      g.text('τ', A.X(p.tau), A.Y(0) + 13, { al: 'center', size: 12, col: c.acc, b: 1 });
      g.circle(A.X(t), A.Y(v(t)), 4.5, c.fc);
    }
  }],
  b: `
<h4>速度は「平均の速度」の極限</h4>
<p>時刻 $t$ から $t+\\Delta t$ の間に $\\Delta x$ 進んだとき、$\\dfrac{\\Delta x}{\\Delta t}$ はこの間の<b>平均の速度</b>で、$x$-$t$ グラフの2点を結ぶ直線（割線）の傾きです。$\\Delta t\\to0$ とすると割線は接線になり、その傾きが<b>その瞬間の速度</b>です。</p>
<div class="eq">$\\displaystyle v=\\lim_{\\Delta t\\to0}\\frac{\\Delta x}{\\Delta t}=\\frac{dx}{dt},\\qquad a=\\frac{dv}{dt}=\\frac{d^2x}{dt^2}$</div>
<p>よくある誤りが「$v=x/t$」です。$x/t$ は原点と現在の点を結ぶ直線の傾き、つまり $0$〜$t$ の平均の速度で、等速運動のときしか瞬間の速度と一致しません。</p>
<h4>逆向きは「面積」になる</h4>
<p>短い時間 $\\Delta t$ の間は速度がほぼ一定なので、進む距離は $v\\Delta t$（細い長方形の面積）。これを全部足して $\\Delta t\\to0$ とすると積分です。</p>
<div class="eq">$\\displaystyle x(t_2)-x(t_1)=\\int_{t_1}^{t_2}v\\,dt$</div>
<div class="eq">$\\displaystyle v(t_2)-v(t_1)=\\int_{t_1}^{t_2}a\\,dt$</div>
<div class="key">
<b>微分＝傾き、積分＝面積</b>で、この2つは互いに逆の操作です（微分積分学の基本定理）。だから<br>
・$x$-$t$ の傾き → $v$、$v$-$t$ の傾き → $a$<br>
・$a$-$t$ の面積 → <b>速度の変化</b>、$v$-$t$ の面積 → <b>変位</b><br>
となります。面積から出るのは「変化量」だけなので、値そのものを出すには<b>初めの値（初期条件）を足す</b>必要があります。</div>
<sim0>
<p>$v<0$ の間の面積は負として足すので、面積の合計は<b>変位</b>です。<b>道のり</b>が欲しいときは $\\displaystyle\\int|v|\\,dt$ と、負の部分を正に直して足します。</p>
<h4>グラフの「曲がり方」は2階微分</h4>
<p>$x$-$t$ グラフが上に凸なら、接線の傾き（速度）が時間とともに減っていくので $a=\\dfrac{d^2x}{dt^2}<0$。放物線 $x=pt^2+qt$ なら $\\dfrac{d^2x}{dt^2}=2p$ で一定、つまり等加速度運動です。グラフの形だけで加速度の符号が分かります。</p>
<h4>加速度が一定でないとき：順に積分する</h4>
<p>等加速度の公式は $a$ が一定のときだけの結果です。たとえば静止から $a=6t$ で動き出すなら、定義に戻って積分します。</p>
<div class="eq">$\\displaystyle v=\\int_0^t6t\\,dt=3t^2,\\qquad x=\\int_0^t3t^2\\,dt=t^3$</div>
<p>$t=2$ s で $x=8$ m、$v=12$ m/s。ここで $v_0t+\\frac12at^2$ を使うのは誤りです。</p>
<p>逆に $x=A\\sin\\omega t$ を2回微分すると</p>
<div class="eq">$\\displaystyle a=-A\\omega^2\\sin\\omega t=-\\omega^2x$</div>
<p>「加速度が変位に比例して逆向き」なら単振動、という判定はこの計算が根拠です。</p>
<h4>抵抗による減速：無限に続くのに有限の距離</h4>
<p>速さに比例する抵抗を受けると $v=v_0e^{-t/\\tau}$ となります（$\\tau$ は時定数）。$v$ は決して $0$ になりませんが、進む距離は</p>
<div class="eq">$\\displaystyle x(t)=\\int_0^tv_0e^{-s/\\tau}ds=v_0\\tau\\left(1-e^{-t/\\tau}\\right)\\to v_0\\tau$</div>
<p>と有限です。$v_0\\tau$ は「初速のまま時間 $\\tau$ 進む距離」で、図の長方形の面積と指数関数の下の面積が等しくなっています。</p>
<sim1>
<p>答えの候補をしぼるときは、<b>次元</b>（$x$ は長さ、$v_0\\tau$ は長さ）と<b>端のふるまい</b>（$x(0)=0$、$\\dot x(0)=v_0$、$t\\to\\infty$ で一定値）を確かめるのが速くて確実です。</p>
<div class="uni">
<b>連鎖律で「時間を消す」：</b>$a=\\dfrac{dv}{dt}=\\dfrac{dv}{dx}\\dfrac{dx}{dt}=v\\dfrac{dv}{dx}$。加速度が位置の関数 $a(x)$ で与えられたら、両辺を $x$ で積分して
<div class="eq">$\\displaystyle \\frac12v^2-\\frac12v_0^2=\\int_{x_0}^{x}a\\,dx$</div>
これは $m$ 倍すると<b>仕事と運動エネルギーの関係</b>そのものです。$a=-\\omega^2x$ なら $v^2=\\omega^2(A^2-x^2)$ が一発で出ます。<br>
抵抗による減速 $a=-v/\\tau$ に使うと $v\\dfrac{dv}{dx}=-\\dfrac{v}{\\tau}$ から $\\dfrac{dv}{dx}=-\\dfrac1\\tau$。つまり<b>速度は距離に対して直線的に減り</b> $v=v_0-\\dfrac{x}{\\tau}$、$x=v_0\\tau$ でちょうど止まります。時間で見ると指数関数、距離で見ると1次関数という見え方の違いです。</div>
<div class="uni">
<b>なぜ初期条件が2つ要るのか：</b>$\\ddot x=a(t)$ を1回積分するごとに積分定数が1つ出ます。2回積分するので定数は2つで、$x(0)$ と $v(0)$ を与えると運動がただ1通りに決まります（微分方程式の解の一意性）。また、テイラー展開
$x(t+\\Delta t)=x+v\\Delta t+\\frac12a\\Delta t^2+\\cdots$
を見ると、等加速度の公式は「3次以上の項が $0$ の特別な場合」だと分かります。</div>
<h4>試験での使い方</h4>
<ul><li>$x(t)$ が式で与えられた → 微分して $v$、$a$。$x/t$ と混同しない</li>
<li>$a(t)$ が与えられた → 積分して初期条件を足す。等加速度の公式は使えない</li>
<li>グラフ問題 → 傾きは1つ下、面積は1つ上の「変化量」</li>
<li>$a$ が $x$ の関数 → $a=v\\dfrac{dv}{dx}$ で時間を消す（エネルギー保存と同じ）</li>
<li>選択肢は次元と $t=0$・$t\\to\\infty$ でしぼる</li></ul>`
});

/* ===================== c-eom ===================== */
PDEEP.add('c-eom', {
  t: '運動方程式を「解く」とはどういうことで、なぜ指数関数や三角関数が出てくるのか',
  sims: [{
    h: 230, cap: '静止から、重力と抵抗 $kv$ を受けて落ちる物体の $v$-$t$ グラフ。原点での接線は自由落下 $v=gt$ で、終端速度 $v_f$ の線と $t=\\tau=m/k$ で交わる。$t=\\tau$ で $v_f$ の約63%。',
    params: [{ k: 'tau', l: '$\\tau=m/k$', min: .5, max: 2.5, step: .25, v: 1.5, u: 's' }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, gg = 9.8, tm = 8, vf = gg * p.tau, t = Math.min(tm, (g.t * 1.2) % (tm + 1.5));
      const v = s => vf * (1 - Math.exp(-s / p.tau));
      const A = g.axes({ x: 34, y: 26, w: W - 50, h: H - 50, xmax: tm, ymin: 0, ymax: 27, xl: 't [s]', yl: 'v [m/s]' });
      g.line(A.X(0), A.Y(vf), A.X(tm), A.Y(vf), c.mut, 1.5, [5, 4]);
      g.text('終端速度 v_f = mg/k', A.X(tm), A.Y(vf) - 5, { al: 'right', size: 11, col: c.mut });
      clip(g, A.X(0), A.Y(27), A.X(tm) - A.X(0), A.Y(0) - A.Y(27), () => g.line(A.X(0), A.Y(0), A.X(p.tau * 1.25), A.Y(vf * 1.25), c.acc, 1.5, [4, 3]));
      g.text('接線 v = gt', A.X(p.tau * 1.25) + 4, A.Y(vf * 1.25) + 12, { size: 11, col: c.acc });
      g.line(A.X(p.tau), A.Y(0), A.X(p.tau), A.Y(vf), c.acc, 1, [2, 3]);
      g.text('τ', A.X(p.tau), A.Y(0) + 13, { al: 'center', size: 12, col: c.acc, b: 1 });
      g.circle(A.X(p.tau), A.Y(v(p.tau)), 4, c.acc);
      g.text('63%', A.X(p.tau) + 6, A.Y(v(p.tau)) + 14, { size: 11, col: c.acc, b: 1 });
      g.poly(curve(A, v, 0, t), c.fc, 2.5);
      g.circle(A.X(t), A.Y(v(t)), 5, c.fc);
      g.text(`v_f = ${f1(vf)} m/s　加速度 ${f1(gg * Math.exp(-t / p.tau))} m/s²`, W - 8, 16, { al: 'right', size: 12, b: 1 });
    }
  }, {
    h: 260, cap: '$\\ddot x+2\\gamma\\dot x+\\omega_0^2x=0$ の解（$x(0)=1$、$v(0)=0$）。$\\gamma<\\omega_0$ で振動しながら減衰、$\\gamma=\\omega_0$（臨界減衰）で最も速く振動せずに戻り、$\\gamma>\\omega_0$ ではゆっくり戻る。',
    params: [{ k: 'z', l: '$\\gamma/\\omega_0$', min: 0, max: 2.5, step: .05, v: .2 }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, w0 = 2, gm = p.z * w0, tm = 10, t = Math.min(tm, (g.t * 1.2) % (tm + 1.5));
      let x, lab;
      if (p.z < 1 - 1e-9) { const wd = Math.sqrt(w0 * w0 - gm * gm); x = s => Math.exp(-gm * s) * (Math.cos(wd * s) + gm / wd * Math.sin(wd * s)); lab = p.z === 0 ? '単振動（抵抗なし）' : '減衰振動　γ < ω₀'; }
      else if (Math.abs(p.z - 1) < 1e-9) { x = s => Math.exp(-gm * s) * (1 + gm * s); lab = '臨界減衰　γ = ω₀'; }
      else { const r = Math.sqrt(gm * gm - w0 * w0), s1 = -gm + r, s2 = -gm - r, A1 = s2 / (s2 - s1), B1 = -s1 / (s2 - s1); x = s => A1 * Math.exp(s1 * s) + B1 * Math.exp(s2 * s); lab = '過減衰　γ > ω₀'; }
      // 上：ばねと物体
      const cx = W / 2 + 10, sc = 60, by = 34, bx = cx + x(t) * sc;
      g.line(14, by - 20, 14, by + 16, c.ink, 3); g.line(14, by + 16, W - 10, by + 16, c.mut, 1);
      spring(g, 14, bx - 14, by, 9, 7, c.mut); g.rect(bx - 14, by - 13, 28, 26, c.fc);
      g.line(cx, by + 18, cx, by + 24, c.mut, 1);
      g.text(lab, W - 10, 14, { al: 'right', size: 12, b: 1, col: c.acc });
      const A = g.axes({ x: 30, y: 68, w: W - 44, h: H - 82, xmax: tm, ymin: -1.1, ymax: 1.1, xl: 't', yl: 'x' });
      if (p.z > 0 && p.z < 1) { g.poly(curve(A, s => Math.exp(-gm * s), 0, tm), c.line, 1, null, [3, 3]); g.poly(curve(A, s => -Math.exp(-gm * s), 0, tm), c.line, 1, null, [3, 3]); }
      g.poly(curve(A, x, 0, t, 200), c.fc, 2.2);
      g.circle(A.X(t), A.Y(x(t)), 4.5, c.fc);
    }
  }],
  b: `
<h4>運動方程式は「微分方程式」</h4>
<p>$ma=F$ の $a$ は $\\dfrac{d^2x}{dt^2}$ です。力が位置や速度で決まる（ばねなら $-kx$、抵抗なら $-kv$）とき、運動方程式は<b>未知の関数 $x(t)$ とその微分の関係式</b>、つまり微分方程式になります。「解く」とは、この関係を満たす $x(t)$ を見つけることです。2階の式なので、解には定数が2つ含まれ、<b>初めの位置と速度</b>で決まります。</p>
<h4>単振動：2回微分して「自分の $-\\omega^2$ 倍」</h4>
<div class="eq">$\\displaystyle m\\frac{d^2x}{dt^2}=-kx\\ \\Longrightarrow\\ \\frac{d^2x}{dt^2}=-\\omega^2x,\\quad \\omega=\\sqrt{\\frac km}$</div>
<p>2回微分すると符号が変わって元に戻る関数は $\\sin$ と $\\cos$ です。実際 $x=A\\sin(\\omega t+\\phi)$ を2回微分すると $-\\omega^2x$ になります。一般解はこれで、$A$ と $\\phi$ が2つの定数です。</p>
<div class="key">
$\\omega t$ は角度なので無次元でなければなりません。$k/m$ は [1/s²] なので $\\omega=\\sqrt{k/m}$ が [1/s]。$\\sqrt{m/k}$ や $k/m$ を入れた選択肢は次元だけで消せます。<br>
右辺が $+kx$ だと「2回微分して正の定数倍」なので解は $e^{\\pm\\omega t}$（指数関数）になり、振動しません。<b>復元力の符号が振動か発散かを決めます。</b></div>
<p>定数は初期条件で決めます。$t=0$ に $x=0$ を正の向きに $v_0$ で通過するなら、$x=A\\sin\\omega t$ とおいて $\\dot x(0)=A\\omega=v_0$ から $A=\\dfrac{v_0}{\\omega}$。$\\cos$ を選ぶと $x(0)\\neq0$ で合いません。</p>
<h4>一定の力が加わっても周期は変わらない</h4>
<p>$m\\ddot x=-kx+F_0$ は、$X=x-\\dfrac{F_0}{k}$ とおくと（定数を引いても2階微分は同じ）</p>
<div class="eq">$\\displaystyle m\\ddot X=-kX$</div>
<p>になります。一定の力は<b>振動の中心を $F_0/k$ ずらすだけ</b>で、周期 $2\\pi\\sqrt{m/k}$ は変わりません。鉛直ばね振り子で重力を気にしなくてよい理由も同じです。</p>
<h4>抵抗を受ける落下：指数関数で終端速度に近づく</h4>
<div class="eq">$\\displaystyle m\\frac{dv}{dt}=mg-kv$</div>
<p>十分時間がたつと速さが一定になるので、$\\dfrac{dv}{dt}=0$ とおくだけで<b>終端速度</b> $v_f=\\dfrac{mg}{k}$ が出ます（解かなくてよい）。抵抗が $kv^2$ なら $mg=kv_f^2$ で $v_f=\\sqrt{mg/k}$ です。</p>
<p>時間変化を求めるには、ずれ $u=v-v_f$ に注目します。$mg-kv=-k(v-v_f)$ なので</p>
<div class="eq">$\\displaystyle \\frac{du}{dt}=-\\frac{k}{m}u$</div>
<p>「微分すると自分の負の定数倍」になる関数は指数関数 $u=u_0e^{-kt/m}$ だけです。$u_0=-v_f$（静止から）なので</p>
<div class="eq">$\\displaystyle v=v_f\\left(1-e^{-t/\\tau}\\right),\\quad \\tau=\\frac mk$</div>
<sim0>
<div class="key">
・$t=\\tau$ ごとに、終端速度との差が $1/e\\approx0.37$ 倍に縮む。だから $t=\\tau$ で $v_f$ の $1-0.37=63\\%$<br>
・原点での傾きは $\\dfrac{v_f}{\\tau}$ ＝ 初めの加速度。この接線は $t=\\tau$ で漸近線 $v=v_f$ と交わる（グラフから $\\tau$ を読む方法）<br>
・落ち始めは抵抗 $kv$ がまだ小さいので、加速度は $g$（$v_f/\\tau=g$）。$e^{-x}\\approx1-x$ を使っても $v\\approx gt$ となり、自由落下に戻る</div>
<div class="uni">
<b>変数分離と1階線形微分方程式：</b>$\\dfrac{dv}{dt}=g-\\dfrac{v}{\\tau}$ を $\\dfrac{dv}{v-v_f}=-\\dfrac{dt}{\\tau}$ と変形し、両辺を積分すると
<div class="eq">$\\displaystyle \\ln\\left|v-v_f\\right|=-\\frac t\\tau+C$</div>
したがって $v-v_f=Ce^{-t/\\tau}$ です。一般に $\\dfrac{dy}{dt}=-\\dfrac{y}{\\tau}+b$（$b$ は定数）の解は
<div class="eq">$\\displaystyle y=b\\tau+\\left(y_0-b\\tau\\right)e^{-t/\\tau}$</div>
「行き先 $b\\tau$」と「初めのずれ」さえ分かれば書けます。抵抗のある落下、RC・RL 回路、ニュートンの冷却則がすべてこの形です。</div>
<h4>抵抗のある振動：3つの運命</h4>
<p>ばねの力と速度に比例する抵抗がはたらくと、$m\\ddot x=-kx-b\\dot x$。$\\dfrac{b}{m}=2\\gamma$、$\\dfrac km=\\omega_0^2$ と書くと</p>
<div class="eq">$\\displaystyle \\ddot x+2\\gamma\\dot x+\\omega_0^2x=0$</div>
<sim1>
<div class="uni">
<b>特性方程式：</b>$x=e^{st}$ を代入すると、$e^{st}$ で割れて
<div class="eq">$\\displaystyle s^2+2\\gamma s+\\omega_0^2=0$</div>
<div class="eq">$\\displaystyle s=-\\gamma\\pm\\sqrt{\\gamma^2-\\omega_0^2}$</div>
・$\\gamma<\\omega_0$：根が複素数。オイラーの公式 $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$ により $x=e^{-\\gamma t}\\left(A\\cos\\omega_dt+B\\sin\\omega_dt\\right)$、$\\omega_d=\\sqrt{\\omega_0^2-\\gamma^2}$（減衰振動）<br>
・$\\gamma=\\omega_0$：重根。$x=(A+Bt)e^{-\\gamma t}$（臨界減衰）<br>
・$\\gamma>\\omega_0$：負の実根2つ。2つの減衰する指数関数の和（過減衰）<br>
$\\gamma=0$ なら $s=\\pm i\\omega_0$ で単振動に戻ります。単振動も抵抗の落下も、「$e^{st}$ を入れて $s$ を決める」1つの方法で解けるのです。</div>
<h4>試験での使い方</h4>
<ul><li>終端速度・つり合いの位置 → 「加速度 $0$」とおくだけ</li>
<li>単振動 → $\\ddot x=-\\omega^2(x-x_0)$ の形にして中心 $x_0$ と $\\omega$ を読む</li>
<li>指数関数の解 → 指数が無次元か（$t/\\tau$ の形か）、$t=0$ と $t\\to\\infty$ が合うかで確認</li>
<li>グラフ問題 → 原点の接線と漸近線の交点の時刻が $\\tau$</li></ul>`
});

/* ===================== c-work ===================== */
PDEEP.add('c-work', {
  t: '仕事はなぜ「力の積分」で、力はなぜ位置エネルギーの「坂」なのか',
  sims: [{
    h: 220, cap: '$F=3x^2$ の仕事を長方形の和で近似する。分割数を増やすと、長方形の和が積分 $\\int_0^x3x^2\\,dx=x^3$ に近づく。',
    params: [{ k: 'N', l: '分割数 $N$', min: 2, max: 40, step: 1, v: 5 }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, F = x => 3 * x * x, X = Math.min(2, (g.t * .5) % 2.6), dx = 2 / p.N;
      const A = g.axes({ x: 34, y: 28, w: W - 50, h: H - 50, xmax: 2.1, ymin: 0, ymax: 12.5, xl: 'x [m]', yl: 'F [N]' });
      let s = 0;
      for (let i = 0; i < p.N; i++) { const l = i * dx; if (l >= X) break; const r = Math.min(X, l + dx); s += F(l) * (r - l);
        g.rect(A.X(l), A.Y(F(l)), A.X(r) - A.X(l), A.Y(0) - A.Y(F(l)), c.bg, c.a2); }
      fa(g, [[A.X(0), A.Y(0)], ...curve(A, F, 0, X, 60), [A.X(X), A.Y(0)]], c.acc, .2);
      g.poly(curve(A, F, 0, 2.05), c.fc, 2.5);
      g.line(A.X(X), A.Y(0), A.X(X), A.Y(F(X)), c.acc, 1.5, [3, 3]);
      g.text(`長方形の和 ${f2(s)} J`, 42, 16, { size: 12, b: 1, col: c.a2 });
      g.text(`積分 x³ = ${f2(X * X * X)} J`, W - 10, 16, { al: 'right', size: 12, b: 1, col: c.acc });
    }
  }, {
    h: 260, cap: '位置エネルギー $U(x)$ の上を転がる小球。力 $F=-dU/dx$（赤）は坂を下る向き。運動エネルギー $K=E-U$（緑）が $0$ になる点（$E=U$）で折り返す。$E$ が山の高さを超えると右の谷まで行ける。',
    params: [{ k: 'E', l: '全エネルギー $E$', min: -1.4, max: 1.6, step: .1, v: -.4 }],
    init(g) { const U = x => .5 * x ** 4 - 1.5 * x * x + .4 * x; let x0 = -2.2; while (U(x0) > g.p.E && x0 < 2.2) x0 += .001; g.state = { x: x0, v: 0 }; },
    draw(g) {
      fix(g);
      const { W, H, p, c, state: s } = g, U = x => .5 * x ** 4 - 1.5 * x * x + .4 * x, dU = x => 2 * x ** 3 - 3 * x + .4;
      const n = 30, h = g.dt / n;
      for (let i = 0; i < n; i++) { const F1 = -dU(s.x); s.x += s.v * h + .5 * F1 * h * h; const F2 = -dU(s.x); s.v += .5 * (F1 + F2) * h; }
      const A = g.axes({ x: 26, y: 24, w: W - 36, h: H - 44, xmin: -2.2, xmax: 2.2, ymin: -2, ymax: 2.2, yl: 'U' });
      clip(g, 26, 24, W - 36, H - 44, () => g.poly(curve(A, U, -2.2, 2.2, 160), c.fc, 2.5));
      g.line(A.X(-2.2), A.Y(p.E), A.X(2.2), A.Y(p.E), c.acc, 1.5, [5, 4]);
      g.text('E', A.X(2.2) - 4, A.Y(p.E) - 5, { al: 'right', size: 12, col: c.acc, b: 1 });
      let prev = U(-2.2) - p.E;
      for (let x = -2.2; x <= 2.2; x += .005) { const d = U(x) - p.E; if (d * prev < 0) g.line(A.X(x), A.Y(p.E) - 6, A.X(x), A.Y(p.E) + 6, c.acc, 2); prev = d; }
      let um = -9; for (let x = -.6; x < .8; x += .01) um = Math.max(um, U(x));
      const bx = A.X(s.x), by = A.Y(U(s.x));
      g.line(bx, by, bx, A.Y(p.E), c.a3, 4);
      const F = Math.max(-5, Math.min(5, -dU(s.x)));
      g.arrow(bx, by - 18, bx + F * 12, by - 18, c.ng, 2.5);
      g.circle(bx, by - 6, 6, c.fc);
      g.text(p.E < um ? '左の谷に閉じこめられる' : '山を越えて往復する', W - 10, 14, { al: 'right', size: 12, b: 1 });
      g.text('K', bx + 5, (by + A.Y(p.E)) / 2 + 4, { size: 12, col: c.a3, b: 1 });
    }
  }],
  b: `
<h4>仕事の定義を「細かく刻む」</h4>
<p>一定の力 $F$ で $\\Delta x$ 動かすときの仕事は $F\\Delta x$ です。力が位置によって変わるときは、力がほぼ一定とみなせるほど短い区間 $\\Delta x$ に刻んで、$F(x)\\Delta x$ を足し合わせます。刻みを細かくした極限が積分です。</p>
<div class="eq">$\\displaystyle W=\\lim\\sum F(x_i)\\Delta x=\\int_{x_1}^{x_2}F\\,dx$</div>
<p>これは $F$-$x$ グラフの面積です。$F=3x^2$ で $x=0$ から $2$ m なら $\\left[x^3\\right]_0^2=8$ J。「$x=2$ での力 $12$ N × 距離 $2$ m ＝ $24$ J」としてしまうのが典型的な誤りです（力は途中ずっと小さかった）。</p>
<sim0>
<p>時間で刻んでも同じで、仕事率 $P=\\dfrac{dW}{dt}=Fv$ を時間で積分すると仕事 $W=\\displaystyle\\int P\\,dt$（$P$-$t$ グラフの面積）です。</p>
<h4>仕事が運動エネルギーを変える理由</h4>
<div class="key">
運動方程式 $m\\dfrac{dv}{dt}=F$ の両辺に $v=\\dfrac{dx}{dt}$ をかけて時間で積分すると
<div class="eq">$\\displaystyle \\int F\\frac{dx}{dt}dt=\\int mv\\frac{dv}{dt}dt$</div>
<div class="eq">$\\displaystyle \\int_{x_1}^{x_2}F\\,dx=\\frac12mv_2^2-\\frac12mv_1^2$</div>
右辺で $\\dfrac{d}{dt}\\left(\\frac12mv^2\\right)=mv\\dfrac{dv}{dt}$（合成関数の微分）を使いました。<b>仕事と運動エネルギーの関係は、運動方程式を位置で積分したもの</b>です。</div>
<h4>位置エネルギーは「力の積分を前もって計算したもの」</h4>
<p>重力・ばね・万有引力・静電気力のように、仕事が始点と終点だけで決まる力を<b>保存力</b>といいます。このとき基準点 $x_0$ から $x$ まで「力に逆らって」運ぶ仕事を位置エネルギーと定義します。</p>
<div class="eq">$\\displaystyle U(x)=-\\int_{x_0}^{x}F\\,dx\\ \\Longleftrightarrow\\ F=-\\frac{dU}{dx}$</div>
<ul><li>ばね $F=-kx$：$U=-\\displaystyle\\int_0^x(-kx)\\,dx=\\frac12kx^2$（$F$-$x$ グラフの三角形の面積）</li>
<li>万有引力 $F=-\\dfrac{GMm}{r^2}$（外向き正）、基準は無限遠：</li></ul>
<div class="eq">$\\displaystyle U(r)=-\\int_\\infty^r\\left(-\\frac{GMm}{r^2}\\right)dr=-\\frac{GMm}{r}$</div>
<p>引力なので、近づくほど $U$ が下がる（負になる）のは自然です。無限遠まで逃げるには $\\frac12mv^2-\\dfrac{GMm}{R}\\geq0$。$GM=gR^2$（地表で $mg=\\dfrac{GMm}{R^2}$）を使うと第2宇宙速度 $v=\\sqrt{2gR}$。$\\sqrt{gR}$ は地表すれすれの円軌道の速さ（第1宇宙速度）です。</p>
<h4>$U$ のグラフは「坂」として読む</h4>
<p>$F=-\\dfrac{dU}{dx}$ なので、力は<b>$U$ が下がる向き</b>にはたらき、坂が急なほど強い力です。</p>
<sim1>
<ul><li>つり合い：$\\dfrac{dU}{dx}=0$（谷底と山頂）</li>
<li>安定：谷底（極小）。ずらすと戻る向きの力。山頂（極大）は不安定</li>
<li>運動の範囲：$K=E-U\\geq0$ なので $U\\leq E$ の範囲だけ。$E=U$ の点が折り返し点</li></ul>
<div class="uni">
<b>線積分と経路によらない仕事：</b>平面や空間では、仕事は経路 $C$ に沿った<b>線積分</b>
<div class="eq">$\\displaystyle W=\\int_C\\vec F\\cdot d\\vec r$</div>
で定義します。$\\vec F\\cdot d\\vec r$ は「移動方向の力の成分×移動距離」。重力 $\\vec F=(0,-mg)$ なら $\\vec F\\cdot d\\vec r=-mg\\,dy$ で、横に動く分は仕事に効かず、結果は高さの差 $-mg(y_2-y_1)$ だけで決まります。これが経路によらない理由です。<br>
一般に、仕事が経路によらない ⇔ 1周の仕事 $\\oint\\vec F\\cdot d\\vec r=0$ ⇔ $\\vec F=-\\nabla U=-\\left(\\dfrac{\\partial U}{\\partial x},\\dfrac{\\partial U}{\\partial y},\\dfrac{\\partial U}{\\partial z}\\right)$ と書ける、が同値です。摩擦力は常に運動と逆向きなので1周しても仕事が負のまま残り、位置エネルギーを定義できません。</div>
<h4>試験での使い方</h4>
<ul><li>変化する力の仕事 → $\\displaystyle\\int F\\,dx$ か $F$-$x$ グラフの面積。「最後の力×距離」は誤り</li>
<li>$U$ を求める → $-\\displaystyle\\int F\\,dx$。符号と基準点（無限遠など）に注意</li>
<li>力を求める → $F=-\\dfrac{dU}{dx}$。$U$ のグラフなら傾きの符号を逆に</li>
<li>到達範囲・つり合いの安定 → $U$ のグラフに $E$ の水平線を引いて読む</li></ul>`
});

/* ===================== c-approx ===================== */
PDEEP.add('c-approx', {
  t: '近似式 $(1+x)^n\\approx1+nx$ はなぜ成り立ち、どこまで信用できるのか',
  sims: [{
    h: 240, cap: '$(1+x)^n$（青）と1次近似 $1+nx$（橙）、2次近似（緑）。$x=0$ の近くでは接線とほぼ重なり、ずれは $x^2$ に比例して広がる。',
    params: [{ k: 'n', l: '指数 $n$', min: -2, max: 3, step: .5, v: .5 }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, n = p.n, x = .8 * Math.sin(g.t * .7);
      const f = s => Math.pow(1 + s, n), f1x = s => 1 + n * s, f2x = s => 1 + n * s + n * (n - 1) / 2 * s * s;
      const A = g.axes({ x: 28, y: 40, w: W - 40, h: H - 60, xmin: -1, xmax: 1.5, ymin: -.6, ymax: 3.4, xl: 'x', yl: 'y' });
      fa(g, [[A.X(-.15), A.Y(-.6)], [A.X(.15), A.Y(-.6)], [A.X(.15), A.Y(3.4)], [A.X(-.15), A.Y(3.4)]], c.a3, .12);
      clip(g, 28, 40, W - 40, H - 60, () => {
        g.poly(curve(A, f2x, -1, 1.5), c.a3, 1.5, null, [3, 3]);
        g.poly(curve(A, f1x, -1, 1.5), c.acc, 2, null, [6, 4]);
        g.poly(curve(A, f, -.97, 1.5, 150), c.fc, 2.5);
      });
      g.line(A.X(x), A.Y(f(x)), A.X(x), A.Y(f1x(x)), c.ng, 3);
      g.circle(A.X(x), A.Y(f(x)), 4, c.fc); g.circle(A.X(x), A.Y(f1x(x)), 4, c.acc);
      g.text(`x = ${f2(x)}　真の値 ${f(x).toFixed(3)}`, 10, 15, { size: 12, b: 1 });
      g.text(`1次 ${f1x(x).toFixed(3)}（ずれ ${Math.abs(f(x) - f1x(x)).toFixed(3)}）　2次 ${f2x(x).toFixed(3)}`, 10, 32, { size: 11, col: c.mut });
    }
  }, {
    h: 210, cap: '$\\sin x$（青）とテイラー多項式 $x-\\frac{x^3}{6}+\\cdots$（橙）。次数を上げるほど一致する範囲が広がる。動く点は誤差が $0.01$ 未満なら緑、以上なら赤。',
    params: [{ k: 'N', l: '項の数', min: 1, max: 6, step: 1, v: 1 }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, P = s => { let r = 0, term = s; for (let k = 0; k < p.N; k++) { r += term; term *= -s * s / ((2 * k + 2) * (2 * k + 3)); } return r; };
      const A = g.axes({ x: 14, y: 30, w: W - 24, h: H - 42, xmin: -7, xmax: 7, ymin: -2.2, ymax: 2.2, xl: 'x' });
      g.poly(curve(A, Math.sin, -7, 7, 160), c.fc, 2.5);
      clip(g, 14, 30, W - 24, H - 42, () => g.poly(curve(A, P, -7, 7, 200), c.acc, 2, null, [6, 3]));
      const x = 6.5 * Math.sin(g.t * .45), e = Math.abs(Math.sin(x) - P(x));
      g.circle(A.X(x), A.Y(Math.sin(x)), 5, e < .01 ? c.ok : c.ng);
      g.text(`${2 * p.N - 1} 次まで　x = ${f2(x)}　誤差 ${e > 9.99 ? '10以上' : e.toFixed(3)}`, W - 10, 16, { al: 'right', size: 12, b: 1 });
    }
  }, {
    h: 260, cap: '2本のばねで挟んだ物体の横ずれ $y$ の位置エネルギー（青）と、底の放物線近似（橙）。動く点は上が実際の運動、下が単振動近似。$l_0=L$ では放物線の項が消え、復元力は $y^3$ に比例する（緑は4次の近似 $y^4/4$）。',
    params: [{ k: 'r', l: '$l_0/L$', min: 0, max: 1, step: .1, v: .5 }, { k: 'A', l: '振幅', min: .1, max: 1, step: .1, v: .5, u: 'L' }],
    init(g) { g.state = { y: g.p.A, v: 0 }; },
    draw(g) {
      fix(g);
      const { W, H, p, c, state: s } = g, r = p.r, K = 2 * (1 - r);
      const U = y => (Math.sqrt(1 + y * y) - r) ** 2 - (1 - r) ** 2, dU = y => 2 * (Math.sqrt(1 + y * y) - r) * y / Math.sqrt(1 + y * y);
      const n = 30, h = g.dt * 1.5 / n;
      for (let i = 0; i < n; i++) { const F1 = -dU(s.y); s.y += s.v * h + .5 * F1 * h * h; const F2 = -dU(s.y); s.v += .5 * (F1 + F2) * h; }
      const yh = p.A * Math.cos(Math.sqrt(K) * g.t * 1.5), ym = U(1.2) * 1.1;
      const A = g.axes({ x: 50, y: 26, w: W - 62, h: H - 106, xmin: -1.2, xmax: 1.2, ymin: -ym * .08, ymax: ym, xl: 'y', yl: 'U' });
      clip(g, 50, 26, W - 62, H - 106, () => {
        if (r >= 1) g.poly(curve(A, y => y ** 4 / 4, -1.2, 1.2), c.a3, 1.5, null, [3, 3]);
        g.poly(curve(A, y => K / 2 * y * y, -1.2, 1.2), c.acc, 2, null, [6, 4]);
        g.poly(curve(A, U, -1.2, 1.2), c.fc, 2.5);
      });
      g.circle(A.X(s.y), A.Y(U(s.y)), 5, c.fc);
      g.text(r >= 1 ? '1次の復元力が 0 → 単振動ではない' : `近似の周期 2π/√K = ${(2 * Math.PI / Math.sqrt(K) / 1.5).toFixed(1)} s`, W - 10, 14, { al: 'right', size: 12, b: 1 });
      const t1 = H - 52, t2 = H - 22, X = y => A.X(y);
      [[t1, '実際', s.y, c.fc], [t2, '近似', yh, c.acc]].forEach(([ty, lb, y, col]) => {
        g.line(A.X(-1.2), ty, A.X(1.2), ty, c.line, 1); g.line(A.X(0), ty - 6, A.X(0), ty + 6, c.mut, 1);
        g.text(lb, 8, ty + 4, { size: 12, b: 1, col }); g.circle(X(y), ty, 7, col);
      });
    }
  }],
  b: `
<h4>近似の正体は「接線」</h4>
<p>なめらかな関数のグラフは、1点の近くを拡大するとほぼ直線、つまりその点での接線に見えます。$x=0$ での接線は $y=f(0)+f'(0)x$ なので</p>
<div class="eq">$\\displaystyle f(x)\\approx f(0)+f'(0)\\,x\\quad(|x|\\ll1)$</div>
<p>$f(x)=(1+x)^n$ なら $f(0)=1$、$f'(x)=n(1+x)^{n-1}$ より $f'(0)=n$。これが $(1+x)^n\\approx1+nx$ の根拠です。微分の公式は $n$ が負でも分数でも成り立つので、近似式もそのまま使えます。</p>
<ul><li>$\\dfrac1{1+x}\\approx1-x$、$\\sqrt{1+x}\\approx1+\\dfrac x2$、$\\dfrac1{\\sqrt{1+x}}\\approx1-\\dfrac x2$</li>
<li>$\\sin\\theta\\approx\\theta$、$\\cos\\theta\\approx1-\\dfrac{\\theta^2}2$、$e^x\\approx1+x$、$\\ln(1+x)\\approx x$</li></ul>
<sim0>
<h4>何を捨てているのか</h4>
<p>$n$ が自然数なら二項定理そのものです。</p>
<div class="eq">$\\displaystyle (1+x)^n=1+nx+\\frac{n(n-1)}{2}x^2+\\cdots$</div>
<p>$|x|\\ll1$ なら $x^2$ は $x$ よりはるかに小さい（$x=0.01$ なら $x^2=0.0001$）ので、2次以上を捨てます。たとえば $\\sqrt{1.02}\\approx1+\\dfrac{0.02}{2}=1.01$。真の値は $1.00995\\cdots$ で、ずれは捨てた2次の項 $\\dfrac{\\frac12(-\\frac12)}{2}(0.02)^2=-0.00005$ とぴったり合います。</p>
<div class="key">
近似式は「どの次数まで残すか」の約束です。<b>1次まで</b>残すなら2次以上をすべて捨てる。ただし、<b>1次の項が打ち消し合って消えたら、次の次数まで展開し直す</b>必要があります。振り子の高さ $l(1-\\cos\\theta)$ は、$\\cos\\theta\\approx1$ だと $0$ になってしまうので $\\cos\\theta\\approx1-\\dfrac{\\theta^2}2$ を使って $\\dfrac{l\\theta^2}{2}$ とします。</div>
<h4>物理での典型的な使い方</h4>
<p><b>高さ $h$ での重力加速度</b>（$h\\ll R$）：万有引力は $1/r^2$ に比例するので</p>
<div class="eq">$\\displaystyle g'=g\\left(\\frac{R}{R+h}\\right)^2=g\\left(1+\\frac hR\\right)^{-2}\\approx g\\left(1-\\frac{2h}{R}\\right)$</div>
<p><b>ヤングの実験の経路差</b>（$L\\gg x,d$）：小さい量 $\\dfrac{a^2}{L^2}$ をくくり出すのがコツです。</p>
<div class="eq">$\\displaystyle \\sqrt{L^2+a^2}=L\\sqrt{1+\\frac{a^2}{L^2}}\\approx L+\\frac{a^2}{2L}$</div>
<div class="eq">$\\displaystyle \\Delta=\\frac{(x+\\frac d2)^2-(x-\\frac d2)^2}{2L}=\\frac{xd}{L}$</div>
<p><b>単振り子</b>：弧に沿った変位 $s=l\\theta$ について $m\\ddot s=-mg\\sin\\theta$。$\\sin\\theta\\approx\\theta=\\dfrac sl$ とすると $\\ddot s=-\\dfrac gls$ で単振動になり、$T=2\\pi\\sqrt{\\dfrac lg}$。近似しないと周期は振幅によって少し長くなります。</p>
<sim1>
<div class="uni">
<b>テイラー展開と誤差の大きさ：</b>なめらかな関数は
<div class="eq">$\\displaystyle f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(0)}{k!}x^k+R_{n+1}$</div>
と展開でき、余り（剰余項）は $0$ と $x$ の間のある $\\xi$ を使って
<div class="eq">$\\displaystyle R_{n+1}=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}x^{n+1}$</div>
と書けます（ラグランジュの剰余）。1次近似の誤差は $x^2$ 程度、という感覚の根拠がこれです。$(1+x)^n$ の展開（一般の二項展開）は $|x|<1$ でしか収束しないので、「$x$ が小さい」という条件は本質的です。$\\sin x$ のように全実数で収束する関数でも、項を増やさない限り、$x$ が大きいと誤差は急に大きくなります（上の図）。</div>
<div class="uni">
<b>微小振動の一般論：</b>位置エネルギー $U(x)$ の極小点 $x_0$ のまわりでテイラー展開すると、$U'(x_0)=0$ なので
<div class="eq">$\\displaystyle U(x)\\approx U(x_0)+\\frac12U''(x_0)(x-x_0)^2$</div>
これはばね定数 $K=U''(x_0)$ のばねと同じなので、どんな谷でも小さく振れれば単振動で $\\omega=\\sqrt{\\dfrac{U''(x_0)}{m}}$。<br>
2本のばねで挟んだ物体を横に $y$ ずらすと、ばねの長さは $\\sqrt{L^2+y^2}\\approx L+\\dfrac{y^2}{2L}$ で<b>1次では変わりません</b>。それでも、ばねが初めから張っていれば（$l_0<L$）張力の横成分が復元力になり $K=\\dfrac{2k(L-l_0)}{L}$。$l_0=L$ だと $K=0$ で、次の次数の $F\\approx-\\dfrac{k}{L^2}y^3$ が残り、周期が振幅で変わる非線形振動になります。</div>
<sim2>
<h4>試験での使い方</h4>
<ul><li>小さい量を $(1+\\varepsilon)^n$ の形にくくり出してから $1+n\\varepsilon$</li>
<li>問題文の「〜の1次まで」「2次まで」に合わせて、それより高い次数をそろえて捨てる</li>
<li>1次の項が消えたら2次まで、2次も消えたら3次まで展開する</li>
<li>近似の結果は、元の式に小さな数値を入れて確かめられる</li></ul>`
});

/* ===================== c-field ===================== */
PDEEP.add('c-field', {
  t: '電場と電位は、なぜ微分と積分の関係にあるのか',
  sims: [{
    h: 270, cap: '点電荷の電場 $E=\\frac{kQ}{r^2}$（上）と電位 $V=\\frac{kQ}{r}$（下）。$r$ より外側の $E$ の面積（∞まで）が $V$ に、$V$ のグラフの傾きの符号を変えたものが $E$ になる。（$kQ=1$）',
    draw(g) {
      fix(g);
      const { W, H, c } = g, r = 2.05 + 1.45 * Math.sin(g.t * .6), E = s => 1 / (s * s), V = s => 1 / s;
      const ph = (H - 10) / 2, L = 30, w = W - L - 12;
      const A1 = g.axes({ x: L, y: 22, w, h: ph - 30, xmin: 0, xmax: 4.2, ymin: 0, ymax: 3, xl: 'r', yl: 'E' });
      const A2 = g.axes({ x: L, y: ph + 26, w, h: ph - 34, xmin: 0, xmax: 4.2, ymin: 0, ymax: 2, xl: 'r', yl: 'V' });
      fa(g, [[A1.X(r), A1.Y(0)], ...curve(A1, E, r, 4.2, 60), [A1.X(4.2), A1.Y(0)]], c.a2, .35);
      g.poly(curve(A1, E, .58, 4.2), c.fc, 2.5); g.poly(curve(A2, V, .5, 4.2), c.fc, 2.5);
      g.text('→ ∞', A1.X(4.2), A1.Y(0) - 6, { al: 'right', size: 11, col: c.a2 });
      clip(g, L, ph + 26, w, ph - 34, () => g.line(A2.X(r - .8), A2.Y(V(r) + .8 * E(r)), A2.X(r + .8), A2.Y(V(r) - .8 * E(r)), c.acc, 2));
      g.line(A1.X(r), A1.Y(0), A1.X(r), A2.Y(0), c.mut, 1, [3, 3]);
      g.circle(A1.X(r), A1.Y(E(r)), 4.5, c.fc); g.circle(A2.X(r), A2.Y(V(r)), 4.5, c.fc);
      g.text(`r = ${f2(r)}　外側の面積 = ${f2(V(r))} = V`, W - 10, 14, { al: 'right', size: 12, b: 1, col: c.a2 });
      g.text(`傾き = ${f2(-E(r))} = −E`, W - 10, ph + 20, { al: 'right', size: 12, b: 1, col: c.acc });
    }
  }, {
    h: 250, cap: '半径 $a$ の球に一様に分布した電荷 $Q$。点線の球面（半径 $r$）の内側の電荷だけが、その球面上の電場を決める。中では $E\\propto r$、外では $E\\propto1/r^2$。（$kQ/a^2=1$）',
    draw(g) {
      fix(g);
      const { W, H, c } = g, cx = 82, cy = H / 2, a = 26, r = 1.3 + 1.2 * Math.sin(g.t * .5) , qin = Math.min(1, r ** 3), E = r < 1 ? r : 1 / (r * r);
      if (!g.state.d) { const d = []; let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280; while (d.length < 70) { const x = rnd() * 2 - 1, y = rnd() * 2 - 1; if (x * x + y * y < 1) d.push([x, y]); } g.state.d = d; }
      g.circle(cx, cy, a, null, c.fc, 2);
      g.state.d.forEach(([x, y]) => g.circle(cx + x * a, cy + y * a, 1.8, Math.hypot(x, y) < r ? c.acc : c.mut));
      g.circle(cx, cy, r * a, null, c.a2, 1.5); g.ctx.save(); g.ctx.setLineDash([4, 3]); g.circle(cx, cy, r * a, null, c.a2, 1.5); g.ctx.restore();
      for (let k = 0; k < 8; k++) { const th = k * Math.PI / 4, x0 = cx + r * a * Math.cos(th), y0 = cy + r * a * Math.sin(th), l = 6 + 24 * E; g.arrow(x0, y0, x0 + l * Math.cos(th), y0 + l * Math.sin(th), c.ng, 2); }
      const A = g.axes({ x: 184, y: 36, w: W - 196, h: H - 64, xmin: 0, xmax: 3, ymin: 0, ymax: 1.15, xl: 'r/a', yl: 'E' });
      g.line(A.X(1), A.Y(0), A.X(1), A.Y(1.15), c.line, 1, [3, 3]); g.text('a', A.X(1), A.Y(0) + 13, { al: 'center', size: 11, col: c.mut });
      g.poly(curve(A, s => s < 1 ? s : 1 / (s * s), 0, 3, 120), c.fc, 2.5);
      g.circle(A.X(r), A.Y(E), 4.5, c.a2);
      g.text(`内側の電荷 ${qin.toFixed(2)} Q`, W - 10, 16, { al: 'right', size: 12, b: 1, col: c.acc });
      g.text(r < 1 ? 'E ∝ r（内部）' : 'E ∝ 1/r²（外部）', W - 10, 34, { al: 'right', size: 12, b: 1, col: c.a2 });
    }
  }],
  b: `
<h4>電位は「電荷1 C あたりの位置エネルギー」</h4>
<p>電場 $E$ は「$+1$ C が受ける力」、電位 $V$ は「$+1$ C の位置エネルギー」です。力学で保存力と位置エネルギーが $F=-\\dfrac{dU}{dx}$、$U=-\\displaystyle\\int F\\,dx$ の関係にあったので、両辺を電荷 $q$ で割れば</p>
<div class="key">
<div class="eq">$\\displaystyle E=-\\frac{dV}{dx},\\qquad V(x)=-\\int_{x_0}^{x}E\\,dx$</div>
電場は<b>電位の下り坂の向き</b>を向き、坂が急なほど強い。電場の向きに進むと電位は下がります。$V$-$x$ グラフでは「傾きの符号を変えたもの」が $E$ です。</div>
<p>一様な電場 $E_0$（$+x$ 向き）なら $V=-E_0x$。$500$ V/m の電場の向きに $0.20$ m 進めば $\\Delta V=-E\\Delta x=-100$ V。おなじみの $V=Ed$ は、この式の大きさだけを見たものです。グラフから読むときは単位に注意します。$4$ cm で $12$ V 下がるなら $E=\\dfrac{12}{0.04}=300$ V/m で、cm のまま割ると $3.0$ という誤答になります。</p>
<h4>点電荷の電位：力学の万有引力と同じ計算</h4>
<div class="eq">$\\displaystyle V(r)=-\\int_\\infty^r\\frac{kQ}{r^2}\\,dr=\\left[\\frac{kQ}{r}\\right]_\\infty^r=\\frac{kQ}{r}$</div>
<p>言いかえると $V(r)=\\displaystyle\\int_r^\\infty E\\,dr$。「その点から無限遠まで $+1$ C を運ぶとき、電場がする仕事」です。</p>
<sim0>
<h4>電気力線の本数とガウスの法則</h4>
<p>電場の強さ $E$ の所では、電場に垂直な面 $1$ m² あたり $E$ 本の電気力線を引くと約束します。点電荷 $Q$ を中心とする半径 $r$ の球面を貫く本数は</p>
<div class="eq">$\\displaystyle \\frac{kQ}{r^2}\\times4\\pi r^2=4\\pi kQ$</div>
<p>で、<b>$r$ によりません</b>。$E\\propto1/r^2$ と表面積 $\\propto r^2$ が打ち消すからです。力線は電荷から出て途中で消えないので、どんな形の閉曲面でも、中の電荷 $Q$ から出る総本数は $4\\pi kQ=Q/\\varepsilon_0$ です。これがガウスの法則です。</p>
<div class="key">
ガウスの法則で電場を出す手順：<b>対称性</b>から電場の向きと「同じ強さの面」を見抜き、その面で閉曲面を作り、$E\\times(\\text{面積})=4\\pi k\\times(\\text{内側の電荷})$。対称性がないと使えません。</div>
<ul><li><b>一様に帯電した球の内部</b>（$r<a$）：内側の電荷は $Q\\dfrac{r^3}{a^3}$ なので $E\\cdot4\\pi r^2=4\\pi kQ\\dfrac{r^3}{a^3}$、$E=\\dfrac{kQr}{a^3}$（中心からの距離に比例）。導体なら電荷は表面に集まるので内部は $E=0$ で、ここが違いです。</li></ul>
<sim1>
<ul><li><b>広い平面</b>（面密度 $\\sigma$）：面積 $S$ から $4\\pi k\\sigma S$ 本が両側に半分ずつ出るので $E=2\\pi k\\sigma=\\dfrac{\\sigma}{2\\varepsilon_0}$。力線が広がらない（平行）ので<b>距離によらない</b>。</li>
<li><b>平行板コンデンサー</b>：極板間では2枚の電場が同じ向きに重なって $E=4\\pi k\\dfrac QS=\\dfrac{Q}{\\varepsilon_0S}$、外側では打ち消して $0$。$V=Ed$ から $C=\\dfrac QV=\\varepsilon_0\\dfrac Sd$。</li></ul>
<div class="uni">
<b>ガウスの法則の積分形：</b>閉曲面 $S$ の各点で外向きの単位法線ベクトルを $\\vec n$ とすると
<div class="eq">$\\displaystyle \\oint_S\\vec E\\cdot\\vec n\\,dA=\\frac{Q_{\\text{内}}}{\\varepsilon_0}$</div>
左辺（電場の流束）が「力線の本数」の正確な定義です。$k=\\dfrac1{4\\pi\\varepsilon_0}$ なので $4\\pi kQ=Q/\\varepsilon_0$。電荷が体積に分布しているなら、微小な箱に当てはめて $\\nabla\\cdot\\vec E=\\dfrac{\\rho}{\\varepsilon_0}$（微分形）とも書けます。</div>
<div class="uni">
<b>電位は線積分、電場は勾配：</b>静電場がする仕事は経路によらないので（クーロン力は中心力で、点電荷の重ね合わせだから）、電位を
$V(\\mathrm P)=-\\displaystyle\\int_{\\infty}^{\\mathrm P}\\vec E\\cdot d\\vec r$
と定義できます。逆に $\\vec E=-\\nabla V$。等電位面に沿って動くと $dV=0$ なので $\\vec E\\cdot d\\vec r=0$、つまり<b>電気力線は等電位面と直交</b>します。</div>
<h4>試験での使い方</h4>
<ul><li>$V$ のグラフ → 傾きの符号を変えて $E$。単位は m に直す</li>
<li>$E$ が分かっている → $V=-\\displaystyle\\int E\\,dx$。基準点（無限遠・接地点）を確認</li>
<li>球・円筒・平面の対称性 → ガウスの法則。内側の電荷だけを数える</li>
<li>電場の向きに進む → 電位は下がる（正電荷の位置エネルギーも下がる）</li></ul>`
});

/* ===================== c-trans ===================== */
PDEEP.add('c-trans', {
  t: 'RC・RL 回路の電流は、なぜ指数関数で変化し、時定数は $RC$・$L/R$ なのか',
  sims: [{
    h: 260, cap: 'RC 回路の充電。電荷 $q/CV$（青）は増え、電流 $i/(V/R)$（橙）は減る。右の棒は電池の仕事・コンデンサーのエネルギー・ジュール熱（単位 $CV^2$）。$R$ を変えても、最後の熱は必ず $\\frac12CV^2$。',
    params: [{ k: 'R', l: '抵抗 $R$', min: 1, max: 5, step: 1, v: 2, u: 'kΩ' }, { k: 'C', l: '容量 $C$', min: 100, max: 500, step: 100, v: 500, u: 'μF' }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, tau = p.R * p.C * 1e-3, tm = 7, t = Math.min(tm, g.t % (tm + 1.5));
      const q = s => 1 - Math.exp(-s / tau), i = s => Math.exp(-s / tau);
      const A = g.axes({ x: 30, y: 30, w: W - 140, h: H - 54, xmax: tm, ymin: 0, ymax: 1.1, xl: 't [s]' });
      g.line(A.X(0), A.Y(1), A.X(tm), A.Y(1), c.line, 1, [4, 3]);
      clip(g, 30, 30, W - 140, H - 54, () => g.line(A.X(0), A.Y(0), A.X(tau * 1.1), A.Y(1.1), c.fc, 1, [3, 3]));
      g.line(A.X(tau), A.Y(0), A.X(tau), A.Y(1), c.mut, 1, [2, 3]);
      g.text('τ', A.X(tau), A.Y(0) + 13, { al: 'center', size: 12, b: 1, col: c.mut });
      g.poly(curve(A, i, 0, t, 150), c.acc, 2.2); g.poly(curve(A, q, 0, t, 150), c.fc, 2.5);
      g.text('q', A.X(Math.min(t, tm)) - 8, A.Y(q(t)) - 6, { al: 'right', size: 12, b: 1, col: c.fc });
      g.text(`τ = RC = ${tau.toFixed(2)} s`, 34, 16, { size: 12, b: 1 });
      const Q = q(t), bars = [['電池', Q, c.a2], ['C', Q * Q / 2, c.fc], ['熱', Q - Q * Q / 2, c.ng]], bx = W - 100, base = H - 24, bh = H - 70;
      g.text('単位 CV²', W - 8, 16, { al: 'right', size: 11, col: c.mut });
      g.line(bx - 4, base - bh, W - 6, base - bh, c.line, 1, [3, 3]); g.line(bx - 4, base - bh / 2, W - 6, base - bh / 2, c.line, 1, [3, 3]);
      bars.forEach(([lb, v, col], k) => { const x = bx + k * 32; g.rect(x, base - v * bh, 22, v * bh, col); g.text(lb, x + 11, base + 15, { al: 'center', size: 11 }); g.text(v.toFixed(2), x + 11, base - v * bh - 4, { al: 'center', size: 11 }); });
      g.line(bx - 4, base, W - 6, base, c.mut, 1);
    }
  }, {
    h: 220, cap: 'RL 回路のスイッチを入れた後。電流 $i/(V/R)$（青）は $0$ から増え、コイルの電圧 $L\\frac{di}{dt}$（橙、単位 $V$）は $V$ から減る。時定数は $L/R$。',
    params: [{ k: 'L', l: '$L$', min: .5, max: 4, step: .5, v: 2, u: 'H' }, { k: 'R', l: '$R$', min: 1, max: 5, step: 1, v: 2, u: 'Ω' }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, tau = p.L / p.R, tm = 8, t = Math.min(tm, g.t % (tm + 1.5));
      const A = g.axes({ x: 30, y: 28, w: W - 44, h: H - 50, xmax: tm, ymin: 0, ymax: 1.1, xl: 't [s]' });
      g.line(A.X(0), A.Y(1), A.X(tm), A.Y(1), c.line, 1, [4, 3]);
      g.line(A.X(tau), A.Y(0), A.X(tau), A.Y(1), c.mut, 1, [2, 3]); g.text('τ', A.X(tau), A.Y(0) + 13, { al: 'center', size: 12, b: 1, col: c.mut });
      g.poly(curve(A, s => Math.exp(-s / tau), 0, t, 150), c.acc, 2.2);
      g.poly(curve(A, s => 1 - Math.exp(-s / tau), 0, t, 150), c.fc, 2.5);
      g.text(`τ = L/R = ${tau.toFixed(2)} s`, 34, 16, { size: 12, b: 1 });
      g.text('電流 i', W - 12, A.Y(1) + 16, { al: 'right', size: 12, b: 1, col: c.fc });
      g.text('コイルの電圧', W - 12, A.Y(.12) - 4, { al: 'right', size: 12, b: 1, col: c.acc });
    }
  }, {
    h: 200, cap: 'LC 回路の電気振動。電荷 $q$（青）と電流 $i$（橙）は $\\frac14$ 周期ずれ、エネルギーはコンデンサー（電場）とコイル（磁場）の間を行き来する。合計は一定。',
    params: [{ k: 'L', l: '$L$', min: .2, max: 1, step: .1, v: .5 }, { k: 'C', l: '$C$', min: .2, max: 1, step: .1, v: .5 }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, w = 1 / Math.sqrt(p.L * p.C), t = g.t, span = 8;
      const A = g.axes({ x: 22, y: 26, w: W - 120, h: H - 40, xmin: 0, xmax: span, ymin: -1.1, ymax: 1.1, xl: 't' });
      const t0 = Math.max(0, t - span);
      g.poly(curve(A, s => Math.cos(w * (s + t0)), 0, Math.min(t, span), 150), c.fc, 2.5);
      g.poly(curve(A, s => -Math.sin(w * (s + t0)), 0, Math.min(t, span), 150), c.acc, 2);
      g.text(`T = 2π√(LC) = ${(2 * Math.PI / w).toFixed(2)}`, 26, 16, { size: 12, b: 1 });
      const uc = Math.cos(w * t) ** 2, ul = 1 - uc, bx = W - 84, base = H - 24, bh = H - 60;
      [['C', uc, c.fc], ['L', ul, c.acc]].forEach(([lb, v, col], k) => { const x = bx + k * 36; g.rect(x, base - v * bh, 24, v * bh, col); g.text(lb, x + 12, base + 15, { al: 'center', size: 12, b: 1 }); });
      g.line(bx - 4, base, W - 8, base, c.mut, 1); g.line(bx - 4, base - bh, W - 8, base - bh, c.line, 1, [3, 3]);
    }
  }],
  b: `
<h4>キルヒホッフの法則が微分方程式になる</h4>
<p>起電力 $V$ の電池・抵抗 $R$・コンデンサー $C$ の直列回路で、電荷 $q$、電流 $i=\\dfrac{dq}{dt}$ とすると、1周の電圧の収支（第2法則）は</p>
<div class="eq">$\\displaystyle V=Ri+\\frac qC=R\\frac{dq}{dt}+\\frac qC$</div>
<p>変形すると、行き先 $CV$ とのずれが自分に比例して減る形です。</p>
<div class="eq">$\\displaystyle \\frac{d}{dt}\\left(q-CV\\right)=-\\frac{1}{RC}\\left(q-CV\\right)$</div>
<p>これは抵抗のある落下 $\\dfrac{d}{dt}(v-v_f)=-\\dfrac km(v-v_f)$ と同じ形なので、解も同じく指数関数です。</p>
<div class="eq">$\\displaystyle q=CV\\left(1-e^{-t/RC}\\right),\\quad i=\\frac{dq}{dt}=\\frac VRe^{-t/RC}$</div>
<div class="key">
<b>なぜ指数関数か：</b>電流は「残りの電圧 $V-\\dfrac qC$」に比例し、充電が進むほど残りが減って電流も減ります。「減る速さが残りに比例する」と、一定時間ごとに一定の<b>割合</b>で減る、つまり指数関数になります。<br>
<b>なぜ時定数は $RC$ か：</b>$R$[V/A]×$C$[C/V]＝[C/A]＝[s]。$R$ が大きいと電流が流れにくく、$C$ が大きいとためる電荷が多いので、どちらも時間を長くします。$2.0$ kΩ×$50$ μF なら $2.0\\times10^3\\times50\\times10^{-6}=0.10$ s。</div>
<sim0>
<h4>直後と十分後：微分方程式を解かずに分かる</h4>
<ul><li><b>直後</b>：電荷は電流を時間で積分したものなので、一瞬では変われない。$q=0$ なので $C$ の電圧 $\\dfrac qC=0$、つまり<b>コンデンサーは導線と同じ</b>。電池の電圧はすべて抵抗にかかり $i=\\dfrac VR$</li>
<li><b>十分後</b>：電流 $0$、<b>コンデンサーは断線と同じ</b>。$C$ の電圧が $V$、$q=CV$</li></ul>
<p>放電では $q=Q_0e^{-t/RC}$。$i$-$t$ グラフの面積 $\\displaystyle\\int i\\,dt$ は流れた電荷で、十分時間がたつと $Q_0$ になります。</p>
<h4>エネルギーの収支：熱は $R$ によらない</h4>
<p>電池は電荷 $CV$ を電位差 $V$ だけ持ち上げるので、仕事は $V\\cdot CV=CV^2$。コンデンサーにたまるのは $\\frac12CV^2$ なので、残り半分が熱です。積分でも確かめられます。</p>
<div class="eq">$\\displaystyle \\int_0^\\infty Ri^2dt=\\frac{V^2}{R}\\int_0^\\infty e^{-2t/RC}dt$</div>
<div class="eq">$\\displaystyle =\\frac{V^2}{R}\\cdot\\frac{RC}{2}=\\frac12CV^2$</div>
<p>$R$ が消えました。$R$ を大きくすると電流は小さくなりますが、流れる時間（$\\tau=RC$）が長くなって打ち消し合います。$R$ が変えるのは「どれだけ時間がかかるか」だけです。</p>
<h4>RL 回路：コイルは電流の急変を嫌う</h4>
<div class="eq">$\\displaystyle V=L\\frac{di}{dt}+Ri\\ \\Longrightarrow\\ i=\\frac VR\\left(1-e^{-Rt/L}\\right)$</div>
<p>コイルの電圧 $L\\dfrac{di}{dt}$ は有限なので、電流は一瞬では変われません。だから<b>直後は $i=0$</b>（電池の電圧はすべてコイルにかかる、断線と同じ）、<b>十分後は $\\dfrac{di}{dt}=0$</b> でコイルは導線と同じになり $i=\\dfrac VR$。時定数は $L$[V·s/A]÷$R$[V/A]＝[s] より $\\dfrac LR$。コンデンサーと役割が入れかわっていることに注意します。</p>
<sim1>
<div class="uni">
<b>1階線形微分方程式と「状態量の連続性」：</b>$\\dfrac{dy}{dt}=-\\dfrac y\\tau+b$ の解は $y=b\\tau+(y_0-b\\tau)e^{-t/\\tau}$ でした（運動方程式の単元）。RC では $y=q$、$b\\tau=CV$。RL では $y=i$、$b\\tau=\\dfrac VR$。<br>
初期値 $y_0$ を決めるのは「<b>エネルギーをもつ量は瞬間的には変われない</b>」という原理です。コンデンサーのエネルギー $\\dfrac{q^2}{2C}$、コイルのエネルギー $\\dfrac12Li^2$ が一瞬で変わるには無限大の電力が必要なので、$q$ と $i$ はスイッチの前後で連続です。コイルのエネルギーは $\\displaystyle\\int Li\\frac{di}{dt}dt=\\int_0^IL\\,i\\,di=\\frac12LI^2$ から出ます。</div>
<h4>LC 回路：ばね振り子と同じ方程式</h4>
<p>抵抗がないと $L\\dfrac{di}{dt}=-\\dfrac qC$、つまり $L\\ddot q=-\\dfrac1Cq$。ばね振り子 $m\\ddot x=-kx$ と比べて $m\\to L$、$k\\to\\dfrac1C$ とおきかえれば</p>
<div class="eq">$\\displaystyle \\omega=\\frac{1}{\\sqrt{LC}},\\qquad T=2\\pi\\sqrt{LC}$</div>
<sim2>
<div class="uni">
<b>RLC 回路と減衰振動：</b>抵抗を入れると $L\\ddot q+R\\dot q+\\dfrac qC=0$。$\\ddot q+2\\gamma\\dot q+\\omega_0^2q=0$ と比べて $\\gamma=\\dfrac{R}{2L}$、$\\omega_0=\\dfrac1{\\sqrt{LC}}$。特性方程式の判別により、$R<2\\sqrt{L/C}$ なら減衰振動、$R=2\\sqrt{L/C}$ で臨界減衰、それより大きいと振動せずに放電します。力学の減衰振動と電気回路は<b>同じ数学</b>です。</div>
<h4>試験での使い方</h4>
<ul><li>直後：$C$ は導線、$L$ は断線。十分後：$C$ は断線、$L$ は導線</li>
<li>時定数は $RC$、$\\dfrac LR$。単位の掛け算で確認できる</li>
<li>$i=\\dfrac{dq}{dt}$、$\\displaystyle\\int i\\,dt$ は電荷、$\\displaystyle\\int Ri^2dt$ は熱</li>
<li>熱の総量はエネルギー収支（電池の仕事 − たまったエネルギー）で出すのが速い</li></ul>`
});

/* ===================== c-gas ===================== */
PDEEP.add('c-gas', {
  t: '気体の仕事はなぜ $\\int P\\,dV$ で、断熱変化はなぜ等温変化より急なのか',
  sims: [{
    h: 250, cap: '同じ状態（$P_1V_1$）から、等温（青）と断熱（橙）で膨張させたときの仕事 ＝ グラフの下の面積。断熱曲線のほうが急に下がるので、仕事は小さい。（単位 $P_1V_1$）',
    params: [{ k: 'V2', l: '膨張後 $V_2/V_1$', min: 1.5, max: 4, step: .5, v: 3 }, { k: 'ga', l: '比熱比 $\\gamma$', min: 1.1, max: 1.7, step: .01, v: 1.67 }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, ga = p.ga, Vc = 1 + (p.V2 - 1) * Math.min(1, (g.t * .35) % 1.3);
      const Pi = V => 1 / V, Pa = V => Math.pow(V, -ga);
      const A = g.axes({ x: 30, y: 40, w: W - 44, h: H - 62, xmin: 0, xmax: 4.4, ymin: 0, ymax: 1.25, xl: 'V', yl: 'P' });
      fa(g, [[A.X(1), A.Y(0)], ...curve(A, Pi, 1, Vc, 60), [A.X(Vc), A.Y(0)]], c.a2, .25);
      fa(g, [[A.X(1), A.Y(0)], ...curve(A, Pa, 1, Vc, 60), [A.X(Vc), A.Y(0)]], c.acc, .35);
      g.poly(curve(A, Pi, .82, 4.4), c.a2, 2.2); g.poly(curve(A, Pa, .88, 4.4), c.acc, 2.2);
      g.line(A.X(p.V2), A.Y(0), A.X(p.V2), A.Y(1.1), c.line, 1, [3, 3]);
      g.circle(A.X(1), A.Y(1), 4.5, c.ink); g.circle(A.X(Vc), A.Y(Pi(Vc)), 4.5, c.a2); g.circle(A.X(Vc), A.Y(Pa(Vc)), 4.5, c.acc);
      const Wi = Math.log(Vc), Wa = (1 - Math.pow(Vc, 1 - ga)) / (ga - 1);
      g.text(`等温 W = ln(V/V₁) = ${Wi.toFixed(3)}`, 10, 15, { size: 12, b: 1, col: c.a2 });
      g.text(`断熱 W = (P₁V₁−PV)/(γ−1) = ${Wa.toFixed(3)}`, 10, 32, { size: 12, b: 1, col: c.acc });
    }
  }, {
    h: 230, cap: '1サイクルの仕事。膨張でした仕事（青）から圧縮でされた仕事（赤）を引くと、囲まれた面積が残る。時計回りなら正（熱機関）、反時計回りなら負。',
    params: [{ k: 'd', l: '向き（1:時計回り）', min: -1, max: 1, step: 2, v: 1 }],
    draw(g) {
      fix(g);
      const { W, H, p, c } = g, Pt = { A: [1, 3], B: [3, 3], C: [3, 1], D: [1, 1] };
      const path = p.d > 0 ? ['A', 'B', 'C', 'D'] : ['A', 'D', 'C', 'B'], leg = 2.2, T = 4 * leg, t = Math.min(T, g.t % (T + 2));
      const A = g.axes({ x: 34, y: 34, w: W - 54, h: H - 58, xmin: 0, xmax: 4, ymin: 0, ymax: 3.6, xl: 'V [L]', yl: 'P [×10⁵ Pa]' });
      g.poly([...path, path[0]].map(k => [A.X(Pt[k][0]), A.Y(Pt[k][1])]), c.mut, 1.5);
      let Wsum = 0, cur = Pt.A;
      for (let k = 0; k < 4; k++) {
        const s = Math.max(0, Math.min(1, (t - k * leg) / leg)); if (s <= 0) break;
        const a = Pt[path[k]], b = Pt[path[(k + 1) % 4]], V = a[0] + (b[0] - a[0]) * s, P = a[1] + (b[1] - a[1]) * s;
        if (a[1] === b[1] && a[0] !== b[0]) { Wsum += a[1] * (V - a[0]); fa(g, [[A.X(a[0]), A.Y(0)], [A.X(a[0]), A.Y(a[1])], [A.X(V), A.Y(a[1])], [A.X(V), A.Y(0)]], V > a[0] ? c.a2 : c.ng, .3); }
        cur = [V, P];
      }
      path.forEach(k => g.text(k, A.X(Pt[k][0]) + (Pt[k][0] > 2 ? 6 : -14), A.Y(Pt[k][1]) - 5, { size: 12, b: 1, col: c.mut }));
      g.circle(A.X(cur[0]), A.Y(cur[1]), 6, c.fc);
      g.text(`仕事の累計 ${Wsum.toFixed(1)} ×10² J`, W - 10, 18, { al: 'right', size: 12, b: 1, col: Wsum >= 0 ? c.a2 : c.ng });
      if (t >= T) g.text(p.d > 0 ? '1周で +4×10² J（囲む面積）' : '1周で −4×10² J', W - 10, 36, { al: 'right', size: 12, b: 1 });
    }
  }],
  b: `
<h4>ピストンを少し押す仕事から出発</h4>
<p>断面積 $S$ のピストンを、圧力 $P$ の気体が押す力は $PS$。ピストンが $\\Delta x$ だけ外へ動くと、気体がする仕事は</p>
<div class="eq">$\\displaystyle \\Delta W=PS\\,\\Delta x=P\\,\\Delta V$</div>
<p>圧力が変わる過程では、圧力がほぼ一定とみなせるほど小さな $\\Delta V$ に刻んで足し合わせます。</p>
<div class="key">
<div class="eq">$\\displaystyle W=\\int_{V_1}^{V_2}P\\,dV$</div>
気体が外部にする仕事は <b>$P$-$V$ グラフの下の面積</b>。$P(V_2-V_1)$ と書けるのは<b>定圧のときだけ</b>です。直線的な変化なら台形の面積、等温や断熱なら $P$ を $V$ の式で表して積分します。</div>
<p>単位は Pa×m³＝J。$1$ L＝$10^{-3}$ m³ なので、$1.0\\times10^5$ Pa で $2.0$ L から $5.0$ L なら $1.0\\times10^5\\times3.0\\times10^{-3}=300$ J。$(2.0+1.0)\\times10^5$ Pa の台形なら平均の圧力 $1.5\\times10^5$ Pa を使います。</p>
<p>このように $P$ を使えるのは、変化がゆっくりで、気体の中の圧力が場所によらず一つに決まっているとき（準静的過程）です。</p>
<h4>等温変化：$\\ln$ が出る理由</h4>
<div class="eq">$\\displaystyle W=\\int_{V_1}^{V_2}\\frac{nRT}{V}dV=nRT\\ln\\frac{V_2}{V_1}$</div>
<p>$\\dfrac1V$ を積分すると $\\ln V$ です。体積を2倍にすると $nRT\\ln2\\approx0.69\\,nRT$。微小な膨張 $V\\to V(1+\\varepsilon)$ なら $\\ln(1+\\varepsilon)\\approx\\varepsilon$ より $W\\approx nRT\\varepsilon=P\\cdot V\\varepsilon$ で、「微小変化なら圧力一定とみなせる」と一致します。</p>
<h4>断熱変化：同じ膨張でも仕事は小さい</h4>
<p>$PV^\\gamma=P_1V_1^\\gamma$ から $P=P_1V_1^\\gamma V^{-\\gamma}$ を積分すると</p>
<div class="eq">$\\displaystyle W=P_1V_1^\\gamma\\left[\\frac{V^{1-\\gamma}}{1-\\gamma}\\right]_{V_1}^{V_2}=\\frac{P_1V_1-P_2V_2}{\\gamma-1}$</div>
<p>（$P_1V_1^\\gamma V_2^{1-\\gamma}=P_2V_2^\\gamma V_2^{1-\\gamma}=P_2V_2$ を使った。）断熱では熱が入らないので第一法則より $W=-\\Delta U=-nC_V\\Delta T$。$nR\\Delta T=P_2V_2-P_1V_1$ と比べると $C_V=\\dfrac{R}{\\gamma-1}$ も出ます。</p>
<sim0>
<h4>断熱曲線の傾きは等温の $\\gamma$ 倍</h4>
<p>$PV^\\gamma=$ 一定 の対数をとって微分すると</p>
<div class="eq">$\\displaystyle \\ln P+\\gamma\\ln V=\\text{一定}\\ \\Longrightarrow\\ \\frac{dP}{P}=-\\gamma\\frac{dV}{V}$</div>
<p>等温なら $\\dfrac{dP}{P}=-\\dfrac{dV}{V}$ なので、同じ体積変化で圧力の変化が $\\gamma$ 倍（$\\gamma>1$）になります。理由は、断熱圧縮では外からされた仕事がすべて内部エネルギーになって<b>温度も上がり</b>、体積が減る効果に温度が上がる効果が加わるからです。</p>
<p>この形はピストンの微小振動で使います。体積 $V=Sl$ の気体のピストンを $x$ 押し込むと $dV=-Sx$、$dP=\\gamma P\\dfrac{Sx}{V}$ で、復元力は $SdP=\\dfrac{\\gamma PS^2}{V}x$。ばね定数 $K=\\dfrac{\\gamma PS^2}{V}$ の単振動です。</p>
<h4>1サイクルの仕事は囲まれた面積</h4>
<sim1>
<p>膨張（右向き）では正の仕事、圧縮（左向き）では負の仕事なので、1周の合計は上側の線の下の面積から下側の線の下の面積を引いた<b>囲まれた面積</b>。時計回りなら正で、熱機関として外部に仕事をします。</p>
<div class="uni">
<b>断熱の式 $PV^\\gamma=$ 一定 の導出：</b>熱の出入りがないので、第一法則は $nC_VdT=-P\\,dV$。一方 $PV=nRT$ を微分して $P\\,dV+V\\,dP=nR\\,dT$。$dT$ を消すと
<div class="eq">$\\displaystyle C_V(P\\,dV+V\\,dP)=-RP\\,dV$</div>
<div class="eq">$\\displaystyle C_VV\\,dP+(C_V+R)P\\,dV=0$</div>
$C_P=C_V+R$、$\\gamma=\\dfrac{C_P}{C_V}$ とおき $C_VPV$ で割ると $\\dfrac{dP}{P}+\\gamma\\dfrac{dV}{V}=0$。積分して $PV^\\gamma=$ 一定 です。単原子分子なら $U=\\frac32nRT$ より $C_V=\\dfrac1n\\dfrac{dU}{dT}=\\frac32R$、定圧では外部への仕事 $P\\,dV=nR\\,dT$ の分 $R$ が加わって $C_P=\\frac52R$（マイヤーの関係）、$\\gamma=\\frac53$。</div>
<div class="uni">
<b>仕事は「経路で決まる量」：</b>内部エネルギー $U$ は状態（$T$）だけで決まる<b>状態量</b>で、1周すると $\\oint dU=0$。ところが仕事 $\\int P\\,dV$ は同じ始点・終点でも経路によって変わり、1周しても $0$ になりません（上の図）。熱 $Q=\\Delta U+W$ も同じく経路で決まる量です。だから「熱を仕事に変えるサイクル」が作れるのです。</div>
<h4>試験での使い方</h4>
<ul><li>仕事 → $P$-$V$ グラフの面積。定圧以外で $P\\Delta V$ を使わない。L は $10^{-3}$ m³</li>
<li>等温 → $nRT\\ln\\dfrac{V_2}{V_1}$。断熱 → $W=-\\Delta U$ を使うと積分不要</li>
<li>サイクル → 囲まれた面積、向きで符号</li>
<li>微小変化 → $\\dfrac{dP}{P}=-\\gamma\\dfrac{dV}{V}$（断熱）、$-\\dfrac{dV}{V}$（等温）</li></ul>`
});
})();
