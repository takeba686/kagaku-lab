/* 出題数の設定（化学ラボ・物理ラボ共通）。QN() が今の出題数を返す（「全部」は Infinity）。
   問題の数より多く選んだときは、各問題を1回ずつだけ出す（呼び出し側は slice(0, QN()) するだけでよい） */
(() => {
  const KEY = 'lab-qcount', OPTS = [5, 10, 20, 30, 0]; // 0 = 全部
  const get = () => { try { const v = localStorage.getItem(KEY); if (v != null && OPTS.includes(+v)) return +v; } catch (e) {} return 10; };
  const set = v => { try { localStorage.setItem(KEY, String(v)); } catch (e) {} };
  const QN = () => get() || Infinity;
  QN.label = () => get() ? `${get()}問` : '全部';
  QN.ui = () => `<div class="qn" role="group" aria-label="出題数"><span>出題数</span>${OPTS.map(v => `<button type="button" data-qn="${v}" aria-pressed="${v === get()}">${v || '全部'}</button>`).join('')}</div>`;
  const st = document.createElement('style');
  st.textContent = `.qn{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:10px 0}.qn span{font-size:14px;font-weight:700;margin-right:2px}
.qn button{min-width:44px;min-height:36px;padding:0 10px;border-radius:999px;border:1px solid currentColor;background:none;color:inherit;font:inherit;font-size:14px;opacity:.75}
.qn button[aria-pressed=true]{opacity:1;font-weight:800;background:color-mix(in srgb,currentColor 16%,transparent);border-width:2px}`;
  document.head.append(st);
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-qn]'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); set(+b.dataset.qn);
    document.querySelectorAll('[data-qn]').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.qn === get())));
    document.querySelectorAll('.qnl').forEach(x => x.textContent = QN.label());
  }, true);
  window.QN = QN;
})();
