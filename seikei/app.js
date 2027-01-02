/* 公共政治経済100点への道
   データ：data/*.js の UNIT(id,分野,名前,合言葉,解説,用語,問題) と、koukyo/ から取り込んだ OLD
   記録：この端末（localStorage）と、ログイン時は Firestore の users/<uid>/labs/seikei */
const FIELDS=['公共','政治','経済','国際','融合'],FCOL={公共:'#d97706',政治:'#2563eb',経済:'#059669',国際:'#7c3aed',融合:'#db2777'};
const EXAM=new Date(2027,0,16);
const app=document.getElementById('app');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(c,x,f)=>{const b=el('button',c,x);b.type='button';b.onclick=f;return b};
const bar=r=>{const h=el('div','hp'),i=el('i');i.style.width=Math.min(100,r*100)+'%';h.append(i);return h};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
/* 問題文から短い番号をつくる。並べ替えたり足したりしても、記録がずれない */
const hid=s=>{let a=5381,b=52711;for(const c of s){const k=c.codePointAt(0);a=(a*33^k)>>>0;b=(b*31+k)>>>0}return(a.toString(36)+b.toString(36)).slice(0,9)};

/* ---------- 問題をつくる ---------- */
const ALL=[],BYID=new Map(),TERM=new Map();
const reg=q=>{q.id=hid(q.key);if(BYID.has(q.id))return;BYID.set(q.id,q);ALL.push(q)};
U.forEach(u=>{
 u.terms=u.terms.map(l=>{const i=l.indexOf('=');return{t:l.slice(0,i),m:l.slice(i+1)}});
 const qs=u.qs;u.items=[];
 qs.forEach(l=>{l=l.replace(/⏎/g,'\n');const k=l[0],p=l.split('|');let q;
  if(k==='○'||k==='×')q={t:'o',q:p[0].slice(1),a:k==='○',e:p[1]};
  else if(k==='順'&&p.length===3)q={t:'s',q:p[0].slice(1).trim(),items:p[1].split('>'),e:p[2]};
  /* 選択肢は並べ替えて出すので、解説の「2番目」などは、選択肢の文に置きかえる */
  else q={t:'m',q:p[0],a:p[1],w:p.slice(2,5),e:(p[5]||'').replace(/([1-4])(?:・([1-4]))?番目/g,(_,x,y)=>`「${p[x]}」`+(y?`「${p[y]}」`:'')).replace(/」と「/g,'」と「')};
  Object.assign(q,{f:u.f,u,src:'新しい問題',name:u.name,key:u.id+q.q+(q.a||'')});reg(q);u.items.push(q)});
 u.words=[];
 u.terms.forEach(x=>{x.u=u;if(!TERM.has(x.t))TERM.set(x.t,x);const q={t:'w',q:x.m,a:x.t,f:u.f,u,src:'用語',name:u.name,key:'w'+x.t};reg(q);x.q=q;u.words.push(q)});
});
const OLDS=OLD.stages.map(S=>{const o={id:S.id,f:S.f,name:S.name,tip:S.tip,src:S.src,items:[]};S.qs.forEach((x,i)=>{const [t,q,a]=x;const y=t==='o'?{t,q,a:!!a,e:x[3]}:t==='s'?{t,q,items:a,e:x[3]}:{t:'m',q,a,w:x[3],e:x[4],fixed:x[5]||0};Object.assign(y,{f:S.f,S:o,src:S.src==='共テ対策'?'共テ形式':'論点',name:S.name,key:'o'+S.id+':'+i+q,oid:S.id+':'+(t==='s'?'s':'')+i});reg(y);o.items.push(y);
 /* 「85点への道」の論点は、合う単元の問題の中に入れる */
 const M=OMAP[S.id];if(M){const [b,...m]=M.split(' ');const h=m.map(z=>z.split(':')).find(z=>z[0].split(',').includes(String(i)));y.u=U.find(u=>u.id===(h?h[1]:b));y.f=y.u.f;y.name=y.u.name;y.src='論点';y.u.items.push(y)}});return o});
for(const t in OLD.G)if(!TERM.has(t)&&![...TERM.keys()].some(k=>k.includes(t)&&t.length>2))TERM.set(t,{t,m:OLD.G[t],u:null});
const stem=s=>s.replace(/（.*?）/g,'');
/* 用語問題の誤答：同じ単元から。名前が似すぎるものや、説明に出てくる語は外す */
function termOpts(q){const a=stem(q.a);const c=shuffle(q.u.terms.filter(x=>x.t!==q.a&&!stem(x.t).includes(a)&&!a.includes(stem(x.t))&&!q.q.includes(stem(x.t))&&x.m!==q.q));
 c.sort((x,y)=>(stem(y.t).slice(-2)===a.slice(-2))-(stem(x.t).slice(-2)===a.slice(-2)));return shuffle([q.a,...c.slice(0,3).map(x=>x.t)])}

/* ---------- 記録 ---------- */
const KEY='seikei-100';
const blank=()=>({q:{},star:{},ct:[],read:{},day:{},goal:20,imp:0,reset:0,sess:null,sT:0,w:{},px:{},pd:{},pc:{},mv:{},es:{},yo:{}});
const norm=v=>Object.assign(blank(),v&&typeof v==='object'&&v.q?v:{});
const lget=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lset=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},ldel=k=>{try{localStorage.removeItem(k)}catch(e){}};
let uid=lget('seikei-uid')||'';const lkey=()=>KEY+(uid?'@'+uid:'');
let st=norm((()=>{try{return JSON.parse(lget(lkey()))}catch(e){return null}})());
const T0=Date.UTC(2026,0,1),mins=()=>Math.floor((Date.now()-T0)/6e4);
/* q[id]=[連続正解数, 間違えた回数, 最後に解いた時刻(分)] */
const rec=q=>st.q[q.id]||[0,0,0];
const done=q=>rec(q)[0]>=2;
const stt=q=>{const r=st.q[q.id];return !r?'n':r[0]>=2?'d':r[0]===1?'a':'x'};
const GAP=[0,1,3,7,14,30];
const due=q=>{const r=st.q[q.id];if(!r)return false;const g=GAP[Math.min(r[0],5)]*1440;return mins()-r[2]>=(r[0]?g-240:10)};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const dayN=()=>st.day[today()]||[0,0];
function merge(a,b){a=norm(a);b=norm(b);const o=blank();o.reset=Math.max(a.reset,b.reset);
 for(const x of[a,b]){if(x.reset<o.reset)x.q={};for(const k in x.q){const c=o.q[k],r=x.q[k];if(!c||r[2]>c[2]||(r[2]===c[2]&&r[1]>c[1]))o.q[k]=r}
  for(const k in x.star){if(!(k in o.star)||Math.abs(x.star[k])>Math.abs(o.star[k]))o.star[k]=x.star[k]}
  for(const n of['read','mv'])for(const k in x[n])o[n][k]=Math.max(x[n][k],o[n][k]||0);
  for(const k in x.day){const d=o.day[k]||[0,0],e=x.day[k];o.day[k]=[Math.max(d[0],e[0]),Math.max(d[1],e[1])]}o.imp=Math.max(o.imp,x.imp);for(const[n,i] of[['w',2],['px',2],['pd',1],['pc',4],['es',1],['yo',2]])for(const k in x[n]){const c=o[n][k];if(!c||x[n][k][i]>c[i])o[n][k]=x[n][k]}}
 const seen=new Set();o.ct=[...a.ct,...b.ct].filter(x=>!seen.has(x.t)&&seen.add(x.t)).sort((x,y)=>y.t-x.t).slice(0,40);
 const n=(b.gT||0)>(a.gT||0)?b:a;o.goal=n.goal;o.gT=n.gT||0;const s=b.sT>a.sT?b:a;o.sess=s.sess;o.sT=s.sT;return o}

/* ---------- Firebase ---------- */
const V='10.14.1',CDN='https://www.gstatic.com/firebasejs/'+V+'/firebase-';
const WHY={'auth/email-already-in-use':'このIDはもう使われています。別のIDにしてください。','auth/invalid-credential':'IDかパスワードが違います。','auth/user-not-found':'IDかパスワードが違います。','auth/wrong-password':'IDかパスワードが違います。','auth/too-many-requests':'何度も間違えたため、少し待ってから試してください。','auth/network-request-failed':'通信できませんでした。電波を確認してください。','auth/weak-password':'パスワードをもっと長くしてください。'};
let F=null,auth,db,user=null,sync='load',dirty=false,busy=false,tm=0,loaded=false;
const SYNC={load:'記録を読み込み中…',saving:'保存中…',ok:'✓ 保存済み（ほかの端末でも使えます）',local:'この端末にだけ保存中。ログインすると、ほかの端末でも使えます。',err:'⚠ 通信できません。この端末に保存し、つながったら自動で送ります。',rule:'この端末に保存中。Firebaseのルールを公開すると、クラウドにも自動で保存されます。'};
function setSync(s){sync=s;document.querySelectorAll('.sync').forEach(e=>{e.textContent=SYNC[s];e.classList.toggle('bad',s==='err'||s==='rule')})}
const ref=k=>F.doc(db,'users',user.uid,'labs',k);
async function pull(){const s=await F.getDoc(ref('seikei'));if(s.exists()){st=merge(st,JSON.parse(s.data().json));lset(lkey(),JSON.stringify(st))}loaded=true}
async function push(){if(!user||busy||!dirty)return;busy=true;dirty=false;setSync('saving');
 try{await pull();await F.setDoc(ref('seikei'),{json:JSON.stringify(st)});busy=false;if(dirty)later();else setSync('ok')}
 catch(e){busy=false;dirty=true;const r=e&&e.code==='permission-denied';setSync(r?'rule':'err');clearTimeout(tm);tm=setTimeout(push,r?60000:8000)}}
