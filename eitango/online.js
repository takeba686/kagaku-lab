/* ログイン・ランキング・オンライン対戦（Firebase）。部屋の進行そのものは rules.js */
window.EP=(()=>{
const V="10.14.1",CDN=`https://www.gstatic.com/firebasejs/${V}/firebase-`;
const lim=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(Error("timeout")),ms))]);
const load=window.FIREBASE_LOADER||(async()=>{const a=await Promise.all(["app","auth","firestore"].map(n=>import(CDN+n+".js")));return Object.assign({},...a)});
const TOTAL=new Set(NET.ALL.map(x=>x[0])).size,KY=new Set(W.kyodai.map(x=>x[0]));
const GM={...GN,boss:"ボス討伐（協力）",tug:"綱引き（2v2）"};
document.querySelectorAll("[data-ic]").forEach(e=>e.innerHTML=ART.ic[e.dataset.ic]);
let f,db,auth,st="wait",U=null,row=null,words=new Set(),loaded=false,pendName="",after=null,wT=0;
const my=()=>U?U.uid:"",name=()=>row&&row.name||"",inn=()=>st==="in"&&!!name();
const denied=e=>e&&e.code==="permission-denied";
const why=e=>denied(e)?"Firebaseのルールがまだ更新されていないため、使えません。（管理者の方へ：firestore.rules を貼り付けてください）":"通信できませんでした。電波の良いところでもう一度お試しください。";
const rowRef=()=>f.doc(db,"ep_rank",my()),labRef=()=>f.doc(db,"users",my(),"labs","eitango"),roomRef=c=>f.doc(db,"ep_rooms",c);
let tT=0;function toast(t){const e=$("toast");e.textContent=t;e.hidden=false;clearTimeout(tT);tT=setTimeout(()=>e.hidden=true,3600)}

/* ---------- ログイン ---------- */
/* Firebase はメールアドレス形式を求めるので、IDに届かない宛先を付けて使う。化学ラボ・漢文道場と同じIDで入れる */
const mail=id=>id+"@kagaku-lab.invalid",cleanId=v=>String(v).normalize("NFKC").trim().toLowerCase(),okId=id=>/^[a-z0-9_-]{4,20}$/.test(id);
const cleanName=v=>String(v).normalize("NFC").replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g,"").trim();
const okName=n=>n.length>=1&&n.length<=12;
const AE={"auth/invalid-credential":"IDかパスワードが違います。","auth/wrong-password":"IDかパスワードが違います。","auth/user-not-found":"IDかパスワードが違います。","auth/email-already-in-use":"そのIDはもう使われています。別のIDにしてください。","auth/weak-password":"パスワードは6文字以上にしてください。","auth/too-many-requests":"続けて失敗したため、少し時間をおいてからお試しください。","auth/network-request-failed":"通信できませんでした。"};
const aerr=e=>AE[e&&e.code]||"うまくいきませんでした。時間をおいてもう一度お試しください。";
let aMode="login";
function openAcct(m,msg){aMode=m;$("acct").hidden=false;
  $("atitle").textContent={login:"ログイン",signup:"新しく登録",name:"ニックネーム",pass:"パスワードの変更"}[m];
  $("atabs").hidden=m==="name"||m==="pass";document.querySelectorAll("#atabs button").forEach(b=>b.classList.toggle("on",b.dataset.m===m));
  $("f-id").hidden=m==="name"||m==="pass";$("f-old").hidden=m!=="pass";$("f-pw").hidden=m==="name";$("f-name").hidden=!(m==="signup"||m==="name");
  $("a-pw").autocomplete=m==="login"?"current-password":"new-password";$("pwl").textContent=m==="pass"?"新しいパスワード（6文字以上）":m==="signup"?"パスワード（6文字以上）":"パスワード";
  $("anote").textContent=m==="signup"?"パスワードは再発行できません。忘れないように控えてください。":m==="login"?"化学ラボ・漢文道場と同じIDで入れます。":"";
  $("ago").textContent={login:"ログイン",signup:"登録する",name:"決定",pass:"変更する"}[m];$("aerr").textContent=msg||"";
  if(m==="name"&&!$("a-name").value)$("a-name").value=name()}
function closeAcct(){$("acct").hidden=true;after=null;["a-pw","a-old"].forEach(i=>$(i).value="")}
async function submitAcct(e){
  e.preventDefault();const E=t=>$("aerr").textContent=t;if(st==="off"||st==="err")return E("サーバーにつながっていません。ページを読み込み直してください。");if(st==="wait")return E("準備中です。少しお待ちください。");
  const id=cleanId($("a-id").value),pw=$("a-pw").value,nn=cleanName($("a-name").value),b=$("ago");
  if((aMode==="signup"||aMode==="login")&&!okId(id))return E("IDは半角の英数字と - _ で、4〜20文字です。");
  if((aMode==="signup"||aMode==="name")&&!okName(nn))return E("ニックネームは1〜12文字です。");
  if(aMode!=="name"&&pw.length<6)return E("パスワードは6文字以上です。");
  b.disabled=true;E("");
  try{
    if(aMode==="login")await f.signInWithEmailAndPassword(auth,mail(id),pw);
    else if(aMode==="signup"){pendName=nn;try{await f.createUserWithEmailAndPassword(auth,mail(id),pw)}catch(x){pendName="";throw x}}
    else if(aMode==="pass"){await f.reauthenticateWithCredential(auth.currentUser,f.EmailAuthProvider.credential(U.email,$("a-old").value));await f.updatePassword(auth.currentUser,pw);closeAcct();toast("パスワードを変更しました")}
    else{await saveName(nn);$("acct").hidden=true;go()}
  }catch(x){E(aMode==="name"?why(x):aerr(x))}
  b.disabled=false;
}
async function saveName(n){
  if(row)await f.updateDoc(rowRef(),{name:n,ts:f.serverTimestamp()});else await f.setDoc(rowRef(),{name:n,w:words.size,ts:f.serverTimestamp()});
  row={...(row||{w:words.size}),name:n};board={};drawAcct()}
