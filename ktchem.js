/* 化学ラボ：共テラン（大学入学共通テスト「化学」と同じ形の大問を、時間を計って解く）
   データ：KTCHEM.add([{ id, tag:'理論'|'無機'|'有機'|'総合', key:'riron-u12'(くわしい解説), title, time(秒), intro, fig(SVG文字列・任意), table:{cols,rows}(任意),
            qs:[{ q, c:[選択肢…], a:正解の番号(0始まり), pt:配点, e:解説 }] }])
   文字の書き方は理論ラボと同じ：Fe^3+、SO4^2-、10^{-3}、K_{a}。数字はラテン文字の直後で下付きになる。
   使い方：KTCHEM.open(app, { back, best(id), setBest(id,v), xp(p) }) */
(() => {
const SETS = [];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const F = s => esc(s).replace(/\^(\d*)([+-])/g, (m, n, q) => '<sup>' + n + (q == '-' ? '−' : '+') + '</sup>').replace(/([A-Za-z)\]])(\d+)/g, '$1<sub>$2</sub>')
  .replace(/\^\{([^{}]*)\}/g, (m, x) => '<sup>' + x.replace(/-/g, '−') + '</sup>').replace(/_\{([^{}]*)\}/g, '<sub>$1</sub>').replace(/\n/g, '<br>');
const MARU = '①②③④⑤⑥⑦⑧⑨';
const TAGS = ['すべて', '理論', '無機', '有機', '総合'];
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const css = `.ktc{color:var(--ink)}.ktc .top{color:var(--ink)}
.ktc .meta{font-size:14px;color:var(--mute);margin:4px 0 10px}
.ktc .chips{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px}.ktc .chips button{border:1px solid var(--line);background:none;color:inherit;border-radius:999px;padding:6px 12px;font:inherit;font-size:14px;min-height:36px}
.ktc .chips button[aria-pressed=true]{background:var(--mn);border-color:var(--mn);color:#fff}
.ktc .lst{display:grid;gap:8px}.ktc .lst button{text-align:left;border:1px solid var(--line);background:none;color:inherit;border-radius:14px;padding:12px;font:inherit}
.ktc .lst b{display:block;font-size:16px}.ktc .lst small{display:block;color:var(--mute);font-size:13px;margin-top:2px}
.ktc .top{position:sticky;top:0;z-index:3;background:var(--bg);display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line)}
.ktc .top button{border:1px solid var(--line);background:none;color:inherit;border-radius:10px;padding:6px 12px;font:inherit;min-height:38px}
.ktc .bar{flex:1;height:8px;border-radius:4px;background:var(--line);overflow:hidden}.ktc .bar i{display:block;height:100%;background:var(--mn)}
.ktc .tm{font-weight:800;font-variant-numeric:tabular-nums;min-width:3.2em;text-align:right}.ktc .tm.warn{color:#c0392b}
.ktc .card{border:1px solid var(--line);border-radius:16px;padding:12px;margin:12px 0;line-height:1.8}
.ktc .card h2{font-size:18px;margin:0 0 6px}
.ktc .fig{margin:10px 0;overflow-x:auto}.ktc .fig svg{max-width:100%;height:auto;display:block;margin:0 auto}
.ktc table{border-collapse:collapse;margin:8px 0;font-size:14px}.ktc td,.ktc th{border:1px solid var(--line);padding:4px 8px;text-align:center}.ktc .sc{overflow-x:auto}
.ktc .q{margin:18px 0}.ktc .qn{font-weight:800;margin:0 0 4px}.ktc .qn small{font-weight:400;color:var(--mute)}
.ktc .ch{display:grid;gap:6px;margin-top:8px}.ktc .ch button{display:flex;gap:8px;text-align:left;align-items:flex-start;border:1px solid var(--line);background:none;color:inherit;border-radius:12px;padding:10px;font:inherit;min-height:44px}
.ktc .ch button[aria-pressed=true]{border:2px solid var(--mn);background:color-mix(in srgb,var(--mn) 12%,transparent)}
.ktc .go{display:block;width:100%;min-height:50px;border:0;border-radius:14px;background:var(--mn);color:#fff;font:inherit;font-weight:800;font-size:17px;margin:10px 0 40px}
.ktc .big{font-size:40px;font-weight:800;text-align:center;margin:10px 0}
.ktc .rs{border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin:10px 0;line-height:1.75}
.ktc .ok{color:#12733b;font-weight:800}.ktc .ng{color:#b0123f;font-weight:800}.ktc .mu{color:var(--mute)}
.ktc .two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 40px}.ktc .two button{min-height:48px;border-radius:12px;border:1px solid var(--line);background:none;color:inherit;font:inherit;font-weight:700}
.ktc .two button.p{background:var(--mn);border-color:var(--mn);color:#fff}`;
const st = document.createElement('style'); st.textContent = css; document.head.append(st);

