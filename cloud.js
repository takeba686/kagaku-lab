/* ログイン・アカウント保存・ランキング（Firebase）。
   ラボ側は window.claude.use('db'/'user') の形で呼ぶので、同じ形をここで用意する。 */
/* 経験値のつけ方。v は前回までの習得度（undefined=初めて, 0=前に間違えた, 1〜3=正解済み）。
   初正解と解き直しは高く、正解済みの繰り返しは 5→3→1 と下がる */
window.LABPT=(v,o={})=>{let b=v?Math.max([0,5,3,1][v],o.min||0):10;if(b>=5)b+=Math.min((o.combo||1)-1,5);b*=o.mul||1;return Math.max(1,Math.round(o.half?b/2:b))};
{
const V='10.14.1',CDN=`https://www.gstatic.com/firebasejs/${V}/firebase-`,LABS3=['riron','muki','yuki'];
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const limit=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(Error('timeout')),ms))]);
const load=window.FIREBASE_LOADER||(async()=>{const[a,b,c]=await Promise.all(['app','auth','firestore'].map(n=>import(CDN+n+'.js')));return{...a,...b,...c}});
const C=window.CLOUD={user:null,fb:null,state:window.FIREBASE_CONFIG?'wait':'off',json:{},row:undefined,onrow:()=>{}};
let db,auth;
const setUser=uid=>{window.LABUSER=uid?'@'+uid:'';uid?ls.set('lab-uid',uid):ls.del('lab-uid')};
/* ログイン前にこの端末で解いた記録を、ログインした人の記録に引き継ぐ */
const adopt=uid=>{for(const k of LABS3){const g=k+'-lab-1',v=ls.get(g);if(v){if(!ls.get(g+'@'+uid))ls.set(g+'@'+uid,v);ls.del(g)}}};
/* 画面は待たせずに出す。前回ログインしていた人の端末内の記録で始め、本人確認が取れたら合わせる */
const was=ls.get('lab-uid')||'';window.LABUSER=was?'@'+was:'';
C.ready=(async()=>{
 if(!window.FIREBASE_CONFIG)return;
 try{const f=C.fb=await limit(load(),9000);const app=f.initializeApp(window.FIREBASE_CONFIG);auth=f.getAuth(app);db=f.getFirestore(app);
  const u=await limit(new Promise((y,n)=>f.onAuthStateChanged(auth,y,n)),9000);const uid=u?u.uid:'';if(uid!=was){if(uid&&!was)adopt(uid);setUser(uid);location.reload();return new Promise(()=>{})}C.user=u;C.state=u?'in':'out';
  f.onAuthStateChanged(auth,v=>{if((v&&v.uid)==(C.user&&C.user.uid))return;if(v&&!C.user){adopt(v.uid);setUser(v.uid)}location.reload()});
  if(u)watch()}catch(e){C.state='err'}
})();
/* IDとパスワードでのログイン。Firebase はメールアドレス形式を求めるので、IDの後ろに届かない宛先（.invalid）を付けて使う。
   パスワードは Firebase に直接渡し、このサイトのどこにも保存しない */
const mail=id=>id+'@kagaku-lab.invalid';
C.cleanId=v=>String(v).normalize('NFKC').trim().toLowerCase();C.okId=id=>/^[a-z0-9_-]{4,20}$/.test(id);
const enter=async p=>{const r=await p;adopt(r.user.uid);setUser(r.user.uid);location.reload()};
C.login=(id,pw)=>enter(C.fb.signInWithEmailAndPassword(auth,mail(id),pw));
C.signup=(id,pw)=>enter(C.fb.createUserWithEmailAndPassword(auth,mail(id),pw));
C.id=()=>C.user&&C.user.email?C.user.email.split('@')[0]:'';
C.repass=async(old,pw)=>{await C.fb.reauthenticateWithCredential(auth.currentUser,C.fb.EmailAuthProvider.credential(C.user.email,old));await C.fb.updatePassword(auth.currentUser,pw)};
C.logout=async()=>{await C.fb.signOut(auth);setUser('');location.reload()};
const ref=k=>C.fb.doc(db,'users',C.user.uid,'labs',k),rowRef=()=>C.fb.doc(db,'rank',C.user.uid);
const code=e=>({code:e&&e.code=='permission-denied'?'invalid_argument':e&&e.code=='resource-exhausted'?'unavailable':e&&e.code||'unavailable',message:String(e&&e.message)});
window.claude={use:async n=>{await C.ready;if(!C.user)return null;if(n=='user')return{id:async()=>C.user.uid};if(n!='db')return null;
 return{doc:p=>{const k=p.split('/').pop();return{set:async d=>{try{await C.fb.setDoc(ref(k),d)}catch(e){throw code(e)}},
  onSnapshot:(f,bad)=>C.fb.onSnapshot(ref(k),{includeMetadataChanges:true},s=>f({exists:s.exists(),data:()=>s.data(),metadata:s.metadata}),e=>bad&&bad(code(e)))}}}}};