async function onUser(u){
  if((u&&u.uid)===my()&&st!=="wait")return;
  U=u;row=null;words=new Set();loaded=false;if(R)leaveView();
  if(!u){st="out";drawAcct();return}
  st="load";drawAcct();
  try{const[a,b]=await lim(Promise.all([f.getDoc(rowRef()),f.getDoc(labRef())]),12000);if(my()!==u.uid)return;
    row=a.exists()?a.data():null;try{words=new Set(b.exists()?(JSON.parse(b.data().json).learned||[]).filter(w=>NET.JP[w]):[])}catch(e){}
    loaded=true;st="in";
    if(!row&&pendName){const n=pendName;pendName="";await saveName(n)}
    drawAcct();
    if(!row){const keep=after;let s="";try{const k=await lim(f.getDoc(f.doc(db,"rank",u.uid)),5000);if(k.exists())s=String(k.data().name||"").slice(0,12)}catch(e){}if(!$("a-name").value)$("a-name").value=s;after=keep;openAcct("name","ランキングと対戦に表示する名前を決めてください。")}
    else{$("acct").hidden=true;["a-pw","a-old"].forEach(i=>$(i).value="");go()}
  }catch(e){st="in";pendName="";drawAcct();$("acct").hidden=true;toast(why(e))}
}
/* ログインとニックネームがそろったら続きをする */
function go(){const a=after;after=null;settleAll();if(a)a();else boot()}
function need(cb){if(inn())return cb();after=cb;if(st==="in"){if(!loaded)return toast("記録を読み込めませんでした。ページを読み込み直してください。");openAcct("name")}else openAcct("login")}
function drawAcct(){
  const L={wait:"接続しています…",load:"記録を読み込んでいます…",off:"Firebaseの設定がありません。",err:"サーバーにつながりませんでした。ページを読み込み直してください。1台で遊ぶ対戦と練習は使えます。"};
  $("who2").textContent=inn()?name():st==="out"?"ログイン":"";$("who2").hidden=!$("who2").textContent;
  const ky=[...words].filter(w=>KY.has(w)).length;
  $("ainfo").innerHTML=st==="in"?`<p><b style="font-size:1.2rem">${h(name()||"（名前未設定）")}</b><br><small>ID：${h(U.email?U.email.split("@")[0]:"")}</small></p><p>京大レベルの単語：${ky} / ${KY.size}語<br>覚えた単語ぜんぶ：${words.size} / ${TOTAL}語</p><div class="row l"><button class="alt" data-a="name">ニックネームを変える</button><button class="alt" data-a="pass">パスワードを変える</button><button class="alt" data-a="out">ログアウト</button><button class="alt" data-a="del">自分の記録を消す</button></div>`
   :st==="out"?`<p>ログインすると、ランキングとオンライン対戦に参加でき、覚えた単語がどの端末でも残ります。</p><div class="row l"><button class="big" data-a="login">ログイン</button><button class="alt" data-a="signup">新しく登録</button></div>`:`<p>${L[st]}</p>`;
}
let delArm=0;
$("ainfo").onclick=async e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.a;
  if(a==="out"){if(R)await leave();await flush();await f.signOut(auth);toast("ログアウトしました");return}
  if(a==="del"){if(Date.now()-delArm>5000){delArm=Date.now();b.textContent="本当に消す（もう一度押す）";return}
    delArm=0;b.disabled=true;clearTimeout(wT);wT=0;try{await f.deleteDoc(labRef());await f.deleteDoc(rowRef());words=new Set();row=null;board={};drawAcct();toast("英単語パーティーの記録を消しました")}catch(x){toast(why(x));drawAcct()}return}
  if(a==="name")$("a-name").value=name();openAcct(a)};
$("aform").onsubmit=submitAcct;$("aclose").onclick=closeAcct;
document.querySelectorAll("#atabs button").forEach(b=>b.onclick=()=>openAcct(b.dataset.m));
$("who2").onclick=()=>{if(inn()){show("settings")}else need(()=>{})};

/* ---------- 覚えた単語 ---------- */
function learn(w){if(!loaded||!row||words.has(w)||!NET.JP[w])return;words.add(w);drawAcct();clearTimeout(wT);wT=setTimeout(flush,4000)}
async function flush(){if(!wT||!loaded||!row)return;clearTimeout(wT);wT=0;try{await f.setDoc(labRef(),{json:JSON.stringify({learned:[...words]})});if(words.size>(row.w||0)){await f.updateDoc(rowRef(),{w:words.size,ts:f.serverTimestamp()});row.w=words.size}}catch(e){toast("覚えた単語を保存できませんでした。"+(denied(e)?why(e):""));}}
document.addEventListener("visibilitychange",()=>{if(document.hidden)flush()});

