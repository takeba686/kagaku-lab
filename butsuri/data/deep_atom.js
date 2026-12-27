/* 原子：くわしい解説 */
(() => {
const TAU = Math.PI * 2;
/* 線分に沿った波（光子・X線）。向きは (x1,y1)→(x2,y2)、ph で位相を動かす */
function wave(g, x1, y1, x2, y2, wl, col, amp, ph, w) {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, a = amp == null ? 4 : amp, pts = [];
  for (let s = 0; s <= L; s += .7) { const o = a * Math.sin(TAU * s / wl - (ph || 0)); pts.push([x1 + ux * s - uy * o, y1 + uy * s + ux * o]); }
  g.poly(pts, col, w || 1.8);
}
/* 折れ線に沿った波。s0 は出発点までの道のり（位相をそろえるため） */
function wavePath(g, P, wl, col, ph, amp, w) {
  const out = []; let s = 0;
  for (let i = 0; i < P.length - 1; i++) {
    const [x1, y1] = P[i], [x2, y2] = P[i + 1], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    for (let d = 0; d <= L; d += 1) { const o = amp * Math.sin(TAU * (s + d) / wl - ph); out.push([x1 + ux * d - uy * o, y1 + uy * d + ux * o]); }
    s += L;
  }
  g.poly(out, col, w || 1.6);
}
function alpha(g, a, f) { g.ctx.save(); g.ctx.globalAlpha = a; f(); g.ctx.restore(); }

/* ===================== 電子と比電荷 ===================== */
PDEEP.add('a-electron', {
  t: '電子の比電荷 $e/m$ は、なぜ「曲がり方」だけで決まるのか',
  sims: [{
    h: 250, cap: 'トムソンの実験。上の極板が＋（電場は下向き）、磁場は紙面の裏向き（×）。電子には電場から上向き $eE$、磁場から下向き $evB$ の力。$E=B$（この図の単位で $eE=evB$）にすると直進する。$E=0$ にすると磁場だけの円運動になる。',
    params: [{ k: 'E', l: '電場 $E$', min: 0, max: 3, step: .1, v: 1.5, u: '' }, { k: 'B', l: '磁束密度 $B$', min: 0, max: 3, step: .1, v: 0, u: '' }],
    init(g) { g.state = { ps: [], next: 0 }; },
    draw(g) {
      const { W, H, p, c } = g, S = g.state, yc = 128, X1 = 70, X2 = 205, gap = 46, xs = W - 18, V0 = 110, K = 25;
      const step = (s, h) => {
        const inF = s.x >= X1 && s.x <= X2;
        const ax = inF ? K * p.B * s.vy / V0 : 0, ay = inF ? K * (p.E - p.B * s.vx / V0) : 0;
        s.vx += ax * h; s.vy += ay * h; s.x += s.vx * h; s.y += s.vy * h;
        if (inF && Math.abs(s.y) > gap) s.dead = 1;
        if (s.x >= xs) s.done = 1;
        if (s.x < 0 || Math.abs(s.y) > 110) s.dead = 1;
      };
      // 磁場
      if (p.B > 0) alpha(g, Math.min(1, .25 + p.B / 4), () => { for (let x = X1 + 12; x < X2; x += 26) for (let y = yc - gap + 14; y < yc + gap; y += 22) g.text('×', x, y + 4, { size: 11, al: 'center', col: c.mut }); });
      // 極板
      g.rect(X1, yc - gap - 6, X2 - X1, 6, c.a4); g.rect(X1, yc + gap, X2 - X1, 6, c.a2);
      g.text('＋', X1 - 6, yc - gap, { size: 13, b: 1, al: 'right', col: c.a4 }); g.text('−', X1 - 6, yc + gap + 8, { size: 13, b: 1, al: 'right', col: c.a2 });
      g.line(xs, yc - 90, xs, yc + 90, c.ink, 3); g.text('蛍光面', xs - 4, yc + 106, { size: 11, al: 'right', col: c.mut });
      g.rect(6, yc - 8, 20, 16, c.mut);
      // 予想軌道
      const s = { x: 26, y: 0, vx: V0, vy: 0 }, pts = [[26, yc]];
      for (let i = 0; i < 3000 && !s.dead && !s.done; i++) { step(s, 1 / 200); pts.push([s.x, yc - s.y]); }
      g.poly(pts, c.line, 1.5, null, [4, 4]);
      if (s.done) { g.circle(xs, yc - s.y, 5, c.acc); }
      // 電子
      while (S.next <= g.t) { S.ps.push({ x: 26, y: 0, vx: V0, vy: 0 }); S.next += .3; }
      for (const q of S.ps) for (let k = 0; k < 4; k++) if (!q.dead && !q.done) step(q, g.dt / 4);
      S.ps = S.ps.filter(q => !q.dead && !q.done);
      for (const q of S.ps) g.circle(q.x, yc - q.y, 3, (c.dark ? c.ink : c.fc));
      // 力の矢印
      const fx = 46;
      if (p.E > 0) { g.arrow(fx, yc - 4, fx, yc - 4 - 12 * p.E, c.a4, 2); g.text('eE', fx - 4, yc - 10 - 12 * p.E, { size: 11, al: 'right', col: c.a4 }); }
      if (p.B > 0) { g.arrow(fx + 8, yc + 4, fx + 8, yc + 4 + 12 * p.B, c.a3, 2); g.text('evB', fx + 12, yc + 14 + 12 * p.B, { size: 11, col: c.a3 }); }
      let msg, col = c.ink;
      if (p.E > 0 && Math.abs(p.E - p.B) < .05) { msg = 'eE = evB → 直進（速度選別 v = E/B）'; col = c.ok; }
      else if (p.B === 0 && p.E === 0) msg = '力なし：直進';
      else if (p.B === 0) msg = '電場だけ：放物線（水平投射と同じ形）';
      else if (p.E === 0) msg = '磁場だけ：円運動 r = mv/eB';
      else msg = p.E > p.B ? '電場の力が勝つ：上へ' : '磁場の力が勝つ：下へ';
      g.text(msg, 8, 18, { size: 12, b: 1, col });
      g.text(s.done ? `蛍光面でのずれ ${(s.y / 10).toFixed(1)}（相対値）` : '極板に衝突', 8, 36, { size: 11, col: c.mut });
    }
  }, {
    h: 200, cap: 'ミリカンの油滴実験のイメージ。油滴の電荷を1つずつ測って並べると、$1.6\\times10^{-19}$ C の整数倍のところにだけ集まる（測定誤差でわずかに広がる）。',
    init(g) { g.state = { bins: new Array(60).fill(0), drops: [], next: 0, n: 0 }; },
    draw(g) {
      const { W, H, c } = g, S = g.state, x0 = 16, x1 = W - 12, qm = 12, base = H - 34, bw = (x1 - x0) / 60, X = q => x0 + (x1 - x0) * q / qm;
      if (S.n >= 150 && !S.drops.length) { S.bins.fill(0); S.n = 0; S.next = g.t + 1; }
      if (g.t > S.next && S.n < 150) { const n = 1 + Math.floor(Math.random() * 7), q = n * 1.6 + (Math.random() + Math.random() + Math.random() - 1.5) * .12; S.drops.push({ q, y: 26 }); S.n++; S.next = g.t + .07; }
      for (let k = 1; k <= 7; k++) { g.line(X(1.6 * k), 30, X(1.6 * k), base, c.line, 1, [3, 4]); g.text(k + 'e', X(1.6 * k), base + 15, { size: 11, al: 'center', col: c.mut }); }
      g.line(x0, base, x1, base, c.mut, 1);
      S.bins.forEach((v, i) => { if (v) g.rect(x0 + i * bw, base - v * 4, bw - .5, v * 4, (c.dark ? c.ink : c.fc)); });
      for (const d of S.drops) {
        const i = Math.min(59, Math.floor(d.q / .2)), top = base - S.bins[i] * 4;
        d.y += 300 * g.dt; if (d.y >= top) { S.bins[i]++; d.dead = 1; } else g.circle(X(d.q), d.y, 3, c.acc);
      }
      S.drops = S.drops.filter(d => !d.dead);
      g.text('油滴の電荷 q（×10⁻¹⁹ C）', x0, 16, { size: 12, b: 1 });
      g.text(`測定 ${S.n} 個`, W - 12, 16, { size: 11, al: 'right', col: c.mut });
      g.text('e = 1.6×10⁻¹⁹ C の整数倍だけ', W - 12, H - 4, { size: 11, al: 'right', col: c.mut });
    }
  }],
  b: `
<h4>陰極線が「粒子」だとわかった理由</h4>
<p>真空管の陰極から出る陰極線は、電場をかけると正極側へ、磁場をかけるとローレンツ力の向きへ曲がります。曲がる向きから負電荷をもつこと、そして比電荷 $e/m$ が陰極の金属の種類によらず同じ値になることから、トムソン（1897年）は「どの原子にも共通に含まれる負の粒子＝電子の流れ」だと結論しました。</p>
<h4>運動方程式に出てくるのは $e/m$ だけ</h4>
<p>電荷 $-e$、質量 $m$ の粒子にはたらく力はローレンツ力です。</p>
<div class="eq">$\\displaystyle m\\vec a=-e(\\vec E+\\vec v\\times\\vec B)$</div>
<p>両辺を $m$ で割ると</p>
<div class="eq">$\\displaystyle \\vec a=-\\frac{e}{m}(\\vec E+\\vec v\\times\\vec B)$</div>
<div class="key">軌道を決める加速度には、$e$ と $m$ が<b>$e/m$ という組み合わせでしか入っていません</b>。だから電場・磁場で曲げる実験からわかるのは $e/m$ だけで、$e$ と $m$ を別々に知ることはできません。$e$ と $m$ がともに2倍の粒子は、まったく同じ軌道を描きます。$e$ はミリカンが別の実験で測り、両方そろって初めて $m$ が決まりました。</div>
<sim0>
<h4>電場だけ：水平投射と同じ</h4>
<p>極板に平行に速さ $v$ で入ると、垂直方向にだけ一定の加速度 $a=\\dfrac{eE}{m}$ がはたらきます。重力の代わりに電気力がはたらく水平投射です。長さ $L$ を通る時間 $t=\\dfrac{L}{v}$ の間のずれは</p>
<div class="eq">$\\displaystyle y=\\frac12\\cdot\\frac{eE}{m}\\Big(\\frac{L}{v}\\Big)^2=\\frac{eEL^2}{2mv^2}$</div>
<h4>磁場だけ：等速円運動</h4>
<p>ローレンツ力 $evB$ は速度と常に垂直なので仕事をせず、速さを変えずに向きだけを変えます。これが向心力になるので</p>
<div class="eq">$\\displaystyle m\\frac{v^2}{r}=evB\\ \\Rightarrow\\ r=\\frac{mv}{eB}$</div>
<h4>両方かけて直進させる（速度選別）</h4>
<p>電場の力と磁場の力を逆向きにして $eE=evB$ とすると、力がつり合って直進します。このとき</p>
<div class="eq">$\\displaystyle v=\\frac{E}{B}$</div>
<p>$E$ の単位は N/C、$B$ の単位は N/(C·m/s) なので、比は確かに m/s です。トムソンはこれで $v$ を求め、電場だけのときのずれ $y$ と組み合わせて</p>
<div class="eq">$\\displaystyle \\frac{e}{m}=\\frac{2yv^2}{EL^2}=\\frac{2yE}{B^2L^2}$</div>
<p>を求めました。現在の値は</p>
<div class="eq">$\\displaystyle \\frac{e}{m}=\\frac{1.60\\times10^{-19}}{9.11\\times10^{-31}}\\fallingdotseq1.76\\times10^{11}\\ \\mathrm{C/kg}$</div>
<p>水素イオン（陽子）の比電荷の約 $1840$ 倍で、「原子よりはるかに軽い粒子」であることを示しました。</p>
<h4>加速電圧と速さ</h4>
<p>電圧 $V$ で加速すると、電場が電子に $eV$ の仕事をするので $\\frac12mv^2=eV$、すなわち $v=\\sqrt{\\dfrac{2eV}{m}}\\propto\\sqrt V$。電圧を4倍にしても速さは2倍にしかなりません。</p>
<h4>ミリカンの油滴実験：電荷は「とびとび」</h4>
<p>帯電した油滴に上向きの電気力をかけて静止させると $qE=mg$。油滴の質量がわかれば電荷 $q$ が決まります。たくさんの油滴を測ると、$q$ はいつもある値の整数倍でした。</p>
<sim1>
<p>測定値が $3.2,\\ 4.8,\\ 8.0,\\ 11.2$（$\\times10^{-19}$ C）なら、差をとると $1.6$ や $3.2$ が出てきます。すべてを整数倍（$2,3,5,7$ 倍）で表せる<b>最大の値</b> $1.6\\times10^{-19}$ C が電気素量の候補です。$0.8$ でも整数倍にはなりますが、より大きい $1.6$ で全部説明できるので、$0.8$ の電荷をもつ油滴が1つも見つからない理由がなくなります。</p>
<div class="uni"><b>油滴の質量はどう測る？</b> 小さな球は空気中で速さに比例する粘性抵抗 $6\\pi\\eta rv$ を受けます（ストークスの法則、$\\eta$ は空気の粘性係数）。電場を切ると油滴はすぐに終端速度 $v_1$ になり $mg=6\\pi\\eta rv_1$。これと $m=\\frac43\\pi r^3\\rho$ から半径 $r$、したがって $m$ が決まります。電場をかけて上昇させたときの終端速度 $v_2$ からは $qE=mg+6\\pi\\eta rv_2$ となり、静止させなくても $q$ が求まります。<br>
<b>相対論による補正：</b> 加速電圧が数十 kV を超えると $v$ が光速 $c$ に近づき、$\\frac12mv^2=eV$ は成り立たなくなります。正しくは
$\\displaystyle (\\gamma-1)mc^2=eV,\\ \\gamma=\\frac{1}{\\sqrt{1-v^2/c^2}}$。
電子の静止エネルギー $mc^2=0.511$ MeV に比べて $eV$ が十分小さいとき（$\\gamma\\fallingdotseq1+\\frac{v^2}{2c^2}$）に限って、高校の式に一致します。「相対論的効果は無視」という断り書きはこのためです。</div>
<h4>試験での使い方</h4>
<ul><li>電場中は「水平投射」、磁場中は「等速円運動」の型で解く</li>
<li>直進する ⇒ $eE=evB$ で $v=E/B$</li>
<li>電場・磁場の実験から出るのは $e/m$ だけ。$e$ と $m$ は別々には出ない</li>
<li>電荷のデータ ⇒ 差をとり、全部を整数倍で表せる最大の値を探す</li></ul>`
});

/* ===================== 光電効果・光子 ===================== */
PDEEP.add('a-photo', {
  t: '光電効果で、光を強くしても電子のエネルギーが増えないのはなぜか',
  sims: [{
    h: 280, cap: '右から光子（波の細かさ＝振動数）が金属に当たる。光子1個が電子1個にエネルギー $h\\nu$ を渡す。強さを上げると光子と電子の<b>数</b>が増えるだけで、電子の速さ（$K_{\\max}$）は変わらない。下は $K_{\\max}$-$\\nu$ グラフ（傾き $h$）。',
    params: [{ k: 'nu', l: '$\\nu$ [10¹⁴Hz]', min: 3, max: 15, step: .5, v: 8, u: '' }, { k: 'I', l: '光の強さ', min: 1, max: 5, step: 1, v: 2, u: '' }, { k: 'W', l: '仕事関数 $W$', min: 1.5, max: 4.5, step: .1, v: 2.3, u: 'eV' }],
    init(g) { g.state = { ph: [], el: [], next: 0, cnt: [] }; },
    draw(g) {
      const { W, H, p, c } = g, S = g.state, hv = .4136 * p.nu, K = hv - p.W, mx = 34, top = 26, bot = 116;
      g.rect(18, top, 14, bot - top, c.mut); g.text('金属', 25, bot + 15, { size: 11, al: 'center', col: c.mut });
      while (S.next <= g.t) { S.ph.push({ x: W - 4, y: top + 8 + Math.random() * (bot - top - 16) }); S.next += (.5 + Math.random()) / (2.5 * p.I); }
      for (const f of S.ph) {
        f.x -= 200 * g.dt;
        if (f.x <= mx) { f.dead = 1; if (K > 0) { const a = (Math.random() - .5) * 1.3, sp = 30 + 55 * Math.sqrt(K); S.el.push({ x: mx, y: f.y, vx: sp * Math.cos(a), vy: sp * Math.sin(a) }); S.cnt.push(g.t); } }
      }
      S.ph = S.ph.filter(f => !f.dead);
      for (const e of S.el) { e.x += e.vx * g.dt; e.y += e.vy * g.dt; if (e.x > W - 4 || e.y < top - 6 || e.y > bot + 4) e.dead = 1; }
      S.el = S.el.filter(e => !e.dead); S.cnt = S.cnt.filter(t => t > g.t - 1);
      for (const f of S.ph) { wave(g, f.x + 24, f.y, f.x, f.y, 70 / p.nu, c.acc, 3, 0, 1.6); }
      for (const e of S.el) g.circle(e.x, e.y, 3, c.a2);
      g.text(`光子1個 hν = ${hv.toFixed(2)} eV`, 44, 16, { size: 12, b: 1, col: c.acc });
      g.text(K > 0 ? `Kmax = ${K.toFixed(2)} eV` : 'hν < W：電子は出ない', W - 8, 16, { size: 12, b: 1, al: 'right', col: K > 0 ? c.a2 : c.ng });
      if (g.t > 1) g.text(`電子 約${S.cnt.length}個/秒`, W - 8, bot + 15, { size: 11, al: 'right', col: c.mut });
      // K-ν グラフ
      const A = g.axes({ x: 34, y: 136, w: W - 50, h: H - 150, xmin: 0, xmax: 15, ymin: -4.6, ymax: 5, xl: 'ν [×10¹⁴Hz]', yl: 'Kmax [eV]' });
      const n0 = p.W / .4136;
      g.line(A.X(0), A.Y(-p.W), A.X(n0), A.Y(0), c.mut, 1.5, [4, 4]);
      g.line(A.X(n0), A.Y(0), A.X(15), A.Y(.4136 * 15 - p.W), (c.dark ? c.ink : c.fc), 2.5);
      g.text('−W', A.X(0) + 8, A.Y(-p.W) - 4, { size: 11, b: 1, col: (c.dark ? c.ink : c.fc) });
      g.line(A.X(n0), A.Y(0) - 4, A.X(n0), A.Y(0) + 4, (c.dark ? c.ink : c.fc), 2); g.text('ν₀', A.X(n0) - 2, A.Y(0) + 15, { size: 11, al: 'right', col: (c.dark ? c.ink : c.fc) });
      g.text('傾き h（金属によらない）', A.X(15) - 2, A.Y(.4136 * 15 - p.W) - 6, { size: 11, al: 'right', col: (c.dark ? c.ink : c.fc) });
      g.circle(A.X(p.nu), A.Y(Math.max(0, K)), 5, K > 0 ? c.acc : null, c.acc, 2);
    }
  }, {
    h: 220, cap: '陽極の電位 $V$ と光電流 $I$。点線は比較用（$\\nu=10$、強さ 3）。強さを変えると飽和電流だけが、振動数を変えると阻止電圧 $V_0$ だけが動く（仕事関数 2.3 eV、曲線の形は模式的）。',
    params: [{ k: 'nu', l: '$\\nu$ [10¹⁴Hz]', min: 6, max: 15, step: .5, v: 10, u: '' }, { k: 'I', l: '光の強さ', min: 1, max: 5, step: 1, v: 3, u: '' }],
    draw(g) {
      const { W, H, p, c } = g;
      const cur = (V, nu, I) => { const V0 = .4136 * nu - 2.3; if (V0 <= 0) return 0; if (V >= 0) return I * (.8 + .2 * (1 - Math.exp(-V / .5))); if (V <= -V0) return 0; return I * .8 * Math.pow(1 + V / V0, 1.6); };
      const A = g.axes({ x: 30, y: 30, w: W - 44, h: H - 56, xmin: -5, xmax: 3, ymin: 0, ymax: 5.6, xl: 'V [V]', yl: 'I' });
      g.line(A.X(0), A.Y(0), A.X(0), A.Y(5.6), c.line, 1, [3, 3]);
      const curve = (nu, I) => { const q = []; for (let i = 0; i <= 200; i++) { const V = -5 + 8 * i / 200; q.push([A.X(V), A.Y(cur(V, nu, I))]); } return q; };
      g.poly(curve(10, 3), c.mut, 1.5, null, [4, 4]);
      g.poly(curve(p.nu, p.I), (c.dark ? c.ink : c.fc), 2.5);
      const V0 = .4136 * p.nu - 2.3;
      if (V0 > 0) { g.line(A.X(-V0), A.Y(0) - 5, A.X(-V0), A.Y(0) + 5, c.acc, 2.5); g.text('−V₀', A.X(-V0), A.Y(0) + 16, { size: 11, b: 1, al: 'center', col: c.acc }); }
      const V = -5 + 8 * (.5 - .5 * Math.cos(g.t * .9)), I = cur(V, p.nu, p.I);
      g.circle(A.X(V), A.Y(I), 5, c.acc);
      g.text(V0 > 0 ? `阻止電圧 V₀ = ${V0.toFixed(2)} V` : 'hν < W：電流は流れない', 8, 16, { size: 12, b: 1, col: c.acc });
      g.text(`飽和電流 ∝ 強さ（${p.I}）`, W - 8, 16, { size: 12, b: 1, al: 'right', col: (c.dark ? c.ink : c.fc) });
    }
  }],
  b: `
<h4>波の理論では説明できなかった3つの事実</h4>
<ul><li>限界振動数 $\\nu_0$ より低い振動数の光は、どんなに強くしても電子を出さない</li>
<li>飛び出す電子の運動エネルギーの最大値 $K_{\\max}$ は振動数で決まり、光の強さによらない</li>
<li>弱い光でも、当てた瞬間に電子が出る（遅れがない）</li></ul>
<p>光が連続的に広がる波なら、強い光ほど電子を激しく揺さぶり、弱い光でも時間をかければエネルギーがたまるはずです。現実はどれも逆でした。</p>
<h4>アインシュタインの答え：光はエネルギーの粒（光子）</h4>
<div class="key">振動数 $\\nu$ の光は、エネルギー $h\\nu$ の光子の集まりです。そして<b>電子1個は光子1個を丸ごと吸収する</b>（1対1）。<br>
・光子1個の $h\\nu$ が仕事関数 $W$ に足りなければ、何個来ても電子は出ない → $h\\nu_0=W$<br>
・足りれば、残りが運動エネルギーになる → $K_{\\max}=h\\nu-W$<br>
・光を強くする＝光子の<b>数</b>を増やすこと。1個あたりの $h\\nu$ は同じなので $K_{\\max}$ は変わらず、飛び出す電子の数（光電流）だけが増える</div>
<p>「最大」とつくのは、表面近くの電子は $W$ だけで出られますが、内側の電子は出てくるまでに余分にエネルギーを失うからです。$W$ は「最も楽に取り出せる電子に必要なエネルギー」です。</p>
<sim0>
<h4>$K$-$\\nu$ グラフの読み方</h4>
<p>$K_{\\max}=h\\nu-W$ は $\\nu$ の1次関数です。</p>
<ul><li>傾き＝$h$。どの金属でも同じ（$h$ は自然の定数）</li>
<li>横軸との交点＝限界振動数 $\\nu_0=\\dfrac{W}{h}$</li>
<li>縦軸との交点（延長）＝$-W$</li></ul>
<p>仕事関数の大きい金属に替えると、直線は傾きを変えずに右へ平行移動します。</p>
<h4>阻止電圧：$K_{\\max}$ を電圧で測る</h4>
<p>陽極の電位を陰極より低くすると、電子は電場に逆らって進むので運動エネルギーを失います。最も速い電子でも届かなくなる電圧が阻止電圧 $V_0$ で、エネルギー保存から</p>
<div class="eq">$\\displaystyle eV_0=K_{\\max}=h\\nu-W$</div>
<p>阻止電圧 $2.0$ V なら $K_{\\max}=1.6\\times10^{-19}\\times2.0=3.2\\times10^{-19}$ J（$=2.0$ eV）。$eV_0$ を $\\nu$ に対してプロットすると、傾きから $h$、切片から $W$ が実験で求まります（ミリカンは実際にこの方法で $h$ を測りました）。</p>
<sim1>
<p>$I$-$V$ グラフは、<b>阻止電圧が同じ ⇒ 振動数が同じ</b>、<b>飽和電流が大きい ⇒ 光子の数が多い（強い）</b>と読みます。飽和電流は「1秒間に飛び出した電子が全部陽極に届いた」ときの電流なので、光子の数に比例します。</p>
<div class="uni"><b>光子の運動量 $p=\\dfrac{h}{\\lambda}$ の根拠：</b> 特殊相対性理論では、質量 $m$ の粒子のエネルギー $E$ と運動量 $p$ の間に
<div class="eq">$\\displaystyle E^2=(pc)^2+(mc^2)^2$</div>
が成り立ちます。光子は質量 $0$ なので $E=pc$、すなわち
<div class="eq">$\\displaystyle p=\\frac{E}{c}=\\frac{h\\nu}{c}=\\frac{h}{\\lambda}$</div>
古典電磁気学でも「エネルギー $E$ を運ぶ光は運動量 $E/c$ も運ぶ（光の圧力）」ことが知られていて、矛盾しません。<br>
<b>「遅れがない」の見積もり：</b> 強さ $1$ W/m² の光を原子1個ぶんの面積 $(10^{-10}\\ \\mathrm{m})^2$ で受けると、受け取る仕事率は $10^{-20}$ W。$2$ eV $=3.2\\times10^{-19}$ J をためるのに約 $30$ 秒かかる計算ですが、実際には $10^{-9}$ 秒以内に電子が出ます。エネルギーが広がって少しずつ届くのではなく、粒としてまとめて届く証拠です。</div>
<p>光電効果は光の<b>粒子性</b>を示します。一方、干渉や回折は<b>波動性</b>を示します。光は両方の性質をもつのです。</p>
<h4>試験での使い方</h4>
<ul><li>「強さ」→ 光子の数 → 電子の数・飽和電流。「振動数」→ 1個のエネルギー → $K_{\\max}$・阻止電圧</li>
<li>$K$-$\\nu$ グラフ：傾き $h$、横切片 $\\nu_0$、縦切片 $-W$</li>
<li>単位：$1$ eV $=1.60\\times10^{-19}$ J。$hc\\fallingdotseq1240$ eV·nm を覚えると速い（波長 $400$ nm なら $3.1$ eV）</li></ul>`
});

/* ===================== X線・コンプトン効果 ===================== */
PDEEP.add('a-xray', {
  t: 'X線の最短波長はなぜ電圧で決まり、特性X線の波長はなぜ動かないのか',
  sims: [{
    h: 240, cap: 'モリブデン陽極のX線スペクトル（連続部分はクラマースの式による模式図）。棒は届いたX線光子を波長ごとに数えたもの。電圧を上げると最短波長 $\\lambda_{\\min}$ は左へ動くが、特性X線（$\\mathrm{K}\\alpha$・$\\mathrm{K}\\beta$）の位置は動かない。',
    params: [{ k: 'V', l: '加速電圧 $V$', min: 15, max: 50, step: 1, v: 30, u: 'kV' }],
    init(g) {
      const V = g.p.V, lm = 1.24 / V, l0 = .02, l1 = .15, nb = 65;
      const f = l => { let s = l > lm ? (l / lm - 1) / (l * l) : 0; if (V > 20) { const a = 400 * Math.sqrt(V / 20 - 1); s += a * Math.exp(-(((l - .0709) / .0011) ** 2)) + .3 * a * Math.exp(-(((l - .0632) / .0011) ** 2)); } return s; };
      let fm = 0, F = 0; for (let i = 0; i <= 1300; i++) { const v = f(l0 + (l1 - l0) * i / 1300); fm = Math.max(fm, v); F += v * (l1 - l0) / 1300; }
      g.state = { f, fm, F, lm, l0, l1, nb, bins: new Array(nb).fill(0), tot: 0, t0: 0 };
    },
    draw(g) {
      const { W, H, p, c } = g, S = g.state, db = (S.l1 - S.l0) / S.nb;
      if (g.t - S.t0 > 9) { S.bins.fill(0); S.tot = 0; S.t0 = g.t; }
      for (let k = 0; k < 120; k++) { const l = S.l0 + Math.random() * (S.l1 - S.l0); if (Math.random() * S.fm < S.f(l)) { S.bins[Math.min(S.nb - 1, Math.floor((l - S.l0) / db))]++; S.tot++; } }
      const A = g.axes({ x: 30, y: 34, w: W - 42, h: H - 60, xmin: S.l0, xmax: S.l1, ymin: 0, ymax: 620, xl: 'λ [nm]', yl: '強さ' });
      if (S.tot) alpha(g, .45, () => S.bins.forEach((b, i) => { const v = b / S.tot * S.F / db; if (v > 0) g.rect(A.X(S.l0 + i * db), A.Y(Math.min(620, v)), A.X(S.l0 + db) - A.X(S.l0) - .5, A.Y(0) - A.Y(Math.min(620, v)), (c.dark ? c.ink : c.fc)); }));
      const pts = []; for (let i = 0; i <= 600; i++) { const l = S.l0 + (S.l1 - S.l0) * i / 600; pts.push([A.X(l), A.Y(Math.min(620, S.f(l)))]); }
      g.poly(pts, (c.dark ? c.ink : c.fc), 2);
      for (const l of [.05, .1]) g.text(l.toFixed(2), A.X(l), A.Y(0) + 14, { size: 11, al: 'center', col: c.mut });
      if (S.lm > S.l0) { g.line(A.X(S.lm), A.Y(0), A.X(S.lm), A.Y(560), c.acc, 1.5, [4, 3]); g.text('λmin', A.X(S.lm) + 3, A.Y(560) + 2, { size: 11, b: 1, col: c.acc }); }
      if (p.V > 20) { g.text('Kα', A.X(.0709) + 5, A.Y(Math.min(600, S.f(.0709))) + 12, { size: 11, b: 1, col: c.a4 }); g.text('Kβ', A.X(.0632) - 4, A.Y(Math.min(600, S.f(.0632))) + 12, { size: 11, b: 1, al: 'right', col: c.a4 }); }
      g.text(`λmin = hc/eV = ${(1.24 / p.V).toFixed(4)} nm`, 8, 16, { size: 12, b: 1, col: c.acc });
      g.text(p.V > 20 ? '特性X線の位置は不変' : '20 kV 以下：K殻を電離できず特性X線なし', W - 8, 32, { size: 11, al: 'right', col: c.a4 });
    }
  }, {
    h: 260, cap: 'ブラッグ反射。下の面で反射する波（色ちがい）は、太線の分 $2d\\sin\\theta$ だけ長く進む。それが波長の整数倍のとき出ていく波の山がそろう。下のグラフは6枚の面からの反射を足した強さ。',
    params: [{ k: 'th', l: '面となす角 $\\theta$', min: 5, max: 60, step: 1, v: 20, u: '°' }, { k: 'lam', l: '波長 $\\lambda/d$', min: .4, max: 1.4, step: .05, v: .7, u: '' }],
    draw(g) {
      const { W, H, p, c } = g, th = p.th * Math.PI / 180, D = 30, y1 = 82, ax = 120, wl = p.lam * D, sn = Math.sin(th);
      const ui = [Math.cos(th), sn], uo = [Math.cos(th), -sn], A = [ax, y1], B = [ax, y1 + D], L = Math.min(110, (y1 - 26) / sn);
      for (let r = 0; r < 3; r++) for (let x = 8; x < W; x += 20) g.circle(x + (ax - 8) % 20, y1 + r * D, 3, c.line);
      for (let r = 0; r < 3; r++) g.line(0, y1 + r * D, W, y1 + r * D, c.line, 1, [2, 5]);
      const P = [B[0] - D * sn * ui[0], B[1] - D * sn * ui[1]], Q = [B[0] + D * sn * uo[0], B[1] + D * sn * uo[1]];
      g.line(A[0], A[1], P[0], P[1], c.mut, 1, [3, 3]); g.line(A[0], A[1], Q[0], Q[1], c.mut, 1, [3, 3]);
      alpha(g, .55, () => g.poly([P, B, Q], c.acc, 6));
      const ph = g.t * 5;
      const s2 = L + D * sn;
      wavePath(g, [[A[0] - L * ui[0], A[1] - L * ui[1]], A, [A[0] + L * uo[0], A[1] + L * uo[1]]], wl, c.a2, ph, 3.5);
      wavePath(g, [[B[0] - s2 * ui[0], B[1] - s2 * ui[1]], B, [B[0] + s2 * uo[0], B[1] + s2 * uo[1]]], wl, c.a4, ph, 3.5);
      g.text('d', ax + 6, y1 + D / 2 + 4, { size: 12, b: 1, col: c.mut });
      const r = 2 * sn / p.lam, ok = Math.abs(r - Math.round(r)) < .06 && Math.round(r) >= 1;
      g.text(`経路差 2d sinθ = ${r.toFixed(2)} λ`, 8, 16, { size: 12, b: 1, col: c.acc });
      g.text(ok ? `強め合う（n = ${Math.round(r)}）` : '弱め合う', W - 8, 16, { size: 12, b: 1, al: 'right', col: ok ? c.ok : c.ng });
      // 強さのグラフ
      const G = g.axes({ x: 30, y: 180, w: W - 42, h: H - 200, xmin: 0, xmax: 60, ymin: 0, ymax: 1.1, xl: 'θ [°]', yl: '' });
      const N = 6, Iof = t => { const d = TAU * 2 * Math.sin(t * Math.PI / 180) / p.lam, s = Math.sin(d / 2); return Math.abs(s) < 1e-6 ? 1 : (Math.sin(N * d / 2) / (N * s)) ** 2; };
      const q = []; for (let i = 0; i <= 300; i++) { const t = 60 * i / 300; q.push([G.X(t), G.Y(Iof(t))]); } g.poly(q, (c.dark ? c.ink : c.fc), 1.8);
      g.line(G.X(p.th), G.Y(0), G.X(p.th), G.Y(1.1), c.acc, 1.5); g.text('反射の強さ', G.X(0) + 4, G.Y(1.1) + 2, { size: 11, col: c.mut });
    }
  }, {
    h: 240, cap: '光子と静止した電子の衝突。見やすくするため入射波長を $5.00$ pm（γ線並み）として描いている。散乱角 $\\phi$ が大きいほど電子が多くのエネルギーをもらい、散乱光子の波長が長くなる。右は運動量の三角形 $\\vec p=\\vec p\\,\'+\\vec p_e$。',
    params: [{ k: 'phi', l: '散乱角 $\\phi$', min: 0, max: 180, step: 5, v: 90, u: '°' }],
    draw(g) {
      const { W, H, p, c } = g, ph = p.phi * Math.PI / 180, l = 5, dl = 2.426 * (1 - Math.cos(ph)), l2 = l + dl, P = 1 / l, P2 = 1 / l2;
      const ex = P - P2 * Math.cos(ph), ey = P2 * Math.sin(ph), en = Math.hypot(ex, ey);
      const cx = 105, cy = 128, per = 3.4, t = g.t % per, tin = 1.1, wl0 = 12;
      g.line(6, cy, W - 120, cy, c.line, 1, [3, 4]);
      if (p.phi > 0) { g.ctx.save(); g.ctx.strokeStyle = c.mut; g.ctx.lineWidth = 1; g.ctx.beginPath(); g.ctx.arc(cx, cy, 26, -ph, 0); g.ctx.stroke(); g.ctx.restore(); g.text('φ', cx + 30 * Math.cos(ph / 2), cy - 30 * Math.sin(ph / 2), { size: 12, b: 1, col: c.mut }); }
      if (t < tin) {
        const fr = 8 + (cx - 8) * t / tin; wave(g, Math.max(6, fr - 70), cy, fr, cy, wl0, c.acc, 4, g.t * 8, 2);
        g.circle(cx, cy, 6, c.a2);
      } else {
        const tt = t - tin, d = Math.min(95, 12 + tt * 80);
        const dx = Math.cos(ph), dy = -Math.sin(ph);
        wave(g, cx + dx * Math.max(10, d - 70), cy + dy * Math.max(10, d - 70), cx + dx * d, cy + dy * d, wl0 * l2 / l, c.a4, 4, g.t * 8, 2);
        const de = en > 1e-6 ? Math.min(60, tt * 40) : 0, ux = en > 1e-6 ? ex / en : 0, uy = en > 1e-6 ? ey / en : 0;
        g.circle(cx + ux * de, cy + uy * de, 6, c.a2);
        if (de > 10) g.text('電子', cx + ux * de + 9, cy + uy * de + 4, { size: 11, col: c.a2 });
      }
      // 運動量の三角形
      const O = [W - 96, 92], s = 72;
      const T1 = [O[0] + s, O[1]], T2 = [O[0] + s * (P2 / P) * Math.cos(ph), O[1] - s * (P2 / P) * Math.sin(ph)];
      g.arrow(O[0], O[1], T1[0], T1[1], c.acc, 2); g.text('p', T1[0] - 6, O[1] + 14, { size: 12, b: 1, col: c.acc });
      g.arrow(O[0], O[1], T2[0], T2[1], c.a4, 2); g.text('p′', T2[0] + (Math.cos(ph) > 0 ? 4 : -14), T2[1] - 4, { size: 12, b: 1, col: c.a4 });
      if (en > 1e-6) { g.arrow(T2[0], T2[1], T1[0], T1[1], c.a2, 2); g.text('pₑ', (T1[0] + T2[0]) / 2 + 6, (T1[1] + T2[1]) / 2 + 12, { size: 12, b: 1, col: c.a2 }); }
      g.text(`Δλ = (h/mc)(1−cosφ) = ${dl.toFixed(2)} pm`, 8, H - 26, { size: 12, b: 1, col: c.a4 });
      g.text(`λ = 5.00 pm → λ′ = ${l2.toFixed(2)} pm`, 8, H - 8, { size: 12, col: c.ink });
      g.text('入射', 10, cy - 10, { size: 11, col: c.acc });
    }
  }],
  b: `
<h4>X線管で起こっていること</h4>
<p>電圧 $V$ で加速された電子は、運動エネルギー $eV$ をもって陽極（ターゲット）の金属に突っ込みます。そこで起こることは2種類あり、それぞれがX線スペクトルの2つの成分になります。</p>
<sim0>
<h4>連続X線：急ブレーキの光</h4>
<p>電子が原子核の近くを通ると、クーロン力で急に曲げられ減速します。加速度運動する電荷は電磁波を出す（制動放射）ので、失ったエネルギーがX線光子になります。1回にどれだけ失うかはばらばらなので、いろいろな波長が混ざった連続スペクトルになります。</p>
<div class="key">光子1個が受け取れるエネルギーは、多くても電子1個の運動エネルギー全部 $eV$ までです。だから
<div class="eq">$\\displaystyle \\frac{hc}{\\lambda_{\\min}}=eV\\ \\Rightarrow\\ \\lambda_{\\min}=\\frac{hc}{eV}$</div>
最短波長は<b>電子1個のエネルギー</b>だけで決まり、ターゲットの金属によりません。電圧を上げると $V$ に反比例して短くなります。光電効果の逆の過程（電子のエネルギー → 光子1個）と見ることもできます。</div>
<p>例：$V=2.0\\times10^4$ V のとき</p>
<div class="eq">$\\displaystyle \\lambda_{\\min}=\\frac{6.6\\times10^{-34}\\times3.0\\times10^8}{1.6\\times10^{-19}\\times2.0\\times10^4}$</div>
<div class="eq">$\\fallingdotseq6.2\\times10^{-11}\\ \\mathrm{m}$</div>
<p>次元で見ても、$hc$ は（エネルギー）×（長さ）、$eV$ はエネルギーなので、比は長さです。</p>
<h4>特性X線：原子の「指紋」</h4>
<p>高速の電子が陽極の原子の内側の電子（K殻など）をはじき出すと、空いた席に外側の殻の電子が落ちてきます。そのエネルギー差が光子になります。</p>
<div class="eq">$\\displaystyle h\\nu=E_{\\text{外側}}-E_{\\text{内側}}$</div>
<p>エネルギー準位は原子の種類で決まっているので、波長は金属に固有で、<b>加速電圧を変えても動きません</b>。電圧が効くのは「内側の電子をはじき出せるか」と「何回起こるか（強さ）」だけです。L殻→K殻が $\\mathrm{K}\\alpha$ 線、M殻→K殻が $\\mathrm{K}\\beta$ 線です。</p>
<div class="uni"><b>モーズリーの法則：</b> K殻の電子から見ると、原子核の電荷 $Ze$ はもう1個のK殻電子にほぼ $e$ だけ遮られ、$(Z-1)e$ に見えます。水素型原子のエネルギー準位は核電荷の2乗に比例する（$-13.6Z^2/n^2$ eV）ので
<div class="eq">$\\displaystyle h\\nu_{\\mathrm{K}\\alpha}\\fallingdotseq13.6(Z-1)^2\\Big(1-\\frac14\\Big)\\ \\mathrm{eV}$</div>
モリブデン（$Z=42$）なら約 $17$ keV、波長 $0.072$ nm で、実測の $0.071$ nm とよく合います。$\\sqrt\\nu\\propto Z-1$ なので特性X線から原子番号が決まり、周期表の並び順が原子番号（核の電荷）であることが確かめられました。</div>
<h4>ブラッグの条件：X線が波である証拠</h4>
<p>結晶の原子は、間隔 $d$ の平行な面に並んでいます。各面で少しずつ反射されたX線が干渉し、隣の面で反射した波との<b>道のりの差</b>が波長の整数倍のとき強め合います。下の面で反射する波は、行きと帰りで $d\\sin\\theta$ ずつ余分に進むので</p>
<div class="eq">$\\displaystyle 2d\\sin\\theta=n\\lambda\\quad(n=1,2,\\ldots)$</div>
<sim1>
<p>$\\theta$ は<b>格子面となす角</b>です（法線となす角なら $\\sin$ が $\\cos$ に変わる）。反射で波長は変わりません。ずれるのは道のりで、何十枚もの面からの波がそろったときだけ強め合うので、条件を少しでも外れるとほとんど打ち消し合い、鋭いピークになります。</p>
<h4>コンプトン効果：X線は運動量をもつ粒でもある</h4>
<p>X線を物質に当てると、散乱X線の中に<b>波長が長くなったもの</b>が混ざります。波の理論では、揺さぶられた電子は同じ振動数で振動して同じ波長の波を出すはずなので、説明できません。光子が電子とビリヤードのように衝突し、電子にエネルギーを渡すと考えると、光子のエネルギー $\\dfrac{hc}{\\lambda}$ が減って波長が長くなることが説明できます。</p>
<sim2>
<div class="key">衝突では<b>エネルギー保存（1本）と運動量保存（入射方向・垂直方向の2本）</b>が成り立ちます。光子の運動量は $p=\\dfrac{h}{\\lambda}$。運動量の2本を2乗して足すと電子の向き $\\alpha$ が消え（余弦定理）、エネルギーの式と合わせて $v$ を消すと $\\Delta\\lambda$ が出ます。</div>
<div class="uni"><b>相対論で正確に導く：</b> 光子のエネルギーは $pc$、電子のエネルギー $E_e$ は $E_e^2=(p_ec)^2+(mc^2)^2$ を満たします。保存則は
<div class="eq">$pc+mc^2=p'c+E_e$</div>
<div class="eq">$\\vec p=\\vec p\\,'+\\vec p_e$</div>
運動量の式から $p_e^2=p^2+p'^2-2pp'\\cos\\phi$、エネルギーの式から $E_e=(p-p')c+mc^2$。これらを $E_e^2-(p_ec)^2=(mc^2)^2$ に入れて整理すると
<div class="eq">$\\displaystyle mc(p-p')=pp'(1-\\cos\\phi)$</div>
両辺を $pp'$ で割り、$\\dfrac1{p'}-\\dfrac1p=\\dfrac{\\lambda'-\\lambda}{h}$ を使うと
<div class="eq">$\\displaystyle \\lambda'-\\lambda=\\frac{h}{mc}(1-\\cos\\phi)$</div>
近似なしで成り立ちます。高校の問題では電子の運動エネルギーを $\\frac12mv^2$ とし、$\\dfrac{\\lambda}{\\lambda'}+\\dfrac{\\lambda'}{\\lambda}\\fallingdotseq2$ と近似して同じ式を出しますが、それは電子が光速よりずっと遅い場合の近似です。</div>
<p>$\\dfrac{h}{mc}=\\dfrac{6.63\\times10^{-34}}{9.11\\times10^{-31}\\times3.00\\times10^8}\\fallingdotseq2.43\\times10^{-12}$ m（コンプトン波長）。$\\phi=90^\\circ$ でずれはこの値、真後ろ（$\\phi=180^\\circ$）で最大の2倍、$\\phi=0$ では $0$ です。可視光（約 $5\\times10^{-7}$ m）ではずれの割合が $10^{-5}$ 程度で気づかれず、X線（約 $10^{-10}$ m）で初めて目立つのはこのためです。</p>
<h4>試験での使い方</h4>
<ul><li>$\\lambda_{\\min}=hc/eV$ は電圧だけ、特性X線の波長は金属だけで決まる</li>
<li>ブラッグ：経路差 $2d\\sin\\theta$。角が「面となす角」か確認。反射で波長は変わらない</li>
<li>コンプトン：エネルギー保存1本＋運動量保存2本。2乗して足して角度を消す</li>
<li>$\\Delta\\lambda$ の検算：$\\phi\\to0$ で $0$、$h/mc$ は長さの次元</li></ul>`
});

/* ===================== 物質波・ボーア模型 ===================== */
PDEEP.add('a-bohr', {
  t: '水素原子のエネルギーは、なぜとびとびの $-13.6/n^2$ eV になるのか',
  sims: [{
    h: 240, cap: '原子核のまわりを進む電子の波。濃い線が1周目、薄い線が2周目以降。1周の長さに波がちょうど整数個入るときだけ、何周しても同じ形に重なる。$n=3.5$ などにすると、周ごとに山と谷がずれて打ち消し合う。',
    params: [{ k: 'n', l: '波の数 $n$', min: 1, max: 6, step: .1, v: 3, u: '' }],
    draw(g) {
      const { W, H, p, c } = g, cx = W / 2, cy = H / 2 + 10, R = 70, A = 9, n = p.n;
      g.circle(cx, cy, R, null, c.line, 1); g.circle(cx, cy, 5, c.acc);
      const al = [1, .45, .28, .16];
      for (let k = 3; k >= 0; k--) {
        const pts = []; for (let th = TAU * k; th <= TAU * (k + 1) + .001; th += .02) { const r = R + A * Math.sin(n * th - 2 * g.t); pts.push([cx + r * Math.cos(th), cy - r * Math.sin(th)]); }
        alpha(g, al[k], () => g.poly(pts, (c.dark ? c.ink : c.fc), k ? 1.6 : 2.6));
      }
      const ok = Math.abs(n - Math.round(n)) < 1e-3;
      g.text(`円周 2πr = ${n.toFixed(1)} λ`, 8, 18, { size: 12, b: 1 });
      g.text(ok ? '1周で位相がそろう → 安定な定在波' : '1周で位相がずれる → 重なると打ち消す', 8, 36, { size: 12, b: 1, col: ok ? c.ok : c.ng });
      if (ok) g.text(`mvr = ${Math.round(n)}·h/2π`, W - 8, H - 8, { size: 12, al: 'right', col: (c.dark ? c.ink : c.fc) });
    }
  }, {
    h: 270, cap: '水素原子のエネルギー準位（縦軸は実際の比率）。上の準位から選んだ準位へ電子が落ち、差のエネルギーの光子を1個出す。落ちる先が $n=1$ でライマン系列、$n=2$ でバルマー系列、$n=3$ でパッシェン系列。',
    params: [{ k: 'nl', l: '落ちる先の $n$', min: 1, max: 3, step: 1, v: 2, u: '' }],
    draw(g) {
      const { W, H, p, c } = g, top = 24, bh = H - 40, Y = E => top + bh * (-E / 13.6), x0 = 48, x1 = 196, nl = p.nl;
      const En = n => -13.6 / (n * n), col = [c.a4, c.acc, c.a3][nl - 1], name = ['ライマン系列（紫外線）', 'バルマー系列（可視光）', 'パッシェン系列（赤外線）'][nl - 1];
      g.line(x0, top, x1, top, c.mut, 1, [3, 3]); g.text('0 eV（電離）', x1 + 4, top + 4, { size: 11, col: c.mut });
      for (let n = 1; n <= 7; n++) { const y = Y(En(n)); g.line(x0, y, x1, y, n === nl ? c.ink : c.mut, n === nl ? 2.5 : 1); }
      for (let n = 1; n <= 3; n++) { const y = Y(En(n)); g.text(`n=${n}`, x0 - 5, y + 4, { size: 11, al: 'right', col: c.ink }); g.text(`${En(n).toFixed(2)} eV`, x1 + 4, y + 4, { size: 11, col: c.mut }); }
      const per = 1.8, cnt = 6 - nl, idx = Math.floor(g.t / per) % cnt, nu = nl + 1 + idx, ph = (g.t % per) / per;
      const AX = k => x0 + 14 + (k - nl - 1) * 26;
      for (let k = nl + 1; k <= 6; k++) if (k !== nu) alpha(g, .3, () => g.arrow(AX(k), Y(En(k)), AX(k), Y(En(nl)), col, 1.5));
      const ya = Y(En(nu)), yb = Y(En(nl)), x = AX(nu);
      g.arrow(x, ya, x, yb, col, 2.5);
      const ye = ph < .35 ? ya : ph < .6 ? ya + (yb - ya) * (ph - .35) / .25 : yb;
      g.circle(x, ye, 5, c.a2);
      const dE = En(nu) - En(nl), lam = 1239.8 / dE;
      if (ph >= .6) { const fr = x + 8 + (W - x - 18) * (ph - .6) / .4; wave(g, Math.max(x + 8, fr - 60), yb + 14, fr, yb + 14, 3 + 3.2 * Math.log(lam / 80), col, 4, g.t * 10, 2); }
      const tx = W - 8, ty = 128;
      g.text(`${nu} → ${nl}`, tx, ty, { size: 13, b: 1, al: 'right', col });
      g.text(`ΔE = ${dE.toFixed(2)} eV`, tx, ty + 18, { size: 12, al: 'right' });
      g.text(`λ = hc/ΔE = ${lam.toFixed(0)} nm`, tx, ty + 36, { size: 12, al: 'right' });
      g.text(name, tx, ty + 54, { size: 11, al: 'right', col });
    }
  }, {
    h: 200, cap: '箱（幅 $L$）に閉じこめた粒子の波。壁で振幅 $0$ の定在波だけが許され、$\\lambda=2L/n$。エネルギーは $n^2$ に比例してとびとびになる（右はエネルギー準位）。',
    params: [{ k: 'n', l: '量子数 $n$', min: 1, max: 5, step: 1, v: 2, u: '' }],
    draw(g) {
      const { W, H, p, c } = g, x0 = 24, x1 = W - 100, mid = H / 2 + 6, A = 52, n = p.n;
      g.line(x0, 26, x0, H - 14, c.ink, 3); g.line(x1, 26, x1, H - 14, c.ink, 3); g.line(x0, mid, x1, mid, c.line, 1, [3, 4]);
      const env = [], env2 = [], pts = [];
      for (let i = 0; i <= 200; i++) { const x = x0 + (x1 - x0) * i / 200, s = Math.sin(n * Math.PI * i / 200); pts.push([x, mid - A * s * Math.cos(.7 * n * n * g.t)]); env.push([x, mid - A * Math.abs(s)]); env2.push([x, mid + A * Math.abs(s)]); }
      g.poly(env, c.line, 1, null, [2, 3]); g.poly(env2, c.line, 1, null, [2, 3]);
      g.poly(pts, (c.dark ? c.ink : c.fc), 2.5);
      g.text(`λ = 2L/${n}`, x0 + 6, 18, { size: 12, b: 1, col: (c.dark ? c.ink : c.fc) });
      const lx = W - 80, Yl = k => H - 18 - (H - 44) * k * k / 25;
      for (let k = 1; k <= 5; k++) g.line(lx, Yl(k), W - 22, Yl(k), k === n ? c.acc : c.mut, k === n ? 3 : 1);
      g.text(`E = ${n * n}E₁`, W - 8, 18, { size: 12, b: 1, al: 'right', col: c.acc });
    }
  }],
  b: `
<h4>物質波：粒子にも波長がある</h4>
<p>光子には $p=\\dfrac{h}{\\lambda}$ の関係がありました。ド・ブロイ（1924年）は逆に、電子などの粒子も波の性質をもち、その波長は</p>
<div class="eq">$\\displaystyle \\lambda=\\frac{h}{p}=\\frac{h}{mv}$</div>
<p>だと考えました。電圧 $V$ で加速した電子なら $\\frac{p^2}{2m}=eV$ より $p=\\sqrt{2meV}$ なので</p>
<div class="eq">$\\displaystyle \\lambda=\\frac{h}{\\sqrt{2meV}}\\propto\\frac{1}{\\sqrt V}$</div>
<p>$100$ V で約 $1.2\\times10^{-10}$ m となり、結晶の原子間隔と同じくらいです。だから電子線を結晶に当てるとX線と同じ回折が起こり（デビソンとジャーマーの実験）、ブラッグの条件 $2d\\sin\\theta=n\\dfrac{h}{mv}$ がそのまま使えます。一方、野球のボール（$0.15$ kg、$40$ m/s）では $\\lambda\\sim10^{-34}$ m と小さすぎて、波の性質は見えません。</p>
<h4>ボーアの量子条件＝円周に波がちょうど入る</h4>
<sim0>
<div class="key">電子の波が原子核のまわりを1周して戻ってきたとき、位相がそろっていないと、何周もするうちに打ち消し合って消えてしまいます。安定に存在できるのは、円周が波長のちょうど整数倍になる軌道だけです。
<div class="eq">$\\displaystyle 2\\pi r=n\\lambda=n\\frac{h}{mv}\\quad(n=1,2,3,\\ldots)$</div>
これはボーアが最初に仮定した $mvr=n\\dfrac{h}{2\\pi}$（角運動量がとびとび）と同じ式です。とびとびのエネルギーは「波が閉じる」ことから生まれます。</div>
<h4>軌道半径とエネルギーを出す</h4>
<p>クーロン力が向心力：$m\\dfrac{v^2}{r}=k\\dfrac{e^2}{r^2}$。量子条件から $v=\\dfrac{nh}{2\\pi mr}$ を代入して $v$ を消すと</p>
<div class="eq">$\\displaystyle r_n=\\frac{h^2}{4\\pi^2kme^2}\\,n^2$</div>
<p>$n=1$ で $r_1\\fallingdotseq5.3\\times10^{-11}$ m（ボーア半径）。半径は $n^2$ に比例します。次元を確かめると、$ke^2$ は（エネルギー）×（長さ）、$h^2/m$ は（エネルギー）×（長さ）$^2$ なので、比は長さです。</p>
<p>エネルギーは、運動方程式から $\\frac12mv^2=\\dfrac{ke^2}{2r}$ なので</p>
<div class="eq">$\\displaystyle E=\\frac12mv^2-\\frac{ke^2}{r}=-\\frac{ke^2}{2r}$</div>
<div class="eq">$\\displaystyle E_n=-\\frac{2\\pi^2k^2me^4}{h^2}\\cdot\\frac{1}{n^2}$</div>
<div class="eq">$\\displaystyle =-\\frac{13.6}{n^2}\\ \\mathrm{eV}$</div>
<p>負なのは「無限遠で静止」を $0$ としたとき、電子が原子核に束縛されていることを表します。基底状態（$n=1$）の電子を引き離すのに必要な電離エネルギーは $13.6$ eV です。</p>
<h4>スペクトル線：準位の差が光子になる</h4>
<sim1>
<p>電子が上の準位 $n'$ から下の準位 $n$ に移ると、差のエネルギーをもつ光子を1個出します（ボーアの振動数条件）。</p>
<div class="eq">$\\displaystyle \\frac{hc}{\\lambda}=E_{n'}-E_n$</div>
<div class="eq">$\\displaystyle \\frac1\\lambda=R\\Big(\\frac1{n^2}-\\frac1{n'^2}\\Big)$</div>
<div class="eq">$\\displaystyle R=\\frac{2\\pi^2k^2me^4}{ch^3}\\fallingdotseq1.10\\times10^7\\ \\mathrm{/m}$</div>
<p>このリュードベリ定数 $R$ が、実験で先に知られていた値とよく一致したことがボーア理論の大成功でした。例：$3\\to2$ は $13.6\\big(\\frac14-\\frac19\\big)\\fallingdotseq1.9$ eV、$\\lambda\\fallingdotseq656$ nm の赤い線。下の準位が低いほどエネルギー差が大きく、波長は短くなります（$2\\to1$ の $10.2$ eV は紫外線）。</p>
<div class="uni"><b>シュレーディンガー方程式と「箱の中の粒子」：</b> 量子力学では、粒子の状態を波動関数 $\\psi(x)$ で表します。エネルギー $E$ の状態は
<div class="eq">$\\displaystyle -\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2}+U\\psi=E\\psi$</div>
を満たします（$\\hbar=\\dfrac{h}{2\\pi}$）。幅 $L$ の箱に閉じこめた粒子（中で $U=0$、壁で $\\psi=0$）なら、解は弦の定在波と同じ $\\psi=\\sin\\dfrac{n\\pi x}{L}$ で、$\\lambda=\\dfrac{2L}{n}$。$p=\\dfrac h\\lambda$ を $E=\\dfrac{p^2}{2m}$ に入れると
<div class="eq">$\\displaystyle E_n=\\frac{n^2h^2}{8mL^2}$</div>
「閉じこめられた波は定在波しか許されない → エネルギーがとびとび」という仕組みはボーア模型と同じです。水素原子についてこの方程式を3次元で解くと、ボーアと全く同じ $E_n=-13.6/n^2$ eV が得られます。ただし電子は円軌道を回る点ではなく、原子核のまわりに広がった波（電子雲）として存在します。ボーア模型は「エネルギー準位を正しく与える近似の絵」です。<br>
<b>運動エネルギーが位置エネルギーの大きさのちょうど半分</b>になるのは偶然ではなく、$1/r$ の力に一般に成り立つビリアル定理（時間平均で $2\\langle K\\rangle=-\\langle U\\rangle$）の例です。</div>
<sim2>
<h4>試験での使い方</h4>
<ul><li>ド・ブロイ波長 $\\lambda=h/p$。加速電圧なら $p=\\sqrt{2meV}$ で $\\lambda\\propto1/\\sqrt V$</li>
<li>量子条件 $2\\pi r=n\\lambda$ と運動方程式を連立して $v$ を消す → $r_n\\propto n^2$、$E_n\\propto-1/n^2$</li>
<li>遷移の光は $hc/\\lambda=\\Delta E$。差が大きいほど短波長。$n=1$ へ紫外、$n=2$ へ可視、$n=3$ へ赤外</li>
<li>電子線の回折は $\\lambda=h/mv$ をブラッグの条件に入れる</li></ul>`
});

/* ===================== 原子核・放射線・半減期 ===================== */
PDEEP.add('a-nuc', {
  t: '放射性崩壊はなぜ指数関数で減り、半減期は温度によらないのか',
  sims: [{
    h: 270, cap: '400個の原子核が、それぞれ毎秒 $\\lambda=\\log_e2/T$ の確率で独立に崩壊する（光った点が今崩壊したもの）。右のグラフの折れ線が実際の個数、点線が $N_0(\\frac12)^{t/T}$。毎回少しずつばらつくが、形は同じになる。',
    params: [{ k: 'T', l: '半減期 $T$', min: 1, max: 6, step: .5, v: 2, u: 's' }],
    init(g) { g.state = { a: new Array(400).fill(1), d: new Array(400).fill(-9), tm: 0, hist: [[0, 400]], N: 400 }; },
    draw(g) {
      const { W, H, p, c } = g, S = g.state, T = p.T, lam = Math.LN2 / T, tmax = 5 * T;
      S.tm += g.dt;
      if (S.tm > tmax + 1.5) { S.a.fill(1); S.d.fill(-9); S.tm = 0; S.hist = [[0, 400]]; S.N = 400; }
      if (S.tm <= tmax && g.dt > 0) {
        const pr = 1 - Math.exp(-lam * g.dt);
        for (let i = 0; i < 400; i++) if (S.a[i] && Math.random() < pr) { S.a[i] = 0; S.d[i] = S.tm; S.N--; }
        if (S.tm - S.hist[S.hist.length - 1][0] > .04) S.hist.push([S.tm, S.N]);
      }
      const cs = 6.8, gx = 12, gy = 36;
      g.circle(16, 16, 3, (c.dark ? c.ink : c.fc)); g.text('未崩壊', 23, 20, { size: 11, col: c.mut }); g.circle(76, 16, 3.2, c.acc); g.text('今崩壊', 83, 20, { size: 11, col: c.mut });
      for (let i = 0; i < 400; i++) {
        const x = gx + (i % 20) * cs + cs / 2, y = gy + Math.floor(i / 20) * cs + cs / 2;
        if (S.a[i]) g.circle(x, y, 2.6, (c.dark ? c.ink : c.fc)); else if (S.tm - S.d[i] < .35) g.circle(x, y, 3.2, c.acc); else g.circle(x, y, 1.3, c.line);
      }
      const A = g.axes({ x: 176, y: 36, w: W - 186, h: 140, xmin: 0, xmax: 5, ymin: 0, ymax: 420, xl: 't / T', yl: 'N' });
      for (const [v, s] of [[200, '200'], [100, '100'], [50, '50']]) { g.line(A.X(0), A.Y(v), A.X(5), A.Y(v), c.line, 1, [2, 4]); g.text(s, A.X(0) - 3, A.Y(v) + 4, { size: 11, al: 'right', col: c.mut }); }
      for (let k = 1; k <= 4; k++) g.text(String(k), A.X(k), A.Y(0) + 13, { size: 11, al: 'center', col: c.mut });
      const ex = []; for (let i = 0; i <= 100; i++) { const x = 5 * i / 100; ex.push([A.X(x), A.Y(400 * Math.pow(.5, x))]); }
      g.poly(ex, c.mut, 1.5, null, [4, 3]);
      g.poly(S.hist.map(([t, n]) => [A.X(t / T), A.Y(n)]), c.acc, 2);
      const th = 400 * Math.pow(.5, Math.min(S.tm, tmax) / T);
      g.text(`残り N = ${S.N}`, 12, 202, { size: 13, b: 1, col: (c.dark ? c.ink : c.fc) });
      g.text(`理論値 ${th.toFixed(0)}`, 12, 222, { size: 12, col: c.mut });
      g.text(`経過 t = ${(Math.min(S.tm, tmax) / T).toFixed(2)} T`, 12, 242, { size: 12 });
      g.text(`λ = ln2/T = ${lam.toFixed(3)} /s`, W - 8, 222, { size: 12, al: 'right', col: c.mut });
      g.text('崩壊数 ∝ 残りの数', W - 8, 242, { size: 12, al: 'right', col: c.acc });
    }
  }, {
    h: 230, cap: '3種類の放射線と遮へい。小さな ＋・− の印は放射線が通り道で起こした電離。α線は少し進むだけで大量に電離してエネルギーを使い切り、紙で止まる。γ線はめったに電離しないので、厚い鉛でも一部が通り抜ける。',
    init(g) { g.state = { ps: [], ions: [], nx: [0, .2, .4] }; },
    draw(g) {
      const { W, H, c } = g, S = g.state, lanes = [62, 122, 182], src = 16;
      const bars = [[124, 3, '紙'], [178, 8, 'Al 数mm'], [236, 22, 'Pb 数cm']];
      const cols = [c.acc, c.a2, c.a4], sp = [70, 150, 210], iv = [.8, .55, .45], every = [3, 26, 90];
      for (const [x, w, s] of bars) { g.rect(x, 36, w, 168, c.line); g.text(s, x + w / 2, H - 8, { size: 11, al: 'center', col: c.mut }); }
      const names = ['α線：He原子核（+2e）重い', 'β⁻線：電子（−e）軽い', 'γ線：電磁波（電荷0）'];
      lanes.forEach((y, i) => { g.text(names[i], 6, y - 14, { size: 11, b: 1, col: cols[i] }); g.circle(src, y, 4, c.mut); });
      for (let i = 0; i < 3; i++) while (S.nx[i] <= g.t) { S.ps.push({ k: i, x: src, y: lanes[i], acc: 0, stop: 0 }); S.nx[i] += iv[i]; }
      for (const q of S.ps) {
        if (q.stop) { q.stop += g.dt; continue; }
        const dx = sp[q.k] * g.dt; q.x += dx; q.acc += dx;
        while (q.acc > every[q.k] * (q.k === 2 ? (.5 + Math.random()) : 1)) { q.acc -= every[q.k]; S.ions.push({ x: q.x + (Math.random() - .5) * 4, y: q.y + (Math.random() - .5) * 16, s: Math.random() < .5, age: 0 }); }
        if (q.k === 0 && q.x >= 121) q.stop = 1e-6;
        if (q.k === 1 && q.x >= 178 + 3) q.stop = 1e-6;
        if (q.k === 2 && q.x >= 236 && q.lead == null) q.lead = Math.random() < .4 ? 999 : 236 + Math.random() * 22;
        if (q.k === 2 && q.lead != null && q.x >= q.lead) q.stop = 1e-6;
        if (q.x > W + 20) q.dead = 1;
      }
      S.ps = S.ps.filter(q => !q.dead && q.stop < .6);
      for (const o of S.ions) o.age += g.dt; S.ions = S.ions.filter(o => o.age < 1.4).slice(-500);
      for (const o of S.ions) alpha(g, 1 - o.age / 1.4, () => { g.line(o.x - 2, o.y, o.x + 2, o.y, o.s ? c.ng : c.a2, 1.2); if (o.s) g.line(o.x, o.y - 2, o.x, o.y + 2, c.ng, 1.2); });
      for (const q of S.ps) alpha(g, q.stop ? 1 - q.stop / .6 : 1, () => {
        if (q.k === 0) g.circle(q.x, q.y, 4.5, c.acc); else if (q.k === 1) g.circle(q.x, q.y, 2.6, c.a2); else wave(g, q.x - 18, q.y, q.x, q.y, 6, c.a4, 3, 0, 1.8);
      });
    }
  }, {
    h: 260, cap: '$\\mathrm{{}^{238}_{\\ 92}U}$ から $\\mathrm{{}^{206}_{\\ 82}Pb}$ への実際の崩壊系列を、横軸＝中性子数 $N$、縦軸＝原子番号 $Z$ の図で追う。α崩壊は左下へ（$N,Z$ ともに $-2$）、β⁻崩壊は左上へ（$N-1$, $Z+1$）。',
    draw(g) {
      const { W, H, c } = g;
      const ch = [[238, 92, 'U'], [234, 90, 'Th'], [234, 91, 'Pa'], [234, 92, 'U'], [230, 90, 'Th'], [226, 88, 'Ra'], [222, 86, 'Rn'], [218, 84, 'Po'], [214, 82, 'Pb'], [214, 83, 'Bi'], [214, 84, 'Po'], [210, 82, 'Pb'], [210, 83, 'Bi'], [210, 84, 'Po'], [206, 82, 'Pb']];
      const A = g.axes({ x: 34, y: 44, w: W - 48, h: H - 84, xmin: 122, xmax: 148, ymin: 80, ymax: 94, xl: '', yl: '' });
      g.text('横軸 N（中性子数）', W - 8, H - 6, { size: 11, al: 'right', col: c.mut });
      for (const z of [82, 86, 90, 92]) { g.line(A.X(122), A.Y(z), A.X(148), A.Y(z), c.line, 1, [2, 4]); g.text(String(z), A.X(122) - 4, A.Y(z) + 4, { size: 11, al: 'right', col: c.mut }); }
      g.text('Z', A.X(122) - 4, A.Y(94) + 4, { size: 11, al: 'right', col: c.mut });
      for (const n of [124, 130, 136, 142, 146]) g.text(String(n), A.X(n), A.Y(80) + 13, { size: 11, al: 'center', col: c.mut });
      const per = .75, k = Math.floor(g.t / per) % 18, fr = (g.t % per) / per;
      const P = i => [A.X(ch[i][0] - ch[i][1]), A.Y(ch[i][1])];
      let na = 0, nb = 0, cur = 0;
      for (let i = 0; i < 14; i++) {
        if (i > k) break;
        const isA = ch[i][0] !== ch[i + 1][0], [x1, y1] = P(i), [x2, y2] = P(i + 1), f = i < k ? 1 : fr;
        if (f <= 0) break;
        g.arrow(x1, y1, x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, isA ? c.acc : c.a2, 2);
        if (f === 1) { if (isA) na++; else nb++; cur = i + 1; }
      }
      for (let i = 0; i <= Math.min(cur, 14); i++) { const [x, y] = P(i); g.circle(x, y, 3.5, (c.dark ? c.ink : c.fc)); }
      const [cx, cy] = P(cur); g.circle(cx, cy, 6, null, (c.dark ? c.ink : c.fc), 2);
      g.text(`${ch[cur][2]}-${ch[cur][0]}`, cx + 8, cy - 8, { size: 12, b: 1, col: (c.dark ? c.ink : c.fc) });
      g.text('α：A−4, Z−2', 8, 16, { size: 12, b: 1, col: c.acc });
      g.text('β⁻：A そのまま, Z+1', 8, 32, { size: 12, b: 1, col: c.a2 });
      g.text(`α ${na} 回　β⁻ ${nb} 回`, W - 8, 24, { size: 13, b: 1, al: 'right' });
    }
  }],
  b: `
<h4>原子核と3種類の放射線</h4>
<p>原子核は陽子 $Z$ 個と中性子 $N$ 個（合わせて質量数 $A=Z+N$）からできています。原子番号は陽子の数 $Z$ なので、中性子の数は $A-Z$ です。不安定な原子核は放射線を出して別の原子核に変わります。</p>
<ul><li><b>α崩壊</b>：$\\mathrm{{}^{4}_{2}He}$ の原子核（α線）を出す。$A$ は $4$、$Z$ は $2$ 減る</li>
<li><b>β⁻崩壊</b>：核内の中性子1個が陽子に変わり、電子（β線）と反ニュートリノを出す。$\\mathrm{n}\\to\\mathrm{p}+e^-+\\bar\\nu$。$A$ はそのまま、$Z$ は $1$ 増える</li>
<li><b>γ線</b>：崩壊直後のエネルギーの高い状態の原子核が、低い状態に移るときに出す電磁波（光子）。$A$ も $Z$ も変わらない</li></ul>
<div class="key">崩壊の前後で<b>電荷の合計（原子番号の和）</b>と<b>核子の数（質量数の和）</b>は保存されます。α崩壊とβ⁻崩壊をくり返す問題では、質量数を変えるのは α だけなので、まず $\\Delta A\\div4$ で α の回数を決め、残った原子番号のずれを β⁻ で埋めます。<br>
例：$\\mathrm{{}^{238}_{\\ 92}U}\\to\\mathrm{{}^{206}_{\\ 82}Pb}$ は α が $(238-206)\\div4=8$ 回。そのとき $Z=92-2\\times8=76$ なので、β⁻ が $82-76=6$ 回。</div>
<sim2>
<p>α崩壊で原子番号を「$+2$」にしてしまうミスに注意しましょう。$\\mathrm{{}^{210}_{\\ 84}Po}$ の α崩壊なら $\\mathrm{{}^{206}_{\\ 82}Pb}$ です。</p>
<h4>電離作用と透過力が逆になる理由</h4>
<p>放射線は物質中の原子の電子をはじき飛ばし（電離）、そのたびにエネルギーを失います。α線は電荷 $+2e$ で重くて遅いので、近くの電子を強く長く引っぱり、少し進むごとに大量に電離してすぐエネルギーを使い切ります（紙1枚で止まる）。β線は電荷 $-e$ で軽くて速いので電離はまばらで、アルミニウム板数 mm まで進みます。γ線は電荷をもたず、ときどき電子と衝突するだけなので、止めるには厚い鉛やコンクリートが必要です。<b>電離が強い＝エネルギーを早く失う＝透過力が小さい</b>という関係です。</p>
<sim1>
<div class="uni"><b>ベーテの式：</b> 電荷 $ze$、速さ $v$ の荷電粒子が物質中で単位長さあたりに失うエネルギーは、おおよそ
<div class="eq">$\\displaystyle -\\frac{dE}{dx}\\propto\\frac{z^2}{v^2}$</div>
です。粒子が電子のそばを通る時間は $1/v$ に比例し、その間に電子が受ける力積 $\\propto z/v$、電子がもらうエネルギーはその2乗に比例するからです。同じ $5$ MeV でも α粒子は電子の約 $7300$ 倍重いので速さがずっと小さく、$z=2$ の効果も加わって桁違いに強く電離します。</div>
<h4>指数関数で減る理由：原子核は「年をとらない」</h4>
<div class="key">どの原子核も、単位時間あたり一定の確率 $\\lambda$（崩壊定数）で崩壊します。その原子核がいつできたかにも、まわりで何個崩壊したかにも関係しません。すると、短い時間 $dt$ の間に崩壊する数は残っている数 $N$ に比例して
<div class="eq">$\\displaystyle \\frac{dN}{dt}=-\\lambda N$</div>
「減る速さが今ある量に比例する」ので、どの時点から測っても、同じ時間がたつと同じ割合に減ります。これが半減期が一定である理由です。</div>
<sim0>
<div class="uni"><b>微分方程式を解く：</b> $\\dfrac{dN}{N}=-\\lambda\\,dt$ を積分すると $\\log_e N=-\\lambda t+C$、よって
<div class="eq">$\\displaystyle N=N_0e^{-\\lambda t}$</div>
$N=\\dfrac{N_0}{2}$ になる時間 $T$ は、$e^{-\\lambda T}=\\dfrac12$ より
<div class="eq">$\\displaystyle T=\\frac{\\log_e2}{\\lambda}\\fallingdotseq\\frac{0.693}{\\lambda}$</div>
$e^{-\\lambda t}=\\big(\\tfrac12\\big)^{t/T}$ と書き直せるので、高校の $N=N_0\\big(\\tfrac12\\big)^{t/T}$ と同じものです。$\\lambda t$ は指数なので無次元、$\\lambda$ の単位は［1/時間］です。単位時間あたりの崩壊数（放射能）は
<div class="eq">$\\displaystyle \\Big|\\frac{dN}{dt}\\Big|=\\lambda N=\\frac{0.693}{T}N$</div>
<b>測定のばらつき：</b> 崩壊は確率的なので、平均 $\\bar n$ 個数えられるはずの計数は、$\\sqrt{\\bar n}$ 程度ばらつきます（ポアソン分布）。相対的なばらつき $1/\\sqrt{\\bar n}$ を小さくするには、計数時間を長くして総計数を増やします。</div>
<h4>半減期が温度や圧力によらない理由</h4>
<p>崩壊を決めているのは原子核の内部の力（核力や弱い力）で、関係するエネルギーは MeV（$10^6$ eV）程度です。室温の熱運動のエネルギーは約 $0.03$ eV、化学結合でも数 eV しかなく、原子核から見れば何万分の1、何億分の1の小さな変化です。だから温度・圧力・化合物の形を変えても、半減期はほとんど変わりません。これが年代測定に使える理由です。</p>
<h4>計算の型</h4>
<ul><li>$t$ が半減期の整数倍なら $\\big(\\tfrac12\\big)^{t/T}$：$12$ 日・半減期 $4$ 日なら $\\tfrac18$</li>
<li>$\\mathrm{{}^{14}C}$ 年代測定：生きている間は大気から取りこみ続けて割合が一定、死ぬと補給が止まって減り始める。割合 $\\tfrac14=\\big(\\tfrac12\\big)^2$ なら $2\\times5.7\\times10^3\\fallingdotseq1.1\\times10^4$ 年</li>
<li>計数率にはバックグラウンド（自然放射線）が足されている。半減するのは線源の分だけなので、先に引いてから考える</li></ul>
<h4>試験での使い方</h4>
<ul><li>崩壊回数：α は $\\Delta A\\div4$、β⁻ は残りの $Z$ のずれ</li>
<li>α線は He 原子核、β線は電子、γ線は電磁波。電離は α＞β＞γ、透過はその逆</li>
<li>半減期は外部条件によらない。$\\lambda T=\\log_e2$</li></ul>`
});

/* ===================== 核反応と質量欠損 ===================== */
PDEEP.add('a-energy', {
  t: '核反応でエネルギーが出るのは、なぜ「質量が減る」からなのか',
  sims: [{
    h: 270, cap: '1核子あたりの結合エネルギー。点は実測値、線は液滴模型の式。鉄の付近が頂上で、核分裂も核融合も頂上に近づく向きの反応。スライダーで選んだ質量数の内訳（液滴模型の各項、1核子あたり）を右下に表示。',
    params: [{ k: 'A', l: '質量数 $A$', min: 12, max: 240, step: 1, v: 56, u: '' }],
    draw(g) {
      const { W, H, p, c } = g;
      const semf = A => { const Z = A / (2 + .015 * Math.pow(A, 2 / 3)), s = 17.8 * Math.pow(A, -1 / 3), co = .711 * Z * (Z - 1) / Math.pow(A, 4 / 3), as = 23.7 * (A - 2 * Z) ** 2 / (A * A); return { Z, s, co, as, b: 15.8 - s - co - as }; };
      const A = g.axes({ x: 30, y: 24, w: W - 42, h: H - 50, xmin: 0, xmax: 240, ymin: 0, ymax: 10, xl: 'A', yl: 'B/A [MeV]' });
      for (const v of [2, 4, 6, 8]) g.text(String(v), A.X(0) - 4, A.Y(v) + 4, { size: 11, al: 'right', col: c.mut });
      for (const v of [50, 100, 150, 200]) g.text(String(v), A.X(v), A.Y(0) + 13, { size: 11, al: 'center', col: c.mut });
      const q = []; for (let a = 12; a <= 240; a += 1) q.push([A.X(a), A.Y(semf(a).b)]); g.poly(q, (c.dark ? c.ink : c.fc), 2);
      const data = [[2, 1.112], [3, 2.827], [3, 2.573], [4, 7.074], [6, 5.332], [7, 5.606], [9, 6.463], [12, 7.680], [14, 7.476], [16, 7.976], [20, 8.032], [56, 8.790], [62, 8.795], [84, 8.717], [138, 8.393], [208, 7.868], [235, 7.591], [238, 7.570]];
      for (const [a, b] of data) g.circle(A.X(a), A.Y(b), 2.5, c.ink);
      g.text('⁴He', A.X(4) + 5, A.Y(7.074) + 4, { size: 11, col: c.ink }); g.text('²H', A.X(2) + 5, A.Y(1.112) + 4, { size: 11, col: c.ink });
      g.text('⁵⁶Fe', A.X(56), A.Y(8.79) - 8, { size: 11, al: 'center', col: c.ink }); g.text('²³⁵U', A.X(235), A.Y(7.591) + 16, { size: 11, al: 'right', col: c.ink });
      const f = Math.min(1, (g.t % 2.4) / 1.6);
      g.arrow(A.X(232), A.Y(7.45), A.X(232 - 112 * f), A.Y(7.45 + 1.0 * f), c.acc, 2.5);
      g.text('核分裂', A.X(176), A.Y(7.0), { size: 12, b: 1, al: 'center', col: c.acc });
      g.arrow(A.X(4) + 10, A.Y(2.3), A.X(4) + 10, A.Y(2.3 + 4.3 * f), c.a4, 2.5);
      g.text('核融合', A.X(4) + 16, A.Y(4.2), { size: 12, b: 1, col: c.a4 });
      const r = semf(p.A);
      g.line(A.X(p.A), A.Y(0), A.X(p.A), A.Y(r.b), c.mut, 1, [3, 3]); g.circle(A.X(p.A), A.Y(r.b), 5, null, c.acc, 2.5);
      const tx = W - 12; let ty = A.Y(4.4);
      const L = [[`A = ${p.A}（Z ≈ ${r.Z.toFixed(0)}）`, c.ink, 1], ['体積  +15.8', c.ok], [`表面  −${r.s.toFixed(1)}`, c.ng], [`クーロン  −${r.co.toFixed(1)}`, c.ng], [`非対称  −${r.as.toFixed(1)}`, c.ng], [`→ B/A ≈ ${r.b.toFixed(1)} MeV`, c.acc, 1]];
      for (const [s, col, b] of L) { g.text(s, tx, ty, { size: 12, al: 'right', col, b }); ty += 15; }
    }
  }, {
    h: 220, cap: '静止した原子核の α崩壊。運動量の合計は $0$ のままなので、2つは同じ大きさの運動量（矢印）で逆向きに飛ぶ。軽い α粒子ほど速く、運動エネルギーの大部分を持ち去る（下の帯）。',
    params: [{ k: 'A', l: '親核の質量数', min: 8, max: 240, step: 2, v: 226, u: '' }, { k: 'Q', l: '放出 $Q$', min: 2, max: 9, step: .1, v: 4.9, u: 'MeV' }],
    draw(g) {
      const { W, H, p, c } = g, cx = W / 2, cy = 84, per = 3.6, t = g.t % per, mY = p.A - 4;
      const rP = 5 * Math.cbrt(p.A / 4), rY = 5 * Math.cbrt(mY / 4), va = 95, vY = va * 4 / mY;
      g.line(8, cy, W - 8, cy, c.line, 1, [3, 4]);
      if (t < .8) { g.circle(cx, cy, rP, c.mut); g.text('静止', cx, cy - rP - 8, { size: 11, al: 'center', col: c.mut }); }
      else {
        const tt = t - .8, xa = Math.min(W - 52, cx + 8 + va * tt), xy = Math.max(rY + 6, cx - 8 - vY * tt);
        g.circle(xy, cy, rY, c.a2); g.circle(xa, cy, 5, c.acc);
        g.arrow(xa, cy - 16, xa + 40, cy - 16, c.acc, 2); g.text('p', xa + 20, cy - 22, { size: 12, b: 1, al: 'center', col: c.acc });
        g.arrow(xy, cy - rY - 10, xy - 40, cy - rY - 10, c.a2, 2); g.text('p', xy - 20, cy - rY - 16, { size: 12, b: 1, al: 'center', col: c.a2 });
        g.text('α', xa, cy + 20, { size: 12, b: 1, al: 'center', col: c.acc }); g.text('娘核', xy, cy + rY + 16, { size: 11, al: 'center', col: c.a2 });
      }
      const Ka = p.Q * mY / p.A, KY = p.Q * 4 / p.A, bx = 16, bw = W - 32, by = H - 52;
      g.rect(bx, by, bw * Ka / p.Q, 16, c.acc); g.rect(bx + bw * Ka / p.Q, by, Math.max(1, bw * KY / p.Q), 16, c.a2);
      g.text(`Kα = Q·${mY}/${p.A} = ${Ka.toFixed(2)} MeV`, bx, by + 34, { size: 12, b: 1, col: c.acc });
      g.text(`娘核 ${KY.toFixed(3)} MeV`, W - 16, by + 34, { size: 12, al: 'right', col: c.a2 });
      g.text('速さの比 = 質量の逆比', 8, 16, { size: 12, b: 1 });
    }
  }, {
    h: 240, cap: 'β⁻崩壊（$Q=1.0$ MeV として描画）。電子・反ニュートリノ・娘核の3つで運動量とエネルギーを分け合うので、電子の運動エネルギーは毎回ちがい、下のヒストグラムは連続分布になる。2体崩壊なら全部が点線の位置（$K=Q$ 付近）に集まるはず。',
    init(g) {
      const Q = 1, me = .511, f = K => K <= 0 || K >= Q ? 0 : Math.sqrt(K * K + 2 * K * me) * (K + me) * (Q - K) ** 2;
      let fm = 0; for (let i = 1; i < 400; i++) fm = Math.max(fm, f(i / 400));
      g.state = { Q, me, f, fm, bins: new Array(25).fill(0), n: 0, ev: null, next: 0 };
    },
    draw(g) {
      const { W, H, c } = g, S = g.state;
      const smp = () => { for (;;) { const K = Math.random() * S.Q; if (Math.random() * S.fm < S.f(K)) return K; } };
      if (S.n > 2500) { S.bins.fill(0); S.n = 0; }
      for (let k = 0; k < 3; k++) { S.bins[Math.min(24, Math.floor(smp() / S.Q * 25))]++; S.n++; }
      if (g.t >= S.next) {
        const K = smp(), pe = Math.sqrt(K * K + 2 * K * S.me), pn = S.Q - K, ae = Math.random() * TAU, an = ae + Math.PI + (Math.random() - .5) * 2.2;
        const rx = -(pe * Math.cos(ae) + pn * Math.cos(an)), ry = -(pe * Math.sin(ae) + pn * Math.sin(an));
        S.ev = { K, ae, an, rx, ry, t0: g.t }; S.next = g.t + 1.4;
      }
      const ox = 92, oy = 62, e = S.ev;
      if (e) {
        const tt = Math.min(1, (g.t - e.t0) / .9), de = 48 * tt;
        g.line(ox, oy, ox + Math.cos(e.an) * de * 1.1, oy + Math.sin(e.an) * de * 1.1, c.mut, 1, [3, 3]);
        g.circle(ox + Math.cos(e.an) * de * 1.1, oy + Math.sin(e.an) * de * 1.1, 3.5, null, c.mut, 1.5);
        g.circle(ox + Math.cos(e.ae) * de, oy + Math.sin(e.ae) * de, 3.5, c.a2);
        g.text('e⁻', ox + Math.cos(e.ae) * (de + 10), oy + Math.sin(e.ae) * (de + 10) + 4, { size: 11, al: 'center', col: c.a2 });
        g.text('ν̄', ox + Math.cos(e.an) * (de * 1.1 + 10), oy + Math.sin(e.an) * (de * 1.1 + 10) + 4, { size: 11, al: 'center', col: c.mut });
        const rl = Math.hypot(e.rx, e.ry) || 1;
        g.circle(ox + e.rx / rl * 8 * tt, oy + e.ry / rl * 8 * tt, 9, (c.dark ? c.ink : c.fc));
        g.text(`今回 Kₑ = ${e.K.toFixed(2)} MeV`, W - 8, 34, { size: 12, b: 1, al: 'right', col: c.a2 });
        g.text(`残り ${(S.Q - e.K).toFixed(2)} MeV は ν̄ へ`, W - 8, 52, { size: 12, al: 'right', col: c.mut });
      }
      const A = g.axes({ x: 30, y: 122, w: W - 44, h: H - 146, xmin: 0, xmax: 1.15, ymin: 0, ymax: 1.15, xl: 'Kₑ [MeV]', yl: '' });
      const mb = Math.max(...S.bins) || 1, bw = A.X(S.Q / 25) - A.X(0);
      S.bins.forEach((b, i) => { const v = b / mb; if (v) g.rect(A.X(i * S.Q / 25), A.Y(v), bw - .6, A.Y(0) - A.Y(v), (c.dark ? c.ink : c.fc)); });
      g.line(A.X(S.Q), A.Y(0), A.X(S.Q), A.Y(1.1), c.acc, 1.5, [4, 3]); g.text('Q', A.X(S.Q) + 4, A.Y(1.05), { size: 12, b: 1, col: c.acc });
      g.text('電子のエネルギー分布', A.X(0) + 4, A.Y(1.15) + 4, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>$E=mc^2$：質量はエネルギーの一形態</h4>
<p>特殊相対性理論によると、静止している物体も $E=mc^2$ のエネルギー（静止エネルギー）をもちます。逆に、物体のエネルギーが $\\Delta E$ 変われば、質量も $\\Delta m=\\Delta E/c^2$ だけ変わります。</p>
<div class="key">ばらばらの陽子と中性子が集まって原子核になると、強い引力（核力）でエネルギーの低い状態に落ちこみ、その分のエネルギーを外に出します。エネルギーが減ったのだから、<b>原子核の質量は、ばらばらの核子の質量の和より小さい</b>。この差が質量欠損 $\\Delta m$ で、原子核をばらばらにするのに必要なエネルギー（結合エネルギー）は
<div class="eq">$\\displaystyle \\Delta E=\\Delta m\\,c^2$</div>
核反応で出るエネルギー $Q$ も同じ考え方で、
<div class="eq">$Q=(\\text{反応前の質量}-\\text{反応後の質量})c^2$</div>
エネルギーが出る反応（$Q>0$）では、反応後の静止質量の和の方が小さくなります。</div>
<p>化学反応でも本当は質量が変わりますが、1分子あたり数 eV で、静止エネルギーの $10^{-10}$ 程度なので測れません。核反応は MeV 単位なので質量の差が $0.1$ % 近くになり、はっきり測れます。</p>
<h4>単位：$1$ u は $931.5$ MeV</h4>
<p>原子質量単位 $1$ u $=1.6605\\times10^{-27}$ kg のエネルギーは</p>
<div class="eq">$1.6605\\times10^{-27}\\times(2.998\\times10^8)^2\\ \\mathrm{J}$</div>
<div class="eq">$=1.492\\times10^{-10}\\ \\mathrm{J}\\fallingdotseq931.5\\ \\mathrm{MeV}$</div>
<p>（$1$ MeV $=1.602\\times10^{-13}$ J。$c=3.0\\times10^8$ m/s で計算すると約 $933$ MeV になります。電子の静止エネルギー $0.511$ MeV と混同しないこと。）</p>
<p>例：$\\mathrm{{}^{4}_{2}He}$ 原子核は陽子2個（$1.0073$ u）と中性子2個（$1.0087$ u）からなるので</p>
<div class="eq">$\\Delta m=2(1.0073+1.0087)-4.0015=0.0305\\ \\mathrm{u}$</div>
<div class="eq">$\\Delta mc^2\\fallingdotseq0.0305\\times931\\fallingdotseq28\\ \\mathrm{MeV}$</div>
<p>1核子あたり約 $7.1$ MeV です。</p>
<h4>1核子あたりの結合エネルギーの山</h4>
<sim0>
<p>1核子あたりの結合エネルギーは、質量数 $60$ 付近（鉄やニッケル）で最大の約 $8.8$ MeV になり、軽い核と重い核では小さくなります。</p>
<ul><li><b>核分裂</b>：ウラン（約 $7.6$ MeV）が中くらいの核（約 $8.5$ MeV）2つに割れると、1核子あたり約 $0.9$ MeV 強く結合し直す。$235$ 核子で約 $200$ MeV が出る</li>
<li><b>核融合</b>：水素の同位体が集まってヘリウム（約 $7.1$ MeV）になると、1核子あたり数 MeV も強く結合する。$\\mathrm{{}^{2}_{1}H}+\\mathrm{{}^{3}_{1}H}\\to\\mathrm{{}^{4}_{2}He}+\\mathrm{n}$ で $17.6$ MeV</li></ul>
<p>どちらも「山の頂上（鉄）に近づく反応」なので、結合が強くなった分だけ質量が減り、エネルギーが出ます。</p>
<div class="uni"><b>液滴模型（ワイツゼッカーの質量公式）：</b> 原子核を、核子がぎっしり詰まった液体のしずくと見ると、結合エネルギーは
<div class="eq">$\\displaystyle B=a_vA-a_sA^{2/3}$</div>
<div class="eq">$\\displaystyle -a_c\\frac{Z(Z-1)}{A^{1/3}}-a_a\\frac{(A-2Z)^2}{A}$</div>
と表せます（$a_v\\fallingdotseq15.8$、$a_s\\fallingdotseq17.8$、$a_c\\fallingdotseq0.71$、$a_a\\fallingdotseq23.7$ MeV）。<br>
・体積項：核力は隣どうしにしかはたらかない短距離力なので、結合は核子数 $A$ に比例<br>
・表面項：表面の核子は隣が少ない分だけ結合が弱い。半径 $r\\propto A^{1/3}$ なので表面積 $\\propto A^{2/3}$<br>
・クーロン項：陽子どうしの電気的な反発。$Z^2/r$ に比例し、遠くまで届くので重い核ほど効く<br>
・非対称項：陽子と中性子の数がそろっている方が安定（パウリの排他原理）<br>
1核子あたりにすると、軽い核では表面項（$\\propto A^{-1/3}$）が、重い核ではクーロン項（$\\propto Z^2/A^{4/3}$）が大きくなるので、間に山ができます。上の図のスライダーで内訳を確かめられます。</div>
<h4>運動エネルギーの分け方：運動量保存</h4>
<sim1>
<p>静止した原子核が2つに分かれると、運動量の合計は $0$ のままなので、2つは逆向きに<b>同じ大きさの運動量</b> $p$ をもちます。$K=\\dfrac{p^2}{2m}$ なので</p>
<div class="eq">$\\displaystyle K_1:K_2=\\frac{1}{m_1}:\\frac{1}{m_2}=m_2:m_1$</div>
<p>α崩壊では軽い α粒子がほとんどのエネルギーを持ち去ります。$\\mathrm{{}^{226}_{\\ 88}Ra}$（$Q=4.87$ MeV）なら $K_\\alpha=4.87\\times\\dfrac{222}{226}\\fallingdotseq4.78$ MeV、娘核は約 $0.086$ MeV。2つに分かれる場合、運動エネルギーは保存則だけで1つの値に決まります。</p>
<sim2>
<p>ところが β⁻崩壊の電子のエネルギーは連続的に分布します。「エネルギー保存が破れているのか？」という問題に、パウリは「見えない第3の粒子（ニュートリノ）が残りを持ち去る」と答えました。3つに分かれると、保存則だけでは配分が決まらないからです。ニュートリノは1956年に実際に検出されました。</p>
<h4>核反応式の決め方</h4>
<p>反応の前後で、質量数の和と原子番号の和はそれぞれ保存されます。</p>
<ul><li>$\\mathrm{{}^{14}_{\\ 7}N}+\\mathrm{{}^{4}_{2}He}\\to\\mathrm{{}^{17}_{\\ 8}O}+\\mathrm{X}$：X は質量数 $1$、原子番号 $1$ で陽子（ラザフォード）</li>
<li>$\\mathrm{{}^{9}_{4}Be}+\\mathrm{{}^{4}_{2}He}\\to\\mathrm{{}^{12}_{\\ 6}C}+\\mathrm{X}$：X は質量数 $1$、原子番号 $0$ で中性子（チャドウィック）</li>
<li>$\\mathrm{{}^{235}_{\\ 92}U}+\\mathrm{n}\\to\\mathrm{{}^{141}_{\\ 56}Ba}+\\mathrm{{}^{92}_{36}Kr}+x\\,\\mathrm{n}$：$x=3$。出た中性子が次のウランに吸収されると連鎖反応になる</li></ul>
<h4>試験での使い方</h4>
<ul><li>$Q=(\\text{前}-\\text{後})c^2$。エネルギーが出るなら前の方が重い</li>
<li>質量欠損は u で計算してから $\\times931$ MeV</li>
<li>2体の分裂 → 運動量の大きさが等しい → $K$ は質量の逆比</li>
<li>核反応式 → 質量数と原子番号の和をそろえる</li></ul>`
});
})();
