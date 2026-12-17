/* 協力「ボス討伐」と2v2「綱引き」。
   各自が自分の成績だけを書き、画面の状態（ボスの体力・綱の位置・攻撃の的）は全員の成績と時計と種から同じ式で求める。
   だから回線が少し遅れても、解く手は止まらない */
const PARTY=(()=>{
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const MODES=["boss","tug"],is=m=>MODES.includes(m),LEAD=3.5,LIM=120,TUG=90,WARN=3,FRZ=9;
const ALLW=NET.ALL.map(([w,j])=>[w,j]);
/* 意味が近くて両方正解になりうる組。同じ問題の選択肢には並べない */
const SYN=["decrease diminish","deteriorate exacerbate","abstruse esoteric inscrutable enigmatic","taciturn laconic","bias prejudice","abundant copious","frugal parsimonious","ephemeral transient","mitigate alleviate ameliorate improve","significant crucial substantial","appropriate adequate","garrulous loquacious","capricious whimsical","deleterious pernicious nefarious","meticulous conscientious circumspect fastidious","reluctant recalcitrant obstinate","perceive recognize perception","facetious whimsical convivial","perfunctory cursory desultory","magnanimous munificent","ambiguous equivocal ambivalent","phenomenon circumstance","increase proliferation accumulate","category hierarchy","obsequious sycophant","clandestine surreptitious tacit","eloquent verbose loquacious garrulous","indefatigable tenacious perseverance","ubiquitous ubiquity","inevitable inevitably indispensable","necessary indispensable","discrepancy contradiction incongruous","gregarious convivial","opulent ostentatious","zealous ebullient","placid stoic apathetic languid","wisdom sagacious","fundamental intrinsic inherent quintessential","plausible feasible","argument controversy","courage confident","support advocate encourage","suggest advocate","knowledge wisdom","obscure obfuscate ambiguous","paradigm category","separate distinguish","paradox contradiction","attribute quality","influence implication","consequence implication","pragmatic versatile","notion abstract"].map(x=>x.split(" "));
const near=(a,b)=>NET.JP[a]===NET.JP[b]||SYN.some(g=>g.includes(a)&&g.includes(b));
const LV={};["kyotsu","handai","kyodai"].forEach(k=>W[k].forEach(([w])=>LV[w]=k));
const PW={kyotsu:0,handai:1,kyodai:2};
const pool=lv=>(lv==="mix"?ALLW:(W[lv]||W.kyodai)).filter(x=>/^[a-z]+$/.test(x[0]));
function quiz(lv,recent){
  const P=pool(lv);let a;do a=P[Math.random()*P.length|0];while(recent.includes(a[0]));
  const same=W[LV[a[0]]].map(x=>x[0]).filter(x=>x!==a[0]&&/^[a-z]+$/.test(x)&&!near(a[0],x)),sc=x=>(x[0]===a[0][0]?3:0)+(x.slice(-2)===a[0].slice(-2)?2:0)-Math.abs(x.length-a[0].length)*.3+Math.random()*4;
  const c=[];for(const x of same.map(x=>[sc(x),x]).sort((p,q)=>q[0]-p[0]).map(x=>x[1])){if(c.length<3&&!c.some(y=>near(x,y)))c.push(x)}
  return{w:a[0],jp:a[1],lv:LV[a[0]],ch:shuffle([a[0],...c])};
}
/* ---- 共通の計算 ---- */
const num=v=>Number.isFinite(+v)?+v:0,arr=v=>Array.isArray(v)?v:[],zero=()=>({d:0,c:0,u:0,dg:[],rs:[],hx:[],sh:-99,fx:null});
const clean=s=>s?{d:num(s.d),c:num(s.c),u:num(s.u),dg:arr(s.dg),rs:arr(s.rs),hx:arr(s.hx).map(num),sh:num(s.sh),fx:s.fx&&ART.ic[s.fx.k]?{i:num(s.fx.i),k:s.fx.k,t:num(s.fx.t)}:null}:zero();
/* ボス：体力は人数に比例。何体目か、残り体力、制限時間は総ダメージから決まる */
const SPN=10,hp=(i,n)=>Math.round(130*Math.pow(1.35,i))*n;
function bossAt(g,n,S){
  const a=Object.values(S),v=Object.keys(S).filter(u=>!(g.gone||[]).includes(u)),all=v.length?Math.min(...v.map(u=>S[u].u)):0;
  const tot=a.reduce((s,x)=>s+x.d,0)+all*40*n;let i=0,left=tot;while(left>=hp(i,n)&&i<60){left-=hp(i,n);i++}
  const c=a.reduce((s,x)=>s+x.c,0);return{tot,i,hp:hp(i,n)-left,max:hp(i,n),limit:80+18*i,sp:Math.floor(c/(SPN*n)),gauge:(c%(SPN*n))/(SPN*n),all,score:i*100+Math.floor(left/hp(i,n)*100)};
}
const atkT=k=>8+k*7.5;
const target=(g,ps,k)=>ps[Math.floor(rng(g.seed+k*977)()*ps.length)];
/* いま進行中の攻撃：w=予告中、z=凍結中 */
function attacks(g,ps,S,t){const r=[];for(let k=Math.max(0,Math.floor((t-8-WARN-FRZ)/7.5));atkT(k)<=t;k++){const u=target(g,ps,k),e=t-atkT(k),z=ps.length===1?3:FRZ;if((g.gone||[]).includes(u)||S[u]&&S[u].dg.includes(k))continue;if(e<WARN)r.push({k,u,w:1,left:WARN-e});else if(e<WARN+z&&!Object.values(S).some(x=>x.rs.includes(k)))r.push({k,u,z:1,left:WARN+z-e})}return r}
/* 綱引き：席の偶数が赤組、奇数が青組。足りない席はAI（動きは種から決まり、全員の画面で同じ） */
const seats=ps=>[0,1,2,3].map(i=>ps[i]||"bot"+i),team=(ps,u)=>seats(ps).indexOf(u)%2;
function bot(g,i){const r=rng(g.seed+i*7919),e=[];let t=2+r()*2,s=0;while(t<TUG){const ok=r()<.8;s=ok?s+1:0;e.push({t,p:ok?4+Math.min(s,3):0});if(ok&&s%4===0)e.push({t:t+.6,fx:["ink","mix","ice"][r()*3|0]});t+=2.3+r()*1.7}return e}
let BC={};const bots=(g,i)=>BC[g.seed+"_"+i]||(BC[g.seed+"_"+i]=bot(g,i));
function ropeAt(g,ps,S,t){const s=seats(ps),v=[0,0];s.forEach((u,i)=>{if(S[u])v[i%2]+=S[u].d;else if(u.startsWith("bot")){const hx=s.filter((x,j)=>j%2!==i%2&&S[x]).flatMap(x=>S[x].hx);bots(g,i).forEach(e=>{if(e.p&&e.t<=t&&!hx.some(h=>e.t>=h&&e.t<h+4))v[i%2]+=e.p*(e.t>=TUG-15?2:1)})}});return Math.max(-LIM,Math.min(LIM,v[0]-v[1]))}
const start=r=>({st:"play",t0:NET.TS,at:NET.TS,g:{seed:Math.random()*1e9|0,gone:[],ord:r.ps.slice()},nm:Object.fromEntries(r.ps.map(u=>[u,NET.nm(r,u)]))});
const over=(r,S,t)=>r.mode==="boss"?t>=bossAt(r.g,r.ps.length,S).limit:t>=TUG||Math.abs(ropeAt(r.g,r.ps,S,t))>=LIM;
function result(r,S,t,force){
  const g=JSON.parse(JSON.stringify(r.g)),gone=g.gone||[];t=Math.max(0,t);if(!force&&!over(r,S,t))return null;const base={st:"end",endAt:NET.TS,at:NET.TS,rm:r.mode};
  if(r.mode==="boss"){const b=bossAt(g,r.ps.length,S);g.n=Object.fromEntries(r.ps.map(u=>[u,S[u]?S[u].d:0]));const o=r.ps.slice().sort((a,b)=>g.n[b]-g.n[a]);return{...base,g,res:{},pl:Object.fromEntries(o.map((u,i)=>[u,i+1])),bs:b.score}}
  const p=ropeAt(g,r.ps,S,Math.min(t,TUG)),w=p>0?0:p<0?1:-1;g.rope=p;g.win=w;g.n=Object.fromEntries(r.ps.map(u=>[u,S[u]?S[u].d:0]));
  const res={},pl={};r.ps.forEach((u,i)=>{const q=gone.includes(u);res[u]=q?-2:w<0?0:i%2===w?2:-2;pl[u]=q?4:w<0||i%2===w?1:3});return{...base,g,res:r.ps.length===4?res:{},pl,bs:0};
}
/* ---- 効果音 ---- */
let AC=null,mute=ld("ep-mute",false);
function se(k){if(mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();const t=AC.currentTime,n=(f,f2,d,ty,v,at=0)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t+at);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+at+d);g.gain.setValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.001,t+at+d);o.connect(g).connect(AC.destination);o.start(t+at);o.stop(t+at+d)};
  ({ok:()=>{n(660,880,.09,"square",.06);n(990,1320,.12,"square",.05,.06)},ng:()=>n(200,90,.28,"sawtooth",.08),sp:()=>{n(110,1400,.35,"sawtooth",.07);n(1400,60,.5,"square",.07,.33)},ice:()=>{n(1800,500,.35,"triangle",.1);n(2400,900,.3,"triangle",.06,.08)},warn:()=>{n(440,440,.1,"square",.06);n(440,440,.1,"square",.06,.18)},down:()=>{[523,659,784,1046].forEach((f,i)=>n(f,f,.16,"square",.06,i*.1))},item:()=>{n(784,1175,.16,"triangle",.1)},hit:()=>n(180,50,.12,"square",.07)})[k]()}catch(e){}}
