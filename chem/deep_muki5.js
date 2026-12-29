/* 無機：分野別のくわしい解説（muki-f7 ハロゲン／f8 酸素と硫黄／f9 窒素とリン／f10 炭素・ケイ素・貴ガス）
   本文の «…» は化学式として変換する：数字→下付き、^2+ ^- →上付き */
(() => {
const fx = s => s.replace(/\^(\d*[+-])/g, (m, x) => '<sup>' + x.replace('-', '−') + '</sup>').replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>');
const X = s => String(s || '').replace(/«([^»]+)»/g, (m, x) => fx(x));
const A = (k, o) => { o.t = X(o.t); o.b = X(o.b); (o.sims || []).forEach(s => { if (s.cap) s.cap = X(s.cap); }); PDEEP.add(k, o); };
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const pr = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const lerp = (a, b, s) => a + (b - a) * s;
const ease = s => s * s * (3 - 2 * s);
function alpha(g, a, f) { g.ctx.save(); g.ctx.globalAlpha = a; f(); g.ctx.restore(); }
function ball(g, x, y, r, col, s, o = {}) { g.circle(x, y, r, col, g.c.ink, 1); if (s) g.text(s, x, y + 4, { size: o.size || 11, b: 1, al: 'center', col: o.col || '#fff' }); }
/* ビーカー（左上 x,y 幅 w 高さ h、液面は上から lv の割合） */
function beaker(g, x, y, w, h, liq, lv = .25) { const ly = y + h * lv; if (liq) g.rect(x, ly, w, y + h - ly, liq); g.poly([[x - 4, y - 4], [x, y], [x, y + h], [x + w, y + h], [x + w, y], [x + w + 4, y - 4]], g.c.ink, 1.8); return ly; }
function flame(g, x, y, s = 1) { const f = 1 + .12 * Math.sin(g.t * 17), k = g.ctx; k.save(); k.fillStyle = 'rgba(240,120,30,.85)'; k.beginPath(); k.moveTo(x - 9 * s, y); k.quadraticCurveTo(x - 8 * s, y - 14 * s * f, x, y - 26 * s * f); k.quadraticCurveTo(x + 8 * s, y - 14 * s * f, x + 9 * s, y); k.fill(); k.fillStyle = 'rgba(70,140,255,.9)'; k.beginPath(); k.moveTo(x - 4 * s, y); k.quadraticCurveTo(x, y - 14 * s * f, x + 4 * s, y); k.fill(); k.restore(); }
function bub(g, x, y0, y1, n, col, sp = .8, seed = 0) { for (let i = 0; i < n; i++) { const ph = (g.t * sp + pr(i + seed)) % 1, y = lerp(y0, y1, ph); g.circle(x + 5 * Math.sin(i * 2.1 + g.t * 5), y, 2.2 + 1.6 * ph, null, col, 1.3); } }

/* ---- 3D 表示（構造模型） ---- */
function rot(p, ay, ax) { const c1 = Math.cos(ay), s1 = Math.sin(ay), x1 = p[0] * c1 + p[2] * s1, z1 = -p[0] * s1 + p[2] * c1, c2 = Math.cos(ax), s2 = Math.sin(ax); return [x1, p[1] * c2 - z1 * s2, p[1] * s2 + z1 * c2]; }
/* M = {a:[[x,y,z,r,col]], b:[[i,j,col?,w?,dash?]]}（座標は半径 1 程度に正規化） */
function draw3d(g, M, cx, cy, sc, ay, ax) {
  const P = M.a.map(a => { const r = rot(a, ay, ax); return [cx + r[0] * sc, cy - r[1] * sc, r[2]]; }), it = [];
  M.b.forEach(b => it.push([(P[b[0]][2] + P[b[1]][2]) / 2 - .001, () => g.line(P[b[0]][0], P[b[0]][1], P[b[1]][0], P[b[1]][1], b[2] || g.c.mut, b[3] || 2, b[4])]));
  M.a.forEach((a, i) => it.push([P[i][2], () => g.circle(P[i][0], P[i][1], a[3] * (1 + .18 * P[i][2]), a[4], g.c.ink, .8)]));
  it.sort((u, v) => u[0] - v[0]).forEach(q => q[1]()); return P;
}
function norm(M) { let R = 0; M.a.forEach(a => R = Math.max(R, Math.hypot(a[0], a[1], a[2]))); M.a.forEach(a => { a[0] /= R; a[1] /= R; a[2] /= R; }); return M; }
function bondsBy(a, d, tol, col, w) { const b = []; for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (Math.abs(Math.hypot(a[i][0] - a[j][0], a[i][1] - a[j][1], a[i][2] - a[j][2]) - d) < tol) b.push([i, j, col, w]); return b; }
const CC = '#808890', OC = '#e2493b', SIC = '#d9a23a', NC = '#4a78d6', HC = '#e6e6e6', PC = '#e58c28';
/* ダイヤモンド・SiO2（理想化したクリストバライト：Si がダイヤモンド型、その結合の中点に O） */
function diaPts() { const f = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0]], pts = [];
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) for (const q of f) for (const s of [0, .25]) { const p = [q[0] + s + i, q[1] + s + j, q[2] + s + k]; if (p.every(v => v > -.01 && v < 1.01) && !pts.some(u => Math.hypot(u[0] - p[0], u[1] - p[1], u[2] - p[2]) < .01)) pts.push(p); }
  return pts.map(p => [p[0] - .5, p[1] - .5, p[2] - .5]); }
function cube(n0) { const a = [], b = []; for (let i = 0; i < 8; i++) a.push([(i & 1) - .5, (i >> 1 & 1) - .5, (i >> 2 & 1) - .5, 0, null]);
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const d = i ^ j; if (d === 1 || d === 2 || d === 4) b.push([n0 + i, n0 + j, 'rgba(128,140,150,.55)', 1, [4, 4]]); } return { a, b }; }
const DIA = (() => { const p = diaPts(), a = p.map(q => [...q, 7, CC]), b = bondsBy(a, Math.sqrt(3) / 4, .02, null, 3), cb = cube(a.length); return norm({ a: a.concat(cb.a), b: b.concat(cb.b) }); })();
const SIO = (() => { const p = diaPts(), a = p.map(q => [...q, 7.5, SIC]), bb = bondsBy(a, Math.sqrt(3) / 4, .02), b = [];
  bb.forEach(([i, j]) => { a.push([(a[i][0] + a[j][0]) / 2, (a[i][1] + a[j][1]) / 2, (a[i][2] + a[j][2]) / 2, 4.5, OC]); const o = a.length - 1; b.push([i, o, null, 2.5], [o, j, null, 2.5]); });
  const n = a.length, cb = cube(n); return norm({ a: a.concat(cb.a), b: b.concat(cb.b) }); })();
const GRA = (() => { const a = [], s3 = Math.sqrt(3), cx = s3 / 2, cz = .5;
  [[1.25, 0, 0], [-1.25, 0, 1]].forEach(([y, du, dv]) => { for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) for (const bv of [0, 1]) { const u = i * s3 + j * s3 / 2 + du, v = j * 1.5 + bv + dv; if (Math.hypot(u - cx, v - cz) < 2.05) a.push([u - cx, y, v - cz, 5, CC]); } });
  const b = bondsBy(a, 1, .02, null, 2.5); a.forEach((p, i) => { if (p[1] > 0 && Math.hypot(p[0], p[2]) < 1.2) { const j = a.findIndex(q => q[1] < 0 && Math.hypot(q[0] - p[0], q[2] - p[2]) < .05); if (j >= 0) b.push([i, j, 'rgba(128,140,150,.6)', 1, [3, 4]]); } });
  const M = norm({ a, b }); M.top = a.map((p, i) => p[1] > 0 ? i : -1).filter(i => i >= 0); return M; })();
const C60 = (() => { const f = (1 + Math.sqrt(5)) / 2, base = [[0, 1, 3 * f], [1, 2 + f, 2 * f], [f, 2, 2 * f + 1]], a = [];
  for (const q of base) for (let sx = -1; sx <= 1; sx += 2) for (let sy = -1; sy <= 1; sy += 2) for (let sz = -1; sz <= 1; sz += 2) { const v = [q[0] * sx, q[1] * sy, q[2] * sz]; for (let r = 0; r < 3; r++) { const p = [v[r % 3], v[(r + 1) % 3], v[(r + 2) % 3]]; if (!a.some(u => Math.hypot(u[0] - p[0], u[1] - p[1], u[2] - p[2]) < .01)) a.push([...p, 4, CC]); } }
  return norm({ a, b: bondsBy(a, 2, .05, null, 2) }); })();
const DRY = (() => { const a = [], b = [], f = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0]], D = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(x => x / Math.sqrt(3) * .21));
  for (let i = 0; i <= 1; i++) for (let j = 0; j <= 1; j++) for (let k = 0; k <= 1; k++) f.forEach((q, n) => { const p = [q[0] + i, q[1] + j, q[2] + k]; if (p.every(v => v < 1.01) && (n === 0 || true)) { if (a.some(u => u[3] === 6 && Math.hypot(u[0] - p[0] + .5, u[1] - p[1] + .5, u[2] - p[2] + .5) < .01)) return;
    const d = D[n], c = a.length; a.push([p[0] - .5, p[1] - .5, p[2] - .5, 6, CC], [p[0] - .5 + d[0], p[1] - .5 + d[1], p[2] - .5 + d[2], 5, OC], [p[0] - .5 - d[0], p[1] - .5 - d[1], p[2] - .5 - d[2], 5, OC]); b.push([c, c + 1, null, 3.5], [c, c + 2, null, 3.5]); } });
  const cb = cube(a.length); return norm({ a: a.concat(cb.a), b: b.concat(cb.b) }); })();