/* ---------- ランキング ---------- */
const RK={all:["pt","g","総合"],spell:["pt_spell","g_spell","スペリング"],shiri:["pt_shiri","g_shiri","しりとり"],bomb:["pt_bomb","g_bomb","ボム回し"],tug:["pt_tug","g_tug","綱引き"],boss:["boss","","ボス討伐"],w:["w","","覚えた単語"]};
let rk="all",board={};
const bsT=v=>`${Math.floor(v/100)}体撃破＋${v%100}%`,unit=(k,v)=>k==="boss"?bsT(v):k==="w"?v+"語":fmt(v)+"点";
async function rank(){
  document.querySelectorAll("#rseg button").forEach(b=>b.classList.toggle("on",b.dataset.k===rk));
  $("rdesc").textContent=rk==="boss"?"協力のボス討伐で、倒した数の自己ベストです。＋は次のボスをどこまで削ったかです。":rk==="tug"?"2v2の綱引きの累計スコアです。人間4人の試合だけが対象で、勝ち +2・負け −2 です。":rk==="w"?"練習やオンライン対戦のスペリングで、自分で正解した単語の数です。":"オンライン対戦の累計スコアです。4人なら1位から +3・+1・−1・−3、3人なら +2・0・−2、2人なら +1・−1。";
  const box=$("rtable"),k=rk;if(st==="wait"){box.innerHTML="<p>読み込んでいます…</p>";return}if(st==="off"||st==="err"){box.innerHTML="<p>サーバーにつながりませんでした。</p>";return}
  const[F,G]=RK[k];let c=board[k];
  if(!c||Date.now()-c.t>30000){if(!c)box.innerHTML="<p>読み込んでいます…</p>";
    try{const s=await lim(f.getDocs(f.query(f.collection(db,"ep_rank"),f.orderBy(F,"desc"),f.limit(50))),10000);c=board[k]={t:Date.now(),l:s.docs.map(d=>{const x=d.data();return{id:d.id,n:String(x.name||""),v:+x[F]||0,g:G?+x[G]||0:0}}).filter(x=>G?x.g>0:x.v>0)}}
    catch(e){if(k===rk)box.innerHTML=`<p>${why(e)}</p>`;return}}
  if(k!==rk)return;const l=c.l,cell=x=>unit(k,x.v);
  const tr=(x,p)=>`<tr class="${x.id===my()?"me":""}"><td>${p}</td><td>${h(x.n)}</td><td>${cell(x)}</td>${G?`<td>${x.g}</td>`:""}</tr>`;
  let t=l.map(x=>tr(x,l.findIndex(y=>y.v===x.v)+1)).join("");
  if(inn()&&!l.some(x=>x.id===my())){const v=+row[F]||0,g=G?+row[G]||0:0;t+=(G?g>0:v>0)?tr({id:my(),n:name(),v,g},"51位〜"):`<tr class="oos"><td>圏外</td><td>${h(name())}</td><td>—</td>${G?"<td>0</td>":""}</tr>`}
  box.innerHTML=(t?`<table class="rt"><tr><th>順位</th><th>名前</th><th>${G?"累計":k==="boss"?"ベスト":"単語数"}</th>${G?"<th>試合</th>":""}</tr>${t}</table>`:"")+(l.length?"":"<p style='margin-top:12px'>まだ記録がありません。最初の1人になりましょう。</p>")+(st==="out"?"<p style='margin-top:12px'>参加するにはログインしてください。</p>":"");
}
document.querySelectorAll("#rseg button").forEach(b=>b.onclick=()=>{rk=b.dataset.k;rank()});
const base=()=>location.origin+location.pathname;
async function share(text,url){const d={title:"英単語パーティー",text,url};if(navigator.share){try{await navigator.share(d);return}catch(e){if(e&&e.name==="AbortError")return}}
  try{await navigator.clipboard.writeText(text+"\n"+url);toast("コピーしました。LINEなどに貼り付けてください。")}catch(e){toast(url)}}
$("rshare").onclick=()=>{const c=board[rk],l=c?c.l.slice(0,3).map(x=>`${c.l.findIndex(y=>y.v===x.v)+1}位 ${x.n} ${unit(rk,x.v)}`):[];share(`英単語パーティー ランキング（${RK[rk][2]}）\n${l.join("\n")}${l.length?"\n":""}いっしょに対戦しませんか？`,base()+"?openExternalBrowser=1")};

/* ---------- 部屋 ---------- */
let R=null,code="",unsub=null,off=0,bt=[],word="",key="",busy=false,msg="",tSent="",hbT=0,endT=0,epoch=0;
const now=()=>Date.now()+off,ms=t=>t&&t.toMillis?t.toMillis():now();
const pend=()=>ld("ep-pend",[]),addPend=c=>sv("ep-pend",[...new Set([...pend(),my()+":"+c])].slice(-8)),delPend=c=>sv("ep-pend",pend().filter(x=>x!==my()+":"+c));
const stamp=o=>{const r={};for(const k in o)r[k]=o[k]===NET.TS?f.serverTimestamp():o[k];return r};
/* 部屋を1回の取引で書き換える。同時に押されても、先に届いた1人だけが通る */
async function tx(fn,c=code){return f.runTransaction(db,async t=>{const s=await t.get(roomRef(c));if(!s.exists())throw Object.assign(Error("none"),{none:1});const r=s.data();const o=fn({...r,at:r.at?r.at.toMillis():0});if(!o)return false;t.update(roomRef(c),{...stamp(o),v:(r.v||0)+1});return true})}
async function send(fn){if(busy)return false;busy=true;draw();try{return await tx(fn)}catch(e){toast(e.none?"部屋がなくなりました":why(e));return false}finally{busy=false;draw()}}
async function create(pub,md){
  const A="ABCDEFGHJKMNPQRSTUVWXYZ23456789",c=Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>A[x%A.length]).join(""),o=ld("ep-opt",{});
  const ok=(v,l,d)=>l.some(x=>x[0]===v)?v:d;
  const d={host:my(),mode:md||(GM[o.mode]?o.mode:"spell"),lv:ok(o.lv,LVS,"kyodai"),extra:ok(o.extra,EXS,7),rounds:ok(o.rounds,RDS,5),pub,st:"lobby",ps:[my()],nm:{[my()]:name()},g:{},v:1,at:f.serverTimestamp(),hb:f.serverTimestamp()};if(pub)d.open=f.serverTimestamp();
  try{await lim(f.setDoc(roomRef(c),d),12000);enter(c)}catch(e){toast(why(e))}
}
async function join(c){
  c=String(c).normalize("NFKC").toUpperCase().replace(/[^A-Z0-9]/g,"");if(c.length!==5)return toast("部屋番号は5文字です");
  let no="";try{await lim(tx(r=>{if(r.ps.includes(my()))return null;if(r.st==="play"){no="この部屋は試合中です。終わってからもう一度入ってください。";return null}if(r.st==="end"){no="この部屋は結果発表中です。次の試合の準備が始まってから入ってください。";return null}if(r.ps.length>=4){no="この部屋は満員です（4人まで）";return null}
    return{ps:[...r.ps,my()],nm:{...r.nm,[my()]:name()}}},c),12000);if(no)return toast(no);enter(c)}
  catch(e){toast(e.none?"その番号の部屋は見つかりませんでした":why(e))}
}
/* ---- 協力・2v2：各自の成績は ep_rooms/{番号}/p/{uid} に書く ---- */
const pRef=(c,u)=>f.doc(db,"ep_rooms",c,"p",u);let pSubs=[],finT=0,offl=false;
const stopParty=()=>{PARTY.close();pSubs.forEach(x=>x());pSubs=[]};
function startParty(r){
  stopParty();const c=code,ep=epoch;
  PARTY.open(r,{me:my(),now,write:d=>{f.setDoc(pRef(c,my()),d).catch(e=>{if(denied(e))toast(why(e))})},finish:()=>{
    if(Date.now()<finT)return;const first=!finT;finT=Date.now()+(first?900+1200*r.ps.indexOf(my()):4000);if(!first)finParty(c,false).catch(()=>{})}});
  finT=0;f.getDoc(pRef(c,my())).then(s=>{if(ep===epoch&&s.exists())PARTY.restore(s.data())}).catch(()=>{});
  pSubs=r.ps.filter(u=>u!==my()).map(u=>f.onSnapshot(pRef(c,u),s=>{if(ep===epoch&&s.exists())PARTY.state(u,s.data())},()=>{}));
}
async function finParty(c,force){
  await f.runTransaction(db,async t=>{const s=await t.get(roomRef(c));if(!s.exists())return;const r=s.data();if(r.st!=="play"||!PARTY.is(r.mode))return;
    const S={};for(const u of r.ps){const x=await t.get(pRef(c,u)),d=x.exists()?x.data():null;S[u]=d&&d.k===ms(r.t0)?PARTY.clean(d):PARTY.zero()}
    const o=PARTY.result({...r,at:ms(r.at)},S,(now()-ms(r.at))/1000-PARTY.LEAD,force);if(o)t.update(roomRef(c),{...stamp(o),v:(r.v||0)+1})})}