/* ---- 画面 ---- */
let G=null;
const NAME={ink:"墨",mix:"シャッフル",ice:"氷",sh:"盾"},DESC={ink:"相手の画面を墨でかくす",mix:"相手の選択肢を動かす",ice:"相手を3秒凍らせる",sh:"組を6秒守る"};
function open(r,io){
  const m=zero();G={r,io,me:m,S:{},sk:0,recent:[],q:null,lock:0,res:-1,item:null,fxSeen:{},ink:0,mix:0,ice:0,last:{},hurt:0,sent:0,dirty:false,wT:0,ended:false,tNow:-LEAD,botSeen:-LEAD};
  r.ps.forEach(u=>G.S[u]=zero());G.S[io.me]=m;const boss=r.mode==="boss";
  $("rtop").innerHTML=`<div class="ptop"><span class="tm" id="pt"></span><button class="pmute alt" data-p="mute" aria-label="効果音">${mute?"♪ 切":"♪ 入"}</button></div><div class="nps" id="ptags"></div>`;
  $("rbody").innerHTML=boss?`<div class="arena" id="arena"><div class="bname" id="bname"></div><div class="bar"><i id="bhp"></i><b id="bhpt"></b></div><div class="bsv" id="bsv"></div><div class="pfx" id="pfx"></div><div class="bar sp"><i id="spg"></i><b>必殺ゲージ</b></div></div>`
   :`<div class="arena tug" id="arena"><div class="rope"><div class="rl" id="rope"><i></i></div><span class="goal l">赤</span><span class="goal r">青</span></div><div class="pulls" id="pulls"></div><div class="pfx" id="pfx"></div></div>`;
  $("ract").innerHTML=`<div id="pact"></div><div class="pq"><div class="pjp" id="pjp2"></div><div class="pch" id="pch"></div><div class="pov" id="pov" hidden></div></div><button class="nquit" data-b="quit">退出する</button>`;
  next();frame();
}
function next(){G.q=quiz(G.r.lv,G.recent);G.recent=[G.q.w,...G.recent].slice(0,25);$("pjp2").innerHTML=`<small class="${G.q.lv}">${{kyotsu:"共テ",handai:"阪大 威力↑",kyodai:"京大 威力↑↑"}[G.q.lv]}</small>${h(G.q.jp)}`;
  const st=G.r.mode==="boss"?bossAt(G.r.g,G.r.ps.length,G.S).i:0,gim=st%5;
  $("pch").className="pch g"+(G.r.mode==="boss"?gim:0);
  $("pch").innerHTML=G.q.ch.map((w,i)=>{let s=w;if(gim===2||st>=5)s=[...w].map((c,j)=>j>0&&(j*7+w.length)%4===1?"●":c).join("");return`<button data-w="${i}" style="--i:${i}"><span>${s}</span></button>`}).join("")}
