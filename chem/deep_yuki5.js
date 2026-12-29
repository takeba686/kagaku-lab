/* 有機：分野別のくわしい解説　yuki-f17 合成繊維／yuki-f18 合成樹脂／yuki-f19 ゴムと機能性高分子 */
(() => {
if (!window.PDEEP) return;
const FONT = '"M PLUS Rounded 1c","Hiragino Sans",sans-serif';
const cl = (x, a, b) => x < a ? a : x > b ? b : x;
const ez = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
function tw(g, s, size, b) { const k = g.ctx; k.save(); k.font = `${b ? 800 : 500} ${size}px ${FONT}`; const w = k.measureText(s).width; k.restore(); return w; }
/* 背景つきの原子ラベル */
function lab(g, s, x, y, col, size) { size = size || 12; const w = tw(g, s, size, 1); g.rect(x - w / 2 - 1.5, y - size / 2 - 1, w + 3, size + 2, g.c.bg); g.text(s, x, y + 1, { al: 'center', bl: 'middle', size, b: 1, col: col || g.c.ink }); }
/* 決まった乱数（seed から） */
function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function dbl(g, a, b, col, w) { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, px = -dy / L * 2.4, py = dx / L * 2.4; g.line(a[0] + px, a[1] + py, b[0] + px, b[1] + py, col, w); g.line(a[0] - px, a[1] - py, b[0] - px, b[1] - py, col, w); }

/* ================= yuki-f17 合成繊維 ================= */
PDEEP.add('yuki-f17', {
  t: '合成繊維はなぜ強いのか ― 縮合重合・開環重合と、鎖をそろえる水素結合',
  sims: [{
    h: 250, cap: 'ナイロン66 の分子鎖（模式図）。アミド結合の N−H（青）がとなりの鎖の C=O（赤）と水素結合（点線）を結び、鎖がそろって並ぶ。温度を上げると熱運動で水素結合が切れ、約 265 ℃（融点）を超えると鎖がばらばらにずれて流れる。',
    params: [{ k: 'T', l: '温度', min: 20, max: 300, step: 5, v: 25, u: '℃' }],
    init(g) { const r = rng(7); g.state.th = Array.from({ length: 60 }, () => r()); g.state.ph = Array.from({ length: 60 }, () => r() * 6.3); },
    draw(g) {
      const { W, c, p, t } = g, st = g.state, rows = [62, 122, 182], sp = 54, d = 9;
      const melt = ez((p.T - 255) / 25), f = 1 / (1 + Math.exp((p.T - 215) / 18)) * (1 - melt);
      const amp = 1 + p.T / 60;
      const shift = j => melt * 40 * Math.sin(t * .7 + j * 2.1);
      const yOf = (j, x) => rows[j] + amp * Math.sin(t * 5 + x * .09 + j * 1.7) * .8;
      const sites = j => { const a = []; for (let i = -1; i < 8; i++) a.push(14 + i * sp + j * d + shift(j)); return a; };
      /* 水素結合（下の鎖の O ← 上の鎖の H） */
      let on = 0, tot = 0;
      for (let j = 0; j < 2; j++) {
        const up = sites(j), dn = sites(j + 1);
        up.forEach((xc, i) => {
          const xn = xc + d, xo = dn[i];
          if (xn < 6 || xn > W - 6) return; tot++;
          const k = (j * 9 + i + 9) % 60, flick = .5 + .5 * Math.sin(t * 1.3 + st.ph[k]);
          const ok = Math.abs(xo - xn) < 7 && st.th[k] * .8 + flick * .2 < f;
          if (ok) { on++; g.line(xn, yOf(j, xn) + 14, xo, yOf(j + 1, xo) - 14, c.a3, 1.6, [3, 3]); }
        });
      }
      rows.forEach((y0, j) => {
        const pts = []; for (let x = -10; x < W + 12; x += d) { const s = Math.round((x - 14 - j * d - shift(j)) / d); pts.push([x, yOf(j, x) + (s % 2 ? 3 : -3)]); }
        g.poly(pts, c.mut, 1.6);
        sites(j).forEach(xc => {
          if (xc < -4 || xc > W + 4) return; const yc = yOf(j, xc), yn = yOf(j, xc + d);
          g.line(xc, yc, xc + d, yn, c.ink, 2.2);
          g.line(xc, yc, xc, yc - 12, c.ng, 1.4); g.line(xc + 2.5, yc, xc + 2.5, yc - 12, c.ng, 1.4);
          lab(g, 'O', xc + 1, yc - 15, c.ng, 11);
          g.line(xc + d, yn, xc + d, yn + 10, c.a2, 1.4); lab(g, 'H', xc + d, yn + 14, c.a2, 11);
          g.circle(xc + d, yn, 3, c.a2);
        });
      });
      g.text(`水素結合 ${on}/${tot} 本`, 8, 18, { size: 12, b: 1, col: c.a3 });
      g.text(melt > .5 ? '融解：鎖がずれて流れる' : p.T > 180 ? '水素結合が切れはじめる' : '鎖がそろって並ぶ（強い繊維）', W - 8, 18, { size: 12, b: 1, al: 'right', col: melt > .5 ? c.ng : c.ink });
      g.text('−(CH₂)₆−NH−CO−(CH₂)₄−CO−NH− がくり返す', W / 2, 236, { size: 11, al: 'center', col: c.mut });
    }
  }, {
    h: 250, cap: 'ビニロンができるまで（自動で進む）。① 酢酸ビニルを付加重合 → ② NaOH でけん化して OH に → ③ ホルムアルデヒドでとなりの OH 2個を CH₂ でつなぐ（アセタール化）。残った OH が水と水素結合するので吸湿性が残る。Ac = COCH₃。',
    params: [{ k: 'a', l: 'アセタール化', min: 0, max: 100, step: 25, v: 50, u: '%' }],
    draw(g) {
      const { W, c, p, t } = g, T = t % 12, stg = T < 4 ? 0 : T < 8 ? 1 : 2;
      const n = 8, sp = (W - 20) / (2 * n), y0 = 160, X = i => 10 + sp * (i + .5);
      const Y = i => y0 + (i % 2 ? -8 : 8);
      const pairs = [[0, 1], [4, 5], [6, 7], [2, 3]].slice(0, Math.round(p.a / 25));
      const inPair = u => pairs.find(q => q.includes(u));
      const pts = []; for (let i = 0; i < 2 * n; i++) pts.push([X(i), Y(i)]);
      g.poly([[2, y0], ...pts, [W - 2, y0]], c.ink, 2);
      let oh = 0;
      for (let u = 0; u < n; u++) {
        const i = 2 * u + 1, x = X(i), y = Y(i);
        const pr = stg === 2 ? inPair(u) : null;
        if (stg === 0) { g.line(x, y, x, y - 18, c.ink, 1.5); lab(g, 'O', x, y - 22, c.ng); g.line(x, y - 28, x, y - 42, c.ink, 1.5); lab(g, 'Ac', x, y - 48, c.a4, 12); }
        else if (!pr) { oh++; g.line(x, y, x, y - 18, c.ink, 1.5); lab(g, 'OH', x, y - 23, c.ng); }
        else {
          const other = pr[0] === u ? pr[1] : pr[0], xo = X(2 * other + 1), xm = (x + xo) / 2;
          g.line(x, y, x, y - 18, c.ink, 1.5); lab(g, 'O', x, y - 22, c.ng);
          g.line(x + (xo > x ? 5 : -5), y - 25, xm + (xo > x ? -5 : 5), y - 40, c.ink, 1.5);
          if (u === pr[0]) { lab(g, 'CH₂', xm, y - 46, c.acc); }
        }
      }
      const tags = ['① ポリ酢酸ビニル（水に溶けない）', '② ポリビニルアルコール（OH が多く水に溶ける）', '③ ビニロン'];
      g.text(tags[stg], 10, 22, { size: 13, b: 1, col: c.fc });
      const eq = ['−[CH₂−CH(OCOCH₃)]ₙ−', '−[CH₂−CH(OCOCH₃)]ₙ−  ＋ NaOH →  −[CH₂−CH(OH)]ₙ−', '2 −OH ＋ HCHO → −O−CH₂−O− ＋ H₂O'];
      g.text(eq[stg], 10, 42, { size: 11, col: c.mut });
      if (stg === 2) {
        g.text(`残った OH：${oh}/${n}`, 10, 64, { size: 12, b: 1, col: oh ? c.ng : c.mut });
        const msg = p.a === 0 ? 'OH が多すぎて水に溶けてしまう' : p.a === 100 ? '吸湿性がなくなる（実際は全部は反応しない）' : '水に溶けず、OH で湿気を吸う（綿に似る）';
        g.text(msg, 10, 82, { size: 12, col: c.ink });
      }
      g.rect(10, 222, (W - 20) * (T / 12), 4, c.fc);
      if (stg === 2) g.text('六員環：主鎖の C−C−C と O−CH₂−O', W - 10, 244, { size: 11, al: 'right', col: c.mut });
    }
  }],
  b: `
<h4>3つの重合を見分ける</h4>
<p>繊維になる高分子は、つくり方で3種類に分けられます。</p>
<ul><li><b>縮合重合</b>：2つの官能基が結合するたびに H<sub>2</sub>O などの小さな分子がとれる。ナイロン66、PET、アラミド。</li>
<li><b>開環重合</b>：環状の単量体が環を開いてつながる。何もとれない。ナイロン6。</li>
<li><b>付加重合</b>：C=C が開いてつながる。アクリル繊維、ビニロンの原料のポリ酢酸ビニル。</li></ul>
<div class="eq">n H<sub>2</sub>N(CH<sub>2</sub>)<sub>6</sub>NH<sub>2</sub> ＋ n HOOC(CH<sub>2</sub>)<sub>4</sub>COOH<br>→ −[NH(CH<sub>2</sub>)<sub>6</sub>NH−CO(CH<sub>2</sub>)<sub>4</sub>CO]<sub>n</sub>− ＋ 2n H<sub>2</sub>O</div>
<p>ナイロン66 の「66」は、ヘキサメチレンジアミンとアジピン酸の炭素数がどちらも 6 であることを表します。1つの繰り返し単位では、ジアミンの両端の NH<sub>2</sub> とジカルボン酸の両端の COOH が結合するので、<b>アミド結合は2個</b>、とれる水も2分子です。</p>
<div class="key">繰り返し単位の式量＝単量体の式量の和 − とれた分子の式量。<br>ナイロン66：116 ＋ 146 − 2×18 ＝ 226（平均分子量 22600 なら重合度 100）<br>PET：62 ＋ 166 − 2×18 ＝ 192<br>ナイロン6：ε-カプロラクタム C<sub>6</sub>H<sub>11</sub>NO の環が開くだけなので、単量体と同じ 113</div>
<p>PET はエチレングリコール（2価アルコール）とテレフタル酸（2価カルボン酸）がエステル結合でつながったポリエステルです。<b>エタノール</b>は1価なので鎖をのばせず、グリセリンは3価なので網目になってしまいます。PET は熱可塑性で成形しやすく、飲料用ボトルや、乾きやすくしわになりにくい衣料用繊維に使います。NaOH 水溶液で加熱するとエステル結合がけん化され、エチレングリコールとテレフタル酸ナトリウムにもどります（ケミカルリサイクルの考え方）。</p>
<h4>界面重合：酸塩化物を使う理由</h4>
<p>実験では、アジピン酸の代わりに<b>アジピン酸ジクロリド</b> ClOC(CH<sub>2</sub>)<sub>4</sub>COCl を<b>ヘキサン</b>に溶かし、ヘキサメチレンジアミンと NaOH の水溶液の上に静かに重ねます。2つの液は混ざらないので、境界面だけで重合が起こり、膜をピンセットで引き上げると糸になります。</p>
<p>酸塩化物は Cl が電子を強く引き、しかも Cl<sup>−</sup> として抜けやすいので、カルボン酸と違い常温ですぐアミンと反応します。このとき出る HCl を NaOH で中和しないと、アミンが −NH<sub>3</sub><sup>+</sup> になって反応できなくなります。</p>
<h4>強い繊維の秘密は水素結合</h4>
<sim0>
<div class="key">アミド結合 −CO−NH− の N−H と、となりの鎖の C=O が<b>水素結合</b>を結び、分子鎖が平行にそろって並びます。鎖1本1本は細くても、たくさんの水素結合で束ねられるので、強くしなやかな繊維になります。</div>
<p>このアミド結合は、絹や羊毛のタンパク質のペプチド結合と同じ結合です。ナイロン66 は 1935 年ごろ、デュポン社の<b>カロザース</b>が絹に代わる繊維として開発しました（ベークランドはフェノール樹脂、グッドイヤーはゴムの加硫、チーグラーはポリエチレンの触媒）。</p>
<p><b>アラミド繊維</b>（ケブラー）は p-フェニレンジアミンとテレフタル酸ジクロリドの縮合重合でできる芳香族ポリアミドです。ベンゼン環がパラ位でつながるので鎖が曲がらず、まっすぐな棒が水素結合で密に束ねられます。そのため強度と耐熱性がきわめて高く、防弾チョッキや消防服に使います。</p>
<div class="uni"><b>アミドの共鳴：</b> N の非共有電子対が C=O に流れこむ共鳴（C−N が二重結合性をもつ）で、アミド基は平面に固定され、N−H は強く δ+、O は強く δ− になります。だから水素結合が強く、向きもそろいます。アラミドの剛直な鎖は濃硫酸中で液晶をつくり、そのまま紡糸すると鎖が繊維方向にほぼ完全にそろいます。</div>
<h4>ビニロン：遠回りの理由と吸湿性</h4>
<sim1>
<p>ポリビニルアルコールの単量体にあたる<b>ビニルアルコール</b> CH<sub>2</sub>=CH−OH は不安定で、すぐにアセトアルデヒド CH<sub>3</sub>CHO に変わります（ケト・エノール互変異性）。そこで「酢酸ビニルの付加重合 → けん化 → アセタール化」と遠回りします。</p>
<p>ポリビニルアルコールは OH が多すぎて水に溶けるので、ホルムアルデヒドで OH の一部（30〜40% 程度）を2つずつ −O−CH<sub>2</sub>−O− でつなぎ、水に溶けなくします。残った OH が水と水素結合するので、綿に似た<b>吸湿性</b>をもちます。全部アセタール化すると吸湿性はなくなります。1939 年に<b>桜田一郎</b>らが開発した、日本で最初の合成繊維です。</p>
<p>計算：ポリビニルアルコール 88 g は繰り返し単位 −CH<sub>2</sub>CH(OH)−（44）が 2 mol。その 50%（1 mol）の OH が HCHO 0.5 mol と反応します。OH 2個 ＋ HCHO（30）から H<sub>2</sub>O（18）がとれるので、1分子あたり 12 増え、12 × 0.5 ＝ <b>6 g</b> 増加します。</p>
<h4>アクリル繊維と炭素繊維</h4>
<p>アクリル繊維はアクリロニトリル CH<sub>2</sub>=CHCN の付加重合でつくり、羊毛に似た風合いをもちます。ポリアクリロニトリルを高温で焼くと、C 以外の元素（N、H）が抜けて黒鉛に似た構造になり、軽くて強い<b>炭素繊維</b>になります（航空機、釣りざお）。</p>
<h4>試験での使い方</h4>
<ul><li>水がとれる → 縮合重合。環が開くだけ → 開環重合（ナイロン6）</li>
<li>式量は「和 − 水の数×18」。アミド結合・エステル結合は単位あたり2個</li>
<li>「強い」「しなやか」の理由はアミド結合間の水素結合。ビニロンの吸湿性は残った OH</li></ul>`
});

/* ================= yuki-f18 合成樹脂 ================= */
PDEEP.add('yuki-f18', {
  t: '合成樹脂の性質は鎖の形で決まる ― 熱可塑性・熱硬化性とイオン交換樹脂',
  sims: [{
    h: 250, cap: '1：熱可塑性樹脂（鎖状）。加熱すると鎖の熱運動が大きくなり、鎖どうしがすべってずれる → 軟らかくなり成形できる。冷やすと再び固まる。2：熱硬化性樹脂（立体網目）。鎖が共有結合で橋かけされているので、加熱してもずれず軟化しない。さらに強く熱すると結合が切れて分解する。',
    params: [{ k: 'm', l: '樹脂の型', min: 1, max: 2, step: 1, v: 1 }, { k: 'T', l: '温度', min: 20, max: 350, step: 10, v: 20, u: '℃' }],
    init(g) { const r = rng(3); g.state.r = Array.from({ length: 120 }, () => r() * 6.3); },
    draw(g) {
      const { W, c, p, t } = g, st = g.state, rows = 5, nb = 13, x0 = 22, sp = (W - 44) / (nb - 1), y0 = 56, dy = 32;
      const net = p.m === 2, soft = net ? 0 : ez((p.T - 90) / 60), dec = net ? ez((p.T - 280) / 50) : 0;
      const amp = net ? 1.5 + p.T / 140 : 1.5 + p.T / 45;
      const off = j => soft * 34 * Math.sin(t * .6 + j * 1.9);
      const P = (j, i) => [x0 + i * sp + off(j) + amp * .6 * Math.sin(t * 4 + st.r[j * nb + i]), y0 + j * dy + (i % 2 ? 4 : -4) + amp * Math.sin(t * 5 + st.r[(j * nb + i + 40) % 120])];
      g.rect(8, 36, W - 16, rows * dy + 6, null, c.line);
      g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(9, 37, W - 18, rows * dy + 4); g.ctx.clip();
      if (net) for (let j = 0; j < rows - 1; j++) for (let i = (j % 2) + 1; i < nb; i += 3) {
        const a = P(j, i), b = P(j + 1, i), k = (j * 7 + i) % 10 / 10, broken = dec > k;
        g.line(a[0], a[1], b[0], b[1], broken ? c.ng : c.acc, 2.2, broken ? [2, 4] : null);
      }
      for (let j = 0; j < rows; j++) {
        const pts = []; for (let i = 0; i < nb; i++) pts.push(P(j, i));
        g.poly(pts, dec > .6 ? c.mut : c.fc, 2.2); pts.forEach(q => g.circle(q[0], q[1], 2.6, dec > .6 ? c.mut : c.fc));
      }
      g.ctx.restore();
      g.text(net ? '熱硬化性（立体網目）' : '熱可塑性（鎖状）', 10, 22, { size: 13, b: 1, col: c.fc });
      const msg = net ? (dec > .1 ? '軟化せず分解（焦げる）' : '加熱しても形が変わらない') : (soft > .5 ? '鎖がすべる → 軟らかい・成形できる' : soft > .05 ? '軟化しはじめる（軟化点）' : '硬い');
      g.text(msg, W - 10, 22, { size: 12, b: 1, al: 'right', col: dec > .1 ? c.ng : c.ink });
      if (net) g.text('橋かけ（共有結合）', W - 10, 236, { size: 11, al: 'right', col: c.acc });
      else g.text('鎖どうしは分子間力だけ', W - 10, 236, { size: 11, al: 'right', col: c.mut });
    }
  }, {
    h: 280, cap: 'イオン交換樹脂のカラム。上の陽イオン交換樹脂（R−SO₃H）は Na⁺・Ca²⁺ を取りこんで H⁺ を出す（Ca²⁺ 1個で H⁺ 2個）。下に陰イオン交換樹脂（R−N⁺(CH₃)₃OH⁻）を置くと Cl⁻ を取りこんで OH⁻ を出し、H⁺ と中和して純水が出る。',
    params: [{ k: 'm', l: 'カラム', min: 1, max: 2, step: 1, v: 1 }, { k: 's', l: '流す塩 1:NaCl 2:CaCl₂', min: 1, max: 2, step: 1, v: 1 }],
    init(g) { const st = g.state; st.ps = []; st.k = 0; st.sp = 0; st.out = { H: 0, Cl: 0, W: 0, OH: 0 }; st.cat = new Array(24).fill('H'); st.an = new Array(24).fill('OH'); st.full = 0; st.r = rng(11); },
    draw(g) {
      const { W, c, p } = g, st = g.state, dt = g.dt, two = p.m === 2;
      const cx = 92, hw = 34, top = 40, mid = two ? 140 : 236, bot = 236;
      const site = (k, i) => { const r = Math.floor(i / 4), q = i % 4, y0 = k ? 146 : 48; return [cx - hw + 9 + q * 17, y0 + r * 15]; };
      st.sp -= dt;
      if (st.sp <= 0 && !st.full) { st.sp = .9; const x = cx - 18 + st.r() * 12; if (p.s === 1) { st.ps.push({ t: 'Na', x, y: top - 18 }); st.ps.push({ t: 'Cl', x: x + 26, y: top - 30 }); } else { st.ps.push({ t: 'Ca', x, y: top - 18 }); st.ps.push({ t: 'Cl', x: x + 26, y: top - 30 }); st.ps.push({ t: 'Cl', x: x + 14, y: top - 6 }); } }
      const nCat = 24, nAn = two ? 24 : 0;
      st.ps.forEach(q => {
        q.y += 34 * dt; q.x += (st.r() - .5) * 1.0; q.x = cl(q.x, cx - hw + 6, cx + hw - 6);
        if ((q.t === 'Na' || q.t === 'Ca') && q.y > 44 && q.y < mid) {
          const need = q.t === 'Ca' ? 2 : 1, idx = []; for (let i = 0; i < nCat && idx.length < need; i++) if (st.cat[i] === 'H') idx.push(i);
          if (idx.length === need) { idx.forEach((i, n) => { st.cat[i] = n ? 'Ca2' : q.t; const s = site(0, i); st.ps.push({ t: 'H', x: s[0], y: s[1] + 6 }); }); q.dead = 1; }
          else if (idx.length < need && q.y > 44) { /* 樹脂が使い切られた：素通り */ }
        }
        if (two && q.t === 'Cl' && q.y > 146 && q.y < bot) {
          const i = st.an.indexOf('OH'); if (i >= 0) { st.an[i] = 'Cl'; const s = site(1, i); st.ps.push({ t: 'OH', x: s[0], y: s[1] + 6 }); q.dead = 1; }
        }
        if (q.y > bot + 6) { q.dead = 1; st.out[q.t] = (st.out[q.t] || 0) + 1; }
      });
      if (two) while (st.out.H > 0 && st.out.OH > 0) { st.out.H--; st.out.OH--; st.out.W++; }
      st.ps = st.ps.filter(q => !q.dead);
      if (!st.cat.includes('H') || (two && !st.an.includes('OH'))) { st.full += dt; if (st.full > 4) g.state = {}, this.init(g); }
      /* カラム */
      g.rect(cx - hw, top, 2 * hw, bot - top, c.dark ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.03)', c.line);
      g.rect(cx - hw, top, 2 * hw, mid - top, null, c.ng);
      if (two) g.rect(cx - hw, 140, 2 * hw, bot - 140, null, c.a2);
      g.line(cx - 6, bot, cx - 6, bot + 14, c.line, 1.5); g.line(cx + 6, bot, cx + 6, bot + 14, c.line, 1.5);
      const col = { H: c.ng, Na: c.acc, Ca: c.a4, Ca2: c.a4, Cl: c.a3, OH: c.a2 };
      for (let i = 0; i < nCat; i++) { const s = site(0, i); if (s[1] > mid - 4) continue; const v = st.cat[i]; g.circle(s[0], s[1], 5.5, v === 'H' ? null : (v === 'Na' ? c.acc : c.a4), c.mut, 1); if (v === 'H') g.text('H', s[0], s[1] + 4, { size: 11, al: 'center', col: c.ng, b: 1 }); }
      for (let i = 0; i < nAn; i++) { const s = site(1, i); const v = st.an[i]; g.circle(s[0], s[1], 5.5, v === 'OH' ? null : c.a3, c.a2, 1); }
      st.ps.forEach(q => { const s = { H: 'H⁺', Na: 'Na⁺', Ca: 'Ca²⁺', Cl: 'Cl⁻', OH: 'OH⁻' }[q.t]; g.text(s, q.x, q.y, { size: 11, al: 'center', b: 1, col: col[q.t] }); });
      g.text('陽イオン', cx + hw + 4, 52, { size: 11, col: c.ng }); g.text('交換樹脂', cx + hw + 4, 66, { size: 11, col: c.ng });
      if (two) { g.text('陰イオン', cx + hw + 4, 152, { size: 11, col: c.a2 }); g.text('交換樹脂', cx + hw + 4, 166, { size: 11, col: c.a2 }); }
      /* 流出液 */
      const ox = 196; g.text('流出液', ox, 60, { size: 13, b: 1 });
      const o = st.out; let y = 82;
      [['H⁺', o.H, c.ng], ['Cl⁻', o.Cl, c.a3], ['OH⁻', o.OH, c.a2], ['H₂O（中和）', o.W, c.mut], ['Na⁺', o.Na || 0, c.acc], ['Ca²⁺', o.Ca || 0, c.a3]].forEach(([s, v, k]) => { if (!v && !['H⁺', 'Cl⁻'].includes(s)) return; g.text(`${s}：${v}`, ox, y, { size: 12, col: k, b: 1 }); y += 18; });
      const sat = !st.cat.includes('H');
      g.text(sat ? '樹脂を使い切った' : two ? '中性（純水）' : '塩酸（HCl）が出る', ox, 196, { size: 12, b: 1, col: sat ? c.ng : c.ink }); g.text(sat ? '→ 希塩酸で再生' : p.s === 2 ? 'Ca²⁺ 1個 → H⁺ 2個' : '', ox, 214, { size: 12, b: 1, col: sat ? c.ng : c.a4 }); g.text('○交換前 ●交換後', ox, 240, { size: 11, col: c.mut });
      g.text(p.s === 1 ? 'R−SO₃H ＋ Na⁺ → R−SO₃Na ＋ H⁺' : '2R−SO₃H ＋ Ca²⁺ → (R−SO₃)₂Ca ＋ 2H⁺', 8, 272, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>付加重合でできる樹脂</h4>
<p>C=C をもつ単量体 CH<sub>2</sub>=CHX の付加重合で、X のちがう多くの樹脂ができます。ナイロン66、PET（縮合重合）や尿素樹脂（付加縮合）は付加重合ではありません。</p>
<ul><li>ポリエチレン（X＝H）、ポリプロピレン（X＝CH<sub>3</sub>）</li>
<li>ポリ塩化ビニル（CH<sub>2</sub>=CHCl）：水道管、電線の被覆。燃やすと HCl が出る</li>
<li>ポリスチレン（CH<sub>2</sub>=CHC<sub>6</sub>H<sub>5</sub>）：発泡させると発泡スチロール（断熱材・緩衝材）</li>
<li>ポリ酢酸ビニル（CH<sub>2</sub>=CHOCOCH<sub>3</sub>）：軟化点が低く粘着性があるので木工用接着剤やチューインガムのベース。けん化するとポリビニルアルコール</li>
<li>ポリメタクリル酸メチル（CH<sub>2</sub>=C(CH<sub>3</sub>)COOCH<sub>3</sub>）：アクリル樹脂、有機ガラス。水槽や風防</li></ul>
<p>2種類以上の単量体を混ぜて重合させるのが<b>共重合</b>です（例：SBR、陽イオン交換樹脂の骨格）。酢酸ビニルだけの重合は共重合ではありません。</p>
<div class="uni"><b>透明と不透明の差：</b> ポリメタクリル酸メチルは主鎖の同じ炭素に CH<sub>3</sub> と COOCH<sub>3</sub> の2つがつき、その向きが不規則なので、鎖がそろって並べず<b>非晶性</b>になります。結晶と非晶の境界がないので光が散乱されず、ガラスのように透明です。逆に結晶部分の多い高密度ポリエチレンは、境界で光が散乱されて白く濁ります。</div>
<h4>融点が決まらない・平均分子量</h4>
<p>合成高分子は、重合度のちがう分子の混合物です。そこで<b>平均分子量</b>で表します。ポリエチレン（繰り返し単位 −CH<sub>2</sub>−CH<sub>2</sub>− ＝ 28）の平均分子量が 28000 なら、重合度は 28000 ÷ 28 ＝ 1000 です。さらに分子が規則正しく並んだ結晶部分と、乱れた非晶部分が混ざっているので、決まった融点を示さず、ある温度範囲で軟らかくなります（軟化点）。</p>
<h4>高密度と低密度のポリエチレン</h4>
<p>低密度ポリエチレンは高圧下のラジカル重合でつくります。成長中のラジカルが自分の鎖の H を引き抜くので枝分かれが多く、鎖が密に並べないため軟らかく透明に近くなります。高密度ポリエチレンは<b>チーグラー触媒</b>を使い低圧で重合します。単量体が触媒の金属上で規則正しく入るので枝分かれが少なく、結晶部分が多く硬くなります。</p>
<h4>熱可塑性と熱硬化性</h4>
<sim0>
<div class="key">熱可塑性樹脂は<b>鎖状構造</b>で、鎖どうしは分子間力でしか結ばれていません。加熱すると鎖がすべって軟らかくなり、冷やすと固まります。熱硬化性樹脂は鎖が<b>共有結合で三次元的に橋かけ</b>された立体網目構造で、加熱しても鎖が動けません。強く加熱すると、軟化する前に共有結合が切れて分解します。</div>
<p>フェノール樹脂、尿素樹脂、メラミン樹脂が熱硬化性樹脂です。ポリエチレン、ポリスチレン、PET は熱可塑性です。</p>
<h4>付加縮合：フェノール樹脂・尿素樹脂・メラミン樹脂</h4>
<p>ホルムアルデヒドがフェノールのオルト位・パラ位に<b>付加</b>して −CH<sub>2</sub>OH ができ、これが別のベンゼン環と H<sub>2</sub>O をとって<b>縮合</b>し、−CH<sub>2</sub>− でつながります。付加と縮合がくり返されるので<b>付加縮合</b>といいます。フェノール1分子は3か所（o, o, p）で結合できるので、網目になります。</p>
<ul><li><b>酸触媒 → ノボラック</b>：−CH<sub>2</sub>OH をほとんどもたず、橋かけが足りない。<b>硬化剤</b>（ヘキサメチレンテトラミン）を加えて加熱すると硬化する。</li>
<li><b>塩基触媒 → レゾール</b>：−CH<sub>2</sub>OH を多くもつので、加熱だけで縮合が進み硬化する。</li></ul>
<div class="uni"><b>触媒で中間体が変わる理由：</b> 酸性では −CH<sub>2</sub>OH が H<sup>+</sup> を受けて H<sub>2</sub>O が抜け、ベンジル型の陽イオンになりやすいので、できるとすぐに別の環と縮合してしまい、−CH<sub>2</sub>OH が残りません。塩基性ではフェノキシドイオンの環が電子豊富でホルムアルデヒドが次々に付加し、縮合は遅いので −CH<sub>2</sub>OH が多く残ります。</div>
<p>フェノール樹脂は 1907 年ごろ<b>ベークランド</b>が工業化した最初の合成樹脂（商品名ベークライト）で、耐熱性と電気絶縁性から電気部品に使われました。尿素とホルムアルデヒドからは<b>尿素樹脂</b>（電気器具の部品）、メラミンとホルムアルデヒドからは<b>メラミン樹脂</b>（食器）ができます。どちらも NH<sub>2</sub> にホルムアルデヒドが付加して縮合をくり返す熱硬化性樹脂です。</p>
<h4>イオン交換樹脂</h4>
<sim1>
<p>スチレンと少量の <b>p-ジビニルベンゼン</b>を共重合させると、ジビニルベンゼンの2つの C=C が橋かけになって網目ができます（水に溶けない骨格）。そのベンゼン環をスルホン化して −SO<sub>3</sub>H をつけたものが<b>陽イオン交換樹脂</b>、−CH<sub>2</sub>N<sup>+</sup>(CH<sub>3</sub>)<sub>3</sub>OH<sup>−</sup>（トリメチルアンモニウム基）をつけたものが<b>陰イオン交換樹脂</b>です。</p>
<div class="eq">R−SO<sub>3</sub>H ＋ Na<sup>+</sup> ⇄ R−SO<sub>3</sub>Na ＋ H<sup>+</sup><br>R−N<sup>+</sup>(CH<sub>3</sub>)<sub>3</sub>OH<sup>−</sup> ＋ Cl<sup>−</sup> ⇄ R−N<sup>+</sup>(CH<sub>3</sub>)<sub>3</sub>Cl<sup>−</sup> ＋ OH<sup>−</sup></div>
<div class="key">NaCl 水溶液を陽イオン交換樹脂だけに通すと、Na<sup>+</sup> が H<sup>+</sup> に置きかわり<b>塩酸</b>が出ます。続けて陰イオン交換樹脂に通すと Cl<sup>−</sup> も OH<sup>−</sup> に置きかわり、H<sup>+</sup> ＋ OH<sup>−</sup> → H<sub>2</sub>O で<b>純水</b>（脱イオン水）になります。</div>
<p>電荷の合計は保たれるので、Ca<sup>2+</sup> 1個は H<sup>+</sup> 2個と交換されます。0.10 mol/L CaCl<sub>2</sub> 10 mL（Ca<sup>2+</sup> 1.0×10<sup>−3</sup> mol）からは H<sup>+</sup> 2.0×10<sup>−3</sup> mol が出るので、0.10 mol/L NaOH は 20 mL 必要です。</p>
<p>交換反応は可逆なので、使い切った陽イオン交換樹脂に<b>希塩酸</b>（多量の H<sup>+</sup>）を流すと、平衡が左にずれて Na<sup>+</sup> などが追い出され、再生できます。陰イオン交換樹脂は NaOH 水溶液で再生します。</p>
<h4>試験での使い方</h4>
<ul><li>熱硬化性＝立体網目（フェノール・尿素・メラミン樹脂）。理由は「共有結合の橋かけで鎖が動けない」</li>
<li>ノボラック＝酸・硬化剤が必要、レゾール＝塩基・加熱だけ</li>
<li>イオン交換は電荷で数える：Ca<sup>2+</sup> 1 mol → H<sup>+</sup> 2 mol</li></ul>`
});

/* ================= yuki-f19 ゴムと機能性高分子 ================= */
PDEEP.add('yuki-f19', {
  t: 'ゴムはなぜ縮むのか ― シス形・加硫・エントロピー弾性と機能性高分子',
  sims: [{
    h: 270, cap: 'ゴムを引っぱって離す（自動）。丸まった鎖は伸ばされると形の数（エントロピー）が減るので、元の丸まった状態に戻ろうとする。加硫なし：鎖どうしが S で結ばれていないので、伸ばしている間に鎖がずれて流れ、離しても伸びたまま。加硫あり：橋かけ点（●）が鎖を固定し、元に戻る。',
    params: [{ k: 'v', l: '加硫（0/1）', min: 0, max: 1, step: 1, v: 1 }],
    init(g) { const r = rng(5); g.state.rn = Array.from({ length: 400 }, () => r() * 2 - 1); g.state.L0 = 1; g.state.lam = 1; g.state.cyc = -1; },
    draw(g) {
      const { W, c, p, t } = g, st = g.state, T = t % 9, cyc = Math.floor(t / 9);
      if (cyc !== st.cyc) { st.cyc = cyc; st.L0 = 1; st.lam = 1; }
      const vul = p.v === 1, pull = 2.3;
      let target, ph;
      if (T < 2) { target = 1 + (pull - 1) * ez(T / 2); ph = '引っぱる'; }
      else if (T < 4.5) { target = pull; ph = '伸ばしたまま保つ'; if (!vul) st.L0 += (pull - st.L0) * g.dt * .55; }
      else if (T < 6) { target = pull + (st.L0 - pull) * ez((T - 4.5) / 1.5); ph = '手を離す'; }
      else { target = st.L0; ph = vul ? '元の長さに戻った' : '伸びたまま（鎖が流れた）'; }
      st.lam = target;
      const lam = st.lam, sy = 1 / Math.sqrt(lam), nx = 4, ny = 3, ax = 20, ay = 120, bx = 46 * .62, by = 34;
      const node = (i, j) => [ax + i * bx * lam, ay + (j - 1) * by * sy];
      const strain = (lam - st.L0) / st.L0;
      /* 鎖：となりの点どうしを結ぶ乱れた折れ線 */
      let k = 0;
      const chain = (a, b, len) => {
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]), coil = Math.sqrt(Math.max(0, 1 - (d / len) ** 2)), n = 9, ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, pts = [];
        for (let s = 0; s <= n; s++) { const f = s / n, w = Math.sin(Math.PI * f), o = st.rn[(k + s) % 400] * 14 * coil * w + st.rn[(k + s + 200) % 400] * 2 * Math.sin(t * 3 + s); pts.push([a[0] + ux * d * f - uy * o, a[1] + uy * d * f + ux * o]); }
        k += 11; g.poly(pts, c.fc, 1.8);
      };
      const cl0 = bx * 2.6;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const a = node(i, j);
        if (i < nx - 1) chain(a, node(i + 1, j), cl0 * st.L0);
        if (j < ny - 1) chain(a, node(i, j + 1), by * 2.2);
      }
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const a = node(i, j); if (vul) g.circle(a[0], a[1], 4, c.acc); else g.circle(a[0], a[1], 2.2, c.mut); }
      /* つかみ */
      g.rect(ax - 12, ay - 52, 8, 104, c.mut); const xr = node(nx - 1, 0)[0] + 6; g.rect(xr, ay - 52, 8, 104, c.mut);
      const F = Math.max(0, strain) * 1.2;
      if (F > .02) g.arrow(xr + 12, ay, xr + 12 + Math.min(60, F * 40 + 6), ay, c.ng, 2.4);
      g.text(ph, 10, 22, { size: 13, b: 1, col: c.fc });
      g.text(vul ? '加硫あり（S の橋かけ）' : '加硫なし（生ゴム）', W - 10, 22, { size: 12, b: 1, al: 'right', col: vul ? c.acc : c.mut });
      /* エントロピーの棒 */
      const e = Math.exp(-1.4 * (lam * lam + 2 / lam - 3)), gx = 10, gy = 222, gw = W - 20;
      g.text('鎖のとりうる形の数（エントロピー）', gx, gy - 6, { size: 11, col: c.mut });
      g.rect(gx, gy, gw, 9, null, c.line); g.rect(gx, gy, gw * e, 9, c.a3);
      g.text(`伸び ${lam.toFixed(2)} 倍　元の長さ ${st.L0.toFixed(2)} 倍`, gx, gy + 28, { size: 11, col: c.ink });
      if (F > .02) g.text('縮もうとする力', W - 10, gy + 28, { size: 11, al: 'right', col: c.ng, b: 1 });
    }
  }, {
    h: 260, cap: 'ポリイソプレンの二重結合まわりの形。シス形（天然ゴム）は C=C の同じ側で鎖がつながるので折れ曲がり、鎖がそろって並べず結晶にならない。トランス形（グッタペルカ）はジグザグにまっすぐのび、鎖が並んで結晶化するので硬い。',
    params: [{ k: 'm', l: 'シス↔トランス', min: 1, max: 2, step: 1, v: 1 }],
    draw(g) {
      const { W, c, p, t } = g, cis = p.m === 1;
      /* 上：繰り返し単位 */
      const x = 120, y = 56, C2 = [x, y], C3 = [x + 30, y];
      const C1 = [x - 16, y + 24], C4 = cis ? [x + 46, y + 24] : [x + 46, y - 24], Me = [x - 16, y - 24], Hh = cis ? [x + 46, y - 24] : [x + 46, y + 24];
      dbl(g, C2, C3, c.ink, 1.8); g.line(...C2, ...C1, c.ink, 1.6); g.line(...C3, ...C4, c.ink, 1.6); g.line(...C2, ...Me, c.ink, 1.6); g.line(...C3, ...Hh, c.ink, 1.6);
      g.line(C1[0], C1[1], C1[0] - 24, C1[1], c.fc, 2.4); g.line(C4[0], C4[1], C4[0] + 24, C4[1], c.fc, 2.4);
      lab(g, 'CH₂', C1[0], C1[1], c.fc); lab(g, 'CH₂', C4[0], C4[1], c.fc); lab(g, 'CH₃', Me[0], Me[1], c.mut); lab(g, 'H', Hh[0], Hh[1], c.mut);
      lab(g, 'C', C2[0], C2[1]); lab(g, 'C', C3[0], C3[1]);
      g.text(cis ? 'シス形：主鎖（青）が同じ側' : 'トランス形：主鎖（青）が反対側', 10, 18, { size: 13, b: 1, col: c.fc });
      /* 下：鎖のようす */
      const box = [8, 100, W - 16, 132]; g.rect(...box, null, c.line);
      g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(box[0] + 1, box[1] + 1, box[2] - 2, box[3] - 2); g.ctx.clip();
      const step = 8.5, R = rng(cis ? 21 + Math.floor(t / 2.5) : 4);
      for (let ch = 0; ch < (cis ? 3 : 5); ch++) {
        let px = cis ? 20 + ch * 105 : 14, py = cis ? 140 + (ch % 2) * 50 : 114 + ch * 24, ang = cis ? R() * 1.6 - .8 : Math.PI / 6, sgn = 1, prev;
        const pts = [[px, py]], dbs = [], mes = [];
        for (let b = 0; b < (cis ? 44 : 36); b++) {
          const pos = b % 4; /* 0:C1−C2 1:C2=C3 2:C3−C4 3:C4−C1' */
          let turn;
          if (cis) turn = pos === 1 || pos === 2 ? sgn * .95 : (R() * 2.4 - 1.2);
          else turn = (b % 2 ? -1 : 1);
          if (cis && pos === 0) sgn = R() < .5 ? 1 : -1;
          if (b) ang += turn * Math.PI / 3;
          prev = [px, py]; px += step * Math.cos(ang); py += step * Math.sin(ang); pts.push([px, py]);
          if (pos === 1) dbs.push([prev, [px, py]]);
          if (pos === 0) mes.push([px, py, ang]);
        }
        g.poly(pts, c.fc, 1.8);
        dbs.forEach(([a, b]) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); g.line(a[0] - dy / L * 3.2, a[1] + dx / L * 3.2, b[0] - dy / L * 3.2, b[1] + dx / L * 3.2, c.fc, 1.4); });
        mes.forEach(([mx, my]) => g.circle(mx, my, 2.4, c.acc));
      }
      g.ctx.restore();
      g.text(cis ? '折れ曲がって並べない → 非晶 → 軟らかく弾性' : 'まっすぐ並ぶ → 結晶化 → 硬い', W / 2, 252, { size: 12, b: 1, al: 'center', col: cis ? c.a3 : c.ng });
      g.text('● CH₃', W - 14, 94, { size: 11, al: 'right', col: c.acc });
    }
  }, {
    h: 240, cap: '高吸水性高分子（ポリアクリル酸ナトリウム）の網目。網目の中は −COO⁻ と Na⁺ で濃い溶液になっていて、外との濃度差による浸透圧で水が入り、−COO⁻ どうしの反発で網目が広がる。外の塩濃度を上げると濃度差が小さくなり、吸水量が減る。吸水量は目安。',
    params: [{ k: 's', l: '外の NaCl', min: 0, max: 3.5, step: .1, v: 0, u: '%' }],
    init(g) { g.state.sc = .3; const r = rng(9); g.state.ions = Array.from({ length: 40 }, () => [r(), r(), r() * 6.3]); },
    draw(g) {
      const { W, c, p, t } = g, st = g.state, Q = 500 / (1 + 10 * p.s), tgt = .35 + .65 * Math.cbrt(Q / 500);
      st.sc += (tgt - st.sc) * Math.min(1, g.dt * 1.2);
      const cx = W / 2, cy = 122, R = 82 * st.sc, n = 5;
      /* 外のイオン */
      const nOut = Math.round(p.s * 10);
      for (let i = 0; i < nOut; i++) { const q = st.ions[i], x = 8 + q[0] * (W - 16), y = 30 + q[1] * 190; if (Math.hypot(x - cx, y - cy) < R * 1.25 + 10) continue; g.text(i % 2 ? 'Cl⁻' : 'Na⁺', x, y + 4 * Math.sin(t + q[2]), { size: 11, al: 'center', col: i % 2 ? c.a3 : c.acc }); }
      const P = (i, j) => [cx + (i - (n - 1) / 2) / ((n - 1) / 2) * R + 2 * Math.sin(t * 2 + i + j * 3), cy + (j - (n - 1) / 2) / ((n - 1) / 2) * R + 2 * Math.cos(t * 2 + j + i * 2)];
      g.circle(cx, cy, R * 1.25, c.dark ? 'rgba(111,195,255,.10)' : 'rgba(21,101,192,.08)');
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const a = P(i, j);
        if (i < n - 1) { const b = P(i + 1, j); g.line(a[0], a[1], b[0], b[1], c.fc, 1.8); g.text('−', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 3, { size: 13, b: 1, al: 'center', col: c.a2 }); }
        if (j < n - 1) { const b = P(i, j + 1); g.line(a[0], a[1], b[0], b[1], c.fc, 1.8); }
        g.circle(a[0], a[1], 3, c.fc);
      }
      for (let i = 0; i < 12; i++) { const q = st.ions[i + 20]; g.text('Na⁺', cx + (q[0] - .5) * 1.6 * R, cy + (q[1] - .5) * 1.6 * R + 3 * Math.sin(t * 1.5 + q[2]), { size: 11, al: 'center', col: c.acc }); }
      if (tgt - st.sc > .01) for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + .6, r1 = R * 1.25 + 26, r0 = R * 1.25 + 6; g.arrow(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), c.a2, 2); }
      g.text(`吸水量の目安：自重の約 ${Math.round(Q)} 倍`, 8, 18, { size: 12, b: 1, col: c.fc });
      g.text(p.s === 0 ? '純水：濃度差が最大' : p.s >= .8 && p.s <= 1 ? '生理食塩水ほど' : p.s > 3 ? '海水ほど：濃度差が小さい' : '', W - 8, 18, { size: 11, al: 'right', col: c.mut });
      g.text('− は −COO⁻（鎖に固定）', 8, 234, { size: 11, col: c.a2 });
    }
  }],
  b: `
<h4>天然ゴムはシス形のポリイソプレン</h4>
<p>ゴムの木の樹液（<b>ラテックス</b>）は、ゴムの粒子がタンパク質などで負に帯電して分散したコロイドです。酢酸やギ酸を加えると H<sup>+</sup> が負電荷を打ち消し、粒子が反発できなくなって集まります（凝析）。こうして固めたのが生ゴムです。</p>
<p>天然ゴムを空気を断って加熱（乾留）すると<b>イソプレン</b> CH<sub>2</sub>=C(CH<sub>3</sub>)−CH=CH<sub>2</sub>（2-メチル-1,3-ブタジエン、C<sub>5</sub>H<sub>8</sub>）が得られます。天然ゴムはイソプレンが <b>1,4付加</b>でつながった構造だからです。</p>
<div class="eq">n CH<sub>2</sub>=C(CH<sub>3</sub>)−CH=CH<sub>2</sub><br>→ −[CH<sub>2</sub>−C(CH<sub>3</sub>)=CH−CH<sub>2</sub>]<sub>n</sub>−</div>
<p>1,4付加では両端（1位と4位）の C が隣の単位と結合し、2位と3位の間に新しい C=C ができます。だから繰り返し単位1つに <b>C=C が1個</b>残ります。天然ゴム 6.8 g は C<sub>5</sub>H<sub>8</sub>（68）が 0.10 mol なので、Br<sub>2</sub>（160）は 0.10 mol ＝ <b>16 g</b> 付加します。</p>
<sim1>
<p>この C=C のまわりで主鎖が同じ側にあるのが<b>シス形</b>（天然ゴム）、反対側にあるのが<b>トランス形</b>（グッタペルカ）です。トランス形はまっすぐ並んで結晶になるので硬く、ゴム弾性を示しません。</p>
<h4>弾性の正体はエントロピー</h4>
<sim0>
<div class="key">シス形の鎖は折れ曲がって結晶化しにくく、ふだんは無秩序に丸まっています。引っぱると鎖が伸びてそろいますが、伸びた形は丸まった形よりとりうる形の数がずっと少ないので、手を離すと乱れた（エントロピーの大きい）丸まった形に戻ります。これがゴムの弾性です。</div>
<div class="uni"><b>エントロピー弾性：</b> 張力は $f=-T\\left(\\dfrac{\\partial S}{\\partial L}\\right)$ でほぼ表され、絶対温度に比例します。そのため、ゴムを急に伸ばすと（断熱的に）温まり、伸ばしたゴムを温めると縮みます（グー・ジュール効果）。金属のばねは原子間の結合エネルギーが原因なので、この点が逆です。</div>
<h4>加硫：S の橋かけ</h4>
<p>生ゴムは鎖どうしがからみ合っているだけなので、伸ばしたままにすると鎖がずれて流れ、元に戻りません。1839 年に<b>グッドイヤー</b>は、生ゴムに S を加えて加熱すると、弾性と強度が増すことを見つけました（<b>加硫</b>）。S は二重結合の<b>となりの炭素</b>（アリル位）どうしを −S−S− の鎖で橋かけし、ゆるい網目構造をつくります。鎖がずれなくなるので、伸ばしても必ず元に戻ります。S を 30〜40% も加えると網目が密になり、硬い<b>エボナイト</b>になります。</p>
<p>ゴムが空気中で古くなる（老化する）のは、分子中に残った C=C が酸素やオゾンで酸化され、鎖が切れたり余分に橋かけしたりするからです。</p>
<h4>合成ゴム</h4>
<ul><li><b>ブタジエンゴム</b>：1,3-ブタジエン CH<sub>2</sub>=CH−CH=CH<sub>2</sub>（C<sub>4</sub>H<sub>6</sub>）の1,4付加重合</li>
<li><b>クロロプレンゴム</b>：CH<sub>2</sub>=CCl−CH=CH<sub>2</sub>（イソプレンの CH<sub>3</sub> を Cl に）。耐候性・耐油性</li>
<li><b>SBR</b>：スチレンとブタジエンの共重合。耐摩耗性にすぐれ、自動車タイヤに最も多く使う</li>
<li><b>NBR</b>：アクリロニトリルとブタジエンの共重合。極性の −CN があり油に溶けにくい（耐油性）</li>
<li><b>シリコーンゴム</b>：主鎖が Si−O。結合エネルギー（約 450 kJ/mol）が C−C（約 350 kJ/mol）より大きく、耐熱性・耐寒性にすぐれる</li></ul>
<p>計算：スチレン（104）とブタジエン（54）が 1:1 の SBR は、1組 158。158 g は各単位 1 mol で、ベンゼン環は付加しないので、C=C はブタジエン単位の 1 mol だけ。H<sub>2</sub> は <b>1 mol</b> 付加します。</p>
<h4>機能性高分子</h4>
<sim2>
<p><b>高吸水性高分子</b>（ポリアクリル酸ナトリウム）は紙おむつの吸水材です。網目の中は −COO<sup>−</sup> と Na<sup>+</sup> で濃く、外の水との濃度差による<b>浸透圧</b>で水が入りこみ、−COO<sup>−</sup> どうしの反発で網目が広がります。外が塩水だと濃度差が小さくなるので、吸水量が大きく減ります。</p>
<p><b>導電性高分子</b>：ポリアセチレン −[CH=CH]<sub>n</sub>− は単結合と二重結合が交互に続く<b>共役系</b>で、π電子が鎖全体に広がっています。ヨウ素などを加える（ドーピング）と電子が抜かれ、できた正の電荷が鎖にそって動けるので、金属のように電気を通します。<b>白川英樹</b>が 2000 年にノーベル化学賞を受けました。</p>
<div class="uni"><b>なぜドーピングが必要か：</b> 共役鎖の π軌道は、満ちた帯（価電子帯）と空の帯（伝導帯）に分かれ、その間にすき間（バンドギャップ）があるので、そのままでは半導体です。I<sub>2</sub> が電子を引き抜くと満ちた帯に空きができ、電荷が動けるようになります。</div>
<p><b>生分解性高分子</b>：ポリ乳酸は乳酸 CH<sub>3</sub>CH(OH)COOH の OH と COOH がつながった<b>エステル結合</b>の高分子です。エステル結合は水で加水分解されるので、微生物や体内で分解され、最終的に CO<sub>2</sub> と H<sub>2</sub>O になります（手術用の縫合糸は抜糸が不要）。ポリエチレンなど C−C だけの鎖は加水分解できません。</p>
<p><b>光硬化性（感光性）樹脂</b>：光が当たった部分だけ橋かけが進んで溶けなくなります。光の当たらない部分を溶かし除いて模様をつくるので、印刷の版や半導体の回路づくりに使います。</p>
<h4>試験での使い方</h4>
<ul><li>天然ゴム＝シス-ポリイソプレン、単位 C<sub>5</sub>H<sub>8</sub>（68）に C=C 1個</li>
<li>弾性＝丸まった鎖のエントロピー、加硫＝S の橋かけで流れを止める</li>
<li>機能の理由：吸水＝浸透圧とイオンの反発、導電＝共役、生分解＝エステル結合の加水分解</li></ul>`
});
})();
