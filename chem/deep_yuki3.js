/* 有機：分野別のくわしい解説（yuki-f0 元素分析と構造決定／yuki-f7 油脂・脂肪酸・セッケン／yuki-f10 芳香族カルボン酸） */
(() => {
const FONT = '"M PLUS Rounded 1c","Hiragino Sans",sans-serif';
const ez = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const SUB = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
const fm = (el, n) => n ? el + (n > 1 ? SUB(n) : '') : '';
const nf = (v, d) => { const s = v.toFixed(d == null ? 1 : d); return s; };
function tw(g, s, size, b) { const k = g.ctx; k.save(); k.font = `${b ? 800 : 500} ${size}px ${FONT}`; const w = k.measureText(s).width; k.restore(); return w; }
function lines(g, s, mw, size, b) {
  const out = []; let line = '';
  for (const ch of s) {
    if (ch === '\n') { out.push(line); line = ''; continue; }
    const t = line + ch;
    if (line && tw(g, t, size, b) > mw && !'、。）」・ ,.'.includes(ch)) {
      const m = /[A-Za-z0-9₀-₉⁺⁻²³]+$/.exec(line);
      if (/[A-Za-z0-9₀-₉⁺⁻²³]/.test(ch) && m && m.index > 0) { out.push(line.slice(0, m.index)); line = m[0] + ch; } else { out.push(line); line = ch; }
    } else line = t;
  }
  if (line) out.push(line); return out;
}
function wrap(g, s, x, y, mw, o = {}) { const size = o.size || 12, lh = o.lh || size + 4; const L = lines(g, s, mw, size, o.b); L.forEach((l, i) => g.text(l, x, y + i * lh, { ...o, size })); return L.length * lh; }
function alpha(g, a, fn) { if (a <= 0.01) return; const k = g.ctx; k.save(); k.globalAlpha *= Math.min(1, a); fn(); k.restore(); }
/* ベンゼン環：頂点 i は角度 -90+60i（0 が真上、時計回り） */
const V = (cx, cy, r, i) => { const a = (-90 + 60 * i) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
function ring(g, cx, cy, r) {
  for (let i = 0; i < 6; i++) { const a = V(cx, cy, r, i), b = V(cx, cy, r, i + 1); g.line(a[0], a[1], b[0], b[1], g.c.ink, 1.7); }
  g.circle(cx, cy, r * 0.58, null, g.c.ink, 1.4);
}
function sub(g, cx, cy, r, i, label, col, len) {
  len = len || 15; const a = V(cx, cy, r, i), dx = (a[0] - cx) / r, dy = (a[1] - cy) / r;
  const e = [a[0] + dx * len, a[1] + dy * len]; g.line(a[0], a[1], e[0], e[1], g.c.ink, 1.7);
  const al = dx > 0.3 ? 'left' : dx < -0.3 ? 'right' : 'center';
  const lx = e[0] + dx * 3, ly = e[1] + dy * 9 + 5;
  g.text(label, lx, al === 'center' ? (dy < 0 ? e[1] - 4 : e[1] + 14) : ly, { al, size: 13, b: 1, col: col || g.c.ink });
}

/* ================= f0 元素分析と構造決定 ================= */
const CMP = [['メタノール', 1, 4, 1], ['エタノール', 2, 6, 1], ['酢酸', 2, 4, 2], ['アセトン', 3, 6, 1], ['ベンゼン', 6, 6, 0], ['グルコース', 6, 12, 6]];
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const F0a = { h: 228, cap: '元素分析の装置。乾いた O₂ を流しながら試料を燃やし、CuO で CO を CO₂ まで酸化する。水色の粒が H₂O、灰色の粒が CO₂。「つなぐ順」を逆にすると、ソーダ石灰が両方を吸ってしまう。',
  params: [{ k: 's', l: '試料 1〜6', min: 1, max: 6, step: 1, v: 2 }, { k: 'm', l: '試料の質量', min: 10, max: 60, step: 1, v: 23, u: 'mg' }, { k: 'o', l: 'つなぐ順 0正 1逆', min: 0, max: 1, step: 1, v: 0 }],
  draw(g) {
    const { W, c, p } = g, [nm, C, H, O] = CMP[p.s - 1], M = 12 * C + H + 16 * O, n = p.m / M, rev = p.o === 1;
    const co2 = n * C * 44, h2o = n * H / 2 * 18, tt = g.t % 10, f = ez(Math.min(1, tt / 6));
    g.text(`試料：${nm}（${fm('C', C)}${fm('H', H)}${fm('O', O)}）${p.m} mg`, 8, 17, { size: 13, b: 1 });
    const y = 62, x0 = 10, x1 = W * 0.5, a1 = [W * 0.56, W * 0.72], a2 = [W * 0.79, W * 0.95];
    g.rect(x0, y - 11, x1 - x0, 22, null, c.mut);
    g.arrow(x0 - 2, y, x0 + 16, y, c.a2, 2); g.text('O₂', x0, y - 16, { size: 12, b: 1, col: c.a2 });
    g.rect(x0 + 20, y + 2, 18, 6, c.mut); g.text('試料', x0 + 29, y + 34, { size: 11, al: 'center', col: c.mut });
    const fl = 4 + 2 * Math.sin(g.t * 12);
    g.poly([[x0 + 22, y + 22], [x0 + 29, y + 13 - fl], [x0 + 36, y + 22]], null, 0, '#f28c28');
    for (let i = 0; i < 14; i++) { const xx = x0 + 50 + (i * 11) % (x1 - x0 - 58), yy = y - 6 + (i * 7) % 13; g.circle(xx, yy, 2.4, c.dark ? '#9a7a66' : '#4a3b30'); }
    g.text('CuO', (x0 + 50 + x1) / 2, y + 26, { size: 11, al: 'center', col: c.mut });
    g.line(x1, y, a1[0], y, c.mut, 2); g.line(a1[1], y, a2[0], y, c.mut, 2); g.arrow(a2[1], y, Math.min(W - 2, a2[1] + 10), y, c.mut, 1.5);
    const lab1 = rev ? 'ソーダ石灰' : 'CaCl₂', lab2 = rev ? 'CaCl₂' : 'ソーダ石灰';
    [[a1, lab1], [a2, lab2]].forEach(([a, l]) => { g.rect(a[0], y - 16, a[1] - a[0], 32, c.dark ? '#2a3640' : '#eef2f4', c.ink); g.text(l, (a[0] + a[1]) / 2, y + 30, { size: 11, al: 'center', b: 1 }); });
    const N = 26, fw = H / 2 / (H / 2 + C);
    if (tt < 6.5) for (let i = 0; i < N; i++) {
      const w = i < N * fw, ph = (g.t * 0.45 + i / N) % 1;
      const stop = rev ? (a1[0] + a1[1]) / 2 : w ? (a1[0] + a1[1]) / 2 : (a2[0] + a2[1]) / 2;
      const xx = x0 + 30 + ph * (stop - x0 - 30), yy = y + 6 * Math.sin(i * 7.3 + ph * 9);
      g.circle(xx, yy, 2.8, w ? '#3aa0e0' : '#8a8f96');
    }
    const shown = (a, v) => g.text('+' + nf(v * f) + ' mg', (a[0] + a[1]) / 2, y - 22, { size: 11, al: 'center', b: 1, col: c.acc });
    if (!rev) { shown(a1, h2o); shown(a2, co2); } else { shown(a1, h2o + co2); shown(a2, 0); }
    let yy = 128; const L = (s, o = {}) => { yy += wrap(g, s, 8, yy, W - 16, { size: 12, ...o }); };
    if (f < 0.999) { L('燃焼中… 吸収管の質量が増えていく', { col: c.mut }); return; }
    if (rev) {
      L(`先のソーダ石灰管 +${nf(h2o + co2)} mg（H₂O と CO₂ の両方を吸収）`, { col: c.ng, b: 1 });
      L('後の CaCl₂ 管 +0 mg（もう水が来ない）', { col: c.ng });
      L('→ 増加量のうち C と H の分を区別できない。CaCl₂ 管（水だけ吸う）を必ず先に。', { col: c.ng, b: 1 });
      return;
    }
    const mH = h2o * 2 / 18, mC = co2 * 12 / 44, mO = p.m - mC - mH;
    L(`H = ${nf(h2o)} × 2/18 = ${nf(mH, 2)} mg`, { col: '#3aa0e0' });
    L(`C = ${nf(co2)} × 12/44 = ${nf(mC, 2)} mg`);
    L(`O = ${p.m} − ${nf(mC, 2)} − ${nf(mH, 2)} = ${nf(Math.max(0, mO), 2)} mg（差し引き）`, { col: c.ng });
    const r = [mC / 12, mH / 1, Math.max(0, mO) / 16], mn = Math.min(...r.filter(v => v > 1e-6));
    L(`C : H : O = ${r.map(v => nf(v / mn, 2)).join(' : ')}`);
    const k = gcd(gcd(C, H), O || 0) || 1;
    L(`→ 組成式 ${fm('C', C / k)}${fm('H', H / k)}${fm('O', O / k)}（式量 ${M / k}）`, { b: 1, col: c.ok });
  } };
const F0b = { h: 230, cap: '不飽和度 =（2C + 2 + N − H − X）/2。X はハロゲンの数。O は数式に入らない。四角1つが「環1つ」または「二重結合1つ」にあたる。',
  params: [{ k: 'C', l: 'C の数', min: 1, max: 12, step: 1, v: 7 }, { k: 'H', l: 'H の数', min: 0, max: 26, step: 1, v: 8 }, { k: 'O', l: 'O の数', min: 0, max: 4, step: 1, v: 1 }, { k: 'N', l: 'N の数', min: 0, max: 2, step: 1, v: 0 }, { k: 'X', l: 'Cl の数', min: 0, max: 4, step: 1, v: 0 }],
  draw(g) {
    const { W, c, p } = g, num = 2 * p.C + 2 + p.N - p.H - p.X, d = num / 2;
    g.text('分子式 ' + fm('C', p.C) + fm('H', p.H) + fm('N', p.N) + fm('Cl', p.X) + fm('O', p.O), 8, 20, { size: 15, b: 1 });
    wrap(g, `不飽和度 = (2×${p.C} + 2 + ${p.N} − ${p.H} − ${p.X})/2 = ${num % 2 ? num + '/2' : d}`, 8, 42, W - 16, { size: 12 });
    const hmax = 2 * p.C + 2 + p.N - p.X;
    wrap(g, `H の上限（鎖式・飽和）= 2×${p.C} + 2 + ${p.N}(N) − ${p.X}(Cl) = ${hmax}`, 8, 62, W - 16, { size: 12, col: c.mut });
    let msg, col = c.ink;
    if (num < 0) { msg = 'H が多すぎる → この分子式の化合物は存在しない'; col = c.ng; }
    else if (num % 2) { msg = '整数にならない → 原子価が合わず、存在しない分子式'; col = c.ng; }
    else {
      const n = Math.min(d, 16), sz = Math.min(22, (W - 16) / Math.max(n, 1) - 4);
      for (let i = 0; i < n; i++) { const pop = ez(Math.min(1, (g.t * 3 - i * 0.4) % 6)); g.rect(8 + i * (sz + 4), 84 + (1 - pop) * 10, sz, sz, i < 4 && p.C >= 6 && d >= 4 ? c.a3 : c.a2); }
      msg = d === 0 ? '鎖式で飽和（環も二重結合もない）' : d === 1 ? 'C=C か C=O が1つ、または環が1つ' : d === 2 ? 'C≡C 1つ／C=C 2つ／環＋C=C／環2つ など。ベンゼン環（4）は入らない'
        : d === 3 ? '二重結合・環の合計が3。ベンゼン環（4）は入らない' : p.C >= 6 ? `ベンゼン環（環1＋C=C 3 ＝ 4、緑）が入りうる。残り ${d - 4}` : '不飽和度は4以上だが C が6未満なのでベンゼン環は無理';
      if (d === 0) g.text('（0）', 8, 102, { size: 13, col: c.mut });
    }
    wrap(g, msg, 8, 132, W - 16, { size: 13, b: 1, col });
    wrap(g, 'O を入れても H の数は変わらない（C–C や C–H の間に –O– が入るだけ）。N は H を1個多く持てる（–NH₂）。Cl は H の席を1つ使う。', 8, 172, W - 16, { size: 11, col: c.mut });
  } };
PDEEP.add('yuki-f0', {
  t: '元素分析はなぜ CaCl₂ 管が先で、O は差し引きで、不飽和度はなぜあの式なのか',
  sims: [F0a, F0b],
  b: `
<h4>構造決定の3段階</h4>
<ol><li><b>元素分析</b>：C・H・O の質量 → 物質量の比 → <b>組成式</b></li>
<li><b>分子量の測定</b>：凝固点降下・沸点上昇・浸透圧・気体の状態方程式 → <b>分子式</b></li>
<li><b>不飽和度・反応・性質</b> → <b>構造式</b></li></ol>
<div class="key">元素分析でわかるのは原子数の<b>比</b>だけです。HCHO、CH<sub>3</sub>COOH、乳酸 C<sub>3</sub>H<sub>6</sub>O<sub>3</sub>、グルコース C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> はすべて組成式 CH<sub>2</sub>O で、元素分析では区別できません（エタノール C<sub>2</sub>H<sub>6</sub>O は違う）。アセチレン C<sub>2</sub>H<sub>2</sub>・ベンゼン C<sub>6</sub>H<sub>6</sub>・スチレン C<sub>8</sub>H<sub>8</sub> はすべて CH、エチレンとプロペンは CH<sub>2</sub>。だから分子量を別の方法で測ります。</div>
<h4>燃焼管と吸収管</h4>
<sim0>
<p>乾いた O<sub>2</sub> を流して試料を燃やします。不完全燃焼で生じた CO は CO<sub>2</sub> に数えられないので、熱した <b>CuO</b> で酸化して完全燃焼させます（CuO + CO → Cu + CO<sub>2</sub>）。</p>
<p>塩化カルシウム CaCl<sub>2</sub> は中性の乾燥剤で H<sub>2</sub>O だけを吸います。ソーダ石灰（NaOH と CaO）は塩基性なので酸性の CO<sub>2</sub> を吸いますが、<b>水も吸います</b>。だから CaCl<sub>2</sub> 管を先につなぎ、水を取り除いてからソーダ石灰管に通します。こうすれば<b>ソーダ石灰管の増加量 ＝ CO<sub>2</sub> の質量</b>です。</p>
<div class="eq">C の質量 ＝ CO<sub>2</sub> × 12/44<br>H の質量 ＝ H<sub>2</sub>O × 2/18<br>O の質量 ＝ 試料 − C − H</div>
<p>CO<sub>2</sub> 44 mg なら C は 12 mg、H<sub>2</sub>O 27 mg なら H は 3.0 mg。試料 23 mg なら O は 8 mg。物質量比は 12/12 : 3/1 : 8/16 ＝ 1 : 3 : 0.5 ＝ 2 : 6 : 1 で、組成式 C<sub>2</sub>H<sub>6</sub>O です。</p>
<p>O を生成物から直接求めないのは、CO<sub>2</sub> や H<sub>2</sub>O の O には外から加えた O<sub>2</sub> や CuO の O が混じり、試料由来の O だけを区別できないからです。</p>
<p>燃焼に必要な O<sub>2</sub> は生成物の O 原子から数えます。C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O では O 原子が 3×2 + 4 ＝ 10 個なので O<sub>2</sub> は 5 mol です。</p>
<h4>成分元素の検出</h4>
<ul><li><b>C</b>：燃焼で出た気体を石灰水へ。Ca(OH)<sub>2</sub> + CO<sub>2</sub> → CaCO<sub>3</sub>↓（白濁）</li>
<li><b>H</b>：生じた液体を白色の硫酸銅(II)無水塩へ。水和して青色の CuSO<sub>4</sub>・5H<sub>2</sub>O になる</li>
<li><b>N</b>：ソーダ石灰（または NaOH）と加熱して NH<sub>3</sub> に。赤色リトマス紙が青、濃塩酸を近づけると NH<sub>4</sub>Cl の白煙</li>
<li><b>S</b>：Na と融解して Na<sub>2</sub>S にし、酢酸鉛(II)水溶液で PbS の黒色沈殿</li>
<li><b>Cl</b>：焼いた銅線につけて再び炎に入れる（バイルシュタイン反応）。揮発しやすいハロゲン化銅ができ、銅の青緑色の炎色が見える</li></ul>
<h4>分子量から分子式・反応の型へ</h4>
<p>気体なら標準状態で 1 mol ＝ 22.4 L。1.0 L が 1.25 g なら M ＝ 1.25 × 22.4 ＝ 28（C<sub>2</sub>H<sub>4</sub> など）。組成式 CH<sub>2</sub>O（式量30）で分子量60なら n ＝ 2 で C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>（酢酸、ギ酸メチル）。</p>
<p>分子量 86 と 93 が 1:1 で反応して 179 になれば、86 + 93 ＝ 179 で何も外れていないので<b>付加</b>。161（−18）なら水が、147（−32）ならメタノールが外れた縮合です。</p>
<h4>不飽和度</h4>
<sim1>
<p>鎖式で飽和の炭化水素 C<sub>n</sub>H<sub>2n+2</sub> が H の最大数です。環を1つ閉じても、二重結合を1つ作っても H は2個減るので、「H の不足数 ÷ 2」が<b>環と π 結合の数の合計</b>になります。三重結合は π 結合2本なので2、ベンゼン環は環1＋C=C 3 で4、C=O も1と数えます。</p>
<ul><li>O は2価なので C–C や C–H の間に入っても H の数は変わらない → 数えない。C<sub>7</sub>H<sub>8</sub>O は (14+2−8)/2 ＝ 4（クレゾール、ベンジルアルコールなど）</li>
<li>N は3価なので H を1個多く持てる（CH<sub>4</sub> → CH<sub>3</sub>NH<sub>2</sub>）→ 式に +N</li>
<li>ハロゲンは1価で H の席を1つ使う → H と同じに数える。C<sub>4</sub>H<sub>7</sub>Cl は C<sub>4</sub>H<sub>8</sub> と同じで1</li></ul>
<p>C<sub>5</sub>H<sub>8</sub> は不飽和度2。三重結合1つ、二重結合2つ、環＋二重結合はありえますが、ベンゼン環（4）は入りません。</p>
<div class="uni"><b>式の導き方と現代の分子式決定</b>　結合の総数（二重結合は2本と数える）は「原子価の合計÷2」。環も多重結合もない分子（樹形図）なら、結合は「原子数 − 1」本です。余った分が環と π 結合なので、<br>(4C + H + 3N + 2O)/2 − (C + H + N + O − 1) ＝ (2C + 2 + N − H)/2<br>となり、O が消えることも式から出てきます。現在は<b>高分解能質量分析</b>で分子量を小数第4位まで測り、分子式を直接決めます。CO（27.9949）、N<sub>2</sub>（28.0061）、C<sub>2</sub>H<sub>4</sub>（28.0313）は整数ではどれも28ですが、精密な質量では区別できます。</div>
<h4>試験での使い方</h4>
<ul><li>CaCl<sub>2</sub> 管（H<sub>2</sub>O）→ ソーダ石灰管（CO<sub>2</sub>）。C ＝ ×12/44、H ＝ ×2/18、O は差し引き。</li>
<li>比は最小の値で割り、0.5 や 0.33 が出たら 2倍・3倍して整数に。</li>
<li>組成式 × n ＝ 分子式。n は分子量 ÷ 式量。</li>
<li>不飽和度 4 以上で C が6以上 → ベンゼン環を疑う。</li></ul>`
});

/* ================= f7 油脂・脂肪酸・セッケン ================= */
const FA = [['ステアリン酸', 'C₁₇H₃₅COOH', 70], ['オレイン酸', 'C₁₇H₃₃COOH', 13], ['リノール酸', 'C₁₇H₃₁COOH', -5], ['リノレン酸', 'C₁₇H₂₉COOH', -11]];
function chainPts(k, L, sg) {
  const db = [8, 11, 14].slice(0, k), pts = [[0, 0]]; let th = Math.PI / 2;
  for (let j = 0; j < 17; j++) {
    if (db.includes(j)) th += sg * 0.62;
    const z = (j % 2 ? 0.52 : -0.52) * sg, a = th + z, q = pts[pts.length - 1];
    pts.push([q[0] + L * Math.cos(a), q[1] + L * Math.sin(a)]);
  }
  return { pts, db };
}
const F7a = { h: 280, cap: '炭素数18の脂肪酸の鎖（上の赤丸が COOH 側）。シス形の C=C（ピンク）があると鎖がそこで折れ曲がり、すき間なく並べない。温度を融点より上げると鎖がばらばらに動き出す（液体）。',
  params: [{ k: 'k', l: 'C=C の数', min: 0, max: 3, step: 1, v: 0 }, { k: 'T', l: '温度', min: -20, max: 80, step: 1, v: 25, u: '℃' }],
  draw(g) {
    const { W, c, p } = g, [nm, f, mp] = FA[p.k], liq = p.T > mp;
    g.text(`${nm} ${f}`, 8, 17, { size: 13, b: 1 });
    g.text(`融点 約${mp}℃ → ${p.T}℃ では${liq ? '液体' : '固体'}`, 8, 34, { size: 12, b: 1, col: liq ? c.a2 : c.ok });
    const bx = 8, by = 42, bw = W - 16, bh = 140; g.rect(bx, by, bw, bh, null, c.line);
    const ch = [0, 1].map(s => chainPts(p.k, 6.6, s ? -1 : 1));
    const ext = ch.map(o => { const xs = o.pts.map(q => q[0]); return [Math.min(...xs), Math.max(...xs)]; });
    const wid = Math.max(...ext.map(e => e[1] - e[0])), sp = wid + 4 + (liq ? 6 : 0), n = Math.max(2, Math.min(10, Math.floor((bw - 10) / sp)));
    const x0 = bx + (bw - n * sp) / 2;
    g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(bx + 1, by + 1, bw - 2, bh - 2); g.ctx.clip();
    for (let i = 0; i < n; i++) {
      const o = ch[i % 2], e = ext[i % 2], amp = liq ? 1 : 0.15;
      const dx = amp * 7 * Math.sin(g.t * 1.3 + i * 2.1) + (liq ? 0 : 0.6 * Math.sin(g.t * 9 + i)), dy = amp * 8 * Math.sin(g.t * 1.1 + i * 2.9), rot = amp * 0.28 * Math.sin(g.t * 0.9 + i * 1.7);
      const hx = x0 + i * sp - e[0] + 2 + dx, hy = by + 12 + dy, cr = Math.cos(rot), sr = Math.sin(rot);
      const P = o.pts.map(q => [hx + q[0] * cr - q[1] * sr, hy + q[0] * sr + q[1] * cr]);
      for (let j = 0; j < 17; j++) {
        const a = P[j], b = P[j + 1];
        if (o.db.includes(j)) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L * 1.8, ny = (b[0] - a[0]) / L * 1.8; g.line(a[0] + nx, a[1] + ny, b[0] + nx, b[1] + ny, c.a4, 1.6); g.line(a[0] - nx, a[1] - ny, b[0] - nx, b[1] - ny, c.a4, 1.6); }
        else g.line(a[0], a[1], b[0], b[1], c.ink, 1.5);
      }
      g.circle(P[0][0], P[0][1], 3.6, c.ng);
    }
    g.ctx.restore();
    const ax = { x: 20, y: 200, w: W - 40 }, X = v => ax.x + ax.w * (v + 20) / 100;
    g.line(ax.x, ax.y, ax.x + ax.w, ax.y, c.mut, 1);
    [-20, 0, 20, 40, 60, 80].forEach(v => { g.line(X(v), ax.y - 3, X(v), ax.y + 3, c.mut, 1); g.text(v + '', X(v), ax.y + 15, { size: 11, al: 'center', col: c.mut }); });
    FA.forEach((a, i) => { g.circle(X(a[2]), ax.y, i === p.k ? 5 : 3.5, i === p.k ? c.acc : c.mut); });
    g.text('融点', ax.x, ax.y - 8, { size: 11, col: c.mut });
    g.line(X(p.T), ax.y - 14, X(p.T), ax.y + 4, c.a2, 2); g.text('今', X(p.T), ax.y - 16, { size: 11, al: 'center', col: c.a2, b: 1 });
    wrap(g, p.k === 0 ? 'まっすぐな鎖が密に並び、ファンデルワールス力が大きい → 融点が高い' : `折れ曲がり ${p.k} か所。接触面積が減り分子間力が弱い → 融点が低い`, 8, 238, W - 16, { size: 12, b: 1, col: p.k ? c.a4 : c.ok });
  } };
const FAN = { '16-0': 'パルミチン酸', '18-0': 'ステアリン酸', '18-1': 'オレイン酸', '18-2': 'リノール酸', '18-3': 'リノレン酸', '12-0': 'ラウリン酸', '14-0': 'ミリスチン酸' };
const F7b = { h: 270, cap: '1種類の脂肪酸だけからなる油脂（トリグリセリド）。けん化価は分子量だけで、ヨウ素価は C=C の数と分子量で決まる。紫の I–I が C=C に付加していく。',
  params: [{ k: 'n', l: '脂肪酸の C 数', min: 12, max: 22, step: 2, v: 18 }, { k: 'k', l: '1本の C=C', min: 0, max: 3, step: 1, v: 1 }],
  draw(g) {
    const { W, c, p } = g, n = p.n, k = p.k, Mfa = 14 * n - 2 * k + 32, M = 3 * Mfa + 38;
    const SV = 3 * 56 * 1000 / M, IV = 100 / M * 3 * k * 254;
    const nm = FAN[n + '-' + k] || '';
    g.text(`${fm('C', n - 1)}${fm('H', 2 * n - 1 - 2 * k)}COOH ${nm ? '（' + nm + '）' : ''}× 3`, 8, 17, { size: 13, b: 1 });
    const gx = 36, ys = [42, 72, 102], L = Math.min(6, (W - 120) / (n - 1) / 0.88);
    g.line(gx, ys[0], gx, ys[2], c.ink, 1.6);
    ['CH₂', 'CH', 'CH₂'].forEach((s, i) => { g.text(s, gx - 3, ys[i] + 4, { size: 11, al: 'right', col: c.mut }); });
    const pos = []; for (let j = 0; j < k; j++) pos.push(Math.round((8 + 3 * j) * n / 18));
    const cyc = g.t % 4, ph = ez(Math.min(1, cyc / 2));
    ys.forEach(y => {
      g.line(gx, y, gx + 10, y, c.ink, 1.6); g.text('O–CO', gx + 12, y + 4, { size: 11, b: 1, col: c.ng });
      let px = gx + 52, py = y;
      g.line(gx + 46, y, px, y, c.ink, 1.6);
      for (let j = 0; j < n - 2; j++) {
        const nx = px + L * 0.88, ny = y + (j % 2 ? 0 : 3.5);
        if (pos.includes(j)) {
          g.line(px, py - 1.6, nx, ny - 1.6, c.a4, 1.4); g.line(px, py + 1.6, nx, ny + 1.6, c.a4, 1.4);
          const mx = (px + nx) / 2, my = (py + ny) / 2 - 4 - 18 * (1 - ph);
          alpha(g, 1 - Math.max(0, cyc - 3), () => { g.circle(mx - 3, my, 2.6, '#9b4dca'); g.circle(mx + 3, my, 2.6, '#9b4dca'); });
        } else g.line(px, py, nx, ny, c.ink, 1.4);
        px = nx; py = ny;
      }
    });
    let yy = 136; const Lw = (s, o = {}) => { yy += wrap(g, s, 8, yy, W - 16, { size: 12, ...o }); };
    Lw(`油脂の分子量 M = 3×${Mfa} + 92 − 3×18 = ${M}`);
    Lw(`けん化価 = 3×56×1000/M ≒ ${Math.round(SV)}`, { col: c.a2, b: 1 });
    Lw(`ヨウ素価 = 100/M × ${3 * k} × 254 ≒ ${Math.round(IV)}`, { col: '#9b4dca', b: 1 });
    Lw(`油脂 1 mol に付加する H₂（I₂）= ${3 * k} mol`, { col: c.mut });
    const bx = 8, bw = W - 16, by = yy + 2, X = v => bx + bw * Math.min(v, 300) / 300;
    g.rect(bx, by, X(100) - bx, 10, c.dark ? '#33483a' : '#d8ecd9'); g.rect(X(100), by, X(130) - X(100), 10, c.dark ? '#4a4630' : '#f3ebc5'); g.rect(X(130), by, bx + bw - X(130), 10, c.dark ? '#4a3030' : '#f5d6d6');
    g.text('不乾性', (bx + X(100)) / 2, by + 24, { size: 11, al: 'center', col: c.mut }); g.text('半乾性', (X(100) + X(130)) / 2 + 6, by + 36, { size: 11, al: 'center', col: c.mut }); g.text('乾性', (X(130) + bx + bw) / 2, by + 24, { size: 11, al: 'center', col: c.mut });
    g.poly([[X(IV), by - 1], [X(IV) - 5, by - 9], [X(IV) + 5, by - 9]], null, 0, '#9b4dca');
  } };
const F7c = { h: 270, cap: '水中のセッケン（青い頭 = –COO⁻ 親水基、線 = 炭化水素基 疎水基）。表面に並んで表面張力を下げ、油（黄）を内側に包んでミセルにする。Ca²⁺（橙）を増やすと…',
  params: [{ k: 'ca', l: 'Ca²⁺ の量', min: 0, max: 3, step: 1, v: 0 }, { k: 'ty', l: '0 セッケン 1 合成洗剤', min: 0, max: 1, step: 1, v: 0 }],
  draw(g) {
    const { W, c, p, H } = g, soap = p.ty === 0, f = ez(Math.min(1, g.t / 4)), loss = soap ? Math.min(0.75, p.ca * 0.25) * f : 0;
    const top = 40, bot = H - 54, hc = soap ? c.a2 : c.a3;
    g.rect(8, top, W - 16, bot - top, c.dark ? '#16303c' : '#e3f1f8');
    g.text(soap ? 'セッケン R–COO⁻ Na⁺' : '合成洗剤 R–OSO₃⁻ Na⁺', 8, 17, { size: 13, b: 1 });
    const mol = (x, y, ang, len) => { g.line(x, y, x + len * Math.cos(ang), y + len * Math.sin(ang), c.ink, 1.6); g.circle(x, y, 3.6, hc); };
    const ns = Math.round(10 * (1 - loss));
    for (let i = 0; i < 10; i++) { const x = 18 + i * (W - 36) / 9; alpha(g, i < ns ? 1 : 0.15, () => mol(x, top + 4, -Math.PI / 2 + 0.15 * Math.sin(g.t * 2 + i), 16)); }
    g.text('表面：疎水基を空気側へ', W - 10, top - 18, { size: 11, al: 'right', col: c.mut });
    const mx = W * 0.36, my = (top + bot) / 2 + 4, R = 17, nm = Math.round(16 * (1 - loss));
    g.circle(mx, my, R, '#f2c230');
    g.text('油', mx, my + 5, { size: 13, al: 'center', b: 1, col: '#5a4300' });
    for (let i = 0; i < nm; i++) { const a = i * 2 * Math.PI / 16 + g.t * 0.3; mol(mx + (R + 13) * Math.cos(a), my + (R + 13) * Math.sin(a), a + Math.PI, 14); }
    const nca = p.ca * 4;
    for (let i = 0; i < nca; i++) {
      const fx = 0.55 + 0.4 * ((i * 0.618) % 1), x = 8 + (W - 16) * fx + 10 * Math.sin(g.t * 1.3 + i), y = top + 22 + (bot - top - 50) * ((i * 0.37) % 1) + 8 * Math.cos(g.t + i * 2);
      const go = soap && i < p.ca * 3 ? f : 0;
      if (go < 0.99) alpha(g, 1 - go, () => { g.circle(x, y, 4.5, '#f0803c'); g.text('Ca²⁺', x + 6, y - 4, { size: 11, col: '#f0803c' }); });
    }
    if (soap && p.ca > 0) {
      const np = p.ca * 3;
      for (let i = 0; i < np; i++) {
        const x = 26 + i * (W - 52) / Math.max(1, np - 1), y = bot - 9 - (1 - f) * 60 - (i % 2) * 4;
        alpha(g, f, () => { g.circle(x, y, 4, '#f0803c'); g.line(x - 4, y, x - 15, y - 6, c.ink, 1.4); g.line(x + 4, y, x + 15, y - 6, c.ink, 1.4); g.circle(x - 4, y - 1, 2.4, hc); g.circle(x + 4, y - 1, 2.4, hc); });
      }
      alpha(g, f, () => g.text('(RCOO)₂Ca↓', W - 12, bot - 22, { size: 12, al: 'right', b: 1, col: '#f0803c' }));
    }
    const msg = p.ca === 0 ? '疎水基を油に向けたミセルが油を包み、水中に分散させる（乳化）' : soap ? 'Ca²⁺ と水に溶けない塩をつくって沈殿 → 泡立たず、油を包めない'
      : 'Ca 塩も水に溶ける（強酸の塩）→ 硬水でもミセルが残り、洗える';
    wrap(g, msg, 8, H - 34, W - 16, { size: 12, b: 1, col: p.ca && soap ? c.ng : c.ok });
  } };
PDEEP.add('yuki-f7', {
  t: '油脂の融点はなぜ C=C で下がり、けん化価・ヨウ素価は何を測り、セッケンはなぜ硬水に弱いのか',
  sims: [F7a, F7b, F7c],
  b: `
<h4>油脂はグリセリンのトリエステル</h4>
<p>油脂は3価アルコールのグリセリン C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub> と高級脂肪酸 3分子のエステルで、エステル結合を3つもちます。だからけん化には塩基が 3 mol 要り、セッケン 3 mol とグリセリン 1 mol ができます。</p>
<div class="eq">C<sub>3</sub>H<sub>5</sub>(OCOR)<sub>3</sub> + 3NaOH<br>→ C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub> + 3RCOONa</div>
<p>脂肪酸 A 2分子と B 1分子なら、B が端につく A-A-B 型と、中央につく A-B-A 型の2種類。A-A-B 型の中央の C は H・OCOA・CH<sub>2</sub>OCOA・CH<sub>2</sub>OCOB の4種と結合する不斉炭素原子です。</p>
<h4>脂肪酸の名前と C=C の数え方</h4>
<p>飽和のアルキル基は C<sub>n</sub>H<sub>2n+1</sub>。C=C が1つ増えるごとに H が2個減ります。C<sub>17</sub> なら飽和は H<sub>35</sub>。</p>
<ul><li>C<sub>15</sub>H<sub>31</sub>COOH パルミチン酸（C 16 個：COOH の C を忘れない）</li>
<li>C<sub>17</sub>H<sub>35</sub>COOH ステアリン酸（C=C 0）</li>
<li>C<sub>17</sub>H<sub>33</sub>COOH オレイン酸（1）</li>
<li>C<sub>17</sub>H<sub>31</sub>COOH リノール酸（2）、C<sub>17</sub>H<sub>29</sub>COOH リノレン酸（3）</li></ul>
<div class="uni"><b>炭素数がほぼ偶数になる理由</b>　生体は脂肪酸を、アセチル CoA（C<sub>2</sub>）にマロニル CoA（C<sub>3</sub>）を足しては CO<sub>2</sub> を外す、という反応の繰り返しで合成します。1回ごとに C が2個ずつ伸びるので偶数になり、合成酵素はふつう C<sub>16</sub>（パルミチン酸）で止まり、一部が C<sub>18</sub> に伸ばされます。不飽和化酵素は 9 位と 10 位の間にシス形の C=C を入れます。</div>
<h4>融点を決めるのは鎖の形</h4>
<sim0>
<div class="key">天然の不飽和脂肪酸の C=C は<b>シス形</b>で、そこで鎖が約30°折れ曲がります。曲がった鎖は互いにすき間なく並べないので、接触面積が減って分子間力（ファンデルワールス力）が弱まり、融点が下がります。分子量はほとんど変わらないので、原因は C=C の水素結合などではなく「形」です。</div>
<p>融点はステアリン酸 約70 ℃ ＞ オレイン酸 約13 ℃ ＞ リノール酸 約−5 ℃ ＞ リノレン酸 約−11 ℃。飽和脂肪酸の多い牛脂などは常温で固体（脂肪）、不飽和脂肪酸の多い植物油は液体（脂肪油）です。</p>
<p>液体の油に Ni 触媒で H<sub>2</sub> を付加すると、C=C が減って鎖がまっすぐになり、融点が上がって固まります。これが<b>硬化油</b>で、マーガリンやセッケンの原料です。</p>
<h4>けん化価とヨウ素価</h4>
<sim1>
<ul><li><b>けん化価</b>：油脂 1 g のけん化に必要な KOH の mg 数 ＝ 3 × 56 × 1000/M。分子量 M が<b>小さい</b>（鎖が短い）ほど 1 g 中の油脂の物質量が多く、大きくなります。トリオレイン（M ＝ 884）なら約190。</li>
<li><b>ヨウ素価</b>：油脂 100 g に付加する I<sub>2</sub> の g 数。C=C 1つに I<sub>2</sub> 1分子（254）が付加するので、C=C が<b>多い</b>ほど大きい。トリオレインなら 100/884 × 3 × 254 ≒ 86。</li></ul>
<p>リノール酸だけの油脂は C=C が 2 × 3 ＝ 6 個なので、H<sub>2</sub> は最大 6 mol 付加します。</p>
<p>ヨウ素価 130 以上を<b>乾性油</b>（あまに油など）、100〜130 を半乾性油、100 以下を<b>不乾性油</b>（オリーブ油は約80）といいます。2つの C=C にはさまれた CH<sub>2</sub> の H は抜けやすく、空気中の O<sub>2</sub> でラジカルができて分子どうしが結びつき（酸化重合）、固まります。C=C が多いほど起こりやすいので、乾性油は塗料や油絵の具に使います。</p>
<h4>セッケン：水にも油にもなじむ分子</h4>
<sim2>
<p>けん化した液に飽和食塩水を加えると、セッケンが固まって浮きます（<b>塩析</b>）。セッケンは水中で親水コロイドのようにふるまい、多量の Na<sup>+</sup> と Cl<sup>−</sup> に水和水を奪われて析出します。</p>
<p>R–COO<sup>−</sup> のイオン部分は水和される<b>親水基</b>、長い R は<b>疎水基（親油基）</b>です。セッケンは疎水基を空気側に向けて水面に並び、表面張力を下げます（<b>界面活性剤</b>）。濃度が上がると疎水基を内側に集めた<b>ミセル</b>をつくり、油を内側に取り込んで水中に分散させます（<b>乳化作用</b>）。</p>
<div class="uni"><b>ミセルができる本当の理由</b>　炭化水素鎖のまわりの水分子は、水素結合を保とうとして秩序だった並びになり、エントロピーが小さくなります。鎖どうしを集めてしまえば、その水が自由になってエントロピーが増えます（疎水効果）。だからミセルは、ある濃度（臨界ミセル濃度）を超えると自然にできます。</div>
<ul><li><b>弱塩基性</b>：弱酸と強塩基の塩なので RCOO<sup>−</sup> + H<sub>2</sub>O ⇄ RCOOH + OH<sup>−</sup>。塩基に弱いタンパク質の羊毛や絹には不向き。</li>
<li><b>塩酸を加えると</b>：強酸が弱酸を追い出し、水に溶けにくい RCOOH が遊離して白濁。</li>
<li><b>硬水</b>：2RCOO<sup>−</sup> + Ca<sup>2+</sup> → (RCOO)<sub>2</sub>Ca↓。Mg<sup>2+</sup> も同様で、泡立たず洗浄力を失う。</li>
<li><b>合成洗剤</b>（硫酸アルキルナトリウム R–OSO<sub>3</sub>Na など）：強酸の塩なので中性で、Ca 塩も水に溶けるので硬水でも使える。</li>
<li><b>逆性セッケン</b>：第四級アンモニウム塩など、陽イオンが界面活性を示す。負に帯電した細菌の表面に集まるので殺菌・消毒に使う。陰イオンのセッケンと混ぜると互いに打ち消し合う。</li></ul>
<h4>試験での使い方</h4>
<ul><li>けん化価 ↔ 分子量（反比例）、ヨウ素価 ↔ C=C の数。式は 3×56×1000/M と 100/M × (C=C 数) × 254。</li>
<li>C<sub>17</sub>H<sub>x</sub>：35 − x を2で割ると C=C の数。</li>
<li>セッケンは弱塩基性・硬水に弱い、合成洗剤は中性・硬水に強い。</li></ul>`
});

/* ================= f10 芳香族カルボン酸 ================= */
const SAL = [
  { nm: 'サリチル酸', f: 'C₇H₆O₃', M: 138, g0: ['OH', 'ng'], g1: ['COOH', 'a2'], fe: 1, hc: 1, na: 2, note: 'フェノール性 OH ＋ COOH' },
  { nm: 'アセチルサリチル酸', f: 'C₉H₈O₄', M: 180, g0: ['OCOCH₃', 'a4'], g1: ['COOH', 'a2'], fe: 0, hc: 1, na: 3, note: 'エステル結合 ＋ COOH' },
  { nm: 'サリチル酸メチル', f: 'C₈H₈O₃', M: 152, g0: ['OH', 'ng'], g1: ['COOCH₃', 'a4'], fe: 1, hc: 0, na: 2, note: 'フェノール性 OH ＋ エステル結合' },
  { nm: '安息香酸', f: 'C₇H₆O₂', M: 122, g0: null, g1: ['COOH', 'a2'], fe: 0, hc: 1, na: 1, note: 'COOH のみ' }];
function tube(g, x, y, w, h, liq, col) {
  const c = g.c, r = w / 2;
  g.ctx.save(); g.ctx.beginPath(); g.ctx.moveTo(x - r, y + h * (1 - liq)); g.ctx.lineTo(x - r, y + h); g.ctx.arc(x, y + h, r, Math.PI, 0, true); g.ctx.lineTo(x + r, y + h * (1 - liq)); g.ctx.closePath(); g.ctx.fillStyle = col; g.ctx.fill(); g.ctx.restore();
  g.ctx.save(); g.ctx.strokeStyle = c.ink; g.ctx.lineWidth = 1.6; g.ctx.beginPath(); g.ctx.moveTo(x - r, y); g.ctx.lineTo(x - r, y + h); g.ctx.arc(x, y + h, r, Math.PI, 0, true); g.ctx.lineTo(x + r, y); g.ctx.stroke(); g.ctx.restore();
}
const mix = (a, b, f) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * f)).join(',')})`; };
const F10a = { h: 290, cap: 'サリチル酸とその誘導体の検出。FeCl₃ はフェノール性 OH、NaHCO₃ は COOH（炭酸より強い酸）を見分ける。NaOH は過剰に加えて加熱したときに反応する物質量。',
  params: [{ k: 's', l: '1サリチル酸 2アスピリン 3サリチル酸メチル 4安息香酸', min: 1, max: 4, step: 1, v: 1 }],
  draw(g) {
    const { W, c, p } = g, d = SAL[p.s - 1], cx = 60, cy = 82, r = 22;
    ring(g, cx, cy, r);
    if (d.g0) sub(g, cx, cy, r, 0, d.g0[0], c[d.g0[1]], 14);
    sub(g, cx, cy, r, 1, d.g1[0], c[d.g1[1]], 14);
    const tx = Math.max(150, W * 0.5);
    g.text(d.nm, tx, 54, { size: 13, b: 1 }); g.text(`${d.f}（分子量 ${d.M}）`, tx, 72, { size: 12 });
    wrap(g, d.note, tx, 90, W - tx - 6, { size: 11, col: c.mut });
    const tt = g.t % 7, f = ez((tt - 1) / 1.5), ty = 140, th = 70, tw0 = 26;
    const X = [W / 6, W / 2, W * 5 / 6];
    tube(g, X[0], ty, tw0, th, 0.6, mix('#e8c860', d.fe ? '#8e3cb0' : '#e8c860', f));
    tube(g, X[1], ty, tw0, th, 0.6, c.dark ? '#1f3b4d' : '#d5e9f5');
    if (d.hc) { for (let i = 0; i < 7; i++) { const ph = (g.t * 0.7 + i / 7) % 1; alpha(g, f, () => g.circle(X[1] - 7 + (i * 5) % 14, ty + th + 6 - ph * (th * 0.6 + 6), 2.4, null, c.ink, 1)); } }
    else { for (let i = 0; i < 3; i++) g.circle(X[1] - 6 + i * 6, ty + th + 4 - (i % 2) * 3, 3.4, '#c9a227'); }
    tube(g, X[2], ty, tw0, th, 0.6, c.dark ? '#26313a' : '#eef0f2');
    alpha(g, f, () => g.text(d.na + ' mol', X[2], ty + th - 10, { size: 13, al: 'center', b: 1, col: c.acc }));
    const L1 = ['FeCl₃ aq', 'NaHCO₃ aq', 'NaOH 過剰・加熱'], L2 = [d.fe ? '赤紫色' : '呈色しない', d.hc ? 'CO₂ 発生・溶ける' : '溶けない（沈む）', '1 mol あたり'];
    X.forEach((x, i) => { g.text(L1[i], x, ty - 8, { size: 11, al: 'center', b: 1 }); alpha(g, i === 2 ? 1 : f, () => g.text(L2[i], x, ty + th + 32, { size: 11, al: 'center', b: 1, col: i === 0 ? (d.fe ? '#9b4dca' : c.mut) : i === 1 ? (d.hc ? c.ok : c.ng) : c.mut })); });
    const why = p.s === 2 ? 'OH がアセチル化されていて FeCl₃ に反応しない。NaOH は中和1＋けん化1＋現れた OH の中和1 ＝ 3' : p.s === 3 ? 'COOH がエステルになり NaHCO₃ と反応しない。NaOH はけん化と OH の中和で 2（メタノールは中性）'
      : p.s === 1 ? 'COOH は NaHCO₃ と、フェノール性 OH は FeCl₃ と反応する' : 'フェノール性 OH がないので紫色にならない';
    wrap(g, why, 8, g.H - 22, W - 16, { size: 11, col: c.mut });
  } };
const OX = [
  { nm: 'トルエン', s: { 0: 'CH₃' }, pr: '安息香酸', u: 'トルエンの空気酸化は安息香酸の工業的製法' },
  { nm: 'エチルベンゼン', s: { 0: 'CH₂CH₃' }, pr: '安息香酸', u: '側鎖の長さに関係なく COOH 1個（余った C は CO₂ に）' },
  { nm: 'o-キシレン', s: { 0: 'CH₃', 1: 'CH₃' }, pr: 'フタル酸', u: '' },
  { nm: 'm-キシレン', s: { 0: 'CH₃', 2: 'CH₃' }, pr: 'イソフタル酸', u: 'COOH が離れていて酸無水物にならない' },
  { nm: 'p-キシレン', s: { 0: 'CH₃', 3: 'CH₃' }, pr: 'テレフタル酸', u: 'エチレングリコールと縮合重合して PET に' },
  { nm: 'p-エチルトルエン', s: { 0: 'CH₂CH₃', 3: 'CH₃' }, pr: 'テレフタル酸', u: '側鎖2本 → COOH 2個がパラ位に' }];
const F10b = { h: 250, cap: 'KMnO₄ による側鎖の酸化。ベンゼン環に直接つく C が COOH になる。o-位に COOH が並んだフタル酸だけは、加熱で分子内脱水して無水フタル酸になる。',
  params: [{ k: 's', l: '1トルエン 2エチルベンゼン 3o- 4m- 5p-キシレン 6p-エチルトルエン', min: 1, max: 6, step: 1, v: 3 }],
  draw(g) {
    const { W, c, p } = g, d = OX[p.s - 1], tt = g.t % 10, cx = W / 2 - 30, cy = 122, r = 26;
    const f1 = ez((tt - 2) / 1.5), ortho = p.s === 3, f2 = ortho ? ez((tt - 5.5) / 1.5) : 0;
    const stage = tt < 2 ? d.nm : tt < 5.5 || !ortho ? `KMnO₄ で酸化 → ${d.pr}` : '加熱（分子内脱水）→ 無水フタル酸';
    g.text(stage, 8, 18, { size: 13, b: 1, col: tt < 2 ? c.ink : f2 > 0 ? c.acc : c.a2 });
    ring(g, cx, cy, r);
    Object.keys(d.s).forEach(k => {
      const i = +k;
      if (ortho && f2 > 0) { alpha(g, 1 - f2, () => sub(g, cx, cy, r, i, 'COOH', c.a2, 14)); return; }
      alpha(g, 1 - f1, () => sub(g, cx, cy, r, i, d.s[k], c.ink, 14));
      alpha(g, f1, () => sub(g, cx, cy, r, i, 'COOH', c.a2, 14));
    });
    if (ortho && f2 > 0) alpha(g, f2, () => {
      const v0 = V(cx, cy, r, 0), v1 = V(cx, cy, r, 1), d0 = [0, -1], d1 = [0.866, -0.5];
      const C0 = [v0[0] + d0[0] * 20, v0[1] + d0[1] * 20], C1 = [v1[0] + d1[0] * 20, v1[1] + d1[1] * 20];
      const nx = d0[0] + d1[0], ny = d0[1] + d1[1], nl = Math.hypot(nx, ny), Ob = [(C0[0] + C1[0]) / 2 + nx / nl * 10, (C0[1] + C1[1]) / 2 + ny / nl * 10];
      const P = [(v0[0] + v1[0] + C0[0] + C1[0] + Ob[0]) / 5, (v0[1] + v1[1] + C0[1] + C1[1] + Ob[1]) / 5];
      g.line(v0[0], v0[1], C0[0], C0[1], c.ink, 1.7); g.line(v1[0], v1[1], C1[0], C1[1], c.ink, 1.7);
      g.line(C0[0], C0[1], Ob[0], Ob[1], c.ink, 1.7); g.line(C1[0], C1[1], Ob[0], Ob[1], c.ink, 1.7);
      [C0, C1].forEach(Cc => { const ex = Cc[0] - P[0], ey = Cc[1] - P[1], el = Math.hypot(ex, ey), ux = ex / el, uy = ey / el, E = [Cc[0] + ux * 15, Cc[1] + uy * 15];
        [-1.8, 1.8].forEach(o => g.line(Cc[0] - uy * o, Cc[1] + ux * o, E[0] - uy * o, E[1] + ux * o, c.ink, 1.5));
        g.rect(E[0] + ux * 5 - 6, E[1] + uy * 5 - 8, 12, 15, c.bg); g.text('O', E[0] + ux * 5, E[1] + uy * 5 + 5, { size: 13, al: 'center', b: 1, col: c.ng }); });
      g.rect(Ob[0] - 6, Ob[1] - 8, 12, 15, c.bg); g.text('O', Ob[0], Ob[1] + 5, { size: 13, al: 'center', b: 1, col: c.ng });
      const up = (tt - 5.5) * 8; g.text('+ H₂O', W - 12, 70 - up, { size: 12, al: 'right', b: 1, col: c.a2 });
    });
    const note = ortho ? (f2 > 0 ? '隣どうしの COOH から H₂O が外れ、五員環の酸無水物に。工業的にはナフタレンや o-キシレンを V₂O₅ で空気酸化' : 'COOH が隣どうし（オルト）') : d.u;
    if (tt > 3.5) wrap(g, note, 8, g.H - 36, W - 16, { size: 12, b: 1, col: c.mut });
  } };
PDEEP.add('yuki-f10', {
  t: '芳香族カルボン酸はどうつくり、なぜ酸無水物はオルトだけで、サリチル酸の誘導体はどう見分けるのか',
  sims: [F10b, F10a],
  b: `