/* 小分子：NH3・NH4+・P4 */
const MOL = (() => { const th = Math.acos(Math.sqrt(.1384)), H3 = [0, 1, 2].map(i => [Math.sin(th) * Math.cos(i * 2.094), -Math.cos(th), Math.sin(th) * Math.sin(i * 2.094)]);
  const T = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(x => x / Math.sqrt(3))), Tr = T.map(v => rot(v, 0, -.9553)).map(v => rot(v, .3, 0));
  const nh3 = { a: [[0, .15, 0, 12, NC], ...H3.map(v => [v[0], v[1] + .15, v[2], 8, HC])], b: [[0, 1, null, 3], [0, 2, null, 3], [0, 3, null, 3]], lp: [0, .72, 0] };
  const nh4 = { a: [[0, 0, 0, 12, NC], ...Tr.map(v => [v[0], v[1], v[2], 8, HC])], b: [[0, 1, null, 3], [0, 2, null, 3], [0, 3, null, 3], [0, 4, null, 3]] };
  const p4 = { a: Tr.map(v => [v[0] * .85, v[1] * .85, v[2] * .85, 13, PC]), b: [] }; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) p4.b.push([i, j, null, 3.5]);
  return [nh3, nh4, p4]; })();

/* ================= f7 ハロゲン ================= */
const HAL = [['F₂', 2.87, '#e8d97a', 'F⁻'], ['Cl₂', 1.36, '#bccf3c', 'Cl⁻'], ['Br₂', 1.07, '#c0521d', 'Br⁻'], ['I₂', .54, '#7a3b1a', 'I⁻']];
A('muki-f7', {
  t: 'ハロゲン：酸化力の序列、HF の例外、AgX の溶けにくさはどこから来るのか',
  sims: [{
    h: 260, cap: '番号は 1 F、2 Cl、3 Br、4 I。左の棒は標準電極電位 E°。加える単体（酸化剤）が、水溶液中のイオンの単体より<b>上</b>にあれば電子が移り、イオンが単体になって色が変わる。ΔG° = −2FΔE° が負なら進む。',
    params: [{ k: 'o', l: '加える単体', min: 1, max: 4, step: 1, v: 2 }, { k: 'r', l: '溶液のイオン', min: 1, max: 4, step: 1, v: 3 }],
    draw(g) {
      const { W, c, p } = g, O = HAL[p.o - 1], R = HAL[p.r - 1], dE = O[1] - R[1], ok = dE > .01, Y = v => 200 - (v - .3) / 2.7 * 170;
      g.text('E°/V', 12, 16, { size: 11, col: c.mut }); g.line(40, Y(3), 40, Y(.3), c.mut, 1);
      HAL.forEach((q, i) => { const hi = i === p.o - 1 || i === p.r - 1; g.line(34, Y(q[1]), 46, Y(q[1]), c.ink, 2); g.text(`${q[0]}/${q[3]}  ${q[1].toFixed(2)}`, 52, Y(q[1]) + 4, { size: 11, b: hi, col: i === p.o - 1 ? c.ng : i === p.r - 1 ? c.a2 : c.ink }); });
      const ph = (g.t % 4) / 4;
      if (p.o !== p.r) { if (ok) { const s = ease(cl((ph - .1) / .5, 0, 1)); ball(g, 26, lerp(Y(R[1]), Y(O[1]), s), 7, c.acc, 'e', { size: 10 }); g.arrow(20, Y(R[1]) - 2, 20, Y(O[1]) + 8, c.acc, 1.5); }
        else { const u = Math.sin(Math.PI * ((ph * 2) % 1)); ball(g, 26, Y(R[1]) - 22 * u, 7, c.acc, 'e', { size: 10 }); } }
      /* 試験管 */
      const tx = W - 86, ty = 34, tw = 44, th = 160, k = g.ctx, s = cl((ph - .35) / .3, 0, 1);
      const tp = () => { k.beginPath(); k.moveTo(tx, ty); k.lineTo(tx, ty + th - tw / 2); k.arc(tx + tw / 2, ty + th - tw / 2, tw / 2, Math.PI, 0, true); k.lineTo(tx + tw, ty); };
      const layers = p.o === 1 ? [['rgba(170,205,235,1)', .45]] : ok ? [[O[2], .35 * (1 - s)], [R[2], .75 * s]] : [[O[2], .35]];
      k.save(); tp(); k.closePath(); k.clip(); layers.forEach(([cc, a]) => { k.globalAlpha = a; k.fillStyle = cc; k.fillRect(tx, ty + 40, tw, th); }); k.restore();
      k.save(); k.beginPath(); k.moveTo(tx, ty); k.lineTo(tx, ty + th - tw / 2); k.arc(tx + tw / 2, ty + th - tw / 2, tw / 2, Math.PI, 0, true); k.lineTo(tx + tw, ty); k.strokeStyle = c.ink; k.lineWidth = 1.5; k.stroke(); k.restore();
      if (p.o === 1) bub(g, tx + tw / 2, ty + th - 10, ty + 44, 6, c.a2, .9);
      g.text('K' + R[3].replace('⁻', '') + ' 水溶液', tx + tw / 2, ty + th + 16, { size: 11, al: 'center', col: c.mut });
      g.text('+ ' + O[0], tx + tw / 2, ty - 6, { size: 12, al: 'center', b: 1, col: c.ng });
      const L1 = p.o === p.r ? '同じハロゲンどうし：変化なし' : p.o === 1 ? '2F₂ + 2H₂O → 4HF + O₂（水そのものを酸化）' : ok ? `${O[0]} + 2${R[3]} → 2${O[3]} + ${R[0]}` : `${O[0]} は ${R[3]} から電子を奪えない`;
      g.text(L1, 12, 228, { size: 12, b: 1, col: ok || p.o === 1 ? c.ok : c.ng });
      if (p.o !== p.r) g.text(`ΔE° = ${dE.toFixed(2)} V　ΔG° = ${(-2 * 96.485 * dE).toFixed(0)} kJ　${ok ? '進む' : '進まない'}`, 12, 248, { size: 12, col: ok ? c.ok : c.ng });
    }
  }, {
    h: 250, cap: '① 単体の融点・沸点　② HX の沸点（HF だけ水素結合で高い）　③ HX の pKa（HF だけ弱酸）　④ AgX の溶けにくさ（−log Ksp。AgF は溶ける）。',
    params: [{ k: 'm', l: '比べる性質', min: 1, max: 4, step: 1, v: 1 }],
    draw(g) {
      const { W, c, p } = g, s = ease(cl((g.t % 6) / 1.2, 0, 1)), names = ['F', 'Cl', 'Br', 'I'];
      const D = [
        { t: '単体の融点（細）と沸点（太）/℃', min: -240, max: 220, v: [-188, -34, 59, 184], v2: [-220, -101, -7, 114], lab: ['F₂ 気体', 'Cl₂ 気体', 'Br₂ 液体', 'I₂ 固体'], line: 25, st: 100 },
        { t: 'ハロゲン化水素の沸点/℃', min: -120, max: 40, v: [20, -85, -67, -35], lab: ['HF', 'HCl', 'HBr', 'HI'], hl: 0, st: 40, note: 'HF：F−H…F の水素結合' },
        { t: 'HX の pKa（小さいほど強酸）', min: -12, max: 5, v: [3.2, -7, -9, -10], lab: ['HF 弱酸', 'HCl', 'HBr', 'HI'], hl: 0, st: 5, note: 'H−X 結合 570・432・366・298 kJ/mol' },
        { t: 'AgX の溶けにくさ −log Ksp', min: 0, max: 18, v: [0, 9.7, 12.3, 16.1], lab: ['AgF 溶ける', 'AgCl 白', 'AgBr 淡黄', 'AgI 黄'], sw: [null, '#f4f4f4', '#efe6a6', '#e9cf45'], st: 5, note: 'Ag⁺ と大きい陰イオンほど共有結合性' }][p.m - 1];
      g.text(D.t, 12, 16, { size: 12, b: 1 });
      const ax = g.axes({ x: 44, y: 28, w: W - 60, h: 170, xmin: 0, xmax: 4, ymin: D.min, ymax: D.max });
      for (let v = Math.ceil(D.min / D.st) * D.st; v <= D.max; v += D.st) { g.line(40, ax.Y(v), 44, ax.Y(v), c.mut, 1); g.text(String(v), 38, ax.Y(v) + 4, { size: 11, al: 'right', col: c.mut }); }
      if (D.line != null) { g.line(44, ax.Y(D.line), W - 16, ax.Y(D.line), c.acc, 1, [4, 4]); g.text('25℃', 48, ax.Y(D.line) - 4, { size: 11, col: c.acc }); }
      const z = ax.Y(cl(0, D.min, D.max));
      D.v.forEach((v, i) => { const x = ax.X(i + .5), bw = (W - 60) / 4 * .5, y = lerp(z, ax.Y(v), s);
        const col = D.sw && D.sw[i] ? D.sw[i] : i === D.hl ? c.ng : HAL[i][2];
        if (D.v2) { const y2 = lerp(z, ax.Y(D.v2[i]), s); g.rect(x - bw / 2 - 4, Math.min(z, y2), 8, Math.abs(y2 - z), c.line); }
        g.rect(x - bw / 2 + 6, Math.min(z, y), bw - 6, Math.abs(y - z), col, c.ink);
        g.text(D.lab[i], x, 220, { size: 11, al: 'center', b: i === D.hl, col: i === D.hl ? c.ng : c.ink });
        if (s > .99) g.text(String(v === 0 && p.m === 4 ? '—' : v), x + 3, (v >= 0 ? y - 4 : y + 14), { size: 11, al: 'center', col: c.mut }); });
      if (D.note) g.text(D.note, 12, 242, { size: 11, col: c.mut });
      else g.text('分子が大きいほど分散力が強く、融点・沸点が高い', 12, 242, { size: 11, col: c.mut });
    }
  }],
  b: `
<h4>単体：大きい分子ほど液体・固体に、色は濃く</h4>
<p>ハロゲンの単体はすべて二原子分子 «X2» です。分子間にはたらくのは分散力（ファンデルワールス力）で、電子が多く電子雲がゆがみやすい分子ほど強くなります。そのため融点・沸点は «F2» → «I2» の順に高く、25℃ で «F2»・«Cl2» は気体、«Br2»（融点 −7℃、沸点 59℃）だけが<b>液体</b>、«I2» は固体です。</p>
<sim1>
<p>«I2» は分子結晶で、分子間力が弱いので固体のまま蒸気圧をもち、加熱すると液体を経ずに紫色の気体になります（<b>昇華</b>）。色は «F2» 淡黄色、«Cl2» 黄緑色、«Br2» 赤褐色、«I2» 黒紫色（固体は金属光沢）と、分子量が大きいほど濃くなります。</p>
<div class="uni"><b>色の理由：</b>ハロゲン分子は、電子の詰まった π* 軌道から空の σ* 軌道へ電子が上がるときに光を吸収します。周期が下がるほどこの差が縮み、吸収の極大は «F2» 約 285 nm → «Cl2» 330 nm → «Br2» 415 nm → «I2» 520 nm（気体）と長波長へ動きます。吸収が可視光に深く入るほど、見える色（補色）は黄 → 赤褐 → 紫と濃くなります。</div>
<h4>酸化力 «F2» ＞ «Cl2» ＞ «Br2» ＞ «I2»</h4>
<p>ハロゲン原子は価電子 7 個で、電子 1 個を受け取ると貴ガス型の «X^-» になります。原子が小さいほど原子核が電子を強く引くので、電子を奪う力（酸化力）は原子番号が小さいほど強くなります。</p>
<div class="eq">E°/V：«F2»/«F^-» 2.87 ＞ «Cl2»/«Cl^-» 1.36 ＞ «Br2»/«Br^-» 1.07 ＞ «I2»/«I^-» 0.54</div>
<div class="key">«X2» + «2Y^-» → «2X^-» + «Y2» は、«X2» の E° のほうが大きいときだけ進みます（$\\Delta G^\\circ=-2F\\Delta E^\\circ<0$）。<br>・KBr 水溶液 + 塩素水：«Cl2» + 2KBr → 2KCl + «Br2»（ΔE° = +0.29 V、褐色に）<br>・KCl 水溶液 + «I2»：ΔE° = −0.82 V。«I2» は «Cl^-» から電子を奪えない<br>・イオンの還元力はこの裏返しで «I^-» ＞ «Br^-» ＞ «Cl^-» ＞ «F^-»</div>
<sim0>
<p>水素との反応も同じ順です。«F2» は冷暗所でも爆発的に、«Cl2» は光を当てると爆発的に（光で生じた Cl 原子による連鎖反応）、«Br2» は加熱が必要、«I2» は高温でも «H2» + «I2» ⇄ 2HI の平衡になり一部しか反応しません。«F2» は水まで酸化します（«O2»/«H2O» の E° は 1.23 V）。</p>
<div class="eq">«2F2» + «2H2O» → 4HF + «O2»</div>
<div class="uni"><b>電子親和力は Cl が最大なのに、なぜ «F2» が最強？</b>「½«X2» → «X^-»(aq)」を、結合を切る・電子を受け取る・水和の 3 段階で足すと（kJ/mol）<br>F：+79 − 328 − 515 = −764<br>Cl：+121 − 349 − 381 = −609<br>Br：+112 − 325 − 347 = −560<br>I：+107 − 295 − 305 = −493<br>F−F 結合が異常に弱い（非共有電子対どうしの反発）ことと、小さい «F^-» の水和が強いことが決め手です。</div>
<h4>HF だけの 3 つの例外</h4>
<ul><li><b>沸点が最も高い</b>：F は電気陰性度が最大で小さいので、F−H…F の<b>水素結合</b>で分子がつながります。HCl → HI は分子量とともに分散力が増すふつうの順です。</li>
<li><b>弱酸</b>：H−F 結合が非常に強く（570 kJ/mol）H<sup>+</sup> を放しにくい。結合が弱くなる HCl ＜ HBr ＜ HI の順に酸は強くなります。</li>
<li><b>ガラスを溶かす</b>：Si−F 結合は Si−O 結合より強いので、«SiO2» の網目がほどけます。だから<b>ポリエチレン容器</b>に保存します。</li></ul>
<div class="eq">«SiO2» + 6HF → «H2SiF6» + «2H2O»</div>
<p>HF はホタル石 «CaF2» に濃硫酸を加えて加熱してつくります。不揮発性の酸が揮発性の酸を追い出す反応です（«Na3AlF6» は氷晶石）。</p>
<div class="eq">«CaF2» + «H2SO4» → «CaSO4» + 2HF↑</div>
<h4>ハロゲン化銀：AgF だけが水に溶ける</h4>
<p>AgCl（白）、AgBr（淡黄）、AgI（黄）は沈殿し、溶解度積は 1.8×10<sup>−10</sup>、5×10<sup>−13</sup>、8×10<sup>−17</sup> と小さくなります。AgF は水 100 g に 100 g 以上溶けます。</p>
<div class="key">«Ag^+» は電子雲がゆがみやすい陽イオンで、大きく分極しやすい陰イオン（«I^-» ＞ «Br^-» ＞ «Cl^-»）ほど電子雲を引き寄せ、結合が<b>共有結合性</b>を帯びて水に溶けにくくなります。小さい «F^-» はイオン結合性が強く、水和エネルギーも大きいので溶けます。</div>
<div class="uni">HSAB 則：軟らかい酸 «Ag^+» は軟らかい塩基 «I^-» と強く結びつきます。共有結合性が増すと電荷移動による吸収が可視域に入り、白 → 淡黄 → 黄と色づきます。</div>
<p>ハロゲン化銀は<b>感光性</b>をもち、光で 2AgBr → 2Ag + «Br2» と分解して銀の微粒子ができます。これが写真フィルムの原理です。</p>
<h4>塩素・次亜塩素酸・オキソ酸</h4>
<p>«MnO2» に濃塩酸を加えて加熱すると、Mn が +4 → +2 で 2e<sup>−</sup> を受け取り、«2Cl^-» → «Cl2» で 2e<sup>−</sup> を出すので、«MnO2» : «Cl2» = 1 : 1。4HCl のうち 2 個は還元剤、2 個は «MnCl2» になります。</p>
<div class="eq">«MnO2» + 4HCl → «MnCl2» + «Cl2» + «2H2O»</div>
<p>«Cl2» は水と一部反応して<b>次亜塩素酸</b> HClO を生じ、その強い酸化力で殺菌・漂白します。NaOH に吸収させると NaClO（家庭用漂白剤）。どちらも Cl（0）が +1 と −1 に分かれる<b>不均化</b>です。</p>
<div class="eq">«Cl2» + «H2O» ⇄ HCl + HClO<br>«Cl2» + 2NaOH → NaCl + NaClO + «H2O»</div>
<p>その逆向きが「まぜるな危険」：酸性洗剤の «H^+» が加わると «ClO^-» + «Cl^-» + «2H^+» → «Cl2» + «H2O» で有毒な塩素が出ます。</p>
<p>オキソ酸 HClO（+1）、«HClO2»（+3）、«HClO3»（+5：1 + x − 6 = 0）、«HClO4»（+7）は O が多いほど強い酸です。</p>
<div class="uni"><b>ポーリングの規則：</b>H のついていない O の数を m とすると pKa ≈ 8 − 5m。O が多いほど陰イオンの負電荷が多くの O に広がって安定になるからです。HClO（m = 0）7.5、«HClO2»（1）2.0、«HClO3»（2）約 −1、«HClO4»（3）は最強クラス。«H3PO4»（m = 1）2.1 は中程度、«H2SO3»（m = 1）1.9 は高校では弱酸と扱います。</div>
<p>«I2» は無極性で水に溶けにくいのに、KI 水溶液には «I2» + «I^-» ⇄ «I3^-» で褐色の<b>三ヨウ化物イオン</b>となって溶けます（«I^-» の電子対を «I2» が受け取るルイス酸塩基反応）。塩素の原子量 35.5 は、<sup>35</sup>Cl と <sup>37</sup>Cl がほぼ 3 : 1 で存在する平均値 (35×3 + 37×1)÷4 ≈ 35.5 です。</p>
<h4>試験での使い方</h4>
<ol><li>置換反応の可否は「単体の酸化力 «F2»＞«Cl2»＞«Br2»＞«I2»」だけで判断。イオンの還元力は逆順。</li>
<li>HF は「沸点最高・弱酸・ガラスを溶かす（ポリ容器）」の 3 点セット。</li>
<li>AgX は AgF だけ水溶性。AgCl 白・AgBr 淡黄・AgI 黄。感光剤は AgBr。</li>
<li>«Cl2» の量は電子の数（«MnO2» 1 mol ⇔ 2e<sup>−</sup> ⇔ «Cl2» 1 mol）で。</li></ol>`
});