const later=()=>{clearTimeout(tm);tm=setTimeout(push,2500)};
function save(){lset(lkey(),JSON.stringify(st));if(user){dirty=true;if(sync!=='rule')later()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(dirty){clearTimeout(tm);push()}}else if(user&&loaded&&screen!=='play'&&!dirty)pull().then(()=>{if(screen==='home')home()}).catch(()=>{})});
const load=window.FIREBASE_LOADER||(async()=>{const[a,b,c]=await Promise.all(['app','auth','firestore'].map(n=>import(CDN+n+'.js')));return{...a,...b,...c}});
const adopt=v=>{const g=lget(KEY);if(g&&v){uid=v;let mine=null;try{mine=JSON.parse(lget(lkey()))}catch(e){}lset(lkey(),JSON.stringify(merge(mine,JSON.parse(g))));ldel(KEY)}};
async function connect(){
 if(!window.FIREBASE_CONFIG)return setSync('local');
 try{F=await load();const a=F.initializeApp(window.FIREBASE_CONFIG);auth=F.getAuth(a);db=F.getFirestore(a);
  user=await new Promise((y,n)=>F.onAuthStateChanged(auth,y,n));
  const id=user?user.uid:'';
  if(id!==uid){if(id)adopt(id);uid=id;id?lset('seikei-uid',id):ldel('seikei-uid');st=norm((()=>{try{return JSON.parse(lget(lkey()))}catch(e){return null}})())}
  if(!user){setSync('local');if(screen==='home')home();if(!lget('seikei-skip')&&!Object.keys(st.q).length)login();return}
  try{await pull()}catch(e){}
  /* 開いたときに一度書き込み、クラウドに保存できる状態かを確かめる */
  dirty=true;await push();
  if(screen==='home')home();
 }catch(e){setSync(uid?'err':'local')}
}
const mail=id=>id+'@kagaku-lab.invalid',okId=id=>/^[a-z0-9_-]{4,20}$/.test(id);
function login(){
 const d=el('div','lg');d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');let up=0,msg='';
 const draw=()=>{d.innerHTML=`<div><h1>公共政治経済<b>100点への道</b></h1><p class="sub" style="margin:8px 0 14px">化学ラボや「85点への道」と同じIDでログインできます。ログインすると、どの端末でも同じ記録が使えます。</p>
<div class="pair"><button type="button" data-m="0">ログイン</button><button type="button" data-m="1">新しく登録</button></div>
<form><label>ID${up?'（半角の英数字と _ - で4〜20文字）':''}<input name="id" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" required></label>
<label>パスワード${up?'（8文字以上）':''}<input name="pw" type="password" autocomplete="${up?'new-password':'current-password'}" required></label>${up?'<label>パスワードをもう一度<input name="p2" type="password" autocomplete="new-password" required></label>':''}
<button class="main" type="submit">${up?'登録して始める':'ログイン'}</button></form><p role="alert" class="sync bad" style="min-height:1.6em;font-size:14px"></p><button type="button" class="plain" data-skip>ログインせずに使う（この端末に保存）</button></div>`;
  const m=d.querySelector('[role=alert]');m.classList.remove('sync');m.textContent=msg;m.style.color='var(--red)';
  d.querySelectorAll('[data-m]').forEach(b=>{b.className=+b.dataset.m===up?'main':'plain';b.onclick=()=>{up=+b.dataset.m;msg='';draw()}});
  d.querySelector('[data-skip]').onclick=()=>{lset('seikei-skip','1');d.remove()};
  d.querySelector('form').onsubmit=async e=>{e.preventDefault();const f=e.target,id=f.elements.id.value.normalize('NFKC').trim().toLowerCase(),pw=f.elements.pw.value;
   if(!okId(id))return m.textContent='IDは半角の英数字と _ - で4〜20文字にしてください。';
   if(pw.length<8)return m.textContent='パスワードは8文字以上です。';
   if(up&&pw!==f.elements.p2.value)return m.textContent='パスワードが一致しません。';
   if(!F)return m.textContent='通信の準備中です。少し待ってから、もう一度押してください。';
   m.textContent='確認中…';
   try{const r=await(up?F.createUserWithEmailAndPassword:F.signInWithEmailAndPassword)(auth,mail(id),pw);adopt(r.user.uid);lset('seikei-uid',r.user.uid);location.reload()}
   catch(x){m.textContent=WHY[x&&x.code]||'うまくいきませんでした。少し待ってから、もう一度試してください。'}}};
 draw();document.body.append(d);d.querySelector('input').focus()}
/* 「85点への道」の記録（正誤と単語帳）を取り込む。何度やっても、新しいほうの記録が残る */
const OQ=new Map(ALL.filter(q=>q.oid).map(q=>[q.oid,q]));
const toMin=t=>Math.max(0,Math.floor(((t||0)-T0)/6e4));
/* 85点アプリの単語と、同じ意味の用語を探す */
const sameTerm=w=>TERM.has(w)?w:[...TERM.keys()].find(k=>stem(k)===w||k.includes('（'+w+'）'))||null;
function take85(o,lost){
 if(!o||typeof o!=='object'||!o.q||typeof o.q!=='object')throw Error('form');
 let n=0,ok=0,ng=0,w=0;
 for(const k in o.q){const q=OQ.get(k),r=o.q[k];if(!q||!r||!(r.seen||r.ok||r.miss))continue;const a=toMin(r.at),c=st.q[q.id],m=[Math.min(9,r.ok||0),r.miss||0,a];
  if(!c||a>=c[2]){st.q[q.id]=[m[0],Math.max(m[1],c?c[1]:0),a]}else if(m[1]>c[1])st.q[q.id]=[c[0],m[1],c[2]];n++;(r.ok||0)>0?ok++:ng++}
 for(const k in(o.words||{})){const d=o.words[k]||{},t=sameTerm(k),at=Math.max(1,toMin(d.t));w++;
  const memo=String(d.memo||'').slice(0,500);
  if(t){const now=st.star[t];if(!now||Math.abs(now)<=at)st.star[t]=at;if(memo&&(!st.w[t]||at>=st.w[t][2]))st.w[t]=['',memo,toMin(d.u||d.t)]}
  else{st.w[k]=[String(d.mean||OLD.G[k]||'').slice(0,500),memo,toMin(d.u||d.t)];const now=st.star[k];if(!now||Math.abs(now)<=at)st.star[k]=at}}
 let l=0;if(lost){const cl=id=>{const S=stageQs(id);return S.length&&S.filter(q=>o.q[q.oid]&&(o.q[q.oid].ok||0)>=2).length/S.length>=.8?1:0};
  for(const x of window.LOST85||[]){l++;if(x.length===2){const p=st.px[x[0]];if(!p||(!p[0]&&!p[2])||!p[2])st.px[x[0]]=[1,0,mins(),cl(x[1]),''];else if(!p[0])l--}
   else{const id='85'+hid(x[0]);if(!st.pc[id]){const S=OLDS.find(o=>o.id===x[1]);st.pc[id]=[x[0],S.items[0].u.id,'論点：'+S.name,0,mins(),cl(x[1]),x[1],x[2]]}}}}
 st.imp=Date.now();save();return{n,ok,ng,w,l}}
const wordOf=t=>{const x=TERM.get(t),m=st.w[t];return x?{...x,memo:m&&m[1]}:m?{t,m:m[0]||'（意味は未登録）',memo:m[1],u:null}:null};
function importPage(msg){screen='import';
 const ta=el('textarea');ta.rows=6;ta.placeholder='ここに貼り付け';ta.setAttribute('aria-label','85点への道でコピーした記録');
 const out=el('div','fb');out.hidden=true;out.setAttribute('role','status');
 const run=t=>{out.hidden=false;out.classList.remove('ng');try{const i=t.indexOf('{'),j=t.lastIndexOf('}');const r=take85(JSON.parse(t.slice(i,j+1)),ck.checked);out.replaceChildren(el('strong',null,'取り込みました'),`問題 ${r.n}問（⭕${r.ok}・❌${r.ng}）、単語帳 ${r.w}語${r.l?`、失点した論点 ${r.l}か所`:''}。`);ta.value=''}catch(e){out.classList.add('ng');out.replaceChildren(el('strong',null,'読み込めませんでした'),'「記録を書き出す」でコピーした文字を、最初から最後まで貼り付けてください。')}out.scrollIntoView({block:'nearest'})};
 const x=[back('ホームへ',home),el('h1',null,'85点への道から引き継ぐ'),el('div','sub','問題ごとの正誤・間違えた回数、単語帳（メモも）、失点した論点を取り込みます。何度やっても大丈夫で、新しいほうの記録が残ります。')];
 const L=(()=>{try{const o=JSON.parse(lget('jakuten-v1'));return o&&o.q&&(Object.keys(o.q).length||Object.keys(o.words||{}).length)?o:null}catch(e){return null}})();
 const ck=el('input');ck.type='checkbox';ck.checked=true;const cl=el('label','ckl');cl.append(ck,el('span',null,'失点した論点（2018〜2026年の過去問と模試）も引き継ぐ'));x.push(cl);
 x.push(el('div','lab','ボタンで取り込む'));
 if(L)x.push(btn('main',`この端末の記録を取り込む（${Object.keys(L.q).length}問・${Object.keys(L.words||{}).length}語）`,()=>run(JSON.stringify(L))));
 if(user)x.push(btn(L?'plain':'main','同じIDのクラウドの記録を取り込む',async e=>{const b=e.target;b.disabled=true;try{const s=await F.getDoc(ref('koukyo'));if(s.exists())run(s.data().json);else{out.hidden=false;out.textContent='このIDには、85点への道の記録がありませんでした。'}}catch(z){out.hidden=false;out.classList.add('ng');out.textContent='通信できませんでした。もう一度押してください。'}b.disabled=false}));
 if(!L&&!user)x.push(el('div','sub','この端末には85点への道の記録がありません。下のコピペを使ってください。'));
 x.push(el('div','lab','コピペで取り込む'));const ol=el('div','les');ol.innerHTML='<ol><li>「85点への道」（GitHub版・Claude版のどちらでも）を開く</li><li>「記録」のいちばん下で「<b>記録を書き出す</b>」を押す</li><li>ここにもどって、下の欄に貼り付け、「取り込む」を押す</li></ol>';
 x.push(ol,ta,btn('main','貼り付けた記録を取り込む',()=>run(ta.value)),out,btn('plain','85点への道を開く',()=>{location.href='../koukyo/'}));show(...x)}

