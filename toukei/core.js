// 共通の道具と図
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sum = a => a.reduce((s, x) => s + x, 0), avg = a => sum(a) / a.length, vari = a => { const m = avg(a); return avg(a.map(x => (x - m) ** 2)); };
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const C = (n, r) => { let x = 1; for (let i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); };
const f = x => { const y = +(+x).toFixed(6); return (y < 0 ? '−' : '') + Math.abs(y); };
const I = s => `<i>${s}</i>`, S = x => `<sup>${x}</sup>`, B = x => `<sub>${x}</sub>`;
const F = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const XB = `<i class="ov">X</i>`, P = s => `${I('P')}(${s})`;
const phi = z => { const n = 200, h = z / n; let s = 0; for (let i = 0; i <= n; i++) s += Math.exp(-((i * h) ** 2) / 2) * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2); return s * h / 3 / Math.sqrt(2 * Math.PI); };
const tb = z => +phi(Math.abs(z)).toFixed(4);
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
// 数値問題 / 選択問題
const num = (q, v, e, o = {}) => ({ q, v: +(+v).toFixed(8), s: o.s || f(v), e, ...o });
const frac = (q, n, d, e, o) => { const g = gcd(n, d); return num(q, n / d, e, { s: d / g === 1 ? f(n / g) : F(f(n / g), d / g), ...o }); };
const ch = (q, a, ws, e, o = {}) => { const ops = shuf([a, ...new Set(ws.filter(w => w !== a))]); return { q, ops, a: ops.indexOf(a), e, ...o }; };
// 四分位数（高校の定義）
const med = a => { const n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
const quart = a => { a = [...a].sort((x, y) => x - y); const h = Math.floor(a.length / 2); return [a[0], med(a.slice(0, h)), med(a), med(a.slice(-h)), a[a.length - 1]]; };
const table = (h, rows) => `<div class="scroll"><table><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</table></div>`;
// 箱ひげ図 list:[{t,d:[min,q1,med,q3,max]}]
function boxes(list, lo, hi, st) {
  const x = v => 34 + (v - lo) / (hi - lo) * 270, H = list.length * 48 + 30; let s = '';
  for (let v = lo; v <= hi + 1e-9; v += st) s += `<path d="M${x(v)} 6V${H - 24}" stroke="var(--grid)"/><text x="${x(v)}" y="${H - 7}" text-anchor="middle">${f(v)}</text>`;
  list.forEach((b, i) => { const y = 32 + i * 48, [a, q, m, r, z] = b.d.map(x); s += `<text x="6" y="${y + 5}" font-weight="700">${b.t}</text><path d="M${a} ${y}H${q}M${r} ${y}H${z}M${a} ${y - 8}v16M${z} ${y - 8}v16" stroke="var(--ink)" stroke-width="2"/><rect x="${q}" y="${y - 14}" width="${r - q}" height="28" fill="var(--coral)" stroke="var(--ink)" stroke-width="2"/><path d="M${m} ${y - 14}v28" stroke="var(--ink)" stroke-width="3"/>`; });
  return `<svg class="fig" viewBox="0 0 320 ${H}" role="img" aria-label="箱ひげ図">${s}</svg>`;
}
function hist(fr, lo, w) {
  const m = Math.max(...fr), st = m > 40 ? Math.ceil(m / 40) * 10 : m > 16 ? 10 : m > 8 ? 4 : 2, top = Math.ceil(m / st) * st, bw = 270 / fr.length; let s = '';
  for (let v = 0; v <= top; v += st) s += `<path d="M34 ${140 - v / top * 122}H304" stroke="var(--grid)"/><text x="28" y="${145 - v / top * 122}" text-anchor="end">${v}</text>`;
  fr.forEach((n, i) => { s += `<rect x="${34 + i * bw}" y="${140 - n / top * 122}" width="${bw}" height="${n / top * 122}" fill="var(--coral)" stroke="var(--ink)" stroke-width="1.5"/>`; });
  for (let i = 0; i <= fr.length; i++) s += `<text x="${34 + i * bw}" y="158" text-anchor="middle">${lo + i * w}</text>`;
  return `<svg class="fig" viewBox="0 0 320 166" role="img" aria-label="ヒストグラム">${s}</svg>`;
}
const scat = ps => { const xs = ps.map(p => p[0]), ys = ps.map(p => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys); return `<svg class="fig" style="max-width:240px" viewBox="0 0 220 190" role="img" aria-label="散布図"><path d="M22 8V170H212" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="206" y="186">x</text><text x="6" y="16">y</text>${ps.map(p => `<circle cx="${(32 + (p[0] - a) / (b - a) * 168).toFixed(1)}" cy="${(160 - (p[1] - c) / (d - c) * 144).toFixed(1)}" r="4" fill="var(--coral)" stroke="var(--ink)"/>`).join('')}</svg>`; };
const corr = ps => { const x = ps.map(p => p[0]), y = ps.map(p => p[1]), a = avg(x), b = avg(y); return avg(ps.map(p => (p[0] - a) * (p[1] - b))) / Math.sqrt(vari(x) * vari(y)); };
const cloud = (r, n = 40) => { let ps; do ps = [...Array(n)].map(() => { const u = gauss(), v = gauss(); return [u, r * u + Math.sqrt(1 - r * r) * v]; }); while (Math.abs(corr(ps) - r) > .04); return ps; };
// コイン実験の度数表
function coin(n = 20, T = 1000) { const fr = [...Array(n + 1)].map((_, k) => Math.round(C(n, k) / 2 ** n * T)); fr[n / 2] += T - sum(fr); return fr; }
const coinT = (fr, a, b) => table(['表の回数', ...Array.from({ length: b - a + 1 }, (_, i) => a + i)], [['度数', ...fr.slice(a, b + 1)]]);