/* ログインなしで試す1人用。通信はしない */
function solo(mode){
  leaveView();offl=true;const id=my()||"me",lv=(LVS.find(x=>x[0]===ld("ep-opt",{}).lv)||["kyodai"])[0],r={mode,lv,host:id,ps:[id],nm:{[id]:name()||"あなた"},v:1},s=PARTY.start({...r});
  R={...r,...s,at:now(),key:Date.now()};show("room");
  PARTY.open(R,{me:id,now,write(){},finish(){const G=PARTY.G,o=PARTY.result(R,G.S,(now()-R.at)/1000-PARTY.LEAD,false);if(!o)return;PARTY.close();R={...R,...o};endT=Date.now()-3000;draw()}});
}
function enter(c){
  leaveView();code=c;const ep=++epoch;sv("ep-room",my()+":"+c);$("rbody").innerHTML="<p style='text-align:center;margin-top:30vh'>部屋に入っています…</p>";$("ract").innerHTML="";$("rtop").innerHTML="";key="";show("room");
  unsub=f.onSnapshot(roomRef(c),s=>{if(ep!==epoch)return;if(!s.exists()){if(s.metadata&&s.metadata.fromCache)return;closed("部屋がなくなりました");return}
    const r=s.data({serverTimestamps:"estimate"});if(!Array.isArray(r.ps)||!r.ps.includes(my())){closed("部屋から抜けました");return}
    take({...r,at:ms(r.at),hb:ms(r.hb),endMs:r.endAt?ms(r.endAt):0})},e=>{if(ep===epoch)closed(why(e))});
  sync(c);
}
/* 端末の時計のずれを測る（残り時間を全員でそろえるため） */
async function sync(c){try{const a=Date.now();await f.updateDoc(roomRef(c),{hb:f.serverTimestamp()});const b=Date.now(),s=await f.getDoc(roomRef(c));const t=s.data().hb.toMillis();if(b-a<4000)off=t-(a+b)/2}catch(e){}}
function leaveView(){epoch++;stopParty();offl=false;if(unsub)unsub();unsub=null;R=null;code="";key="";bt=[];word="";msg="";busy=false}
function closed(t){sv("ep-room","");leaveView();toast(t);if(!$("room").hidden)tabOnline()}
async function leave(){
  if(offl){const m=R&&R.mode;leaveView();show("home");homeTab(m==="tug"?"duo":"coop");return}
  const c=code,r=R;if(!c)return;sv("ep-room","");leaveView();show("online");list();
  try{
    if(r&&r.st==="play"){let all=false;await tx(x=>{const o=NET.quit(x,my(),now());all=!!o&&PARTY.is(x.mode)&&x.ps.every(u=>o.g.gone.includes(u));return o},c);if(all)await finParty(c,true);await settle(c);return}
    let last=false;await tx(x=>{const ps=x.ps.filter(u=>u!==my());if(!ps.length){last=true;return null}const o={ps,host:x.host===my()?ps[0]:x.host};if(x.st==="lobby")o.nm=Object.fromEntries(ps.map(u=>[u,NET.nm(x,u)]));return o},c);
    if(last)await f.deleteDoc(roomRef(c));
  }catch(e){}
}
/* 結果を自分の累計に入れる。同じ試合は2回入らない（ルール側でも防ぐ） */
async function settle(c){
  if(!row)return false;try{let nr=null,done=false;await f.runTransaction(db,async t=>{nr=null;done=false;
    const s=await t.get(roomRef(c)),a=await t.get(rowRef());if(!s.exists()||!a.exists()){done=true;return}const r=s.data(),o=a.data(),p=(r.res||{})[my()];if(r.rm==="boss"&&r.st==="end"&&(r.pl||{})[my()]){done=true;if(r.bs>(o.boss||0)){const u={boss:r.bs,room:c,ts:f.serverTimestamp()};t.update(rowRef(),u);nr={...o,...u}}return}if(p===undefined){if(r.st!=="play")done=true;return}
    if(o.last&&o.last.toMillis()>=r.endAt.toMillis()){done=r.st!=="play";return}
    const A="pt_"+r.rm,B="g_"+r.rm,u={pt:(o.pt||0)+p,g:(o.g||0)+1,[A]:(o[A]||0)+p,[B]:(o[B]||0)+1,room:c,last:r.endAt,ts:f.serverTimestamp()};t.update(rowRef(),u);nr={...o,...u};done=true});
    if(nr){row=nr;board={}}if(done)delPend(c);return true}catch(e){return false}}
