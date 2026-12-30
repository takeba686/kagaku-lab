{
// ===== データ準備 =====
const ORDER = ['mech', 'thermo', 'wave', 'em', 'atom', 'calc'];
const TABN = { mech: '力学', thermo: '熱', wave: '波動', em: '電磁', atom: '原子', calc: '微積', rec: '記録', rank: '順位' };
const COL = { mech: '#1d5296', thermo: '#b23b2b', wave: '#00727c', em: '#5b3ea3', atom: '#34495e', calc: '#7d2c64' };
const F = {};
for (const f of PHYS.fields) F[f.id] = f;
const FIELDS = ORDER.filter(id => F[id]);
const IT = {};   // id -> item
for (const fid of FIELDS) {
  const f = F[fid];
  f.q = f.q || []; f.gen = f.gen || []; f.chains = f.chains || []; f.notes = f.notes || [];
  f.U = {}; f.items = []; f.kt = (PHYS.kt && PHYS.kt[fid]) || [];
  f.units.forEach(u => { u.items = []; f.U[u.id] = u; });
  const add = it => { if (!f.U[it.u]) return; IT[it.id] = it; f.items.push(it); f.U[it.u].items.push(it); };
  f.q.forEach(q => add({ id: q.id, f: fid, u: q.u, k: q.k, src: q, t: q.t || [], fig: !!q.fig }));
  f.gen.forEach(g => add({ id: g.id, f: fid, u: g.u, k: '暗算', gen: g, t: [], fig: false }));
}

// ===== 乱数ヘルパー（tools/R.js と同じ） =====
const R = {
  int(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
  pick(a) { return a[Math.floor(Math.random() * a.length)]; },
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  chance(p) { return Math.random() < p; },
  round(x, d = 0) { const k = 10 ** d; return Math.round(x * k) / k; },
  sig(x, n = 2) {
    if (!isFinite(x)) return 'NaN';
    if (x === 0) return '0';
    const neg = x < 0; x = Math.abs(x);
    let e = Math.floor(Math.log10(x));
    let m = Number((x / 10 ** e + 1e-9).toFixed(n - 1));
    if (m >= 10) { m /= 10; e++; }
    let s;
    if (e >= -2 && e <= 3) { const d = Math.max(0, n - 1 - e); s = (m * 10 ** e).toFixed(d); }
    else s = m.toFixed(n - 1) + '\\times 10^{' + e + '}';
    return (neg ? '-' : '') + s;
  }
};

// ===== 数式描画 =====
const mcache = new Map();
function M(s) {
  if (s == null) return '';
  s = String(s);
  if (mcache.has(s)) return mcache.get(s);
  const parts = s.split(/(?<!\\)\$/);
  let out = '';
  parts.forEach((p, i) => {
    if (i % 2 === 0) out += p;
    else if (window.katex) { try { out += katex.renderToString(p, { throwOnError: false, strict: false }); } catch (e) { out += esc(p); } }
    else out += '<span style="font-family:serif;font-style:italic">' + esc(p) + '</span>';
  });
  if (window.katex) mcache.set(s, out);
  return out;
}
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function plainLen(s) { return String(s).replace(/\\[a-zA-Z]+/g, 'x').replace(/[${}^_]/g, '').length; }

// ===== 保存 =====
// Claude のページ：このブラウザ＋Claudeアカウント（claude.use）。
// GitHub 版（../config.js で FIREBASE_CONFIG がある）：化学ラボと同じログイン。記録は users/{uid}/labs/butsuri、順位は butsuri_rank/{uid}
const FB = !!window.FIREBASE_CONFIG;
const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } }, del: k => { try { localStorage.removeItem(k); } catch (e) { } } };
const WAS = FB ? (ls.get('butsuri-uid') || '') : '';
const BASEK = 'physlab.v1', LK = BASEK + (WAS ? '@' + WAS : '');
const blank = () => ({ v: 1, solved: {}, st: {}, wr: {}, b60: {}, ch: {}, chd: {}, days: {}, kt: {}, upd: 0, rs: 0, xp: -1, wkK: '', wkB: 0, name: '' });
const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
function norm(o) {
  const s = blank();
  if (!isObj(o)) return s;
  const num = (v) => (typeof v === 'number' && isFinite(v)) ? v : 0;
  for (const k of ['solved', 'b60', 'ch', 'chd', 'days', 'wr', 'kt']) if (isObj(o[k])) for (const [a, b] of Object.entries(o[k])) if (typeof b === 'number' && isFinite(b)) s[k][a] = b;
  if (isObj(o.st)) for (const [a, b] of Object.entries(o.st)) if (Array.isArray(b) && b.length === 2) s.st[a] = [num(b[0]), num(b[1])];
  s.upd = num(o.upd); s.rs = num(o.rs);
  s.xp = typeof o.xp === 'number' && isFinite(o.xp) ? Math.round(o.xp) : -1;
  if (typeof o.wkK === 'string' && o.wkK.length === 10) { s.wkK = o.wkK; s.wkB = num(o.wkB); }
  if (typeof o.name === 'string') s.name = o.name.slice(0, 12);
  return s;
}
function merge(a, b) {
  if (a.rs !== b.rs) {
    const [nw, old] = a.rs > b.rs ? [a, b] : [b, a];
    if (old.upd <= nw.rs) return norm(JSON.parse(JSON.stringify(nw)));
  }
  const s = blank();
  const mx = k => { for (const o of [a, b]) for (const [i, v] of Object.entries(o[k])) s[k][i] = Math.max(s[k][i] || 0, v); };
  ['solved', 'b60', 'ch', 'chd', 'days'].forEach(mx);
  for (const o of [a, b]) for (const [i, v] of Object.entries(o.kt)) s.kt[i] = Math.max(i in s.kt ? s.kt[i] : -1, v);
  for (const o of [a, b]) for (const [i, v] of Object.entries(o.st)) { const c = s.st[i] || [0, 0]; s.st[i] = [Math.max(c[0], v[0]), Math.max(c[1], v[1])]; }
  for (const o of [a, b]) for (const [i, v] of Object.entries(o.wr)) if (!(i in s.wr) || Math.abs(v) > Math.abs(s.wr[i])) s.wr[i] = v;
  s.upd = Math.max(a.upd, b.upd); s.rs = Math.max(a.rs, b.rs);
  s.xp = Math.max(a.xp, b.xp);
  s.wkK = a.wkK > b.wkK ? a.wkK : b.wkK;
  const bases = [a, b].filter(o => o.wkK === s.wkK && s.wkK).map(o => o.wkB);
  s.wkB = bases.length ? Math.min(...bases) : 0;
  s.name = a.name || b.name;
  return s;
}
let S = blank();
try { const raw = ls.get(LK); if (raw) S = norm(JSON.parse(raw)); } catch (e) { }
let sync = FB ? 'checking' : 'wait';
const cloud = { ref: null, ready: false, busy: false, again: false, last: '', t: 0 };
function localSave() { ls.set(LK, JSON.stringify(S)); }
function save() {
  S.upd = Date.now();
  localSave();
  if (FB) { queueFB(); return; }
  if (cloud.ready) { clearTimeout(cloud.t); cloud.t = setTimeout(push, 1200); }
}
async function push() {
  if (!cloud.ref || !cloud.ready) return;
  if (cloud.busy) { cloud.again = true; return; }
  const body = JSON.stringify(S);
  if (body === cloud.last) return;
  cloud.busy = true;
  try { await cloud.ref.set({ s: body, upd: S.upd }); cloud.last = body; }
  catch (e) { setSync('local'); }
  cloud.busy = false;
  if (cloud.again) { cloud.again = false; push(); }
}
function setSync(v) { sync = v; const el = document.getElementById('sync'); if (el) el.textContent = syncText(); }
function syncText() {
  if (FB) {
    if (sync === 'fb') return `ID「${FBS.id}」でログイン中です。記録はアカウントに保存され、どの端末でも続きから使えます。`;
    if (sync === 'fbwait') return 'ログイン中です。アカウントの記録を読み込んでいます…';
    if (sync === 'checking') return 'ログイン状態を確認しています…';
    if (sync === 'deny') return '保存が許可されませんでした（Firestoreのルールの更新が必要です）。この端末には保存しています。';
    if (sync === 'err') return '通信できないため、記録はこの端末に保存しています。';
    return 'ゲストで解いています。記録はこの端末に保存されます。「順位」タブからログインすると、ほかの端末でも続きから使え、ランキングに参加できます。';
  }
  if (sync === 'cloud') return '記録はこのブラウザとあなたのClaudeアカウントの両方に保存しています。閉じても、別の端末で開いても続きから使えます。';
  if (sync === 'wait') return '記録はこのブラウザに保存済みです。アカウントへの同期を確認しています…';
  return '記録はこのブラウザに保存しています（アカウント同期は使えない状態です）。「記録」タブからバックアップも取れます。';
}
function onRemote(snap) {
  if (!snap) return;
  if (!snap.exists && snap.metadata && snap.metadata.fromCache) return;
  let remote = null;
  if (snap.exists) { try { remote = norm(JSON.parse(snap.data().s)); } catch (e) { } }
  const before = JSON.stringify(S);
  if (remote) S = merge(S, remote);
  cloud.last = remote ? JSON.stringify(remote) : '';
  const first = !cloud.ready;
  cloud.ready = true; setSync('cloud');
  localSave();
  if (JSON.stringify(S) !== before && view.type === 'home') route();
  if (JSON.stringify(S) !== cloud.last) { clearTimeout(cloud.t); cloud.t = setTimeout(push, first ? 300 : 1200); }
}
if (!FB) (async () => {
  const timer = setTimeout(() => { if (!cloud.ready) setSync('local'); }, 10000);
  try {
    const c = window.claude;
    if (!c || !c.use) { clearTimeout(timer); setSync('local'); return; }
    const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
    if (!db || !user) { clearTimeout(timer); setSync('local'); return; }
    const id = await user.id();
    if (!id) { clearTimeout(timer); setSync('local'); return; }
    cloud.ref = db.doc('data/users/' + id + '/physlab');
    const done = snap => { if (snap && (snap.exists || !(snap.metadata && snap.metadata.fromCache))) clearTimeout(timer); onRemote(snap); };
    if (typeof cloud.ref.onSnapshot === 'function') cloud.ref.onSnapshot(done, () => { clearTimeout(timer); setSync('local'); });
    else done(await cloud.ref.get());
  } catch (e) { clearTimeout(timer); setSync('local'); }
})();