/* ---- ランキングの自分の行：記録が変わるたびに計算し直す ---- */
C.week=(t=Date.now())=>{const d=new Date(t+9*3600e3);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return d.toISOString().slice(0,10)};
const n=v=>Math.max(0,Math.round(+v||0));
C.prev=()=>C.week(Date.now()-7*864e5);
/* 最初の週だけ、先週の1位がいないので形だけの王冠をつける。週が替わると本物の成績で上書きされる */
const FOUND={id:'takeba',wk:'2026-12-14'};C.founder=()=>C.id()==FOUND.id;
C.calc=(old,name,J)=>{const g=k=>J[k]||{},r=g('riron'),m=g('muki'),y=g('yuki'),xp=n(r.xp)+n(m.xp)+n(y.xp),wk=C.week();
 const base=Math.min(xp,old?old.wk==wk?old.base:old.xp:xp);
 let[pw,px]=!old?['',0]:old.wk==wk?[old.pw||'',n(old.px)]:[old.wk,n(old.wx)];if(!pw&&wk==FOUND.wk&&C.founder())pw='founder';
 return{name,wk,pw,px,base,wx:xp-base,xp,t_riron:n(r.best),t_muki:n(m.best),t_yuki:n(y.best),lab:n(r.lab),eq:n(r.eq),ion:n(m.ion),org:n(y.org),route:n(y.route),th:Object.keys(y.th||{}).length}};
let got=new Set(),wt=0,busy=0;
const full=()=>got.size==4;
/* pw・px（先週の成績）は新しいルールでだけ書ける。古いルールのままなら外して書く */
let plain=false;const trim=v=>{if(!plain)return v;const{pw,px,...r}=v;return r};
const writeRow=async v=>{try{await C.fb.setDoc(rowRef(),trim(v))}catch(e){if(plain||e.code!='permission-denied')throw e;plain=true;await C.fb.setDoc(rowRef(),trim(v))}};
async function pushRow(){clearTimeout(wt);if(busy||!full()||!C.row)return;const v=trim(C.calc(C.row,C.row.name,C.json));if(Object.keys(v).every(k=>v[k]===C.row[k]))return;busy=1;try{await writeRow(v)}catch(e){}busy=0}
function watch(){for(const k of LABS3)C.fb.onSnapshot(ref(k),{includeMetadataChanges:true},s=>{if(s.metadata.fromCache)return;got.add(k);try{C.json[k]=s.exists()?JSON.parse(s.data().json):{}}catch(e){C.json[k]={}}clearTimeout(wt);wt=setTimeout(pushRow,4000)},()=>{});
 C.fb.onSnapshot(rowRef(),{includeMetadataChanges:true},s=>{if(s.metadata.fromCache)return;got.add('row');C.row=s.exists()?s.data():null;C.onrow();clearTimeout(wt);wt=setTimeout(pushRow,1500)},()=>{})}
C.join=async name=>{if(!full())throw Error('wait');await writeRow(C.calc(C.row,name,C.json))};
C.quit=()=>C.fb.deleteDoc(rowRef());
C.board=async f=>{const q=C.fb,c=q.collection(db,'rank'),s=await limit(q.getDocs(f=='wx'?q.query(c,q.where('wk','==',C.week()),q.limit(300)):q.query(c,q.orderBy(f,'desc'),q.limit(50))),10000);
 return s.docs.map(d=>({id:d.id,name:String(d.data().name||''),v:n(d.data()[f])})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v).slice(0,f=='wx'?300:50)};
