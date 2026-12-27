/* 電磁気：くわしい解説 */
PDEEP.add('e-field', {
  t: '電場と電位はなぜ「1 C あたり」で考え、等電位線と電気力線はなぜ直交するのか',
  sims: [{
    h: 260, cap: '青い線が電気力線、緑の点線が等電位線。オレンジの試験電荷を電気力線に沿ってゆっくり動かすと、電位がどんどん下がる。等電位線は電気力線と必ず直交し、電荷の近く（電場が強い所）ほど間隔が狭い。',
    params: [{ k: 'q2', l: '右の電荷 $q_2/Q$', min: -2, max: 2, step: .5, v: -1, u: '' }],
    draw(g) {
      const { ctx, W, H, p, c } = g, S = g.state;
      const ch = [{ x: W * .3, y: H / 2, q: 1 }, { x: W * .7, y: H / 2, q: p.q2 }];
      const field = (x, y) => { let ex = 0, ey = 0, v = 0; for (const k of ch) { if (!k.q) continue; const dx = x - k.x, dy = y - k.y, r2 = dx * dx + dy * dy + 1e-6, r = Math.sqrt(r2); ex += k.q * dx / (r2 * r); ey += k.q * dy / (r2 * r); v += k.q / r; } return [ex, ey, v]; };
      const near = (x, y, rr, sgn) => ch.some(k => k.q && (sgn ? Math.sign(k.q) === sgn : 1) && Math.hypot(x - k.x, y - k.y) < rr);
      if (S.key !== p.q2 + ':' + W) {
        S.key = p.q2 + ':' + W; S.lines = []; S.segs = [];
        const trace = (x, y, dir) => { const pts = [[x, y]]; let end = 0; for (let i = 0; i < 800; i++) { const [ex, ey] = field(x, y), m = Math.hypot(ex, ey); if (m < 1e-9) break; x += dir * 2 * ex / m; y += dir * 2 * ey / m; pts.push([x, y]); if (x < -4 || x > W + 4 || y < -4 || y > H + 4) { end = 'out'; break; } if (near(x, y, 5)) { end = 'in'; break; } } return { pts, end }; };
        for (const k of ch) {
          if (!k.q) continue; const n = Math.round(16 * Math.abs(k.q));
          for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n + .1, sx = k.x + 7 * Math.cos(a), sy = k.y + 7 * Math.sin(a);
            if (k.q > 0) S.lines.push(trace(sx, sy, 1).pts); else { const r = trace(sx, sy, -1); if (r.end !== 'in') S.lines.push(r.pts); } }
        }
        const cs = 5, nx = Math.floor(W / cs) + 2, ny = Math.floor(H / cs) + 2, G = new Float32Array(nx * ny);
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) G[j * nx + i] = field(i * cs, j * cs)[2];
        const lv = [-.1, -.05, -.03, -.02, -.013, -.008, 0, .008, .013, .02, .03, .05, .1];
        for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
          const v = [G[j * nx + i], G[j * nx + i + 1], G[(j + 1) * nx + i + 1], G[(j + 1) * nx + i]], x0 = i * cs, y0 = j * cs;
          if (Math.max(...v.map(Math.abs)) > .15) continue;
          const P = [[x0, y0], [x0 + cs, y0], [x0 + cs, y0 + cs], [x0, y0 + cs]];
          for (const L of lv) { const pts = []; for (let e = 0; e < 4; e++) { const a = v[e] - L, b = v[(e + 1) % 4] - L; if ((a < 0) !== (b < 0)) { const f = a / (a - b), A = P[e], B = P[(e + 1) % 4]; pts.push(A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f); } }
            if (pts.length >= 4) S.segs.push(pts.slice(0, 4)); if (pts.length === 8) S.segs.push(pts.slice(4)); }
        }
        S.tp = null; S.k = 0;
      }
      ctx.save(); ctx.strokeStyle = c.a3; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.beginPath();
      for (const s of S.segs) { ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); } ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = c.a2; ctx.lineWidth = 1.2; ctx.beginPath();
      for (const l of S.lines) { ctx.moveTo(l[0][0], l[0][1]); for (const q of l) ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
      for (const k of ch) { if (!k.q) { g.circle(k.x, k.y, 6, null, c.mut, 1); continue; } g.circle(k.x, k.y, 9, k.q > 0 ? c.a4 : c.a2); g.text(k.q > 0 ? '+' : '−', k.x, k.y + 5, { al: 'center', b: 1, col: c.bg, size: 14 }); }
      // 試験電荷
      if (!S.tp) { const a = .45 + .83 * S.k; S.tp = { x: ch[0].x + 10 * Math.cos(a), y: ch[0].y + 10 * Math.sin(a), d: 0 }; S.k++; }
      let st = Math.round(45 * g.dt / 1.5);
      for (let i = 0; i < st; i++) { const [ex, ey] = field(S.tp.x, S.tp.y), m = Math.hypot(ex, ey); if (m < 1e-8) { S.tp.d = 1e9; break; } S.tp.x += 1.5 * ex / m; S.tp.y += 1.5 * ey / m; S.tp.d += 1.5; }
      const tp = S.tp, [ex, ey, V] = field(tp.x, tp.y), m = Math.hypot(ex, ey) || 1;
      if (tp.x < 6 || tp.x > W - 6 || tp.y < 6 || tp.y > H - 6 || near(tp.x, tp.y, 11, -1) || tp.d > 700) S.tp = null;
      else { g.arrow(tp.x, tp.y, tp.x + 24 * ex / m, tp.y + 24 * ey / m, c.acc, 2); g.circle(tp.x, tp.y, 5, c.acc); }
      g.rect(4, 4, 150, 20, c.bg);
      g.text(`試験電荷の電位 V = ${(30 * V).toFixed(2)}`, 8, 18, { size: 12, b: 1, col: c.acc });
      g.rect(4, H - 22, 176, 18, c.bg);
      g.line(8, H - 12, 24, H - 12, c.a2, 2); g.text('電気力線', 28, H - 8, { size: 11 });
      g.line(86, H - 12, 102, H - 12, c.a3, 2, [3, 3]); g.text('等電位線', 106, H - 8, { size: 11 });
    }
  }, {
    h: 240, cap: '電気力線の本数は球面の半径によらず一定。面積が $r^2$ に比例して広がるので、1 m² あたりの本数（電場）は $1/r^2$。右のグラフで $V$ の接線の傾きの大きさが $E$ になっている。',
    draw(g) {
      const { ctx, W, H, c } = g, cx = 62, cy = 142, rr = 36 + 17 * Math.sin(g.t * .9);
      g.text('球面を貫く本数は常に12本', 8, 16, { size: 12, b: 1 });
      g.text('面積 ∝ r² → 1 m² あたりの本数 ∝ 1/r²', 8, 33, { size: 12, col: c.mut });
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + .26, co = Math.cos(a), si = Math.sin(a); g.arrow(cx + 10 * co, cy + 10 * si, cx + 58 * co, cy + 58 * si, c.a2, 1.4); }
      ctx.save(); ctx.strokeStyle = c.acc; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke(); ctx.restore();
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + .26; g.circle(cx + rr * Math.cos(a), cy + rr * Math.sin(a), 3, c.acc); }
      g.circle(cx, cy, 8, c.a4); g.text('+', cx, cy + 5, { al: 'center', b: 1, col: c.bg, size: 14 });
      const r = rr / 18, A = g.axes({ x: 140, y: 46, w: W - 152, h: H - 76, xmin: 0, xmax: 3.2, ymin: 0, ymax: 1.6, xl: 'r', yl: '' });
      const pe = [], pv = []; for (let s = .79; s <= 3.2; s += .03) pe.push([A.X(s), A.Y(1 / s / s)]); for (let s = .63; s <= 3.2; s += .03) pv.push([A.X(s), A.Y(1 / s)]);
      g.poly(pe, c.a2, 2); g.poly(pv, c.a3, 2);
      const sl = -1 / r / r; g.line(A.X(r - .5), A.Y(1 / r - .5 * sl), A.X(r + .5), A.Y(1 / r + .5 * sl), c.mut, 1.2, [4, 3]);
      g.line(A.X(r), A.Y(0), A.X(r), A.Y(1.6), c.acc, 1, [2, 3]);
      g.circle(A.X(r), A.Y(1 / r / r), 4, c.a2); g.circle(A.X(r), A.Y(1 / r), 4, c.a3);
      g.text('E ∝ 1/r²', A.X(1.15), A.Y(1.45), { size: 12, b: 1, col: c.a2 });
      g.text('V ∝ 1/r', A.X(2.05), A.Y(.72), { size: 12, b: 1, col: c.a3 });
      g.text('点線：V の接線（傾き −E）', 8, H - 6, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>電場は「1 C あたりの力」、電位は「1 C あたりの位置エネルギー」</h4>
<p>電荷 $q$ が受ける静電気力は $q$ に比例します。そこで、置く電荷によらない「その場所の性質」として</p>
<div class="eq">$\\displaystyle \\vec E=\\frac{\\vec F}{q},\\qquad V=\\frac{U}{q}$</div>
<p>と定義します。点電荷 $Q$ のまわりでは、クーロンの法則 $F=\\dfrac{kQq}{r^2}$ を $q$ で割って $E=\\dfrac{kQ}{r^2}$ です。電場はベクトルなので、電荷が複数あれば<b>ベクトルとして足します</b>（重ね合わせの原理）。$+Q$ と $-Q$ の中点では、$+Q$ から遠ざかる向きと $-Q$ に向かう向きがどちらも「$+Q$ から $-Q$ へ」の向きになり、強め合います。</p>
<sim0>
<h4>なぜ距離の2乗に反比例するのか</h4>
<p>電荷 $Q$ から出る電気力線を $4\\pi kQ$ 本とし、「1 m² を垂直に貫く本数＝電場の強さ」と約束します。半径 $r$ の球面の面積は $4\\pi r^2$ なので</p>
<div class="eq">$\\displaystyle E=\\frac{4\\pi kQ}{4\\pi r^2}=\\frac{kQ}{r^2}$</div>
<p>本数は途中で増えも減りもせず、面積が $r^2$ で広がるから密度が $1/r^2$ で減る——これが逆2乗の正体です。同じ考えで、線密度 $\\lambda$ の無限に長い直線電荷では、長さ $l$ から出る $4\\pi k\\lambda l$ 本が円筒の側面 $2\\pi rl$ を貫くので $E=\\dfrac{2k\\lambda}{r}$（$1/r$ に比例）。無限平面なら面積が広がらないので、$E$ は距離によらず一定です。</p>
<sim1>
<div class="uni"><b>ガウスの法則</b>：閉曲面 $S$ を外向きに貫く電場の流束は、中にある電荷だけで決まります。
<div class="eq">$\\displaystyle \\oint_S \\vec E\\cdot d\\vec A=\\frac{Q_{\\rm in}}{\\varepsilon_0}$</div>
$k=\\dfrac{1}{4\\pi\\varepsilon_0}$ なので右辺は $4\\pi kQ_{\\rm in}$、つまり「電気力線の本数」そのものです。球・直線・平面のように対称性のよい分布では、$E$ が一定になる曲面を選べば積分が「$E\\times$面積」になり、すぐに $E$ が求まります。導体の内部では $E=0$ なので、内部のどんな閉曲面の中も電荷 0、すなわち<b>電荷は導体の表面にだけ分布する</b>こともこの法則から出ます。</div>
<h4>電位が $kQ/r$（1乗）になる理由</h4>
<p>静電気力は<b>保存力</b>（仕事が経路によらない）なので位置エネルギーが定義できます。無限遠から距離 $r$ まで $+1$ C を、力とつり合う外力でゆっくり運ぶ仕事が電位です。</p>
<div class="eq">$\\displaystyle V(r)=-\\int_\\infty^r \\frac{kQ}{r'^2}\\,dr'=\\frac{kQ}{r}$</div>
<p>逆2乗を積分するので1乗になります。電位はスカラーなので、複数の電荷による電位は<b>符号つきでそのまま足せます</b>。</p>
<div class="key">電位差は「$+1$ C が移動するとき静電気力がする仕事」。電荷 $q$ を A から B へ動かすと、静電気力の仕事は経路によらず $W=q(V_A-V_B)$ です。<br>一様な電場 $E$ の向きに $d$ 進むとき、静電気力が $+1$ C にする仕事は $Ed$ なので、電位は $Ed$ だけ<b>下がり</b>ます：$V=Ed$。<br>だから電場の単位は V/m＝J/(C·m)＝N/C。電場は「電位の坂の傾き」で、電位の高い方から低い方へ向きます。</div>
<h4>等電位線と電気力線が直交する理由</h4>
<p>等電位線に沿って電荷を動かしても電位が変わらないので、仕事は 0 です。仕事 $\\vec F\\cdot\\Delta\\vec r=0$ がいつも成り立つには、力（電場）が移動方向と垂直でなければなりません。また、同じ電位差 $\\Delta V$ を短い距離で下る場所ほど坂が急で $E=\\left|\\dfrac{\\Delta V}{\\Delta x}\\right|$ が大きいので、<b>等電位線が密な所ほど電場が強い</b>のです。</p>
<div class="uni"><b>電場は電位の勾配</b>：3次元では
<div class="eq">$\\displaystyle \\vec E=-\\nabla V=-\\left(\\frac{\\partial V}{\\partial x},\\frac{\\partial V}{\\partial y},\\frac{\\partial V}{\\partial z}\\right)$</div>
勾配ベクトル $\\nabla V$ は等高線に垂直で「最も急に上る向き」を指すので、マイナスをつけた $\\vec E$ は電位が最も急に下がる向きを向き、等電位面に垂直です。地図の等高線と、ボールが転がり出す向きの関係と同じです。静電場では一周の仕事 $\\oint\\vec E\\cdot d\\vec l=0$ が成り立ち、これが電位を1つに決められる根拠です。</div>
<h4>導体球の静電エネルギー</h4>
<p>半径 $a$ の導体球に電荷 $Q$ を与えると、表面の電位は $\\dfrac{kQ}{a}$。容量は $C=\\dfrac QV=\\dfrac ak$ なので $U=\\dfrac{Q^2}{2C}=\\dfrac{kQ^2}{2a}$（$\\frac12$ がつく理由はコンデンサーの解説で）。次元は $\\dfrac{kQ^2}{a}$ が N·m＝J で確かめられます。</p>
<h4>試験での使い方</h4>
<ul><li>電場はベクトル和（向きの図をかく）、電位はスカラー和（符号つきで足す）</li>
<li>$\\dfrac{kQ}{r^2}$ と $\\dfrac{kQ}{r}$ の取り違えは単位（N/C と V）で見抜く</li>
<li>仕事は $W=q(V_A-V_B)$。経路によらないが 0 ではない</li>
<li>等電位線の間隔が狭い所ほど電場が強い。対称な分布はガウスの法則</li></ul>`
});

PDEEP.add('e-cap', {
  t: 'コンデンサーの容量 $\\varepsilon S/d$ と、エネルギーの $\\frac12$ はどこから来るのか',
  sims: [{
    h: 240, cap: '平行板コンデンサー（基準：間隔 2 mm・真空・10 V で充電）。電池につないだままなら $V$ 一定、切り離すと $Q$ 一定。誘電体の表面に現れる分極電荷が電気力線の一部を打ち消し、電場を弱める。',
    params: [{ k: 'd', l: '極板間隔 $d$', min: 1, max: 4, step: .5, v: 2, u: 'mm' }, { k: 'er', l: '比誘電率 $\\varepsilon_r$', min: 1, max: 5, step: .5, v: 1, u: '' }, { k: 'sw', l: '電池接続', min: 0, max: 1, step: 1, v: 1, u: '' }],
    draw(g) {
      const { W, H, p, c } = g, conn = p.sw === 1, C = p.er * 2 / p.d;
      const V = conn ? 10 : 10 / C, Q = conn ? 10 * C : 10, E = V / p.d, U = Q * V / 2 / 50;
      const x0 = 34, x1 = 196, cy = 118, gap = p.d * 26, yT = cy - gap / 2, yB = cy + gap / 2;
      if (p.er > 1) g.rect(x0 + 4, yT + 4, x1 - x0 - 8, gap - 8, c.a3 + '30', c.a3);
      const nf = Math.max(1, Math.min(18, Math.round(Q / 10 * 5))), np = Math.round(nf * (1 - 1 / p.er));
      const nl = Math.max(1, Math.min(14, Math.round(E))), sp = (x1 - x0 - 20) / nl;
      for (let i = 0; i < nl; i++) { const x = x0 + 10 + sp * (i + .5); g.line(x, yT + 4, x, yB - 4, c.a2, 1.2);
        const y = yT + 4 + ((g.t * 28 + i * 11) % Math.max(10, gap - 16)); g.arrow(x, y, x, y + 9, c.a2, 1.2); }
      g.rect(x0, yT - 4, x1 - x0, 5, c.ink); g.rect(x0, yB, x1 - x0, 5, c.ink);
      for (let i = 0; i < nf; i++) { const x = x0 + (x1 - x0) * (i + .5) / nf; g.text('+', x, yT - 7, { al: 'center', b: 1, col: c.a4, size: 13 }); g.text('−', x, yB + 17, { al: 'center', b: 1, col: c.a2, size: 13 }); }
      for (let i = 0; i < np; i++) { const x = x0 + (x1 - x0) * (i + .5) / np; g.text('−', x, yT + 16, { al: 'center', col: c.a2, size: 11 }); g.text('+', x, yB - 6, { al: 'center', col: c.a4, size: 11 }); }
      // 電池・導線
      g.line(x0, yT - 2, 14, yT - 2, c.ink); g.line(x0, yB + 3, 14, yB + 3, c.ink);
      if (conn) { g.line(14, yT - 2, 14, cy - 5, c.ink); g.line(14, cy + 5, 14, yB + 3, c.ink); g.line(5, cy - 5, 23, cy - 5, c.ink, 2.5); g.line(9, cy + 5, 19, cy + 5, c.ink, 2.5); }
      else { g.line(14, yT - 2, 14, yT + 12, c.ink); g.line(14, yB + 3, 14, yB - 12, c.ink); g.circle(14, yT + 12, 2, c.ink); g.line(14, yB - 12, 24, yT + 18, c.ink); }
      const tx = 206; let y = 40;
      for (const s of [`C = ${C.toFixed(2)} C₀`, `Q = ${(Q / 10).toFixed(2)} Q₀`, `V = ${V.toFixed(1)} V`, `E = ${E.toFixed(1)} kV/m`, `U = ${U.toFixed(2)} U₀`]) { g.text(s, tx, y, { size: 12, b: 1 }); y += 22; }
      g.text(conn ? '電池につないだまま（1）→ V 一定' : '切り離し（0）→ Q 一定', 8, 18, { size: 12, b: 1, col: c.acc });
      g.text(conn ? 'Q = CV が C に比例して変わる' : 'E = Q/εS は間隔によらない', 8, H - 8, { size: 11, col: c.mut });
    }
  }, {
    h: 230, cap: '充電の進み方。左の $Q$-$V$ グラフで、三角形（濃い色）が静電エネルギー、長方形全体が電池の仕事 $QV_0$。抵抗 $R$ を変えると電流の流れ方は変わるが、最後はいつも「たまる：熱＝1：1」。',
    params: [{ k: 'R', l: '抵抗 $R$', min: 1, max: 5, step: 1, v: 2, u: '' }],
    draw(g) {
      const { W, H, p, c } = g, tau = .3 * p.R, Tc = 6 * tau + 1.5, t = Math.min(g.t % Tc, 6 * tau), q = 1 - Math.exp(-t / tau);
      const A = g.axes({ x: 28, y: 22, w: 130, h: 116, xmax: 1.12, ymax: 1.25, xl: 'Q', yl: 'V' });
      g.poly([[A.X(0), A.Y(0)], [A.X(q), A.Y(0)], [A.X(q), A.Y(1)], [A.X(0), A.Y(1)]], null, 0, c.a4 + '28');
      g.poly([[A.X(0), A.Y(0)], [A.X(q), A.Y(0)], [A.X(q), A.Y(q)]], null, 0, c.a2 + '66');
      g.line(A.X(0), A.Y(0), A.X(1), A.Y(1), c.mut, 1, [3, 3]); g.line(A.X(0), A.Y(0), A.X(q), A.Y(q), c.a2, 2.5);
      g.line(A.X(0), A.Y(1), A.X(1.1), A.Y(1), c.a4, 1.2, [5, 3]); g.text('V₀（電池）', A.X(.42), A.Y(1) - 5, { size: 11, col: c.a4 });
      if (q > .5) { g.text('½QV', A.X(q * .62), A.Y(q * .2), { size: 11, b: 1, col: c.bg }); g.text('熱', A.X(q * .25), A.Y(.78), { size: 11, b: 1, col: c.a4 }); }
      const B = g.axes({ x: 186, y: 22, w: W - 196, h: 116, xmax: 9, ymax: 1.05, xl: 't', yl: 'I' });
      const pts = [[B.X(0), B.Y(0)]]; for (let s = 0; s <= t; s += .05) pts.push([B.X(s), B.Y(Math.exp(-s / tau) / p.R)]); pts.push([B.X(t), B.Y(Math.exp(-t / tau) / p.R)], [B.X(t), B.Y(0)]);
      g.poly(pts, c.a3, 2, c.a3 + '30'); g.text('面積 = Q', B.X(3.5), B.Y(.55), { size: 11, col: c.a3 });
      const U = q * q / 2, J = q - U;
      g.text(`電池の仕事 QV₀ = ${q.toFixed(2)}`, 10, 168, { size: 12, b: 1, col: c.a4 });
      g.text(`静電エネルギー ½QV = ${U.toFixed(2)}`, 10, 188, { size: 12, b: 1, col: c.a2 });
      g.text(`ジュール熱 = ${J.toFixed(2)}`, 10, 208, { size: 12, b: 1 });
      g.text('（CV₀² を1とする）', W - 8, 208, { size: 11, al: 'right', col: c.mut });
    }
  }],
  b: `
<h4>電気容量は「1 V あたりにためられる電荷」</h4>
<p>電荷を2倍にすると、電場も電位差も重ね合わせで2倍になります。だから $Q$ と $V$ は比例し、その比例定数が電気容量 $C=\\dfrac QV$（単位 F＝C/V）です。</p>
<h4>平行板の容量が $\\varepsilon S/d$ になる根拠</h4>
<p>極板1枚（面密度 $\\sigma=Q/S$）からは電気力線が両側に半分ずつ出るので、1枚がつくる電場は $\\dfrac{\\sigma}{2\\varepsilon_0}$。正負2枚を重ねると、外側では打ち消し、内側では強め合って</p>
<div class="eq">$\\displaystyle E=\\frac{\\sigma}{\\varepsilon_0}=\\frac{Q}{\\varepsilon_0S},\\qquad V=Ed=\\frac{Qd}{\\varepsilon_0S}$</div>
<div class="eq">$\\displaystyle C=\\frac QV=\\frac{\\varepsilon_0S}{d}$</div>
<p>面積が広いほど電荷が薄く広がって電場が弱く、間隔が狭いほど同じ電場でも電位差が小さい。だから同じ電圧でたくさんの電荷をためられます。</p>
<div class="key"><b>電池につないだまま → $V$ 一定</b>、<b>切り離した → $Q$ 一定</b>。まずどちらが一定かを決め、$C$ の変化から残りを出すのが基本です。<br>・つないだまま間隔を2倍 → $C$ が $\\frac12$ 倍なので $Q=CV$ も $\\frac12$ 倍。<br>・切り離して間隔を2倍 → $U=\\dfrac{Q^2}{2C}$ が2倍。増えた分は、引き合う極板を引き離した外力の仕事です。</div>
<sim0>
<h4>誘電体・金属板を入れると</h4>
<p>誘電体の分子は電場で分極し、正極板側の表面に負、負極板側の表面に正の<b>分極電荷</b>が現れます。これが極板の電荷の一部を打ち消すので、内部の電場は $\\dfrac1{\\varepsilon_r}$ 倍に弱まります。$Q$ が同じでも $V=Ed$ が下がる、つまり容量が $\\varepsilon_r$ 倍（$\\varepsilon=\\varepsilon_r\\varepsilon_0$）です。</p>
<p>金属板では自由電子が動いて内部の電場を完全に 0 にします（$\\varepsilon_r\\to\\infty$ の極限）。電位差が生じるのは金属の外のすき間だけなので、間隔がその厚さだけ縮んだのと同じ。厚さ $\\frac d2$ なら位置によらず $C'=\\dfrac{\\varepsilon S}{d/2}=2C$ です。</p>
<h4>直列・並列の合成</h4>
<ul><li><b>並列</b>：電圧が共通で電荷が足される → $C=C_1+C_2$</li>
<li><b>直列</b>：はじめ電荷 0 なら、間にはさまれた孤立部分の電荷の和は 0 のまま（電荷保存）。だから各コンデンサーの電荷 $Q$ が共通で、電圧が足される → $\\dfrac1C=\\dfrac1{C_1}+\\dfrac1{C_2}$。$V_i=\\dfrac{Q}{C_i}$ なので<b>容量の小さい方に大きな電圧</b>がかかります（$C$ と $2C$ の直列では $\\frac23V$ と $\\frac13V$）。合成容量はどちらよりも小さくなります。</li></ul>
<h4>静電エネルギーに $\\frac12$ がつく理由</h4>
<p>電荷が $q$ までたまって電圧が $v=q/C$ のとき、さらに $dq$ を運ぶ仕事は $v\\,dq$。電圧は 0 から少しずつ上がるので、全部足すと</p>
<div class="eq">$\\displaystyle U=\\int_0^Q\\frac{q}{C}\\,dq=\\frac{Q^2}{2C}$</div>
<div class="eq">$\\displaystyle U=\\frac12QV=\\frac12CV^2$</div>
<p>$Q$-$V$ グラフの三角形の面積です。一方、電池は電圧 $V$ のまま電荷 $Q$ を送り出すので、仕事は $QV$（長方形）です。</p>
<sim1>
<div class="key">電池の仕事 $QV$ のうち、ちょうど半分 $\\frac12QV$ がコンデンサーにたまり、残りの半分は抵抗のジュール熱になります。抵抗値を変えても電流の流れ方（時定数 $RC$）が変わるだけで、熱の総量は $\\frac12CV^2$ のまま。導線の抵抗がどれほど小さくても同じです。<br>充電したコンデンサー（電圧 $V$）を空の同じコンデンサーにつないだときも、電荷保存で各 $\\frac{CV}{2}$、和は $2\\times\\frac12C\\left(\\frac V2\\right)^2=\\frac14CV^2$。はじめの半分が熱（や電磁波）として失われます。</div>
<h4>極板間の引力は間隔によらない</h4>
<p>一方の極板がつくる電場は $\\dfrac{Q}{2\\varepsilon S}$（極板間の電場 $\\frac{Q}{\\varepsilon S}$ の半分。自分のつくる電場で自分は押されない）。もう一方の電荷 $Q$ がこれから力を受けるので $F=\\dfrac{Q^2}{2\\varepsilon S}$。$d$ を含まないのは、1枚の極板の電場が距離によらないからです。</p>
<div class="uni"><b>エネルギーは電場にたまる</b>：$U=\\frac12CV^2$ に $C=\\dfrac{\\varepsilon_0S}{d}$、$V=Ed$ を入れると
<div class="eq">$\\displaystyle U=\\frac12\\varepsilon_0E^2\\times Sd$</div>
$Sd$ は極板間の体積なので、「電場のある空間 1 m³ あたり $u=\\frac12\\varepsilon_0E^2$ のエネルギーがある」と読めます。これは平行板に限らない一般的な式で、電磁波がエネルギーを運べる根拠にもなります。<br><b>仮想仕事</b>：$Q$ 一定で間隔を $x$ とすると $U=\\dfrac{Q^2x}{2\\varepsilon_0S}$。極板を $dx$ 引き離す外力の仕事 $F\\,dx$ が $dU$ に等しいので
<div class="eq">$\\displaystyle F=\\frac{\\partial U}{\\partial x}\\Big|_{Q}=\\frac{Q^2}{2\\varepsilon_0S}$</div>
と、上の結果と一致します。電圧一定で同じことをすると電池がする仕事も入るので、そのまま $U$ を微分してはいけません。</div>
<h4>スイッチとコンデンサー</h4>
<ul><li>スイッチを開いても、電荷の逃げ道がなければ電荷は残る（次に閉じると電池の役をする）</li>
<li>電荷 0 のコンデンサーは、スイッチを入れた直後は電圧 0 ＝導線と同じ。十分時間がたつと電流 0 ＝断線と同じ</li></ul>
<h4>試験での使い方</h4>
<ul><li>最初に「$V$ 一定か $Q$ 一定か」を決める。$U$ は $\\frac12CV^2$ と $\\frac{Q^2}{2C}$ を一定の量に合わせて選ぶ</li>
<li>直列は電荷共通、並列は電圧共通。孤立部分は電荷保存の式を立てる</li>
<li>電池がした仕事＝静電エネルギーの増加＋ジュール熱（＋外力の仕事の出入り）</li>
<li>$Q=CV$ の数値計算は μF を $10^{-6}$ F に直す</li></ul>`
});

PDEEP.add('e-circ', {
  t: 'オームの法則・キルヒホッフの法則・内部抵抗の式は、なぜ成り立つのか',
  sims: [{
    h: 230, cap: '導線中の自由電子（ドルーデモデル）。電子は熱運動で飛び回りながら、電場で少しずつ左へ加速され、陽イオンにぶつかるたびに向きがばらばらに戻る。オレンジは1個の電子の軌跡。平均の流れの速さが電場に比例する（オームの法則）。',
    params: [{ k: 'E', l: '電場 $E$', min: 0, max: 3, step: .5, v: 1.5, u: '' }],
    init(g) { const S = g.state; S.e = []; for (let i = 0; i < 60; i++) { const a = Math.random() * 7; S.e.push({ x: Math.random() * g.W, y: 32 + Math.random() * 100, vx: 60 * Math.cos(a), vy: 60 * Math.sin(a) }); } S.tr = []; S.avg = 0; S.time = 0; },
    draw(g) {
      const { W, H, p, c } = g, S = g.state, tau = .35, acc = 45 * p.E, y0 = 26, y1 = 138;
      g.rect(0, y0, W, y1 - y0, c.a2 + '12'); g.line(0, y0, W, y0, c.mut, 1.5); g.line(0, y1, W, y1, c.mut, 1.5);
      for (let x = 17; x < W; x += 34) for (let y = 40; y < y1; y += 26) g.circle(x, y, 5, c.line);
      let left = g.dt; while (left > 1e-6) { const dt = Math.min(.01, left); left -= dt;
        for (const e of S.e) { e.vx -= acc * dt; e.x += e.vx * dt; e.y += e.vy * dt;
          if (e.y < y0 + 4) { e.y = y0 + 4; e.vy = Math.abs(e.vy); } if (e.y > y1 - 4) { e.y = y1 - 4; e.vy = -Math.abs(e.vy); }
          if (e.x < 0) { e.x += W; if (e === S.e[0]) S.tr = []; } if (e.x > W) { e.x -= W; if (e === S.e[0]) S.tr = []; }
          if (Math.random() < dt / tau) { const a = Math.random() * 7; e.vx = 60 * Math.cos(a); e.vy = 60 * Math.sin(a); } }
        const m = S.e.reduce((s, e) => s + e.vx, 0) / S.e.length; S.time += dt; S.avg += (m - S.avg) * Math.min(1, dt / Math.min(3, Math.max(.05, S.time - .8))); }
      S.tr.push([S.e[0].x, S.e[0].y]); if (S.tr.length > 160) S.tr.shift();
      g.poly(S.tr, c.acc, 1.5);
      for (const e of S.e) g.circle(e.x, e.y, 2.6, c.a2);
      g.circle(S.e[0].x, S.e[0].y, 4, c.acc);
      if (p.E > 0) { g.arrow(W - 110, 15, W - 60, 15, c.a4, 2); g.text('電場 E', W - 52, 19, { size: 12, b: 1, col: c.a4 }); }
      g.text('電子の流れ ←　電流 →', 8, 19, { size: 12, b: 1 });
      g.text(`平均の流れの速さ（測定）${Math.max(0, -S.avg).toFixed(1)}`, 8, 162, { size: 12, b: 1, col: c.a2 });
      g.text(`理論値 eEτ/m = ${(acc * tau).toFixed(1)}`, 8, 182, { size: 12, b: 1, col: c.acc });
      g.text('v ∝ E → I = envS ∝ V（オームの法則）', 8, 204, { size: 12 });
      g.text('灰色の丸：陽イオン', W - 8, 224, { size: 11, al: 'right', col: c.mut });
    }
  }, {
    h: 270, cap: '上：回路を一周したときの電位の「高さ」。電池で $E$ だけ持ち上げられ、内部抵抗で $rI$、外部抵抗で $RI$ 下る（キルヒホッフ第2法則）。下：外部抵抗の消費電力。$R=r$ で最大。',
    params: [{ k: 'R', l: '外部抵抗 $R$', min: 0, max: 10, step: .5, v: 2, u: 'Ω' }, { k: 'r', l: '内部抵抗 $r$', min: .5, max: 4, step: .5, v: 2, u: 'Ω' }],
    draw(g) {
      const { W, H, p, c } = g, E0 = 6, I = E0 / (p.R + p.r), Vt = E0 - p.r * I, P = p.R * I * I;
      const x0 = 14, x1 = 46, x2 = 96, x3 = 150, x4 = W - 50, x5 = W - 14, Y = v => 112 - v * 14;
      const prof = x => x < x1 ? 0 : x < x2 ? E0 - p.r * I * (x - x1) / (x2 - x1) : x < x3 ? Vt : x < x4 ? Vt * (1 - (x - x3) / (x4 - x3)) : 0;
      g.rect(x1 - 6, 20, x2 - x1 + 12, 98, null, c.line); g.text('電池', (x1 + x2) / 2, 132, { al: 'center', size: 11, col: c.mut });
      g.rect(x3, 112, x4 - x3, 6, c.a4 + '55'); g.text('外部抵抗 R', (x3 + x4) / 2, 132, { al: 'center', size: 11, col: c.mut });
      g.poly([[x0, Y(0)], [x1, Y(0)], [x1, Y(E0)], [x2, Y(Vt)], [x3, Y(Vt)], [x4, Y(0)], [x5, Y(0)]], c.a2, 2.5);
      g.line(x1 - 3, Y(E0), x2 + 6, Y(E0), c.mut, 1, [3, 3]);
      g.text('E', x1 - 12, Y(E0 / 2) + 4, { size: 12, b: 1, col: c.acc });
      if (p.r * I > .6) g.text('rI', x2 + 4, (Y(E0) + Y(Vt)) / 2 + 4, { size: 12, b: 1, col: c.a4 });
      if (Vt > .6) { g.arrow(x3 - 14, Y(0), x3 - 14, Y(Vt), c.a3, 1.5); g.text('端子電圧', x3 - 10, Y(Vt) + 15, { size: 11, col: c.a3 }); }
      const span = x5 - x0, spd = 16 * I;
      for (let k = 0; k < 9; k++) { const x = x0 + ((g.t * spd + k * span / 9) % span); g.circle(x, Y(prof(x)) - 5, 4, c.acc); }
      g.text(`I = ${I.toFixed(2)} A　V = ${Vt.toFixed(2)} V　P = ${P.toFixed(2)} W`, 8, 14, { size: 12, b: 1 });
      const Pm = E0 * E0 / 4 / p.r, A = g.axes({ x: 34, y: 152, w: W - 50, h: H - 178, xmax: 10, ymax: Pm * 1.25, xl: 'R [Ω]', yl: 'P' });
      const pts = []; for (let s = 0; s <= 10; s += .1) pts.push([A.X(s), A.Y(E0 * E0 * s / (s + p.r) ** 2)]);
      g.poly(pts, c.a4, 2); g.line(A.X(p.r), A.Y(0), A.X(p.r), A.Y(Pm), c.mut, 1, [3, 3]);
      g.text('R = r で最大 E²/4r', A.X(p.r) + 4, A.Y(Pm * 1.12), { size: 11, col: c.mut });
      g.circle(A.X(p.R), A.Y(P), 5, c.acc);
    }
  }],
  b: `
<h4>電流の正体：$I=envS$</h4>
<p>断面積 $S$ の導線で、数密度 $n$ の自由電子が平均の速さ $v$ で流れると、1秒間に断面を通るのは長さ $v$ の円柱の中の $nvS$ 個。電気量にすると $I=envS$ です。実はこの $v$ は mm/s 程度と非常に遅く、スイッチを入れてすぐ電灯がつくのは、電場が光速に近い速さで導線全体に伝わり、電子が一斉に動き出すからです。</p>
<h4>オームの法則はなぜ成り立つか</h4>
<p>電子は電場 $E=V/L$ で加速されますが、すぐに陽イオンにぶつかり、速度の向きがばらばらに戻ります。加速は衝突のたびにリセットされるので、平均すると「電場に比例した一定の速さ」で流れます。</p>
<sim0>
<div class="uni"><b>ドルーデモデル</b>：衝突の平均間隔を $\\tau$ とします。衝突直後の速度は平均 0 で、そこから加速度 $\\dfrac{eE}{m}$ で速くなるので、平均の流れの速さ（ドリフト速度）は
<div class="eq">$\\displaystyle v=\\frac{eE}{m}\\tau$</div>
これを $I=envS$ に入れ、$E=V/L$ を使うと
<div class="eq">$\\displaystyle I=\\frac{ne^2\\tau}{m}\\cdot\\frac SL\\cdot V$</div>
つまり $V=RI$、$R=\\rho\\dfrac LS$、$\\rho=\\dfrac{m}{ne^2\\tau}$。比例関係も「長いほど・細いほど抵抗が大きい」ことも一度に説明できます。温度が上がると陽イオンの振動が激しくなって $\\tau$ が短くなるので、金属の抵抗率は増えます。場の形で書くと $\\vec j=\\sigma\\vec E$（$\\sigma=1/\\rho$）です。</div>
<h4>ジュール熱 $P=VI$</h4>
<p>電荷 $Q$ が電位差 $V$ を下ると、静電気力が $QV$ の仕事をします。電子は加速しても衝突で運動エネルギーを陽イオン（格子の振動）に渡すので、この仕事はすべて熱になります。1秒あたりの電荷は $I$ なので $P=VI=RI^2=\\dfrac{V^2}{R}$。</p>
<div class="key">3つの形の使い分けは「何が一定か」で決まります。家庭の電熱線のように<b>電圧一定</b>なら $P=\\dfrac{V^2}{R}$ で、抵抗が半分なら電力は2倍。<b>電流共通</b>（直列）なら $P=RI^2$ で抵抗に比例。<br>100 V で 500 W なら $R=\\dfrac{100^2}{500}=20\\ \\Omega$。電力量 1 kWh $=1000\\ {\\rm W}\\times3600\\ {\\rm s}=3.6\\times10^6$ J。</div>
<h4>キルヒホッフの法則＝2つの保存則</h4>
<ul><li><b>第1法則</b>（節点に流れ込む電流の和＝流れ出る和）：定常状態では節点に電荷がたまり続けないから。<b>電荷保存</b>です。</li>
<li><b>第2法則</b>（一周すると、起電力の和＝電圧降下の和）：電位は場所ごとに1つに決まるので、一周して戻れば電位の変化は 0。$+1$ C についての<b>エネルギー保存</b>です。</li></ul>
<p>合成抵抗もここから出ます。直列は電流共通で電圧が足される → $R_1+R_2$。並列は電圧共通で電流が足される → $\\dfrac1R=\\dfrac1{R_1}+\\dfrac1{R_2}$（どちらより小さい。$2\\ \\Omega$ と $3\\ \\Omega$ で $1.2\\ \\Omega$）。複雑な回路は、節点の電位を未知数にして「流れ込む電流の和＝0」を書く（節点電位法）と速く解けます。ブリッジで検流計に電流が流れないのは両端が<b>同電位</b>だからで、そこから抵抗の比の等式 $\\dfrac{R_1}{R_2}=\\dfrac{R_3}{R_4}$ が出ます。</p>
<div class="uni">場の言葉では、第2法則は静電場の性質 $\\oint\\vec E\\cdot d\\vec l=0$ そのものです（電池の内部で電荷を押し上げる化学的な力だけが例外で、それが起電力）。第1法則は電荷の保存則 $\\nabla\\cdot\\vec j=-\\dfrac{\\partial\\rho}{\\partial t}$ で、定常なら右辺が 0。なお、変化する磁場があると $\\oint\\vec E\\cdot d\\vec l\\neq0$ となり、その分が誘導起電力として第2法則に加わります（電磁誘導の解説を参照）。</div>
<h4>電池の内部抵抗と最大電力</h4>
<p>電池の中にも抵抗 $r$ があり、電流 $I$ を取り出すと内部で $rI$ だけ電位が下がるので、端子電圧は $V=E-rI$。$I=0$ のときだけ端子電圧＝起電力です。$V$-$I$ グラフは傾き $-r$ の直線で、縦軸との交点が $E$ になります。実際の電圧計にはわずかに電流が流れるため、電圧計を電池に直接つなぐ配置では、グラフから求めた $E$ と $r$ がどちらも少し小さく出ます。</p>
<sim1>
<p>外部抵抗の消費電力は</p>
<div class="eq">$\\displaystyle P=RI^2=\\frac{E^2R}{(R+r)^2}=\\frac{E^2}{R+2r+\\frac{r^2}{R}}$</div>
<p>相加相乗平均で $R+\\dfrac{r^2}{R}\\ge2r$、等号は $R=r$。<b>$R=r$ で最大</b> $\\dfrac{E^2}{4r}$ です。$R$ を大きくすると端子電圧は上がりますが電流が減るので、電力は単調には増えません。同じ電池2個の直列は、起電力も内部抵抗も2倍（$2E$, $2r$）として扱います。</p>
<p>電流計の範囲を $n$ 倍にするには、抵抗 $\\frac{r}{n-1}$ の分流器を<b>並列</b>に（電圧が共通なので $(n-1)I_0$ を逃がせる）。電圧計の範囲を $n$ 倍にするには、$(n-1)r$ の倍率器を<b>直列</b>に（電流が共通なので残りの電圧を受け持つ）。</p>
<h4>試験での使い方</h4>
<ul><li>$P$ は「電圧一定なら $V^2/R$、電流一定なら $RI^2$」</li>
<li>節点ごとに電流保存、閉回路ごとに電位一周 0。未知数は節点の電位にとると少なくて済む</li>
<li>電流が流れない検流計・ブリッジは「同電位」と読みかえる</li>
<li>電池は「起電力 $E$ と抵抗 $r$ の直列」とみなす。$V$-$I$ グラフの切片と傾きで $E$, $r$</li></ul>`
});

PDEEP.add('e-mag', {
  t: '電流のつくる磁場とローレンツ力は、なぜその向き・大きさになるのか',
  sims: [{
    h: 250, cap: '紙面の裏から表へ（⊙）の一様磁場中の荷電粒子。青い矢印が速度、オレンジの矢印がローレンツ力（常に中心向き）。$v$ を変えると半径は変わるが、1周の時間は変わらない。',
    params: [{ k: 'v', l: '速さ $v$', min: 1, max: 5, step: .5, v: 3, u: '' }, { k: 'B', l: '磁束密度 $B$', min: 1, max: 2.5, step: .25, v: 1, u: '' }, { k: 's', l: '電荷の符号', min: -1, max: 1, step: 2, v: 1, u: '' }],
    draw(g) {
      const { ctx, W, H, p, c } = g, cx = W / 2, cy = 134, r = 20 * p.v / p.B, w = 1.1 * p.B, s = p.s;
      for (let x = 20; x < W; x += 36) for (let y = 48; y < H; y += 36) { g.circle(x, y, 4, null, c.line, 1); g.circle(x, y, 1.2, c.line); }
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = c.mut; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore();
      const th = Math.PI / 2 + s * w * g.t, X = a => cx + r * Math.cos(a), Yp = a => cy + r * Math.sin(a);
      const tr = []; for (let k = 0; k <= 40; k++) { const a = th - s * Math.min(w * g.t, 2.2) * k / 40; tr.push([X(a), Yp(a)]); } g.poly(tr, s > 0 ? c.a4 : c.a3, 2.5);
      const x = X(th), y = Yp(th), vx = -s * Math.sin(th), vy = s * Math.cos(th);
      g.arrow(x, y, x + 30 * vx, y + 30 * vy, c.a2, 2.2); g.arrow(x, y, x + 24 * (cx - x) / r, y + 24 * (cy - y) / r, c.acc, 2.2);
      g.circle(x, y, 8, s > 0 ? c.a4 : c.a3); g.text(s > 0 ? '+' : '−', x, y + 5, { al: 'center', b: 1, col: c.bg, size: 14 });
      g.text(`r = mv/qB = ${(p.v / p.B).toFixed(2)}`, 8, 16, { size: 12, b: 1 });
      g.text(s > 0 ? '正電荷：時計回り' : '負電荷：反時計回り', W - 8, 16, { size: 12, b: 1, al: 'right', col: s > 0 ? c.a4 : c.a3 });
      g.text(`周期 T = 2πm/qB = ${(2 * Math.PI / w).toFixed(2)} s`, 8, H - 8, { size: 12, b: 1, col: c.a2 });
      g.text(`${Math.floor(w * g.t / 2 / Math.PI)} 周`, W - 8, H - 8, { size: 12, al: 'right', col: c.mut });
    }
  }, {
    h: 230, cap: '速度選別器。上の極板が＋で電場は下向き、磁場は紙面の表から裏（⊗）。正電荷には電気力（下）とローレンツ力（上）がはたらき、$v=E/B$ の粒子（緑）だけがまっすぐ進む。',
    params: [{ k: 'E', l: '電場 $E$', min: .5, max: 2, step: .25, v: 1, u: '' }, { k: 'B', l: '磁束密度 $B$', min: .5, max: 2, step: .25, v: 1, u: '' }],
    init(g) { g.state.ps = []; g.state.next = 0; g.state.i = 0; },
    draw(g) {
      const { W, H, p, c } = g, S = g.state, yT = 40, yB = H - 40, cy = (yT + yB) / 2, xa = 40, xb = W - 16, sel = p.E / p.B, k = .5;
      const sps = [.5, .75, 1, 1.25, 1.5, 1.75, 2];
      for (let x = xa + 16; x < xb; x += 34) for (let y = yT + 18; y < yB; y += 30) { g.circle(x, y, 4, null, c.line, 1); g.line(x - 2.8, y - 2.8, x + 2.8, y + 2.8, c.line, 1); g.line(x + 2.8, y - 2.8, x - 2.8, y + 2.8, c.line, 1); }
      g.rect(xa, yT - 5, xb - xa, 5, c.a4); g.rect(xa, yB, xb - xa, 5, c.a2);
      g.text('+ + + + +', (xa + xb) / 2, yT - 9, { al: 'center', b: 1, col: c.a4, size: 12 }); g.text('− − − − −', (xa + xb) / 2, yB + 19, { al: 'center', b: 1, col: c.a2, size: 12 });
      g.arrow(xa - 18, yT + 6, xa - 18, yT + 34, c.a4, 1.5); g.text('E', xa - 30, yT + 26, { size: 12, b: 1, col: c.a4 });
      if (g.t >= S.next) { const sp = sps[S.i++ % sps.length]; S.ps.push({ x: 8, y: cy, vx: 55 * sp, vy: 0, sp, tr: [[8, cy]], dead: 0 }); S.next = g.t + .6; }
      let left = g.dt; while (left > 1e-6) { const dt = Math.min(.005, left); left -= dt;
        for (const q of S.ps) { if (q.dead) continue; let ax = 0, ay = 0; if (q.x >= xa && q.x <= xb) { ax = k * q.vy * p.B; ay = k * (55 * p.E - q.vx * p.B); }
          q.vx += ax * dt; q.vy += ay * dt; q.x += q.vx * dt; q.y += q.vy * dt;
          if (q.x >= xa && q.x <= xb && (q.y < yT || q.y > yB)) { q.y = Math.max(yT, Math.min(yB, q.y)); q.dead = 1; } } }
      for (const q of S.ps) { q.tr.push([q.x, q.y]); if (q.tr.length > 220) q.tr.shift(); if (q.dead) q.dead += g.dt; }
      S.ps = S.ps.filter(q => q.x < W + 10 && q.x > -10 && q.dead < 1.2);
      for (const q of S.ps) { const col = Math.abs(q.sp - sel) < .01 ? c.ok : q.sp > sel ? c.a4 : c.a2; g.poly(q.tr, col, 1.6); g.circle(q.x, q.y, 3.5, col); }
      g.text(`直進する速さ v = E/B = ${sel.toFixed(2)}`, 8, 16, { size: 12, b: 1, col: c.ok });
      g.text('速い→上（磁気力が勝つ）　遅い→下（電気力が勝つ）', 8, H - 6, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>電流のまわりの磁場：$\\frac{I}{2\\pi r}$、$\\frac{I}{2r}$、$nI$ の根拠</h4>
<p>3つの公式はどれも「電流の各部分がつくる磁場を足し合わせたもの」です。十分長い直線電流では、対称性から磁力線は導線を囲む同心円になります。この円に沿って磁場を一周足し合わせたものが、円を貫く電流 $I$ に等しい（アンペールの法則）ので</p>
<div class="eq">$\\displaystyle H\\cdot2\\pi r=I\\quad\\Rightarrow\\quad H=\\frac{I}{2\\pi r}$</div>
<p>向きは右ねじの法則：電流の向きにねじを進めるとき、ねじを回す向きが磁場です。紙面の表から裏（⊗）へ流れる電流なら磁力線は時計回りで、導線の真上では右向きになります。円電流が反時計回りなら、中心の磁場は紙面の表向き（⊙）です。</p>
<div class="uni"><b>ビオ・サバールの法則</b>：電流の微小部分 $I\\,d\\vec l$ が、距離 $r$ 離れた点につくる磁場は
<div class="eq">$\\displaystyle d\\vec H=\\frac{I\\,d\\vec l\\times\\hat r}{4\\pi r^2}$</div>
（クーロンの法則と同じ逆2乗で、向きは外積）。円電流の中心では、どの部分も距離が $r$、$d\\vec l\\perp\\hat r$ で、磁場の向きもすべてそろうので、単純に足して $H=\\dfrac{I\\cdot2\\pi r}{4\\pi r^2}=\\dfrac{I}{2r}$。円周 $2\\pi r$ と $4\\pi$ が約分されて $\\pi$ が消えるわけです。<br><b>アンペールの法則</b> $\\oint\\vec H\\cdot d\\vec l=I_{\\rm in}$ をソレノイドに使います。内部に長さ $x$ の辺をもち、外（磁場がほぼ 0）を通って戻る長方形の経路は、電流 $nxI$ を囲むので $Hx=nxI$、つまり $H=nI$。この長方形を内部のどこに置いても同じなので、内部の磁場は一様です。磁束密度は $B=\\mu_0H$。</div>
<h4>ローレンツ力 $\\vec f=q\\vec v\\times\\vec B$</h4>
<p>磁場中を動く電荷は、速度と磁場の両方に垂直な力 $qvB\\sin\\theta$ を受けます。向きは外積 $\\vec v\\times\\vec B$（$\\vec v$ から $\\vec B$ へ右ねじを回したとき進む向き）で、負電荷なら逆向きです。電子は「電流の向き＝運動と逆向き」に直して考えると間違えません。例：⊙ の磁場中を右へ動く正電荷は $\\hat x\\times\\hat z=-\\hat y$ で下向きの力を受けます。</p>
<div class="key">導線が受ける力 $F=IBl$ は、中の自由電荷が受けるローレンツ力の合計です。長さ $l$ の導線には電荷が $nSl$ 個あり、それぞれ $qvB$ を受けるので
<div class="eq">$\\displaystyle F=nSl\\cdot qvB=(qnvS)Bl=IBl$</div>
ローレンツ力は常に速度に垂直なので<b>仕事をしません</b>。磁場は粒子の向きを変えるだけで速さは変えません。速度に垂直な電場の場合は、粒子が力の向きへ曲がりながら進むので電場が正の仕事をし、速さが増えます（横向きの速さ $\\frac{eE}{m}\\cdot\\frac{L}{v_0}$ を直角に合成）。</div>
<p>平行電流：一方の電流がつくる磁場 $B=\\dfrac{\\mu_0I_1}{2\\pi r}$ の中で、他方の電流が $IBl$ の力を受けます。同じ向きなら引き合い、逆向きなら反発します。力は作用反作用の関係で、大きさは等しくなります。</p>
<h4>磁場中の円運動：周期は速さによらない</h4>
<p>力が常に速度に垂直で大きさが一定なので、等速円運動になります。向心力がローレンツ力だから</p>
<div class="eq">$\\displaystyle m\\frac{v^2}{r}=qvB\\quad\\Rightarrow\\quad r=\\frac{mv}{qB}$</div>
<div class="eq">$\\displaystyle T=\\frac{2\\pi r}{v}=\\frac{2\\pi m}{qB}$</div>
<p>速い粒子ほど大きな円を回るので、1周の時間は変わりません（サイクロトロンの原理）。重いほど曲がりにくく、$B$ が強いほど小さく回る、という直観とも合います。磁場に平行な速度成分は力を受けずに等速のままなので、合わせると<b>らせん運動</b>になり、ピッチは $v_\\parallel T$ です。⊙ の磁場では正電荷は時計回り、負電荷は反時計回りに回ります。</p>
<sim0>
<h4>速度選別器とホール効果</h4>
<p>電場 $E$ と磁場 $B$ を直交させると、静電気力 $qE$ とローレンツ力 $qvB$ が逆向きになり、$qE=qvB$ すなわち $v=\\dfrac EB$ の粒子だけが直進します。$q$ にも $m$ にもよりません。速い粒子は磁気力が勝ち、遅い粒子は電気力が勝って曲がります。</p>
<sim1>
<p>導体に電流を流して磁場をかけると、電流を運ぶ粒子（キャリア）がローレンツ力で片側の面に寄り、たまった電荷のつくる電場がローレンツ力とつり合うまで電圧（ホール電圧）が生じます。電流 $+x$、磁場 $+z$ でキャリアが電子なら、電子の速度は $-x$ 向きで $q\\vec v\\times\\vec B=(-e)(-v\\hat x)\\times(B\\hat z)=-evB\\,\\hat y$。電子は $-y$ 面にたまり、$+y$ 面が高電位になります。</p>
<div class="uni"><b>電場と磁場は1つのもの</b>：電荷が受ける力の一般形は $\\vec F=q(\\vec E+\\vec v\\times\\vec B)$（ローレンツ力）。特殊相対性理論によれば、ある観測者に磁場だけに見えるものが、別の速さで動く観測者には電場も含んで見えます。平行電流の間の磁気力も、導線と一緒に動く観測者から見ると、正負電荷の密度がローレンツ収縮でわずかに違って見えることによる静電気力として説明できます。「磁気は電気の相対論的な効果」と言われるのはこのためです。</div>
<h4>試験での使い方</h4>
<ul><li>直線 $\\frac{I}{2\\pi r}$、円の中心 $\\frac{I}{2r}$、ソレノイド $nI$（$n$ は 1 m あたり）。向きは右ねじ</li>
<li>力の向きは外積で決める。負電荷・電子は最後に向きを逆にする</li>
<li>磁場は仕事をしない → 速さ一定、円運動 $r=\\frac{mv}{qB}$、$T=\\frac{2\\pi m}{qB}$</li>
<li>$F=IBl$ の数値計算：$0.20$ T、$0.50$ m、$2.0$ A なら $0.20$ N</li></ul>`
});

