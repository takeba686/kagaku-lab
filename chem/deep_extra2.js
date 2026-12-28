/* 化学：くわしい解説（分析ゲーム・思考問題） */
(() => {
const FONT = '"M PLUS Rounded 1c","Hiragino Sans",sans-serif', PI = Math.PI;
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
/* 化学式テキスト：英字や ) の直後の数字は下付き、^ のあとは上付き */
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
  if (o.measure) { k.restore(); return w; }
  let cx = o.al === 'left' ? x : o.al === 'right' ? x - w : x - w / 2;
  if (o.bg) { k.fillStyle = o.bg; k.fillRect(cx - 3, y - sz * .66, w + 6, sz * 1.32); }
  k.fillStyle = o.col || g.c.ink;
  for (const q of segs) { k.font = q.m ? fS : fN; k.fillText(q.t, cx, y + (q.m === 'sub' ? sz * .3 : q.m === 'sup' ? -sz * .36 : 0)); cx += q.w; }
  k.restore(); return w;
}
function hexp(cx, cy, r) { return [0, 1, 2, 3, 4, 5].map(i => [cx + r * Math.cos(-PI / 2 + i * PI / 3), cy + r * Math.sin(-PI / 2 + i * PI / 3)]); }
function ring(g, cx, cy, r, col) {
  const v = hexp(cx, cy, r); col = col || g.c.ink;
  for (let i = 0; i < 6; i++) { const a = v[i], b = v[(i + 1) % 6]; g.line(a[0], a[1], b[0], b[1], col, 1.8); }
  g.circle(cx, cy, r * .55, null, col, 1.5); return v;
}
function A(g, a, fn) { g.ctx.save(); g.ctx.globalAlpha = cl(a, 0, 1); fn(); g.ctx.restore(); }
function rr(g, x, y, w, h, r, fill, col, lw) { const k = g.ctx; k.save(); k.beginPath(); k.moveTo(x + r, y); k.arcTo(x + w, y, x + w, y + h, r); k.arcTo(x + w, y + h, x, y + h, r); k.arcTo(x, y + h, x, y, r); k.arcTo(x, y, x + w, y, r); k.closePath(); if (fill) { k.fillStyle = fill; k.fill(); } if (col) { k.strokeStyle = col; k.lineWidth = lw || 1.5; k.stroke(); } k.restore(); }
const tw = (g, s, size, b) => { g.ctx.save(); g.ctx.font = `${b ? 800 : 500} ${size}px ${FONT}`; const w = g.ctx.measureText(s).width; g.ctx.restore(); return w; };
const NM={"bz":"ベンゼン","nb":"ニトロベンゼン","ahc":"アニリン塩酸塩","an":"アニリン","aca":"アセトアニリド","dz":"塩化ベンゼンジアゾニウム","ph":"フェノール","pn":"ナトリウムフェノキシド","bs":"ベンゼンスルホン酸","bsn":"ベンゼンスルホン酸ナトリウム","cb":"クロロベンゼン","cu":"クメン","chp":"クメンヒドロペルオキシド","ssa":"サリチル酸ナトリウム","sa":"サリチル酸","asa":"アセチルサリチル酸","ms":"サリチル酸メチル","azo":"p-ヒドロキシアゾベンゼン","tol":"トルエン","bal":"ベンズアルデヒド","boh":"ベンジルアルコール","ba":"安息香酸","bk":"安息香酸カリウム","ebz":"安息香酸エチル","eb":"エチルベンゼン","sty":"スチレン","ps":"ポリスチレン","ma":"無水マレイン酸","mac":"マレイン酸","col":"シクロヘキサノール","ce":"シクロヘキセン","adp":"アジピン酸","n66":"ナイロン66","ox":"o-キシレン","pha":"フタル酸","pan":"無水フタル酸","px":"p-キシレン","tpa":"テレフタル酸","pet":"PET","cac":"炭化カルシウム","ac":"アセチレン","et":"エチレン","eo":"エタノール","al":"アセトアルデヒド","aa":"酢酸","ah":"無水酢酸","ea":"酢酸エチル","de":"ジエチルエーテル","ona":"ナトリウムエトキシド","dce":"1,2-ジクロロエタン","vc":"塩化ビニル","pvc":"ポリ塩化ビニル","va":"酢酸ビニル","pva":"ポリ酢酸ビニル","pvo":"ポリビニルアルコール","vin":"ビニロン","san":"酢酸ナトリウム","me":"メタン","cal":"酢酸カルシウム","ace":"アセトン","ipa":"2-プロパノール","pe":"プロペン","glu":"グルコース"};
const ED=[["bz","nb","濃硝酸と濃硫酸、約60℃","ニトロ化"],["nb","ahc","Sn と濃塩酸","還元"],["nb","an","H2（Ni触媒）","還元"],["ahc","an","NaOH水溶液","弱塩基の遊離"],["an","ahc","塩酸","中和"],["an","aca","無水酢酸","アセチル化"],["aca","ahc","濃塩酸を加えて加熱","加水分解"],["an","dz","NaNO2 と塩酸、氷冷","ジアゾ化"],["dz","ph","水溶液を5℃以上に温める","加水分解"],["dz","azo","ナトリウムフェノキシド、氷冷","ジアゾカップリング"],["bz","bs","濃硫酸を加えて加熱","スルホン化"],["bs","bsn","NaOH水溶液","中和"],["bsn","pn","NaOH（固体）と融解","アルカリ融解"],["bz","cb","Cl2（Fe触媒）","塩素化"],["cb","pn","NaOH水溶液、高温・高圧","置換"],["pn","ph","CO2 と水、常温・常圧","弱酸の遊離"],["pn","ssa","CO2、高温・高圧","コルベ・シュミット反応"],["ph","pn","NaOH水溶液","中和"],["bz","cu","プロペン（酸触媒）","イソプロピル化"],["cu","chp","空気（O2）で酸化","酸化"],["chp","ph","希硫酸","分解"],["chp","ace","希硫酸（もう一方の生成物）","分解"],["ssa","sa","希硫酸","弱酸の遊離"],["sa","ssa","NaHCO3水溶液","弱酸の遊離"],["sa","asa","無水酢酸","アセチル化"],["sa","ms","メタノールと濃硫酸","エステル化"],["bz","tol","CH3Cl（AlCl3触媒）","メチル化"],["tol","bk","中性の KMnO4 水溶液と加熱","酸化"],["bk","ba","塩酸","弱酸の遊離"],["tol","bal","穏やかに酸化","酸化"],["boh","bal","穏やかに酸化","酸化"],["bal","boh","H2（Ni触媒）","還元"],["bal","ba","空気（O2）で酸化","酸化"],["ba","ebz","エタノールと濃硫酸","エステル化"],["bz","eb","エチレン（酸触媒）","エチル化"],["eb","sty","触媒で脱水素","脱水素"],["sty","ps","付加重合させる","付加重合"],["bz","ma","O2（V2O5触媒）、高温","酸化"],["ma","mac","水","加水分解"],["ph","col","H2（Ni触媒）","付加"],["col","ce","濃硫酸を加えて加熱","分子内脱水"],["ce","adp","硫酸酸性の KMnO4 水溶液","酸化開裂"],["adp","n66","ヘキサメチレンジアミン","縮合重合"],["ox","pha","KMnO4 で酸化し、酸性にする","酸化"],["pha","pan","加熱する","分子内脱水"],["px","tpa","KMnO4 で酸化し、酸性にする","酸化"],["tpa","pet","エチレングリコール","縮合重合"],["cac","ac","水","アセチレンの生成"],["ac","et","H2（触媒、1分子だけ）","付加"],["ac","al","水（HgSO4触媒）","付加"],["ac","vc","HCl（触媒）","付加"],["ac","va","酢酸（触媒）","付加"],["ac","bz","赤熱した鉄に触れさせる","3分子重合"],["et","eo","水（リン酸触媒）","付加"],["et","dce","Cl2","付加"],["et","al","O2（PdCl2・CuCl2触媒）","ワッカー法"],["dce","vc","熱分解する","脱離"],["vc","pvc","付加重合させる","付加重合"],["va","pva","付加重合させる","付加重合"],["pva","pvo","NaOH水溶液でけん化","けん化"],["pvo","vin","ホルムアルデヒド","アセタール化"],["glu","eo","酵母","アルコール発酵"],["eo","et","濃硫酸、160〜170℃","分子内脱水"],["eo","de","濃硫酸、130〜140℃","分子間脱水"],["eo","al","硫酸酸性の K2Cr2O7 水溶液","酸化"],["eo","ona","金属ナトリウム","置換"],["eo","ea","酢酸と濃硫酸","エステル化"],["ona","eo","水","弱酸の遊離"],["al","aa","空気（O2）で酸化","酸化"],["al","eo","H2（Ni触媒）","還元"],["aa","ah","脱水剤と加熱","脱水"],["aa","ea","エタノールと濃硫酸","エステル化"],["aa","san","NaOH水溶液","中和"],["aa","cal","CaCO3","弱酸の遊離"],["ea","san","NaOH水溶液でけん化","けん化"],["san","me","NaOH（固体）と加熱","脱炭酸"],["cal","ace","乾留する","熱分解"],["ace","ipa","H2（Ni触媒）","還元"],["ipa","ace","硫酸酸性の K2Cr2O7 水溶液","酸化"],["ipa","pe","濃硫酸を加えて加熱","分子内脱水"],["pe","ipa","水（リン酸触媒）","付加"]];

/* ================= yuki-org 未知の有機化合物 ================= */
const OT = [['wat', '水'], ['na', 'Na'], ['bic', 'NaHCO3'], ['fe', 'FeCl3'], ['ag', '銀鏡'], ['io', 'ヨードホルム'], ['br', '臭素水'], ['ble', 'さらし粉'], ['hcl', '希塩酸'], ['oh', 'NaOH加熱']];
const OR = {
  wat: { 溶: '水と混ざる', 浮: '水に浮く', 沈: '油状で沈む', 固: '固体で溶けない', 少: '少し溶ける' },
  na: { H: 'H2 の泡' }, bic: { C: 'CO2 の泡' }, fe: { 紫: '紫色', 赤: '赤紫色' }, ag: { 銀: '銀が付く' }, io: { 黄: '黄色沈殿' },
  br: { 脱: '脱色（沈殿なし）', 白: '白色沈殿' }, ble: { 赤: '赤紫色' }, hcl: { 溶: '塩になり溶ける' }, oh: { 溶: '溶けて均一に' }
};
const OC = [['エタノール', '溶', 'na:H,io:黄'], ['1-プロパノール', '溶', 'na:H'], ['アセトアルデヒド', '溶', 'ag:銀,io:黄'], ['アセトン', '溶', 'io:黄'], ['酢酸', '溶', 'na:H,bic:C'], ['ギ酸', '溶', 'na:H,bic:C,ag:銀'],
  ['ジエチルエーテル', '浮', ''], ['酢酸エチル', '浮', 'oh:溶'], ['シクロヘキセン', '浮', 'br:脱'], ['フェノール', '少', 'na:H,fe:紫,br:白,oh:溶'], ['アニリン', '沈', 'br:白,ble:赤,hcl:溶'],
  ['サリチル酸', '固', 'na:H,bic:C,fe:赤,oh:溶'], ['安息香酸', '固', 'na:H,bic:C,oh:溶'], ['サリチル酸メチル', '沈', 'na:H,fe:赤,oh:溶'], ['ニトロベンゼン', '沈', ''], ['ベンズアルデヒド', '沈', 'ag:銀'],
  ['乳酸', '溶', 'na:H,bic:C,io:黄'], ['マレイン酸', '溶', 'na:H,bic:C,br:脱'], ['フマル酸', '固', 'na:H,bic:C,br:脱']].map(([n, w, s]) => { const r = { wat: w }; s.split(',').filter(Boolean).forEach(p => { const [k, v] = p.split(':'); r[k] = v; }); return { n, r }; });
const obs = (i, k) => OC[i].r[k] || '−';
const obsT = (i, k) => { const v = obs(i, k); return v === '−' ? '変化なし' : OR[k][v]; };
const groups = (cands, k) => { const m = {}; cands.forEach(i => { const v = obs(i, k); (m[v] = m[v] || []).push(i); }); return m; };
function orgPlan(tg) {
  let cand = OC.map((_, i) => i); const seq = [], used = [];
  while (cand.length > 1 && seq.length < 5) {
    let best = null;
    OT.forEach(([k], j) => { if (used.includes(k)) return; const gr = Object.values(groups(cand, k)), mx = Math.max(...gr.map(x => x.length)), sc = mx * 100 - gr.length; if (!best || sc < best.sc) best = { k, sc, j }; });
    used.push(best.k); const o = obs(tg, best.k), nx = cand.filter(i => obs(i, best.k) === o);
    seq.push({ k: best.k, j: best.j, before: cand, after: nx }); cand = nx;
  }
  return seq;
}
PDEEP.add('yuki-org', {
  t: '試薬の反応から正体をしぼれるのはなぜか ― 官能基ごとの「反応する理由」と組み合わせ方',
  sims: [{
    h: 262, cap: '候補19種から、毎回「いちばん候補を減らせる試験」を選んで絞り込む。灰色は消えた候補。試料を変えると、使う試験の順番も変わる。',
    params: [{ k: 's', l: '正体（番号）', min: 1, max: 19, step: 1, v: 1 }],
    resetOnChange: true,
    init(g) { g.state.seq = orgPlan(g.p.s - 1); },
    draw(g) {
      const { W, c } = g, tg = g.p.s - 1, seq = g.state.seq, n = seq.length, T1 = 2.4, tot = n * T1 + 3, u = g.t % tot, si = Math.min(n, Math.floor(u / T1)), f = si < n ? (u - si * T1) / T1 : 1;
      const cw = (W - 16) / 3, ch = 21, y0 = 58;
      if (si < n) {
        const s = seq[si];
        rt(g, `試験${si + 1}：${OT[s.j][1]}`, 10, 16, { al: 'left', size: 13, b: 1, col: c.fc });
        if (f > .3) rt(g, '→ ' + obsT(tg, s.k), 10, 36, { al: 'left', size: 13, b: 1, col: c.acc });
      } else rt(g, `判定：${OC[tg].n}（試験${n}回）`, 10, 18, { al: 'left', size: 14, b: 1, col: c.ok });
      const left = si < n ? (f > .55 ? seq[si].after.length : seq[si].before.length) : 1;
      g.text(`残り ${left} 種`, W - 10, 18, { al: 'right', size: 13, b: 1, col: c.mut });
      OC.forEach((o, i) => {
        const x = 8 + (i % 3) * cw, y = y0 + Math.floor(i / 3) * (ch + 5);
        let alive = 1, dying = 0;
        for (let k = 0; k < Math.min(si, n); k++) if (!seq[k].after.includes(i)) alive = 0;
        if (alive && si < n && seq[si].before.includes(i) && !seq[si].after.includes(i)) dying = ease((f - .45) / .3);
        const a = alive ? 1 - dying * .75 : .25, me = i === tg && si >= n;
        A(g, a, () => {
          rr(g, x + 1, y, cw - 4, ch, 6, me ? c.ok : null, me ? null : alive ? c.fc : c.line, 1.3);
          g.text(o.n, x + cw / 2 - 1, y + 15, { al: 'center', size: 11, b: me, col: me ? c.bg : c.ink });
        });
        if (si < n && seq[si].before.includes(i) && f > .3) { const v = obs(i, seq[si].k), bx = x + cw - 18; rr(g, bx, y - 7, 14, 13, 4, c.acc); g.text(v === '−' ? '無' : v, bx + 7, y + 4, { al: 'center', size: 10.5, b: 1, col: c.bg }); }
        if (!alive || dying > .5) g.line(x + 6, y + ch / 2, x + cw - 9, y + ch / 2, c.ng, 1.2);
      });
      const hist = seq.slice(0, Math.min(si + 1, n)).map(s => OT[s.j][1]).join(' → ');
      rt(g, '順番：' + hist, 10, g.H - 12, { al: 'left', size: 11, col: c.mut });
    }
  }, {
    h: 268, cap: '19種すべてに1回ずつ試したとき、結果が何通りに分かれるか（右の数）と、最悪の場合に残る候補数（棒）。棒が短いほど、最初の1手として強い。',
    draw(g) {
      const { W, c } = g, all = OC.map((_, i) => i), rows = OT.map(([k, n]) => { const gr = groups(all, k), v = Object.values(gr); return { n, k, gr, mx: Math.max(...v.map(x => x.length)), ng: v.length }; });
      const x0 = 92, bw = W - x0 - 48, y0 = 26, dh = 19, gr = ease(g.t / 1.5), hi = Math.floor(g.t / 1.6) % rows.length;
      g.text('最悪で残る候補', x0, 14, { size: 11, col: c.mut }); g.text('結果の種類', W - 6, 14, { al: 'right', size: 11, col: c.mut });
      const bestMx = Math.min(...rows.map(r => r.mx));
      rows.forEach((r, i) => {
        const y = y0 + i * dh, on = i === hi;
        if (on) A(g, .14, () => g.rect(2, y - 2, W - 4, dh - 2, c.acc));
        rt(g, r.n, x0 - 6, y + 7, { al: 'right', size: 11, b: on, col: on ? c.acc : c.ink });
        const L = bw * r.mx / 19 * gr; g.rect(x0, y + 1, L, dh - 7, r.mx === bestMx ? c.ok : c.a2);
        g.text(String(r.mx), x0 + L + 4, y + 11, { size: 11, col: c.mut });
        g.text(r.ng + '通り', W - 6, y + 11, { al: 'right', size: 11, col: c.mut });
      });
      const r = rows[hi], det = Object.entries(r.gr).sort((a, b) => b[1].length - a[1].length).map(([v, l]) => `${v === '−' ? '無' : v}=${l.length}`).join('・');
      rt(g, `${r.n}：${det}`, W / 2, g.H - 26, { size: 12, b: 1, col: c.acc });
      g.text('水は5通りに分かれ、最悪でも8種まで減る', W / 2, g.H - 8, { al: 'center', size: 11, col: c.mut });
    }
  }],
  b: `
<h4>試験は「この原子団をもつか？」という質問</h4>
<p>未知試料の判定は、試薬ごとに<b>反応する官能基が決まっている</b>ことを使った推理です。どの試薬も「この結合（原子団）がある分子だけが反応する」理由をもっています。理由がわかれば、結果の組み合わせから候補を論理的に消していけます。</p>
<sim0>
<h4>水との混ざり方：極性と水素結合</h4>
<p>水は O−H で強く水素結合しあう液体です。分子が水の網目に入れるのは、自分も O−H や C=O で水と水素結合でき、しかも炭化水素部分が小さいときだけです。炭素数3以下のアルコール、アルデヒド、ケトン、カルボン酸はよく混ざります。</p>
<p>溶けないものは密度で浮き沈みが分かれます。ジエチルエーテル（0.71 g/cm<sup>3</sup>）、酢酸エチル（0.90）、シクロヘキセン（0.81）は水に浮き、ニトロベンゼン（1.20）、サリチル酸メチル（1.18）、ベンズアルデヒド（1.04）、アニリン（1.02）は沈みます。重い原子（N, O）を多く含み、平らな環が密に並ぶほど重くなります。</p>
<p>マレイン酸とフマル酸は同じ分子式なのに、溶けやすさが大きく違います。トランス形のフマル酸は分子間で水素結合の網目をつくって結晶が強く（融点約290℃）、水が入りこめません。シス形のマレイン酸は分子内で水素結合し、結晶が弱い（融点133℃）ので水によく溶けます。</p>
<h4>Na・NaHCO<sub>3</sub>・塩酸：O−H と酸・塩基の強さ</h4>
<p>Na は H<sup>+</sup> を還元して H<sub>2</sub> にします。O−H 結合さえあればアルコールでも反応し、O−H をもたないエーテル、エステル、アルデヒド、ケトンは反応しません。</p>
<div class="eq">2R−OH ＋ 2Na → 2R−ONa ＋ H<sub>2</sub></div>
<p>NaHCO<sub>3</sub> は、炭酸（pKa 6.4）より強い酸だけから H<sup>+</sup> を受け取ります。カルボン酸（pKa 3〜5）は CO<sub>2</sub> を出し、フェノール（pKa 10）やアルコールは出しません。逆に塩酸に溶けるのは、N の非共有電子対で H<sup>+</sup> を受け取れる塩基のアニリンだけです。</p>
<div class="key">反応の向きは「H<sup>+</sup> はより弱い酸の側に落ち着く」で決まります。<br>Na → O−H があるか／NaHCO<sub>3</sub> → 炭酸より強い酸か／NaOH → フェノールも含めて酸か／塩酸 → 塩基か。<br>この4つで、酸性の強さの段階がそのまま読み取れます。</div>
<h4>銀鏡反応：ホルミル基の C−H が酸化される</h4>
<p>アルデヒドの −CHO は、C に H が直接ついているので、その H を O に置きかえる形で簡単に酸化されます（カルボン酸の段階へ上がる）。Ag<sup>+</sup> はその電子を受け取って銀になります。</p>
<div class="eq">R−CHO ＋ 2[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup> ＋ 3OH<sup>−</sup><br>→ R−COO<sup>−</sup> ＋ 2Ag ＋ 4NH<sub>3</sub> ＋ 2H<sub>2</sub>O</div>
<p>ケトンは C=O の C に H がなく、酸化するには C−C 結合を切る必要があるので反応しません。ギ酸 H−COOH は H−C(=O)− の部分をもつので、カルボン酸なのに銀鏡も陽性です。</p>
<h4>ヨードホルム・FeCl<sub>3</sub>・臭素水・さらし粉</h4>
<p>ヨードホルム反応は CH<sub>3</sub>CO− の α 水素が3つとも I に置きかわり、CI<sub>3</sub><sup>−</sup> が外れて CHI<sub>3</sub>（黄色）になる反応です。CH<sub>3</sub>CH(OH)− は I<sub>2</sub> に酸化されて CH<sub>3</sub>CO− になるので陽性です（エタノール、乳酸）。酢酸や酢酸エチルは、C=O に隣の O の電子が流れこんで α 水素が抜けにくく、さらに塩基性では酢酸が陰イオンになるので陰性です。</p>
<p>FeCl<sub>3</sub> の呈色は、ベンゼン環に<b>直接</b>ついた O−H が Fe<sup>3+</sup> に配位した錯体の色です。サリチル酸メチルも OH が残っているので赤紫色になります。</p>
<p>臭素水は2通りの理由で反応します。C=C には Br<sub>2</sub> が<b>付加</b>して無色の化合物になるだけ（沈殿なし）です。フェノールやアニリンは、O や N の電子が環に流れこんでオルト・パラ位が電子豊富になり、触媒なしで3か所が<b>置換</b>されて、水に溶けない 2,4,6-トリブロモ体の白色沈殿になります。さらし粉はアニリンの N を酸化して赤紫色の物質にします。</p>
<h4>組み合わせて絞り込む</h4>
<sim1>
<p>最初の1手は、結果が何通りにも分かれる「水」が強力です。そのあと、残った候補の中で差が出る試験を選びます。よく出るペアと決め手は次の通りです。</p>
<ul><li>エタノール／1-プロパノール → ヨードホルム</li><li>酢酸／ギ酸 → 銀鏡、酢酸／乳酸 → ヨードホルム</li><li>サリチル酸／サリチル酸メチル → NaHCO<sub>3</sub></li><li>ベンズアルデヒド／ニトロベンゼン → 銀鏡</li><li>マレイン酸／フマル酸 → 水への溶けやすさ</li></ul>
<div class="uni"><b>情報量と分光法：</b>19種から1つを選ぶのに必要な情報は $\\log_2 19\\approx4.2$ ビットです。陽性・陰性の2通りしかない試験は1回で最大1ビット、5通りに分かれる水なら最大 $\\log_2 5\\approx2.3$ ビット得られます。だから多くの候補を2つに割る試験、多くの結果に分かれる試験から使うのが効率的です。<br>大学や研究の現場では、試薬の代わりに<b>赤外吸収（IR）</b>で C=O（約1700 cm<sup>−1</sup>）や O−H（約3300 cm<sup>−1</sup>、幅広い）を見て、<b>核磁気共鳴（<sup>1</sup>H NMR）</b>でアルデヒドの H（化学シフト約9〜10 ppm）やカルボン酸の H（10〜12 ppm）を見分け、<b>質量分析</b>で分子量を決めます。どれも「官能基ごとの性質の違い」を測っている点は試薬の推理と同じです。</div>
<h4>試験での使い方</h4>
<ul><li>まず水への溶け方と浮き沈みで、低分子の極性分子／中性の油／芳香族の固体を分ける。</li><li>酸性の強さは Na → NaHCO<sub>3</sub> → NaOH の順に「どこまで反応するか」で段階を決める。</li><li>還元性（銀鏡・フェーリング）は −CHO とギ酸、ヨードホルムは CH<sub>3</sub>CO− と CH<sub>3</sub>CH(OH)−、FeCl<sub>3</sub> は環に直接ついた OH。</li><li>臭素水は「脱色だけ＝C=C」「白色沈殿＝フェノール・アニリン」と結果の見え方まで区別する。</li></ul>`
});

/* ================= yuki-route 合成ルート ================= */
const RTS = [['bz', 'azo'], ['bz', 'asa'], ['cu', 'n66'], ['nb', 'ph'], ['bz', 'ps'], ['ph', 'adp'], ['cac', 'pvc'], ['ac', 'vin'], ['et', 'ace'], ['et', 'me'], ['glu', 'aa'], ['aa', 'ipa']];
function bfs(a) { const d = { [a]: 0 }, pv = { [a]: null }, q = [a]; while (q.length) { const n = q.shift(); for (const e of ED) if (e[0] === n && !(e[1] in d)) { d[e[1]] = d[n] + 1; pv[e[1]] = e; q.push(e[1]); } } return { d, pv }; }
const NUMS = '①②③④⑤⑥⑦⑧';
PDEEP.add('yuki-route', {
  t: '反応の地図で最短ルートが見つかるのはなぜか ― 酸化数のはしご・付加と脱離・ベンゼンの置換',
  sims: [{
    h: 280, cap: '出発物質から1手で行ける物質（1手の列）、2手で行ける物質…と波のように広げる（幅優先探索）。目的物に最初に届いた道が最短ルート。線は「どこから来たか」。',
    params: [{ k: 'r', l: 'ルート', min: 1, max: RTS.length, step: 1, v: 1 }],
    init(g) {
      const [a, b] = RTS[g.p.r - 1], { d, pv } = bfs(a), D = d[b], path = []; let m = b; while (pv[m]) { path.unshift(pv[m]); m = pv[m][0]; }
      const onP = new Set([a, ...path.map(e => e[1])]), L = [];
      for (let i = 0; i <= D; i++) { const ks = Object.keys(d).filter(k => d[k] === i), p = ks.find(k => onP.has(k)), o = ks.filter(k => k !== p), mid = Math.floor(o.length / 2); L.push([...o.slice(0, mid), p, ...o.slice(mid)]); }
      g.state = { a, b, D, path, L, pv, onP };
    },
    draw(g) {
      const { W, c } = g, S = g.state, { D, L, path } = S, top = 40, gh = 104, xs = i => 22 + i * (W - 44) / D, pos = {};
      L.forEach((ks, i) => ks.forEach((k, j) => pos[k] = [xs(i), top + (j + .5) * gh / ks.length]));
      const tw0 = .55 * (D + 1), tot = tw0 + .7 * D + 3.2, u = g.t % tot, wave = u / .55, ph = u < tw0 ? -1 : Math.floor((u - tw0) / .7);
      rt(g, `${NM[S.a]} → ${NM[S.b]}`, W / 2, 14, { size: 13, b: 1, col: c.fc });
      g.text(`最短 ${D} 手`, W / 2, 32, { al: 'center', size: 11, col: c.mut });
      L.forEach((ks, i) => {
        const a = cl(wave - i, 0, 1);
        ks.forEach(k => { const e = S.pv[k]; if (e && a > 0) A(g, a * .5, () => g.line(pos[e[0]][0], pos[e[0]][1], pos[k][0], pos[k][1], c.line, 1)); });
        ks.forEach(k => A(g, a, () => g.circle(pos[k][0], pos[k][1], ks.length > 10 ? 2.5 : 3.5, c.mut)));
        A(g, a, () => g.text(i + '手', xs(i), top + gh + 14, { al: 'center', size: 11, col: c.mut }));
      });
      path.forEach((e, i) => { if (ph >= i) { const p0 = pos[e[0]], p1 = pos[e[1]], f = ph > i ? 1 : ease((u - tw0 - .7 * i) / .5); g.line(p0[0], p0[1], lerp(p0[0], p1[0], f), lerp(p0[1], p1[1], f), c.acc, 3); } });
      g.circle(pos[S.a][0], pos[S.a][1], 6, c.fc); g.circle(pos[S.b][0], pos[S.b][1], 6, c.ok);
      path.forEach((e, i) => { if (ph > i || (ph === i && u - tw0 - .7 * i > .45)) { const q = pos[e[1]]; g.circle(q[0], q[1] - 11, 7, c.acc); g.text(String(i + 1), q[0], q[1] - 7, { al: 'center', size: 11, b: 1, col: c.bg }); } });
      let y = top + gh + 34; const maxW = W - 14;
      path.forEach((e, i) => {
        if (ph < i) return;
        const s1 = `${NUMS[i]} ${e[2]}`, s2 = `→ ${NM[e[1]]}`, w1 = rt(g, s1, 0, 0, { size: 11, measure: 1 }), w2 = rt(g, s2, 0, 0, { size: 11, b: 1, measure: 1 });
        if (w1 + w2 + 6 < maxW) { rt(g, s1, 8, y, { al: 'left', size: 11 }); rt(g, s2, 8 + w1 + 6, y, { al: 'left', size: 11, b: 1, col: c.acc }); y += 15; }
        else { rt(g, s1, 8, y, { al: 'left', size: 11 }); y += 14; rt(g, s2, 22, y, { al: 'left', size: 11, b: 1, col: c.acc }); y += 15; }
      });
    }
  }, {
    h: 270, cap: '縦軸は、反応する炭素の酸化数（C<sub>2</sub>・C<sub>3</sub> は全炭素の合計）。上へ＝酸化、下へ＝還元、横へ＝水などの付加・脱離（酸化数は変わらない）。',
    params: [{ k: 's', l: '系列', min: 1, max: 3, step: 1, v: 1 }],
    draw(g) {
      const { W, c } = g, P = [
        { lv: [-6, 0], nd: [['CH3CH3', -6, 0], ['CH2=CH2', -4, 0], ['CH3CH2OH', -4, 1], ['CH≡CH', -2, 0], ['CH3CHO', -2, 1], ['CH3COOH', 0, 1]],
          ed: [[1, 2, 'H2O付加（リン酸）'], [2, 4, 'K2Cr2O7 で酸化'], [4, 5, 'O2 で酸化'], [2, 1, '濃硫酸 160〜170℃で脱水'], [1, 0, 'H2 付加（還元）'], [3, 1, 'H2 を1分子付加（還元）'], [3, 4, 'H2O付加（HgSO4）'], [4, 2, 'H2 で還元']] },
        { lv: [-8, -2], nd: [['CH3CH2CH3', -8, 0], ['CH2=CHCH3', -6, 0], ['CH3CH(OH)CH3', -6, 1], ['CH3COCH3', -4, 1], ['これ以上は C−C を切る', -2, 1]],
          ed: [[1, 2, 'H2O付加'], [2, 3, 'K2Cr2O7 で酸化'], [3, 2, 'H2 で還元'], [2, 1, '濃硫酸で脱水'], [1, 0, 'H2 付加'], [3, 4, '第二級→ケトンで止まる']] },
        { lv: [-3, 3], nd: [['C6H5CH3', -3, 0], ['C6H5CH2OH', -1, 1], ['C6H5CHO', 1, 1], ['C6H5COOH', 3, 0]],
          ed: [[0, 2, '穏やかに酸化'], [1, 2, '穏やかに酸化'], [2, 1, 'H2 で還元'], [2, 3, 'O2 で酸化'], [0, 3, 'KMnO4 で側鎖を酸化']] }][g.p.s - 1];
      const y0 = 26, y1 = g.H - 54, Y = v => lerp(y1, y0, (v - P.lv[0]) / (P.lv[1] - P.lv[0])), X = col => col ? W * .72 : W * .36;
      for (let v = P.lv[0]; v <= P.lv[1]; v += (g.p.s === 3 ? 2 : 2)) { g.line(34, Y(v), W - 6, Y(v), c.line, 1, [2, 4]); g.text((v > 0 ? '+' : '') + v, 28, Y(v) + 4, { al: 'right', size: 11, col: c.mut }); }
      g.text('酸化数', 4, 12, { size: 11, col: c.mut });
      const T1 = 2, n = P.ed.length, i = Math.floor(g.t / T1) % n, f = ease((g.t % T1) / 1.2), pt = k => [X(P.nd[k][2]), Y(P.nd[k][1])];
      const bw = P.nd.map(([s_]) => rt(g, s_, 0, 0, { size: 12, b: 1, measure: 1 }) / 2 + 5);
      const trim = (p, q, k) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, d = Math.min(Math.abs(ux) > .01 ? bw[k] / Math.abs(ux) : 1e9, Math.abs(uy) > .01 ? 11 / Math.abs(uy) : 1e9); return [p[0] + ux * d, p[1] + uy * d]; };
      P.ed.forEach(([a, b], j) => { const p = pt(a), q = pt(b), dy = q[1] - p[1], col = Math.abs(dy) < 1 ? c.a2 : dy < 0 ? c.acc : c.a3, on = j === i, L = Math.hypot(q[0] - p[0], dy) || 1, sg = a < b ? 1 : -1, ox = -dy / L * 4 * sg, oy = (q[0] - p[0]) / L * 4 * sg, s0 = trim(p, q, a), s1 = trim(q, p, b); A(g, on ? 1 : .35, () => g.arrow(s0[0] + ox, s0[1] + oy, s1[0] + ox, s1[1] + oy, col, on ? 2.4 : 1.4)); });
      P.nd.forEach(([s, v, col], k) => { const [x, y] = pt(k), last = g.p.s === 2 && k === 4; rt(g, s, x, y, { size: last ? 11 : 12, b: !last, bg: c.bg, col: last ? c.ng : c.ink }); });
      const [a, b, lab] = P.ed[i], p = pt(a), q = pt(b), dy = q[1] - p[1];
      g.circle(lerp(p[0], q[0], f), lerp(p[1], q[1], f), 6, Math.abs(dy) < 1 ? c.a2 : dy < 0 ? c.acc : c.a3);
      const kind = Math.abs(dy) < 1 ? '付加・脱離（酸化数そのまま）' : dy < 0 ? '酸化（酸化数が上がる）' : '還元（酸化数が下がる）';
      rt(g, lab, W / 2, g.H - 32, { size: 12, b: 1, col: Math.abs(dy) < 1 ? c.a2 : dy < 0 ? c.acc : c.a3 });
      g.text(kind, W / 2, g.H - 10, { al: 'center', size: 11, col: c.mut });
    }
  }, {
    h: 220, cap: 'ベンゼン環に −OH や −NH<sub>2</sub> は直接つけられない。強い求電子剤 NO<sub>2</sub><sup>+</sup> でまず N を入れ、還元・ジアゾ化で「付けかえる」。',
    draw(g) {
      const { W, c } = g, ST = [['', 'ベンゼン'], ['NO2', 'ニトロベンゼン'], ['NH3Cl', 'アニリン塩酸塩'], ['NH2', 'アニリン'], ['N2Cl', '塩化ベンゼンジアゾニウム'], ['OH', 'フェノール']];
      const RX = [['濃HNO3＋濃H2SO4', 'ニトロ化', 'NO2^+（濃硫酸が HNO3 からつくる）が', '電子の多いベンゼン環を攻撃して置換する'],
        ['Sn＋濃HCl', '還元', 'N の酸化数 +3 → −3。Sn が電子を渡す', '塩酸中なので塩（−NH3^+Cl^−）で得られる'],
        ['NaOH 水溶液', '弱塩基の遊離', 'OH^− が H^+ を奪い、弱い塩基の', 'アニリンが油状で遊離する（pKa 4.6）'],
        ['NaNO2＋HCl（氷冷）', 'ジアゾ化', 'HNO2 が −NH2 を −N2^+ に変える', '5℃をこえると分解するので氷冷'],
        ['5℃以上に温める', '加水分解', 'N2 が抜け、水が攻撃して −OH になる', 'N2 は非常に安定なので外れやすい']];
      const T1 = 2.8, i = Math.floor(g.t / T1) % 5, f = (g.t % T1) / T1, xL = W * .2, xR = W * .8, cy = 92, r = 24;
      const mol = (x, k, a) => A(g, a, () => { const v = ring(g, x, cy, r); if (ST[k][0]) { g.line(v[0][0], v[0][1], v[0][0], v[0][1] - 16, c.ink, 1.8); rt(g, ST[k][0], v[0][0], v[0][1] - 26, { size: 13, b: 1, col: c.acc }); } rt(g, ST[k][1], x, cy + r + 16, { size: 11, col: c.mut }); });
      mol(xL, i, 1); mol(xR, i + 1, ease((f - .25) / .25));
      const ax = W * .36, bx = W * .64; g.arrow(ax, cy, lerp(ax, bx, ease(f / .25)), cy, c.fc, 2.2);
      rt(g, RX[i][0], W / 2, cy - 16, { size: 11, b: 1, col: c.fc }); g.text(RX[i][1], W / 2, cy + 20, { al: 'center', size: 11, col: c.mut });
      g.text(`段階 ${i + 1} / 5`, 8, 16, { size: 11, col: c.mut });
      if (f > .45) { rt(g, RX[i][2], W / 2, 172, { size: 12, col: c.ink }); rt(g, RX[i][3], W / 2, 194, { size: 12, col: c.ink }); }
      if (i === 4 && f > .5) for (let k = 0; k < 5; k++) { const yy = cy - 40 - ((g.t * 30 + k * 11) % 40); g.text('N2', xR + 30 + (k % 2) * 12, yy, { size: 11, col: c.a2 }); }
    }
  }],
  b: `
<h4>反応の地図は「官能基の変換表」</h4>
<p>合成ルートの地図に並ぶ矢印は、ばらばらの暗記事項ではありません。ほとんどが次の4種類のどれかです。</p>
<ol><li><b>酸化・還元</b>：アルコール → アルデヒド → カルボン酸、ニトロ → アミン</li><li><b>付加・脱離</b>：アルケン ⇄ アルコール、アセチレンへの付加</li><li><b>置換</b>：ベンゼンのニトロ化・スルホン化・塩素化、エステル化</li><li><b>酸・塩基</b>：塩にする／弱酸・弱塩基を遊離させる</li></ol>
<p>どの矢印がどの種類かがわかれば、「次にどの試薬を選べば目的の官能基に近づくか」を理由つきで選べます。</p>
<h4>酸化数のはしご</h4>
<sim1>
<p>炭素の酸化数で並べると、地図の縦の位置が決まります。O との結合が1本増えるか、H との結合が1本減るごとに、その炭素の酸化数は1上がります。</p>
<div class="eq">CH<sub>3</sub>CH<sub>2</sub>OH →（K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>）CH<sub>3</sub>CHO →（O<sub>2</sub>）CH<sub>3</sub>COOH</div>
<div class="key">水の付加・脱離では酸化数の合計は変わりません。エチレンとエタノールはどちらも合計 −4、アセチレンとアセトアルデヒドはどちらも −2 です。だからアセチレンに水を付加するとアセトアルデヒドになり、エタノールを脱水するとエチレンに戻ります。<br>第二級アルコールはケトンで止まり、第三級アルコールは酸化されにくい。これ以上酸化するには C−C 結合を切る必要があるからです。</div>
<p>トルエンの側鎖は、環のすぐ隣の C−H が切れやすい（できたラジカルが環に広がって安定する）ので、KMnO<sub>4</sub> で長さにかかわらず −COOH まで酸化されます。中性の KMnO<sub>4</sub> なら安息香酸カリウムで得られるので、塩酸で遊離させます。</p>
<h4>付加と脱離：条件で行き先が変わる</h4>
<p>エタノールに濃硫酸を加えると、160〜170℃では分子内脱水でエチレン、130〜140℃では分子間脱水でジエチルエーテルになります。高温ほど、分子の数が増える（エントロピーが増える）分子内脱水が有利になるからです。逆向きの水の付加はリン酸触媒で行います。</p>
<p>酢酸カルシウムの乾留でアセトン、酢酸ナトリウムと NaOH（固体）の加熱でメタンが得られるのも、カルボン酸塩から CO<sub>2</sub>（炭酸塩）が外れる脱炭酸として一つにまとめられます。</p>
<p>アセチレンは HCl、CH<sub>3</sub>COOH、H<sub>2</sub>O を付加して、塩化ビニル、酢酸ビニル、アセトアルデヒドになります。水を付加した直後のビニルアルコールは不安定で、すぐ H が移ってアセトアルデヒドになります。</p>
<h4>ベンゼンの置換基は「付けかえ」でつくる</h4>
<sim2>
<p>ベンゼン環は安定な π 電子の輪なので、強い求電子剤しか反応しません。使えるのは NO<sub>2</sub><sup>+</sup>（ニトロ化）、SO<sub>3</sub>（スルホン化）、Fe 触媒で分極した Cl<sub>2</sub>（塩素化）、酸触媒でできる炭素陽イオン（クメンなど）くらいです。</p>
<div class="eq">HNO<sub>3</sub> ＋ 2H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup> ＋ H<sub>3</sub>O<sup>+</sup> ＋ 2HSO<sub>4</sub><sup>−</sup></div>
<p>−OH や −NH<sub>2</sub> は直接つけられないので、入れやすい基を入れてから変えます。フェノールへは、①クメン法（クメン → 空気酸化 → 希硫酸、アセトンも同時に得られる）、②スルホン化 → アルカリ融解、③クロロベンゼン → 高温高圧の NaOH、④ジアゾニウム塩の加水分解、の4つの道があります。フェノキシドに CO<sub>2</sub> を高温高圧で反応させるとサリチル酸ナトリウムになります（コルベ・シュミット反応）。</p>
<div class="uni"><b>置換になる理由（芳香族求電子置換）：</b>NO<sub>2</sub><sup>+</sup> が環の π 電子を受け取ると、正電荷が環に広がった中間体（σ 錯体、アレニウムイオン）ができます。ここで付加物になるより、H<sup>+</sup> を放して芳香族性（6個の π 電子の輪、約150 kJ/mol の安定化）を取り戻すほうがずっと有利なので、全体として「置換」になります。アルケンが付加を選ぶのとは対照的です。</div>
<h4>逆合成：目的物から逆にたどる</h4>
<sim0>
<p>例えば「クメン → ナイロン66」（最短6手）は、クメン法でフェノールをつくり、H<sub>2</sub> で環を飽和してシクロヘキサノール、脱水してシクロヘキセン、KMnO<sub>4</sub> で C=C を切ってアジピン酸、最後にヘキサメチレンジアミンと縮合重合します。環を開くには「C=C をつくってから酸化開裂」という2段構えが要る、という理由がわかれば、途中の脱水の1手も自然に選べます。</p>
<p>最短ルートを探すときは、目的物から「1手前に何があればよいか」を逆にたどります（逆合成）。アセチルサリチル酸なら、アセチル化の前はサリチル酸、その前はサリチル酸ナトリウム、その前はナトリウムフェノキシドです。この「定番の手前」を覚えておくと、出発物質から前向きに探すより早く道が見つかります。</p>
<div class="uni"><b>コンピューターによる合成計画：</b>E. J. Corey が体系化した逆合成解析では、目的分子の結合を仮想的に切り、手に入る出発物質まで木のように展開します。図のように「1手で届く物質の集合」を広げていく方法は<b>幅優先探索</b>で、最初に目的物に届いた道が最短になることが保証されます。現在の合成計画ソフトも、反応データベースの上でこれを工夫した探索を行っています。</div>
<h4>試験での使い方</h4>
<ul><li>矢印を「酸化・還元／付加・脱離／置換／酸・塩基」に分類し、酸化数のどの段にいるかを意識する。</li><li>塩（−ONa、−COONa、−NH<sub>3</sub>Cl）になったら、強い酸・塩基で遊離させる1手を忘れない。</li><li>ベンゼン環の −NH<sub>2</sub> はニトロ化 → 還元、−OH はクメン法など4ルート、アゾ化合物はジアゾ化（氷冷）→ カップリング。</li><li>長いルートは目的物から逆算し、「定番の手前」につないで考える。</li></ul>`
});