/* ================= f8 酸素と硫黄 ================= */
const SA = [
  ['① 希硫酸：強酸（はたらくのは H⁺）', 'Zn + H₂SO₄ → ZnSO₄ + H₂↑', 'Cu は H₂ よりイオン化傾向が小さく溶けない'],
  ['② 濃硫酸：脱水作用', 'C₁₂H₂₂O₁₁ → 12C + 11H₂O', '分子中の H と O を 2：1 で奪い、炭素が残る'],
  ['③ 濃硫酸：吸湿性（乾燥剤）', '水分子そのものを取り込む', '酸性・中性の気体に使える（NH₃・H₂S は不可）'],
  ['④ 濃硫酸：不揮発性', 'NaCl + H₂SO₄ → NaHSO₄ + HCl↑', '沸点 約340℃ の酸が揮発性の HCl を追い出す'],
  ['⑤ 熱濃硫酸：酸化作用', 'Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O', 'S が +6 → +4。Cu・Ag も溶かす']];
const SOX = [
  ['H₂S と反応', [[4, 0, 'SO₂'], [-2, 0, 'H₂S']], 'SO₂ + 2H₂S → 3S + 2H₂O', 'SO₂ は酸化剤（+4 → 0）'],
  ['KMnO₄ と反応', [[4, 6, 'SO₂']], '5SO₂ + 2KMnO₄ + 2H₂O → K₂SO₄ + 2MnSO₄ + 2H₂SO₄', 'SO₂ は還元剤（赤紫色が消える）'],
  ['I₂・色素と反応', [[4, 6, 'SO₂']], 'SO₂ + I₂ + 2H₂O → H₂SO₄ + 2HI', '還元剤。漂白も色素の還元'],
  ['S の燃焼', [[0, 4, 'S']], 'S + O₂ → SO₂（青い炎）', 'SO₃ にするには V₂O₅ 触媒が必要'],
  ['熱濃硫酸 + Cu', [[6, 4, 'H₂SO₄']], 'Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O', 'S（+6）が酸化剤として還元される']];
