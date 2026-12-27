/* 化学：くわしい解説（riron） */
(() => {
const PI = Math.PI;
/* 半透明で描く */
function alpha(g, a, f) { g.ctx.save(); g.ctx.globalAlpha = a; f(); g.ctx.restore(); }
/* 3次元の点を y 軸まわりに ay、x 軸まわりに ax 回して投影 → [x, y, 奥行き] */
function P3(x, y, z, ay, ax) {
  const c = Math.cos(ay), s = Math.sin(ay), X = x * c + z * s, Z1 = -x * s + z * c, c2 = Math.cos(ax), s2 = Math.sin(ax);
  return [X, y * c2 - Z1 * s2, y * s2 + Z1 * c2];
}
/* [lo, hi] で単調増加な関数の根（二分法） */
function bis(f, lo, hi) { for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; }

/* ================= 原子と周期表 ================= */
const EL = ' H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
const JA = ' 水素 ヘリウム リチウム ベリリウム ホウ素 炭素 窒素 酸素 フッ素 ネオン ナトリウム マグネシウム アルミニウム ケイ素 リン 硫黄 塩素 アルゴン カリウム カルシウム スカンジウム チタン バナジウム クロム マンガン 鉄 コバルト ニッケル 銅 亜鉛 ガリウム ゲルマニウム ヒ素 セレン 臭素 クリプトン'.split(' ');
const SUB = [['1s', 1, 2], ['2s', 2, 2], ['2p', 2, 6], ['3s', 3, 2], ['3p', 3, 6], ['4s', 4, 2], ['3d', 3, 10], ['4p', 4, 6]];
function subcfg(z) {
  const r = SUB.map(() => 0); let e = z;
  for (let i = 0; i < SUB.length && e > 0; i++) { const k = Math.min(e, SUB[i][2]); r[i] = k; e -= k; }
  if (z === 24) { r[5] = 1; r[6] = 5; } if (z === 29) { r[5] = 1; r[6] = 10; }
  return r;
}
function shellsOf(z) { const r = subcfg(z), sh = [0, 0, 0, 0]; SUB.forEach((s, i) => sh[s[1] - 1] += r[i]); while (sh.length > 1 && !sh[sh.length - 1]) sh.pop(); return sh; }
/* スレーターの規則：最外殻の s, p 電子が感じる有効核電荷 */
function zeff(z) {
  const r = subcfg(z), sh = shellsOf(z), n = sh.length; let S = 0;
  SUB.forEach((s, i) => {
    const k = r[i]; if (!k) return;
    if (s[1] === n && s[0][1] !== 'd') S += (n === 1 ? .30 : .35) * k;
    else if (s[1] === n - 1) S += .85 * k;
    else if (s[1] < n - 1) S += 1 * k;
  });
  S -= n === 1 ? .30 : .35; /* 自分自身の分を引く */
  return z - S;
}
const IE = [0, 1312, 2372, 520, 900, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 787, 1012, 1000, 1251, 1521, 419, 590];

PDEEP.add('riron-u0', {
  t: '電子配置とイオン化エネルギー・原子半径の周期性は、なぜ生まれるのか',
  sims: [{
    h: 230, cap: '原子番号を変えると、電子が内側の殻から順に入る。19・20番は N 殻が先、21番から M 殻（3d）が埋まる。右の $Z_{\\mathrm{eff}}$ は最外殻の電子が感じる核電荷（スレーターの規則による目安）。',
    params: [{ k: 'z', l: '原子番号 $Z$', min: 1, max: 36, step: 1, v: 11 }],
    draw(g) {
      const { W, H, p, c } = g, z = p.z, sh = shellsOf(z), cx = Math.min(100, W * .3), cy = H / 2 + 4;
      const R = [22, 44, 66, 88].map(r => r * Math.min(1, (H - 20) / 190));
      sh.forEach((n, i) => {
        const last = i === sh.length - 1;
        g.circle(cx, cy, R[i], null, last ? c.acc : c.line, last ? 2 : 1.2);
        for (let k = 0; k < n; k++) {
          const a = 2 * PI * k / n + g.t * (1.2 / (i + 1)) * (i % 2 ? -1 : 1);
          g.circle(cx + R[i] * Math.cos(a), cy + R[i] * Math.sin(a), 3.6, last ? c.acc : c.a2);
        }
      });
      g.circle(cx, cy, 11, c.ng); g.text('+' + z, cx, cy + 4, { al: 'center', size: 11, b: 1, col: c.bg });
      const tx = Math.min(W - 128, cx + 104), names = 'KLMN';
      g.text(`${z} ${EL[z]}（${JA[z]}）`, tx, 24, { b: 1, size: 14 });
      g.text(sh.map((n, i) => names[i] + n).join(' '), tx, 46, { size: 13 });
      const r = subcfg(z), tail = SUB.map((s, i) => r[i] ? s[0] + r[i] : '').filter(x => x).slice(-3).join(' ');
      g.text('…' + tail, tx, 66, { size: 12, col: c.mut });
      const ze = zeff(z);
      g.text('最外殻の電子：' + sh[sh.length - 1] + '個', tx, 96, { size: 12 });
      g.text('Z_eff ≈ ' + ze.toFixed(2), tx, 116, { size: 13, b: 1, col: c.acc });
      g.rect(tx, 124, 110, 8, null, c.line); g.rect(tx, 124, Math.min(110, 110 * ze / 7), 8, c.acc);
      const note = z === 24 ? '3d が半分（5個）で安定' : z === 29 ? '3d が全部（10個）で安定' : z === 19 || z === 20 ? '3d より 4s が低い' : z >= 21 && z <= 30 ? '内側の 3d が埋まる' : [2, 10, 18, 36].includes(z) ? '閉殻（貴ガス）' : '';
      if (note) g.text(note, tx, 152, { size: 12, b: 1, col: c.ng });
      g.text('半径の目安 n²/Z_eff', tx, H - 30, { size: 11, col: c.mut });
      g.text((sh.length ** 2 / ze).toFixed(2), tx, H - 12, { size: 12, b: 1 });
    }
  }, {
    h: 240, cap: '原子番号1〜20の第一イオン化エネルギー。周期の中では右ほど大きく（$Z_{\\mathrm{eff}}$ が増える）、周期が変わると急に下がる（最外殻が外側へ）。B と O の小さなくぼみにも理由がある。',
    draw(g) {
      const { W, H, c } = g, A = g.axes({ x: 40, y: 40, w: W - 52, h: H - 66, xmin: 0, xmax: 21, ymax: 2600, xl: '原子番号', yl: 'kJ/mol' });
      const cur = 1 + Math.floor(g.t / .55) % 24, nShow = Math.min(20, cur);
      [1000, 2000].forEach(v => { g.line(A.X(0), A.Y(v), A.X(21), A.Y(v), c.line, .8, [3, 3]); g.text(v, A.X(0) - 4, A.Y(v) + 4, { al: 'right', size: 11, col: c.mut }); });
      const pts = []; for (let z = 1; z <= nShow; z++) pts.push([A.X(z), A.Y(IE[z])]);
      g.poly(pts, c.fc, 2);
      for (let z = 1; z <= nShow; z++) {
        const col = [2, 10, 18].includes(z) ? c.ng : [3, 11, 19].includes(z) ? c.a2 : c.fc;
        g.circle(A.X(z), A.Y(IE[z]), z === nShow ? 6 : 3.5, col);
        if ([2, 10, 18, 3, 11, 19].includes(z)) g.text(EL[z], A.X(z), A.Y(IE[z]) + ([3, 11, 19].includes(z) ? 16 : -9), { al: 'center', size: 11, b: 1, col });
      }
      const z = nShow;
      g.text(`${EL[z]}：${IE[z]} kJ/mol`, W - 10, 16, { al: 'right', size: 13, b: 1 });
      const why = { 5: 'B：2p は 2s より高い', 8: 'O：2p で電子が対になり反発', 13: 'Al：3p は 3s より高い', 16: 'S：3p で電子が対になる', 2: 'He：閉殻で最大', 10: 'Ne：閉殻', 18: 'Ar：閉殻', 3: 'Li：外の L 殻に1個', 11: 'Na：外の M 殻に1個', 19: 'K：外の N 殻に1個' }[z];
      if (why) g.text(why, 46, 16, { size: 12, col: c.ng, b: 1 });
    }
  }, {
    h: 220, cap: '電子を1個ずつ奪うのに必要なエネルギー（逐次イオン化エネルギー、kJ/mol）。価電子を取り終えると、次は内側の閉殻から取るので急に大きくなる。',
    params: [{ k: 'e', l: '元素 Na→Al', min: 1, max: 3, step: 1, v: 3 }],
    draw(g) {
      const { W, H, p, c } = g, D = [[496, 4562, 6910, 9543], [738, 1451, 7733, 10543], [578, 1817, 2745, 11577]][p.e - 1], nm = ['Na', 'Mg', 'Al'][p.e - 1];
      const x0 = 44, y0 = H - 30, bw = (W - x0 - 14) / 4, sc = (H - 70) / 12000, gr = Math.min(1, g.t / 2.5);
      g.line(x0, y0, W - 10, y0, c.mut, 1);
      D.forEach((v, i) => {
        const h = v * sc * Math.min(1, Math.max(0, gr * 4 - i)), core = i >= p.e;
        g.rect(x0 + i * bw + bw * .18, y0 - h, bw * .64, h, core ? c.ng : c.a2);
        g.text(['第一', '第二', '第三', '第四'][i], x0 + i * bw + bw / 2, y0 + 15, { al: 'center', size: 11, col: c.mut });
        if (h > 0) g.text(v, x0 + i * bw + bw / 2, y0 - h - 5, { al: 'center', size: 11, b: 1 });
      });
      g.text(`${nm}：価電子 ${p.e} 個`, 12, 18, { b: 1 });
      if (gr >= 1) { const i = p.e; g.text(`${i}個目→${i + 1}個目で約 ${(D[i] / D[i - 1]).toFixed(1)} 倍`, 12, 36, { size: 12, col: c.ng, b: 1 }); }
    }
  }],
  b: `
<h4>性質は「電子」で、質量は「原子核」で決まる</h4>
<p>陽子と中性子の質量はほぼ等しく（約 $1.67\\times10^{-27}$ kg）、電子はその約 1/1840 しかありません。だから原子の質量はほぼ原子核で決まり、<b>陽子数＋中性子数（質量数）</b>が質量の目安になります。</p>
<p>一方、反応で出入りするのは外側の電子です。電子の数と並び方は核の正電荷（陽子数）で決まるので、中性子数だけが違う<b>同位体</b>は化学的性質がほぼ同じです。逆に、質量数が同じでも陽子数が1つ違えば別の元素で、陽子が多い分だけ中性子は少なくなります。</p>
<p>原子量は、¹²C 原子1個の質量をちょうど 12 とした相対質量を、同位体の<b>存在比で平均</b>したものです。存在比は「ある原子を選んだときにその同位体である確率」なので、Cl<sub>2</sub> で質量数の和が 72 になる割合は、³⁵Cl–³⁷Cl と ³⁷Cl–³⁵Cl の2通りを足して $2\\times0.75\\times0.25=0.375$ です。</p>

<h4>なぜ殻の定員は $2n^2$ 個なのか</h4>
<div class="uni">水素原子のシュレーディンガー方程式を解くと、電子の状態は3つの量子数で区別されます。主量子数 $n=1,2,3,\\dots$（殻）、方位量子数 $l=0,1,\\dots,n-1$（副殻 s, p, d, f）、磁気量子数 $m=-l,\\dots,l$（軌道の向きで $2l+1$ 通り）。さらにスピンが2通りあり、パウリの排他原理で1つの状態には電子が1個しか入れないので
<div class="eq">$\\displaystyle \\sum_{l=0}^{n-1}2(2l+1)=2n^2$</div>
K 殻（1s）2個、L 殻（2s, 2p）8個、M 殻（3s, 3p, 3d）18個、N 殻 32個になります。</div>

<h4>K で N 殻が先に埋まり、Cr と Cu が例外になる理由</h4>
<p>電子が2個以上ある原子では、内側の電子が核の電荷をさえぎります（<b>遮蔽</b>）。s 軌道の電子は核のすぐ近くまで入り込む（貫入）ので遮蔽されにくく、エネルギーが低くなります。その結果 4s が 3d よりわずかに低くなり、K と Ca では N 殻（4s）に電子が入ります。21番 Sc から内側の 3d（M 殻）が埋まり始めるので、遷移元素（3〜12族）は最外殻の電子が1〜2個のまま変わらず、隣どうしの性質がよく似ます。</p>
<p>4s と 3d のエネルギー差はごく小さいので、3d が5個（半分）や10個（全部）になると、同じ向きのスピンをもつ電子どうしの<b>交換エネルギー</b>による安定化が勝ちます。これが Cr（2, 8, 13, 1）と Cu（2, 8, 18, 1）です。また陽イオンになると 3d が 4s より低くなるので、Fe（2, 8, 14, 2）は N 殻の2個が先に抜け、Fe<sup>3+</sup> は M 殻からも1個抜けて 2, 8, 13 になります。</p>
<sim0>

<h4>周期性の正体は「有効核電荷」</h4>
<div class="key">最外殻の電子が感じる正電荷は、核の電荷 $Z$ から内側の電子による遮蔽を引いた<b>有効核電荷</b> $Z_{\\mathrm{eff}}$ です。同じ周期で右へ行くと、陽子は1個ずつ増えるのに、同じ殻の電子どうしはほとんど遮蔽し合わないので $Z_{\\mathrm{eff}}$ が増えます。だから
<ul><li>原子半径は小さくなる（電子が強く引き寄せられる）</li><li>第一イオン化エネルギー・電気陰性度は大きくなる</li></ul>
下の周期へ行くと最外殻が外側になり核から遠ざかるので、逆の傾向になります。こうして「右上ほど大きい」が生まれます。</div>
<div class="uni">スレーターの規則で見積もると、Na の 3s 電子は $Z_{\\mathrm{eff}}=11-(8\\times0.85+2\\times1)=2.2$、Cl の 3p 電子は $17-(6\\times0.35+8\\times0.85+2)=6.1$ です。水素型の近似ではエネルギーは $-13.6\\,\\mathrm{eV}\\times Z_{\\mathrm{eff}}^2/n^2$、半径は $n^2/Z_{\\mathrm{eff}}$ に比例するので、$Z_{\\mathrm{eff}}$ の増加がイオン化エネルギーの増加と半径の減少を同時に説明します。電気陰性度もマリケンの定義では $(I+A)/2$（イオン化エネルギーと電子親和力の平均）で、どちらも $Z_{\\mathrm{eff}}$ とともに増えるため F が最大になります。</div>
<sim1>
<p>グラフのくぼみにも理由があります。B は 2p の電子が 2s より高いエネルギーにいるので Be より小さく、O は同じ 2p 軌道に2個目の電子が入って反発するので N より小さくなります。He・Ne・Ar の山は、閉殻を壊して電子を奪うことになるからです。</p>
<p>貴ガスは閉殻で電子を出し入れしにくいので、価電子は 0 とみなします（電気陰性度も考えません）。電子親和力は電子を1個受け取ったときに<b>放出される</b>エネルギーで、17族は受け取ると閉殻になるので大きく、陰イオンになりやすい元素です。</p>

<h4>同じ電子配置のイオンの大きさ・逐次イオン化エネルギー</h4>
<p>O<sup>2−</sup>, F<sup>−</sup>, Na<sup>+</sup>, Mg<sup>2+</sup>, Al<sup>3+</sup> はどれも Ne と同じ10個の電子をもちます。電子の数が同じなら陽子が多いほど強く引かれて小さくなるので、陽子8個の O<sup>2−</sup> が最大、13個の Al<sup>3+</sup> が最小です。</p>
<p>電子を1個ずつ奪っていくと、価電子を取り終えた次の1個は内側の閉殻から取ることになります。$n$ が小さく $Z_{\\mathrm{eff}}$ も大きいので、急に大きなエネルギーが必要です。この「とび」の位置で価電子の数がわかります。</p>
<sim2>
<h4>試験での使い方</h4>
<ul><li>同位体の存在比は確率。2原子分子は並び方（2通り）を数える</li>
<li>電子配置：19・20番は N 殻が先、Cr・Cu だけ N 殻が1個、遷移金属イオンは N 殻から先に抜く</li>
<li>周期の傾向は「$Z_{\\mathrm{eff}}$ が増える → 右上ほど強く引く」で説明できる</li>
<li>等電子イオンは陽子が少ないほど大きい</li>
<li>逐次イオン化エネルギーは「急に増える手前までの個数」が価電子数</li></ul>`
});

/* ================= 化学式と結合 ================= */
const EN = { H: 2.20, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, S: 2.58 };
const T4 = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(x => x / Math.sqrt(3)));
const c120 = a => [Math.cos(a * PI / 180), Math.sin(a * PI / 180), 0];
const MOL = [
  { n: 'メタン CH₄', s: '正四面体形・109.5°', a: [['C', 0, 0, 0], ...T4.map(v => ['H', ...v])], b: [[0, 1], [0, 2], [0, 3], [0, 4]], lp: [] },
  { n: 'アンモニア NH₃', s: '三角錐形・約107°', a: [['N', 0, 0, 0], ...T4.slice(1).map(v => ['H', ...v])], b: [[0, 1], [0, 2], [0, 3]], lp: [T4[0]] },
  { n: '水 H₂O', s: '折れ線形・約104.5°', a: [['O', 0, 0, 0], ...T4.slice(2).map(v => ['H', ...v])], b: [[0, 1], [0, 2]], lp: [T4[0], T4[1]] },
  { n: '三フッ化ホウ素 BF₃', s: '正三角形・120°', a: [['B', 0, 0, 0], ['F', ...c120(90)], ['F', ...c120(210)], ['F', ...c120(330)]], b: [[0, 1], [0, 2], [0, 3]], lp: [] },
  { n: '二酸化炭素 CO₂', s: '直線形・180°', a: [['C', 0, 0, 0], ['O', 1.1, 0, 0], ['O', -1.1, 0, 0]], b: [[0, 1, 2], [0, 2, 2]], lp: [] },
  { n: '二酸化硫黄 SO₂', s: '折れ線形・約119°', a: [['S', 0, 0, 0], ['O', ...c120(210).map(x => x * 1.1)], ['O', ...c120(330).map(x => x * 1.1)]], b: [[0, 1, 2], [0, 2, 2]], lp: [c120(90)] },
  { n: 'エチレン C₂H₄', s: '平面形・約120°', a: [['C', -.6, 0, 0], ['C', .6, 0, 0], ['H', -1.1, .85, 0], ['H', -1.1, -.85, 0], ['H', 1.1, .85, 0], ['H', 1.1, -.85, 0]], b: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]], lp: [] }
];
const BP = { 14: [-161, -112, -88, -52], 15: [-33, -88, -62, -17], 16: [100, -60, -41, -2], 17: [20, -85, -67, -35] };
const BPN = { 14: ['CH₄', 'SiH₄', 'GeH₄', 'SnH₄'], 15: ['NH₃', 'PH₃', 'AsH₃', 'SbH₃'], 16: ['H₂O', 'H₂S', 'H₂Se', 'H₂Te'], 17: ['HF', 'HCl', 'HBr', 'HI'] };

