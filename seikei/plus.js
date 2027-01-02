/* ---------- 推定点：アプリの進み具合と過去問の採点から、いま受けたら何点かを見積もる ---------- */
/* 1問ごとの「本番で同じ知識が出たら答えられる見込み」。連続正解の数で上がり、復習の時期を大きく過ぎると少し下がる */
const LV=[.4,.72,.88,.92,.95,.97];
const mastery=q=>{const r=st.q[q.id];if(!r)return null;const n=Math.min(r[0],5);return LV[n]-(r[0]&&mins()-r[2]>GAP[n]*3600?.06:0)};
/* 過去問の失点が、どれだけ取り返せているか（0〜1）。関係する問題を2回連続で正解していくと上がり、解き直して正解すると1 */
const recov=x=>x.c?1:x.qs.length?.9*x.qs.reduce((a,q)=>a+Math.min(2,rec(q)[0]),0)/(2*x.qs.length):0;
const exNow=()=>{const o={};PAST.forEach(e=>{if((st.pd[e.id]||[0])[0]){const r=pScore(e);o[e.id]={e,raw:r,now:r}}});pAll().forEach(x=>{const y=o[x.k.split('|')[0]];if(y&&!x.own)y.now+=x.pt*recov(x)});return o};
const r1=x=>(Math.round(x*10)/10).toFixed(1),r0=x=>{const v=Math.round(x*10)/10;return v%1?v.toFixed(1):String(v)};
/* 出やすさ：新課程の5回分の配点に、2027年の予想問題を2倍の重みで足したもの */
const UW=()=>{if(UW.v)return UW.v;const w={};PAST.forEach(e=>{const k=e.g==='y'?2:e.g==='k'?1:0;if(k)e.q.forEach(q=>{const u=q[5].split(' ');u.forEach((x,i)=>w[x]=(w[x]||0)+k*q[4]*(u.length===1?1:i?.35/(u.length-1):.65))})});U.forEach(u=>w[u.id]=Math.max(w[u.id]||0,2));const t=Object.values(w).reduce((a,b)=>a+b,0);for(const k in w)w[k]/=t;return UW.v=w};
/* 共テ形式の問題が、どの単元に入るか */
let OUc;const ou=id=>{if(!OUc){OUc={};OLDS.forEach(S=>{const m=(window.OMAP||{})[S.id];if(m){const k=m.split(' ')[0];(OUc[k]=OUc[k]||[]).push(...S.items)}})}return OUc[id]||[]};
function est(){const w=UW(),ex=Object.values(exNow());
 /* 土台：全国平均（約63点）から始め、採点した過去問や模試の点が増えるほど、自分の点に近づく */
 let bs=63,bw=1;ex.forEach(x=>{const k=x.e.g==='k'?1:x.e.g==='y'?0:.5;bs+=x.raw*k;bw+=k});let ran=0;st.ct.forEach(c=>{const k=c.f==='予想'||c.f==='模試'?1:.15;if(ran<4){bs+=c.s/c.n*100*k;bw+=k;ran+=k}});const base=bs/bw/100;
 const pu={};PAST.forEach(e=>{const sc=(st.pd[e.id]||[0])[0];e.q.forEach(q=>{const v=st.px[pk(e,q)];if(!sc&&!(v&&v[0]))return;const u=q[5].split(' ')[0],a=pu[u]=pu[u]||[0,0],x=v&&v[0];const p=x?.3+.6*recov({c:v[3],qs:pQs(q,pk(e,q))}):.86,k=sc?1:.5;a[0]+=p*k;a[1]+=k})});
 let tot=0,seen=0,all=0;const us=U.map(u=>{const pa=pu[u.id]||[0,0],pr=(base*4+pa[0])/(4+pa[1]);let m=0,s=0,n=0;[...u.items.map(q=>[q,3]),...ou(u.id).map(q=>[q,3]),...u.words.map(q=>[q,1])].forEach(([q,k])=>{n+=k;all++;const x=mastery(q);if(x!==null){m+=x*k;s+=k;seen++}});const cov=n?s/n:0,p=pr+(s?m/s-pr:0)*Math.pow(cov,.7);tot+=w[u.id]*p;return{u,p,w:w[u.id],up:Math.max(0,w[u.id]*(.93-p)*100),cov}});
 const t=Math.min(98,tot*100),q=tot,sd=Math.sqrt(32*q*(1-q))*3.15,few=seen<150&&!ex.length;return{t,us,sd:Math.round(sd+(few?4:seen<500?2:0)),seen,few,ex,base:base*100}}
