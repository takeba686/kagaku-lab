/* ログイン・アカウント保存・ランキング（Firebase）。
   ラボ側は window.claude.use('db'/'user') の形で呼ぶので、同じ形をここで用意する。 */
{
const V='10.14.1',CDN=`https://www.gstatic.com/firebasejs/${V}/firebase-`,LABS3=['riron','muki','yuki'];
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const limit=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(Error('timeout')),ms))]);
const load=window.FIREBASE_LOADER||(async()=>{const[a,b,c]=await Promise.all(['app','auth','firestore'].map(n=>import(CDN+n+'.js')));return{...a,...b,...c}});
const C=window.CLOUD={user:null,fb:null,state:'off',json:{},row:undefined,onrow:()=>{}};
let db,auth;
const setUser=uid=>{window.LABUSER=uid?'@'+uid:'';uid?ls.set('lab-uid',uid):ls.del('lab-uid')};
/* ログイン前にこの端末で解いた記録を、ログインした人の記録に引き継ぐ */
const adopt=uid=>{for(const k of LABS3){const g=k+'-lab-1',v=ls.get(g);if(v){if(!ls.get(g+'@'+uid))ls.set(g+'@'+uid,v);ls.del(g)}}};
C.ready=(async()=>{
 window.LABUSER=ls.get('lab-uid')?'@'+ls.get('lab-uid'):'';
 if(!window.FIREBASE_CONFIG)return;
 try{const f=C.fb=await limit(load(),9000);const app=f.initializeApp(window.FIREBASE_CONFIG);auth=f.getAuth(app);db=f.getFirestore(app);
  const u=await limit(new Promise((y,n)=>f.onAuthStateChanged(auth,y,n)),9000);C.user=u;C.state=u?'in':'out';setUser(u&&u.uid);
  f.onAuthStateChanged(auth,v=>{if((v&&v.uid)!=(C.user&&C.user.uid))location.reload()});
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
C.calc=(old,name,J)=>{const g=k=>J[k]||{},r=g('riron'),m=g('muki'),y=g('yuki'),xp=n(r.xp)+n(m.xp)+n(y.xp),wk=C.week();
 const base=Math.min(xp,old?old.wk==wk?old.base:old.xp:xp);
 return{name,wk,base,wx:xp-base,xp,t_riron:n(r.best),t_muki:n(m.best),t_yuki:n(y.best),lab:n(r.lab),eq:n(r.eq),ion:n(m.ion),org:n(y.org),route:n(y.route),th:Object.keys(y.th||{}).length}};
let got=new Set(),wt=0,busy=0;
const full=()=>got.size==4;
async function pushRow(){clearTimeout(wt);if(busy||!full()||!C.row)return;const v=C.calc(C.row,C.row.name,C.json);if(Object.keys(v).every(k=>v[k]===C.row[k]))return;busy=1;try{await C.fb.setDoc(rowRef(),v)}catch(e){}busy=0}
function watch(){for(const k of LABS3)C.fb.onSnapshot(ref(k),{includeMetadataChanges:true},s=>{if(s.metadata.fromCache)return;got.add(k);try{C.json[k]=s.exists()?JSON.parse(s.data().json):{}}catch(e){C.json[k]={}}clearTimeout(wt);wt=setTimeout(pushRow,4000)},()=>{});
 C.fb.onSnapshot(rowRef(),{includeMetadataChanges:true},s=>{if(s.metadata.fromCache)return;got.add('row');C.row=s.exists()?s.data():null;C.onrow();clearTimeout(wt);wt=setTimeout(pushRow,1500)},()=>{})}
C.join=async name=>{if(!full())throw Error('wait');await C.fb.setDoc(rowRef(),C.calc(C.row,name,C.json))};
C.quit=()=>C.fb.deleteDoc(rowRef());
C.board=async f=>{const q=C.fb,c=q.collection(db,'rank'),s=await limit(q.getDocs(f=='wx'?q.query(c,q.where('wk','==',C.week()),q.limit(300)):q.query(c,q.orderBy(f,'desc'),q.limit(50))),10000);
 return s.docs.map(d=>({id:d.id,name:String(d.data().name||''),v:n(d.data()[f])})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v).slice(0,50)};
/* 引っ越しコード：Claude のページの記録を移す。進んでいるほうの記録は上書きしない */
C.move=async t=>{const o=JSON.parse(t);if(!full())throw Error('wait');let c=0,skip=0,add=0;for(const k of LABS3){if(typeof o[k]!='string')continue;const v=JSON.parse(o[k]);if(n(v.xp)<=n((C.json[k]||{}).xp)){skip++;continue}ls.del(k+'-lab-1@'+C.user.uid);add+=n(v.xp)-n((C.json[k]||{}).xp);await C.fb.setDoc(ref(k),{json:o[k]});C.json[k]=v;c++}
 if(c&&C.row)await C.fb.setDoc(rowRef(),C.calc({...C.row,base:(C.row.wk==C.week()?C.row.base:C.row.xp)+add,wk:C.week()},C.row.name,C.json));return{c,skip}};
}
