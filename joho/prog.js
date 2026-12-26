/* 共通テスト用プログラム表記（を参考にした書き方）を動かす小さな処理系。
   PROG.html(コード) … 行番号と縦線つきの表示 / PROG.run(コード) … 最後まで実行 / PROG.start(コード) … 1行ずつ実行 */
(function (g) {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const half = s => s.replace(/[！-～]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/　/g, '  ').replace(/≧/g, '>=').replace(/≦/g, '<=').replace(/≠/g, '!=').replace(/×/g, '*').replace(/、/g, ',').replace(/[“”]/g, '"');
  // 文字列リテラルの中はそのまま残す
  const norm = s => s.split(/("[^"]*"|「[^」]*」|“[^”]*”)/).map((p, i) => i % 2 ? '"' + p.slice(1, -1) + '"' : half(p)).join('');
  function lines(src) {
    return src.replace(/\r/g, '').split('\n').map((raw, i) => {
      let s = raw.replace(/^[\s　|｜│⎿└]+/, m => m.replace(/　|\t/g, '  ').replace(/[|｜│⎿└]/g, '|'));
      let ind = 0, k = 0;
      while (k < s.length && (s[k] === ' ' || s[k] === '|')) { ind += s[k] === '|' ? 2 : 1; k++; if (s[k - 1] === '|' && s[k] === ' ') k++; }
      return { n: i + 1, ind, s: s.slice(k) };
    });
  }
  function html(src) {
    const L = src.split('\n').map(r => ({ d: Math.floor(r.match(/^ */)[0].length / 2), s: r.trim() }));
    return '<div class="code"><ol>' + L.map((l, i) => {
      let b = '';
      for (let k = 1; k <= l.d; k++) {
        let end = true;
        for (let j = i + 1; j < L.length; j++) { if (L[j].d >= k) { end = false; break; } if (L[j].d < k) break; }
        b += '<i>' + (end ? '⎿' : '│') + '</i>';
      }
      return `<li>${b}<span>${esc(l.s).replace(/【(.)】/g, '<mark>$1</mark>')}</span></li>`;
    }).join('') + '</ol></div>';
  }
  const err = (n, m) => { const e = Error(`${n}行目：${m}`); e.prog = 1; throw e; };
  function lex(s, n) {
    const t = [], re = /\s*(?:("[^"]*")|(\d+(?:\.\d+)?)|(\*\*|==|!=|>=|<=|[-+*\/÷%()\[\],=<>])|([A-Za-z_\u3040-\u30ff\u4e00-\u9fff々][\w\u3040-\u30ff\u4e00-\u9fff々]*))/y;
    re.lastIndex = 0; s = s.trim(); let p = 0;
    while (p < s.length) {
      re.lastIndex = p; const m = re.exec(s); if (!m) err(n, `「${s.slice(p, p + 6)}」が読み取れません`);
      p = re.lastIndex; if (m[1]) t.push(['s', m[1].slice(1, -1)]); else if (m[2]) t.push(['n', +m[2]]); else if (m[3]) t.push(['o', m[3]]); else t.push(['i', m[4]]);
    }
    return t;
  }
  function parser(s, n) {
    const t = lex(s, n); let p = 0;
    const is = v => t[p] && t[p][0] !== 's' && t[p][1] === v, eat = v => is(v) ? (p++, true) : false, need = v => eat(v) || err(n, `「${v}」が足りません`);
    const bin = (next, ops) => () => { let a = next(); while (t[p] && t[p][0] !== 's' && ops.includes(t[p][1])) { const o = t[p++][1]; a = ['b', o, a, next()]; } return a; };
    const args = end => { const r = []; if (eat(end)) return r; do r.push(E()); while (eat(',')); need(end); return r; };
    const prim = () => {
      const k = t[p++]; if (!k) err(n, '式が途中で終わっています');
      if (k[0] === 's' || k[0] === 'n') return ['v', k[1]];
      if (k[1] === '(') { const e = E(); need(')'); return e; }
      if (k[1] === '[') return ['a', args(']')];
      if (k[0] !== 'i') err(n, `「${k[1]}」の位置がおかしいです`);
      if (eat('(')) return ['c', k[1], args(')')];
      if (is('[')) { const ix = []; while (eat('[')) { do ix.push(E()); while (eat(',')); need(']'); } return ['x', k[1], ix]; }
      return ['i', k[1]];
    };
    const pow = () => { const a = prim(); return eat('**') ? ['b', '**', a, un()] : a; };
    const un = () => eat('-') ? ['u', '-', un()] : pow();
    const mul = bin(un, ['*', '/', '÷', '%']), add = bin(mul, ['+', '-']), cmp = bin(add, ['==', '!=', '>', '<', '>=', '<=']);
    const not = () => eat('not') ? ['u', 'not', not()] : cmp();
    const and = bin(not, ['and']), E = bin(and, ['or']);
    return { E, eat, end: () => p >= t.length || err(n, `「${t[p][1]}」が余っています`), is };
  }
  const expr = (s, n) => { const q = parser(s, n), e = q.E(); q.end(); return e; };
  function simple(s, n) {
    let m = s.match(/^(.+?)\s*のすべての(?:要素|値)を\s*(.+?)\s*にする$/); if (m) return { n, k: 'fill', a: m[1].trim(), e: expr(m[2], n) };
    m = s.match(/^(.+?)\s*を\s*(.+?)\s*増やす$/); if (m) { const l = expr(m[1], n); return { n, k: 'set', as: [[l, ['b', '+', l, expr(m[2], n)]]] }; }
    m = s.match(/^(.+?)\s*を\s*(.+?)\s*減らす$/); if (m) { const l = expr(m[1], n); return { n, k: 'set', as: [[l, ['b', '-', l, expr(m[2], n)]]] }; }
    const q = parser(s, n), as = [];
    do {
      const l = q.E();
      if (l[0] === 'c' && !as.length && !q.is('=')) { q.end(); return { n, k: 'call', e: l }; }
      if (!q.eat('=')) err(n, '「=」がありません。代入は「変数 = 式」と書きます');
      if (l[0] !== 'i' && l[0] !== 'x') err(n, '「=」の左は変数か配列の要素にします');
      as.push([l, q.E()]);
    } while (q.eat(','));
    q.end(); return { n, k: 'set', as };
  }
  function parse(src) {
    const L = lines(src).map(l => { let q = false, c = l.s.length; for (let i = 0; i < l.s.length; i++) { if ('"“”'.includes(l.s[i])) q = !q; if (!q && (l.s[i] === '#' || l.s[i] === '＃')) { c = i; break; } } return { ...l, s: norm(l.s.slice(0, c)).trim() }; }).filter(l => l.s);
    let p = 0;
    const block = par => { const l = L[p]; if (!l || l.ind <= par) err(L[p - 1].n, '次の行を字下げして、中身を書いてください'); return body(l.ind); };
    function body(ind) {
      const r = [];
      while (p < L.length && L[p].ind >= ind) {
        const { s, n, ind: d } = L[p]; if (d > ind) err(n, '字下げがそろっていません');
        let m; p++;
        if (/^(break|繰り返しを抜ける)$/.test(s)) { r.push({ n, k: 'brk' }); continue; }
        if (s === '何もしない') { r.push({ n, k: 'nop' }); continue; }
        if (m = s.match(/^関数\s*([^\s(]+)\s*\(([^)]*)\)\s*の定義\s*:?$/)) { r.push({ n, k: 'def', name: m[1], ps: m[2].split(',').map(x => x.trim()).filter(Boolean), body: block(d) }); continue; }
        if (/^そうでな/.test(s)) err(n, '対応する「もし」がありません');
        if (m = s.match(/^もし\s*(.+?)\s*ならば\s*:?$/)) {
          const br = [[expr(m[1], n), block(d), n]]; let el = null;
          while (p < L.length && L[p].ind === d && /^そうでな/.test(L[p].s)) {
            const x = L[p++], y = x.s.match(/^そうでなく(?:,)?\s*もし\s*(.+?)\s*ならば\s*:?$/);
            if (y) br.push([expr(y[1], x.n), block(d), x.n]); else if (/^そうでなければ\s*:?$/.test(x.s)) { el = block(d); break; } else err(x.n, '「そうでなければ:」の形で書いてください');
          }
          r.push({ n, k: 'if', br, el });
        } else if (m = s.match(/^(.+?)\s*を\s*(.+?)\s*から\s*(.+?)\s*まで\s*(.+?)\s*ずつ\s*(増やし|減らし)ながら\s*(?:,)?\s*繰り返す\s*:?$/)) r.push({ n, k: 'for', v: m[1].trim(), a: expr(m[2], n), b: expr(m[3], n), c: expr(m[4], n), sg: m[5] === '増やし' ? 1 : -1, body: block(d) });
        else if (m = s.match(/^(.+?)\s*の間\s*(?:,)?\s*繰り返す\s*:?$/)) r.push({ n, k: 'while', e: expr(m[1], n), body: block(d) });
        else if (/:$/.test(s)) err(n, 'この文の形は読み取れません');
        else r.push(simple(s, n));
      }
      return r;
    }
    if (!L.length) return []; return body(L[0].ind);
  }
  const show = v => Array.isArray(v) ? '[' + v.map(x => Array.isArray(x) ? show(x) : typeof x === 'string' ? `"${x}"` : show(x)).join(', ') + ']' : v === true ? '真' : v === false ? '偽' : typeof v === 'number' ? String(+v.toFixed(10)) : String(v);
  function start(src, base) {
    // 添字の始まり：2つ目の引数か、プログラム中の「# 添字は1から」で決める
    const B = base === undefined ? (/[#＃]\s*添字は\s*[1１]\s*から/.test(src) ? 1 : 0) : base;
    const ast = parse(src), V = Object.create(null), F = {}, out = []; let cur = 0, S = V, n = 0;
    const has = k => k in S ? S : V, tick = () => { if (++n > 30000) err(cur, '3万回動いても終わりません。無限ループになっていませんか'); };
    function call(f, a, n) {
      if (a.length !== f.ps.length) err(n, `関数「${f.name}」に渡す値は${f.ps.length}個です`);
      const keep = S, at = cur; S = Object.create(null); f.ps.forEach((p, i) => { S[p] = a[i]; });
      const g = ex(f.body); let x; while (!(x = g.next()).done) tick();
      S = keep; cur = at; return x.value && 'ret' in x.value ? x.value.ret : 0;
    }
    const num = (v, n) => typeof v === 'number' ? v : err(n, `数値が必要なところに「${show(v)}」があります`);
    function ev(e, n) {
      switch (e[0]) {
        case 'v': return e[1];
        case 'a': return e[1].map(x => ev(x, n));
        case 'i': if (e[1] === '真') return true; if (e[1] === '偽') return false; if (!(e[1] in has(e[1]))) err(n, `変数「${e[1]}」に、まだ値が入っていません`); return has(e[1])[e[1]];
        case 'x': { let a = has(e[1])[e[1]]; if (a === undefined) err(n, `配列「${e[1]}」がまだありません`); for (const q of e[2]) { const i = ev(q, n); if (!Array.isArray(a)) err(n, `「${e[1]}」は配列ではありません`); if (!Number.isInteger(i) || i < B || i >= a.length + B) err(n, `添字 ${show(i)} は範囲外です（「${e[1]}」の添字は ${B}〜${a.length - 1 + B}）`); a = a[i - B]; } return a; }
        case 'u': return e[1] === '-' ? -num(ev(e[2], n), n) : !ev(e[2], n);
        case 'b': {
          if (e[1] === 'and') return ev(e[2], n) && ev(e[3], n); if (e[1] === 'or') return ev(e[2], n) || ev(e[3], n);
          const a = ev(e[2], n), b = ev(e[3], n);
          if (e[1] === '==') return a === b; if (e[1] === '!=') return a !== b;
          if (e[1] === '+' && typeof a === 'string' && typeof b === 'string') return a + b;
          if (['<', '>', '<=', '>='].includes(e[1]) && typeof a === 'string' && typeof b === 'string') return e[1] === '<' ? a < b : e[1] === '>' ? a > b : e[1] === '<=' ? a <= b : a >= b;
          num(a, n); num(b, n); if ('/÷%'.includes(e[1]) && b === 0) err(n, '0で割っています');
          return { '+': a + b, '-': a - b, '*': a * b, '/': a / b, '÷': Math.floor(a / b), '%': a - b * Math.floor(a / b), '**': a ** b, '<': a < b, '>': a > b, '<=': a <= b, '>=': a >= b }[e[1]];
        }
        case 'c': {
          const a = e[2].map(x => ev(x, n));
          if (F[e[1]]) return call(F[e[1]], a, n);
          switch (e[1]) {
            case '要素数': return a[0].length;
            case '整数': case '切り捨て': return Math.floor(num(a[0], n));
            case '四捨五入': return Math.floor(num(a[0], n) + .5);
            case '絶対値': return Math.abs(num(a[0], n));
            case '乱数': return a.length === 2 ? num(a[0], n) + Math.floor(Math.random() * (num(a[1], n) - a[0] + 1)) : Math.random();
            case '最大値': return Math.max(...(Array.isArray(a[0]) ? a[0] : a)); case '最小値': return Math.min(...(Array.isArray(a[0]) ? a[0] : a));
            case '表示する': out.push(a.map(show).join('')); return 0;
          } err(n, `関数「${e[1]}」はこの実験室にはありません`);
        }
      }
    }
    function put(l, v, n) {
      if (Array.isArray(v)) v = JSON.parse(JSON.stringify(v));
      if (l[0] === 'i') { S[l[1]] = v; return; }
      let a = has(l[1])[l[1]]; if (a === undefined) a = S[l[1]] = [];
      l[2].forEach((q, k) => { const i = ev(q, n) - B; if (!Array.isArray(a)) err(n, `「${l[1]}」は配列ではありません`); if (!Number.isInteger(i) || i < 0 || i > 999) err(n, `添字 ${show(i + B)} は使えません`); if (k === l[2].length - 1) { while (a.length < i) a.push(0); a[i] = v; } else { a = a[i]; } });
    }
    function* ex(b) {
      for (const s of b) {
        cur = s.n;
        if (s.k === 'set') { for (const [l, e] of s.as) put(l, ev(e, s.n), s.n); yield; }
        else if (s.k === 'call') { if (s.e[1] === '戻り値') { const v = ev(s.e[2][0], s.n); yield; return { ret: v }; } ev(s.e, s.n); yield; }
        else if (s.k === 'fill') { const a = has(s.a)[s.a], v = ev(s.e, s.n); if (Array.isArray(a)) a.fill(v); else S[s.a] = Array(20).fill(v); yield; }
        else if (s.k === 'def') { F[s.name] = s; yield; }
        else if (s.k === 'nop') yield;
        else if (s.k === 'brk') { yield; return { brk: 1 }; }
        else if (s.k === 'if') { let hit = false, z; for (const [c, x, n] of s.br) { cur = n; const t = ev(c, n); yield; if (t) { hit = true; z = yield* ex(x); break; } } if (!hit && s.el) z = yield* ex(s.el); if (z) return z; }
        else if (s.k === 'for') { const a = num(ev(s.a, s.n), s.n), z = num(ev(s.b, s.n), s.n), c = num(ev(s.c, s.n), s.n) * s.sg; if (!c) err(s.n, '0 ずつでは終わりません'); for (let i = a; c > 0 ? i <= z : i >= z; i += c) { cur = s.n; S[s.v] = i; yield; const q = yield* ex(s.body); if (q) { if (q.brk) break; return q; } } }
        else if (s.k === 'while') { for (; ;) { cur = s.n; const t = ev(s.e, s.n); yield; if (!t) break; const q = yield* ex(s.body); if (q) { if (q.brk) break; return q; } } }
      }
    }
    const it = ex(ast);
    return { V, out, show, line: () => cur, steps: () => n, step() { tick(); return !it.next().done; } };
  }
  function run(src, base) { const p = start(src, base); while (p.step()); return p; }
  g.PROG = { html, run, start, esc, show };
})(typeof window === 'undefined' ? globalThis : window);
/* 小さなCPUのモデル。命令は READ・WRITE・ADD・SUB・STOP の5つ。取り出し→解読→実行を1段ずつ進める */
(function (g) {
  const RX = [[/^READ ([AB]),\((\d+)\)$/, m => ({ op: 'READ', r: m[1], a: +m[2], t: `番地${m[2]}の中身をレジスタ${m[1]}へ読み出す` })],
    [/^WRITE \((\d+)\),([AB])$/, m => ({ op: 'WRITE', r: m[2], a: +m[1], t: `レジスタ${m[2]}の中身を番地${m[1]}へ書き込む` })],
    [/^ADD A,B$/, () => ({ op: 'ADD', t: 'A＋Bを計算し、レジスタAへ入れる' })], [/^SUB A,B$/, () => ({ op: 'SUB', t: 'A−Bを計算し、レジスタAへ入れる' })], [/^STOP$/, () => ({ op: 'STOP', t: '実行を終える' })]];
  const dec = s => { for (const [r, f] of RX) { const m = String(s).match(r); if (m) return f(m); } throw Error('命令として読めません: ' + s); };
  function start(prog, data) {
    const c = { mem: {}, pc: 1, ir: '', de: '', A: null, B: null, ph: 0, n: 0, end: false, hot: '' };
    prog.forEach((x, i) => { c.mem[i + 1] = x; }); Object.assign(c.mem, data);
    c.step = () => {
      if (c.end) return false;
      if (c.ph === 0) { c.ir = c.mem[c.pc]; c.de = ''; c.hot = 'm' + c.pc; c.ph = 1; }
      else if (c.ph === 1) { c.d = dec(c.ir); c.de = c.d.t; c.hot = 'de'; c.ph = 2; }
      else {
        const d = c.d; c.n++;
        if (d.op === 'READ') { c[d.r] = c.mem[d.a]; c.hot = d.r; } else if (d.op === 'WRITE') { c.mem[d.a] = c[d.r]; c.hot = 'm' + d.a; }
        else if (d.op === 'ADD') { c.A += c.B; c.hot = 'A'; } else if (d.op === 'SUB') { c.A -= c.B; c.hot = 'A'; } else { c.end = true; c.hot = ''; return false; }
        c.pc++; c.ph = 0;
      }
      return true;
    };
    return c;
  }
  g.CPU = { start, run(p, d, n = 99) { const c = start(p, d); while (c.n < n && c.step()); return c; } };
})(typeof window === 'undefined' ? globalThis : window);