A('muki-f8', {
  t: '酸素と硫黄：同素体、オゾン、硫酸の顔、«SO2» の二面性',
  sims: [{
    h: 260, cap: '硫酸は「希」「濃」「熱濃」で別の物質のようにふるまう。希硫酸では電離した «H^+»、濃硫酸では «H2SO4» 分子そのもの、熱濃硫酸では S（+6）がはたらく。',
    params: [{ k: 'm', l: '場面', min: 1, max: 5, step: 1, v: 1 }],
    draw(g) {
      const { W, c, p } = g, S = SA[p.m - 1], m = p.m, cx = W / 2, t = g.t;
      g.text(S[0], 12, 18, { size: 13, b: 1, col: c.fc });
      const acid = m === 1 ? 'rgba(110,170,230,.28)' : 'rgba(205,195,140,.4)';
      if (m === 1) {
        const bx = cx - 80, ly = beaker(g, bx, 46, 160, 130, acid, .2);
        g.rect(bx + 36, 36, 14, 124, '#9aa3ab', c.ink); g.rect(bx + 110, 36, 14, 124, '#c87533', c.ink);
        g.text('Zn', bx + 43, 32, { size: 12, b: 1, al: 'center' }); g.text('Cu', bx + 117, 32, { size: 12, b: 1, al: 'center' });
        bub(g, bx + 58, 160, ly + 4, 9, c.ink, .7); g.text('H₂', bx + 64, ly - 4, { size: 11, col: c.mut });
        for (let i = 0; i < 5; i++) g.text('H⁺', bx + 74 + 22 * pr(i * 3) + 4 * Math.sin(t + i), ly + 18 + 18 * i, { size: 11, col: c.a2 });
        g.text('変化なし', bx + 117, 192, { size: 11, al: 'center', col: c.ng });
      } else if (m === 2) {
        const bx = cx - 50, ph = cl((t % 8) / 5, 0, 1), ly = beaker(g, bx, 70, 100, 110, null);
        const h = 26 + 104 * ease(ph), v = Math.round(lerp(235, 25, cl(ph * 1.6, 0, 1))), top = 180 - h, k = g.ctx;
        k.save(); k.fillStyle = `rgb(${v},${v},${v})`; k.beginPath(); k.moveTo(bx + 18, 180); k.lineTo(bx + 18, top + 6);
        for (let i = 0; i <= 8; i++) k.lineTo(bx + 18 + i * 8, top + 6 * pr(i + Math.floor(ph * 5))); k.lineTo(bx + 82, 180); k.fill(); k.strokeStyle = c.ink; k.lineWidth = 1; k.stroke(); k.restore();
        if (ph > .2) for (let i = 0; i < 5; i++) { const q = (t * .6 + i / 5) % 1; alpha(g, 1 - q, () => g.circle(bx + 30 + 40 * pr(i) + 6 * Math.sin(t * 2 + i), top - 6 - 34 * q, 4 + 5 * q, null, c.mut, 1.2)); }
        g.text(ph < .3 ? 'スクロース（白）' : '炭素（黒）が盛り上がる', 12, 40, { size: 11, col: c.mut }); g.text('H₂O（湯気）', bx + 104, Math.max(52, top - 20), { size: 11, col: c.mut });
      } else if (m === 3) {
        const bx = cx - 40, by = 70, bw = 80, bh = 110; g.rect(bx, by + 28, bw, bh - 28, acid); g.rect(bx, by, bw, bh, null, c.ink);
        const ix = bx + 24, ox = bx + 58; g.poly([[12, 40], [ix, 40], [ix, by + bh - 10]], c.ink, 3); g.poly([[ox, by + 6], [ox, 40], [W - 12, 40]], c.ink, 3);
        g.text('湿った気体', 12, 32, { size: 11, col: c.mut }); g.text('乾いた気体', W - 12, 32, { size: 11, al: 'right', col: c.mut });
        for (let i = 0; i < 14; i++) { const q = (t * .22 + i / 14) % 1, wat = i % 3 === 0; let x, y;
          if (q < .35) { const u = q / .35, L1 = ix - 12, L2 = by + bh - 10 - 40, d = u * (L1 + L2); if (d < L1) { x = 12 + d; y = 40; } else { x = ix; y = 40 + d - L1; } }
          else if (q < .65) { const u = (q - .35) / .3; x = ix + (ox - ix) * u * .6 + 4 * Math.sin(t * 6 + i); y = lerp(by + bh - 10, by + 30, u); if (wat && u > .3) continue; }
          else { if (wat) continue; const u = (q - .65) / .35, L1 = by + 30 - 40, L2 = W - 12 - ox, d = u * (L1 + L2); if (d < L1) { x = ox; y = by + 30 - d; } else { x = ox + d - L1; y = 40; } }
          g.circle(x, y, 3.5, wat ? c.a2 : c.mut); }
        g.circle(24, 160, 4, c.a2); g.text('H₂O', 32, 164, { size: 11 }); g.circle(24, 178, 4, c.mut); g.text('気体', 32, 182, { size: 11 });
        g.text('濃硫酸', bx + bw / 2, by + bh + 14, { size: 11, al: 'center', col: c.mut });
      } else {
        const fx0 = cx - 40, fy = 132, r = 40, hot = m === 5;
        g.circle(fx0, fy, r, null, c.ink, 1.8); g.ctx.save(); g.ctx.beginPath(); g.ctx.arc(fx0, fy, r - 1, 0, 7); g.ctx.clip(); g.rect(fx0 - r, fy - 8, 2 * r, r + 8, acid); g.ctx.restore();
        g.rect(fx0 - 9, fy - r - 30, 18, 32, g.c.bg); g.line(fx0 - 9, fy - r - 30, fx0 - 9, fy - r + 3, c.ink, 1.8); g.line(fx0 + 9, fy - r - 30, fx0 + 9, fy - r + 3, c.ink, 1.8);
        flame(g, fx0, fy + r + 28, .9);
        if (!hot) { for (let i = 0; i < 9; i++) g.rect(fx0 - 24 + 48 * pr(i), fy + 20 + 12 * pr(i + 9), 6, 6, '#f2f2f2', c.mut); }
        else { const sh = 1 - .5 * ((t % 10) / 10); g.rect(fx0 - 4, fy - 4, 8, 36 * sh, '#c87533', c.ink); }
        bub(g, fx0, fy + 28, fy - 6, 6, c.ink, .9);
        const gas = hot ? 'SO₂' : 'HCl';
        for (let i = 0; i < 4; i++) { const q = (t * .45 + i / 4) % 1; alpha(g, 1 - q, () => g.text(gas, fx0 + 10 + 30 * q + 6 * Math.sin(i * 2 + t), fy - r - 30 - 26 * q, { size: 11, b: 1, col: hot ? c.a4 : c.a3 })); }
        g.text(hot ? '銅' : 'NaCl', fx0 + 48, fy + 30, { size: 11, col: c.mut });
        g.text(hot ? 'SO₂：+4' : 'HCl 沸点 −85℃', W - 12, 80, { size: 11, al: 'right', col: c.mut }); g.text(hot ? 'H₂SO₄ の S：+6' : 'H₂SO₄ 沸点 約340℃', W - 12, 98, { size: 11, al: 'right', col: c.mut });
      }
      g.text(S[1], 12, 222, { size: 12, b: 1 }); g.text(S[2], 12, 244, { size: 12, col: c.mut });
    }
  }, {
    h: 266, cap: '硫黄の酸化数のはしご。«SO2»（+4）は真ん中にいるので、上（+6）にも下（0）にも動ける。相手が強い還元剤 «H2S» なら酸化剤、酸化剤が相手なら還元剤になる。',
    params: [{ k: 'q', l: '相手・反応', min: 1, max: 5, step: 1, v: 1 }],
    draw(g) {
      const { W, c, p } = g, R = SOX[p.q - 1], Y = o => 200 - (o + 2) * 19;
      g.text('酸化数', 10, 16, { size: 11, col: c.mut }); g.text(R[0], W - 12, 16, { size: 12, b: 1, al: 'right', col: c.fc });
      [[6, 'SO₃・H₂SO₄・SO₄²⁻'], [4, 'SO₂・H₂SO₃・SO₃²⁻'], [0, 'S（単体）'], [-2, 'H₂S・S²⁻']].forEach(([o, s]) => { g.line(10, Y(o), W - 12, Y(o), c.line, 1); g.text((o > 0 ? '+' : '') + o, 14, Y(o) - 4, { size: 12, b: 1 }); g.text(s, 44, Y(o) - 4, { size: 11, col: c.mut }); });
      const ph = (g.t % 4) / 4, s = ease(cl((ph - .15) / .55, 0, 1));
      R[1].forEach(([a, b, n], i) => { const x = W - 120 + i * 72, y = lerp(Y(a), Y(b), s); g.arrow(x - 18, Y(a), x - 18, Y(b) + (b > a ? 6 : -6), b > a ? c.a2 : c.ng, 1.5); ball(g, x, y, 14, b > a ? '#3a77c9' : '#c2405a', n, { size: 11 });
        g.text(b > a ? '酸化された' : '還元された', x, b > a ? Y(a) + 14 : Y(b) + 28, { size: 11, al: 'center', col: b > a ? c.a2 : c.ng }); });
      if (p.q === 2) { const col = `rgba(160,40,150,${.9 * (1 - s)})`; g.rect(W - 34, 110, 22, 30, col, c.ink); g.text('MnO₄⁻', W - 23, 154, { size: 11, al: 'center', col: c.mut }); }
      g.text(R[2], 10, 234, { size: p.q === 2 ? 11 : 12, b: 1 }); g.text(R[3], 10, 254, { size: 12, col: c.mut });
    }
  }],
  b: `
<h4>同素体：同じ元素の単体どうし</h4>
<p>同素体は<b>同じ元素だけからなる単体</b>で、原子のつながり方が違うものです。S・C・O・P に代表例があります（«O2» とオゾン «O3»、黒鉛とダイヤモンド、黄リンと赤リン、斜方・単斜・ゴム状硫黄）。水と過酸化水素は化合物で組成も違うので、同素体ではありません。</p>
<h4>硫黄の同素体：環か鎖か</h4>
<ul><li><b>斜方硫黄</b>：王冠形の環状分子 «S8» が積み重なった塊状の結晶。約 95℃ 以下で安定で、室温ではこれが最も安定。«CS2» 溶液から溶媒を蒸発させると析出します。</li>
<li><b>単斜硫黄</b>：同じ «S8» の並び方が違う針状結晶（約 95〜119℃ で安定）。融かした硫黄を空気中でゆっくり冷やすとでき、室温ではしだいに斜方硫黄に戻ります。</li>
<li><b>ゴム状硫黄</b>：約 160℃ を超えると «S8» 環が開いて長い鎖状分子につながります。約 250℃ の液体を水に注いで急冷すると、鎖が絡まったまま固まって弾性をもちます。</li></ul>
<div class="key">«CS2» は無極性溶媒なので、小さな無極性分子 «S8»（斜方・単斜）は溶けますが、巨大な鎖状分子のゴム状硫黄は溶けません。</div>
<h4>オゾン</h4>
<p>酸素中で無声放電を行う（または紫外線を当てる）と 3«O2» → 2«O3»。吸熱反応（«O3» 2 mol あたり +285 kJ）なので、電気や光のエネルギーが必要です。«O3» は淡青色・特異臭の気体で、«O3» → «O2» + O と分解しやすく、強い酸化力（E° = 2.07 V）を示します。湿ったヨウ化カリウムデンプン紙を青くします。</p>
<div class="eq">«O3» + 2KI + «H2O» → «I2» + 2KOH + «O2»</div>
<div class="uni">成層圏では «O3» + 紫外線 → «O2» + O、O + «O2» → «O3» がくり返され（チャップマン機構）、波長約 200〜320 nm の<b>紫外線</b>が吸収されて熱に変わります。温室効果は «CO2» や «H2O» が<b>赤外線</b>を吸収する別の現象です。</div>
<h4>酸素・過酸化水素・酸化物</h4>
<p>工業的には液体空気を分留します。沸点は «N2» −196℃、«O2» −183℃ なので、«N2» が先に蒸発し «O2» が残ります。実験室では 2«KClO3» → 2KCl + 3«O2»（«MnO2» 触媒）。«KClO3» 2 mol から «O2» 3 mol です。</p>
<p>«H2O2» の O は −1 で、−2（«H2O»）にも 0（«O2»）にもなれる中間です。ふつうは酸化剤ですが、もっと強い酸化剤 «KMnO4»（E° 1.51 V ＞ «O2»/«H2O2» の 0.70 V）に対しては電子を渡す<b>還元剤</b>になり «O2» を出します。KI・«H2S»・«Fe^2+» に対しては酸化剤です。</p>
<p>金属の酸化物の多くは «O^2-» を含み、水と反応して «OH^-» をつくる<b>塩基性酸化物</b>（CaO + «H2O» → «Ca(OH)2»）。非金属の酸化物は水と反応してオキソ酸になる<b>酸性酸化物</b>（«SO3» → «H2SO4»、«SO2» → «H2SO3»、«CO2» → 炭酸）。ZnO は酸にも塩基にも溶ける両性酸化物です。</p>
<h4>«H2S» と «SO2»</h4>
<p>«H2S» は 2 価の酸ですが Ka1 ≈ 1×10<sup>−7</sup> と小さく弱酸です。沸点は «H2O» 100℃、«H2S» −60℃、«H2Se» −41℃、«H2Te» −2℃。«H2O» だけ水素結合で例外的に高く、残りは分子量が小さいほど分散力が弱いので «H2S» が最低です。</p>
<sim1>
<p>«SO2» の S は +4 で −2〜+6 の中間にあるので、相手しだいで還元剤にも酸化剤にもなります。«SO2» の漂白は色素を<b>還元</b>する作用です（塩素・HClO の漂白は酸化）。«SO2» は水に溶けて亜硫酸 «H2SO3» になり、実験室では弱酸の塩に強酸を加えてつくります。</p>
<div class="eq">«NaHSO3» + «H2SO4» → «NaHSO4» + «H2O» + «SO2»↑</div>
<h4>硫酸：濃度と温度で顔が変わる</h4>
<sim0>
<div class="key">・<b>希硫酸</b>：強酸。はたらくのは «H^+» なので、Zn・Fe は溶けて «H2» を出すが Cu は溶けない。<br>・<b>濃硫酸</b>（98％）：水が少なくほとんどが «H2SO4» 分子。①<b>吸湿性</b>（水分子を取り込む）②<b>脱水作用</b>（有機物から H と O を 2：1 で奪う）③<b>不揮発性</b>（沸点約 340℃）。<br>・<b>熱濃硫酸</b>：S（+6）が酸化剤になり、Cu・Ag も溶かして «SO2» を出す。</div>
<p>吸湿性と脱水作用は別物です。吸湿は「もともとある水分子」を取り込み、脱水は分子の中の H と O を水として引き抜きます。</p>
<p><b>薄めるとき</b>は必ず「水に濃硫酸を少しずつ」。水和の発熱が大きく、逆に濃硫酸へ水を注ぐと、密度の小さい水（1.0 g/cm³）が濃硫酸（1.84 g/cm³）の上に浮いたまま局所的に沸騰して飛び散ります。</p>
<p>濃度：1 L = 1840 g のうち «H2SO4» は 1840 × 0.98 ≈ 1800 g、÷ 98 g/mol ≈ <b>18 mol/L</b>。0.10 mol/L 硫酸は 2 価の酸なので、完全電離とすれば [«H^+»] = 0.20 mol/L です。</p>
<div class="uni">実際は第 2 段階 «HSO4^-» ⇄ «H^+» + «SO4^2-» の Ka2 が約 1×10<sup>−2</sup> なので、0.10 mol/L 硫酸の [«H^+»] は約 0.11 mol/L です。また «SO4^2-»/«SO2» の E° は +0.17 V と Cu（+0.34 V）より低く、標準状態では Cu を酸化できません。«H^+» と «H2SO4» 分子の活量が非常に大きい熱濃硫酸では電位が上がり、加熱で活性化エネルギーも越えられるので反応が進みます。</div>
<h4>試験での使い方</h4>
<ol><li>硫酸は「希・濃・熱濃」をまず判定：«H^+» の反応か、«H2SO4» 分子の性質（吸湿・脱水・不揮発）か、S（+6）の酸化か。</li>
<li>«SO2» は相手が «H2S» なら酸化剤、«KMnO4»・«I2» なら還元剤。</li>
<li>硫黄の酸化数：«H2S» −2、S 0、«SO2» +4、«SO3»・«H2SO4» +6。«SO3» には触媒が必要。</li></ol>`
});