PDEEP.add('riron-u1', {
  t: '分子の形・極性・沸点や融点の差は、なぜ電子で説明できるのか',
  sims: [{
    h: 260, cap: '電子対（共有電子対・非共有電子対）はできるだけ離れるように並ぶ。細い矢印は結合の極性（電気陰性度の小さい原子 → 大きい原子）、太い矢印はその合計（分子の極性）。形が対称なら打ち消し合って無極性になる。',
    params: [{ k: 'm', l: '分子（1〜7）', min: 1, max: 7, step: 1, v: 2 }],
    draw(g) {
      const { W, H, p, c } = g, M = MOL[p.m - 1], ay = g.t * .7, ax = .45, sc = Math.min(76, H * .29), cx = W / 2, cy = H / 2 + 14;
      const pr = v => { const q = P3(v[0], v[1], v[2], ay, ax); return [cx + q[0] * sc, cy - q[1] * sc, q[2]]; };
      const A = M.a.map(a => pr(a.slice(1)));
      const items = [];
      M.b.forEach(b => items.push({ z: (A[b[0]][2] + A[b[1]][2]) / 2 - .01, f: () => {
        const [x1, y1] = A[b[0]], [x2, y2] = A[b[1]];
        if (b[2] === 2) { const dx = y2 - y1, dy = x1 - x2, L = Math.hypot(dx, dy) || 1; g.line(x1 + dx / L * 3, y1 + dy / L * 3, x2 + dx / L * 3, y2 + dy / L * 3, c.mut, 2); g.line(x1 - dx / L * 3, y1 - dy / L * 3, x2 - dx / L * 3, y2 - dy / L * 3, c.mut, 2); }
        else g.line(x1, y1, x2, y2, c.mut, 2.5);
      } }));
      M.lp.forEach(v => { const q = pr(v.map(x => x * .75)); items.push({ z: q[2], f: () => { alpha(g, .35, () => g.circle(q[0], q[1], 11, c.a4)); g.circle(q[0] - 3, q[1], 2.2, c.a4); g.circle(q[0] + 3, q[1], 2.2, c.a4); } }); });
      M.a.forEach((a, i) => items.push({ z: A[i][2], f: () => { const r = a[0] === 'H' ? 10 : 14; g.circle(A[i][0], A[i][1], r, a[0] === 'H' ? c.bg : c.fc, c.ink, 1.2); g.text(a[0], A[i][0], A[i][1] + 4, { al: 'center', size: 12, b: 1, col: a[0] === 'H' ? c.ink : c.bg }); } }));
      items.sort((u, v) => u.z - v.z).forEach(it => it.f());
      /* 結合の極性ベクトルと合計 */
      let sx = 0, sy = 0, sz = 0;
      M.b.forEach(b => {
        const a1 = M.a[b[0]], a2 = M.a[b[1]], d = EN[a2[0]] - EN[a1[0]], v = [a2[1] - a1[1], a2[2] - a1[2], a2[3] - a1[3]], L = Math.hypot(...v);
        if (Math.abs(d) < .01) return;
        sx += d * v[0] / L; sy += d * v[1] / L; sz += d * v[2] / L;
        const m = [(a1[1] + a2[1]) / 2, (a1[2] + a2[2]) / 2, (a1[3] + a2[3]) / 2], s = Math.sign(d) * .28;
        const q1 = pr([m[0] - v[0] / L * s, m[1] - v[1] / L * s, m[2] - v[2] / L * s]), q2 = pr([m[0] + v[0] / L * s, m[1] + v[1] / L * s, m[2] + v[2] / L * s]);
        g.arrow(q1[0], q1[1], q2[0], q2[1], c.a2, 1.5);
      });
      M.lp.forEach(v => { sx += .3 * v[0]; sy += .3 * v[1]; sz += .3 * v[2]; });
      const mag = Math.hypot(sx, sy, sz), polar = mag > .05;
      if (polar) { const k = 1.1 / mag, o = pr([0, 0, 0]), e = pr([sx * k, sy * k, sz * k]); g.arrow(o[0], o[1], e[0], e[1], c.acc, 4); }
      g.text(M.n, 10, 20, { b: 1, size: 14 }); g.text(M.s, 10, 40, { size: 12 });
      g.text(polar ? '極性分子' : '無極性分子', W - 10, 20, { al: 'right', b: 1, col: polar ? c.ng : c.ok });
      g.text('非共有電子対（中心）' + M.lp.length + '組', W - 10, 40, { al: 'right', size: 11, col: c.mut });
    }
  }, {
    h: 250, cap: '14〜17族の水素化合物の沸点。分子量が大きいほど分散力が強く沸点が上がるのが基本。第2周期の H₂O・HF・NH₃ だけが水素結合で飛び抜けて高い。点線は「水素結合がなかったら」の延長。',
    draw(g) {
      const { W, H, c } = g, A = g.axes({ x: 44, y: 16, w: W - 104, h: H - 46, xmin: 1.7, xmax: 5.3, ymin: -180, ymax: 120, yl: '沸点 ℃' });
      [-150, -100, -50, 0, 50, 100].forEach(v => { g.line(A.X(1.7), A.Y(v), A.X(5.3), A.Y(v), c.line, .6, [2, 3]); g.text(v, A.X(1.7) - 4, A.Y(v) + 4, { al: 'right', size: 11, col: c.mut }); });
      [2, 3, 4, 5].forEach(n => g.text('第' + n + '周期', A.X(n), H - 12, { al: 'center', size: 11, col: c.mut }));
      const col = { 14: c.mut, 15: c.a3, 16: c.a2, 17: c.acc }, pr = Math.min(1, (g.t % 9) / 5);
      for (const k of [14, 15, 16, 17]) {
        const d = BP[k], pts = [];
        for (let i = 0; i < 4; i++) { if (i / 3 > pr * 1.02) break; pts.push([A.X(i + 2), A.Y(d[i])]); }
        g.poly(pts, col[k], 2.2); pts.forEach(q => g.circle(q[0], q[1], 3.5, col[k]));
        const ly = 30 + (k - 14) * 18; g.line(W - 54, ly - 4, W - 40, ly - 4, col[k], 2.5); g.text(k + '族', W - 36, ly, { size: 11, b: 1, col: col[k] });
      }
      if (pr >= 1) {
        g.line(A.X(3), A.Y(-60), A.X(2), A.Y(-80), c.a2, 1.2, [4, 3]); g.text('H₂O', A.X(2) + 6, A.Y(100) + 4, { size: 11, b: 1, col: c.a2 });
        g.line(A.X(3), A.Y(-85), A.X(2), A.Y(-110), c.acc, 1.2, [4, 3]); g.text('HF', A.X(2) + 6, A.Y(20) + 4, { size: 11, b: 1, col: c.acc });
        g.text('水素結合', A.X(2.5), A.Y(60), { size: 12, b: 1, col: c.ng });
      }
    }
  }],
  b: `
<h4>共有結合：電子対を共有すると、なぜ安定なのか</h4>
<p>2つの原子核の<b>あいだ</b>に電子があると、電子はどちらの核からも引かれ、核どうしの反発をやわらげます。2個の電子が対になってこの位置に入るのが共有結合です。</p>
<div class="uni"><b>分子軌道法：</b> H<sub>2</sub> では、2つの 1s 軌道が足し合わさった<b>結合性軌道</b>（核間に電子が多い、エネルギーが低い）と、引き算した<b>反結合性軌道</b>（核間に節がある、エネルギーが高い）ができます。電子2個が結合性軌道に入るとエネルギーが下がるので結合ができます。He<sub>2</sub> は4個で両方が埋まり得をしないので存在しません。結合次数 $=\\frac12$（結合性の電子数 − 反結合性の電子数）とすると N<sub>2</sub> は 3（三重結合）で、結合エネルギーが約 945 kJ/mol と非常に大きく、反応しにくい理由になります。</div>
<p>H<sub>3</sub>O<sup>+</sup> や NH<sub>4</sub><sup>+</sup> の<b>配位結合</b>は、電子対を片方の原子だけが出した共有結合です。できた後の電子対は区別できないので、NH<sub>4</sub><sup>+</sup> の4本の N–H はまったく同じで、正四面体形になります。</p>

<h4>分子の形は「電子対の反発」で決まる（VSEPR）</h4>
<div class="key">中心原子のまわりの電子対（共有電子対も非共有電子対も、二重結合は1方向として数える）は、互いに反発してできるだけ離れます。4方向なら正四面体、3方向なら正三角形、2方向なら直線。<b>見える形は原子の位置だけ</b>で決めるので、非共有電子対の数で形が変わります。</div>
<ul><li>CH<sub>4</sub>：4組とも共有 → 正四面体形（109.5°）</li>
<li>NH<sub>3</sub>：共有3＋非共有1 → 三角錐形（約107°）</li>
<li>H<sub>2</sub>O：共有2＋非共有2 → 折れ線形（約104.5°）</li>
<li>BF<sub>3</sub>：B の価電子は3個で非共有電子対がない → 正三角形</li>
<li>CO<sub>2</sub>：C に二重結合が2方向 → 直線形。SO<sub>2</sub> は S に非共有電子対が1組残る → 折れ線形</li></ul>
<p>非共有電子対は1つの核にしか引かれず広がっているので反発が強く、結合角を 109.5° より狭めます（107°, 104.5°）。</p>
<sim0>
<div class="uni"><b>混成軌道：</b> 中心原子の s 軌道と p 軌道が混ざって、等価な向きの軌道をつくると考えます。sp<sup>3</sup>（4本・正四面体）、sp<sup>2</sup>（3本・平面 120°）、sp（2本・直線）。エチレンの C は sp<sup>2</sup> で、残った p 軌道どうしが横に重なって π 結合をつくります。π 結合はねじると重なりが切れるので回転できず、6原子が同じ平面に固定されます。アセチレンの C は sp で直線形です。</div>

<h4>極性：結合の極性をベクトルで足す</h4>
<p>電気陰性度の差があると共有電子対が片寄り、結合に極性ができます。分子全体の極性は、この結合の極性を<b>ベクトルとして足した</b>ものです。CO<sub>2</sub>（直線）、BF<sub>3</sub>（正三角形）、CH<sub>4</sub>（正四面体）は対称なので打ち消し合い、無極性分子になります。NH<sub>3</sub> と BF<sub>3</sub> の違いは結合ではなく<b>形</b>の違いです。</p>
<p>非共有電子対の数も形から数えられます。CO<sub>2</sub> は O 1個に2組ずつで4組、H<sub>2</sub>O は2組、N<sub>2</sub> は N 1個に1組ずつで2組、NH<sub>3</sub> は1組です。</p>

<h4>分子間力：沸点の順番の根拠</h4>
<p>分子量の大きい分子ほど電子が多く、電子雲がゆがみやすい（分極率が大きい）ので、瞬間的な片寄りどうしが引き合う<b>分散力（ファンデルワールス力）</b>が強くなります。極性分子ではこれに双極子どうしの引力が加わります。</p>
<p>さらに H が F, O, N に結合すると、H はほぼ裸の原子核（陽子）になって、隣の分子の非共有電子対を強く引きつけます。これが<b>水素結合</b>で、F, O, N は電気陰性度が大きく原子が小さいので特に強くなります。分子量がほぼ同じでも、沸点はエタノール（水素結合）＞ジメチルエーテル（極性）＞プロパン（分散力のみ）です。</p>
<sim1>

<h4>イオン結晶の融点：クーロンの法則</h4>
<p>イオン間の引力は $F\\propto\\dfrac{q_1q_2}{r^2}$、結晶を壊すのに必要なエネルギーは $\\dfrac{q_1q_2}{r}$ に比例します。MgO（2価×2価）は NaF（1価×1価）の約4倍で融点がずっと高く（約 2800℃ と 990℃）、電荷が同じ NaF ＞ NaCl ＞ NaBr ＞ NaI はイオン間の距離が短いほど高くなります。</p>

<h4>同素体・組成式・酸化数</h4>
<p>同素体は同じ元素の単体で、原子のつながり方が違うものです。斜方硫黄・単斜硫黄は環状の S<sub>8</sub>（王冠形）、ゴム状硫黄は長い鎖。黄リン P<sub>4</sub> は正四面体で結合角が 60° と無理があり、反応性が高く自然発火するので水中に保存します。</p>
<p>イオン結晶・金属・共有結合の結晶には「分子」という単位がないので、原子の数の比を表す組成式を使います。塩素のオキソ酸は H を +1、O を −2 として合計 0 にすると、HClO, HClO<sub>2</sub>, HClO<sub>3</sub>, HClO<sub>4</sub> で Cl は +1, +3, +5, +7 です。シュウ酸 (COOH)<sub>2</sub> は COOH を2個もつ2価の弱酸です。</p>
<h4>試験での使い方</h4>
<ul><li>形：中心原子のまわりの電子対の方向数 → 原子だけを見て形の名前を決める</li>
<li>極性：結合の極性があっても、形が対称なら無極性</li>
<li>沸点：水素結合 ＞ 極性 ＞ 分散力。同じ種類なら分子量が大きいほど高い</li>
<li>イオン結晶：電荷の積が大きく、距離が短いほど融点が高い</li></ul>`
});