async function settleAll(){for(const x of pend()){const[u,c]=x.split(":");if(u===my()&&c!==code)await settle(c)}}

function take(r){
  const p=R;R=r;if(r.st==="play")addPend(code);
  if(r.st==="play"&&PARTY.is(r.mode)){r.key=ms(r.t0);if($("room").hidden)show("room");if(!PARTY.G||PARTY.G.r.key!==r.key)startParty(r);else PARTY.set(r);return}else if(PARTY.G)stopParty();
  const k=[r.st,r.mode,r.g&&r.g.qn,r.g&&r.g.ans,r.g&&r.g.cur,r.g&&r.g.used&&r.g.used.length,r.t0&&ms(r.t0)].join("|");
  if(k!==key){key=k;bt=[];word="";msg=""}
  if(r.st==="end"&&(!p||p.st!=="end")){endT=Date.now();setTimeout(draw,2600);settle(code).then(ok=>{if(R&&R.st==="end"){if(!ok)toast("成績を保存できませんでした。次に開いたときにもう一度保存します。");draw()}})}
  if($("room").hidden)show("room");
  draw();
}
const opt=(id,l,v)=>`<div class="lv" data-o="${id}">${l.map(([a,t])=>`<button class="alt${a===v?" sel":""}" data-v="${a}">${t}</button>`).join("")}</div>`;
const sum=r=>r.mode==="spell"?`${GN.spell}・${(LVS.find(x=>x[0]===r.lv)||["","?"])[1]}・${+r.rounds}問マッチ`:PARTY.is(r.mode)?`${GM[r.mode]}・${(LVS.find(x=>x[0]===r.lv)||["","?"])[1]}`:GN[r.mode]||"";
const seat=u=>C[Math.max(0,R.ps.indexOf(u))%(R.mode==="tug"?2:4)];
/* ---- 描画 ---- */
function draw(){
  if(!R)return;if(PARTY.G)return PARTY.frame();const r=R,me=offl?r.host:my(),host=r.host===me,g=r.g||{};
  const tag=(u,x,cls="")=>`<div class="ntag ${cls}" style="background:${seat(u)}"><span>${u===me?"▶ ":""}${h(NET.nm(r,u))}</span><b>${x}</b></div>`;
  if(r.st==="lobby"){
    $("rtop").innerHTML=`<h1>部屋 <span class="rcode">${h(code)}</span></h1><p>${r.pub?"だれでも参加できる部屋です。":"番号かリンクを知っている人だけが入れます。"}（${r.ps.length} / 4人）</p><div class="row l"><button class="big" data-b="invite">友だちを招待</button></div>`;
    $("rbody").innerHTML=`<div class="nps" style="margin:16px 0">${r.ps.map(u=>tag(u,(r.mode==="tug"?(r.ps.indexOf(u)%2?"青組 ":"赤組 "):"")+(u===r.host?"部屋主":"")+(host&&u!==me?`<button class="kick" data-b="kick" data-u="${h(u)}" aria-label="${h(NET.nm(r,u))}を外す">×</button>`:""))).join("")}</div>`+
     (host?`<p><b>ゲーム</b></p>${opt("mode",Object.entries(GM),r.mode)}${PARTY.is(r.mode)?`<p><b>むずかしさ</b></p>${opt("lv",LVS,r.lv)}`:""}${r.mode==="spell"?`<p><b>むずかしさ</b></p>${opt("lv",LVS,r.lv)}<p><b>余分な文字</b></p>${opt("extra",EXS,r.extra)}<p><b>何問マッチ</b></p>${opt("rounds",RDS,r.rounds)}`:""}`:`<p class="big" style="text-align:center">${sum(r)}</p>`)+`<p class="rule">${RULE[r.mode]||""}</p>`+(host&&r.mode==="tug"&&r.ps.length>2?`<button class="alt" data-b="swap">組を入れかえる</button>`:"");const least=PARTY.is(r.mode)?1:2;
    $("ract").innerHTML=host?`<button class="big" data-b="start" ${r.ps.length<least||busy?"disabled":""}>${r.ps.length<least?"もう1人を待っています":r.mode==="tug"&&r.ps.length<4?`AI${4-r.ps.length}人を入れて始める`:r.mode==="boss"?`${r.ps.length}人で始める`:"対戦を始める"}</button><button class="alt" data-b="leave">部屋を出る</button>`:`<p style="text-align:center">部屋主が始めるのを待っています</p><button class="alt" data-b="leave">部屋を出る</button>`;
    return;
  }
  if(r.st==="end"&&PARTY.is(r.rm)){
    const g0=r.g,n=g0.n||{},bs=r.rm==="boss",t=(g0.ord||[]).indexOf(me)%2,win=g0.win===-1?"引き分け！":g0.win===t?"勝利！":"負け…",ci=u=>Math.max(0,(g0.ord||[]).indexOf(u)),d=r.res&&r.res[me],k=Math.floor(r.bs/100);
    $("rtop").innerHTML=bs?`<h1>${k?`${k}体撃破！`:"あと一歩！"}</h1><p>次のボスを${r.bs%100}%削りました。${offl?"":row&&row.boss?`自己ベスト：<b>${bsT(Math.max(row.boss,r.bs))}</b>`:""}</p>`:`<h1>${win}</h1><p>${g0.win<0?"互角の勝負でした。":`${g0.win?"青":"赤"}組が${Math.abs(Math.round(g0.rope))}リード`}${d!==undefined?`　あなた：<b>${fmt(d)}点</b>`:"（AIが入った試合はランキングに入りません）"}</p>`;
    $("rbody").innerHTML=(bs?`<div class="endb">${ART.boss(k).svg}</div>`:"")+`<div class="rank nocrown">${Object.keys(n).sort((a,b)=>n[b]-n[a]).map(u=>`<div style="background:${bs?C[ci(u)%4]:ci(u)%2?C[1]:C[0]}"><span>${h(NET.nm(r,u))}</span><span>${bs?"ダメージ":"引いた力"} ${+n[u]||0}</span></div>`).join("")}</div>`;
    const w=Date.now()-endT<2500;$("ract").innerHTML=`<button class="big" data-b="again" ${w||busy?"disabled":""}>もう一度</button>${offl?`<button class="alt" data-b="friends">友だちと遊ぶ</button>`:""}<button class="alt" data-b="shareres">結果を共有</button><button class="alt" data-b="leave">${offl?"ホームへ":"部屋を出る"}</button>`;return;
  }
  if(r.st==="end"){
    const l=Object.keys(r.pl||{}).sort((a,b)=>r.pl[a]-r.pl[b]),v=g.prev;
    $("rtop").innerHTML="<h1>結果発表</h1>"+(v?`<p>最後の問題：${h(v.jp)} ＝ <b>${h(v.w)}</b></p>`:g.msg?`<p>${h(g.msg)}</p>`:"");
    $("rbody").innerHTML=`<div class="rank">${l.map(u=>{const d=+(r.res||{})[u]||0;return`<div style="background:${C[Math.max(0,(g.ord||[]).indexOf(u))%4]}"><span>${+r.pl[u]}位　${h(NET.nm(r,u))}</span><span>${r.rm==="spell"?`${+(g.pt||{})[u]||0}問`:`${+(g.n||{})[u]||0}語`}（${fmt(d)}点）</span></div>`}).join("")}</div><p>${row&&row.g?`あなたの累計：<b>${fmt(row.pt)}点</b>（${row.g}試合）`:""}</p>`;
    const w=Date.now()-endT<2500;$("ract").innerHTML=`<button class="big" data-b="again" ${w||busy?"disabled":""}>同じ部屋でもう一度</button><button class="alt" data-b="shareres">結果を共有</button><button class="alt" data-b="leave">部屋を出る</button>`;return;
  }
  const sp=r.mode==="spell",c=NET.clock(r,now()),alive=u=>sp?!g.gone.includes(u):g.alive.includes(u);
  $("rtop").innerHTML=`<div class="nps">${r.ps.map(u=>tag(u,!alive(u)?(sp?"退出":"脱落"):sp?`${+g.pt[u]||0}点${g.rest.includes(u)?" 休":""}`:r.mode==="bomb"?"♥".repeat(Math.max(0,Math.min(3,+g.life[u]||0))):`${+g.n[u]||0}語`,(alive(u)?"":"dead ")+((sp?g.ans:g.cur)===u?"cur":""))).join("")}</div>`;
  const tile=(ch,a)=>`<button class="t" ${a}>${h(ch)}</button>`;
  if(sp){
    const rev=c.wait>0,mine=g.ans===me,can=!g.ans&&!rev&&!g.lock.includes(me)&&alive(me);
    if(rev)$("rbody").innerHTML=`<div class="board nb"><p class="sub">${g.prev?"":"準備はいいですか？"}</p><p class="tm" id="ntm"></p>${g.prev?`<div class="msg" style="color:${g.prev.ok?"#9fe3b6":"#ffb3a8"}">${h(g.prev.t)}</div><div class="hint">${h(g.prev.jp)}</div><div class="nw">${h(g.prev.w)}</div>`:`<div class="hint">先に${+r.rounds}問正解した人の勝ち</div>`}</div>`;
    else $("rbody").innerHTML=`<div class="board nb"><p class="sub">第${+g.qn+1}問（${+r.rounds}問マッチ）</p><p class="tm" id="ntm"></p><div class="hint">${h(g.jp)}</div><p class="sub">${String(g.w).length}文字</p><div class="slot tiles">${mine?bt.map((i,k)=>tile(g.pool[i],`data-k="${k}"`)).join(""):""}</div><div class="tiles">${[...g.pool].map((x,i)=>tile(x,mine?`data-i="${i}" ${bt.includes(i)?"disabled":""}`:`tabindex="-1" style="pointer-events:none"`)).join("")}</div><div class="msg">${h(g.msg||"")}</div></div>`;
    $("ract").innerHTML=mine?`<button class="big" data-b="ans" ${busy?"disabled":""}>答える</button><button class="alt" data-b="clr">全部もどす</button>`
      :`<button class="nbuzz" data-b="buzz" style="background-color:${seat(me)}" ${can&&!busy?"":"disabled"}>${busy?"…":g.ans?`${h(NET.nm(r,g.ans))}<br>が回答中`:rev?"つぎへ":g.lock.includes(me)?"休み":"わかった！"}</button>`;
  }else{
    const mine=g.cur===me;
    $("rbody").innerHTML=`<div class="board nb"><p class="tm" id="ntm"></p>${r.mode==="bomb"?`<div class="bomb" style="animation-duration:${g.fuse<=6?".25s":g.fuse<=14?".5s":"1s"}">💣</div><div class="hint">お題：${h(g.prompt)}</div><p class="sub">爆弾の残り <b>${+g.fuse}</b>文字</p>`:`<div class="hint">「${h(String(g.letter).toUpperCase())}」で始まり「${h(String(g.end).toUpperCase())}」で終わる単語</div>`}<p class="sub">${g.chain.length?g.chain.map(h).join(" → "):"最初の単語から"}</p><div class="msg" id="nmsg">${h(msg||g.msg||"")}</div>${mine?`<div class="nw" id="nword">${h(word)||"…"}</div>`:""}</div>`;
    $("ract").innerHTML=mine?`<div id="nkeys">${["qwertyuiop","asdfghjkl","zxcvbnm"].map(k=>`<div class="krow">${[...k].map(x=>tile(x,`data-c="${x}"`)).join("")}</div>`).join("")}</div><div class="row"><button class="alt" data-b="del">1字消す</button><button class="big" data-b="word" ${busy?"disabled":""}>答える</button></div>`:`<p class="big" style="text-align:center">${alive(me)?`${h(NET.nm(r,g.cur))} の番です`:"脱落しました。結果を待っています"}</p>`;
  }
  $("ract").innerHTML+=`<button class="nquit" data-b="quit">退出する</button>`;tick();
}
const RULE={boss:"日本語に合う英単語をどんどん選んで攻撃します。狙われたら3秒以内に正解して回避。凍った仲間は「助ける」を押して1問正解すると救えます。必殺ゲージがたまったら全員で撃つと追加ダメージ。倒すと時間が18秒のびます。1〜4人で遊べます。",tug:"90秒間、正解するほど綱が自分の組へ動きます。3問連続正解でアイテムが出て、相手を妨害できます。最後の15秒は動きが2倍です。4人に足りない席にはAIが入ります。",spell:"日本語の意味に合う単語を、早押しして20秒以内に組み立てます。お手つきは次の問題が1回休みです。",shiri:"前の単語の最後の文字で始まり、指定の文字で終わる単語を60秒以内に答えます。時間切れで脱落、最後の1人が勝ちです。",bomb:"お題に合う単語を答えると、文字数だけ爆弾の残りが減ります。0以下にするか30秒たつと爆発し、♥が1つ減ります。♥は3つです。"};
/* ---- 時計：残り時間の表示と、時間切れの処理 ---- */
let wasRev=false;
function tick(){
  if(!R||R.st!=="play")return;if(PARTY.is(R.mode))return PARTY.frame();const c=NET.clock(R,now()),e=$("ntm"),rev=c.wait>0;if(wasRev!==rev){wasRev=rev;if(!rev||!e)return draw()}
  if(e)e.textContent=rev?`つぎの問題まで ${Math.ceil(c.wait)}`:`のこり ${Math.max(0,Math.ceil(c.left))}秒`;
  /* 時間切れは番の人から順に送る。その人が落ちていても、他の人の端末が進める */
  const u=R.mode==="spell"?R.g.ans:R.g.cur,o=R.ps.filter(x=>x!==u);if(u)o.unshift(u);
  if(c.left<-(0.4+1.2*Math.max(0,o.indexOf(my())))){const k=R.v+":"+Math.floor(-c.left/4);if(k!==tSent){tSent=k;const v=R.v;tx(x=>x.v===v?NET.timeout(x,now()):null).catch(()=>{})}}
}
setInterval(()=>{if(!R)return;tick();
  if(R.st==="lobby"&&Date.now()-hbT>5000){hbT=Date.now();const a=now()-R.hb;
    if(R.host===my()){if(a>28000)f.updateDoc(roomRef(code),{hb:f.serverTimestamp(),...(R.pub?{open:f.serverTimestamp()}:{})}).catch(()=>{})}
    else if(a>80000&&R.ps.filter(u=>u!==R.host)[0]===my())tx(r=>r.st==="lobby"&&r.host===R.host?{host:my(),hb:NET.TS}:null).catch(()=>{})}
},100);
/* 途中で抜けた試合は、終わったころに結果を取りにいく */
setInterval(()=>{if(inn()&&!document.hidden&&pend().some(x=>x.startsWith(my()+":")&&!x.endsWith(":"+code)))settleAll()},20000);
/* ---- 操作 ---- */
async function doWord(){
  if(busy||!R||R.mode==="spell"||PARTY.is(R.mode)||R.g.cur!==my())return;const w=word,r=R;let b=NET.bad(r,w);const say=t=>{msg=t;draw()};
  if(!b&&r.mode==="shiri"){await dictReady;if(DICT&&!DICT.has(w))b=PROP.has(w)?`${w} は固有名詞なので使えません`:`${w} という単語は見つかりません`}
  if(b)return say(b);if(R!==r&&(!R||R.v!==r.v))return;
  await send(x=>NET.word(x,my(),w));
}
function nkey(c){if(!R||R.st!=="play"||R.mode==="spell"||PARTY.is(R.mode)||R.g.cur!==my()||busy)return;if(c==="del")word=word.slice(0,-1);else if(word.length<20)word+=c;const e=$("nword");if(e)e.textContent=word||"…"}
let quitArm=0;
const B={
 invite:()=>share(`英単語パーティーで対戦しましょう！ 部屋番号：${code}`,`${base()}?r=${code}&openExternalBrowser=1`),
 start:()=>send(r=>r.host===my()?(x=>x&&(R.pub?{...x,open:f.deleteField()}:x))(NET.start(r)):null),
 kick:b=>{const u=b.dataset.u;send(r=>r.st==="lobby"&&r.host===my()&&u!==my()?{ps:r.ps.filter(x=>x!==u)}:null)},
 leave,
 quit:b=>{if(Date.now()-quitArm>4000){quitArm=Date.now();toast("退出すると負けになります。退出するならもう一度押してください。");return}quitArm=0;leave()},
 buzz:()=>{const q=R.g.qn;send(r=>NET.buzz(r,my(),q,now())).then(ok=>{if(!ok&&R&&R.g&&R.g.ans&&R.g.ans!==my())toast("先に押されました")})},
 clr:()=>{bt=[];draw()},
 ans:async()=>{const g=R.g,w=bt.map(i=>g.pool[i]).join(""),q=g.qn,t=g.w;if(!w)return;const ok=await send(r=>NET.answer(r,my(),q,w));if(ok&&w===t)learn(t)},
 del:()=>nkey("del"),word:doWord,
 swap:()=>send(r=>r.st==="lobby"&&r.host===my()?{ps:[r.ps[0],...r.ps.slice(2),r.ps[1]]}:null),
 friends:()=>{const m=R.mode;need(()=>create(false,m))},
 again:()=>offl?solo(R.mode):send(r=>r.st==="end"?{st:"lobby",g:{},hb:NET.TS,nm:Object.fromEntries(r.ps.map(u=>[u,NET.nm(r,u)])),host:r.ps.includes(r.host)?r.host:my(),...(r.pub?{open:NET.TS}:{})}:null),
 shareres:()=>{const r=R;if(PARTY.is(r.rm))return share(r.rm==="boss"?`ボス討伐で${bsT(r.bs)}！ この記録を超えられますか？`:"英単語の2v2綱引きで対戦しました！ 次はいっしょにどうですか？",base()+"?openExternalBrowser=1");const l=Object.keys(r.pl).sort((a,b)=>r.pl[a]-r.pl[b]).map(u=>`${r.pl[u]}位 ${NET.nm(r,u)}`);share(`英単語パーティー（${GN[r.rm]}）の結果\n${l.join("\n")}`,base()+"?openExternalBrowser=1")}};