/* ================= f9 窒素とリン ================= */
const NOx = T => { const K = Math.exp(57200 / (8.314 * (T + 273.15)) - 175.8 / 8.314); return (-1 + Math.sqrt(1 + 4 * K)) / (2 * K); };
const MOLT = [['NH₃　三角錐形', 'H−N−H 約107°：非共有電子対が押し広がる'], ['NH₄⁺　正四面体形', 'H−N−H 109.5°：4本の N−H が等価'], ['P₄（黄リン）　正四面体形', 'P−P−P 60°：ひずみが大きく反応しやすい']];
A('muki-f9', {
  t: '窒素とリン：不活性な «N2»、«NH3» の形と性質、窒素酸化物と硝酸、リンの同素体',
  sims: [{
    h: 250, cap: '1 bar に保った 2«NO2» ⇄ «N2O4»（ΔH = −57 kJ）。温度を下げると発熱方向（無色の «N2O4»）へ、上げると赤褐色の «NO2» へ移る。曲線は ΔH と ΔS から計算した «NO2» の物質量の割合。',
    params: [{ k: 'T', l: '温度', min: -20, max: 140, step: 5, v: 25, u: '℃' }],
    draw(g) {
      const { W, c, p } = g, x = NOx(p.T), fN = x / (x + 2 * (1 - x)), nN = 2 * Math.round(12 * fN), nD = (24 - nN) / 2, cx = 74, cy = 108, r = 58, conc = x * 298 / (p.T + 273), v = Math.sqrt((p.T + 273) / 298);
      const k = g.ctx; k.save(); k.beginPath(); k.arc(cx, cy, r, 0, 7); k.fillStyle = `rgba(175,75,25,${.75 * conc})`; k.fill(); k.restore();
      g.circle(cx, cy, r, null, c.ink, 1.8); g.rect(cx - 10, cy - r - 22, 20, 22, null, c.ink); g.rect(cx - 9, cy - r - 4, 18, 8, g.c.bg);
      const pos = i => [cx + .55 * r * Math.sin(g.t * v * (.7 + pr(i) * .9) + 7 * pr(i + 3)), cy + .55 * r * Math.cos(g.t * v * (.6 + pr(i + 5) * .9) + 7 * pr(i + 7))];
      for (let i = 0; i < nN; i++) { const [a, b] = pos(i); g.circle(a, b, 4.5, '#b5501c', c.ink, .8); }
      for (let i = 0; i < nD; i++) { const [a, b] = pos(i + 40), ang = g.t * 2 + i; g.line(a - 5 * Math.cos(ang), b - 5 * Math.sin(ang), a + 5 * Math.cos(ang), b + 5 * Math.sin(ang), c.mut, 2); g.circle(a - 5 * Math.cos(ang), b - 5 * Math.sin(ang), 4, '#e8e8e8', c.ink, .8); g.circle(a + 5 * Math.cos(ang), b + 5 * Math.sin(ang), 4, '#e8e8e8', c.ink, .8); }
      g.circle(14, 192, 4.5, '#b5501c'); g.text('NO₂', 22, 196, { size: 11 }); g.circle(66, 192, 4, '#e8e8e8', c.ink, .8); g.circle(75, 192, 4, '#e8e8e8', c.ink, .8); g.text('N₂O₄', 83, 196, { size: 11 });
      const gx = 160, ax = g.axes({ x: gx, y: 24, w: W - gx - 12, h: 150, xmin: -20, xmax: 140, ymin: 0, ymax: 1, yl: 'NO₂ の割合' });
      const pts = []; for (let T = -20; T <= 140; T += 4) pts.push([ax.X(T), ax.Y(NOx(T))]); g.poly(pts, c.fc, 2);
      g.circle(ax.X(p.T), ax.Y(x), 5, c.acc, c.ink, 1);
      [0, 50, 100].forEach(T => g.text(T + (T === 100 ? '℃' : ''), ax.X(T), 188, { size: 11, al: 'center', col: c.mut }));
      g.text(`p(NO₂) = ${x.toFixed(2)} bar　p(N₂O₄) = ${(1 - x).toFixed(2)} bar`, 12, 222, { size: 12, b: 1 });
      g.text(p.T < 25 ? '冷やす → 発熱の向き（N₂O₄・無色）へ' : p.T > 25 ? '温める → 吸熱の向き（NO₂・赤褐色）へ' : '25℃：両方が混ざった褐色', 12, 242, { size: 12, col: p.T < 25 ? c.a2 : p.T > 25 ? c.ng : c.mut });
    }
  }, {
    h: 250, cap: '1 «NH3»、2 «NH4^+»、3 «P4»。電子対が 4 組あると四面体の方向に広がる。«NH3» は 1 組が非共有電子対（ピンクの雲）なので原子の並びは三角錐、«H^+» が配位結合した «NH4^+» は正四面体。«P4» は 60° という無理な角度で結合している。',
    params: [{ k: 'm', l: '分子', min: 1, max: 3, step: 1, v: 1 }],
    draw(g) {
      const { W, c, p } = g, M = MOL[p.m - 1], ay = g.t * .7, axr = .25, P = draw3d(g, M, W / 2, 112, 88, ay, axr);
      if (M.lp) { const q = rot(M.lp, ay, axr), x = W / 2 + q[0] * 88, y = 112 - q[1] * 88; alpha(g, .35, () => g.circle(x, y, 17, '#e27bc0')); g.circle(x - 4, y, 2.6, c.a4); g.circle(x + 4, y, 2.6, c.a4); g.text('非共有電子対', x + 22, y - 6, { size: 11, col: c.a4 }); }
      if (p.m === 2) g.text('+', W / 2 + 70, 40, { size: 18, b: 1, col: c.ng });
      g.text(MOLT[p.m - 1][0], 12, 222, { size: 13, b: 1 }); g.text(MOLT[p.m - 1][1], 12, 242, { size: 12, col: c.mut });
    }
  }],
  b: `
<h4>«N2»：空気の 78％ なのに反応しにくい</h4>
<p>乾燥空気は体積で «N2» 約 78％、«O2» 約 21％、Ar 約 0.9％。«N2» は N≡N 三重結合の結合エネルギーが 945 kJ/mol と非常に大きく（O=O は 498 kJ/mol）、常温ではほとんど反応しません。アンモニア合成に鉄触媒と高温・高圧が必要なのはこのためです。</p>
<p>実験室では亜硝酸アンモニウムを加熱します。«NH4^+» の N（−3）と «NO2^-» の N（+3）が電子をやり取りし、どちらも 0 になります（«NH4Cl» と «Ca(OH)2» から出るのは «NH3»）。</p>
<div class="eq">«NH4NO2» → «N2» + «2H2O»</div>
<h4>«NH3» と «NH4^+»：形・塩基性・溶けやすさ</h4>
<sim1>
<p>N のまわりの電子対は 4 組（共有 3、非共有 1）で、四面体の方向に広がります。原子だけを見ると «NH3» は<b>三角錐形</b>で、非共有電子対の反発が強いぶん H−N−H は 107° と少し狭くなります。«H^+» が非共有電子対に<b>配位結合</b>すると 4 本の N−H は区別がつかなくなり、«NH4^+» は<b>正四面体形</b>になります。</p>
<div class="eq">«NH3» + «H2O» ⇄ «NH4^+» + «OH^-»（Kb = 1.8×10<sup>−5</sup>、弱塩基）<br>«2NH4Cl» + «Ca(OH)2» → «CaCl2» + «2H2O» + «2NH3»</div>
<div class="key">«NH3» は N−H…N、N−H…O の<b>水素結合</b>をつくるので、①沸点が −33℃ と «PH3»（−88℃）より高い（分子量だけなら «PH3» が高いはず）②水に非常によく溶ける（20℃ で水 1 体積に約 700 体積）。噴水実験では、少量の水に大量の «NH3» が溶けてフラスコ内の圧力が急に下がり、外の水が押し上げられます。水溶液は塩基性なのでフェノールフタレインで赤くなります。</div>
<p>肥料の計算：«NH4NO3»（式量 80）の N は 2×14 = 28 なので 28/80 = <b>35％</b>。</p>
<h4>窒素酸化物と硝酸</h4>
<p>N の酸化数：«NH3» −3、«N2» 0、NO +2、«NO2» +4、«HNO3» +5（1 + x − 6 = 0）。</p>
<sim0>
<p>«NO2» は不対電子を 1 個もつ分子で、2 分子が不対電子どうしで N−N 結合をつくり無色の «N2O4» になります。結合ができる向きなので<b>発熱反応</b>。冷やすとルシャトリエの原理で «N2O4» 側へ移り、色が薄くなります。</p>
<p>硝酸の工業的製法（オストワルト法）の最後で、«NO2»（+4）は水と反応して +5 の «HNO3» と +2 の NO に<b>不均化</b>します。</p>
<div class="eq">«4NH3» + «5O2» → 4NO + «6H2O»（Pt 触媒）<br>2NO + «O2» → «2NO2»<br>«3NO2» + «H2O» → «2HNO3» + NO</div>
<p>濃硝酸は光や熱で分解するので<b>褐色びん</b>に保存します。純粋な硝酸は無色ですが、分解で生じた赤褐色の «NO2» が溶けると<b>黄色</b>に見えます。</p>
<div class="eq">«4HNO3» → «4NO2» + «O2» + «2H2O»</div>
<div class="uni">非金属の酸化物はふつう酸性酸化物（«NO2»・«CO2»・«SO2»・«SO3»・«P4O10»・«SiO2»）ですが、NO と CO は水とも、ふつうの条件では塩基とも反応しない<b>中性酸化物</b>です。同じ酸化数の安定なオキソ酸をもたないためです。</div>
<h4>リン：«P4» のひずみが反応性を決める</h4>
<p>黄リンは正四面体形の «P4» 分子。結合角は <b>60°</b> で、P がふつうとる角度（«PH3» で約 94°）より大きくゆがんでいます（ひずみ）。P−P 結合が切れやすく反応性が高いので、空気中で自然発火します。水には溶けず反応もしないので<b>水中に保存</b>します。猛毒です。</p>
<p>黄リンを空気を断って約 250℃ に加熱すると、四面体の 1 辺が開いて多数の P がつながった高分子の<b>赤リン</b>になります。ひずみが減って安定で、毒性が小さく自然発火しません。そのためマッチ箱の<b>側薬</b>に使い、頭薬の «KClO3»（酸化剤）との摩擦熱で発火させます。</p>
<div class="eq">«P4» + «5O2» → «P4O10»<br>«P4O10» + «6H2O» → «4H3PO4»（加熱）</div>
<p>«P4O10» は強い吸湿性をもつ白色粉末で、乾燥剤に使われます。«H3PO4» は 3 価の酸ですが、pKa が 2.1、7.2、12.4 と段階ごとに大きく弱くなり、第 1 段階でも電離度は小さい<b>中程度の強さの酸</b>です。</p>
<h4>肥料：水に溶ける形にする</h4>
<p>植物が多量に必要とし土壌に不足しやすいのが <b>N・P・K</b>（肥料の三要素）。N はタンパク質・核酸、P は核酸・ATP、K は細胞内のイオンとして浸透圧や酵素のはたらきを支えます。</p>
<p>リン鉱石の主成分 «Ca3(PO4)2» は、«Ca^2+» と «PO4^3-» が強く引き合う（格子エネルギーが大きい）ので水に溶けません。強い酸の硫酸で «H^+» を与え、電荷 −1 の «H2PO4^-» にすると水溶性になります。</p>
<div class="eq">«Ca3(PO4)2» + «2H2SO4» → «Ca(H2PO4)2» + «2CaSO4»</div>
<p>«CaSO4» は取り除かずに混ざったままなので、<b>過リン酸石灰</b>は «Ca(H2PO4)2» と «CaSO4» の混合物です。</p>
<h4>試験での使い方</h4>
<ol><li>形は電子対の数から：«NH3» 三角錐（107°）、«NH4^+» 正四面体（109.5°）、«P4» 正四面体（60°）。</li>
<li>2«NO2» ⇄ «N2O4» は「結合ができる向き＝発熱」で、冷やすと無色側へ。</li>
<li>«HNO3»：光で分解 → 褐色びん・黄色。«3NO2» + «H2O» は不均化。</li>
<li>黄リン＝«P4»・水中保存・猛毒、赤リン＝高分子・マッチ側薬。</li></ol>`
});

