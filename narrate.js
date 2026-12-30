/* 解説の「動画で見る」：端末の音声合成（日本語）で解説を段落ごとに読み上げ、読んでいる所を光らせて自動でスクロールする。
   NARRATE.attach(本文の要素, ヘッダーの要素) で再生バーを付け、NARRATE.stop() で止める。化学ラボ・物理ラボ共通。 */
(() => {
const syn = window.speechSynthesis;
const GREEK = { alpha: 'アルファ', beta: 'ベータ', gamma: 'ガンマ', Gamma: 'ガンマ', delta: 'デルタ', Delta: 'デルタ', epsilon: 'イプシロン', varepsilon: 'イプシロン', theta: 'シータ', lambda: 'ラムダ', mu: 'ミュー', nu: 'ニュー', pi: 'パイ', rho: 'ロー', sigma: 'シグマ', tau: 'タウ', phi: 'ファイ', varphi: 'ファイ', omega: 'オメガ', Omega: 'オーム', eta: 'イータ', kappa: 'カッパ', chi: 'カイ', psi: 'プサイ', xi: 'グザイ', zeta: 'ゼータ', Phi: 'ファイ', Sigma: 'シグマ', Pi: 'パイ', Lambda: 'ラムダ', Theta: 'シータ' };
const WORD = { times: ' かける ', cdot: ' かける ', div: ' わる ', approx: ' ほぼ ', simeq: ' ほぼ ', fallingdotseq: ' ほぼ ', sim: ' 程度 ', le: ' 以下 ', leq: ' 以下 ', ge: ' 以上 ', geq: ' 以上 ', ll: ' よりずっと小さい ', gg: ' よりずっと大きい ', neq: ' 等しくない ', propto: ' に比例 ', to: ' から ', rightarrow: ' から ', Rightarrow: ' よって ', leftrightarrow: ' と ', rightleftharpoons: ' 平衡 ', infty: ' 無限大 ', int: ' 積分 ', oint: ' 周回積分 ', sum: ' 総和 ', partial: ' デル ', nabla: ' ナブラ ', pm: ' プラスマイナス ', circ: ' 度 ', degree: ' 度 ', log: ' ログ ', ln: ' エルエヌ ', sin: ' サイン ', cos: ' コサイン ', tan: ' タンジェント ', exp: ' イーの ', lim: ' 極限 ', max: ' 最大 ', min: ' 最小 ', quad: ' ', qquad: ' ', dots: ' ', cdots: ' ', ldots: ' ', therefore: ' よって ', because: ' なぜなら ' };
/* TeX を読み上げ用の日本語にする（完全ではないが、式の構造が分かる程度に） */
function tex(s) {
  let t = s;
  t = t.replace(/\\[dt]?frac\s*(\d)\s*(\d)/g, ' $2分の$1 ').replace(/\\[dt]?frac\s*(\d)\s*\{([^{}]*)\}/g, ' $2 分の $1 ')
    .replace(/\\(o?int)\s*_\s*\{([^{}]*)\}\s*\^\s*\{([^{}]*)\}/g, ' $2 から $3 まで積分 ').replace(/\\(o?int)\s*_\s*([A-Za-z0-9])\s*\^\s*([A-Za-z0-9])/g, ' $2 から $3 まで積分 ')
    .replace(/\\sum\s*_\s*\{([^{}]*)\}\s*\^\s*\{?([^{}\s]*)\}?/g, ' $1 から $2 までの和 ');
  for (let k = 0; k < 6; k++) {
    t = t.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, ' $2 分の $1 ')
      .replace(/\\sqrt\s*\{([^{}]*)\}/g, ' ルート $1 ')
      .replace(/\\(?:mathrm|text|textrm|mathbf|mathit|operatorname|boldsymbol|vec|bar|hat|overline|underline|left|right|big|Big|bigg|Bigg)\s*\{([^{}]*)\}/g, ' $1 ')
      .replace(/\^\s*\{\s*2\s*\}|\^2(?![0-9])/g, ' の2乗 ').replace(/\^\s*\{\s*3\s*\}|\^3(?![0-9])/g, ' の3乗 ')
      .replace(/\^\s*\{\s*-\s*1\s*\}/g, ' 分の1 ').replace(/10\s*\^\s*\{\s*-\s*(\d+)\s*\}/g, ' 10のマイナス$1乗 ').replace(/10\s*\^\s*\{\s*(\d+)\s*\}/g, ' 10の$1乗 ')
      .replace(/\^\s*\{\s*(\d*)\s*\+\s*\}|\^\s*(\d*)\+/g, (m, a, b) => ' ' + (a || b || '') + 'プラス ').replace(/\^\s*\{\s*(\d*)\s*-\s*\}|\^\s*(\d*)-(?![0-9])/g, (m, a, b) => ' ' + (a || b || '') + 'マイナス ').replace(/\^\s*\{([^{}]*)\}/g, ' の $1 乗 ').replace(/\^\s*([A-Za-z0-9])/g, ' の $1 乗 ')
      .replace(/_\s*\{([^{}]*)\}/g, ' $1 ').replace(/_\s*([A-Za-z0-9])/g, ' $1 ');
  }
  t = t.replace(/\\([A-Za-z]+)/g, (m, w) => GREEK[w] ? ' ' + GREEK[w] + ' ' : WORD[w] !== undefined ? WORD[w] : ' ')
    .replace(/\\[,;:! ]/g, ' ').replace(/[{}]/g, ' ').replace(/\\/g, ' ');
  return sym(t);
}
function sym(t) {
  return t.replace(/([A-Za-zΩμ]{1,3})\s*\/\s*\(([^()]{1,12})\)/g, '$1 毎 $2 ').replace(/(\d\s*(?:k|m|c|μ|n)?(?:m|g|s|J|L|mol|Pa|W|V|A|C|N|K|Hz|eV))\s*\/\s*([A-Za-z]{1,3})/g, '$1 毎 $2 ').replace(/=/g, ' イコール ').replace(/≒|≈/g, ' ほぼ ').replace(/\+/g, ' プラス ').replace(/[−-](?=\s*[0-9A-Za-zα-ωΑ-Ω(（])/g, ' マイナス ')
    .replace(/×/g, ' かける ').replace(/÷/g, ' わる ').replace(/→/g, ' から ').replace(/⇄|⇌/g, ' 平衡 ').replace(/≦|≤/g, ' 以下 ').replace(/≧|≥/g, ' 以上 ')
    .replace(/Δ/g, ' デルタ ').replace(/°C|℃/g, ' 度 ').replace(/°/g, ' 度 ').replace(/\//g, ' わる ').replace(/·|・(?=[A-Za-z])/g, ' ')
    .replace(/〔|〕|［|］|\[|\]/g, ' ').replace(/\s+/g, ' ').trim();
}
/* 要素から読み上げ用の文を作る：KaTeX は元の TeX から、図（canvas・svg）は説明だけ */
function speakText(el) {
  const c = el.cloneNode(true);
  c.querySelectorAll('.katex').forEach(k => { const a = k.querySelector('annotation'); k.replaceWith(document.createTextNode(a ? ' ' + tex(a.textContent) + ' ' : k.textContent)); });
  c.querySelectorAll('canvas,svg,button,input,output,.ctl label,style,script').forEach(x => x.remove());
  c.querySelectorAll('sub').forEach(s => s.replaceWith(document.createTextNode(s.textContent)));
  c.querySelectorAll('sup').forEach(s => s.replaceWith(document.createTextNode(/^[0-9]*[+−-]$/.test(s.textContent) ? ' ' + s.textContent.replace(/[−-]/, 'マイナス').replace('+', 'プラス') + ' ' : ' の' + s.textContent + '乗 ')));
  return sym(c.textContent.replace(/\s+/g, ' '));
}
/* 読む単位：見出し・段落・枠・式・図の説明。長い段落は「。」で分ける */
function segments(root) {
  const out = [], SEL = 'h4,p,li,.eq,.key,.uni,.mine,.cap,.sim,.fig,.eqn,table,.tl';
  const walk = el => {
    for (const ch of el.children) {
      if (ch.matches('.narr')) continue;
      if (ch.matches('.key,.uni,.mine') || ch.matches('h4,p,li,.eq,.eqn,table')) { push(ch); continue; }
      if (ch.matches('.sim')) { const cap = ch.querySelector('.cap'); out.push({ el: ch, text: cap ? '図を見てください。' + speakText(cap) : '図を見てください。', sim: true }); continue; }
      if (ch.matches('.fig')) { out.push({ el: ch, text: '図を見てください。', wait: 2500 }); continue; }
      if (ch.children.length && !ch.matches(SEL)) walk(ch); else if (ch.textContent.trim()) push(ch);
    }
  };
  const push = el => {
    const t = speakText(el); if (!t) return;
    if (t.length <= 120) { out.push({ el, text: t }); return; }
    let buf = ''; for (const s of t.split(/(?<=[。．！？])/)) { if ((buf + s).length > 120 && buf) { out.push({ el, text: buf }); buf = ''; } buf += s; } if (buf) out.push({ el, text: buf });
  };
  walk(root); return out;
}
let cur = null;
function voice() { const v = syn.getVoices().filter(v => /^ja/i.test(v.lang)); return v.find(x => /Kyoko|O-ren|Otoya|Google|Siri|Nanami|Haruka/.test(x.name)) || v[0] || null; }
function stop() { if (cur) { cur.stopped = true; cur.root.querySelectorAll('.narr-on').forEach(e => e.classList.remove('narr-on')); if (cur.capEl) cur.capEl.hidden = true; } try { syn && syn.cancel(); } catch (e) {} cur = null; }
const css = `.narr{position:sticky;top:52px;z-index:3;display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:10px 0;padding:8px;border-radius:14px;background:color-mix(in srgb,#6a4cc2 12%,var(--bg,#fff));border:1px solid color-mix(in srgb,#6a4cc2 40%,transparent)}
.narr button{min-height:40px;min-width:44px;padding:0 12px;border-radius:10px;border:1px solid color-mix(in srgb,#6a4cc2 50%,transparent);background:none;color:inherit;font:inherit;font-weight:700}
.narr button.pl{background:#6a4cc2;color:#fff;border-color:#6a4cc2;flex:1;min-width:120px}
.narr select{min-height:40px;border-radius:10px;border:1px solid color-mix(in srgb,#6a4cc2 50%,transparent);background:none;color:inherit;font:inherit;padding:0 4px}
.narr .pg{font-size:12px;opacity:.75;width:100%;text-align:right}
.narr-on{outline:3px solid #6a4cc2;outline-offset:4px;border-radius:6px;background:color-mix(in srgb,#6a4cc2 9%,transparent)}
.narr-cap{position:fixed;left:8px;right:8px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:120;background:#000c;color:#fff;border-radius:12px;padding:8px 12px;font-size:15px;line-height:1.6;max-height:30vh;overflow:auto;pointer-events:none}`;
const st = document.createElement('style'); st.textContent = css; document.head.append(st);
function attach(root, scroller) {
  stop();
  const bar = document.createElement('div'); bar.className = 'narr'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', '読み上げ');
  if (!syn || typeof SpeechSynthesisUtterance == 'undefined') { bar.innerHTML = '<span>この端末・ブラウザは読み上げに対応していません。</span>'; root.prepend(bar); return; }
  let rate = 1; try { rate = +localStorage.getItem('narr-rate') || 1; } catch (e) {}
  bar.innerHTML = `<button class="pl" type="button">▶ 動画で見る（読み上げ）</button><button type="button" data-a="pv" aria-label="前へ">⏮</button><button type="button" data-a="nx" aria-label="次へ">⏭</button>
  <select aria-label="速さ">${[0.8, 1, 1.2, 1.4, 1.6].map(r => `<option value="${r}"${r == rate ? ' selected' : ''}>×${r}</option>`).join('')}</select><span class="pg"></span>`;
  root.prepend(bar);
  const hd = scroller && scroller.querySelector && scroller.querySelector('header'); if (hd) bar.style.top = (hd.offsetHeight + 6) + 'px';
  const capEl = document.createElement('div'); capEl.className = 'narr-cap'; capEl.hidden = true; document.body.append(capEl);
  const pl = bar.querySelector('.pl'), pg = bar.querySelector('.pg');
  let segs = null, i = 0, playing = false, token = 0;
  const show = () => { pg.textContent = segs ? `${Math.min(i + 1, segs.length)} / ${segs.length}` : ''; pl.textContent = playing ? '⏸ 一時停止' : (segs && i > 0 ? '▶ 続きから' : '▶ 動画で見る（読み上げ）'); };
  const scrollTo = el => { const sc = scroller || root; const r = el.getBoundingClientRect(), base = sc.getBoundingClientRect ? sc.getBoundingClientRect().top : 0; const y = sc.scrollTop + r.top - base - 120; sc.scrollTo ? sc.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }) : (sc.scrollTop = y); };
  function play() {
    if (!segs) segs = segments(root);
    if (i >= segs.length) i = 0;
    playing = true; cur = { root, capEl, stopped: false, ctl: { pause } }; show(); next(++token);
  }
  function pause() { playing = false; token++; try { syn.cancel(); } catch (e) {} capEl.hidden = true; show(); }
  function next(tk) {
    if (!playing || tk !== token) return;
    if (i >= segs.length) { playing = false; i = 0; root.querySelectorAll('.narr-on').forEach(e => e.classList.remove('narr-on')); capEl.hidden = true; show(); pl.textContent = '▶ もう一度'; return; }
    const s = segs[i]; root.querySelectorAll('.narr-on').forEach(e => e.classList.remove('narr-on')); s.el.classList.add('narr-on'); scrollTo(s.el); show();
    capEl.textContent = s.text; capEl.hidden = false;
    const u = new SpeechSynthesisUtterance(s.text); u.lang = 'ja-JP'; const v = voice(); if (v) u.voice = v; u.rate = rate;
    let done = false; const go = () => { if (done) return; done = true; if (tk !== token) return; i++; setTimeout(() => next(tk), s.sim ? 2500 : s.wait || 250); };
    u.onend = go; u.onerror = go;
    /* 一部の端末で onend が来ないことがあるので、文字数から時間を見積もって先へ進む */
    setTimeout(go, 1500 + s.text.length * 260 / rate);
    try { syn.cancel(); syn.speak(u); } catch (e) { go(); }
  }
  pl.onclick = () => { if (playing) pause(); else play(); };
  bar.querySelector('[data-a=nx]').onclick = () => { if (!segs) segs = segments(root); i = Math.min(segs.length - 1, i + 1); if (playing) { try { syn.cancel(); } catch (e) {} next(++token); } else show(); };
  bar.querySelector('[data-a=pv]').onclick = () => { if (!segs) segs = segments(root); i = Math.max(0, i - 1); if (playing) { try { syn.cancel(); } catch (e) {} next(++token); } else show(); };
  bar.querySelector('select').onchange = e => { rate = +e.target.value; try { localStorage.setItem('narr-rate', rate); } catch (x) {} if (playing) { try { syn.cancel(); } catch (x) {} next(++token); } };
  if (syn.getVoices().length === 0 && syn.addEventListener) syn.addEventListener('voiceschanged', () => {}, { once: true });
  const obs = new MutationObserver(() => { if (!document.body.contains(root)) { pause(); capEl.remove(); obs.disconnect(); } });
  obs.observe(document.body, { childList: true });
}
window.NARRATE = { attach, stop, tex, speakText, segments };
document.addEventListener('visibilitychange', () => { if (document.hidden && cur && cur.ctl) cur.ctl.pause(); });
})();