$("room").onclick=e=>{const b=e.target.closest("button");if(!b||!R||b.disabled)return;const d=b.dataset;if(PARTY.G&&PARTY.click(b))return;
  if(d.b)return B[d.b](b);
  if(d.i!==undefined&&R.g.ans===my()){if(!bt.includes(+d.i))bt.push(+d.i);return draw()}
  if(d.k!==undefined){bt.splice(+d.k,1);return draw()}
  if(d.c)return nkey(d.c);
  const o=b.parentNode.dataset.o;if(o&&R.st==="lobby"&&R.host===my()){const v=o==="extra"||o==="rounds"?+d.v:d.v;if(R[o]===v)return;sv("ep-opt",{...ld("ep-opt",{}),[o]:v});send(r=>r.st==="lobby"?{[o]:v}:null)}};
document.addEventListener("keydown",e=>{if($("room").hidden||!R||R.st!=="play"||!$("acct").hidden||e.ctrlKey||e.metaKey||e.altKey)return;
  if(PARTY.is(R.mode)){const i="1234".indexOf(e.key),q=$("pch").children[i];if(i>=0&&q)PARTY.answer(+q.dataset.w);else if(e.key===" "){e.preventDefault();PARTY.special();PARTY.use()}return}
  if(R.mode==="spell"){if(e.key==="Enter"&&R.g.ans===my()){e.preventDefault();B.ans()}else if(/^[a-z]$/i.test(e.key)&&R.g.ans===my()){const i=[...R.g.pool].findIndex((x,j)=>x===e.key.toLowerCase()&&!bt.includes(j));if(i>=0){bt.push(i);draw()}}else if(e.key==="Backspace"&&R.g.ans===my()){bt.pop();draw()}else if(e.key===" "&&!R.g.ans){e.preventDefault();const b=document.querySelector(".nbuzz");if(b&&!b.disabled)B.buzz()}}
  else if(/^[a-z]$/i.test(e.key))nkey(e.key.toLowerCase());else if(e.key==="Backspace")nkey("del");else if(e.key==="Enter"){e.preventDefault();doWord()}});