function push(){const m=G.me,now=Date.now();G.dirty=true;const go=()=>{G.sent=Date.now();G.dirty=false;G.wT=0;G.io.write({k:G.r.key,d:m.d,c:m.c,u:m.u,dg:m.dg,rs:m.rs,hx:m.hx,sh:m.sh,fx:m.fx})};if(G.wT)return;const w=900-(now-G.sent);if(w<=0)go();else G.wT=setTimeout(()=>{if(G)go()},w)}
function flush(){if(G&&G.wT){clearTimeout(G.wT);G.wT=0;G.io.write({k:G.r.key,d:G.me.d,c:G.me.c,u:G.me.u,dg:G.me.dg,rs:G.me.rs,hx:G.me.hx,sh:G.me.sh,fx:G.me.fx})}}
const t=()=>(G.io.now()-G.r.at)/1000-LEAD;
const frozen=()=>{if(G.r.mode==="tug")return G.ice>Date.now()?{left:(G.ice-Date.now())/1000}:null;return attacks(G.r.g,G.r.ps,G.S,t()).find(a=>a.z&&a.u===G.io.me)||null};
function pop(txt,cls="",x=50,y=45){const e=document.createElement("b");e.className="pop "+cls;e.textContent=txt;e.style.left=x+"%";e.style.top=y+"%";$("pfx").appendChild(e);setTimeout(()=>e.remove(),1000)}
const shake=id=>{const e=$(id);e.classList.remove("hit");void e.offsetWidth;e.classList.add("hit")};
function answer(i){
  if(!G||G.ended)return;const n=t();if(n<0||G.lock>Date.now()||frozen())return;const r=G.r,m=G.me,b=$("pch").querySelector(`[data-w="${i}"]`),boss=r.mode==="boss";if(!b)return;
  if(over(r,G.S,n))return;
  if(G.q.ch[i]!==G.q.w){G.sk=0;G.lock=Date.now()+1100;G.res=-1;b.classList.add("ng");[...$("pch").children].forEach(x=>{if(G.q.ch[+x.dataset.w]===G.q.w){x.classList.add("ok");x.firstChild.textContent=G.q.w}});se("ng");setTimeout(()=>{if(G&&!G.ended)next()},1050);acts();return}
  G.sk++;m.c++;se("ok");const p=PW[G.q.lv];
  if(boss){
    const a=attacks(r.g,r.ps,G.S,n),hot=a.find(x=>x.w&&x.u===G.io.me);
    if(G.res>=0&&a.some(x=>x.z&&x.k===G.res)){m.rs=[...m.rs,G.res].slice(-40);G.res=-1;pop("救出！","good");se("item")}
    else{const d=10+p*4+Math.min(G.sk,5)*2;m.d+=d;pop("-"+d,G.sk>=5?"crit":"",35+Math.random()*30,30+Math.random()*25)}
    if(hot){m.dg=[...m.dg,hot.k].slice(-40);pop("回避！","good",50,70)}
  }else{
    const d=(4+p+Math.min(G.sk,3))*(n>=TUG-15?2:1);m.d+=d;pop("+"+d,G.sk>=3?"crit":"",team(r.ps,G.io.me)?72:28,60);
    if(G.sk%3===0&&!G.item){const s=ropeAt(r.g,r.ps,G.S,n)*(team(r.ps,G.io.me)?-1:1),w=s<-25?["ice","ice","ink","mix"]:s>25?["sh","mix","ink"]:["ink","mix","ice","sh"];G.item=w[Math.random()*w.length|0];se("item")}
  }
  push();next();acts();frame();
}
function use(){if(!G||!G.item||G.ended||t()<0||frozen())return;const k=G.item,n=t();G.item=null;G.me.fx={i:(G.me.fx?G.me.fx.i:0)+1,k,t:Math.round(n*100)/100};if(k==="sh")G.me.sh=n;else G.me.hx=[...G.me.hx,Math.round(n*100)/100].slice(-30);pop(NAME[k]+"！","good");se("item");push();acts()}
function special(){if(!G||G.ended||t()<0||frozen())return;const b=bossAt(G.r.g,G.r.ps.length,G.S);if(G.me.u>=b.sp)return;G.me.u++;G.me.d+=45;pop("必殺 -45","crit",50,30);se("sp");push();acts();frame()}
let aKey="";
function acts(){
  if(!G)return;const r=G.r;let s="";
  if(r.mode==="boss"){const b=bossAt(r.g,r.ps.length,G.S);attacks(r.g,r.ps,G.S,t()).filter(a=>a.z&&a.u!==G.io.me).sort((a,b)=>(b.k===G.res)-(a.k===G.res)||a.k-b.k).slice(0,1).forEach(a=>s+=`<button class="help${G.res===a.k?" on":""}" data-p="help" data-k="${a.k}">${ART.ic.ice}${G.res===a.k?"正解で救出！":h(NET.nm(r,a.u))+"を助ける"}</button>`);if(G.me.u<b.sp)s+=`<button class="spb" data-p="sp">必殺技！</button>`}
  else s=G.item?`<button class="spb" data-p="use">${ART.ic[G.item]}${NAME[G.item]}を使う<small>${DESC[G.item]}</small></button>`:`<p class="sk">あと${3-G.sk%3}問連続正解でアイテム</p>`;
  const k=s;if(k!==aKey||!$("pact").innerHTML){aKey=k;$("pact").innerHTML=s}
}
/* 相手の妨害を受ける */
function suffer(k,at,from){const n=t();if(n-at>5)return;const ps=G.r.ps,mine=seats(ps).filter(u=>team(ps,u)===team(ps,G.io.me));if(mine.some(u=>G.S[u]&&at>=G.S[u].sh&&at<G.S[u].sh+6)){pop("盾で防いだ！","good");return}
  pop(`${from}の${NAME[k]}！`,"bad",50,70);if(k==="ink"){G.ink=Date.now()+4000;se("hit")}if(k==="mix"){G.mix=Date.now()+4000;se("hit")}if(k==="ice"){G.ice=Date.now()+3000;se("ice")}}