// ===== Firebase（GitHub 版） =====
const FBS = { f: null, db: null, auth: null, uid: '', id: '', state: FB ? 'checking' : 'off', ready: false, err: '', suggest: '', t: 0, rt: 0 };
const limit = (p, ms) => Promise.race([p, new Promise((_, n) => setTimeout(() => n(Error('timeout')), ms))]);
const mail = id => id + '@kagaku-lab.invalid';
const cleanId = v => String(v).normalize('NFKC').trim().toLowerCase(), okId = id => /^[a-z0-9_-]{4,20}$/.test(id);
const loadLS = k => { try { return norm(JSON.parse(ls.get(k) || 'null')); } catch (e) { return blank(); } };
function switchTo(uid) {
  if (uid && !WAS) { ls.set(BASEK + '@' + uid, JSON.stringify(merge(loadLS(BASEK + '@' + uid), loadLS(BASEK)))); ls.del(BASEK); }
  uid ? ls.set('butsuri-uid', uid) : ls.del('butsuri-uid');
  location.reload();
}
function homeRefresh() { if (view.type === 'home') route(); }
function queueFB() {
  if (!FBS.ready) return;
  clearTimeout(FBS.t);
  FBS.t = setTimeout(() => {
    FBS.f.setDoc(FBS.f.doc(FBS.db, 'users', FBS.uid, 'labs', 'butsuri'), { json: JSON.stringify(S) })
      .then(() => { if (sync !== 'fb') setSync('fb'); })
      .catch(e => setSync(e && e.code === 'permission-denied' ? 'deny' : 'err'));
  }, 1500);
  pushRank();
}
function myRow() {
  rollWeek();
  const r = { name: S.name, xp: S.xp, wk: S.wkK, wx: weekXp(), s_all: 0, ch: 0, ts: null };
  for (const fid of ORDER) {
    const f = F[fid]; const s = f ? solvedIn(f.items) : 0;
    r['s_' + fid] = Math.min(s, 500); r.s_all += s;
    r['t_' + fid] = Math.min(S.b60[fid] || 0, 300);
    if (f) r.ch += f.chains.filter(c => S.chd[c.id]).length;
  }
  r.s_all = Math.min(r.s_all, 2000); r.ch = Math.min(r.ch, 200);
  return r;
}
function pushRank() {
  if (!FBS.ready || !S.name) return;
  clearTimeout(FBS.rt);
  FBS.rt = setTimeout(() => { const r = myRow(); r.ts = FBS.f.serverTimestamp(); FBS.f.setDoc(FBS.f.doc(FBS.db, 'butsuri_rank', FBS.uid), r).catch(() => { }); }, 2000);
}
if (FB) (async () => {
  try {
    const V = '10.14.1', CDN = `https://www.gstatic.com/firebasejs/${V}/firebase-`;
    const f = FBS.f = await limit(window.FIREBASE_LOADER ? window.FIREBASE_LOADER() : Promise.all(['app', 'auth', 'firestore'].map(n => import(CDN + n + '.js'))).then(([x, y, z]) => ({ ...x, ...y, ...z })), 9000);
    const app = f.initializeApp(window.FIREBASE_CONFIG); FBS.auth = f.getAuth(app); FBS.db = f.getFirestore(app);
    const u = await limit(new Promise((ok, ng) => { const off = f.onAuthStateChanged(FBS.auth, v => { off(); ok(v); }, ng); }), 9000);
    const uid = u ? u.uid : '';
    if (uid !== WAS) { switchTo(uid); return; }
    FBS.uid = uid;
    f.onAuthStateChanged(FBS.auth, v => { if ((v ? v.uid : '') !== FBS.uid) switchTo(v ? v.uid : ''); });
    if (!u) { FBS.state = 'out'; setSync('out'); homeRefresh(); return; }
    FBS.id = (u.email || '').split('@')[0]; FBS.state = 'in'; setSync('fbwait'); homeRefresh();
    const snap = await limit(f.getDoc(f.doc(FBS.db, 'users', uid, 'labs', 'butsuri')), 10000);
    if (snap.exists()) { try { S = merge(S, norm(JSON.parse(snap.data().json))); } catch (e) { } }
    if (!S.name) { try { const r = await limit(f.getDoc(f.doc(FBS.db, 'rank', uid)), 6000); if (r.exists() && r.data().name) FBS.suggest = String(r.data().name).slice(0, 12); } catch (e) { } }
    FBS.ready = true; localSave(); queueFB(); setSync('fb'); homeRefresh();
  } catch (e) { if (FBS.state === 'checking') FBS.state = 'err'; setSync(e && e.code === 'permission-denied' ? 'deny' : 'err'); homeRefresh(); }
})();

// ===== 経験値 =====
// 初めて正解 10pt / 前に間違えた問題を正解し直す 8pt / 正解済みをまた正解 2pt / ヒントを見たら半分
// 誘導ランは初完走までの各空欄 10pt、完走後は 2pt。今週は月曜0時（日本時間）から
const weekKey = (t = Date.now()) => { const d = new Date(t + 9 * 3600e3); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7); return d.toISOString().slice(0, 10); };
function estXp() { let x = 0; for (const v of Object.values(S.st)) if (v[1] > 0) x += 10 + 2 * (v[1] - 1); return x; }
function rollWeek() { if (S.xp < 0) S.xp = estXp(); const k = weekKey(); if (S.wkK !== k) { S.wkK = k; S.wkB = S.xp; } }
function gain(n) { rollWeek(); S.xp += Math.max(1, Math.round(n)); }
const weekXp = () => { rollWeek(); return Math.max(0, S.xp - S.wkB); };