/* 先週の1位：今週もう来た人は pw・px、まだ来ていない人は wk・wx に先週の成績がある */
C.champ=async()=>{const q=C.fb,c=q.collection(db,'rank'),w=C.prev(),g=k=>limit(q.getDocs(q.query(c,q.where(k,'==',w),q.limit(300))),10000);const[a,b]=await Promise.all([g('wk'),g('pw')]);
 const l=[...a.docs.map(d=>[d,n(d.data().wx)]),...b.docs.map(d=>[d,n(d.data().px)])].map(([d,v])=>({id:d.id,name:String(d.data().name||''),v})).filter(x=>x.v>0),top=Math.max(0,...l.map(x=>x.v));if(l.length)return l.filter(x=>x.v==top);
 const f=await limit(q.getDocs(q.query(c,q.where('pw','==','founder'),q.limit(5))),10000);return f.docs.filter(d=>d.data().wk==C.week()).map(d=>({id:d.id,name:String(d.data().name||''),v:0,founder:1}))};
/* 引っ越しリンクの中身を記録に戻す。問題IDは5文字に縮めてあり、最後の5文字で写し間違いを見つける */
C.h5=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36).padStart(7,'0').slice(-5)};
C.unlink=t=>{const i=t.lastIndexOf('~'),p=t.slice(2,i).split('~');if(C.h5(t.slice(0,i))!=t.slice(i+1)||p.length!=8)throw Error('code');BOOT('riron');BOOT('yuki');
 const cut=(s,w)=>s?s.match(RegExp('.{'+w+'}','g')):[],mp=k=>{const m=Object.fromEntries(LABS[k].ids.map(x=>[C.h5(x),x]));return h=>{if(!m[h])throw Error('code');return m[h]}},R=mp('riron'),Y=mp('yuki'),bx=(f,a,b)=>Object.fromEntries([...cut(a,5).map(h=>[f(h),0]),...cut(b,5).map(h=>[f(h),1])]);
 const[rx,lab,eq]=p[1].split('.').map(Number),[yx,...th]=p[5].split('.');
 return{for:p[0],riron:{box:bx(R,p[2],p[3]),xp:rx,lab,eq},muki:{b:Object.fromEntries(p[4].split('.').slice(1).map(x=>[x.slice(1),[+x[0],0]])),xp:+p[4].split('.')[0]},yuki:{box:bx(Y,p[6],p[7]),xp:+yx,th:Object.fromEntries(th.map(x=>[Y(x.slice(1)),+x[0]]))}}};
C.pend=()=>{try{return sessionStorage.getItem('lab-move')||''}catch(e){return window.LABMOVE||''}};C.drop=()=>{window.LABMOVE='';try{sessionStorage.removeItem('lab-move')}catch(e){}};
/* 引っ越しコード：Claude のページの記録を、こちらの記録に足し合わせる（問題ごとの正誤はこちらを優先）。1回だけ */
C.move=async t=>{const o=t.includes('m~')?C.unlink(t.slice(t.indexOf('m~')).trim()):JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1));if(!full())throw Error('wait');if(!LABS3.every(k=>o[k]&&typeof o[k]=='object'))throw Error('code');if(o.for&&o.for!=C.id())throw Error('who');if((C.json.riron||{}).mv)return{done:1};
 const big=(a={},b={})=>{const r={...a};for(const k in b)r[k]=Math.max(n(r[k]),n(b[k]));return r},out={};let add=0;
 for(const k of LABS3){const a=o[k],b=C.json[k]||{},r={...a,...b,xp:n(a.xp)+n(b.xp),box:undefined};add+=n(a.xp);for(const f of['best','lab','eq','ion','org','route'])if(f in a||f in b)r[f]=Math.max(n(a[f]),n(b[f]));
  if(k=='muki')r.b={...a.b,...b.b};else r.box={...a.box,...b.box};if(k=='yuki')r.th=big(a.th,b.th);if(k=='riron')r.mv=1;out[k]=r}
 for(const k of['muki','yuki','riron']){await C.fb.setDoc(ref(k),{json:JSON.stringify(out[k])});C.json[k]=out[k]}
 if(C.row)await writeRow(C.calc({...C.row,base:(C.row.wk==C.week()?C.row.base:C.row.xp)+add,wk:C.week(),pw:C.row.wk==C.week()?C.row.pw:C.row.wk,px:C.row.wk==C.week()?C.row.px:C.row.wx},C.row.name,C.json));return{add}};
}