/* ---------- 見た目の部品 ---------- */
const SHAPES={公共:'<circle cx="20" cy="26" r="8"/><circle cx="40" cy="20" r="9"/><circle cx="60" cy="26" r="8"/><path d="M6 68q0-24 14-24t14 24zM26 70q0-28 14-28t14 28zM46 68q0-24 14-24t14 24z"/>',
 政治:'<polygon points="6,36 40,12 74,36"/><rect x="8" y="64" width="64" height="8"/><rect x="14" y="40" width="8" height="22"/><rect x="28" y="40" width="8" height="22"/><rect x="44" y="40" width="8" height="22"/><rect x="58" y="40" width="8" height="22"/>',
 経済:'<circle cx="22" cy="20" r="12"/><rect x="14" y="52" width="14" height="20"/><rect x="33" y="38" width="14" height="34"/><rect x="52" y="24" width="14" height="48"/>',
 国際:'<circle cx="40" cy="40" r="32"/><g fill="none" stroke="var(--card)" stroke-width="2.4"><ellipse cx="40" cy="40" rx="14" ry="32"/><path d="M8 40h64M12 24h56M12 56h56"/></g>',
 融合:'<circle cx="29" cy="40" r="24" opacity=".75"/><circle cx="51" cy="40" r="24" opacity=".75"/>',
 今日:'<rect x="12" y="14" width="56" height="56" rx="8" opacity=".9"/><path d="M26 42l10 10 20-22" fill="none" stroke="var(--card)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'};
const illo=(f,r)=>{const id='k'+Object.keys(SHAPES).indexOf(f);return `<svg viewBox="0 0 80 80" aria-hidden="true"><defs><clipPath id="${id}"><rect x="0" y="${80-80*r}" width="80" height="${80*r+1}"/></clipPath></defs><g fill="currentColor" opacity=".18">${SHAPES[f]}</g><g fill="currentColor" clip-path="url(#${id})">${SHAPES[f]}</g></svg>`};
/* 紙幣の地模様（彩紋）。細い曲線を少しずつずらして重ねる */
const GUI=(()=>{const P=(R,k,a,n,ph)=>{let d='';for(let i=0;i<=n;i++){const t=i/n*Math.PI*2,q=R+a*Math.sin(k*t+ph);d+=(i?'L':'M')+(q*Math.cos(t)).toFixed(1)+' '+(q*Math.sin(t)).toFixed(1)}return `<path d="${d}Z"/>`};
 let a='',b='';for(let i=0;i<9;i++)a+=P(78,12,20,240,i*.35);for(let i=0;i<7;i++)b+=P(38,8,13,160,i*.4);
 let w='';for(let i=0;i<9;i++){let d='M-300 '+(118+i*3);for(let x=-300;x<=140;x+=8)d+=`L${x} ${(118+i*3+7*Math.sin(x/26+i*.42)).toFixed(1)}`;w+=`<path d="${d}"/>`}
 return `<svg class="gui" viewBox="-330 -92 440 260" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".7">${a}${b}${w}</g></svg>`})();
/* 進み具合の輪 */
const ring=(r,t)=>{const e=el('span','ring');const c=2*Math.PI*17;e.innerHTML=`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/><circle class="v" cx="20" cy="20" r="17" stroke-dasharray="${(c*r).toFixed(1)} ${c.toFixed(1)}"/></svg><b>${t}</b>`;return e};
const theme=f=>{app.style.setProperty('--fc',FCOL[f]||'var(--acc)')};
const STL={n:'解いてない',a:'1回⭕',d:'完了（2回⭕）',x:'間違え'};
const legend=qs=>{const c={n:0,a:0,d:0,x:0};qs.forEach(q=>c[stt(q)]++);const l=el('div','leg');for(const k in STL){const s=el('span');s.innerHTML=`<i class="dot ${k}"></i>${STL[k]} ${c[k]}`;l.append(s)}return l};
const dots=qs=>{const d=el('div','dots');qs.forEach(q=>d.append(el('i','dot '+stt(q))));return d};
const okBar=r=>{const b=bar(r);b.firstChild.style.background='var(--ok)';return b};
const frac=a=>a.length?a.filter(done).length/a.length:0;
const syncLine=()=>{const e=el('div','sub sync');setTimeout(()=>setSync(sync));return e};
const back=(t,f)=>btn('back','← '+t,f);
const starOn=t=>(st.star[t]||0)>0;
const star=t=>{const b=btn('star'+(starOn(t)?' on':''),starOn(t)?'★':'☆',e=>{e.stopPropagation();st.star[t]=(starOn(t)?-1:1)*mins();save();b.textContent=starOn(t)?'★':'☆';b.classList.toggle('on',starOn(t));b.setAttribute('aria-pressed',starOn(t))});b.setAttribute('aria-label',t+'を単語帳に入れる');b.setAttribute('aria-pressed',starOn(t));return b};

/* 解説の記法 → HTML */
function lesson(src){
 const box=el('div','les');const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
 const L=src.trim().split('\n');let i=0,h='';const figs=[];
 while(i<L.length){const l=L[i];
  if(l.startsWith('## ')){h+=`<h3>${inl(l.slice(3))}</h3>`;i++}
  else if(l[0]==='@'){figs.push(l.slice(1).trim());h+=`<div data-fig="${figs.length-1}"></div>`;i++}
  else if(l[0]==='|'){const r=[];while(i<L.length&&L[i][0]==='|')r.push(L[i++].slice(1).split('|'));const n=Math.max(...r.map(x=>x.length));h+='<div class="tblw"><table>'+r.map((x,k)=>'<tr>'+Array.from({length:n},(_,j)=>`<${k?'td':'th'}>${inl(x[j]||'')}</${k?'td':'th'}>`).join('')+'</tr>').join('')+'</table></div>'}
  else if(l.startsWith('- ')){h+='<ul>';while(i<L.length&&L[i].startsWith('- '))h+=`<li>${inl(L[i++].slice(2))}</li>`;h+='</ul>'}
  else if(/^\d+\. /.test(l)){h+='<ol>';while(i<L.length&&/^\d+\. /.test(L[i]))h+=`<li>${inl(L[i++].replace(/^\d+\. /,''))}</li>`;h+='</ol>'}
  else if(l.startsWith('> ')){h+=`<div class="trap">${inl(l.slice(2))}</div>`;i++}
  else{if(l.trim())h+=`<p>${inl(l)}</p>`;i++}}
 box.innerHTML=h;box.querySelectorAll('[data-fig]').forEach(e=>{const f=FIGS[figs[+e.dataset.fig]];if(f)f(e)});return box}