/* ================= 物質量と濃度 ================= */
PDEEP.add('riron-u2', {
  t: 'モル・22.4 L・濃度の換算式は、なぜその形になるのか',
  sims: [{
    h: 240, cap: '溶液 1 L から出発して、質量 → 溶質の質量 → 物質量 と順にたどると、モル濃度 $\\frac{10dw}{M}$ が出る（ここでは硫酸 $M=98$）。$d=1.84$、$w=98$ で約 18.4 mol/L。',
    params: [{ k: 'd', l: '密度 $d$', min: 1, max: 1.84, step: .02, v: 1.84, u: 'g/mL' }, { k: 'w', l: '質量％ $w$', min: 5, max: 98, step: 1, v: 98, u: '%' }],
    draw(g) {
      const { W, H, p, c } = g, M = 98, m = 1000 * p.d, s = m * p.w / 100, n = s / M, ph = Math.floor(g.t / 1.4) % 6;
      const rows = [['溶液', '1 L = 1000 mL', '', c.mut], ['× 密度', `${m.toFixed(0)} g`, '溶液の質量 1000d', c.a2], ['× w/100', `${s.toFixed(0)} g`, '溶質の質量 10dw', c.a3], ['÷ M', `${n.toFixed(2)} mol`, '物質量 10dw/M', c.acc]];
      const bx = 96, bwMax = W - bx - 12;
      rows.forEach((r, i) => {
        if (i > ph) return;
        const y = 22 + i * 52, frac = i === 0 ? 1 : i === 1 ? m / 1840 : i === 2 ? s / 1840 : n / 18.8;
        g.text(r[0], 10, y + 18, { size: 13, b: 1, col: r[3] === c.mut ? c.ink : r[3] });
        g.rect(bx, y, Math.max(2, bwMax * frac), 26, r[3]);
        g.text(r[1], bx + 6, y + 18, { size: 13, b: 1, col: c.bg });
        if (r[2]) g.text(r[2], W - 12, y + 42, { size: 11, al: 'right', col: c.mut });
        if (i > 0) g.arrow(60, y - 22, 60, y - 2, c.mut, 1.5);
      });
      if (ph >= 3) g.text(`モル濃度 = ${n.toFixed(2)} mol/L`, W - 12, H - 6, { al: 'right', b: 1, size: 14 });
    }
  }, {
    h: 230, cap: '同温・同圧で CO と O₂ を混ぜて燃やす（2CO + O₂ → 2CO₂）。1粒 = 5 mL。気体の体積の比は粒子の数の比なので、係数の比で体積が決まる。足りないほうがなくなったところで止まる。',
    params: [{ k: 'a', l: 'CO の体積', min: 0, max: 40, step: 5, v: 20, u: 'mL' }, { k: 'b', l: 'O₂ の体積', min: 0, max: 40, step: 5, v: 20, u: 'mL' }],
    init(g) { const r = []; let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 40; i++) r.push([rnd(), rnd(), rnd() * 6.28]); g.state.r = r; },
    draw(g) {
      const { W, H, p, c } = g, nCO = p.a / 5, nO = p.b / 5, react = Math.min(nCO / 2, nO) * 2; /* 反応する CO の粒数 */
      const T = g.t % 8, k = Math.round(react * Math.min(1, Math.max(0, (T - 1.5) / 4)));
      const co = nCO - k, o2 = nO - k / 2, co2 = k, bx = 12, by = 30, bw = W - 24, bh = H - 74;
      g.rect(bx, by, bw, bh, null, c.line);
      const list = []; for (let i = 0; i < co; i++) list.push('CO'); for (let i = 0; i < o2; i++) list.push('O2'); for (let i = 0; i < co2; i++) list.push('CO2');
      list.forEach((t, i) => {
        const r = g.state.r[i], x = bx + 18 + r[0] * (bw - 36) + 6 * Math.sin(g.t * 1.3 + r[2]), y = by + 16 + r[1] * (bh - 32) + 6 * Math.cos(g.t * 1.1 + r[2]);
        if (t === 'CO') { g.circle(x - 5, y, 6, c.mut); g.circle(x + 5, y, 6, c.ng); }
        else if (t === 'O2') { g.circle(x - 5, y, 6, c.ng); g.circle(x + 5, y, 6, c.ng); }
        else { g.circle(x - 10, y, 6, c.ng); g.circle(x, y, 6, c.mut); g.circle(x + 10, y, 6, c.ng); }
      });
      const V = (co + o2 + co2) * 5;
      g.text(`CO ${co * 5}  O₂ ${o2 * 5}  CO₂ ${co2 * 5} mL`, 12, 20, { size: 12, b: 1 });
      g.text(`合計 ${V} mL（はじめ ${p.a + p.b} mL）`, W - 12, H - 22, { al: 'right', size: 13, b: 1, col: c.acc });
      g.text('灰：C　赤：O', 12, H - 22, { size: 11, col: c.mut });
      g.text(T < 1.5 ? '反応前' : T < 5.5 ? '反応中…' : '反応後', 12, H - 6, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>1 mol とは「粒子 $6.02\\times10^{23}$ 個の束」</h4>
<p>原子は1個ずつ数えられないので、決まった個数の束で数えます。2019年からはアボガドロ定数を $N_A=6.02214076\\times10^{23}\\ \\mathrm{/mol}$ と<b>定義</b>しています（単位は /mol）。以前は「¹²C 12 g 中の原子の数」と決めていたので、どちらでも原子量・分子量に g をつけた質量がほぼ 1 mol の質量（モル質量）になります。これは原子量が ¹²C = 12 を基準にした相対質量だからです。</p>
<div class="key">反応式の係数の比は<b>粒子の数の比 = 物質量の比</b>です。質量の比ではありません（質量にするにはモル質量をかける）。同温・同圧の気体では、体積の比も係数の比になります。</div>

<h4>なぜ気体 1 mol は 22.4 L なのか</h4>
<p>気体の圧力は分子が壁にぶつかる勢いで決まり、分子1個の平均の運動エネルギーは温度だけで決まります（くわしくは「気体」の単元）。そのため、同温・同圧・同体積の気体は<b>種類によらず同じ数の分子</b>を含みます（アボガドロの法則）。状態方程式で計算すると</p>
<div class="eq">$\\displaystyle V=\\frac{nRT}{P}=\\frac{1\\times8.31\\times10^{3}\\times273}{1.013\\times10^{5}}\\approx22.4\\ \\mathrm{L}$</div>
<p>$T$ が入っているので、22.4 L は 0℃ のときだけの値です。25℃ なら約 24.8 L になります。</p>
<sim1>
<p>CO 20 mL と O<sub>2</sub> 20 mL では、CO 20 mL が O<sub>2</sub> 10 mL と反応して CO<sub>2</sub> 20 mL ができ、O<sub>2</sub> 10 mL が残って合計 30 mL です。</p>

<h4>濃度：分母が「溶液」か「溶媒」か</h4>
<p><b>モル濃度</b>（mol/L）は溶液の体積が分母です。体積は温度で膨張・収縮するので、同じ溶液でも温度でわずかに値が変わります。<b>質量モル濃度</b>（mol/kg）は溶媒の質量が分母で、質量は温度で変わらないので、温度を変える実験（沸点上昇・凝固点降下）に使います。</p>
<p>質量パーセント濃度が同じグルコースと尿素の水溶液では、溶媒と溶質の質量がそれぞれ同じなので、物質量は分子量に反比例し、尿素（60）はグルコース（180）の3倍の質量モル濃度です。</p>
<sim0>
<div class="eq">$\\displaystyle C=\\frac{1000d\\times\\frac{w}{100}}{M}=\\frac{10dw}{M}\\ \\mathrm{mol/L}$</div>
<p>正確な体積の溶液をつくるには、細い首に標線があり液面の位置で体積が精密に決まる<b>メスフラスコ</b>を使います。</p>

<h4>計算の根拠は「保存されるもの」</h4>
<p>希釈や水の蒸発では溶質の物質量が変わりません（$C_1V_1=C_2V_2$）。反応では原子の数が保存されます。金属 M 2.7 g から M<sub>2</sub>O<sub>3</sub> 5.1 g ができたら、増えた 2.4 g が O で 0.15 mol、M はその 2/3 の 0.10 mol なので原子量は 27 です。CaCO<sub>3</sub> 0.020 mol と過不足なく反応する HCl は係数から 0.040 mol です。</p>
<div class="uni"><b>アボガドロ定数はどう測るのか：</b> 高純度のケイ素単結晶の密度 $\\rho$ と、X線回折で測った単位格子の一辺 $a$ を使います。ダイヤモンド型で単位格子に8個の原子があるので
$\\displaystyle \\rho=\\frac{8M}{N_Aa^3}\\Rightarrow N_A=\\frac{8M}{\\rho a^3}$。
「結晶」の単元の密度の式は、そのまま $N_A$ の測定原理です。この方法で $N_A$ は9桁近い精度で決められ、定義値になりました。</div>
<h4>試験での使い方</h4>
<ul><li>反応式の係数 = 物質量の比（同温同圧なら気体の体積比）。質量比ではない</li>
<li>22.4 L/mol は 0℃・1.013×10<sup>5</sup> Pa だけ。他の温度は $PV=nRT$</li>
<li>密度と％からモル濃度：溶液 1 L の質量から順にたどる（$10dw/M$）</li>
<li>モル濃度は溶液、質量モル濃度は溶媒が分母</li>
<li>まず「変わらないもの」（溶質の物質量、原子の数）を探す</li></ul>`
});

/* ================= 酸・塩基と滴定 ================= */
const KW = 1e-14;
/* 一価の酸 C0 mol/L, V0 mL を 0.10 mol/L NaOH x mL で滴定したときの pH */
function pHacid(pKa, x, C0 = .1, V0 = 10, Cb = .1) {
  const Ka = 10 ** -pKa, Vt = V0 + x, CA = C0 * V0 / Vt, Na = Cb * x / Vt;
  const lh = bis(l => { const h = 10 ** l; return Na + h - KW / h - CA * Ka / (Ka + h); }, -14.5, 1);
  return -lh;
}
/* NaOH a mmol と Na2CO3 b mmol（20 mL）を 0.10 mol/L HCl x mL で滴定 */
function pHcarb(a, b, x) {
  const K1 = 4.5e-7, K2 = 4.7e-11, Vt = 20 + x, Na = (a + 2 * b) / Vt, Ct = b / Vt, Cl = .1 * x / Vt;
  const lh = bis(l => { const h = 10 ** l, D = h * h + K1 * h + K1 * K2; return Na + h - KW / h - Ct * (K1 * h + 2 * K1 * K2) / D - Cl; }, -14.5, 1);
  return -lh;
}
function bands(g, A, x0, x1) {
  alpha(g, .18, () => { g.rect(A.X(x0), A.Y(4.4), A.X(x1) - A.X(x0), A.Y(3.1) - A.Y(4.4), g.c.acc); g.rect(A.X(x0), A.Y(9.8), A.X(x1) - A.X(x0), A.Y(8.0) - A.Y(9.8), g.c.a4); });
  g.text('メチルオレンジ', A.X(x1) - 2, A.Y(4.4) - 3, { al: 'right', size: 11, col: g.c.acc });
  g.text('フェノールフタレイン', A.X(x1) - 2, A.Y(9.8) - 3, { al: 'right', size: 11, col: g.c.a4 });
}
PDEEP.add('riron-u3', {
  t: '滴定曲線の形と指示薬の選び方は、なぜそう決まるのか',
  sims: [{
    h: 270, cap: '0.10 mol/L の一価の酸 10 mL を 0.10 mol/L NaOH で滴定。$\\mathrm{p}K_a$ が大きい（弱い）酸ほど、始まりの pH が高く、中和点が塩基性側に寄り、跳び上がりが短くなる。半分中和した点では $\\mathrm{pH}=\\mathrm{p}K_a$。',
    params: [{ k: 'pk', l: '$\\mathrm{p}K_a$', min: -1, max: 9, step: .25, v: 4.75 }],
    draw(g) {
      const { W, H, p, c } = g, A = g.axes({ x: 30, y: 26, w: W - 44, h: H - 52, xmax: 20, ymax: 14, xl: 'NaOH [mL]', yl: 'pH' });
      [2, 4, 6, 8, 10, 12].forEach(v => g.text(v, A.X(0) - 4, A.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      [5, 10, 15].forEach(v => g.text(v, A.X(v), A.Y(0) + 13, { al: 'center', size: 11, col: c.mut }));
      bands(g, A, 0, 20);
      const pts = []; for (let i = 0; i <= 200; i++) { const x = i / 10; pts.push([A.X(x), A.Y(pHacid(p.pk, x))]); }
      g.poly(pts, c.fc, 2.5);
      g.line(A.X(10), A.Y(0), A.X(10), A.Y(14), c.mut, 1, [4, 3]);
      if (p.pk > 0 && p.pk < 10) { g.circle(A.X(5), A.Y(pHacid(p.pk, 5)), 4, null, c.a3, 2); g.text('pH = pKa', A.X(5) + 6, A.Y(pHacid(p.pk, 5)) + 16, { size: 11, col: c.a3, b: 1 }); }
      const x = Math.min(20, (g.t % 10) * 2.4), ph = pHacid(p.pk, x), pe = pHacid(p.pk, 10);
      g.circle(A.X(x), A.Y(ph), 6, c.acc, c.ink, 1);
      g.text(`${x.toFixed(1)} mL　pH ${ph.toFixed(2)}`, 34, 16, { size: 12, b: 1 });
      g.text(`中和点 pH ${pe.toFixed(1)}`, W - 10, 16, { al: 'right', size: 12, b: 1, col: pe > 7.5 ? c.a4 : c.mut });
    }
  }, {
    h: 270, cap: 'NaOH と Na₂CO₃ の混合水溶液 20 mL を 0.10 mol/L 塩酸で滴定。第1中和点（pH 約8.3）までに NaOH の中和と CO₃²⁻ → HCO₃⁻、第2中和点（pH 約4）までに HCO₃⁻ → CO₂ が進む。',
    params: [{ k: 'a', l: 'NaOH', min: 0, max: 1.5, step: .25, v: .5, u: 'mmol' }, { k: 'b', l: 'Na₂CO₃', min: .25, max: 1.5, step: .25, v: .5, u: 'mmol' }],
    draw(g) {
      const { W, H, p, c } = g, xm = 50, A = g.axes({ x: 30, y: 26, w: W - 44, h: H - 52, xmax: xm, ymax: 14, xl: 'HCl [mL]', yl: 'pH' });
      [2, 4, 6, 8, 10, 12].forEach(v => g.text(v, A.X(0) - 4, A.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      [10, 20, 30, 40].forEach(v => g.text(v, A.X(v), A.Y(0) + 13, { al: 'center', size: 11, col: c.mut }));
      bands(g, A, 0, xm);
      const V1 = (p.a + p.b) / .1, V2 = (p.a + 2 * p.b) / .1;
      const pts = []; for (let i = 0; i <= 250; i++) { const x = i * xm / 250; pts.push([A.X(x), A.Y(pHcarb(p.a, p.b, x))]); }
      g.poly(pts, c.fc, 2.5);
      g.line(A.X(V1), A.Y(0), A.X(V1), A.Y(14), c.a4, 1, [4, 3]); g.line(A.X(V2), A.Y(0), A.X(V2), A.Y(14), c.acc, 1, [4, 3]);
      const x = Math.min(xm, (g.t % 10) * 6), ph = pHcarb(p.a, p.b, x);
      g.circle(A.X(x), A.Y(ph), 6, c.acc, c.ink, 1);
      g.text(`前半 ${V1.toFixed(1)} mL：NaOH＋CO₃²⁻`, 34, 14, { size: 11, b: 1, col: c.a4 });
      g.text(`後半 ${(V2 - V1).toFixed(1)} mL：HCO₃⁻ だけ`, W - 10, 14, { al: 'right', size: 11, b: 1, col: c.acc });
    }
  }],
  b: `
<h4>酸・塩基の定義と pH</h4>
<p>ブレンステッド・ローリーの定義では、酸は H<sup>+</sup> を<b>与える</b>もの、塩基は H<sup>+</sup> を<b>受け取る</b>ものです。H<sub>2</sub>O は HCl に対しては H<sup>+</sup> を受け取り（塩基）、NH<sub>3</sub> に対しては H<sup>+</sup> を与える（酸）ので、相手しだいでどちらにもなります。</p>
<div class="uni"><b>ルイスの定義：</b> 塩基は非共有電子対を与えるもの、酸は受け取るもの。H<sup>+</sup> が NH<sub>3</sub> の非共有電子対を受け取るのは配位結合そのものです。H<sup>+</sup> を含まない BF<sub>3</sub>（B に空の軌道がある）も酸として扱えます。</div>
<p>水は H<sub>2</sub>O ⇄ H<sup>+</sup> + OH<sup>−</sup> とわずかに電離し、25℃ で $K_w=[\\mathrm{H^+}][\\mathrm{OH^-}]=1.0\\times10^{-14}\\ \\mathrm{(mol/L)^2}$ です。[H<sup>+</sup>] は $10^{-1}$ から $10^{-13}$ まで何桁も変わるので、対数をとった $\\mathrm{pH}=-\\log_{10}[\\mathrm{H^+}]$ で表します。<b>pH が1違えば濃度は10倍</b>です。</p>

<h4>滴定曲線はなぜ中和点で「跳ぶ」のか</h4>
<div class="key">中和点の直前は残っている H<sup>+</sup>（または OH<sup>−</sup>）がわずかなので、1滴（約 0.05 mL）で濃度が何桁も変わります。pH は対数なので、何桁もの変化が縦軸では大きな跳び上がりになります。指示薬は、<b>この跳び上がりの中に変色域が入るもの</b>を選びます。</div>
<p>弱酸では最初から全部が電離していないので始まりの pH が高く（0.10 mol/L 酢酸で約 2.9）、途中はゆるやかになります。これは弱酸とその塩が共存する<b>緩衝液</b>になっているからです。</p>
<div class="uni"><b>ヘンダーソン・ハッセルバルヒの式：</b> $K_a=\\dfrac{[\\mathrm{H^+}][\\mathrm{A^-}]}{[\\mathrm{HA}]}$ の対数をとると
<div class="eq">$\\displaystyle \\mathrm{pH}=\\mathrm{p}K_a+\\log_{10}\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]}$</div>
半分中和した点では $[\\mathrm{A^-}]=[\\mathrm{HA}]$ なので $\\mathrm{pH}=\\mathrm{p}K_a$。比が10倍変わっても pH は1しか変わらないので、少し塩基を加えても pH が動きにくいのです。<br>
中和点では CH<sub>3</sub>COO<sup>−</sup> だけが残り、<div class="eq">CH<sub>3</sub>COO<sup>−</sup> + H<sub>2</sub>O ⇄ CH<sub>3</sub>COOH + OH<sup>−</sup></div>と加水分解します。$K_b=K_w/K_a$ から 0.05 mol/L で $[\\mathrm{OH^-}]=\\sqrt{0.05\\times5.6\\times10^{-10}}\\approx5\\times10^{-6}$、pH は約 8.7 です。</div>
<sim0>
<p>だから酢酸＋NaOH は中和点が塩基性側でフェノールフタレイン（8.0〜9.8）、アンモニア水＋塩酸は中和点に NH<sub>4</sub><sup>+</sup> が残って弱酸性（pH 約5.3）なので、跳び下がりに入るメチルオレンジ（3.1〜4.4）を使います。ケルダール法で残った酸を NaOH で滴定する場合も、終点に NH<sub>4</sub><sup>+</sup> があるのでメチルオレンジです。</p>
<p>指示薬自身も弱酸 HIn で、HIn と In<sup>−</sup> の色が違います。人の目は比が約10倍になると色の変化を認識するので、変色域はおよそ $\\mathrm{p}K_{\\mathrm{HIn}}\\pm1$ の幅になります。</p>

<h4>塩の水溶液の液性</h4>
<p>弱酸の陰イオンは H<sup>+</sup> を受け取って OH<sup>−</sup> を生じるので、CH<sub>3</sub>COONa は塩基性。弱塩基の陽イオン NH<sub>4</sub><sup>+</sup> は H<sup>+</sup> を出すので NH<sub>4</sub>Cl は酸性。NaHCO<sub>3</sub> は H が残る「酸性塩」ですが、HCO<sub>3</sub><sup>−</sup> は H<sup>+</sup> を出す力（$K_{a2}\\approx5\\times10^{-11}$）より受け取る力（$K_w/K_{a1}\\approx2\\times10^{-8}$）のほうが強いので、水溶液は弱塩基性（pH 約8.3）です。</p>

<h4>2段階滴定（ワルダー法）</h4>
<div class="eq">Na<sub>2</sub>CO<sub>3</sub> + HCl → NaHCO<sub>3</sub> + NaCl<br>NaHCO<sub>3</sub> + HCl → NaCl + H<sub>2</sub>O + CO<sub>2</sub></div>
<p>第1中和点は NaHCO<sub>3</sub> 水溶液（pH 約8.3）なのでフェノールフタレイン、第2中和点は CO<sub>2</sub> が溶けた弱酸性なのでメチルオレンジ。前半には NaOH の中和も含まれ、後半は HCO<sub>3</sub><sup>−</sup> だけです。前半と後半が等しければ Na<sub>2</sub>CO<sub>3</sub> だけ、前半 12 mL・後半 4 mL なら Na<sub>2</sub>CO<sub>3</sub> は 4 mL 分、NaOH は 8 mL 分で 2 : 1 です。</p>
<sim1>

<h4>器具と標準溶液の理由</h4>
<p>コニカルビーカーとメスフラスコは、中の溶質の<b>物質量</b>だけが問題なので、水でぬれていてもかまいません。ホールピペットとビュレットは<b>濃度</b>が問題で、水でぬれていると中の溶液が薄まるので、入れる溶液で共洗いします（加熱乾燥は体積の目盛りがくるうので不可）。ピペットがぬれていると取った酸が減って濃度は小さく、NaOH 側のビュレットがぬれていると滴下量が増えて酸の濃度は大きく求まります。</p>
<p>NaOH は潮解し、空気中の CO<sub>2</sub> も吸うので正確に量れません。純度の高い結晶が得られて正確に量れるシュウ酸二水和物で標準溶液をつくり、NaOH の濃度を決めます。</p>
<p>Ba(OH)<sub>2</sub> に H<sub>2</sub>SO<sub>4</sub> を加えると、BaSO<sub>4</sub> の沈殿と H<sub>2</sub>O になってイオンが消えるので、中和点で電流が最小になります。その後は H<sup>+</sup> と SO<sub>4</sub><sup>2−</sup> が増えて再び流れます。</p>
<h4>試験での使い方</h4>
<ul><li>指示薬は中和点の液性で選ぶ：塩基性側→フェノールフタレイン、酸性側→メチルオレンジ</li>
<li>半分中和で pH = p$K_a$。緩衝液は比の対数で pH が決まる</li>
<li>2段階滴定：後半 = Na<sub>2</sub>CO<sub>3</sub>、前半 − 後半 = NaOH</li>
<li>器具のぬれ：物質量が変わらないならOK、濃度が変わるなら誤差</li></ul>`
});


/* ================= 酸化還元 ================= */
const REDS = [{ n: 'Fe²⁺', o: 'Fe³⁺', er: 1, no: 1, r: '1 : 5' }, { n: 'H₂O₂', o: 'O₂', er: 2, no: 2, r: '2 : 5' }, { n: '(COOH)₂', o: '2CO₂', er: 2, no: 2, r: '2 : 5' }];
const EC = [['H₂O₂', 'H₂O', 1.78], ['MnO₄⁻', 'Mn²⁺', 1.51], ['Cl₂', 'Cl⁻', 1.36], ['Br₂', 'Br⁻', 1.07], ['HNO₃', 'NO', .96], ['Fe³⁺', 'Fe²⁺', .77], ['O₂', 'H₂O₂', .70], ['I₂', 'I⁻', .54], ['Cu²⁺', 'Cu', .34], ['S₄O₆²⁻', 'S₂O₃²⁻', .08], ['2H⁺', 'H₂', 0], ['Fe²⁺', 'Fe', -.44], ['Zn²⁺', 'Zn', -.76]];
PDEEP.add('riron-u4', {
  t: '酸化数と半反応式の電子の数は、なぜそう数えるのか',
  sims: [{
    h: 260, cap: '硫酸酸性で MnO₄⁻（Mn は +7）に還元剤から電子が移る。MnO₄⁻ 1個は電子5個を受け取って Mn²⁺（+2）になる。渡した電子の総数＝受け取った電子の総数、が物質量の比を決める。',
    params: [{ k: 'r', l: '還元剤（1〜3）', min: 1, max: 3, step: 1, v: 1 }],
    draw(g) {
      const { W, H, p, c } = g, R = REDS[p.r - 1], nr = 5, E = nr * R.er, dt = .45, T = g.t % (E * dt + 3);
      const ry = i => 46 + i * (H - 84) / 4, oy = j => R.no === 1 ? H / 2 + 6 : H / 2 + 6 + (j ? 46 : -46), rx = 44, ox = W - 64;
      const arr = [0, 0], giv = [0, 0, 0, 0, 0];
      for (let i = 0; i < E; i++) {
        const s = Math.min(1, Math.max(0, (T - i * dt) / .7)), from = Math.floor(i / R.er), to = Math.floor(i / 5);
        if (s >= 1) { arr[to]++; giv[from]++; continue; }
        if (s <= 0) continue;
        const x1 = rx + 34, y1 = ry(from), x2 = ox - 26, y2 = oy(to), mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 30;
        const x = (1 - s) * (1 - s) * x1 + 2 * s * (1 - s) * mx + s * s * x2, y = (1 - s) * (1 - s) * y1 + 2 * s * (1 - s) * my + s * s * y2;
        g.circle(x, y, 7, c.acc); g.text('e⁻', x, y + 4, { al: 'center', size: 11, b: 1, col: c.bg });
      }
      for (let i = 0; i < nr; i++) {
        const done = giv[i] >= R.er;
        g.rect(rx - 34, ry(i) - 12, 68, 24, done ? null : c.a2, c.a2);
        g.text(done ? R.o : R.n, rx, ry(i) + 5, { al: 'center', size: 12, b: 1, col: done ? c.a2 : c.bg });
      }
      for (let j = 0; j < R.no; j++) {
        const k = arr[j];
        g.circle(ox, oy(j), 26, null, c.a4, 2);
        alpha(g, 1 - .8 * k / 5, () => g.circle(ox, oy(j), 24, c.a4));
        g.text(k >= 5 ? 'Mn²⁺' : 'MnO₄⁻', ox, oy(j) + 4, { al: 'center', size: 12, b: 1, col: k >= 5 ? c.ink : c.bg });
        g.text('Mn ' + (7 - k > 0 ? '+' : '') + (7 - k), ox, oy(j) + 42, { al: 'center', size: 12, b: 1, col: c.a4 });
      }
      const tot = arr[0] + arr[1];
      g.text(`MnO₄⁻ : ${R.n} = ${R.r}`, 10, 18, { size: 13, b: 1 });
      g.text(`移った電子 ${tot} / ${E} 個`, W - 10, 18, { al: 'right', size: 12, b: 1, col: c.acc });
      g.text(`${R.n} 1個は e⁻ ${R.er}個、MnO₄⁻ 1個は e⁻ 5個`, 10, H - 8, { size: 11, col: c.mut });
    }
  }, {
    h: 290, cap: '標準電極電位 $E^\\circ$ の表。左が酸化剤（電子を受け取る側）、右が還元剤（電子を与える側）。選んだ酸化剤が還元剤より上にあれば反応が進む（右下の還元剤から左上の酸化剤へ電子が移る）。',
    params: [{ k: 'o', l: '酸化剤（行）', min: 1, max: 13, step: 1, v: 6 }, { k: 'r', l: '還元剤（行）', min: 1, max: 13, step: 1, v: 8 }],
    draw(g) {
      const { W, H, p, c } = g, y0 = 40, rh = (H - 82) / 13, yo = y0 + (p.o - .5) * rh, yr = y0 + (p.r - .5) * rh, Eo = EC[p.o - 1][2], Er = EC[p.r - 1][2], go = Eo - Er > .001;
      g.text('酸化剤', 12, 18, { size: 11, b: 1, col: c.ng }); g.text('E°/V', 66, 18, { size: 11, col: c.mut }); g.text('還元剤', W - 12, 18, { al: 'right', size: 11, b: 1, col: c.a2 });
      g.text('強い ↑', 12, 32, { size: 11, col: c.mut }); g.text('強い ↓', W - 12, 32, { al: 'right', size: 11, col: c.mut });
      EC.forEach((e, i) => {
        const y = y0 + (i + .5) * rh;
        if (i === p.o - 1) alpha(g, .16, () => g.rect(6, y - rh / 2, 100, rh, c.ng));
        if (i === p.r - 1) alpha(g, .16, () => g.rect(W - 76, y - rh / 2, 70, rh, c.a2));
        g.text(e[0], 12, y + 4, { size: 12, b: i === p.o - 1, col: i === p.o - 1 ? c.ng : c.ink });
        g.text((e[2] > 0 ? '+' : '') + e[2].toFixed(2), 66, y + 4, { size: 11, col: c.mut });
        g.text(e[1], W - 12, y + 4, { al: 'right', size: 12, b: i === p.r - 1, col: i === p.r - 1 ? c.a2 : c.ink });
      });
      const x1 = W - 82, x2 = 112;
      if (p.o !== p.r) {
        g.arrow(x1, yr, x2, yo, go ? c.acc : c.mut, go ? 2.5 : 1.2);
        if (go) for (let k = 0; k < 3; k++) { const s = (g.t * .6 + k / 3) % 1; g.circle(x1 + (x2 - x1) * s, yr + (yo - yr) * s, 4, c.acc); }
      }
      const dE = Eo - Er;
      g.text(`ΔE = ${dE.toFixed(2)} V → ${go ? '反応が進む' : '進まない'}`, 12, H - 26, { size: 13, b: 1, col: go ? c.ok : c.ng });
      g.text(`ΔG° = −FΔE ≈ ${(-96.5 * dE).toFixed(0)} kJ（電子1 mol あたり）`, 12, H - 8, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>酸化・還元は「電子のやりとり」に統一できる</h4>
<p>O と結びつく、H を失う、電子を失う――ばらばらに見える酸化の定義は、すべて「電子を失う」に言いかえられます。O は電気陰性度が大きいので、結びついた相手から電子を引き寄せるからです。電子は消えたり生まれたりしないので、<b>だれかが失った電子は必ずだれかが受け取ります</b>。酸化と還元は必ず同時に起こり、電子を受け取る酸化剤は自身が還元されます。</p>

<h4>酸化数のルールの根拠</h4>
<div class="key">酸化数は「共有電子対を、すべて電気陰性度の大きい原子のものとみなしたときの電荷」です。同じ原子どうしの結合は半分ずつ分けます。
<ul><li>単体は同じ原子どうしなので 0</li>
<li>H は多くの非金属より電気陰性度が小さいので +1。でも NaH では Na のほうが小さいので H は −1</li>
<li>O はふつう −2。H<sub>2</sub>O<sub>2</sub> では O–O 結合を半分ずつ分けるので −1</li>
<li>全体の合計は粒子の電荷に等しい</li></ul></div>
<p>NaOH + HCl → NaCl + H<sub>2</sub>O は、どの原子の酸化数も変わらないので酸化還元反応ではありません。逆に、単体が反応したり生じたりする反応では、酸化数が 0 から変わるので必ず酸化還元反応です。</p>

<h4>半反応式は「電子の帳簿」</h4>
<p>MnO<sub>4</sub><sup>−</sup> の場合、①Mn が +7 → +2 なので電子5個を受け取る、②O の数を H<sub>2</sub>O で合わせる、③H の数を H<sup>+</sup> で合わせる、④電荷を確かめる（左 −1+8−5 = +2、右 +2）。</p>
<div class="eq">MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e<sup>−</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O<br>Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O<br>H<sub>2</sub>O<sub>2</sub> → O<sub>2</sub> + 2H<sup>+</sup> + 2e<sup>−</sup><br>(COOH)<sub>2</sub> → 2CO<sub>2</sub> + 2H<sup>+</sup> + 2e<sup>−</sup></div>
<p>Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> は Cr が2個とも +6 → +3 なので 3×2 = 6個。シュウ酸は C が +3 → +4 で2個分なので2個です。2つの半反応式は<b>電子の数がそろうように</b>整数倍して足します。</p>
<sim0>
<div class="eq">MnO<sub>4</sub><sup>−</sup> + 5Fe<sup>2+</sup> + 8H<sup>+</sup><br>→ Mn<sup>2+</sup> + 5Fe<sup>3+</sup> + 4H<sub>2</sub>O</div>
<p>滴定の終点では「酸化剤が受け取った電子の物質量＝還元剤が渡した電子の物質量」なので、$c_1V_1\\times5=c_2V_2\\times1$ のように、価数（電子の数）をかけて等しいとおけば反応式を書かなくても計算できます。</p>

<h4>滴定の約束ごとの理由</h4>
<p><b>KMnO<sub>4</sub> 滴定</b>：MnO<sub>4</sub><sup>−</sup> は赤紫色、Mn<sup>2+</sup> はほぼ無色なので、還元剤がなくなると1滴の赤紫色が消えずに残ります。指示薬がいらないのはこのためです。酸性にするのは希硫酸です。塩酸だと Cl<sup>−</sup> も MnO<sub>4</sub><sup>−</sup> に酸化されて滴下量が増え（Fe<sup>2+</sup> の濃度は大きく出る）、硝酸だと硝酸自身が Fe<sup>2+</sup> を酸化してしまい滴下量が減ります（小さく出る）。SO<sub>4</sub><sup>2−</sup> の S は最高の +6 で、それ以上酸化されません。</p>
<p><b>ヨウ素滴定</b>：I<sub>2</sub> + 2S<sub>2</sub>O<sub>3</sub><sup>2−</sup> → 2I<sup>−</sup> + S<sub>4</sub>O<sub>6</sub><sup>2−</sup>。S の平均の酸化数が +2 → +2.5 なので S<sub>2</sub>O<sub>3</sub><sup>2−</sup> 1個が電子1個を出し、I<sub>2</sub>（電子2個を受け取る）1 mol に 2 mol 必要です。デンプンはらせん構造の中に I<sub>3</sub><sup>−</sup> を取りこんで青紫色になるので、I<sub>2</sub> がなくなると色が消えます。</p>
<p><b>モール法</b>（沈殿滴定）：Ag<sup>+</sup> を加えると、溶解度の小さい AgCl（白）が先に沈み、Cl<sup>−</sup> がほぼなくなってから Ag<sub>2</sub>CrO<sub>4</sub>（暗赤色）が現れます。Ag<sub>2</sub>CrO<sub>4</sub> の沈殿に必要な [Ag<sup>+</sup>] は、溶解度積から約 $10^{-5}$ mol/L で、AgCl の沈殿が始まる濃度よりずっと大きいからです。</p>

<h4>どちらが酸化剤になるかは「相手との強さ比べ」</h4>
<p>H<sub>2</sub>O<sub>2</sub> の O は −1 で、−2 にも 0 にもなれます。I<sup>−</sup> が相手なら酸化剤（I<sub>2</sub> ができる）、より強い酸化剤の KMnO<sub>4</sub> が相手なら還元剤（O<sub>2</sub> が出る）です。S が +4 の SO<sub>2</sub> も同じで、ふつうは還元剤、H<sub>2</sub>S が相手だと酸化剤になります。</p>
<p>Br<sub>2</sub> が Fe<sup>2+</sup> を酸化し、Fe<sup>3+</sup> が I<sup>−</sup> を酸化するなら、酸化力は Br<sub>2</sub> ＞ Fe<sup>3+</sup> ＞ I<sub>2</sub> です。反応が進むとき、左辺の酸化剤は右辺にできる酸化剤より強いからです。</p>
<div class="uni"><b>標準電極電位：</b> 半反応式ごとに、電子の受け取りやすさを水素基準の電位 $E^\\circ$ で表したものです。電子 $n$ mol が電位差 $\\Delta E$ を移るときのギブズエネルギー変化は
<div class="eq">$\\Delta G^\\circ=-nF\\Delta E^\\circ$　（$F=9.65\\times10^4$ C/mol）</div>
$\\Delta G^\\circ<0$、つまり酸化剤側の $E^\\circ$ が還元剤側より高いと反応は自発的に進みます。MnO<sub>4</sub><sup>−</sup>（+1.51 V）は Cl<sup>−</sup>（Cl<sub>2</sub>/Cl<sup>−</sup> +1.36 V）を酸化できるので塩酸が使えない、というのもこの表から読めます。</div>
<sim1>
<p>金属のイオン化傾向も同じ見方です。Ca は常温の水と、Fe は水とは反応しにくいが H<sup>+</sup> より電子を出しやすいので希塩酸と反応し、H<sub>2</sub> より下の Cu は希塩酸に溶けません（酸化力のある硝酸や熱濃硫酸には溶ける）。</p>
<div class="uni">Li は K や Na よりイオン化エネルギーが大きいのにイオン化傾向は最大です。イオン化傾向は「水溶液中で」陽イオンになる傾向なので、小さな Li<sup>+</sup> が水分子に強く囲まれる<b>水和エネルギー</b>の大きさが効くからです（気体の原子 → 気体のイオン → 水和イオン、と段階に分けて考えるボルン・ハーバー型のサイクル）。</div>
<h4>試験での使い方</h4>
<ul><li>酸化数：電子対を電気陰性度の大きい原子に全部渡して数える（例外 NaH、H<sub>2</sub>O<sub>2</sub>）</li>
<li>半反応式：酸化数の変化 → H<sub>2</sub>O → H<sup>+</sup> → 電荷の順に合わせる</li>
<li>滴定：（物質量）×（電子の数）を酸化剤と還元剤で等しくおく</li>
<li>KMnO<sub>4</sub> 滴定は希硫酸。塩酸なら大きく、硝酸なら小さく求まる</li>
<li>酸化剤か還元剤かは相手との強さで決まる</li></ul>`
});

/* ================= 結晶 ================= */
const CUBE = [];
for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) CUBE.push([x, y, z]);
const FACE = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const EDGE = []; for (let a = 0; a < 3; a++) for (const u of [-1, 1]) for (const v of [-1, 1]) { const q = [0, 0, 0], o = [0, 1, 2].filter(i => i !== a); q[o[0]] = u; q[o[1]] = v; EDGE.push(q); }
const CELL = [
  { n: '単純立方格子', cn: 6, cnt: '1/8×8 = 1', rel: 'a = 2r（辺で接する）', pf: 'π/6 ≈ 52%', line: [[-1, 1, 1], [1, 1, 1]] },
  { n: '体心立方格子', cn: 8, cnt: '1/8×8 + 1 = 2', rel: '√3a = 4r（体対角線）', pf: '√3π/8 ≈ 68%', line: [[-1, -1, -1], [1, 1, 1]] },
  { n: '面心立方格子', cn: 12, cnt: '1/8×8 + 1/2×6 = 4', rel: '√2a = 4r（面の対角線）', pf: '√2π/6 ≈ 74%', line: [[-1, -1, 1], [1, 1, 1]] },
  { n: '塩化ナトリウム型', cn: 6, cnt: 'Na⁺ 4 個・Cl⁻ 4 個', rel: 'a = 2(r⁺ + r⁻)（辺）', pf: '配位数は 6', line: [[-1, 1, 1], [1, 1, 1]] }
];
PDEEP.add('riron-u5', {
  t: '単位格子の配位数・充填率・密度の式は、なぜその値になるのか',
  sims: [{
    h: 280, cap: '単位格子を回して見る。頂点の原子は8つの単位格子、面の中心は2つ、辺の中心は4つで共有される。オレンジの線が原子どうしが接している方向（$a$ と $r$ の関係が決まる線）。',
    params: [{ k: 'k', l: '格子（1〜4）', min: 1, max: 4, step: 1, v: 2 }],
    draw(g) {
      const { W, H, p, c } = g, C = CELL[p.k - 1], ay = g.t * .5 + .5, ax = .42, s = Math.min(54, W * .16), cx = W / 2, cy = H / 2 + 26;
      const pr = v => { const q = P3(v[0], v[1], v[2], ay, ax); return [cx + q[0] * s, cy - q[1] * s, q[2]]; };
      for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const a = CUBE[i], b = CUBE[j]; if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) === 2) { const A = pr(a), B = pr(b); g.line(A[0], A[1], B[0], B[1], c.line, 1.2); } }
      const at = [];
      const big = p.k === 4 ? 9 : 8;
      CUBE.forEach(v => at.push([v, big, p.k === 4 ? c.a2 : c.fc]));
      if (p.k === 2) at.push([[0, 0, 0], 8, c.a3]);
      if (p.k >= 3) FACE.forEach(v => at.push([v, big, p.k === 4 ? c.a2 : c.a3]));
      if (p.k === 4) { EDGE.forEach(v => at.push([v, 5, c.acc])); at.push([[0, 0, 0], 5, c.acc]); }
      const L1 = pr(C.line[0]), L2 = pr(C.line[1]);
      at.map(a => [pr(a[0]), a[1], a[2]]).sort((u, v) => u[0][2] - v[0][2]).forEach(a => { const k = 1 + a[0][2] * .12; g.circle(a[0][0], a[0][1], a[1] * k, a[2], c.ink, 1); });
      g.line(L1[0], L1[1], L2[0], L2[1], c.acc, 3);
      g.text(C.n, 10, 18, { b: 1, size: 14 });
      g.text('配位数 ' + C.cn + '　' + C.pf, W - 10, 18, { al: 'right', size: 12, b: 1, col: c.acc });
      g.text('粒子数 ' + C.cnt, 10, 38, { size: 12 });
      g.text(C.rel, 10, 56, { size: 12, col: c.acc });
      if (p.k === 4) g.text('青：Cl⁻　橙：Na⁺', W - 10, H - 8, { al: 'right', size: 11, col: c.mut });
    }
  }, {
    h: 250, cap: '最密に並べた球の層（A）のくぼみに次の層（B）をのせる。3層目を A の真上に置くと六方最密構造（ABAB…）、どちらの真上でもない C に置くと面心立方格子（ABCABC…）。積み方が違うだけなので、どちらも配位数12・充填率74%。',
    params: [{ k: 's', l: '3層目 A / C', min: 1, max: 2, step: 1, v: 1 }],
    draw(g) {
      const { W, H, p, c } = g, R = 15, s3 = Math.sqrt(3), T = g.t % 7, ox = 26, oy = 60;
      const lay = (dx, dy, col, rr, a, off) => {
        for (let j = 0; j < 4; j++) for (let i = 0; i < 10; i++) {
          const x = ox + i * 2 * R + (j % 2) * R + dx, y = oy + j * s3 * R + dy - off;
          if (x > W - 14 || y > H - 12) continue;
          alpha(g, a, () => g.circle(x, y, rr, col, c.ink, 1));
        }
      };
      lay(0, 0, c.line, R - 1, 1, 0);
      const b = Math.min(1, T / 1.5), t3 = Math.min(1, Math.max(0, (T - 2.5) / 1.5));
      lay(R, R / s3, c.a2, R * .62, b, 30 * (1 - b));
      if (t3 > 0) { if (p.s === 1) lay(0, 0, c.fc, R * .34, t3, 30 * (1 - t3)); else lay(0, 2 * R / s3, c.acc, R * .34, t3, 30 * (1 - t3)); }
      g.text('A 層（灰）→ B 層（青）→ 3層目', 10, 18, { size: 12, b: 1 });
      g.text(p.s === 1 ? '3層目は A の真上：ABAB…＝六方最密' : '3層目は C の位置：ABCABC…＝面心立方', 10, 38, { size: 12, b: 1, col: p.s === 1 ? c.fc : c.acc });
    }
  }, {
    h: 250, cap: '塩化ナトリウム型で、陽イオンをはさむ4個の陰イオンの断面。陽イオンが小さくなり半径比 $r^+/r^-$ が $\\sqrt2-1\\approx0.41$ を下回ると、陰イオンどうしが接触して反発し、陽イオンは接触できずにがたつく。そうなると配位数の小さい構造のほうが安定になる。',
    params: [{ k: 'q', l: '半径比 $r^+/r^-$', min: .2, max: 1, step: .01, v: .56 }],
    draw(g) {
      const { W, H, p, c } = g, Rr = 28, r = p.q * Rr, cx = W / 2, cy = 108, d = Math.max(Rr + r, Math.SQRT2 * Rr), loose = Rr + r < Math.SQRT2 * Rr - .01;
      const j = loose ? (d - Rr - r) * Math.sin(g.t * 9) : 0, j2 = loose ? (d - Rr - r) * Math.cos(g.t * 7) * .6 : 0;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(v => g.circle(cx + v[0] * d, cy + v[1] * d, Rr, c.a2, c.ink, 1));
      g.circle(cx + j, cy + j2, r, c.acc, c.ink, 1);
      if (loose) { g.text('陰イオンどうしが接触', W - 8, 22, { al: 'right', size: 12, b: 1, col: c.ng }); g.text('→ 不安定', W - 8, 40, { al: 'right', size: 12, b: 1, col: c.ng }); }
      else g.text('陽イオンと陰イオンが接触 → 安定', W - 8, 22, { al: 'right', size: 12, b: 1, col: c.ok });
      const x0 = 24, x1 = W - 24, y = H - 34, X = v => x0 + (x1 - x0) * (v - .2) / .8;
      g.line(x0, y, x1, y, c.mut, 1.5);
      [[.225, '4配位'], [.414, '6配位'], [.732, '8配位']].forEach(m => { g.line(X(m[0]), y - 6, X(m[0]), y + 6, c.mut, 1.5); g.text(m[0].toFixed(3), X(m[0]), y + 20, { al: 'center', size: 11, col: c.mut }); g.text(m[1] + '〜', X(m[0]) + 2, y - 10, { size: 11, col: c.mut }); });
      g.circle(X(p.q), y, 6, c.acc, c.ink, 1);
      g.text('r⁺/r⁻ = ' + p.q.toFixed(2), 10, 22, { size: 13, b: 1 });
    }
  }],
  b: `
<h4>単位格子の原子の数え方</h4>
<p>結晶は単位格子をすき間なく並べたものなので、境界上の原子は隣の単位格子と共有されています。頂点の原子は8つの単位格子が共有するので 1/8 個、面の中心は2つで 1/2 個、辺の中心は4つで 1/4 個、内部は1個と数えます。</p>
<div class="key">$a$ と $r$ の関係は「原子どうしが<b>実際に接している方向</b>」で決まります。単純立方は辺（$a=2r$）、体心立方は立方体の対角線（$\\sqrt3a=4r$）、面心立方は面の対角線（$\\sqrt2a=4r$）。この関係を使うと充填率は $a$ によらない数になります。</div>
<sim0>
<div class="eq">$\\displaystyle \\text{体心：}\\frac{2\\times\\frac43\\pi r^3}{a^3}=\\frac{\\sqrt3\\pi}{8}\\approx0.68$</div>
<div class="eq">$\\displaystyle \\text{面心：}\\frac{4\\times\\frac43\\pi r^3}{a^3}=\\frac{\\sqrt2\\pi}{6}\\approx0.74$</div>
<p>配位数は、体心では中心の原子が頂点の8個と接するので8、面心では面の中心の原子がその面の4個・上下の面の中心8個と接して12です。同じ $r$ なら体心は $a=4r/\\sqrt3\\approx2.31r$、面心は $a=2\\sqrt2r\\approx2.83r$ で、体心の単位格子のほうが小さくなります（中の原子数も違うので注意）。</p>
<p>鉄は約 911℃ で体心立方（68%）から面心立方（74%）に変わります。原子半径が同じなら、詰まり方がよくなる分だけ密度は約 1.09 倍に大きくなります。</p>

<h4>六方最密構造が面心立方と同じ 74% になる理由</h4>
<p>球を平面に最も密に並べると、1個のまわりに6個が並びます。次の層はそのくぼみにのせ、3層目の置き方が2通りあります。</p>
<sim1>
<p>どちらも各球は同じ層の6個と上下3個ずつで計12個に接し、充填率は同じ 74% です。六方最密構造の単位格子（六角柱の 1/3）には $\\frac{1}{12}\\times4+\\frac16\\times4+1=2$ 個（六角柱全体で6個）が入ります。Mg・Zn は六方最密、Al・Cu・Ag・Au は面心立方、アルカリ金属は体心立方です。</p>

<h4>密度の式</h4>
<div class="eq">$\\displaystyle D=\\frac{n\\times\\frac{M}{N_A}}{a^3}=\\frac{nM}{N_Aa^3}$</div>
<p>粒子1個の質量 $M/N_A$ に単位格子内の個数 $n$ をかけ、体積で割るだけです。Cu（面心立方、$a=0.361$ nm）なら $\\dfrac{4\\times63.5}{6.02\\times10^{23}\\times(3.61\\times10^{-8})^3}\\approx9.0$ g/cm³ で、実測値 8.96 とよく合います。</p>
<p>ダイヤモンドは面心立方の位置に加えて内部に4個で計8個。接しているのは対角線の 1/4 の距離なので $\\frac{\\sqrt3}{4}a=2r$、充填率は $\\frac{\\sqrt3\\pi}{16}\\approx34$% とすき間だらけです。それでも硬いのは、すべての原子が共有結合（正四面体の向き）でつながっているからです。</p>

<h4>イオン結晶：配位数を決めるのは半径比</h4>
<p>NaCl 型は Na<sup>+</sup> と Cl<sup>−</sup> が辺の方向で接して $a=2(r^++r^-)$、CsCl 型は体対角線方向で $\\sqrt3a=2(r^++r^-)$ です。陽イオンのまわりに陰イオンを多く並べるほど引力で得をしますが、陽イオンが小さすぎると陰イオンどうしがぶつかります。</p>
<sim2>
<p>6配位の断面では、陽イオンと接する陰イオンの中心は中心から $r^++r^-$ の距離にあり、隣り合う陰イオンの中心間は $\\sqrt2(r^++r^-)$ です。これが $2r^-$ より小さくなれないので、限界は $r^+/r^-=\\sqrt2-1\\approx0.414$。CsCl 型（8配位）では $\\sqrt3a=2(r^++r^-)$ と $a\\ge2r^-$ から $\\sqrt3-1\\approx0.732$ です。ZnS 型は陰イオンの面心立方の正四面体のすき間（8個）の半分に陽イオンが入るので、陽イオン4個・陰イオン4個で 1 : 1 になります。</p>
<div class="uni"><b>格子エネルギーとボルン・ハーバーサイクル：</b> イオン結晶をばらばらの気体イオンにするエネルギー（格子エネルギー）は直接測れませんが、ヘスの法則で求められます。NaCl では
<div class="eq">$U=411+107+122+496-349=787\\ \\mathrm{kJ/mol}$</div>
（生成熱、Na の昇華、Cl–Cl 結合の半分、Na のイオン化エネルギー、Cl の電子親和力）。理論的には $U\\propto\\dfrac{Mz^+z^-e^2}{4\\pi\\varepsilon_0r_0}\\Big(1-\\dfrac1n\\Big)$（$M$ はマーデルング定数で NaCl 型 1.748、$n$ は近づきすぎたときの反発の強さ）で、電荷の積に比例し距離に反比例します。MgO の融点が NaF よりはるかに高いのはこのためです。</div>

<h4>結晶の種類は「粒子をつなぐ力」で決める</h4>
<p>p-ジクロロベンゼンやヨウ素・ドライアイスは、分子の中は共有結合でも、分子どうしは弱い分子間力でつながる分子結晶なので、やわらかく昇華しやすい。C（ダイヤモンド）・Si・SiO<sub>2</sub>・SiC は全体が共有結合でつながった共有結合の結晶で、融点が非常に高くなります。氷は1個の H<sub>2</sub>O が4方向に水素結合した正四面体のすき間の多い構造で、融けると構造が一部くずれて詰まるので、水は氷より密度が大きく、約4℃で密度が最大になります。</p>
<h4>試験での使い方</h4>
<ul><li>粒子数：頂点 1/8、面 1/2、辺 1/4、内部 1</li>
<li>$a$ と $r$：どの方向で接しているかを図で確かめる（辺・面の対角線・体対角線）</li>
<li>充填率 52 / 68 / 74%、ダイヤモンド 34%</li>
<li>密度 $D=nM/(N_Aa^3)$。nm → cm の換算（$10^{-7}$）に注意</li>
<li>半径比が小さいと配位数の小さい構造になる</li></ul>`
});