/* ---------- 対戦の入口 ---------- */
async function list(){
  const b=$("olist");if(st==="wait"||st==="load"){b.innerHTML="<p>読み込んでいます…</p>";return}if(!inn()){b.innerHTML="<p>ログインすると、募集中の部屋が表示されます。</p>";return}
  try{const s=await lim(f.getDocs(f.query(f.collection(db,"ep_rooms"),f.where("open",">",f.Timestamp.fromMillis(now()-90000)),f.orderBy("open","desc"),f.limit(20))),10000);
    const l=s.docs.map(d=>({id:d.id,...d.data()})).filter(r=>r.st==="lobby"&&Array.isArray(r.ps)&&r.ps.length<4);
    b.innerHTML=l.length?l.map(r=>`<button class="gcard" data-r="${h(r.id)}"><span class="gt"><b>${h(NET.nm(r,r.host))} の部屋</b><small>${h(sum(r))}　${r.ps.length} / 4人</small></span></button>`).join(""):"<p>いま募集中の部屋はありません。部屋を作って待ってみましょう。</p>"}
  catch(e){b.innerHTML=`<p>${why(e)}</p>`}
}
function tabOnline(){show("online");list()}
$("toOnline").onclick=tabOnline;$("home5").onclick=()=>show("home");$("orefresh").onclick=list;
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{const[a,m]=b.dataset.go.split(" ");a==="solo"?solo(m):need(()=>create(a==="pub",m))});
$("mkpub").onclick=()=>need(()=>create(true));$("mkpri").onclick=()=>need(()=>create(false));
$("jform").onsubmit=e=>{e.preventDefault();const c=$("jcode").value;need(()=>join(c))};
$("olist").onclick=e=>{const b=e.target.closest("button");if(b)need(()=>join(b.dataset.r))};
/* 招待リンク、または途中だった部屋に戻る */
let inv=(new URLSearchParams(location.search).get("r")||"").toUpperCase();
if(location.search)try{history.replaceState(null,"",location.pathname)}catch(e){}
function boot(){
  if(inv){const c=inv;if(inn()){inv="";join(c)}else{$("jcode").value=c;need(()=>{inv="";join(c)});if(!inn())$("aerr").textContent="ログインすると、招待された部屋に入ります。"}return}
  const[u,c]=String(ld("ep-room","")||"").split(":");if(inn()&&!R&&c&&u===my())f.getDoc(roomRef(c)).then(s=>{const r=s.exists()&&s.data();if(r&&r.ps.includes(my())&&(r.st==="play"||r.st==="lobby")){enter(c);toast("さきほどの部屋に戻りました")}else sv("ep-room","")}).catch(()=>{});
  if(!$("online").hidden)list();if(!$("rankpg").hidden)rank();
}
(async()=>{
  drawAcct();if(!window.FIREBASE_CONFIG){st="off";drawAcct();return}
  try{f=await lim(load(),12000);const app=f.initializeApp(window.FIREBASE_CONFIG);auth=f.getAuth(app);db=f.getFirestore(app);
    let first=true;f.onAuthStateChanged(auth,u=>{onUser(u).then(()=>{if(first){first=false;if(!u)boot()}})})}
  catch(e){st="err";drawAcct();if(!$("rankpg").hidden)rank()}
})();
return{name,learn,tab(t){if(t==="rankpg")rank();if(t==="settings")drawAcct()}};
})();