/* ---------- 画面 ---------- */
let screen='home',tab='今日';
const show=(...x)=>{app.replaceChildren(...x.filter(Boolean));scrollTo(0,0)};
const fieldQ=f=>ALL.filter(q=>q.f===f);
const units=f=>U.filter(u=>u.f===f);
const daysLeft=()=>Math.max(0,Math.ceil((EXAM-new Date(new Date().setHours(0,0,0,0)))/864e5));
function setSess(s){st.sess=s;st.sT=Date.now();save()}
function home(){mig();
 screen='home';theme(tab);const n0=ALL.filter(done).length,pc=n0/ALL.length*100,[c0]=dayN();
 const h=el('header','hero');h.innerHTML=GUI+`<div class="ht"><h1><small>公共政治経済</small>100点への道</h1><div class="hd"><span>共通テストまで</span><b>${daysLeft()}<i>日</i></b></div></div><div class="hs"><div><b>${pc.toFixed(pc<10?1:0)}<i>%</i></b><span>完了 ${n0} / ${ALL.length}</span></div><div><b>${c0}<i>/${st.goal}</i></b><span>今日の問題</span></div><div><b>${pAll().filter(x=>!x.c).length}</b><span>過去問の失点</span></div></div><div class="hb"><i style="width:${Math.max(1,pc)}%"></i></div>`;
 const fl=el('div','flasks');
 [...FIELDS,'今日'].forEach(f=>{const r=f==='今日'?Math.min(1,dayN()[0]/st.goal):frac(fieldQ(f));const b=btn('flask'+(tab===f?' sel':''),null,()=>{tab=f;home()});b.style.color=f==='今日'?'var(--acc)':FCOL[f];b.style.setProperty('--fc',f==='今日'?'var(--acc)':FCOL[f]);b.innerHTML=illo(f,r);b.setAttribute('aria-pressed',tab===f);const t=el('b',null,f);t.style.color='var(--ink)';b.append(t,el('span','sub',f==='今日'?dayN()[0]+'問':Math.round(r*100)+'%'));fl.append(b)});
 const s=st.sess;const go=s&&s.i<s.q.length?btn('main',`続きから：${s.title}（${s.i+1}/${s.q.length}）`,()=>play(s.q.map(x=>typeof x==='string'?BYID.get(x):x).filter(Boolean),s.title,s)):null;
 show(h,syncLine(),estCard(),go,fl,tab==='今日'?todayPanel():fieldPanel(tab));
}
function todayPanel(){
 const d=el('div');const n=ALL.filter(done).length,left=daysLeft(),[cnt,ok]=dayN();

 const dueQ=ALL.filter(q=>due(q)&&!(rec(q)[0]>=5)).sort((a,b)=>rec(a)[0]-rec(b)[0]||rec(b)[1]-rec(a)[1]);
 d.append(el('div','lab','今日のメニュー'));const mn=el('div','ledger');d.append(mn);
 const step=(i,t,s,f,dn)=>{const b=btn('plan'+(dn?' dn':''),null,f);const k=el('i',null,dn?'✓':i),x=el('span',null,t);x.append(el('small',null,s));b.append(k,x);mn.append(b)};
 step(1,`忘れかけを復習（${dueQ.length}問）`,dueQ.length?'間違えた問題と、日にちがたった問題から20問':'今は復習する問題がない',()=>dueQ.length?play(shuffle(dueQ.slice(0,20)),'復習'):0,!dueQ.length);
 step('★',`過去問で抜けていた知識（${PRI.filter(done).length}/${PRI.length}語）`,'過去問と照らして見つけた、落としやすい用語。最初にここから',()=>play(order(PRI).slice(0,20),'抜けていた知識'),PRI.every(done));
 if(SG.length)step('☆',`直前チェックで見つかった知識（${SG.filter(done).length}/${SG.length}問）`,'宗教・思想・判例・戦後史など、総整理と照らして足した用語と問題',()=>play(order(SG).slice(0,20),'直前チェック'),SG.every(done));
 const nu=nextUnit();
 if(nu)step(2,`次の単元「${nu.name}」`,st.read[nu.id]?'解説は読んだ。問題と用語を解こう':'くわしい解説を読んでから、問題へ',()=>unitPage(nu),false);
 step(3,`新しい問題をまぜて${st.goal}問`,`今日は${cnt}問（正解${ok}問）。目標は${st.goal}問`,()=>play(mix(st.goal),'今日の演習'),cnt>=st.goal);
 step(4,'計算ドリル 5問','数字が毎回変わる。全分野から',()=>play(genMix(5),'計算ドリル'),false);
 {const v=y=>st.yo[y.id]||[[],0,0,0,0],Y=YOS.find(y=>!v(y)[3]&&v(y)[0].some(z=>z!=null))||YOS.find(y=>!v(y)[3])||YOS[1],y=v(Y),n=y[0].filter(z=>z!=null).length,o=YOS.filter(z=>v(z)[3]).map(z=>z.title.slice(-3)+' '+v(z)[4]+'点').join('、');step(5,Y.title+'（32問・60分・100点）',(y[3]?'答え合わせと解説を見る':n?`途中まで解いた（${n}／32問）`:'今年の傾向に合わせて作った、本番と同じ形の1回分')+(o?`　${o}`:''),()=>yosoPage(Y),!!y[3])}
 step(6,'共テ模試（毎回ちがう32問）',st.ct.filter(x=>x.f==='模試')[0]?`最高 ${Math.max(...st.ct.filter(x=>x.f==='模試').map(x=>x.s))}点`:'知識・資料・計算をまぜた本番形式',mockIntro,false);
 const g=el('div','panel');g.append(el('div','sub','1日の目標。2次試験の勉強時間を残せる量にしよう。'));const ch=el('div','chips');[10,20,40,60,100].forEach(v=>ch.append(btn('chip'+(st.goal===v?' on':''),v+'問',()=>{st.goal=v;st.gT=Date.now();save();home()})));g.append(ch);
 const core=ALL.filter(q=>q.src!=='用語'&&!done(q)).length;g.append(el('div','sub',left&&core?`残りは問題${core}問と用語${ALL.length-n-core}語。本番まで${left}日なので、全部を目指すより、★→次の単元→復習の順に進めるのが効率的。単元は、失点しやすい順に出る。`:''));d.append(g);
 const pm=pAll().filter(x=>!x.c).length;step('過','過去問の間違いを登録',pm?`登録した間違い${pm}問に関係する、アプリの問題を解ける`:'間違えた設問を選ぶと、同じ知識を問う問題が集まる',pastPage,false);
 step('読',`解説まとめ（${U.length}単元）`,`解説・動画・年表を1か所で。読んだ解説 ${U.filter(u=>st.read[u.id]).length}／${U.length}`,()=>bookPage(),false);
 d.append(el('div','lab','弱点'));
 const miss=ALL.filter(q=>rec(q)[1]>0&&!done(q)).sort((a,b)=>rec(b)[1]-rec(a)[1]);const p=el('div','pair');p.append(btn('plain',`間違いノート（${miss.length}）`,()=>missPage(miss)),btn('plain',`単語帳（${Object.keys(st.star).filter(starOn).length}語）`,starPage));d.append(p);
 const weak=U.filter(u=>u.items.concat(u.words).some(q=>st.q[q.id])).map(u=>{const a=u.items.concat(u.words).filter(q=>st.q[q.id]);return[u,a.filter(q=>rec(q)[0]===0).length/a.length]}).filter(x=>x[1]>=.25).sort((a,b)=>b[1]-a[1]).slice(0,3);
 weak.forEach(([u,r])=>d.append(btn('stage',`${u.name}（間違い${Math.round(r*100)}%）`,()=>unitPage(u))));
 d.append(el('div','lab','調べる'));d.append(btn('plain',`用語と解説を検索（${TERM.size}語）`,searchPage));
 if(st.ct.length){d.append(el('div','lab','点数の記録'));st.ct.slice(0,8).forEach(x=>{const k=new Date(x.t);const e=el('div','sub',`${k.getMonth()+1}/${k.getDate()} ${x.f}　${x.s}点／${x.n}点`);d.append(e,okBar(x.s/x.n))})}
 d.append(el('div','lab','記録とアカウント'));
 const a=el('div','card');a.style.cssText='font-weight:400;font-size:15px;white-space:normal';const id=user&&user.email?user.email.split('@')[0]:'';
 a.append(el('b',null,id?'ログイン中：'+id:'ログインしていません'),syncLine());
 if(sync==='rule'){const r=el('div','sub');r.innerHTML='管理者は<a href="../rules.html">ルールのページ</a>から、新しいルールを公開してください。';a.append(r)}
 if(user){a.append(btn('plain','ログアウト',async()=>{await push();await F.signOut(auth);ldel('seikei-uid');location.reload()}))}else a.append(btn('plain','ログイン・登録',login));
 d.append(a);
 d.append(btn('plain','85点への道から、正誤・単語帳・失点を取り込む',()=>importPage()));
 let arm=false;const rs=btn('plain sub','この端末と、アカウントの記録を消す',()=>{if(!arm){arm=true;rs.textContent='もう一度押すと、全部消えます';return}const g=st.goal;st=blank();st.goal=g;st.reset=Date.now();st.sT=Date.now();save();home()});d.append(rs);
 return d}
/* 失点が多く、配点の大きい単元から */
const ORDER='e5 i1 x1 p5 e4 i3 i4 e2 p9 p6 p10 i5 e8 e9 e3 e6 p8 i2 p4 x2 k3 k2 p7 e7 p3 k4 p2 p1 e1 x3 k1 k5'.split(' ');
const nextUnit=()=>{const o=U.filter(u=>frac(u.items)<1).sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));return o.find(u=>st.read[u.id])||o[0]};
/* 過去問と照らして見つけた、抜けやすい知識 */
const SG=(window.SOGO||[]).map(t=>BYID.get(hid(t))).filter(Boolean);
const PRI='パグウォッシュ会議|ASEAN地域フォーラム|名古屋議定書|累積債務問題|重債務貧困国|資源ナショナリズム|ねじれ国会|株式の持ち合い|損失補償|合区|法定外税|エスノセントリズム|旧優生保護法違憲判決|欧州中央銀行|保護する責任|拘禁刑|相対的貧困率|貸借対照表|GDPデフレーター|実質金利|ISバランス|国内総支出（GDE）|ローレンツ曲線|購買力平価|国籍法違憲判決|婚外子相続分違憲決定|再婚禁止期間違憲判決|成年後見制度|消費性向|労働審判|36協定|M字カーブ|ユニオン・ショップ|高度プロフェッショナル制度|共通だが差異ある責任|ケネディ・ラウンド|東京ラウンド|ウルグアイ・ラウンド|ドーハ・ラウンド|ルワンダ内戦|コソボ紛争|クルド人|カシミール紛争|ロヒンギャ|育成就労制度|フリーランス新法|インボイス制度|カーボン・プライシング|株主代表訴訟|ステークホルダー|パブリックコメント|ゲリマンダー|社会関係資本|関係人口|利回り|マネタリーベース|市中消化の原則|信託統治理事会|ヘッジファンド|PKO参加5原則'.split('|').map(t=>TERM.get(t)).filter(x=>x&&x.q).map(x=>x.q);
function mix(n){const pool=ALL.filter(q=>!done(q)),out=[],per={};pMark();const sc=q=>(q.src==='用語'?0:3)+(PLOST.has(q.id)?4:0)+(rec(q)[1]&&!done(q)?4:0)+(st.q[q.id]?0:1)+(q.u&&st.read[q.u.id]?3:0)+Math.random()*5;
 for(const [,q] of pool.map(q=>[sc(q),q]).sort((a,b)=>b[0]-a[0])){const k=q.name;if((per[k]||0)>=3)continue;per[k]=(per[k]||0)+1;out.push(q);if(out.length>=n)break}
 return shuffle(out.length?out:shuffle(ALL).slice(0,n))}
