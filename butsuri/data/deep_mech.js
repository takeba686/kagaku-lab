/* 力学：くわしい解説 */
PDEEP.add('m-kin', {
  t: '等加速度運動の3つの式と放物運動は、なぜその形になるのか',
  sims: [{
    h: 240, cap: '水平方向は等速、鉛直方向は加速度 $g$ の運動。点線は等しい時間ごとの位置。角度を変えると、45° で最も遠くまで届くことが確かめられる。',
    params: [{ k: 'v0', l: '初速 $v_0$', min: 5, max: 25, step: 1, v: 18, u: 'm/s' }, { k: 'th', l: '角度 $\\theta$', min: 5, max: 85, step: 5, v: 45, u: '°' }],
    draw(g) {
      const { ctx, W, H, p, c } = g, gg = 9.8, th = p.th * Math.PI / 180, vx = p.v0 * Math.cos(th), vy = p.v0 * Math.sin(th);
      const T = 2 * vy / gg, R = vx * T, sc = (W - 40) / (25 * 25 / gg), ox = 20, oy = H - 24;
      g.line(ox, oy, W - 10, oy, c.mut, 1);
      g.text(`飛距離 ${R.toFixed(1)} m　滞空 ${T.toFixed(2)} s`, W - 10, 18, { al: 'right', size: 12 });
      const pts = []; for (let i = 0; i <= 60; i++) { const t = T * i / 60; pts.push([ox + vx * t * sc, oy - (vy * t - gg * t * t / 2) * sc]); }
      g.poly(pts, c.line, 1.5, null, [4, 4]);
      const t = Math.min(T, (g.t * 1.2) % (T + 1));
      for (let k = 0; k <= t; k += T / 8) { const x = ox + vx * k * sc, y = oy - (vy * k - gg * k * k / 2) * sc; g.circle(x, y, 2.5, c.mut); g.line(x, oy, x, oy + 5, c.mut, 1); }
      const x = ox + vx * t * sc, y = oy - (vy * t - gg * t * t / 2) * sc, v2 = vy - gg * t;
      g.arrow(x, y, x + vx * 3, y, c.a2); g.arrow(x, y, x, y - v2 * 3, c.acc); g.circle(x, y, 7, c.fc);
      g.text('水平の速さは一定', 10, 18, { size: 12, col: c.a2 }); g.text('鉛直の速さは一定の割合で変化', 10, 34, { size: 12, col: c.acc });
    }
  }, {
    h: 220, cap: '$v$-$t$ グラフの傾きが加速度、面積が変位。台形の面積を計算すると $x=v_0t+\\frac12at^2$ になる。',
    params: [{ k: 'v0', l: '初速度 $v_0$', min: 0, max: 10, step: 1, v: 2, u: 'm/s' }, { k: 'a', l: '加速度 $a$', min: -2, max: 3, step: .5, v: 1.5, u: 'm/s²' }],
    draw(g) {
      const { W, H, p, c } = g, tm = 6, t = Math.min(tm, g.t % (tm + 1.5));
      const A = g.axes({ x: 34, y: 14, w: W - 50, h: H - 40, xmax: tm, ymin: -10, ymax: 30, xl: 't [s]', yl: 'v [m/s]' });
      const pts = [[A.X(0), A.Y(0)]]; for (let i = 0; i <= 40; i++) { const s = t * i / 40; pts.push([A.X(s), A.Y(p.v0 + p.a * s)]); } pts.push([A.X(t), A.Y(0)]);
      g.poly(pts, null, 0, c.fc + '40');
      g.line(A.X(0), A.Y(p.v0), A.X(tm), A.Y(p.v0 + p.a * tm), c.fc, 2.5);
      const x = p.v0 * t + p.a * t * t / 2;
      g.text(`t = ${t.toFixed(1)} s　面積（変位）x = ${x.toFixed(1)} m`, W - 12, 28, { al: 'right', size: 12, b: 1 });
    }
  }],
  b: `
<h4>出発点は「加速度の定義」だけ</h4>
<p>加速度は速度の変化の割合、速度は位置の変化の割合です。微分で書くと</p>
<div class="eq">$\\displaystyle a=\\frac{dv}{dt},\\qquad v=\\frac{dx}{dt}$</div>
<p>$a$ が一定なら、両辺を時間で積分するだけで3つの式がすべて出ます。</p>
<div class="key">
$\\displaystyle v=\\int a\\,dt=v_0+at$<br>
$\\displaystyle x=\\int v\\,dt=v_0t+\\frac12at^2$<br>
2つから $t$ を消すと $v^2-v_0^2=2ax$。<br>
3つ目は「時間を聞かれていない問題」で使う式で、実は<b>仕事とエネルギーの関係</b> $\\frac12mv^2-\\frac12mv_0^2=max$ を $m$ で割ったものです。</div>
<h4>グラフで見る</h4>
<p>積分は「グラフの面積」です。$v$-$t$ グラフの面積が変位、傾きが加速度になります。</p>
<sim1>
<h4>放物運動は「2つの直線運動」の重ね合わせ</h4>
<p>重力は鉛直下向きだけにはたらくので、運動方程式を成分に分けると</p>
<div class="eq">$m\\ddot x=0,\\qquad m\\ddot y=-mg$</div>
<p>水平方向は力がないので等速、鉛直方向は加速度 $-g$ の等加速度運動です。2つの方向は互いに影響しません。これがベクトルの方程式 $m\\vec a=\\vec F$ を成分に分けてよい理由です。</p>
<sim0>
<p>$y=0$ に戻る時間は $T=\\dfrac{2v_0\\sin\\theta}{g}$、飛距離は</p>
<div class="eq">$\\displaystyle R=v_0\\cos\\theta\\cdot T=\\frac{v_0^2\\sin2\\theta}{g}$</div>
<p>$\\sin2\\theta$ が最大になる $\\theta=45^\\circ$ で最も遠くまで届きます。また $\\theta$ と $90^\\circ-\\theta$ で同じ飛距離になります。</p>
<h4>軌道が放物線になる理由</h4>
<p>$x=v_0\\cos\\theta\\,t$ から $t$ を消すと</p>
<div class="eq">$\\displaystyle y=x\\tan\\theta-\\frac{g}{2v_0^2\\cos^2\\theta}x^2$</div>
<p>$x$ の2次関数なので放物線です。</p>
<div class="uni">
<b>空気抵抗があると？</b> 速さに比例する抵抗 $-k\\vec v$ を入れると $m\\dot v_y=-mg-kv_y$。これは1階線形微分方程式で、
$\\displaystyle v_y=-\\frac{mg}{k}+\\Big(v_{0y}+\\frac{mg}{k}\\Big)e^{-kt/m}$。
時間がたつと $v_y\\to-\\dfrac{mg}{k}$（終端速度）に近づき、軌道は左右非対称になります。$k\\to0$ の極限でテイラー展開 $e^{-kt/m}\\approx1-\\dfrac{kt}{m}$ を使うと、もとの $v_y=v_{0y}-gt$ に戻ることも確かめられます。
<br><b>2次元の一般化：</b> 位置ベクトル $\\vec r(t)$ について $\\ddot{\\vec r}=\\vec g$ を2回積分すると $\\vec r=\\vec r_0+\\vec v_0t+\\frac12\\vec g t^2$。成分ごとの式は、このベクトルの式を書き分けたものにすぎません。</div>
<h4>試験での使い方</h4>
<ul><li>時間が分かっている・聞かれている → $v=v_0+at$、$x=v_0t+\\frac12at^2$</li>
<li>時間が出てこない → $v^2-v_0^2=2ax$</li>
<li>放物運動 → 必ず水平・鉛直に分ける。最高点では鉛直の速度が $0$</li></ul>`
});