/* ================= 気体 ================= */
const VDW = [['H₂', .2476, .02661], ['N₂', 1.370, .0387], ['CH₄', 2.283, .04278], ['CO₂', 3.640, .04267]];
PDEEP.add('riron-u6', {
  t: '気体の法則と実在気体のずれは、なぜ分子の運動で説明できるのか',
  sims: [{
    h: 250, resetOnChange: false, cap: '分子が壁にぶつかったときの力積を数えて圧力を測る。温度を上げると速く強くぶつかり、体積を減らすと回数が増え、分子を増やすと回数が増える。測った値は $nT/V$ に比例した値のまわりをゆらぐ（基準を 1.00 とした相対値）。',
    params: [{ k: 'T', l: '温度 $T$', min: 100, max: 600, step: 50, v: 300, u: 'K' }, { k: 'V', l: '体積 $V$', min: .4, max: 1, step: .1, v: 1 }, { k: 'n', l: '分子の数', min: 10, max: 60, step: 10, v: 30 }],
    init(g) { const q = []; let s = 11; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280, gs = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.283 * rnd()); for (let i = 0; i < 60; i++) q.push({ x: rnd(), y: rnd(), u: gs(), v: gs() }); for (let k = 0; k < 60; k += 10) { let S = 0; for (let i = k; i < k + 10; i++) S += q[i].u ** 2 + q[i].v ** 2; const f = Math.sqrt(20 / S); for (let i = k; i < k + 10; i++) { q[i].u *= f; q[i].v *= f; } } g.state.q = q; g.state.P = null; },
    draw(g) {
      const { W, H, p, c } = g, st = g.state, x0 = 10, y0 = 40, bw = W - 20, bh = H - 54, wx = x0 + bw * p.V, sg = 42 * Math.sqrt(p.T / 300), dt = g.dt;
      let imp = 0;
      for (let i = 0; i < p.n; i++) {
        const m = st.q[i]; let x = x0 + m.x * bw, y = y0 + m.y * bh;
        if (x > wx - 3) x = wx - 3 - Math.random() * 10;
        x += m.u * sg * dt; y += m.v * sg * dt;
        if (x < x0 + 3) { x = 2 * (x0 + 3) - x; m.u = Math.abs(m.u); imp += 2 * Math.abs(m.u * sg); }
        if (x > wx - 3) { x = 2 * (wx - 3) - x; m.u = -Math.abs(m.u); imp += 2 * Math.abs(m.u * sg); }
        if (y < y0 + 3) { y = 2 * (y0 + 3) - y; m.v = Math.abs(m.v); imp += 2 * Math.abs(m.v * sg); }
        if (y > y0 + bh - 3) { y = 2 * (y0 + bh - 3) - y; m.v = -Math.abs(m.v); imp += 2 * Math.abs(m.v * sg); }
        m.x = (x - x0) / bw; m.y = (y - y0) / bh;
        g.circle(x, y, 3.5, c.fc);
      }
      g.rect(x0, y0, bw, bh, null, c.line); g.rect(wx - 2, y0 - 4, 6, bh + 8, c.mut);
      const A = (wx - x0 - 6) * (bh - 6), per = 2 * ((wx - x0 - 6) + (bh - 6)), Pref = 30 * 42 * 42 / ((bw - 6) * (bh - 6));
      const ideal = p.n * sg * sg / A / Pref;
      if (dt > 0) { const inst = imp / (dt * per) / Pref; st.P = st.P == null ? ideal : st.P + (inst - st.P) * Math.min(1, dt / 2.5); }
      g.text(`測った圧力 ${(st.P == null ? ideal : st.P).toFixed(2)}`, 10, 16, { size: 13, b: 1, col: c.acc });
      g.text(`nT/V に比例 ${ideal.toFixed(2)}`, W - 10, 16, { al: 'right', size: 13, b: 1 });
      g.text('分子どうしは衝突せず、大きさもない（理想気体）', 10, 33, { size: 11, col: c.mut });
    }
  }, {
    h: 260, cap: 'ファンデルワールスの状態方程式で計算した $Z=\\frac{PV}{nRT}$。分子間力（$a$）は $Z$ を下げ、分子の体積（$b$）は上げる。温度を上げると分子間力の効果が小さくなり、どの気体も 1（理想気体）に近づく。',
    params: [{ k: 'T', l: '温度 $T$', min: 310, max: 800, step: 10, v: 320, u: 'K' }],
    draw(g) {
      const { W, H, p, c } = g, Pm = 400, A = g.axes({ x: 34, y: 18, w: W - 50, h: H - 44, xmax: Pm, ymin: 0, ymax: 1.6, xl: 'P [×10⁵ Pa]', yl: 'Z' });
      [.5, 1, 1.5].forEach(v => g.text(v.toFixed(1), A.X(0) - 4, A.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      [100, 200, 300].forEach(v => g.text(v, A.X(v), A.Y(0) + 13, { al: 'center', size: 11, col: c.mut }));
      g.line(A.X(0), A.Y(1), A.X(Pm), A.Y(1), c.mut, 1, [5, 4]); g.text('理想気体', A.X(Pm) - 2, A.Y(1) - 5, { al: 'right', size: 11, col: c.mut });
      const RT = .08314 * p.T, cols = [c.a2, c.a3, c.acc, c.ng], sw = (g.t % 6) / 5;
      VDW.forEach((v, i) => {
        const [nm, a, b] = v, pts = []; let mark = null;
        for (let k = 0; k <= 400; k++) {
          const Vm = b * 1.03 * Math.pow(60 / (b * 1.03), 1 - k / 400), P = RT / (Vm - b) - a / (Vm * Vm);
          if (P < 0 || P > Pm) continue; const Z = P * Vm / RT; pts.push([A.X(P), A.Y(Math.min(1.6, Z))]);
          if (!mark && P >= sw * Pm) mark = [A.X(P), A.Y(Math.min(1.6, Z))];
        }
        g.poly(pts, cols[i], 2.2); if (mark) g.circle(mark[0], mark[1], 4, cols[i]);
        g.text(nm, 44 + i * 46, 14, { size: 12, b: 1, col: cols[i] });
      });
      g.text(`T = ${p.T} K`, W - 12, 14, { al: 'right', size: 12, b: 1 });
    }
  }],
  b: `
<h4>圧力は「分子が壁にぶつかる勢い」</h4>
<p>一辺 $L$ の立方体の中で、質量 $m$ の分子が $x$ 方向の速さ $v_x$ で壁にぶつかってはね返ると、運動量が $2mv_x$ 変わります。同じ壁に戻ってくるのは $2L/v_x$ ごとなので、1分子が壁に及ぼす平均の力は $mv_x^2/L$。$N$ 個分を足し、$\\langle v_x^2\\rangle=\\langle v^2\\rangle/3$（3方向に平等）を使うと</p>
<div class="eq">$\\displaystyle P=\\frac{Nm\\langle v^2\\rangle}{3V}\\ \\Rightarrow\\ PV=\\frac23N\\cdot\\frac12m\\langle v^2\\rangle$</div>
<div class="key">温度は分子の平均の運動エネルギーの目安で、$\\frac12m\\langle v^2\\rangle=\\frac32k_BT$（$k_B=R/N_A$）。これを入れると $PV=Nk_BT=nRT$ になります。
<ul><li>ボイルの法則：$T$ 一定なら運動エネルギーが同じ → $PV$ 一定</li>
<li>シャルルの法則：$P$ 一定なら $V\\propto T$。$T$ が絶対温度なのは、運動エネルギーが 0 になる点を 0 K としているから</li>
<li>アボガドロの法則：分子の種類（$m$）が式から消えるので、同温同圧同体積なら分子の数が同じ</li></ul></div>
<sim0>
<p>$R=8.31$ J/(mol·K) は、1 J = 1 Pa·m³、1 m³ = 10³ L なので $8.31\\times10^3$ Pa·L/(mol·K) と同じ値です。根平均二乗速度は $\\sqrt{3RT/M}$ で、300 K の N<sub>2</sub> で約 520 m/s、H<sub>2</sub> では約 1900 m/s です。</p>

<h4>分圧の法則・平均分子量</h4>
<p>理想気体の分子は互いに影響しないので、各成分は他の気体がいないかのように壁にぶつかり、圧力はそのまま足し算になります（ドルトンの分圧の法則）。同じ $V,T$ なら圧力は物質量に比例するので、分圧＝全圧×モル分率です。体積一定の容器に Ar を加えても、N<sub>2</sub> の $n,V,T$ は変わらないので N<sub>2</sub> の分圧は変わりません。</p>
<p>$PV=\\frac{w}{M}RT$ を変形すると $M=\\dfrac{dRT}{P}$ で、同温同圧の気体の密度は分子量に比例します。空気は N<sub>2</sub> : O<sub>2</sub> ≒ 4 : 1 なので平均分子量 $28\\times0.8+32\\times0.2\\approx28.8$。これより小さい NH<sub>3</sub>（17）、CH<sub>4</sub>（16）は空気より軽い気体です。</p>
<p>そのほかの典型問題も $PV=nRT$ のどれが共通かで解けます。つながった容器は $P$ が共通なので、同体積なら $n\\propto1/T$（300 K と 400 K で 4 : 3）。同じ質量の H<sub>2</sub> と O<sub>2</sub> は物質量が 16 : 1 なので圧力も16倍です。水上置換では容器内の気体と水蒸気の分圧の和が大気圧とつり合うので、内外の水面をそろえたうえで $P=P_{大気}-P_{\\mathrm{H_2O}}$ とします（水面に差があると水柱の圧力が加わる）。</p>

<h4>実在気体はなぜずれるのか</h4>
<p>理想気体は「分子の体積 0・分子間力なし」と考えた気体です。実在気体では</p>
<ul><li><b>分子間力</b>：壁に近づいた分子は後ろの分子に引き戻され、壁をたたく力が弱まる → 圧力が小さくなり $Z<1$</li>
<li><b>分子の体積</b>：分子が動ける空間が容器の体積より狭い → 同じ $n,T$ でも圧力が大きくなり $Z>1$</li></ul>
<div class="uni"><b>ファンデルワールスの状態方程式：</b>
<div class="eq">$\\displaystyle \\Big(P+\\frac{an^2}{V^2}\\Big)(V-nb)=nRT$</div>
$a$ が分子間力、$b$ が 1 mol あたりの分子自身の体積の補正です。低圧で展開すると
<div class="eq">$\\displaystyle Z\\approx1+\\Big(b-\\frac{a}{RT}\\Big)\\frac{P}{RT}$</div>
H<sub>2</sub> は $a$ がとても小さいので常温では $b$ が勝って $Z>1$。CO<sub>2</sub> は $a$ が大きいので低圧側で大きく 1 を下回り、高圧になると分子の体積が効いて上がります。<b>高温</b>では $a/RT$ が小さく、<b>低圧</b>では $P/RT$ が小さいので、どちらでも $Z\\to1$、つまり理想気体に近づきます。$b=a/RT$ となる温度（ボイル温度 $a/(Rb)$）では低圧でほぼ理想気体のようにふるまいます。</div>
<sim1>
<h4>試験での使い方</h4>
<ul><li>$PV=nRT$ で「一定のもの」を見つけ、比で解く</li>
<li>分圧＝全圧×モル分率。体積一定で他の気体を足しても分圧は不変</li>
<li>$M=dRT/P$、空気の平均分子量は約 29</li>
<li>水上置換：大気圧 − 飽和水蒸気圧</li>
<li>$Z<1$ は分子間力、$Z>1$ は分子の体積。理想に近いのは高温・低圧</li></ul>`
});

/* ================= 蒸気圧と状態変化 ================= */
const ANT = [['エーテル', 6.92032, 1064.07, 229.0], ['エタノール', 8.20417, 1642.89, 230.3], ['水', 8.07131, 1730.63, 233.426]];
const pv = (k, T) => 10 ** (ANT[k][1] - ANT[k][2] / (ANT[k][3] + T)) * 133.322 / 1e5; /* ×10^5 Pa */
const bpt = (k, P) => ANT[k][2] / (ANT[k][1] - Math.log10(P * 1e5 / 133.322)) - ANT[k][3];
PDEEP.add('riron-u7', {
  t: '蒸気圧・沸騰・状態図は、なぜ温度で決まるのか',
  sims: [{
    h: 250, resetOnChange: false, cap: '密閉容器の水。液面から飛び出す分子（蒸発）は温度だけで決まり、液面に戻る分子（凝縮）は蒸気の濃さに比例する。両者が等しくなると気液平衡。体積を変えても、しばらくすると蒸気の圧力は同じ値に戻る。',
    params: [{ k: 'T', l: '温度', min: 20, max: 80, step: 5, v: 60, u: '℃' }, { k: 'V', l: '気体部分の体積', min: .4, max: 1, step: .1, v: 1 }],
    init(g) { g.state.q = []; g.state.acc = 0; g.state.ev = []; g.state.cd = []; },
    draw(g) {
      const { W, H, p, c } = g, st = g.state, x0 = 10, x1 = Math.min(W * .5, 190), ys = H - 50, yt0 = 30, top = ys - (ys - yt0) * p.V, w = x1 - x0, now = g.t, dt = g.dt;
      const Tk = p.T + 273, sg = 70 * Math.sqrt(Tk / 333), Ps = pv(2, p.T), Nf = 70 * Ps / pv(2, 80) * (353 / Tk), neq = Nf / (w * (ys - yt0));
      const gs = () => Math.sqrt(-2 * Math.log(Math.random() + 1e-9)) * Math.cos(6.283 * Math.random());
      st.acc += neq * sg / Math.sqrt(2 * PI) * w * dt;
      while (st.acc >= 1 && st.q.length < 220) { st.acc--; st.q.push({ x: x0 + 3 + Math.random() * (w - 6), y: ys - 2, u: gs(), v: -Math.sqrt(-2 * Math.log(Math.random() + 1e-9)) }); st.ev.push(now); }
      alpha(g, .3, () => g.rect(x0, ys, w, H - 14 - ys, c.a2));
      g.line(x0, ys, x1, ys, c.a2, 2);
      st.q = st.q.filter(m => {
        m.x += m.u * sg * dt; m.y += m.v * sg * dt;
        if (m.x < x0 + 3) { m.x = 2 * (x0 + 3) - m.x; m.u = Math.abs(m.u); }
        if (m.x > x1 - 3) { m.x = 2 * (x1 - 3) - m.x; m.u = -Math.abs(m.u); }
        if (m.y < top + 3) { m.y = top + 3 + Math.random() * 4; m.v = Math.abs(m.v); }
        if (m.y >= ys) { st.cd.push(now); return false; }
        g.circle(m.x, m.y, 3.2, c.fc); return true;
      });
      for (let i = 0; i < 14; i++) g.circle(x0 + 8 + (i * 37 % (w - 16)), ys + 8 + (i * 13 % (H - 30 - ys)), 3.2, c.a2);
      g.rect(x0, top, w, H - 14 - top, null, c.ink); g.rect(x0 - 2, top - 5, w + 4, 5, c.mut);
      st.ev = st.ev.filter(t => t > now - 3); st.cd = st.cd.filter(t => t > now - 3);
      const Pm = st.q.length / (neq * w * (ys - top)) * Ps;
      g.text(`蒸発 ${(st.ev.length / 3).toFixed(1)} 個/s`, x0, 14, { size: 11, b: 1, col: c.acc });
      g.text(`凝縮 ${(st.cd.length / 3).toFixed(1)} 個/s`, x0 + 96, 14, { size: 11, b: 1, col: c.a2 });
      const gx = x1 + 34, A = g.axes({ x: gx, y: 40, w: W - gx - 10, h: H - 62, xmin: 0, xmax: 100, ymax: 1.1, xl: '℃', yl: '×10⁵Pa' });
      const pts = []; for (let T = 0; T <= 100; T += 2) pts.push([A.X(T), A.Y(pv(2, T))]); g.poly(pts, c.mut, 1.8);
      g.circle(A.X(p.T), A.Y(Ps), 5, c.acc); g.circle(A.X(p.T), A.Y(Math.min(1.1, Pm)), 7, null, c.fc, 2);
      g.text(`蒸気圧 ${(Ps * 100).toFixed(1)} kPa`, W - 8, 14, { al: 'right', size: 11, b: 1, col: c.acc });
      g.text(`容器内 ${(Pm * 100).toFixed(1)} kPa`, W - 8, 29, { al: 'right', size: 11, b: 1, col: c.fc });
    }
  }, {
    h: 250, cap: '3つの液体の蒸気圧曲線。外圧（横の線）と蒸気圧が等しくなる温度が沸点。外圧を下げる（高い山）と沸点が下がる。富士山頂（約 0.63×10⁵ Pa）で水は約 87℃ で沸騰する。',
    params: [{ k: 'P', l: '外圧', min: .2, max: 1.5, step: .01, v: 1.01, u: '×10⁵Pa' }],
    draw(g) {
      const { W, H, p, c } = g, A = g.axes({ x: 34, y: 40, w: W - 46, h: H - 66, xmin: 0, xmax: 110, ymax: 1.6, xl: '温度 ℃', yl: '×10⁵ Pa' });
      [.5, 1, 1.5].forEach(v => g.text(v.toFixed(1), A.X(0) - 4, A.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      [20, 40, 60, 80].forEach(v => g.text(v, A.X(v), A.Y(0) + 13, { al: 'center', size: 11, col: c.mut }));
      const cols = [c.a3, c.acc, c.a2];
      g.line(A.X(0), A.Y(p.P), A.X(110), A.Y(p.P), c.ng, 1.5, [6, 4]);
      ANT.forEach((a, k) => {
        const pts = []; for (let T = 0; T <= 110; T += 1) { const P = pv(k, T); if (P > 1.6) break; pts.push([A.X(T), A.Y(P)]); }
        g.poly(pts, cols[k], 2.4);
        const tb = bpt(k, p.P), r = 5 + 2 * Math.sin(g.t * 5 + k);
        if (tb >= 0 && tb <= 110) { g.circle(A.X(tb), A.Y(p.P), r, cols[k]); g.line(A.X(tb), A.Y(p.P), A.X(tb), A.Y(0), cols[k], 1, [3, 3]); }
        g.text(`${a[0]} ${tb >= 0 && tb <= 110 ? tb.toFixed(0) + '℃' : '—'}`, 8 + k * (W - 16) / 3, 16, { size: 11, b: 1, col: cols[k] });
      });
    }
  }, {
    h: 260, cap: '水の状態図（模式図）。点が矢印の経路を動く。① 1気圧で加熱：融解 → 沸騰、② 三重点より低い圧力で加熱：昇華、③ 0℃ よりわずかに低い温度で加圧：氷が融ける（融解曲線が左に傾いているから）。',
    params: [{ k: 'r', l: '経路（1〜3）', min: 1, max: 3, step: 1, v: 1 }],
    draw(g) {
      const { W, H, p, c } = g, x0 = 34, x1 = W - 12, y0 = 14, y1 = H - 26, w = x1 - x0, h = y1 - y0;
      const Tx = x0 + .36 * w, Ty = y1 - .32 * h, Cx = x0 + .8 * w, Cy = y0 + .14 * h;
      const ysub = x => y1 - (y1 - Ty) * Math.pow(Math.max(0, (x - x0) / (Tx - x0)), 2.2);
      const yb = x => Ty + (Cy - Ty) * Math.pow((x - Tx) / (Cx - Tx), 1.5);
      const xm = y => Tx - .05 * w * (Ty - y) / (Ty - y0);
      const phase = (x, y) => y >= Ty ? (x < Tx && y < ysub(x) ? '固体' : '気体') : x < xm(y) ? '固体' : x <= Tx ? '液体' : x > Cx ? (y < Cy ? '超臨界流体' : '気体') : y < yb(x) ? '液体' : '気体';
      alpha(g, .14, () => g.rect(Cx, y0, x1 - Cx, Cy - y0, c.a4));
      g.line(x0, y1, x1, y1, c.mut, 1); g.line(x0, y0, x0, y1, c.mut, 1);
      g.text('温度', x1, y1 + 16, { al: 'right', size: 11, col: c.mut }); g.text('圧力', x0 + 4, y0 + 10, { size: 11, col: c.mut });
      const sp = []; for (let i = 0; i <= 30; i++) { const x = x0 + (Tx - x0) * i / 30; sp.push([x, ysub(x)]); } g.poly(sp, c.ink, 2);
      const bp = []; for (let i = 0; i <= 30; i++) { const x = Tx + (Cx - Tx) * i / 30; bp.push([x, yb(x)]); } g.poly(bp, c.ink, 2);
      g.line(Tx, Ty, xm(y0), y0, c.ink, 2);
      g.circle(Tx, Ty, 4, c.ng); g.text('三重点', Tx + 6, Ty + 14, { size: 11, b: 1, col: c.ng });
      g.circle(Cx, Cy, 4, c.ng); g.text('臨界点', Cx - 6, Cy + 16, { al: 'right', size: 11, b: 1, col: c.ng });
      g.text('固体', x0 + 10, y0 + 50, { size: 13, b: 1, col: c.a2 }); g.text('液体', Tx + .14 * w, Ty - .3 * h, { size: 13, b: 1, col: c.a2 }); g.text('気体', Tx + .3 * w, y1 - 12, { size: 13, b: 1, col: c.a2 });
      g.text('超臨界', x1 - 4, y0 + 14, { al: 'right', size: 11, col: c.a4 });
      const yat = y1 - .5 * h, xmA = xm(yat), s = (g.t % 6) / 5, u = Math.min(1, s);
      let X, Y, a, b;
      if (p.r === 1) { a = [x0 + 6, yat]; b = [x1 - 8, yat]; g.text('1気圧', x1 - 4, yat - 5, { al: 'right', size: 11, col: c.mut }); }
      else if (p.r === 2) { a = [x0 + 6, Ty + .14 * h]; b = [x1 - 8, Ty + .14 * h]; }
      else { a = [xmA - .03 * w, yat + .1 * h]; b = [xmA - .03 * w, y0 + 6]; }
      g.line(a[0], a[1], b[0], b[1], c.mut, 1, [4, 4]);
      X = a[0] + (b[0] - a[0]) * u; Y = a[1] + (b[1] - a[1]) * u;
      g.circle(X, Y, 7, c.acc, c.ink, 1);
      g.text('いま：' + phase(X, Y), x0, H - 6, { size: 12, b: 1, col: c.acc });
    }
  }],
  b: `
<h4>蒸気圧は「蒸発と凝縮のつり合い」</h4>
<p>液体の分子は分子間力で引き合っていますが、エネルギーの分布には幅があるので、液面にいる分子のうち分子間力を振り切れるだけのエネルギーをもつものが飛び出します（蒸発）。その割合はボルツマン因子 $e^{-E/RT}$ に比例し、<b>温度と物質の種類だけ</b>で決まります。一方、気体の分子が液面にぶつかって戻る数（凝縮）は、蒸気の濃さ（＝圧力）に比例します。</p>
<div class="key">密閉容器では、蒸気が増えるにつれ凝縮が増え、やがて蒸発と凝縮の速さが等しくなります（気液平衡）。このときの蒸気の圧力が<b>飽和蒸気圧</b>です。蒸発の速さは温度だけで決まるので、平衡での蒸気の濃さも温度だけで決まり、<b>容器の体積や、ほかの気体の有無には関係しません</b>（液体が残っている限り）。</div>
<sim0>
<p>体積を半分にしても、増えた濃さの分だけ凝縮が蒸発を上回り、液体が増えて元の蒸気圧に戻ります。だから温度一定で圧縮すると、凝縮が進む間は圧力が蒸気圧のまま一定（グラフの水平部分）で、すべて液体になると急に圧力が上がります。逆に体積を2倍にしても水が残っていれば圧力は変わりません。</p>

<h4>計算の基本：「全部気体」と仮定して比べる</h4>
<ul><li>全部気体とした圧力 $P=\\dfrac{nRT}{V}$ を計算する</li>
<li>$P\\le P_{蒸気圧}$ なら全部気体で、その値が答え（温度を上げれば $T$ に比例して増える）</li>
<li>$P>P_{蒸気圧}$ ならありえないので一部が凝縮し、圧力は蒸気圧に等しい</li></ul>
<p>N<sub>2</sub> と水蒸気が水と共存（全圧 1.00、水 0.04×10<sup>5</sup> Pa）して体積を半分にすると、N<sub>2</sub> は 0.96 → 1.92、水蒸気は 0.04 のままで全圧 1.96×10<sup>5</sup> Pa。全圧一定で混合気体を冷やすときは、<b>水蒸気の分圧</b>が飽和蒸気圧に等しくなったところで凝縮が始まります。CH<sub>4</sub> 0.10 mol と O<sub>2</sub> 0.30 mol の燃焼では、CO<sub>2</sub> 0.10 と残りの O<sub>2</sub> 0.10 の計 0.20 mol（水は液体）なので圧力は 0.5 倍です。</p>

<h4>沸騰：内部に泡ができる条件</h4>
<p>液体の内部にできた泡の中は飽和蒸気で満たされています。泡が外圧に押しつぶされずに育つには、<b>蒸気圧 ≧ 外圧</b>が必要です。だから蒸気圧が外圧に等しくなる温度が沸点で、外圧が低い高山では沸点が下がります。同じ温度で蒸気圧が低い物質ほど分子間力が強く、沸点が高い（ジエチルエーテル 34℃ ＜ エタノール 78℃ ＜ 水 100℃）。</p>
<sim1>
<div class="uni"><b>クラウジウス・クラペイロンの式：</b> 蒸発エンタルピーを $\\Delta H_v$ とすると
<div class="eq">$\\displaystyle \\ln P=-\\frac{\\Delta H_v}{R}\\cdot\\frac1T+C$</div>
$\\ln P$ を $1/T$ に対してプロットすると直線で、傾きから $\\Delta H_v$ が求まります。水（$\\Delta H_v\\approx40.7$ kJ/mol）で 100℃ → 87℃ とすると、$\\ln\\frac{P}{P_0}=-\\frac{40700}{8.31}\\big(\\frac{1}{360}-\\frac{1}{373}\\big)\\approx-0.47$、$P\\approx0.62\\times10^5$ Pa で、富士山頂の気圧とほぼ一致します。</div>
<p>沸騰中に温度が一定なのは、加えた熱が分子の運動を速くするのではなく、分子間力を振り切る（蒸発エンタルピー）のに使われるからです。純物質で2つの相が共存するとき、圧力を決めれば温度も決まってしまいます（ギブズの相律 $F=C-P+2=1-2+2=1$）。</p>

<h4>状態図：三重点・臨界点・水の特別な傾き</h4>
<p>状態図は、圧力と温度ごとに最も安定な状態を示した図で、境界線上では2つの状態が共存します。3本の曲線が交わる<b>三重点</b>では固体・液体・気体が共存し、相律で自由度 0 なので温度も圧力も1点に決まります（水 0.01℃・611 Pa）。蒸気圧曲線は<b>臨界点</b>（水 374℃・22.1 MPa、CO<sub>2</sub> 31℃・7.38 MPa）で終わり、その先は気体と液体の区別がない超臨界流体です。CO<sub>2</sub> の超臨界流体はコーヒー豆からカフェインを抽出するのに使われます。</p>
<sim2>
<div class="uni"><b>クラペイロンの式：</b> 境界線の傾きは $\\dfrac{dP}{dT}=\\dfrac{\\Delta H}{T\\Delta V}$。融解では $\\Delta H>0$ ですが、水は氷のほうが体積が大きい（すき間の多い結晶）ので $\\Delta V<0$ となり、融解曲線が左上に傾きます。圧力を加えると融点が下がり、氷が融けます。ほとんどの物質は $\\Delta V>0$ で右上がりです。CO<sub>2</sub> は三重点が $5.2\\times10^5$ Pa と大気圧より高いので、大気圧では液体にならず、ドライアイスが昇華（−78℃）します。</div>
<h4>試験での使い方</h4>
<ul><li>蒸気圧は温度と物質で決まり、液体が残っていれば体積・他の気体によらない</li>
<li>「全部気体」と仮定した圧力を蒸気圧と比べる</li>
<li>沸点：蒸気圧＝外圧。蒸気圧曲線は外圧の高さで読む</li>
<li>凝縮の開始は「分圧」と蒸気圧を比べる</li>
<li>状態図：水だけ融解曲線が左上がり（加圧で融点が下がる）</li></ul>`
});

})();