function fieldPanel(f){
 const d=el('div','fieldp');const qs=fieldQ(f);
 d.append(legend(qs));
 d.append(btn('main',`共テラン（${f}・10問・30点満点）`,()=>play(ctRun(f),'共テラン：'+f)));
 const c=st.ct.filter(x=>x.f===f);if(c.length)d.append(el('div','sub',`これまで${c.length}回・最高${Math.max(...c.map(x=>x.s))}点・直近${c[0].s}点`));
 const p=el('div','pair');p.append(btn('plain','計算ドリル',()=>play(genCalc(f,5),f+'の計算ドリル')),btn('plain','公式カード',()=>cards(OLD.cards.filter(x=>x[0]===f).map(x=>({t:x[1],m:x[2]})),f+'の公式カード',()=>{tab=f;home()})));d.append(p);
 d.append(el('div','lab','単元ごとに、解説から'));
 units(f).forEach((u,i)=>{const all=u.items.concat(u.words),r=frac(all),b=el('div','word unit');const t=el('div','uh');const tx=el('div');tx.append(el('b','un',u.name),el('div','sub',u.tip));t.append(el('span','no',String(i+1).padStart(2,'0')),tx,ring(r,r===1?'✓':Math.round(r*100)));b.append(t);const w=el('div','pair');
  w.append(btn(st.read[u.id]?'plain':'main',st.read[u.id]?'解説 ✓':'解説',()=>unitPage(u)),btn('plain',`問題 ${u.items.filter(done).length}/${u.items.length}`,()=>play(order(u.items),u.name)),btn('plain',`用語 ${u.words.filter(done).length}/${u.words.length}`,()=>play(order(u.words).slice(0,20),u.name+'の用語')));b.append(w);d.append(b)});
 const old=OLDS.filter(S=>S.f===f),sec=(t,l)=>{if(!l.length)return;const e=el('details'),s=el('summary');s.append(el('span',null,t),el('span','sub',Math.round(frac(l.flatMap(S=>S.items))*100)+'%'));e.append(s);l.forEach(S=>{const b=btn('stage',null,()=>play(order(S.items),S.name));b.append(el('span',null,(frac(S.items)===1?'✓ ':'')+S.name),dots(S.items),el('div','sub','合言葉：'+S.tip));e.append(b)});d.append(e)};
 sec('共テ形式（計算・資料・思考）',old.filter(S=>S.src==='共テ対策'));

 /* 自分が登録した間違いに対応する問題。過去問で×をつけるたびに増える */
 const lost=pAll().filter(x=>!x.c&&x.us[0].f===f),lq=uniq(lost.flatMap(x=>x.qs)),e=el('details'),s=el('summary');e.className='lost';s.append(el('span',null,'過去の試験で失点した論点'),el('span','sub',lost.length?`${lost.length}か所・${Math.round(frac(lq)*100)}%`:'0か所'));e.append(s);
 if(lost.length){if(lost.length)e.open=lost.length<=3;e.append(btn('main',`失点した論点をまとめて解く（${lq.length}問）`,()=>play(order(lq).slice(0,20),'失点した論点')));lost.sort((a,b)=>b.pt-a.pt).forEach(x=>{const b=btn('stage',null,()=>play(order(x.qs),x.n));b.append(el('span',null,(frac(x.qs)===1?'✓ ':'')+x.n),dots(x.qs),el('div','sub',x.w||x.m||x.us[0].name));e.append(b)})}
 else e.append(el('div','sub','まだ登録がありません。過去問で間違えた設問に×をつけると、対応する問題がここに増えます。'));
 e.append(btn('plain','過去問の間違いを登録する',pastPage));d.append(e);
 return d}
const order=a=>shuffle(a).sort((x,y)=>done(x)-done(y)||(rec(y)[1]>0&&!done(y))-(rec(x)[1]>0&&!done(x)));
function ctRun(f){pMark();const q=fieldQ(f),n=l=>shuffle(l).sort((a,b)=>done(a)-done(b));return shuffle([...n(q.filter(x=>x.src==='新しい問題')).slice(0,4),...n(q.filter(x=>x.src==='共テ形式')).slice(0,2),...n(q.filter(x=>x.src==='論点')).sort((a,b)=>PLOST.has(b.id)-PLOST.has(a.id)).slice(0,2),...genCalc(f,2)]).slice(0,10)}
/* 単元の動画。最後まで見ると記録に残る */
function movie(u,next){return MOVIE.make(u.id,{seen:()=>{st.mv[u.id]=mins();save()},next:next||[[`この単元の問題（${u.items.length}問）`,()=>play(order(u.items),u.name)]]})}
/* ---------- 解説まとめ：全単元の解説・動画・年表を1か所で ---------- */
const ERA=[[1788,'近代の始まり'],[1913,'資本主義と帝国主義'],[1945,'二度の大戦'],[1973,'復興と冷戦'],[1991,'石油危機から冷戦の終わり'],[2007,'グローバル化'],[9999,'危機と見直し']];
let bookTab='解説',bookF='すべて';
function bookPage(t){if(t)bookTab=t;screen='book';theme(bookF==='すべて'?'':bookF);const us=U.filter(u=>bookF==='すべて'||u.f===bookF),b=el('div'),tabs=el('div','seg'),ch=el('div','chips');
 ['解説','動画','年表'].forEach(x=>{const k=btn(x===bookTab?'on':'',x,()=>bookPage(x));k.setAttribute('aria-pressed',x===bookTab);tabs.append(k)});
 ['すべて',...FIELDS].forEach(f=>ch.append(btn('chip'+(f===bookF?' on':''),f,()=>{bookF=f;bookPage()})));
 if(bookTab==='解説'){const i=el('input'),l=el('div'),info=el('div','sub');i.type='search';i.placeholder='解説の中を探す（例：信託、流動性）';i.setAttribute('aria-label','解説の中を探す');
  const N=s=>s.normalize('NFKC').toLowerCase().replace(/\*\*/g,'');const D=us.map(u=>{const d=el('details','bk'),s=el('summary'),x=el('span'),m=el('span','sub',st.read[u.id]?'✓':'');x.append(document.createTextNode(u.name),el('small',null,MOVIE.q(u.id)||u.tip));s.append(x,m);s.style.setProperty('--fc',FCOL[u.f]);d.style.setProperty('--fc',FCOL[u.f]);d.append(s);
   d.ontoggle=()=>{if(!d.open||d.dataset.on)return;d.dataset.on=1;const c=el('div','bkb');c.append(el('div','fb','合言葉：'+u.tip),movie(u),lesson(u.les));const p=el('div','pair');p.append(btn('main',`問題 ${u.items.length}問`,()=>play(order(u.items),u.name)),btn('plain',`用語 ${u.terms.length}語`,()=>cards(u.terms,u.name+'の用語カード',()=>bookPage())));c.append(p,btn('plain sub','閉じる',()=>{d.open=false;d.scrollIntoView({block:'start'})}));d.append(c);if(!st.read[u.id]&&'IntersectionObserver'in window){const o=new IntersectionObserver(e=>{if(e.some(z=>z.isIntersecting)){st.read[u.id]=mins();save();m.textContent='✓';o.disconnect()}});o.observe(p)}};return[u,d]});
  const run=()=>{const k=N(i.value.trim());let n=0;D.forEach(([u,d])=>{const h=!k||N(u.name+u.tip+u.les).includes(k);d.hidden=!h;n+=h});info.textContent=k?`「${i.value.trim()}」が出てくる解説 ${n}件`:`${us.length}単元。題名を押すと開きます。✓は読んだ解説。`};
  i.oninput=run;const all=btn('plain','全部ひらく',()=>{const o=D.some(([,d])=>!d.hidden&&!d.open);D.forEach(([,d])=>{if(!d.hidden)d.open=o});all.textContent=o?'全部とじる':'全部ひらく'});
  let f='';D.forEach(([u,d])=>{if(u.f!==f){f=u.f;l.append(el('div','lab',f))}l.append(d)});run();b.append(i,info,all,l)}
 else if(bookTab==='動画'){const n=us.filter(u=>st.mv[u.id]).length;b.append(el('div','sub',`図と音声・字幕で、流れと理由を見せます。音声は切れます。見終わった動画 ${n}／${us.length}本`));const box={};
  us.forEach((u,k)=>{const d=el('div','bkm'),x=us[k+1];d.append(el('b',null,(st.mv[u.id]?'✓ ':'')+u.name));box[u.id]=movie(u,[x?['次の動画：'+x.name,()=>{box[x.id].scrollIntoView({block:'center'});box[x.id].start()}]:null,['解説を読む',()=>unitPage(u)],['問題を解く',()=>play(order(u.items),u.name)]]);d.append(box[u.id]);b.append(d)})}
 else{b.append(el('div','sub','分野のちがう出来事も、同じ時代に並べると理由が見えます。行を押すと、その単元の解説へ。'));const ys=MOVIE.years().filter(y=>bookF==='すべて'||U.find(u=>u.id===y[5]).f===bookF);let g=null;const w=el('div','yrs');
  ys.forEach(y=>{const e=ERA.find(z=>y[0]<=z[0])[1];if(e!==g){g=e;w.append(el('div','lab',e))}const u=U.find(z=>z.id===y[5]),r=btn('yw',null,()=>unitPage(u));r.style.setProperty('--fc',FCOL[u.f]);r.append(el('b',null,y[1]));const t=el('span',null,y[3]);t.append(el('small',null,y[4]),el('em',null,u.f+'・'+u.name));r.append(t);w.append(r)});b.append(w)}
 show(back('ホームへ',home),el('h1',null,'解説まとめ'),tabs,ch,b,syncLine())}
