/* 物理ラボ：くわしい解説（大学範囲の根拠＋動くシミュレーション）
   データ側：PDEEP.add('単元ID', { t:'見出し', b:'本文HTML（$…$ は KaTeX）', sims:[シミュ…] })
   シミュ：{ h:高さpx, cap:'説明', params:[{k,l,min,max,step,v,u}], draw(g){…} }
     g.ctx g.W g.H g.t(秒) g.dt g.p(パラメータ) g.c(色) g.line g.arrow g.circle g.text g.poly g.axes g.state(シミュごとの自由領域) */
(() => {
const T = {}, ORDER = [], MORE = {};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function M(s) {
  return String(s == null ? '' : s).split(/(?<!\\)\$/).map((p, i) => i % 2 === 0 ? p :
    (window.katex ? (() => { try { return katex.renderToString(p, { throwOnError: false, strict: false }); } catch (e) { return esc(p); } })() : '<i>' + esc(p) + '</i>')).join('');
}
const css = `.pd{position:fixed;inset:0;z-index:90;background:var(--bg);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;line-height:1.85}
.pd>header{position:sticky;top:0;z-index:2;background:var(--fc);color:#fff;display:flex;gap:10px;align-items:center;padding:10px 14px}
.pd>header button{background:none;border:1px solid #fff9;color:#fff;border-radius:10px;padding:6px 12px;font-size:15px;flex:none}
.pd>header b{font-size:17px;font-weight:800;line-height:1.35}
.pd .pw{max-width:720px;margin:0 auto;padding:6px 16px calc(48px + env(safe-area-inset-bottom,0px))}
.pd h4{font-size:18px;font-weight:800;margin:24px 0 6px;padding-left:9px;border-left:5px solid var(--fc)}
.pd p{margin:7px 0}.pd ul,.pd ol{margin:6px 0;padding-left:1.4em}
.pd .uni{border:2px solid #6a4cc2;border-radius:14px;padding:10px 12px;margin:14px 0;background:color-mix(in srgb,#6a4cc2 8%,transparent)}
.pd .uni::before{content:"大学範囲";display:table;font-size:12px;font-weight:800;background:#6a4cc2;color:#fff;border-radius:6px;padding:1px 8px;margin-bottom:4px}
.pd .key{border:2px solid var(--fc);border-radius:14px;padding:10px 12px;margin:14px 0}
.pd .key::before{content:"ここが根拠";display:table;font-size:12px;font-weight:800;background:var(--fc);color:#fff;border-radius:6px;padding:1px 8px;margin-bottom:4px}
.pd .eq{overflow-x:auto;overflow-y:hidden;padding:6px 2px;margin:6px 0;text-align:center}
.pd .mine{border-left:4px solid var(--yel);padding:4px 10px;margin:10px 0;background:color-mix(in srgb,var(--yel) 12%,transparent);border-radius:0 10px 10px 0}
.pd .sim{border:1px solid var(--line);border-radius:14px;margin:14px 0;overflow:hidden}
.pd .sim canvas{display:block;width:100%;touch-action:pan-y}
.pd .sim .ctl{padding:8px 12px 10px;display:grid;gap:4px;border-top:1px solid var(--line)}
.pd .sim label{display:grid;grid-template-columns:7.5em 1fr 4.6em;gap:8px;align-items:center;font-size:14px}
.pd .sim label output{text-align:right;font-variant-numeric:tabular-nums}
.pd .sim input[type=range]{width:100%;accent-color:var(--fc)}
.pd .sim .bt{display:flex;gap:8px}.pd .sim .bt button{flex:1;min-height:38px;border:1px solid var(--line);background:none;border-radius:10px;font-size:14px}
.pd .sim .cap{font-size:13px;color:var(--mut);margin:0}
.pd .tl{display:grid;gap:8px;margin:14px 0}.pd .tl button{text-align:left;border:1px solid var(--line);background:none;border-radius:12px;padding:12px;font-weight:800}
.pd .tl small{display:block;font-weight:500;color:var(--mut);font-size:13px}
.pdbtn.sm{min-height:36px;font-size:13px;margin:6px 0 0;padding:4px 10px;width:auto;display:inline-block}
.pdbtn{display:block;width:100%;margin:12px 0 0;min-height:46px;border:2px solid #6a4cc2;background:color-mix(in srgb,#6a4cc2 10%,transparent);color:inherit;border-radius:12px;font-weight:800;font-size:15px}`;
const st = document.createElement('style'); st.textContent = css; document.head.append(st);

let box = null, loops = [];
function stop() { loops.forEach(l => l.dead = true); loops = []; }
function close() { stop(); if (window.NARRATE) NARRATE.stop(); if (box) { box.remove(); box = null; document.body.style.overflow = ''; } }
function colors(el) {
  const pr = document.createElement('i'); pr.style.display = 'none'; el.append(pr);
  const v = k => { pr.style.color = `var(${k})`; const r = getComputedStyle(pr).color; return r && r !== 'rgba(0, 0, 0, 0)' ? r : ''; };
  const dark = matchMedia('(prefers-color-scheme: dark)').matches && document.documentElement.dataset.theme !== 'light' || document.documentElement.dataset.theme === 'dark';
  return { ink: v('--ink') || '#0d2630', mut: v('--mut') || '#566a72', line: v('--line') || '#b9cdd2', fc: v('--fc') || '#1d5296', bg: v('--bg') || '#fff', ok: v('--ok') || '#12733b', ng: v('--ng') || '#b0123f', _: pr.remove(),
    acc: dark ? '#ffd23f' : '#d4530a', a2: dark ? '#6fc3ff' : '#1565c0', a3: dark ? '#7ee08a' : '#2e7d32', a4: dark ? '#ff8ad8' : '#ad1457', dark };
}
function sim(holder, S) {
  const cv = document.createElement('canvas'), H = S.h || 220; holder.append(cv);
  const p = {}; (S.params || []).forEach(q => p[q.k] = q.v);
  const ctl = document.createElement('div'); ctl.className = 'ctl';
  ctl.innerHTML = (S.params || []).map(q => `<label><span>${M(q.l)}</span><input type="range" min="${q.min}" max="${q.max}" step="${q.step}" value="${q.v}" data-k="${q.k}"><output>${q.v}${q.u ? ' ' + q.u : ''}</output></label>`).join('') +
    `<div class="bt"><button data-a="pl">一時停止</button><button data-a="rs">最初から</button></div>${S.cap ? `<p class="cap">${M(S.cap)}</p>` : ''}`;
  holder.append(ctl);
  const L = { dead: false, run: true, t: 0, last: 0 }; loops.push(L);
  const g = { p, state: {}, c: colors(holder) };
  const reset = () => { L.t = 0; g.state = {}; if (S.init) S.init(g); };
  ctl.querySelectorAll('input').forEach(i => i.oninput = () => { const q = S.params.find(x => x.k === i.dataset.k); p[q.k] = +i.value; i.nextElementSibling.textContent = i.value + (q.u ? ' ' + q.u : ''); if (S.resetOnChange !== false) reset(); if (!L.run) frame(performance.now(), true); });
  ctl.querySelector('[data-a=pl]').onclick = e => { L.run = !L.run; e.target.textContent = L.run ? '一時停止' : '再生'; L.last = performance.now(); if (L.run) requestAnimationFrame(frame); };
  ctl.querySelector('[data-a=rs]').onclick = () => { reset(); if (!L.run) frame(performance.now(), true); };
  const ctx = cv.getContext('2d');
  Object.assign(g, {
    ctx,
    line(x1, y1, x2, y2, col, w, dash) { ctx.save(); ctx.strokeStyle = col || g.c.ink; ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); },
    poly(pts, col, w, fill, dash) { if (pts.length < 2) return; ctx.save(); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const q of pts.slice(1)) ctx.lineTo(q[0], q[1]); if (fill) { ctx.fillStyle = fill; ctx.closePath(); ctx.fill(); } if (col) { ctx.strokeStyle = col; ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.stroke(); } ctx.restore(); },
    arrow(x1, y1, x2, y2, col, w) { const a = Math.atan2(y2 - y1, x2 - x1), l = Math.hypot(x2 - x1, y2 - y1); if (l < 1) return; const hd = Math.min(10, l * .45); g.line(x1, y1, x2, y2, col, w || 2); ctx.save(); ctx.fillStyle = col || g.c.ink; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hd * Math.cos(a - .4), y2 - hd * Math.sin(a - .4)); ctx.lineTo(x2 - hd * Math.cos(a + .4), y2 - hd * Math.sin(a + .4)); ctx.fill(); ctx.restore(); },
    circle(x, y, r, fill, col, w) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, 7); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (col) { ctx.strokeStyle = col; ctx.lineWidth = w || 1.5; ctx.stroke(); } ctx.restore(); },
    text(s, x, y, o = {}) { ctx.save(); ctx.fillStyle = o.col || g.c.ink; ctx.font = `${o.b ? 800 : 500} ${o.size || 13}px "M PLUS Rounded 1c","Hiragino Sans",sans-serif`; ctx.textAlign = o.al || 'left'; ctx.textBaseline = o.bl || 'alphabetic'; ctx.fillText(s, x, y); ctx.restore(); },
    rect(x, y, w, h, fill, col) { ctx.save(); if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); } if (col) { ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); } ctx.restore(); },
    /* グラフ枠：axes({x,y,w,h,xl,yl,xmax,ymin,ymax}) → {X(v),Y(v)} */
    axes(o) { const X = v => o.x + o.w * (v - (o.xmin || 0)) / (o.xmax - (o.xmin || 0)), Y = v => o.y + o.h - o.h * (v - (o.ymin || 0)) / (o.ymax - (o.ymin || 0));
      const y0 = Math.min(o.y + o.h, Math.max(o.y, Y(0))); g.line(o.x, y0, o.x + o.w, y0, g.c.mut, 1); g.line(o.x, o.y, o.x, o.y + o.h, g.c.mut, 1);
      if (o.xl) g.text(o.xl, o.x + o.w, y0 + 14, { al: 'right', size: 11, col: g.c.mut }); if (o.yl) g.text(o.yl, o.x + 4, o.y + 10, { size: 11, col: g.c.mut }); return { X, Y }; }
  });
  function size() { const w = holder.clientWidth || 340, r = Math.min(2, window.devicePixelRatio || 1); cv.width = w * r; cv.height = H * r; cv.style.height = H + 'px'; ctx.setTransform(r, 0, 0, r, 0, 0); g.W = w; g.H = H; }
  size(); reset();
  function frame(now, once) {
    if (L.dead || !box) return;
    if (holder.clientWidth && Math.abs(holder.clientWidth - g.W) > 1) size();
    const dt = L.last ? Math.min(.05, (now - L.last) / 1000) : 0; L.last = now;
    if (L.run && !once) L.t += dt;
    g.t = L.t; g.dt = once ? 0 : dt;
    ctx.clearRect(0, 0, g.W, g.H);
    try { S.draw(g); } catch (e) { g.text('図の描画でエラー：' + e.message, 8, 20, { col: g.c.ng }); L.dead = true; console.error(e); }
    if (L.run && !once) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function frame(title, html, back) {
  close(); box = document.createElement('div'); box.className = 'pd'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', title);
  const f = document.body.dataset.f; if (f) box.style.setProperty('--fc', getComputedStyle(document.body).getPropertyValue('--fc'));
  box.innerHTML = `<header><button id="pdx">${back ? '一覧へ' : '閉じる'}</button><b>${M(title)}</b></header><div class="pw">${html}</div>`;
  document.body.append(box); document.body.style.overflow = 'hidden'; box.querySelector('#pdx').onclick = back || close; return box;
}
function open(u, opt = {}) {
  const x = T[u]; if (!x) return;
  const mine = opt.q ? `<div class="mine"><b>この問題</b><br>${M(opt.q)}${opt.e ? `<br><span style="color:var(--mut)">${M(opt.e)}</span>` : ''}</div>` : '';
  const sims = (x.sims || []).map((_, i) => `<div class="sim" data-sim="${i}"></div>`);
  // 本文中の <sim0> などの位置にシミュを置く。書かれていない分は本文の頭にまとめる
  let body = M(x.b + (MORE[u] || []).join('')), lead = '';
  sims.forEach((s, i) => { if (body.includes(`&lt;sim${i}&gt;`) || body.includes(`<sim${i}>`)) body = body.replace(`<sim${i}>`, s).replace(`&lt;sim${i}&gt;`, s); else lead += s; });
  const b = frame(x.t, mine + lead + body, opt.back);
  b.querySelectorAll('[data-sim]').forEach(h => sim(h, x.sims[+h.dataset.sim]));
  if (window.NARRATE) NARRATE.attach(b.querySelector('.pw'), b);
  b.scrollTop = 0;
}
function list(fid) {
  const fld = (window.PHYS && PHYS.fields || []).find(f => f.id === fid); if (!fld) return;
  const us = fld.units.filter(u => T[u.id]);
  const b = frame(`${fld.name || ''}　なぜそうなるか`, `<p>単元ごとに、公式や結論の<b>根拠</b>を、動く図と大学範囲の考え方まで使って説明します。問題の答え合わせの画面からも開けます。</p><div class="tl">${us.map(u => `<button data-u="${u.id}">${esc(u.name)}<small>${M(T[u.id].t)}</small></button>`).join('')}</div>`);
  b.querySelectorAll('[data-u]').forEach(e => e.onclick = () => open(e.dataset.u, { back: () => list(fid) }));
}
const REG = [];
/* 解説の一覧（化学ラボなど PHYS 以外から使う）：groups = [[見出し, [[キー, 名前, 開く関数(なければ open)], …]], …] */
function index(title, intro, groups) {
  const all = groups.flatMap(g => g[1]), again = () => index(title, intro, groups);
  const b = frame(title, `<p>${intro}</p>${groups.map(([h, l]) => `<h4>${esc(h)}</h4><div class="tl">${l.map(([k, n], i) => `<button data-ix="${all.indexOf(l[i])}">${esc(n)}${T[k] ? `<small>${M(T[k].t)}</small>` : ''}</button>`).join('')}</div>`).join('')}`);
  b.querySelectorAll('[data-ix]').forEach(e => e.onclick = () => { const [k, , fn] = all[+e.dataset.ix]; if (fn) { close(); fn(); } else open(k, { back: again }); });
}
window.PDEEP = {
  add(u, x) { if (!T[u]) ORDER.push(u); T[u] = x; },
  /* 既存の解説の最後に節を足す（別ファイルから） */
  more(u, html) { (MORE[u] = MORE[u] || []).push(html); },
  has: u => !!T[u], T,
  /* 答え合わせ画面のボタン。q・e を渡すと、開いた画面の頭にこの問題が出る */
  btn(u, q, e, small) { if (!T[u]) return ''; REG.push({ u, q, e }); if (REG.length > 400) REG.splice(0, 200, ...Array(200).fill(null)); return `<button class="pdbtn${small ? ' sm' : ''}" data-pdeep="${REG.length - 1}">${small ? 'なぜ？くわしい解説' : 'くわしい解説を見る（なぜそうなるか・動く図）'}</button>`; },
  fieldBtn: fid => (window.PHYS && PHYS.fields || []).some(f => f.id === fid && f.units.some(u => T[u.id])) ? `<button class="pdbtn" data-pdeepf="${fid}">この分野の「なぜ？」をくわしく見る</button>` : '',
  open, list, close, index
};
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('[data-pdeep],[data-pdeepf]'); if (!t) return;
  e.preventDefault(); e.stopPropagation();
  if (t.dataset.pdeepf) list(t.dataset.pdeepf); else { const r = REG[+t.dataset.pdeep]; if (r) open(r.u, { q: r.q, e: r.e }); }
}, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && box) close(); });
})();
