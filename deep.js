/* くわしい解説（大学範囲を含む根拠と図）
   使い方: DEEP.has(問題文) / DEEP.btn(問題文) でボタンHTML / DEEP.open(トピックID) */
(()=>{
const E0=[['Li',-3.04],['K',-2.93],['Ca',-2.87],['Na',-2.71],['Mg',-2.37],['Al',-1.66],['Zn',-0.76],['Fe',-0.44],['Ni',-0.26],['Sn',-0.14],['Pb',-0.13],['H₂',0],['Cu',0.34],['Hg',0.797],['Ag',0.799],['Pt',1.18],['Au',1.50]];
const css=`.dp{position:fixed;inset:0;z-index:99;background:#fffdf8;color:#2b1a22;overflow:auto;-webkit-overflow-scrolling:touch;font-size:16px;line-height:1.85}
.dp .dw{max-width:720px;margin:0 auto;padding:0 16px calc(40px + env(safe-area-inset-bottom,0px))}
.dp header{position:sticky;top:0;background:#7a1450;color:#fff;display:flex;gap:10px;align-items:center;padding:10px 14px;z-index:2}
.dp header button{background:none;border:1px solid #fff8;color:#fff;border-radius:10px;padding:6px 12px;font:inherit;font-size:15px}
.dp header b{font-size:17px;flex:1}
.dp h4{font-size:18px;margin:22px 0 6px;color:#7a1450;border-left:5px solid #7a1450;padding-left:8px}
.dp p{margin:6px 0}.dp .uni{background:#f3eefc;border-radius:12px;padding:10px 12px;margin:12px 0}
.dp .uni::before{content:"大学範囲";display:inline-block;font-size:12px;background:#5b3fa8;color:#fff;border-radius:6px;padding:1px 8px;margin-bottom:4px}
.dp .eqn{background:#fff;border:1px solid #e6d6dd;border-radius:10px;padding:8px 10px;margin:8px 0;overflow-x:auto;white-space:nowrap;font-family:inherit}
.dp .fig{background:#fff;border:1px solid #e6d6dd;border-radius:14px;padding:8px;margin:12px 0}
.dp .fig svg{width:100%;height:auto;display:block}
.dp .cap{font-size:13px;color:#7b6570;margin:4px 4px 0}
.dp .ctl{display:flex;gap:8px;flex-wrap:wrap;margin:8px 4px 2px}.dp .ctl button{border:1px solid #c9a9b8;background:#fff;border-radius:10px;padding:6px 12px;font:inherit;font-size:14px}
.dp .ctl button.on{background:#7a1450;color:#fff;border-color:#7a1450}
.dp input[type=range]{width:100%}
.dp .tl{display:grid;gap:8px;margin-top:14px}.dp .tl button{text-align:left;border:1px solid #e0c8d3;background:#fff;border-radius:12px;padding:12px;font:inherit}
.dp .tl small{display:block;color:#7b6570;font-size:13px}
.deepbtn{display:block;width:100%;margin-top:10px;border:2px solid #5b3fa8;background:#f3eefc;color:#3d2a78;border-radius:12px;padding:10px;font:inherit;font-weight:700}
@keyframes dpb{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-70px);opacity:0}}
@keyframes dpg{from{transform:scaleX(0)}to{transform:scaleX(1)}}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const sub=s=>s.replace(/([A-Za-z\)])(\d+)/g,'$1<sub>$2</sub>').replace(/\^(\d*[+\-−])/g,'<sup>$1</sup>');

/* 標準電極電位の棒グラフ。opt: {lines:[[値,ラベル,色]], hi:[元素], move:{元素:[新しい値,ラベル]}} */
function bars(opt={}){const W=360,row=19,top=26,H=top+E0.length*row+14,x0=150,sc=46;// 0V の位置と1Vあたりの幅
const X=v=>x0+v*sc*0.7;let g='';
g+=`<line x1="${X(0)}" y1="14" x2="${X(0)}" y2="${H-6}" stroke="#bbb"/>`;
[-3,-2,-1,0,1].forEach(v=>g+=`<text x="${X(v)}" y="12" font-size="10" text-anchor="middle" fill="#999">${v} V</text>`);
E0.forEach(([m,v],i)=>{const y=top+i*row,hi=!opt.hi||opt.hi.includes(m),c=v<0?'#c0392b':'#2e6fbf',a=X(Math.min(0,v)),w=Math.abs(X(v)-X(0));
g+=`<text x="4" y="${y+13}" font-size="13" fill="${hi?'#2b1a22':'#bbb'}" font-weight="700">${m}</text><text x="40" y="${y+13}" font-size="11" fill="#999">${v.toFixed(2)}</text>`;
g+=`<rect x="${a}" y="${y+3}" width="${Math.max(w,1.5)}" height="13" rx="3" fill="${c}" opacity="${hi?.85:.18}" style="transform-origin:${X(0)}px 0;animation:dpg .9s ${i*.04}s both"/>`;
if(opt.move&&opt.move[m]){const[nv,lab]=opt.move[m];g+=`<rect class="mv" data-a="${X(v)}" data-b="${X(nv)}" x="${X(v)-2}" y="${y+1}" width="4" height="17" fill="#5b3fa8"><animate attributeName="x" values="${X(v)-2};${X(nv)-2};${X(nv)-2};${X(v)-2}" keyTimes="0;.35;.85;1" dur="5s" repeatCount="indefinite"/></rect><text x="${Math.min(X(nv),X(v))-4}" y="${y+13}" font-size="10" text-anchor="end" fill="#5b3fa8">${lab}</text>`}});
(opt.lines||[]).forEach(([v,lab,c],k)=>{g+=`<line x1="${X(v)}" y1="20" x2="${X(v)}" y2="${H-4}" stroke="${c}" stroke-width="2" stroke-dasharray="5 3"/><text x="${X(v)+3}" y="${H-4-k*12}" font-size="10" fill="${c}">${lab}</text>`});
return `<svg viewBox="0 0 ${W} ${H}">${g}</svg>`}

/* 泡と被膜のアニメ（水・酸と金属） */
function pots(list){const W=360,H=170;let g='';list.forEach(([m,lab,rate,film,col],i)=>{const x=12+i*116,w=104;
g+=`<rect x="${x}" y="40" width="${w}" height="110" rx="10" fill="${col||'#dceefe'}" stroke="#8aa"/>`;
g+=`<rect x="${x+32}" y="96" width="40" height="44" rx="4" fill="#9aa3ad"/>`;
if(film)g+=`<rect x="${x+29}" y="93" width="46" height="50" rx="6" fill="none" stroke="#e0b030" stroke-width="4" stroke-dasharray="${film=='crack'?'6 5':'0'}"/>`;
for(let k=0;k<rate;k++){const bx=x+36+(k*13)%32,d=(1.6-rate*.1+(k%3)*.3).toFixed(2);g+=`<circle cx="${bx}" cy="94" r="${2+k%3}" fill="#fff" stroke="#6aa" style="animation:dpb ${d}s ${(k*.27).toFixed(2)}s infinite linear"/>`}
g+=`<text x="${x+w/2}" y="20" font-size="14" font-weight="700" text-anchor="middle">${m}</text><text x="${x+w/2}" y="35" font-size="11" text-anchor="middle" fill="#666">${lab}</text>`});
return `<svg viewBox="0 0 ${W} ${H}">${g}</svg>`}

/* 不動態・酸化被膜の断面アニメ */
function film(kind){const W=360,H=180;let g=`<rect x="0" y="120" width="${W}" height="60" fill="#9aa3ad"/><text x="10" y="170" font-size="13" fill="#fff">金属</text>`;
const dense=kind!='loose';
g+=`<rect x="0" y="108" width="${W}" height="12" fill="${dense?'#d9a93a':'#c7b49a'}"><animate attributeName="height" values="0;12;12" keyTimes="0;.3;1" dur="6s" repeatCount="indefinite"/><animate attributeName="y" values="120;108;108" keyTimes="0;.3;1" dur="6s" repeatCount="indefinite"/></rect>`;
if(!dense)for(let i=0;i<9;i++)g+=`<rect x="${20+i*38}" y="108" width="6" height="12" fill="#fff"/>`;
for(let i=0;i<10;i++){const x=18+i*34,d=(2+i%3*.4).toFixed(1);
g+=`<circle cx="${x}" cy="10" r="5" fill="${kind=='acid'?'#e74c3c':'#3498db'}"><animate attributeName="cy" values="10;${dense?100:126};10" dur="${d}s" begin="${(i*.3).toFixed(1)}s" repeatCount="indefinite"/></circle>`}
g+=`<text x="${W-8}" y="102" font-size="12" text-anchor="end" fill="#7a5a10">${dense?'すき間のない酸化被膜（数 nm）':'すき間だらけの酸化物'}</text>`;
g+=`<text x="8" y="24" font-size="12" fill="#555">${kind=='acid'?'● 濃硝酸の酸化剤':'● O₂'}　${dense?'被膜で跳ね返される':'すき間から内部へ進む'}</text>`;
return `<svg viewBox="0 0 ${W} ${H}">${g}</svg>`}

/* エリンガム図（温度スライダーつき） */
const ELL=[['Ag₂O','4Ag+O₂',-62,-.133,'#888'],['HgO','2Hg+O₂',-182,-.216,'#2e8b57'],['Cu₂O','4Cu+O₂',-337,-.15,'#b8651b'],['FeO','2Fe+O₂',-544,-.14,'#7f4f24'],['ZnO','2Zn+O₂',-700,-.2,'#4a6fa5'],['Al₂O₃','4/3Al+O₂',-1117,-.21,'#999'],['MgO','2Mg+O₂',-1203,-.216,'#6b3fa0']];
function ell(T){const W=360,H=250,l=40,r=350,t=12,b=218,Tm=2600,Gm=-1300,X=x=>l+(r-l)*x/Tm,Y=v=>t+(b-t)*(v/Gm);let g='';
[0,-400,-800,-1200].forEach(v=>g+=`<line x1="${l}" y1="${Y(v)}" x2="${r}" y2="${Y(v)}" stroke="#eee"/><text x="${l-4}" y="${Y(v)+4}" font-size="9" text-anchor="end" fill="#999">${v}</text>`);
[500,1000,1500,2000,2500].forEach(v=>g+=`<text x="${X(v)}" y="${b+12}" font-size="9" text-anchor="middle" fill="#999">${v}</text>`);
g+=`<text x="${r}" y="${b+24}" font-size="10" text-anchor="end" fill="#777">温度 T [K]</text><text x="4" y="10" font-size="10" fill="#777">ΔG° [kJ/mol O₂]</text>`;
const C=x=>-221-.179*x;g+=`<line x1="${X(0)}" y1="${Y(C(0))}" x2="${X(Tm)}" y2="${Y(Math.max(Gm,C(Tm)))}" stroke="#111" stroke-width="2.5"/><text x="${X(2350)}" y="${Y(C(2350))-6}" font-size="10" font-weight="700">2C+O₂→2CO</text>`;
let ok=[],heat=[];ELL.forEach(([n,,h,s,c])=>{const v=x=>h-s*x;// ΔG° = ΔH° − TΔS°（s は ΔS°）
const x2=Math.min(Tm,v(Tm)>0?h/s:Tm);g+=`<line x1="${X(0)}" y1="${Y(v(0))}" x2="${X(x2)}" y2="${Y(Math.min(0,v(x2)))}" stroke="${c}" stroke-width="2"/><text x="${X(Math.min(x2,2450))+2}" y="${Y(Math.min(0,v(Math.min(x2,2450))))+(n=='Ag₂O'?-3:12)}" font-size="10" fill="${c}" ${x2<2400?'':'text-anchor="end"'}>${n}</text>`;
if(v(T)>=0)heat.push(n);else if(C(T)<v(T))ok.push(n)});
g+=`<line x1="${X(T)}" y1="${t}" x2="${X(T)}" y2="${b}" stroke="#c0392b" stroke-width="1.5"/><line x1="${l}" y1="${Y(0)}" x2="${r}" y2="${Y(0)}" stroke="#bbb"/>`;
return [`<svg viewBox="0 0 ${W} ${H}">${g}</svg>`,heat,ok]}

/* 置換反応（イオンと金属の電子の受け渡し） */
function swap(a,b,ca){const W=360,H=170;let g=`<rect x="10" y="40" width="340" height="120" rx="12" fill="${ca}" opacity=".5"/><rect x="150" y="20" width="60" height="135" rx="6" fill="#9aa3ad"/><text x="180" y="15" font-size="13" text-anchor="middle" font-weight="700">${a} 板</text>`;
for(let i=0;i<5;i++){const y=50+i*22,d=(3+i*.4).toFixed(1);
g+=`<g><circle r="9" fill="#e67e22"><animate attributeName="cx" values="60;146;146" keyTimes="0;.5;1" dur="${d}s" repeatCount="indefinite"/><animate attributeName="cy" values="${y};${y};${y}" dur="${d}s" repeatCount="indefinite"/></circle><text font-size="8" fill="#fff" text-anchor="middle"><animate attributeName="x" values="60;146;146" keyTimes="0;.5;1" dur="${d}s" repeatCount="indefinite"/><animate attributeName="y" values="${y+3};${y+3};${y+3}" dur="${d}s" repeatCount="indefinite"/>${b}</text></g>`;
g+=`<circle r="8" fill="#9aa3ad" stroke="#555"><animate attributeName="cx" values="214;214;300" keyTimes="0;.5;1" dur="${d}s" repeatCount="indefinite"/><animate attributeName="cy" values="${y};${y};${y}" dur="${d}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;1;0" keyTimes="0;.49;.6;1" dur="${d}s" repeatCount="indefinite"/></circle>`}
g+=`<text x="30" y="58" font-size="11" fill="#7a3d00">${b}イオン →</text><text x="250" y="152" font-size="11" fill="#333">${a}イオンになって溶け出す →</text>`;
return `<svg viewBox="0 0 ${W} ${H}">${g}</svg>`}

const T={
order:{t:'イオン化列の順番はなぜこうなるのか',f:()=>bars({lines:[[0,'H⁺/H₂ = 0 V','#555']]}),cap:'標準電極電位 E°（25 ℃）。左に長い（負に大きい）ほど陽イオンになりやすい。',b:`
<p>イオン化傾向は「水溶液中で、金属の単体が電子を出して陽イオンになろうとする強さ」です。数値で表したものが<b>標準電極電位 E°</b>で、E° が負に大きい金属ほどイオン化傾向が大きくなります。高校の列は E° の小さい順に並べたものです。</p>
<h4>イオン化エネルギーの順とは違う</h4>
<p>気体の原子から電子を取るエネルギー（第一イオン化エネルギー）は Li 520、Na 496、K 419 kJ/mol で、K が一番取りやすいはずです。ところが列では Li が先頭です。理由は、水溶液中では「水和」まで含めて考えるからです。</p>
<div class="uni">金属 M(固) → M⁺(aq) は、次の3段階に分けて考えます（ボルン・ハーバーサイクル）。
<div class="eqn">M(固) →<small>昇華</small>→ M(気) →<small>イオン化</small>→ M⁺(気) + e⁻ →<small>水和</small>→ M⁺(aq)</div>
Li⁺ はとても小さいので、水分子が強く引きつけられて<b>水和エネルギーが非常に大きい</b>（Li⁺ 約 −520、Na⁺ 約 −410、K⁺ 約 −330 kJ/mol）。イオン化で損をした分を水和で取り返して余るので、Li が最もイオン化しやすくなります。
<br>E° はギブズエネルギーと <b>ΔG° = −nFE°</b> で結びつきます（F = 9.65×10⁴ C/mol）。E° が負なら、M → Mⁿ⁺ の向きが自発的に進みやすいという意味です。</div>
<h4>Hg と Ag</h4>
<p>Hg₂²⁺/Hg が +0.797 V、Ag⁺/Ag が +0.799 V でほぼ同じです。わずかに Hg のほうが小さいので Hg が先に来ます。</p>
<h4>覚え方</h4><p>リッチに（Li）貸そう（K）かな（Ca Na）、ま（Mg）あ（Al）あ（Zn）て（Fe）に（Ni）すん（Sn）な（Pb）、ひ（H₂）ど（Cu）す（Hg）ぎる（Ag）借（Pt）金（Au）。</p>`},
water:{t:'水と反応する金属の区切りはなぜここか',f:()=>pots([['Na','冷水',9,0],['Mg','熱水',5,'film','#fde3d6'],['Fe','高温の水蒸気',3,'film','#eee']])+bars({lines:[[-0.41,'中性の水 −0.41 V','#2980b9']],hi:['Li','K','Ca','Na','Mg','Al','Zn','Fe','Ni']}),cap:'上：泡（H₂）の出方のイメージ。黄色は表面の被膜。下：中性の水が H₂ に還元される電位は −0.41 V。',b:`
<p>金属が水と反応するとき、水の H が還元されて H₂ が出ます。</p>
<div class="eqn">2Na + 2H₂O → 2NaOH + H₂</div>
<h4>熱力学の目安：−0.41 V の線</h4>
<div class="uni">中性（pH 7）の水が還元される電位は、ネルンストの式から
<div class="eqn">E = 0 − 0.059 × pH ≒ −0.41 V</div>
E° がこれより負の金属なら、熱力学的には中性の水から H₂ を出せます。Ni（−0.26）より右は、この線より正なので<b>そもそも水と反応できません</b>。</div>
<h4>それなのに Mg・Al・Zn・Fe が冷水と反応しない理由</h4>
<p>熱力学的には反応できても、<b>表面に溶けにくい物質の膜ができる</b>と反応が止まります。</p>
<p>・<b>Mg</b>：Mg(OH)₂ が水にほとんど溶けず表面を覆う。熱水では溶解度と反応速度が上がり、膜が保てなくなって反応が続く。<br>
・<b>Al</b>：Al₂O₃ の緻密な被膜が常にある。高温の水蒸気でようやく反応する。<br>
・<b>Zn・Fe</b>：反応が遅いうえに、金属表面で H₂ が出にくい（水素過電圧が大きい）。高温の水蒸気では酸化物ができる。</p>
<div class="eqn">Mg + 2H₂O → Mg(OH)₂ + H₂（熱水）<br>2Al + 3H₂O → Al₂O₃ + 3H₂（高温の水蒸気）<br>3Fe + 4H₂O ⇄ Fe₃O₄ + 4H₂（高温の水蒸気）</div>
<p>高温では水酸化物が分解して酸化物になるので、水蒸気との反応の生成物は<b>酸化物</b>です。</p>
<div class="uni">過電圧：電極反応を実際に進めるには、熱力学の電位よりさらに余分な電圧（活性化エネルギーに当たる）が必要です。H₂ の発生は Pt 上では起こりやすく、Zn・Pb・Hg 上では起こりにくいことが知られています。</div>`},
acid:{t:'希酸で H₂ が出る金属が Pb までなのはなぜか',f:()=>bars({lines:[[0,'H⁺ → H₂（0 V）','#c0392b']],hi:['Zn','Fe','Ni','Sn','Pb','H₂','Cu','Hg','Ag']}),cap:'0 V より左の金属は H⁺ に電子を渡せる。右の金属は渡せない。',b:`
<p>希塩酸・希硫酸の中で酸化剤として働くのは <b>H⁺ だけ</b>です。H⁺ が H₂ になる反応の電位は 0 V（標準水素電極の定義）。</p>
<div class="eqn">2H⁺ + 2e⁻ → H₂　E° = 0 V</div>
<p>E° が 0 V より負の金属（Pb まで）は、H⁺ に電子を渡して溶け、H₂ を出します。Cu から右は E° が正なので、H⁺ を還元できず溶けません。</p>
<div class="eqn">Zn + 2HCl → ZnCl₂ + H₂<br>Fe + H₂SO₄ → FeSO₄ + H₂（Fe²⁺ になる）</div>
<h4>Pb が実際にはほとんど溶けない理由</h4>
<p>Pb は希塩酸と PbCl₂、希硫酸と PbSO₄ をつくります。どちらも水に溶けにくく、<b>表面を覆って反応が止まります</b>。</p>
<div class="uni">さらに Pb は水素過電圧が非常に大きい金属です。E° が −0.13 V とわずかに負なだけなので、過電圧のぶんで反応の勢いが打ち消されます。鉛蓄電池の電極が硫酸中で使えるのもこのためです。</div>
<p>Pb は熱い濃塩酸では [PbCl₄]²⁻ という錯イオンになって溶け、硝酸には Pb(NO₃)₂ が水によく溶けるので溶けます。</p>`},
oxacid:{t:'Cu・Hg・Ag が酸化力のある酸にだけ溶けるのはなぜか',f:()=>bars({lines:[[0.96,'NO₃⁻ → NO（+0.96 V）','#8e44ad'],[0,'H⁺ → H₂','#c0392b']],hi:['H₂','Cu','Hg','Ag','Pt','Au']}),cap:'硝酸イオンは H⁺ よりずっと強い酸化剤。+0.96 V より左の金属まで溶かせる。',b:`
<p>硝酸や熱濃硫酸では、H⁺ ではなく<b>硝酸イオン・硫酸</b>が酸化剤として働きます。こちらの電位は H⁺ よりはるかに大きいので、E° が正の Cu・Hg・Ag も酸化できます。</p>
<div class="eqn">NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O　E° = +0.96 V（希硝酸）<br>NO₃⁻ + 2H⁺ + e⁻ → NO₂ + H₂O　E° = +0.80 V（濃硝酸）<br>SO₄²⁻ + 4H⁺ + 2e⁻ → SO₂ + 2H₂O（熱濃硫酸）</div>
<div class="eqn">3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O<br>Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O<br>Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O</div>
<h4>なぜ H₂ が出ないのか</h4>
<p>H⁺ と硝酸イオンが両方あるとき、電子を受け取りやすい（電位が高い）硝酸イオンのほうが先に還元されます。だから出てくる気体は NO・NO₂・SO₂ で、H₂ ではありません。</p>
<div class="uni">熱濃硫酸の SO₄²⁻/SO₂ の標準電位は +0.17 V と小さいのですが、濃度が非常に高く、温度も高いので、ネルンストの式と反応速度の両方で酸化力が大きくなります。冷えた濃硫酸や希硫酸では Cu は溶けません。</div>
<p>Pt（+1.18 V）と Au（+1.50 V）は +0.96 V より正なので、硝酸でも溶けません。</p>`},
aqua:{t:'王水だけが Pt と Au を溶かせるのはなぜか',f:()=>bars({lines:[[0.96,'硝酸の酸化力','#8e44ad']],hi:['Ag','Pt','Au'],move:{Au:[1.00,'[AuCl₄]⁻'],Pt:[0.76,'[PtCl₄]²⁻']}}),cap:'紫の線：塩化物イオンと錯イオンをつくると、Au・Pt の電位が下がって硝酸で酸化できる範囲に入る。',b:`
<p>王水は<b>濃硝酸：濃塩酸 = 1：3</b>（体積比）の混合物です。硝酸だけでは Au の電位（+1.50 V）に届きません。そこで塩酸の <b>Cl⁻ が錯イオンをつくる</b>ことで、Au を酸化しやすくしています。</p>
<div class="eqn">Au + HNO₃ + 4HCl → H[AuCl₄] + NO + 2H₂O<br>3Pt + 4HNO₃ + 18HCl → 3H₂[PtCl₆] + 4NO + 8H₂O</div>
<div class="uni">ネルンストの式で考えます。
<div class="eqn">E = E° + (0.059/3) log[Au³⁺]</div>
Au³⁺ が Cl⁻ と結びついて [AuCl₄]⁻ になると、溶液中の自由な Au³⁺ がほぼゼロになります。すると E が大きく下がり、
<div class="eqn">[AuCl₄]⁻ + 3e⁻ → Au + 4Cl⁻　E° ≒ +1.00 V</div>
となって、硝酸（+0.96 V 前後、濃いとさらに強い）で酸化できる範囲に入ります。</div>
<h4>1：3 の理由</h4>
<p>濃硝酸と濃塩酸を混ぜると、塩化ニトロシル NOCl と塩素ができ、これらが強い酸化剤になります。</p>
<div class="eqn">HNO₃ + 3HCl → NOCl + Cl₂ + 2H₂O</div>
<p>この式で HNO₃ : HCl = 1 : 3 になっていることが「塩酸が3倍」の根拠です。</p>
<p>Ag は王水に入れると AgCl の膜ができて止まりやすいので、Ag を溶かすなら硝酸を使います。</p>`},
pass:{t:'Fe・Ni・Al が濃硝酸で溶けない（不動態）のはなぜか',f:()=>film('acid'),cap:'表面にごく薄い緻密な酸化物の膜ができ、それ以上の反応を止める。',b:`
<p>濃硝酸は酸化力が非常に強いので、Fe・Ni・Al（Cr・Co も）の表面を一瞬で酸化し、<b>すき間のない薄い酸化被膜</b>をつくります。この膜が内部を守るので、それ以上溶けません。これを<b>不動態</b>といいます。</p>
<p>希硝酸では酸化力が弱く、被膜ができる前に金属が溶けていくので、Fe は希硝酸には溶けます。</p>
<div class="uni">被膜が守るかどうかは、ピリング・ベッドワース比（酸化物の体積 ÷ もとの金属の体積）で大まかに説明できます。
<br>・1 より小さい（Na 0.57、K 0.45 など）：酸化物が金属を覆いきれず、すき間ができる。<br>・1〜2 程度（Al 1.28、Ni 1.65、Cr 2.0 など）：すき間なく覆い、保護膜になる。<br>不動態の膜は厚さ数 nm 程度で、Fe では Fe₃O₄ や γ-Fe₂O₃ に近い構造と考えられています。</div>
<h4>身近な例</h4>
<p>ステンレス鋼は Fe に Cr・Ni を加えた合金で、表面に Cr₂O₃ の不動態膜ができるので錆びにくい。Al のアルマイト加工は、電気分解で人工的に厚い Al₂O₃ 膜をつけたものです。濃硝酸を鉄やアルミの容器で運べるのも不動態のおかげです。</p>
<p>語呂：「濃い（濃硝酸）翔さん（硝酸）の手（Fe）にある（Al）黒い（Cr）コーラ（Co）動かない（不動態）」。Ni も入ります。</p>`},
air:{t:'空気中での酸化のされ方が違うのはなぜか',f:()=>film('loose')+film('air'),cap:'上：Na などは酸化物がすき間だらけで内部まで進む。下：Mg・Al は緻密な膜で止まる。',b:`
<p>酸化のされやすさは「熱力学（酸化物が安定か）」と「速さ（膜で止まるか）」の両方で決まります。</p>
<p>・<b>Li〜Na</b>：酸化物がとても安定で、しかも酸化物の膜にすき間ができるので、常温でも内部まで速やかに酸化される。だから<b>石油（灯油）中に保存</b>する。<br>
・<b>Mg・Al</b>：酸化物はとても安定だが、緻密な膜で止まる。加熱すると膜を越えて反応が進み、激しく燃える（Mg は白い光）。<br>
・<b>Zn〜Hg</b>：強熱すると酸化される。<br>
・<b>Ag・Pt・Au</b>：強熱しても酸化されない。</p>
<div class="uni">酸化物の生成ギブズエネルギー ΔG° = ΔH° − TΔS° を考えます。酸素（気体）を取り込むので ΔS° &lt; 0 となり、<b>温度を上げるほど ΔG° は大きく（不利に）なります</b>。
<br>Ag₂O は約 190 ℃、HgO は約 500 ℃ で ΔG° &gt; 0 となり、加熱すると逆に分解します。だから「強熱しても Ag は酸化されない」、また Hg は「強熱すると酸化されるが、さらに強く熱すると分解して戻る」という微妙な位置にいます（プリーストリーやラボアジエが HgO の分解で酸素を得た実験が有名）。</div>
<div class="eqn">2HgO → 2Hg + O₂（加熱）<br>2Ag₂O → 4Ag + O₂（加熱）</div>`},
nature:{t:'自然界で単体として見つかる金属が限られるのはなぜか',f:()=>bars({lines:[[0.2,'地表の酸化的な環境','#16a085']]}),cap:'イオン化傾向の大きい金属ほど、O₂・H₂O・CO₂ によって化合物にされてしまう。',b:`
<p>地表には O₂・H₂O・CO₂・硫黄化合物があり、金属を酸化する環境です。イオン化傾向の大きい金属は、何億年もの間にすべて酸化物・硫化物・炭酸塩などの<b>化合物</b>になっています。</p>
<p>・<b>Li〜Pb</b>：化合物としてだけ見つかる（例：赤鉄鉱 Fe₂O₃、ボーキサイト Al₂O₃・nH₂O、閃亜鉛鉱 ZnS、方鉛鉱 PbS）。<br>
・<b>Cu・Hg・Ag</b>：主に化合物（黄銅鉱 CuFeS₂、辰砂 HgS、輝銀鉱 Ag₂S）だが、自然銅・自然銀のように単体でも見つかる。<br>
・<b>Pt・Au</b>：ほとんど単体（自然金・自然白金）で見つかる。だから人類が最初に使った金属の一つが金。</p>
<div class="uni">Cu・Hg・Ag が硫化物で見つかりやすいのは、HSAB 則（軟らかい酸と軟らかい塩基は結びつきやすい）で説明されます。Cu⁺・Ag⁺・Hg²⁺ は「軟らかい酸」、S²⁻ は「軟らかい塩基」です。Al³⁺・Mg²⁺ のような「硬い酸」は O²⁻（硬い塩基）と結びつき、酸化物やケイ酸塩になります。</div>`},
refine:{t:'製錬の方法がイオン化列で分かれるのはなぜか',f:'ell',cap:'エリンガム図（簡略）。黒い線（C → CO）より上にある酸化物は、その温度で炭素によって還元できる。赤い線を動かしてみてください。',b:`
<p>化合物から金属を取り出すには、金属イオンに電子を戻す（還元する）必要があります。イオン化傾向が大きい金属ほど、強い方法が必要です。</p>
<p>・<b>Cu・Hg・Ag</b>：加熱だけで還元できる（硫化物を空気中で焼く）。<div class="eqn">HgS + O₂ → Hg + SO₂<br>Cu₂S + O₂ → 2Cu + SO₂</div>
・<b>Zn〜Pb</b>：C や CO で還元できる。<div class="eqn">Fe₂O₃ + 3CO → 2Fe + 3CO₂（溶鉱炉）<br>ZnO + C → Zn + CO</div>
・<b>Li〜Al</b>：C でも還元できないので、<b>溶融塩電解</b>。<div class="eqn">陰極：Al³⁺ + 3e⁻ → Al（Al₂O₃ を氷晶石に溶かす）</div></p>
<h4>水溶液の電気分解ではダメな理由</h4>
<p>Li〜Al の E° は −0.41 V（水が還元される電位）よりはるかに負です。水溶液を電気分解すると、陰極では金属イオンより先に<b>水が還元されて H₂ が出る</b>だけです。だから水のない融解した塩で電解します。</p>
<div class="uni"><b>エリンガム図</b>：縦軸に「O₂ 1 mol あたりの酸化物の生成 ΔG°」、横軸に温度をとった図です。2C + O₂ → 2CO は気体が増える反応（ΔS° &gt; 0）なので、線が<b>右下がり</b>になります。他の金属の線は右上がりです。
<br>C の線がある酸化物の線より下に来る温度では、炭素がその酸化物から酸素を奪えます。FeO なら約 700〜800 ℃、ZnO なら約 1000 ℃ で交わりますが、Al₂O₃・MgO と交わるのは 2000 ℃ 以上で、工業的に無理です。</div>`},
disp:{t:'金属イオンと金属の反応（置換）はなぜ起こるか',f:()=>swap('Zn','Cu²⁺','#7fb3e6')+bars({hi:['Zn','Cu','Ag'],lines:[[-0.76,'Zn','#c0392b'],[0.34,'Cu','#2e6fbf'],[0.80,'Ag','#7f8c8d']]}),cap:'イオン化傾向の大きい金属が電子を出して溶け、小さい金属のイオンが電子を受け取って析出する。',b:`
<p>イオン化傾向が大きい金属ほど電子を出しやすく、小さい金属のイオンほど電子を受け取りやすい。両方を接触させると、<b>電子は大きい金属から小さい金属のイオンへ移ります</b>。</p>
<div class="eqn">Zn + Cu²⁺ → Zn²⁺ + Cu（亜鉛の表面に赤い銅）<br>Cu + 2Ag⁺ → Cu²⁺ + 2Ag（銀樹。液は青くなる）</div>
<div class="uni">反応の起こりやすさは電位の差で数値にできます。
<div class="eqn">Zn + Cu²⁺：ΔE° = 0.34 − (−0.76) = 1.10 V<br>ΔG° = −nFΔE° = −2 × 96500 × 1.10 ≒ −212 kJ/mol</div>
この 1.10 V はダニエル電池の起電力そのものです。電池は、この電子の受け渡しを導線を通して行わせて、電気として取り出す装置です。
<br>平衡定数も求められます：log K = nΔE°/0.059 ≒ 37。つまり K ≒ 10³⁷ で、反応はほぼ完全に進みます。</div>
<p>逆に Cu を Zn²⁺ の水溶液に入れても何も起こりません。</p>`}
};
const MAP={
'イオン化傾向の大きい順に正しいのは（K, Na, Mg, Zn）？':'order','イオン化傾向の大きい順に正しいのは（Ni, Sn, Pb, Cu）？':'order','イオン化傾向の大きい順に正しいのは（Cu, Hg, Ag, Pt）？':'order','イオン化傾向が大きい金属ほど、どうなりやすい？':'order',
'常温の水（冷水）と反応する金属の組は？':'water','冷水とはほとんど反応しないが、熱水とは反応する金属は？':'water','高温の水蒸気とは反応するが、熱水とはほとんど反応しない金属の組は？':'water',
'希塩酸に溶けない金属は？':'acid','鉛が希塩酸や希硫酸にほとんど溶けない理由は？':'acid',
'希硝酸や熱濃硫酸には溶けるが、希塩酸には溶けない金属の組は？':'oxacid','Cu を熱濃硫酸に溶かしたとき発生する気体は？':'oxacid',
'濃硝酸に入れると不動態になり、溶けない金属の組は？':'pass','王水にしか溶けない金属の組は？':'aqua','王水をつくるときの体積比は？':'aqua',
'乾燥空気中で、常温でも内部まで速やかに酸化される金属は？':'air','乾燥空気中で強熱しても酸化されない金属は？':'air','自然界に単体で存在する金属の組は？':'nature',
'溶融塩電解（融解塩電解）でつくる金属は？':'refine','C や CO で酸化物を還元してつくる金属は？':'refine','加熱で還元して単体が得られる金属は（イオン化列の表で）？':'refine','Al を水溶液の電気分解で得られない理由は？':'refine',
'硫酸銅(II)水溶液に入れると、表面に銅が析出する金属は？':'disp','硝酸銀水溶液に銅線を入れると？':'disp'};
const PAGE={'イオン化列と反応性':['order','water','acid','oxacid','aqua','pass','air','nature','refine','disp']};
let box=null;
function close(){if(window.NARRATE)NARRATE.stop();if(box){box.remove();box=null;document.body.style.overflow=''}}
function frame(title,body,back){close();box=document.createElement('div');box.className='dp';box.setAttribute('role','dialog');box.setAttribute('aria-label',title);
box.innerHTML=`<header><button id="dpx">${back?'一覧へ':'閉じる'}</button><b>${title}</b></header><div class="dw">${body}</div>`;document.body.append(box);document.body.style.overflow='hidden';
box.querySelector('#dpx').onclick=back||close;return box}
function open(id,back){const x=T[id];if(!x)return;let fig;
if(x.f=='ell')fig=`<div class="fig" id="ellf"></div><div class="ctl"><input type="range" id="ellT" min="300" max="2500" step="50" value="1100" aria-label="温度"></div><p class="cap" id="ellr"></p>`;else fig=`<div class="fig">${x.f()}</div>`;
const b=frame(x.t,fig+`<p class="cap">${x.cap}</p>`+x.b,back);
if(x.f=='ell'){const draw=()=>{const T0=+b.querySelector('#ellT').value,[svg,heat,ok]=ell(T0);b.querySelector('#ellf').innerHTML=svg;
b.querySelector('#ellr').innerHTML=`<b>${T0} K（約 ${T0-273} ℃）</b>：加熱だけで分解する ${heat.join('・')||'なし'}／炭素で還元できる ${ok.join('・')||'なし'}／炭素でも無理 ${ELL.map(e=>e[0]).filter(n=>!heat.includes(n)&&!ok.includes(n)).join('・')}`};
b.querySelector('#ellT').oninput=draw;draw()}
if(window.NARRATE)NARRATE.attach(b.querySelector('.dw'),b);b.scrollTop=0}
function list(name){const ids=PAGE[name]||[];const go=()=>list(name);
const b=frame(name+'：なぜ？',`<p style="margin-top:12px">表の行ごとに、理由を図つきでくわしく説明します。紫の枠は大学範囲の発展内容です。</p><div class="tl">${ids.map(i=>`<button data-t="${i}">${T[i].t}</button>`).join('')}</div>`);
b.querySelectorAll('[data-t]').forEach(e=>e.onclick=()=>open(e.dataset.t,go))}
window.DEEP={has:q=>!!MAP[q],hasPage:n=>!!PAGE[n],btn:q=>MAP[q]?`<button class="deepbtn" data-deep="${MAP[q]}">くわしい解説を見る（図つき）</button>`:'',open,list,close,bars,T,MAP};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-deep]');if(t){e.preventDefault();open(t.dataset.deep)}const p=e.target.closest&&e.target.closest('[data-deeppage]');if(p){e.preventDefault();list(p.dataset.deeppage)}});
document.addEventListener('keydown',e=>{if(e.key=='Escape')close()});
})();