function unitPage(u,anchor){theme(u.f);
 screen='unit';const L=units(u.f),i=L.indexOf(u);
 const h=el('h1',null,u.name);h.style.marginTop='14px';
 const dt=el('details'),s=el('summary');s.append(el('span',null,`用語の一覧（${u.terms.length}語）`));dt.append(s);u.terms.forEach(x=>{const r=el('div','term');r.append(el('b',null,x.t),star(x.t),el('p',null,x.m));dt.append(r)});
 const p=el('div','pair');p.append(btn('plain','用語カード',()=>cards(u.terms,u.name+'の用語カード',()=>unitPage(u))),btn('plain','用語テスト20問',()=>play(order(u.words).slice(0,20),u.name+'の用語')));
 const nx=L[i+1];
 show(back(u.f+'へ',()=>{tab=u.f;home()}),h,el('div','fb','合言葉：'+u.tip),movie(u),lesson(u.les),dt,p,btn('main',`この単元の問題（${u.items.length}問）`,()=>play(order(u.items),u.name)),nx?btn('plain','次の単元：'+nx.name,()=>unitPage(nx)):null,syncLine());
 if(!st.read[u.id]){const last=app.querySelector('.main');if('IntersectionObserver'in window){const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){st.read[u.id]=mins();save();o.disconnect()}});o.observe(last)}}
}
/* ---------- 過去問：間違いを登録すると、関係する問題が集まる ---------- */
/* st.px['冊子|解答番号']=[1なら不正解, 原因, 更新(分), 1なら解き直し済み, メモ]　st.pd[冊子]=[採点を終えた, 時刻]　st.pc[id]=[冊子と問題, 単元, メモ, 原因, 時刻, 1解き直し済み・2削除] */
const PAST=window.PAST||[],PWHY=['','知識不足','読み違い','計算ミス','時間切れ'];
const pk=(e,q)=>e.id+'|'+q[2],pst=k=>st.px[k]||[0,0,0,0,''],pUnits=q=>q[5].split(' ').map(i=>U.find(u=>u.id===i)).filter(Boolean),stageQs=id=>{const S=OLDS.find(o=>o.id===id);return S?S.items:[]};
const L85=new Map((window.LOST85||[]).map(x=>[x[0],x[1]]));
/* 設問に関係する問題。同じ知識を問うものがない設問（資料の読み取りなど）は、同じ単元から */
const pIds=q=>q[8].split(' ').map(i=>BYID.get(i)).filter(Boolean);
const pQs=(q,k)=>{const l=uniq([...pIds(q),...stageQs(L85.get(k))]);return l.length?l:pUnits(q).flatMap(u=>u.items).slice(0,6)};
const uniq=a=>[...new Set(a)];
/* 自分で足した問題は、メモの言葉に合う問題を単元からさがす */
function ownQs(v,u){if(v[6])return stageQs(v[6]);const w=v[2].split(/[\s、。・,／]+/).filter(x=>x.length>1),l=u.items.concat(u.words).filter(q=>{const t=q.q+(typeof q.a==='string'?q.a:'')+(q.e||'');return w.some(x=>t.includes(x))});return (l.length?l:u.items).slice(0,12)}
const pScore=e=>e.q.reduce((a,q)=>a+(pst(pk(e,q))[0]?0:q[4]),0);
const pSet=(k,f)=>{const v=pst(k).slice();f(v);v[2]=mins();st.px[k]=v;save()};
function pAll(){const a=[];for(const e of PAST)for(const q of e.q){const k=pk(e,q),v=st.px[k];if(v&&v[0])a.push({k,n:`${e.name}　第${q[0]}問 ${q[1]}`,us:pUnits(q),w:q[6],pt:q[4],why:v[1],c:v[3],m:v[4],pg:e.g==='y'?0:q[7],qs:pQs(q,k)})}
 for(const k in st.pc){const v=st.pc[k],u=U.find(x=>x.id===v[1]);if(v[5]<2&&u)a.push({k,own:1,n:v[0],us:[u],w:'',pt:v[7]||0,why:v[3],c:v[5],m:v[2],qs:ownQs(v,u)})}return a}
/* 登録した間違いに関係する問題（まだ完了していないものを先に） */
const pLostQ=()=>uniq(pAll().filter(x=>!x.c).flatMap(x=>x.qs));
const mig=()=>{let c=0;for(const k in st.pc){const v=st.pc[k],t=(window.MOVE85||{})[v[0]];if(t&&v[5]<2){if(!st.px[t]||!st.px[t][2])st.px[t]=[1,v[3],v[4],v[5],''];st.pc[k]=[...v];st.pc[k][5]=2;st.pc[k][4]=mins();c=1}}if(c)save()};
let PLOST=new Set();const pMark=()=>{PLOST=new Set(pLostQ().map(q=>q.id))};
function pRel(qs,title,exit){const d=el('div');if(!qs.length)return d;const n=qs.filter(done).length;d.append(btn('main',`関係する問題を解く（${qs.length}問${n?`・完了${n}`:''}）`,()=>play(order(qs),title)));
 const t=el('details'),s=el('summary');s.append(el('span',null,'どの問題か見る'));t.append(s);qs.forEach(q=>{const x=(q.t==='w'?q.a+'：':'')+q.q.replace(/\n/g,' ');t.append(el('div','sub',(done(q)?'✓ ':'・')+x.slice(0,80)+(x.length>80?'…':'')+`（${q.name}）`))});d.append(t);return d}
function pMiss(x,re){const d=el('div','word');d.append(el('b',null,x.n));if(x.w)d.append(el('div',null,x.w));if(x.m)d.append(el('div','sub','メモ：'+x.m));d.append(el('div','sub',[x.pt?`−${x.pt}点`:'',PWHY[x.why],x.pg?`PDF ${x.pg}ページ`:''].filter(Boolean).join('　')));
 if(x.qs.length)d.append(pRel(x.qs,x.n));const c=el('div','chips');x.us.forEach(u=>c.append(btn('chip','解説：'+u.name,()=>unitPage(u))));
 c.append(btn('chip',x.c?'未解決にもどす':'解き直して正解した',()=>{if(x.own){st.pc[x.k][5]=x.c?0:1;st.pc[x.k][4]=mins();save()}else pSet(x.k,v=>{v[3]=x.c?0:1});re()}));if(x.own)c.append(btn('chip','消す',()=>{st.pc[x.k][5]=2;st.pc[x.k][4]=mins();save();re()}));d.append(c);return d}
function pastPage(){mig();theme('');screen='past';const y=scrollY,all=pAll(),act=all.filter(x=>!x.c),fin=all.filter(x=>x.c),qs=order(pLostQ()),x=[back('ホームへ',home),el('h1',null,'過去問')];
 x.push(el('div','sub','間違えた設問の「×」を押すと、同じ知識を問うアプリの問題が集まります。問題文は載せていないので、手元の冊子やPDFで解いてから登録してください。'));
 if(act.length){x.push(btn('main',`間違いの復習を20問（全${qs.length}問）`,()=>play(qs.slice(0,20),'過去問の弱点')));
  const by=new Map();act.forEach(a=>a.us.forEach((u,i)=>{const v=by.get(u)||[0,[]];v[0]+=i?0:a.pt;v[1].push(a);by.set(u,v)}));const l=[...by].sort((a,b)=>b[1][0]-a[1][0]||b[1][1].length-a[1][1].length),mx=Math.max(1,...l.map(v=>v[1][0]));
  x.push(el('div','lab','足りない知識（失点の多い単元の順）'));l.forEach(([u,[p,m]])=>{const t=el('details'),s=el('summary');s.append(el('span',null,u.name),el('span','sub',(p?`−${p}点　`:'')+m.length+'問'));t.append(s,okBar(p/mx));t.append(btn('plain',`この単元の問題（${u.items.length}問）`,()=>play(order(u.items),u.name)));m.forEach(a=>t.append(pMiss(a,pastPage)));x.push(t)});
  x.push(el('div','lab','間違えた原因'),el('div','sub',PWHY.slice(1).map((w,i)=>`${w} ${act.filter(a=>a.why===i+1).length}問`).join('　')))}
 const sx=Object.values(exNow());if(sx.length){x.push(el('div','lab','過去問の推定点'),el('div','sub','間違いに関係する問題を2回連続で正解していくと、点が戻っていきます。金色が取り返した分。'));sx.forEach(y=>x.push(exRow(y)))}
 x.push(el('div','lab','採点して登録する'));PAST.forEach(e=>{const m=e.q.filter(q=>pst(pk(e,q))[0]).length,d=(st.pd[e.id]||[0])[0];const b=btn('stage',null,()=>e.g==='y'?yosoPage(yof(e.id)):examPage(e));b.append(el('span',null,(d?'✓ ':'')+e.name),el('div','sub',e.sub+(d?`　${pScore(e)}点　間違い${m}問`:m?`　採点の途中（間違い${m}問）`:'')));x.push(b)});
 const t=el('details'),s=el('summary');s.append(el('span',null,'一覧にない問題を登録する'));const n=el('input'),g=el('select'),w=el('select'),o=el('input');n.maxLength=40;n.placeholder='例：2022年本試 政経 第2問 問3';n.setAttribute('aria-label','冊子と問題');o.maxLength=100;o.placeholder='足りなかった知識など';o.setAttribute('aria-label','メモ');g.setAttribute('aria-label','単元');w.setAttribute('aria-label','原因');
 U.forEach(u=>{const z=el('option',null,u.f+'：'+u.name);z.value=u.id;g.append(z)});PWHY.forEach((c,i)=>{const z=el('option',null,c||'原因を選ばない');z.value=i;w.append(z)});
 t.append(s,el('div','sub','ほかの年度や模試の間違いも、単元に結びつけて残せます。'),el('div','lab','冊子と問題'),n,el('div','lab','単元'),g,el('div','lab','原因'),w,el('div','lab','メモ'),o,btn('main','登録する',()=>{if(!n.value.trim()){n.focus();return}st.pc['o'+Date.now().toString(36)]=[n.value.trim(),g.value,o.value.trim(),+w.value,mins(),0];save();pastPage()}));x.push(t);
 if(fin.length){const f=el('details'),z=el('summary');z.append(el('span',null,`解き直して正解した問題（${fin.length}問）`));f.append(z);fin.forEach(a=>f.append(pMiss(a,pastPage)));x.push(f)}
 show(...x,syncLine());window.scrollTo(0,Math.min(y,0))}