// ===== 記録の計算 =====
function today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function record(id, ok, half) {
  if (ok) { let p = S.solved[id] ? (S.wr[id] > 0 ? 8 : 2) : 10; if (half) p /= 2; gain(p); }
  const st = S.st[id] || [0, 0]; st[0]++; if (ok) st[1]++; S.st[id] = st;
  if (ok) { S.solved[id] = 1; if (S.wr[id] > 0) S.wr[id] = -Date.now(); }
  else S.wr[id] = Date.now();
  const d = today(); S.days[d] = (S.days[d] || 0) + 1;
  save();
}
const solvedIn = items => items.filter(it => S.solved[it.id]).length;
const wrongIn = fid => F[fid].items.filter(it => S.wr[it.id] > 0).sort((a, b) => S.wr[a.id] - S.wr[b.id]);
function rankName(p) {
  const T = [[1, '完答者'], [.8, '吉田の物理屋'], [.6, '京大模試A判定'], [.4, '近似の使い手'], [.25, '誘導の読み手'], [.1, '公式を使える人'], [0, '物理見習い']];
  for (const [t, n] of T) if (p >= t) return n;
}
function streak() {
  let n = 0; const d = new Date();
  const key = x => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  if (!S.days[key(d)]) d.setDate(d.getDate() - 1);
  while (S.days[key(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ===== 出題 =====
function inst(it) {
  if (it.gen) {
    let o = null;
    for (let n = 0; n < 12; n++) {
      try { o = it.gen.f(R); } catch (e) { o = null; }
      if (o && Array.isArray(o.c) && new Set(o.c).size === o.c.length) break;
    }
    if (!o) return null;
    const c = []; o.c.forEach(x => { if (!c.includes(x)) c.push(x); });
    return mix({ q: o.q, c, ans: 0, e: o.e, h: o.h, fig: o.fig, u: it.u });
  }
  const s = it.src;
  if (s.fixed) return { q: s.q, c: s.c.slice(), ans: s.a, e: s.e, h: s.h, fig: s.fig, u: it.u };
  return mix({ q: s.q, c: s.c.slice(), ans: 0, e: s.e, h: s.h, fig: s.fig, u: it.u });
}
function mix(o) { const idx = R.shuffle(o.c.map((_, i) => i)); o.ans = idx.indexOf(o.ans); o.c = idx.map(i => o.c[i]); return o; }
function pickFresh(pool, n) {
  const un = R.shuffle(pool.filter(it => !S.solved[it.id]));
  const wr = R.shuffle(pool.filter(it => S.solved[it.id] && S.wr[it.id] > 0));
  const rest = R.shuffle(pool.filter(it => S.solved[it.id] && !(S.wr[it.id] > 0)));
  return [...un, ...wr, ...rest].slice(0, n);
}
const QNP = () => (window.QN ? QN() : 10);
function mixTen(fid) {
  const its = F[fid].items, by = k => its.filter(i => i.k === k), N = Math.min(QNP(), its.length);
  let sel = [...pickFresh(by('暗記'), Math.round(N * .3)), ...pickFresh(by('暗算'), Math.round(N * .3)), ...pickFresh(by('思考'), Math.round(N * .4))];
  if (sel.length < N) sel = sel.concat(pickFresh(its.filter(i => !sel.includes(i)), N - sel.length));
  return R.shuffle(sel);
}

// ===== 画面状態 =====
let view = { type: 'home' };
let kindF = '全部';
let sess = null;
const app = document.getElementById('app');
const curF = () => { const h = location.hash.slice(1); if (FB && h === 'rec') return 'rank'; return ((h === 'rec' && !FB) || (h === 'rank' && FB) || F[h]) ? h : FIELDS[0]; };
function setField(fid) { document.body.dataset.f = fid; }

function route() {
  const fid = curF();
  setField(fid);
  view = { type: 'home' };
  if (fid === 'rec') renderRec(); else if (fid === 'rank') renderRank(); else renderHome(fid);
  if (pending) { const p = pending; pending = null; p(); }
}

// ===== アイコン =====
const IC = {
  chain: '<svg viewBox="0 0 40 40"><rect x="3" y="27" width="10" height="9" rx="2" fill="var(--fc)"/><rect x="15" y="18" width="10" height="18" rx="2" fill="var(--fc)" opacity=".75"/><rect x="27" y="7" width="10" height="29" rx="2" fill="var(--fc)" opacity=".5"/><text x="8" y="24" font-size="9" text-anchor="middle" fill="currentColor" font-weight="800">ア</text><text x="20" y="15" font-size="9" text-anchor="middle" fill="currentColor" font-weight="800">イ</text><text x="32" y="5" font-size="0">ウ</text></svg>',
  calc: '<svg viewBox="0 0 40 40"><rect x="7" y="3" width="26" height="34" rx="4" fill="#24343b"/><rect x="10" y="7" width="20" height="8" rx="1.5" fill="#bfe3c9"/><g fill="#fff">' + [0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${11 + c * 6.5}" y="${18 + r * 6}" width="4.5" height="4" rx="1"/>`).join('')).join('') + '</g><rect x="24" y="30" width="4.5" height="4" rx="1" fill="var(--yel)"/></svg>',
  dim: '<svg viewBox="0 0 40 40"><rect x="3" y="13" width="34" height="14" rx="2" fill="var(--yel)"/><g stroke="#231c00" stroke-width="1.6">' + [7, 12, 17, 22, 27, 32].map((x, i) => `<line x1="${x}" y1="13" x2="${x}" y2="${i % 2 ? 18 : 21}"/>`).join('') + '</g><text x="20" y="9" font-size="9" text-anchor="middle" fill="currentColor" font-weight="800">[L・T]</text><text x="20" y="38" font-size="9" text-anchor="middle" fill="var(--fc)" font-weight="800">→∞</text></svg>',
  graph: '<svg viewBox="0 0 40 40"><path d="M6 4v30h30" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M8 32c8-1 10-24 26-26" fill="none" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></svg>',
  clock: '<svg viewBox="0 0 40 40"><rect x="17" y="1" width="6" height="5" rx="1" fill="currentColor"/><circle cx="20" cy="23" r="14" fill="none" stroke="currentColor" stroke-width="3.4"/><path d="M20 23V12a11 11 0 0 1 9.5 16.5z" fill="var(--yel)"/></svg>',
  kt: '<svg viewBox="0 0 40 40"><rect x="6" y="3" width="28" height="34" rx="3" fill="#fff" stroke="currentColor" stroke-width="2.4"/>' + [0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<ellipse cx="${14 + c * 6}" cy="${11 + r * 7}" rx="2.2" ry="2.8" fill="${(r + c) % 3 === 0 ? 'var(--fc)' : 'none'}" stroke="var(--fc)" stroke-width="1.3"/>`).join('')).join('') + '</svg>',
  note: '<svg viewBox="0 0 40 40"><rect x="8" y="3" width="25" height="34" rx="3" fill="#c0392b"/><rect x="8" y="3" width="5" height="34" fill="#8e2a1f"/><rect x="16" y="10" width="13" height="3" rx="1" fill="#fff" opacity=".85"/><rect x="16" y="16" width="13" height="3" rx="1" fill="#fff" opacity=".85"/></svg>',
  sp: {
    mech: '<svg viewBox="0 0 40 40"><circle cx="12" cy="22" r="8" fill="var(--fc)"/><circle cx="30" cy="22" r="6" fill="var(--yel)"/><path d="M2 12h12M26 32h12" stroke="currentColor" stroke-width="2.4"/><path d="M11 9l3 3-3 3M35 29l3 3-3 3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
    thermo: '<svg viewBox="0 0 40 40"><rect x="15" y="3" width="10" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="20" cy="31" r="7" fill="var(--red)"/><rect x="18" y="13" width="4" height="16" fill="var(--red)"/><text x="33" y="14" font-size="12" font-weight="800" fill="var(--fc)" text-anchor="middle">+</text><text x="33" y="28" font-size="14" font-weight="800" fill="var(--fc)" text-anchor="middle">−</text></svg>',
    wave: '<svg viewBox="0 0 40 40"><path d="M2 20c4-12 8-12 12 0s8 12 12 0 8-12 12 0" fill="none" stroke="var(--fc)" stroke-width="3"/><path d="M30 6l5-4 5 4M30 34l5 4 5-4" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
    em: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M20 6l5 14h-10z" fill="var(--red)"/><path d="M20 34l-5-14h10z" fill="var(--fc)"/></svg>',
    atom: '<svg viewBox="0 0 40 40"><g fill="none" stroke="var(--fc)" stroke-width="2.4"><ellipse cx="20" cy="20" rx="17" ry="7"/><ellipse cx="20" cy="20" rx="17" ry="7" transform="rotate(60 20 20)"/><ellipse cx="20" cy="20" rx="17" ry="7" transform="rotate(-60 20 20)"/></g><circle cx="20" cy="20" r="4" fill="var(--red)"/></svg>',
    calc: '<svg viewBox="0 0 40 40"><path d="M25 5c-4-2-7 0-7 5v20c0 5-3 7-7 5" fill="none" stroke="var(--fc)" stroke-width="3.4" stroke-linecap="round"/><text x="31" y="30" font-size="11" font-weight="800" fill="currentColor" text-anchor="middle">dx</text></svg>'
  }
};
function meter(p) {
  const a = (-60 + 120 * p) * Math.PI / 180, cx = 38, cy = 50, r = 28;
  const pt = (ang, rr) => [cx + rr * Math.sin(ang), cy - rr * Math.cos(ang)];
  const [x0, y0] = pt(-Math.PI / 3, r), [x1, y1] = pt(a, r), [nx, ny] = pt(a, r - 4);
  const ticks = [0, 1, 2, 3, 4].map(i => { const t = (-60 + 30 * i) * Math.PI / 180, [ax, ay] = pt(t, r + 2), [bx, by] = pt(t, r + 7); return `<line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"/>`; }).join('');
  const arc = p > 0.001 ? `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="var(--fc)" stroke-width="6" stroke-linecap="round"/>` : '';
  return `<svg viewBox="0 0 76 70"><rect x="3" y="4" width="70" height="60" rx="8" fill="var(--tint)" stroke="color-mix(in srgb,var(--mut) 80%,var(--bg))" stroke-width="3"/><path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${(cx + r * Math.sin(Math.PI / 3)).toFixed(1)} ${y0.toFixed(1)}" fill="none" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/>${arc}<g stroke="currentColor" stroke-width="1.6" opacity=".55">${ticks}</g><line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="var(--red)" stroke-width="2.6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4.5" fill="currentColor"/></svg>`;
}

// ===== ホーム =====
function header(fid, inner) {
  const tabs = [...FIELDS, FB ? 'rank' : 'rec'].map(id => `<a href="#${id}" ${id === fid ? 'aria-current="page"' : ''}>${TABN[id]}</a>`).join('');
  return `<header class="hd"><div class="wrap"><nav class="tabs" aria-label="分野の切り替え">${tabs}</nav>${inner}</div></header>`;
}
function renderHome(fid) {
  const f = F[fid];
  const tot = f.items.length, sol = solvedIn(f.items), p = tot ? sol / tot : 0;
  const chDone = f.chains.filter(c => S.chd[c.id]).length;
  const md = (act, icon, name, sub, wide) => `<button class="mode${wide ? ' wide' : ''}" data-act="${act}">${icon}<span><b>${name}</b><small>${sub}</small></span></button>`;
  const ks = ['全部', '暗記', '暗算', '思考'];
  const units = f.units.map(u => {
    const its = kindF === '全部' ? u.items : u.items.filter(i => i.k === kindF);
    const s = solvedIn(its), n = its.length;
    return `<button class="unit" data-act="unit" data-u="${u.id}" ${n ? '' : 'disabled style="opacity:.45"'}>${meter(n ? s / n : 0)}<b>${u.name}</b><small>${s} / ${n}</small></button>`;
  }).join('');
  const wr = wrongIn(fid).length;
  app.innerHTML = header(fid, `<h1 class="ttl">${f.title}</h1>
    <div class="rank"><b>${rankName(p)}</b><span>正解済み ${sol} / ${tot}問</span></div>
    <div class="bar"><i style="width:${(p * 100).toFixed(1)}%"></i></div>
    <button class="cta" data-act="mix">暗記・暗算・思考ミックス</button>`) +
    `<main class="wrap">
    <div class="modes">
      ${md('chains', IC.chain, '京大誘導ラン', `京大型の穴埋め・完走 ${chDone} / ${f.chains.length}`)}
      ${md('kts', IC.kt, '共テラン', `大問1つ・15分・25点`)}
      ${md('calcrun', IC.calc, '暗算ラン', '数値は毎回変わる')}
      ${md('dim', IC.dim, '次元・極限', '式の正誤を見抜く')}
      ${md('fig', IC.graph, '図とグラフ', '読み取って考える')}
      ${md('sp', IC.sp[fid] || IC.graph, f.special.name, f.special.sub)}
      ${md('attack', IC.clock, '60秒アタック', `最高 ${S.b60[fid] || 0}問`)}
      ${md('notes', IC.note, '暗記ノート', '赤シートで覚える')}
    </div>
    <div class="shead"><h2>単元の棚</h2><div class="chips" role="group" aria-label="問題の種類">${ks.map(k => `<button data-act="kind" data-k="${k}" aria-pressed="${k === kindF}">${k}</button>`).join('')}</div></div>
    ${window.QN ? QN.ui() : ''}
    <div class="shelf">${units}</div>${window.PDEEP ? PDEEP.fieldBtn(fid) : ''}
    <button class="review" data-act="review" ${wr ? '' : 'disabled'}>${wr ? `間違えた${wr}問を復習する` : '間違えた問題はまだありません'}</button>
    <p class="foot"><span id="sync">${syncText()}</span> <button class="link" data-act="reset">記録を消す</button></p>
    </main>`;
}

// ===== クイズ =====
function startQuiz(title, items, opt = {}) {
  items = items.filter(Boolean);
  if (!items.length) { toast('この条件の問題はまだありません'); return; }
  sess = { kind: 'quiz', title, items, i: 0, score: 0, res: [], back: curF(), noRec: !!opt.noRec, noteIdx: opt.noteIdx || null, cur: null };
  nextQ();
}
function nextQ() {
  if (sess.i >= sess.items.length) return renderResult();
  const it = sess.items[sess.i];
  sess.cur = it.note ? it.note : inst(it);
  if (!sess.cur) { sess.i++; return nextQ(); }
  sess.cur.hinted = false; sess.cur.done = false;
  renderQ();
}
function qbar(left, mid, right) { return `<div class="qbar"><div class="wrap">${left}${mid}${right}</div></div>`; }
function renderQ() {
  const it = sess.items[sess.i], c = sess.cur;
  const meta = it.note ? `${sess.i + 1}問目　${esc(it.noteTitle)}（確認テスト）` : `${sess.i + 1}問目　${F[it.f].U[it.u].name}（${it.k}）`;
  const two = c.c.every(x => plainLen(x) <= 12);
  const pct = sess.i / sess.items.length * 100;
  view = { type: 'quiz' };
  app.innerHTML = qbar(`<button data-act="quit" aria-label="やめて戻る">やめる</button>`, `<div class="bar"><i style="width:${pct}%"></i></div>`, `<span class="pt">${sess.score}点</span>`) +
    `<main class="wrap"><p class="meta">${meta}</p><div class="qt">${M(c.q)}</div>
    ${c.fig ? `<div class="fig">${c.fig}</div>` : ''}
    <div class="ch${two ? ' two' : ''}">${c.c.map((x, j) => `<button data-act="ans" data-j="${j}">${M(x)}</button>`).join('')}</div>
    ${c.h && !sess.noRec ? `<div id="hint"><button class="hint" data-act="hint">解き方のヒントを見る（得点は半分）</button></div>` : ''}
    <div id="fb"></div><div class="pad"></div></main>`;
  window.scrollTo(0, 0);
}
function answer(j) {
  const it = sess.items[sess.i], c = sess.cur;
  if (c.done) return; c.done = true;
  const ok = j === c.ans;
  const pts = ok ? (c.hinted ? 5 : 10) : 0;
  sess.score += pts;
  sess.res.push({ it, ok, c });
  if (!it.note && !sess.noRec) record(it.id, ok, c.hinted);
  app.querySelectorAll('.ch button').forEach((b, k) => { b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('ng'); else b.classList.add('dim'); });
  app.querySelector('.pt').textContent = sess.score + '点';
  app.querySelector('.qbar .bar i').style.width = ((sess.i + 1) / sess.items.length * 100) + '%';
  const h = document.getElementById('hint'); if (h) h.remove();
  document.getElementById('fb').innerHTML = `<div class="sheet${ok ? '' : ' ng'}" role="status"><div class="wrap">
    <h3>${ok ? `正解　+${pts}pt` : '不正解'}</h3>
    <div class="ex">${ok ? '' : `<p>正解は「${M(c.c[c.ans])}」</p>`}${c.e ? `<p>${M(c.e)}</p>` : ''}</div>${window.PDEEP ? (it.u ? PDEEP.btn(it.u, c.q, c.e) : PDEEP.fieldBtn(it.f || curF())) : ''}
    <button class="cta" data-act="next">${sess.i + 1 >= sess.items.length ? '結果を見る' : '次へ'}</button></div></div>`;
  document.querySelector('.sheet .cta').focus({ preventScroll: true });
}
function renderResult() {
  const n = sess.res.length, ok = sess.res.filter(r => r.ok).length;
  const miss = sess.res.filter(r => !r.ok);
  view = { type: 'result' };
  app.innerHTML = qbar(`<button data-act="home">戻る</button>`, `<div class="bar"><i style="width:100%"></i></div>`, `<span class="pt">${sess.score}点</span>`) +
    `<main class="wrap"><p class="meta">${esc(sess.title)}</p><div class="big">${ok} / ${n}</div><p>${ok === n ? '全問正解です。' : `正解 ${ok}問。間違えた問題は下にまとめています${sess.noRec ? '' : '（復習リストにも入っています）'}。`}</p>
    ${miss.map(r => `<div class="miss"><div class="qq">${M(r.c.q)}</div><p>正解：${M(r.c.c[r.c.ans])}</p>${r.c.e ? `<p style="color:var(--mut)">${M(r.c.e)}</p>` : ''}${window.PDEEP ? PDEEP.btn(r.it.u || r.c.u, r.c.q, r.c.e, 1) : ''}</div>`).join('')}
    <div class="two-b"><button class="ghost" data-act="home">棚に戻る</button><button class="cta" data-act="again">もう一度</button></div></main>`;
  window.scrollTo(0, 0);
}

// ===== 共テラン（共通テスト型の大問・時間制限つき・まとめて採点） =====
const MARU = '①②③④⑤⑥⑦⑧';
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function renderKtList(fid) {
  const f = F[fid];
  view = { type: 'list' };
  app.innerHTML = qbar(`<button data-act="home">戻る</button>`, `<b style="flex:1">共テラン</b>`, '') +
    `<main class="wrap"><p class="meta">大学入学共通テスト「物理」と同じ形の大問を、時間を計って解きます。設定文・図・データを読み、小問すべてに答えてから「採点する」。時間切れになると、その時点で採点します。</p>
    <div class="list">${f.kt.length ? f.kt.map(b => `<button class="item" data-act="kt" data-id="${b.id}"><b>${M(b.title)}</b><small>${f.U[b.u] ? f.U[b.u].name : ''}・小問${b.qs.length}・${Math.round((b.time || 900) / 60)}分　${S.kt[b.id] != null && S.kt[b.id] >= 0 ? `最高 ${S.kt[b.id]} / ${b.qs.reduce((a, q) => a + q.pt, 0)}点` : '未挑戦'}</small></button>`).join('') : '<p class="tag">この分野の大問は準備中です。</p>'}</div></main>`;
  window.scrollTo(0, 0);
}
function startKt(id) {
  const fid = curF(), b = F[fid].kt.find(x => x.id === id); if (!b) return;
  sess = { kind: 'kt', b, fid, ans: b.qs.map(() => -1), t0: Date.now(), end: Date.now() + (b.time || 900) * 1000, timer: 0, back: fid };
  sess.timer = setInterval(ktTick, 250);
  renderKt();
}
function ktTick() {
  if (!sess || sess.kind !== 'kt') return;
  const left = Math.max(0, (sess.end - Date.now()) / 1000), t = document.getElementById('ktt');
  if (t) { t.textContent = mmss(Math.ceil(left)); t.classList.toggle('warn', left <= 60); }
  const bar = document.getElementById('ktb'); if (bar) bar.style.width = (left / (sess.b.time || 900) * 100) + '%';
  if (left <= 0) gradeKt(true);
}
function renderKt() {
  const b = sess.b, total = b.qs.reduce((a, q) => a + q.pt, 0);
  view = { type: 'kt' };
  const tbl = b.table ? `<div class="scroll"><table class="ktt"><thead><tr>${b.table.cols.map(c => `<th>${M(c)}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map(c => `<td>${M(String(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  app.innerHTML = qbar(`<button data-act="quit">やめる</button>`, `<div class="bar"><i id="ktb" style="width:100%"></i></div>`, `<span class="timer" id="ktt">${mmss(b.time || 900)}</span>`) +
    `<main class="wrap"><p class="meta">共テラン・${F[sess.fid].name}（${total}点・${Math.round((b.time || 900) / 60)}分）</p>
    <div class="card"><h2>${M(b.title)}</h2><div>${M(b.intro)}</div>${b.fig ? `<div class="fig" style="background:var(--bg)">${b.fig}</div>` : ''}${tbl}</div>
    ${b.qs.map((q, j) => `<section class="ktq" id="ktq${j}"><p class="ktn">問${j + 1}<small>（${q.pt}点）</small></p><div class="qt">${M(q.q.replace(/^問\s*\d+\s*/, ''))}</div>${q.fig ? `<div class="fig">${q.fig}</div>` : ''}
      <div class="ch ktc">${q.c.map((x, k) => `<button data-act="kta" data-q="${j}" data-k="${k}" aria-pressed="false"><span class="mk">${MARU[k]}</span><span>${M(x)}</span></button>`).join('')}</div></section>`).join('')}
    <p class="tag" id="ktn" style="text-align:center">解答 0 / ${b.qs.length}</p>
    <button class="cta" data-act="ktgo" style="margin:6px 0 48px">採点する</button></main>`;
  window.scrollTo(0, 0); ktTick();
}
function ktPick(j, k) {
  sess.ans[j] = k;
  app.querySelectorAll(`[data-act=kta][data-q="${j}"]`).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.k === k)));
  const n = sess.ans.filter(a => a >= 0).length, el = document.getElementById('ktn'); if (el) el.textContent = `解答 ${n} / ${sess.ans.length}`;
}
function gradeKt(timeUp) {
  const s = sess; if (!s || s.kind !== 'kt') return;
  clearInterval(s.timer);
  const b = s.b, total = b.qs.reduce((a, q) => a + q.pt, 0);
  let score = 0;
  const res = b.qs.map((q, j) => { const ok = s.ans[j] === q.a; if (ok) score += q.pt; return ok; });
  res.forEach((ok, j) => record(b.id + '-q' + (j + 1), ok));
  const prev = S.kt[b.id];
  S.kt[b.id] = Math.max(prev == null ? -1 : prev, score); save();
  const used = Math.min((Date.now() - s.t0) / 1000, b.time || 900);
  sess = { ...s, kind: 'kt-end' };
  view = { type: 'result' };
  app.innerHTML = qbar(`<button data-act="kts">戻る</button>`, `<div class="bar"><i style="width:${score / total * 100}%"></i></div>`, `<span class="pt">${score}点</span>`) +
    `<main class="wrap"><p class="meta">共テラン・${M(b.title)}</p><div class="big">${score} / ${total}点</div>
    <p>${timeUp ? '時間切れです。' : ''}かかった時間 ${mmss(used)}。${prev != null && prev >= 0 ? (score > prev ? '自己ベストを更新しました。' : `自己ベストは ${prev}点です。`) : ''}</p>
    ${b.qs.map((q, j) => `<div class="miss"><div class="qq">問${j + 1}　<span class="${res[j] ? 'okc' : 'ngc'}">${res[j] ? '○' : '×'}</span>　<small>（${q.pt}点）</small></div>
      <p>あなた：${s.ans[j] >= 0 ? MARU[s.ans[j]] + ' ' + M(q.c[s.ans[j]]) : '未解答'}<br>正解：${MARU[q.a]} ${M(q.c[q.a])}</p><p style="color:var(--mut)">${M(q.e)}</p>${window.PDEEP ? PDEEP.btn(b.u, `${M(b.title)}　問${j + 1}`, q.e, 1) : ''}</div>`).join('')}
    <div class="two-b"><button class="ghost" data-act="kts">ほかの大問</button><button class="cta" data-act="kt" data-id="${b.id}">もう一度</button></div></main>`;
  window.scrollTo(0, 0);
}

// ===== 京大誘導ラン =====
const LAB = 'アイウエオカキクケコサシスセソタチツテト';
function renderChainList(fid) {
  const f = F[fid];
  view = { type: 'list' };
  app.innerHTML = qbar(`<button data-act="home">戻る</button>`, `<b style="flex:1">京大誘導ラン</b>`, '') +
    `<main class="wrap"><p class="meta">京大物理と同じく、設定文を読んで空欄（ア）（イ）…を順に埋めます。前の空欄の答えが次で使えるように画面に残ります。</p>
    <div class="list">${f.chains.map(c => `<button class="item" data-act="chain" data-id="${c.id}"><b>${M(c.title)}</b><small>${f.U[c.u] ? f.U[c.u].name : ''}・${c.steps.length}問　${S.chd[c.id] ? `完走済み・最高 ${S.ch[c.id] || 0} / ${c.steps.length}` : '未完走'}</small></button>`).join('')}</div></main>`;
  window.scrollTo(0, 0);
}
function startChain(id) {
  const fid = curF(), c = F[fid].chains.find(x => x.id === id);
  if (!c) return;
  sess = { kind: 'chain', c, i: 0, score: 0, okN: 0, done: [], back: fid, cur: null };
  nextStep();
}
function nextStep() {
  const s = sess;
  if (s.i >= s.c.steps.length) return renderChainEnd();
  const st = s.c.steps[s.i];
  s.cur = st.fixed ? { q: st.q, c: st.c.slice(), ans: st.a, e: st.e } : mix({ q: st.q, c: st.c.slice(), ans: 0, e: st.e });
  s.cur.done = false;
  renderStep();
}
function renderStep() {
  const s = sess, c = s.c, cur = s.cur;
  const two = cur.c.every(x => plainLen(x) <= 12);
  view = { type: 'chain' };
  app.innerHTML = qbar(`<button data-act="quit">やめる</button>`, `<div class="bar"><i style="width:${s.i / c.steps.length * 100}%"></i></div>`, `<span class="pt">${s.score}点</span>`) +
    `<main class="wrap"><div class="card"><h2>${M(c.title)}</h2><div>${M(c.intro)}</div>${c.fig ? `<div class="fig" style="background:var(--bg)">${c.fig}</div>` : ''}
    ${s.done.length ? `<ul class="ans">${s.done.map((d, k) => `<li><b>（${LAB[k]}）</b><span>${M(d.a)}</span><span class="${d.ok ? 'o' : 'x'}">${d.ok ? '○' : '×'}</span></li>`).join('')}</ul>` : ''}</div>
    <p class="meta" id="stepq">空欄（${LAB[s.i]}）　${s.i + 1} / ${c.steps.length}</p><div class="qt">${M(cur.q)}</div>
    <div class="ch${two ? ' two' : ''}">${cur.c.map((x, j) => `<button data-act="cans" data-j="${j}">${M(x)}</button>`).join('')}</div>
    <div id="fb"></div><div class="pad"></div></main>`;
  const q = document.getElementById('stepq');
  if (s.i > 0 && q) q.scrollIntoView({ block: 'start' }); else window.scrollTo(0, 0);
}
function chainAns(j) {
  const s = sess, cur = s.cur;
  if (cur.done) return; cur.done = true;
  const ok = j === cur.ans;
  if (ok) { s.score += 10; s.okN++; gain(S.chd[s.c.id] ? 2 : 10); save(); }
  s.done.push({ a: cur.c[cur.ans], ok });
  app.querySelectorAll('.ch button').forEach((b, k) => { b.disabled = true; if (k === cur.ans) b.classList.add('ok'); else if (k === j) b.classList.add('ng'); else b.classList.add('dim'); });
  app.querySelector('.pt').textContent = s.score + '点';
  const last = s.i + 1 >= s.c.steps.length;
  document.getElementById('fb').innerHTML = `<div class="sheet${ok ? '' : ' ng'}" role="status"><div class="wrap">
    <h3>${ok ? '正解　+10pt' : '不正解'}</h3><div class="ex">${ok ? '' : `<p>正解は「${M(cur.c[cur.ans])}」</p>`}${cur.e ? `<p>${M(cur.e)}</p>` : ''}</div>${window.PDEEP ? PDEEP.btn(s.c.u, cur.q, cur.e) : ''}
    <button class="cta" data-act="cnext">${last ? '結果を見る' : `（${LAB[s.i + 1]}）へ進む`}</button></div></div>`;
  document.querySelector('.sheet .cta').focus({ preventScroll: true });
}
function renderChainEnd() {
  const s = sess, c = s.c, n = c.steps.length;
  S.chd[c.id] = 1; S.ch[c.id] = Math.max(S.ch[c.id] || 0, s.okN);
  const d = today(); S.days[d] = (S.days[d] || 0) + 1; save();
  view = { type: 'result' };
  app.innerHTML = qbar(`<button data-act="chains">戻る</button>`, `<div class="bar"><i style="width:100%"></i></div>`, `<span class="pt">${s.score}点</span>`) +
    `<main class="wrap"><p class="meta">${M(c.title)}</p><div class="big">${s.okN} / ${n}</div><p>${s.okN === n ? '完答です。この流れは本番の大問でもそのまま使えます。' : '完走しました。×の空欄は解説を読み直してから、もう一度通しで解いてみてください。'}</p>
    <div class="card"><ul class="ans" style="margin:0">${c.steps.map((st, k) => `<li><b>（${LAB[k]}）</b><span>${M(s.done[k].a)}</span><span class="${s.done[k].ok ? 'o' : 'x'}">${s.done[k].ok ? '○' : '×'}</span></li>`).join('')}</ul></div>${window.PDEEP ? PDEEP.btn(c.u, M(c.title), '') : ''}
    <div class="two-b"><button class="ghost" data-act="chains">ほかの大問</button><button class="cta" data-act="chain" data-id="${c.id}">もう一度</button></div></main>`;
  window.scrollTo(0, 0);
}

// ===== 60秒アタック =====
function startAttack() {
  const fid = curF();
  const pool = F[fid].items.filter(i => i.k === '暗記' || i.k === '暗算');
  if (!pool.length) { toast('問題がありません'); return; }
  sess = { kind: 'attack', fid, pool: R.shuffle(pool), pi: 0, okN: 0, n: 0, end: Date.now() + 60000, miss: [], lock: false, back: fid, cur: null, timer: 0 };
  sess.timer = setInterval(tick, 100);
  nextA();
}
function tick() {
  if (!sess || sess.kind !== 'attack') return;
  const left = Math.max(0, sess.end - Date.now());
  const t = document.getElementById('tm'), b = document.getElementById('tb');
  if (t) t.textContent = Math.ceil(left / 1000);
  if (b) b.style.width = (left / 600) + '%';
  if (left <= 0) endAttack();
}
function nextA() {
  const s = sess;
  if (s.pi >= s.pool.length) { s.pool = R.shuffle(s.pool); s.pi = 0; }
  const it = s.pool[s.pi++];
  s.cur = inst(it); s.lock = false;
  if (!s.cur) return nextA();
  s.cur.it = it;
  const two = s.cur.c.every(x => plainLen(x) <= 12);
  view = { type: 'attack' };
  app.innerHTML = qbar(`<button data-act="quit">やめる</button>`, `<div class="bar"><i id="tb" style="width:${Math.max(0, s.end - Date.now()) / 600}%"></i></div>`, `<span class="timer" id="tm">${Math.ceil(Math.max(0, s.end - Date.now()) / 1000)}</span>`) +
    `<main class="wrap"><p class="meta">正解 ${s.okN}問　${F[it.f].U[it.u].name}</p><div class="qt">${M(s.cur.q)}</div>${s.cur.fig ? `<div class="fig">${s.cur.fig}</div>` : ''}
    <div class="ch${two ? ' two' : ''}">${s.cur.c.map((x, j) => `<button data-act="aans" data-j="${j}">${M(x)}</button>`).join('')}</div></main>`;
}
function attackAns(j) {
  const s = sess; if (s.lock) return; s.lock = true;
  const ok = j === s.cur.ans; s.n++;
  if (ok) s.okN++; else s.miss.push(s.cur);
  record(s.cur.it.id, ok);
  app.querySelectorAll('.ch button').forEach((b, k) => { b.disabled = true; if (k === s.cur.ans) b.classList.add('ok'); else if (k === j) b.classList.add('ng'); });
  setTimeout(() => { if (sess === s && Date.now() < s.end) nextA(); }, ok ? 280 : 1100);
}
function endAttack() {
  const s = sess; clearInterval(s.timer);
  const prev = S.b60[s.fid] || 0, best = s.okN > prev;
  if (best) { S.b60[s.fid] = s.okN; save(); }
  view = { type: 'result' };
  sess = { ...s, kind: 'attack-end' };
  app.innerHTML = qbar(`<button data-act="home">戻る</button>`, `<div class="bar"><i style="width:0"></i></div>`, `<span class="timer">0</span>`) +
    `<main class="wrap"><p class="meta">60秒アタック・${F[s.fid].name}</p><div class="big">${s.okN}問</div><p>${best ? '自己ベストを更新しました。' : `自己ベストは ${prev}問です。`}（解答 ${s.n}問）</p>
    ${s.miss.map(c => `<div class="miss"><div class="qq">${M(c.q)}</div><p>正解：${M(c.c[c.ans])}</p>${c.e ? `<p style="color:var(--mut)">${M(c.e)}</p>` : ''}${window.PDEEP ? PDEEP.btn(c.u, c.q, c.e, 1) : ''}</div>`).join('')}
    <div class="two-b"><button class="ghost" data-act="home">棚に戻る</button><button class="cta" data-act="attack">もう一度</button></div></main>`;
  window.scrollTo(0, 0);
}

// ===== 暗記ノート =====
function renderNotes(fid) {
  const f = F[fid];
  view = { type: 'list' };
  app.innerHTML = qbar(`<button data-act="home">戻る</button>`, `<b style="flex:1">暗記ノート</b>`, '') +
    `<main class="wrap"><p class="meta">表を見て覚え、赤シートで隠して言えるか確かめます。仕上げに確認テスト。ここでは点も記録もつきません。</p>
    <div class="list">${f.notes.map((n, i) => `<button class="item" data-act="note" data-i="${i}"><b>${M(n.title)}</b><small>${n.rows.length}項目</small></button>`).join('')}</div>
    <button class="cta" data-act="ntestall" style="margin-bottom:40px">全部からテスト</button></main>`;
  window.scrollTo(0, 0);
}
let sheetOn = true;
function renderNote(fid, i) {
  const n = F[fid].notes[i];
  view = { type: 'note', i };
  app.innerHTML = qbar(`<button data-act="notes">戻る</button>`, `<b style="flex:1">${M(n.title)}</b>`, '') +
    `<main class="wrap"><div class="tool"><button class="ghost" data-act="sheet">${sheetOn ? '赤シートを外す' : '赤シートをかける'}</button><button class="cta" data-act="ntest" data-i="${i}">このページでテスト</button></div>
    <table class="note"><thead><tr><th>${esc(n.cols[0])}</th><th>${esc(n.cols[1])}</th></tr></thead><tbody>
    ${n.rows.map(r => `<tr><td>${M(r[0])}</td><td><button class="rs${sheetOn ? ' on' : ''}" data-act="rs"><span>${M(r[1])}</span></button></td></tr>`).join('')}
    </tbody></table><p class="meta" style="margin-bottom:40px">赤い部分を押すと、1つずつ答えが見えます。</p></main>`;
}
function noteQs(fid, idxs, n) {
  const f = F[fid], out = [];
  for (const i of idxs) f.notes[i].rows.forEach((r, k) => out.push({ i, k }));
  return R.shuffle(out).slice(0, n).map(({ i, k }) => {
    const nt = f.notes[i], r = nt.rows[k];
    let others = nt.rows.filter((_, m) => m !== k).map(x => x[1]);
    if (others.length < 3) others = others.concat(f.notes.flatMap((x, m) => m === i ? [] : x.rows.map(y => y[1])));
    others = R.shuffle([...new Set(others.filter(x => x !== r[1]))]).slice(0, 3);
    return { note: mix({ q: `${esc(nt.cols[0])}「${r[0]}」の${esc(nt.cols[1])}は？`, c: [r[1], ...others], ans: 0, e: '' }), noteTitle: nt.title.replace(/\$/g, ''), f: fid };
  });
}

// ===== 記録（Claude版は「記録」タブ、GitHub版は「順位」タブの下半分） =====
function recBody(withBackup) {
  const all = FIELDS.flatMap(f => F[f].items);
  const sol = solvedIn(all);
  let a = 0, c = 0; for (const v of Object.values(S.st)) { a += v[0]; c += v[1]; }
  const days = Object.keys(S.days).length;
  const rows = FIELDS.map(fid => { const f = F[fid], s = solvedIn(f.items), n = f.items.length; return `<a class="frow" href="#${fid}" style="--c:${COL[fid]};color:inherit;text-decoration:none"><b>${f.name}</b><span class="bar"><i style="width:${n ? s / n * 100 : 0}%"></i></span><span>${s}/${n}</span></a>`; }).join('');
  const weak = [];
  for (const fid of FIELDS) for (const u of F[fid].units) {
    let ua = 0, uc = 0; for (const it of u.items) { const st = S.st[it.id]; if (st) { ua += st[0]; uc += st[1]; } }
    if (ua >= 3) weak.push({ fid, u, acc: uc / ua, ua });
  }
  weak.sort((x, y) => x.acc - y.acc);
  const b60 = FIELDS.map(fid => `<li><span>${F[fid].name}</span><b>${S.b60[fid] || 0}問</b></li>`).join('');
  const chs = FIELDS.map(fid => { const f = F[fid]; return `<li><span>${f.name}</span><b>${f.chains.filter(c => S.chd[c.id]).length} / ${f.chains.length}</b></li>`; }).join('');
  return `<div class="stat"><div><b>${(rollWeek(), S.xp)}</b><small>経験値 pt</small></div><div><b>${a ? Math.round(c / a * 100) : 0}%</b><small>正答率（${a}回）</small></div><div><b>${streak()}日</b><small>連続（計${days}日）</small></div></div>
    <h2 class="sec">分野ごとの進み具合</h2><p class="tag">全分野 ${sol} / ${all.length}問　称号「${rankName(all.length ? sol / all.length : 0)}」</p>${rows}
    <h2 class="sec">苦手な単元</h2>${weak.length ? `<div class="list" style="margin:8px 0 0">${weak.slice(0, 5).map(w => `<button class="item" data-act="weak" data-f="${w.fid}" data-u="${w.u.id}"><b>${F[w.fid].name}・${w.u.name}</b><small>正答率 ${Math.round(w.acc * 100)}%（${w.ua}回答）　押すとこの単元を10問</small></button>`).join('')}</div>` : '<p class="tag">単元ごとに3回以上答えると、正答率の低い単元がここに並びます。</p>'}
    <div class="two-l"><div><h2 class="sec">60秒アタック最高</h2><ul class="kv">${b60}</ul></div><div><h2 class="sec">京大誘導ラン完走</h2><ul class="kv">${chs}</ul></div></div>
    <details class="dt"><summary>京大物理で効く確かめ方</summary><ul class="tips">
      <li>答えは文字式。出したら<b>次元</b>（単位）をそろえて確認する。</li>
      <li>質量を∞・角度を0・抵抗を0などにした<b>極限</b>で、知っている結果に戻るか見る。</li>
      <li>${M('$|x|\\ll1$ なら $(1+x)^n\\approx1+nx$、$\\sin\\theta\\approx\\theta$。誘導に「近似せよ」とあれば1次まで。')}</li>
      <li>前の空欄の結果は次で使う前提。詰まったら前の（ア）（イ）を見直す。</li></ul></details>
    ${withBackup ? `<details class="dt"><summary>記録のバックアップ</summary><p class="tag">記録は自動で保存されます。念のため、コードを控えておくと別のブラウザでも戻せます。</p>
      <div class="tool" style="margin:8px 0"><button class="ghost" data-act="bk">コードをコピー</button><button class="ghost" data-act="rsto">コードから復元</button></div>
      <textarea id="bkt" aria-label="バックアップ用コード" placeholder="ここにコードが出ます／復元するコードを貼り付けます"></textarea></details>` : ''}`;
}
function renderRec() {
  view = { type: 'home' };
  app.innerHTML = header('rec', `<h1 class="ttl">学習の記録</h1>`) +
    `<main class="wrap">${recBody(true)}<p class="foot"><span id="sync">${syncText()}</span> <button class="link" data-act="reset">記録を消す</button><br><claude-share></claude-share></p></main>`;
}

// ===== 順位タブ（GitHub 版）：ログイン・ランキング・記録 =====
let boardK = 'xp', loginMode = 0;
const BOARDS = () => [['xp', '合計の経験値', 'pt'], ['s_all', '正解数（全分野）', '問'], ['ch', '京大誘導ランの完走', '本'],
  ...FIELDS.map(f => ['s_' + f, F[f].name + 'の正解数', '問']), ...FIELDS.map(f => ['t_' + f, '60秒アタック（' + F[f].name + '）', '問'])];
const authWhy = x => ({ 'auth/email-already-in-use': 'このIDはもう使われています。別のIDにしてください。', 'auth/invalid-credential': 'IDかパスワードが違います。', 'auth/invalid-login-credentials': 'IDかパスワードが違います。', 'auth/wrong-password': 'IDかパスワードが違います。', 'auth/user-not-found': 'IDかパスワードが違います。', 'auth/weak-password': 'もっと長く、推測されにくいパスワードにしてください。', 'auth/password-does-not-meet-requirements': 'もっと長く、推測されにくいパスワードにしてください。', 'auth/too-many-requests': '失敗が続いたため一時的に止まっています。しばらく待ってから試してください。', 'auth/network-request-failed': '通信できませんでした。電波を確認してください。' })[x && x.code] || 'うまくいきませんでした。少し待ってからもう一度試してください。';
function rankTop() {
  const st = FBS.state;
  if (st === 'checking') return '<p class="hp" role="status">つないでいます…</p>';
  if (st === 'err') return '<p class="hp">サーバーにつながりませんでした。問題は解けます。記録はこの端末に残り、次につながったときに合わせます。</p><button class="cta" data-act="reload" style="margin-top:14px">もう一度つなぐ</button>';
  if (st === 'out') return `<p class="hp">ログインすると、ほかの端末でも続きから解けて、ランキングに参加できます。化学ラボと同じIDで入れます。</p>
    <div class="sw2" role="group" aria-label="ログインか新規登録か">${[[0, 'ログイン'], [1, 'はじめて使う']].map(([v, t]) => `<button data-act="lmode" data-m="${v}" aria-pressed="${loginMode == v}">${t}</button>`).join('')}</div>
    <form id="lf" class="lf"><label for="lid">ID${loginMode ? '（半角の英数字と _ - で4〜20文字）' : ''}</label><input id="lid" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="20">
    <label for="lpw">パスワード${loginMode ? '（8文字以上）' : ''}</label><input id="lpw" type="password" autocomplete="${loginMode ? 'new-password' : 'current-password'}">
    ${loginMode ? '<label for="lp2">パスワードをもう一度</label><input id="lp2" type="password" autocomplete="new-password">' : ''}
    <label class="ck"><input type="checkbox" id="lsp" data-act="showpw">パスワードを表示</label>
    <button class="cta" type="submit" id="lgo">${loginMode ? '登録して始める' : 'ログイン'}</button><p id="lmsg" role="alert">${esc(FBS.err)}</p></form>`;
  if (!FBS.ready) return '<p class="hp" role="status">アカウントの記録を読み込んでいます…</p>';
  if (!S.name || FBS.editName) return `<form id="nf" class="lf"><label for="nm">ランキングに出す名前（12文字まで）</label><div class="nr"><input id="nm" maxlength="12" autocomplete="off" value="${esc(S.name || FBS.suggest)}"><button class="cta" type="submit">${S.name ? '変更' : '参加する'}</button></div><p class="hp" style="font-size:14px">本名は使わないでください。ログインした全員に見えます。</p></form>`;
  return `<p class="me"><b>${esc(S.name)}</b><span>今週 <b>${weekXp()}</b>pt</span></p><p class="gap" id="gp" hidden></p>`;
}
function renderRank() {
  view = { type: 'home' };
  const ok = FBS.state === 'in' && FBS.ready, joined = ok && S.name && !FBS.editName;
  const bs = BOARDS(), cur = bs.find(b => b[0] === boardK) || bs[0];
  let body = '';
  if (ok) body += `<h2 class="sec">今週の順位</h2><p class="tag">解くほど増える。初めての正解は10pt、解き直しは8pt。月曜0時に0から。</p><p class="tag" id="nt" role="status">読み込んでいます…</p><ol class="rl" id="ls"></ol>
    <details class="dt" id="dv"${FBS.openDv ? ' open' : ''}><summary>部門別の順位</summary><label class="tag" for="bd">部門</label><select id="bd" class="sel">${bs.map(b => `<option value="${b[0]}"${b[0] === cur[0] ? ' selected' : ''}>${b[1]}</option>`).join('')}</select><p class="tag" id="n2" role="status"></p><ol class="rl" id="l2"></ol></details>`;
  else if (FBS.state === 'out') body += '<p class="tag" style="margin-top:18px">ログインしなくても問題は解けます。この端末で解いた記録は、ログインしたときに引き継がれます。</p>';
  body += `<h2 class="sec big">あなたの記録</h2>${recBody(!ok)}`;
  if (ok) body += `<details class="dt"><summary>アカウントと設定</summary><p style="margin:8px 0 12px">ログイン中のID：<b>${esc(FBS.id)}</b></p><div class="two-c">
    ${S.name ? '<button class="ghost" data-act="nmed">名前を変える</button><button class="ghost" data-act="quit-rank">ランキングから抜ける</button>' : ''}<button class="ghost" data-act="lout">ログアウト</button></div>
    <form id="cf" class="lf in-body"><b>パスワードを変える</b><label for="o1">今のパスワード</label><input id="o1" type="password" autocomplete="current-password"><label for="n1">新しいパスワード（8文字以上）</label><input id="n1" type="password" autocomplete="new-password"><button class="ghost" type="submit">変える</button><p id="ce" role="status"></p></form></details>`;
  app.innerHTML = header('rank', `<h1 class="ttl">ランキング</h1>${rankTop()}`) +
    `<main class="wrap rk">${body}<p class="foot"><span id="sync">${syncText()}</span> <button class="link" data-act="reset">記録を消す</button></p></main>`;
  if (joined || ok) { loadWeek(); if (FBS.openDv) loadPart(); }
  const dv = document.getElementById('dv'); if (dv) dv.addEventListener('toggle', () => { FBS.openDv = dv.open; if (dv.open) loadPart(); });
  const bd = document.getElementById('bd'); if (bd) bd.addEventListener('change', () => { boardK = bd.value; loadPart(); });
}
let boardReq = 0, partReq = 0;
function fetchBoard(k) {
  const f = FBS.f, c = f.collection(FBS.db, 'butsuri_rank'), wk = weekKey();
  const q = k === 'wx' ? f.query(c, f.where('wk', '==', wk), f.limit(300)) : f.query(c, f.orderBy(k, 'desc'), f.limit(50));
  return limit(f.getDocs(q), 10000).then(snap => {
    let rows = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(r => typeof r.name === 'string');
    if (k === 'wx') rows = rows.filter(r => r.wk === wk);
    rows = rows.filter(r => r.id !== FBS.uid);
    if (S.name) rows.push({ id: FBS.uid, ...myRow() });
    rows = rows.map(r => ({ id: r.id, name: r.name, v: Math.max(0, Math.round(+r[k] || 0)) })).filter(r => r.v > 0 || r.id === FBS.uid).sort((x, y) => y.v - x.v);
    let p = 0, last = null; rows.forEach((r, i) => { if (r.v !== last) { p = i + 1; last = r.v; } r.p = p; });
    return rows;
  });
}
const rlist = (rows, u) => rows.filter((r, i) => i < 50 || r.id === FBS.uid).map(r => `<li class="p${r.p}${r.id === FBS.uid ? ' mine' : ''}"><i>${r.p}</i><b>${esc(r.name)}${r.id === FBS.uid ? '（自分）' : ''}</b><span>${r.v}${u}</span></li>`).join('');
const rankErr = e => e && e.code === 'permission-denied' ? 'ランキングの読み取りが許可されていません（Firestoreのルールの更新が必要です）。' : '順位を読み込めませんでした。通信を確認して、開き直してください。';
function loadWeek() {
  const id = ++boardReq;
  fetchBoard('wx').then(r => {
    if (id !== boardReq || !document.getElementById('ls')) return;
    document.getElementById('nt').textContent = r.some(x => x.v > 0) ? '' : '今週はまだ誰も解いていません。1問解けば1位です。';
    document.getElementById('ls').innerHTML = rlist(r, 'pt');
    const g = document.getElementById('gp'); if (!g) return;
    const m = r.find(x => x.id === FBS.uid), up = m && r.filter(x => x.v > m.v).pop(), dn = m && r.find(x => x.v < m.v), tie = m && r.filter(x => x.v === m.v).length > 1;
    g.hidden = false;
    g.textContent = !m || !m.v ? '1問正解すると順位がつきます' : up ? `あと${up.v - m.v + 1}ptで${up.p}位` : tie ? '同点で1位。あと1ptで単独1位' : dn ? `1位。2位と${m.v - dn.v}pt差` : '今のところ1位';
  }).catch(e => { if (id === boardReq && document.getElementById('nt')) document.getElementById('nt').textContent = rankErr(e); });
}
function loadPart() {
  const k = boardK, cur = BOARDS().find(b => b[0] === k), id = ++partReq, n2 = document.getElementById('n2'), l2 = document.getElementById('l2');
  if (!n2) return; n2.textContent = '読み込んでいます…'; l2.innerHTML = '';
  fetchBoard(k).then(r => { if (id !== partReq || !document.getElementById('l2')) return; n2.textContent = r.some(x => x.v > 0) ? '' : 'まだ記録がありません。'; document.getElementById('l2').innerHTML = rlist(r, cur[2]); })
    .catch(e => { if (id === partReq && document.getElementById('n2')) document.getElementById('n2').textContent = rankErr(e); });
}
function authGo() {
  const v = i => (document.getElementById(i) || {}).value || '';
  const id = cleanId(v('lid')), pw = v('lpw'), up = loginMode === 1;
  const msg = t => { FBS.err = t; const m = document.getElementById('lmsg'); if (m) m.textContent = t; };
  if (!okId(id)) return msg('IDは半角の英数字と _ - で4〜20文字です。');
  if (!pw) return msg('パスワードを入れてください。');
  if (up && pw.length < 8) return msg('パスワードは8文字以上にしてください。');
  if (up && pw !== v('lp2')) return msg('2つのパスワードが違います。');
  msg('確認しています…'); const b = document.getElementById('lgo'); if (b) b.disabled = true;
  (up ? FBS.f.createUserWithEmailAndPassword(FBS.auth, mail(id), pw) : FBS.f.signInWithEmailAndPassword(FBS.auth, mail(id), pw)).catch(e => { if (b) b.disabled = false; msg(authWhy(e)); });
}
app.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'lf') authGo();
  if (e.target.id === 'nf') { const v = document.getElementById('nm').value.trim().slice(0, 12); if (!v) return; S.name = v; FBS.editName = false; save(); renderRank(); toast('ランキングに参加しました'); }
  if (e.target.id === 'cf') {
    const o = document.getElementById('o1').value, n = document.getElementById('n1').value, ce = document.getElementById('ce');
    if (n.length < 8) { ce.textContent = '新しいパスワードは8文字以上にしてください。'; return; }
    ce.textContent = '変えています…';
    const f = FBS.f, u = FBS.auth.currentUser;
    f.reauthenticateWithCredential(u, f.EmailAuthProvider.credential(u.email, o)).then(() => f.updatePassword(u, n))
      .then(() => { e.target.reset(); ce.textContent = 'パスワードを変えました。'; })
      .catch(x => { ce.textContent = /credential|wrong/.test(x && x.code) ? '今のパスワードが違います。' : authWhy(x); });
  }
});
app.addEventListener('change', e => { if (e.target.id === 'lsp') ['lpw', 'lp2'].forEach(i => { const x = document.getElementById(i); if (x) x.type = e.target.checked ? 'text' : 'password'; }); });

// ===== 小物 =====
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }
function ask(text, yes, onYes) {
  const d = document.createElement('div'); d.className = 'dlg';
  d.innerHTML = `<div role="dialog" aria-modal="true"><p></p><div class="two-b" style="margin:0"><button class="ghost" data-x="no">やめる</button><button class="cta" data-x="yes"></button></div></div>`;
  d.querySelector('p').textContent = text; d.querySelector('[data-x=yes]').textContent = yes;
  d.addEventListener('click', e => { const x = e.target.dataset.x; if (x || e.target === d) { d.remove(); if (x === 'yes') onYes(); } });
  document.body.appendChild(d); d.querySelector('[data-x=no]').focus();
}
function quit() { if (sess && sess.timer) clearInterval(sess.timer); sess = null; route(); }
function again() {
  const s = sess; if (!s || s.kind !== 'quiz') return route();
  if (s.noteIdx) startQuiz(s.title, noteQs(s.back, s.noteIdx, QNP()), { noRec: true, noteIdx: s.noteIdx });
  else startQuiz(s.title, R.shuffle(s.items), { noRec: s.noRec });
}
let pending = null;

// ===== 操作 =====
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const act = b.dataset.act, fid = curF(), f = F[fid];
  switch (act) {
    case 'kind': kindF = b.dataset.k; renderHome(fid); break;
    case 'mix': startQuiz('ミックス' + (window.QN ? QN.label() : '10問'), mixTen(fid)); break;
    case 'unit': { const u = f.U[b.dataset.u]; const pool = kindF === '全部' ? u.items : u.items.filter(i => i.k === kindF); startQuiz(u.name + (kindF === '全部' ? '' : '・' + kindF), pickFresh(pool, QNP())); break; }
    case 'calcrun': { const g = f.items.filter(i => i.gen), h = f.items.filter(i => i.k === '暗算' && !i.gen), N = Math.min(QNP(), g.length + h.length), a = Math.min(g.length, Math.round(N * .7)); startQuiz('暗算ラン', pickFresh(g, a).concat(pickFresh(h, N - a)).sort(() => Math.random() - .5)); break; }
    case 'dim': startQuiz('次元・極限', pickFresh(f.items.filter(i => i.t.includes('dim')), QNP())); break;
    case 'fig': startQuiz('図とグラフ', pickFresh(f.items.filter(i => i.fig), QNP())); break;
    case 'sp': startQuiz(f.special.name, pickFresh(f.items.filter(i => i.t.includes('sp')), QNP())); break;
    case 'review': startQuiz('間違えた問題の復習', wrongIn(fid).slice(0, QNP())); break;
    case 'weak': { const u = F[b.dataset.f].U[b.dataset.u]; pending = () => startQuiz(u.name, pickFresh(u.items, QNP())); location.hash = b.dataset.f; break; }
    case 'ans': answer(+b.dataset.j); break;
    case 'hint': { sess.cur.hinted = true; b.parentElement.innerHTML = `<div class="hbox">ヒント：${M(sess.cur.h)}</div>`; break; }
    case 'next': sess.i++; nextQ(); break;
    case 'quit': quit(); break;
    case 'home': if (sess && sess.timer) clearInterval(sess.timer); sess = null; route(); break;
    case 'again': again(); break;
    case 'chains': renderChainList(fid); break;
    case 'kts': if (sess && sess.timer) clearInterval(sess.timer); sess = null; renderKtList(fid); break;
    case 'kt': startKt(b.dataset.id); break;
    case 'kta': ktPick(+b.dataset.q, +b.dataset.k); break;
    case 'ktgo': { const n = sess.ans.filter(a => a < 0).length; if (n) ask(`まだ${n}問答えていません。このまま採点しますか？`, '採点する', () => gradeKt(false)); else gradeKt(false); break; }
    case 'chain': startChain(b.dataset.id); break;
    case 'cans': chainAns(+b.dataset.j); break;
    case 'cnext': sess.i++; nextStep(); break;
    case 'attack': startAttack(); break;
    case 'aans': attackAns(+b.dataset.j); break;
    case 'notes': renderNotes(fid); break;
    case 'note': renderNote(fid, +b.dataset.i); break;
    case 'sheet': sheetOn = !sheetOn; renderNote(fid, view.i); break;
    case 'rs': b.classList.toggle('on'); break;
    case 'ntest': { const i = +b.dataset.i; startQuiz(f.notes[i].title.replace(/\$/g, ''), noteQs(fid, [i], QNP()), { noRec: true, noteIdx: [i] }); break; }
    case 'ntestall': { const idx = f.notes.map((_, i) => i); startQuiz('暗記ノート 全部から', noteQs(fid, idx, QNP()), { noRec: true, noteIdx: idx }); break; }
    case 'lmode': { const v = (document.getElementById('lid') || {}).value || ''; loginMode = +b.dataset.m; FBS.err = ''; renderRank(); document.getElementById('lid').value = v; break; }
    case 'reload': location.reload(); break;
    case 'nmed': FBS.editName = true; renderRank(); { const n = document.getElementById('nm'); if (n) n.focus(); } break;
    case 'quit-rank': if (!FBS.sureQ) { FBS.sureQ = 1; b.textContent = 'もう一度押すと順位表から消えます（記録は残ります）'; } else { FBS.sureQ = 0; clearTimeout(FBS.rt); S.name = ''; save(); clearTimeout(FBS.rt); FBS.f.deleteDoc(FBS.f.doc(FBS.db, 'butsuri_rank', FBS.uid)).catch(() => { }); renderRank(); toast('ランキングから抜けました'); } break;
    case 'lout': if (FBS.sure) FBS.f.signOut(FBS.auth); else { FBS.sure = 1; b.textContent = 'もう一度押すとログアウト（化学ラボも）'; } break;
    case 'reset': ask('すべての分野の記録（正解済み・復習リスト・最高記録）を消します。元に戻せません。消しますか？', '消す', () => { const rs = Date.now(), nm = S.name; S = blank(); S.rs = rs; S.name = nm; save(); if (FBS.ready) FBS.f.deleteDoc(FBS.f.doc(FBS.db, 'butsuri_rank', FBS.uid)).catch(() => { }); if (cloud.ready) { clearTimeout(cloud.t); push(); } route(); toast('記録を消しました'); }); break;
    case 'bk': { const code = 'PL1:' + btoa(unescape(encodeURIComponent(JSON.stringify(S)))); const t = document.getElementById('bkt'); t.value = code; t.select(); try { navigator.clipboard.writeText(code).then(() => toast('コピーしました'), () => toast('上の欄から手動でコピーしてください')); } catch (err) { toast('上の欄から手動でコピーしてください'); } break; }
    case 'rsto': { const v = document.getElementById('bkt').value.trim(); try { const o = norm(JSON.parse(decodeURIComponent(escape(atob(v.replace(/^PL1:/, '')))))); ask('このコードの記録を今の記録に合わせて復元します。よろしいですか？', '復元する', () => { S = merge(S, o); save(); route(); toast('復元しました'); }); } catch (err) { toast('コードを読み取れませんでした'); } break; }
  }
});
document.addEventListener('keydown', e => {
  if (!sess || sess.kind === 'kt' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= 5) { const btns = app.querySelectorAll('.ch button:not(:disabled)'); if (btns[n - 1]) btns[n - 1].click(); }
});
addEventListener('hashchange', () => { if (sess && sess.timer) clearInterval(sess.timer); sess = null; route(); });

// ===== 起動 =====
const hot = window.claude && window.claude.hot;
try { if (hot && hot.snapshot) hot.snapshot(() => ({ h: location.hash })); } catch (e) { }
if (hot && hot.ready) { try { hot.ready(d => { if (d && d.h && !location.hash) history.replaceState(null, '', d.h); route(); }); } catch (e) { route(); } }
else route();
}