<h4>顔ぶれ</h4>
<p>安息香酸 C<sub>6</sub>H<sub>5</sub>COOH、ベンゼンジカルボン酸 C<sub>6</sub>H<sub>4</sub>(COOH)<sub>2</sub> の3異性体（o-フタル酸、m-イソフタル酸、p-テレフタル酸）、そしてサリチル酸 o-C<sub>6</sub>H<sub>4</sub>(OH)COOH（C<sub>7</sub>H<sub>6</sub>O<sub>3</sub>）が主役です。C<sub>8</sub>H<sub>8</sub>O<sub>2</sub> で COOH をもつ芳香族は、フェニル酢酸 C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>COOH と o-, m-, p-メチル安息香酸の計4種です。</p>
<h4>側鎖の酸化でつくる</h4>
<sim0>
<div class="key">ベンゼン環のすぐ隣の C–H（ベンジル位）は、H が抜けたあとのラジカルが環と共鳴して安定なので、酸化されやすい場所です。ここから酸化が始まり、環に直接ついた C が COOH になります。<b>側鎖の長さに関係なく、1本の側鎖が1個の COOH</b>になります（エチル基の余った C は CO<sub>2</sub>）。</div>
<ul><li>トルエン・エチルベンゼン → 安息香酸（工業的にはトルエンの空気酸化）</li>
<li>o-キシレン → フタル酸、p-キシレン・p-エチルトルエン → テレフタル酸</li>
<li>無水フタル酸の工業的製法：ナフタレン（または o-キシレン）を V<sub>2</sub>O<sub>5</sub> 触媒で空気酸化。同じ条件でベンゼンを酸化すると、環が開いて無水マレイン酸になる</li></ul>
<p>中性〜塩基性の KMnO<sub>4</sub> 水溶液で酸化すると、生じた安息香酸はカリウム塩として溶けています。MnO<sub>2</sub> をろ過で除き、<b>塩酸</b>を加えると、強酸が弱酸を追い出して安息香酸が析出します。</p>
<div class="eq">C<sub>6</sub>H<sub>5</sub>COOK + HCl → C<sub>6</sub>H<sub>5</sub>COOH↓ + KCl</div>
<p>フタル酸を加熱すると、隣りあう2つの COOH から H<sub>2</sub>O が外れて、ひずみの小さい五員環の無水フタル酸ができます。テレフタル酸・イソフタル酸は COOH が離れすぎていて分子内では結べません。テレフタル酸はエチレングリコールと縮合重合して PET（ポリエチレンテレフタラート）になります。</p>
<h4>安息香酸の性質</h4>
<ul><li><b>酸の強さ</b>：pKa 4.2 で、炭酸（6.4）より強く塩酸より弱い。NaHCO<sub>3</sub> から CO<sub>2</sub> を追い出す。</li>
<li><b>再結晶</b>：水への溶解度が 20 ℃ で約 0.3 g/100 g、沸点近くで約 6 g/100 g と温度で大きく変わるので、熱水に溶かして冷やすと結晶が出る。</li>
<li><b>ニトロ化はメタ位</b>：COOH は電子を引くので、σ 錯体の + が COOH のついた C に来るオルト・パラ攻撃が不利になり、m-ニトロ安息香酸が主生成物。</li>
<li><b>保存料</b>：微生物の増殖を抑える。水に溶けやすいナトリウム塩にして食品に加える。</li></ul>
<div class="uni"><b>水素結合が見かけの分子量と融点を変える</b>　ベンゼンのような無極性溶媒中では、2分子の COOH が互いの C=O と O–H で2本の水素結合を結び、環状の二量体になります。粒子数が半分になるので、凝固点降下から求めた分子量は 122 × 2 ＝ 244 になります。<br>サリチル酸（融点 約159 ℃）は、オルト位の OH と COOH が<b>分子内</b>で水素結合して六員環をつくり、分子どうしをつなぐ水素結合が減ります。分子量が同じ p-ヒドロキシ安息香酸（約214 ℃）は OH と COOH が反対側を向き、分子間で網目状に水素結合するので融点が高くなります。</div>
<h4>サリチル酸とその誘導体</h4>
<div class="eq">C<sub>6</sub>H<sub>5</sub>ONa + CO<sub>2</sub> → C<sub>6</sub>H<sub>4</sub>(OH)COONa<br>（高温・高圧：コルベ・シュミット反応）<br>C<sub>6</sub>H<sub>4</sub>(OH)COONa + H<sub>2</sub>SO<sub>4</sub>（希）→ サリチル酸</div>
<p>順番が大事です。先に CO<sub>2</sub> を高温高圧で反応させてサリチル酸ナトリウムにし、最後に強酸で弱酸のサリチル酸を遊離させます。先に酸を加えるとフェノールに戻ってしまい、CO<sub>2</sub> と反応しません。</p>
<div class="eq">サリチル酸 + (CH<sub>3</sub>CO)<sub>2</sub>O<br>→ アセチルサリチル酸 + CH<sub>3</sub>COOH<br>サリチル酸 + CH<sub>3</sub>OH（濃硫酸・加熱）<br>→ サリチル酸メチル + H<sub>2</sub>O</div>
<p>無水酢酸はフェノール性 OH を<b>アセチル化</b>して、エステル結合と COOH をもつ<b>アセチルサリチル酸</b>（アスピリン、内服の解熱鎮痛剤）にします。サリチル酸そのものは胃を荒らすので、OH をふさいで刺激を弱めたのです。メタノールと濃硫酸は COOH をエステル化し、OH とエステル結合をもつ<b>サリチル酸メチル</b>（湿布などの消炎鎮痛の外用薬）になります。</p>
<p>反応は 1:1 なので、サリチル酸 1.38 g（0.0100 mol）からはアセチルサリチル酸 0.0100 × 180 ＝ 1.80 g が得られます。</p>
<sim1>
<ul><li><b>FeCl<sub>3</sub></b>：フェノール性 OH があれば赤紫色。アセチルサリチル酸だけは OH がアセチル化されていて呈色しない。</li>
<li><b>NaHCO<sub>3</sub></b>：COOH があれば CO<sub>2</sub> を出して溶ける。サリチル酸メチルは COOH がエステルになっていて、フェノール性 OH は炭酸より弱いので溶けない。</li>
<li><b>NaOH（過剰・加熱）</b>：サリチル酸メチルはけん化されたうえフェノール性 OH も中和され、C<sub>6</sub>H<sub>4</sub>(ONa)COONa になる。</li></ul>
<div class="uni"><b>FeCl<sub>3</sub> で色がつくしくみ</b>　フェノール性 OH の H<sup>+</sup> が外れた O<sup>−</sup> が Fe<sup>3+</sup> に配位すると、O の電子が Fe<sup>3+</sup> の空いた d 軌道へ移る遷移（電荷移動遷移）が可視光の緑〜黄緑を吸収し、補色の紫に見えます。サリチル酸ではとなりの COO<sup>−</sup> とあわせて2か所で Fe<sup>3+</sup> をはさむ（キレート）ので、特に安定に呈色します。O がアセチル化されると O<sup>−</sup> になれず、配位できません。</div>
<h4>試験での使い方</h4>
<ul><li>側鎖は1本 → COOH 1個。o-ジカルボン酸だけ加熱で酸無水物。</li>
<li>FeCl<sub>3</sub> ＝ フェノール性 OH、NaHCO<sub>3</sub> ＝ COOH。アスピリンは前者×、サリチル酸メチルは後者×。</li>
<li>塩から酸を取り出すときは強酸（塩酸・希硫酸）。</li></ul>`
});
})();