/* ================= yuki-sep 混合物の分離 ================= */
// [名前, pKa（酸 HA または共役酸 BH+）, 酸か塩基か, log P（中性分子のエーテル層/水層の目安）]
const SP = [['アニリン', 4.6, 'b', .9], ['安息香酸', 4.2, 'a', 1.9], ['フェノール', 10.0, 'a', 1.5], ['ニトロベンゼン', null, 'n', 1.85]];
const Dof = (s, pH) => { const P = Math.pow(10, s[3]); if (s[2] === 'n') return P; return s[2] === 'a' ? P / (1 + Math.pow(10, pH - s[1])) : P / (1 + Math.pow(10, s[1] - pH)); };
const fW = (s, pH) => 1 / (1 + Dof(s, pH)); // 等体積で1回振ったときの水層の割合
const ionF = (s, pH) => s[2] === 'n' ? 0 : s[2] === 'a' ? 1 / (1 + Math.pow(10, s[1] - pH)) : 1 / (1 + Math.pow(10, pH - s[1]));
const spCol = (c, i) => [c.a2, c.acc, c.a4, c.a3][i];
PDEEP.add('yuki-sep', {
  t: '酸や塩基の水溶液で有機物が水層へ移るのはなぜか ― pKa の比較と分配',
  sims: [{
    h: 270, cap: '水層の pH を動かすと、イオンになった分子（縁取りのある粒）だけが下の水層へ移る。目盛りの「塩酸」「NaHCO<sub>3</sub>」「NaOH」の位置で、誰が移るか確かめよう（エーテルと水は等体積、1回振った場合）。',
    params: [{ k: 'pH', l: '水層の pH', min: 0, max: 14, step: .1, v: 8.3 }],
    resetOnChange: false,
    init(g) { const m = []; SP.forEach((_, i) => { for (let k = 0; k < 10; k++) m.push({ i, k, x: 0, y: 0, ph: Math.random() * 7, init: 0 }); }); g.state.m = m; },
    draw(g) {
      const { W, H, c } = g, pH = g.p.pH, fx = 14, fw = 150, yT = 30, yM = 112, yB = 196;
      // 漏斗
      A(g, c.dark ? .22 : .16, () => { g.rect(fx, yT, fw, yM - yT, '#e8c860'); g.rect(fx, yM, fw, yB - yM, '#4aa3ff'); });
      g.poly([[fx, yT - 8], [fx, yB], [fx + fw / 2 - 8, yB + 26], [fx + fw / 2 - 8, yB + 40]], c.mut, 1.5); g.poly([[fx + fw, yT - 8], [fx + fw, yB], [fx + fw / 2 + 8, yB + 26], [fx + fw / 2 + 8, yB + 40]], c.mut, 1.5);
      g.line(fx, yM, fx + fw, yM, c.mut, 1, [4, 3]);
      g.text('エーテル層（上）', fx + 4, yT + 12, { size: 11, col: c.mut }); g.text('水層（下）', fx + 4, yM + 13, { size: 11, col: c.mut });
      const dt = g.dt || 0;
      g.state.m.forEach(o => {
        const s = SP[o.i], inW = o.k < Math.round(fW(s, pH) * 10), ion = inW && ionF(s, pH) > .5;
        const ty0 = inW ? yM + 22 : yT + 22, ty1 = inW ? yB - 10 : yM - 10, tx = fx + 12 + ((o.k * 37 + o.i * 23) % 126), tyy = ty0 + ((o.k * 53 + o.i * 31) % 1000) / 1000 * (ty1 - ty0);
        if (!o.init) { o.x = tx; o.y = tyy; o.init = 1; }
        const k = 1 - Math.exp(-dt * 3); o.x += (tx - o.x) * k; o.y += (tyy - o.y) * k;
        const jx = Math.sin(g.t * 2 + o.ph) * 3, jy = Math.cos(g.t * 1.7 + o.ph) * 3;
        g.circle(o.x + jx, o.y + jy, 5, spCol(c, o.i), ion ? c.ink : null, 1.6);
      });
      // 右：割合
      const x0 = fx + fw + 14, bw = W - x0 - 8;
      g.text('水層へ移る割合', x0, 16, { size: 11, col: c.mut });
      SP.forEach((s, i) => {
        const y = 32 + i * 40, fw_ = fW(s, pH);
        g.circle(x0 + 5, y, 5, spCol(c, i)); g.text(s[0], x0 + 14, y + 4, { size: 11, b: 1 });
        g.rect(x0, y + 10, bw, 9, null, c.line); g.rect(x0, y + 10, bw * fw_, 9, spCol(c, i));
        g.text((fw_ * 100).toFixed(fw_ > .995 || fw_ < .005 ? 1 : 0) + '%', x0 + bw, y + 4, { al: 'right', size: 11, col: c.mut });
      });
      // pH 目盛り
      const ax = x0, aw = bw, ay = 210, X = v => ax + aw * v / 14;
      g.line(ax, ay, ax + aw, ay, c.mut, 1.2); [0, 7, 14].forEach(v => g.text(String(v), X(v), ay + 13, { al: 'center', size: 11, col: c.mut }));
      [[1, '塩酸'], [8.3, 'NaHCO3'], [13, 'NaOH']].forEach(([v, n], j) => { g.line(X(v), ay - 4, X(v), ay + 4, c.fc, 2); rt(g, n, X(v), ay - 12 - (j === 1 ? 12 : 0), { size: 11, col: c.fc, b: 1 }); });
      g.circle(X(pH), ay, 5, c.acc); g.text('pH ' + pH.toFixed(1), X(pH), H - 10, { al: 'center', size: 12, b: 1, col: c.acc });
      g.text('縁取り＝イオン', fx + 4, H - 10, { size: 11, col: c.mut });
    }
  }, {
    h: 262, cap: 'pH を左から右へ動かしたときの、水層へ移る割合（等体積・1回）。縦の点線が3つの試薬のおよその pH。2つの曲線の間に入る試薬を選べば、2つを分けられる。',
    draw(g) {
      const { W, c } = g, ax = g.axes({ x: 30, y: 22, w: W - 44, h: 164, xmin: 0, xmax: 14, ymin: 0, ymax: 1 }); g.text('水層の割合', 30, 13, { size: 11, col: c.mut }); [0, 7, 14].forEach(v => g.text(String(v), ax.X(v), 214, { al: 'center', size: 11, col: c.mut })); g.text('pH', ax.X(10.5), 214, { al: 'center', size: 11, col: c.mut }); g.text('1', 24, ax.Y(1) + 4, { al: 'right', size: 11, col: c.mut }); g.text('0', 24, ax.Y(0) + 4, { al: 'right', size: 11, col: c.mut });
      [[1, '塩酸'], [8.3, 'NaHCO3'], [13, 'NaOH']].forEach(([v, n]) => { g.line(ax.X(v), 22, ax.X(v), 186, c.line, 1, [3, 3]); rt(g, n, ax.X(v), 198, { size: 11, col: c.fc }); });
      const xs = Array.from({ length: 141 }, (_, i) => i / 10);
      SP.forEach((s, i) => g.poly(xs.map(x => [ax.X(x), ax.Y(fW(s, x))]), spCol(c, i), 2.2));
      const u = (g.t * 1.6) % 28, pH = u < 14 ? u : 28 - u;
      g.line(ax.X(pH), 22, ax.X(pH), 186, c.ink, 1.2);
      SP.forEach((s, i) => { const v = fW(s, pH); g.circle(ax.X(pH), ax.Y(v), 4, spCol(c, i)); });
      SP.forEach((s, i) => g.text(`${s[0]} ${Math.round(fW(s, pH) * 100)}%`, 8 + (i % 2) * (W / 2), g.H - 26 + Math.floor(i / 2) * 16, { size: 11, b: 1, col: spCol(c, i) }));
      g.text('pH ' + pH.toFixed(1), W - 6, 34, { al: 'right', size: 11, b: 1, col: c.ink });
    }
  }, {
    h: 230, cap: '水層 30 mL から、エーテル合計 30 mL で抽出する。1回で使うより、3回に分けたほうが多く取り出せる。D は分配比（エーテル層の濃度 ÷ 水層の濃度）。',
    params: [{ k: 'D', l: '分配比 D', min: 1, max: 10, step: 1, v: 3 }],
    draw(g) {
      const { W, c, p } = g, D = p.D, plans = [[1, '30 mL × 1回'], [3, '10 mL × 3回'], [6, '5 mL × 6回']];
      const T1 = 5, ph = (g.t % T1) / T1;
      plans.forEach(([n, lab], j) => {
        const y = 38 + j * 58, x0 = 96, bw = W - x0 - 54, v = 30 / n, q = 30 / (30 + D * v);
        g.text(lab, x0 - 8, y + 14, { al: 'right', size: 12, b: 1 });
        g.rect(x0, y, bw, 22, null, c.line);
        let rem = 1; const done = Math.min(n, Math.floor((g.t % T1) / .5) + 1);
        for (let k = 0; k < n; k++) { const take = rem * (1 - q); if (k < done) { g.rect(x0 + bw * (1 - rem), y, bw * take, 22, k % 2 ? c.a3 : c.ok); } rem *= q; }
        const got = 1 - Math.pow(q, done);
        g.text(`${Math.round(got * 100)}%`, x0 + bw + 6, y + 15, { size: 12, b: 1, col: c.ok });
        g.text(`1回ごとに水層に ${Math.round(q * 100)}% が残る`, x0, y + 38, { size: 11, col: c.mut });
      });
      g.text('取り出せた割合（緑）', 96, 20, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>層を移る鍵は「電荷をもつかどうか」</h4>
<p>分液漏斗の中では、ジエチルエーテル（密度 0.71 g/cm<sup>3</sup>）が上、水が下に分かれます。中性の有機分子は、水の水素結合の網目を壊してまで水に入るより、同じく無極性に近いエーテルの中にいるほうが安定です。一方、イオンは水分子に囲まれて（水和して）大きく安定化しますが、エーテルはイオンをほとんど溶かせません。</p>
<p>そこで、酸や塩基の水溶液で有機物を<b>塩（イオン）に変えたものだけ</b>を水層へ移す、というのが抽出による分離の原理です。</p>
<sim0>
<h4>どの試薬で誰が動くか：pKa の比較</h4>
<p>H<sup>+</sup> の受け渡しは、強い酸から、より弱い酸の共役塩基へと進みます。おもな pKa（25℃）は次の通りです。</p>
<ul><li>カルボン酸：安息香酸 4.2、サリチル酸 3.0</li><li>炭酸 H<sub>2</sub>CO<sub>3</sub>：6.4</li><li>フェノール：10.0</li><li>アニリニウムイオン C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub><sup>+</sup>：4.6</li></ul>
<div class="eq">C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> ＋ HCl → C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub><sup>+</sup>Cl<sup>−</sup></div>
<div class="eq">C<sub>6</sub>H<sub>5</sub>COOH ＋ NaHCO<sub>3</sub><br>→ C<sub>6</sub>H<sub>5</sub>COONa ＋ H<sub>2</sub>O ＋ CO<sub>2</sub></div>
<div class="eq">C<sub>6</sub>H<sub>5</sub>OH ＋ NaOH → C<sub>6</sub>H<sub>5</sub>ONa ＋ H<sub>2</sub>O</div>
<div class="key">NaHCO<sub>3</sub> の HCO<sub>3</sub><sup>−</sup> が受け取れるのは、炭酸（pKa 6.4）より強い酸の H<sup>+</sup> だけ。だから<b>カルボン酸は移るがフェノールは残る</b>。NaOH の OH<sup>−</sup> は水（pKa 約15.7）の共役塩基なので、フェノールまで中和します。<br>塩酸ではアニリン（共役酸の pKa 4.6）が H<sup>+</sup> を受け取って陽イオンになります。ニトロベンゼンやトルエンは酸性も塩基性もないので、最後までエーテル層に残ります。</div>
<div class="uni"><b>ヘンダーソン・ハッセルバルヒの式：</b>弱酸 HA の電離の割合は水層の pH で決まります。
<div class="eq">$\\mathrm{pH}=\\mathrm{p}K_a+\\log_{10}\\dfrac{[\\mathrm{A^-}]}{[\\mathrm{HA}]}$</div>
NaHCO<sub>3</sub> 水溶液（pH 約8.3）では、安息香酸は $[\\mathrm{A^-}]/[\\mathrm{HA}]=10^{8.3-4.2}\\approx10^{4}$ でほぼ全部が陰イオン、フェノールは $10^{8.3-10.0}\\approx0.02$ で約2%しか電離しません。<br>中性分子の分配係数を $P$ とすると、見かけの分配比は $D=\\dfrac{P}{1+10^{\\,\\mathrm{pH}-\\mathrm{p}K_a}}$（塩基なら指数は $\\mathrm{p}K_a-\\mathrm{pH}$）。pH が pKa より2上がるごとに、エーテルにいられる割合が約100分の1になります。</div>
<sim1>
<h4>試薬の順番に理由がある</h4>
<p>酸を分けるときは<b>弱い塩基から先に</b>使います。いきなり NaOH を使うと、カルボン酸とフェノールが両方とも塩になって同じ水層に入ってしまいます。NaHCO<sub>3</sub> でカルボン酸だけを抜き、そのあと NaOH でフェノールを抜けば、別々に取り出せます。塩基のアニリンは酸性の水溶液でしか動かないので、塩酸の操作はいつ行ってもかまいませんが、最初に行うのが定番です。</p>
<h4>水層から取り戻す</h4>
<p>水層に移した塩は、より強い酸・塩基を加えれば元の分子に戻り、水に溶けにくいので析出したり油状に分かれたりします。これをエーテルで再び抽出して回収します。</p>
<div class="eq">C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub>Cl ＋ NaOH → C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> ＋ NaCl ＋ H<sub>2</sub>O</div>
<div class="eq">C<sub>6</sub>H<sub>5</sub>COONa ＋ HCl → C<sub>6</sub>H<sub>5</sub>COOH↓ ＋ NaCl</div>
<div class="eq">C<sub>6</sub>H<sub>5</sub>ONa ＋ CO<sub>2</sub> ＋ H<sub>2</sub>O → C<sub>6</sub>H<sub>5</sub>OH ＋ NaHCO<sub>3</sub></div>
<p>フェノキシドとカルボン酸塩が混ざった水層に CO<sub>2</sub> を通すと、炭酸より弱い酸であるフェノールだけが遊離します。塩酸だと両方遊離するので、ここでも pKa の比較が使えます。</p>
<h4>1回で全部は移らない：分配と抽出のくり返し</h4>
<sim2>
<div class="uni"><b>くり返し抽出の式：</b>水層 $V_w$ に溶けた物質を、分配比 $D$ のエーテル $V_e$ で1回抽出すると、水層に残る割合は $q=\\dfrac{V_w}{V_w+DV_e}$ です。同じ量を $n$ 回に分けると残りは $q^n$ になります。$D=3$、30 mL の水から30 mL のエーテルで1回なら 25% 残りますが、10 mL ずつ3回なら $(0.5)^3=12.5\\%$ まで減ります。少量ずつ何回も抽出するのが効率的です。</div>
<h4>試験での使い方</h4>
<ul><li>まず各物質を「塩基／カルボン酸／フェノール類／中性」に分類する。</li><li>NaHCO<sub>3</sub> は炭酸より強い酸だけ、NaOH はフェノールまで、塩酸は塩基（アミン）だけを水層へ移す。</li><li>水層からの回収は「より強い酸・塩基で遊離 → エーテル抽出」。フェノールとカルボン酸塩の混合物なら CO<sub>2</sub> でフェノールだけ戻る。</li><li>エーテル層が上、水層が下。中性物質は最後までエーテル層に残る。</li></ul>`
});

/* ================= yuki-t 有機の思考問題 ================= */
const fmt = (x, d) => x.toFixed(d);
const EA = [['液体 A', 7.4, 17.6, '9.0', 74], ['エステル', 8.8, 17.6, '7.2', 88], ['芳香族エステル', 13.6, 35.2, '7.2', 136]];
const form = (c, h, o) => `C${c}H${h}${o ? 'O' + (o > 1 ? o : '') : ''}`;
PDEEP.add('yuki-t', {
  t: '少ない手がかりから構造が決まるのはなぜか ― 元素分析・不飽和度・反応・異性体・量的関係の型',
  sims: [{
    h: 262, cap: 'CO<sub>2</sub> の C と H<sub>2</sub>O の H は、すべて試料から来たもの。残りが O。物質量の比 → 組成式 → 分子量で何倍かを決めて分子式。',
    params: [{ k: 's', l: '試料', min: 1, max: 3, step: 1, v: 1 }],
    draw(g) {
      const { W, c } = g, [nm, m, co2, h2o, M] = EA[g.p.s - 1], C = co2 * 12 / 44, H = +h2o * 2 / 18, O = m - C - H, nC = C / 12, nH = H, nO = O / 16, mn = Math.min(nC, nH, nO);
      const rc = Math.round(nC / mn), rh = Math.round(nH / mn), ro = Math.round(nO / mn), ew = rc * 12 + rh + ro * 16, k = Math.round(M / ew), U = (2 * rc * k + 2 - rh * k) / 2;
      const L = [[`${nm} ${m} mg → CO2 ${co2} mg、H2O ${h2o} mg`, c.ink, 1],
        [`C：${co2} × 12/44 = ${fmt(C, 2)} mg`, c.a2, 0], [`H：${h2o} × 2/18 = ${fmt(H, 2)} mg`, c.a3, 0], [`O：${m} − ${fmt(C, 2)} − ${fmt(H, 2)} = ${fmt(O, 2)} mg`, c.a4, 0],
        [`C : H : O = ${fmt(nC, 3)} : ${fmt(nH, 3)} : ${fmt(nO, 3)}`, c.ink, 0], [`　　　　 = ${rc} : ${rh} : ${ro}`, c.ink, 1],
        [`組成式 ${form(rc, rh, ro)}（式量 ${ew}）`, c.fc, 1], [`${M} ÷ ${ew} = ${k} → 分子式 ${form(rc * k, rh * k, ro * k)}`, c.acc, 1], [`不飽和度 (2×${rc * k}+2−${rh * k})/2 = ${U}`, c.mut, 0]];
      const T1 = 1.3, n = Math.min(L.length, Math.floor((g.t % (T1 * L.length + 3)) / T1) + 1);
      L.slice(0, n).forEach(([s, col, b], i) => rt(g, s, 10, 16 + i * 22 + (i >= 4 ? 26 : 0), { al: 'left', size: 12, b, col }));
      if (n >= 4) { const x0 = 10, bw = W - 20, y = 16 + 3 * 22 + 14; let x = x0; [[C, c.a2, 'C'], [H, c.a3, 'H'], [O, c.a4, 'O']].forEach(([v, col, s]) => { const w = bw * v / m; g.rect(x, y, w, 14, col); if (w > 16) g.text(s, x + w / 2, y + 11, { al: 'center', size: 11, b: 1, col: c.bg }); x += w; }); }
    }
  }, {
    h: 250, cap: 'C<sub>4</sub>H<sub>10</sub>O の構造異性体。まず炭素骨格（直鎖・枝分かれ）を決め、OH を C に、O を C−C 結合の間に置く。細い丸は、対称で同じになる位置。',
    draw(g) {
      const { W, c } = g, s = W / 340, P = q => [q[0] * s, q[1]];
      const B = [[30, 110], [72, 86], [114, 110], [156, 86]].map(P), I = [[212, 122], [254, 98], [296, 122], [254, 54]].map(P);
      const IS = [['1-ブタノール', '第一級アルコール → 酸化でアルデヒド', 'B', 'c', 0, [3]], ['2-ブタノール', '第二級 → ケトン。不斉炭素あり', 'B', 'c', 1, [2]],
        ['2-メチル-1-プロパノール', '第一級アルコール', 'I', 'c', 0, [2, 3]], ['2-メチル-2-プロパノール', '第三級 → 酸化されにくい', 'I', 'c', 1, []],
        ['メチルプロピルエーテル', 'Na と反応しない', 'B', 'b', 0, [2]], ['ジエチルエーテル', 'Na と反応しない', 'B', 'b', 1, []], ['メチルイソプロピルエーテル', 'Na と反応しない', 'I', 'b', 0, [1, 2]]];
      const T1 = 2.2, i = Math.floor(g.t / T1) % 7, it = IS[i];
      const bondsB = [[0, 1], [1, 2], [2, 3]], bondsI = [[0, 1], [1, 2], [1, 3]];
      const sk = (pts, bonds, on) => A(g, on ? 1 : .35, () => { bonds.forEach(([a, b]) => g.line(pts[a][0], pts[a][1], pts[b][0], pts[b][1], c.ink, 2)); pts.forEach(p => { g.circle(p[0], p[1], 10, c.bg, c.ink, 1.5); g.text('C', p[0], p[1] + 4, { al: 'center', size: 11, b: 1 }); }); });
      sk(B, bondsB, it[2] === 'B'); sk(I, bondsI, it[2] === 'I');
      g.text('直鎖', 92 * s, 150, { al: 'center', size: 11, col: c.mut }); g.text('枝分かれ', 254 * s, 150, { al: 'center', size: 11, col: c.mut });
      const pts = it[2] === 'B' ? B : I, bonds = it[2] === 'B' ? bondsB : bondsI;
      if (it[3] === 'c') {
        const p = pts[it[4]], dirB = [[0, 1], [0, -1], [0, 1], [0, -1]], dirI = [[0, 1], [1, -.5]], d = it[2] === 'B' ? dirB[it[4]] : dirI[it[4]], L = 28, q = [p[0] + d[0] * L, p[1] + d[1] * L];
        g.line(p[0] + d[0] * 10, p[1] + d[1] * 10, q[0], q[1], c.ok, 2); rt(g, 'OH', q[0] + d[0] * 10, q[1] + d[1] * 8, { size: 13, b: 1, col: c.ok });
        it[5].forEach(j => g.circle(pts[j][0], pts[j][1], 14, null, c.ok, 1.2));
        if (i === 1) g.text('*', p[0] + 12, p[1] - 6, { size: 15, b: 1, col: c.acc });
      } else {
        const [a, b] = bonds[it[4]], m = [(pts[a][0] + pts[b][0]) / 2, (pts[a][1] + pts[b][1]) / 2];
        g.circle(m[0], m[1], 9, c.bg, c.ng, 1.5); g.text('O', m[0], m[1] + 4, { al: 'center', size: 12, b: 1, col: c.ng });
        it[5].forEach(j => { const [a2, b2] = bonds[j]; g.circle((pts[a2][0] + pts[b2][0]) / 2, (pts[a2][1] + pts[b2][1]) / 2, 10, null, c.ng, 1.2); });
      }
      rt(g, `${i + 1}. ${it[0]}`, W / 2, 178, { size: 14, b: 1, col: it[3] === 'c' ? c.ok : c.ng }); g.text(it[1], W / 2, 200, { al: 'center', size: 12, col: c.mut });
      const na = Math.min(4, i + 1), ne = Math.max(0, i - 3);
      g.text(`アルコール ${na} 種 ＋ エーテル ${ne} 種 ＝ ${na + ne} 種`, W / 2, 232, { al: 'center', size: 13, b: 1, col: c.fc });
    }
  }, {
    h: 200, cap: '飽和の鎖式なら H は 2C＋2 個。足りない H 2個ごとに、C=C・C=O・環のどれかが1つある（不飽和度）。O は数に入れない。',
    params: [{ k: 'f', l: '分子式', min: 1, max: 6, step: 1, v: 4 }],
    draw(g) {
      const { W, c } = g, F = [['C4H10O', 4, 10, '環も二重結合もない'], ['C4H8O2', 4, 8, 'C=O 1つ（エステルかカルボン酸）'], ['C6H12', 6, 12, 'C=C 1つ か 環1つ'], ['C7H8O', 7, 8, 'ベンゼン環（環1＋C=C 3）'], ['C8H10', 8, 10, 'ベンゼン環だけ'], ['C8H8O2', 8, 8, 'ベンゼン環＋C=O 1つ']][g.p.f - 1];
      const [s, nC, nH, msg] = F, sat = 2 * nC + 2, U = (sat - nH) / 2, x0 = 70, bw = W - x0 - 10, sq = Math.min(14, bw / 18), sh = (g.t % 4) / 4;
      rt(g, s, 10, 20, { al: 'left', size: 15, b: 1, col: c.fc });
      g.text('飽和', x0 - 8, 58, { al: 'right', size: 11, col: c.mut }); g.text('実際', x0 - 8, 92, { al: 'right', size: 11, col: c.mut });
      for (let k = 0; k < sat; k++) { g.rect(x0 + k * sq + 1, 46, sq - 2, 16, c.a2); if (k < nH) g.rect(x0 + k * sq + 1, 80, sq - 2, 16, c.a3); }
      g.text(`2×${nC}+2 = ${sat}`, x0, 40, { size: 11, col: c.mut }); g.text(`H ${nH} 個`, x0, 114, { size: 11, col: c.mut });
      const shown = Math.min(U, Math.floor(sh * (U + 1.5)));
      for (let k = 0; k < U; k++) { const x = x0 + (nH + 2 * k) * sq; A(g, k < shown ? 1 : .25, () => { g.rect(x + 1, 80, sq * 2 - 2, 16, null, c.acc); g.text(String(k + 1), x + sq, 93, { al: 'center', size: 11, b: 1, col: c.acc }); }); }
      g.text(`不飽和度 = (${sat} − ${nH}) / 2 = ${U}`, W / 2, 148, { al: 'center', size: 14, b: 1, col: c.acc });
      rt(g, '→ ' + msg, W / 2, 176, { size: 12, col: c.ink });
    }
  }],
  b: `
<h4>思考問題は5つの型の組み合わせ</h4>
<p>長い問題文も、分解すると決まった型の積み重ねです。①元素分析で分子式、②不飽和度で骨格の見当、③反応で官能基と位置、④異性体を漏れなく数える、⑤物質量で量的関係。どの型も「なぜその1文で候補が減るのか」を押さえると迷いません。</p>
<h4>型1　元素分析 → 組成式 → 分子式</h4>
<sim0>
<p>燃焼で生じた CO<sub>2</sub> の C、H<sub>2</sub>O の H はすべて試料由来なので、質量の比で C と H の質量が出ます。O は直接測れないので、試料の質量から引き算します。</p>
<div class="eq">C ＝ CO<sub>2</sub> × 12/44、H ＝ H<sub>2</sub>O × 2/18、O ＝ 試料 − C − H</div>
<div class="key">「燃やして正体を暴く」では、7.4 mg から C 4.8 mg、H 1.0 mg、O 1.6 mg。物質量比 0.40 : 1.0 : 0.10 ＝ 4 : 10 : 1 で組成式 C<sub>4</sub>H<sub>10</sub>O（式量74）。分子量74なので分子式も同じ。<br>組成式は比しか教えてくれないので、<b>分子量で何倍かを決める</b>一手が必ず要ります。</div>
<h4>型2　不飽和度で骨格の見当をつける</h4>
<sim2>
<div class="uni"><b>不飽和度（水素不足指数）：</b>
<div class="eq">$U=\\dfrac{2n_\\mathrm{C}+2+n_\\mathrm{N}-n_\\mathrm{H}-n_\\mathrm{X}}{2}$</div>
鎖式の飽和化合物は C が $n$ 個なら H が $2n+2$ 個です。環を1つ閉じるか π 結合を1本つくるたびに H が2個減ります。2価の O は鎖の途中に入るだけなので数に入らず、3価の N は H を1個増やし、1価のハロゲン X は H と同じに数えます。ベンゼン環は $U=4$（環1＋C=C 3）なので、$U\\ge4$ を見たら芳香族を疑います。大学では、質量分析で分子量を、<sup>1</sup>H NMR で H の環境の種類（＝対称性）を測り、同じ推理をします。</div>
<p>C<sub>8</sub>H<sub>8</sub>O<sub>2</sub> は $U=5$ で「ベンゼン環＋C=O」、C<sub>7</sub>H<sub>8</sub>O は $U=4$ で「ベンゼン環だけ（側鎖は飽和）」と、最初の1行で骨格が決まります。</p>
<h4>型3　反応から構造をしぼる</h4>
<p>各反応は「その原子団があるか」の判定です。「エステルを切って逆算する」では、C<sub>4</sub>H<sub>8</sub>O<sub>2</sub> のエステルを加水分解した酸 B が銀鏡陽性 → ギ酸（C<sub>1</sub>）。するとアルコール C は C<sub>3</sub> で、ヨードホルム陽性なので 2-プロパノール。A は HCOOCH(CH<sub>3</sub>)<sub>2</sub> に決まります。</p>
<p>オゾン分解は C=C を切って両端を C=O にする反応なので、逆に<b>C=O どうしの O を外してつなぐ</b>と元のアルケンに戻せます。C<sub>6</sub>H<sub>12</sub> から アセトンだけが出たら、(CH<sub>3</sub>)<sub>2</sub>C=C(CH<sub>3</sub>)<sub>2</sub> です。芳香族では、環の H を1個置換した生成物の種類（パラ1・オルト2・メタ3、一置換体なら3）で置換基の位置関係が決まります。</p>
<h4>型4　異性体を漏れなく数える</h4>
<sim1>
<p>手順は「①炭素骨格を全部書く → ②官能基を置ける位置を対称性で区別して数える」です。C<sub>4</sub>H<sub>10</sub>O は OH を C に置くアルコール4種と、O を C−C の間に入れるエーテル3種で7種。C<sub>5</sub>H<sub>12</sub>O のアルコールは、ペンタン骨格3・2-メチルブタン骨格4・2,2-ジメチルプロパン骨格1で8種です。エステルは「酸側の炭素数」で場合分けし（C<sub>4</sub>H<sub>8</sub>O<sub>2</sub> は4種）、ギ酸エステルを忘れないこと。最後にシス・トランスと不斉炭素の有無を確認します。</p>
<h4>型5　量的関係：油脂・高分子・平衡</h4>
<p>量の問題は<b>「1単位あたり何 mol 反応するか」</b>を先に決めます。</p>
<ul><li>油脂：1 mol に NaOH 3 mol。8.84 g に NaOH 0.0300 mol なら分子量884。脂肪酸は (884＋3×18−92)/3 ＝ 282、H<sub>2</sub> が3 mol 付くので C=C 1個のオレイン酸 C<sub>17</sub>H<sub>33</sub>COOH。</li><li>ナイロン66：繰り返し単位 146＋116−2×18 ＝ 226。平均分子量 4.52×10<sup>4</sup> なら重合度200。</li><li>ビニロン：OH 2個に HCHO 1個、HCHO（30）が入り H<sub>2</sub>O（18）が出るので1 mol で 12 g 増える。</li><li>エステル化：$K=x^2/(1-x)^2=4.0$ から $x=2/3$ mol。</li></ul>
<div class="uni"><b>平均分子量は「何で数えたか」で変わる：</b>浸透圧や末端基の滴定は<b>分子の数</b>を数えるので、得られるのは数平均分子量 $\\bar M_n=\\sum n_iM_i/\\sum n_i$ です。分子量 2.0×10<sup>4</sup> と 8.0×10<sup>4</sup> を8.0 g ずつ混ぜると、0.40 mmol と 0.10 mmol で $\\bar M_n=16\\,\\mathrm{g}/0.50\\,\\mathrm{mmol}=3.2\\times10^4$。単純平均の5.0×10<sup>4</sup> より小さく、数の多い軽い分子に引っぱられます。</div>
<h4>試験での使い方</h4>
<ul><li>分子式が出たら、すぐ不飽和度を計算して「環・C=O・C=C の数」の見当をつける。</li><li>反応の記述は1文ずつ「どの官能基の有無を言っているか」に翻訳してメモする。</li><li>異性体は骨格 → 位置 → 立体の順に数え、対称な位置を二重に数えない。</li><li>量の問題は単位（繰り返し単位・油脂1分子）あたりの mol 比を先に書き、収率は mol に掛けていく。</li></ul>`
});
})();