/* ---- 以下：力・エネルギー・運動量・円運動・単振動・万有引力・剛体 ---- */
(() => {
const D2R = Math.PI / 180;
/* ばね（ジグザグ） */
function spring(g, x1, y1, x2, y2, n, w, col) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, px = -uy, py = ux, e = Math.min(8, L * .12), pts = [[x1, y1], [x1 + ux * e, y1 + uy * e]];
  for (let i = 0; i < 2 * n; i++) { const s = e + (L - 2 * e) * (i + .5) / (2 * n), sg = i % 2 ? -1 : 1; pts.push([x1 + ux * s + px * w * sg, y1 + uy * s + py * w * sg]); }
  pts.push([x2 - ux * e, y2 - uy * e], [x2, y2]); g.poly(pts, col || g.c.ink, 1.5);
}
/* 半透明の塗り */
function fillA(g, pts, col, a) { g.ctx.save(); g.ctx.globalAlpha = a; g.poly(pts, null, 0, col); g.ctx.restore(); }
/* 回転した長方形 */
function rbox(g, cx, cy, w, h, ang, fill, col) { const k = g.ctx; k.save(); k.translate(cx, cy); k.rotate(ang); g.rect(-w / 2, -h / 2, w, h, fill, col); k.restore(); }
/* 縦棒グラフ（基準線 y0 から上が正） */
function bars(g, x, y0, w, items, sc) {
  const bw = w / items.length;
  items.forEach((it, i) => { const h = it.v * sc, bx = x + i * bw + bw * .18; g.rect(bx, Math.min(y0, y0 - h), bw * .64, Math.abs(h), it.col); g.text(it.l, bx + bw * .32, y0 + 14, { al: 'center', size: 11, col: g.c.mut }); });
  g.line(x, y0, x + w, y0, g.c.mut, 1);
}

/* ================= 力と運動方程式 ================= */
PDEEP.add('m-force', {
  t: '運動方程式 $ma=F$ はなぜ成り立ち、摩擦力・張力・見かけの重さはどう決まるのか',
  sims: [{
    h: 250, cap: "斜面の角 $\\theta$ と静止摩擦係数 $\\mu$ を変える。$\\tan\\theta>\\mu$ のときだけ滑り出す。静止しているときの摩擦力は「つり合うのに必要なだけ」の大きさ。滑っている間の動摩擦係数は $\\mu'=0.8\\mu$ とした。",
    params: [{ k: 'th', l: '傾斜角 $\\theta$', min: 5, max: 50, step: 1, v: 30, u: '°' }, { k: 'mu', l: '静止摩擦係数 $\\mu$', min: 0, max: 1, step: .05, v: .4 }],
    draw(g) {
      const { W, H, p, c } = g, th = p.th * D2R, mu = p.mu, mk = .8 * mu, G = 9.8, sn = Math.sin(th), cs = Math.cos(th);
      const S = Math.min(240, W - 70), ox = 24, oy = H - 22, ux = cs, uy = -sn, nx = -sn, ny = -cs;
      fillA(g, [[ox, oy], [ox + S * ux, oy], [ox + S * ux, oy + S * uy]], c.line, .35);
      g.poly([[ox, oy], [ox + S * ux, oy], [ox + S * ux, oy + S * uy]], c.ink, 1.5, null); g.line(ox, oy, ox + S * ux, oy + S * uy, c.ink, 1.5);
      const slide = Math.tan(th) > mu, a = slide ? G * (sn - mk * cs) : 0, s0 = 1.75, sc = S / 2;
      const tE = slide ? Math.sqrt(2 * (s0 - .2) / a) : 1, t = slide ? Math.min(g.t % (tE + 1), tE) : 0, s = s0 - a * t * t / 2;
      const bs = 26, bx = ox + s * sc * ux + nx * bs / 2, by = oy + s * sc * uy + ny * bs / 2;
      rbox(g, bx, by, bs, bs, -th, c.fc, c.ink);
      const F = 55, f = slide ? mk * cs : sn;
      g.line(bx, by, bx - F * sn * ux, by - F * sn * uy, c.mut, 1, [4, 3]); g.line(bx, by, bx - F * cs * nx, by - F * cs * ny, c.mut, 1, [4, 3]);
      g.arrow(bx, by, bx, by + F, c.a3); g.text('mg', bx + 5, by + F, { size: 12, col: c.a3, b: 1 });
      g.arrow(bx, by, bx + nx * F * cs, by + ny * F * cs, c.a2); g.text('N', bx + nx * F * cs - 14, by + ny * F * cs, { size: 12, col: c.a2, b: 1 });
      const fx = bx - nx * bs / 2, fy = by - ny * bs / 2;
      if (f > .005) { g.arrow(fx, fy, fx + ux * F * f, fy + uy * F * f, c.acc); g.text('f', fx + ux * F * f + 4, fy + uy * F * f + 12, { size: 12, col: c.acc, b: 1 }); }
      g.text(`tanθ = ${Math.tan(th).toFixed(2)}　μ = ${mu.toFixed(2)}`, 10, 18, { size: 12 });
      g.text(slide ? `滑る：a = g(sinθ − μ′cosθ) = ${a.toFixed(2)} m/s²` : `静止：f = mg sinθ = ${sn.toFixed(2)}mg ≦ μN = ${(mu * cs).toFixed(2)}mg`, 10, 35, { size: 12, b: 1, col: slide ? c.ng : c.ok });
    }
  }, {
    h: 250, cap: 'アトウッドの器械。質量を変えると、加速度 $a=\\frac{M-m}{M+m}g$ と張力 $T=\\frac{2Mm}{M+m}g$ が変わる。張力は必ず軽いほうの重さと重いほうの重さの間にある。',
    params: [{ k: 'M', l: '左の質量 $M$', min: .5, max: 4, step: .5, v: 3, u: 'kg' }, { k: 'm', l: '右の質量 $m$', min: .5, max: 4, step: .5, v: 1, u: 'kg' }],
    draw(g) {
      const { W, p, c } = g, G = 9.8, M = p.M, m = p.m, a = (M - m) * G / (M + m), T = 2 * M * m * G / (M + m);
      const cx = Math.min(W * .34, 120), py = 44, R = 22, sc = 100, y0 = 122, dm = .45;
      const tE = Math.abs(a) > 1e-6 ? Math.sqrt(2 * dm / Math.abs(a)) : 3, t = Math.min(g.t % (tE + 1), tE), d = a * t * t / 2;
      g.line(cx - 46, 12, cx + 46, 12, c.ink, 3); g.line(cx, 12, cx, py, c.mut, 2);
      g.circle(cx, py, R, null, c.ink, 2); g.circle(cx, py, 3, c.ink);
      const yM = y0 + d * sc, ym = y0 - d * sc, sM = 16 + 6 * Math.sqrt(M), sm = 16 + 6 * Math.sqrt(m), fs = 1.7;
      g.line(cx - R, py, cx - R, yM - sM / 2, c.ink); g.line(cx + R, py, cx + R, ym - sm / 2, c.ink);
      g.rect(cx - R - sM / 2, yM - sM / 2, sM, sM, c.fc, c.ink); g.rect(cx + R - sm / 2, ym - sm / 2, sm, sm, c.fc, c.ink);
      const xl = cx - R - sM / 2 - 8, xr = cx + R + sm / 2 + 8;
      g.arrow(xl, yM, xl, yM - T * fs, c.a2); g.arrow(xl, yM, xl, yM + M * G * fs, c.a3);
      g.arrow(xr, ym, xr, ym - T * fs, c.a2); g.arrow(xr, ym, xr, ym + m * G * fs, c.a3);
      g.text('T', xl - 12, yM - T * fs + 10, { size: 12, col: c.a2, b: 1 }); g.text('Mg', xl - 22, yM + M * G * fs, { size: 12, col: c.a3, b: 1 });
      g.text('T', xr + 4, ym - T * fs + 10, { size: 12, col: c.a2, b: 1 }); g.text('mg', xr + 4, ym + m * G * fs, { size: 12, col: c.a3, b: 1 });
      const tx = W - 10;
      g.text(`加速度 ${Math.abs(a).toFixed(2)} m/s²`, tx, 70, { al: 'right', b: 1 });
      g.text(`張力 T = ${T.toFixed(1)} N`, tx, 92, { al: 'right', b: 1, col: c.a2 });
      g.text(`Mg = ${(M * G).toFixed(1)} N`, tx, 118, { al: 'right', size: 12, col: c.a3 });
      g.text(`mg = ${(m * G).toFixed(1)} N`, tx, 136, { al: 'right', size: 12, col: c.a3 });
      g.text(M === m ? 'M = m：動かない' : '軽い方の重さ < T < 重い方の重さ', tx, 162, { al: 'right', size: 11, col: c.mut });
    }
  }, {
    h: 220, cap: '速さに比例する空気抵抗 $kv$ を受けて落ちる物体（$m=1$ kg）。はじめは $v=gt$ のように加速するが、抵抗が重力に追いつくと加速度が 0 になり、終端速度 $\\frac{mg}{k}$ に近づく。',
    params: [{ k: 'k', l: '抵抗の比例定数 $k$', min: .5, max: 3, step: .25, v: 1, u: 'kg/s' }],
    draw(g) {
      const { W, H, p, c } = g, G = 9.8, k = p.k, vf = G / k, tm = 6, tt = Math.min(g.t % (tm + 1.5), tm), v = vf * (1 - Math.exp(-k * tt));
      const A = g.axes({ x: 72, y: 16, w: W - 86, h: H - 42, xmax: tm, ymax: 21, xl: 't [s]', yl: 'v [m/s]' });
      g.line(A.X(0), A.Y(vf), A.X(tm), A.Y(vf), c.ng, 1.2, [5, 4]); g.text('終端速度 mg/k', A.X(tm), A.Y(vf) - 5, { al: 'right', size: 11, col: c.ng });
      g.line(A.X(0), A.Y(0), A.X(21 / G), A.Y(21), c.mut, 1, [3, 3]); g.text('v = gt', A.X(21 / G) + 4, A.Y(19), { size: 11, col: c.mut });
      const pts = []; for (let i = 0; i <= 60; i++) { const s = tt * i / 60; pts.push([A.X(s), A.Y(vf * (1 - Math.exp(-k * s)))]); }
      g.poly(pts, c.fc, 2.5); g.circle(A.X(tt), A.Y(v), 4, c.fc);
      g.text(`v = ${v.toFixed(1)} m/s`, W - 12, H - 32, { al: 'right', size: 12, b: 1 });
      const bx = 34, by = H / 2 - 10, sp = (g.t * v * 12) % 30;
      for (let i = -1; i < 9; i++) g.line(bx - 22, 10 + i * 30 - sp + 30, bx - 22, 22 + i * 30 - sp + 30, c.line, 1);
      g.circle(bx, by, 10, c.fc, c.ink);
      g.arrow(bx, by + 10, bx, by + 60, c.a3); g.text('mg', bx + 6, by + 58, { size: 12, col: c.a3, b: 1 });
      g.arrow(bx, by - 10, bx, by - 10 - 50 * v / vf, c.a2); g.text('kv', bx + 6, by - 20, { size: 12, col: c.a2, b: 1 });
    }
  }],
  b: `
<h4>ニュートンの3法則は何を言っているのか</h4>
<p>第1法則（慣性の法則）は「力を受けなければ速度は変わらない」こと、つまり<b>力は速度の原因ではなく、速度の変化（加速度）の原因</b>だということを述べています。これを量の関係にしたのが第2法則です。</p>
<div class="eq">$\\displaystyle m\\vec a=\\vec F$</div>
<p>右辺の $\\vec F$ は、その物体が受ける<b>すべての力のベクトル和</b>です。「動いている向きに力がはたらいている」は誤りで、等速で動く物体が受ける力の合力は 0 です。</p>
<div class="key">運動方程式の根拠は実験事実です。同じ物体に2倍の力を加えると加速度は2倍、同じ力で質量2倍の物体を押すと加速度は半分になります。つまり $a\\propto\\dfrac{F}{m}$ で、比例定数が 1 になるように力の単位 $1\\,\\mathrm{N}=1\\,\\mathrm{kg\\cdot m/s^2}$ を決めたので $ma=F$ という形になります。ニュートン自身は運動量 $\\vec p=m\\vec v$ を使い、$\\dfrac{d\\vec p}{dt}=\\vec F$ と書きました。質量が一定ならこれは $m\\vec a=\\vec F$ と同じ式です。</div>
<h4>作用・反作用は「別々の物体」にはたらく</h4>
<p>物体AがBに力を及ぼすと、BもAに、同じ大きさで逆向き、同じ作用線上の力を同時に及ぼします。2つの力は<b>別の物体</b>にはたらくので打ち消し合いません。「つり合い」は<b>1つの物体</b>が受ける力の和が 0 という話で、まったく別のことです。机の上の本なら、本が受ける重力と垂直抗力はつり合いの関係、重力の反作用は「本が地球を引く力」です。</p>
<p>作用・反作用の法則は、外から力を受けない2物体の運動量の和が変わらないという実験事実と同じ内容です。$\\dfrac{d}{dt}(p_A+p_B)=F_{B\\to A}+F_{A\\to B}=0$ だからです（運動量の単元）。</p>
<h4>斜面と摩擦：力は「加速度が分かっている向き」に分ける</h4>
<p>斜面上の物体は面から離れもめり込みもしないので、<b>面に垂直な方向の加速度は 0</b> と分かっています。だから力を斜面方向と垂直方向に分けると、垂直方向はつり合いの式 $N=mg\\cos\\theta$ になり、斜面方向だけが運動方程式になります。なめらかな斜面では $ma=mg\\sin\\theta$ より $a=g\\sin\\theta$。重力も慣性も $m$ に比例するので、加速度は質量によりません。</p>
<ul><li><b>静止摩擦力</b>は決まった値をもたず、「動かないために必要なだけ」の大きさになります。つり合いの式から求める未知数です。上限が最大摩擦力 $\\mu N$ です。</li>
<li><b>動摩擦力</b>は滑っている間ずっと $\\mu' N$ で一定で、速さにも接触面積にもほぼよりません。ふつう $\\mu'<\\mu$ です。</li></ul>
<p>板を傾けていき角 $\\theta_0$ で滑り出したなら、その直前は $mg\\sin\\theta_0=\\mu\\,mg\\cos\\theta_0$ なので $\\mu=\\tan\\theta_0$。あらい斜面を滑り下りる加速度は $a=g(\\sin\\theta-\\mu'\\cos\\theta)$ です。</p>
<sim0>
<p><b>補足：摩擦力が見かけの接触面積によらない理由。</b>面はミクロに見ると凸凹で、実際に触れているのは突起の先端のごく一部（真実接触面積）だけです。突起は押しつぶされて、真実接触面積は押しつける力 $N$ にほぼ比例します。摩擦力はその接触部分の凝着を引きはがす力なので $N$ に比例し、面を広くしても1点あたりの圧力が下がるだけで真実接触面積は変わりません。</p>
<h4>つながった物体：まず全体、次に1つ</h4>
<p>2.0 kg のAを 10 N で引き、後ろに糸で 3.0 kg のBがつながっている場合、糸の張力はAとBが及ぼし合う<b>内力</b>なので、全体の式では打ち消し合います。全体で $(2.0+3.0)a=10$ より $a=2.0$ m/s²。次にBだけに注目すると、Bを引くのは張力だけなので $T=3.0\\times2.0=6.0$ N です。</p>
<p>アトウッドの器械では、重いほうが下がる向きを正として</p>
<div class="eq">$\\displaystyle Ma=Mg-T,\\quad ma=T-mg$</div>
<div class="eq">$\\displaystyle a=\\frac{M-m}{M+m}g,\\quad T=\\frac{2Mm}{M+m}g$</div>
<p>検算：$M=m$ なら $a=0$、$M\\to\\infty$ なら $a\\to g$（自由落下）。どちらも当然の結果に戻ります。</p>
<sim1>
<div class="uni"><b>ラグランジュの方法：</b>糸でつながった2つのおもりの位置は、1つの座標 $x$（$M$ が下がった距離）で決まります。運動エネルギー $K=\\frac12(M+m)\\dot x^2$、位置エネルギー $U=-(M-m)gx$ として、$L=K-U$ からラグランジュ方程式
<div class="eq">$\\displaystyle \\frac{d}{dt}\\frac{\\partial L}{\\partial\\dot x}=\\frac{\\partial L}{\\partial x}$</div>
を作ると $(M+m)\\ddot x=(M-m)g$ が一度に出ます。張力は2つのおもりにする仕事の和が 0 なので、この方法では最初から現れません。張力を知りたいときだけ、1つのおもりの運動方程式に戻ればよいのです。「全体の式では内力が消える」ことの、エネルギーからの見方です。</div>
<h4>エレベーターの中の体重計</h4>
<p>床（静止した人）から見ると、上向きの加速度 $a$ で動く人の運動方程式は $ma=N-mg$。よって $N=m(g+a)$ です。体重計の目盛りは、人が体重計を押す力（$N$ の反作用）なので、上向きに加速すると重く、下向きの加速度 $a$ では $m(g-a)$ と軽く表示されます。自由落下（$a=g$）では $N=0$、これが無重量状態です。</p>
<h4>空気抵抗と終端速度</h4>
<p>$m\\dfrac{dv}{dt}=mg-kv$。速くなるほど抵抗が大きくなって合力が減り、合力が 0 になる速さ $v_f=\\dfrac{mg}{k}$ に近づきます。終端速度は「加速度 0 の条件」から一瞬で出せます。</p>
<sim2>
<div class="uni"><b>微分方程式を解く：</b>$u=v-\\dfrac{mg}{k}$ とおくと $\\dfrac{du}{dt}=-\\dfrac{k}{m}u$。微分しても自分の定数倍になる関数は指数関数なので $u=u_0e^{-kt/m}$。$v(0)=0$ として
<div class="eq">$\\displaystyle v=\\frac{mg}{k}\\left(1-e^{-kt/m}\\right)$</div>
時定数 $\\tau=\\dfrac{m}{k}$ がたつごとに、終端速度との差が $\\dfrac1e$ 倍になります。$t$ が小さいときは $e^{-x}\\approx1-x$ より $v\\approx gt$（自由落下）に一致します。</div>
<h4>試験での使い方</h4>
<ul><li>着目する物体を1つ決め、その物体が<b>受ける</b>力（重力と、接触しているものからの力）だけを描く</li>
<li>加速度が分かっている向き（面に垂直など）と運動の向きに分けて、成分ごとに $ma=F$</li>
<li>静止摩擦力は未知数として置く。$\\mu N$ になるのは「滑り出す直前」だけ</li>
<li>つながった物体は全体の式で加速度、1つの式で張力。文字式の答えは次元と極限で検算</li></ul>`
});

/* ================= 仕事とエネルギー ================= */
PDEEP.add('m-energy', {
  t: '仕事とエネルギーの関係・力学的エネルギー保存は、なぜ成り立つのか',
  sims: [{
    h: 250, cap: '同じ高さ $h$ から、なめらかな直線と曲線を滑り下りる 1 kg の球。曲線の球のほうが早く着くが、着いたときの速さは同じ $\\sqrt{2gh}$。右上は曲線の球の運動エネルギー $K$、位置エネルギー $U$ とその和。',
    params: [{ k: 'h', l: '高さ $h$', min: .5, max: 1.5, step: .25, v: 1.5, u: 'm' }],
    init(g) { g.state = { s: [.002, .002], v: [0, 0], te: [0, 0], ve: [0, 0], t: 0, hold: 0 }; },
    draw(g) {
      const { W, H, p, c } = g, G = 9.8, h = p.h, sc = 100, x0 = 26, yb = H - 46, L = (W - 46) / sc, st = g.state;
      if (!st.tr || st.key !== h + '/' + W) {
        st.key = h + '/' + W;
        st.tr = [x => h * (1 - x / L), x => h * (1 - x / L) ** 2].map(f => { const P = []; let s = 0; for (let i = 0; i <= 300; i++) { const x = L * i / 300, y = f(x); if (i) s += Math.hypot(x - P[i - 1].x, y - P[i - 1].y); P.push({ x, y, s }); } return P; });
      }
      const at = (P, s) => { let i = 1; while (i < P.length - 1 && P[i].s < s) i++; const a = P[i - 1], b = P[i], r = Math.min(1, Math.max(0, (s - a.s) / (b.s - a.s))); return { x: a.x + (b.x - a.x) * r, y: a.y + (b.y - a.y) * r, d: (b.y - a.y) / (b.s - a.s) }; };
      const n = 20, hs = g.dt / n;
      st.t += g.dt;
      for (let k = 0; k < 2; k++) {
        const P = st.tr[k], tot = P[P.length - 1].s;
        if (st.te[k]) continue;
        for (let j = 0; j < n; j++) { st.v[k] += -G * at(P, st.s[k]).d * hs; st.s[k] += st.v[k] * hs; if (st.s[k] >= tot) { st.s[k] = tot; st.te[k] = st.t; st.ve[k] = st.v[k]; break; } }
      }
      if (st.te[0] && st.te[1]) { st.hold += g.dt; if (st.hold > 1.5) { st.s = [.002, .002]; st.v = [0, 0]; st.te = [0, 0]; st.t = 0; st.hold = 0; } }
      const X = x => x0 + x * sc, Y = y => yb - y * sc;
      g.line(10, yb, W - 10, yb, c.mut, 1);
      const cols = [c.a2, c.acc];
      st.tr.forEach((P, k) => { g.poly(P.map(q => [X(q.x), Y(q.y)]), cols[k], 2); const q = at(P, st.s[k]); g.circle(X(q.x), Y(q.y) - 7, 7, cols[k], c.ink, 1); });
      g.line(x0 - 10, Y(h), x0 - 10, yb, c.mut, 1, [3, 3]); g.text('h', x0 - 22, (Y(h) + yb) / 2, { size: 12, col: c.mut });
      const q = at(st.tr[1], st.s[1]), K = st.v[1] ** 2 / 2, U = G * q.y;
      g.text('曲線の球のエネルギー [J]', W - 10, 16, { al: 'right', size: 11, col: c.mut });
      bars(g, W - 126, 104, 116, [{ l: 'K', v: K, col: c.acc }, { l: 'U', v: U, col: c.a3 }, { l: 'K+U', v: K + U, col: c.fc }], 72 / (G * 1.5));
      const f = k => st.te[k] ? `${st.ve[k].toFixed(2)} m/s（${st.te[k].toFixed(2)} s）` : `${Math.abs(st.v[k]).toFixed(2)} m/s`;
      g.text(`直線 ${f(0)}`, 10, H - 24, { size: 12, col: c.a2, b: 1 });
      g.text(`曲線 ${f(1)}`, 10, H - 7, { size: 12, col: c.acc, b: 1 });
      g.text(`√(2gh) = ${Math.sqrt(2 * G * h).toFixed(2)}`, W - 10, H - 7, { al: 'right', size: 12 });
    }
  }, {
    h: 240, cap: '自然長の位置で静かに放したおもり（$m=1$ kg）。最も下がった点では速さ 0 で、伸びはつり合いの伸び $\\frac{mg}{k}$ の2倍。重力の位置エネルギーは最下点を基準にした。3つの和はいつも一定。',
    params: [{ k: 'k', l: 'ばね定数 $k$', min: 10, max: 40, step: 5, v: 20, u: 'N/m' }],
    draw(g) {
      const { W, H, p, c } = g, G = 9.8, m = 1, k = p.k, x0 = m * G / k, w = Math.sqrt(k / m), x = x0 * (1 - Math.cos(w * g.t)), v = x0 * w * Math.sin(w * g.t);
      const sc = 110 / (2 * x0), top = 14, L0 = 56, cx = 52, ym = top + L0 + x * sc;
      g.line(cx - 30, top, cx + 30, top, c.ink, 3);
      spring(g, cx, top, cx, ym, 9, 9, c.ink); g.rect(cx - 13, ym, 26, 24, c.fc, c.ink);
      [[0, '自然長'], [x0, 'つり合い mg/k'], [2 * x0, '最下点 2mg/k']].forEach(([d, s]) => { const y = top + L0 + d * sc; g.line(cx - 24, y, cx + 40, y, c.mut, 1, [4, 3]); g.text(s, cx + 44, y + 4, { size: 11, col: c.mut }); });
      const K = m * v * v / 2, Ug = m * G * (2 * x0 - x), Us = k * x * x / 2, E = K + Ug + Us, bs = 120 / E;
      bars(g, W - 150, H - 30, 142, [{ l: 'K', v: K, col: c.acc }, { l: '重力U', v: Ug, col: c.a3 }, { l: '弾性U', v: Us, col: c.a2 }, { l: '和', v: E, col: c.fc }], bs);
      g.text(`和 = ${E.toFixed(2)} J（一定）`, W - 10, 18, { al: 'right', size: 12, b: 1 });
      g.text(`最大の伸び ${(2 * x0).toFixed(2)} m`, W - 10, 36, { al: 'right', size: 12 });
    }
  }, {
    h: 230, cap: 'あらい水平面を滑る物体。運動エネルギー $K$ は進んだ距離に比例して減り（グラフの傾きが摩擦力 $\\mu\'mg$）、その分が摩擦熱 $Q$ になる。止まるまでの距離 $\\frac{v_0^2}{2\\mu\'g}$ は質量によらない。',
    params: [{ k: 'v0', l: '初速 $v_0$', min: 2, max: 6, step: .5, v: 5, u: 'm/s' }, { k: 'mu', l: "動摩擦係数 $\\mu'$", min: .2, max: .8, step: .1, v: .3 }],
    draw(g) {
      const { W, H, p, c } = g, G = 9.8, v0 = p.v0, mu = p.mu, b = mu * G, ts = v0 / b, d = v0 * v0 / (2 * b), t = Math.min(g.t % (ts + 1.5), ts);
      const x = v0 * t - b * t * t / 2, sc = (W - 50) / 9.3, fy = 56;
      g.line(10, fy, W - 10, fy, c.ink, 1.5); for (let i = 0; i < W; i += 8) g.line(i + 10, fy, i + 4, fy + 6, c.mut, 1);
      for (let m = 0; m <= 9; m++) g.text(m + '', 20 + m * sc, fy + 18, { al: 'center', size: 11, col: c.mut });
      g.line(20 + d * sc, fy - 30, 20 + d * sc, fy, c.ng, 1, [3, 3]);
      g.rect(20 + x * sc - 12, fy - 20, 24, 20, c.fc, c.ink);
      const v = v0 - b * t; if (v > .05) g.arrow(20 + x * sc - 12, fy - 10, 20 + x * sc - 12 - 26, fy - 10, c.acc);
      g.text(`止まるまで ${d.toFixed(2)} m`, W - 10, 18, { al: 'right', size: 12, b: 1 });
      const E0 = v0 * v0 / 2, K = v * v / 2, Q = E0 - K, bw = W - 40, by = 92;
      g.rect(20, by, bw * K / E0, 16, c.a2); g.rect(20 + bw * K / E0, by, bw * Q / E0, 16, c.acc); g.rect(20, by, bw, 16, null, c.mut);
      g.text(`K = ${K.toFixed(1)} J`, 22, by + 30, { size: 12, col: c.a2, b: 1 }); g.text(`Q = ${Q.toFixed(1)} J`, W - 20, by + 30, { al: 'right', size: 12, col: c.acc, b: 1 });
      const A = g.axes({ x: 20, y: 136, w: W - 40, h: H - 150, xmax: 9.3, ymax: 18, xl: 'x [m]', yl: 'K [J]（1 kg あたり）' });
      g.line(A.X(0), A.Y(E0), A.X(d), A.Y(0), c.line, 1.5, [4, 3]); g.line(A.X(0), A.Y(E0), A.X(x), A.Y(K), c.a2, 2.5); g.circle(A.X(x), A.Y(K), 4, c.a2);
    }
  }],
  b: `
<h4>仕事の定義：なぜ「力×距離×cos」なのか</h4>
<p>力 $\\vec F$ を受けて物体が $\\vec s$ だけ動くとき、仕事は $W=Fs\\cos\\theta=\\vec F\\cdot\\vec s$ です。速さを変えるのは力の<b>移動方向の成分</b>だけで、垂直な成分は向きを曲げるだけだからです。垂直抗力や、円運動の糸の張力が仕事をしないのはこのためです。</p>
<h4>仕事とエネルギーの関係は運動方程式から出る</h4>
<p>運動方程式 $m\\dfrac{dv}{dt}=F$ の両辺に $v=\\dfrac{dx}{dt}$ をかけると、左辺は $\\dfrac{d}{dt}\\Big(\\dfrac12mv^2\\Big)$ になります。時間で積分すると</p>
<div class="eq">$\\displaystyle \\frac12mv^2-\\frac12mv_0^2=\\int_{x_0}^{x}F\\,dx=W$</div>
<div class="key">「運動エネルギーの変化＝受けたすべての力がした仕事」は、運動方程式を<b>位置で積分</b>した式です。時間の情報を捨てる代わりに、途中の経路の細かい形を考えなくてよくなります。だから「時間を聞かれていない」「途中の形が複雑」な問題でエネルギーを使うのです。</div>
<p>例：2.0 kg の物体の速さが 3.0 m/s から 5.0 m/s になったなら、$W=\\frac12\\cdot2.0\\cdot(5.0^2-3.0^2)=16$ J です。</p>
<p>仕事は $F$-$x$ グラフの面積です。ばねの力は $F=kx$ と伸びに比例して増えるので、面積は三角形で $\\frac12kx^2$。弾性エネルギーに $\\frac12$ がつくのはこのためです。</p>
<p>あらい面を初速 $v_0$ で滑り出した物体は、動摩擦力 $\\mu' mg$ が負の仕事をして止まります。$-\\mu' mg\\,d=0-\\frac12mv_0^2$ より $d=\\dfrac{v_0^2}{2\\mu' g}$。重い物体ほど摩擦力も運動エネルギーも大きく、その比が同じなので、$m$ は消えます。</p>
<sim2>
<h4>保存力と位置エネルギー</h4>
<p>重力が物体にする仕事は、高さ $h$ だけ下がれば、どんな経路でも $mgh$ です。横に動く部分は力と垂直で仕事 0 だからです。このように<b>仕事が始点と終点だけで決まる力</b>を保存力といいます。保存力なら「基準点まで動く間に力がする仕事」を位置エネルギー $U$ と定義でき、保存力の仕事は $-\\Delta U$ と書けます。</p>
<p>これを仕事とエネルギーの関係に代入すると $\\Delta K=-\\Delta U+W_{\\text{他}}$、つまり</p>
<div class="eq">$\\displaystyle \\Delta(K+U)=W_{\\text{保存力以外}}$</div>
<div class="key">力学的エネルギー保存は新しい法則ではなく、運動方程式を位置で積分した式に「保存力の仕事 $=-\\Delta U$」を入れただけのものです。だから使える条件は「<b>保存力以外の力が仕事をしない</b>」ことそのものです。垂直抗力や糸の張力があっても、仕事をしなければ使えます。</div>
<p>動摩擦力はいつも動く向きと逆向きなので、遠回りするほど負の仕事が大きくなります。仕事が経路で変わるので位置エネルギーは定義できず、保存力ではありません。重力・弾性力・万有引力は保存力です。</p>
<p>なめらかな面を高低差 $h$ だけ滑り下りた速さは、面の形にも質量にもよらず $\\sqrt{2gh}$。垂直抗力は常に運動と垂直で仕事をしないからです。ただし<b>かかる時間</b>は形によって違います。</p>
<sim0>
<div class="uni"><b>ベクトル解析で見る保存力：</b>力 $\\vec F(\\vec r)$ が保存力であることは、次がすべて同じ意味です。
<br>① どんな閉じた経路でも $\\oint\\vec F\\cdot d\\vec r=0$
<br>② ある関数 $U$ があって $\\vec F=-\\nabla U$（$F_x=-\\dfrac{\\partial U}{\\partial x}$ など）
<br>③ $\\nabla\\times\\vec F=\\vec 0$（回転がない。穴のない領域で①②と同値）
<br>重力は $U=mgz$、ばねは $U=\\frac12kx^2$、万有引力は $U=-\\dfrac{GMm}{r}$。動摩擦力 $-\\mu' N\\dfrac{\\vec v}{|\\vec v|}$ は速度の向きで決まり、位置だけの関数ではないので $U$ が作れません。
<br>②があれば、$\\dfrac{d}{dt}\\Big(\\dfrac12mv^2+U\\Big)=\\vec v\\cdot(m\\vec a+\\nabla U)=\\vec v\\cdot(m\\vec a-\\vec F)=0$ となり、エネルギー保存が一行で証明できます。</div>
<h4>ばねの問題でよくある落とし穴</h4>
<p>速さ $v$ でばねに当たった物体の最大の縮みは、$\\frac12mv^2=\\frac12kx^2$ より $x=v\\sqrt{\\dfrac mk}$。単位を見ると $\\sqrt{\\mathrm{kg}/(\\mathrm{N/m})}=\\mathrm{s}$ なので、$v$ をかけて長さになります。</p>
<p>天井からつるしたばねの下端におもりをつけ、自然長で静かに放すと、最大の伸びは $\\dfrac{mg}{k}$ ではありません。最下点では<b>速さが 0</b> なので、$mgx=\\frac12kx^2$ より $x=\\dfrac{2mg}{k}$。$\\dfrac{mg}{k}$ はつり合いの位置で、そこは速さが最大になる点です。おもりはつり合いの位置を中心に振幅 $\\dfrac{mg}{k}$ で単振動します。</p>
<sim1>
<h4>仕事率</h4>
<p>仕事率は単位時間あたりの仕事 $P=\\dfrac{dW}{dt}=F\\dfrac{dx}{dt}=Fv$。一定の力 $F$ で速さ $v$ のまま動かしているなら $P=Fv$ です。</p>
<h4>保存する量の見分け方</h4>
<p>運動量は「外力の力積が 0 か」、力学的エネルギーは「保存力以外の力の仕事が 0 か」で、判定の基準が別々です。あらい水平面を滑って止まる物体は、動摩擦力という外力で運動量が減り、摩擦熱で力学的エネルギーも減るので、どちらも保存しません。</p>
<h4>試験での使い方</h4>
<ul><li>時間が出てこない・経路が曲がっている → エネルギーで解く</li>
<li>摩擦があるときは「はじめの力学的エネルギー − 摩擦力×距離 = あとの力学的エネルギー」</li>
<li>ばねは「最大の伸び（速さ 0）」と「つり合い（速さ最大）」を区別する</li>
<li>重力の位置エネルギーの基準はどこでもよい。差しか効かない</li></ul>`
});

/* ================= 運動量・衝突 ================= */
PDEEP.add('m-mom', {
  t: '運動量はなぜ保存し、衝突で運動エネルギーはなぜ失われるのか',
  sims: [{
    h: 240, cap: '一直線上の衝突（衝突前 $v_1=2$, $v_2=-0.5$ m/s）。質量と反発係数 $e$ を変えても運動量の和は変わらない。失われる運動エネルギーは $\\frac12\\mu(1-e^2)u^2$（$\\mu$ は換算質量、$u$ は近づく速さ）に一致する。▲は重心で、衝突の前後で同じ速さで動き続ける。',
    params: [{ k: 'm1', l: '質量 $m_1$', min: 1, max: 4, step: .5, v: 1, u: 'kg' }, { k: 'm2', l: '質量 $m_2$', min: 1, max: 4, step: .5, v: 2, u: 'kg' }, { k: 'e', l: '反発係数 $e$', min: 0, max: 1, step: .1, v: .5 }],
    draw(g) {
      const { W, p, c } = g, m1 = p.m1, m2 = p.m2, e = p.e, v1 = 2, v2 = -.5, M = m1 + m2, P = m1 * v1 + m2 * v2;
      const w1 = v1 - m2 * (1 + e) * (v1 - v2) / M, w2 = v2 + m1 * (1 + e) * (v1 - v2) / M;
      const sc = (W - 20) / 10, r1 = 9 + 5 * Math.sqrt(m1), r2 = 9 + 5 * Math.sqrt(m2), X1 = 2, X2 = 7.5;
      const tc = (X2 - X1 - (r1 + r2) / sc) / (v1 - v2), tl = tc + 2.6, t = g.t % tl, aft = t > tc;
      const x1 = aft ? X1 + v1 * tc + w1 * (t - tc) : X1 + v1 * t, x2 = aft ? X2 + v2 * tc + w2 * (t - tc) : X2 + v2 * t;
      const u1 = aft ? w1 : v1, u2 = aft ? w2 : v2, fy = 96, X = x => 10 + x * sc;
      g.line(0, fy, W, fy, c.ink, 1.5);
      g.rect(X(x1) - r1, fy - 2 * r1, 2 * r1, 2 * r1, c.a2, c.ink); g.rect(X(x2) - r2, fy - 2 * r2, 2 * r2, 2 * r2, c.acc, c.ink);
      g.text('1', X(x1), fy - r1 + 5, { al: 'center', size: 12, b: 1, col: c.bg }); g.text('2', X(x2), fy - r2 + 5, { al: 'center', size: 12, b: 1, col: c.bg });
      [[x1, u1, r1], [x2, u2, r2]].forEach(([x, u, r]) => { if (Math.abs(u) > .02) g.arrow(X(x), fy - 2 * r - 8, X(x) + u * 22, fy - 2 * r - 8, c.ink, 2); });
      const xg = (m1 * x1 + m2 * x2) / M; g.poly([[X(xg), fy + 2], [X(xg) - 6, fy + 12], [X(xg) + 6, fy + 12]], null, 0, c.ng); g.text('重心', X(xg) + 9, fy + 13, { size: 11, col: c.ng });
      const K0 = (m1 * v1 * v1 + m2 * v2 * v2) / 2, K1 = (m1 * w1 * w1 + m2 * w2 * w2) / 2, mu = m1 * m2 / M;
      g.text(`p₁ + p₂ = ${(m1 * u1).toFixed(2)} + ${(m2 * u2).toFixed(2)} = ${(m1 * u1 + m2 * u2).toFixed(2)} kg·m/s`, 10, 18, { size: 12, b: 1 });
      g.text(aft ? '衝突後' : '衝突前', W - 10, 36, { al: 'right', size: 12, col: c.mut });
      g.text(`運動量の和：${P.toFixed(2)} → ${(m1 * w1 + m2 * w2).toFixed(2)}`, 10, 140, { size: 12 });
      g.text(`運動エネルギー：${K0.toFixed(2)} → ${K1.toFixed(2)} J`, 10, 160, { size: 12 });
      g.text(`失われた量 ${(K0 - K1).toFixed(2)} J`, 10, 180, { size: 12, b: 1, col: c.ng });
      g.text(`½μ(1−e²)u² = ${(mu * (1 - e * e) * (v1 - v2) ** 2 / 2).toFixed(2)} J`, 10, 200, { size: 12, col: c.ng });
      g.text(`衝突後 v₁′ = ${w1.toFixed(2)}, v₂′ = ${w2.toFixed(2)} m/s`, 10, 224, { size: 12, col: c.mut });
    }
  }, {
    h: 230, cap: 'ばねでつながった2物体。はじめ左の物体だけが 1.5 m/s で動いている。ばねの力は内力なので運動量の和は一定、ばねは保存力なので $K$ と弾性エネルギーの和も一定。「重心から見る」にすると、重心は止まり2物体が単振動しているのが分かる。',
    params: [{ k: 'm2', l: '右の質量 $m_2$', min: .5, max: 3, step: .5, v: 1, u: 'kg' }, { k: 'vw', l: '0:床から 1:重心から', min: 0, max: 1, step: 1, v: 0 }],
    draw(g) {
      const { W, p, c } = g, m1 = 1, m2 = p.m2, M = m1 + m2, k = 20, v0 = 1.5, L0 = 1.2, mu = m1 * m2 / M, w = Math.sqrt(k / mu), VG = m1 * v0 / M, t = g.t;
      const u = -(v0 / w) * Math.sin(w * t), ud = -v0 * Math.cos(w * t), sc = 70, Lt = (W - 20) / sc;
      const cm = p.vw === 1, xG = cm ? Lt / 2 : ((Lt / 2 - 1 + VG * t) % Lt + Lt) % Lt;
      const x1 = xG - m2 / M * (L0 + u), x2 = xG + m1 / M * (L0 + u), vv1 = VG - m2 / M * ud, vv2 = VG + m1 / M * ud;
      const fy = 90, X = x => 10 + x * sc, s1 = 12 + 5 * Math.sqrt(m1), s2 = 12 + 5 * Math.sqrt(m2);
      g.line(0, fy, W, fy, c.ink, 1.5);
      const off = cm ? (VG * t * sc) % 24 : 0; for (let i = -1; i < W / 24 + 1; i++) g.line(i * 24 - off, fy + 2, i * 24 - off - 6, fy + 9, c.mut, 1);
      spring(g, X(x1) + s1 / 2, fy - 10, X(x2) - s2 / 2, fy - 10, 7, 6, c.ink);
      g.rect(X(x1) - s1 / 2, fy - s1, s1, s1, c.a2, c.ink); g.rect(X(x2) - s2 / 2, fy - s2, s2, s2, c.acc, c.ink);
      const sh = cm ? VG : 0;
      [[x1, vv1 - sh, s1], [x2, vv2 - sh, s2]].forEach(([x, v, s]) => { if (Math.abs(v) > .03) g.arrow(X(x), fy - s - 10, X(x) + v * 22, fy - s - 10, c.ink, 2); });
      g.poly([[X(xG), fy + 2], [X(xG) - 6, fy + 12], [X(xG) + 6, fy + 12]], null, 0, c.ng);
      const K1 = m1 * vv1 * vv1 / 2, K2 = m2 * vv2 * vv2 / 2, U = k * u * u / 2, E = K1 + K2 + U, bw = W - 40, by = 140;
      g.text(`運動量の和 ${(m1 * vv1 + m2 * vv2).toFixed(2)} kg·m/s（一定）`, 10, 18, { size: 12, b: 1 });
      g.text(cm ? '重心から見た運動' : '床から見た運動', W - 10, 36, { al: 'right', size: 12, col: c.mut });
      g.rect(20, by, bw * K1 / E, 16, c.a2); g.rect(20 + bw * K1 / E, by, bw * K2 / E, 16, c.acc); g.rect(20 + bw * (K1 + K2) / E, by, bw * U / E, 16, c.a3); g.rect(20, by, bw, 16, null, c.mut);
      g.text('K₁', 22, by + 32, { size: 12, col: c.a2, b: 1 }); g.text('K₂', W / 2, by + 32, { al: 'center', size: 12, col: c.acc, b: 1 }); g.text('ばねのU', W - 20, by + 32, { al: 'right', size: 12, col: c.a3, b: 1 });
      g.text(`K₁ + K₂ + U = ${E.toFixed(3)} J（一定）`, 20, by + 56, { size: 12 });
      g.text(`重心の運動エネルギー ½MV² = ${(M * VG * VG / 2).toFixed(3)} J`, 20, by + 76, { size: 12, col: c.mut });
    }
  }],
  b: `
<h4>力積と運動量：運動方程式を「時間」で積分する</h4>
<p>運動方程式 $m\\dfrac{dv}{dt}=F$ を時間で積分すると</p>
<div class="eq">$\\displaystyle mv'-mv=\\int_{t_1}^{t_2}F\\,dt$</div>
<div class="key">エネルギーの式は運動方程式を<b>位置で</b>積分したもの、運動量の式は<b>時間で</b>積分したものです。衝突のように力が一瞬で激しく変わるときでも、$F$-$t$ グラフの面積（力積）さえ分かれば速度の変化が決まります。力の細かい形を知らなくてよいのが運動量を使う理由です。</div>
<p>力積と運動量は<b>ベクトル</b>です。0.20 kg のボールが 20 m/s で壁に当たり 15 m/s で跳ね返るなら、跳ね返る向きを正として $\\Delta p=0.20\\times\\{15-(-20)\\}=7.0$ N·s。向きを考えずに引いて 1.0 N·s とするのが典型的な誤りです。</p>
<h4>運動量はなぜ保存するのか</h4>
<p>2物体が力を及ぼし合うとき、作用・反作用の法則により、各瞬間に $F_{12}=-F_{21}$ です。及ぼし合う時間も同じなので、2物体が受ける力積は大きさが等しく逆向き。よって外力がなければ運動量の和は変わりません。中身がばねでも、摩擦でも、爆発でも、内力である限り必ず打ち消し合います。</p>
<ul><li><b>成分ごとに考える：</b>外力が鉛直方向だけ（重力、床の垂直抗力）なら、水平方向の運動量だけは保存します。なめらかな床の上の台と小物体、弾丸がめり込む振り子（衝突の一瞬、糸の張力は鉛直）がこの例です。</li>
<li><b>一瞬の衝突：</b>重力やばねの力のように大きさが有限の外力は、衝突時間 $\\Delta t\\to0$ では力積 $F\\Delta t\\to0$ になり無視できます。ばねの上の板に粘土が落ちて合体する問題で、衝突の前後だけ運動量保存が使えるのはこのためです。</li></ul>
<div class="uni"><b>ネーターの定理：</b>2物体の位置エネルギーが相対位置だけの関数 $U(x_1-x_2)$ なら、$F_1=-\\dfrac{\\partial U}{\\partial x_1}=-U'$、$F_2=-\\dfrac{\\partial U}{\\partial x_2}=+U'$ で、自動的に $F_1=-F_2$ です。「全体をずらしても物理が変わらない（空間の並進対称性）」ことが運動量保存の根本の理由で、作用・反作用はその結果とみなせます。同じように、時間をずらしても変わらないことからエネルギー保存が、回転しても変わらないことから角運動量保存（万有引力の単元）が導かれます。</div>
<h4>反発係数と、失われる運動エネルギー</h4>
<p>反発係数は「離れる速さ ÷ 近づく速さ」です。</p>
<div class="eq">$\\displaystyle e=-\\frac{v_1'-v_2'}{v_1-v_2}\\quad(0\\le e\\le1)$</div>
<p>運動量保存と組み合わせると、未知数2つに式2つで衝突後の速度が決まります。</p>
<ul><li>同じ質量の弾性衝突（$e=1$）で一方が静止していたら：$v_1'+v_2'=v$、$v_2'-v_1'=v$ より $v_1'=0$、$v_2'=v$。<b>速度が入れかわります</b>。</li>
<li>同じ質量で一体になる（$e=0$）なら $V=\\dfrac v2$。運動エネルギーは $\\frac12(2m)\\big(\\frac v2\\big)^2=\\frac14mv^2$ で、はじめの<b>半分</b>が失われます。</li></ul>
<sim0>
<div class="uni"><b>重心運動と相対運動に分ける：</b>重心速度 $V_G=\\dfrac{m_1v_1+m_2v_2}{m_1+m_2}$、相対速度 $u=v_1-v_2$ を使うと、運動エネルギーは
<div class="eq">$\\displaystyle K=\\frac12(m_1+m_2)V_G^2+\\frac12\\mu u^2$</div>
<div class="eq">$\\displaystyle \\mu=\\frac{m_1m_2}{m_1+m_2}\\ \\text{（換算質量）}$</div>
と2つに分かれます（$v_1=V_G+\\frac{m_2}{m_1+m_2}u$ などを代入すると交差項が打ち消し合う）。運動量保存で $V_G$ は変わらないので第1項は不変。衝突で変えられるのは<b>相対運動の分だけ</b>で、$u'=-eu$ なので
<div class="eq">$\\displaystyle \\Delta K=\\frac12\\mu(1-e^2)u^2$</div>
静止した $M$ に $m$ が当たって一体になるなら $\\Delta K=\\dfrac{mM}{2(M+m)}v_0^2$。$M\\to0$ で 0（何もないところに当たる）、$M\\to\\infty$ で $\\frac12mv_0^2$（壁に当たってすべて失う）と、極限も正しく戻ります。</div>
<h4>内力は運動量では消えるが、仕事では消えない</h4>
<div class="key">作用・反作用の2力 $\\vec F$, $-\\vec F$ がする仕事の和は $\\vec F\\cdot(\\Delta\\vec r_1-\\Delta\\vec r_2)$、つまり<b>力×相対的な変位</b>です。2物体が力の向きに相対的にずれれば、内力でも仕事の和は 0 になりません。だから「運動量は保存するが力学的エネルギーは保存しない」場合があるのです。</div>
<ul><li>あらい上面を滑る小物体と台：摩擦力 × 相対的に滑った距離だけ熱になる → 運動量のみ保存</li>
<li>爆発で分裂：内力が2つの破片を押し離す向きに正の仕事 → 運動量 0 のまま、運動エネルギーは増える</li>
<li>なめらかな曲面の台：垂直抗力は相対速度（曲面の接線方向）に垂直で、仕事の和は 0 → 両方保存</li>
<li>ばねでつながった2物体：ばねの仕事は弾性エネルギーの減少 → 両方保存</li></ul>
<sim1>
<p>なめらかな曲面をもつ台（質量 $M$）を小物体（$m$, 速さ $v_0$）が滑り上がる問題では、最高点で台に対して静止し、両者は同じ速度 $V=\\dfrac{m}{M+m}v_0$ で動きます。上の分解で見ると、高さに変わるのは相対運動のエネルギー $\\frac12\\mu v_0^2$ だけなので</p>
<div class="eq">$\\displaystyle mgh=\\frac12\\mu v_0^2\\ \\Rightarrow\\ h=\\frac{M}{M+m}\\cdot\\frac{v_0^2}{2g}$</div>
<p>下りてきた後は弾性衝突と同じ式になり、$v'=\\dfrac{m-M}{m+M}v_0$、$V_f=\\dfrac{2m}{m+M}v_0$。$M=m$ なら小物体は止まり、台が $v_0$ で進みます。</p>
<p>実験で、ばねを $x$ 縮めて打ち出すと $\\frac12kx^2=\\frac12mv^2$ より速さは $x$ に比例し、運動エネルギーは $x^2$ に比例します。</p>
<h4>試験での使い方</h4>
<ul><li>運動量は「その向きに外力の力積があるか」、エネルギーは「保存力以外の力（内力も含む）が仕事をするか」で別々に判定</li>
<li>衝突は「運動量保存＋反発係数」の2式。$e=1$ のときだけエネルギー保存も使える</li>
<li>速度は向きを正負で表す。跳ね返りの力積は「速さの和」になる</li>
<li>一体になる・最高点で台と同じ速度 → 相対速度 0</li></ul>`
});

/* ================= 円運動・慣性力 ================= */
PDEEP.add('m-circ', {
  t: '円運動の加速度はなぜ中心向きに $v^2/r$ なのか、慣性力とは何か',
  sims: [{
    h: 230, cap: '左：等速円運動の速度 $\\vec v$（青）と加速度 $\\vec a$（赤）。右：速度ベクトルの始点を1点にそろえた図。速度の先端は半径 $v$ の円を角速度 $\\omega$ で回るので、その速さ（＝加速度の大きさ）は $v\\omega=r\\omega^2$。',
    params: [{ k: 'r', l: '半径 $r$', min: .5, max: 1.2, step: .1, v: 1, u: 'm' }, { k: 'w', l: '角速度 $\\omega$', min: .5, max: 2.5, step: .25, v: 1.5, u: 'rad/s' }],
    draw(g) {
      const { W, H, p, c } = g, r = p.r, w = p.w, th = w * g.t, v = r * w, a = r * w * w;
      const cx = 78, cy = H / 2 + 8, R = r * 62, sv = 22, sa = 7;
      g.circle(cx, cy, R, null, c.line, 1.5); g.circle(cx, cy, 2.5, c.ink);
      const x = cx + R * Math.cos(th), y = cy - R * Math.sin(th);
      g.line(cx, cy, x, y, c.mut, 1, [3, 3]);
      g.arrow(x, y, x - v * sv * Math.sin(th), y - v * sv * Math.cos(th), c.a2);
      g.arrow(x, y, x - a * sa * Math.cos(th), y + a * sa * Math.sin(th), c.ng);
      g.circle(x, y, 6, c.fc, c.ink, 1);
      const hx = W - 92, hy = cy, HR = v * sv;
      g.circle(hx, hy, HR, null, c.line, 1.5);
      for (let k = 6; k >= 1; k--) { const t2 = th - k * .35; g.line(hx, hy, hx - HR * Math.sin(t2), hy - HR * Math.cos(t2), c.line, 1); }
      const tx = hx - HR * Math.sin(th), ty = hy - HR * Math.cos(th);
      g.arrow(hx, hy, tx, ty, c.a2);
      g.arrow(tx, ty, tx - a * sa * Math.cos(th), ty + a * sa * Math.sin(th), c.ng);
      g.text('速度の図', hx, 18, { al: 'center', size: 11, col: c.mut }); g.text('位置の図', cx, 18, { al: 'center', size: 11, col: c.mut });
      g.text(`v = rω = ${v.toFixed(2)} m/s`, W / 2, H - 26, { al: 'center', size: 12, col: c.a2, b: 1 });
      g.text(`a = rω² = v²/r = ${a.toFixed(2)} m/s²`, W / 2, H - 8, { al: 'center', size: 12, col: c.ng, b: 1 });
    }
  }, {
    h: 260, cap: '回転する円板（$\\omega$ 一定）の上で、糸で中心につないだ小球を回す。途中で糸が切れると、静止系では接線方向にまっすぐ飛ぶ。回転系（円板の上の人）から見ると、遠心力（赤）とコリオリの力（緑）で曲がりながら外へ逃げていくように見える。',
    params: [{ k: 'vw', l: '0:静止系 1:回転系', min: 0, max: 1, step: 1, v: 0 }],
    init(g) { g.state = { tr: [] }; },
    draw(g) {
      const { W, H, p, c } = g, w = 1.2, R = Math.min(105, H / 2 - 22), r0 = 52, tc = 2.6, cx = W / 2, cy = H / 2 + 6, rot = p.vw === 1, st = g.state;
      const tEnd = tc + Math.sqrt(R * R - r0 * r0) / (w * r0), T = tEnd + 1, t = g.t % T;
      if (t < (st.lt || 0)) st.tr = []; st.lt = t;
      let px, py, vx, vy; const tt = Math.min(t, tEnd);
      if (tt < tc) { px = r0 * Math.cos(w * tt); py = r0 * Math.sin(w * tt); vx = -w * py; vy = w * px; }
      else { const a0 = w * tc, cxp = r0 * Math.cos(a0), cyp = r0 * Math.sin(a0); vx = -w * r0 * Math.sin(a0); vy = w * r0 * Math.cos(a0); px = cxp + vx * (tt - tc); py = cyp + vy * (tt - tc); }
      const ph = rot ? -w * tt : 0, cs = Math.cos(ph), sn = Math.sin(ph);
      const qx = px * cs - py * sn, qy = px * sn + py * cs;
      let wx = vx, wy = vy; if (rot) { const ux = vx + w * py, uy = vy - w * px; wx = ux * cs - uy * sn; wy = ux * sn + uy * cs; }
      const S = (x, y) => [cx + x, cy - y];
      g.circle(cx, cy, R, null, c.ink, 1.5);
      const dph = rot ? 0 : w * tt; for (let k = 0; k < 8; k++) { const an = dph + k * Math.PI / 4; g.line(cx, cy, cx + R * Math.cos(an), cy - R * Math.sin(an), c.line, 1); }
      g.circle(cx, cy, 3, c.ink);
      if (g.dt > 0) st.tr.push([qx, qy]); if (st.tr.length > 400) st.tr.shift();
      g.poly(st.tr.map(q => S(q[0], q[1])), c.mut, 1.5, null, [3, 3]);
      const [bx, by] = S(qx, qy), r = Math.hypot(qx, qy);
      if (t < tc) {
        g.line(cx, cy, bx, by, c.ink, 1.5);
        g.arrow(bx, by, bx - qx / r * 40, by + qy / r * 40, c.a2); g.text('張力', bx - qx / r * 40 + 6, by + qy / r * 40 - 6, { size: 11, col: c.a2 });
        if (rot) { g.arrow(bx, by, bx + qx / r * 40, by - qy / r * 40, c.ng); g.text('遠心力', bx + qx / r * 40 + 4, by - qy / r * 40, { size: 11, col: c.ng }); }
      } else if (rot && t < tEnd) {
        const fc = w * w * .3, kx = 2 * w * wy * .3, ky = -2 * w * wx * .3;
        g.arrow(bx, by, bx + qx * fc, by - qy * fc, c.ng); g.arrow(bx, by, bx + kx, by - ky, c.a3);
        g.text('遠心力', bx + qx * fc + 4, by - qy * fc - 4, { size: 11, col: c.ng }); g.text('コリオリ', bx + kx - 20, by - ky + 16, { size: 11, col: c.a3 });
      }
      if (!rot || t >= tc) g.arrow(bx, by, bx + wx * .45, by - wy * .45, c.ink, 1.5);
      g.circle(bx, by, 7, c.fc, c.ink, 1);
      g.text(rot ? '回転系（円板の上の人）' : '静止系（外の人）', 10, 18, { size: 12, b: 1 });
      g.text(t < tc ? '糸でつながっている' : '糸が切れた', W - 10, 18, { al: 'right', size: 12, col: t < tc ? c.mut : c.ng });
    }
  }, {
    h: 260, cap: '糸（長さ $r$）につけた小球を、最下点で速さ $v_0$ で動かす。最高点までたるまずに回るには $v_0\\ge\\sqrt{5gr}\\approx2.24\\sqrt{gr}$ が必要。足りないと、途中で張力が 0 になって糸がたるみ、放物運動に移る。',
    params: [{ k: 'v', l: '$v_0\\,/\\sqrt{gr}$', min: 1, max: 3, step: .05, v: 2.1 }],
    init(g) { g.state = { ph: 0, w: g.p.v * Math.sqrt(9.8), mode: 0, x: 0, y: 0, vx: 0, vy: 0, tr: [], hold: 0, time: 0 }; },
    draw(g) {
      const { W, H, p, c } = g, G = 9.8, r = 1, st = g.state, sc = Math.min(92, H / 2 - 28), cx = Math.min(W * .37, 130), cy = H / 2 + 4, n = 30, h = g.dt / n;
      let T = 0;
      for (let i = 0; i < n && !st.hold; i++) {
        if (st.mode === 0) {
          const a1 = -G / r * Math.sin(st.ph); st.ph += st.w * h + a1 * h * h / 2; const a2 = -G / r * Math.sin(st.ph); st.w += (a1 + a2) / 2 * h;
          T = r * st.w * st.w + G * Math.cos(st.ph);
          if (T < 0) { st.mode = 1; st.x = r * Math.sin(st.ph); st.y = -r * Math.cos(st.ph); st.vx = r * st.w * Math.cos(st.ph); st.vy = r * st.w * Math.sin(st.ph); st.tf = 0; }
        } else { st.vy -= G * h; st.x += st.vx * h; st.y += st.vy * h; st.tf += h; if (st.tf > .05 && st.x * st.x + st.y * st.y > r * r) st.hold = 1e-9; }
      }
      st.time += g.dt; if (st.mode === 0) T = r * st.w * st.w + G * Math.cos(st.ph);
      if (st.hold) { st.hold += g.dt; if (st.hold > 1.2) { this.init(g); return; } }
      if (st.mode === 0 && st.time > 7) { this.init(g); return; }
      const bx = st.mode ? st.x : r * Math.sin(st.ph), by = st.mode ? st.y : -r * Math.cos(st.ph), X = cx + bx * sc, Y = cy - by * sc;
      if (g.dt > 0) st.tr.push([X, Y]); if (st.tr.length > 300) st.tr.shift();
      g.circle(cx, cy, sc, null, c.line, 1, [3, 3]); g.circle(cx, cy, 3, c.ink);
      g.poly(st.tr, c.mut, 1.2, null, [2, 3]);
      if (st.mode === 0) { g.line(cx, cy, X, Y, c.ink, 1.5); const L = Math.max(0, T / G) * 22; g.arrow(X, Y, X + (cx - X) / sc * L, Y + (cy - Y) / sc * L, c.a2, 2); }
      else { const d = Math.hypot(bx, by) || 1; g.poly([[cx, cy], [cx + bx / d * sc * .5 + 6, cy - by / d * sc * .5 + 6], [X, Y]], c.ink, 1.2); }
      g.circle(X, Y, 7, c.fc, c.ink, 1);
      const tx = W - 10;
      g.text(`v₀ = ${p.v.toFixed(2)}√(gr)`, tx, 22, { al: 'right', size: 12, b: 1 });
      g.text(st.mode ? '糸がたるんだ' : `張力 T = ${(Math.max(0, T / G)).toFixed(2)} mg`, tx, 44, { al: 'right', size: 12, b: 1, col: st.mode ? c.ng : c.a2 });
      g.text(`最高点の速さ²：${(p.v * p.v - 4).toFixed(2)} gr`, tx, H - 44, { al: 'right', size: 11, col: c.mut });
      g.text('（たるまない条件 ≧ 1 gr）', tx, H - 28, { al: 'right', size: 11, col: c.mut });
      g.text(p.v >= Math.sqrt(5) - 1e-9 ? '一周できる' : '一周できない', tx, H - 8, { al: 'right', size: 12, b: 1, col: p.v >= Math.sqrt(5) - 1e-9 ? c.ok : c.ng });
    }
  }],
  b: `
<h4>速さが一定でも加速度がある理由</h4>
<p>等速円運動では速さは変わりませんが、速度の<b>向き</b>が変わり続けます。速度はベクトルなので、向きが変われば加速度があります。位置を $\\vec r=r(\\cos\\omega t,\\ \\sin\\omega t)$ と書いて微分すると</p>
<div class="eq">$\\displaystyle \\vec v=r\\omega(-\\sin\\omega t,\\ \\cos\\omega t)$</div>
<div class="eq">$\\displaystyle \\vec a=-r\\omega^2(\\cos\\omega t,\\ \\sin\\omega t)=-\\omega^2\\vec r$</div>
<div class="key">加速度は $-\\omega^2\\vec r$、つまり<b>中心向き</b>で大きさ $r\\omega^2$。$v=r\\omega$ を使えば $\\dfrac{v^2}{r}=v\\omega$ とも書けます。図で言えば、長さ $v$ の速度ベクトルが角速度 $\\omega$ で回るので、その先端は速さ $v\\omega$ で動き、向きは速度に垂直（中心向き）です。</div>
<sim0>
<p>1周は $2\\pi$ rad なので周期は $T=\\dfrac{2\\pi}{\\omega}$。例：半径 0.50 m、周期 $\\pi$ s なら $\\omega=2.0$ rad/s、$a=0.50\\times2.0^2=2.0$ m/s²。</p>
<p><b>向心力は新しい種類の力ではありません。</b>張力・重力・摩擦力・垂直抗力などの合力の、中心向きの成分のことです。運動方程式は中心方向に $m\\dfrac{v^2}{r}=$（合力の中心成分）と書きます。</p>
<h4>円すい振り子</h4>
<p>糸と鉛直線のなす角 $\\theta$、糸の長さ $L$、半径 $r=L\\sin\\theta$。鉛直方向はつり合い $S\\cos\\theta=mg$、水平方向は運動方程式 $S\\sin\\theta=mr\\omega^2$。割ると $\\omega^2=\\dfrac{g}{L\\cos\\theta}$ なので</p>
<div class="eq">$\\displaystyle T=2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}$</div>
<p>$\\theta\\to0$ で単振り子の周期と一致し、$\\theta\\to90^\\circ$ で $T\\to0$（水平に回すには無限の速さが必要）となり、極限も納得できます。</p>
<h4>鉛直面内の円運動：最高点が勝負</h4>
<p>最高点で糸の張力 $S$ と重力はどちらも中心（下）向きなので $S+mg=m\\dfrac{v_{\\text{上}}^2}{r}$。糸はたるむと引けないので $S\\ge0$、よって $v_{\\text{上}}^2\\ge gr$。張力は速度に常に垂直で仕事をしないので、力学的エネルギー保存が使えて</p>
<div class="eq">$\\displaystyle \\frac12mv_0^2=\\frac12mv_{\\text{上}}^2+mg\\cdot2r$</div>
<p>より $v_0\\ge\\sqrt{5gr}$。最高点で「速さ 0 でよい」と考えるのが典型的な誤りで、それでは途中で糸がたるみます（棒なら押せるので $v_{\\text{上}}\\ge0$、$v_0\\ge2\\sqrt{gr}$ で十分）。</p>
<sim2>
<p>この運動では運動量は保存しません（合力で速度の向きも大きさも変わる）が、力学的エネルギーは保存します（張力は仕事をしない）。</p>
<h4>慣性力：加速する立場から見ると</h4>
<p>加速度 $\\vec A$ で動く乗り物から見た物体の加速度は $\\vec a'=\\vec a-\\vec A$。$m\\vec a=\\vec F$ に代入すると</p>
<div class="eq">$\\displaystyle m\\vec a'=\\vec F+(-m\\vec A)$</div>
<p>乗り物の中では、本物の力に<b>慣性力 $-m\\vec A$</b> を加えれば、ふつうの運動方程式として扱えます。慣性力はどの物体からも受けていないので、反作用の相手がありません。</p>
<ul><li>加速度 $a$ で右へ加速する電車の中のつり下げた小球：慣性力 $ma$ は左向き。つり合いから $\\tan\\theta=\\dfrac ag$ で、糸は<b>後ろ（左）</b>に傾く。</li>
<li>上向き加速度 $a$ のエレベーター：慣性力が下向き $ma$ で、実効的な重力加速度が $g+a$ になる。</li>
<li>回転する円板の上で一緒に回る物体：円板上の人から見ると静止していて、中心から外向きの<b>遠心力</b> $mr\\omega^2$ と静止摩擦力がつり合う。滑らない条件は $mr\\omega^2\\le\\mu mg$、つまり $r\\omega^2\\le\\mu g$。外側ほど先に滑る。</li></ul>
<p>静止系で解くなら「向心力＝摩擦力」、回転系で解くなら「遠心力と摩擦力のつり合い」。式は同じになります。<b>両方を混ぜて遠心力と向心力を二重に数えない</b>ことが大切です。</p>
<sim1>
<div class="uni"><b>回転座標系の運動方程式：</b>一定の角速度 $\\vec\\omega$ で回る座標系では、ベクトルの時間変化が $\\Big(\\dfrac{d}{dt}\\Big)_{\\text{静}}=\\Big(\\dfrac{d}{dt}\\Big)_{\\text{回}}+\\vec\\omega\\times$ と変換されます。これを2回使うと
$\\vec a_{\\text{静}}=\\vec a_{\\text{回}}+2\\vec\\omega\\times\\vec v_{\\text{回}}+\\vec\\omega\\times(\\vec\\omega\\times\\vec r)$。よって回転系では
$m\\vec a_{\\text{回}}=\\vec F-2m\\vec\\omega\\times\\vec v_{\\text{回}}-m\\vec\\omega\\times(\\vec\\omega\\times\\vec r)$。
最後の項が遠心力（回転軸から外向き、大きさ $mr\\omega^2$）、真ん中がコリオリの力（回転系で動く物体にだけはたらき、速度に垂直）です。入試では物体が回転系で静止している場合がほとんどなので、遠心力だけ考えれば済みます。台風の渦の向きやフーコーの振り子は地球の自転によるコリオリの力の例です。</div>
<div class="uni"><b>極座標での加速度：</b>位置を $(r,\\theta)$ で表すと、加速度の動径成分は $a_r=\\ddot r-r\\dot\\theta^2$、角度方向成分は $a_\\theta=r\\ddot\\theta+2\\dot r\\dot\\theta=\\dfrac1r\\dfrac{d}{dt}(r^2\\dot\\theta)$ です。等速円運動（$r$ 一定、$\\dot\\theta=\\omega$）では $a_r=-r\\omega^2$ が出ます。また力が中心向きだけなら $a_\\theta=0$ で $r^2\\dot\\theta$ が一定。これが万有引力の単元で出てくる「面積速度一定」の正体です。</div>
<h4>試験での使い方</h4>
<ul><li>円運動は「中心方向の運動方程式」と「エネルギー保存」の2本立て</li>
<li>糸は $S\\ge0$、面の上は $N\\ge0$ が「離れない」条件</li>
<li>静止系（向心力）か回転系（遠心力でつり合い）か、どちらか一方で書く</li>
<li>慣性力は「加速度と逆向きに $m\\times$ 加速度」。電車の振り子は後ろに傾く</li></ul>`
});

/* ================= 単振動 ================= */
PDEEP.add('m-shm', {
  t: '単振動の周期 $2\\pi\\sqrt{m/k}$ は、なぜ振幅によらないのか',
  sims: [{
    h: 230, cap: '等速円運動（左）を真横から見た影が単振動。影の位置を時間とともに右へ流すと $x$-$t$ グラフ（正弦曲線）になる。速度 $v$ は中心で最大、加速度 $a$ は端で最大で、いつも $x$ と逆向き（矢印はそれぞれの最大値をそろえて描いた）。',
    params: [{ k: 'A', l: '振幅 $A$', min: .5, max: 1, step: .1, v: .8, u: 'm' }, { k: 'w', l: '角振動数 $\\omega$', min: 1, max: 4, step: .5, v: 2, u: 'rad/s' }],
    draw(g) {
      const { W, H, p, c } = g, A = p.A, w = p.w, R = A * 70, cx = 74, cy = H / 2 + 4, gx = 172, ps = 34, th = w * g.t;
      g.circle(cx, cy, R, null, c.line, 1.5); g.circle(cx, cy, 2.5, c.ink);
      const px = cx + R * Math.cos(th), py = cy - R * Math.sin(th), y = cy - R * Math.sin(th);
      g.line(cx, cy, px, py, c.mut, 1); g.circle(px, py, 6, c.fc, c.ink, 1);
      g.line(gx, cy - 75, gx, cy + 75, c.mut, 1); g.line(gx, cy, W - 8, cy, c.mut, 1);
      g.line(px, py, gx, y, c.mut, 1, [3, 3]);
      const pts = []; for (let X = gx; X <= W - 8; X += 2) { const t2 = g.t - (X - gx) / ps; if (t2 < 0) break; pts.push([X, cy - R * Math.sin(w * t2)]); }
      g.poly(pts, c.fc, 2);
      g.circle(gx, y, 6, c.acc, c.ink, 1);
      const kv = 50 * A, ka = 50 * A;
      g.arrow(gx - 26, y, gx - 26, y - kv * Math.cos(th), c.a2); g.text('v', gx - 38, y + 4, { size: 12, col: c.a2, b: 1 });
      g.arrow(gx - 12, y, gx - 12, y + ka * Math.sin(th), c.ng); g.text('a', gx - 6, y + 14, { size: 12, col: c.ng, b: 1 });
      g.text(`T = 2π/ω = ${(2 * Math.PI / w).toFixed(2)} s`, 10, 18, { size: 12, b: 1 });
      g.text(`最大の速さ Aω = ${(A * w).toFixed(2)} m/s`, 10, H - 24, { size: 12, col: c.a2 });
      g.text(`最大の加速度 Aω² = ${(A * w * w).toFixed(2)} m/s²`, 10, H - 7, { size: 12, col: c.ng });
      g.text('x', gx + 4, cy - 66, { size: 11, col: c.mut }); g.text('t', W - 14, cy - 4, { size: 11, col: c.mut });
    }
  }, {
    h: 240, cap: '同じばね・同じおもりを、水平（左）と鉛直（右）で振動させる。鉛直では重力でつり合いの位置が $\\frac{mg}{k}$ 下がるが、そこを中心に同じ周期で振動する。振幅を変えても周期は変わらず、最大の速さが振幅に比例して変わるだけ。',
    params: [{ k: 'A', l: '振幅 $A$', min: .1, max: .5, step: .05, v: .3, u: 'm' }],
    draw(g) {
      const { W, H, p, c } = g, T = 1.6, w = 2 * Math.PI / T, A = p.A, d = A * 150 * Math.cos(w * g.t);
      const fy = 150, xe = 122, bs = 28;
      g.line(14, fy - 50, 14, fy, c.ink, 3); g.line(14, fy, W - 96, fy, c.ink, 1.5);
      spring(g, 14, fy - bs / 2, xe + d - bs / 2, fy - bs / 2, 8, 7, c.ink); g.rect(xe + d - bs / 2, fy - bs, bs, bs, c.fc, c.ink);
      g.line(xe, fy - bs - 14, xe, fy + 8, c.mut, 1, [3, 3]); g.text('中心', xe, fy + 22, { al: 'center', size: 11, col: c.mut });
      const xv = W - 52, yn = 46, ye = 88;
      g.line(xv - 26, 12, xv + 26, 12, c.ink, 3);
      spring(g, xv, 12, xv, ye + d, 8, 7, c.ink); g.rect(xv - bs / 2, ye + d, bs, bs, c.fc, c.ink);
      g.line(xv - 40, yn, xv - 16, yn, c.mut, 1, [3, 3]); g.text('自然長', xv - 42, yn + 4, { al: 'right', size: 11, col: c.mut });
      g.line(xv - 40, ye, xv - 16, ye, c.ng, 1, [3, 3]); g.text('つり合い', xv - 42, ye + 4, { al: 'right', size: 11, col: c.ng });
      g.text(`経過 ${g.t.toFixed(1)} s ＝ ${(g.t / T).toFixed(1)} 周期`, 10, 22, { size: 12 });
      g.text('周期 T = 2π√(m/k) = 1.60 s（両方同じ）', 10, H - 30, { size: 12, b: 1 });
      g.text(`最大の速さ Aω（振幅に比例）：${(A * w).toFixed(2)} m/s`, 10, H - 10, { size: 12, col: c.a2 });
    }
  }, {
    h: 260, cap: '長さ 1 m の振り子を角 $\\theta_0$ から放す（実線は正確な運動、点線は $\\sin\\theta\\approx\\theta$ と近似した単振動）。振れ幅が小さいと両者は重なるが、大きくすると復元力が弱まって周期が長くなる。',
    params: [{ k: 'th0', l: '振れ幅 $\\theta_0$', min: 5, max: 150, step: 5, v: 30, u: '°' }],
    init(g) { g.state = { th: g.p.th0 * D2R, w: 0 }; },
    draw(g) {
      const { W, H, p, c } = g, G = 9.8, w0 = Math.sqrt(G), st = g.state, n = 20, h = g.dt / n, th0 = p.th0 * D2R;
      for (let i = 0; i < n; i++) { const a1 = -G * Math.sin(st.th); st.th += st.w * h + a1 * h * h / 2; const a2 = -G * Math.sin(st.th); st.w += (a1 + a2) / 2 * h; }
      let a = 1, b = Math.cos(th0 / 2); for (let i = 0; i < 25; i++) { const m = (a + b) / 2; b = Math.sqrt(a * b); a = m; }
      const T0 = 2 * Math.PI / w0, T = T0 / a, px = W / 2, py = 96, L = 92;
      const tg = th0 * Math.cos(w0 * g.t), gx = px + L * Math.sin(tg), gy = py + L * Math.cos(tg);
      g.line(px - 40, py, px + 40, py, c.ink, 2);
      g.ctx.save(); g.ctx.strokeStyle = c.line; g.ctx.setLineDash([2, 3]); g.ctx.beginPath(); g.ctx.arc(px, py, L, Math.PI / 2 - th0, Math.PI / 2 + th0); g.ctx.stroke(); g.ctx.restore();
      g.line(px, py, gx, gy, c.mut, 1, [4, 3]); g.circle(gx, gy, 8, null, c.mut, 1.5);
      const bx = px + L * Math.sin(st.th), by = py + L * Math.cos(st.th);
      g.line(px, py, bx, by, c.ink, 1.5); g.circle(bx, by, 8, c.fc, c.ink, 1);
      g.text(`θ = ${(st.th / D2R).toFixed(0)}°（点線：近似 ${(tg / D2R).toFixed(0)}°）`, 10, 18, { size: 12 });
      g.text(`公式 T₀ = 2π√(L/g) = ${T0.toFixed(2)} s`, 10, H - 42, { size: 12 });
      g.text(`実際の周期 T = ${T.toFixed(2)} s（T₀ の ${(T / T0).toFixed(3)} 倍）`, 10, H - 24, { size: 12, b: 1 });
      g.text(`近似式 1 + θ₀²/16 = ${(1 + th0 * th0 / 16).toFixed(3)}`, 10, H - 6, { size: 12, col: c.mut });
    }
  }],
  b: `
<h4>単振動は等速円運動の「影」</h4>
<p>半径 $A$ の円周上を角速度 $\\omega$ で回る点を真横から見ると、影は $x=A\\sin(\\omega t+\\phi)$ と往復します。影の速度・加速度は、円運動の速度（大きさ $A\\omega$）・加速度（大きさ $A\\omega^2$、中心向き）の成分なので</p>
<div class="eq">$\\displaystyle v=A\\omega\\cos(\\omega t+\\phi)$</div>
<div class="eq">$\\displaystyle a=-A\\omega^2\\sin(\\omega t+\\phi)=-\\omega^2x$</div>
<p>速さの最大値は $A\\omega$（中心を通るとき）、加速度の大きさの最大値は $A\\omega^2$（両端）。加速度は常に $x$ と逆向きなので、$x$-$t$ グラフで<b>加速度が正の向きに最大になるのは $x$ が最も負の点（グラフの谷）</b>です。速度はグラフの傾きで、山と谷では 0 です。</p>
<sim0>
<h4>周期が振幅によらない理由</h4>
<p>ばね振り子の運動方程式は $m\\ddot x=-kx$。これを $a=-\\omega^2x$ と比べると $\\omega=\\sqrt{\\dfrac km}$ なので</p>
<div class="eq">$\\displaystyle T=\\frac{2\\pi}{\\omega}=2\\pi\\sqrt{\\frac mk}$</div>
<div class="key">復元力が<b>変位に比例</b>するのが決め手です。振幅を2倍にすると、どの瞬間も力が2倍 → 加速度も2倍。進む距離も2倍、速さも2倍になるので、運動全体が「2倍に拡大したコピー」になり、1往復の時間は変わりません。もし力が $x^3$ に比例していたら、振幅によって周期が変わってしまいます。</div>
<p>次元で見ても、$\\dfrac mk$ の単位は $\\dfrac{\\mathrm{kg}}{\\mathrm{N/m}}=\\mathrm{s^2}$ で、時間を作れる組み合わせは $\\sqrt{m/k}$ しかありません。例：$m=0.50$ kg、$k=50$ N/m なら $\\sqrt{m/k}=0.10$ s で $T=2\\times3.14\\times0.10=0.63$ s。</p>
<p>振幅を2倍にすると、周期は同じで最大の速さ $A\\omega$ は2倍です。速さは途中の位置でも、エネルギー保存 $\\frac12mv^2+\\frac12kx^2=\\frac12kA^2$ から $v=\\omega\\sqrt{A^2-x^2}$ と出せます。</p>
<h4>鉛直ばねでも周期は同じ</h4>
<p>つり合いの位置（伸び $d=\\dfrac{mg}{k}$）からの変位を $x$（下向き正）とすると、$m\\ddot x=mg-k(d+x)=-kx$。<b>重力は振動の中心をずらすだけ</b>で、復元力の比例定数は $k$ のままです。斜面上のばね、ばねの上の板に粘土が乗る問題も同じで、合体後は質量 $M+m$、中心が $\\dfrac{mg}{k}$ 下がった単振動になり、$T=2\\pi\\sqrt{\\dfrac{M+m}{k}}$ です。</p>
<sim1>
<div class="uni"><b>微分方程式 $\\ddot x=-\\omega^2x$ を解く：</b>$x=e^{\\lambda t}$ を代入すると $\\lambda^2=-\\omega^2$、$\\lambda=\\pm i\\omega$。オイラーの公式 $e^{i\\omega t}=\\cos\\omega t+i\\sin\\omega t$ から、一般解は
$x=C_1\\cos\\omega t+C_2\\sin\\omega t=A\\sin(\\omega t+\\phi)$。
2階の微分方程式の解は、初期条件（$x(0)=x_0$, $v(0)=v_0$）の2つで1通りに決まり、$C_1=x_0$, $C_2=\\dfrac{v_0}{\\omega}$、振幅は $A=\\sqrt{x_0^2+(v_0/\\omega)^2}$。粘土が合体した直後のように「中心からずれた位置で速さをもつ」場合の振幅はこれで求まります。
<br><b>位相空間：</b>横軸 $x$、縦軸 $\\dfrac{v}{\\omega}$ にとると、エネルギー保存 $\\frac12mv^2+\\frac12kx^2=E$ は半径 $A$ の円になり、状態はこの円を角速度 $\\omega$ で回ります。「単振動は等速円運動の影」の、もう一つの意味です。</div>
<h4>単振り子：なぜ「微小振動」なのか</h4>
<p>糸の長さ $L$、鉛直からの角 $\\theta$。おもりの接線方向の運動方程式は</p>
<div class="eq">$\\displaystyle mL\\ddot\\theta=-mg\\sin\\theta$</div>
<p>$\\sin\\theta$ は $\\theta$ に比例しないので、このままでは単振動ではありません。$\\theta$ が小さいとき $\\sin\\theta\\approx\\theta$（0.1 rad で誤差 0.17%）と近似すると $\\ddot\\theta=-\\dfrac gL\\theta$ となり</p>
<div class="eq">$\\displaystyle T=2\\pi\\sqrt{\\frac Lg}$</div>
<p>重力も慣性も $m$ に比例して打ち消すので、周期は<b>質量によりません</b>。振れ幅を大きくすると $\\sin\\theta<\\theta$ の分だけ復元力が弱まり、周期は長くなります。</p>
<sim2>
<div class="uni"><b>どんな力でも「谷の底」の近くは単振動：</b>位置エネルギー $U(x)$ が $x_0$ で極小なら、テイラー展開で $U'(x_0)=0$ なので
$U(x)\\approx U(x_0)+\\frac12U''(x_0)(x-x_0)^2$。
これはばね定数 $k=U''(x_0)$ のばねと同じ形なので、$\\omega=\\sqrt{U''(x_0)/m}$ の単振動になります。振り子では弧の長さ $s=L\\theta$ について $U=mgL(1-\\cos\\theta)\\approx\\dfrac{mg}{2L}s^2$、つまり $k=\\dfrac{mg}{L}$ で、$T=2\\pi\\sqrt{L/g}$ が出ます。単振動が物理のあらゆるところに出てくる理由はこれです。
<br>振れ幅 $\\theta_0$ が大きいときの正確な周期は楕円積分で表され、$T\\approx2\\pi\\sqrt{\\dfrac Lg}\\Big(1+\\dfrac{\\theta_0^2}{16}\\Big)$ と近似できます。</div>
<h4>加速する乗り物の中の振り子</h4>
<p>上向き加速度 $a$ のエレベーター内では、慣性力 $ma$（下向き）が重力に加わり、実効的な重力加速度が $g+a$ になるので $T=2\\pi\\sqrt{\\dfrac{L}{g+a}}$。月面（$g$ が $\\frac16$）では周期が $\\sqrt6\\approx2.4$ 倍です。</p>
<h4>振り子で $g$ を測る実験</h4>
<ul><li>ストップウォッチは<b>最下点</b>を通過する瞬間に押す。最下点は最も速く通過するので、通過の瞬間がはっきり決まる（端では止まりかけて、いつ折り返したか分かりにくい）。</li>
<li>10往復の時間を測って10で割る。押すタイミングのずれは1回の測定でほぼ同じなので、10往復分を測れば周期1回あたりの誤差は $\\frac1{10}$ になる。</li>
<li>$T^2=\\dfrac{4\\pi^2}{g}L$ なので、縦軸 $T^2$、横軸 $L$ のグラフが原点を通る直線になる。傾き 4.04 なら $g=\\dfrac{4\\pi^2}{4.04}=\\dfrac{4\\times9.87}{4.04}\\approx9.77$ m/s²。</li>
<li>$L$ を球の半径 $r$ だけ短く記録すると、$T^2=\\dfrac{4\\pi^2}{g}(L_{\\text{記録}}+r)$ なので直線は平行移動するだけ（原点を通らない）。<b>傾きは変わらず、$g$ は正しく求まる</b>。</li></ul>
<p>壁に固定したばねで振動する物体は、ばねの力（外力）で速度が変わり続けるので運動量は保存しませんが、弾性力は保存力なので力学的エネルギーは保存します。</p>
<h4>試験での使い方</h4>
<ul><li>運動方程式を $ma=-K(x-x_0)$ の形にできたら単振動。$\\omega=\\sqrt{K/m}$、中心は $x_0$</li>
<li>重力などの一定の力は中心をずらすだけ。周期は変わらない</li>
<li>振幅は「中心からの最大のずれ」。速さが 0 の点が端</li>
<li>振り子は $g$ を実効重力加速度に置き換える（エレベーター・電車）</li></ul>`
});

/* ================= 万有引力 ================= */
PDEEP.add('m-grav', {
  t: '万有引力の法則から、ケプラーの法則や宇宙速度はなぜ導けるのか',
  sims: [{
    h: 260, cap: '万有引力だけを受ける衛星の軌道を数値計算で描く。$k$ は打ち出す速さと円軌道の速さの比。色分けした扇形は等しい時間ごとに太陽と惑星を結ぶ線が掃く面積で、すべて等しい（第2法則）。$k=1$ で円、$k\\ge\\sqrt2$ で無限遠へ飛び去る。',
    params: [{ k: 'k', l: '速さの比 $k$', min: .6, max: 1.3, step: .05, v: 1.2 }],
    init(g) {
      const k = g.p.k, a = 1 / (2 - k * k), T = 2 * Math.PI * a ** 1.5, N = 4000, dt = T / N, pts = [];
      let x = 1, y = 0, vx = 0, vy = k, r3 = 1, ax = -1, ay = 0;
      for (let i = 0; i <= N; i++) { pts.push([x, y, vx, vy]); x += vx * dt + ax * dt * dt / 2; y += vy * dt + ay * dt * dt / 2; r3 = Math.hypot(x, y) ** 3; const bx = -x / r3, by = -y / r3; vx += (ax + bx) / 2 * dt; vy += (ay + by) / 2 * dt; ax = bx; ay = by; }
      g.state = { pts, T, a, N };
    },
    draw(g) {
      const { W, H, p, c } = g, k = p.k, st = g.state, e = Math.abs(k * k - 1), ro = k * k / (2 - k * k), b = st.a * Math.sqrt(1 - e * e);
      const sc = Math.min((W - 30) / (1 + ro), (H - 54) / (2 * b)), left = (W - (1 + ro) * sc) / 2, sx = left + ro * sc, sy = 40 + (H - 46) / 2;
      const S = q => [sx + q[0] * sc, sy - q[1] * sc], P = st.pts, N = st.N, ns = 12;
      const fr = (g.t / 7) % 1, idx = Math.floor(fr * N), cur = Math.floor(fr * ns);
      for (let j = 0; j <= cur; j++) {
        const i0 = Math.floor(j * N / ns), i1 = j < cur ? Math.floor((j + 1) * N / ns) : idx, pg = [[sx, sy]];
        for (let i = i0; i <= i1; i += 8) pg.push(S(P[i])); pg.push(S(P[i1]));
        fillA(g, pg, j % 2 ? c.acc : c.a2, .3);
      }
      g.poly(P.filter((_, i) => i % 10 === 0).map(S), c.mut, 1.2, null, [3, 3]);
      g.circle(sx, sy, 9, c.acc, c.ink, 1);
      const q = P[idx], [X, Y] = S(q), r = Math.hypot(q[0], q[1]), v = Math.hypot(q[2], q[3]);
      g.arrow(X, Y, X + q[2] * 30, Y - q[3] * 30, c.ink, 1.5); g.circle(X, Y, 5, c.fc, c.ink, 1);
      g.text(`r = ${r.toFixed(2)} r₀　v = ${v.toFixed(2)} v_c`, 10, 16, { size: 12 });
      g.text(`r × v⊥ = ${(q[0] * q[3] - q[1] * q[2]).toFixed(3)}（一定）`, 10, 33, { size: 12, b: 1 });
      g.text(`E = ${(v * v / 2 - 1 / r).toFixed(3)}（一定）`, W - 10, 16, { al: 'right', size: 12, col: c.mut });
    }
  }, {
    h: 240, cap: '円軌道の半径 $r$（地球半径 $R$ 単位）を変える。単位は $\\frac{GMm}{R}$。$K=-\\frac U2$、$E=-K$ なので、高い軌道ほど力学的エネルギーは大きく（0 に近く）、運動エネルギーは小さい。周期は $r^{3/2}$ に比例。',
    params: [{ k: 'r', l: '軌道半径 $r/R$', min: 1, max: 5, step: .5, v: 2 }],
    draw(g) {
      const { W, H, p, c } = g, r = p.r, ex = 98, ey = H / 2 + 4, Re = 16, an = 2 * Math.PI * g.t / (1.6 * r ** 1.5);
      g.circle(ex, ey, Re * r, null, c.line, 1.2, [3, 3]); g.circle(ex, ey, Re, c.a2, c.ink, 1);
      const sxp = ex + Re * r * Math.cos(an), syp = ey - Re * r * Math.sin(an); g.circle(sxp, syp, 5, c.acc, c.ink, 1);
      g.arrow(sxp, syp, sxp - 22 / Math.sqrt(r) * Math.sin(an), syp - 22 / Math.sqrt(r) * Math.cos(an), c.ink, 1.5);
      const K = 1 / (2 * r), U = -1 / r, E = -1 / (2 * r), y0 = 92, sc = 110, x0 = W - 126, bw = 26;
      g.line(x0 - 6, y0, W - 6, y0, c.mut, 1); g.text('0', x0 - 10, y0 + 4, { al: 'right', size: 11, col: c.mut });
      [[K, 'K', c.acc], [U, 'U', c.a3], [E, 'E', c.a4]].forEach(([v, l, col], i) => {
        const x = x0 + i * 40; g.rect(x, v > 0 ? y0 - v * sc : y0, bw, Math.abs(v) * sc, col);
        g.text(l, x + bw / 2, v > 0 ? y0 - v * sc - 5 : y0 - 5, { al: 'center', size: 12, b: 1, col });
        g.text((v > 0 ? '+' : '') + v.toFixed(2), x + bw / 2, v > 0 ? y0 + 14 : y0 - v * sc + 14, { al: 'center', size: 11 });
      });
      g.text(`速さ ${(7.9 / Math.sqrt(r)).toFixed(1)} km/s`, 10, 18, { size: 12, b: 1 });
      g.text(`周期 ${Math.round(84.4 * r ** 1.5)} 分`, 10, 36, { size: 12, b: 1 });
      g.text('（地球のまわり）', 10, H - 8, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>万有引力と重力加速度</h4>
<p>質量 $M$, $m$ の2物体が距離 $r$ だけ離れていると、引力 $F=\\dfrac{GMm}{r^2}$ がはたらきます。地表では万有引力が重力そのものなので $mg=\\dfrac{GMm}{R^2}$、つまり</p>
<div class="eq">$\\displaystyle GM=gR^2$</div>
<p>問題で $G$ や $M$ が与えられないとき、この置き換えを使います。地表から高さ $R$（中心から $2R$）では、重力加速度は距離の2乗に反比例して $\\dfrac g4$ です。</p>
<div class="uni"><b>地球を中心の1点とみなしてよい理由（ガウスの法則）：</b>重力場 $\\vec g$ について、閉曲面を貫く「流束」は中の質量だけで決まり、$\\oint\\vec g\\cdot d\\vec A=-4\\pi GM_{\\text{内}}$ が成り立ちます（電場のガウスの法則と同じ形）。地球が球対称なら、半径 $r$ の球面上で $g$ の大きさは一定で中心向きなので $g\\cdot4\\pi r^2=4\\pi GM$、すなわち $g=\\dfrac{GM}{r^2}$。全質量が中心に集まったときと同じになります。</div>
<h4>円軌道：向心力が万有引力</h4>
<div class="eq">$\\displaystyle m\\frac{v^2}{r}=\\frac{GMm}{r^2}\\ \\Rightarrow\\ v=\\sqrt{\\frac{GM}{r}}$</div>
<p>地表すれすれ（$r=R$）なら $v=\\sqrt{gR}\\approx7.9$ km/s（第一宇宙速度）。周期は $T=\\dfrac{2\\pi r}{v}=2\\pi\\sqrt{\\dfrac{r^3}{GM}}$ なので $T^2\\propto r^3$。これが円軌道でのケプラーの第3法則で、半径を4倍にすると周期は $4^{3/2}=8$ 倍です。</p>
<p><b>人工衛星の中の無重量状態</b>は、重力がなくなったからではありません（高度 400 km でも重力は地表の約 9 割）。衛星も中の人も物も、同じ加速度 $\\dfrac{GM}{r^2}$ で一緒に「落ち続けて」いる（自由落下）ので、互いに押し合う力が要らないのです。衛星とともに回る立場から見れば、重力と遠心力がつり合っていると言っても同じことです。</p>
<h4>位置エネルギー $-\\frac{GMm}{r}$ の根拠</h4>
<p>位置エネルギーは「その点から基準点まで動く間に、力がする仕事」です。基準を無限遠にとると、引力は中心向きなので外へ動くと負の仕事をし</p>
<div class="eq">$\\displaystyle U(r)=-\\int_r^{\\infty}\\frac{GMm}{r'^2}dr'=-\\frac{GMm}{r}$</div>
<p>負になるのは、無限遠へ行くまでに引力に逆らう必要があるからです。地表付近では $U(R+h)-U(R)\\approx\\dfrac{GMm}{R^2}h=mgh$ となり、おなじみの式に戻ります。</p>
<p><b>脱出速度：</b>無限遠に（速さ 0 以上で）届くには $\\frac12mv^2-\\dfrac{GMm}{R}\\ge0$。よって $v\\ge\\sqrt{\\dfrac{2GM}{R}}=\\sqrt{2gR}\\approx11.2$ km/s（第二宇宙速度）で、第一宇宙速度のちょうど $\\sqrt2$ 倍です。</p>
<p><b>円軌道のエネルギー：</b>$K=\\dfrac12mv^2=\\dfrac{GMm}{2r}=-\\dfrac U2$、よって $E=K+U=-\\dfrac{GMm}{2r}$。半径を大きくすると $E$ は増え（0 に近づき）、$K$ は減ります。高い軌道へ移るにはエネルギーを加える必要があるのに、移った後は遅くなる、というのはこのためです。</p>
<sim1>
<h4>ケプラーの第2法則：面積速度一定はなぜか</h4>
<div class="key">万有引力は常に太陽の方向（中心力）なので、太陽のまわりの力のモーメントが 0 です。$\\dfrac{d}{dt}(\\vec r\\times\\vec v)=\\vec v\\times\\vec v+\\vec r\\times\\dfrac{\\vec F}{m}=\\vec0$（どちらも平行なベクトルの外積）なので、角運動量 $\\vec L=m\\vec r\\times\\vec v$ が保存します。短い時間 $\\Delta t$ に掃く三角形の面積は $\\frac12|\\vec r\\times\\vec v|\\Delta t$ なので、面積速度 $\\dfrac{L}{2m}$ が一定になります。</div>
<p>近日点・遠日点では速度が動径に垂直なので、$r_1v_1=r_2v_2$ から $v_2=\\dfrac{r_1}{r_2}v_1$。遠いほど遅く動きます。</p>
<sim0>
<p>楕円軌道では、第3法則の $r$ を<b>半長軸</b> $a=\\dfrac{r_{\\text{近}}+r_{\\text{遠}}}{2}$ に置きかえます。例えば近地点 $r$、遠地点 $3r$ の楕円は $a=2r$ なので、周期は円軌道（半径 $r$）の $2^{3/2}=2\\sqrt2$ 倍。エネルギーも $E=-\\dfrac{GMm}{2a}$ と、半長軸だけで決まります。</p>
<p>楕円軌道の惑星では、引力（外力）で速度が変わるので運動量は保存しませんが、引力は保存力なので力学的エネルギーは保存し、さらに角運動量（面積速度）も保存します。</p>
<div class="uni"><b>第1法則（楕円軌道）を保存則から：</b>速度を動径方向 $\\dot r$ と垂直方向 $\\dfrac{L}{mr}$ に分けると、エネルギーは
$E=\\dfrac12m\\dot r^2+\\dfrac{L^2}{2mr^2}-\\dfrac{GMm}{r}$。
後ろ2項をまとめた $U_{\\text{eff}}(r)=\\dfrac{L^2}{2mr^2}-\\dfrac{GMm}{r}$（有効ポテンシャル）は、近くでは遠心力の項で急上昇し、遠くでは引力の項で 0 に近づく「谷」の形です。$\\frac12m\\dot r^2\\ge0$ なので運動は $E\\ge U_{\\text{eff}}$ の範囲に限られ、$E<0$ なら $r$ は近日点と遠日点の間を往復（楕円）、$E$ が谷底なら円、$E\\ge0$ なら無限遠へ飛び去ります。軌道の式を解くと $r=\\dfrac{l}{1+\\varepsilon\\cos\\theta}$（円錐曲線）となり、$\\varepsilon<1$ が楕円です。
<br>さらに、楕円の面積 $\\pi ab$ を面積速度 $\\dfrac{L}{2m}$ で割ると周期になり、整理すると $T^2=\\dfrac{4\\pi^2}{GM}a^3$（第3法則）が出ます。</div>
<h4>試験での使い方</h4>
<ul><li>円軌道は $m\\dfrac{v^2}{r}=\\dfrac{GMm}{r^2}$ の1本。$GM=gR^2$ で置き換える</li>
<li>楕円軌道は「面積速度一定（近・遠点で $rv$ 一定）」と「エネルギー保存」の連立</li>
<li>周期は $T^2\\propto a^3$（楕円は半長軸）</li>
<li>脱出は「無限遠で $E\\ge0$」。位置エネルギーの符号（負）に注意</li></ul>`
});

/* ================= 剛体のつり合い ================= */
PDEEP.add('m-rigid', {
  t: '剛体のつり合いには、なぜ力のつり合いに加えてモーメントのつり合いが必要なのか',
  sims: [{
    h: 220, cap: '軽い棒（長さ 1 m）の両端におもりをつるし、支点の位置を動かす。左回りと右回りのモーメントが等しくなると棒は水平のまま止まる。重いほうに近い点で支えればよい。',
    params: [{ k: 'm1', l: '左の質量 $m_1$', min: 1, max: 5, step: 1, v: 3, u: 'kg' }, { k: 'm2', l: '右の質量 $m_2$', min: 1, max: 5, step: 1, v: 1, u: 'kg' }, { k: 'x', l: '支点（左端から）', min: .05, max: .95, step: .05, v: .5, u: 'm' }],
    init(g) { g.state = { a: 0, w: 0 }; },
    draw(g) {
      const { W, p, c } = g, G = 9.8, m1 = p.m1, m2 = p.m2, x = p.x, st = g.state, n = 10, h = g.dt / n, Lp = W - 70, sx = 35 + x * Lp, sy = 96;
      const tq = G * (m1 * x - m2 * (1 - x)), I = m1 * x * x + m2 * (1 - x) * (1 - x);
      for (let i = 0; i < n; i++) { st.w += (tq * Math.cos(st.a) / I - 3 * st.w) * h; st.a += st.w * h; if (Math.abs(st.a) > .22) { st.a = Math.sign(st.a) * .22; st.w = 0; } }
      const ca = Math.cos(st.a), sa = Math.sin(st.a), lx = sx - x * Lp * ca, ly = sy + x * Lp * sa, rx = sx + (1 - x) * Lp * ca, ry = sy - (1 - x) * Lp * sa;
      g.poly([[sx, sy], [sx - 12, sy + 22], [sx + 12, sy + 22]], c.ink, 1.5, c.line);
      g.line(lx, ly, rx, ry, c.ink, 4);
      const s1 = 14 + 5 * Math.sqrt(m1), s2 = 14 + 5 * Math.sqrt(m2);
      g.line(lx, ly, lx, ly + 30, c.ink, 1); g.rect(lx - s1 / 2, ly + 30, s1, s1, c.a2, c.ink);
      g.line(rx, ry, rx, ry + 30, c.ink, 1); g.rect(rx - s2 / 2, ry + 30, s2, s2, c.acc, c.ink);
      g.text(m1 + ' kg', lx, ly + 44 + s1, { al: 'center', size: 11 }); g.text(m2 + ' kg', rx, ry + 44 + s2, { al: 'center', size: 11 });
      const N1 = m1 * G * x, N2 = m2 * G * (1 - x), bal = Math.abs(N1 - N2) < 1e-6;
      g.text(`左回り m₁g·x = ${N1.toFixed(1)} N·m`, 10, 18, { size: 12, col: c.a2, b: 1 });
      g.text(`右回り m₂g·(1−x) = ${N2.toFixed(1)} N·m`, 10, 36, { size: 12, col: c.acc, b: 1 });
      g.text(bal ? 'つり合っている' : `つり合う支点 x = m₂/(m₁+m₂) = ${(m2 / (m1 + m2)).toFixed(2)} m`, 10, g.H - 8, { size: 12, b: bal, col: bal ? c.ok : c.mut });
    }
  }, {
    h: 250, cap: 'なめらかな壁とあらい床に立てかけた一様な棒。必要な摩擦力 $f=\\frac{mg}{2\\tan\\theta}$ は棒を寝かせるほど大きくなり、最大摩擦力 $\\mu mg$（点線）を超えると滑る。',
    params: [{ k: 'th', l: '床との角 $\\theta$', min: 20, max: 80, step: 1, v: 55, u: '°' }, { k: 'mu', l: '静止摩擦係数 $\\mu$', min: .1, max: 1, step: .05, v: .4 }],
    draw(g) {
      const { W, H, p, c } = g, th = p.th * D2R, mu = p.mu, f = 1 / (2 * Math.tan(th)), ok = f <= mu + 1e-9, wx = W - 30, fy = H - 26, L = Math.min(190, H - 50), F = 66;
      let tv = th; if (!ok) { const t = g.t % 2.6; tv = Math.max(0, th - .55 * t * t); }
      const bx = wx - L * Math.cos(tv), ty = fy - L * Math.sin(tv), mx = (bx + wx) / 2, my = (fy + ty) / 2;
      g.line(wx, 10, wx, fy, c.ink, 2); g.line(10, fy, wx, fy, c.ink, 2);
      for (let y = 16; y < fy; y += 10) g.line(wx, y, wx + 6, y - 6, c.mut, 1); for (let x = 16; x < wx; x += 10) g.line(x, fy, x - 6, fy + 6, c.mut, 1);
      g.line(bx, fy, wx, ty, c.fc, 6);
      if (ok) {
        g.arrow(mx, my, mx, my + F, c.a3); g.text('mg', mx + 4, my + F, { size: 12, col: c.a3, b: 1 });
        g.arrow(bx, fy, bx, fy - F, c.a2); g.text('N', bx - 14, fy - F + 8, { size: 12, col: c.a2, b: 1 });
        g.line(bx, fy + 6, bx + mu * F, fy + 6, c.ok, 1.5, [3, 3]);
        g.arrow(bx, fy, bx + f * F, fy, c.acc); g.text('f', bx + f * F / 2, fy - 6, { size: 12, col: c.acc, b: 1 });
        g.arrow(wx, ty, wx - f * F, ty, c.acc); g.text('R', wx - f * F - 14, ty + 4, { size: 12, col: c.acc, b: 1 });
      }
      g.text(`必要な摩擦 f = mg/(2tanθ) = ${f.toFixed(2)} mg`, 10, 18, { size: 12 });
      g.text(`最大摩擦 μN = ${mu.toFixed(2)} mg`, 10, 36, { size: 12, col: c.ok });
      g.text(ok ? '静止できる' : '滑る！', 10, 56, { size: 13, b: 1, col: ok ? c.ok : c.ng });
      g.text(`滑らない条件 θ ≧ ${(Math.atan(1 / (2 * mu)) / D2R).toFixed(1)}°`, 10, 74, { size: 12, col: c.mut });
    }
  }, {
    h: 250, cap: 'あらい板の上の直方体（斜面方向の幅 $a$、高さ $b$）。板を少しずつ傾けると、垂直抗力 $N$ の作用点が下の辺へ移っていく。作用点が辺に達する $\\tan\\theta=\\frac ab$ で倒れ、摩擦が限界になる $\\tan\\theta=\\mu$ で滑る。早いほうが起こる。',
    params: [{ k: 'ab', l: '幅と高さの比 $a/b$', min: .3, max: 1.5, step: .1, v: .6 }, { k: 'mu', l: '静止摩擦係数 $\\mu$', min: .2, max: 1, step: .05, v: .8 }],
    draw(g) {
      const { W, H, p, c } = g, ab = p.ab, mu = p.mu, rate = 8, thT = Math.atan(ab) / D2R, thS = Math.atan(mu) / D2R, tip = thT <= thS, ev = Math.min(thT, thS);
      const te = ev / rate, t = g.t % (te + 2.6), s = Math.max(0, t - te), th = Math.min(rate * t, ev) * D2R;
      const ox = 16, oy = H - 20, Lp = W - 30, ux = Math.cos(th), uy = -Math.sin(th), nx = -Math.sin(th), ny = -Math.cos(th), bp = 64, ap = ab * 64;
      g.line(ox, oy, ox + Lp * ux, oy + Lp * uy, c.ink, 2); g.line(ox, oy, ox + Lp, oy, c.mut, 1);
      let s0 = Lp * .55; if (!tip && s > 0) s0 = Math.max(ap / 2, s0 - .5 * 9.8 * (Math.sin(th) - .8 * mu * Math.cos(th)) * s * s * 60);
      const Px = ox + s0 * ux, Py = oy + s0 * uy;
      let cn = [[-ap / 2, 0], [ap / 2, 0], [ap / 2, bp], [-ap / 2, bp]].map(([u, v]) => [Px + u * ux + v * nx, Py + u * uy + v * ny]);
      let G = [Px + bp / 2 * nx, Py + bp / 2 * ny];
      if (tip && s > 0) {
        const ps = -Math.min(1.75, 1.6 * s * s), ex = cn[0][0], ey = cn[0][1], R = q => { const dx = q[0] - ex, dy = q[1] - ey; return [ex + dx * Math.cos(ps) - dy * Math.sin(ps), ey + dx * Math.sin(ps) + dy * Math.cos(ps)]; };
        cn = cn.map(R); G = R(G);
      }
      g.poly(cn, c.ink, 1.5, c.line);
      g.circle(G[0], G[1], 3.5, c.ink);
      g.line(G[0], G[1], G[0], oy - (G[0] - ox) * Math.tan(th), c.ng, 1, [4, 3]);
      if (s === 0) {
        const d = Math.min(ap / 2, bp / 2 * Math.tan(th)), qx = Px - d * ux, qy = Py - d * uy, F = 46;
        g.arrow(qx, qy, qx + nx * F * Math.cos(th), qy + ny * F * Math.cos(th), c.a2); g.text('N', qx + nx * F * Math.cos(th) - 14, qy + ny * F * Math.cos(th), { size: 12, col: c.a2, b: 1 });
        g.arrow(qx, qy, qx + ux * F * Math.sin(th), qy + uy * F * Math.sin(th), c.acc); g.text('f', qx + ux * F * Math.sin(th) + 2, qy + uy * F * Math.sin(th) + 14, { size: 12, col: c.acc, b: 1 });
        g.circle(qx, qy, 3.5, c.a2);
      }
      g.text(`θ = ${(th / D2R).toFixed(1)}°`, 10, 18, { size: 12, b: 1 });
      g.text(`倒れる：tanθ = a/b = ${ab.toFixed(2)}（${thT.toFixed(1)}°）`, 10, 36, { size: 12, col: tip ? c.ng : c.mut });
      g.text(`滑る：tanθ = μ = ${mu.toFixed(2)}（${thS.toFixed(1)}°）`, 10, 54, { size: 12, col: tip ? c.mut : c.ng });
      if (s > 0) g.text(tip ? '先に倒れた' : '先に滑った', 10, 74, { size: 13, b: 1, col: c.ng });
    }
  }],
  b: `
<h4>質点にはない「回転」という動き</h4>
<p>大きさをもち変形しない物体（剛体）では、力の合計が 0 でも止まっているとは限りません。大きさが等しく逆向きの2力でも、作用線がずれていれば物体は回り出します（偶力）。だから剛体が静止し続けるには</p>
<ul><li><b>力のつり合い</b> $\\sum\\vec F=\\vec0$：重心が動き出さない</li>
<li><b>力のモーメントのつり合い</b> $\\sum N=0$：回り出さない</li></ul>
<p>の2つが必要です。力のモーメントの大きさは「力 × 回転の中心から作用線までの距離（うでの長さ）」で、$N=Fl=rF\\sin\\theta$ です。</p>
<div class="key">なぜ「力×うでの長さ」なのか。物体を中心のまわりに小さな角 $\\delta\\varphi$ だけ回すと、力の作用点は $r\\,\\delta\\varphi$ 動き、力がする仕事は $F\\sin\\theta\\cdot r\\,\\delta\\varphi=N\\,\\delta\\varphi$ です。モーメントは「回したときに力がする仕事の、角度あたりの量」で、回転についての力の役割をしています。つり合いとは、少し回しても仕事の合計が 0（回り出す理由がない）ということです。</div>
<p>剛体の運動の法則は、重心について $M\\vec a_G=\\sum\\vec F$、回転について $\\dfrac{dL}{dt}=\\sum N$（$L$ は角運動量）。静止し続けるには、どちらの右辺も 0 である必要があります。</p>
<sim0>
<p>例：長さ 1.0 m の軽い棒の左端に 3.0 kg、右端に 1.0 kg。左端から $x$ の点を支えると $3.0g\\cdot x=1.0g\\cdot(1.0-x)$ より $x=0.25$ m。重いほうに近い点で支えます。</p>
<div class="uni"><b>モーメントの中心はどこにとってもよい理由：</b>点 O のまわりのモーメントの和を $\\vec N_O=\\sum\\vec r_i\\times\\vec F_i$ とすると、別の点 A（位置 $\\vec a$）のまわりでは
$\\vec N_A=\\sum(\\vec r_i-\\vec a)\\times\\vec F_i=\\vec N_O-\\vec a\\times\\sum\\vec F_i$。
力がつり合っていれば（$\\sum\\vec F_i=\\vec0$）$\\vec N_A=\\vec N_O$ で、<b>どの点のまわりでも同じ</b>です。だから未知の力が通る点を中心に選んで、その力を式から消してよいのです。偶力も $\\sum\\vec F=\\vec0$ なので、そのモーメント $Fd$ はどの点のまわりでも同じになります。
<br><b>剛体の運動方程式の根拠：</b>剛体を多数の質点の集まりと見ると、各質点の運動方程式に $\\vec r_i\\times$ をかけて足すとき、内力は作用・反作用で大きさが等しく逆向き、しかも同じ作用線上にあるのでモーメントが打ち消し合い、$\\dfrac{d\\vec L}{dt}=\\sum\\vec r_i\\times\\vec F_i^{\\text{外}}$ だけが残ります。固定軸のまわりなら $I\\dfrac{d\\omega}{dt}=N$（$I=\\sum m_ir_i^2$ は慣性モーメント）で、$ma=F$ の回転版です。</div>
<h4>立てかけた棒：未知の力が集まる点を中心にする</h4>
<p>一様な棒（質量 $m$、長さ $L$）を、なめらかな壁とあらい床に角 $\\theta$ で立てかけます。受ける力は、重力 $mg$（中点）、床の垂直抗力 $N$ と静止摩擦力 $f$（下端）、壁の垂直抗力 $R$（上端、壁がなめらかなので水平）。</p>
<ul><li>鉛直：$N=mg$　水平：$f=R$</li>
<li>下端のまわりのモーメント（$N$ と $f$ が消える）：$R\\cdot L\\sin\\theta=mg\\cdot\\dfrac L2\\cos\\theta$</li></ul>
<div class="eq">$\\displaystyle f=R=\\frac{mg}{2\\tan\\theta}$</div>
<p>滑らない条件は $f\\le\\mu N$、つまり $\\tan\\theta\\ge\\dfrac{1}{2\\mu}$。棒を寝かせる（$\\theta$ を小さくする）ほど必要な摩擦が増えて滑りやすくなります。床もなめらかなら、壁の力 $R$ とつり合う水平の力がなく、どんな角度でも滑ります。</p>
<sim1>
<h4>倒れるか、滑るか：垂直抗力の作用点が動く</h4>
<p>斜面の上の直方体では、垂直抗力は底面全体に分布していて、その合力の作用点は<b>モーメントがつり合うように自動的に移動</b>します。重心のまわりで考えると、摩擦力 $f=mg\\sin\\theta$ は底面（重心から $\\frac b2$ 下）にはたらき、重心のまわりに直方体を下側へ回そうとします。これを打ち消すため、垂直抗力 $N=mg\\cos\\theta$ の作用点は底面の中央から坂の下側へ $d$ だけずれ、</p>
<div class="eq">$\\displaystyle Nd=f\\cdot\\frac b2\\ \\Rightarrow\\ d=\\frac b2\\tan\\theta$</div>
<p>しかし作用点は底面の外には出られない（$d\\le\\frac a2$）ので、$\\tan\\theta>\\dfrac ab$ になるとモーメントがつり合えず倒れます。これは「重心から下ろした鉛直線が底面の下の端より外に出る」条件と同じです。一方、滑るのは $\\tan\\theta>\\mu$ のとき。したがって <b>$\\dfrac ab<\\mu$ なら滑るより先に倒れます</b>。</p>
<sim2>
<h4>試験での使い方</h4>
<ul><li>力のつり合い（2方向）＋モーメントのつり合い（1式）で、未知数3つまで解ける</li>
<li>モーメントの中心は、未知の力がいちばん多く通る点に選ぶ</li>
<li>重力は重心に1本。一様な棒なら中点</li>
<li>「倒れる」は垂直抗力の作用点が端に来るとき、「滑る」は摩擦力が $\\mu N$ に達するとき。どちらが小さい角度で起こるかを比べる</li></ul>`
});
})();