function examPage(e){screen='exam';const sc=el('b','psc'),ln=el('div','exl'),up=()=>{const w=pScore(e);let g=0;e.q.forEach(q=>{const k=pk(e,q),v=pst(k);if(v[0])g+=q[4]*recov({c:v[3],qs:pQs(q,k)})});sc.textContent=r0(w+g)+'点';ln.replaceChildren(exBar({raw:w,now:w+g}),el('div','sub',g>.04?`採点したとき ${w}点　取り返した分 +${r0(g)}点　＝ 今の推定 ${r0(w+g)}点`:'間違いに関係する問題を解いていくと、ここの点が上がります。'))};up();const h=el('div','row');h.append(el('h1',null,e.name),sc);
 const x=[back('過去問の一覧へ',pastPage),h,ln,el('div','sub',`間違えた設問の×を押してください。押すたびに保存されます。ページは${e.g==='m'?'お手元の問題集':'tu'.includes(e.g)?'大学入試センターの問題PDF（科目ごと）':'『'+e.pn+'』のPDF'}の番号です。`)];let g=0;
 e.q.forEach(q=>{if(q[0]!==g){g=q[0];x.push(el('div','lab','第'+g+'問'))}const k=pk(e,q),d=el('div','word pr'),b=el('div','row'),l=el('div');l.append(el('b',null,`${q[1]}`),el('div','sub',`解答番号${q[2]}　正解 ${q[3]}　${q[4]}点　p.${q[7]}${q[9]?`　正答率${q[9]}%`:''}`));const ox=el('div','pox'),more=el('div');
  const draw=()=>{const v=pst(k),o=btn(v[0]?'':'on','○',()=>{pSet(k,z=>{z[0]=0});draw();up()}),n=btn(v[0]?'on ng':'','×',()=>{pSet(k,z=>{z[0]=1;z[3]=0});draw();up()});o.setAttribute('aria-pressed',!v[0]);n.setAttribute('aria-pressed',!!v[0]);o.setAttribute('aria-label',q[1]+' 正解');n.setAttribute('aria-label',q[1]+' 不正解');ox.replaceChildren(o,n);more.replaceChildren();
   if(!v[0])return;more.append(el('div','fb ng','必要な知識：'+q[6]),pRel(pQs(q,k),`${e.name} 第${q[0]}問 ${q[1]}`));
   const u=el('div','chips');pUnits(q).forEach(y=>u.append(btn('chip','解説：'+y.name,()=>unitPage(y))));more.append(u);const w=el('div','chips');PWHY.slice(1).forEach((c,i)=>w.append(btn('chip'+(v[1]===i+1?' on':''),c,()=>{pSet(k,z=>{z[1]=z[1]===i+1?0:i+1});draw()})));
   const m=el('input');m.maxLength=100;m.placeholder='メモ（どう間違えたか）';m.value=v[4]||'';m.setAttribute('aria-label',q[1]+'のメモ');m.onchange=()=>pSet(k,z=>{z[4]=m.value.trim()});more.append(w,m)};draw();b.append(l,ox);d.append(b,more);x.push(d)});
 let arm=false;const rs=btn('plain sub','この回の登録を消す',()=>{if(!arm){arm=true;rs.textContent='もう一度押すと消えます';return}e.q.forEach(q=>{const k=pk(e,q);if(st.px[k])st.px[k]=[0,0,mins(),0,'']});st.pd[e.id]=[0,mins()];save();examPage(e)});
 show(...x,btn('main','採点を終える',()=>{st.pd[e.id]=[1,mins()];save();pastPage()}),rs,syncLine())}
function cards(list,title,exit){screen='cards';const q=shuffle(list);let i=0,ok=0;
 const next=()=>{if(i>=q.length)return show(el('h1',null,title+' おわり'),el('div','card',`覚えた ${ok}枚／${list.length}枚`),btn('main','もう一度',()=>cards(list,title,exit)),btn('plain','もどる',exit));
  const c=q[i],t=el('div','top');t.append(btn('','中断',exit),el('span','sub',`${i+1}/${q.length}`));const b=el('div','fb',c.m);b.style.whiteSpace='pre-line';b.hidden=true;const r=el('div','ox');r.hidden=true;const a=btn('opt','まだ',()=>{q.splice(Math.min(q.length,i+5),0,c);i++;next()}),y=btn('opt','覚えた',()=>{ok++;i++;next()});a.style.fontSize=y.style.fontSize='18px';r.append(a,y);const v=btn('main','答えを見る',()=>{b.hidden=false;r.hidden=false;v.hidden=true});show(t,bar(i/q.length),el('div','card',c.t),v,b,r)};next()}
function missPage(l){screen='miss';const x=l.slice(0,60).map(q=>{const c=el('div','word imp'),b=el('span');const t=(q.t==='w'?q.a+'：':'')+q.q.replace(/\n/g,' ');b.append(el('strong',null,t.slice(0,70)+(t.length>70?'…':'')),el('div','sub',q.f+'・'+q.name));c.append(el('b',null,rec(q)[1]+'回'),b);if(q.u)b.append(btn('back','解説を読む',()=>unitPage(q.u)));return c});
 show(back('ホームへ',home),el('h1',null,'間違いノート'),el('div','sub','間違えた回数の多い順。2回連続⭕で消える。'),l.length?btn('main',`上から${Math.min(20,l.length)}問を解き直す`,()=>play(l.slice(0,20),'解き直し')):el('div','fb','いま残っている間違いはありません。'),...x)}
function termRow(x){const r=el('div','term');r.append(el('b',null,x.t),star(x.t),el('p',null,x.m));if(x.memo)r.append(el('p','sub','メモ：'+x.memo));if(x.u)r.append(btn('back',x.u.name+'の解説',()=>unitPage(x.u)));return r}
function starPage(){screen='star';const l=Object.keys(st.star).filter(starOn).sort((a,b)=>st.star[b]-st.star[a]).map(wordOf).filter(Boolean);show(back('ホームへ',home),el('h1',null,'単語帳'),l.length?btn('main','カードで確認',()=>cards(l,'単語帳',starPage)):el('div','fb','用語の☆を押すと、ここに集まります。'),...l.map(termRow))}
function searchPage(){screen='search';const i=el('input');i.type='search';i.placeholder='例：最恵国待遇、合区、貸借対照表';i.setAttribute('aria-label','用語と解説を検索');const o=el('div');
 const run=()=>{const k=i.value.normalize('NFKC').trim().toLowerCase();if(!k)return o.replaceChildren(el('div','sub','用語の名前でも、説明の言葉でも探せます。'));const N=s=>s.normalize('NFKC').toLowerCase();const l=[...TERM.values()].filter(x=>N(x.t+x.m).includes(k)).sort((a,b)=>N(b.t).includes(k)-N(a.t).includes(k)||a.t.length-b.t.length);const us=U.filter(u=>N(u.les.replace(/\*\*/g,'')).includes(k));o.replaceChildren(...(us.length?[el('div','lab','この言葉が出てくる解説')]:[]),...us.slice(0,6).map(u=>btn('stage',u.f+'：'+u.name,()=>unitPage(u))),el('div','lab',`用語 ${l.length}件`),...l.slice(0,40).map(termRow))};
 i.oninput=run;show(back('ホームへ',home),el('h1',null,'検索'),i,o);run();i.focus()}