PDEEP.add('e-induct', {
  t: '電磁誘導はなぜ起こり、誘導電流はなぜ変化を「妨げる向き」に流れるのか',
  sims: [{
    h: 270, cap: '真上から見たレール（磁場 ⊙）。一定の力 $F$ で引くと、速さとともに電流 $I=\\frac{vBl}{R}$ とブレーキ $IBl$ が増え、終端速度に近づく。そのとき $Fv=RI^2$（仕事がすべて熱に）。$l=1$ m、$R=1\\ \\Omega$、$m=0.5$ kg。',
    params: [{ k: 'F', l: '引く力 $F$', min: .5, max: 3, step: .5, v: 1.5, u: 'N' }, { k: 'B', l: '磁束密度 $B$', min: .5, max: 2, step: .25, v: 1, u: 'T' }],
    init(g) { g.state.off = 0; },
    draw(g) {
      const { W, H, p, c } = g, S = g.state, m = .5, tau = m / (p.B * p.B), vt = p.F / (p.B * p.B);
      const Tl = Math.max(4, Math.min(10, 4 * tau + 1.5)), t = g.t % Tl, ex = Math.exp(-t / tau);
      const v = vt * (1 - ex), xpos = s => vt * (s - tau * (1 - Math.exp(-s / tau))), xr = 70 + xpos(t) / xpos(Tl) * (W - 100), I = v * p.B;
      const yT = 26, yB = 96, xR = 26;
      for (let x = 46; x < W; x += 32) for (let y = 44; y < yB; y += 26) { g.circle(x, y, 3.5, null, c.line, 1); g.circle(x, y, 1, c.line); }
      g.line(xR, yT, W - 6, yT, c.ink, 2); g.line(xR, yB, W - 6, yB, c.ink, 2);
      const zz = []; for (let i = 0; i <= 8; i++) zz.push([xR + (i % 2 ? 6 : -6) * (i > 0 && i < 8), yT + 14 + (yB - yT - 28) * i / 8]); g.line(xR, yT, xR, yT + 14, c.ink, 2); g.line(xR, yB - 14, xR, yB, c.ink, 2); g.poly(zz, c.ink, 2);
      g.text('R', xR - 18, (yT + yB) / 2 + 4, { size: 12, b: 1 });
      g.line(xr, yT - 6, xr, yB + 6, c.a2, 5);
      const L1 = xr - xR, per = 2 * L1 + 2 * (yB - yT); S.off = (S.off + I * 30 * g.dt) % 20;
      for (let d = S.off; d < per; d += 20) { let x, y; if (d < yB - yT) { x = xr; y = yT + d; } else if (d < yB - yT + L1) { x = xr - (d - (yB - yT)); y = yB; } else if (d < 2 * (yB - yT) + L1) { x = xR; y = yB - (d - (yB - yT) - L1); } else { x = xR + (d - 2 * (yB - yT) - L1); y = yT; } g.circle(x, y, 2.8, c.acc); }
      g.arrow(xr + 3, 61, xr + 3 + 14 * p.F, 61, c.a3, 2.5); g.text('F', xr + 8 + 14 * p.F, 65, { size: 12, b: 1, col: c.a3 });
      if (I * p.B > .05) { g.arrow(xr - 3, 61, xr - 3 - 14 * I * p.B, 61, c.a2, 2.5); g.text('IBl', xr - 8 - 14 * I * p.B, 54, { size: 12, b: 1, col: c.a2, al: 'right' }); }
      g.text(`v = ${v.toFixed(2)} m/s　I = ${I.toFixed(2)} A`, 8, 14, { size: 12, b: 1 });
      g.text(`Fv = ${(p.F * v).toFixed(2)} W　RI² = ${(I * I).toFixed(2)} W`, 8, 118, { size: 12, b: 1, col: c.acc });
      const A = g.axes({ x: 34, y: 128, w: W - 50, h: H - 150, xmax: Tl, ymax: vt * 1.25, xl: 't', yl: 'v' });
      g.line(A.X(0), A.Y(vt), A.X(Tl), A.Y(vt), c.mut, 1, [4, 3]); g.text(`終端速度 FR/B²l² = ${vt.toFixed(2)} m/s`, A.X(Tl), A.Y(vt) - 5, { size: 11, al: 'right', col: c.mut });
      const pts = []; for (let s = 0; s <= t; s += Tl / 120) pts.push([A.X(s), A.Y(vt * (1 - Math.exp(-s / tau)))]); pts.push([A.X(t), A.Y(v)]);
      g.poly(pts, c.a2, 2.5); g.circle(A.X(t), A.Y(v), 4, c.a2);
    }
  }, {
    h: 260, cap: 'N極を下にした磁石がコイルを通り抜ける（コイル付近は約8倍スロー）。近づくときと遠ざかるときで電圧の向きが逆。通り抜けるときの方が速いので2つめのパルスは高く短いが、面積はどちらも $N\\Phi_{\\max}$ で等しい。',
    params: [{ k: 'h', l: '落とす高さ $h$', min: 5, max: 40, step: 5, v: 20, u: 'cm' }],
    init(g) { g.state.ts = 0; },
    draw(g) {
      const { W, H, p, c } = g, S = g.state, gg = 980, a = 3, h = p.h, yc = 130, ks = 2.4, vref = 297;
      let z = -h + gg * S.ts * S.ts / 2; S.ts += g.dt * (z < -12 ? .45 : .12); z = -h + gg * S.ts * S.ts / 2; if (z > 42) { S.ts = 0; z = -h; }
      const Vd = (zz, vv) => { const u = zz / a; return -u / Math.pow(1 + u * u, 2.5) * vv / vref; };
      const tA = Math.sqrt(2 * Math.max(0, h - 12) / gg), span = .2;
      if (S.key !== h) { S.key = h; S.cur = []; for (let t = tA; t <= tA + span; t += .0008) { const zz = -h + gg * t * t / 2; S.cur.push([t, Vd(zz, gg * t)]); } }
      g.line(34, 6, 34, H - 6, c.mut, 1); g.line(66, 6, 66, H - 6, c.mut, 1);
      for (let i = 0; i < 6; i++) g.line(28, yc - 10 + 4 * i, 72, yc - 10 + 4 * i, c.acc, 2);
      g.text('コイル', 76, yc + 4, { size: 11, col: c.acc });
      const my = yc + z * ks; g.rect(42, my - 16, 16, 16, c.a2); g.rect(42, my, 16, 16, c.a4);
      g.text('S', 50, my - 4, { al: 'center', size: 11, b: 1, col: c.bg }); g.text('N', 50, my + 12, { al: 'center', size: 11, b: 1, col: c.bg });
      const A = g.axes({ x: 112, y: 22, w: W - 122, h: H - 62, xmin: 0, xmax: span, ymin: -.32, ymax: .32, xl: 't', yl: 'V' });
      const now = S.ts - tA, sh = S.cur.filter(q => q[0] - tA <= now).map(q => [A.X(q[0] - tA), A.Y(q[1])]);
      if (sh.length > 1) {
        const pos = [[sh[0][0], A.Y(0)], ...sh.map(q => [q[0], Math.min(q[1], A.Y(0))]), [sh[sh.length - 1][0], A.Y(0)]];
        const neg = [[sh[0][0], A.Y(0)], ...sh.map(q => [q[0], Math.max(q[1], A.Y(0))]), [sh[sh.length - 1][0], A.Y(0)]];
        g.poly(pos, null, 0, c.a4 + '40'); g.poly(neg, null, 0, c.a2 + '40'); g.poly(sh, c.ink, 2); const l = sh[sh.length - 1]; g.circle(l[0], l[1], 3.5, c.acc);
      }
            g.text(`V_max ∝ 速さ ∝ √h`, W - 8, 14, { size: 12, b: 1, al: 'right', col: c.acc });
      g.text('面積はどちらも NΦmax（向きは逆）', W - 8, H - 8, { size: 11, al: 'right', col: c.mut });
    }
  }],
  b: `
<h4>起電力の正体は2つ：ローレンツ力と誘導電場</h4>
<p>① <b>導体が動く場合</b>：磁場中を速さ $v$ で動く棒の中の電荷は、棒に沿ったローレンツ力 $qvB$ を受けます。これが電荷を押し進める「電池」の役をし、長さ $l$ にわたって $+1$ C を運ぶ仕事 $vBl$ が起電力です。同じことを、棒が1秒間に掃く面積 $vl$ を貫く磁束 $vBl$ と見ることもできます。</p>
<p>② <b>磁場が変化する場合</b>：コイルが止まっていても、貫く磁束が変われば起電力が生じます。止まった電荷を動かすのはローレンツ力ではなく、変化する磁場がつくる<b>誘導電場</b>です。</p>
<p>どちらも同じ式（ファラデーの電磁誘導の法則）にまとまります。</p>
<div class="eq">$\\displaystyle V=-N\\frac{\\Delta\\Phi}{\\Delta t},\\qquad \\Phi=BS$</div>
<p>例：50 回巻きで $0.10$ s に $0.020$ Wb 増えるなら $V=50\\times\\dfrac{0.020}{0.10}=10$ V。</p>
<div class="uni"><b>ファラデーの法則（積分形）</b>：閉じた経路 $C$ に沿った電場の一周積分は、$C$ を縁とする面を貫く磁束の減少率に等しい。
<div class="eq">$\\displaystyle \\oint_C\\vec E\\cdot d\\vec l=-\\frac{d\\Phi}{dt}$</div>
静電場では左辺は 0 でしたが、誘導電場は渦を巻いていて一周しても 0 になりません。だからこの場合は「電位」を1つに決められず、コイルを一周する間に $+1$ C が受け取るエネルギーそのものが起電力になります。微分形では $\\nabla\\times\\vec E=-\\dfrac{\\partial\\vec B}{\\partial t}$。①の動く導体も、導体と一緒に動く観測者からはローレンツ力が電場に見えるので、2つは本質的に同じ現象です。</div>
<h4>レンツの法則は「エネルギー保存」</h4>
<div class="key">誘導電流は、磁束の変化を<b>妨げる向き</b>に流れます。もし助ける向きだったら、磁石を少し近づけるだけで電流が磁石を引き寄せ、さらに磁束が増えて電流が増え…と、仕事なしにエネルギーが湧き出てしまいます。妨げる向きだからこそ、外からした仕事の分だけが電気エネルギー（最後はジュール熱）になるのです。ファラデーの法則のマイナス符号はこのことを表しています。</div>
<ul><li>N 極を近づける → コイルの磁石側が N 極（押し返す）。遠ざける → S 極（引き止める）</li>
<li>⊗ 向きの磁場を強める → ⊙ 向きの磁場をつくる反時計回りの電流</li>
<li>向かい合うコイル A の電流を切る → 減る磁束を補うため、B には A と同じ回りの電流（入れた瞬間は逆回り）</li></ul>
<h4>レール上の導体棒：終端速度とエネルギー</h4>
<p>起電力 $vBl$ により電流 $I=\\dfrac{vBl}{R}$ が流れ、棒は力 $IBl=\\dfrac{vB^2l^2}{R}$ を<b>運動と逆向き</b>に受けます（レンツの法則）。棒の中の正電荷は $q\\vec v\\times\\vec B$ の向きに押され、その向きに電流が流れます。一定の力 $F$（鉛直レールなら重力 $mg$）で引くと、速くなるほどブレーキが強くなり、つり合ったところで等速になります。</p>
<div class="eq">$\\displaystyle F=\\frac{vB^2l^2}{R}\\quad\\Rightarrow\\quad v_{\\rm f}=\\frac{FR}{B^2l^2}$</div>
<p>このとき外力の仕事率 $Fv$（$mgv$）とジュール熱 $RI^2$ がちょうど等しくなっています。</p>
<sim0>
<p>抵抗の代わりにコンデンサーをつなぎ、一定の速さで動かした場合は、一定の起電力 $vBl$ による充電なので、コンデンサーの解説と同じく外力の仕事の半分が熱、半分が静電エネルギー（$J=U=\\frac12W$）。スイッチを開いても電荷は残り、閉じ直すと放電電流が逆向きに流れるので、棒は充電時のブレーキと逆、つまり最初に動かした向きに押されます。</p>
<h4>流れる電気量は「磁束の変化÷抵抗」</h4>
<p>$I=\\dfrac1R\\left|\\dfrac{d\\Phi}{dt}\\right|$ を時間で積分すると</p>
<div class="eq">$\\displaystyle q=\\int I\\,dt=\\frac{|\\Delta\\Phi|}{R}$</div>
<p>変化が速くても遅くても、流れる電気量は同じです（Wb/Ω＝C）。同じく、起電力のグラフの面積 $\\int V\\,dt=N|\\Delta\\Phi|$ も変化の速さによりません。</p>
<sim1>
<p>コイルの中を落ちる磁石では、遠ざかるときの方が速いので2つめのパルスは高く短くなりますが、面積（$N\\Phi_{\\max}$）は等しく、符号は逆です。高さを4倍にすると到達時の速さが2倍になり、最大値もほぼ2倍（$V_{\\max}\\propto\\sqrt h$）。磁石を逆さにすると波形の符号が全部反転します。コイルの両端を導線でつなぐと電流が流れ、近づくとき（上から見て反時計回り）は押し返され、遠ざかるときは引き戻されます。どちらも<b>上向き</b>（運動を妨げる向き）の力です。</p>
<p>一辺 $a$ の正方形コイルが幅 $2a$ の磁場領域を速さ $v$ で通過するときは、入る間は磁場内の面積が毎秒 $av$ ずつ増えて起電力 $vBa$、全部入ると磁束一定で 0、出る間は逆向きの $vBa$ です。</p>
<h4>自己誘導：コイルは電流の「慣性」</h4>
<p>コイル自身の電流がつくる磁束は電流に比例するので $N\\Phi=LI$ とおけて、自己誘導起電力は $V=-L\\dfrac{\\Delta I}{\\Delta t}$。電流を変えようとすると逆らうので、コイルは電流の「質量」のようにふるまいます。</p>
<ul><li>スイッチを入れた直後：電流は 0 から急には増えない。抵抗の電圧は 0 なので電源電圧がすべてコイルにかかり $V=L\\dfrac{\\Delta I}{\\Delta t}$。傾きが $a$ なら $L=\\dfrac Va$</li>
<li>十分時間がたつと電流一定 → 誘導起電力 0（ただの導線）。コンデンサーとちょうど逆</li></ul>
<p>電流を 0 から $I$ まで増やすとき、電源は逆起電力 $L\\dfrac{di}{dt}$ に逆らって仕事をします。</p>
<div class="eq">$\\displaystyle U=\\int Li\\frac{di}{dt}\\,dt=\\int_0^I Li\\,di=\\frac12LI^2$</div>
<p>コンデンサーの $\\int\\frac qC\\,dq=\\frac{Q^2}{2C}$ と同じ構造で、運動エネルギー $\\frac12mv^2$ とも対応します。このエネルギーは磁場の中に 1 m³ あたり $\\dfrac{B^2}{2\\mu_0}$ の形でたまっています。</p>
<h4>試験での使い方</h4>
<ul><li>大きさはファラデーの法則、向きはレンツの法則（または $q\\vec v\\times\\vec B$）で別々に決める</li>
<li>動く棒は「起電力 $vBl$ の電池」に置きかえて回路を解き、力 $IBl$ は運動を妨げる向き</li>
<li>終端速度は力のつり合い。エネルギーは「仕事率＝ジュール熱」で検算</li>
<li>電気量は $\\frac{\\Delta\\Phi}{R}$、パルスの面積は $N\\Delta\\Phi$。どちらも速さによらない</li></ul>`
});

