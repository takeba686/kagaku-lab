/* 標本の海（toukei）と数の山（suugaku）で共通の、ログイン・記録の保存・ランキング（Firebase）。
   ログインは化学ラボなどと同じID。記録は users/{uid}/labs/{lab}、順位は {lab}_rank/{uid}。
   o: lab, base（端末の保存キー）, fresh, merge, get, set, dirty（保存を予約）, note（保存状態の表示）, redraw, row（順位の行）, boards, how */
window.LABKIT = o => {
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }, del: k => { try { localStorage.removeItem(k); } catch (e) {} } };
  const UK = o.lab + '-uid', WAS = ls.get(UK) || '', K = { key: o.base + (WAS ? '@' + WAS : ''), state: 'checking', uid: '', id: '', ready: false };
  const RANK = o.lab + '_rank', limit = (p, ms) => Promise.race([p, new Promise((_, n) => setTimeout(() => n(Error('timeout')), ms))]);
  const mail = id => id + '@kagaku-lab.invalid', cleanId = v => String(v).normalize('NFKC').trim().toLowerCase(), okId = id => /^[a-z0-9_-]{4,20}$/.test(id);
  const why = x => ({ 'auth/email-already-in-use': 'このIDはもう使われています。別のIDにしてください。', 'auth/invalid-credential': 'IDかパスワードが違います。', 'auth/invalid-login-credentials': 'IDかパスワードが違います。', 'auth/wrong-password': 'IDかパスワードが違います。', 'auth/user-not-found': 'IDかパスワードが違います。', 'auth/weak-password': 'もっと長く、推測されにくいパスワードにしてください。', 'auth/password-does-not-meet-requirements': 'もっと長く、推測されにくいパスワードにしてください。', 'auth/too-many-requests': '失敗が続いたため一時的に止まっています。しばらく待ってから試してください。', 'auth/network-request-failed': '通信できませんでした。電波を確認してください。' })[x && x.code] || 'うまくいきませんでした。少し待ってからもう一度試してください。';
  const DENY = 'この端末に保存中（アカウントへの保存は、Firebaseのルール更新後に使えます）';
  let F, auth, db, up = 0, out = 0, quit = 0, edit = 0, sug = '', board = o.boards[0][0], req = 0, rt = 0;
  const load = k => { try { return Object.assign(o.fresh(), JSON.parse(ls.get(k)) || {}); } catch (e) { return o.fresh(); } };
  /* ログイン前にこの端末で遊んだ記録を、ログインした人の記録に引き継ぐ */
  const switchTo = uid => { if (uid && !WAS && ls.get(o.base)) { ls.set(o.base + '@' + uid, JSON.stringify(o.merge(load(o.base + '@' + uid), load(o.base)))); ls.del(o.base); } uid ? ls.set(UK, uid) : ls.del(UK); location.reload(); };
  K.connect = async () => {
    try {
      const CDN = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-';
      F = await limit(window.FIREBASE_LOADER ? window.FIREBASE_LOADER() : Promise.all(['app', 'auth', 'firestore'].map(n => import(CDN + n + '.js'))).then(([x, y, z]) => ({ ...x, ...y, ...z })), 9000);
      const a = F.initializeApp(window.FIREBASE_CONFIG); auth = F.getAuth(a); db = F.getFirestore(a);
      const u = await limit(new Promise((ok, ng) => { const off = F.onAuthStateChanged(auth, v => { setTimeout(() => off(), 0); ok(v); }, ng); }), 9000), uid = u ? u.uid : '';
      if (uid !== WAS) return switchTo(uid);
      K.uid = uid; F.onAuthStateChanged(auth, v => { if ((v ? v.uid : '') !== K.uid) switchTo(v ? v.uid : ''); });
      if (!u) { K.state = 'out'; o.note('この端末に保存中'); return o.redraw(); }
      K.id = (u.email || '').split('@')[0]; K.state = 'in'; o.redraw();
      const s = await limit(F.getDoc(F.doc(db, 'users', uid, 'labs', o.lab)), 10000);
      if (s.exists()) { try { o.set(o.merge(o.get(), Object.assign(o.fresh(), JSON.parse(s.data().json)))); } catch (e) {} }
      if (!o.get().name) { try { const r = await limit(F.getDoc(F.doc(db, 'rank', uid)), 6000); if (r.exists() && r.data().name) sug = String(r.data().name).slice(0, 12); } catch (e) {} }
      K.ready = true; o.note('アカウントに保存済み'); o.dirty(); o.redraw(); K.rank();
    } catch (e) { if (K.state === 'checking') K.state = 'err'; o.note(e && e.code === 'permission-denied' ? DENY : 'つながらないため、この端末に保存中'); o.redraw(); }
  };
  K.put = async v => { try { await F.setDoc(F.doc(db, 'users', K.uid, 'labs', o.lab), { json: JSON.stringify(v) }); } catch (e) { throw Object.assign(Error('save'), { say: e && e.code === 'permission-denied' ? DENY : 'この端末に保存済み' }); } };
  /* ---- 経験値：xp は増える一方。今週の分は、月曜0時（日本時間）の値との差 ---- */
  const week = (t = Date.now()) => { const d = new Date(t + 9 * 3600e3); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7); return d.toISOString().slice(0, 10); };
  K.roll = () => { const s = o.get(), w = week(); s.xp = s.xp || 0; if (s.wk !== w) { s.wk = w; s.wb = s.xp; } };
  K.gain = n => { K.roll(); o.get().xp += Math.max(0, Math.round(n)); };
  const row = () => { K.roll(); const s = o.get(); return { name: s.name, xp: s.xp, wk: s.wk, wx: Math.max(0, s.xp - s.wb), ...o.row(s) }; };
  K.rank = () => { if (!K.ready || !o.get().name) return; clearTimeout(rt); rt = setTimeout(() => { if (o.get().name) F.setDoc(F.doc(db, RANK, K.uid), { ...row(), ts: F.serverTimestamp() }).catch(() => {}); }, 2000); };
  K.unrank = () => { clearTimeout(rt); if (K.ready) F.deleteDoc(F.doc(db, RANK, K.uid)).catch(() => {}); };
  const login = () => `<div class="card"><h3>${up ? 'はじめて使う' : 'ログイン'}</h3><p>${up ? 'IDは半角の英小文字・数字・_ - で4〜20文字、パスワードは8文字以上です。忘れると復元できません。' : '化学ラボ・物理ラボなどと同じIDで入れます。ログインすると、どの端末でも続きから使え、ランキングに参加できます。ログインしなくても遊べます。'}</p><form id="lf"><label for="lid">ID</label><input class="tx" id="lid" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="20"><label for="lpw">パスワード</label><input class="tx" id="lpw" type="password" autocomplete="${up ? 'new-password' : 'current-password'}"><p id="lm" role="status"></p><button class="go w">${up ? '登録する' : 'ログイン'}</button></form><button class="w" style="margin-top:10px" data-kit="mode">${up ? 'IDを持っている' : 'はじめて使う（新規登録）'}</button></div>`;
  K.account = () => K.state === 'checking' ? '<div class="card"><p>ログイン状態を確認しています。</p></div>' : K.state === 'err' ? '<div class="card"><p>サーバーにつながりませんでした。ゲームは遊べます。記録はこの端末に残り、次につながったときに合わせます。</p></div>' : K.state === 'out' ? login()
    : `<div class="card"><h3>アカウント</h3><p>ID「${esc(K.id)}」でログイン中です。どの端末でも続きから使えます。</p><button data-kit="out">${out ? 'もう一度押すとログアウト（ほかのアプリも）' : 'ログアウト'}</button></div>`;
  K.page = () => {
    if (K.state !== 'in' || !K.ready) return K.state === 'in' ? '<div class="card"><p>読み込んでいます。つながらないときは、少し待って開き直してください。</p></div>' : K.account();
    const n = o.get().name;
    const nm = !n || edit ? `<div class="card"><h3>${n ? '名前を変える' : 'ランキングに参加する'}</h3><p>順位表に出る名前を決めてください。ログインしている人全員に見えるので、本名は避けましょう。</p><form id="nf"><label for="nn">名前（12文字まで）</label><input class="tx" id="nn" maxlength="12" value="${esc(n || sug)}"><p id="nm" role="status"></p><button class="go w">${n ? '変える' : '参加する'}</button></form></div>` : '';
    return `${nm}<div class="card"><h3>${esc(o.boards.find(b => b[0] === board)[1])}</h3><p style="font-size:14px">${o.how}</p><div class="kt" role="group" aria-label="順位の種類">${o.boards.map(b => `<button data-kit="b" data-b="${b[0]}" aria-pressed="${b[0] === board}">${b[1]}</button>`).join('')}</div><p id="kn" role="status">読み込んでいます…</p><ol class="kl" id="kl"></ol></div>
    ${n && !edit ? `<div class="row"><button data-kit="edit">名前を変える</button><button data-kit="quit">${quit ? 'もう一度押すと抜けます（記録は残ります）' : 'ランキングから抜ける'}</button></div>` : ''}`;
  };
  /* 画面を描いたあとに呼ぶ。順位表があれば読み込む */
  K.mount = async () => {
    if (!$('#kl')) return; const id = ++req, k = board, c = F.collection(db, RANK), w = week(), unit = o.boards.find(b => b[0] === k)[2];
    try {
      const s = await limit(F.getDocs(k === 'wx' ? F.query(c, F.where('wk', '==', w), F.limit(300)) : F.query(c, F.orderBy(k, 'desc'), F.limit(50))), 10000); if (id !== req || !$('#kl')) return;
      let r = s.docs.map(d => ({ id: d.id, ...d.data() })).filter(x => typeof x.name === 'string' && x.id !== K.uid); if (o.get().name) r.push({ id: K.uid, ...row() });
      r = r.map(x => ({ id: x.id, name: x.name, v: Math.max(0, Math.round(+x[k] || 0)) })).filter(x => x.v > 0 || x.id === K.uid).sort((a, b) => b.v - a.v); let p = 0, last = null; r.forEach((x, i) => { if (x.v !== last) { p = i + 1; last = x.v; } x.p = p; });
      const me = r.find(x => x.id === K.uid), upr = me && r.filter(x => x.v > me.v).pop();
      $('#kn').textContent = !r.some(x => x.v > 0) ? 'まだ記録がありません。1問正解すれば1位です。' : !me ? '' : !me.v ? '1問正解すると順位がつきます。' : upr ? `あなたは${me.p}位。あと${upr.v - me.v + 1}${unit}で${upr.p}位です。` : 'あなたが1位です。';
      $('#kl').innerHTML = r.filter((x, i) => i < 50 || x.id === K.uid).map(x => `<li class="${x.id === K.uid ? 'me' : ''}"><b>${x.p}</b><span>${esc(x.name)}${x.id === K.uid ? '（自分）' : ''}</span><em>${x.v}${unit}</em></li>`).join('');
    } catch (e) { if (id === req && $('#kn')) $('#kn').textContent = e && e.code === 'permission-denied' ? 'ランキングは、Firebaseのルール更新後に使えます。' : '順位を読み込めませんでした。通信を確認して、開き直してください。'; }
  };
  document.head.insertAdjacentHTML('beforeend', '<style>.kt{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}.kt button{flex:1 1 auto;font-size:14px;padding:6px 10px}.kt [aria-pressed=true]{background:var(--ink);color:var(--card)}.kl{list-style:none;margin:0;padding:0}.kl li{display:flex;gap:12px;align-items:baseline;padding:9px 10px;border-radius:12px}.kl li:nth-child(odd){background:var(--soft)}.kl b{min-width:2em;text-align:right;font-size:19px}.kl span{flex:1;overflow-wrap:anywhere}.kl em{font-style:normal;font-weight:700;white-space:nowrap}.kl .me{outline:3px solid var(--ink);outline-offset:-3px}.tx{display:block;width:100%;height:auto;min-height:48px;font-size:16px;font-family:inherit;border:2px solid var(--ink);border-radius:14px;padding:8px 14px;margin:2px 0 10px;background:var(--card);color:var(--ink)}#lf label,#nf label{display:block;padding:0}</style>');
  document.addEventListener('submit', e => {
    if (e.target.id === 'nf') { e.preventDefault(); const v = $('#nn').value.trim().slice(0, 12); if (!v) { $('#nm').textContent = '名前を入れてください。'; return; } o.get().name = v; edit = quit = 0; o.dirty(); K.rank(); return o.redraw(); }
    if (e.target.id !== 'lf') return; e.preventDefault(); const id = cleanId($('#lid').value), pw = $('#lpw').value, m = t => { const x = $('#lm'); if (x) x.textContent = t; };
    if (!okId(id)) return m('IDは半角の英小文字・数字・_ - で4〜20文字にしてください。'); if (up && pw.length < 8) return m('パスワードは8文字以上にしてください。'); if (!pw) return m('パスワードを入れてください。');
    m(up ? '登録しています…' : 'ログインしています…'); (up ? F.createUserWithEmailAndPassword : F.signInWithEmailAndPassword)(auth, mail(id), pw).catch(x => m(why(x)));
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-kit]'); if (!b) return; const a = b.dataset.kit;
    if (a === 'mode') up = up ? 0 : 1; else if (a === 'out') { if (out) return F.signOut(auth); out = 1; } else if (a === 'b') board = b.dataset.b; else if (a === 'edit') edit = 1;
    else if (a === 'quit') { if (quit) { K.unrank(); o.get().name = ''; quit = 0; o.dirty(); } else quit = 1; } o.redraw();
  });
  return K;
};