/* ---------- 問題を解く ---------- */
const optsOf=q=>q.t==='w'?termOpts(q):q.fixed||shuffle([q.a,...q.w]);
function record(q,ok){if(!q.gen){const r=rec(q).slice();r[0]=ok?r[0]+1:0;if(!ok)r[1]++;r[2]=mins();st.q[q.id]=r}const d=dayN().slice();d[0]++;if(ok)d[1]++;st.day[today()]=d;const k=Object.keys(st.day);if(k.length>90)delete st.day[k[0]]}
function play(queue,title,from){
 queue=queue.slice();if(!queue.length)return home();pMark();
 let i=0,first=0,combo=0;const total=from?from.total:queue.length,missed=new Set(),again=new Set();
 if(from){i=from.i;first=from.first;from.miss.forEach(x=>{const q=queue.find(y=>y.id===x);if(q)missed.add(q)});from.again.forEach(x=>{const q=queue.find(y=>y.id===x);if(q)again.add(q)})}
 const keep=n=>setSess({title,q:queue.map(q=>q.gen?q:q.id),i:n,total,first,miss:[...missed].map(q=>q.id).filter(Boolean),again:[...again].map(q=>q.id).filter(Boolean)});
 const next=()=>{
  if(i>=queue.length)return result();screen='play';const q=queue[i];theme(q.f);let ans=false;
  const t=el('div','top');t.append(btn('','中断',home),el('span','sub',`${title} ${i+1}/${queue.length}`),el('span','sub',combo>1?combo+'連続':''));
  const s=stt(q);show(t,bar(i/queue.length),q.gen?null:el('span','st '+s,{n:'未解答',a:'⭕ 1回（あと1回で完了）',x:'❌ 前に間違えた問題',d:'完了'}[s]),el('div','sub',`${q.f}・${q.src}・${q.name}${PLOST.has(q.id)?'・過去問で×':''}`),el('div','card',q.t==='w'?'次の説明に当てはまる用語は？\n\n'+q.q:q.q));
  const fin=(ok,right)=>{if(ans)return;ans=true;app.querySelectorAll('.opt').forEach(b=>b.disabled=true);
   if(ok){combo++;if(!again.has(q))first++}else{combo=0;missed.add(q);if(!again.has(q)){again.add(q);queue.splice(Math.min(queue.length,i+4),0,q)}}
   const bf=ok&&!q.gen?snap():0;record(q,ok);keep(i+1);
   const f=el('div','fb'+(ok?(done(q)&&!q.gen?' win':' one'):' ng'));f.setAttribute('role','status');f.append(el('strong','big',ok?(q.gen?'⭕ 正解':done(q)?'🎉 完了！2回連続⭕':'⭕ 1回目　あと1回で完了'):'❌ 間違い'));if(!ok)f.append(el('strong',null,right));
   if(q.t==='w'){const x=q.u.terms.find(z=>z.t===q.a);f.append(el('div',null,q.a+'：'+q.q));if(x)f.append(star(x.t))}else if(q.e)f.append(el('div',null,q.e));
   const tip=q.S?q.S.tip:q.u&&q.u.tip;if(!ok&&tip)f.append(el('div','sub','合言葉：'+tip));const gb=bf&&gainBox(bf);if(gb)f.append(gb);app.append(f);
   const n=btn('main','次へ',()=>{i++;next()});app.append(n);if(q.u&&q.t!=='w'||q.u&&!ok){const w=btn('plain','この単元の解説を見る',()=>{const o=el('div','lg');o.append(btn('main','問題にもどる',()=>o.remove()));const b=el('div');b.append(el('h1',null,q.u.name),lesson(q.u.les));b.style.margin='14px auto';b.style.maxWidth='520px';o.append(b,btn('main','問題にもどる',()=>o.remove()));document.body.append(o)});app.append(w)}
   app.append(syncLine());n.scrollIntoView({block:'nearest'});n.focus({preventScroll:true})};
  answer(q,(ok,r)=>fin(ok,r))};
 const result=()=>{screen='result';setSess(null);const x=[el('h1',null,'結果'),el('div','card',`一発正解 ${first}／${total}`)];
  if(title.startsWith('共テラン：')){st.ct=[{f:title.slice(5),s:first*3,n:total*3,t:Date.now()},...st.ct].slice(0,40);save();x.push(el('div','card goal',`共テラン得点 ${first*3}／${total*3}点`))}
  if(missed.size){x.push(el('h2',null,'見直すポイント'));const seen=new Set();missed.forEach(q=>{if(seen.has(q.name))return;seen.add(q.name);const f=el('div','fb ng');f.append(el('strong',null,q.name));const tip=q.S?q.S.tip:q.u&&q.u.tip;if(tip)f.append(tip);if(q.u)f.append(btn('plain','解説を読む',()=>unitPage(q.u)));x.push(f)});x.push(btn('main','間違えた問題をもう一回',()=>play(shuffle([...missed]),'解き直し')))}
  else x.push(el('div','fb','全問、一発で正解。日にちをあけて、もう一度解くと定着する。'));
  x.push(btn('plain','ホームへ',home));show(...x)};
 if(!from)keep(0);next()}
/* 答える部分。cb(正誤, 正解の文) */
function answer(q,cb){
 if(q.t==='o'){const g=el('div','ox');[['○',true],['×',false]].forEach(([l,v])=>{const b=btn('opt',l,()=>{b.classList.add(v===q.a?'ok':'ng');cb(v===q.a,'正しい答えは '+(q.a?'○':'×'))});g.append(b)});app.append(g)}
 else if(q.t==='s'){let n=0,bad=0;const B=[];app.append(el('div','sub','古い順・正しい順に、1つずつ押す'));shuffle(q.items.map((x,k)=>[x,k])).forEach(([x,k])=>{const b=btn('opt',x,()=>{if(k===n){n++;b.replaceChildren(el('span','num',n),document.createTextNode(x));b.classList.remove('ng');b.classList.add('ok');b.disabled=true;B.forEach(y=>y.classList.remove('ng'));if(n===q.items.length)cb(!bad,'正しい順：'+q.items.join(' → '))}else{bad++;b.classList.add('ng')}});B.push(b);app.append(b)})}
 else{const B=[];optsOf(q).forEach(x=>{const b=btn('opt',x,()=>{B.forEach(y=>{if(y.textContent===q.a)y.classList.add('ok')});if(x!==q.a)b.classList.add('ng');cb(x===q.a,'正解：'+q.a)});B.push(b);app.append(b)})}}

/* ---------- 共テ模試 ---------- */
function mockIntro(){screen='mock';const h=st.ct.filter(x=>x.f==='模試');show(back('ホームへ',home),el('h1',null,'共テ模試（毎回ちがう問題）'),el('div','card','32問・60分・100点'),el('div','fb','本番と同じ配分で、公共が8問（25点）、政治・経済・国際・融合が24問（75点）。答え合わせは最後にまとめて行う。本番の問題ではなく、このアプリの問題と、数字が変わる計算問題から、毎回ちがう組合せで出る。'),btn('main','始める',mock),h.length?el('div','sub','これまで：'+h.map(x=>x.s+'点').join('、')):null)}
function mock(){
 const pick=(f,n,src)=>{const l=fieldQ(f).filter(q=>q.t==='m'&&(q.w||[]).length===3&&(src?q.src===src:q.src!=='用語'));return shuffle(l).slice(0,n)};
 const uniq=l=>[...new Set(l)];
 const sec=(f,n)=>{const g=genCalc(f,2),a=pick(f,3,'共テ形式'),b=shuffle([...pick(f,14,'新しい問題'),...pick(f,6,'論点')]);return uniq([...g,...a,...b]).slice(0,n)};
 const Q=[...shuffle(sec('公共',8)),...shuffle(sec('政治',7)),...shuffle(sec('経済',8)),...shuffle(sec('国際',6)),...shuffle(sec('融合',3))];
 /* 公共 3×7+4=25点、残り24問 3×21+4×3=75点 */
 const pts=Q.map((_,i)=>i===7||i===14||i===22||i===28?4:3),O=Q.map(optsOf),A=Q.map(()=>null),t0=Date.now(),LIM=3600e3;let i=0,end=false;screen='play';
 const tk=setInterval(()=>{const e=document.getElementById('mt');const r=LIM-(Date.now()-t0);if(end||!e&&screen!=='play')return clearInterval(tk);if(r<=0){clearInterval(tk);return grade()}if(e)e.textContent=`残り ${Math.floor(r/6e4)}:${String(Math.floor(r%6e4/1000)).padStart(2,'0')}`},500);
 const draw=()=>{const q=Q[i];const t=el('div','top');let arm=0;const x=btn('','やめる',()=>{if(!arm){arm=1;x.textContent='本当にやめる？';return}end=true;clearInterval(tk);home()});const m=el('span','sub');m.id='mt';t.append(x,m,el('span','sub',`${i+1}/32　${pts[i]}点`));
  const n=el('div','nums');Q.forEach((_,k)=>{const b=btn((A[k]!=null?'on':'')+(k===i?' cur':''),k+1,()=>{i=k;draw()});b.setAttribute('aria-label',`${k+1}問目${A[k]!=null?'（解答済み）':''}`);n.append(b)});
  const os=O[i].map(o=>{const b=btn('opt'+(A[i]===o?' pick':''),o,()=>{A[i]=o;draw()});return b});const p=el('div','pair');p.append(btn('plain','← 前',()=>{if(i)i--;draw()}),btn(i<31?'main':'plain','次 →',()=>{if(i<31)i++;draw()}));p.style.alignItems='end';
  let g=0;const un=()=>A.filter(a=>a==null).length;const e=btn('plain','採点する',()=>{if(un()&&!g){g=1;e.textContent=`まだ${un()}問残っています。もう一度押すと採点`;return}grade()});
  show(t,el('div','sub',q.f+'・'+q.name),el('div','card',q.q),...os,p,n,e)};
 const grade=()=>{end=true;clearInterval(tk);screen='result';let s=0;const by={};Q.forEach((q,k)=>{const ok=A[k]===q.a;by[q.f]=by[q.f]||[0,0];by[q.f][1]+=pts[k];if(ok){s+=pts[k];by[q.f][0]+=pts[k]}record(q,ok)});st.ct=[{f:'模試',s,n:100,t:Date.now()},...st.ct].slice(0,40);save();
  const m=Math.max(1,Math.round((Date.now()-t0)/6e4));const x=[el('h1',null,'共テ模試の結果'),el('div','card goal',`${s}点／100点　（${m}分）`)];FIELDS.forEach(f=>{if(by[f])x.push(el('div','sub',`${f} ${by[f][0]}／${by[f][1]}点`),okBar(by[f][0]/by[f][1]))});
  const w=Q.map((q,k)=>[q,k]).filter(([q,k])=>A[k]!==q.a);x.push(el('h2',null,w.length?`間違えた${w.length}問`:'全問正解'));
  w.forEach(([q,k])=>{const c=el('div','word');const t=el('div',null,`問${k+1}　${q.q}`);t.style.whiteSpace='pre-line';c.append(t,el('div','sub','あなたの答え：'+(A[k]||'未解答')),el('b',null,'正解：'+q.a),el('div','sub',q.e||''));if(q.u)c.append(btn('back','解説を読む',()=>unitPage(q.u)));x.push(c)});
  if(w.length)x.push(btn('main','間違えた問題を解き直す',()=>play(w.map(y=>y[0]),'解き直し')));x.push(btn('plain','ホームへ',home));show(...x)};
 draw()}
if(!markPage())home();connect();