PDEEP.add('e-ac', {
  t: '交流でコイルは電流を遅らせ、コンデンサーは進ませるのはなぜか',
  sims: [{
    h: 240, cap: '左の回転ベクトル（フェーザー）の縦の成分が、右の波の値。オレンジが電圧、青が電流。下は電力 $p=VI$：コイル・コンデンサーでは正と負が同じだけ現れ、平均は 0。',
    params: [{ k: 'el', l: '素子 0:R 1:L 2:C', min: 0, max: 2, step: 1, v: 1, u: '' }],
    draw(g) {
      const { W, H, p, c } = g, w = 1.6, ph = [0, Math.PI / 2, -Math.PI / 2][p.el], t = g.t;
      const cx = 52, cy = 80, rv = 42, ri = 30, x0 = 108, xe = W - 8, k = 24;
      g.text(['抵抗：電圧と電流は同位相', 'コイル：電流が π/2 遅れる', 'コンデンサー：電流が π/2 進む'][p.el], 8, 16, { size: 12, b: 1 });
      g.circle(cx, cy, rv, null, c.line, 1);
      const a = w * t, vx = cx + rv * Math.cos(a + ph), vy = cy - rv * Math.sin(a + ph), ix = cx + ri * Math.cos(a), iy = cy - ri * Math.sin(a);
      g.arrow(cx, cy, vx, vy, c.acc, 2.5); g.arrow(cx, cy, ix, iy, c.a2, 2.5);
      g.line(vx, vy, x0, vy, c.acc, 1, [2, 3]); g.line(ix, iy, x0, iy, c.a2, 1, [2, 3]);
      g.line(x0, cy, xe, cy, c.mut, 1); g.line(x0, cy - 46, x0, cy + 46, c.mut, 1);
      const pv = [], pi = [], pp = [], py = 190, ps = 30;
      for (let x = x0; x <= xe; x += 2) { const s = t - (x - x0) / k; pv.push([x, cy - rv * Math.sin(w * s + ph)]); pi.push([x, cy - ri * Math.sin(w * s)]); pp.push([x, py - ps * Math.sin(w * s + ph) * Math.sin(w * s)]); }
      g.poly(pv, c.acc, 2); g.poly(pi, c.a2, 2);
      g.poly([[x0, py], ...pp.map(q => [q[0], Math.min(q[1], py)]), [xe, py]], null, 0, c.a3 + '55');
      g.poly([[x0, py], ...pp.map(q => [q[0], Math.max(q[1], py)]), [xe, py]], null, 0, c.a4 + '55');
      g.line(x0, py, xe, py, c.mut, 1); g.poly(pp, c.ink, 1.5);
      const mean = Math.cos(ph) / 2; g.line(x0, py - ps * mean, xe, py - ps * mean, c.a2, 1.2, [5, 3]);
      g.text('電力 p=VI', 8, py - 4, { size: 12, b: 1 }); g.text(p.el ? '平均 0' : '平均 V₀I₀/2', 8, py + 14, { size: 12, b: 1, col: c.a2 });
      g.text('V', vx + (vx > cx ? 4 : -12), vy, { size: 12, b: 1, col: c.acc }); g.text('I', ix + (ix > cx ? 4 : -9), iy, { size: 12, b: 1, col: c.a2 });
    }
  }, {
    h: 250, cap: 'RLC 直列回路のフェーザー図（電圧の最大値 $V_0=1$、$L=C=1$）。$V_R$（緑）・$V_L$（オレンジ）・$V_C$（青）をつなぐと電源電圧（太い矢印）になる。$\\omega=\\omega_0$ で $V_L$ と $V_C$ が打ち消し合い、電流が最大になる。',
    params: [{ k: 'w', l: '角周波数 $\\omega/\\omega_0$', min: .3, max: 2.5, step: .05, v: .7, u: '' }, { k: 'R', l: '抵抗 $R$', min: .2, max: 2, step: .1, v: 1, u: '' }],
    draw(g) {
      const { W, H, p, c } = g, w = p.w, R = p.R, X = w - 1 / w, Z = Math.hypot(R, X), I0 = 1 / Z, phi = Math.atan2(X, R);
      const VR = R * I0, VL = w * I0, VC = I0 / w, s = 62 / Math.max(1, Math.hypot(VR, VL), Math.hypot(VR, VC)), cx = 84, cy = 122, a = .7 * g.t;
      const P = (x, y, ang, len) => [x + len * s * Math.cos(ang), y - len * s * Math.sin(ang)];
      g.line(cx, cy, cx + 74 * Math.cos(a), cy - 74 * Math.sin(a), c.mut, 1, [3, 3]); g.text('I', cx + 78 * Math.cos(a) - 3, cy - 78 * Math.sin(a) + 4, { size: 11, b: 1, col: c.mut });
      const p1 = P(cx, cy, a, VR), p2 = P(p1[0], p1[1], a + Math.PI / 2, VL), p3 = P(p2[0], p2[1], a - Math.PI / 2, VC);
      g.arrow(cx, cy, p1[0], p1[1], c.a3, 2.2); g.arrow(p1[0], p1[1], p2[0], p2[1], c.acc, 2.2); g.arrow(p2[0], p2[1], p3[0], p3[1], c.a2, 2.2); g.arrow(cx, cy, p3[0], p3[1], c.ink, 2.6);
      const lab = (q1, q2, txt, col, off) => { const mx = (q1[0] + q2[0]) / 2, my = (q1[1] + q2[1]) / 2, dx = q2[0] - q1[0], dy = q2[1] - q1[1], l = Math.hypot(dx, dy); if (l < 14) return; g.text(txt, mx - off * dy / l, my + off * dx / l + 4, { size: 11, b: 1, al: 'center', col }); };
      lab([cx, cy], p1, 'V_R', c.a3, 12); lab(p1, p2, 'V_L', c.acc, 14); lab(p2, p3, 'V_C', c.a2, 14);
      g.circle(cx, cy, 3, c.ink);
      const A = g.axes({ x: 186, y: 26, w: W - 196, h: H - 76, xmin: .2, xmax: 2.6, ymin: 0, ymax: 1 / R * 1.15, xl: 'ω', yl: '電流 I₀' });
      const pts = []; for (let u = .2; u <= 2.6; u += .02) pts.push([A.X(u), A.Y(1 / Math.hypot(R, u - 1 / u))]);
      g.poly(pts, c.a4, 2); g.line(A.X(1), A.Y(0), A.X(1), A.Y(1 / R), c.mut, 1, [3, 3]); g.text('ω₀', A.X(1) - 6, A.Y(0) + 14, { size: 11, col: c.mut });
      g.circle(A.X(w), A.Y(I0), 5, c.acc);
      g.text(`Z = ${Z.toFixed(2)}　I₀ = ${I0.toFixed(2)}`, 8, 16, { size: 12, b: 1 });
      g.text(Math.abs(phi) < .02 ? '共振：電圧と電流が同位相' : phi > 0 ? `電流が ${(phi * 180 / Math.PI).toFixed(0)}° 遅れる（コイル的）` : `電流が ${(-phi * 180 / Math.PI).toFixed(0)}° 進む（コンデンサー的）`, 8, H - 8, { size: 12, b: 1, col: c.a2 });
    }
  }, {
    h: 240, cap: 'LC 回路の電気振動。電場のエネルギー $\\frac{Q^2}{2C}$ と磁場のエネルギー $\\frac12LI^2$ が行き来し、和は一定。下のばね振り子と同じ動き（$Q\\leftrightarrow x$、$L\\leftrightarrow m$、$\\frac1C\\leftrightarrow k$）。',
    params: [{ k: 'L', l: 'コイル $L$', min: .5, max: 4, step: .5, v: 1, u: '' }, { k: 'C', l: '電気容量 $C$', min: .5, max: 4, step: .5, v: 1, u: '' }],
    init(g) { g.state.off = 0; },
    draw(g) {
      const { ctx, W, H, p, c } = g, S = g.state, T = Math.PI * Math.sqrt(p.L * p.C), w = 2 * Math.PI / T, Q = Math.cos(w * g.t), I = -Math.sin(w * g.t);
      const xL = 20, xRt = 150, yT = 30, yB = 140, cp = 85;
      g.line(xL, yT, xRt, yT, c.ink); g.line(xL, yB, xRt, yB, c.ink); g.line(xL, yT, xL, cp - 6, c.ink); g.line(xL, cp + 6, xL, yB, c.ink);
      g.line(xL - 16, cp - 6, xL + 16, cp - 6, c.ink, 3); g.line(xL - 16, cp + 6, xL + 16, cp + 6, c.ink, 3);
      const nq = Math.round(Math.abs(Q) * 4);
      for (let i = 0; i < nq; i++) { const x = xL - 12 + 8 * i; g.text(Q > 0 ? '+' : '−', x, cp - 10, { size: 11, b: 1, al: 'center', col: Q > 0 ? c.a4 : c.a2 }); g.text(Q > 0 ? '−' : '+', x, cp + 19, { size: 11, b: 1, al: 'center', col: Q > 0 ? c.a2 : c.a4 }); }
      g.line(xRt, yT, xRt, 55, c.ink); g.line(xRt, 115, xRt, yB, c.ink);
      ctx.save(); ctx.strokeStyle = c.ink; ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 0; i < 6; i++) ctx.arc(xRt, 60 + 10 * i, 5, -Math.PI / 2, Math.PI / 2); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha = Math.abs(I); ctx.strokeStyle = c.a3; ctx.lineWidth = 1.5; for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.ellipse(xRt, 85, 14 + 10 * k, 38 + 6 * k, 0, 0, 7); ctx.stroke(); } ctx.restore();
      const per = 2 * (xRt - xL) + 2 * (yB - yT); S.off = ((S.off - I * w * 40 * g.dt) % 24 + 24) % 24;
      for (let d = S.off; d < per; d += 24) { let x, y; const a1 = xRt - xL, a2 = yB - yT;
        if (d < a1) { x = xL + d; y = yT; } else if (d < a1 + a2) { x = xRt; y = yT + d - a1; } else if (d < 2 * a1 + a2) { x = xRt - (d - a1 - a2); y = yB; } else { x = xL; y = yB - (d - 2 * a1 - a2); }
        if (x === xL && Math.abs(y - cp) < 12) continue; g.circle(x, y, 2.6, c.acc); }
      const UE = Q * Q, UB = I * I, bx = 190, by = 140, bh = 100;
      g.rect(bx, by - bh * UE, 34, bh * UE, c.a2); g.rect(bx + 50, by - bh * UB, 34, bh * UB, c.a3);
      g.line(bx - 6, by - bh, bx + 92, by - bh, c.mut, 1, [4, 3]); g.text('和は一定', bx + 92, by - bh - 5, { size: 11, al: 'right', col: c.mut });
      g.line(bx - 6, by, bx + 92, by, c.mut, 1);
      g.text('電場', bx + 17, by + 15, { size: 11, al: 'center', b: 1, col: c.a2 }); g.text('磁場', bx + 67, by + 15, { size: 11, al: 'center', b: 1, col: c.a3 });
      g.text(`T = 2π√(LC) → ${T.toFixed(2)} s（図の時間）`, 8, 16, { size: 12, b: 1 });
      const sy = 192, xm = 120 + 45 * Q; g.line(8, sy - 14, 8, sy + 14, c.ink, 2);
      const sp = []; for (let i = 0; i <= 16; i++) sp.push([8 + (xm - 21) * i / 16, sy + (i % 2 ? -7 : 7) * (i > 0 && i < 16)]); g.poly(sp, c.mut, 1.5);
      g.rect(xm - 13, sy - 11, 26, 22, c.acc); g.text('m', xm, sy + 5, { al: 'center', size: 12, b: 1, col: c.bg });
      g.text('ばね振り子：x ↔ Q, v ↔ I', W - 8, H - 6, { size: 11, al: 'right', col: c.mut });
    }
  }],
  b: `
<h4>コイルは電流を遅らせ、コンデンサーは進ませる</h4>
<p>電流を $I=I_0\\sin\\omega t$ として、各素子にかかる電圧を求めます。</p>
<ul><li><b>抵抗</b>：$V=RI$。電圧と電流は同位相です。</li>
<li><b>コイル</b>：$V=L\\dfrac{dI}{dt}=\\omega LI_0\\cos\\omega t$。$\\cos$ は $\\sin$ より $\\frac14$ 周期早く山が来るので、<b>電圧が $\\frac\\pi2$ 進む＝電流が $\\frac\\pi2$ 遅れる</b>。振幅の比 $X_L=\\omega L$。</li>
<li><b>コンデンサー</b>：$I=\\dfrac{dQ}{dt}=C\\dfrac{dV}{dt}$。電流は電圧の「傾き」に比例するので、$V$ が 0 を通る瞬間（傾き最大）に $I$ が最大。<b>電流が $\\frac\\pi2$ 進む</b>。$V=V_0\\sin\\omega t$ なら $I_0=\\omega CV_0$、$X_C=\\dfrac1{\\omega C}$。</li></ul>
<div class="key">リアクタンスに $\\omega$ が入るのは、<b>微分が「変化の速さ」だから</b>です。コイルの逆起電力は電流の変化の速さに比例するので、高周波ほど電流を通しにくい（$\\omega L$）。コンデンサーは、高周波ほど充電と放電がすぐ入れ替わって電荷がたまりきらず、電圧が上がらないので電流を通しやすい（$\\frac1{\\omega C}$）。直流（$\\omega=0$）は通しません。<br>$\\omega=2\\pi f$ に注意：$\\omega=100$ rad/s、$L=0.10$ H なら $X_L=10\\ \\Omega$（$2\\pi\\times100\\times0.10\\approx63$ は誤り）。</div>
<sim0>
<h4>平均電力と実効値</h4>
<p>抵抗での電力は $p=VI=V_0I_0\\sin^2\\omega t$。$\\sin^2\\omega t=\\dfrac{1-\\cos2\\omega t}{2}$ の平均は $\\frac12$ なので、平均電力は $\\dfrac{V_0I_0}{2}$。これを直流と同じ形 $V_eI_e$ で書けるように、$V_e=\\dfrac{V_0}{\\sqrt2}$、$I_e=\\dfrac{I_0}{\\sqrt2}$ と決めたのが実効値です（$\\frac{2V_0}{\\pi}$ は絶対値の平均で別物）。コイルやコンデンサーだけなら $p\\propto\\sin\\omega t\\cos\\omega t=\\frac12\\sin2\\omega t$ で平均 0。エネルギーを蓄えては返すだけで、消費しません。</p>
<h4>RLC 直列回路とインピーダンス</h4>
<p>直列では電流が共通です。各電圧を、電流を基準に回転するベクトル（フェーザー）で表すと、$V_R$ は電流と同じ向き、$V_L$ は $90^\\circ$ 先、$V_C$ は $90^\\circ$ 後ろ。$V_L$ と $V_C$ は逆向きなので差をとり、それと $V_R$ は直角なので三平方の定理で合成します。</p>
<div class="eq">$\\displaystyle V_0=I_0\\sqrt{R^2+\\Big(\\omega L-\\frac1{\\omega C}\\Big)^2}$</div>
<p>この根号がインピーダンス $Z$ です。$\\omega L=\\dfrac1{\\omega C}$ のとき $Z=R$ で最小、電流が最大になります（共振）。</p>
<div class="eq">$\\displaystyle \\omega_0=\\frac1{\\sqrt{LC}},\\qquad f_0=\\frac{1}{2\\pi\\sqrt{LC}}$</div>
<p>$\\frac1{\\sqrt{LC}}$ は角周波数で、周波数にするには $2\\pi$ で割ります。</p>
<sim1>
<div class="uni"><b>複素インピーダンス</b>：オイラーの公式 $e^{j\\omega t}=\\cos\\omega t+j\\sin\\omega t$（$j$ は虚数単位）を使うと、時間微分は「$j\\omega$ を掛ける」こと、積分は「$j\\omega$ で割る」ことになります。$I=I_0e^{j\\omega t}$ に対して
<div class="eq">$\\displaystyle V_L=j\\omega L\\,I,\\qquad V_C=\\frac{1}{j\\omega C}\\,I$</div>
$j$ を掛けることは複素平面で $90^\\circ$ 回すことなので、位相のずれが自動的に出てきます。直列なら $Z=R+j\\Big(\\omega L-\\dfrac1{\\omega C}\\Big)$ と足すだけで、絶対値 $|Z|$ がインピーダンス、偏角が位相差です。並列も $\\dfrac1Z=\\sum\\dfrac1{Z_i}$ と、直流回路と同じ計算で解けます。フェーザー図は、この複素数を図にしたものです。</div>
<h4>電気振動は「ばね振り子」と同じ方程式</h4>
<p>充電したコンデンサーをコイルにつなぎ、$I=\\dfrac{dQ}{dt}$ とすると、キルヒホッフの第2法則 $\\dfrac QC+L\\dfrac{dI}{dt}=0$ より</p>
<div class="eq">$\\displaystyle L\\frac{d^2Q}{dt^2}=-\\frac{1}{C}Q$</div>
<p>これはばね振り子の $m\\dfrac{d^2x}{dt^2}=-kx$ と同じ形です（$L\\leftrightarrow m$、$\\frac1C\\leftrightarrow k$）。だから単振動になり</p>
<div class="eq">$\\displaystyle \\omega=\\frac{1}{\\sqrt{LC}},\\qquad T=2\\pi\\sqrt{LC}$</div>
<p>$C$ を4倍にすると周期は2倍。エネルギーは電場（$\\frac{Q^2}{2C}$）と磁場（$\\frac12LI^2$）の間を行き来し、和は一定です。$\\frac12CV_0^2=\\frac12LI_0^2$ より $I_0=V_0\\sqrt{\\dfrac CL}$。$\\sqrt{\\frac LC}$ は Ω の次元、$\\sqrt{LC}$ は時間の次元です。</p>
<sim2>
<h4>変圧器</h4>
<p>鉄心があるので、一次・二次コイルの1巻きを貫く磁束 $\\Phi$ は共通です。各コイルの電圧は $N\\dfrac{d\\Phi}{dt}$ なので $V_1:V_2=N_1:N_2$（2000 回 → 100 回で、100 V → 5.0 V）。損失がなければ電力が保存し $V_1I_1=V_2I_2$。直流では磁束が変化しないので変圧できません。</p>
<div class="uni"><b>マクスウェル方程式の全体像</b>（積分形）
<ul><li>$\\oint\\vec E\\cdot d\\vec A=\\dfrac{Q}{\\varepsilon_0}$（電場の源は電荷）</li>
<li>$\\oint\\vec B\\cdot d\\vec A=0$（磁荷は存在しない）</li>
<li>$\\oint\\vec E\\cdot d\\vec l=-\\dfrac{d\\Phi_B}{dt}$（ファラデーの法則）</li>
<li>$\\oint\\vec B\\cdot d\\vec l=\\mu_0 I+\\mu_0\\varepsilon_0\\dfrac{d\\Phi_E}{dt}$</li></ul>
最後の式の第2項は<b>変位電流</b>です。コンデンサーの極板の間には導線がありませんが、「変化する電場」が電流と同じように磁場をつくり、電流の流れが途切れないようにしています。交流がコンデンサーを「通る」ように見えるのはこのためです。電場の変化が磁場を、磁場の変化が電場を生み合って空間を伝わるのが電磁波で、その速さ $\\dfrac1{\\sqrt{\\varepsilon_0\\mu_0}}$ は光速に一致します。</div>
<h4>試験での使い方</h4>
<ul><li>位相は「コイルは電流が遅れる、コンデンサーは電流が進む」。迷ったら $V=L\\frac{dI}{dt}$、$I=C\\frac{dV}{dt}$ を微分して確かめる</li>
<li>実効値は $\\frac{1}{\\sqrt2}$。L・C だけなら平均電力 0</li>
<li>直列はフェーザー図で直角三角形をかく。共振は $\\omega L=\\frac1{\\omega C}$</li>
<li>電気振動はばね振り子に読みかえ、最大電流はエネルギー保存で</li></ul>`
});
