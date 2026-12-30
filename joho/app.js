{
// ===== データ準備 =====
const CH = JOHO.fields.sort((a, b) => a.no - b.no);   // 章。data/chN.js を足して index.html で読み込めば、タブが1つ増える
const ORDER = CH.map(f => f.id);
const TABN = { ...Object.fromEntries(CH.map(f => [f.id, f.tab])), past: '過去問', rec: '記録', rank: '順位' };
const COL = Object.fromEntries(CH.map(f => [f.id, f.color]));
const F = {};
for (const f of CH) F[f.id] = f;
const FIELDS = ORDER;
const KINDS = ['暗記', '判断', '計算', '思考'];
const IT = {};   // id -> item
for (const fid of FIELDS) {
  const f = F[fid];
  f.q = f.q || []; f.gen = f.gen || []; f.chains = f.chains || []; f.notes = f.notes || [];
  f.U = {}; f.items = []; f.kt = JOHO.kt[fid] || [];
  f.units.forEach(u => { u.items = []; f.U[u.id] = u; });
  const add = it => { if (!f.U[it.u]) return; IT[it.id] = it; f.items.push(it); f.U[it.u].items.push(it); };
  f.q.forEach(q => add({ id: q.id, f: fid, u: q.u, k: q.k, src: q, t: q.t || [], fig: !!q.fig }));
  f.gen.forEach(g => add({ id: g.id, f: fid, u: g.u, k: g.k || '計算', gen: g, t: g.t || [], fig: !!g.fig }));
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

// ===== 文字 =====
const M = s => s == null ? '' : String(s);
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function plainLen(s) { return String(s).replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, 'x').length; }

// ===== 保存 =====
// Claude のページ：このブラウザ＋Claudeアカウント（claude.use）。
// GitHub 版（../config.js で FIREBASE_CONFIG がある）：化学ラボ・物理ラボと同じログイン。記録は users/{uid}/labs/joho、順位は joho_rank/{uid}
const FB = !!window.FIREBASE_CONFIG;
const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } }, del: k => { try { localStorage.removeItem(k); } catch (e) { } } };
const WAS = FB ? (ls.get('joho-uid') || '') : '';
const BASEK = 'johomichi.v1', LK = BASEK + (WAS ? '@' + WAS : '');
const blank = () => ({ v: 1, solved: {}, st: {}, wr: {}, b60: {}, ch: {}, chd: {}, days: {}, lb: {}, kt: {}, cd: {}, pg: {}, px: {}, pd: {}, pc: {}, upd: 0, rs: 0, xp: -1, wkK: '', wkB: 0, name: '' });
const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
function norm(o) {
  const s = blank();
  if (!isObj(o)) return s;
  const num = (v) => (typeof v === 'number' && isFinite(v)) ? v : 0;
  for (const k of ['solved', 'b60', 'ch', 'chd', 'days', 'wr', 'kt', 'lb']) if (isObj(o[k])) for (const [a, b] of Object.entries(o[k])) if (typeof b === 'number' && isFinite(b)) s[k][a] = b;
  if (isObj(o.st)) for (const [a, b] of Object.entries(o.st)) if (Array.isArray(b) && b.length === 2) s.st[a] = [num(b[0]), num(b[1])];
  if (isObj(o.cd)) for (const [a, b] of Object.entries(o.cd)) if (Array.isArray(b) && b.length === 3) s.cd[a] = b.map(num);
  if (isObj(o.pg)) for (const k of ['html', 'prog', 'data', 'code']) if (Array.isArray(o.pg[k])) s.pg[k] = [String(o.pg[k][0]).slice(0, 4000), num(o.pg[k][1])];
  if (isObj(o.px)) for (const [a, b] of Object.entries(o.px)) if (Array.isArray(b) && b.length === 5) s.px[a] = [Math.min(2, num(b[0])), Math.min(4, num(b[1])), num(b[2]), num(b[3]), String(b[4] || '').slice(0, 100)];
  if (isObj(o.pd)) for (const [a, b] of Object.entries(o.pd)) if (Array.isArray(b) && b.length === 2) s.pd[a] = b.map(num);
  if (isObj(o.pc)) for (const [a, b] of Object.entries(o.pc)) if (Array.isArray(b) && b.length === 6) s.pc[a] = [String(b[0]).slice(0, 40), String(b[1]), String(b[2] || '').slice(0, 100), Math.min(4, num(b[3])), num(b[4]), num(b[5])];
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
  ['solved', 'b60', 'ch', 'chd', 'days', 'lb'].forEach(mx);
  for (const o of [a, b]) for (const [i, v] of Object.entries(o.kt)) s.kt[i] = Math.max(i in s.kt ? s.kt[i] : -1, v);
  for (const o of [a, b]) for (const [i, v] of Object.entries(o.st)) { const c = s.st[i] || [0, 0]; s.st[i] = [Math.max(c[0], v[0]), Math.max(c[1], v[1])]; }
  for (const o of [a, b]) for (const [i, v] of Object.entries(o.wr)) if (!(i in s.wr) || Math.abs(v) > Math.abs(s.wr[i])) s.wr[i] = v;
  for (const o of [a, b]) for (const [i, v] of Object.entries(o.cd)) if (!s.cd[i] || v[2] > s.cd[i][2]) s.cd[i] = v;
  for (const o of [a, b]) for (const [i, v] of Object.entries(o.pg)) if (!s.pg[i] || v[1] > s.pg[i][1]) s.pg[i] = v;
  for (const [k, t] of [['px', 2], ['pd', 1], ['pc', 4]]) for (const o of [a, b]) for (const [i, v] of Object.entries(o[k])) if (!s[k][i] || v[t] > s[k][i][t]) s[k][i] = v;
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
    cloud.ref = db.doc('data/users/' + id + '/johomichi');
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
  uid ? ls.set('joho-uid', uid) : ls.del('joho-uid');
  location.reload();
}
function homeRefresh() { if (view.type === 'home') route(); }
function queueFB() {
  if (!FBS.ready) return;
  clearTimeout(FBS.t);
  FBS.t = setTimeout(() => {
    FBS.f.setDoc(FBS.f.doc(FBS.db, 'users', FBS.uid, 'labs', 'joho'), { json: JSON.stringify(S) })
      .then(() => { if (sync !== 'fb') setSync('fb'); })
      .catch(e => setSync(e && e.code === 'permission-denied' ? 'deny' : 'err'));
  }, 1500);
  pushRank();
}
function myRow() {
  rollWeek();
  const r = { name: S.name, xp: S.xp, wk: S.wkK, wx: weekXp(), s_all: 0, cd: Math.min(learned(allCards()), 3000), ts: null };
  for (const fid of ORDER) {
    const s = solvedIn(F[fid].items);
    r['s_' + fid] = Math.min(s, 500); r.s_all += s;
    r['t_' + fid] = Math.min(S.b60[fid] || 0, 300);
  }
  r.s_all = Math.min(r.s_all, 3000);
  return r;
}
function pushRank() {
  if (!FBS.ready || !S.name) return;
  clearTimeout(FBS.rt);
  FBS.rt = setTimeout(() => { const r = myRow(); r.ts = FBS.f.serverTimestamp(); FBS.f.setDoc(FBS.f.doc(FBS.db, 'joho_rank', FBS.uid), r).catch(() => { }); }, 2000);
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
    const snap = await limit(f.getDoc(f.doc(FBS.db, 'users', uid, 'labs', 'joho')), 10000);
    if (snap.exists()) { try { S = merge(S, norm(JSON.parse(snap.data().json))); } catch (e) { } }
    if (!S.name) { try { const r = await limit(f.getDoc(f.doc(FBS.db, 'rank', uid)), 6000); if (r.exists() && r.data().name) FBS.suggest = String(r.data().name).slice(0, 12); } catch (e) { } }
    FBS.ready = true; localSave(); queueFB(); setSync('fb'); homeRefresh(); kcSync();
  } catch (e) { if (FBS.state === 'checking') FBS.state = 'err'; setSync(e && e.code === 'permission-denied' ? 'deny' : 'err'); homeRefresh(); }
})();

// ===== 経験値 =====
// 初めて正解 10pt / 前に間違えた問題を正解し直す 8pt / 正解済みをまた正解 2pt / ヒントを見たら半分
// 暗記カードは、その日の復習で「覚えた」を選ぶと 2pt。今週は月曜0時（日本時間）から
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
function rankName() { return RANKS[Math.max(0, rankI())][1]; }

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
    return mix({ q: o.q, c, ans: 0, e: o.e, h: o.h, fig: o.fig, run: o.run });
  }
  const s = it.src;
  if (s.fixed) return { q: s.q, c: s.c.slice(), ans: s.a, e: s.e, h: s.h, fig: s.fig };
  return mix({ q: s.q, c: s.c.slice(), ans: 0, e: s.e, h: s.h, fig: s.fig, run: s.run });
}
function mix(o) { const idx = R.shuffle(o.c.map((_, i) => i)); o.ans = idx.indexOf(o.ans); o.c = idx.map(i => o.c[i]); return o; }
function pickFresh(pool, n) {
  const un = R.shuffle(pool.filter(it => !S.solved[it.id]));
  const wr = R.shuffle(pool.filter(it => S.solved[it.id] && S.wr[it.id] > 0));
  const rest = R.shuffle(pool.filter(it => S.solved[it.id] && !(S.wr[it.id] > 0)));
  return [...un, ...wr, ...rest].slice(0, n);
}
function mixTen(fid) {
  const its = F[fid].items, by = k => its.filter(i => i.k === k);
  const ks = KINDS.filter(k => by(k).length), n = Math.ceil(10 / ks.length);
  let sel = R.shuffle(ks.flatMap(k => pickFresh(by(k), n))).slice(0, 10);
  if (sel.length < 10) sel = sel.concat(pickFresh(its.filter(i => !sel.includes(i)), 10 - sel.length));
  return R.shuffle(sel);
}

// ===== 画面状態 =====
let view = { type: 'home' };
let kindF = '全部';
let sess = null;
const app = document.getElementById('app');
const curF = () => { const h = location.hash.slice(1); if (FB && h === 'rec') return 'rank'; return (h === 'past' || (h === 'rec' && !FB) || (h === 'rank' && FB) || F[h]) ? h : FIELDS[0]; };
function setField(fid) { document.body.dataset.f = fid; const c = COL[fid] || (fid === 'past' ? '#8a2f2f' : '#2f4858'); document.documentElement.style.setProperty('--fc', c); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = '#ffd02e'; }

function route() {
  const fid = curF();
  setField(fid);
  view = { type: 'home' };
  if (fid === 'past') renderPast(); else if (fid === 'rec') renderRec(); else if (fid === 'rank') renderRank(); else renderHome(fid);
  if (pending) { const p = pending; pending = null; p(); }
}

