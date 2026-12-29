/* 有機：分野別のくわしい解説　yuki-f14 糖類／yuki-f15 アミノ酸・タンパク質・酵素／yuki-f16 核酸 */
(() => {
const FONT = '"M PLUS Rounded 1c","Hiragino Sans",sans-serif', PI = Math.PI;
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const FC = c => c.dark ? '#ff9e80' : c.fc;
const sig = x => 1 / (1 + Math.exp(-x));
/* 化学式テキスト：英字や ) の直後の数字は下付き、^ のあとの数字・＋・－は上付き（結合の線には – を使う） */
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
function bd(g, x1, y1, x2, y2, o = {}) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, s1 = o.s1 || 0, s2 = o.s2 || 0;
  const ax = x1 + ux * s1, ay = y1 + uy * s1, bx = x2 - ux * s2, by = y2 - uy * s2, px = -uy, py = ux, col = o.col || g.c.ink, w = o.w || 1.8, n = o.n || 1;
  const offs = n === 1 ? [0] : n === 2 ? [-2.6, 2.6] : [-4, 0, 4];
  offs.forEach(d => g.line(ax + px * d, ay + py * d, bx + px * d, by + py * d, col, w, o.dash));
}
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
const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const hash = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/* ================= yuki-f14 糖類 ================= */
PDEEP.add('yuki-f14', {
  t: '糖類はなぜ還元性を示し、なぜデンプンとセルロースは違うのか ― 環と鎖の平衡、グリコシド結合の向き',
  sims: [{
    h: 250, cap: 'グルコースの環 ⇌ 鎖 の平衡（H は省略）。環の O が C-1 に下から付けば α、上から付けば β。鎖状は 0.01% 未満しかないが、フェーリング液（2）が鎖状を消費すると、ルシャトリエの原理で環が次々に開いて補充され、最後には全部が酸化される。',
    params: [{ k: 'm', l: '1 水中 2 Cu²⁺', min: 1, max: 2, step: 1, v: 1 }],
    draw(g) {
      const { c, p, W } = g, P = 12.5, T = g.t % P;
      let o, side, cls = 0, lab;
      if (T < 2) { o = 0; side = 1; lab = 'α-グルコース（環）'; }
      else if (T < 3.5) { o = ease((T - 2) / 1.5); side = 1; lab = '環が開く'; }
      else if (T < 5) { o = 1; side = 1; lab = '鎖状（–CHO）'; }
      else if (T < 6.5) { o = 1 - ease((T - 5) / 1.5); side = -1; cls = (T - 5) / 1.2; lab = '上から閉じる'; }
      else if (T < 8.5) { o = 0; side = -1; lab = 'β-グルコース（環）'; }
      else if (T < 10) { o = ease((T - 8.5) / 1.5); side = -1; lab = '環が開く'; }
      else if (T < 11) { o = 1; side = 1; lab = '鎖状（–CHO）'; }
      else { o = 1 - ease((T - 11) / 1.5); side = 1; cls = (T - 11) / 1.2; lab = '下から閉じる'; }
      const O5 = [128, 92], C5 = [72, 92], C1 = [162, 116], C2 = [134, 138], C3 = [66, 138], C4 = [38, 116];
      const ink = c.ink, red = c.ng;
      // 骨格
      bd(g, C5[0], C5[1], O5[0], O5[1], { s1: 6, s2: 8 }); A(g, 1 - o, () => bd(g, O5[0], O5[1], C1[0], C1[1], { s1: 8, s2: 4, col: c.acc, w: 2.4 }));
      bd(g, C1[0], C1[1], C2[0], C2[1], { w: 2.6 }); bd(g, C2[0], C2[1], C3[0], C3[1], { w: 3.6 }); bd(g, C3[0], C3[1], C4[0], C4[1], { w: 2.6 }); bd(g, C4[0], C4[1], C5[0], C5[1]);
      // 置換基
      g.line(C5[0], C5[1], C5[0], 62, ink); rt(g, 'CH2OH', C5[0], 54, { size: 12, bg: c.bg });
      g.line(C2[0], C2[1], C2[0], 162, ink); rt(g, 'OH', C2[0], 170, { size: 12, col: red, bg: c.bg });
      g.line(C3[0], C3[1], C3[0], 116, ink); rt(g, 'OH', C3[0], 110, { size: 12, col: red, bg: c.bg });
      g.line(C4[0], C4[1], C4[0], 140, ink); rt(g, 'HO', C4[0] - 4, 148, { size: 12, col: red, bg: c.bg });
      rt(g, o > .5 ? 'OH' : 'O', O5[0], O5[1], { size: 13, b: 1, col: red, bg: c.bg });
      // C-1 の酸素：環のときは上下の OH、鎖のときは =O
      const yr = side > 0 ? 142 : 90, ox = lerp(C1[0], 196, o), oy = lerp(yr, C1[1], o);
      g.line(C1[0], C1[1], ox, oy, ink, 1.8); if (o > .4) A(g, (o - .4) / .6, () => bd(g, C1[0], C1[1], ox, oy, { n: 2, s2: 7 }));
      rt(g, o > .5 ? 'O' : 'OH', ox + (o > .5 ? 2 : 6), oy + (side > 0 ? 4 : -4) * (1 - o), { size: 13, b: 1, col: o > .5 ? c.acc : red, bg: c.bg });
      g.circle(C1[0], C1[1], 3.2, c.acc); rt(g, '1', C1[0] + 8, C1[1] - 10, { size: 11, col: c.mut });
      if (cls > 0 && cls < 1) ca(g, O5[0] + 6, O5[1] + 4, C1[0] - 2, C1[1] - 4, -.5, c.acc, cls * 1.5);
      rt(g, lab, 8, 16, { al: 'left', size: 13, b: 1, col: FC(c) });
      rt(g, '1位の OH：下＝α、上＝β', 8, 200, { al: 'left', size: 11, col: c.mut });
      rt(g, '鎖状では C-1 が –CHO', 8, 216, { al: 'left', size: 11, col: c.mut });
      // 右：存在比
      const x0 = 220, bw = W - x0 - 12; let R = 1;
      if (p.m === 2) { R = Math.exp(-(g.t % 16) / 4); }
      rt(g, p.m === 2 ? 'Cu²⁺ 中の残り' : '水中の存在比', x0, 40, { al: 'left', size: 12, b: 1 });
      [['α', .36, c.a2], ['β', .64, FC(c)], ['鎖状', .0001, c.acc]].forEach(([n, f, col], i) => {
        const y = 66 + i * 38; rt(g, n + (i < 2 ? ` ${Math.round(f * 100 * R)}%` : ' <0.01%'), x0, y, { al: 'left', size: 12, col });
        g.rect(x0, y + 8, bw, 10, null, c.line); g.rect(x0, y + 8, Math.max(i === 2 ? 1.5 : 0, bw * f * R), 10, col);
      });
      if (p.m === 2) { const cu = 1 - R; rt(g, `Cu2O ${Math.round(cu * 100)}%`, x0, 190, { al: 'left', size: 12, b: 1, col: c.ng }); g.rect(x0, 198, bw * cu, 10, '#c0392b'); rt(g, '環が開いて補充', x0, 226, { al: 'left', size: 11, col: c.mut }); }
    }
  }, {
    h: 240, cap: '二糖の模式図。2つの単糖をつなぐ O が C-1 の下から出れば α、上から出れば β。C-1（フルクトースは C-2）がヘミアセタールのまま残っていれば環が開いて –CHO になれる（還元性あり）。両方の C-1/C-2 が結合に使われると開けない（還元性なし）。',
    params: [{ k: 'k', l: '二糖（1〜5）', min: 1, max: 5, step: 1, v: 1 }],
    draw(g) {
      const { c, p, W } = g, k = p.k;
      const D = [
        ['マルトース', 'Glc', 'Glc', 'α', '1→4', 'マルターゼ', 1, 'α-1,4'],
        ['セロビオース', 'Glc', 'Glc', 'β', '1→4', 'セロビアーゼ', 1, 'β-1,4'],
        ['ラクトース', 'Gal', 'Glc', 'β', '1→4', 'ラクターゼ', 1, 'β-1,4'],
        ['スクロース', 'Glc', 'Fru', 'α', '1→2', 'インベルターゼ', 0, 'α1–β2'],
        ['トレハロース', 'Glc', 'Glc', 'α', '1→1', 'トレハラーゼ', 0, 'α1–α1']][k - 1];
      const cy = 118, ax = 72, bx = W - 80, red = c.ng;
      const hexR = (cx, mir) => { const s = mir ? -1 : 1; return { O: [cx + 26 * s, cy - 20], C1: [cx + 48 * s, cy], C2: [cx + 26 * s, cy + 20], C3: [cx - 26 * s, cy + 20], C4: [cx - 48 * s, cy], C5: [cx - 26 * s, cy - 20] }; };
      const drawRing = (V, keys, name, cx) => { for (let i = 0; i < keys.length; i++) { const a = V[keys[i]], b = V[keys[(i + 1) % keys.length]]; bd(g, a[0], a[1], b[0], b[1], { w: i >= 1 && i <= 3 ? 2.6 : 1.6, s1: keys[i] === 'O' ? 7 : 0, s2: keys[(i + 1) % keys.length] === 'O' ? 7 : 0 }); } rt(g, 'O', V.O[0], V.O[1], { size: 12, b: 1, col: red }); rt(g, name, cx, cy + 2, { size: 13, b: 1, col: FC(c) }); };
      const RA = hexR(ax, false); drawRing(RA, ['O', 'C1', 'C2', 'C3', 'C4', 'C5'], D[1], ax);
      let RB, bAnc, free = null;
      if (k === 4) {
        RB = { O: [bx, cy - 24], C2: [bx - 34, cy - 4], C3: [bx - 22, cy + 22], C4: [bx + 22, cy + 22], C5: [bx + 34, cy - 4] };
        drawRing(RB, ['O', 'C2', 'C3', 'C4', 'C5'], 'Fru', bx); bAnc = RB.C2;
        g.line(RB.C2[0], RB.C2[1], RB.C2[0] - 2, RB.C2[1] - 26, c.ink); rt(g, 'CH2OH', RB.C2[0] - 4, RB.C2[1] - 34, { size: 11, bg: c.bg });
        rt(g, '2', RB.C2[0] + 8, RB.C2[1] + 10, { size: 11, col: c.mut });
      } else if (k === 5) {
        RB = hexR(bx, true); drawRing(RB, ['O', 'C1', 'C2', 'C3', 'C4', 'C5'], 'Glc', bx); bAnc = RB.C1; rt(g, '1', RB.C1[0] + 4, RB.C1[1] - 12, { size: 11, col: c.mut });
      } else {
        RB = hexR(bx, false); drawRing(RB, ['O', 'C1', 'C2', 'C3', 'C4', 'C5'], D[2], bx); bAnc = RB.C4; free = RB.C1; rt(g, '4', RB.C4[0] - 2, RB.C4[1] - 12, { size: 11, col: c.mut });
      }
      rt(g, '1', RA.C1[0] - 2, RA.C1[1] - 12, { size: 11, col: c.mut });
      // グリコシド結合
      const up = D[3] === 'β', oy = up ? cy - 34 : cy + 34, oxm = (RA.C1[0] + bAnc[0]) / 2;
      g.line(RA.C1[0], RA.C1[1], RA.C1[0] + 6, oy, c.acc, 2.4); g.line(RA.C1[0] + 6, oy, oxm - 8, oy, c.acc, 2.4); g.line(oxm + 8, oy, bAnc[0] - 6, oy, c.acc, 2.4); g.line(bAnc[0] - 6, oy, bAnc[0], bAnc[1], c.acc, 2.4);
      rt(g, 'O', oxm, oy, { size: 13, b: 1, col: red });
      rt(g, D[7], oxm, oy + (up ? -14 : 14), { size: 12, b: 1, col: c.acc });
      const pul = .5 + .5 * Math.sin(g.t * 4);
      g.circle(RA.C1[0], RA.C1[1], 7, null, c.ng, 2);
      if (k >= 4) g.circle(bAnc[0], bAnc[1], 7, null, c.ng, 2);
      if (free) {
        g.circle(free[0], free[1], 7 + 3 * pul, null, c.ok, 2.4);
        g.line(free[0], free[1], free[0] + 4, free[1] + 22, c.ink); rt(g, 'OH', free[0] + 6, free[1] + 30, { size: 12, col: red, bg: c.bg });
        rt(g, pul > .5 ? 'ここが開く → –CHO' : 'ヘミアセタール', W - 8, 60, { al: 'right', size: 12, b: 1, col: c.ok });
      }
      rt(g, `${D[0]}：${D[1]} + ${D[2]}`, 8, 18, { al: 'left', size: 14, b: 1 });
      rt(g, D[6] ? '還元性あり' : '還元性なし', 8, 200, { al: 'left', size: 15, b: 1, col: D[6] ? c.ok : c.ng });
      rt(g, D[6] ? '（片方の C-1 が自由）' : '（C-1・C-2 がともに結合中）', 92, 200, { al: 'left', size: 11, col: c.mut });
      rt(g, `分解する酵素：${D[5]}`, 8, 224, { al: 'left', size: 12, col: c.mut });
      rt(g, '赤丸＝結合に使われた C', W - 8, 224, { al: 'right', size: 11, col: c.ng });
    }
  }, {
    h: 250, cap: '1 アミロース：α-1,4 結合の向きのせいで鎖がらせん（1巻き約6個）に巻き、中に I₂ が並んで濃青色。2 アミロペクチン：α-1,6 の枝分かれでらせんが短く、赤紫色。3 セルロース：β-1,4 で1個ごとに裏返ってまっすぐ伸び、鎖どうしが水素結合（点線）で束になる。温度を上げると、らせんがゆるんで I₂ が抜ける。',
    params: [{ k: 'k', l: '多糖（1〜3）', min: 1, max: 3, step: 1, v: 1 }, { k: 'T', l: '温度', min: 20, max: 90, step: 5, v: 20, u: '℃' }],
    draw(g) {
      const { c, p, W, ctx } = g, d = sig((p.T - 62) / 5), keep = 1 - d;
      const I2col = c.dark ? '#c9a0ff' : '#6a1b9a';
      const helix = (x0, y0, ang, len, R, nI, pitch) => {
        ctx.save(); ctx.translate(x0, y0); ctx.rotate(ang); pitch = pitch || 54;
        const at = x => { const ph = 2 * PI * x / pitch + g.t * 1.4, jit = d * 7 * Math.sin(x * .37 + g.t * 3.1); return [x, (R * (1 - .45 * d)) * Math.sin(ph) + jit, Math.cos(ph)]; };
        const sm = [], bead = []; for (let x = 0; x <= len; x += 2) sm.push(at(x)); for (let x = 0; x <= len; x += pitch / 6) bead.push(at(x));
        const seg = (front, col, w) => { for (let i = 1; i < sm.length; i++) if ((sm[i][2] >= 0) === front) g.line(sm[i - 1][0], sm[i - 1][1], sm[i][0], sm[i][1], col, w); };
        seg(false, c.line, 2.2); bead.forEach(q => { if (q[2] < 0) g.circle(q[0], q[1], 4, c.line); });
        for (let j = 0; j < nI; j++) { const h = hash(j + x0), xi = len * (j + .5) / nI; if (h < keep) { g.circle(xi - 3, 0, 3, I2col); g.circle(xi + 3, 0, 3, I2col); } else { const yy = -R - 16 - 6 * Math.sin(g.t * 2 + j); g.circle(xi - 3, yy, 3, I2col); g.circle(xi + 3, yy, 3, I2col); } }
        seg(true, FC(c), 2.6); bead.forEach(q => { if (q[2] >= 0) g.circle(q[0], q[1], 4.5, FC(c)); });
        ctx.restore();
      };
      let colTxt, sw;
      if (p.k === 1) {
        helix(22, 135, 0, W - 44, 42, 8, 64);
        colTxt = keep > .5 ? '濃青色' : '色が消える'; sw = `rgba(30,60,200,${.15 + .8 * keep})`;
        rt(g, 'アミロース（直鎖・α-1,4）', 8, 18, { al: 'left', size: 13, b: 1, col: FC(c) });
      } else if (p.k === 2) {
        const y0 = 205; g.line(20, y0, W - 20, y0, FC(c), 2.4);
        for (let x = 20; x <= W - 20; x += 12) g.circle(x, y0, 4, FC(c));
        [40, 112, 184, 256].forEach((x, i) => { if (x > W - 70) return; g.circle(x, y0, 6, null, c.acc, 2); helix(x, y0 - 6, -PI / 2.6, 96, 11, 2); });
        rt(g, '○ α-1,6 の枝分かれ', W - 8, 232, { al: 'right', size: 11, col: c.acc });
        colTxt = keep > .5 ? '赤紫色' : '色が消える'; sw = `rgba(170,40,120,${.15 + .75 * keep})`;
        rt(g, 'アミロペクチン（枝分かれ）', 8, 18, { al: 'left', size: 13, b: 1, col: FC(c) });
      } else {
        const ys = [70, 108, 146, 184], vib = 1 + (p.T - 20) / 25;
        ys.forEach((y, r) => {
          const pts = []; for (let x = 20, i = 0; x <= W - 20; x += 20, i++) pts.push([x, y + vib * Math.sin(g.t * 6 + i + r)]);
          if (r < ys.length - 1) pts.forEach((q, i) => { if (i % 2 === r % 2) g.line(q[0], q[1] + 5, q[0], ys[r + 1] - 5, c.a3, 1.4, [3, 3]); });
          g.poly(pts, FC(c), 2.4); pts.forEach((q, i) => { g.circle(q[0], q[1], 5, FC(c)); g.line(q[0], q[1], q[0], q[1] + (i % 2 ? 8 : -8), FC(c), 2); });
        });
        colTxt = '呈色しない'; sw = 'rgba(0,0,0,0)';
        rt(g, 'セルロース（直鎖・β-1,4）', 8, 18, { al: 'left', size: 13, b: 1, col: FC(c) });
        rt(g, '点線＝鎖の間の水素結合', 8, 232, { al: 'left', size: 11, col: c.a3 });
      }
      g.rect(W - 92, 8, 18, 18, sw, c.line); rt(g, colTxt, W - 70, 17, { al: 'left', size: 12, b: 1 });
      if (p.k < 3) rt(g, '紫の対＝I₂', 8, 40, { al: 'left', size: 11, col: I2col });
    }
  }],
  b: `
<h4>単糖はなぜすべて還元性を示すのか</h4>
<p>グルコース C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> は、結晶中では六員環ですが、水中では C-5 の OH が C-1 のホルミル基に付加したり離れたりして、<b>α形・鎖状・β形の3つが平衡</b>になっています。</p>
<sim0>
<div class="key">環の C-1 は、O が2つついた<b>ヘミアセタール</b>で、いつでも開いて –CHO に戻れます。鎖状はごくわずかでも、Cu<sup>2+</sup> や Ag<sup>+</sup> がそれを酸化すると、平衡が移動して環が次々に開くので、溶液全体が還元剤としてはたらきます。フルクトースは –CO–CH<sub>2</sub>OH（α-ヒドロキシケトン）をもち、塩基性ではエノールを経てアルデヒド形に変わるので、やはり還元性を示します。</div>
<p>環が閉じるとき、C-1 にできる OH が下向きなら <b>α</b>、上向きなら <b>β</b>。原子のつながりは同じで向きだけが違うので<b>立体異性体</b>（鏡像ではないジアステレオマー）です。一方、グルコース（アルデヒド）とフルクトース（ケトン）は、分子式が同じでつながり方が違う<b>構造異性体</b>です。フルクトースは別の物質なので、グルコース水溶液の平衡には含まれません。</p>
<p>鎖状グルコースの不斉炭素は C-2〜C-5 の<b>4個</b>。環になると C-1 にも4種類の異なる原子団がつき<b>5個</b>になります。だから α・β の2つが生まれるのです。</p>
<div class="uni"><b>なぜ β のほうが多いか：</b> 実際の環はいす形で、β-グルコースは OH と CH<sub>2</sub>OH が<b>すべてエクアトリアル</b>（横向き）に出られる唯一のアルドヘキソースです。立体的な混み合いが最小なので、平衡で α 36%：β 64% になります。</div>
<h4>二糖：還元性の有無は「C-1 が空いているか」</h4>
<p>単糖2分子が OH どうしで H<sub>2</sub>O を1分子とって結合（<b>グリコシド結合</b>）するので、二糖は 2×C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> − H<sub>2</sub>O ＝ <b>C<sub>12</sub>H<sub>22</sub>O<sub>11</sub></b> です。</p>
<sim1>
<ul><li><b>マルトース</b>（α-1,4）と<b>セロビオース</b>（β-1,4）はどちらもグルコース2分子。違うのは結合の向きだけ。</li>
<li><b>ラクトース</b>：ガラクトース（グルコースの C-4 の OH の向きが逆）とグルコースの β-1,4 結合。</li>
<li><b>スクロース</b>：α-グルコースの C-1 と β-フルクトース（<b>五員環</b>）の C-2 が結合。どちらも環を開く要の炭素なので、<b>還元性なし</b>。トレハロース（α-1,1）も同じ理由で還元性なし。</li></ul>
<p>スクロースをインベルターゼ（スクラーゼ）や希酸で加水分解すると、グルコースとフルクトースの等量混合物（<b>転化糖</b>）になり、還元性が現れます。旋光性が右旋性から左旋性に「転化」するのが名前の由来です。酵素には<b>基質特異性</b>があり、マルトースはマルターゼ、ラクトースはラクターゼ…と決まった二糖だけを分解します。</p>
<h4>多糖：結合の向きが形を決める</h4>
<sim2>
<div class="key">α-1,4 結合では隣の単位が少しずつ同じ方向にねじれるので、アミロースは<b>らせん</b>になります。らせんの内側は C–H が並ぶ疎水的な筒で、I<sub>2</sub>（実際は I<sub>5</sub><sup>−</sup> などの鎖）が入り込み、電荷移動によって光を吸収して<b>濃青色</b>。加熱するとらせんがゆるんで I<sub>2</sub> が抜けて色が消え、冷やすと再び巻いて青くなります。β-1,4 結合では1単位ごとに裏返って<b>まっすぐ</b>伸び、鎖どうしが OH の<b>水素結合</b>で束ねられるため、セルロースは熱水にも溶けない丈夫な繊維になります。</div>
<p>アミロペクチンは α-1,4 の鎖に <b>α-1,6</b> の枝分かれがあり、らせんが短いので取り込む I<sub>2</sub> が少なく<b>赤紫色</b>。動物の肝臓や筋肉の<b>グリコーゲン</b>は、さらに枝分かれが多い α-グルコースの多糖です。デンプンを酸やアミラーゼで分解すると、<b>デキストリン</b> → マルトース → グルコースと小さくなります。セルロースをセルラーゼで分解すると、β-1,4 の二糖<b>セロビオース</b>が得られます。</p>
<h4>セルロースの化学的な利用</h4>
<ul><li><b>再生繊維</b>：セルロースをいったん溶かし、もとのセルロースに戻して繊維にしたもの。NaOH と CS<sub>2</sub> で溶かす<b>ビスコースレーヨン</b>、<b>シュワイツァー試薬</b>（[Cu(NH<sub>3</sub>)<sub>4</sub>]<sup>2+</sup> が OH に配位して溶かす）を使い、希硫酸中に押し出す<b>銅アンモニアレーヨン</b>。</li>
<li><b>アセテート</b>：OH を無水酢酸でエステルにし、一部を戻したもの。化学的に変えたまま使うので<b>半合成繊維</b>です。</li>
<li><b>ニトロセルロース</b>（綿火薬）：OH が硝酸と<b>硝酸エステル</b> –O–NO<sub>2</sub> をつくる。C–NO<sub>2</sub> ではありません。</li></ul>
<div class="eq">[C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OH)<sub>3</sub>]<sub>n</sub> ＋ 3n (CH<sub>3</sub>CO)<sub>2</sub>O<br>→ [C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OCOCH<sub>3</sub>)<sub>3</sub>]<sub>n</sub> ＋ 3n CH<sub>3</sub>COOH</div>
<p>1単位あたり 162 → 288。16.2 g は 0.100 mol 単位なので、トリアセチルセルロースは 28.8 g です。</p>
<h4>アルコール発酵</h4>
<div class="eq">C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> → 2 C<sub>2</sub>H<sub>5</sub>OH ＋ 2 CO<sub>2</sub></div>
<p>酵母の酵素群<b>チマーゼ</b>による反応で、グルコース 0.10 mol からエタノール 0.20 mol。</p>
<h4>試験での使い方</h4>
<ul><li>還元性は「ヘミアセタールの C-1（フルクトースは C-2）が自由か」で判定。スクロース・トレハロース・多糖は示さない</li>
<li>α か β かで形が決まる：α-1,4 はらせん（ヨウ素で呈色）、β-1,4 は直線（繊維）</li>
<li>二糖 C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>、セルロース単位 162、発酵は1:2</li></ul>`
});

/* ================= yuki-f15 アミノ酸・タンパク質・酵素 ================= */
const AA = {
  1: { n: 'グリシン', g: [['N', 9.60], ['C', 2.34]], side: ['H', 'H'] },
  2: { n: 'グルタミン酸', g: [['N', 9.67], ['C', 2.19], ['C', 4.25]], side: ['CH2CH2COOH', 'CH2CH2COO^−'] },
  3: { n: 'リシン', g: [['N', 8.95], ['C', 2.18], ['N', 10.53]], side: ['(CH2)4NH3^+', '(CH2)4NH2'] }
};
const fpro = (pH, pKa) => 1 / (1 + Math.pow(10, pH - pKa));
const charge = (a, pH) => a.g.reduce((s, [t, k]) => s + (t === 'N' ? fpro(pH, k) : fpro(pH, k) - 1), 0);
function pI(a) { let lo = 0, hi = 14; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (charge(a, m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; }

PDEEP.add('yuki-f15', {
  t: 'アミノ酸の電荷、タンパク質の形、酵素のはたらき ― すべて「水素結合とイオン」と「形」で決まる',
  sims: [{
    h: 270, cap: 'アミノ酸の正味の電荷と pH。等電点（電荷 0）より酸性側では H⁺ を受け取って陽イオン（陰極へ）、塩基性側では H⁺ を失って陰イオン（陽極へ）。各基の $\\mathrm{p}K_\\mathrm{a}$ から計算。',
    params: [{ k: 'a', l: '1 Gly 2 Glu 3 Lys', min: 1, max: 3, step: 1, v: 1 }, { k: 'pH', l: 'pH', min: 0, max: 14, step: .1, v: 6 }],
    draw(g) {
      const { c, p, W } = g, a = AA[p.a], q = charge(a, p.pH), iso = pI(a);
      // 電気泳動
      const ey = 34, mx = W / 2; g.rect(30, ey - 10, W - 60, 20, null, c.line);
      rt(g, '−', 18, ey, { size: 16, b: 1, col: c.a2 }); rt(g, '＋', W - 18, ey, { size: 15, b: 1, col: c.ng });
      const u = (g.t % 4) / 4, x = cl(mx - q * u * (W / 2 - 50), 40, W - 40);
      g.circle(x, ey, 7, q > .1 ? c.ng : q < -.1 ? c.a2 : c.mut);
      rt(g, q > .1 ? '陰極へ' : q < -.1 ? '陽極へ' : '動かない', mx, ey + 22, { size: 11, col: c.mut });
      // グラフ
      const Ax = g.axes({ x: 34, y: 66, w: W - 50, h: 120, xmin: 0, xmax: 14, ymin: -2, ymax: 2, xl: 'pH' });
      [-2, -1, 0, 1, 2].forEach(v => g.text((v > 0 ? '+' : '') + v, 28, Ax.Y(v) + 4, { al: 'right', size: 11, col: c.mut }));
      [0, 7, 14].forEach(v => g.text(String(v), Ax.X(v), Ax.Y(-2) + 13, { al: 'center', size: 11, col: c.mut }));
      g.line(Ax.X(iso), 66, Ax.X(iso), 186, c.acc, 1.2, [4, 3]); rt(g, `等電点 ${iso.toFixed(1)}`, cl(Ax.X(iso), 50, W - 40), 74, { size: 11, b: 1, col: c.acc, bg: c.bg });
      g.poly(range(0, 14, 140).map(h => [Ax.X(h), Ax.Y(charge(a, h))]), FC(c), 2.4);
      g.circle(Ax.X(p.pH), Ax.Y(q), 6, c.ng);
      // 主な形
      const N = a.g[0], C = a.g[1], sd = a.g[2];
      const am = fpro(p.pH, N[1]) > .5 ? 'H3N^+' : 'H2N', cb = fpro(p.pH, C[1]) > .5 ? 'COOH' : 'COO^−';
      const sdt = sd ? (fpro(p.pH, sd[1]) > .5 ? a.side[0] : a.side[1]) : 'H';
      const nm = q > .5 ? '陽イオン' : q < -.5 ? '陰イオン' : '双性イオン（ほぼ電荷 0）';
      rt(g, `${a.n}　正味の電荷 ${q >= 0 ? '+' : ''}${q.toFixed(2)}`, 8, 212, { al: 'left', size: 12, b: 1 });
      rt(g, `${am} – CH(${sdt}) – ${cb}`, 8, 236, { al: 'left', size: 12 });
      rt(g, '主な形：' + nm, 8, 258, { al: 'left', size: 12, b: 1, col: q > .5 ? c.ng : q < -.5 ? c.a2 : c.ok });
    }
  }, {
    h: 250, cap: 'タンパク質の変性。加熱すると、αヘリックス（左）や βシート（右下）をつくる水素結合（点線）が切れ、鎖がほどける。ビーズをつなぐペプチド結合（共有結合）は切れないので、アミノ酸の配列（一次構造）はそのまま。',
    params: [{ k: 'T', l: '温度', min: 20, max: 100, step: 2, v: 30, u: '℃' }],
    init(g) {
      const F = [], U = [];
      for (let i = 0; i < 12; i++) F.push([72 + 26 * Math.sin(i * 1.745), 40 + 9.5 * i]);
      F.push([90, 172], [115, 192]);
      for (let i = 0; i < 6; i++) F.push([140 + i * 26, i % 2 ? 190 : 196]);
      F.push([300, 175]);
      for (let i = 0; i < 6; i++) F.push([270 - i * 26, i % 2 ? 154 : 160]);
      F.push([118, 130], [112, 100], [118, 72], [124, 48]);
      for (let i = 1; i < F.length; i++) { const th = -2.2 + 2 * PI * (i - 1) / 30, r = 1 + .16 * Math.sin(4 * th + 1) + .12 * (hash(i) - .5); U[i] = [165 + 118 * r * Math.cos(th), 118 + 60 * r * Math.sin(th)]; }
      U[0] = [U[1][0] - 18, U[1][1] - 10];
      g.state.F = F; g.state.U = U;
    },
    draw(g) {
      const { c, p, W } = g, { F, U } = g.state, u = sig((p.T - 60) / 3.5), sc = Math.min(1, (W - 10) / 330);
      const jt = (p.T - 15) / 40;
      const P = F.map((f, i) => [ (lerp(f[0], U[i][0], u) + jt * Math.sin(g.t * 5 + i * 2.1)) * sc, lerp(f[1], U[i][1], u) + jt * Math.cos(g.t * 4.3 + i * 1.3)]);
      // 水素結合
      A(g, 1 - u, () => {
        for (let i = 0; i + 4 < 12; i++) g.line(P[i][0], P[i][1], P[i + 4][0], P[i + 4][1], c.a3, 1.3, [3, 3]);
        for (let i = 0; i < 6; i++) { const a = P[14 + i], b = P[26 - i]; g.line(a[0], a[1] - 5, b[0], b[1] + 5, c.a3, 1.3, [3, 3]); }
      });
      // S–S 結合（変性で切れない）
      const s1 = P[1], s2 = P[30]; g.line(s1[0], s1[1], s2[0], s2[1], c.acc, 3.5);
      g.poly(P, FC(c), 2.4); P.forEach((q, i) => g.circle(q[0], q[1], 5, i === 1 || i === 30 ? c.acc : FC(c)));
      rt(g, 'S–S', (s1[0] + s2[0]) / 2, Math.min(s1[1], s2[1]) - 14, { size: 11, b: 1, col: c.acc, bg: c.bg });
      rt(g, u < .5 ? '天然の形（はたらく）' : '変性（はたらきを失う）', 8, 16, { al: 'left', size: 13, b: 1, col: u < .5 ? c.ok : c.ng });
      rt(g, `立体構造が残る割合 ${Math.round((1 - u) * 100)}%`, W - 8, 16, { al: 'right', size: 11, col: c.mut });
      rt(g, '点線＝水素結合　橙＝ジスルフィド結合', 8, 236, { al: 'left', size: 11, col: c.mut });
    }
  }, {
    h: 260, cap: '酵素反応の速さ。1 温度：はじめは温度とともに速くなる（無機触媒と同じ）が、約40℃を超えると変性で急に落ちる。2 pH：酵素ごとに最適 pH がある。3 基質濃度：酵素の活性部位が埋まりきると頭打ち（ミカエリス・メンテン式）。灰色の線は無機触媒。',
    params: [{ k: 'm', l: 'グラフ（1〜3）', min: 1, max: 3, step: 1, v: 1 }, { k: 'km', l: '$K_m$（3のみ）', min: .5, max: 5, step: .5, v: 2 }],
    draw(g) {
      const { c, p, W } = g, sw = (g.t % 6) / 6;
      const Ax = g.axes({ x: 30, y: 30, w: W - 46, h: p.m === 3 ? 120 : 170, xmin: 0, xmax: p.m === 1 ? 80 : p.m === 2 ? 12 : 20, ymin: 0, ymax: 1.1, xl: p.m === 1 ? '温度 ℃' : p.m === 2 ? 'pH' : '基質濃度 [S]' });
      g.text('反応の速さ', 34, 24, { size: 11, col: c.mut });
      if (p.m === 1) {
        const ar = T => Math.exp(-6000 * (1 / (T + 273) - 1 / 310)), en = T => ar(T) / (1 + Math.exp((T - 45) / 3));
        const mxv = Math.max(...range(0, 80, 160).map(en)) / 1;
        g.poly(range(0, 80, 160).map(T => [Ax.X(T), Ax.Y(Math.min(1.1, ar(T) * .1))]), c.mut, 1.6, null, [5, 4]);
        g.poly(range(0, 80, 160).map(T => [Ax.X(T), Ax.Y(en(T) / mxv)]), FC(c), 2.6);
        const T0 = sw * 80; g.circle(Ax.X(T0), Ax.Y(en(T0) / mxv), 6, c.ng);
        [0, 20, 40, 60].forEach(v => g.text(String(v), Ax.X(v), Ax.Y(0) + 13, { al: 'center', size: 11, col: c.mut }));
        rt(g, (T0 < 40 ? '分子の運動が活発に' : T0 < 50 ? '変性が始まる' : '変性して失活') + `（${T0.toFixed(0)}℃）`, 8, 236, { al: 'left', size: 12, b: 1, col: T0 < 40 ? c.ok : c.ng });
        rt(g, '最適温度 35〜40℃', Ax.X(38), Ax.Y(1.08), { size: 11, col: c.acc });
      } else if (p.m === 2) {
        const E = [['ペプシン', 2, c.ng], ['アミラーゼ', 7, c.a3], ['トリプシン', 8, c.a2]];
        E.forEach(([n, o, col], i) => { g.poly(range(0, 12, 120).map(h => [Ax.X(h), Ax.Y(Math.exp(-(((h - o) / 1.3) ** 2)))]), col, 2.4); rt(g, n + ` ${o}`, Ax.X(o) + (i === 1 ? -26 : i === 2 ? 26 : 8), Ax.Y(1.04) - (i === 2 ? 14 : 0), { size: 11, b: 1, col }); });
        const h0 = sw * 12; g.line(Ax.X(h0), Ax.Y(0), Ax.X(h0), Ax.Y(1.1), c.mut, 1, [3, 3]);
        [0, 2, 4, 6, 8, 10].forEach(v => g.text(String(v), Ax.X(v), Ax.Y(0) + 13, { al: 'center', size: 11, col: c.mut }));
        rt(g, '極端な pH では電荷が変わり、変性する', 8, 222, { al: 'left', size: 11, col: c.mut });
      } else {
        const v = S => S / (p.km + S);
        g.poly(range(0, 20, 100).map(S => [Ax.X(S), Ax.Y(Math.min(1.1, S * .06))]), c.mut, 1.6, null, [5, 4]);
        g.poly(range(0, 20, 200).map(S => [Ax.X(S), Ax.Y(v(S))]), FC(c), 2.6);
        g.line(Ax.X(0), Ax.Y(1), Ax.X(20), Ax.Y(1), c.acc, 1, [4, 3]); rt(g, 'Vmax', Ax.X(20) - 4, Ax.Y(1) - 9, { al: 'right', size: 11, col: c.acc });
        g.line(Ax.X(p.km), Ax.Y(0), Ax.X(p.km), Ax.Y(.5), c.a3, 1, [3, 3]); rt(g, 'Km', Ax.X(p.km), Ax.Y(0) + 13, { size: 11, b: 1, col: c.a3 });
        const S0 = sw * 20, f = v(S0); g.circle(Ax.X(S0), Ax.Y(f), 6, c.ng);
        // 酵素の席
        const n = 10, y = 200; for (let i = 0; i < n; i++) { const x = 24 + i * ((W - 48) / (n - 1)), full = i < Math.round(f * n);
          g.ctx.save(); g.ctx.fillStyle = c.a2; g.ctx.beginPath(); g.ctx.moveTo(x, y); g.ctx.arc(x, y, 11, .55, 2 * PI - .55); g.ctx.closePath(); g.ctx.fill(); g.ctx.restore();
          if (full) g.circle(x + 7, y, 5, c.ng); }
        rt(g, `活性部位が埋まっている割合 ${Math.round(f * 100)}%`, 8, 232, { al: 'left', size: 12, b: 1 });
        rt(g, '青＝酵素　赤＝基質', 8, 250, { al: 'left', size: 11, col: c.mut });
      }
    }
  }],
  b: `
<h4>アミノ酸は結晶でも水中でも「イオン」</h4>
<p>α-アミノ酸 H<sub>2</sub>N–CH(R)–COOH は、同じ分子の中に酸（–COOH, pK<sub>a</sub> 約2）と塩基（–NH<sub>2</sub>, 共役酸の pK<sub>a</sub> 約9〜10）をもつので、H<sup>+</sup> が –COOH から –NH<sub>2</sub> へ移った<b>双性イオン</b> H<sub>3</sub>N<sup>+</sup>–CH(R)–COO<sup>−</sup> になっています。</p>
<div class="key">結晶は双性イオンが静電気力で並んだ<b>イオン結晶のような構造</b>なので、融点が高く（多くは融ける前に分解）、水に溶けやすく、有機溶媒に溶けにくいのです。分子量の大きさや共有結合の結晶が理由ではありません。</div>
<sim0>
<p>酸を加えると COO<sup>−</sup> が H<sup>+</sup> を受け取って<b>陽イオン</b>、塩基を加えると NH<sub>3</sub><sup>+</sup> が H<sup>+</sup> を失って<b>陰イオン</b>。正味の電荷が 0 になる pH が<b>等電点</b>で、電気泳動で動きません。</p>
<ul><li>中性アミノ酸（グリシン・アラニンなど）：等電点 約6</li>
<li>酸性アミノ酸（側鎖に COOH：<b>グルタミン酸</b>・アスパラギン酸）：約3。pH 6 では COO<sup>−</sup> が2個で陰イオン → <b>陽極へ</b></li>
<li>塩基性アミノ酸（側鎖に NH<sub>2</sub>：<b>リシン</b>）：約10。pH 6 では陽イオン → 陰極へ</li></ul>
<div class="uni"><b>等電点の計算：</b> 中性アミノ酸の等電点は、双性イオンをはさむ2つの pK<sub>a</sub> の平均です。グリシンなら $\\mathrm{pI}=\\frac{2.34+9.60}{2}\\approx 5.97$。グルタミン酸は2つの COOH の値の平均 $\\frac{2.19+4.25}{2}\\approx3.2$ になります。</div>
<h4>側鎖で決まる性質と検出反応</h4>
<ul><li><b>グリシン</b>（R＝H）：α炭素に H が2個つくので不斉炭素がなく、鏡像異性体がない。他の α-アミノ酸はすべて不斉炭素をもつ。</li>
<li><b>システイン・メチオニン</b>：S を含む。システインの –SH どうしは酸化されて <b>–S–S–（ジスルフィド結合）</b>。NaOH と加熱すると S が S<sup>2−</sup> になり、Pb<sup>2+</sup> で<b>黒色の PbS</b>。</li>
<li><b>チロシン・フェニルアラニン</b>：ベンゼン環をもつ。濃硝酸でニトロ化されて黄色（<b>キサントプロテイン反応</b>）。NH<sub>3</sub> で塩基性にすると、フェノール性 OH が電離して共役が広がり<b>橙黄色</b>になる。</li>
<li><b>ニンヒドリン反応</b>：–NH<sub>2</sub> と反応して赤紫〜青紫色の色素。遊離のアミノ酸も陽性。</li>
<li><b>ビウレット反応</b>：塩基性で Cu<sup>2+</sup> にペプチド結合の N が配位して赤紫色の錯イオン。<b>ペプチド結合が2個以上</b>（トリペプチド以上）必要。</li></ul>
<h4>ペプチド：数え方</h4>
<p>–COOH と –NH<sub>2</sub> から H<sub>2</sub>O がとれてペプチド結合 –CO–NH– ができます。Gly（75）と Ala（89）のジペプチドは 75＋89−18＝<b>146</b>。N末端と C末端は区別するので、Gly と Ala からは Gly-Gly、Ala-Ala、Gly-Ala、Ala-Gly の<b>4種類</b>、異なる3種を1個ずつ使ったトリペプチドは 3×2×1＝<b>6通り</b>です。</p>
<h4>タンパク質の構造と変性</h4>
<ul><li><b>一次構造</b>：アミノ酸の配列順序（ペプチド結合＝共有結合）</li>
<li><b>二次構造</b>：ペプチド結合の C=O と、4つ先の N–H の水素結合で巻く <b>αヘリックス</b>、並んだ鎖の間の水素結合でできる <b>βシート</b></li>
<li><b>三次構造</b>：側鎖どうしのジスルフィド結合・イオン結合・水素結合・疎水性相互作用による全体の折りたたみ</li>
<li><b>四次構造</b>：複数のポリペプチド鎖の集合（ヘモグロビンは4本）</li></ul>
<sim1>
<div class="key">加熱・強酸・強塩基・重金属イオン（Cu<sup>2+</sup>, Pb<sup>2+</sup>, Hg<sup>2+</sup>）・アルコールは、立体構造を支える<b>水素結合やイオン結合など弱い結合</b>を壊し、形が崩れて<b>変性</b>します。ペプチド結合は切れないので一次構造は変わりません。少量の純水を加えても弱い結合は壊れないので変性しません。</div>
<p>多量の硫酸アンモニウムを加えると、タンパク質（親水コロイド）をとり囲む<b>水和水</b>がイオンに奪われて沈殿します（<b>塩析</b>）。形は壊れないので、水を加えると再び溶けます。アミノ酸だけからなる単純タンパク質に対し、ヘモグロビン（色素ヘム）、カゼイン（リン酸）のように他の成分を含むものが<b>複合タンパク質</b>です。</p>
<h4>酵素：タンパク質でできた触媒</h4>
<p>酵素は<b>活性部位</b>に形と電荷が合う物質（基質）とだけ結合して反応させます（<b>基質特異性</b>）。デンプン→マルトースはアミラーゼ、マルトース→グルコースはマルターゼ。活性化エネルギーを下げる、反応の前後で変化しない、平衡の位置を変えない、の3点は無機触媒と共通です。</p>
<sim2>
<ul><li><b>温度</b>：主成分がタンパク質なので、高温では変性して<b>失活</b>。ヒトの酵素の最適温度は <b>35〜40℃</b>。</li>
<li><b>pH</b>：側鎖の電離状態が変わると活性部位の形・電荷が変わる。胃の<b>ペプシンは約2</b>、すい液の<b>トリプシンは約8</b>。</li></ul>
<div class="uni"><b>ミカエリス・メンテン式：</b> E＋S ⇄ ES → E＋P と考えると $v=\\dfrac{V_{\\max}[\\mathrm S]}{K_m+[\\mathrm S]}$。[S] が小さいと速さは [S] に比例し、大きいとすべての酵素が ES になって $V_{\\max}$ で頭打ちになります。$K_m$ は速さが半分になる基質濃度で、小さいほど基質と結合しやすい酵素です。</div>
<h4>試験での使い方</h4>
<ul><li>等電点より酸性側 → 陽イオン → 陰極へ。塩基性側 → 陰イオン → 陽極へ</li>
<li>変性で壊れるのは水素結合など弱い結合。一次構造は残る</li>
<li>検出反応は「どの部分が反応するか」（NH<sub>2</sub>、ペプチド結合2個、ベンゼン環、S）で覚える</li></ul>`
});

/* ================= yuki-f16 核酸 ================= */
const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
PDEEP.add('yuki-f16', {
  t: 'DNA はなぜ二重らせんで、なぜ正確に複製できるのか ― 相補的な水素結合と逆平行の鎖',
  sims: [{
    h: 250, cap: '二重らせん（横から見た図）。A–T は水素結合2本、G–C は3本。温度を上げると、A・T の多い部分から塩基対が外れて一本鎖に分かれる（融解）。G・C の割合が高いほど融解温度が高い。',
    params: [{ k: 'gc', l: 'G・C の割合', min: 0, max: 100, step: 10, v: 40, u: '%' }, { k: 'T', l: '温度', min: 40, max: 100, step: 2, v: 60, u: '℃' }],
    draw(g) {
      const { c, p, W } = g, N = 16, x0 = 20, dx = (W - 40) / (N - 1), cy = 120;
      const seq = []; for (let i = 0; i < N; i++) { const gcq = hash(i * 7.3) < p.gc / 100, f = hash(i * 3.1) < .5; seq.push(gcq ? (f ? 'G' : 'C') : (f ? 'A' : 'T')); }
      const isGC = s => s === 'G' || s === 'C';
      const tm = seq.map((_, i) => { let s = 0, n = 0; for (let j = i - 2; j <= i + 2; j++) if (j >= 0 && j < N) { s += isGC(seq[j]) ? 1 : 0; n++; } return 62 + 34 * s / n; });
      const open = tm.map(t => sig((p.T - t) / 1.5));
      const col = s => ({ A: c.ng, T: c.acc, G: c.a2, C: c.a3 })[s];
      const ph = g.t * .9, R = 40, items = [];
      for (let i = 0; i < N; i++) {
        const x = x0 + i * dx, a = i * .62 + ph, sp = 1 + open[i] * .8;
        const y1 = cy - R * Math.sin(a) * (1 - open[i]) - 46 * open[i], y2 = cy + R * Math.sin(a) * (1 - open[i]) + 46 * open[i];
        items.push({ i, x, y1, y2, z: Math.cos(a), o: open[i] });
      }
      // 背骨
      const pl = k => items.map(q => [q.x, q[k]]);
      g.poly(pl('y1'), c.mut, 3); g.poly(pl('y2'), c.line, 3);
      items.forEach(q => {
        const s = seq[q.i], t = PAIR[s], al = .45 + .55 * (q.z + 1) / 2, my = (q.y1 + q.y2) / 2;
        A(g, al, () => {
          if (q.o < .5) {
            g.line(q.x, q.y1, q.x, my - 6, col(s), 4); g.line(q.x, my + 6, q.x, q.y2, col(t), 4);
            const nh = isGC(s) ? 3 : 2; for (let k = 0; k < nh; k++) g.line(q.x - 4 + (nh === 3 ? k * 4 : 2 + k * 4), my - 4, q.x - 4 + (nh === 3 ? k * 4 : 2 + k * 4), my + 4, c.ink, 1);
          } else { g.line(q.x, q.y1, q.x, q.y1 + 14, col(s), 4); g.line(q.x, q.y2, q.x, q.y2 - 14, col(t), 4); }
        });
        rt(g, s, q.x, q.y1 - 11, { size: 11, b: 1, col: col(s) }); rt(g, t, q.x, q.y2 + 11, { size: 11, b: 1, col: col(t) });
      });
      const nH = seq.reduce((s, x, i) => s + (open[i] < .5 ? (isGC(x) ? 3 : 2) : 0), 0), nAll = seq.reduce((s, x) => s + (isGC(x) ? 3 : 2), 0);
      rt(g, `残っている水素結合 ${nH} / ${nAll} 本`, 8, 14, { al: 'left', size: 12, b: 1 });
      rt(g, `融解温度の目安 ${(69.3 + .41 * p.gc).toFixed(0)}℃`, 8, 236, { al: 'left', size: 11, col: c.mut });
    }
  }, {
    h: 260, cap: '半保存的複製。二本鎖がほどけ、それぞれの鎖（黒）を鋳型に相補的な新しい鎖（橙）ができる。新しい鎖は 5′→3′ 方向にしか伸びないので、下の鎖は短い断片（岡崎フラグメント）を後ろ向きにつくってつなぐ。',
    params: [{ k: 'v', l: '速さ', min: .5, max: 2, step: .5, v: 1 }],
    draw(g) {
      const { c, p, W } = g, n = 15, dx = (W - 30) / n, x0 = 22, cy = 128;
      const seq = 'TACGGATCCATGCAT'.split('');
      const per = 14 / p.v, u = (g.t % per) / per, fork = lerp(0, W + 30, Math.min(1, u * 1.15));
      const sep = x => ease((fork - x) / 40);
      const yT = x => cy - 12 - 40 * sep(x), yB = x => cy + 12 + 40 * sep(x);
      const xs = range(0, W, 60);
      g.poly(xs.map(x => [x, yT(x)]), c.ink, 2.4); g.poly(xs.map(x => [x, yB(x)]), c.ink, 2.4);
      // 新しい鎖
      const lead = x => x < fork - 46;
      const newT = [], newB = [];
      for (let i = 0; i < n; i++) {
        const x = x0 + i * dx, b = seq[i], cb = PAIR[b];
        rt(g, b, x, yT(x) - 11, { size: 11, b: 1 }); rt(g, cb, x, yB(x) + 11, { size: 11, b: 1 });
        if (sep(x) < .9) { g.line(x, yT(x) + 3, x, yB(x) - 3, c.line, 1.2); continue; }
        if (lead(x)) { newT.push([x, yT(x) + 24]); rt(g, cb, x, yT(x) + 12, { size: 11, b: 1, col: c.acc }); g.line(x, yT(x) + 2, x, yT(x) + 6, c.mut, 1); }
        const kf = Math.floor(i / 4), endx = x0 + Math.min(n - 1, kf * 4 + 3) * dx, prog = (fork - 46 - endx) / (4 * dx);
        const done = prog > 0 && (i - kf * 4) >= 3 - prog * 4;
        if (done) { newB.push([x, yB(x) - 24, kf]); rt(g, b, x, yB(x) - 12, { size: 11, b: 1, col: c.acc }); }
      }
      if (newT.length > 1) { g.poly(newT, c.acc, 2.6); const e = newT[newT.length - 1]; g.arrow(e[0] - 2, e[1], e[0] + 12, e[1], c.acc, 2.6); }
      const byF = {}; newB.forEach(q => (byF[q[2]] = byF[q[2]] || []).push(q));
      Object.values(byF).forEach(arr => { if (arr.length > 1) { g.poly(arr, c.acc, 2.6); const e = arr[0]; g.arrow(e[0] + 2, e[1], e[0] - 10, e[1], c.acc, 2.6); } else if (arr.length === 1) g.arrow(arr[0][0] + 4, arr[0][1], arr[0][0] - 8, arr[0][1], c.acc, 2.6); });
      rt(g, '3′', 8, yT(0), { size: 11, b: 1, col: c.mut }); rt(g, '5′', W - 8, yT(W), { size: 11, b: 1, col: c.mut });
      rt(g, '5′', 8, yB(0), { size: 11, b: 1, col: c.mut }); rt(g, '3′', W - 8, yB(W), { size: 11, b: 1, col: c.mut });
      rt(g, '連続して合成（リーディング鎖）', 8, 16, { al: 'left', size: 11, col: c.acc });
      rt(g, '断片ごとに合成（ラギング鎖）', 8, 244, { al: 'left', size: 11, col: c.acc });
    }
  }],
  b: `
<h4>ヌクレオチド：糖・リン酸・塩基</h4>
<p>核酸は<b>ヌクレオチド</b>（糖＋リン酸＋塩基）が多数つながった高分子です。リン酸のない「塩基＋糖」は<b>ヌクレオシド</b>で、その糖の 5′位の OH にリン酸がエステル結合したものがヌクレオチドです。</p>
<ul><li><b>糖</b>：炭素5個の五炭糖。RNA はリボース C<sub>5</sub>H<sub>10</sub>O<sub>5</sub>、DNA は <b>2′位の OH が H になった</b>デオキシリボース C<sub>5</sub>H<sub>10</sub>O<sub>4</sub>（デオキシ＝酸素が1つ少ない）。塩基は糖の <b>1′位</b>、リン酸は 5′位に結合します。</li>
<li><b>塩基</b>：二環の<b>プリン塩基</b>（アデニン A・グアニン G）と、一環の<b>ピリミジン塩基</b>（シトシン C・チミン T・ウラシル U）。DNA は A・G・C・T、RNA は T の代わりに U。</li>
<li><b>鎖</b>：糖の 3′位の OH と次のヌクレオチドのリン酸が縮合した<b>リン酸ジエステル結合</b>でつながる。鎖には 5′末端と 3′末端の向きがある。</li></ul>
<div class="key">リン酸部分の –OH は強く電離して H<sup>+</sup> を放出するので、核酸は<b>酸性</b>を示し、水中で負に帯電しています（塩基の N は弱い塩基性）。ヌクレオチド1個にリン酸1個なので、1000塩基対（ヌクレオチド2000個）の DNA にはリン酸が約 <b>2000個</b>あります。</div>
<h4>二重らせんと相補的塩基対</h4>
<sim0>
<p>1953年、<b>ワトソンとクリック</b>は、フランクリンらの X 線回折像と、「A と T、G と C の量が等しい」というシャルガフの規則から二重らせんモデルを提唱しました。2本の鎖は<b>逆平行</b>（一方が 5′→3′ なら他方は 3′→5′）で、内側で塩基が水素結合して対をつくります。</p>
<div class="key"><b>A–T は水素結合2本、G–C は3本</b>。どちらもプリン（大）とピリミジン（小）の組なので、対の幅がそろい、らせんの太さが一定になります。A と C、G と T では水素結合の供与体と受容体の位置が合いません。だから相手が1つに決まり（相補性）、片方の配列からもう片方が決まります。</div>
<ul><li><b>計算</b>：A＝T、G＝C。A が30% なら T も30%、G＋C＝40% で <b>G は20%</b>。</li>
<li><b>水素結合の数</b>：A・T 10組と G・C 10組なら 2×10＋3×10＝<b>50本</b>。</li>
<li><b>融解</b>：加熱すると一本鎖に分かれる。G・C 対の多い DNA ほど切るべき水素結合が多く、融解温度が高い。</li></ul>
<div class="uni"><b>二重らせんを本当に支えるもの：</b> 水素結合に加え、上下に積み重なった塩基の平面どうしの引力（<b>スタッキング相互作用</b>、π電子どうしの分散力）が安定化の大きな部分を担います。G–C を含む積み重なりはこの力も強く、融解温度は G・C の割合にほぼ比例して上がります（Tm ≈ 69.3＋0.41×GC%、標準的な塩濃度で）。</div>
<h4>半保存的複製</h4>
<sim1>
<p>二本鎖がほどけ、<b>それぞれの鎖が鋳型</b>になって相補的な新しい鎖がつくられます。できた2つの DNA は、どちらも「古い鎖1本＋新しい鎖1本」です（<b>半保存的複製</b>、メセルソンとスタールが <sup>15</sup>N を使って証明）。</p>
<h4>転写と翻訳</h4>
<p>DNA の塩基配列を相補的に mRNA へ写しとるのが<b>転写</b>。鋳型鎖の T→A、A→<b>U</b>、C→G、G→C と対応するので、鋳型鎖 TAC からは mRNA の <b>AUG</b> ができます。mRNA の3塩基（コドン）ごとに1つのアミノ酸を指定し、<b>tRNA</b> がそのアミノ酸をリボソーム（rRNA とタンパク質）へ運んでつなぐのが<b>翻訳</b>です。塩基は4種類なので、3個の並びは 4×4×4＝<b>64通り</b>あり、20種類のアミノ酸を指定するのに足ります（2個なら16通りで足りない）。</p>
<p>RNA は基本的に<b>一本鎖</b>で、分子内で部分的に塩基対をつくって折りたたまれます。2′位の OH があるため、この OH が隣のリン酸を攻撃して鎖が切れやすく、DNA より<b>加水分解されやすい</b>のです。遺伝情報の長期保存に 2′-OH のない DNA が使われる理由の一つです。</p>
<h4>ATP：エネルギーの通貨</h4>
<p>ATP は、アデニンと<b>リボース</b>からなるアデノシンに、リン酸が3個つながったヌクレオチドです。リン酸どうしの結合（<b>高エネルギーリン酸結合</b>）が加水分解されて ADP とリン酸になるとき、1 mol あたり約 <b>30 kJ</b> のエネルギーが放出され、筋収縮や物質合成に使われます。</p>
<div class="eq">ATP ＋ H<sub>2</sub>O → ADP ＋ H<sub>3</sub>PO<sub>4</sub>（約 30 kJ/mol を放出）</div>
<div class="uni"><b>なぜ「高エネルギー」か：</b> 結合そのものが特別に強いのではありません。負電荷の集まったリン酸どうしの反発が加水分解で解消され、生じたリン酸イオンが共鳴と水和で安定化するため、反応全体のギブズエネルギー変化が大きく負になるのです。</div>
<h4>試験での使い方</h4>
<ul><li>A＝T、G＝C（%計算）、水素結合は A–T 2本・G–C 3本</li>
<li>DNA：デオキシリボース・T・二本鎖逆平行／RNA：リボース・U・一本鎖</li>
<li>転写は T の代わりに U、コドンは 4<sup>3</sup>＝64 通り、複製は半保存的</li></ul>`
});
})();
