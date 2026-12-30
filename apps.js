/* アプリ切り替え：右端のつまみから、ほかのアプリへ移動する
   各アプリの index.html に <script defer src="../apps.js?v=2"></script>（ルートは apps.js）を入れるだけで動く */
(() => {
  if (window.__appsNav) return; window.__appsNav = 1;
  const me = document.currentScript && document.currentScript.src;
  const ROOT = me ? me.replace(/apps\.js(\?.*)?$/, '') : '/kagaku-lab/';
  const APPS = [
    ['', '化学ラボ', '理論・無機・有機', '#0f6b6b'],
    ['butsuri/', '物理ラボ', '力学〜原子・微積', '#1d5296'],
    ['suugaku/', '数の山', '数学の峰を登る', '#e0a000'],
    ['toukei/', '標本の海', '統計の基礎から推測まで', '#16b3ac'],
    ['joho/', '情報への道標', '情報Ⅰ', '#b0305c'],
    ['seikei/', '100点への道', '公共・政経', '#2f55a8'],
    ['kanbun/', '漢文道場', '句形・重要語・長文', '#3a2e1f'],
    ['eitango/', '英単語パーティー', 'みんなで英単語', '#0c1631'],
    ['kyodai/', '奈良学園京大クラブ', '志望校と順位', '#15357e']
  ];
  const here = location.pathname.replace(/index\.html$/, '');
  const rootPath = new URL(ROOT).pathname;
  const cur = APPS.findIndex(a => a[0] && here.startsWith(rootPath + a[0]));
  const curI = cur >= 0 ? cur : (here === rootPath ? 0 : -1);
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  const css = `
#apx-tab{position:fixed;right:0;z-index:85;width:30px;height:58px;border:0;border-radius:14px 0 0 14px;background:#22313a;color:#fff;
 box-shadow:0 2px 10px #0004;display:flex;align-items:center;justify-content:center;padding:0 0 0 2px;opacity:.88;touch-action:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
#apx-tab svg{width:18px;height:18px}
#apx-tab:focus-visible{outline:3px solid #ffd23f}
#apx-bg{position:fixed;inset:0;z-index:95;background:#0007;display:flex;align-items:flex-end;justify-content:center}
#apx{width:100%;max-width:560px;max-height:86vh;overflow:auto;background:#fff;color:#14232b;border-radius:22px 22px 0 0;padding:14px 14px calc(18px + env(safe-area-inset-bottom,0px));
 font-family:"M PLUS Rounded 1c","Hiragino Sans","Yu Gothic",sans-serif;box-shadow:0 -6px 30px #0005;animation:apxup .22s ease-out}
@keyframes apxup{from{transform:translateY(40px);opacity:.4}to{transform:none;opacity:1}}
#apx .hd{display:flex;align-items:center;gap:10px;margin:0 2px 12px}
#apx .hd b{flex:1;font-size:18px;font-weight:800;line-height:1.4;font-family:inherit;color:inherit;text-align:left}
#apx .hd button{width:auto;box-shadow:none;border:1px solid #c8d3d8;background:none;color:inherit;border-radius:10px;min-height:40px;padding:0 14px;font:inherit;font-size:15px}
#apx .gr{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#apx a{display:flex;gap:10px;align-items:center;text-decoration:none;color:inherit;border:1px solid #d9e2e6;border-radius:16px;padding:10px;min-height:64px;background:#fff}
#apx a img{width:42px;height:42px;border-radius:11px;flex:none;background:var(--c)}
#apx a span{display:flex;flex-direction:column;min-width:0}
#apx a b{font-size:15px;font-weight:800;line-height:1.3}
#apx a small{font-size:12px;color:#5c6d75;line-height:1.35}
#apx a.on{border:2px solid var(--c);background:color-mix(in srgb,var(--c) 9%,#fff)}
#apx a.on small::after{content:"・いまここ";font-weight:800;color:var(--c)}
#apx .tip{font-size:12px;color:#6b7c84;margin:12px 4px 0}
@media (prefers-color-scheme:dark){#apx{background:#162027;color:#e9f1f4}#apx a{background:#1c2a31;border-color:#2e3f47}#apx a small,#apx .tip{color:#9fb1b9}
 #apx a.on{background:color-mix(in srgb,var(--c) 22%,#1c2a31)}#apx a.on small::after{color:#fff}#apx .hd button{border-color:#3a4c55}}
@media (max-width:340px){#apx .gr{grid-template-columns:1fr}}
@media print{#apx-tab{display:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);

  const tab = document.createElement('button');
  tab.id = 'apx-tab'; tab.type = 'button'; tab.setAttribute('aria-label', 'ほかのアプリへ移動');
  tab.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>';
  const H = () => window.innerHeight;
  let top = parseFloat(ls.get('apx-top')); if (!(top > 0 && top < 1)) top = .58;
  /* 画面下に固定のバー（タブなど）があれば、その上に置く */
  const place = () => {
    let y = top * H(), lim = H() - 70;
    document.querySelectorAll('nav,footer,header,.tabbar,[class*=tab]').forEach(e => {
      if (e === tab) return; const s = getComputedStyle(e); if (s.position !== 'fixed' && s.position !== 'sticky') return;
      const r = e.getBoundingClientRect(); if (r.height && r.top > H() * .6) lim = Math.min(lim, r.top - 66);
    });
    tab.style.top = Math.max(60, Math.min(lim, y - 29)) + 'px';
  };

  let sheet = null;
  const close = () => { if (sheet) { sheet.remove(); sheet = null; tab.focus(); } };
  const open = () => {
    if (sheet) return close();
    sheet = document.createElement('div'); sheet.id = 'apx-bg';
    sheet.innerHTML = `<div id="apx" role="dialog" aria-modal="true" aria-label="アプリを切り替える"><div class="hd"><b>アプリを切り替える</b><button type="button" id="apx-x">閉じる</button></div>
<div class="gr">${APPS.map((a, i) => `<a href="${ROOT}${a[0]}" style="--c:${a[3]}" class="${i === curI ? 'on' : ''}"${i === curI ? ' aria-current="page"' : ''}><img src="${ROOT}${a[0]}icon-192.png" alt="" loading="lazy"><span><b>${a[1]}</b><small>${a[2]}</small></span></a>`).join('')}</div>
<p class="tip">右端のつまみは、上下にドラッグして置き場所を変えられます。</p></div>`;
    document.body.append(sheet);
    sheet.addEventListener('click', e => { if (e.target === sheet || e.target.id === 'apx-x') close(); });
    const cur = sheet.querySelector('a.on'); if (cur) cur.addEventListener('click', e => { e.preventDefault(); close(); });
    sheet.querySelector('#apx-x').focus();
  };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet) close(); });

  /* ドラッグで上下に動かす。少ししか動かなければタップとして開く */
  let drag = null;
  tab.addEventListener('pointerdown', e => { drag = { y: e.clientY, t0: tab.offsetTop, moved: false }; tab.setPointerCapture(e.pointerId); });
  tab.addEventListener('pointermove', e => {
    if (!drag) return; const d = e.clientY - drag.y; if (Math.abs(d) > 6) drag.moved = true;
    if (drag.moved) tab.style.top = Math.max(50, Math.min(H() - 70, drag.t0 + d)) + 'px';
  });
  tab.addEventListener('pointerup', () => {
    if (!drag) return; const m = drag.moved; drag = null;
    if (m) { top = (tab.offsetTop + 29) / H(); ls.set('apx-top', top.toFixed(3)); } else open();
  });
  tab.addEventListener('pointercancel', () => { drag = null; });
  tab.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });

  const add = () => { document.body.append(tab); place(); setTimeout(place, 800); };
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
  addEventListener('resize', place);
})();