let app, o, tag = 'すべて', run = null;
const total = b => b.qs.reduce((a, q) => a + (q.pt || 3), 0);
function list() {
  stop();
  const sets = SETS.filter(b => tag == 'すべて' || b.tag == tag);
  const done = SETS.filter(b => o.best(b.id) >= 0).length;
  app.innerHTML = `<div class="w ktc"><div class="top"><button id="kb">← 戻る</button><b style="flex:1">共テラン（化学）</b></div>
  <p class="meta">大学入学共通テスト「化学」（2021〜2026年）の出題を分析し、同じ形でつくった大問です。設定文・図・表を読み、時間内に小問すべてに答えて「採点する」。挑戦済み ${done} / ${SETS.length}</p>
  <div class="chips" role="group" aria-label="分野">${TAGS.map(t => `<button data-t="${t}" aria-pressed="${t == tag}">${t}</button>`).join('')}</div>
  <div class="lst">${sets.map(b => { const v = o.best(b.id); return `<button data-id="${b.id}"><b>${F(b.title)}</b><small>${b.tag}・小問${b.qs.length}・${Math.round(b.time / 60)}分　${v >= 0 ? `最高 ${v} / ${total(b)}点` : '未挑戦'}</small></button>` }).join('') || '<p class="meta">この分野の大問は準備中です。</p>'}</div></div>`;
  app.querySelector('#kb').onclick = () => o.back();
  app.querySelectorAll('[data-t]').forEach(e => e.onclick = () => { tag = e.dataset.t; list(); });
  app.querySelectorAll('[data-id]').forEach(e => e.onclick = () => play(SETS.find(b => b.id == e.dataset.id)));
  scrollTo(0, 0);
}
function stop() { if (run && run.tm) clearInterval(run.tm); run = null; }
function play(b) {
  stop(); run = { b, ans: b.qs.map(() => -1), t0: Date.now(), end: Date.now() + b.time * 1000 };
  const tbl = b.table ? `<div class="sc"><table><thead><tr>${b.table.cols.map(c => `<th>${F(c)}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map(c => `<td>${F(String(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  app.innerHTML = `<div class="w ktc"><div class="top"><button id="kq">やめる</button><div class="bar"><i id="kbar" style="width:100%"></i></div><span class="tm" id="ktm">${mmss(b.time)}</span></div>
  <p class="meta">共テラン・${b.tag}（${total(b)}点・${Math.round(b.time / 60)}分）</p>
  <div class="card"><h2>${F(b.title)}</h2><div>${F(b.intro)}</div>${b.fig ? `<div class="fig">${b.fig}</div>` : ''}${tbl}</div>
  ${b.qs.map((q, j) => `<section class="q"><p class="qn">問${j + 1}<small>（${q.pt || 3}点）</small></p><div>${F(q.q)}</div>${q.fig ? `<div class="fig">${q.fig}</div>` : ''}
   <div class="ch">${q.c.map((x, k) => `<button data-q="${j}" data-k="${k}" aria-pressed="false"><span>${MARU[k]}</span><span>${F(x)}</span></button>`).join('')}</div></section>`).join('')}
  <p class="meta" id="kn" style="text-align:center">解答 0 / ${b.qs.length}</p><button class="go" id="kg">採点する</button></div>`;
  app.querySelector('#kq').onclick = () => { if (confirm('やめて一覧に戻りますか？（採点されません）')) list(); };
  app.querySelectorAll('[data-q]').forEach(e => e.onclick = () => { const j = +e.dataset.q, k = +e.dataset.k; run.ans[j] = k;
    app.querySelectorAll(`[data-q="${j}"]`).forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.k === k)));
    app.querySelector('#kn').textContent = `解答 ${run.ans.filter(a => a >= 0).length} / ${b.qs.length}`; });
  app.querySelector('#kg').onclick = () => { const n = run.ans.filter(a => a < 0).length; if (!n || confirm(`まだ${n}問答えていません。このまま採点しますか？`)) grade(false); };
  const tick = () => { if (!run) return; const left = Math.max(0, (run.end - Date.now()) / 1000), t = app.querySelector('#ktm'), bar = app.querySelector('#kbar');
    if (t) { t.textContent = mmss(Math.ceil(left)); t.classList.toggle('warn', left <= 60); } if (bar) bar.style.width = left / b.time * 100 + '%'; if (left <= 0) grade(true); };
  run.tm = setInterval(tick, 250); scrollTo(0, 0);
}
function grade(timeUp) {
  const { b, ans, t0 } = run; stop();
  let sc = 0; const res = b.qs.map((q, j) => { const ok = ans[j] === q.a; if (ok) sc += q.pt || 3; return ok; });
  const prev = o.best(b.id); if (sc > prev) { o.setBest(b.id, sc); if (o.xp) o.xp(Math.max(0, sc - Math.max(0, prev))); }
  const used = Math.min((Date.now() - t0) / 1000, b.time);
  const deep = (j, q) => window.CHEMDEEP && b.key ? CHEMDEEP(b.key.split('-')[0], { key: b.key, title: `${esc(b.title)}　問${j + 1}`, m: q.e }, F, 1) : '';
  app.innerHTML = `<div class="w ktc"><div class="top"><button id="kb">← 一覧</button><b style="flex:1">${F(b.title)}</b></div>
  <div class="big">${sc} / ${total(b)}点</div><p class="meta" style="text-align:center">${timeUp ? '時間切れです。' : ''}かかった時間 ${mmss(used)}　${prev >= 0 ? (sc > prev ? '自己ベスト更新' : `自己ベスト ${prev}点`) : ''}</p>
  ${b.qs.map((q, j) => `<div class="rs"><b>問${j + 1}</b>　<span class="${res[j] ? 'ok' : 'ng'}">${res[j] ? '○' : '×'}</span> <span class="mu">（${q.pt || 3}点）</span><br>
   あなた：${ans[j] >= 0 ? MARU[ans[j]] + ' ' + F(q.c[ans[j]]) : '未解答'}<br>正解：${MARU[q.a]} ${F(q.c[q.a])}<p class="mu">${F(q.e)}</p>${deep(j, q)}</div>`).join('')}
  <div class="two"><button id="kl">ほかの大問</button><button class="p" id="kr">もう一度</button></div></div>`;
  app.querySelector('#kb').onclick = list; app.querySelector('#kl').onclick = list; app.querySelector('#kr').onclick = () => play(b);
  scrollTo(0, 0);
}
window.KTCHEM = {
  add: l => l.forEach(b => { if (!SETS.some(x => x.id == b.id)) SETS.push(b); }),
  sets: SETS, F,
  open(a, opt) { app = a; o = opt; list(); },
  icon: '<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><rect x="7" y="4" width="26" height="32" rx="4" fill="#fff" stroke="#2b3a42" stroke-width="2"/><path d="M12 13h16M12 19h16M12 25h10" stroke="#2b3a42" stroke-width="2"/><circle cx="29" cy="29" r="8" fill="#e8662a"/><path d="M29 24v5l3 2" stroke="#fff" stroke-width="2" fill="none"/></svg>'
};
})();