function state(u,s){
  if(!G||u===G.io.me||!s||s.k!==G.r.key)return;const o=G.S[u],c=clean(s);G.S[u]=c;
  if(G.r.mode==="tug"&&c.fx&&(!o.fx||c.fx.i!==o.fx.i)&&team(G.r.ps,u)!==team(G.r.ps,G.io.me)&&c.fx.k!=="sh")suffer(c.fx.k,c.fx.t,NET.nm(G.r,u));
  if(G.r.mode==="boss"&&c.d>o.d)pop("-"+(c.d-o.d),"mate",20+Math.random()*60,25+Math.random()*30);
  frame();
}
/* 前の続き（ページを読み込み直したとき） */
function restore(s){if(G&&s&&s.k===G.r.key&&G.me.c===0){Object.assign(G.me,clean(s));frame()}}
function set(r){if(G)G.r={...r,key:G.r.key}}
function frame(){
  if(!G)return;const r=G.r,n=t(),ps=r.ps,io=G.io,wait=n<0;let left;
  if(r.mode==="boss"){
    const b=bossAt(r.g,ps.length,G.S),a=attacks(r.g,ps,G.S,n),L=G.last;left=b.limit-n;
    if(L.i!==b.i){const z=ART.boss(b.i);$("bname").textContent=`${b.i+1}体目　${z.name}`;$("bsv").innerHTML=z.svg;$("arena").style.setProperty("--bc",z.color);if(L.i!==undefined){pop("撃破！ +18秒","down",50,30);se("down");$("bsv").classList.remove("in");void $("bsv").offsetWidth;if(G.q&&!G.lock)next()}$("bsv").classList.add("in")}
    else if(L.tot!==undefined&&b.tot>L.tot)shake("bsv");
    if(L.all!==undefined&&b.all>L.all){pop("全員必殺！！","down",50,50);se("sp")}
    const mine=a.filter(x=>x.u===io.me).map(x=>x.k+(x.w?"w":"z")).join();if(mine!==L.mine&&mine)se(mine.endsWith("w")?"warn":"ice");
    $("bhp").style.width=b.hp/b.max*100+"%";$("bhpt").textContent=b.hp+" / "+b.max;$("spg").style.width=(G.me.u<b.sp?100:b.gauge*100)+"%";
    G.last={i:b.i,tot:b.tot,all:b.all,mine};
    $("arena").classList.toggle("aim",a.some(x=>x.w));
    tags(ps,u=>{const x=a.find(y=>y.u===u);return[(r.g.gone||[]).includes(u)?"退出":x?(x.w?`狙われ中 ${Math.ceil(x.left)}`:`凍結 ${Math.ceil(x.left)}`):G.S[u].d+"",x?(x.w?"aimed":"iced"):""]},(u,i)=>C[i%4]);
  }else{
    left=TUG-n;const p=wait?0:ropeAt(r.g,ps,G.S,n);$("rope").style.setProperty("--x",-p/LIM*38+"%");$("arena").classList.toggle("rush",left<=15&&left>0);
    if(left<=15&&!G.rush&&!wait){G.rush=1;pop("ラスト15秒 綱の動き2倍！","down",50,20);se("warn")}
    if(!G.pulls){G.pulls=1;const f=c=>`<svg viewBox="0 0 60 70"><circle cx="30" cy="17" r="13" fill="${c}" stroke="#0a1228" stroke-width="5"/><path d="M16 64l8-32h14l10 30M24 38L6 34M36 38L6 40" stroke="#0a1228" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M16 64l8-32h14l10 30M24 38L6 34M36 38L6 40" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;$("rope").insertAdjacentHTML("beforeend",`<span class="pl a">${f("#ff6a4d")}${f("#ff6a4d")}</span><span class="pl b">${f("#3d8bff")}${f("#3d8bff")}</span>`)}
    const me=team(ps,io.me),sd=p*(me?-1:1);$("pulls").textContent=wait?`あなたは${me?"青":"赤"}組です`:Math.abs(p)<6?"互角！":sd>0?`${Math.abs(Math.round(p))} リード中！`:`${Math.abs(Math.round(p))} 負けています。巻き返そう！`;
    seats(ps).forEach((u,i)=>{if(!u.startsWith("bot")||i%2===me)return;bots(r.g,i).forEach(e=>{if(e.fx&&e.t<=n&&e.t>G.botSeen&&!G.ended)suffer(e.fx,e.t,"AI")})});G.botSeen=Math.max(G.botSeen,n);
    tags(seats(ps),(u,i)=>[(r.g.gone||[]).includes(u)?"退出":u.startsWith("bot")?"":G.S[u].d+"",""],(u,i)=>i%2?"#3d8bff":"#ff6a4d");
  }
  $("pt").textContent=wait?`開始まで ${Math.ceil(-n)}`:`のこり ${Math.max(0,Math.ceil(left))}秒`;$("pt").classList.toggle("hot",left<=10&&!wait);
  const z=frozen(),o=$("pov"),D=Date.now();o.hidden=!(wait||z||G.ended);if(!o.hidden)o.innerHTML=G.ended?"<b>そこまで！</b>":wait?`<b>${Math.ceil(-n)}</b>`:`${ART.ic.ice}<b>凍っている！</b>${r.mode==="boss"&&ps.length>1?"<span>仲間の助けを待とう</span>":""}`;
  $("pch").classList.toggle("ink",G.ink>D);if(G.mix>D){const k=Math.floor((G.mix-D)/650);if(k!==G.mk){G.mk=k;const e=$("pch");e.appendChild(e.children[Math.random()*3|0])}}
  if(G.lock&&G.lock<D)G.lock=0;acts();
  const fin=!wait&&over(r,G.S,n);if(fin&&!G.ended){G.ended=true;flush();se("down")}else if(!fin)G.ended=false;
  if(G.ended)io.finish();
}
let tKey="";
function tags(l,f,col){const s=l.map((u,i)=>{const[x,c]=f(u,i);return`<div class="ntag ${c}" style="background:${col(u,i)}"><span>${u===G.io.me?"▶ ":""}${u.startsWith("bot")?"AI":h(NET.nm(G.r,u))}</span><b>${h(x)}</b></div>`}).join("");if(s!==tKey||!$("ptags").innerHTML){tKey=s;$("ptags").innerHTML=s}}
function click(b){const d=b.dataset;if(d.w!==undefined){answer(+d.w);return true}
  if(d.p==="sp")special();else if(d.p==="use")use();else if(d.p==="help"){G.res=G.res===+d.k?-1:+d.k;acts()}else if(d.p==="mute"){mute=!mute;sv("ep-mute",mute);b.textContent=mute?"♪ 切":"♪ 入"}else return false;return true}
function close(){if(G){clearTimeout(G.wT);G=null}aKey=tKey=""}
return{is,start,result,over,clean,zero,open,close,state,restore,set,frame,click,flush,answer,use,special,LEAD,bossAt,ropeAt,attacks,near,quiz,get G(){return G}};
})();