/* ================= f10 炭素・ケイ素・貴ガス ================= */
const STR = [
  ['ダイヤモンド', DIA, '各 C が 4 個の C と共有結合した立体網目', '最も硬い・電気を通さない（価電子をすべて結合に使う）'],
  ['黒鉛', GRA, '平面層（C は 3 個と結合）が分子間力で積み重なる', '黄の点：層内を動ける電子 → 電気を通す・はがれやすい'],
  ['フラーレン C₆₀', C60, '五員環 12・六員環 20 のサッカーボール形の分子', '分子結晶なので有機溶媒（ベンゼンなど）に溶ける'],
  ['二酸化ケイ素 SiO₂', SIO, 'SiO₄ 四面体が頂点の O を共有した立体網目', 'Si 1 個に O 4 個、O 1 個に Si 2 個 → 組成式 SiO₂'],
  ['ドライアイス CO₂', DRY, '直線形の O=C=O 分子が分子間力で集まる', '分子結晶 → −78℃ で昇華。SiO₂ とまったく違う']];
const IE = [13.598, 24.587, 5.392, 9.323, 8.298, 11.26, 14.534, 13.618, 17.423, 21.565, 5.139, 7.646, 5.986, 8.152, 10.487, 10.36, 12.968, 15.76, 4.341, 6.113, 6.561, 6.828, 6.746, 6.767, 7.434, 7.902, 7.881, 7.64, 7.726, 9.394, 5.999, 7.9, 9.789, 9.752, 11.814, 14.0];
const EL = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
const NOBLE = [2, 10, 18, 36];
function shells(Z) { if (Z <= 2) return [Z]; if (Z <= 10) return [2, Z - 2]; if (Z <= 18) return [2, 8, Z - 10]; if (Z <= 20) return [2, 8, 8, Z - 18];
  if (Z === 24) return [2, 8, 13, 1]; if (Z === 29) return [2, 8, 18, 1]; if (Z <= 30) return [2, 8, Z - 12, 2]; return [2, 8, 18, Z - 28]; }
