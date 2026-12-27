/* 化学：くわしい解説（yuki） */
(() => {
const FONT = '"M PLUS Rounded 1c","Hiragino Sans",sans-serif', PI = Math.PI;
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
/* 化学式テキスト：英字や ) の直後の数字は下付き、^ のあとの数字・＋・－は上付き。既定は中央・上下中央そろえ */
function rt(g, s, x, y, o = {}) {
  const k = g.ctx, sz = o.size || 13, segs = []; s = String(s);
  let prev = '', pm = '';
  const push = (t, m) => { const l = segs[segs.length - 1]; if (l && l.m === m) l.t += t; else segs.push({ t, m }); };
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '^') { let j = i + 1, t = ''; while (j < s.length && /[0-9+\-−]/.test(s[j])) { t += s[j]; j++; } push(t, 'sup'); i = j - 1; prev = ''; pm = 'sup'; continue; }
    if (/[0-9]/.test(ch) && (/[A-Za-z)\]]/.test(prev) || (pm === 'sub' && /[0-9]/.test(prev)))) { push(ch, 'sub'); pm = 'sub'; }
    else { push(ch, ''); pm = ''; }
    prev = ch;
  }
  const fN = `${o.b ? 800 : 600} ${sz}px ${FONT}`, fS = `${o.b ? 800 : 600} ${Math.max(10, Math.round(sz * .74))}px ${FONT}`;
  k.save(); k.textBaseline = 'middle'; k.textAlign = 'left';
  let w = 0; for (const q of segs) { k.font = q.m ? fS : fN; q.w = k.measureText(q.t).width; w += q.w; }
  let cx = o.al === 'left' ? x : o.al === 'right' ? x - w : x - w / 2;
  if (o.bg) { k.fillStyle = o.bg; k.fillRect(cx - 2, y - sz * .62, w + 4, sz * 1.24); }
  k.fillStyle = o.col || g.c.ink;
  for (const q of segs) { k.font = q.m ? fS : fN; k.fillText(q.t, cx, y + (q.m === 'sub' ? sz * .3 : q.m === 'sup' ? -sz * .36 : 0)); cx += q.w; }
  k.restore(); return w;
}
/* 結合：n=1,2,3。s1,s2 で両端を縮める（原子記号のぶん） */
function bd(g, x1, y1, x2, y2, o = {}) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, s1 = o.s1 || 0, s2 = o.s2 || 0;
  const ax = x1 + ux * s1, ay = y1 + uy * s1, bx = x2 - ux * s2, by = y2 - uy * s2, px = -uy, py = ux, col = o.col || g.c.ink, w = o.w || 1.8, n = o.n || 1;
  const offs = n === 1 ? [0] : n === 2 ? [-2.6, 2.6] : [-4, 0, 4];
  offs.forEach(d => g.line(ax + px * d, ay + py * d, bx + px * d, by + py * d, col, w, o.dash));
}
/* 六員環（頂点0が真上）。db：二重結合にする辺番号（辺i＝頂点i〜i+1）、circle：芳香環の円 */
function hexp(cx, cy, r, rot) { const a0 = rot == null ? -PI / 2 : rot; return [0, 1, 2, 3, 4, 5].map(i => [cx + r * Math.cos(a0 + i * PI / 3), cy + r * Math.sin(a0 + i * PI / 3)]); }
function ring(g, cx, cy, r, o = {}) {
  const v = hexp(cx, cy, r, o.rot), col = o.col || g.c.ink;
  for (let i = 0; i < 6; i++) {
    if (o.skip && o.skip.includes(i)) continue;
    const a = v[i], b = v[(i + 1) % 6];
    g.line(a[0], a[1], b[0], b[1], col, o.w || 1.8, o.dash && o.dash.includes(i) ? [3, 3] : null);
    if (o.db && o.db.includes(i)) { const f = .76; g.line(cx + (a[0] - cx) * f, cy + (a[1] - cy) * f, cx + (b[0] - cx) * f, cy + (b[1] - cy) * f, o.dcol || col, o.w || 1.8); }
  }
  if (o.circle) g.circle(cx, cy, r * .55, null, col, 1.5);
  return v;
}
/* 曲がった矢印（電子の動き）。bend：曲がり具合、pr：描く割合（アニメ用） */
function ca(g, x1, y1, x2, y2, bend, col, pr) {
  const k = g.ctx, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, qx = mx - dy * bend, qy = my + dx * bend;
  pr = pr == null ? 1 : cl(pr, 0, 1); if (pr <= 0) return; col = col || g.c.ng;
  const P = t => [(1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * qx + t * t * x2, (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * qy + t * t * y2];
  k.save(); k.strokeStyle = col; k.lineWidth = 1.8; k.beginPath(); k.moveTo(x1, y1);
  for (let i = 1; i <= 24; i++) { const q = P(pr * i / 24); k.lineTo(q[0], q[1]); } k.stroke();
  const e = P(pr), b = P(Math.max(0, pr - .08)), a = Math.atan2(e[1] - b[1], e[0] - b[0]), h = 8;
  k.fillStyle = col; k.beginPath(); k.moveTo(e[0], e[1]); k.lineTo(e[0] - h * Math.cos(a - .45), e[1] - h * Math.sin(a - .45)); k.lineTo(e[0] - h * Math.cos(a + .45), e[1] - h * Math.sin(a + .45)); k.fill(); k.restore();
}
function A(g, a, fn) { g.ctx.save(); g.ctx.globalAlpha = cl(a, 0, 1); fn(); g.ctx.restore(); }
const stp = (g, T, n) => { const u = g.t / T; return { i: Math.floor(u) % n, f: u % 1 }; };
/* 角丸の吹き出し風の説明帯 */
function band(g, s, y, col, size) { rt(g, s, g.W / 2, y, { size: size || 12, col: col || g.c.mut }); }
/* 縦軸付きの曲線グラフ（データ点を線で結ぶ） */
function curve(g, A_, xs, f, col, w) { const pts = xs.map(x => [A_.X(x), A_.Y(f(x))]); g.poly(pts, col, w || 2); }
const H_ = g => g.H;
const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);

/* ================= yuki-k0 試薬から推理 ================= */
PDEEP.add('yuki-k0', {
  t: '試薬ひとつで官能基がわかるのはなぜか ― 酸の強さ・ヨードホルム・還元性の根拠',
  sims: [{
    h: 270, cap: '上ほど強い酸。試薬を変えると、点線（試薬の塩基が受け取ったあとの酸）より上の酸だけが H<sup>+</sup> を渡して塩になり、水に溶ける。NaHCO<sub>3</sub> ではフェノールが線の下に残ることを確かめよう。',
    params: [{ k: 'r', l: '試薬', min: 1, max: 3, step: 1, v: 1 }],
    draw(g) {
      const { W, c, p } = g, rows = [['HCl', 'Cl^−', '−7'], ['C6H5SO3H', 'C6H5SO3^−', '−3'], ['CH3COOH', 'CH3COO^−', '4.8'], ['H2CO3', 'HCO3^−', '6.4'], ['C6H5OH', 'C6H5O^−', '10.0'], ['HCO3^−', 'CO3^2−', '10.3'], ['H2O', 'OH^−', '15.7'], ['C2H5OH', 'C2H5O^−', '16']];
      const line = [0, 3, 5, 6][p.r], rg = ['', 'NaHCO3 の HCO3^− → H2CO3', 'Na2CO3 の CO3^2− → HCO3^−', 'NaOH の OH^− → H2O'][p.r];
      const y0 = 40, dy = 26, xA = 70, xB = W - 92, xK = W - 22;
      g.text('酸 HA', xA, 18, { al: 'center', size: 12, col: c.mut, b: 1 }); g.text('pKa', xK, 18, { al: 'center', size: 12, col: c.mut, b: 1 }); g.text('共役塩基 A−', xB, 18, { al: 'center', size: 12, col: c.mut, b: 1 });
      g.arrow(12, y0 + dy * 7, 12, y0 - 6, c.mut, 1.5); g.text('強い', 18, y0, { size: 11, col: c.mut });
      rows.forEach((r, i) => {
        const y = y0 + dy * i, react = i < line, me = i === line;
        if (me) { A(g, .18, () => g.rect(24, y - 11, W - 28, 22, c.acc)); }
        rt(g, r[0], xA, y, { size: 13, col: react ? c.ok : me ? c.acc : c.ink, b: react || me });
        rt(g, r[1], xB, y, { size: 13, col: c.mut });
        g.text(r[2], xK, y + 4, { al: 'center', size: 12, col: c.mut });
        g.arrow(xA + 44, y, xB - 44, y, c.line, 1);
        if (react && i > 0) { const f = (g.t * .7 + i * .21) % 1, yy = lerp(y, y0 + dy * line - 13, ease(f)), xx = lerp(xA + 30, xB - 30, ease(f)); g.circle(xx, yy, 5, c.acc); g.text('H+', xx + 7, yy - 4, { size: 11, col: c.acc, b: 1 }); }
      });
      const yl = y0 + dy * line - 13; g.line(24, yl, W - 4, yl, c.acc, 1.5, [5, 4]);
      band(g, rg + '：線より上が反応', y0 + dy * 7 + 22, c.acc, 12);
    }
  }, {
    h: 260, cap: 'ヨードホルム反応の流れ。① 塩基が α 位の H を引き抜く → ② エノラートが I<sub>2</sub> を攻撃 → ③ くり返して CI<sub>3</sub> になる → ④ OH<sup>−</sup> がカルボニル C を攻撃 → ⑤ CI<sub>3</sub><sup>−</sup> が外れ CHI<sub>3</sub>（黄色沈殿）。',
    draw(g) {
      const { W, c } = g, s = stp(g, 2.6, 6), i = s.i, pr = ease(s.f * 1.6), cx = W / 2 - 10;
      const C1 = [cx - 50, 120], C2 = [cx + 10, 120], O = [cx + 10, 66], R = [cx + 72, 120];
      const tt = ['① OH^− が α 水素を引き抜く', '② エノラートの C が I2 を攻撃', '③ 3回くり返す（I が電子を引き、残りの H ほど外れやすい）', '④ OH^− がカルボニル炭素を攻撃', '⑤ CI3^− が外れる（3つの I が負電荷を安定化）', '⑥ CI3^− が H^+ を受け取り CHI3（黄色）'];
      rt(g, tt[i], W / 2, 18, { size: 12, col: c.fc, b: 1 });
      const lab = (s_, P, col) => rt(g, s_, P[0], P[1], { size: 15, col: col || c.ink, b: 1 });
      if (i <= 2) {
        const left = i === 2 ? 'I3C' : 'H2C';
        if (i === 1) { bd(g, C1[0], C1[1], C2[0], C2[1], { n: 2, s1: 16, s2: 8 }); bd(g, C2[0], C2[1], O[0], O[1], { s1: 10, s2: 9 }); lab('O^−', [O[0] + 4, O[1]], c.ng); }
        else { bd(g, C1[0], C1[1], C2[0], C2[1], { s1: 16, s2: 8 }); bd(g, C2[0], C2[1], O[0], O[1], { n: 2, s1: 10, s2: 9 }); lab('O', O); }
        lab(left, C1); lab('C', C2); bd(g, C2[0], C2[1], R[0], R[1], { s1: 8, s2: 10 }); lab('R', R);
        if (i === 0) { const H = [C1[0], 174]; bd(g, C1[0], C1[1], H[0], H[1], { s1: 10, s2: 8 }); lab('H', H); lab('OH^−', [C1[0] - 70, 206], c.a2); ca(g, C1[0] - 58, 196, H[0] - 8, H[1] + 4, -.4, c.ng, pr); ca(g, C1[0] + 4, 150, (C1[0] + C2[0]) / 2, C1[1] + 6, .5, c.ng, pr - .3); }
        if (i === 1) { lab('I', [C1[0] - 40, 60]); lab('I', [C1[0] + 4, 60]); bd(g, C1[0] - 32, 60, C1[0] - 4, 60); ca(g, (C1[0] + C2[0]) / 2, C1[1] - 6, C1[0] - 38, 72, .35, c.ng, pr); ca(g, C1[0] - 18, 54, C1[0] + 6, 48, -.6, c.ng, pr - .3); }
        if (i === 2) { rt(g, 'CH3CO−R → ICH2CO−R → I2CHCO−R → I3CCO−R', W / 2, 200, { size: 12, col: c.mut }); }
      } else if (i <= 4) {
        lab('I3C', C1); lab('C', C2); lab('R', R); bd(g, C2[0], C2[1], R[0], R[1], { s1: 8, s2: 10 });
        if (i === 3) { bd(g, C1[0], C1[1], C2[0], C2[1], { s1: 16, s2: 8 }); bd(g, C2[0], C2[1], O[0], O[1], { n: 2, s1: 10, s2: 9 }); lab('O', O); lab('OH^−', [C2[0] + 4, 196], c.a2); ca(g, C2[0] - 6, 186, C2[0] - 2, C2[1] + 10, -.5, c.ng, pr); ca(g, C2[0] + 4, 92, O[0] + 16, O[1] + 4, -.6, c.ng, pr - .3); }
        else { bd(g, C2[0], C2[1], O[0], O[1], { s1: 10, s2: 9 }); lab('O^−', [O[0] + 4, O[1]], c.ng); const OH = [C2[0], 174]; bd(g, C2[0], C2[1], OH[0], OH[1], { s1: 9, s2: 9 }); lab('OH', OH); bd(g, C1[0], C1[1], C2[0], C2[1], { s1: 16, s2: 8, col: c.acc, w: 2.4 }); ca(g, O[0] - 6, O[1] + 10, O[0] - 4, (O[1] + C2[1]) / 2, .8, c.ng, pr); ca(g, (C1[0] + C2[0]) / 2, C1[1] - 6, C1[0] + 2, C1[1] - 16, .6, c.ng, pr - .3); }
      } else {
        rt(g, 'R−COOH  +  ^−CI3', W / 2, 80, { size: 15, b: 1 }); g.arrow(W / 2, 98, W / 2, 124, c.mut);
        rt(g, 'R−COO^−  +  CHI3↓', W / 2, 142, { size: 15, b: 1 });
        for (let k = 0; k < 14; k++) { const x = W / 2 - 60 + (k * 37) % 120, y = 170 + ((g.t * 30 + k * 13) % 50); g.rect(x, y, 6, 4, '#f2c418'); }
        rt(g, '黄色・特異臭の結晶', W / 2, 236, { size: 12, col: c.mut });
      }
    }
  }],
  b: `
<h4>推理は「反応する理由」の逆引き</h4>
<p>試薬から官能基を当てる問題は、暗記表ではなく「その試薬は分子のどの部分と、なぜ反応するのか」を知っていれば一発で解けます。根拠は大きく3つです。</p>
<ol><li><b>酸・塩基の強さ</b>（NaHCO<sub>3</sub>、NaOH、塩酸）</li><li><b>特定の原子団の反応性</b>（Na、FeCl<sub>3</sub>、ヨードホルム反応、さらし粉）</li><li><b>酸化されやすさ</b>（フェーリング液、銀鏡反応）</li></ol>
<h4>NaHCO<sub>3</sub> でカルボン酸だけ泡が出る理由</h4>
<p>酸 HA と、別の酸の陰イオン B<sup>−</sup> を混ぜると、H<sup>+</sup> は「より弱い酸」の側に落ち着きます。</p>
<div class="eq">HA ＋ B<sup>−</sup> → A<sup>−</sup> ＋ HB　（HA が HB より強い酸のとき）</div>
<p>NaHCO<sub>3</sub> の HCO<sub>3</sub><sup>−</sup> が H<sup>+</sup> を受け取ると H<sub>2</sub>CO<sub>3</sub>（すぐ CO<sub>2</sub>＋H<sub>2</sub>O）になります。だから炭酸より強い酸だけが CO<sub>2</sub> を出します。</p>
<div class="eq">RCOOH ＋ NaHCO<sub>3</sub> → RCOONa ＋ H<sub>2</sub>O ＋ CO<sub>2</sub></div>
<sim0>
<div class="key">強さの順は <b>塩酸・スルホン酸 ＞ カルボン酸 ＞ 炭酸 ＞ フェノール ＞ HCO<sub>3</sub><sup>−</sup> ＞ 水・アルコール</b>。<br>どの試薬で溶けるかは、試薬の塩基が H<sup>+</sup> を受け取ってできる酸（NaHCO<sub>3</sub> なら H<sub>2</sub>CO<sub>3</sub>）より強いかどうかで決まります。フェノキシドに CO<sub>2</sub> を通すと NaHCO<sub>3</sub> で止まるのも、フェノール（pKa 10.0）が HCO<sub>3</sub><sup>−</sup>（pKa 10.3）よりわずかに強い酸だからです。</div>
<div class="uni"><b>pKa で定量化：</b> $K_a=\\dfrac{[\\mathrm{A^-}][\\mathrm{H^+}]}{[\\mathrm{HA}]}$、$\\mathrm{p}K_a=-\\log_{10}K_a$。H<sup>+</sup> の受け渡しの平衡定数は
$K=10^{\\,\\mathrm{p}K_a(\\mathrm{HB})-\\mathrm{p}K_a(\\mathrm{HA})}$ です。酢酸（4.8）と炭酸（6.4）なら $K\\approx40$ で右へ進み、フェノール（10.0）と炭酸なら $K\\approx10^{-3.6}$ でほとんど進みません。<br>
酸の強さの正体は<b>共役塩基 A<sup>−</sup> の安定さ</b>です。カルボン酸イオンは負電荷が2つの O に共鳴で等しく分かれ、フェノキシドはベンゼン環に広がり、アルコキシドは O 1個に閉じこめられます。</div>
<h4>Na と FeCl<sub>3</sub>・さらし粉で見ているもの</h4>
<p>Na は H<sup>+</sup> を還元して H<sub>2</sub> にする<b>酸化還元</b>です。O−H 結合があれば（アルコールでも）反応し、O−H のないエーテルは反応しません。C<sub>3</sub>H<sub>8</sub>O や C<sub>4</sub>H<sub>10</sub>O でアルコールとエーテルを分ける決め手になります。</p>
<p>FeCl<sub>3</sub> の紫色は、Fe<sup>3+</sup> にフェノキシドの O が配位した錯体の色です。O がベンゼン環に<b>直接</b>ついて共役しているので O の電子が Fe<sup>3+</sup> に移りやすく、可視光を吸収します。ベンジルアルコールは O と環の間に CH<sub>2</sub> があり共役が切れるので呈色せず、アセチルサリチル酸は OH がエステルにふさがれているので呈色しません。</p>
<p>さらし粉はアニリンの N を酸化して赤紫色の物質にします。アセトアニリドは N の非共有電子対が C=O 側に引き込まれているので（アミドの共鳴）、酸化も塩基性も弱くなり反応しません。</p>
<h4>ヨードホルム反応がなぜ CH<sub>3</sub>CO− を見分けるのか</h4>
<p>カルボニル基の隣（α 位）の C−H は、H<sup>+</sup> を失ったあとの負電荷が C=O の O に共鳴で逃げられるので、ふつうの C−H（pKa 約50）よりずっと酸性（pKa 約20）です。塩基性で I<sub>2</sub> があると次の順に進みます。</p>
<sim1>
<div class="key">① α-H が抜けたエノラートが I<sub>2</sub> と反応。② I は電子を引くので、残った H はさらに抜けやすく、<b>同じ炭素で3回</b>続けて CI<sub>3</sub>− になる。③ CI<sub>3</sub><sup>−</sup> は3つの I が負電荷を安定化するので<b>脱離基</b>になれ、C−C 結合が切れて CHI<sub>3</sub>（黄色）が出る。<br>3つの H をもつ CH<sub>3</sub> がカルボニルの隣にあることが条件です。</div>
<div class="eq">CH<sub>3</sub>COR ＋ 3I<sub>2</sub> ＋ 4NaOH<br>→ CHI<sub>3</sub> ＋ RCOONa ＋ 3NaI ＋ 3H<sub>2</sub>O</div>
<p>CH<sub>3</sub>CH(OH)− も陽性なのは、I<sub>2</sub> が酸化剤として先に CH<sub>3</sub>CO− に変えるからです（エタノール、2-プロパノール、2-ブタノール）。メタノールは C−C がないので CH<sub>3</sub>CO− になれません。</p>
<p>酢酸や酢酸エチルが陰性なのは「隣が O」だからです。酢酸は塩基性で CH<sub>3</sub>COO<sup>−</sup> となり負電荷が α-H を抜けにくくし、エステルは O の非共有電子対が C=O に流れ込んで α-H の酸性を弱めます。</p>
<h4>アルデヒドだけが還元性を示す理由</h4>
<p>酸化とは C から見て O を増やす（H を減らす）ことです。アルデヒドのカルボニル C には H が1個ついているので、そこに O を入れればカルボン酸（C の酸化数 ＋1 → ＋3）になれます。ケトンのカルボニル C は両側が C で、さらに酸化するには C−C 結合を切る必要があり、穏やかな酸化剤では進みません。</p>
<div class="eq">RCHO ＋ 2Cu<sup>2+</sup> ＋ 5OH<sup>−</sup> → RCOO<sup>−</sup> ＋ Cu<sub>2</sub>O↓（赤） ＋ 3H<sub>2</sub>O</div>
<div class="eq">RCHO ＋ 2[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> ＋ 3OH<sup>−</sup><br>→ RCOO<sup>−</sup> ＋ 2Ag ＋ 4NH<sub>3</sub> ＋ 2H<sub>2</sub>O</div>
<p>ギ酸 H−COOH は、H−CO− の部分がホルミル基なので銀鏡反応を示します。</p>
<div class="uni"><b>水和物を経る酸化：</b> 水中のアルデヒドは一部が水和物 RCH(OH)<sub>2</sub> になり、その C−H の H が（電子2個ごと）酸化剤側へ移って C=O ができます。ケトンの水和物 R<sub>2</sub>C(OH)<sub>2</sub> にはその C−H がないので同じ道が使えません。還元性の有無は「カルボニル C に H があるか」で決まります。</div>
<h4>その他の試薬の読み方</h4>
<ul><li>NaOH と加熱で二層 → 均一：エステルがけん化され、水に溶ける塩とアルコールになった。けん化はできたカルボン酸がすぐ塩になるので逆反応がなく、最後まで進みます。</li>
<li>濃塩酸と加熱（N と O を含む）：アミドの加水分解。ニトロ基の還元には Sn や Fe という還元剤が必要です。</li>
<li>無水酢酸：O や N の非共有電子対がカルボニル C を攻撃し、酢酸イオンが外れる（求核アシル置換）。フェノール性 OH もアミノ基もアセチル化されます。</li>
<li>H<sub>2</sub>（Ni、Pt）：C=O に H が付加し、ケトン → 第二級、アルデヒド → 第一級アルコール。</li></ul>
<h4>試験での使い方</h4>
<ul><li>NaHCO<sub>3</sub> で CO<sub>2</sub> → COOH（または SO<sub>3</sub>H）。NaOH に溶けて NaHCO<sub>3</sub> に溶けない → フェノール類</li>
<li>Na で H<sub>2</sub> なし → OH も COOH もない（エーテル、エステル、ケトン…）</li>
<li>ヨードホルム陽性 → CH<sub>3</sub>CO−R か CH<sub>3</sub>CH(OH)−R（R は H か C）</li>
<li>銀鏡・フェーリング陽性 → ホルミル基（アルデヒド、ギ酸、還元糖）</li></ul>`
});

/* ================= yuki-k1 合成実験 ================= */
PDEEP.add('yuki-k1', {
  t: '実験操作にはすべて理由がある ― 温度計・冷却水・分液・精製の根拠',
  sims: [{
    h: 230, cap: '冷却水を下から入れると、水は外筒の低い側からたまり、全体を満たしてから上の口へ出る。上から入れると水は下側を流れ落ちるだけで、上半分に空気が残り冷えにくい。',
    params: [{ k: 'd', l: '冷却水の向き', min: 1, max: 2, step: 1, v: 1 }],
    draw(g) {
      const { W, c, p } = g, k = g.ctx, up = p.d === 1;
      const ax = 96, ay = 62, bx = W - 26, by = 150, L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, nx = -uy, ny = ux, R = 15;
      // フラスコと温度計
      g.circle(46, 158, 30, null, c.ink, 1.8); g.line(40, 130, 40, 66, c.ink, 1.8); g.line(52, 130, 52, 62, c.ink, 1.8); g.line(52, 62, ax, ay, c.ink, 1.8); g.line(52, 74, ax, ay + 10, c.ink, 1.8);
      g.line(46, 20, 46, 64, c.mut, 2); g.circle(46, 66, 4, c.ng); rt(g, '温度計の球部＝枝の付け根', 4, 10, { al: 'left', size: 11, col: c.mut });
      A(g, .5, () => g.circle(46, 168, 20, c.a2));
      // 外筒
      const J = [[ax + nx * R, ay + ny * R], [bx + nx * R, by + ny * R], [bx - nx * R, by - ny * R], [ax - nx * R, ay - ny * R]];
      const fillT = Math.min(1, g.t / 4);
      let lvl; if (up) lvl = lerp(by + R + 2, ay - R - 4, fillT); else lvl = lerp(by + R + 2, by - 6, fillT);
      k.save(); k.beginPath(); J.forEach((q, i) => i ? k.lineTo(q[0], q[1]) : k.moveTo(q[0], q[1])); k.closePath(); k.clip();
      A(g, .45, () => g.rect(0, lvl, W, 300, c.a2));
      if (!up) A(g, .55, () => g.poly([[ax + nx * R, ay + ny * R], [bx + nx * R, by + ny * R], [bx + nx * (R - 6), by + ny * (R - 6)], [ax + nx * (R - 6), ay + ny * (R - 6)]], null, 0, c.a2));
      k.restore();
      g.poly(J.concat([J[0]]), c.ink, 1.8);
      g.line(ax + nx * 5, ay + ny * 5, bx + nx * 5 + ux * 14, by + ny * 5 + uy * 14, c.ink, 1.3); g.line(ax - nx * 5, ay - ny * 5, bx - nx * 5 + ux * 14, by - ny * 5 + uy * 14, c.ink, 1.3);
      // 口
      const lowP = [bx - ux * 30 + nx * R, by - uy * 30 + ny * R], hiP = [ax + ux * 30 - nx * R, ay + uy * 30 - ny * R];
      g.line(lowP[0], lowP[1], lowP[0], lowP[1] + 22, c.ink, 3); g.line(hiP[0], hiP[1], hiP[0], hiP[1] - 22, c.ink, 3);
      const inP = up ? lowP : hiP, outP = up ? hiP : lowP;
      rt(g, '入口', inP[0] + 4, inP[1] + (up ? 30 : -30), { size: 12, col: c.a2, b: 1, al: 'left' }); rt(g, '出口', outP[0] + 4, outP[1] + (up ? -30 : 30), { size: 12, col: c.mut, al: 'left' });
      // 流れの粒
      for (let i = 0; i < 8; i++) { const f = (g.t * .35 + i / 8) % 1; if (up) { if (f > fillT + .05) continue; const s = 1 - f; g.circle(lerp(ax, bx, s) + nx * (R * .6 - 12 * ((i % 3) / 2)), lerp(ay, by, s) + ny * (R * .6 - 12 * ((i % 3) / 2)), 2.5, c.a2); } else { g.circle(lerp(ax, bx, f) + nx * (R - 3), lerp(ay, by, f) + ny * (R - 3), 2.5, c.a2); } }
      // 蒸気と液滴
      for (let i = 0; i < 6; i++) { const f = (g.t * .25 + i / 6) % 1, eff = up ? 1 : .45; const x = lerp(ax, bx, f), y = lerp(ay, by, f); if (f < .5 / eff * .5 || !up && f < .8) g.circle(x, y, 2, c.mut); else g.circle(x, y + 1, 2.6, c.acc); }
      rt(g, up ? '外筒が水で満ち、蒸気と水が逆向き（向流）' : '上側に空気が残り、蒸気が冷えきらない', W / 2, H_(g) - 12, { size: 12, col: up ? c.ok : c.ng, b: 1 });
    }
  }, {
    h: 250, cap: '有機層と水層の上下は密度で決まる。左の溶媒を選ぶと上下が入れ替わる。NaHCO<sub>3</sub> 水溶液と振ると、酸（●）だけが塩になって水層へ移り、エステルなどの中性物質（■）は有機層に残る。',
    params: [{ k: 's', l: '溶媒', min: 1, max: 8, step: 1, v: 3 }],
    draw(g) {
      const { W, H, c, p } = g, S = [['ヘキサン', .66], ['ジエチルエーテル', .71], ['酢酸エチル', .90], ['ベンゼン', .88], ['サリチル酸メチル', 1.18], ['ニトロベンゼン', 1.20], ['クロロホルム', 1.48], ['四塩化炭素', 1.59]][p.s - 1];
      const orgTop = S[1] < 1, cx = 100, top = 40, mid = 120, bot = 190;
      const shape = [[cx - 52, top], [cx + 52, top], [cx + 52, mid + 20], [cx + 8, bot], [cx + 8, bot + 20], [cx - 8, bot + 20], [cx - 8, bot], [cx - 52, mid + 20]];
      const k = g.ctx; k.save(); k.beginPath(); shape.forEach((q, i) => i ? k.lineTo(q[0], q[1]) : k.moveTo(q[0], q[1])); k.closePath(); k.clip();
      A(g, .35, () => { g.rect(0, top + 12, W, mid - top - 12, orgTop ? '#e6c84a' : '#5aa9e6'); g.rect(0, mid, W, 200, orgTop ? '#5aa9e6' : '#e6c84a'); }); k.restore();
      g.poly(shape.concat([shape[0]]), c.ink, 1.8); g.line(cx - 52, mid, cx + 52, mid, c.ink, 1, [4, 3]);
      rt(g, orgTop ? '有機層' : '水層', cx + 60, (top + mid) / 2 + 6, { al: 'left', size: 12, b: 1 }); rt(g, orgTop ? '水層' : '有機層', cx + 60, mid + 30, { al: 'left', size: 12, b: 1 });
      const yo = orgTop ? (top + mid) / 2 + 6 : mid + 32, yw = orgTop ? mid + 32 : (top + mid) / 2 + 6;
      const f = ease((g.t % 6) / 4);
      for (let i = 0; i < 5; i++) { const x = cx - 36 + i * 17, y = lerp(yo, yw, f) + Math.sin(g.t * 3 + i) * 4; g.circle(x, y, 4.5, c.ng); const y2 = yo + 12 + Math.cos(g.t * 2 + i) * 3; g.rect(x - 4 + 8, y2 - 4, 8, 8, c.a3); }
      // 密度バー
      const bx = 200, bw = W - bx - 12, sc = bw / 1.7;
      rt(g, '密度 g/cm³', bx, 30, { al: 'left', size: 12, col: c.mut });
      [['水', 1.00, '#5aa9e6'], [S[0], S[1], '#e6c84a']].forEach((q, i) => { const y = 54 + i * 40; g.rect(bx, y, q[1] * sc, 14, q[2]); rt(g, q[0] + '  ' + q[1].toFixed(2), bx, y + 26, { al: 'left', size: 12 }); });
      g.line(bx + sc, 46, bx + sc, 120, c.mut, 1, [3, 3]);
      rt(g, S[1] < 1 ? '水より軽い → 上層' : '水より重い → 下層', bx, 146, { al: 'left', size: 12, b: 1, col: c.fc });
      g.circle(bx + 6, 176, 4.5, c.ng); rt(g, '酸（塩で水層へ）', bx + 14, 176, { al: 'left', size: 11 });
      g.rect(bx + 2, 194, 8, 8, c.a3); rt(g, 'エステル（残る）', bx + 14, 198, { al: 'left', size: 11 });
    }
  }],
  b: `
<h4>温度計の球部の位置：何の温度を知りたいか</h4>
<p>蒸留では、出ていく<b>蒸気の温度</b>＝留出物の沸点を知りたいので、球部は枝の付け根に置きます。エタノールからエチレンをつくるときは<b>反応液の温度</b>を管理したいので、球部を液に入れます。</p>
<div class="uni"><b>なぜ温度で生成物が変わるのか：</b> 濃硫酸とエタノールを 130〜140℃で反応させると分子間脱水（ジエチルエーテル）、160〜170℃では分子内脱水（エチレン）が主になります。分子内脱水（脱離）は1分子から2分子ができるので<b>エントロピー変化 ΔS が大きく正</b>です。$\\Delta G=\\Delta H-T\\Delta S$ の $-T\\Delta S$ の項は高温ほど効くので、高温では脱離が有利になります。機構でいうと、プロトン化された OH（−OH<sub>2</sub><sup>+</sup>）を別のエタノールが背面から攻撃するのが S<sub>N</sub>2（置換）、隣の C−H の H が外れて C=C ができるのが E2（脱離）です。</div>
<h4>冷却水は下から上へ</h4>
<sim0>
<div class="key">① 下から入れると外筒が水で<b>満たされる</b>（上から入れると空気が残る）。② 冷たい水が出口側の留出液に、温まった水が入ってきたばかりの熱い蒸気に当たる<b>向流</b>になり、どこでも温度差が保たれて熱交換の効率が最もよくなります。</div>
<h4>安全のための工夫</h4>
<ul><li><b>空のびん（安全びん）</b>：加熱をやめると装置内の気体が冷えて圧力が下がり、水槽の水が吸い込まれます。水が熱い濃硫酸に入ると激しく発熱して危険なので、間にびんを置きます。</li>
<li><b>誘導管を水に入れない（アセトアルデヒド）</b>：アセトアルデヒドは水とよく混ざり、溶けると管内の圧力が急に下がって逆流します。</li>
<li><b>受け器を密閉しない（ジエチルエーテル）</b>：沸点 34℃で蒸発しやすく、密閉すると内圧が上がります。引火しやすいので火気も遠ざけます。</li></ul>
<h4>アセトアルデヒドが酢酸まで進みにくい理由</h4>
<p>アセトアルデヒドは O−H をもたず分子間で水素結合しないので、沸点が約 20℃と低く、生じるとすぐ気体になって反応液から出ていきます。エタノール（78℃）とは水素結合の有無でこれだけ違います。酸化剤と接する時間が短いので、さらに酸化される前に取り出せるのです。</p>
<h4>エステル合成：平衡をどう押すか</h4>
<div class="eq">CH<sub>3</sub>COOH ＋ C<sub>2</sub>H<sub>5</sub>OH ⇄ CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> ＋ H<sub>2</sub>O</div>
<p>エステル化は<b>可逆</b>で遅い反応です。濃硫酸は触媒としてカルボニル O に H<sup>+</sup> をつけ、C を攻撃されやすくします。同時に水を奪うので平衡が右へずれます（ルシャトリエの原理）。長く加熱しても蒸発した原料が戻るように還流冷却器をつけます。</p>
<div class="uni"><b>機構（求核アシル置換）：</b> ① C=O に H<sup>+</sup> がつく → ② アルコールの O が C を攻撃して四面体中間体 → ③ H<sup>+</sup> の移動で OH が −OH<sub>2</sub><sup>+</sup> になる → ④ 水が外れて C=O が戻る。アルコール側の O を <sup>18</sup>O にすると <sup>18</sup>O はエステルに入り、水には入りません。カルボン酸の OH が外れている証拠です。</div>
<h4>後処理：NaHCO<sub>3</sub> を使い、NaOH を使わない理由</h4>
<sim1>
<p>NaHCO<sub>3</sub> は炭酸より強い酸（残った酢酸や硫酸）だけを塩にして水層へ移します。NaOH は強塩基なので、エステルの C=O を OH<sup>−</sup> が攻撃してけん化してしまいます。上下は密度で決まり、酢酸エチル（0.90）やエーテルは上、ニトロベンゼン（1.20）やサリチル酸メチル（1.18）は下です。</p>
<p>サリチル酸メチルの後処理でも同じで、COOH をもつ未反応のサリチル酸だけが溶け、フェノール性 OH しかもたない生成物は溶けずに油滴として沈みます。</p>
<h4>ニトロ化・アセチル化・還元の操作</h4>
<ul><li><b>混酸</b>：濃硫酸が硝酸から OH を奪い、求電子剤 NO<sub>2</sub><sup>+</sup> をつくります（HNO<sub>3</sub> ＋ 2H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup> ＋ H<sub>3</sub>O<sup>+</sup> ＋ 2HSO<sub>4</sub><sup>−</sup>）。混合は大きく発熱するので、冷やしながら硝酸に硫酸を少しずつ加えます。</li>
<li><b>約 60℃</b>：NO<sub>2</sub> は環の電子を引いて2つ目の置換を遅くしますが、高温にするとジニトロ化まで進みます。</li>
<li><b>水を加えて冷やす（アセチルサリチル酸）</b>：生成物は冷水に溶けにくく結晶になり、余った無水酢酸は水と反応して酢酸になります。純度は FeCl<sub>3</sub>（フェノール性 OH をもつサリチル酸が残れば赤紫）で確かめ、温度による溶解度の差を使う再結晶で精製します。</li>
<li><b>Sn と濃塩酸</b>：ニトロベンゼン（淡黄色の油滴）が還元され、塩酸と塩をつくって水に溶けるアニリン塩酸塩になるので油滴が消えます。NaOH を加えると弱塩基のアニリンが遊離し、エーテルで抽出して取り出します。</li></ul>
<h4>界面重合と触媒の銅</h4>
<p>ナイロン66の界面重合では、アミンの N の非共有電子対が酸塩化物の C を攻撃するたびに HCl が出ます。HCl が残るとアミンが H<sup>+</sup> を受け取って −NH<sub>3</sub><sup>+</sup> になり、非共有電子対を失って攻撃できなくなるので、NaOH で中和します。メタノールの酸化に使う銅線は Cu → CuO → Cu と元に戻るので触媒です。</p>
<h4>試験での使い方</h4>
<ul><li>操作の理由は「何を測る・何を守る・何を残す」で考える</li>
<li>洗浄は NaHCO<sub>3</sub>（エステルを壊さず酸だけ除く）、上下は密度を比べる</li>
<li>温度条件は「副反応を防ぐ」（ジニトロ化、エーテル生成、ジアゾニウムの分解）が多い</li></ul>`
});

/* ================= yuki-k2 分子式と異性体 ================= */
const ISO = {
  4: [[4, []], [3, [[2, 1]]]],
  5: [[5, []], [4, [[2, 1]]], [3, [[2, 1], [2, 1]]]],
  6: [[6, []], [5, [[2, 1]]], [5, [[3, 1]]], [4, [[2, 1], [2, 1]]], [4, [[2, 1], [3, 1]]]],
  7: [[7, []], [6, [[2, 1]]], [6, [[3, 1]]], [5, [[2, 1], [2, 1]]], [5, [[3, 1], [3, 1]]], [5, [[2, 1], [3, 1]]], [5, [[2, 1], [4, 1]]], [5, [[3, 2]]], [4, [[2, 1], [2, 1], [3, 1]]]]
};
const ISON = { 4: ['ブタン', '2-メチルプロパン'], 5: ['ペンタン', '2-メチルブタン', '2,2-ジメチルプロパン'], 6: ['ヘキサン', '2-メチルペンタン', '3-メチルペンタン', '2,2-ジメチルブタン', '2,3-ジメチルブタン'] };
function skel(g, x, y, w, L, br, col, hi) {
  const d = Math.min(20, (w - 12) / Math.max(1, L - 1)), x0 = x - d * (L - 1) / 2, P = i => [x0 + i * d, y + (i % 2 ? -5 : 5)], used = {};
  for (let i = 0; i < L - 1; i++) { const a = P(i), b = P(i + 1); g.line(a[0], a[1], b[0], b[1], hi || col, 2.2); }
  for (let i = 0; i < L; i++) { const a = P(i); g.circle(a[0], a[1], 2.6, hi || col); }
  br.forEach(([p, len]) => {
    const ci = p - 1, a = P(ci), n = used[ci] = (used[ci] || 0) + 1, base = ci % 2 ? -1 : 1, dir = n === 1 ? base : -base;
    let q = [a[0], a[1] + dir * 14]; g.line(a[0], a[1], q[0], q[1], col, 2.2); g.circle(q[0], q[1], 2.6, col);
    if (len > 1) { const r = [q[0] + 9, q[1] + dir * 8]; g.line(q[0], q[1], r[0], r[1], col, 2.2); g.circle(r[0], r[1], 2.6, col); }
  });
}
PDEEP.add('yuki-k2', {
  t: '異性体の数はなぜその数になるのか ― 数え方・不飽和度・不斉炭素の根拠',
  sims: [{
    h: 270, cap: '主鎖（色つき）を1つずつ短くし、余った炭素を枝として「重ならない位置」につけていく。炭素数が増えると数は急に増え、C<sub>20</sub> では 36 万種類を超える。',
    params: [{ k: 'n', l: '炭素数 $n$', min: 4, max: 7, step: 1, v: 6 }],
    draw(g) {
      const { W, H, c, p } = g, list = ISO[p.n], names = ISON[p.n], cols = p.n === 6 ? 2 : p.n === 7 ? 3 : list.length, rows = Math.ceil(list.length / cols);
      rt(g, `C${p.n}H${2 * p.n + 2} の構造異性体：${list.length} 種類`, W / 2, 16, { size: 14, b: 1 });
      const top = 32, ah = H - top - 40, cw = (W - 8) / cols, rh = ah / rows, shown = Math.floor(g.t / .8) % (list.length + 3);
      list.forEach((it, i) => {
        if (i >= shown && shown < list.length) return;
        const cx = 4 + cw * (i % cols) + cw / 2, cy = top + rh * Math.floor(i / cols) + rh * (names ? .38 : .5);
        skel(g, cx, cy, cw - 10, it[0], it[1], c.mut, c.fc);
        if (names) rt(g, names[i], cx, cy + Math.min(30, rh * .45), { size: 11, col: c.ink });
        else rt(g, String(i + 1), cx - cw / 2 + 10, cy - rh * .3, { size: 11, col: c.mut });
      });
      rt(g, 'C4 2・C5 3・C6 5・C7 9・C8 18・C10 75・C20 366319', W / 2, H - 14, { size: 11, col: c.mut });
    }
  }, {
    h: 240, cap: '乳酸の中心炭素には OH・COOH・CH<sub>3</sub>・H の4つの違う基がつく。右は鏡に映した像。どう回しても左と重ならない（鏡像異性体）。数字は CIP 則の優先順位。',
    draw(g) {
      const { W, H, c } = g, sub = [['OH', [1, 1, 1], c.ng, 1], ['COOH', [-1, -1, 1], c.a2, 2], ['CH3', [-1, 1, -1], c.mut, 3], ['H', [1, -1, -1], c.line, 4]];
      const th = g.t * .7, R = 46, r3 = Math.sqrt(3);
      const rot = v => [(v[0] * Math.cos(th) + v[2] * Math.sin(th)) / r3, v[1] / r3, (-v[0] * Math.sin(th) + v[2] * Math.cos(th)) / r3];
      const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const mol = (cx, mir) => {
        const at = sub.map(s => { const v = rot(s[1]); if (mir) v[0] = -v[0]; return { s, v }; });
        const chi = dot(crs(at[0].v, at[1].v), at[3].v) > 0 ? 'R' : 'S';
        at.sort((a, b) => a.v[2] - b.v[2]);
        const C = [cx, H / 2 - 4];
        const drawAt = q => { const x = C[0] + q.v[0] * R * 1.4, y = C[1] - q.v[1] * R * 1.4, rr = 17 + q.v[2] * 3; g.line(C[0], C[1], x, y, c.ink, 2); g.circle(x, y, rr, q.s[2], c.ink, 1); rt(g, q.s[0], x, y, { size: 11, b: 1, col: q.s[0] === 'H' || q.s[0] === 'CH3' ? '#111' : '#fff' }); g.text(String(q.s[3]), x + rr - 2, y - rr + 4, { size: 11, col: c.acc, b: 1 }); };
        at.filter(q => q.v[2] < 0).forEach(drawAt); g.circle(C[0], C[1], 9, c.ink); rt(g, 'C', C[0], C[1], { size: 11, col: c.bg, b: 1 }); at.filter(q => q.v[2] >= 0).forEach(drawAt);
        rt(g, `(${chi}) 体`, cx, H - 14, { size: 13, b: 1, col: c.fc });
      };
      mol(W * .26, false); mol(W * .74, true);
      g.line(W / 2, 20, W / 2, H - 30, c.mut, 1.5, [5, 4]); rt(g, '鏡', W / 2, 12, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>構造異性体は「主鎖を短くして枝を置く」で数える</h4>
<p>アルカンの異性体は、最も長い炭素鎖（主鎖）を決め、主鎖を1つずつ短くして余りを枝にします。そのとき<b>主鎖がもっと長くとれる置き方</b>（端に CH<sub>3</sub> をつけるなど）と、<b>左右対称で同じになる置き方</b>を除くのがコツです。</p>
<sim0>
<div class="key">同じ構造を2回数えないための根拠は<b>分子の対称性</b>です。ペンタン CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> の H は、端・2番目・真ん中の3種類しかありません。だから H を1つ OH や Cl に置き換えた化合物は3種類です。「異なる環境の H の数＝一置換体の数」が、異性体を数えるときのいちばん強い道具です。</div>
<p>この方法で C<sub>5</sub>H<sub>12</sub>O のアルコールを数えると、ペンタン（H 3種）＋2-メチルブタン（H 4種）＋2,2-ジメチルプロパン（H 1種）で 8 種類。級で分けると第一級4、第二級3、第三級1です。エーテルは O で炭素を C<sub>1</sub>/C<sub>4</sub>、C<sub>2</sub>/C<sub>3</sub> に分け、C<sub>4</sub> のアルキル基4種、C<sub>3</sub> のアルキル基2種で 6 種類。C<sub>4</sub>H<sub>10</sub>O ならアルコール4＋エーテル3＝7 です。</p>
<p>芳香族も同じ考え方です。C<sub>9</sub>H<sub>12</sub> はベンゼン環＋炭素3個で、置換基1つ（プロピル、イソプロピル）で2、2つ（エチル＋メチルの o・m・p）で3、3つ（メチル3個の 1,2,3／1,2,4／1,3,5）で3、合計 8 種類です。</p>
<div class="uni"><b>数え上げの数学：</b> アルカンの異性体の数（1, 1, 1, 2, 3, 5, 9, 18, 35, 75…）に簡単な一般式はなく、炭素の木構造を「対称性で割って」数える<b>ポリアの数え上げ定理</b>（群論）で計算されます。高校では C<sub>7</sub> まで（9 種類）を手で数えられれば十分です。</div>
<h4>不飽和度：H がいくつ足りないか</h4>
<div class="eq">不飽和度 ＝ (2C ＋ 2 ＋ N − H − X) ÷ 2</div>
<p>炭素だけの鎖で H が最も多いのは C<sub>n</sub>H<sub>2n+2</sub> です。二重結合を1つつくる、または鎖の両端をつないで環にするたびに H が2個減ります。だから足りない H の数 ÷ 2 が「環＋π結合の数」になります。</p>
<ul><li>O は2本の結合で鎖の途中に割り込むだけなので、H の数を変えません（数えない）。</li>
<li>N は3本の結合をもつので、割り込むと枝が1本増え、H の上限が1つ増えます（＋N）。</li>
<li>ハロゲン X は H と同じ1本なので H として数えます。</li></ul>
<p>C<sub>7</sub>H<sub>8</sub>O は (14＋2−8)/2 ＝ 4。ベンゼン環（環1＋C=C 3）でちょうど4なので、残りは飽和です。三重結合は π結合2本なので2、C=O は1と数えます。</p>
<h4>シス・トランス異性体ができる理由</h4>
<p>C=C の π結合は、2つの炭素の p 軌道が<b>平行に重なって</b>できています。回転するとこの重なりが切れるので、回すには約 270 kJ/mol（π結合1本分）が必要で、室温では回りません。そのため、二重結合の両端の炭素に<b>それぞれ異なる2つの基</b>があるときだけ、形の違う2つの分子（シス・トランス）が区別できます。1-ペンテンや 2-メチル-2-ブテンは片側に同じ基が2つあるので異性体がありません。</p>
<h4>不斉炭素と鏡像異性体</h4>
<p>4つの異なる基がついた炭素（不斉炭素原子）をもつ分子は、鏡に映した像と重ね合わせられません。右手と左手の関係です。</p>
<sim1>
<div class="key">鏡像異性体は原子のつながりも、結合の長さ・角度もすべて同じなので、エネルギーが等しく、融点・沸点・密度・溶解度は一致します。違いが出るのは<b>相手もキラル（左右がある）なとき</b>だけです。偏光（ねじれた光）を回す向きや、酵素・受容体（L-アミノ酸でできたキラルなタンパク質）との相互作用が違うので、味や薬の効き方が変わります。</div>
<div class="uni"><b>R/S 表示（CIP 則）：</b> 不斉炭素につく原子を原子番号の大きい順に優先順位 1〜4 とし（同じなら次の原子で比べる）、順位4を奥に向けて 1→2→3 が時計回りなら R、反時計回りなら S。乳酸なら OH ＞ COOH ＞ CH<sub>3</sub> ＞ H です。</div>
<p>不斉炭素を探すときは、CH<sub>3</sub>・CH<sub>2</sub>（H が2個以上）や C=O・C=C の炭素（結合が4方向に分かれていない）を先に消し、残った C だけ4つの基を比べます。分子量 86 の A（例：アクリル酸メチル）と 93 のアニリンが 1:1 で反応し 179 になったなら、何もとれていないので<b>付加</b>です。このとき N は CH<sub>2</sub>=CH− の末端 C に付き、C<sub>6</sub>H<sub>5</sub>NHCH<sub>2</sub>CH<sub>2</sub>COOCH<sub>3</sub> は不斉炭素をもちません。</p>
<h4>試験での使い方</h4>
<ul><li>異性体の数：主鎖を短くしながら、H の種類（対称性）で一置換体を数える</li>
<li>まず不飽和度を出し、ベンゼン環（4）・C=O（1）・環（1）に割り振る</li>
<li>シス・トランス：C=C の両端とも「違う2つ」か確認。不斉炭素：4つとも違うか確認</li></ul>`
});

/* ================= yuki-k3 脂肪族の性質 ================= */
PDEEP.add('yuki-k3', {
  t: 'エタノールはなぜ沸点が高く、アルコールはなぜ中性なのか ― 分子間力と構造の根拠',
  sims: [{
    h: 280, cap: '同じ C<sub>2</sub>H<sub>6</sub>O でも、エタノール（左）は O−H…O の水素結合（点線）で分子どうしが引き合う。温度を上げると、ジメチルエーテル（右）は −24℃ で、エタノールは 78℃ でやっと気体になる。',
    params: [{ k: 'T', l: '温度', min: -60, max: 140, step: 2, v: 20, u: '℃' }],
    init(g) { const m = []; for (let s = 0; s < 2; s++) for (let i = 0; i < 9; i++) m.push({ s, x: Math.random(), y: .6 + Math.random() * .4, vx: Math.random() - .5, vy: Math.random() - .5, a: Math.random() * 6.3, w: Math.random() - .5 }); g.state.m = m; },
    draw(g) {
      const { W, c, p } = g, pw = (W - 18) / 2, ph = 150, top = 22, bp = [78, -24];
      for (let s = 0; s < 2; s++) {
        const x0 = 6 + s * (pw + 6), gas = p.T > bp[s];
        g.rect(x0, top, pw, ph, null, c.line);
        rt(g, (s ? 'ジメチルエーテル' : 'エタノール') + (gas ? '（気体）' : '（液体）'), x0 + pw / 2, 12, { size: 12, b: 1, col: gas ? c.acc : c.fc });
        const ms = g.state.m.filter(q => q.s === s), sp = gas ? 1.2 : .25, ylo = gas ? 0 : .55;
        ms.forEach(q => { q.x += q.vx * sp * g.dt; q.y += q.vy * sp * g.dt; q.a += q.w * g.dt * 2; if (q.x < .06 || q.x > .94) { q.vx *= -1; q.x = cl(q.x, .06, .94); } if (q.y < ylo + .06) { q.vy = Math.abs(q.vy); q.y = Math.max(q.y, ylo + .02); } if (q.y > .94) { q.vy = -Math.abs(q.vy); q.y = .94; } q.X = x0 + q.x * pw; q.Y = top + q.y * ph; });
        if (s === 0) ms.forEach(q => { q.oX = q.X + 8 * Math.cos(q.a); q.oY = q.Y + 8 * Math.sin(q.a); q.hX = q.oX + 7 * Math.cos(q.a + .9); q.hY = q.oY + 7 * Math.sin(q.a + .9); });
        if (s === 0) ms.forEach((q, i) => ms.forEach((r, j) => { if (i === j) return; const d = Math.hypot(q.hX - r.oX, q.hY - r.oY); if (d < 26) A(g, .5 + .5 * Math.sin(g.t * 7 + i + j), () => g.line(q.hX, q.hY, r.oX, r.oY, c.a2, 1.6, [3, 2])); }));
        ms.forEach(q => {
          if (s === 0) { g.circle(q.X, q.Y, 7, c.mut); g.circle(q.oX, q.oY, 5, c.ng); g.circle(q.hX, q.hY, 3, c.ink); }
          else { const dx = 9 * Math.cos(q.a), dy = 9 * Math.sin(q.a); g.circle(q.X - dx, q.Y - dy, 5.5, c.mut); g.circle(q.X + dx, q.Y + dy, 5.5, c.mut); g.circle(q.X, q.Y, 5, c.ng); }
        });
      }
      const items = [['プロパン 44', -42], ['ジメチルエーテル 46', -24], ['エタノール 46', 78], ['酢酸 60', 118]], X = v => 132 + (W - 142) * (v + 60) / 200;
      items.forEach((it, i) => { const y = 186 + i * 22; rt(g, it[0], 126, y + 6, { al: 'right', size: 11 }); g.rect(Math.min(X(0), X(it[1])), y, Math.abs(X(it[1]) - X(0)), 12, i >= 2 ? c.a2 : c.mut); g.text(it[1] + '℃', it[1] < 0 ? X(0) + 4 : X(it[1]) + 4, y + 10, { size: 11, al: 'left', col: c.mut }); });
      g.line(X(0), 182, X(0), 272, c.mut, 1); g.line(X(p.T), 180, X(p.T), 274, c.acc, 2, [4, 3]);
      g.text('沸点（数字は分子量）', W - 6, 182, { al: 'right', size: 11, col: c.mut });
    }
  }, {
    h: 230, cap: '直鎖アルカンの沸点は炭素数とともに上がる（分散力が分子の大きさに比例）。同じ C<sub>5</sub>H<sub>12</sub> でも枝分かれするほど球に近づき、接触面積が減って沸点が下がる。',
    params: [{ k: 'n', l: '炭素数', min: 1, max: 10, step: 1, v: 5 }],
    draw(g) {
      const { W, H, c, p } = g, bp = [-162, -89, -42, -0.5, 36, 69, 98, 126, 151, 174];
      const Ax = g.axes({ x: 36, y: 14, w: W - 50, h: H - 44, xmin: 0, xmax: 11, ymin: -180, ymax: 200, yl: '沸点 ℃' });
      g.text('炭素数', W - 14, H - 18, { al: 'right', size: 11, col: c.mut });
      [-100, 0, 100].forEach(v => { g.text(String(v), 32, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }); g.line(36, Ax.Y(v), W - 14, Ax.Y(v), c.line, .6, [2, 4]); });
      g.poly(bp.map((v, i) => [Ax.X(i + 1), Ax.Y(v)]), c.fc, 2);
      bp.forEach((v, i) => g.circle(Ax.X(i + 1), Ax.Y(v), 3.5, c.fc));
      [[28, '2-メチルブタン'], [9.5, '2,2-ジメチルプロパン']].forEach((q, i) => { g.circle(Ax.X(5), Ax.Y(q[0]), 4, c.acc); rt(g, q[1] + ' ' + q[0] + '℃', Ax.X(5) + 8, Ax.Y(q[0]) + 10 + i * 12, { al: 'left', size: 11, col: c.acc }); });
      const x = Ax.X(p.n), y = Ax.Y(bp[p.n - 1]); g.circle(x, y, 7 + 2 * Math.sin(g.t * 4), null, c.ng, 2);
      rt(g, `C${p.n}H${2 * p.n + 2}　沸点 ${bp[p.n - 1]}℃`, W - 14, 26, { al: 'right', size: 13, b: 1 });
      rt(g, '室温（25℃）', W - 16, Ax.Y(25) - 7, { al: 'right', size: 11, col: c.mut }); g.line(36, Ax.Y(25), W - 14, Ax.Y(25), c.mut, 1, [6, 3]);
    }
  }],
  b: `
<h4>沸点を決める3つの分子間力</h4>
<p>沸騰とは、液体の中で引き合っている分子が引き離されて気体になることです。引き合う力が強いほど、高い温度（大きな運動エネルギー）が必要です。</p>
<ol><li><b>分散力（ロンドン力）</b>：電子雲の瞬間的なかたよりどうしの引力。すべての分子にあり、分子が大きく、接触面積が広いほど強い。</li>
<li><b>双極子間の引力</b>：C=O や C−O−C のように極性のある結合をもつ分子どうし。</li>
<li><b>水素結合</b>：O−H や N−H の H と、別の分子の O・N の非共有電子対の間の強い引力（結合1本 約 20 kJ/mol）。</li></ol>
<sim0>
<div class="key">エタノール C<sub>2</sub>H<sub>5</sub>OH とジメチルエーテル CH<sub>3</sub>OCH<sub>3</sub> は分子式も分子量も同じです。違いは<b>O−H をもつかどうか</b>だけ。O は電気陰性度が大きく（3.4、H は 2.2）、O−H の H はほぼ裸の陽子のように＋に帯びて、隣の分子の O の非共有電子対に強く引かれます。エーテルの H はすべて C についていて、この引力がありません。だから沸点が 78℃ と −24℃ ほども違います。</div>
<p>カルボン酸の沸点がさらに高いのは、2分子が C=O…H−O の水素結合<b>2本</b>で環をつくり（二量体）、見かけの分子量が2倍になるからです。酢酸は気体中でもかなり二量体のままです。</p>
<h4>炭素数と枝分かれ</h4>
<sim1>
<p>アルカンには分散力しかありません。分散力は電子の数（分子の大きさ）とともに強くなるので、炭素数が増えると沸点が上がります。C<sub>1</sub>〜C<sub>4</sub> は室温で気体、C<sub>5</sub> 以上は液体です。同じ炭素数なら、枝分かれが多いほど分子が球に近く、隣の分子と触れ合う面積が小さいので沸点が下がります。</p>
<h4>水に溶けるアルコール、溶けないアルコール</h4>
<p>OH は水と水素結合をつくる<b>親水基</b>、炭化水素の部分は水をはじく<b>疎水基</b>です。炭素数3まではOHの効果が勝って水と任意の割合で混ざり、ブタノールで一部だけ、それ以上はほとんど溶けません。</p>
<div class="uni"><b>疎水性の正体はエントロピー：</b> 炭化水素が水に入ると、そのまわりの水分子は水素結合を保とうとして、かご状に並ばされます。並びの自由度が減る（ΔS ＜ 0）ので $\\Delta G=\\Delta H-T\\Delta S$ が正になり、溶けにくくなります。油が水中で集まるのも、セッケンのミセルやタンパク質の折りたたみも、この<b>疎水効果</b>が原動力です。</div>
<h4>アルコールが中性で、カルボン酸が酸性の理由</h4>
<p>エタノールの pKa は約 16 で水（15.7）とほぼ同じなので、水溶液は中性です。H<sup>+</sup> が外れてできる C<sub>2</sub>H<sub>5</sub>O<sup>−</sup> は、負電荷が O 1個に集中し、しかもアルキル基が電子を押しこむ（誘起効果）ので不安定です。カルボン酸イオン RCOO<sup>−</sup> は負電荷が2つの O に共鳴で等しく分かれる（C−O の長さも2本とも同じになる）ので安定で、pKa は約 5 です。</p>
<h4>酸化のされ方が級で決まる理由</h4>
<p>アルコールの酸化は、OH の H と、OH がついた C の H を1個ずつ取り去って C=O をつくる反応です。</p>
<ul><li>第一級 RCH<sub>2</sub>OH：C に H が2個 → アルデヒド RCHO（まだ H が残る）→ カルボン酸</li>
<li>第二級 R<sub>2</sub>CHOH：H が1個 → ケトン。ケトンの C にはもう H がない</li>
<li>第三級 R<sub>3</sub>COH：その C に H がない → 酸化されにくい</li></ul>
<p>ケトンのアセトンに還元性がないのも同じ理由です。ホルマリンはホルムアルデヒド（約 37%）の水溶液です。</p>
<h4>形と結合の長さ</h4>
<p>C−C（154 pm）＞ C=C（134 pm）＞ C≡C（120 pm）。核の間に共有される電子が多いほど、2つの原子核を強く引き寄せて短くなります。ベンゼンの結合（140 pm）はその中間です。</p>
<div class="uni"><b>混成軌道：</b> 単結合だけの C は sp<sup>3</sup> 混成で正四面体（109.5°）、二重結合の C は sp<sup>2</sup> で平面三角形（120°）、三重結合の C は sp で直線（180°）。エチレンでは π結合の p 軌道を平行に重ねるため、6原子すべてが同一平面に固定されます。</div>
<h4>ビニルアルコールが存在できない理由</h4>
<p>CH<sub>2</sub>=CH−OH は、H が O から C へ移ってすぐアセトアルデヒド CH<sub>3</sub>CHO になります（ケト・エノール互変異性）。C=C ＋ O−H より、C=O ＋ C−H の組み合わせのほうが結合エネルギーの合計が大きく、数十 kJ/mol 安定だからです。ポリビニルアルコールを酢酸ビニル経由でつくるのはこのためです。</p>
<h4>マレイン酸とフマル酸</h4>
<p>シス形のマレイン酸は2つの COOH が同じ側にあり、極性が打ち消されないので水に溶けやすく、COOH どうしが近いので加熱で脱水して無水マレイン酸になります。トランス形のフマル酸は対称で、分子どうしが水素結合で規則正しく並ぶので融点が高く（約 300℃で昇華、マレイン酸は 133℃）、分子内で脱水できません。</p>
<p>エステルは O−H をもたず水素結合の供与体にならないので、水に溶けにくく沸点も低めです。小さいエステルは揮発して果実のような香りを出します。</p>
<h4>試験での使い方</h4>
<ul><li>沸点比較：①水素結合（OH, NH, COOH）の有無 → ②分子量 → ③枝分かれ（多いほど低い）</li>
<li>水溶性：親水基と疎水基の大きさの比べ合い</li>
<li>酸化：OH のついた C の H の数（2・1・0）で生成物が決まる</li></ul>`
});

/* ================= yuki-k4 芳香族の性質 ================= */
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
PDEEP.add('yuki-k4', {
  t: 'ベンゼンはなぜ付加でなく置換を起こし、フェノールはなぜ酸性なのか',
  sims: [{
    h: 250, cap: 'フェノキシドイオンの共鳴。O の負電荷は曲がった矢印のように環へ流れ込み、オルト位・パラ位の炭素にも分かれる（赤丸）。エトキシドイオンでは負電荷が O 1個に閉じこめられる。',
    draw(g) {
      const { W, H, c } = g, s = stp(g, 2.4, 4), i = s.i, pr = ease((s.f - .45) * 2.5), cx = 100, cy = 140, r = 40;
      const DB = [[1, 3, 5], [1, 3], [1, 4], [2, 4]], NEG = ['O', 5, 3, 1];
      const v = ring(g, cx, cy, r, { db: DB[i] }), O = [cx, cy - r - 34];
      bd(g, v[0][0], v[0][1], O[0], O[1], { n: i ? 2 : 1, s2: 10 });
      rt(g, 'O', O[0], O[1], { size: 16, b: 1 });
      const neg = NEG[i], np = neg === 'O' ? [O[0] + 14, O[1] - 8] : [v[neg][0] + (v[neg][0] - cx) * .45, v[neg][1] + (v[neg][1] - cy) * .45];
      g.circle(np[0], np[1], 10, null, c.ng, 2); rt(g, '−', np[0], np[1], { size: 15, b: 1, col: c.ng });
      if (i === 0) { ca(g, O[0] - 12, O[1] + 2, O[0] - 6, (O[1] + v[0][1]) / 2, -.9, c.ng, pr); const m = mid(v[5], v[0]); ca(g, m[0] - 3, m[1] + 4, v[5][0] + 4, v[5][1] + 6, .9, c.ng, pr - .2); }
      if (i === 1) { const m = mid(v[4], v[5]); ca(g, v[5][0] - 6, v[5][1] - 4, m[0] - 6, m[1], .9, c.ng, pr); const m2 = mid(v[3], v[4]); ca(g, m2[0] + 2, m2[1] - 4, v[3][0] - 2, v[3][1] - 6, .8, c.ng, pr - .2); }
      if (i === 2) { const m = mid(v[2], v[3]); ca(g, v[3][0], v[3][1] + 6, m[0] + 6, m[1] + 4, .9, c.ng, pr); const m2 = mid(v[1], v[2]); ca(g, m2[0] - 4, m2[1], v[1][0] - 4, v[1][1] + 4, .8, c.ng, pr - .2); }
      rt(g, ['構造 I：O に負電荷', '構造 II：オルト位へ', '構造 III：パラ位へ', '構造 IV：もう一方のオルト位へ'][i], cx, 16, { size: 12, b: 1, col: c.fc });
      for (let k = 0; k < 4; k++) g.circle(cx - 24 + k * 16, 34, 4, k === i ? c.fc : c.line);
      const ex = W - 70; rt(g, 'エトキシド', ex, 60, { size: 12, b: 1, col: c.fc });
      rt(g, 'CH3−CH2−O', ex - 6, 110, { size: 14, b: 1 }); g.circle(ex + 52, 100, 10, null, c.ng, 2); rt(g, '−', ex + 52, 100, { size: 15, b: 1, col: c.ng });
      rt(g, '電荷の逃げ場なし', ex, 140, { size: 11, col: c.mut });
      rt(g, 'pKa　フェノール 10.0', ex, 186, { size: 12 }); rt(g, 'エタノール 16', ex + 18, 204, { size: 12 });
      rt(g, '→ 約 10^6 倍強い酸', ex, 226, { size: 12, b: 1, col: c.acc });
    }
  }, {
    h: 280, cap: '臭素化の機構とエネルギー。σ錯体（陽イオン中間体）から H<sup>+</sup> が抜ければ芳香族性が戻って安定（置換）。Br<sup>−</sup> が付加すると芳香族性を失ったままでエネルギーが高い（点線）。',
    draw(g) {
      const { W, H, c } = g, s = stp(g, 2.6, 4), i = s.i, pr = ease((s.f - .3) * 2), cx = 70, cy = 90, r = 30;
      const tt = ['① π電子が Br^+ を攻撃', '② σ錯体：＋ が環に分散', '③ 塩基が H^+ を引き抜く', '④ 芳香族性が回復（置換）'];
      rt(g, tt[i], W / 2, 14, { size: 12, b: 1, col: c.fc });
      if (i === 0) { const v = ring(g, cx, cy, r, { db: [1, 3, 5] }); rt(g, 'Br^+', cx + 70, 40, { size: 15, b: 1, col: c.acc }); rt(g, '（Br2 ＋ FeBr3 から）', cx + 70, 58, { size: 11, col: c.mut }); const m = mid(v[5], v[0]); ca(g, m[0] + 2, m[1] + 2, cx + 56, 42, -.5, c.ng, pr); }
      else if (i < 3) {
        const v = ring(g, cx, cy, r, {}); const k = g.ctx; k.save(); k.strokeStyle = c.ink; k.setLineDash([3, 3]); k.lineWidth = 1.5; k.beginPath(); k.arc(cx, cy, r * .6, -PI / 6, 7 * PI / 6); k.stroke(); k.restore();
        rt(g, '+', cx, cy + 4, { size: 16, b: 1, col: c.acc });
        [1, 3, 5].forEach((j, n) => A(g, .5 + .5 * Math.sin(g.t * 5 + n * 2), () => rt(g, 'δ+', v[j][0] + (v[j][0] - cx) * .5, v[j][1] + (v[j][1] - cy) * .5, { size: 11, col: c.acc, b: 1 })));
        const Hp = [v[0][0] - 20, v[0][1] - 24], Bp = [v[0][0] + 22, v[0][1] - 24]; bd(g, v[0][0], v[0][1], Hp[0], Hp[1], { s2: 7 }); bd(g, v[0][0], v[0][1], Bp[0], Bp[1], { s2: 9 }); rt(g, 'H', Hp[0], Hp[1], { size: 14, b: 1 }); rt(g, 'Br', Bp[0] + 2, Bp[1], { size: 14, b: 1 });
        if (i === 2) { rt(g, 'FeBr4^−', cx + 90, 30, { size: 13, b: 1, col: c.a2 }); ca(g, cx + 64, 32, Hp[0] + 8, Hp[1] - 6, .3, c.ng, pr); const m = mid(v[0], Hp); ca(g, m[0] - 4, m[1] + 2, cx - 6, cy - 12, .6, c.ng, pr - .2); }
        else rt(g, 'σ錯体（芳香族性を失った中間体）', cx + 150, 112, { size: 11, col: c.mut });
      } else { const v = ring(g, cx, cy, r, { db: [1, 3, 5] }); bd(g, v[0][0], v[0][1], v[0][0], v[0][1] - 22, { s2: 8 }); rt(g, 'Br', v[0][0], v[0][1] - 30, { size: 14, b: 1 }); rt(g, '＋ HBr ＋ FeBr3', cx + 96, 80, { size: 13 }); rt(g, '6π電子の環がもとどおり', cx + 96, 100, { size: 11, col: c.ok, b: 1 }); }
      // エネルギー図
      const y0 = 236, sc = 1.1, xs = [24, 70, 120, 165, 200, 250, W - 20];
      const E = [0, 62, 40, 50, -12], X = [xs[0], xs[1] + 10, xs[3] - 10, xs[4] + 10, xs[6]];
      const path = []; for (let k = 0; k < 4; k++) for (let t = 0; t <= 1.001; t += .05) { const u = (1 - Math.cos(PI * t)) / 2; path.push([lerp(X[k], X[k + 1], t), y0 - sc * lerp(E[k], E[k + 1], u)]); }
      g.line(20, y0 + 16, 20, 150, c.mut, 1); g.text('E', 24, 156, { size: 11, col: c.mut });
      const add = []; for (let t = 0; t <= 1.001; t += .05) { const u = (1 - Math.cos(PI * t)) / 2; add.push([lerp(X[2], X[4], t), y0 - sc * lerp(40, 20, u) - 14 * Math.sin(PI * t)]); }
      g.poly(add, c.ng, 1.5, null, [4, 3]); g.poly(path, c.fc, 2.2);
      rt(g, '付加：生成物が高い', X[4] - 4, y0 - sc * 20 - 10, { al: 'right', size: 11, col: c.ng }); rt(g, '置換', X[4] - 4, y0 + 22, { al: 'right', size: 11, col: c.fc, b: 1 }); rt(g, 'σ錯体', X[2], y0 - sc * 40 + 14, { size: 11, col: c.mut });
      const q = [0, .3, .62, 1][i] + s.f * [.3, .32, .38, 0][i], idx = Math.min(path.length - 1, Math.floor(q * (path.length - 1)));
      g.circle(path[idx][0], path[idx][1], 6, c.acc);
    }
  }, {
    h: 250, cap: 'フロストの円：正多角形を頂点を下にして円に内接させると、頂点の高さがπ軌道のエネルギーになる（点線より下が結合性）。電子が 4<i>n</i>+2 個のとき結合性軌道がちょうど満員になり安定（芳香族）。',
    params: [{ k: 'n', l: '環の員数', min: 3, max: 8, step: 1, v: 6 }, { k: 'e', l: 'π電子の数', min: 2, max: 10, step: 1, v: 6 }],
    draw(g) {
      const { W, H, c, p } = g, n = p.n, e = Math.min(p.e, 2 * n), cx = 96, cy = 128, R = 78;
      g.circle(cx, cy, R, null, c.line, 1); g.line(8, cy, cx + R + 20, cy, c.mut, 1, [4, 4]); rt(g, '非結合', cx + R + 18, cy - 9, { al: 'right', size: 11, col: c.mut });
      const lv = []; for (let k = 0; k < n; k++) { const a = PI / 2 + 2 * PI * k / n; lv.push({ x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) }); }
      g.poly(lv.concat([lv[0]]).map(q => [q.x, q.y]), c.mut, 1);
      const order = lv.map((q, k) => k).sort((a, b) => lv[b].y - lv[a].y || lv[a].x - lv[b].x);
      const grp = []; order.forEach(k => { const l = grp[grp.length - 1]; if (l && Math.abs(lv[l[0]].y - lv[k].y) < 1) l.push(k); else grp.push([k]); });
      const el = lv.map(() => 0); let left = e;
      grp.forEach(gr => { for (const k of gr) if (left > 0) { el[k]++; left--; } for (const k of gr) if (left > 0) { el[k]++; left--; } });
      lv.forEach((q, k) => { g.line(q.x - 13, q.y, q.x + 13, q.y, c.ink, 2.5); if (el[k] >= 1) g.arrow(q.x - 4, q.y + 7, q.x - 4, q.y - 9, c.fc, 1.8); if (el[k] === 2) g.arrow(q.x + 4, q.y - 9, q.x + 4, q.y + 7, c.fc, 1.8); });
      let half = false; grp.forEach(gr => { const s = gr.reduce((a, k) => a + el[k], 0); if (s > 0 && s < 2 * gr.length) half = true; });
      const arom = !half && e % 4 === 2, anti = half && e % 4 === 0 && e % 2 === 0;
      const ex = { '6,6': 'ベンゼン', '5,6': 'シクロペンタジエニル陰イオン', '7,6': 'トロピリウムイオン', '3,2': 'シクロプロペニル陽イオン', '4,4': 'シクロブタジエン', '8,8': 'シクロオクタテトラエン', '8,10': 'シクロオクタテトラエン2価陰イオン', '5,4': 'シクロペンタジエニル陽イオン', '4,2': 'シクロブタジエン2価陽イオン', '4,6': 'シクロブタジエン2価陰イオン' }[n + ',' + e];
      const tx = W - 8;
      rt(g, `${n} 員環・π電子 ${e} 個`, tx, 30, { al: 'right', size: 13, b: 1 });
      rt(g, arom ? '芳香族（4n+2・閉殻）' : anti ? '反芳香族（4n・不対電子）' : half ? '不対電子あり（ラジカル）' : '閉殻だが 4n+2 でない', tx, 54, { al: 'right', size: 12, b: 1, col: arom ? c.ok : c.ng });
      if (ex) rt(g, ex, tx, 76, { al: 'right', size: 11, col: c.mut });
      if (p.e > 2 * n) rt(g, '電子は最大 ' + 2 * n + ' 個', tx, 98, { al: 'right', size: 11, col: c.ng });
    }
  }],
  b: `
<h4>ベンゼンの構造：6本の結合がすべて同じ</h4>
<p>ベンゼン C<sub>6</sub>H<sub>6</sub> は正六角形の平面分子で、C−C の長さはすべて 140 pm（単結合 154 と二重結合 134 の中間）です。「単結合と二重結合が交互」の構造式（ケクレ構造）は2通り書けますが、実際の分子はどちらでもなく、6個の π電子が環全体に均等に広がった状態です。</p>
<div class="key">広がった電子は安定です。シクロヘキセン（C=C 1個）に H<sub>2</sub> を付加すると 120 kJ/mol の発熱なので、C=C が3個なら 360 kJ/mol のはずが、ベンゼンでは実測 208 kJ/mol しか出ません。差の<b>約 150 kJ/mol</b> がベンゼンの特別な安定化（共鳴エネルギー）です。ベンゼンが臭素水を脱色しない（付加しにくい）のは、付加するとこの安定化を失うからです。</div>
<div class="uni"><b>ヒュッケル則：</b> 平面の環状共役系で π電子が <b>4<i>n</i>＋2 個</b>（2, 6, 10…）のとき特別に安定（芳香族）、4<i>n</i> 個のとき逆に不安定（反芳香族）になります。分子軌道法で π軌道のエネルギーを求めると、正多角形を円に内接させた頂点の高さになります。6員環なら結合性軌道が3つで、6個の電子でちょうど満員になります。
<sim2>
シクロペンタジエニル陰イオン（5員環・6電子）やトロピリウムイオン（7員環・6電子）も芳香族です。シクロブタジエン（4電子）は不対電子が残り、きわめて不安定です。</div>
<h4>付加ではなく置換が起こる理由</h4>
<p>ベンゼンの反応の多く（ニトロ化、スルホン化、ハロゲン化）は、陽イオン（求電子剤）が π電子を攻撃する<b>求電子置換反応</b>です。</p>
<sim1>
<div class="key">① 求電子剤 E<sup>+</sup> が π電子を受け取って結合し、陽イオンの中間体（<b>σ錯体</b>）ができる。このとき1つの C が sp<sup>3</sup> になり、芳香族性はいったん失われる（ここが遅い段階）。<br>② 次に、陰イオンが付加すれば芳香族性は失われたまま。H<sup>+</sup> が外れれば 6π電子の環が戻って約 150 kJ/mol 得をする。だから<b>H<sup>+</sup> が外れる＝置換</b>の道に進みます。</div>
<p>Fe（実際は FeBr<sub>3</sub>・FeCl<sub>3</sub>）は Br<sub>2</sub> の電子を引きつけて Br<sup>δ+</sup>−Br−FeBr<sub>3</sub><sup>δ−</sup> と分極させ、強い求電子剤をつくる<b>ルイス酸</b>です。混酸のニトロ化では NO<sub>2</sub><sup>+</sup>、スルホン化では SO<sub>3</sub> が求電子剤です。</p>
<p>一方、光を当てた Cl<sub>2</sub> は Cl 原子（ラジカル）に分かれ、ラジカルは陽イオンとは違う道で次々と付加し、ヘキサクロロシクロヘキサンができます。トルエンに光と Cl<sub>2</sub> なら、側鎖の CH<sub>3</sub> の H が置換されます。H が抜けたあとのベンジルラジカルが環との共鳴で安定だからです。</p>
<h4>フェノールが酸性で、アルコールが中性の理由</h4>
<sim0>
<p>酸の強さは「H<sup>+</sup> が外れたあとの陰イオンがどれだけ安定か」で決まります。フェノキシドイオンは O の負電荷が環のオルト位・パラ位に共鳴で分散するので安定で、pKa は 10。エトキシドイオンは負電荷が O に閉じこめられ pKa は 16 です。差の 6 は、酸の強さで 10<sup>6</sup> 倍に相当します。</p>
<p>カルボン酸（pKa 約 4〜5）は負電荷が<b>電気陰性度の大きい O 2個</b>に等しく分かれるので、炭素に分かれるフェノキシドより安定で、より強い酸です。ピクリン酸（2,4,6-トリニトロフェノール、pKa 0.4）はオルト・パラ位の NO<sub>2</sub> が負電荷をさらに引き取るので（誘起効果＋共鳴効果）、強酸並みです。ベンゼンスルホン酸（pKa 約 −3）は負電荷が3つの O に分かれ、塩酸に近い強酸です。</p>
<h4>アニリンが弱い塩基で、アミドが中性の理由</h4>
<p>アニリンの N の非共有電子対は環に共鳴で引き込まれているので、H<sup>+</sup> を受け取る力がアンモニアより弱く（共役酸の pKa：アニリン 4.6、アンモニア 9.3）、弱塩基です。それでも塩酸とは塩をつくって溶けます。アセトアニリド（アミド）では非共有電子対が C=O 側に強く引き込まれ、塩基性をほぼ示しません。</p>
<h4>そのほかの「なぜ」</h4>
<ul><li><b>側鎖の酸化</b>：ベンゼン環の隣の C−H（ベンジル位）は、切れたあとのラジカルが共鳴で安定なので切れやすく、KMnO<sub>4</sub> で側鎖の長さによらず COOH になります。</li>
<li><b>酸無水物</b>：COOH がオルト位にあるフタル酸だけが、ひずみの少ない五員環をつくって脱水できます。</li>
<li><b>ジアゾニウム塩を冷やす</b>：N<sub>2</sub> はきわめて安定な分子で、気体として逃げる（エントロピー増大）ので脱離しやすく、5℃以上ではすぐ N<sub>2</sub> を出してフェノールになります。</li>
<li><b>コルベ・シュミット反応</b>：フェノキシドは電子豊富で、弱い求電子剤の CO<sub>2</sub> とも高温・高圧で反応します。生じたサリチル酸ナトリウムを、より強い酸の希硫酸で遊離させます。</li>
<li><b>アニリンの変色</b>：N が環の電子を押しこむので酸化されやすく、空気中で褐色に変わります。</li></ul>
<h4>試験での使い方</h4>
<ul><li>付加か置換か：芳香族性を保てる道（置換）が選ばれる。例外は光による塩素の付加と、Ni 触媒の水素付加</li>
<li>酸の強さ：陰イオンの電荷が「何個の、どんな原子に」分散するかで比べる</li>
<li>塩基性：N の非共有電子対が共鳴で使われていると弱い（アミン ＞ アニリン ≫ アミド）</li></ul>`
});

/* ================= yuki-k5 法則と分析 ================= */
PDEEP.add('yuki-k5', {
  t: '経験則にも理由がある ― マルコフニコフ則・ザイツェフ則・配向性・元素分析',
  sims: [{
    h: 280, cap: 'H<sup>+</sup> が付いた直後にできる陽イオン（カルボカチオン）は、＋の炭素にアルキル基が多くつくほど安定。安定な陽イオンへ向かう道ほど山（活性化エネルギー）が低く、そちらの生成物が主になる。',
    params: [{ k: 's', l: 'アルケン', min: 1, max: 2, step: 1, v: 1 }],
    draw(g) {
      const { W, H, c, p } = g, pro = p.s === 1;
      rt(g, pro ? 'CH2=CH−CH3 ＋ HCl' : 'CH2=C(CH3)2 ＋ HCl', W / 2, 14, { size: 14, b: 1 });
      const y0 = 200, X = [26, 80, 130, 200, W - 26], Ea = [0, 52, 30, 52, -30], Eb = [0, 92, 76, 84, -24], sc = 1.3;
      const path = E => { const pts = []; for (let k = 0; k < 4; k++) for (let t = 0; t <= 1.001; t += .05) { const u = (1 - Math.cos(PI * t)) / 2; pts.push([lerp(X[k], X[k + 1], t), y0 - sc * lerp(E[k], E[k + 1], u)]); } return pts; };
      const pa = path(Ea), pb = path(Eb); g.poly(pb, c.ng, 1.6, null, [5, 4]); g.poly(pa, c.ok, 2.4);
      g.line(14, y0 + 30, 14, 40, c.mut, 1); g.text('E', 18, 46, { size: 11, col: c.mut });
      rt(g, pro ? 'CH3−C^+H−CH3' : '(CH3)3C^+', X[2], y0 - sc * Ea[2] + 16, { size: 12, b: 1, col: c.ok });
      rt(g, pro ? '第二級（C 2個が押す）' : '第三級（C 3個が押す）', X[2], y0 - sc * Ea[2] + 32, { size: 11, col: c.ok });
      rt(g, pro ? '^+CH2−CH2−CH3' : '^+CH2−CH(CH3)2', X[2] + 8, y0 - sc * Eb[2] - 12, { size: 12, b: 1, col: c.ng });
      rt(g, '第一級（不安定）', X[2] + 8, y0 - sc * Eb[2] - 28, { size: 11, col: c.ng });
      rt(g, pro ? '2-クロロプロパン（主）' : '2-クロロ-2-メチルプロパン（主）', W - 10, y0 + 46, { al: 'right', size: 11, b: 1, col: c.ok });
      const f = (g.t * .25) % 1, idx = Math.floor(f * (pa.length - 1)); g.circle(pa[idx][0], pa[idx][1], 6, c.acc);
      rt(g, 'H が多い C に H が付く ＝ ＋ がアルキル基の多い C に残る', W / 2, H - 6, { size: 11, col: c.mut });
    }
  }, {
    h: 250, cap: 'ベンゼン環に置換基があるとき、E<sup>+</sup> がどの位置を攻撃するかで σ錯体の共鳴構造が変わる。オルト・パラ攻撃では＋が置換基のついた炭素（★）に来る構造がある。OH ならそこを O の電子対が安定化し、NO<sub>2</sub> なら＋どうしが隣り合って不安定になる。',
    params: [{ k: 'sub', l: '置換基', min: 1, max: 2, step: 1, v: 1 }, { k: 'pos', l: '攻撃位置', min: 1, max: 3, step: 1, v: 3 }],
    draw(g) {
      const { W, H, c, p } = g, a = p.pos, don = p.sub === 1, r = 25, cy = 112, hl = Math.floor(g.t / 1.2) % 3;
      rt(g, `${don ? '−OH（電子を押す）' : '−NO2（電子を引く）'} に ${['オルト', 'メタ', 'パラ'][a - 1]} 位攻撃`, W / 2, 14, { size: 13, b: 1, col: c.fc });
      let ipso = false;
      [1, 3, 5].forEach((d, k) => {
        const cx = W * (k * 2 + 1) / 6, pp = (a + d) % 6, M6 = x => ((x % 6) + 6) % 6;
        const pairs = d === 1 ? [a + 2, a + 4] : d === 3 ? [a + 1, a + 4] : [a + 1, a + 3];
        const hit = pp === 0; if (hit) ipso = true;
        if (k === hl) A(g, .15, () => g.rect(cx - W / 6 + 3, 32, W / 3 - 6, 160, hit ? (don ? c.ok : c.ng) : c.fc));
        const v = ring(g, cx, cy, r, { db: pairs.map(M6) });
        bd(g, v[0][0], v[0][1], v[0][0], v[0][1] - 18, { s2: 8 }); rt(g, don ? 'OH' : 'NO2', v[0][0], v[0][1] - 26, { size: 12, b: 1 });
        const ag = Math.atan2(v[a][1] - cy, v[a][0] - cx); rt(g, 'E', cx + r * 1.6 * Math.cos(ag - .4), cy + r * 1.6 * Math.sin(ag - .4), { size: 12, b: 1, col: c.acc }); rt(g, 'H', cx + r * 1.6 * Math.cos(ag + .4), cy + r * 1.6 * Math.sin(ag + .4), { size: 11, col: c.mut });
        const px = v[pp][0] + (v[pp][0] - cx) * (hit ? -.35 : .45), py = v[pp][1] + (v[pp][1] - cy) * (hit ? -.35 : .45);
        rt(g, '+', px, py, { size: 16, b: 1, col: c.ng });
        if (hit) rt(g, '★', cx + 22, v[0][1] - 8, { size: 13, col: don ? c.ok : c.ng });
      });
      const msg = !ipso ? ['＋は置換基の炭素に来ない', don ? '安定化の助けがない → 不利' : '最悪の構造を避けられる → 相対的に有利（メタ）'] : don ? ['★：O の非共有電子対が＋を直接安定化', '4つ目の共鳴構造（O^+=C）→ 有利'] : ['★：＋の隣に N^+（δ+）→ 強く不安定', 'この位置は不利'];
      rt(g, msg[0], W / 2, 206, { size: 12, b: 1, col: ipso ? (don ? c.ok : c.ng) : c.ink }); rt(g, msg[1], W / 2, 226, { size: 12, col: c.mut });
    }
  }, {
    h: 240, cap: '<sup>1</sup>H-NMR の模式図。ピークの位置（化学シフト）は H のまわりの電子の少なさ、面積は H の数、分裂の本数は隣の炭素の H の数＋1（<i>n</i>+1 則）を表す。',
    params: [{ k: 'm', l: '化合物', min: 1, max: 3, step: 1, v: 1 }],
    draw(g) {
      const { W, H, c, p } = g, D = [
        ['エタノール CH3CH2OH', [[1.2, 3, 3, 'CH3：隣に H 2個 → 三重線'], [3.7, 2, 4, 'CH2：隣に H 3個 → 四重線（O の隣で低磁場）'], [2.6, 1, 1, 'OH：すばやく交換して一重線']]],
        ['ジメチルエーテル CH3OCH3', [[3.3, 6, 1, '2つの CH3 は同じ環境 → 1本だけ']]],
        ['酢酸 CH3COOH', [[2.1, 3, 1, 'CH3：隣の C に H なし → 一重線'], [11.5, 1, 1, 'COOH：電子が強く引かれ 11 ppm 付近']]]][p.m - 1];
      const x0 = 16, w = W - 32, base = H - 40, X = d => x0 + (13 - d) / 13 * w, hl = Math.floor(g.t / 2) % D[1].length;
      rt(g, D[0], W / 2, 14, { size: 13, b: 1 });
      g.line(x0, base, x0 + w, base, c.mut, 1); for (let d = 0; d <= 12; d += 2) { g.line(X(d), base, X(d), base + 4, c.mut, 1); g.text(String(d), X(d), base + 16, { al: 'center', size: 11, col: c.mut }); }
      g.text('ppm', x0 + w, base + 30, { al: 'right', size: 11, col: c.mut }); g.text('← 低磁場（電子が少ない H）', x0, base + 30, { size: 11, col: c.mut });
      const pas = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]];
      D[1].forEach((pk, i) => { const [d, nH, m] = pk, co = pas[m - 1], col = i === hl ? c.acc : c.fc;
        co.forEach((q, j) => { const x = X(d) + (j - (m - 1) / 2) * 6, h = (24 + 96 * nH / 6) * q / Math.max(...co); g.line(x, base, x, base - h, col, 2.2); });
        rt(g, nH + 'H', X(d), base - 134 + (i % 2) * 14, { size: 11, b: 1, col }); });
      rt(g, D[1][hl][3], W / 2, 36, { size: 11, col: c.acc, b: 1 });
    }
  }],
  b: `
<h4>マルコフニコフ則：陽イオンの安定さで決まる</h4>
<p>HX の付加は2段階で進みます。まず H<sup>+</sup> が π電子を受け取って C に結合し、もう一方の C が＋になった<b>カルボカチオン</b>ができます。次に X<sup>−</sup> がその＋の C に結合します。</p>
<sim0>
<div class="key">カルボカチオンの安定さは <b>第三級 ＞ 第二級 ＞ 第一級</b>。＋の炭素にアルキル基が多くつくほど、まわりの C−H・C−C 結合の電子が空の p 軌道へ流れ込んで（超共役・誘起効果）＋を和らげるからです。安定な中間体へ向かう遷移状態ほどエネルギーが低く（ハモンドの仮説）、速く進みます。結果として H は「H の多い C」に付き、X はアルキル基の多い C に付きます。</div>
<p>プロペンと HCl なら、H が末端の CH<sub>2</sub> に付くと第二級の陽イオン（主に 2-クロロプロパン）、中央に付くと第一級の陽イオンになります。2-メチルプロペンに水を付加すると第三級アルコールが主になるのも同じ理由です。</p>
<h4>ザイツェフ則：置換基の多い二重結合ほど安定</h4>
<p>2-ブタノールを脱水すると、OH の隣の C のうち<b>H の少ない側</b>から H が抜け、2-ブテンが主に生じます。C=C にアルキル基が多くつくほど超共役で安定だからです。水素化熱で比べると、1-ブテン 127 kJ/mol に対しトランス-2-ブテン 115 kJ/mol と、2-ブテンのほうがもともとエネルギーが低いことがわかります。</p>
<div class="uni"><b>E1 機構：</b> 酸性での脱水は、OH に H<sup>+</sup> がつき水が外れてカルボカチオンになり（遅い段階）、隣の C−H の H<sup>+</sup> が抜けて C=C ができます。どの H が抜けるかは、できるアルケンの安定さを反映した遷移状態の高さで決まります。置換反応の S<sub>N</sub>1 も同じカルボカチオンを通り、第三級ほど起こりやすく、S<sub>N</sub>2（背面攻撃）は混み合いの少ない第一級ほど起こりやすいという対照的な関係があります。</div>
<h4>配向性：σ錯体のどこに＋が来るか</h4>
<p>求電子置換で E<sup>+</sup> が付いた σ錯体の＋は、攻撃された炭素から見てオルト位とパラ位の炭素に分散します。置換基がある環では、どの位置を攻撃するかで「＋が置換基のついた炭素に来るかどうか」が変わります。</p>
<sim1>
<div class="key"><b>電子を押す基</b>（−OH、−NH<sub>2</sub>、−CH<sub>3</sub>）：オルト・パラ攻撃では、＋が置換基の根元に来る構造があり、O や N の非共有電子対（CH<sub>3</sub> は超共役）がそれを直接安定化します → <b>オルト・パラ配向性</b>で、反応も速くなる（活性化）。<br><b>電子を引く基</b>（−NO<sub>2</sub>、−COOH、−SO<sub>3</sub>H）：オルト・パラ攻撃では＋が電子不足の根元に来てしまい特に不安定 → それを避けられる<b>メタ配向性</b>で、反応は遅くなる（不活性化）。</div>
<p>ハロゲンは電気陰性度が大きく誘起効果で環を不活性化しますが、非共有電子対で＋を安定化できるので、オルト・パラ配向性です。フェノールが触媒なしで臭素水と反応して 2,4,6-トリブロモフェノールになるのは、OH が環を強く活性化し、オルト2か所とパラ1か所すべてが置換されるからです。</p>
<p>p-ニトロトルエンをつくるなら、先にメチル化（CH<sub>3</sub> はオルト・パラへ導く）してからニトロ化します。先にニトロ化すると次の置換はメタ位に向かい、しかも遅くなります。</p>
<h4>二重結合を切る反応の生成物</h4>
<p>オゾン分解では C=C が切れてそれぞれの C が C=O になります。R−CH= の部分はアルデヒド、R<sub>2</sub>C= はケトンです。KMnO<sub>4</sub>（酸性）は強い酸化剤なので、アルデヒドはさらにカルボン酸に、CH<sub>2</sub>= はギ酸を経て CO<sub>2</sub> と水まで酸化されます。生成物から切る前の C=C の位置を逆算できるのが構造決定に使われる理由です。</p>
<h4>元素分析の装置の順序</h4>
<p>試料を O<sub>2</sub> 中で燃やし、CuO（酸化剤）で不完全燃焼の CO まで CO<sub>2</sub> にします。生じた H<sub>2</sub>O は塩化カルシウム管、CO<sub>2</sub> はソーダ石灰管で吸収して質量の増加をはかります。</p>
<div class="key">ソーダ石灰（NaOH と CaO）は塩基性の乾燥剤なので、酸性の CO<sub>2</sub> も H<sub>2</sub>O も吸います。先につなぐと両方を吸ってしまい区別できません。H<sub>2</sub>O だけを吸う中性の CaCl<sub>2</sub> を先に置くのが根拠です。</div>
<p>H の質量 ＝ H<sub>2</sub>O の質量 × 2/18、C の質量 ＝ CO<sub>2</sub> の質量 × 12/44、O は差し引きで求めます。わかるのは原子数の比（組成式）までで、分子式には分子量（凝固点降下・気体の状態方程式・浸透圧など）が必要です。成分元素の検出は、N は NH<sub>3</sub>（ソーダ石灰と加熱）、S は PbS（黒）、Cl は銅線の炎色（青緑）です。</p>
<p>分液ろうとでは、下層はコックから、上層は上の口から出します。上層を下から出すと、管に残った下層と混ざるからです。エーテルは水より軽く上層、クロロホルム・四塩化炭素は重く下層です。</p>
<div class="uni"><b>機器分析：</b> 大学や企業の構造決定は、燃焼分析よりも分光法が中心です。<b>IR（赤外吸収）</b>は結合の振動を見る方法で、O−H は 3300 cm<sup>−1</sup> 付近の幅広い吸収、C=O は 1700 cm<sup>−1</sup> 付近の鋭く強い吸収で官能基がわかります。<b><sup>1</sup>H-NMR</b> は H の環境を見る方法です。
<sim2>
O や C=O の近くの H は電子を引かれて「低磁場（数字が大きい側）」に出ます。分裂の本数から隣の H の数がわかるので、CH<sub>3</sub>CH<sub>2</sub>− なら三重線と四重線の組が現れます。</div>
<h4>試験での使い方</h4>
<ul><li>付加・脱水の主生成物：途中の陽イオン、できるアルケンが「アルキル基の多い」ほうになる</li>
<li>配向性：OH・NH<sub>2</sub>・CH<sub>3</sub>・ハロゲン → o, p。NO<sub>2</sub>・COOH・SO<sub>3</sub>H → m。合成順序はこれで決める</li>
<li>元素分析：CaCl<sub>2</sub> → ソーダ石灰の順。O は引き算</li></ul>`
});

/* ================= yuki-k6 油脂と糖 ================= */
PDEEP.add('yuki-k6', {
  t: '油脂と糖の性質はなぜそうなるのか ― けん化価・ミセル・環状構造と還元性',
  sims: [{
    h: 250, cap: 'グルコース（ハース式）。水中では環が開いて鎖状（ホルミル基 −CHO をもつ）になり、閉じるときに 1 位の OH が下（α）にも上（β）にもなる。この平衡があるので、環状でも還元性を示す。',
    draw(g) {
      const { W, H, c } = g, s = stp(g, 2.6, 4), i = s.i, f = s.f, cx = W / 2 - 40, cy = 118;
      const P = { C1: [cx + 58, cy + 6], C2: [cx + 30, cy + 30], C3: [cx - 30, cy + 30], C4: [cx - 58, cy + 6], C5: [cx - 30, cy - 18], O: [cx + 30, cy - 18] };
      const open = i === 1 || i === 3, ringA = open ? (f < .3 ? 1 - f / .3 : f > .7 ? (f - .7) / .3 : 0) : 1, up1 = i === 0 ? false : i === 2 ? true : i === 1 ? f > .5 : f < .5;
      const tt = ['α-グルコース（36%）', '環が開いて鎖状（ごくわずか）', 'β-グルコース（64%）', '環が開いて鎖状 → 再び閉じる'];
      rt(g, tt[i], W / 2, 14, { size: 13, b: 1, col: open ? c.acc : c.fc });
      const L = (a, b, w) => g.line(P[a][0], P[a][1], P[b][0], P[b][1], c.ink, w);
      L('C1', 'C2', 4); L('C2', 'C3', 4); L('C3', 'C4', 4); L('C4', 'C5', 1.8);
      g.line(P.C5[0], P.C5[1], P.O[0] - 8, P.O[1], c.ink, 1.8);
      A(g, ringA, () => g.line(P.O[0] + 8, P.O[1] + 3, P.C1[0], P.C1[1], c.ink, 1.8));
      rt(g, ringA < .5 ? 'OH' : 'O', P.O[0] + (ringA < .5 ? 4 : 0), P.O[1], { size: 13, b: 1, col: c.ng });
      const sub = (k, up, lab, col) => { const p = P[k], y2 = p[1] + (up ? -24 : 24); g.line(p[0], p[1], p[0], y2 + (up ? 6 : -6), c.ink, 1.5); rt(g, lab, p[0], y2, { size: 12, b: 1, col: col || c.ink }); };
      sub('C2', false, 'OH'); sub('C2', true, 'H', c.mut); sub('C3', true, 'OH'); sub('C3', false, 'H', c.mut); sub('C4', false, 'OH'); sub('C4', true, 'H', c.mut); sub('C5', true, 'CH2OH'); sub('C5', false, 'H', c.mut);
      if (ringA > .5) { sub('C1', up1, 'OH', c.acc); sub('C1', !up1, 'H', c.mut); }
      else { A(g, 1 - ringA, () => { rt(g, 'CHO', P.C1[0] + 24, P.C1[1], { size: 13, b: 1, col: c.acc }); g.line(P.C1[0], P.C1[1], P.C1[0] + 10, P.C1[1], c.ink, 1.5); }); }
      rt(g, '1', P.C1[0] + 6, P.C1[1] + 16, { size: 11, col: c.mut }); rt(g, '5', P.C5[0] - 12, P.C5[1] + 2, { size: 11, col: c.mut });
      const bx = W - 92; [['α', 36, c.fc], ['鎖状', 1, c.acc], ['β', 64, c.fc]].forEach((q, k) => { const y = 74 + k * 32; g.rect(bx, y, q[1] * 1.2, 14, q[2]); rt(g, q[0] + ' ' + (q[1] === 1 ? '微量' : q[1] + '%'), bx, y + 24, { al: 'left', size: 11 }); });
      rt(g, '−CHO が還元剤として働く', W / 2, H - 14, { size: 12, col: c.acc, b: 1 });
    }
  }, {
    h: 240, cap: 'セッケン分子（●親水基 −COO<sup>−</sup>、線＝疎水基）は疎水基を油に向けて集まりミセルをつくる。硬水（Ca<sup>2+</sup>）にすると、2つの −COO<sup>−</sup> が Ca<sup>2+</sup> と結びつき、水に溶けない塩として沈む。',
    params: [{ k: 'ca', l: '硬水（Ca²⁺）', min: 0, max: 1, step: 1, v: 0 }],
    init(g) { g.state.st = Array.from({ length: 16 }, () => [Math.random(), Math.random(), Math.random() * 6.3]); },
    draw(g) {
      const { W, H, c, p } = g, N = 16, cx = W / 2, cy = 110, R = 26, T = g.t % 10, f = ease(T / 3), down = p.ca ? ease((T - 4) / 2.5) : 0;
      A(g, .25, () => g.rect(0, 0, W, H, '#5aa9e6'));
      A(g, .9, () => g.circle(cx, cy + down * 80, R, '#e6c84a')); rt(g, '油', cx, cy + down * 80, { size: 12, b: 1, col: '#5a4500' });
      for (let i = 0; i < N; i++) {
        const st = g.state.st[i], th = 2 * PI * i / N + g.t * .1, x0 = 20 + st[0] * (W - 40), y0 = 20 + st[1] * (H - 40);
        let hx = lerp(x0, cx + (R + 22) * Math.cos(th), f), hy = lerp(y0, cy + (R + 22) * Math.sin(th), f), ang = lerp(st[2], th + PI, f);
        if (p.ca) { const k = Math.floor(i / 2), tx = 30 + k * ((W - 60) / 7), ty = H - 22 - (i % 2) * 14; hx = lerp(hx, tx, down); hy = lerp(hy, ty, down); ang = lerp(ang, i % 2 ? -PI / 2 + PI : PI / 2 + PI, down); }
        const pts = []; for (let j = 0; j <= 6; j++) { const d = 6 + j * 4.2, o = (j % 2 ? 2.5 : -2.5); pts.push([hx + d * Math.cos(ang) - o * Math.sin(ang), hy + d * Math.sin(ang) + o * Math.cos(ang)]); }
        g.poly(pts, c.ink, 1.6); g.circle(hx, hy, 5.5, c.ng); rt(g, '−', hx, hy - 1, { size: 11, col: '#fff', b: 1 });
        if (p.ca && i % 2 === 0 && down > .3) { const k = i / 2, tx = 30 + k * ((W - 60) / 7); A(g, down, () => { g.circle(tx + 12, H - 29, 7, c.a2); rt(g, 'Ca', tx + 12, H - 29, { size: 11, col: '#fff', b: 1 }); }); }
      }
      rt(g, p.ca ? (down > .5 ? '(RCOO)2Ca が沈殿：泡立たず洗浄力が落ちる' : 'Ca^2+ が加わると…') : (f > .9 ? 'ミセル：油を内側に包んで水中に分散（乳化）' : '疎水基を油へ向けて集まる'), W / 2, 14, { size: 12, b: 1, col: p.ca && down > .5 ? c.ng : c.fc });
    }
  }],
  b: `
<h4>油脂は「グリセリンの三エステル」</h4>
<div class="eq">C<sub>3</sub>H<sub>5</sub>(OCOR)<sub>3</sub> ＋ 3NaOH → C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub> ＋ 3RCOONa</div>
<p>グリセリンは OH を3つもつので、油脂1分子にはエステル結合が3つあり、けん化には塩基が<b>3倍</b>の物質量だけ必要です。</p>
<div class="key"><b>けん化価</b>（油脂 1 g に必要な KOH の mg 数）＝ $\\dfrac{3\\times56\\times1000}{M}$ … 分子量 $M$ が小さいほど 1 g 中の分子が多いので大きい。<br><b>ヨウ素価</b>（油脂 100 g に付加する I<sub>2</sub> の g 数）＝ $\\dfrac{100\\times254\\times n}{M}$ … C=C の数 $n$ に比例。</div>
<p>脂肪酸の炭化水素基は、飽和なら C<sub>n</sub>H<sub>2n+1</sub>（C<sub>17</sub>H<sub>35</sub> ステアリン酸）で、C=C が1つ増えるごとに H が2個減ります（C<sub>17</sub>H<sub>33</sub> オレイン酸 1個、C<sub>17</sub>H<sub>31</sub> リノール酸 2個、C<sub>17</sub>H<sub>29</sub> リノレン酸 3個）。</p>
<h4>なぜ C=C が多いと液体（油）になるのか</h4>
<p>天然の脂肪酸の C=C は<b>シス形</b>で、そこで鎖が約 30° 折れ曲がります。まっすぐな飽和脂肪酸の鎖はぴったり並んで分散力を強く及ぼし合えますが、折れた鎖はすき間ができて並びにくく、融点が下がります。だから C=C の多い植物油は液体、少ない動物脂は固体です。H<sub>2</sub> を付加（硬化油）すると折れ目がなくなり、融点が上がります。</p>
<p>乾性油（ヨウ素価が大きい）が空気中で固まるのは、C=C にはさまれた CH<sub>2</sub> の H が抜けやすく（できたラジカルが共鳴で安定）、O<sub>2</sub> と反応して分子どうしが橋かけされ、網目状の高分子になるからです。</p>
<h4>セッケンが油を落とすしくみ</h4>
<sim1>
<p>セッケン RCOONa は、水になじむ −COO<sup>−</sup>（親水基）と、油になじむ長い炭化水素基（疎水基）をあわせもちます。一定以上の濃度（臨界ミセル濃度）で、疎水基を内側に向けた球状の<b>ミセル</b>をつくり、油を内側に取り込んで水中に分散させます（乳化作用）。原動力は前の単元の<b>疎水効果</b>です。</p>
<ul><li><b>弱塩基性</b>：RCOO<sup>−</sup> は弱酸のイオンなので、RCOO<sup>−</sup> ＋ H<sub>2</sub>O ⇄ RCOOH ＋ OH<sup>−</sup> と加水分解します。タンパク質でできた羊毛や絹を傷めます。</li>
<li><b>硬水に弱い</b>：Ca<sup>2+</sup>、Mg<sup>2+</sup> と水に溶けない塩をつくります。</li>
<li><b>合成洗剤</b>（R−OSO<sub>3</sub>Na、R−C<sub>6</sub>H<sub>4</sub>−SO<sub>3</sub>Na）：強酸の塩なので加水分解せず中性で、Ca 塩も水に溶けるので硬水でも使えます。</li></ul>
<h4>単糖が還元性を示す理由：環と鎖の平衡</h4>
<sim0>
<p>グルコースは、5位の OH の O が1位のホルミル基の C を攻撃して六員環（ヘミアセタール）をつくります。この反応は可逆なので、水中では α形・鎖状・β形が平衡になっています。鎖状はごくわずかでも、フェーリング液などに消費されると平衡がずれて次々に供給されるので、全体が反応します。</p>
<div class="key">環を閉じるとき、ホルミル基の平らな C=O の<b>どちらの面</b>から O が攻撃するかで、1位の OH が下向き（α）か上向き（β）になります。α と β は1位の向きだけが違う<b>立体異性体</b>（アノマー）で、互いに鎖状を経て入れ替わります。グルコース（アルデヒド）とフルクトース（ケトン）は原子のつながり方が違うので<b>構造異性体</b>です。</div>
<div class="uni"><b>なぜ β が多いのか：</b> 六員環は実際にはいす形をとります。β-グルコースではすべての OH と CH<sub>2</sub>OH が環の外側に張り出す<b>エクアトリアル位</b>に来て、立体的な混み合いが最も少なくなります。α では1位の OH だけが上下方向（アキシアル位）を向くので少し不安定で、平衡は約 36:64 になります。<br>フルクトースはケトンですが、塩基性ではカルボニルの隣の H が移動して（エンジオールを経て）アルデヒド型に変わるため、還元性を示します。</div>
<h4>二糖・多糖：グリコシド結合が還元性を消す</h4>
<p>単糖の1位の OH（ヘミアセタールの OH）が別の糖の OH と脱水縮合した結合が<b>グリコシド結合</b>（アセタール）です。アセタールは塩基性では開かないので、その糖は鎖状になれません。</p>
<ul><li>マルトース（α-1,4）、セロビオース（β-1,4）、ラクトース（ガラクトース β-1,4 グルコース）：片方の糖の1位が空いている → 還元性あり</li>
<li>スクロース（グルコースの1位とフルクトースの2位）、トレハロース（1位どうし）：両方の開く部分がふさがっている → 還元性なし。加水分解した転化糖は還元性を示す</li></ul>
<p>デンプン（α-1,4）は結合の向きのせいで鎖がらせんに巻き、アミロペクチンは α-1,6 で枝分かれします。セルロース（β-1,4）は1単位ごとに裏返しにつながるのでまっすぐに伸び、隣の鎖と多数の水素結合をつくって束になります。だから丈夫な繊維で水に溶けず、ヒトは β 結合を切る酵素をもたないので消化できません。酵素はアミラーゼ（デンプン → マルトース）、マルターゼ、インベルターゼのように、結合の種類ごとに決まっています。</p>
<p>レーヨンは溶かしたセルロースを再び繊維にした<b>再生繊維</b>、アセテートは OH の一部をアセチル化した<b>半合成繊維</b>です。</p>
<h4>試験での使い方</h4>
<ul><li>けん化価 → 分子量、ヨウ素価 → C=C の数。油脂 1 mol に KOH 3 mol、C=C 1 mol に I<sub>2</sub> 1 mol</li>
<li>還元性：ヘミアセタールの1位（フルクトースは2位）が空いているか</li>
<li>α/β の違いは1位の向き。セルロースの性質は β 結合のまっすぐな鎖と水素結合</li></ul>`
});

/* ================= yuki-k7 アミノ酸・核酸 ================= */
PDEEP.add('yuki-k7', {
  t: 'アミノ酸・タンパク質・核酸はなぜその性質なのか ― 双性イオン・等電点・水素結合',
  sims: [{
    h: 270, cap: 'pH を変えると、各基が H<sup>+</sup> をもつ割合が変わり、分子全体の平均の電荷が変わる。電荷が 0 になる pH が等電点で、電気泳動で動かない。正なら陰極へ、負なら陽極へ動く。',
    params: [{ k: 'aa', l: 'アミノ酸', min: 1, max: 3, step: 1, v: 1 }, { k: 'pH', l: 'pH', min: 0, max: 14, step: .5, v: 7 }],
    draw(g) {
      const { W, H, c, p } = g, D = [['グリシン', [[2.34, -1], [9.60, 1]]], ['グルタミン酸（酸性）', [[2.19, -1], [4.25, -1], [9.67, 1]]], ['リシン（塩基性）', [[2.18, -1], [8.95, 1], [10.53, 1]]]][p.aa - 1];
      const q = x => D[1].reduce((s, [k, t]) => s + (t < 0 ? -1 / (1 + Math.pow(10, k - x)) : 1 / (1 + Math.pow(10, x - k))), 0);
      let lo = 0, hi = 14; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (q(m) > 0) lo = m; else hi = m; } const pI = (lo + hi) / 2;
      const Ax = g.axes({ x: 34, y: 24, w: W - 48, h: 140, xmin: 0, xmax: 14, ymin: -2.2, ymax: 2.2, xl: 'pH', yl: '' });
      [-2, -1, 1, 2].forEach(v => g.text((v > 0 ? '+' : '') + v, 30, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      g.text('平均の電荷', 40, 20, { size: 11, col: c.mut });
      curve(g, Ax, range(0, 14, 140), q, c.fc, 2.4);
      g.line(Ax.X(pI), Ax.Y(2.2), Ax.X(pI), Ax.Y(-2.2), c.ok, 1.5, [4, 3]); rt(g, '等電点 ' + pI.toFixed(2), Ax.X(pI) + (pI > 10 ? -4 : 4), Ax.Y(1.9), { al: pI > 10 ? 'right' : 'left', size: 11, b: 1, col: c.ok });
      const qq0 = q(p.pH), qq = Math.abs(qq0) < .005 ? 0 : qq0; g.circle(Ax.X(p.pH), Ax.Y(qq), 6, c.acc);
      rt(g, `${D[0]}　pH ${p.pH}　電荷 ${qq >= 0 ? '+' : ''}${qq.toFixed(2)}`, W / 2, 186, { size: 12, b: 1 });
      const ly = 226; g.rect(30, ly - 10, W - 60, 20, null, c.line); rt(g, '＋極', 16, ly, { size: 11, col: c.ng, b: 1 }); rt(g, '−極', W - 16, ly, { size: 11, col: c.a2, b: 1 });
      const x = W / 2 + cl(qq, -1.5, 1.5) * ((W - 80) / 3) * ((g.t % 3) / 3); g.circle(x, ly, 7, c.acc);
      rt(g, Math.abs(qq) < .05 ? '動かない（双性イオン）' : qq > 0 ? '陽イオンが多い → 陰極へ' : '陰イオンが多い → 陽極へ', W / 2, ly + 26, { size: 12, col: c.mut });
    }
  }, {
    h: 250, cap: 'DNA の二重らせんは塩基どうしの水素結合（A−T は2本、G−C は3本）でつながる。G−C の割合が高いほど、ほどける温度（融解温度）が高い。温度を上げて確かめよう。',
    params: [{ k: 'gc', l: 'G−C の割合', min: 0, max: 100, step: 10, v: 50, u: '%' }, { k: 'T', l: '温度', min: 50, max: 110, step: 2, v: 70, u: '℃' }],
    draw(g) {
      const { W, H, c, p } = g, Tm = 69.3 + .41 * p.gc, melt = cl((p.T - Tm) / 6 + .5, 0, 1), n = 10, top = 30, dy = 19, sep = 34 + melt * 50, cx = 110;
      for (let i = 0; i < n; i++) {
        const y = top + i * dy, isGC = ((i * 7) % 10) < p.gc / 10, wob = Math.sin(g.t * 2 + i) * melt * 6;
        const xl = cx - sep + wob, xr = cx + sep - wob;
        g.circle(xl, y, 4, c.mut); g.circle(xr, y, 4, c.mut);
        if (i) { g.line(cx - sep + Math.sin(g.t * 2 + i - 1) * melt * 6, y - dy, xl, y, c.mut, 2); g.line(cx + sep - Math.sin(g.t * 2 + i - 1) * melt * 6, y - dy, xr, y, c.mut, 2); }
        const bl = isGC ? 'G' : 'A', br = isGC ? 'C' : 'T', col = isGC ? c.a2 : c.acc;
        g.line(xl + 4, y, xl + 18, y, col, 3); g.line(xr - 4, y, xr - 18, y, col, 3);
        rt(g, bl, xl + 24, y, { size: 11, b: 1, col }); rt(g, br, xr - 24, y, { size: 11, b: 1, col });
        if (melt < .6) { const nb = isGC ? 3 : 2; for (let k = 0; k < nb; k++) { const yy = y + (k - (nb - 1) / 2) * 4; A(g, (1 - melt / .6) * (.6 + .4 * Math.sin(g.t * 6 + i + k)), () => g.line(xl + 30, yy, xr - 30, yy, c.ink, 1, [2, 2])); } }
      }
      const tx = W - 8; rt(g, '融解温度の目安', tx, 40, { al: 'right', size: 12, col: c.mut });
      rt(g, Tm.toFixed(0) + ' ℃', tx, 62, { al: 'right', size: 18, b: 1, col: c.fc });
      rt(g, 'A−T：水素結合 2本', tx, 100, { al: 'right', size: 11, col: c.acc, b: 1 }); rt(g, 'G−C：水素結合 3本', tx, 118, { al: 'right', size: 11, col: c.a2, b: 1 });
      rt(g, melt > .5 ? '1本鎖にほどけた（変性）' : '二重らせん', tx, 160, { al: 'right', size: 13, b: 1, col: melt > .5 ? c.ng : c.ok });
      rt(g, '（0.15 mol/L NaCl 中の経験式）', tx, 182, { al: 'right', size: 11, col: c.mut });
    }
  }],
  b: `
<h4>アミノ酸は結晶中も水中も「双性イオン」</h4>
<p>アミノ酸 H<sub>2</sub>N−CHR−COOH は、酸（−COOH、pKa 約 2）と塩基（−NH<sub>2</sub>、共役酸 −NH<sub>3</sub><sup>+</sup> の pKa 約 9〜10）を同じ分子にもちます。COOH のほうがはるかに強い酸なので、H<sup>+</sup> は分子内で COOH から NH<sub>2</sub> へ移り、H<sub>3</sub>N<sup>+</sup>−CHR−COO<sup>−</sup>（双性イオン）になります。</p>
<div class="key">双性イオンは1分子の中に＋と−をもつので、結晶ではイオン結晶のように静電気力で強く引き合います。だから<b>融点が高く（多くは融点に達する前に分解）、水に溶けやすく、有機溶媒に溶けにくい</b>のです。分子量の近い有機化合物と比べると、ふるまいは塩（イオン性物質）に近くなります。</div>
<h4>pH と電荷、等電点</h4>
<p>酸性にすると COO<sup>−</sup> が H<sup>+</sup> を受け取って陽イオン H<sub>3</sub>N<sup>+</sup>−CHR−COOH、塩基性にすると NH<sub>3</sub><sup>+</sup> が H<sup>+</sup> を失って陰イオン H<sub>2</sub>N−CHR−COO<sup>−</sup> が増えます。平均の電荷がちょうど 0 になる pH が<b>等電点</b>です。</p>
<sim0>
<div class="uni"><b>等電点の式：</b> グリシンの陽イオン・双性イオン・陰イオンの濃度を [A<sup>+</sup>]、[A<sup>±</sup>]、[A<sup>−</sup>] とすると
$K_1=\\dfrac{[\\mathrm{A^\\pm}][\\mathrm{H^+}]}{[\\mathrm{A^+}]}$、$K_2=\\dfrac{[\\mathrm{A^-}][\\mathrm{H^+}]}{[\\mathrm{A^\\pm}]}$。
等電点では [A<sup>+</sup>] ＝ [A<sup>−</sup>] なので、2式をかけて $[\\mathrm{H^+}]^2=K_1K_2$、つまり
$\\mathrm{pI}=\\dfrac{\\mathrm{p}K_1+\\mathrm{p}K_2}{2}=\\dfrac{2.34+9.60}{2}\\approx5.97$。
側鎖に COOH をもつグルタミン酸は2つの酸性基の pKa の平均（約 3.2）、側鎖に NH<sub>2</sub> をもつリシンは2つの塩基性基の平均（約 9.7）になります。</div>
<p>等電点より酸性側では陽イオンが多く電気泳動で陰極へ、塩基性側では陰イオンが多く陽極へ動きます。等電点の違いでアミノ酸を分離できます。</p>
<h4>ペプチド結合と立体構造</h4>
<p>ペプチド結合 −CO−NH− の N の非共有電子対は C=O 側へ共鳴で広がっているので、C−N 結合は二重結合性をもって回転できず、6つの原子が平面に固定されます。同じ理由で N は塩基性を示しません。</p>
<ul><li><b>一次構造</b>：アミノ酸の並び順（共有結合）</li>
<li><b>二次構造</b>：主鎖の C=O と別の位置の N−H の水素結合による α-ヘリックス（1回転 3.6 残基）、β-シート</li>
<li><b>三次構造</b>：側鎖どうしのジスルフィド結合（−S−S−、システイン2分子）、イオン結合、疎水性の側鎖が内側に集まる疎水効果</li>
<li><b>四次構造</b>：複数のポリペプチド鎖の集合（ヘモグロビン）</li></ul>
<div class="key">変性（加熱・強酸・強塩基・アルコール・重金属イオン）で壊れるのは、エネルギーの小さい水素結合やイオン結合などで保たれた二次〜四次構造です。共有結合のペプチド結合は切れないので<b>一次構造は変わりません</b>。重金属イオンは −SH と強く結合し、アルコールは水素結合と疎水効果を乱します。少量の純水を加えても構造は変わりません。</div>
<h4>検出反応の根拠</h4>
<ul><li><b>ビウレット反応</b>：塩基性で Cu<sup>2+</sup> にペプチド結合の N が4つ配位した錯体（赤紫）。ペプチド結合が2つ以上（トリペプチド以上）必要です。</li>
<li><b>キサントプロテイン反応</b>：チロシン・フェニルアラニンのベンゼン環がニトロ化されて黄色。</li>
<li><b>ニンヒドリン反応</b>：アミノ基と反応して赤紫〜青紫の色素。</li>
<li><b>硫黄の検出</b>：システイン・メチオニンの S を NaOH で S<sup>2−</sup> にし、Pb<sup>2+</sup> で黒色の PbS。</li></ul>
<h4>酵素：なぜ速く、なぜ選ぶのか</h4>
<p>酵素は活性部位で基質を、反応の途中の形（遷移状態）に近い形で抱えこむことで<b>活性化エネルギーを下げます</b>。平衡の位置は変えず、反応後に元に戻る点は無機触媒と同じです。活性部位の形と側鎖の配置に合う分子だけが結合するので<b>基質特異性</b>があります。</p>
<p>温度を上げると分子の運動が激しくなり反応は速くなりますが、ある温度を超えるとタンパク質が変性して急に働きを失います。その境目が最適温度です。pH を変えると活性部位の側鎖（−COOH、−NH<sub>2</sub> など）の電荷が変わるので、働く場所に合った最適 pH（ペプシン約 2、トリプシン約 8）があります。</p>
<h4>核酸：塩基対と水素結合</h4>
<p>ヌクレオチドは糖（五炭糖）・リン酸・塩基からなり、糖とリン酸がエステル結合で交互につながって鎖になります。DNA の糖はデオキシリボース（2位に OH がない）、RNA はリボースです。RNA は2位の OH が隣のリン酸エステルを攻撃して自分を切りやすいので不安定で、遺伝情報の保存には安定な DNA が使われます。</p>
<sim1>
<p>A と T は水素結合2本、G と C は3本で対をつくります。形と水素結合の向きが合う組み合わせしか対をつくれないので、片方の鎖の配列が決まればもう片方も決まり、正確な複製が可能になります。G−C が多い DNA ほど二重らせんがほどけにくくなります。</p>
<p>ATP のリン酸どうしの結合（高エネルギーリン酸結合）が加水分解されると大きなエネルギーが出るのは、負電荷をもつリン酸基どうしの反発がなくなり、生成物のリン酸イオンが共鳴と水和で安定になるからです。</p>
<h4>試験での使い方</h4>
<ul><li>等電点より酸性 → 陽イオン → 陰極へ。中性アミノ酸の pI は2つの pKa の平均</li>
<li>変性で一次構造は変わらない。ビウレットはトリペプチド以上</li>
<li>DNA：T とデオキシリボース、RNA：U とリボース。G−C は3本、A−T は2本</li></ul>`
});

/* ================= yuki-k8 石油の分留 ================= */
const BPT = [[1, -162], [2, -89], [3, -42], [4, -0.5], [5, 36], [6, 69], [7, 98], [8, 126], [9, 151], [10, 174], [12, 216], [14, 254], [16, 287], [18, 316], [20, 343], [25, 402], [30, 450], [40, 525]];
const bpOf = n => { for (let i = 1; i < BPT.length; i++) if (n <= BPT[i][0]) { const a = BPT[i - 1], b = BPT[i]; return lerp(a[1], b[1], (n - a[0]) / (b[0] - a[0])); } return 525; };
PDEEP.add('yuki-k8', {
  t: '原油はなぜ沸点で分けられ、塔の上ほど軽い成分が出るのか',
  sims: [{
    h: 280, cap: '加熱炉で気体にした原油を塔の下から送る。塔は下ほど熱く上ほど冷たい。分子（点の大きさ＝炭素数）は、まわりの温度が自分の沸点より低くなる高さで液体に戻り、その段から取り出される。加熱温度より沸点の高い成分は気体にならず残油になる。',
    params: [{ k: 'Tf', l: '加熱炉の温度', min: 300, max: 420, step: 10, v: 380, u: '℃' }],
    init(g) { g.state.ms = []; g.state.cd = 0; },
    draw(g) {
      const { W, H, c, p } = g, x0 = 96, x1 = 150, yT = 22, yB = H - 26, Tt = 20, Tb = 400, Y = T => yT + (T - Tt) / (Tb - Tt) * (yB - yT), Tof = y => Tt + (y - yT) / (yB - yT) * (Tb - Tt);
      for (let k = 0; k < 24; k++) { const y = yT + (yB - yT) * k / 24, u = k / 23; const col = `rgb(${Math.round(lerp(80, 230, u))},${Math.round(lerp(140, 90, u))},${Math.round(lerp(230, 60, u))})`; A(g, .35, () => g.rect(x0, y, x1 - x0, (yB - yT) / 24 + 1, col)); }
      g.rect(x0, yT, x1 - x0, yB - yT, null, c.ink);
      const F = [['石油ガス', 'C1〜C4', -200, 30], ['ナフサ', 'C5〜C10', 30, 180], ['灯油', 'C10〜C15', 180, 250], ['軽油', 'C15〜C20', 250, 350], ['残油（重油など）', 'C20〜', 350, 999]];
      const outY = F.map((f, i) => i === 0 ? yT + 4 : i === 4 ? yB - 4 : Y((f[2] + f[3]) / 2));
      F.forEach((f, i) => { const y = outY[i]; g.line(x1, y, x1 + 24, y, c.ink, 2.5); rt(g, f[0], x1 + 30, y - 7, { al: 'left', size: 12, b: 1 }); rt(g, `${f[1]}　${i === 0 ? '〜30℃' : i === 4 ? '350℃〜' : f[2] + '〜' + f[3] + '℃'}`, x1 + 30, y + 8, { al: 'left', size: 11, col: c.mut }); if (i > 0 && i < 4) g.line(x0, y + 10, x1, y + 10, c.mut, 1, [3, 3]); });
      [400, 300, 200, 100, 30].forEach(T => { g.text(T + '℃', x0 - 4, Y(T) + 4, { al: 'right', size: 11, col: c.mut }); });
      g.rect(14, yB - 30, 40, 30, null, c.ink); rt(g, '加熱炉', 34, yB - 40, { size: 11, col: c.mut }); g.line(54, yB - 14, x0, yB - 14, c.ink, 2); A(g, .6 + .4 * Math.sin(g.t * 8), () => rt(g, p.Tf + '℃', 34, yB - 14, { size: 11, b: 1, col: c.ng }));
      const st = g.state; st.cd -= g.dt; if (st.cd <= 0 && st.ms.length < 40) { st.cd = .18; const n = Math.max(1, Math.round(Math.pow(Math.random(), 1.3) * 34) + 1), bp = bpOf(n); st.ms.push({ n, bp, x: x0 + 6 + Math.random() * (x1 - x0 - 12), y: yB - 14, s: bp > p.Tf ? 'res' : 'up', out: 0 }); }
      st.ms.forEach(m => {
        const fi = m.bp < 30 ? 0 : m.bp < 180 ? 1 : m.bp < 250 ? 2 : m.bp < 350 ? 3 : 4;
        if (m.s === 'up') { m.y -= 55 * g.dt; if (fi === 0 ? m.y <= yT + 4 : Tof(m.y) <= m.bp) m.s = 'liq'; if (fi > 0 && fi < 4 && m.y < outY[fi]) m.y = Math.max(m.y, outY[fi]); }
        else if (m.s === 'liq') { m.y = lerp(m.y, outY[fi], .08); m.x += 40 * g.dt; if (m.x > x1) m.s = 'out'; }
        else if (m.s === 'res') { m.y = lerp(m.y, yB - 4, .1); m.x += 30 * g.dt; if (m.x > x1) m.s = 'out'; }
        else { m.x += 50 * g.dt; m.out += g.dt; }
        const col = m.s === 'up' ? c.ink : fi === 4 ? c.ng : c.fc;
        if (m.out < .4) g.circle(m.x, m.y, 1.8 + m.n * .12, col);
      });
      st.ms = st.ms.filter(m => m.out < .4);
    }
  }, {
    h: 230, cap: '熱分解（クラッキング）：高温で C−C 結合が切れてラジカル（・）ができ、ラジカルの隣の隣の結合が次々に切れて（β切断）エチレン CH<sub>2</sub>=CH<sub>2</sub> が外れていく。',
    draw(g) {
      const { W, H, c } = g, s = stp(g, 2.2, 5), i = s.i, n = 12, d = (W - 40) / (n - 1), P = k => [20 + k * d, 120 + (k % 2 ? -10 : 10)];
      const fr = [
        { br: [], db: [], rad: [], fl: [] },
        { br: [5], db: [], rad: [5, 6], fl: [] },
        { br: [5, 7], db: [[6, 7]], rad: [5, 8], fl: [[6, 7]] },
        { br: [5, 7, 9, 3], db: [[6, 7], [8, 9], [4, 5]], rad: [3, 10], fl: [[6, 7], [8, 9], [4, 5]] },
        { br: [5, 7, 9, 3], db: [[6, 7], [8, 9], [4, 5]], rad: [], fl: [[6, 7], [8, 9], [4, 5]] }][i];
      const tt = ['長い炭化水素（C12）', '① 熱で C−C が切れラジカルに', '② β切断：エチレンが外れる', '③ 次々にくり返す', '④ 最後は H を受け取って止まる'];
      rt(g, tt[i], W / 2, 18, { size: 13, b: 1, col: c.fc });
      const off = k => { const f = fr.fl.find(q => q.includes(k)); if (!f) return 0; const born = i === 2 && f[0] === 6 || i === 3 && f[0] !== 6 ? s.f : 1; return -60 * ease(born) * (i === 4 ? 1 : .9) - (f[0] === 4 ? 10 : 0); };
      for (let k = 0; k < n - 1; k++) {
        if (fr.br.includes(k)) continue;
        const a = P(k), b = P(k + 1), dbl = fr.db.some(q => q[0] === k), oy = off(k);
        bd(g, a[0], a[1] + oy, b[0], b[1] + oy, { n: dbl ? 2 : 1, col: dbl ? c.ok : c.ink, w: 2 });
      }
      for (let k = 0; k < n; k++) { const a = P(k), oy = off(k); g.circle(a[0], a[1] + oy, 5, fr.db.some(q => q.includes(k)) ? c.ok : c.mut); if (fr.rad.includes(k)) { g.circle(a[0] + 8, a[1] + oy - 8, 3.5, c.ng); } }
      fr.br.forEach(k => { if (i === 1 && k === 5 || i === 2 && k === 7 || i === 3 && (k === 9 || k === 3)) { const a = P(k), b = P(k + 1); A(g, 1 - s.f, () => rt(g, '✕', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, { size: 14, col: c.ng, b: 1 })); } });
      rt(g, '緑：CH2=CH2（エチレン）　赤点：不対電子（ラジカル）', W / 2, H - 16, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>原油は「沸点の違う炭化水素の混合物」</h4>
<p>原油は炭素数1〜40以上のアルカン・シクロアルカン・芳香族炭化水素の混合物です。それぞれを純物質まで分けるのではなく、<b>沸点の範囲</b>ごとにまとめて取り出すのが分留（分別蒸留）です。</p>
<div class="key">炭化水素どうしにはたらく力はほぼ分散力だけで、分散力は分子の電子の数と接触面積が大きいほど強くなります。だから<b>炭素数が多いほど沸点が高い</b>。C<sub>1</sub>〜C<sub>4</sub> は室温で気体、C<sub>5</sub>〜C<sub>16</sub> 程度は液体、それ以上は粘い液体や固体（パラフィン）です。</div>
<h4>塔の上ほど温度が低く、軽い成分が出る理由</h4>
<sim0>
<p>加熱炉で約 350〜400℃に熱した原油を塔の下部に送ると、沸点の低い成分は気体になって上昇します。塔の上部には熱源がなく、上昇した蒸気は外へ熱を逃がしながら冷えていくので、<b>下ほど熱く上ほど冷たい</b>温度の勾配ができます。蒸気はのぼるうちに、まわりの温度が自分の沸点を下回る高さで液体に戻り、その高さの棚段（トレイ）から取り出されます。</p>
<ul><li>石油ガス（C<sub>1</sub>〜C<sub>4</sub>、〜30℃）：塔頂から気体のまま。LPG（プロパン・ブタン）</li>
<li>ナフサ（粗製ガソリン、30〜180℃）：ガソリンや石油化学の原料</li>
<li>灯油（170〜250℃）：暖房、ジェット燃料</li>
<li>軽油（240〜350℃）：ディーゼルエンジン</li>
<li>残油（350℃〜）：重油、アスファルト、潤滑油</li></ul>
<p>「軽油」の「軽」は重油に比べて軽いという意味で、灯油より沸点は高いので注意しましょう。</p>
<div class="uni"><b>棚段＝蒸留のくり返し：</b> 混合物の液と蒸気が平衡になると、蒸気のほうに沸点の低い（蒸気圧の高い）成分が多く含まれます（ラウールの法則 $p_i=x_ip_i^{\\circ}$ による）。各段の液の上で、下からの蒸気が一部凝縮し、液の一部が蒸発する「小さな蒸留」が起こるので、段を重ねるごとに軽い成分が上へ、重い成分が下へ濃縮されます。1段で1回分の蒸留に相当する能力を<b>理論段</b>とよびます。<br>
<b>減圧蒸留：</b> 残油の成分を常圧で分けようとすると 400℃を超え、分子が熱分解してしまいます。沸点は外圧と蒸気圧が等しくなる温度なので、圧力を下げると沸点が下がり（クラウジウス・クラペイロンの式）、分解させずに分留できます。</div>
<h4>なぜナフサを熱分解するとエチレンができるのか</h4>
<sim1>
<p>ナフサを水蒸気とともに約 800℃に熱すると、C−C 結合（約 350 kJ/mol）が熱で切れ、不対電子をもつラジカルができます。ラジカルは、自分から数えて2つ先の C−C 結合を切って C=C をつくる（β切断）ことで、小さなアルケンを次々に放出します。こうしてエチレン CH<sub>2</sub>=CH<sub>2</sub> やプロペン CH<sub>2</sub>=CHCH<sub>3</sub> が大量にでき、これがポリエチレン・ポリ塩化ビニル・エタノールなど多くの化学製品の出発点になります。分子の数が増える反応なのでエントロピーが増え、高温ほど有利です。</p>
<h4>改質と燃料の性質</h4>
<p>ナフサを触媒（白金など）と加熱すると、鎖状の分子が環をつくり、さらに H<sub>2</sub> を失ってベンゼン・トルエン・キシレンなどの芳香族炭化水素になります（接触改質、リフォーミング）。分留が沸点の差で「分けるだけ」なのに対し、改質や熱分解は分子そのものを組みかえる化学反応です。</p>
<div class="uni"><b>ガソリンとディーゼルで好む形が逆：</b> ガソリンエンジンは火花で点火するので、圧縮されただけで勝手に燃える（ノッキング）と困ります。枝分かれした分子や芳香族は、燃焼の途中でできるラジカルが安定で連鎖が暴走しにくく、オクタン価が高い（イソオクタン 100、ヘプタン 0）。逆にディーゼルエンジンは圧縮による自己着火で動くので、着火しやすい直鎖の分子が多い軽油が向きます。</div>
<h4>試験での使い方</h4>
<ul><li>上から ガス → ナフサ → 灯油 → 軽油 → 残油。上ほど低沸点・炭素数が少ない</li>
<li>沸点の順の根拠は分散力（炭素数）。灯油 ＜ 軽油</li>
<li>分留＝物理的な分離、熱分解・改質＝化学変化</li></ul>`
});

/* ================= yuki-k9 合成高分子 ================= */
PDEEP.add('yuki-k9', {
  t: '高分子はどうつながり、なぜその性質になるのか ― 重合の機構と分子の形',
  sims: [{
    h: 260, cap: '1：付加重合（連鎖重合）。開始剤のラジカル（★）が単量体を次々につなぎ、すぐ長い鎖ができるが、未反応の単量体もたくさん残る。2：縮合重合（逐次重合）。どこでも隣どうしが少しずつ結合し、単量体はすぐ消えるが、長い鎖は最後にしかできない。',
    params: [{ k: 'm', l: '重合の型', min: 1, max: 2, step: 1, v: 1 }],
    init(g) { g.state.b = new Array(53).fill(false); g.state.act = []; g.state.tk = 0; g.state.ti = 0; g.state.hist = []; g.state.T = 0; },
    draw(g) {
      const { W, H, c, p } = g, st = g.state, N = 54, cols = 9, sx = 21, sy = 30, ox = 16, oy = 40;
      const pos = i => { const r = Math.floor(i / cols), k = i % cols, cc = r % 2 ? cols - 1 - k : k; return [ox + cc * sx, oy + r * sy]; };
      st.T += g.dt; if (st.T > 14) { st.b.fill(false); st.act = []; st.hist = []; st.T = 0; }
      const free = i => !(i > 0 && st.b[i - 1]) && !(i < N - 1 && st.b[i]);
      st.tk += g.dt;
      while (st.tk > .12) { st.tk -= .12;
        if (p.m === 1) {
          st.ti -= .12; if (st.ti <= 0) { st.ti = 1.6; const cand = []; for (let i = 0; i < N - 1; i++) if (free(i) && free(i + 1)) cand.push(i); if (cand.length) { const i0 = cand[Math.floor(Math.random() * cand.length)]; st.act.push(i0); } }
          st.act = st.act.filter(e => { if (e < N - 1 && free(e + 1)) { st.b[e] = true; return true; } return false; }).map(e => e + 1);
        } else { for (let r = 0; r < 2; r++) { const i = Math.floor(Math.random() * (N - 1)); if (Math.random() < .6) st.b[i] = true; } }
        let mono = 0, segs = 0; for (let i = 0; i < N; i++) { if (free(i)) mono++; if (i === 0 || !st.b[i - 1]) segs++; } st.hist.push([st.T, mono / N, N / segs]);
      }
      for (let i = 0; i < N - 1; i++) if (st.b[i]) { const a = pos(i), b = pos(i + 1); g.line(a[0], a[1], b[0], b[1], c.fc, 3); }
      for (let i = 0; i < N; i++) { const a = pos(i), f = free(i); g.circle(a[0], a[1], f ? 5 : 4, f ? c.line : c.fc); }
      st.act.forEach(e => { const a = pos(Math.min(N - 1, e)); rt(g, '★', a[0], a[1] - 12, { size: 12, col: c.acc }); });
      rt(g, p.m === 1 ? '付加重合（連鎖）' : '縮合重合（逐次）', ox - 6, 18, { al: 'left', size: 13, b: 1, col: c.fc });
      const gx = 214, gw = W - gx - 8, gy = 40, gh = 150, h = st.hist, last = h[h.length - 1] || [0, 1, 1];
      g.rect(gx, gy, gw, gh, null, c.line);
      g.poly(h.map(q => [gx + gw * q[0] / 14, gy + gh * (1 - q[1])]), c.mut, 2); g.poly(h.map(q => [gx + gw * q[0] / 14, gy + gh * (1 - Math.min(1, q[2] / 12))]), c.acc, 2);
      rt(g, '単量体の割合', gx + 4, gy + gh + 14, { al: 'left', size: 11, col: c.mut }); rt(g, '平均の長さ', gx + 4, gy + gh + 30, { al: 'left', size: 11, col: c.acc, b: 1 });
      rt(g, `単量体 ${Math.round(last[1] * 100)}%　平均 ${last[2].toFixed(1)}`, gx + gw / 2, gy - 10, { size: 11 });
    }
  }, {
    h: 230, cap: 'カロザースの式。縮合重合の平均重合度は、官能基の反応率 $p$ が 1 にきわめて近くならないと大きくならない。2種類の単量体の物質量比 $r$ が 1 からわずかにずれるだけで、重合度は頭打ちになる。',
    params: [{ k: 'p', l: '反応率 $p$', min: .5, max: .998, step: .002, v: .98 }, { k: 'r', l: '物質量比 $r$', min: .9, max: 1, step: .005, v: 1 }],
    draw(g) {
      const { W, H, c, p } = g, Xn = (pp, r) => (1 + r) / (1 + r - 2 * r * pp);
      const Ax = g.axes({ x: 40, y: 18, w: W - 56, h: H - 50, xmin: .5, xmax: 1, ymin: 0, ymax: 200, yl: '' });
      [50, 100, 150, 200].forEach(v => g.text(String(v), 36, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      [.6, .7, .8, .9, 1].forEach(v => g.text(String(v), Ax.X(v), Ax.Y(0) + 14, { al: 'center', size: 11, col: c.mut }));
      g.text('平均重合度', 44, 16, { size: 11, col: c.mut });
      curve(g, Ax, range(.5, .995, 200), x => Math.min(200, Xn(x, 1)), c.line, 1.5);
      curve(g, Ax, range(.5, .999, 300), x => Math.min(200, Xn(x, p.r)), c.fc, 2.4);
      const v = Xn(p.p, p.r); g.circle(Ax.X(p.p), Ax.Y(Math.min(200, v)), 6, c.acc);
      rt(g, `p = ${p.p.toFixed(3)}, r = ${p.r.toFixed(3)} → 平均 ${v.toFixed(0)}`, W - 12, 34, { al: 'right', size: 12, b: 1 });
      rt(g, `r の上限：${((1 + p.r) / (1 - p.r)).toFixed(0) === 'Infinity' ? '∞' : ((1 + p.r) / (1 - p.r)).toFixed(0)}`, W - 12, 52, { al: 'right', size: 11, col: c.mut });
    }
  }],
  b: `
<h4>2つの重合の決定的な違い</h4>
<p>付加重合は C=C をもつ単量体が π結合を開いてつながる反応、縮合重合は2種類の官能基が水などの小さな分子をとりながら結合する反応です。式の違い以上に、<b>鎖が伸びる道すじ</b>がまったく違います。</p>
<sim0>
<div class="key"><b>付加重合（連鎖重合）</b>：開始剤が分解してできたラジカル R・が C=C を攻撃し、新しいラジカルが鎖の末端にできます。この末端だけが次の単量体と反応するので、1本の鎖は一瞬で数千単位まで伸び、ラジカルどうしが出会うと止まります。<br><b>縮合重合（逐次重合）</b>：どの分子の官能基も同じように反応できるので、まず2量体、4量体…と少しずつ大きくなります。単量体はすぐなくなりますが、長い鎖ができるのは反応の最後の最後です。</div>
<div class="eq">開始：R・ ＋ CH<sub>2</sub>=CHX → R−CH<sub>2</sub>−C・HX<br>成長：…−C・HX ＋ CH<sub>2</sub>=CHX → …−CH<sub>2</sub>CHX−CH<sub>2</sub>−C・HX</div>
<p>付加重合が自然に進むのは、弱い π結合（約 270 kJ/mol）が切れて、より強い σ結合（約 350 kJ/mol）ができるので、1段ごとに約 80 kJ/mol 発熱するからです。ラジカルは置換基 X のついた C に来ます（X との共鳴や超共役で安定）。だから「頭と尾」が交互につながった規則正しい鎖になります。</p>
<div class="uni"><b>天井温度：</b> 付加重合は分子の数が減るので ΔS ＜ 0。$\\Delta G=\\Delta H-T\\Delta S$ が 0 になる温度 $T_c=\\Delta H/\\Delta S$ より高温では、重合より分解（解重合）が有利になります。ポリメタクリル酸メチル（アクリル樹脂）を加熱すると単量体に戻るのはこのためで、リサイクルに利用されています。</div>
<h4>縮合重合で長い鎖をつくる難しさ</h4>
<sim1>
<p>官能基のうち反応した割合を $p$ とすると、数平均の重合度は $\\bar X_n=\\dfrac{1}{1-p}$（カロザースの式）。$p=0.99$（99% 反応）でも 100 にしかなりません。しかも2種類の単量体の比が 1:1 からずれると、少ないほうが使い切られた時点で鎖の両端が同じ官能基になり、それ以上つながれません。</p>
<p>ナイロン66 の工業的製法でヘキサメチレンジアミンとアジピン酸の塩（ナイロン塩、正確に 1:1）をつくってから加熱するのも、実験の界面重合で反応の速い酸塩化物を使うのも、この「高い反応率と正確な比」を実現するためです。ε-カプロラクタムからのナイロン6 は環を開いてつながる<b>開環重合</b>で、何もとれません。</p>
<h4>熱可塑性と熱硬化性：鎖の形の違い</h4>
<p>鎖状の高分子は、加熱すると分子が動いて互いにずれるので軟らかくなります（熱可塑性）。単量体が3か所以上で結合できると、鎖どうしが共有結合で橋かけされた<b>立体網目構造</b>になり、加熱しても分子がずれず、軟化しません（熱硬化性）。フェノール樹脂ではフェノールのオルト・パラの3か所がホルムアルデヒドとつながります。酸触媒では鎖状に近いノボラック（硬化剤が必要）、塩基触媒では −CH<sub>2</sub>OH を多くもつレゾール（加熱だけで橋かけが進む）ができます。</p>
<h4>ビニロン：遠回りする理由と吸湿性</h4>
<p>ビニルアルコールは不安定ですぐアセトアルデヒドになる（ケト・エノール互変異性）ので、酢酸ビニルを付加重合してからけん化してポリビニルアルコールにします。ポリビニルアルコールは OH が多すぎて水に溶けるので、一部の OH をホルムアルデヒドで2つずつつないで（アセタール化）水に溶けなくします。残った OH が水と水素結合するので、綿に似た吸湿性が生まれます。</p>
<h4>ゴムの弾性はエントロピーから</h4>
<p>天然ゴムはシス形のポリイソプレンです。シス形は鎖が折れ曲がって並びにくく、結晶にならずに丸まった形をとります。引っぱると鎖が伸びて並びますが、手を離すと再び丸まります。加硫で S が鎖どうしを橋かけすると、鎖がずれて流れることがなくなり、弾性が増します。トランス形のグッタペルカは鎖がまっすぐで結晶になりやすく、硬い物質です。</p>
<div class="uni"><b>エントロピー弾性：</b> 丸まった鎖のとりうる形の数は、伸びた鎖よりはるかに多い（エントロピーが大きい）ので、ゴムが縮もうとする力の正体はエネルギーではなくエントロピーです。そのため、ゴムを急に伸ばすと温まり、温めると（ばねと逆に）縮みます。</div>
<h4>性質と構造の対応</h4>
<ul><li><b>高密度ポリエチレン</b>：枝分かれが少なく鎖がそろって並び（結晶部分が多い）、硬く不透明。低密度は枝分かれで並べず軟らかい。</li>
<li><b>アラミド繊維</b>：ベンゼン環で曲がらない鎖が、アミド結合の水素結合で強く束ねられ、強度と耐熱性が高い。</li>
<li><b>陽イオン交換樹脂</b>：−SO<sub>3</sub>H の H<sup>+</sup> が Na<sup>+</sup> と入れかわるので、NaCl 水溶液を通すと塩酸が出る。</li>
<li><b>高吸水性高分子</b>：−COO<sup>−</sup> どうしの反発で網目が広がり、内外のイオン濃度差（浸透圧）で水を引きこむ。</li>
<li><b>ポリ乳酸</b>：エステル結合が加水分解されるので、微生物や体内で分解される。</li>
<li><b>ポリアセチレン</b>：単結合と二重結合が交互の長い共役鎖に、ヨウ素などで電子を出し入れすると電気を通す（白川英樹、2000年ノーベル化学賞）。</li>
<li><b>融点が決まらない</b>：分子量に分布があり、結晶部分と非晶部分が混ざるので、ある温度範囲で徐々に軟化する。</li></ul>
<h4>試験での使い方</h4>
<ul><li>C=C の単量体 → 付加重合。2つの官能基 → 縮合重合。環 → 開環重合</li>
<li>熱硬化性＝立体網目（フェノール・尿素・メラミン樹脂）</li>
<li>性質の理由は「鎖の形（直線・枝・網目・シス/トランス）」と「分子間の力（水素結合）」で答える</li></ul>`
});

/* ================= yuki-c 色 ================= */
const LMAX = [0, 171, 217, 258, 290, 334, 364, 390, 410, 430, 445, 451];
function wl2rgb(l) { let r = 0, g_ = 0, b = 0; if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g_ = (l - 440) / 50; b = 1; } else if (l < 510) { g_ = 1; b = (510 - l) / 20; } else if (l < 580) { r = (l - 510) / 70; g_ = 1; } else if (l < 645) { r = 1; g_ = (645 - l) / 65; } else r = 1; return `rgb(${Math.round(r * 255)},${Math.round(g_ * 255)},${Math.round(b * 255)})`; }
function seen(l) { return l < 400 ? ['無色', '#f2f2f2'] : l < 435 ? ['黄緑〜黄', '#d8d834'] : l < 480 ? ['黄〜橙', '#f2a21b'] : l < 490 ? ['橙', '#f07d1b'] : l < 500 ? ['赤', '#d62a22'] : l < 560 ? ['赤紫', '#a0238a'] : l < 580 ? ['紫', '#5f2fa8'] : l < 595 ? ['青', '#2b5fe0'] : l < 605 ? ['緑青', '#1fa5b5'] : ['青緑', '#1fb5a0']; }
PDEEP.add('yuki-c', {
  t: '有機化合物の色はどこから来るのか ― 共役・補色・錯体と呈色反応の正体',
  sims: [{
    h: 250, cap: '単結合と二重結合が交互に続く（共役する）ほど、π電子の最高被占軌道と最低空軌道のエネルギー差が小さくなり、吸収する光の波長が長くなる。吸収が可視域（約 400 nm 以上）に入ると、吸収した色の補色が見える。',
    params: [{ k: 'k', l: '共役した C=C の数', min: 1, max: 11, step: 1, v: 11 }],
    draw(g) {
      const { W, H, c, p } = g, k = p.k, lam = LMAX[k], d = Math.min(14, (W - 40) / (2 * k + 1)), x0 = (W - d * 2 * k) / 2;
      for (let i = 0; i < 2 * k; i++) { const a = [x0 + i * d, 44 + (i % 2 ? -6 : 6)], b = [x0 + (i + 1) * d, 44 + ((i + 1) % 2 ? -6 : 6)]; bd(g, a[0], a[1], b[0], b[1], { n: i % 2 ? 1 : 2, w: 1.5, col: i % 2 ? c.ink : c.fc }); }
      rt(g, k === 1 ? 'エチレン' : k === 2 ? '1,3-ブタジエン' : k === 11 ? 'β-カロテン相当（C=C 11個）' : 'ポリエン（C=C ' + k + '個）', W / 2, 16, { size: 12, b: 1 });
      const sx = 20, sw = W - 40, sy = 96, X = l => sx + (l - 150) / (750 - 150) * sw;
      for (let l = 380; l < 750; l += 4) g.rect(X(l), sy, X(l + 4) - X(l) + .5, 22, wl2rgb(l));
      A(g, .25, () => g.rect(X(150), sy, X(380) - X(150), 22, c.mut));
      [200, 300, 400, 500, 600, 700].forEach(l => g.text(String(l), X(l), sy + 36, { al: 'center', size: 11, col: c.mut }));
      g.text('nm', W - 16, sy + 36, { al: 'right', size: 11, col: c.mut }); rt(g, '紫外線', (X(150) + X(380)) / 2, sy + 11, { size: 11, col: c.ink });
      const xl = X(lam); g.arrow(xl, sy - 22, xl, sy - 2, c.ng, 2); rt(g, '吸収 ' + lam + ' nm', xl, sy - 30, { size: 11, b: 1, col: c.ng });
      const sn = seen(lam); g.rect(W / 2 - 26, 156, 52, 64, sn[1], c.ink); rt(g, '見える色：' + sn[0], W / 2, 236, { size: 13, b: 1, col: c.fc });
      rt(g, lam < 400 ? '紫外線だけ吸収 → 無色' : '吸収した色の補色', W / 2 + 34, 188, { al: 'left', size: 11, col: c.mut });
    }
  }, {
    h: 230, cap: 'ヨウ素デンプン反応。アミロースのらせん（6 単位で1巻き）の中に I<sub>3</sub><sup>−</sup>・I<sub>5</sub><sup>−</sup> が一列に並ぶ。らせんが長いほど並んだヨウ素の電子が広く動けて、長い波長（赤〜橙）を吸収し青く見える。枝分かれでらせんが短いと赤紫〜赤褐色になる。',
    params: [{ k: 'L', l: 'らせんの巻き数', min: 1, max: 12, step: 1, v: 10 }],
    draw(g) {
      const { W, H, c, p } = g, L = p.L, x0 = 20, len = Math.min(W - 120, L * 20), cy = 100, R = 22;
      const col = L >= 7 ? ['濃青（アミロース）', '#1d2f95'] : L >= 4 ? ['赤紫（アミロペクチン）', '#a0238a'] : L >= 2 ? ['赤褐（グリコーゲン）', '#9a3d1c'] : ['ほぼ呈色しない', '#e8d9a0'];
      const pts = (ph, front) => { const a = []; for (let x = 0; x <= len; x += 2) { const th = x / 20 * 2 * PI + ph; if ((Math.cos(th) > 0) === front) a.push([x0 + x, cy + R * Math.sin(th)]); else { if (a.length) { a.push(null); } } } return a; };
      const seg = (arr, cc, w) => { let cur = []; arr.forEach(q => { if (q) cur.push(q); else { if (cur.length > 1) g.poly(cur, cc, w); cur = []; } }); if (cur.length > 1) g.poly(cur, cc, w); };
      seg(pts(g.t, false), c.line, 3);
      const nI = Math.max(1, Math.round(len / 9)); for (let i = 0; i < nI; i++) { const x = x0 + 5 + i * (len - 10) / Math.max(1, nI - 1); g.circle(x, cy, 4, '#7b3fa0'); }
      seg(pts(g.t, true), c.fc, 3.5);
      rt(g, '● ヨウ素（I3^−・I5^−）', x0, cy + 44, { al: 'left', size: 11, col: '#7b3fa0', b: 1 });
      const tx = W - 46; g.rect(tx - 18, 44, 36, 92, col[1], c.ink); g.line(tx - 18, 44, tx - 22, 40, c.ink, 1.5); g.line(tx + 18, 44, tx + 22, 40, c.ink, 1.5);
      rt(g, col[0], W / 2, H - 40, { size: 13, b: 1, col: c.fc }); rt(g, 'らせんが長い ⇄ 吸収の波長が長い', W / 2, H - 18, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>色は「吸収されなかった光」の色</h4>
<p>白い光（すべての色を含む）のうち、物質がある色を吸収すると、残りの光がまざった色（<b>補色</b>）が目に届きます。青（約 450 nm）を吸収すれば黄〜橙に、緑（約 530 nm）を吸収すれば赤紫に見えます。何も吸収しなければ無色（粉なら白）です。</p>
<h4>有機化合物が色をもつ条件：長い共役</h4>
<sim0>
<div class="key">光を吸収すると、電子がエネルギーの低い軌道から高い軌道へ移ります。単結合と二重結合が交互に続く<b>共役系</b>では π電子が分子全体に広がり、広がる範囲が長いほど軌道どうしのエネルギー差 ΔE が小さくなります。$\\lambda=\\dfrac{hc}{\\Delta E}$ なので、吸収する波長が長くなり、やがて可視光に入って色がつきます。エチレン（171 nm）は無色、C=C が11個並ぶ β-カロテン（約 450 nm）は橙色です。</div>
<div class="uni"><b>箱の中の粒子：</b> 長さ $L$ の箱に閉じこめた電子のエネルギーは $E_n=\\dfrac{n^2h^2}{8mL^2}$。共役が長いと $L$ が大きくなり、準位の間隔が $1/L^2$ のように縮みます（電子の数も増えるので、実際の差はほぼ $1/L$ で小さくなる）。「電子が動ける範囲が広いほど、低いエネルギー（長い波長）の光で励起できる」というのが色の根拠です。</div>
<ul><li><b>アゾ染料</b>（p-ヒドロキシアゾベンゼン、橙赤）：2つのベンゼン環が −N=N− でつながり、共役が長い。</li>
<li><b>ニトロ化合物</b>（ニトロベンゼン淡黄、ピクリン酸黄）：NO<sub>2</sub> がベンゼン環と共役し、吸収が可視の端（紫〜青）にかかる。</li>
<li><b>キサントプロテイン反応</b>：芳香族アミノ酸の環がニトロ化されて黄色。アンモニアで塩基性にすると、フェノール性 OH が H<sup>+</sup> を失って O<sup>−</sup> の電子も共役に加わり、吸収が長波長へずれて橙黄色になります。</li>
<li><b>アニリンブラック</b>：アニリンが酸化されて長くつながった共役高分子。可視光をほとんど吸収し黒。</li></ul>
<h4>金属イオンや錯体の色</h4>
<ul><li><b>FeCl<sub>3</sub> の紫・赤紫</b>：フェノキシドの O が Fe<sup>3+</sup> に配位し、配位子から金属へ電子が移る遷移（電荷移動）で強く吸収します。サリチル酸やサリチル酸メチルも、フェノール性 OH が残っていれば呈色します。</li>
<li><b>ビウレット反応の赤紫</b>：Cu<sup>2+</sup> にペプチド結合の N が配位し、d 軌道の分裂が変わって吸収する色がずれます（青い Cu<sup>2+</sup> 水溶液 → 赤紫）。シュワイツァー試薬の深青は [Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup>。</li>
<li><b>K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> の橙赤 → 緑</b>：アルコールを酸化すると Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>（O から Cr への電荷移動で橙）が還元され Cr<sup>3+</sup>（d-d 遷移で緑）になります。色の変化が酸化の目印です。</li>
<li><b>KMnO<sub>4</sub> の赤紫 → 黒い MnO<sub>2</sub></b>（中性・塩基性）、無色の Mn<sup>2+</sup>（酸性）。</li></ul>
<h4>沈殿・固体の色</h4>
<ul><li><b>フェーリング液 → 赤い Cu<sub>2</sub>O</b>：Cu<sub>2</sub>O は半導体で、バンドギャップ（約 2 eV）より大きなエネルギーの青〜緑の光を吸収し、赤を通します。</li>
<li><b>銀鏡</b>：析出した金属銀の自由電子が光をほぼすべて反射するので、鏡になります。</li>
<li><b>CHI<sub>3</sub> の黄色</b>：重い I 原子の非共有電子対が関わる遷移で、紫〜青を吸収します。</li>
<li><b>黒色</b>：CuO、PbS、MnO<sub>2</sub> はいずれも可視光を全体的に吸収します。</li>
<li><b>白色沈殿</b>：2,4,6-トリブロモフェノール、銀アセチリドは可視光を吸収しない固体なので白。</li></ul>
<h4>ヨウ素デンプン反応の色が長さで変わる理由</h4>
<sim1>
<p>アミロースは α-1,4 結合で6単位ごとに1巻きのらせんをつくり、その内側の筒にヨウ素（I<sub>3</sub><sup>−</sup>、I<sub>5</sub><sup>−</sup>）が一列に入りこみます。並んだヨウ素の鎖が長いほど電子が広く動けるので、共役系と同じ理由で長い波長（約 600 nm の橙〜赤）を吸収し、濃い青に見えます。アミロペクチンやグリコーゲンは枝分かれが多くらせんが短いので、赤紫・赤褐色に変わり、まっすぐなセルロースはらせんがないので呈色しません。加熱するとらせんがほどけて色が消え、冷やすと戻ります。</p>
<h4>色が消える反応</h4>
<p>臭素水の赤褐色（Br<sub>2</sub>）は、C=C に付加して無色の C−Br 結合になると消えます。ベンゼンは付加しにくいので、臭素水だけでは脱色しません。</p>
<h4>試験での使い方</h4>
<ul><li>有機の色は「共役が長い（アゾ、ニトロ、カロテン）」か「金属錯体（FeCl<sub>3</sub>、Cu<sup>2+</sup>）」かで整理</li>
<li>FeCl<sub>3</sub> の紫系 → フェノール性 OH。さらし粉の赤紫 → アニリン</li>
<li>赤 Cu<sub>2</sub>O・銀鏡 → 還元性、黄 CHI<sub>3</sub> → CH<sub>3</sub>CO−、デンプンの色はらせんの長さ</li></ul>`
});

/* ================= yuki-n 名前と構造 ================= */
const NEX = [
  { at: [[0, 0], [1, -.5], [2, 0], [3, -.5], [1, -1.6, 'CH3']], bo: [[0, 1], [1, 2], [2, 3], [1, 4]], ch: [0, 1, 2, 3], nm: '2-メチルブタン', wr: '3-メチルブタン', why: '枝に小さい番号（2 ＜ 3）', main: '最も長い炭素鎖：C4 → ブタン' },
  { at: [[0, 0], [1, -.5], [2, 0], [3, -.5], [1, -1.6, 'OH']], bo: [[0, 1], [1, 2], [2, 3], [1, 4]], ch: [0, 1, 2, 3], nm: '2-ブタノール', wr: '3-ブタノール', why: 'OH に小さい番号（2 ＜ 3）', main: 'OH のついた C を含む最長鎖：C4' },
  { at: [[0, 0], [1, -.5], [2, 0], [3, -.5], [2, 1.0, 'CH3']], bo: [[0, 1, 2], [1, 2], [2, 3], [2, 4]], ch: [0, 1, 2, 3], nm: '3-メチル-1-ブテン', wr: '2-メチル-3-ブテン', why: 'C=C を優先して小さい番号（1 ＜ 3）', main: 'C=C を含む最長鎖：C4 → ブテン' },
  { at: [[0, 0], [1, -.5], [2, 0], [3, -.5], [4, 0], [1, -1.6, 'OH'], [3, -1.6, 'CH3']], bo: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [3, 6]], ch: [0, 1, 2, 3, 4], nm: '4-メチル-2-ペンタノール', wr: '2-メチル-4-ペンタノール', why: '枝より OH を優先（OH が 2）', main: 'OH のついた C を含む最長鎖：C5' }];
PDEEP.add('yuki-n', {
  t: '名前はなぜその付け方なのか ― 主鎖・番号・優先順位のルール',
  sims: [{
    h: 260, cap: 'IUPAC 名の決め方。① 主鎖を選ぶ（官能基や C=C を含む最長の鎖）→ ② 官能基が小さい番号になる向きに番号をつける → ③「位置番号-置換基名＋主鎖名＋語尾」と並べる。',
    params: [{ k: 'e', l: '例', min: 1, max: 4, step: 1, v: 1 }],
    draw(g) {
      const { W, H, c, p } = g, E = NEX[p.e - 1], s = stp(g, 2.4, 4).i, u = 44, n = E.ch.length, ox = W / 2 - (n - 1) * u / 2 - 10, oy = 140;
      const P = a => [ox + a[0] * u, oy + a[1] * u];
      rt(g, ['① 構造式（線の折れ目・端が C）', '② 主鎖を選ぶ', '③ 番号をつける向き', '④ 名前を組み立てる'][s], W / 2, 16, { size: 13, b: 1, col: c.fc });
      E.bo.forEach(b => { const A_ = E.at[b[0]], B = E.at[b[1]], a = P(A_), bb = P(B), main = s >= 1 && E.ch.includes(b[0]) && E.ch.includes(b[1]); bd(g, a[0], a[1], bb[0], bb[1], { n: b[2] || 1, s2: B[2] ? 12 : 0, col: main ? c.fc : c.ink, w: main ? 3 : 1.8 }); });
      E.at.forEach((a, i) => { if (a[2]) rt(g, a[2], P(a)[0], P(a)[1], { size: 14, b: 1, col: a[2] === 'OH' ? c.ng : c.ink }); else g.circle(P(a)[0], P(a)[1], 3, s >= 1 && E.ch.includes(i) ? c.fc : c.mut); });
      if (s >= 1) rt(g, E.main, W / 2, 40, { size: 12, col: c.mut });
      if (s >= 2) E.ch.forEach((ai, k) => { const q = P(E.at[ai]), up = E.at[ai][1] < -.2; rt(g, String(k + 1), q[0] + (up ? 0 : 0), q[1] + (up ? -14 : 16) * (E.at[ai][2] ? 1 : 1) + (E.at.some(a => a[2] && Math.abs(a[0] - E.at[ai][0]) < .1 && a[1] * (up ? 1 : -1) > 0) ? 0 : 0), { size: 12, b: 1, col: c.ok }); rt(g, String(n - k), q[0] + 12, q[1] + (up ? 18 : -18), { size: 11, col: c.ng }); });
      if (s >= 2) { rt(g, '緑：正しい向き　赤：逆向き', W / 2, 206, { size: 11, col: c.mut }); rt(g, E.why, W / 2, 224, { size: 12, b: 1, col: c.ok }); }
      if (s >= 3) { rt(g, E.nm, W / 2, 246, { size: 16, b: 1, col: c.fc }); }
      else if (s === 2) rt(g, '× ' + E.wr, W / 2, 246, { size: 12, col: c.ng });
    }
  }],
  b: `
<h4>名前は「構造を一意に復元するための暗号」</h4>
<p>IUPAC 名は、名前を見ただけで誰でも同じ構造式を書けるように作られています。そのためには「どの鎖を主鎖にするか」「どちらから番号をつけるか」を全員が同じ手順で決める必要があります。ルールはすべて、<b>名前を1つに決めるため</b>にあります。</p>
<sim0>
<div class="key">① <b>主鎖</b>：最も重要な官能基（OH、C=C など）を含む、最も長い炭素鎖。<br>② <b>番号</b>：主な官能基（語尾で表すもの）にできるだけ小さい番号を。それで決まらなければ枝に小さい番号を。<br>③ <b>並べ方</b>：位置番号-置換基名＋主鎖名＋語尾（-アン、-エン、-オール…）。同じ置換基が2つならジ、3つならトリ。</div>
<h4>主鎖の名前と語尾</h4>
<p>炭素数 1〜10 はメタン・エタン・プロパン・ブタン・ペンタン・ヘキサン・ヘプタン・オクタン・ノナン・デカン。C5 以上はギリシャ語の数詞（penta＝5、hexa＝6）なので覚えやすく、C1〜C4 は昔の慣用名（methyl＝木の酒、メタノールが木の乾留で得られたことに由来）が残ったものです。</p>
<ul><li>アルケン -エン：1-ブテン、2-ブテン（C=C の始まりの番号）。2-ブテンは両端に違う基があるのでシス・トランスがある</li>
<li>アルコール -オール：1-プロパノール、2-プロパノール。OH の位置で級（第一級・第二級）が決まり、酸化生成物も変わる</li>
<li>アルデヒド -アール、ケトン -オン、カルボン酸 -酸</li></ul>
<p>官能基の優先順位はおおよそ カルボン酸 ＞ エステル ＞ アルデヒド ＞ ケトン ＞ アルコール ＞ アミン ＞ C=C の順で、上位のものが語尾になります。乳酸 CH<sub>3</sub>CH(OH)COOH を IUPAC 名で書くと 2-ヒドロキシプロパン酸で、COOH の C が1番になります。</p>
<h4>エーテル・エステルの名前</h4>
<p>エーテルは O の両側のアルキル基をアルファベット順に並べます（ethyl ＜ methyl なのでエチルメチルエーテル）。エステル R−COO−R′ は「カルボン酸名＋アルキル基名」（酢酸エチル、ギ酸メチル、サリチル酸メチル）で、どちらの側から来たかが名前でわかります。</p>
<h4>芳香族の位置：o・m・p</h4>
<p>二置換ベンゼンは、置換基どうしが隣（1,2）ならオルト（o-）、1つおいて（1,3）ならメタ（m-）、向かい合わせ（1,4）ならパラ（p-）です。キシレン・クレゾール・フタル酸の3つの異性体はこれで区別します。三置換以上は番号で書きます（2,4,6-トリニトロフェノール＝ピクリン酸）。</p>
<div class="uni"><b>慣用名が残る理由：</b> トルエン（トルーバルサムという樹脂から）、フェノール（ギリシャ語 phainein＝照らす、石炭ガス灯の副産物）、サリチル酸（ヤナギ Salix から）、ギ酸（アリ formica、アリを蒸留して得た）のように、IUPAC 名より前から使われて定着した名前は、IUPAC も正式に認めています。クメン（イソプロピルベンゼン）、スチレン（ビニルベンゼン）、アニリン（アミノベンゼン）も同様です。マレイン酸（シス）とフマル酸（トランス）は IUPAC では (Z)-、(E)-ブテン二酸です。</div>
<h4>試験での使い方</h4>
<ul><li>名前から構造：主鎖を書く → 番号の位置に置換基・官能基を置く</li>
<li>構造から名前：官能基を含む最長鎖 → 官能基に小さい番号 → 位置番号-置換基＋主鎖＋語尾</li>
<li>o・m・p は 1,2 / 1,3 / 1,4</li></ul>`
});
})();