/* 1日1つ、その日の最後の値を残す */
function estLog(e){const k=today(),v=Math.round(e.t*10),o=st.es[k];if(!e.seen&&!e.ex.length)return;if(!o||o[0]!==v){st.es[k]=[v,mins()];const a=Object.keys(st.es).sort((x,y)=>st.es[x][1]-st.es[y][1]);if(a.length>60)delete st.es[a[0]];save()}}
const estHist=()=>Object.entries(st.es).sort((a,b)=>a[1][1]-b[1][1]).map(([d,v])=>[d,v[0]/10]);
const estDiff=t=>{const h=estHist().filter(x=>x[0]!==today());return h.length?t-h[h.length-1][1]:null};
function estCard(){const e=est();estLog(e);const d=estDiff(e.t),b=btn('estc',null,scorePage);b.innerHTML=`<span class="el"><small>いま受けたら（推定点）</small><b>${r1(e.t)}<i>点</i></b></span><span class="er"><i style="width:${e.t}%"></i></span><span class="es">${e.few?'まだ記録が少ないので、おおよその目安':`本番では ±${e.sd}点ほど動く`}${d!==null&&Math.abs(d)>=.05?`　前の日から ${d>0?'+':'−'}${r1(Math.abs(d))}点`:''}</span>`;return b}
function estLine(){const h=estHist().slice(-14);if(h.length<2)return el('div','sub','明日から、推定点の動きがグラフになります。');const v=h.map(x=>x[1]),lo=Math.floor(Math.min(...v)-2),hi=Math.ceil(Math.max(...v)+2),X=i=>18+i*(304/(h.length-1)),Y=y=>96-(y-lo)/(hi-lo)*72,d=el('div','fig');
 d.innerHTML=`<svg viewBox="0 0 340 124" role="img" aria-label="推定点の動き"><path d="M18 96H322" stroke="var(--line)"/><path d="${h.map((x,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(x[1]).toFixed(1)).join('')}" fill="none" stroke="var(--acc)" stroke-width="2.5" stroke-linejoin="round"/>${h.map((x,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(x[1]).toFixed(1)}" r="${i===h.length-1?5:3}" fill="var(--acc)"/>`).join('')}<text x="${X(0)}" y="116" font-size="11" fill="currentColor">${h[0][0].slice(5).replace('-','/')}</text><text x="322" y="116" font-size="11" text-anchor="end" fill="currentColor">${h[h.length-1][0].slice(5).replace('-','/')}</text><text x="322" y="${(Y(v[v.length-1])-11).toFixed(1)}" font-size="13" font-weight="700" text-anchor="end" fill="currentColor">${r1(v[v.length-1])}点</text></svg>`;return d}
/* 採点したときの点（濃い）と、取り返した分（金） */
function exBar(x){const d=el('div','exb');d.innerHTML=`<i style="width:${x.raw}%"></i><u style="width:${Math.max(0,x.now-x.raw)}%"></u>`;return d}
function exRow(x){const b=btn('stage',null,()=>x.e.g==='y'?yosoPage(yof(x.e.id)):examPage(x.e)),t=el('span','exr');t.append(el('span',null,x.e.name),el('b',null,r0(x.now)+'点'));b.append(t,exBar(x),el('div','sub',x.now-x.raw>.04?`採点したとき ${x.raw}点　取り返した分 +${r0(x.now-x.raw)}点`:x.raw===100?'満点':`採点したとき ${x.raw}点　間違いに関係する問題を解くと上がる`));return b}
function scorePage(){screen='score';theme('');const e=est();estLog(e);const x=[back('ホームへ',home),el('h1',null,'推定点'),estCard()],w=el('div');x[2].onclick=null;x[2].disabled=true;
 x.push(el('div','lab','点の動き'),estLine());
 x.push(el('div','lab','次に解くと伸びる単元'),el('div','sub','出やすさと、いまの仕上がりから計算。数字は、その単元を仕上げたときに増える見込みの点。'));
 e.us.slice().sort((a,b)=>b.up-a.up).slice(0,5).forEach(v=>{const c=el('div','word unit'),h=el('div','uh'),t=el('div');t.append(el('b','un',v.u.name),el('div','sub',`いまの仕上がり ${Math.round(v.p*100)}%　問題 ${v.u.items.filter(done).length}/${v.u.items.length}`));h.append(t,el('b','gain','+'+r1(v.up)+'点'));h.style.gridTemplateColumns='1fr auto';const p=el('div','pair');p.append(btn('main','問題を解く',()=>play(order(v.u.items).slice(0,20),v.u.name)),btn('plain','解説',()=>unitPage(v.u)));c.append(h,p);w.append(c)});x.push(w);
 x.push(el('div','lab','分野ごとの見込み'));FIELDS.forEach(f=>{const l=e.us.filter(v=>v.u.f===f),a=l.reduce((s,v)=>s+v.w*v.p*100,0),n=l.reduce((s,v)=>s+v.w*100,0);const r=el('div','sub',`${f}　${r1(a)}／${r1(n)}点`),b=okBar(a/n);b.firstChild.style.background=FCOL[f];x.push(r,b)});
 x.push(el('div','lab','過去問ごとの推定点'));if(e.ex.length)e.ex.forEach(y=>x.push(exRow(y)));else x.push(el('div','sub','過去問を解いて採点を登録すると、間違いを潰すたびに点が上がっていきます。'));x.push(btn('plain','過去問を採点する',pastPage));
 const t=el('details'),s=el('summary');s.append(el('span',null,'どうやって計算しているか'));t.append(s,el('div','sub','①単元ごとに「本番で答えられる見込み」を出す。まだ解いていない所は、全国平均の約63点と、自分の過去問・模試の点から見積もる。解いた所は、1回正解で約7割、2回連続で約9割、間違えたままだと約4割とみる。長く復習していない問題は少し下がる。'),el('div','sub','②それを、新課程の過去問5回分と2027年の予想で多く出ている単元ほど重くして、足し合わせる。'),el('div','sub','③過去問は、間違えた設問に関係する問題を2回連続で正解するごとに、その設問の配点が戻る（全部で9割まで）。その設問を解き直して「正解した」を押すと、全部戻る。'),el('div','sub','あくまで目安で、本番の点を約束するものではない。1問3〜4点なので、同じ実力でも点は動く。過去問と予想問題の採点を登録するほど、正確になる。'));x.push(t);show(...x,syncLine())}
/* 演習の答え合わせで、どの点が上がったかを見せる */
const snap=()=>({t:est().t,x:exNow()});
function gainBox(a){const b=snap(),l=[],d=b.t-a.t;for(const k in b.x){const p=a.x[k],n=b.x[k];if(p&&n.now-p.now>.04)l.push([n.now-p.now,`${n.e.name.replace(/^公共政経 |^政経 |^現社 /,'').replace(/(\d+)年 /,'$1年')} ${r0(p.now)}→${r0(n.now)}点`])}if(!l.length&&d<.05)return null;l.sort((x,y)=>y[0]-x[0]);const e=el('div','gbox');if(d>=.05)e.append(el('div',null,`推定点 ${r1(a.t)} → ${r1(b.t)}点`));l.slice(0,3).forEach(x=>e.append(el('div',null,x[1])));return e}

/* ---------- 2027年 予想問題：1つの冊子として解く。途中の答えと時間は、閉じても残る ---------- */
/* st.yo.y27=[答え, 使った秒, 更新(分), 1なら採点済み, 点]　連動型の答えは [1つ目,2つ目] */
/* 第1回と第2回。YO が、いま開いている回 */
const YOS=[window.YOSO,window.YOSO2];let YO=YOS[0];const yof=id=>YOS.find(y=>y.id===id);
const yst=()=>st.yo[YO.id]||[[],0,0,0,0],NUM='①②③④⑤⑥⑦⑧⑨';
const yok=(q,a)=>q.L?!!a&&a[0]!=null&&a[1]!=null&&q.L[2][a[0]]===a[1]:a===q.a;
const yans=q=>q.L?Object.entries(q.L[2]).map(([a,b])=>`(1)${NUM[a]}なら(2)${NUM[b]}`).join('、'):NUM[q.a];
const yset=(f)=>{const v=yst().slice();v[0]=v[0].slice();f(v);v[2]=mins();st.yo[YO.id]=v;save()};
const yrows=()=>PAST.find(e=>e.id===YO.id);
function yres(r){const d=el('div');r.forEach(x=>{if(x[0]==='表'){const w=el('div','tblw ytb'),t=el('table'),c=el('div','ycap',x[1]);x[2].forEach((l,i)=>{const tr=el('tr');l.forEach((z,j)=>{const h=el(i&&j?'td':'th',null,z);if(i&&j&&/^[−\d.,％]+$/.test(z))h.className='nr';tr.append(h)});t.append(tr)});w.append(t);d.append(c,w)}
  else if(x[0]==='会話'){const c=el('div','ytalk');x[2].forEach(([a,b])=>{const p=el('p');p.append(el('b',null,a),el('span',null,b));c.append(p)});d.append(c)}
  else if(x[0]==='図'){const c=el('div','fig');c.innerHTML=x[2]||'<svg viewBox="0 0 320 236" role="img" aria-label="労働市場の図。右下がりの線が需要、右上がりの線が供給。時給1,000円、10万人で交わる。時給1,200円では需要が8万人、供給が12万人"><g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M58 16V196H304"/><path d="M74 36L286 178" stroke-width="2.6"/><path d="M74 178L286 36" stroke-width="2.6"/><g stroke-dasharray="4 4" opacity=".6"><path d="M58 107H180V196"/><path d="M58 73H230"/><path d="M129 73V196M231 73V196"/></g></g><g fill="currentColor" font-size="12"><text x="8" y="14">時給（円）</text><text x="50" y="111" text-anchor="end">1,000</text><text x="50" y="77" text-anchor="end">1,200</text><text x="129" y="212" text-anchor="middle">8</text><text x="180" y="212" text-anchor="middle">10</text><text x="231" y="212" text-anchor="middle">12</text><text x="304" y="230" text-anchor="end">働く人の数（万人）</text><text x="290" y="40">S</text><text x="290" y="182">D</text></g></svg>';d.append(c)}
  else{const c=el('div','ymemo');if(x[1])c.append(el('b',null,x[1]));c.append(el('div',null,x[2]));d.append(c)}});return d}
/* pick があれば解答用、なければ答え合わせ用 */
function yq(q,a,pick){const d=el('div');d.append(el('div','ystem',q.s),yres(q.r));const set=(l,g,cur,right)=>l.forEach((o,i)=>{const b=btn('opt yo'+(pick&&cur===i?' pick':'')+(!pick&&right===i?' ok':'')+(!pick&&cur===i&&right!==i&&right!=null?' ng':'')+(!pick&&cur===i&&right==null?' pick':''),null,()=>pick&&pick(g,i));b.disabled=!pick;b.append(el('i',null,NUM[i]),el('span',null,o));b.setAttribute('aria-pressed',cur===i);d.append(b)});
 if(q.L){const c=a||[null,null];d.append(el('div','ycap','(1) 立場・案を選ぶ'));set(q.L[0],0,c[0],null);d.append(el('div','ycap','(2) それを支えるもの'));set(q.L[1],1,c[1],pick?null:q.L[2][c[0]==null?0:c[0]])}else set(q.o,0,a,q.a);return d}
function yosoPage(y){if(y&&y.q)YO=y;screen='yoso';theme('');const v=yst(),n=v[0].filter(x=>x!=null).length,x=[back('ホームへ',home),el('h1',null,YO.title),el('div','card','公共，政治・経済　32問・60分・100点')];
 if(v[3]){const o=exNow()[YO.id];x.push(o?exRow(o):el('div','fb',`前回 ${v[4]}点`),btn('main','答え合わせと解説を見る',yosoResult))}
 else if(n)x.push(btn('main',`続きから（${n}／32問・残り${Math.max(0,60-Math.floor(v[1]/60))}分）`,yosoRun));
 if(!v[3]&&!n)x.push(btn('main','本番形式で始める',yosoRun));
 else{let arm=0;const b=btn('plain','最初から解き直す',()=>{if(!arm){arm=1;b.textContent='もう一度押すと、答えを消して始めます';return}yset(z=>{z[0]=[];z[1]=0;z[3]=0});yosoRun()});x.push(b)}
 x.push(el('div','lab','本番に合わせたところ'));const t=el('table');[['第1・2問','公共','8問・25点'],['第3〜6問','政治・経済','24問・75点'],['連動型','どちらの立場を選んでもよい問題','2題'],['資料','表・会話・メモ・図を読む','ほぼ全問']].forEach(l=>{const r=el('tr');l.forEach((z,i)=>r.append(el(i?'td':'th',null,z)));t.append(r)});const w=el('div','tblw');w.append(t);x.push(w,
 el('div','lab','今年の予想の立て方'),el('div','fb',YO.how||'新課程の2025・2026年の形を土台にし、2026年の本試で出なかった分野（金融政策・労働・選挙・裁判・為替・契約）を多めにした。時事は、金利の上昇、物価と賃金、育成就労、核軍縮など。'),el('div','sub','文章・表・選択肢は、すべてこのアプリで作ったもので、数値は架空。予想なので、同じ内容が本番に出るとは限らない。間違えた設問は「過去の試験で失点した論点」に入り、関係する問題を解くと、この回の点も上がっていく。'));
 const ot=YOS.find(y=>y!==YO),ov=st.yo[ot.id];x.push(btn('plain',ot.title+(ov&&ov[3]?`（${ov[4]}点）`:'')+'へ',()=>yosoPage(ot)));
 show(...x,syncLine())}
function yosoRun(){const Q=YO.q,LIM=3600;const me=YO;let v=yst(),i=Math.max(0,Q.findIndex((q,k)=>v[0][k]==null)),sec=v[1],end=false;screen='yosor';theme('');
 const hold=()=>yset(z=>{z[1]=sec}),fmt=()=>{const r=Math.max(0,LIM-sec);return `残り ${Math.floor(r/60)}:${String(r%60).padStart(2,'0')}`};
 const tk=setInterval(()=>{if(end||YO!==me||screen!=='yosor'){clearInterval(tk);if(!end&&YO===me&&sec>yst()[1])hold();return}if(document.hidden)return;sec++;const m=document.getElementById('yt');if(m)m.textContent=fmt();if(sec%20===0)hold();if(sec>=LIM)grade()},1000);
 const full=(q,a)=>q.L?!!a&&a[0]!=null&&a[1]!=null:a!=null;
 const draw=top=>{const q=Q[i],A=yst()[0],t=el('div','top'),m=el('span','sub',fmt());m.id='yt';t.append(btn('','中断',()=>{end=true;clearInterval(tk);hold();yosoPage()}),m,el('span','sub',`${i+1}/32`));
  const first=!i||Q[i-1].d!==q.d,l=el('details','ylead'),s=el('summary');s.append(el('span',null,`第${q.d}問　${YO.lead[q.d][0]}`),el('span','sub',`${q.n}・${q.p}点`));l.open=first;l.append(s,el('div','sub',YO.lead[q.d][1]));
  const n=el('div','nums');Q.forEach((z,k)=>{const b=btn((full(z,A[k])?'on':'')+(k===i?' cur':''),k+1,()=>{i=k;draw(1)});b.setAttribute('aria-label',`第${z.d}問 ${z.n}${full(z,A[k])?'（解答済み）':''}`);n.append(b)});
  const p=el('div','pair');p.append(btn('plain','← 前',()=>{if(i){i--;draw(1)}}),btn(i<31?'main':'plain','次 →',()=>{if(i<31){i++;draw(1)}}));p.style.alignItems='end';
  let g=0;const un=Q.filter((z,k)=>!full(z,A[k])).length,e=btn(un?'plain':'main','採点する',()=>{if(un&&!g){g=1;e.textContent=`まだ${un}問残っています。もう一度押すと採点`;return}grade()});
  const y=scrollY;show(t,l,yq(q,A[i],(g,k)=>{yset(z=>{z[1]=sec;if(q.L){const c=(z[0][i]||[null,null]).slice();c[g]=k;z[0][i]=c}else z[0][i]=k;for(let j=0;j<32;j++)if(z[0][j]===undefined)z[0][j]=null});draw()}),p,n,e);if(!top)scrollTo(0,y)};
 const grade=()=>{end=true;clearInterval(tk);const A=yst()[0],e=yrows();let s=0;Q.forEach((q,k)=>{const ok=yok(q,A[k]);if(ok)s+=q.p;if(e)st.px[pk(e,e.q[k])]=[ok?0:1,0,mins(),0,'']});st.pd[YO.id]=[1,mins()];st.ct=[{f:'予想',s,n:100,t:Date.now()},...st.ct].slice(0,40);yset(z=>{z[1]=sec;z[3]=1;z[4]=s});yosoResult()};
 draw(1)}
function yosoResult(){screen='yosox';theme('');const v=yst(),A=v[0],e=yrows(),o=exNow()[YO.id],x=[back('予想問題の表紙へ',yosoPage),el('h1',null,YO.title+'の結果'),el('div','card goal',`${v[4]}点／100点　（${Math.max(1,Math.round(v[1]/60))}分）`)];if(o&&o.now-o.raw>.04)x.push(exRow(o));
 for(let d=1;d<7;d++){const l=YO.q.map((q,k)=>[q,k]).filter(z=>z[0].d===d),n=l.reduce((a,z)=>a+z[0].p,0),s=l.reduce((a,[q,k])=>a+(yok(q,A[k])?q.p:0),0);x.push(el('div','sub',`第${d}問 ${YO.lead[d][0]}　${s}／${n}点`),okBar(s/n))}
 const lost=pAll().filter(z=>z.k.startsWith(YO.id+'|')&&!z.c),lq=uniq(lost.flatMap(z=>z.qs));if(lq.length)x.push(btn('main',`間違いに関係する問題を解く（${lq.length}問）`,()=>play(order(lq).slice(0,20),'予想問題の失点')));
 x.push(el('div','lab','全問の解説'));let g=0;YO.q.forEach((q,k)=>{if(q.d!==g){g=q.d;x.push(el('div','sub',`第${g}問　${YO.lead[g][0]}`))}const ok=yok(q,A[k]),t=el('details','yrow'+(ok?'':' miss')),s=el('summary');s.append(el('span',null,`${ok?'○':'×'} ${q.n}　${q.w.length>34?q.w.slice(0,34)+'…':q.w}`),el('span','sub',q.p+'点'));t.append(s);
  t.ontoggle=()=>{if(!t.open||t.dataset.on)return;t.dataset.on=1;t.append(yq(q,A[k]),el('div','fb'+(ok?'':' ng'),'正解 '+yans(q)+'　'+q.e),el('div','sub','必要な知識：'+q.w));const c=el('div','chips');q.u.split(' ').forEach(i=>{const u=U.find(z=>z.id===i);c.append(btn('chip','解説：'+u.name,()=>unitPage(u)))});t.append(c);if(e&&!ok)t.append(pRel(pQs(e.q[k],pk(e,e.q[k])),`予想問題 第${q.d}問 ${q.n}`))};x.push(t)});
 show(...x,btn('plain','ホームへ',home),syncLine())}

/* ---------- リンクで間違いをまとめて登録：#mark=冊子:解答番号,番号-原因 ---------- */
function markPage(){const m=location.hash.match(/^#mark=(\w+):([\d,-]+)$/),e=m&&PAST.find(z=>z.id===m[1]);if(!e||e.g==='y')return false;
 const l=m[2].split(',').map(t=>t.split('-')).map(([n,w])=>[e.q.find(q=>q[2].split(/[・〜]/)[0]===n),+w||0]).filter(z=>z[0]),lost=l.reduce((a,z)=>a+z[0][4],0),done=()=>history.replaceState(null,'',location.pathname+location.search);screen='mark';
 show(el('h1',null,'間違いをまとめて登録'),el('div','card',`${e.name}\n${100-lost}点（間違い${l.length}問）`),el('div','sub','間違えた設問：'+l.map(([q])=>`第${q[0]}問 ${q[1]}`).join('、')),btn('main','この内容で登録する',()=>{done();l.forEach(([q,w])=>pSet(pk(e,q),z=>{z[0]=1;if(w)z[1]=w;z[3]=0}));st.pd[e.id]=[1,mins()];save();examPage(e)}),btn('plain','登録しないでホームへ',()=>{done();home()}));return true}