A('muki-f10', {
  t: '炭素・ケイ素・貴ガス：構造が性質を決める',
  sims: [{
    h: 290, cap: '構造模型が回転する。① ダイヤモンド ② 黒鉛 ③ «C60» ④ «SiO2»（黄：Si、赤：O） ⑤ ドライアイス。点線の立方体は単位格子、黒鉛の点線は層の重なり（分子間力）。',
    params: [{ k: 'm', l: '物質', min: 1, max: 5, step: 1, v: 1 }],
    draw(g) {
      const { W, c, p } = g, S = STR[p.m - 1], ay = g.t * .45, axr = p.m === 2 ? .45 : .35, sc = p.m === 3 ? 96 : 104;
      g.text(S[0], 12, 18, { size: 14, b: 1, col: c.fc });
      const P = draw3d(g, S[1], W / 2, 124, sc, ay, axr);
      if (p.m === 2) { const top = S[1].top, B = S[1].b.filter(b => top.includes(b[0]) && top.includes(b[1]) && !b[4]);
        for (let e = 0; e < 4; e++) { const u = g.t * 1.6 + e * 7.3, bi = Math.floor(u) % B.length, b = B[(bi * 7 + e * 5) % B.length], f = u % 1, q = (Math.floor(u / B.length) + e) % 2;
          const [i, j] = q ? [b[0], b[1]] : [b[1], b[0]]; g.circle(lerp(P[i][0], P[j][0], f), lerp(P[i][1], P[j][1], f), 3.5, '#ffd23f', c.ink, .8); } }
      g.text(S[2], 12, 256, { size: 12, b: 1 }); g.text(S[3], 12, 276, { size: 11, col: c.mut });
    }
  }, {
    h: 260, cap: '第一イオン化エネルギー（原子番号 1〜36）。貴ガス（赤の印）は各周期で最大、同族では下ほど小さい。右上は電子殻の電子数。',
    params: [{ k: 'Z', l: '原子番号', min: 1, max: 36, step: 1, v: 10 }],
    draw(g) {
      const { W, c, p } = g, ax = g.axes({ x: 34, y: 30, w: W - 48, h: 160, xmin: 0, xmax: 37, ymin: 0, ymax: 2600, xl: '原子番号' }); g.text('kJ/mol', 4, 18, { size: 11, col: c.mut });
      [500, 1000, 1500, 2000].forEach(v => { g.line(30, ax.Y(v), 34, ax.Y(v), c.mut, 1); g.text(String(v), 30, ax.Y(v) + 4, { size: 11, al: 'right', col: c.mut }); });
      g.poly(IE.map((v, i) => [ax.X(i + 1), ax.Y(v * 96.485)]), c.line, 1.5);
      IE.forEach((v, i) => { const z = i + 1, nb = NOBLE.includes(z); g.circle(ax.X(z), ax.Y(v * 96.485), nb ? 4.5 : 2.5, nb ? c.ng : c.mut);
        if (nb) g.text(EL[i], ax.X(z) + (z === 2 ? 7 : -3), ax.Y(v * 96.485) - 7, { size: 11, b: 1, al: z === 2 ? 'left' : 'center', col: c.ng }); });
      const z = p.Z, e = IE[z - 1] * 96.485; g.line(ax.X(z), ax.Y(0), ax.X(z), ax.Y(e), c.acc, 1, [3, 3]); g.circle(ax.X(z), ax.Y(e), 6, null, c.acc, 2);
      const sh = shells(z), bx = W - 52, by = 62; g.circle(bx, by, 4, c.ng);
      sh.forEach((n, k) => { const R = 9 + k * 9; g.circle(bx, by, R, null, c.line, 1); for (let i = 0; i < n; i++) { const a = g.t * (1.2 - k * .2) + i * 2 * Math.PI / n; g.circle(bx + R * Math.cos(a), by + R * Math.sin(a), 1.8, k === sh.length - 1 ? c.a2 : c.mut); } });
      g.text(`${EL[z - 1]}（Z=${z}）${Math.round(e)} kJ/mol　電子殻 ${sh.join('・')}`, 12, 226, { size: 12, b: 1 });
      g.text(NOBLE.includes(z) ? '閉殻：電子を取り去りにくい → 単原子分子' : z === 3 || z === 11 || z === 19 ? '閉殻の外に 1 個だけ → 取れやすい（最小）' : '貴ガスに向かって増える傾向', 12, 248, { size: 12, col: NOBLE.includes(z) ? c.ng : c.mut });
    }
  }],
  b: `
<h4>炭素の同素体：つながり方で性質が変わる</h4>
<sim0>
<ul><li><b>ダイヤモンド</b>：すべての C が 4 個の C と共有結合した立体網目。どの方向にも強い結合が続くので非常に硬く、価電子 4 個をすべて結合に使うので電気を通しません。</li>
<li><b>黒鉛</b>：C が 3 個の C と結合した正六角形の平面層。残る 1 個の価電子は層全体に広がって動けるので、層に沿って電気をよく通します。層どうしは弱い分子間力で重なるだけなので、やわらかく薄くはがれます（鉛筆の芯・潤滑剤・電極）。</li>
<li><b>フラーレン</b> «C60»：球状の<b>分子</b>で分子結晶をつくるので、ベンゼンなどの有機溶媒に溶けます。ダイヤモンドや黒鉛は巨大な共有結合の結晶で、溶媒に溶けません。</li></ul>
<div class="uni">ダイヤモンドは sp<sup>3</sup> 混成（C−C 154 pm）、黒鉛は sp<sup>2</sup> 混成（層内 142 pm、層間 335 pm）。黒鉛の p 軌道が重なってできた π 電子の帯にはエネルギーのすき間がなく電子が動けますが、ダイヤモンドには約 5.5 eV のバンドギャップがあり絶縁体です。</div>
<h4>CO と «CO2»</h4>
<p>CO は無色・無臭で水に溶けにくく、青い炎で燃えて «CO2» になります（可燃性）。C は +2 で +4 になろうとするので<b>還元性</b>があり、溶鉱炉で酸化鉄を還元します（«Fe2O3» + 3CO → 2Fe + «3CO2»）。</p>
<div class="key">CO が有毒なのは、ヘモグロビンの «Fe^2+» に «O2» の 200 倍以上強く結合し、酸素を運べなくするためです。無色無臭で気づきにくいのも危険な点です。</div>
<div class="uni">CO は C 側の非共有電子対を Fe に与える（σ 供与）と同時に、Fe の d 電子を CO の空の π* 軌道に受け入れる（π 逆供与）ので、Fe−CO 結合が非常に強くなります。</div>
<p>«CO2» は O=C=O の<b>直線形</b>。C=O 結合は極性をもちますが、反対向きの 2 つの極性が打ち消し合い<b>無極性分子</b>です（«H2O» は折れ線形で打ち消さない）。ドライアイスは «CO2» 分子が分子間力で集まった<b>分子結晶</b>なので昇華しやすいのです。</p>
<h4>«SiO2» と «CO2»：同じ 14 族なのになぜ違う</h4>
<p>«SiO2»（石英・ケイ砂）は、Si を中心に 4 個の O が正四面体の頂点にある <b>«SiO4» 四面体</b>が、頂点の O を共有して立体的につながった共有結合の結晶です。1 個の Si に O は <b>4 個</b>、1 個の O に Si は 2 個なので組成式は «SiO2»。硬く、融点は約 1700℃ です。</p>
<div class="uni"><b>なぜ Si は二重結合をつくらないか：</b>Si は原子が大きく、3p 軌道どうしの横の重なり（π 結合）が弱いからです。結合エネルギー（kJ/mol）では、C は C=O 2 本（約 800×2 = 1600）が C−O 4 本（約 360×4 = 1440）より得なので分子 «CO2» に、Si は Si−O 4 本（約 450×4 = 1800）が Si=O 2 本（約 640×2 = 1280）より得なので網目になります。</div>
<p>ケイ素は O との結びつきが強いので、天然には単体で存在せず «SiO2» やケイ酸塩として存在します。地殻中の元素は質量で O ＞ <b>Si</b> ＞ Al ＞ Fe。単体は電気炉中で «SiO2» をコークスで還元してつくり、ダイヤモンドと同じ型の結晶をつくる灰色・金属光沢の<b>半導体</b>です。</p>
<div class="eq">«SiO2» + 2C → Si + 2CO</div>
<p>高純度の Si に 15 族の P を少し加えると、P の価電子 5 個のうち 1 個が余って動く電子になり <b>n 型</b>、13 族の B を加えると電子が足りない「正孔」ができて <b>p 型</b>半導体になります。</p>
<h4>ガラス・水ガラス・シリカゲル</h4>
<p><b>ガラス</b>は原子の並びに長い規則性がない非晶質で、決まった融点をもちません。ソーダ石灰ガラスはケイ砂・«Na2CO3»・«CaCO3» を融かしてつくり、«Na^+»・«Ca^2+» が網目を切るので融けやすく加工しやすくなります。ホウ砂を使うと耐熱性のホウケイ酸ガラス。«SiO2» だけの高純度の石英ガラスは透明度がきわめて高く、<b>光ファイバー</b>に使われます。</p>
<p>«SiO2» は酸性酸化物なので強塩基と反応します。NaOH 水溶液をガラス栓のびんに入れると、すり合わせ部分に «Na2SiO3» ができて栓が固着するので、ゴム栓やポリエチレン容器を使います。</p>
<div class="eq">«SiO2» + 2NaOH → «Na2SiO3» + «H2O»<br>（水を加えて加熱 → 粘性の大きい水ガラス）<br>«Na2SiO3» + 2HCl → «H2SiO3» + 2NaCl<br>（ケイ酸を加熱・乾燥 → シリカゲル）</div>
<div class="key">シリカゲルは<b>多孔質</b>で、1 g あたりの表面積が数百 m<sup>2</sup> もあります。表面に並ぶ Si−OH が水分子と水素結合して水を<b>吸着</b>するので乾燥剤になります（反応ではないので、加熱すれば再生できます）。</div>
<p>ファインセラミックスは、高純度の原料（«Al2O3»・«Si3N4»・SiC など）を精密に制御して焼き固めた高性能材料で、人工骨・電子部品・刃物に使われます。</p>
<h4>貴ガス：閉殻だから単原子で存在する</h4>
<sim1>
<p>He は K 殻の 2 個、Ne 以降は最外殻の 8 個で電子殻が閉じています（閉殻）。電子を出す必要も受け取る必要もないので結合をつくらず<b>単原子分子</b>で存在し、価電子は <b>0 個</b>とみなします。第一イオン化エネルギーは各周期で<b>最大</b>で、同族では下ほど最外殻が核から遠くなり小さくなります。</p>
<p>He の沸点は約 −269℃ で全物質中最低。電子が 2 個しかなく電子雲がほとんどゆがまないので、分散力が極端に弱いからです（超伝導磁石の冷却に利用）。空気中に最も多い貴ガスは Ar（約 0.9％）で、電球や溶接の保護ガスに使われます。放電管では気体ごとに特有の色で光り、Ne は赤橙色です。</p>
<div class="uni">空気中の Ar の大部分は <sup>40</sup>Ar で、岩石中の <sup>40</sup>K の壊変でできたものです。放電管の色は、電子に衝突されて励起された原子が出す線スペクトルで決まり、Ne は 585〜640 nm 付近に強い輝線が並ぶため赤橙色に見えます。</div>
<h4>試験での使い方</h4>
<ol><li>「硬い・電気を通さない・溶けない」は共有結合の結晶（ダイヤモンド・«SiO2»・Si）、「やわらかい・電気を通す」は黒鉛、「有機溶媒に溶ける」は分子の «C60»。</li>
<li>«SiO2» は Si 1 個に O 4 個の網目、«CO2» は直線形の無極性分子。</li>
<li>«SiO2» → «Na2SiO3» → 水ガラス → ケイ酸 → シリカゲルの順。</li>
<li>貴ガス：単原子分子・価電子 0・He だけ最外殻 2 個・イオン化エネルギー最大。</li></ol>`
});
})();