// ===== アイコン =====
const IC = {
  steps: '<svg viewBox="0 0 40 40"><path d="M4 34h9v-8h9v-8h9v-8h6" fill="none" stroke="var(--fc)" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="9" cy="26" r="3" fill="currentColor"/><circle cx="18" cy="18" r="3" fill="currentColor"/><circle cx="27" cy="10" r="3" fill="currentColor"/></svg>',
  card: '<svg viewBox="0 0 40 40"><rect x="10" y="4" width="25" height="28" rx="4" fill="var(--fc)" opacity=".45" transform="rotate(8 22 18)"/><rect x="5" y="8" width="25" height="28" rx="4" fill="var(--fc)"/><path d="M11 22l5 5 9-10" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  graph: '<svg viewBox="0 0 40 40"><path d="M6 4v30h30" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M8 32c8-1 10-24 26-26" fill="none" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></svg>',
  clock: '<svg viewBox="0 0 40 40"><rect x="17" y="1" width="6" height="5" rx="1" fill="currentColor"/><circle cx="20" cy="23" r="14" fill="none" stroke="currentColor" stroke-width="3.4"/><path d="M20 23V12a11 11 0 0 1 9.5 16.5z" fill="var(--yel)"/></svg>',
  kt: '<svg viewBox="0 0 40 40"><rect x="6" y="3" width="28" height="34" rx="3" fill="#fff" stroke="currentColor" stroke-width="2.4"/>' + [0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<ellipse cx="${14 + c * 6}" cy="${11 + r * 7}" rx="2.2" ry="2.8" fill="${(r + c) % 3 === 0 ? 'var(--fc)' : 'none'}" stroke="var(--fc)" stroke-width="1.3"/>`).join('')).join('') + '</svg>',
  calc: '<svg viewBox="0 0 40 40"><rect x="7" y="3" width="26" height="34" rx="4" fill="var(--fc)"/><rect x="10" y="7" width="20" height="8" rx="1.5" fill="#fff"/></svg>',
  mix: '<svg viewBox="0 0 40 40"><path d="M4 11h7c9 0 9 18 18 18h6M4 29h7c3 0 5-2 7-5M22 16c2-3 4-5 7-5h6" fill="none" stroke="var(--fc)" stroke-width="3.4" stroke-linecap="round"/><path d="M31 5l6 6-6 6M31 23l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  note: '<svg viewBox="0 0 40 40"><rect x="8" y="3" width="25" height="34" rx="3" fill="#c0392b"/><rect x="8" y="3" width="5" height="34" fill="#8e2a1f"/><rect x="16" y="10" width="13" height="3" rx="1" fill="#fff" opacity=".85"/><rect x="16" y="16" width="13" height="3" rx="1" fill="#fff" opacity=".85"/></svg>',
  sp: '<svg viewBox="0 0 40 40"><path d="M20 4v30M11 36h18M6 11h28" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M1 24l6-12 6 12a6 5 0 0 1-12 0zM27 24l6-12 6 12a6 5 0 0 1-12 0z" fill="var(--yel)" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
};
// ===== ホーム =====
function header(fid, inner) {
  const tabs = [...FIELDS, 'past', FB ? 'rank' : 'rec'].map(id => `<a href="#${id}" ${id === fid ? 'aria-current="page"' : ''}>${F[id] ? `${F[id].no}<span class="zz">章</span>` : TABN[id]}</a>`).join('');
  return `<header class="hd"><div class="wrap"><nav class="tabs" aria-label="章の切り替え">${tabs}</nav>${inner}</div></header>`;
}
function renderHome(fid) {
  const f = F[fid];
  const tot = f.items.length, sol = solvedIn(f.items), p = tot ? sol / tot : 0;
  const md = (act, icon, name, sub, wide) => `<button class="mode${wide ? ' wide' : ''}" data-act="${act}">${icon}<span><b>${name}</b><small>${sub}</small></span></button>`;
  const ks = ['全部', ...KINDS.filter(k => f.items.some(i => i.k === k))]; if (!ks.includes(kindF)) kindF = '全部';
  const L = EXP[fid], ic = k => `<span class="bi">${bench(fid, LIM).replace('0 0 80 150', '0 14 80 116')}</span>`, cs = cardsOf(fid), due = dueCards(cs).length, fresh = cs.filter(c => !S.cd[c.id]).length;
  const units = f.units.map((u, k) => {
    const its = kindF === '全部' ? u.items : u.items.filter(i => i.k === kindF);
    const s = solvedIn(its), n = its.length;
    return `<button class="unit" data-act="unit" data-u="${u.id}" ${n ? '' : 'disabled style="opacity:.45"'}>${meter(n ? s / n : 0, k + 1)}<b>${u.name}</b><small>${s} / ${n}</small></button>`;
  }).join('');
  const wr = wrongIn(fid).length;
  app.innerHTML = header(fid, `<h1 class="ttl t2">${f.title}</h1>
    <div class="rank"><b>${rankName()}</b><span>正解済み ${sol} / ${tot}問</span></div>
    <div class="bar"><i style="width:${(rankP() * 100).toFixed(1)}%"></i></div>
    <a class="est" href="#past"><span>いまの推定点</span><b>${(() => { const e = estimate(); est0 = e.t; return Math.round(e.t); })()}点</b></a>
    <button class="cta" data-act="mix">${ks.slice(1).join('・')}ミックス10問</button>`) +
    `<main class="wrap">
    <h2 class="sh1">${f.title === 'プログラミング' ? 'プログラミングの実験' : 'この章の実験'}</h2><div class="modes"><button class="mode wide big1" data-act="xg" data-k="my">${ic()}<span><b>${L.my[0]}</b><small>${L.my[1]}${best('my_' + fid) ? `　最高 ${best('my_' + fid)}点` : ''}</small></span></button>
      ${L.play.map(p => `<button class="mode${L.sh || L.bug ? '' : ' wide'}" data-act="xl" data-k="${p[0]}">${PIC[p[0]]}<span><b>${p[1]}</b><small>${p[2]}</small></span></button>`).join('')}${L.sh ? `<button class="mode half" data-act="xg" data-k="sh">${PIC.sh}<span><b>${L.sh[0]}</b><small>${best('sh_' + fid) ? `最高 ${best('sh_' + fid)}点` : L.sh[1]}</small></span></button>` : ''}${L.bug ? `<button class="mode half" data-act="xg" data-k="bug">${PIC.bug}<span><b>${L.bug[0]}</b><small>${best('bug') ? `最高 ${best('bug')}点` : L.bug[1]}</small></span></button>` : ''}</div>
    <h2 class="sh1">覚える・解く</h2><div class="modes">
      ${md('cards', IC.card, '暗記カード', due ? `今日の復習 ${due}枚` : fresh ? `まだ見ていない ${fresh}枚` : '今日の分は終わりました')}
      ${md('sp', IC.sp, f.special.name, f.special.sub)}
      ${f.chains.length ? md('chains', IC.steps, '誘導ラン', `完走 ${f.chains.filter(c => S.chd[c.id]).length} / ${f.chains.length}`) : ''}
      ${f.kt.length ? md('kts', IC.kt, '共テラン', `大問${f.kt.length}題・各25点`) : ''}
      ${f.items.some(i => i.k === '計算') ? md('calcrun', IC.calc, '計算ラン', '数値は毎回変わる') : ''}
      ${md('fig', IC.graph, '図とコード', '読み取って答える')}
      ${md('attack', IC.clock, '60秒アタック', `最高 ${S.b60[fid] || 0}問`)}
      ${md('notes', IC.note, '暗記ノート', '赤シートで覚える')}
    </div>
    <div class="shead"><h2>単元の棚</h2><div class="chips" role="group" aria-label="問題の種類">${ks.map(k => `<button data-act="kind" data-k="${k}" aria-pressed="${k === kindF}">${k}</button>`).join('')}</div></div>
    <div class="shelf">${units}</div>
    <button class="review" data-act="review" ${wr ? '' : 'disabled'}>${wr ? `間違えた${wr}問を復習する` : '間違えた問題はまだありません'}</button>${mockBtn()}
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
    <div class="ex">${ok ? '' : `<p>正解は「${M(c.c[c.ans])}」</p>`}${c.e ? `<p>${M(c.e)}</p>` : ''}</div>
    <button class="cta" data-act="next">${sess.i + 1 >= sess.items.length ? '結果を見る' : '次へ'}</button></div></div>`;
  document.querySelector('.sheet .cta').focus({ preventScroll: true });
}
function renderResult() {
  const n = sess.res.length, ok = sess.res.filter(r => r.ok).length;
  const miss = sess.res.filter(r => !r.ok);
  view = { type: 'result' };
  app.innerHTML = qbar(`<button data-act="home">戻る</button>`, `<div class="bar"><i style="width:100%"></i></div>`, `<span class="pt">${sess.score}点</span>`) +
    `<main class="wrap"><p class="meta">${esc(sess.title)}</p><div class="big">${ok} / ${n}</div><p>${ok === n ? '全問正解です。' : `正解 ${ok}問。間違えた問題は下にまとめています${sess.noRec ? '' : '（復習リストにも入っています）'}。`}</p>${estLine()}
    ${miss.map((r, k) => `<div class="miss"><div class="qq">${M(r.c.q)}</div>${r.c.run ? `<details class="dts"><summary>プログラムを見る</summary>${r.c.fig}<button class="ghost tolab" data-act="tolab" data-i="${sess.res.indexOf(r)}">プログラミング工房で1行ずつ動かす</button></details>` : ''}<p>正解：${M(r.c.c[r.c.ans])}</p>${r.c.e ? `<p style="color:var(--mut)">${M(r.c.e)}</p>` : ''}</div>`).join('')}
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
    `<main class="wrap"><p class="meta">共通テスト「情報Ⅰ」のように、会話文や資料を読んで答える大問を、時間を計って解きます。設定文・図・データを読み、小問すべてに答えてから「採点する」。時間切れになると、その時点で採点します。</p>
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
    `<main class="wrap"><p class="meta">${b.mock ? b.title : `共テラン・${F[sess.fid].name}`}（${total}点・${Math.round((b.time || 900) / 60)}分）</p>
    <div class="card"><h2>${M(b.title)}</h2><div>${M(b.intro)}</div>${b.fig ? `<div class="fig" style="background:var(--bg)">${b.fig}</div>` : ''}${tbl}</div>
    ${b.qs.map((q, j) => `${q.pre || ''}<section class="ktq" id="ktq${j}"><p class="ktn">${q.k || '問' + (j + 1)}<small>（${q.pt}点）</small></p><div class="qt">${M(q.q.replace(/^問\s*\d+\s*/, ''))}</div>${q.fig ? `<div class="fig">${q.fig}</div>` : ''}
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
  res.forEach((ok, j) => record(b.qs[j].rid || b.id + '-q' + (j + 1), ok));
  const prev = S.kt[b.id];
  S.kt[b.id] = Math.max(prev == null ? -1 : prev, score); if (b.yoso) yosoMark(b, res); save();
  const used = Math.min((Date.now() - s.t0) / 1000, b.time || 900);
  sess = { ...s, kind: 'kt-end' };
  view = { type: 'result' };
  app.innerHTML = qbar(`<button data-act="${b.mock ? 'home' : 'kts'}">戻る</button>`, `<div class="bar"><i style="width:${score / total * 100}%"></i></div>`, `<span class="pt">${score}点</span>`) +
    `<main class="wrap"><p class="meta">${b.mock ? '' : '共テラン・'}${M(b.title)}</p><div class="big">${score} / ${total}点</div>
    <p>${timeUp ? '時間切れです。' : ''}かかった時間 ${mmss(used)}。${prev != null && prev >= 0 ? (score > prev ? '自己ベストを更新しました。' : `自己ベストは ${prev}点です。`) : ''}</p>${b.yoso ? yosoSum(b, res) : ''}${estLine()}
    ${b.qs.map((q, j) => `<div class="miss">${q.hd ? `<h2 class="sec">${q.hd}</h2>` : ''}<div class="qq">${q.k || '問' + (j + 1)}　<span class="${res[j] ? 'okc' : 'ngc'}">${res[j] ? '○' : '×'}</span>　<small>（${q.pt}点）</small></div>
      <p>あなた：${s.ans[j] >= 0 ? MARU[s.ans[j]] + ' ' + M(q.c[s.ans[j]]) : '未解答'}<br>正解：${MARU[q.a]} ${M(q.c[q.a])}</p><p style="color:var(--mut)">${M(q.e)}</p></div>`).join('')}
    <div class="two-b"><button class="ghost" data-act="${b.mock ? 'home' : 'kts'}">${b.mock ? '戻る' : 'ほかの大問'}</button><button class="cta" data-act="${b.yoso ? 'ym' : b.mock ? 'mock' : 'kt'}" data-id="${b.id}">${b.yoso ? 'もう一度' : b.mock ? '別の組合せで' : 'もう一度'}</button></div></main>`;
  window.scrollTo(0, 0);
}

// ===== 誘導ラン =====
const LAB = 'アイウエオカキクケコサシスセソタチツテト';
function renderChainList(fid) {
  const f = F[fid];
  view = { type: 'list' };
  app.innerHTML = qbar(`<button data-act="home">戻る</button>`, `<b style="flex:1">誘導ラン</b>`, '') +
    `<main class="wrap"><p class="meta">設定文を読んで空欄（ア）（イ）…を順に埋めます。前の空欄の答えが次で使えるように画面に残ります。</p>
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
    <h3>${ok ? '正解　+10pt' : '不正解'}</h3><div class="ex">${ok ? '' : `<p>正解は「${M(cur.c[cur.ans])}」</p>`}${cur.e ? `<p>${M(cur.e)}</p>` : ''}</div>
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
    <div class="card"><ul class="ans" style="margin:0">${c.steps.map((st, k) => `<li><b>（${LAB[k]}）</b><span>${M(s.done[k].a)}</span><span class="${s.done[k].ok ? 'o' : 'x'}">${s.done[k].ok ? '○' : '×'}</span></li>`).join('')}</ul></div>
    <div class="two-b"><button class="ghost" data-act="chains">ほかの大問</button><button class="cta" data-act="chain" data-id="${c.id}">もう一度</button></div></main>`;
  window.scrollTo(0, 0);
}

// ===== 60秒アタック =====
function startAttack() {
  const fid = curF();
  const pool = F[fid].items.filter(i => (i.k === '暗記' || i.k === '計算') && !i.fig);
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
    `<main class="wrap"><p class="meta">60秒アタック・${F[s.fid].name}</p><div class="big">${s.okN}問</div><p>${best ? '自己ベストを更新しました。' : `自己ベストは ${prev}問です。`}（解答 ${s.n}問）</p>${estLine()}
    ${s.miss.map(c => `<div class="miss"><div class="qq">${M(c.q)}</div><p>正解：${M(c.c[c.ans])}</p>${c.e ? `<p style="color:var(--mut)">${M(c.e)}</p>` : ''}</div>`).join('')}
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
    <button class="cta" data-act="ntestall" style="margin-bottom:40px">全部からテスト（10問）</button></main>`;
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
    return { note: mix({ q: `「${r[0]}」に当てはまるものは？`, c: [r[1], ...others], ans: 0, e: '' }), noteTitle: nt.title.replace(/\$/g, ''), f: fid };
  });
}

// ===== 暗記カード：忘れる頃にもう一度出す =====
// S.cd[カードID] = [段階, 次に出す日（日数）, 更新時刻]。覚えた→1・3・7・16・35日後、まだ→その場でもう一度
const GAP = [0, 1, 3, 7, 16, 35];
const dayNo = () => Math.floor((Date.now() + 9 * 3600e3) / 864e5);
const cardsOf = fid => F[fid].notes.flatMap(n => n.rows.map((r, k) => ({ id: `${fid}-${n.id}-${k}`, n, r })));
const allCards = () => FIELDS.flatMap(cardsOf);
const dueCards = cs => cs.filter(c => S.cd[c.id] && S.cd[c.id][1] <= dayNo());
const learned = cs => cs.filter(c => S.cd[c.id] && S.cd[c.id][0] >= 2).length;
let cdir = false;
function startCards(fid) {
  const cs = cardsOf(fid), due = R.shuffle(dueCards(cs)), fresh = cs.filter(c => !S.cd[c.id]);
  let q = [...due, ...fresh.slice(0, Math.max(0, 12 - due.length))].slice(0, 20), extra = false;
  if (!q.length) { q = R.shuffle(cs).slice(0, 12); extra = true; }
  sess = { kind: 'card', fid, q, n: q.length, ok: 0, miss: new Set(), extra, open: false, back: fid };
  renderCard();
}
function renderCard() {
  const s = sess, c = s.q[0];
  if (!c) return renderCardEnd();
  const [a, b] = cdir ? [c.r[1], c.r[0]] : c.r;
  view = { type: 'card' };
  app.innerHTML = qbar(`<button data-act="quit">やめる</button>`, `<div class="bar"><i style="width:${s.ok / s.n * 100}%"></i></div>`, `<span class="pt">残り${s.q.length}</span>`) +
    `<main class="wrap"><p class="meta">${esc(c.n.title)}</p>
    <button class="fcard" data-act="cflip" ${s.open ? 'disabled' : ''}><span>${a}</span>${s.open ? `<span class="an">${b}</span>` : '<small>頭の中で答えてから、押して確かめる</small>'}</button>
    ${s.open ? '<div class="two-b" style="margin:0"><button class="ghost" data-act="cng">まだ</button><button class="cta" data-act="cok">覚えた</button></div>' : '<button class="cta" data-act="cflip">答えを見る</button>'}
    <p class="foot">${s.extra ? '今日の復習は終わっています。これは自由練習なので、次に出る日は変わりません。' : '「覚えた」は1日・3日・7日・16日・35日後にまた出ます。「まだ」は、この回のうちにもう一度出ます。'}<br><button class="link" data-act="cdir">${cdir ? '用語 → 意味' : '意味 → 用語'} の向きで出題中（押すと逆にする）</button></p></main>`;
}
function cardAns(ok) {
  const s = sess, c = s.q.shift(); s.open = false;
  if (ok) {
    s.ok++;
    if (!s.extra) { const lv = s.miss.has(c.id) ? 1 : Math.min(5, ((S.cd[c.id] || [0])[0] || 0) + 1); S.cd[c.id] = [lv, dayNo() + GAP[lv], Date.now()]; gain(2); }
  } else {
    s.miss.add(c.id); s.q.splice(Math.min(3, s.q.length), 0, c);
    if (!s.extra) S.cd[c.id] = [0, dayNo(), Date.now()];
  }
  if (!s.extra) { const d = today(); S.days[d] = (S.days[d] || 0) + 1; save(); }
  renderCard();
}
function renderCardEnd() {
  const s = sess, cs = cardsOf(s.fid);
  view = { type: 'result' };
  app.innerHTML = qbar(`<button data-act="home">戻る</button>`, `<div class="bar"><i style="width:100%"></i></div>`, '') +
    `<main class="wrap"><p class="meta">暗記カード・${F[s.fid].name}</p><div class="big">${s.n}枚</div><p>${s.miss.size ? `${s.miss.size}枚は一度つまずきました。明日また出ます。` : 'すべて一度で答えられました。'}</p>
    <p>定着したカード（2回以上続けて覚えたもの）　<b>${learned(cs)} / ${cs.length}</b></p>
    <div class="two-b"><button class="ghost" data-act="home">章に戻る</button><button class="cta" data-act="cards">次のカード</button></div></main>`;
  window.scrollTo(0, 0);
}

// ===== 実験室：HTMLとCSS／共通テスト風プログラム =====
const SAMP = {
  html: [['見出しとリンク', '<style>\nh1 { color: navy; }\np { color: dimgray; }\n</style>\n\n<h1>図書館だより</h1>\n<h2>今月の新着</h2>\n<p>物語と科学の本が<br>入りました。</p>\n<p><a href="#">一覧</a></p>'],
    ['余白の違い', '<style>\nbody { background-color: ivory; }\n.a { border: solid 2px; padding: 24px; }\n.b { border: solid 2px; margin: 24px; }\n</style>\n\n<p class="a">padding：線の内側の余白</p>\n<p class="b">margin：線の外側の余白</p>'],
    ['読みにくい配色', '<style>\nbody { background-color: white; }\np { color: lightyellow; }\n</style>\n\n<h1>どこを直す？</h1>\n<p>この文を読めるように、色を直してみましょう。</p>']],
  prog: [['最大値', 'Data = [62, 85, 47, 91, 70]\nsaidai = Data[0]\ni を 1 から 要素数(Data)-1 まで 1 ずつ増やしながら繰り返す:\n  もし Data[i] > saidai ならば:\n    saidai = Data[i]\n表示する("最大値は ", saidai)'],
    ['2進法にする', 'n = 13\nketa = ""\nn > 0 の間繰り返す:\n  もし n % 2 == 1 ならば:\n    keta = "1" + keta\n  そうでなければ:\n    keta = "0" + keta\n  n = n ÷ 2\n表示する(keta)'],
    ['二分探索', 'A = [3, 8, 12, 17, 25, 31, 44]\natai = 31\nhidari = 0\nmigi = 要素数(A) - 1\nhidari <= migi の間繰り返す:\n  aida = (hidari + migi) ÷ 2\n  もし A[aida] == atai ならば:\n    表示する("添字", aida, "で発見")\n    break\n  そうでなくもし A[aida] < atai ならば:\n    hidari = aida + 1\n  そうでなければ:\n    migi = aida - 1'],
    ['さいころの試行', '# 6が出る割合は、回数を増やすと1/6に近づく\nkaisu = 600\nk = 0\ni を 1 から kaisu まで 1 ずつ増やしながら繰り返す:\n  me = 乱数(1, 6)\n  もし me == 6 ならば:\n    k = k + 1\n表示する("6が出た割合 ", k / kaisu)'],
    ['並べ替え', 'A = [5, 3, 8, 1]\nk = 要素数(A)\ni を 0 から k-2 まで 1 ずつ増やしながら繰り返す:\n  j を 0 から k-2-i まで 1 ずつ増やしながら繰り返す:\n    もし A[j] > A[j+1] ならば:\n      tmp = A[j]\n      A[j] = A[j+1]\n      A[j+1] = tmp\n表示する(A)']]
};
let labT = 'html', P = null, labTm = 0, bits = 65;
const labSrc = () => (S.pg[labT] || [SAMP[labT][0][1]])[0];
function labSave() { const t = document.getElementById('lta'); if (t && t.value !== labSrc()) { S.pg[labT] = [t.value.slice(0, 4000), Date.now()]; save(); } }
// 実験室は章ごとに置く。章の画面のタイルから開く
const EXP = JOHO.lab, best = k => S.lb[k] || 0;
const setBest = (k, v) => { const nb = v > best(k); if (nb) { S.lb[k] = v; } return nb; };
const LEAD = { html: '左に書いたものが、下にどう表示されるかを確かめます。', prog: '共通テストと同じ書き方で動きます。1行ずつ実行して、変数の中身を追えます。', bit: '', cpu: '', data: '', code: '' };
function renderLab() {
  view = { type: 'lab' };
  const fid = curF(), pl = EXP[fid].play.find(x => x[0] === labT), h = labT === 'html', T = SAMP[labT];
  const top = qbar(`<button data-act="xls">戻る</button>`, `<b style="flex:1">${pl[1]}（自由）</b>`, '');
  if (!T) { app.innerHTML = top + `<main class="wrap" style="padding-top:14px"><div id="bitv"></div></main>`; window.scrollTo(0, 0); if (labT === 'data') return dataLab(); if (labT === 'bit') return bitView(); if (labT === 'code') return codeView(); if (!cpuS) cpuLoad(0); return cpuView(); }
  app.innerHTML = top + `<main class="wrap"><p class="tag" style="margin-top:14px">${LEAD[labT].replace('左に', '')}</p>
    <div class="smp">${SAMP[labT].map((x, i) => `<button data-act="labs" data-i="${i}">${x[0]}</button>`).join('')}</div>
    <textarea id="lta" class="labta" aria-label="${h ? 'HTMLとCSS' : 'プログラム'}" spellcheck="false" autocapitalize="off" autocorrect="off" maxlength="4000"></textarea>
    ${h ? '<h2 class="sec">表示</h2><iframe id="lpv" class="lpv" sandbox="" title="HTMLの表示結果"></iframe>' : '<div id="lbtn"></div><div id="lout"></div>'}
    ${h ? '<details class="dt dts"><summary>試してみること</summary><ul><li>見出しの h2 を h1 や h6 に変えると、大きさはどうなるか。</li><li>改行のタグを消すと、文はどうつながるか。</li><li>color の値を <code>#FF0000</code> や <code>#FFFF00</code> に変えると、何色になるか。</li></ul></details>'
      : '<details class="dt dts"><summary>書き方</summary><ul><li>代入は <code>x = 3</code>、配列は <code>A = [1, 2, 3]</code>（添字は0から。最初の行に <code># 添字は1から</code> と書くと1から）</li><li><code>÷</code> は商の整数部分、<code>%</code> は余り、<code>**</code> はべき乗</li><li>くらべる記号は <code>==</code> <code>!=</code> <code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code>、つなぐ言葉は <code>and</code> <code>or</code> <code>not</code></li><li>「もし」や「繰り返す」の中は、行の始まりを字下げする</li><li>使える関数：<code>表示する()</code> <code>要素数()</code> <code>整数()</code> <code>乱数()</code></li></ul></details>'}
    <p class="foot"><span id="sync">${syncText()}</span></p></main>`;
  const t = document.getElementById('lta'); t.value = labSrc();
  t.addEventListener('input', () => { P = null; clearTimeout(labTm); labTm = setTimeout(() => { labSave(); labView(); }, 500); });
  labView(); window.scrollTo(0, 0);
}
// ===== 工房：次の操作を選んで完成させる =====
const spKey = i => `sp_${labT}_${i}`;
function spList() {
  sess = null; view = { type: 'list' }; const L = EXP.steps[labT], n = EXP[curF()].play.find(x => x[0] === labT)[1], done = L.filter((_, i) => best(spKey(i))).length, nx = Math.max(0, L.findIndex((_, i) => !best(spKey(i))));
  app.innerHTML = qbar('<button data-act="home">戻る</button>', `<b style="flex:1">${n}</b>`, `<span class="pt">${done} / ${L.length}</span>`) + `<main class="wrap"><p class="meta">次にすることを3つから選んで、1手ずつ完成させます。まちがえても、理由を見てすぐ選び直せます。</p><button class="cta" data-act="xsp" data-i="${nx}">「${L[nx].t}」を${done === L.length ? 'もう一度' : '始める'}</button>
    <div class="list">${L.map((t, i) => { const b = best(spKey(i)); return `<button class="item" data-act="xsp" data-i="${i}"><b>${t.t}</b><small>${t.g}　<strong>${b === 2 ? '✓ 一発で完成' : b ? '✓ 完成' : ''}</strong></small></button>`; }).join('')}</div>
    <button class="ghost" style="width:100%;margin-bottom:40px" data-act="xfr">自由に動かしてみる</button></main>`; window.scrollTo(0, 0);
}
function spStart(i) { sess = { kind: 'game', g: 'sp', i, k: 0, miss: 0, done: false, log: [] }; spSkip(); spDraw(); window.scrollTo(0, 0); }
const spT = () => EXP.steps[labT][sess.i], spCode = () => labT === 'prog' || labT === 'html';
function spSkip() { const s = spT().s; while (sess.k < s.length && typeof s[sess.k] === 'string') sess.log.push(s[sess.k++]); }
function spPanel() {
  const g = sess, t = spT();
  if (spCode()) { const src = g.log.join('\n'); return (g.log.length ? (labT === 'prog' ? PROG.html(src) : `<div class="code"><ol>${g.log.map(l => `<li>${esc(l)}</li>`).join('')}</ol></div>`) : '') + (labT === 'html' ? '<p class="tag">いまの表示</p><iframe id="lpv" class="lpv sm" sandbox="" title="いまの表示"></iframe>' : ''); }
  return g.log.length ? `<ol class="spl">${g.log.map(l => `<li><b>${esc(l[0])}</b><span>${esc(l[1])}</span></li>`).join('')}</ol>` : '';
}
function spDraw(msg) {
  const g = sess, t = spT(), all = t.s.filter(x => typeof x !== 'string').length, at = t.s.slice(0, g.k).filter(x => typeof x !== 'string').length, end = g.k >= t.s.length;
  view = { type: 'quiz' }; g.done = false;
  if (!end && !g.o) { g.o = R.shuffle([0, 1, 2]); g.bad = {}; }
  const y = window.scrollY;
  app.innerHTML = qbar('<button data-act="xls">一覧へ</button>', `<div class="bar"><i style="width:${at / all * 100}%"></i></div>`, `<span class="pt">${at} / ${all}</span>`) + `<main class="wrap"><p class="meta">${t.t}</p><p class="shq spg">${t.g}</p>${spPanel()}${msg || ''}${end ? spEnd() : `<h2 class="qt spn">${spCode() ? `次に書く${labT === 'prog' ? '1行' : 'もの'}は？` : at ? '次の操作は？' : '最初の操作は？'}</h2><div class="ch">${g.o.map(j => `<button data-act="xsc" data-i="${j}" ${g.bad[j] ? 'disabled class="ng"' : ''}>${spCode() ? `<code>${esc(t.s[g.k][0][j].trim())}</code>` : esc(t.s[g.k][0][j])}</button>`).join('')}</div>`}</main>`;
  const v = document.getElementById('lpv'); if (v) v.srcdoc = `<meta name="viewport" content="width=device-width"><style>body{font-family:sans-serif;line-height:1.6;margin:12px;overflow-wrap:anywhere}</style>` + g.log.join('\n');
  window.scrollTo(0, y);
}
function spPick(j) {
  const g = sess, t = spT(), s = t.s[g.k]; if (!s) return;
  if (j) { g.miss++; g.bad[j] = 1; spDraw(`<p class="spm n" role="status"><b>おしい。</b>${esc(s[1])}</p>`); }
  else {
    g.log.push(spCode() ? s[0][0] : [s[0][0], s[2]]); g.k++; g.o = null; spSkip(); spDraw(`<p class="spm y" role="status"><b>そのとおり。</b>${esc(s[1])}</p>`);
    if (g.k >= t.s.length) { const b = best(spKey(g.i)); gain(b ? 4 : 15); setBest(spKey(g.i), g.miss ? 1 : 2); const d = today(); S.days[d] = (S.days[d] || 0) + 1; save(); }
  }
  const m = app.querySelector('.spm'), q = app.querySelector('.spm.n') ? m : app.querySelector('.spe') || m; if (q) q.scrollIntoView({ block: 'center' });
}
function spEnd() {
  const g = sess, L = EXP.steps[labT], n = g.i + 1 < L.length;
  return `<div class="spe"><h2>完成</h2><p>${g.miss ? `選び直しは${g.miss}回でした。` : '一度もまちがえずに完成しました。'}</p>${labT === 'prog' ? `<p class="tag">動かすと、こう表示されます。</p><div class="out">${esc(out1(g.log.join('\n')))}</div>` : ''}</div>
    ${spCode() ? `<button class="ghost" style="width:100%" data-act="xtr">${labT === 'prog' ? '1行ずつ動かして、変数の変化を見る' : '書きかえて、表示の変化を見る'}</button>` : ''}<div class="two-b"><button class="ghost" data-act="${n ? 'xls' : 'home'}">${n ? '一覧へ' : '章に戻る'}</button><button class="cta" data-act="${n ? 'xsp' : 'xls'}" data-i="${g.i + 1}">${n ? '次のお題へ' : '一覧へ'}</button></div>`;
}
function spTry() { const src = sess.log.join('\n'); sess = null; S.pg[labT] = [src, Date.now()]; save(); P = null; renderLab(); }

// ===== 暗号工房 =====
const cdV = () => { try { const o = JSON.parse((S.pg.code || ['{}'])[0]); return { t: String(o.t == null ? 'HELLO KYOTO' : o.t).slice(0, 40), k: Math.min(25, Math.max(0, +o.k || (o.k === 0 ? 0 : 3))), m: Math.min(32, Math.max(2, +o.m || 7)) }; } catch (e) { return { t: 'HELLO KYOTO', k: 3, m: 7 }; } };
const shiftBy = (t, k) => t.toUpperCase().replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + k + 26) % 26 + 65));
const digest = t => { let h = 2166136261; for (const c of t) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13; return (h >>> 0).toString(16).toUpperCase().padStart(8, '0'); };
const pmod = (b, e, n) => { let r = 1; while (e--) r = r * b % n; return r; };
function codeView() {
  const v = cdV();
  document.getElementById('bitv').innerHTML = `<h2 class="sec">1　共通鍵でずらす</h2><p class="tag">アルファベットを、鍵の数だけ後ろへずらす暗号です。送る人と受け取る人が、同じ鍵を使います。</p>
    <label class="fl">送りたい文（英字）<input id="cdt" maxlength="40" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><label class="fl">鍵　<output id="cdo"></output><input id="cdk" type="range" min="0" max="25"></label><div id="cd1"></div>
    <h2 class="sec">2　公開鍵と秘密鍵</h2><p class="tag">2〜32の数を1つ選びます。公開鍵は（3、33）、秘密鍵は（7、33）。どちらも「何乗して、33で割った余り」を計算します。</p><label class="fl">送りたい数　<output id="cmo"></output><input id="cdm" type="range" min="2" max="32"></label><div id="cd2"></div>
    <h2 class="sec">3　改ざんを見つける</h2><p class="tag">文から要約した値（ハッシュ値）をいっしょに送ると、1文字でも変わったことに気づけます。</p><div id="cd3"></div>
    <details class="dt dts" open><summary>試してみること</summary><ul><li>鍵が分からなくても、「全部の鍵で試す」で読めてしまうのはなぜか。</li><li>公開鍵で暗号化した数を、同じ公開鍵で元に戻せるか。</li><li>文の最後に1文字足すと、ハッシュ値は少しだけ変わるか、大きく変わるか。</li></ul></details><p class="foot">仕組みを見るための小さなモデルです。本物の暗号は、鍵もハッシュ値もずっと長くなっています。</p>`;
  const g = i => document.getElementById(i); g('cdt').value = v.t; g('cdk').value = v.k; g('cdm').value = v.m;
  const up = () => {
    const t = g('cdt').value, k = +g('cdk').value, m = +g('cdm').value, c = shiftBy(t, k), e = pmod(m, 3, 33); g('cdo').textContent = k; g('cmo').textContent = m;
    g('cd1').innerHTML = `<table class="note"><tbody><tr><td>送る暗号文</td><td><code>${esc(c) || '　'}</code></td></tr><tr><td>同じ鍵で戻す</td><td><code>${esc(shiftBy(c, -k)) || '　'}</code></td></tr></tbody></table><details class="dts"><summary>鍵を知らない人が、全部の鍵で試す</summary><ol class="brk">${Array.from({ length: 25 }, (_, i) => `<li><code>${esc(shiftBy(c, -i - 1))}</code></li>`).join('')}</ol></details>`;
    g('cd2').innerHTML = `<table class="note"><tbody><tr><td>公開鍵で暗号化</td><td>${m}の3乗を33で割った余り　<b>${e}</b></td></tr><tr><td>秘密鍵で戻す</td><td>${e}の7乗を33で割った余り　<b>${pmod(e, 7, 33)}</b></td></tr><tr><td>公開鍵で戻そうとする</td><td>${e}の3乗を33で割った余り　<b>${pmod(e, 3, 33)}</b>${pmod(e, 3, 33) === m ? '（この数では、たまたま戻る）' : '（戻らない）'}</td></tr></tbody></table>`;
    g('cd3').innerHTML = `<table class="note"><tbody><tr><td>いまの文</td><td><code>${digest(t)}</code></td></tr><tr><td>最後に「A」を足した文</td><td><code>${digest(t + 'A')}</code></td></tr><tr><td>1文字目を変えた文</td><td><code>${digest('Z' + t.slice(1))}</code></td></tr></tbody></table>`;
  };
  up(); for (const i of ['cdt', 'cdk', 'cdm']) g(i).addEventListener('input', () => { up(); clearTimeout(labTm); labTm = setTimeout(() => { S.pg.code = [JSON.stringify({ t: cdNow.t = g('cdt') ? g('cdt').value : cdNow.t, k: cdNow.k = g('cdk') ? +g('cdk').value : cdNow.k, m: cdNow.m = g('cdm') ? +g('cdm').value : cdNow.m }), Date.now()]; save(); }, 400); cdNow.t = g('cdt').value; cdNow.k = +g('cdk').value; cdNow.m = +g('cdm').value; });
}
const cdNow = {};

// ===== 実験ゲーム：謎解き・シフト・バグ取り =====
const LIM = 4;
const BENCH = {
  ch1: n => `<path d="M8 40h24l7 9h33v70H8z" fill="var(--fc)"/><path d="M14 56h52v54H14z" fill="#fff"/><path d="M21 68h38M21 78h38M21 88h24" stroke="#9aa9af" stroke-width="4" stroke-linecap="round"/><path d="M8 62h64v57H8z" fill="var(--fc)" opacity="${.25 + n * .16}"/>`,
  ch2: n => [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${12 + (i % 2) * 30}" y="${22 + (i >> 1) * 25}" width="26" height="21" rx="4" fill="${i < (LIM - n) * 2 ? 'var(--yel)' : 'var(--fc)'}"/>`).join(''),
  ch3: n => `<path d="M8 46h64v70H8z" fill="var(--fc)"/><path d="M8 46l10-16h44l10 16z" fill="var(--fc)" opacity=".6"/>${[0, 1, 2].map(i => `<path d="M${20 + i * 20} 116v8M${20 + i * 20} 22v8" stroke="var(--mut)" stroke-width="6"/>`).join('')}<text x="40" y="96" font-size="42" font-weight="800" text-anchor="middle" fill="#fff">？</text>`,
  ch4: n => `<path d="M40 36v32M40 68L18 100M40 68l22 32" stroke="var(--mut)" stroke-width="4"/><circle cx="40" cy="28" r="14" fill="var(--fc)"/><rect x="27" y="58" width="26" height="20" rx="4" fill="var(--yel)"/><rect x="6" y="96" width="26" height="22" rx="4" fill="var(--fc)"/><rect x="48" y="96" width="26" height="22" rx="4" fill="var(--fc)"/><path d="M35 23l10 10m0-10l-10 10" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  ch5: n => `<path d="M18 22h44L50 44v10H30V44z" fill="var(--mut)"/><rect x="8" y="52" width="64" height="46" rx="8" fill="var(--fc)"/><text x="40" y="86" font-size="32" font-weight="800" text-anchor="middle" fill="#fff">？</text><path d="M32 98h16v16H32z" fill="var(--mut)"/><circle cx="40" cy="121" r="6" fill="var(--yel)"/>`,
  ch6: n => `${[34, 62, 82, 54, 26].map((h, i) => `<rect x="${9 + i * 13}" y="${118 - h}" width="10" height="${h}" rx="2" fill="${i === 2 ? 'var(--yel)' : 'var(--fc)'}"/>`).join('')}<path d="M4 120h72" stroke="var(--mut)" stroke-width="4" stroke-linecap="round"/>`
};
const bench = (fid, n) => `<svg viewBox="0 0 80 150" aria-hidden="true">${BENCH[fid](n)}${Array.from({ length: LIM }, (_, i) => `<circle cx="${19 + i * 14}" cy="140" r="5" fill="${i < n ? 'var(--ok)' : 'none'}" stroke="var(--ok)" stroke-width="2"/>`).join('')}</svg>`;
const gHud = (g, n) => qbar('<button data-act="quit">やめる</button>', `<div class="bar"><i style="width:${g.i / n * 100}%"></i></div>`, `<span class="pt">${g.score}点</span>`);
function gSheet(ok, head, ans, note) {
  const d = document.createElement('div'); d.className = 'sheet ' + (ok ? 'ok' : 'ng'); d.setAttribute('role', 'status');
  d.innerHTML = `<div class="wrap"><h3>${head}</h3><p class="a">${ans}</p><p>${note}</p><button class="cta" data-act="xnx">次へ</button></div>`; app.appendChild(d); d.querySelector('.cta').focus({ preventScroll: true });
}
function gEnd(k, name, big, msg) {
  const g = sess, nb = setBest(k, g.score); save(); view = { type: 'result' };
  app.innerHTML = qbar('<button data-act="home">戻る</button>', '<div class="bar"><i style="width:100%"></i></div>', '') + `<main class="wrap"><p class="meta">${name}</p><div class="big">${big}</div><p>${msg}　${nb ? '自己ベスト更新' : `自己ベスト ${best(k)}点`}</p>${g.miss.length ? `<h2 class="sec">見直すところ</h2>${g.miss.map(m => `<div class="miss"><div class="qq">${m[0]}</div><p>正解：${m[1]}</p><p style="color:var(--mut)">${m[2]}</p></div>`).join('')}` : ''}<div class="two-b"><button class="ghost" data-act="home">棚に戻る</button><button class="cta" data-act="xag">もう一度</button></div></main>`;
  window.scrollTo(0, 0);
}
function gStart(kind) {
  const fid = curF(); sess = { kind: 'game', g: kind, fid, i: 0, score: 0, ok: 0, cb: 0, miss: [], done: false };
  if (kind === 'sh') sess.l = EXP[fid].sh[2](R); if (kind === 'bug') sess.l = R.shuffle(EXP.bugs).slice(0, 5);
  gAsk();
}
function gAsk() { view = { type: 'quiz' }; sess.done = false; ({ my: myAsk, sh: shAsk, bug: bugAsk })[sess.g](); window.scrollTo(0, 0); }
function myAsk() {
  const g = sess, m = EXP[g.fid].my; if (g.i >= 5) return gEnd('my_' + g.fid, m[0], `${g.score}点`, `5件中${g.ok}件を判定。`);
  g.r = m[2](R); g.left = LIM; g.sel = -1; g.used = {};
  app.innerHTML = gHud(g, 5) + `<main class="wrap"><p class="meta">${g.i + 1} / 5　${m[0]}</p><p class="qt">${g.r.q}</p><div class="bn"><div id="bnp">${bench(g.fid, LIM)}</div><ul class="lg" id="lg"><li class="fst">結果はここにたまります。少ない回数で当てるほど高得点です。</li></ul></div>
    <h2 class="sec2">候補</h2><div class="cd ${g.r.cands.every(c => plainLen(c.t) < 9) ? 'c3' : ''}">${g.r.cands.map((c, i) => `<button data-act="xc" data-i="${i}" aria-pressed="false">${c.t}</button>`).join('')}</div>
    <h2 class="sec2">${m[4]}　<small id="lf"></small></h2><div class="ts ${g.r.tests.length > 7 ? 'c4' : ''}">${g.r.tests.map(([n, c], i) => `<button data-act="xt" data-i="${i}">${n}${c > 1 ? `<small>${c}回分</small>` : ''}</button>`).join('')}</div><button class="cta" id="mok" data-act="xok" disabled>${m[3]}</button></main>`;
  myLeft();
}
function myLeft() { const g = sess; document.getElementById('lf').textContent = `残り${g.left}回`; document.getElementById('bnp').innerHTML = bench(g.fid, g.left); app.querySelectorAll('[data-act=xt]').forEach((b, i) => { if (g.used[i] || g.r.tests[i][1] > g.left) b.disabled = true; }); }
function myTest(i) {
  const g = sess; if (g.done || g.used[i] || g.r.tests[i][1] > g.left) return; g.used[i] = 1; g.left -= g.r.tests[i][1];
  const l = document.getElementById('lg'), f = l.querySelector('.fst'); if (f) f.remove(); l.insertAdjacentHTML('beforeend', `<li><b>${g.r.tests[i][0]}</b>${g.r.cands[g.r.ans].r[i]}</li>`); l.scrollTop = 9999; myLeft();
}
function myJudge() {
  const g = sess; if (g.done || g.sel < 0) return; g.done = true; const a = g.r.cands[g.r.ans], ok = g.sel === g.r.ans, p = ok ? 10 + g.left * 3 : 0;
  app.querySelectorAll('[data-act=xc]').forEach((b, i) => { b.disabled = true; if (i === g.r.ans) b.classList.add('ok'); else if (i === g.sel) b.classList.add('ng'); }); app.querySelectorAll('[data-act=xt],#mok').forEach(b => b.disabled = true);
  let note = a.y;
  if (ok) { g.ok++; g.score += p; gain(p / 2); } else {
    const b = g.r.cands[g.sel], d = g.r.tests.map((t, i) => [t[0], a.r[i], b.r[i], g.used[i]]).filter(x => x[1] !== x[2]), u = d.find(x => x[3]) || d[0];
    note += `<br>選んだ「${b.t}」なら、「${u[0]}」は「${u[2]}」になる（正解は「${u[1]}」）。`; g.miss.push([`${g.i + 1}件目　選んだ答え：${b.t}`, a.t, a.y]);
  }
  save(); app.querySelector('.pt').textContent = g.score + '点'; gSheet(ok, ok ? `正解　+${p}点` : '不正解', `正体は「${a.t}」`, note);
}
const DR = { '-1': ['減る', 'M22 4v22M11 16l11 11 11-11'], 0: ['変わらない', 'M8 11h28M8 21h28'], 1: ['増える', 'M22 27V5M11 15L22 4l11 11'] };
const shBar = (a, b) => `<svg class="shb" viewBox="0 0 300 120" aria-hidden="true"><path d="M20 110h260" stroke="var(--mut)" stroke-width="4" stroke-linecap="round"/><rect x="60" y="58" width="64" height="50" rx="4" fill="var(--fc)"/><rect x="176" y="${b == null ? 58 : 58 - b * 28}" width="64" height="${b == null ? 50 : 50 + b * 28}" rx="4" fill="${b == null ? 'none' : 'var(--yel)'}" stroke="var(--mut)" stroke-width="${b == null ? 3 : 0}" stroke-dasharray="6 6"/><text x="92" y="90" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">前</text><text x="208" y="90" text-anchor="middle" fill="${b == null ? 'currentColor' : '#231c00'}" font-size="15" font-weight="800">${b == null ? '？' : '後'}</text></svg>`;
function shAsk() {
  const g = sess, m = EXP[g.fid].sh; if (g.i >= g.l.length) return gEnd('sh_' + g.fid, m[0], `${g.ok} / ${g.l.length}`, `${g.score}点。`);
  const [q, op] = g.l[g.i];
  app.innerHTML = gHud(g, g.l.length) + `<main class="wrap"><p class="meta">${g.i + 1}問目　${m[0]}</p><div class="shq">${q}</div><div id="shv">${shBar()}</div><p class="qt" style="text-align:center">${op}${/[？]$/.test(op) ? '' : `。${m[3]}`}</p><div class="lr">${[-1, 0, 1].map(v => `<button data-act="xs" data-v="${v}"><svg viewBox="0 0 44 32" aria-hidden="true"><path d="${DR[v][1]}" fill="none" stroke="var(--ft)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>${DR[v][0]}</button>`).join('')}</div></main>`;
}
function shPick(v) {
  const g = sess; if (g.done) return; g.done = true; const [q, op, a, y] = g.l[g.i], ok = v === a; document.getElementById('shv').innerHTML = shBar(0, a);
  app.querySelectorAll('[data-act=xs]').forEach(b => { b.disabled = true; if (+b.dataset.v === a) b.classList.add('ok'); else if (+b.dataset.v === v) b.classList.add('ng'); });
  let p = 0; if (ok) { g.cb++; g.ok++; p = 10 + Math.min(g.cb - 1, 5) * 2; g.score += p; gain(p / 4); } else { g.cb = 0; g.miss.push([`${q}<br>${op}`, DR[a][0], y]); }
  save(); app.querySelector('.pt').textContent = g.score + '点'; gSheet(ok, ok ? `正解　+${p}点` : '不正解', `答えは「${DR[a][0]}」`, y);
}
const out1 = s => { try { return PROG.run(s).out.join('\n'); } catch (e) { if (!e.prog) throw e; return '（終わらない・エラーになる）'; } };
function bugAsk() {
  const g = sess; if (g.i >= g.l.length) return gEnd('bug', 'バグ取り', `${g.ok} / ${g.l.length}`, `${g.score}点。`);
  const [n, s, w, o] = g.l[g.i], now = out1(s); g.o = R.shuffle(o.map((x, i) => [x, i === 0]));
  app.innerHTML = gHud(g, g.l.length) + `<main class="wrap"><p class="meta">${g.i + 1}問目　バグ取り</p><p class="qt">「${n}」を表示したいのに、うまくいかない。どこを直す？</p>${PROG.html(s)}<div class="two-l bo"><div><h2 class="sec2">今の表示</h2><div class="out er">${esc(now)}</div></div><div><h2 class="sec2">正しい表示</h2><div class="out">${esc(w)}</div></div></div><div class="ch">${g.o.map((x, i) => `<button data-act="xb" data-i="${i}">${x[0][0]}行目を<br><code>${esc(x[0][1].trim())}</code></button>`).join('')}</div></main>`;
}
function bugPick(i) {
  const g = sess; if (g.done) return; g.done = true; const b0 = g.l[g.i], ok = g.o[i][1], L = b0[1].split('\n'), fx = x => { const a = L.slice(); a[x[0] - 1] = x[1]; return a.join('\n'); };
  app.querySelectorAll('[data-act=xb]').forEach((b, k) => { b.disabled = true; if (g.o[k][1]) b.classList.add('ok'); else if (k === i) b.classList.add('ng'); else b.classList.add('dim'); });
  const a = `${b0[3][0][0]}行目を <code>${esc(b0[3][0][1].trim())}</code>`; let p = 0;
  if (ok) { g.cb++; g.ok++; p = 20 + Math.min(g.cb - 1, 4) * 5; g.score += p; gain(p / 2); } else { g.cb = 0; g.miss.push([`${b0[0]}${PROG.html(b0[1])}`, a, b0[4]]); }
  save(); app.querySelector('.pt').textContent = g.score + '点';
  gSheet(ok, ok ? `正解　+${p}点` : '不正解', a, b0[4] + (ok ? '' : `<br>選んだ直し方だと、表示は「${esc(out1(fx(g.o[i][0]))).replace(/\n/g, '／').slice(0, 40)}」。`));
}
function labAct(act, b) {
  const i = +b.dataset.i;
  if (act === 'xg') gStart(b.dataset.k); else if (act === 'xl') { labT = b.dataset.k; P = null; spList(); }
  else if (act === 'xls') { labSave(); P = null; spList(); } else if (act === 'xfr') { P = null; sess = null; renderLab(); } else if (act === 'xsp') spStart(i); else if (act === 'xsc') spPick(i); else if (act === 'xtr') spTry();
  else if (act === 'xc') { if (!sess.done) { sess.sel = i; app.querySelectorAll('[data-act=xc]').forEach((e, k) => e.setAttribute('aria-pressed', k === i)); document.getElementById('mok').disabled = false; } }
  else if (act === 'xt') myTest(i); else if (act === 'xok') myJudge(); else if (act === 'xs') shPick(+b.dataset.v); else if (act === 'xb') bugPick(i);
  else if (act === 'xnx') { sess.i++; gAsk(); } else if (act === 'xag') gStart(sess.g);
}
/* 棚のガラス器具：章ごとに形が変わり、解いた分だけ中身がたまる */
const VES = ['M30 5h16M33 5v20L12 61q-3 6 4 6h44q7 0 4-6L43 25V5', 'M14 7h48M17 7v54q0 6 6 6h30q6 0 6-6V7', 'M25 5h26M28 5v52a10 10 0 0 0 20 0V5'], VFL = ['M33 5v20L12 61q-3 6 4 6h44q7 0 4-6L43 25V5z', 'M17 7v54q0 6 6 6h30q6 0 6-6V7z', 'M28 5v52a10 10 0 0 0 20 0V5z'];
const LIQ = ['#e0492f', '#f39a3d', '#e3b40c', '#57a639', '#1a9c93', '#2f86d1', '#6c5bd0', '#b04bb5', '#e2608d', '#8a6d3b', '#5b7d87'];
const pic = x => `<svg viewBox="0 0 40 40" aria-hidden="true">${x}</svg>`;
const PIC = {
  html: pic('<rect x="3" y="6" width="34" height="28" rx="4" fill="var(--fc)"/><path d="M14 15l-6 5 6 5M26 15l6 5-6 5M22 13l-4 14" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'),
  prog: pic('<rect x="3" y="5" width="34" height="30" rx="4" fill="#10212b"/><path d="M9 13l6 5-6 5" fill="none" stroke="var(--yel)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 25h11" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'),
  bit: pic([0, 1, 2, 3].map(i => `<rect x="${3 + i * 9}" y="8" width="7" height="24" rx="3.5" fill="var(--fc)"/><circle cx="${6.5 + i * 9}" cy="${i % 2 ? 13 : 27}" r="2.8" fill="${i % 2 ? 'var(--yel)' : '#fff'}"/>`).join('')),
  cpu: pic('<path d="M13 3v34M20 3v34M27 3v34M3 13h34M3 20h34M3 27h34" stroke="var(--mut)" stroke-width="2.4"/><rect x="8" y="8" width="24" height="24" rx="3" fill="var(--fc)"/><rect x="14" y="14" width="12" height="12" rx="2" fill="var(--yel)"/>'),
  code: pic('<path d="M12 18v-6a8 8 0 0 1 16 0v6" fill="none" stroke="var(--mut)" stroke-width="4"/><rect x="6" y="17" width="28" height="20" rx="4" fill="var(--fc)"/><circle cx="20" cy="25" r="3.4" fill="var(--yel)"/><path d="M20 27v5" stroke="var(--yel)" stroke-width="3" stroke-linecap="round"/>'),
  data: pic('<path d="M4 20h32M4 13v14M36 13v14" stroke="var(--mut)" stroke-width="2.6"/><rect x="11" y="11" width="17" height="18" rx="2" fill="var(--fc)"/><path d="M18 11v18" stroke="var(--yel)" stroke-width="3.4"/>'),
  sh: pic('<path d="M4 36h32" stroke="var(--mut)" stroke-width="3" stroke-linecap="round"/><rect x="6" y="20" width="11" height="14" rx="2" fill="var(--fc)"/><rect x="23" y="10" width="11" height="24" rx="2" fill="var(--yel)"/><path d="M8 13l8-8M10 4h7v7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
  bug: pic('<path d="M6 14l7 5M34 14l-7 5M4 25h8M36 25h-8M7 36l7-6M33 36l-7-6M15 8l-4-5M25 8l4-5" stroke="var(--mut)" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="20" cy="24" rx="9" ry="12" fill="var(--fc)"/><circle cx="20" cy="11" r="6" fill="var(--yel)"/><path d="M20 15v20" stroke="#fff" stroke-width="2"/>')
};
function meter(p, k) {
  const on = p >= 1;
  return `<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="35" fill="${on ? 'var(--fc)' : 'var(--bg)'}" stroke="var(--ln)" stroke-width="6"/><circle cx="40" cy="40" r="28" fill="none" stroke="var(--tint2)" stroke-width="7" opacity="${on ? 0 : 1}"/>${p > 0 && !on ? `<circle cx="40" cy="40" r="28" fill="none" stroke="var(--ft)" stroke-width="7" pathLength="100" stroke-dasharray="${(p * 100).toFixed(1)} 100" transform="rotate(-90 40 40)"/>` : ''}<path d="M26 34h14v-8l16 14-16 14v-8H26z" fill="${on ? '#fff' : 'var(--ft)'}"/></svg>`;
}
const RANKS = [[0, '実験見習い'], [300, '実験助手'], [1000, '研究員'], [2500, '主任研究員'], [5000, '准教授'], [9000, '情報の教授']];
const rankI = () => { rollWeek(); return RANKS.findLastIndex(r => S.xp >= r[0]); };
const rankP = () => { const i = Math.max(0, rankI()), n = RANKS[i + 1]; return n ? (S.xp - RANKS[i][0]) / (n[0] - RANKS[i][0]) : 1; };
const CPUS = [['2つの数の和', ['READ A,(10)', 'READ B,(11)', 'ADD A,B', 'WRITE (12),A', 'STOP'], { 10: 2, 11: 7, 12: '' }],
  ['3つの数の和', ['READ A,(10)', 'READ B,(11)', 'ADD A,B', 'READ B,(12)', 'ADD A,B', 'WRITE (13),A', 'STOP'], { 10: 4, 11: 1, 12: 8, 13: '' }],
  ['差の2倍', ['READ A,(10)', 'READ B,(11)', 'SUB A,B', 'WRITE (12),A', 'READ B,(12)', 'ADD A,B', 'WRITE (12),A', 'STOP'], { 10: 9, 11: 3, 12: '' }]];
let cpuS = null, cpuI = 0;
function cpuLoad(i) { cpuI = i; cpuS = CPU.start(CPUS[i][1], CPUS[i][2]); }
function cpuView() {
  const c = cpuS, h = k => c.hot === k ? ' class="hot"' : '', v = x => x === null || x === '' ? '（空）' : esc(x), n = CPUS[cpuI][1].length;
  const now = c.end ? '止まりました。番地の中身がどう変わったか見てみましょう。' : c.ph === 1 ? `①取り出し：番地${c.pc}の命令を、命令レジスタに入れた` : c.ph === 2 ? '②解読：命令の意味を読み取った' : c.n ? `③実行：${c.d.t}` : '「1段進める」を押すと、命令を1つずつ追えます。';
  const row = k => `<tr${h('m' + k)}><td>${k}</td><td><code>${v(c.mem[k])}</code>${+k === c.pc && !c.end ? '　← 次' : ''}</td></tr>`.replace('　← 次', c.ph === 0 && +k === c.pc && !c.end ? '　← 次に取り出す' : '');
  document.getElementById('bitv').innerHTML = `<div class="smp">${CPUS.map((x, i) => `<button data-act="cpul" data-i="${i}" aria-pressed="${i === cpuI}">${x[0]}</button>`).join('')}</div>
    <div class="l3"><button class="cta" data-act="cpus" ${c.end ? 'disabled' : ''}>1段進める</button><button class="ghost" data-act="cpur" ${c.end ? 'disabled' : ''}>最後まで</button><button class="ghost" data-act="cpul" data-i="${cpuI}">はじめに戻す</button></div>
    <p class="now" role="status">${now}</p>
    <h2 class="sec">CPUの中</h2><table class="note cpu"><tbody><tr><td>プログラムカウンタ</td><td><b>${c.pc}</b></td></tr><tr><td>命令レジスタ</td><td><code>${v(c.ir)}</code></td></tr><tr${h('de')}><td>命令解読器</td><td>${v(c.de)}</td></tr><tr${h('A')}><td>レジスタA</td><td><b>${v(c.A)}</b></td></tr><tr${h('B')}><td>レジスタB</td><td><b>${v(c.B)}</b></td></tr></tbody></table>
    <h2 class="sec">主記憶装置（番地と中身）</h2><table class="note cpu mem"><tbody>${Object.keys(c.mem).map(row).join('')}</tbody></table>
    <p class="tag" style="margin:12px 0 40px">学習用に簡単にしたモデルです。ここでは、実行が終わってからカウンタを1つ進めています。</p>`;
}
const DS = [['クラスの得点', '4 5 6 5 7 6 8 5 7 10'], ['飛び抜けた値', '4 5 6 5 7 6 8 5 7 40'], ['まとまった値', '6 6 6 5 7 6 6 6 7 6']];
function dataLab() {
  document.getElementById('bitv').innerHTML = `<p class="meta">数字を空白で区切って入れると、代表値と散らばりを計算します。</p><div class="smp">${DS.map((x, i) => `<button data-act="dset" data-i="${i}">${x[0]}</button>`).join('')}</div>
    <textarea id="dta" class="dta" aria-label="データ" inputmode="decimal" maxlength="600"></textarea><div id="dout"></div>
    <details class="dt dts" open><summary>試してみること</summary><ul><li>最大の値だけを40に変えると、平均と中央値のどちらが大きく動くか。</li><li>全員に3を足すと、標準偏差と偏差値はどうなるか。</li><li>全員を2倍にすると、分散は何倍になるか。</li></ul></details><p class="foot"><span id="sync">${syncText()}</span></p>`;
  const t = document.getElementById('dta'); t.value = (S.pg.data || [DS[0][1]])[0];
  t.addEventListener('input', () => { clearTimeout(labTm); labTm = setTimeout(() => { S.pg.data = [t.value, Date.now()]; save(); dataView(); }, 400); });
  dataView();
}
function dataView() {
  const el = document.getElementById('dout'), raw = document.getElementById('dta').value.normalize('NFKC'), a = (raw.match(/-?\d+(\.\d+)?/g) || []).map(Number).slice(0, 100), n = a.length, f = x => String(+x.toFixed(2)).replace('-', '−');
  if (n < 4) { el.innerHTML = '<p class="now">数字を4つ以上入れてください。</p>'; return; }
  const s = a.slice().sort((x, y) => x - y), md = b => b.length % 2 ? b[b.length >> 1] : (b[b.length / 2 - 1] + b[b.length / 2]) / 2, h = n >> 1, q1 = md(s.slice(0, h)), q2 = md(s), q3 = md(s.slice(n - h)), av = a.reduce((x, y) => x + y) / n, va = a.reduce((x, y) => x + (y - av) ** 2, 0) / n, sd = Math.sqrt(va);
  const ct = {}; a.forEach(x => ct[x] = (ct[x] || 0) + 1); const mx = Math.max(...Object.values(ct)), mo = mx > 1 ? Object.keys(ct).filter(k => ct[k] === mx).map(Number).sort((x, y) => x - y).map(f).join('、') : 'なし（すべて1回）', out = s.filter(x => x < q1 - 1.5 * (q3 - q1) || x > q3 + 1.5 * (q3 - q1));
  const X = v => 16 + (s[n - 1] === s[0] ? 150 : (v - s[0]) / (s[n - 1] - s[0]) * 300);
  el.innerHTML = `<div class="fig"><svg viewBox="0 0 332 92" role="img" aria-label="箱ひげ図"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M${X(s[0])} 34H${X(q1)}M${X(q3)} 34H${X(s[n - 1])}M${X(s[0])} 26v16M${X(s[n - 1])} 26v16"/><rect x="${X(q1)}" y="18" width="${Math.max(1, X(q3) - X(q1))}" height="32" fill="var(--tint2)"/><path d="M${X(q2)} 18v32" stroke-width="3.6"/></g><path d="M${X(av) - 5} 29l10 10m0-10l-10 10" stroke="var(--red)" stroke-width="2.6"/><text x="16" y="70" font-size="12" fill="currentColor">最小 ${f(s[0])}</text><text x="316" y="70" font-size="12" text-anchor="end" fill="currentColor">最大 ${f(s[n - 1])}</text><text x="166" y="87" font-size="12" text-anchor="middle" fill="currentColor">太い線が中央値、×が平均値</text></svg></div>
    <table class="note"><tbody>${[['個数', n], ['平均値', f(av)], ['中央値', f(q2)], ['最頻値', mo], ['第1・第3四分位数', `${f(q1)}・${f(q3)}`], ['四分位範囲', f(q3 - q1)], ['分散', f(va)], ['標準偏差', f(sd)], ['外れ値の目安', out.length ? out.map(f).join('、') : 'なし']].map(x => `<tr><td>${x[0]}</td><td><b>${x[1]}</b></td></tr>`).join('')}</tbody></table>
    <details class="dt"><summary>1人ずつの偏差値</summary><table class="note"><thead><tr><th>値（偏差）</th><th>偏差値</th></tr></thead><tbody>${a.map(x => `<tr><td>${f(x)}（${f(x - av)}）</td><td>${sd ? f((x - av) / sd * 10 + 50) : '50（全員同じ値）'}</td></tr>`).join('')}</tbody></table></details>
    <p class="tag">四分位数は中央値で前後に分ける高校数学の方法、外れ値の目安は箱の端から四分位範囲の1.5倍より外、としています。</p>`;
}
// ===== 通し模試：大問4つ・100点・60分 =====
function startMock() {
  const pk = ids => R.pick(ids.flatMap(i => F[i] ? F[i].kt : [])), bs = [pk(['ch1', 'ch3']), pk(['ch2', 'ch4']), pk(['ch5']), pk(['ch6'])];
  const tb = b => b.table ? `<div class="scroll"><table class="ktt"><thead><tr>${b.table.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(x => `<tr>${x.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  const b = { id: 'mock', mock: true, title: '通し模試', time: 3600, intro: '大問4つ、100点満点、60分です。どの大問から解いてもかまいません。', qs: bs.flatMap((x, k) => x.qs.map((q, i) => ({ ...q, rid: `${x.id}-q${i + 1}`, pre: i ? '' : `<div class="card"><h2>第${k + 1}問　${x.title}</h2><div>${x.intro}</div>${x.fig ? `<div class="fig" style="background:var(--bg)">${x.fig}</div>` : ''}${tb(x)}</div>` }))) };
  sess = { kind: 'kt', b, fid: FIELDS[0], ans: b.qs.map(() => -1), t0: Date.now(), end: Date.now() + 3600e3, timer: 0, back: FIELDS[0] };
  sess.timer = setInterval(ktTick, 250); renderKt();
}
const mockBtn = () => `<button class="review" data-act="mock">通し模試　100点・60分${S.kt.mock >= 0 ? `　最高 ${S.kt.mock}点` : ''}</button>`;
function bitView(k) {
  const b = bits.toString(2).padStart(8, '0'), hx = bits.toString(16).toUpperCase().padStart(2, '0'), sg = bits > 127 ? bits - 256 : bits, inv = 255 - bits, neg = (256 - bits) % 256, g = (n) => n.toString(2).padStart(8, '0').replace(/(.{4})/, '$1 ');
  const ch = bits > 32 && bits < 127 ? String.fromCharCode(bits) : bits === 32 ? '空白' : 'なし（制御文字など）', m = x => String(x).replace('-', '−');
  document.getElementById('bitv').innerHTML = `<p class="meta">押すと0と1が切り替わります。上の数字は、そのけたの重みです。</p>
    <div class="bits">${[...b].map((c, i) => `<button data-act="bit" data-i="${i}" aria-pressed="${c === '1'}" aria-label="${2 ** (7 - i)}の位"><small>${2 ** (7 - i)}</small><b>${c}</b></button>`).join('')}</div>
    <div class="l3"><button class="ghost" data-act="bitop" data-k="-1">1を引く</button><button class="ghost" data-act="bitop" data-k="1">1を足す</button><button class="ghost" data-act="bitop" data-k="n">2の補数</button></div>
    <table class="note"><tbody><tr><td>符号なしの10進数</td><td><b>${bits}</b>　${[...b].map((c, i) => +c ? 2 ** (7 - i) : 0).filter(Boolean).join('＋') || '0'}</td></tr>
    <tr><td>2の補数で読むと</td><td><b>${m(sg)}</b>${bits > 127 ? `　${bits}−256` : ''}</td></tr>
    <tr><td>16進数</td><td><b>${hx}</b>　${b.slice(0, 4)}→${hx[0]}、${b.slice(4)}→${hx[1]}</td></tr><tr><td>ASCIIの文字</td><td><b>${esc(ch)}</b></td></tr>
    <tr><td>正負を入れかえる</td><td>反転 ${g(inv)}<br>＋1で ${g(neg)}</td></tr></tbody></table>
    <details class="dt dts" open><summary>試してみること</summary><ul><li>1111 1111 に1を足すと、何になるか。</li><li>127 に1を足すと、2の補数の読み方ではどう変わるか。</li><li>「A」を「a」に変えるには、どのスイッチを1つ押せばよいか。</li><li>すべてのけたを左へ1つずらすと、値は何倍になるか。</li></ul></details>`;
  if (k != null) { const x = document.querySelector(`[data-act=bit][data-i="${k}"]`); if (x) x.focus({ preventScroll: true }); }
}
function labLoad(i) {
  const t = document.getElementById('lta'), go = () => { t.value = SAMP[labT][i][1]; P = null; labSave(); labView(); };
  if (SAMP[labT].some(x => x[1] === t.value) || !t.value.trim()) go(); else ask('いま書いてある内容を消して、見本に置き換えますか？', '置き換える', go);
}
function labView(er) {
  const t = document.getElementById('lta'); if (!t) return;
  const v = document.getElementById('lpv');
  if (v) { v.srcdoc = `<meta name="viewport" content="width=device-width"><style>body{font-family:sans-serif;line-height:1.6;margin:12px;overflow-wrap:anywhere}</style>` + t.value; return; }
  const run = P && !P.end;
  document.getElementById('lbtn').innerHTML = `<div class="l3"><button class="cta" data-act="lrun">最後まで実行</button><button class="ghost" data-act="lstep">1行ずつ</button><button class="ghost" data-act="lstop" ${P ? '' : 'disabled'}>はじめに戻す</button></div>`;
  let h = '';
  if (P) {
    if (P.one) h += PROG.html(P.src);
    const ks = Object.keys(P.V);
    h += `<h2 class="sec">画面の表示</h2><div class="out${er ? ' er' : ''}">${esc(P.out.join('\n'))}${er ? (P.out.length ? '\n' : '') + esc(er) : ''}</div>`;
    if (ks.length) h += `<h2 class="sec">変数の中身</h2><table class="note"><tbody>${ks.map(k => `<tr><td>${esc(k)}</td><td>${esc(PROG.show(P.V[k]))}</td></tr>`).join('')}</tbody></table>`;
    if (P.one) h += `<p class="tag" role="status">${run ? `次は${P.line()}行目のつづき（${P.steps()}回動きました）` : '最後まで動きました'}</p>`;
  }
  const o = document.getElementById('lout'); o.innerHTML = h;
  if (P && P.one && !P.end) { const li = o.querySelectorAll('.code li')[P.line() - 1]; if (li) li.classList.add('now'); const st = o.querySelector('[role=status]'); if (st) st.textContent = `色のついた${P.line()}行目を実行したところ（${P.steps()}回目）`; }
}
function labStart(one) { labSave(); const src = document.getElementById('lta').value; P = Object.assign(PROG.start(src), { src, one }); }
const labBad = e => { if (!e.prog) throw e; if (!P) P = { V: {}, out: [], src: '', one: false }; P.end = true; labView(e.message); };
function labRun() { P = null; try { labStart(false); while (P.step()); P.end = true; labView(); } catch (e) { labBad(e); } }
function labStep() { try { if (!P || P.end || !P.one) { P = null; labStart(true); } if (!P.step()) P.end = true; labView(); } catch (e) { labBad(e); } }

// ===== 過去問：間違いの登録と、知識への結びつけ =====
// S.px['回|大問記号'] = [0正解・1一部・2不正解, 理由, 更新時刻, 1なら解き直し済み, メモ]。S.pd[回] = [1採点済み, 時刻]
// S.pc[id] = [冊子名・問題, 単元, メモ, 理由, 時刻, 1解き直し済み・2削除]（一覧にない問題を自分で足したもの）
const PAST = JOHO.past || [], WHY = ['', '知識不足', '読み違い', '計算・追跡ミス', '時間切れ'];
const PSEC = { 1: '第1問', '2A': '第2問A', '2B': '第2問B', 3: '第3問', 4: '第4問' };
const UN = {}; for (const fid of FIELDS) for (const u of F[fid].units) UN[u.id] = { u, fid };
const uName = id => `${F[UN[id].fid].name}・${UN[id].u.name}`;
const pkey = (e, q) => `${e.id}|${q[0]}${q[1]}`, pst = k => S.px[k] || [0, 0, 0, 0, ''];
const lost = (q, st) => st === 2 ? q[3] : st === 1 ? q[3] - ((q[6] || {}).part || 0) : 0;
const pscore = (e, sec) => e.q.reduce((a, q) => sec && q[0] !== sec ? a : a + q[3] - lost(q, pst(pkey(e, q))[0]), 0);
let pxE = null, pxT = null, pxF = 0;
// 京大クラブ：同じIDでログインしていれば、過去問の点数を「情報Ⅰ」として記録する。送った点は S.pd['kc!回'] = [点, 時刻]
const KC = { sm: 'c2025p', r7h: 'c2025h', r7t: 'c2025t', r8h: 'c2026h', r8t: 'c2026t', sd1: 'cbs2027-1', sd2: 'cbs2027-2' }, KCU = '../kyodai/';
const kc = { st: '', p: null };
const kcOff = () => (S.pd['kc!off'] || [0])[0] === 1, kcRec = id => kc.p && kc.p.e && kc.p.e[KC[id]] && kc.p.e[KC[id]].m && kc.p.e[KC[id]].m.c_if;
const kcRef = () => FBS.f.doc(FBS.db, 'kyodai_players', FBS.uid);
async function kcLoad() { const x = await limit(FBS.f.getDoc(kcRef()), 10000); kc.p = x.exists() ? x.data() : null; kc.st = kc.p ? 'in' : 'none'; return kc.p; }
// how：0=自動（クラブで入れた点や消した記録には触らない） 1=採点を終えたとき 2=置きかえを承知のうえ
async function kcPut(id, how) {
  const e = PAST.find(x => x.id === id), x = KC[id], done = S.pd[id]; if (!x || !done || !done[0] || kcOff()) return '';
  const s = pscore(e), c = kcRec(id), sent = S.pd['kc!' + id], mark = () => { if (!sent || sent[0] !== s) { S.pd['kc!' + id] = [s, Date.now()]; save(); } };
  if (c && c.s === s && c.x === 100) { mark(); return 'same'; }
  if (c && c.s != null && how < 2 && !(sent && sent[0] === c.s && c.x === 100)) return 'diff';
  if (!c && sent && how < 1) return '';
  const t = new Date(done[1]), d = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`, v = { s, x: 100, d };
  if (c && c.n) v.n = c.n;
  await limit(FBS.f.updateDoc(kcRef(), kc.p.e && kc.p.e[x] ? { [`e.${x}.m.c_if`]: v, at: Date.now() } : { [`e.${x}`]: { d, m: { c_if: v } }, at: Date.now() }), 10000);
  const p = kc.p; p.e = p.e || {}; p.e[x] = p.e[x] || { d, m: {} }; p.e[x].m = { ...p.e[x].m, c_if: v }; mark(); return 'ok';
}
async function kcSync() {
  if (!FB || !FBS.ready) return;
  try { if (await kcLoad()) for (const id in KC) await kcPut(id, 0); } catch (e) { if (!kc.st) kc.st = 'err'; }
  if (view.type === 'home' && curF() === 'past') renderPast();
}
async function kcFinish(id) {
  toast('登録しました');
  if (!FB || !FBS.ready || !KC[id] || kcOff()) return;
  const say = s => toast(s === 'ok' ? `京大クラブにも${pscore(PAST.find(x => x.id === id))}点で記録しました` : '京大クラブに記録できませんでした。通信を確認してください');
  const show = () => { if (view.type === 'home' && curF() === 'past' && !pxE) renderPast(); };
  try {
    if (!await kcLoad()) return show();
    const s = await kcPut(id, 1);
    if (s === 'ok') say(s);
    if (s === 'diff') ask(`京大クラブには${kcRec(id).s}点で記録されています。${pscore(PAST.find(x => x.id === id))}点に置きかえますか？`, '置きかえる', () => kcPut(id, 2).then(q => { say(q); show(); }, () => say('')));
  } catch (e) { say(''); }
  show();
}
const kcBar = () => !FB ? '' : FBS.state === 'out' ? '<p class="tag"><a href="#rank">ログイン</a>すると、過去問と実戦問題の点数が京大クラブにも記録されます。</p>'
  : kc.st === 'none' ? `<p class="tag"><a href="${KCU}">京大クラブ</a>に同じIDで登録すると、過去問と実戦問題の点数がそのまま記録されます。</p>`
    : kc.st === 'in' ? `<button class="kcb" data-act="pxk" aria-pressed="${!kcOff()}"><span><b>京大クラブにも記録する</b><small>採点を終えると、情報Ⅰの点として順位に入ります。</small></span><i>${kcOff() ? 'オフ' : 'オン'}</i></button><p class="tag"><a href="${KCU}">京大クラブを開く</a></p>` : '';
const kcTag = e => { const c = kcRec(e.id); return !c || c.s == null ? '' : c.s === pscore(e) ? '　京大クラブに記録ずみ' : `　京大クラブは${c.s}点`; };
// ===== 今年の予想（data/yoso.js） =====
// 模試の間違いは、過去問と同じ形（S.px['y27|大問記号']）で単元に結びつける
const YO = JOHO.yoso, YE = YO ? [{ id: 'y27', name: '2027年 予想模試', pn: '', q: YO.parts.flatMap(p => p.qs.map(q => [p.sec, q.k, '', q.pt, q.u, q.w, {}])) }] : [];
const yosoN = YO ? YE[0].q.length : 0, OFF = PAST.filter(e => !/^sd/.test(e.id));
function yosoMark(b, res) {
  const t = Date.now(); S.pd.y27 = [1, t];
  res.forEach((ok, j) => { const k = pkey(YE[0], YE[0].q[j]), o = S.px[k]; if (!ok || (o && o[0])) S.px[k] = ok ? [0, 0, t, 0, ''] : [2, o ? o[1] : 0, t, 0, o ? o[4] : '']; });
}
function yosoSum(b, res) {
  let i = 0;
  return `<ul class="kv">${YO.parts.map(p => { const g = p.qs.reduce((a, q) => a + (res[i++] ? q.pt : 0), 0); return `<li><span>${p.no}　${p.t}</span><b>${g} / ${p.pt}点</b></li>`; }).join('')}</ul><p class="tag">間違えた設問は、「過去問」タブの「間違いと知識の結びつき」に入れました。</p>`;
}
function startYoso() {
  const b = { id: 'y27', mock: true, yoso: true, title: YE[0].name, time: 3600, intro: '大問4つ、100点満点、60分です。過去5回の出題をもとに作った新作の問題です。どの大問から解いてもかまいません。',
    qs: YO.parts.flatMap(p => p.qs.map((q, i) => ({ ...q, rid: `y27-${p.sec}${q.k}`, hd: i ? '' : `${p.no}　${p.t}`, pre: (i ? '' : `<div class="card yc"><h2>${p.no}　${p.t}（${p.pt}点）</h2><div>${p.intro}</div></div>`) + (q.pre ? `<div class="yp">${q.pre}</div>` : '') }))) };
  sess = { kind: 'kt', b, fid: FIELDS[0], ans: b.qs.map(() => -1), t0: Date.now(), end: Date.now() + 3600e3, timer: 0, back: 'past' };
  sess.timer = setInterval(ktTick, 250); renderKt();
}
// ===== いまの推定点 =====
// 単元ごとの「取れそうな割合」を、過去問の結果（解き直した問題は0.85）とアプリの進み具合から出し、過去5回の配点で合計する
const FIX = .85, DONE = () => [...PAST, ...YE].filter(e => S.pd[e.id] && S.pd[e.id][0]);
const pnow = e => pscore(e) + e.q.reduce((x, q) => { const s = pst(pkey(e, q)); return x + (s[3] ? lost(q, s[0]) : 0); }, 0);
function estimate() {
  const ev = {}, U = {}, card = {};
  for (const e of DONE()) for (const q of e.q) { const s = pst(pkey(e, q)), v = 1 - lost(q, s[0]) / q[3], got = s[3] ? Math.max(v, FIX) : v; for (const u of q[4].split(' ')) { const x = ev[u] = ev[u] || [0, 0]; x[0] += q[3]; x[1] += q[3] * got; } }
  for (const f of FIELDS) { const c = cardsOf(f); card[f] = c.length ? learned(c) / c.length : 0; }
  for (const u in UN) {
    const its = UN[u].u.items, m = .85 * (its.length ? its.filter(i => S.solved[i.id] && !(S.wr[i.id] > 0)).length / its.length : 0) + .15 * card[UN[u].fid];
    // 過去問の材料が多い単元ほど、過去問を重く見る
    const x = ev[u], k = x ? Math.min(15, x[0]) : 0, ap = 7 * 15 / (15 + k), pr = 3 - k / 15;
    let w = pr + ap + k, v = .5 * pr + ap * (.47 + .4 * m) + (x ? k * x[1] / x[0] : 0), n = 7 * m + k;
    for (const b of F[UN[u].fid].kt) if (b.u === u && S.kt[b.id] >= 0) { w += 3; n += 3; v += 3 * S.kt[b.id] / b.qs.reduce((p, q) => p + q.pt, 0); }
    U[u] = { p: v / w, n, share: 0 };
  }
  const MAX = { 1: 20, '2A': 15, '2B': 15, 3: 25, 4: 25 }, sec = {};
  for (const e of OFF) for (const q of e.q) { const us = q[4].split(' '), s = sec[q[0]] = sec[q[0]] || [0, 0]; s[0] += q[3]; s[1] += q[3] * us.reduce((p, u) => p + U[u].p, 0) / us.length; }
  for (const e of OFF) for (const q of e.q) { const us = q[4].split(' '); for (const u of us) U[u].share += q[3] / us.length / sec[q[0]][0] * MAX[q[0]]; }
  const by = ['1', '2A', '2B', '3', '4'].map(k => [k, sec[k] ? sec[k][1] / sec[k][0] * MAX[k] : 0, MAX[k]]), t = by.reduce((p, x) => p + x[1], 0);
  let c = 0; for (const u in U) c += U[u].share / 100 * U[u].n / (U[u].n + 5);
  const up = Object.keys(U).map(u => [u, U[u].share * Math.max(0, .95 - U[u].p)]).sort((p, q) => q[1] - p[1]);
  return { t, by, up, c, lo: Math.max(0, Math.round(t - 5 - 12 * (1 - c))), hi: Math.min(100, Math.round(t + 5 + 12 * (1 - c))) };
}
// その日の最後の推定点を残す（S.pd['es!日付'] = [点×10, 時刻]）
function estKeep(e) { const k = 'es!' + today(), v = Math.round(e.t * 10); if (e.c > 0 && (!S.pd[k] || S.pd[k][0] !== v)) { S.pd[k] = [v, Date.now()]; const o = Object.keys(S.pd).filter(x => x.startsWith('es!')).sort(); while (o.length > 60) delete S.pd[o.shift()]; save(); } }
let est0 = null;
const estDiff = (n, o) => { const d = Math.round((n - o) * 10) / 10; return d ? `（${d > 0 ? '+' : '−'}${Math.abs(d).toFixed(1)}）` : ''; };
const estLine = () => { const e = estimate(), o = est0; est0 = e.t; estKeep(e); return `<p class="estl">いまの推定点　<b>${e.t.toFixed(1)}点</b>${o == null ? '' : `<span class="${e.t >= o ? 'up' : ''}">${estDiff(e.t, o)}</span>`}</p>`; };
function estChart() {
  const d = Object.keys(S.pd).filter(k => k.startsWith('es!')).sort().slice(-14).map(k => [k.slice(-5).replace('-', '/').replace(/^0/, '').replace('/0', '/'), S.pd[k][0] / 10]); if (d.length < 2) return '';
  const v = d.map(x => x[1]), lo = Math.floor((Math.min(...v) - 3) / 5) * 5, hi = Math.ceil((Math.max(...v) + 3) / 5) * 5, X = i => 40 + i * 268 / (d.length - 1), Y = y => 84 - (y - lo) / (hi - lo) * 70;
  return `<svg viewBox="0 0 320 108" role="img" aria-label="推定点の移り変わり"><g stroke="var(--line)"><path d="M34 ${Y(lo)}H312M34 ${Y(hi)}H312"/></g><g font-size="12" fill="currentColor"><text x="28" y="${Y(lo) + 4}" text-anchor="end">${lo}</text><text x="28" y="${Y(hi) + 4}" text-anchor="end">${hi}</text><text x="40" y="104" text-anchor="middle">${d[0][0]}</text><text x="314" y="104" text-anchor="end">${d[d.length - 1][0]}</text></g><polyline points="${d.map((x, i) => `${X(i)},${Y(x[1])}`).join(' ')}" fill="none" stroke="var(--fc)" stroke-width="4" stroke-linejoin="round"/>${d.map((x, i) => `<circle cx="${X(i)}" cy="${Y(x[1])}" r="${i === d.length - 1 ? 6 : 3.5}" fill="var(--fc)"/>`).join('')}</svg>`;
}
function estView() {
  const e = estimate(); est0 = e.t; estKeep(e); const thin = e.c < .15;
  return `<h2 class="sec">いまの推定点</h2><div class="es"><div class="es1"><b>${Math.round(e.t)}<small>点</small></b><span>${e.lo}〜${e.hi}点のあたり<br>${thin ? 'まだ材料が少ないので、仮の点です' : `過去問・模試${DONE().length}回と、アプリの進み具合から`}</span></div>
    <ul>${e.by.map(x => `<li><span>${PSEC[x[0]]}</span><i><i style="width:${x[1] / x[2] * 100}%"></i></i><b>${Math.round(x[1])} / ${x[2]}</b></li>`).join('')}</ul>${estChart()}
    <p class="es2">固めると点が伸びやすい単元</p><div class="yl">${e.up.slice(0, 3).map(x => `<button data-act="weak" data-f="${UN[x[0]].fid}" data-u="${x[0]}">${UN[x[0]].u.name}　<b>最大+${x[1].toFixed(1)}点</b></button>`).join('')}</div>
    <details class="dt"><summary>推定点の出し方</summary><p class="tag">単元ごとに、過去問で取れた割合と、アプリで正解した問題や覚えたカードの割合を合わせ、過去5回の本番の配点で合計しています。過去問の間違いは「解き直して正解した」を押すと、8割5分取れるものとして数えます。目安なので、本番の点を約束するものではありません。</p></details></div>`;
}
const yosoBar = () => !YO ? '' : `<h2 class="sec">2027年 本試験のガチ予想</h2><div class="modes"><button class="mode wide big1" data-act="ym"><span class="bi">${IC.kt}</span><span><b>予想模試</b><small>新作${yosoN}問・100点・60分${S.kt.y27 >= 0 ? `　最高 ${S.kt.y27}点${S.pd.y27 && pnow(YE[0]) > pscore(YE[0]) ? `　いま ${pnow(YE[0])}点` : ''}` : ''}</small></span></button><button class="mode wide" data-act="yg">${IC.fig || IC.kt}<span><b>何が出るか</b><small>大問ごとの本命・対抗・穴と、その根拠</small></span></button></div>`;
function renderGuess() {
  view = { type: 'list' }; const pts = {}; for (const e of OFF) for (const q of e.q) for (const u of q[4].split(' ')) (pts[u] = pts[u] || {})[e.id] = (pts[u][e.id] || 0) + q[3];
  const us = Object.keys(UN), sum = u => OFF.reduce((a, e) => a + ((pts[u] || {})[e.id] || 0), 0), top = us.filter(u => pts[u]).sort((a, b) => Object.keys(pts[b]).length - Object.keys(pts[a]).length || sum(b) - sum(a)).slice(0, 12), no = us.filter(u => !pts[u] && !/＋α/.test(UN[u].u.name));
  const link = u => `<button data-act="weak" data-f="${UN[u].fid}" data-u="${u}">${UN[u].u.name}</button>`, SN = { sm: '試作', r7t: "25追", r7h: "25本", r8t: "26追", r8h: "26本" }, E = ['sm', 'r7h', 'r7t', 'r8h', 'r8t'];
  app.innerHTML = qbar('<button data-act="home">戻る</button>', '<b style="flex:1">2027年 本試験の予想</b>', '') + `<main class="wrap"><p class="meta">試作問題と、2025年・2026年の本試験と追試験の5回について、配点を単元ごとに数えて決めました。予想なので、出題を約束するものではありません。単元の名前を押すと、10問解けます。</p>
    <button class="cta" data-act="ym">予想模試を解く　100点・60分</button>
    <div class="card"><h2>全体の形</h2><p style="margin:0">大問4つ、100点、60分は変わらない見込みです。平均点は2025年が69.26点、2026年が56.59点で、答える欄は51から60に増えました。60前後の量を、時間内に解く準備をしておくと安心です。</p></div>
    ${YO.guess.map(g => `<section class="yg"><h2 class="sec">${g[0]}<small>${g[1]}</small></h2>${g[2].map(x => `<div class="yr ${x[0]}"><i>${YO.marks[x[0]]}</i><div><b>${x[1]}</b><p>${x[2]}</p><div class="yl">${x[3].map(link).join('')}</div></div></div>`).join('')}</section>`).join('')}
    <h2 class="sec">よく出ている単元</h2><p class="tag">数字は、その単元が関係した設問の配点の合計です。1つの設問が2つの単元に入ることもあります。</p><div class="scroll"><table class="ktt yt"><thead><tr><th>単元</th>${E.map(i => `<th>${SN[i]}</th>`).join('')}</tr></thead><tbody>${top.map(u => `<tr><td>${UN[u].u.name}</td>${E.map(i => { const v = (pts[u] || {})[i] || 0; return `<td style="background:color-mix(in srgb,var(--yel) ${Math.min(80, v * 5)}%,var(--bg))${v >= 7 ? ';color:#2a0a1d' : ''}">${v || '−'}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>
    <h2 class="sec">5回で1点も出ていない単元</h2><p class="tag">教科書の内容なので、第1問に入る可能性があります。直前の確認に使ってください。</p><div class="yl" style="margin-bottom:48px">${no.map(link).join('')}</div></main>`;
  window.scrollTo(0, 0);
}
function pxAll() {
  const a = [];
  for (const e of [...PAST, ...YE]) for (const q of e.q) { const k = pkey(e, q), s = pst(k); if (s[0]) a.push({ k, e: e.name, at: `${PSEC[q[0]]}　${q[1]}`, us: q[4].split(' '), w: q[5], pt: lost(q, s[0]), why: s[1], c: s[3], m: s[4], pg: q[6].p ? `${e.pn} ${q[6].p}ページ` : '', ts: s[2] }); }
  for (const [k, s] of Object.entries(S.pc)) if (s[5] < 2 && UN[s[1]]) a.push({ k, own: 1, e: s[0], at: '', us: [s[1]], w: '', pt: 0, why: s[3], c: s[5], m: s[2], pg: '', ts: s[4] });
  return a;
}
const pxLeft = () => { const t = new Date(), d = Math.round((Date.UTC(2027, 0, 17) - Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5); return d > 0 ? `本番（2027年1月17日 17:00〜）まで、あと${d}日` : d === 0 ? '今日が本番です。17:00開始' : ''; };
function pxMiss(x) {
  return `<li class="pm"><b>${esc(x.e)}${x.at ? `　${x.at}` : ''}</b>${x.w ? `<p>${x.w}</p>` : ''}${x.m ? `<p class="memo">メモ：${esc(x.m)}</p>` : ''}<small>${[x.pt ? `−${x.pt}点` : '', WHY[x.why], x.pg, x.us.length > 1 ? `関係する単元：${x.us.map(uName).join('、')}` : ''].filter(Boolean).join('　')}</small>
    <div class="pb"><button data-act="pxc" data-k="${esc(x.k)}">${x.c ? '未解決に戻す' : '解き直して正解した'}</button>${x.own ? `<button data-act="pxd" data-k="${esc(x.k)}">消す</button>` : ''}</div></li>`;
}
function renderPast() {
  view = { type: 'home' };
  if (pxE) return renderPastE();
  const all = pxAll(), act = all.filter(x => !x.c), done = all.filter(x => x.c), by = {};
  for (const x of act) for (const u of x.us) (by[u] = by[u] || []).push(x);
  const freq = {}; for (const e of PAST) for (const q of e.q) for (const u of q[4].split(' ')) freq[u] = (freq[u] || 0) + q[3];
  const rows = Object.entries(by).map(([u, l]) => ({ u, l, pt: l.reduce((a, x) => a + x.pt, 0) })).sort((a, b) => b.pt - a.pt || b.l.length - a.l.length || freq[b.u] - freq[a.u]);
  const mx = Math.max(1, ...rows.map(r => r.pt)), why = [1, 2, 3, 4].map(i => [WHY[i], act.filter(x => x.why === i).length]);
  const more = !!document.querySelector('#pxmore[open]'), open = new Set([...document.querySelectorAll('details.uw[open]')].map(d => d.dataset.u));
  const fold = a => a.slice(0, 6).join('') + (a.length > 6 ? `<details class="dt" id="pxmore" ${more ? 'open' : ''}><summary>ほかの単元　${a.length - 6}つ</summary>${a.slice(6).join('')}</details>` : '');
  const exams = `<h2 class="sec">採点して登録する</h2><p class="tag">開くと正解が見えます。冊子やPDFで解き終えてから選んでください。</p>${kcBar()}
    <div class="list" style="margin:8px 0 0">${PAST.map(e => { const m = e.q.filter(q => pst(pkey(e, q))[0]).length, d = S.pd[e.id] && S.pd[e.id][0]; return `<button class="item" data-act="pxo" data-id="${e.id}"><b>${e.name}</b><small>${e.sub}${d ? `　${pnow(e) > pscore(e) ? `最初 ${pscore(e)}点 → <strong>いま ${pnow(e)}点</strong>　残り${e.q.filter(q => { const s = pst(pkey(e, q)); return s[0] && !s[3]; }).length}問` : `<strong>${pscore(e)}点</strong>　間違い${m}問`}${kcTag(e)}` : m ? `　採点の途中（間違い${m}問）` : '　まだ登録していません'}</small></button>`; }).join('')}</div>`;
  const map = `<h2 class="sec">間違いと知識の結びつき</h2>${rows.length ? `<p class="tag">失点の多い単元の順です。押すと、どの問題のどの知識でつまずいたかが出ます。複数の知識が必要な問題は、それぞれの単元に数えています。</p>
    ${fold(rows.map(r => { const n = UN[r.u]; let a = 0, c = 0; for (const it of n.u.items) { const v = S.st[it.id]; if (v) { a += v[0]; c += v[1]; } }
      return `<details class="uw" data-u="${r.u}" style="--fc:${COL[n.fid]}" ${open.has(r.u) ? 'open' : ''}><summary><b>${uName(r.u)}</b><span>${r.pt ? `−${r.pt}点　` : ''}${r.l.length}問</span><i class="ub"><i style="width:${r.pt / mx * 100}%"></i></i></summary>
      <ul>${r.l.map(pxMiss).join('')}</ul><p class="tag">過去問と模試${PAST.length}回で、この単元が関係する配点は合計${freq[r.u] || 0}点。アプリ内の正答率は${a ? `${Math.round(c / a * 100)}%（${a}回）` : 'まだありません'}。</p>
      <button class="cta" data-act="weak" data-f="${n.fid}" data-u="${r.u}">この単元を10問解く</button></details>`; }))}
    <h2 class="sec">間違えた理由</h2><ul class="kv">${why.map(w => `<li><span>${w[0]}</span><b>${w[1]}問</b></li>`).join('')}</ul>` : '<p class="tag">間違いを登録すると、単元ごとの失点と、必要だった知識がここに並びます。</p>'}`;
  app.innerHTML = header('past', `<h1 class="ttl">過去問</h1><p class="hp">${pxLeft() || '間違えた問題を登録すると、足りない知識が単元ごとに集まります。'}</p>`) + `<main class="wrap">
    ${estView()}${yosoBar()}${rows.length ? map + exams : exams + map}
    ${done.length ? `<details class="dt"><summary>解き直して正解した問題　${done.length}問</summary><ul class="pl">${done.map(pxMiss).join('')}</ul></details>` : ''}
    <details class="dt" id="pxadd" ${pxF ? 'open' : ''}><summary>一覧にない問題を登録する</summary><p class="tag">ほかの模試や問題集の間違いも、単元に結びつけて残せます。</p>
      <label class="fl">冊子と問題番号<input id="pcn" maxlength="40" placeholder="例：実戦問題 第3回 第2問ア" autocomplete="off"></label>
      <label class="fl">単元<select id="pcu">${FIELDS.map(f => `<optgroup label="${F[f].name}">${F[f].units.map(u => `<option value="${u.id}">${u.name}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <label class="fl">理由<select id="pcw">${WHY.map((w, i) => `<option value="${i}">${w || '選ばない'}</option>`).join('')}</select></label>
      <label class="fl">メモ<input id="pcm" maxlength="100" placeholder="足りなかった知識など" autocomplete="off"></label><button class="cta" data-act="pxa">登録する</button></details>
    <p class="foot"><span id="sync">${syncText()}</span></p></main>`;
}
function renderPastE() {
  const e = PAST.find(x => x.id === pxE); view = { type: 'past' };
  const secs = [...new Set(e.q.map(q => q[0]))], y = window.scrollY;
  const box = (k, v, cur, t, l) => `<button data-act="pxs" data-k="${k}" data-v="${v}" aria-pressed="${cur === v}" aria-label="${l}">${t}</button>`;
  app.innerHTML = qbar(`<button data-act="pxb">一覧へ</button>`, `<div class="bar"><i style="width:${pscore(e)}%"></i></div>`, `<span class="pt">${pscore(e)}点</span>`) + `<main class="wrap"><h1 class="ph1">${e.name}</h1>
    <p class="tag">間違えた設問の × を押してください。押すたびに保存されます。</p>
    ${secs.map(s => { const qs = e.q.filter(q => q[0] === s); return `<h2 class="sec">${PSEC[s]}　<span class="ssc">${pscore(e, s)} / ${qs.reduce((a, q) => a + q[3], 0)}点</span></h2>${qs.map(q => {
      const k = pkey(e, q), st = pst(k), o = q[6] || {};
      return `<div class="pr${st[0] ? ' ng' : ''}"><div class="ph"><b>${q[1]}</b><span>正解 <strong>${q[2]}</strong><small>${q[3]}点　${e.pn} ${o.p}ページ${o.r ? `　本番の正答率${o.r}%` : ''}</small></span><div class="ox" role="group" aria-label="${q[1]}の結果">${box(k, 0, st[0], '○', '正解')}${o.part ? box(k, 1, st[0], '△', '一部だけ正解') : ''}${box(k, 2, st[0], '×', '不正解')}</div></div>
        ${st[0] ? `<p>${q[5]}</p><p class="us">${q[4].split(' ').map(uName).join('　／　')}</p><div class="wy" role="group" aria-label="間違えた理由">${WHY.slice(1).map((w, i) => `<button data-act="pxw" data-k="${k}" data-v="${i + 1}" aria-pressed="${st[1] === i + 1}">${w}</button>`).join('')}</div><input class="pmm" data-k="${k}" maxlength="100" value="${esc(st[4])}" placeholder="メモ（どう間違えたか）" aria-label="${q[1]}のメモ" autocomplete="off">` : ''}</div>`; }).join('')}`; }).join('')}
    <div class="two-b"><button class="ghost" data-act="pxr">登録を消す</button><button class="cta" data-act="pxf">採点を終える</button></div><p class="foot"><span id="sync">${syncText()}</span></p></main>`;
  window.scrollTo(0, y);
}
function pxSet(k, f) { const s = pst(k).slice(); f(s); s[2] = Date.now(); S.px[k] = s; save(); }
app.addEventListener('input', ev => { const t = ev.target; if (!t.classList || !t.classList.contains('pmm')) return; clearTimeout(pxT); const k = t.dataset.k, v = t.value; pxT = setTimeout(() => pxSet(k, s => { s[4] = v; }), 400); });
app.addEventListener('change', ev => { const t = ev.target; if (t.classList && t.classList.contains('pmm')) { clearTimeout(pxT); pxSet(t.dataset.k, s => { s[4] = t.value; }); } });
function pxAct(act, b) {
  const k = b.dataset.k, v = +b.dataset.v;
  if (act === 'pxo') { pxE = b.dataset.id; renderPast(); window.scrollTo(0, 0); }
  else if (act === 'pxb') { pxE = null; renderPast(); window.scrollTo(0, 0); }
  else if (act === 'pxs') { pxSet(k, s => { s[0] = v; s[3] = 0; }); renderPastE(); const n = [...app.querySelectorAll('[data-act=pxs]')].find(x => x.dataset.k === k && +x.dataset.v === v); if (n) n.focus({ preventScroll: true }); }
  else if (act === 'pxw') { pxSet(k, s => { s[1] = s[1] === v ? 0 : v; }); renderPastE(); }
  else if (act === 'pxf') { const id = pxE; S.pd[id] = [1, Date.now()]; save(); pxE = null; renderPast(); window.scrollTo(0, 0); kcFinish(id); }
  else if (act === 'pxk') { S.pd['kc!off'] = [kcOff() ? 0 : 1, Date.now()]; save(); renderPast(); if (!kcOff()) kcSync(); }
  else if (act === 'pxr') { const e = PAST.find(x => x.id === pxE); ask(`「${e.name}」に登録した間違いとメモを消しますか？`, '消す', () => { const t = Date.now(); for (const q of e.q) { const i = pkey(e, q); if (S.px[i]) S.px[i] = [0, 0, t, 0, '']; } S.pd[e.id] = [0, t]; save(); renderPastE(); }); }
  else if (act === 'pxc') { if (S.pc[k]) { S.pc[k][5] = S.pc[k][5] ? 0 : 1; S.pc[k][4] = Date.now(); save(); } else { const e = [...PAST, ...YE].find(x => k.startsWith(x.id + '|')), a0 = pnow(e), t0 = estimate().t; pxSet(k, s => { s[3] = s[3] ? 0 : 1; }); if (pnow(e) !== a0) toast(`${e.name} ${a0}点 → ${pnow(e)}点　推定点 ${estDiff(estimate().t, t0).slice(1, -1) || '±0'}`); } renderPast(); }
  else if (act === 'pxd') ask('この登録を消しますか？', '消す', () => { S.pc[k][5] = 2; S.pc[k][4] = Date.now(); save(); renderPast(); });
  else if (act === 'pxa') { const g = i => document.getElementById(i).value.trim(), n = g('pcn'); if (!n) { toast('冊子と問題番号を書いてください'); document.getElementById('pcn').focus(); return; } S.pc['o' + Date.now().toString(36)] = [n, g('pcu'), g('pcm'), +g('pcw'), Date.now(), 0]; save(); pxF = 1; renderPast(); pxF = 0; toast('登録しました'); }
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
  return `<div class="stat"><div><b>${(rollWeek(), S.xp)}</b><small>経験値 pt</small></div><div><b>${a ? Math.round(c / a * 100) : 0}%</b><small>正答率（${a}回）</small></div><div><b>${streak()}日</b><small>連続（計${days}日）</small></div></div>
    <h2 class="sec">章ごとの進み具合</h2><p class="tag">全体 ${sol} / ${all.length}問　称号「${rankName(all.length ? sol / all.length : 0)}」</p>${rows}
    ${mockBtn()}<h2 class="sec">苦手な単元</h2>${weak.length ? `<div class="list" style="margin:8px 0 0">${weak.slice(0, 5).map(w => `<button class="item" data-act="weak" data-f="${w.fid}" data-u="${w.u.id}"><b>${F[w.fid].name}・${w.u.name}</b><small>正答率 ${Math.round(w.acc * 100)}%（${w.ua}回答）　押すとこの単元を10問</small></button>`).join('')}</div>` : '<p class="tag">単元ごとに3回以上答えると、正答率の低い単元がここに並びます。</p>'}
    <div class="two-l"><div><h2 class="sec">60秒アタック最高</h2><ul class="kv">${b60}</ul></div><div><h2 class="sec">覚えたカード</h2><ul class="kv">${FIELDS.map(fid => `<li><span>${F[fid].name}</span><b>${learned(cardsOf(fid))} / ${cardsOf(fid).length}</b></li>`).join('')}</ul></div></div>
    <details class="dt"><summary>本番の形と解く順番</summary><table class="note"><thead><tr><th>大問（60分）</th><th>配点・このアプリの章</th></tr></thead><tbody><tr><td>第1問 小問集合</td><td>20点・全部の章</td></tr><tr><td>第2問 A・B</td><td>30点・1〜4章と6章「モデルと試行」</td></tr><tr><td>第3問 プログラミング</td><td>25点・5章</td></tr><tr><td>第4問 データの活用</td><td>25点・6章</td></tr></tbody></table><ul class="tips"><li>用語で決まる問いは、迷わず取り切る。</li><li>長い文章は、先に設問を読んでから戻る。</li><li>初めて見る仕組みは、問題文の決まりに小さな数を入れて試す。</li></ul></details>
    <details class="dt" open><summary>京大での「情報Ⅰ」の重み</summary><p class="tag">令和9年度の一般選抜。情報Ⅰの配点 / 総点と、素点10点の差が最終合否で何点になるか。</p>
      <table class="note"><thead><tr><th>学部</th><th>最終合否（10点の差）</th><th>第1段階選抜</th></tr></thead><tbody>${[['総合人間', '25 / 825（2.5点）', '50 / 950'], ['文', '約14.2 / 750（約1.4点）', '100 / 1000'], ['教育', '15 / 915（1.5点）', '30 / 930'], ['法', '15 / 885（1.5点）', '50 / 950'], ['経済（文系）', '50 / 850（5点）', '100 / 1000'], ['経済（理系）', '50 / 950（5点）', '100 / 900'], ['理', '25 / 1225（2.5点）', '100 / 1000'], ['医（医）', '25 / 1275（2.5点）', '100 / 1000'], ['医（人間健康）', '25 / 1025（2.5点）', '100 / 1000'], ['薬', '20 / 920（2点）', '50 / 950'], ['工', '50 / 1025（5点）', '100 / 1000'], ['農', '30 / 1050（3点）', '100 / 1000']].map(x => `<tr>${x.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <p class="tag">京都大学「令和9年度 一般選抜学生募集要項」をもとにしたまとめ資料の値です。文は250点満点に換算した値です。出願の前に要項で確かめてください。</p></details>
    ${withBackup ? `<details class="dt"><summary>記録のバックアップ</summary><p class="tag">記録は自動で保存されます。念のため、コードを控えておくと別のブラウザでも戻せます。</p>
      <div class="tool" style="margin:8px 0"><button class="ghost" data-act="bk">コードをコピー</button><button class="ghost" data-act="rsto">コードから復元</button></div>
      <textarea id="bkt" aria-label="バックアップ用コード" placeholder="ここにコードが出ます／復元するコードを貼り付けます"></textarea></details>` : ''}`;
}
function renderRec() {
  view = { type: 'home' };
  app.innerHTML = header('rec', `<h1 class="ttl">学習の記録</h1>`) +
    `<main class="wrap">${recBody(true)}<p class="foot"><span id="sync">${syncText()}</span> <button class="link" data-act="reset">記録を消す</button></p></main>`;
}

// ===== 順位タブ（GitHub 版）：ログイン・ランキング・記録 =====
let boardK = 'xp', loginMode = 0;
const BOARDS = () => [['xp', '合計の経験値', 'pt'], ['s_all', '正解数（全部の章）', '問'], ['cd', '覚えたカード', '枚'],
  ...FIELDS.map(f => ['s_' + f, F[f].name + 'の正解数', '問']), ...FIELDS.map(f => ['t_' + f, '60秒アタック（' + F[f].name + '）', '問'])];
const authWhy = x => ({ 'auth/email-already-in-use': 'このIDはもう使われています。別のIDにしてください。', 'auth/invalid-credential': 'IDかパスワードが違います。', 'auth/invalid-login-credentials': 'IDかパスワードが違います。', 'auth/wrong-password': 'IDかパスワードが違います。', 'auth/user-not-found': 'IDかパスワードが違います。', 'auth/weak-password': 'もっと長く、推測されにくいパスワードにしてください。', 'auth/password-does-not-meet-requirements': 'もっと長く、推測されにくいパスワードにしてください。', 'auth/too-many-requests': '失敗が続いたため一時的に止まっています。しばらく待ってから試してください。', 'auth/network-request-failed': '通信できませんでした。電波を確認してください。' })[x && x.code] || 'うまくいきませんでした。少し待ってからもう一度試してください。';
function rankTop() {
  const st = FBS.state;
  if (st === 'checking') return '<p class="hp" role="status">つないでいます…</p>';
  if (st === 'err') return '<p class="hp">サーバーにつながりませんでした。問題は解けます。記録はこの端末に残り、次につながったときに合わせます。</p><button class="cta" data-act="reload" style="margin-top:14px">もう一度つなぐ</button>';
  if (st === 'out') return `<p class="hp">ログインすると、ほかの端末でも続きから解けて、ランキングに参加できます。化学ラボ・物理ラボと同じIDで入れます。</p>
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
  const f = FBS.f, c = f.collection(FBS.db, 'joho_rank'), wk = weekKey();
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
  if (s.noteIdx) startQuiz(s.title, noteQs(s.back, s.noteIdx, 10), { noRec: true, noteIdx: s.noteIdx });
  else startQuiz(s.title, R.shuffle(s.items), { noRec: s.noRec });
}
let pending = null;

// ===== 操作 =====
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const act = b.dataset.act, fid = curF(), f = F[fid];
  if (act === 'home') labSave();
  if (act[0] === 'x') return labAct(act, b);
  if (act.startsWith('px')) return pxAct(act, b);
  switch (act) {
    case 'kind': kindF = b.dataset.k; renderHome(fid); break;
    case 'mix': startQuiz('ミックス10問', mixTen(fid)); break;
    case 'unit': { const u = f.U[b.dataset.u]; const pool = kindF === '全部' ? u.items : u.items.filter(i => i.k === kindF); startQuiz(u.name + (kindF === '全部' ? '' : '・' + kindF), pickFresh(pool, 10)); break; }
    case 'calcrun': startQuiz('計算ラン', pickFresh(f.items.filter(i => i.gen), 7).concat(pickFresh(f.items.filter(i => i.k === '計算' && !i.gen), 3)).sort(() => Math.random() - .5)); break;
    case 'go': { const u = f.U[b.dataset.u]; startQuiz(u.name, pickFresh(u.items, 10)); break; }
    case 'fig': startQuiz('図とコード', pickFresh(f.items.filter(i => i.fig), 10)); break;
    case 'sp': startQuiz(f.special.name, pickFresh(f.items.filter(i => i.t.includes('sp')), 10)); break;
    case 'review': startQuiz('間違えた問題の復習', wrongIn(fid).slice(0, 10)); break;
    case 'weak': { const u = F[b.dataset.f].U[b.dataset.u]; pending = () => startQuiz(u.name, pickFresh(u.items, 10)); location.hash = b.dataset.f; break; }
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
    case 'ym': if (sess && sess.timer) clearInterval(sess.timer); startYoso(); break;
    case 'yg': renderGuess(); break;
    case 'mock': if (sess && sess.timer) clearInterval(sess.timer); startMock(); break;
    case 'dset': S.pg.data = [DS[+b.dataset.i][1], Date.now()]; save(); document.getElementById('dta').value = S.pg.data[0]; dataView(); break;
    case 'tolab': { const c = sess.res[+b.dataset.i].c, go = () => { S.pg.prog = [c.run, Date.now()]; save(); labT = 'prog'; P = null; sess = null; if (curF() === 'ch5') renderLab(); else { pending = renderLab; location.hash = 'ch5'; } }; const old = S.pg.prog; if (!old || old[0] === c.run || SAMP.prog.some(x => x[1] === old[0])) go(); else ask('プログラミング工房に書いてあるプログラムを、この問題のものに置き換えますか？', '置き換える', go); break; }
    case 'cards': startCards(fid); break;
    case 'cflip': sess.open = true; renderCard(); break;
    case 'cok': cardAns(true); break;
    case 'cng': cardAns(false); break;
    case 'cdir': cdir = !cdir; renderCard(); break;
    case 'labt': labSave(); labT = b.dataset.k; P = null; renderLab(); break;
    case 'cpul': cpuLoad(+b.dataset.i); cpuView(); break;
    case 'cpus': cpuS.step(); cpuView(); break;
    case 'cpur': while (cpuS.step()); cpuView(); break;
    case 'bit': bits ^= 128 >> +b.dataset.i; bitView(b.dataset.i); break;
    case 'bitop': bits = b.dataset.k === 'n' ? (256 - bits) % 256 : (bits + +b.dataset.k + 256) % 256; bitView(); break;
    case 'labs': labLoad(+b.dataset.i); break;
    case 'lrun': labRun(); break;
    case 'lstep': labStep(); break;
    case 'lstop': P = null; labView(); break;
    case 'notes': renderNotes(fid); break;
    case 'note': renderNote(fid, +b.dataset.i); break;
    case 'sheet': sheetOn = !sheetOn; renderNote(fid, view.i); break;
    case 'rs': b.classList.toggle('on'); break;
    case 'ntest': { const i = +b.dataset.i; startQuiz(f.notes[i].title.replace(/\$/g, ''), noteQs(fid, [i], 10), { noRec: true, noteIdx: [i] }); break; }
    case 'ntestall': { const idx = f.notes.map((_, i) => i); startQuiz('暗記ノート 全部から', noteQs(fid, idx, 10), { noRec: true, noteIdx: idx }); break; }
    case 'lmode': { const v = (document.getElementById('lid') || {}).value || ''; loginMode = +b.dataset.m; FBS.err = ''; renderRank(); document.getElementById('lid').value = v; break; }
    case 'reload': location.reload(); break;
    case 'nmed': FBS.editName = true; renderRank(); { const n = document.getElementById('nm'); if (n) n.focus(); } break;
    case 'quit-rank': if (!FBS.sureQ) { FBS.sureQ = 1; b.textContent = 'もう一度押すと順位表から消えます（記録は残ります）'; } else { FBS.sureQ = 0; clearTimeout(FBS.rt); S.name = ''; save(); clearTimeout(FBS.rt); FBS.f.deleteDoc(FBS.f.doc(FBS.db, 'joho_rank', FBS.uid)).catch(() => { }); renderRank(); toast('ランキングから抜けました'); } break;
    case 'lout': if (FBS.sure) FBS.f.signOut(FBS.auth); else { FBS.sure = 1; b.textContent = 'もう一度押すとログアウト（ほかのラボも）'; } break;
    case 'reset': ask('すべての記録（正解済み・復習リスト・最高記録・過去問の間違い）を消します。元に戻せません。消しますか？', '消す', () => { const rs = Date.now(), nm = S.name; S = blank(); S.rs = rs; S.name = nm; save(); if (FBS.ready) FBS.f.deleteDoc(FBS.f.doc(FBS.db, 'joho_rank', FBS.uid)).catch(() => { }); if (cloud.ready) { clearTimeout(cloud.t); push(); } route(); toast('記録を消しました'); }); break;
    case 'bk': { const code = 'JM1:' + btoa(unescape(encodeURIComponent(JSON.stringify(S)))); const t = document.getElementById('bkt'); t.value = code; t.select(); try { navigator.clipboard.writeText(code).then(() => toast('コピーしました'), () => toast('上の欄から手動でコピーしてください')); } catch (err) { toast('上の欄から手動でコピーしてください'); } break; }
    case 'rsto': { const v = document.getElementById('bkt').value.trim(); try { const o = norm(JSON.parse(decodeURIComponent(escape(atob(v.replace(/^JM1:/, '')))))); ask('このコードの記録を今の記録に合わせて復元します。よろしいですか？', '復元する', () => { S = merge(S, o); save(); route(); toast('復元しました'); }); } catch (err) { toast('コードを読み取れませんでした'); } break; }
  }
});
document.addEventListener('keydown', e => {
  if (!sess || sess.kind === 'kt' || sess.kind === 'card' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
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
