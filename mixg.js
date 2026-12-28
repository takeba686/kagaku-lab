/* 混合物の分析（無機：系統分析／有機：抽出による分離）。次の操作を4択から自分で選び、最後に沈殿（水層）ごとの正体を答える。
   まちがえると減点し、正しい操作と理由を見せて進む。最後に、あいまいな沈殿だけ詳しく調べて、入っていたものを全部選ぶ */
window.MIXG=(()=>{let LAB='';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const F=s=>esc(s).replace(/\^(\d*)([+-])/g,(m,n,q)=>'<sup>'+n+(q=='-'?'−':'+')+'</sup>').replace(/([A-Za-z)\]])(\d+)/g,'$1<sub>$2</sub>');
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const CF={
muki:{title:'混合溶液の分析',budget:3,thing:'金属イオン',
 pool:[['ag','Ag^+','沈殿A の AgCl は、アンモニア水に溶ける。'],['pb','Pb^2+','沈殿A の PbCl2 は熱湯に溶け、K2CrO4 で黄色の PbCrO4 になる。'],['cu','Cu^2+','酸性でも H2S で黒色の CuS が沈殿する。'],['fe','Fe^3+','②で H2S に還元されて Fe^2+ になるので、硝酸で Fe^3+ に戻す。沈殿C は赤褐色。'],['al','Al^3+','沈殿C の Al(OH)3 は、NaOH 水溶液を過剰に加えると溶ける。'],['zn','Zn^2+','アンモニア水が過剰だと [Zn(NH3)4]^2+ で残り、塩基性の H2S で白色の ZnS になる。'],['ca','Ca^2+','炭酸塩で沈殿し、炎色は橙赤。'],['ba','Ba^2+','炭酸塩で沈殿し、炎色は黄緑。'],['na','Na^+','最後まで沈殿せず、炎色は黄。'],['k','K^+','最後まで沈殿せず、炎色は赤紫。']],
 draw:function(){return mix(this.pool.map(p=>p[0])).slice(0,Math.random()<.4?4:3)},
 intro:h=>`次の10種類のうち、いくつかの金属イオンを含む${h('cu')&&h('fe')?'緑褐色':h('cu')?'青色':h('fe')?'黄褐色':'無色'}の水溶液がある。系統分析で、入っているものを全部当てよう。`,
 extra:['希硫酸を加える','NaOH 水溶液を過剰に加える','K2CrO4 水溶液を加える','KSCN 水溶液を加える'],
 steps:[{op:'希塩酸を加えて、ろ過する',see:h=>h('ag')||h('pb')?'白色の沈殿（沈殿A）':'沈殿は生じない',has:h=>h('ag')||h('pb'),lab:'沈殿A',ans:h=>[h('ag')&&'AgCl',h('pb')&&'PbCl2'],cand:['AgCl','PbCl2','AgBr','Ag2O','PbSO4','PbS'],why:'最初は希塩酸。塩化物が沈殿する Ag^+ と Pb^2+ を先に除く。'},
 {op:'ろ液に H2S を通じて（酸性のまま）、ろ過する',see:h=>h('cu')?'黒色の沈殿（沈殿B）':h('fe')?'白っぽく濁る（Fe^3+ が H2S を酸化した）':'沈殿は生じない',has:h=>h('cu'),lab:'沈殿B',ans:()=>['CuS'],cand:['CuS','PbS','FeS','ZnS','Cu(OH)2','Ag2S'],why:'次は酸性のまま H2S。酸性では、硫化物がとても溶けにくい Cu^2+ などだけが沈殿する。'},
 {op:'ろ液を煮沸してから、希硝酸を加える',see:()=>'H2S が追い出され、Fe^2+ があれば Fe^3+ に戻る',why:'アンモニア水の前に、煮沸で H2S を追い出し、硝酸で Fe^2+ を Fe^3+ に戻す。'},
 {op:'アンモニア水を過剰に加えて、ろ過する',see:h=>h('fe')?'赤褐色の沈殿（沈殿C）':h('al')?'白色ゲル状の沈殿（沈殿C）':'沈殿は生じない',has:h=>h('fe')||h('al'),lab:'沈殿C',ans:h=>[h('fe')&&'水酸化鉄(III)',h('al')&&'Al(OH)3'],cand:['水酸化鉄(III)','Al(OH)3','Fe(OH)2','Zn(OH)2','Cu(OH)2','Mg(OH)2'],why:'アンモニア水を過剰に。Fe^3+ と Al^3+ は水酸化物で沈殿し、Zn^2+ は錯イオンで残る。'},
 {op:'ろ液に H2S を通じて（塩基性で）、ろ過する',see:h=>h('zn')?'白色の沈殿（沈殿D）':'沈殿は生じない',has:h=>h('zn'),lab:'沈殿D',ans:()=>['ZnS'],cand:['ZnS','Zn(OH)2','FeS','CuS','Al(OH)3','MnS'],why:'塩基性で H2S。ここで ZnS が沈殿する。'},
 {op:'ろ液に (NH4)2CO3 水溶液を加えて、ろ過する',see:h=>h('ca')||h('ba')?'白色の沈殿（沈殿E）':'沈殿は生じない',has:h=>h('ca')||h('ba'),lab:'沈殿E',ans:h=>[h('ca')&&'CaCO3',h('ba')&&'BaCO3'],cand:['CaCO3','BaCO3','BaSO4','CaSO4','Na2CO3','ZnCO3'],why:'(NH4)2CO3 で、Ca^2+ と Ba^2+ を炭酸塩にする。'},
 {op:'最後のろ液で炎色反応を見る',see:h=>h('na')&&h('k')?'黄色の炎。コバルトガラスを通すと赤紫色も見える':h('na')?'黄色の炎':h('k')?'赤紫色の炎':'特徴的な炎色は見られない',has:h=>h('na')||h('k'),lab:'最後のろ液に残っていた陽イオン',ans:h=>[h('na')&&'Na^+',h('k')&&'K^+'],cand:['Na^+','K^+','Li^+','Ca^2+','Ba^2+','Cu^2+'],why:'最後に残る Na^+ と K^+ は沈殿しないので、炎色反応で見る。'}],
 checks:[['沈殿A に熱湯を注ぎ、その液に K2CrO4 水溶液',h=>!(h('ag')||h('pb'))?'沈殿A がない':h('pb')?'黄色の沈殿':'変化しない'],
 ['沈殿A にアンモニア水を加える',h=>!(h('ag')||h('pb'))?'沈殿A がない':h('ag')&&h('pb')?'一部だけ溶ける':h('ag')?'すべて溶ける':'溶けない'],
 ['沈殿C に NaOH 水溶液を過剰に加える',h=>!(h('fe')||h('al'))?'沈殿C がない':h('fe')&&h('al')?'一部が溶け、赤褐色の沈殿が残る':h('al')?'すべて溶ける':'溶けない'],
 ['沈殿E を塩酸に溶かして炎色反応',h=>!(h('ca')||h('ba'))?'沈殿E がない':h('ca')&&h('ba')?'橙赤色と黄緑色が混じった炎':h('ca')?'橙赤色の炎':'黄緑色の炎']]},
yuki:{title:'混合物の分離',budget:2,thing:'物質',
 pool:[['an','アニリン','塩基なので、塩酸と塩をつくって水層A に移る。'],['bz','安息香酸','炭酸より強い酸なので NaHCO3 と反応して水層B に移る。FeCl3 では呈色しない。'],['sa','サリチル酸','カルボン酸なので水層B に移る。フェノール性の OH もあるので FeCl3 で赤紫。'],['ph','フェノール','炭酸より弱い酸なので NaHCO3 とは反応せず、NaOH で水層C に移る。'],['nb','ニトロベンゼン','中性なのでエーテル層に残る。淡黄色で水より重い。'],['tl','トルエン','中性なのでエーテル層に残る。無色で水より軽く、KMnO4 で側鎖が酸化される。']],
 draw:()=>mix([['an'],['bz','sa'],['ph'],['nb','tl']]).slice(0,Math.random()<.35?4:3).map(g=>g[Math.floor(Math.random()*g.length)]),
 intro:()=>'ジエチルエーテルに、次の6種類のうちいくつかが溶けている（カルボン酸は1つまで、中性の物質も1つまで）。分離して、入っているものを全部当てよう。',
 extra:['希硫酸を加えて振り混ぜる','CO2 を通じる','さらし粉水溶液を加える','金属ナトリウムを加える'],
 steps:[{op:'希塩酸を加えて振り混ぜ、水層A を分ける',see:h=>h('an')?'水層A に NaOH 水溶液を加えると、油状の物質が遊離した':'水層A に NaOH 水溶液を加えても、変化しない',has:h=>h('an'),lab:'水層A に移っていた物質',ans:()=>['アニリン'],cand:['アニリン','ニトロベンゼン','フェノール','安息香酸'],why:'最初は塩酸。塩基性のアニリンだけが塩になって水層に移る。'},
 {op:'エーテル層に NaHCO3 水溶液を加えて振り混ぜ、水層B を分ける',see:h=>h('bz')||h('sa')?'気体が発生した。水層B に塩酸を加えると、白色の固体が析出した':'気体は出ない。水層B に塩酸を加えても、変化しない',has:h=>h('bz')||h('sa'),lab:'水層B に移っていた物質',ans:h=>[h('bz')&&'安息香酸',h('sa')&&'サリチル酸'],cand:['安息香酸','サリチル酸','フェノール','アニリン'],why:'次は弱い塩基の NaHCO3。炭酸より強い酸（カルボン酸）だけが移る。先に NaOH を使うと、フェノールも一緒に移ってしまう。'},
 {op:'エーテル層に NaOH 水溶液を加えて振り混ぜ、水層C を分ける',see:h=>h('ph')?'水層C に CO2 を十分に通じると、白く濁って油状の物質が遊離した':'水層C に CO2 を通じても、変化しない',has:h=>h('ph'),lab:'水層C に移っていた物質',ans:()=>['フェノール'],cand:['フェノール','安息香酸','サリチル酸','トルエン'],why:'残った弱い酸（フェノール類）は、強い塩基の NaOH で塩にして水層に移す。'},
 {op:'残ったエーテル層から、エーテルを蒸発させる',see:h=>h('nb')||h('tl')?'液体が残った':'ほとんど何も残らない',has:h=>h('nb')||h('tl'),lab:'エーテル層に残った物質',ans:h=>[h('nb')&&'ニトロベンゼン',h('tl')&&'トルエン'],cand:['ニトロベンゼン','トルエン','アニリン','フェノール'],why:'酸とも塩基とも反応しない中性の物質は、最後までエーテル層に残る。'}],
 checks:[['水層B から析出した固体に FeCl3 水溶液',h=>!(h('bz')||h('sa'))?'固体がない':h('sa')?'赤紫色になる':'呈色しない'],
 ['④で残った液体の色を見て、水に入れる',h=>!(h('nb')||h('tl'))?'液体がない':h('nb')?'淡黄色で、水に沈む':'無色で、水に浮く'],
 ['④で残った液体を KMnO4 水溶液と加熱',h=>!(h('nb')||h('tl'))?'液体がない':h('tl')?'赤紫色が消え、黒色の沈殿ができる':'変化しない'],
 ['水層A から遊離した物質に、さらし粉水溶液',h=>h('an')?'赤紫色になる':'遊離した物質がない']]}};
let app,o,cfg,G;
const $=q=>app.querySelector(q),on=(q,f)=>app.querySelectorAll(q).forEach(b=>b.addEventListener('click',()=>f(b)));
const put=h=>{app.innerHTML=h;scrollTo(0,0)};
const hud=(p,r)=>`<header class="hud"><div class="w"><button id="xb" aria-label="やめて戻る">やめる</button><div class="bar"><i style="width:${p}%"></i></div><b id="xs">${r}</b></div></header>`;
const nm=id=>F(cfg.pool.find(q=>q[0]==id)[1]);
function start(){G={i:0,score:0,ok:0,L:Array.from({length:5},()=>cfg.draw())};ask()}
const NUM='①②③④⑤⑥⑦⑧';
function ask(){if(G.i>=5)return end();const set=G.L[G.i],h=id=>set.includes(id),C=cfg.steps;let st=0,left=cfg.budget,miss=0;
 put(hud(G.i/5*100,G.score+'点')+`<div class="w play"><p class="tag">試料 ${G.i+1} / 5　手順は自分で選ぶ</p><p class="q">${F(cfg.intro(h))}</p><ol class="mxs" id="st"></ol><div id="pq"></div><div id="ck" hidden><p style="margin-top:6px"><b>詳しく調べる</b>　<span class="tag" id="lf"></span></p><div class="rg">${cfg.checks.map((c,j)=>`<button data-c="${j}">${F(c[0])}</button>`).join('')}</div><ol class="mxs" id="cl"></ol><p style="margin-top:8px"><b>それぞれの正体を答える</b>（当てはまるものを全部選ぶ）</p><div id="an"></div><button class="go" id="ok">これで判定</button></div></div>`);
 $('#xb').onclick=o.back;const got=[],sel={};
 const log=(t,x)=>{$('#st').insertAdjacentHTML('beforeend',`<li>${t}${x?`<span class="mxx">${x}</span>`:''}</li>`);$('#st').lastElementChild.scrollIntoView({block:'nearest'})};
 // 次の操作を4択で選ぶ。後の段階の操作もまぎれこむので、順番を知らないと選べない
 const step=()=>{if(st>=C.length)return answer();const s=C[st],right=s.op,op=mix([right,...mix([...C.slice(st+1).map(c=>c.op),...C.slice(0,st).map(c=>c.op).slice(-1),...cfg.extra].filter(x=>x!=right)).slice(0,3)]);
  $('#pq').innerHTML=`<p style="margin-bottom:8px"><b>${NUM[st]} 次に何をする？</b></p><div class="opts">${op.map((t,j)=>`<button data-q="${j}">${F(t)}</button>`).join('')}</div>`;$('#pq').scrollIntoView({block:'nearest'});
  on('[data-q]',b=>{const v=op[+b.dataset.q],y=v==right;app.querySelectorAll('[data-q]').forEach((e,j)=>{e.disabled=true;e.style.opacity=1;if(op[j]==right)e.classList.add('y')});if(!y){b.classList.add('n');miss++}
   setTimeout(()=>{log(`<b>${NUM[st]} ${F(s.op)}</b>${F(s.see(h))}`,y?'':`✕ 選んだのは「${F(v)}」。${F(s.why)}`);if(s.lab&&s.has(h))got.push(s);st++;step()},y?450:900)})};
 const answer=()=>{$('#pq').innerHTML='';$('#ck').hidden=false;
  $('#an').innerHTML=got.length?got.map((s,i)=>`<div class="mxa"><b>${s.lab}</b><div class="ions">${mix(s.cand).map(c=>`<button data-a="${i}" data-v="${esc(c)}" aria-pressed="false">${F(c)}</button>`).join('')}</div></div>`).join(''):'<p class="tag">答える沈殿はない。</p>';
  got.forEach((_,i)=>sel[i]=new Set());on('[data-a]',b=>{const S=sel[b.dataset.a],v=b.dataset.v;S.has(v)?S.delete(v):S.add(v);b.setAttribute('aria-pressed',S.has(v))});$('#ck').scrollIntoView({block:'nearest'})};
 step();
 const lf=()=>{$('#lf').textContent=`残り${left}回（少ないほど高得点）`;if(!left)app.querySelectorAll('[data-c]').forEach(b=>b.disabled=true)};lf();
 on('[data-c]',b=>{const[c,see]=cfg.checks[+b.dataset.c];b.disabled=true;left--;lf();$('#cl').insertAdjacentHTML('beforeend',`<li><b>${F(c)}</b>${F(see(h))}</li>`)});
 $('#ok').onclick=()=>{const res=got.map((s,i)=>{const a=s.ans(h).filter(Boolean);return{s,a,y:a.length==sel[i].size&&a.every(x=>sel[i].has(x))}}),ok=res.every(r=>r.y),p=ok?Math.max(10,40+left*Math.round(60/cfg.budget)-miss*10):0;
  app.querySelectorAll('.play button').forEach(b=>b.disabled=true);G.score+=p;if(ok){G.ok++;o.xp(p>>2)}$('#xs').textContent=G.score+'点';
  const d=document.createElement('section');d.className='sheet'+(ok?'':' bad');d.setAttribute('role','status');d.innerHTML=`<div class="w"><h3>${ok?`正解　+${p}点`:'不正解'}</h3><ul class="mxw">${res.map(r=>`<li>${r.y?'○':'✕'} ${r.s.lab}：<b>${r.a.map(F).join('、')}</b></li>`).join('')}</ul><p class="a" style="margin-top:8px">入っていたのは ${set.map(nm).join('、')}<br><span style="font-size:15px">手順のまちがい：${miss}回${miss?'（1回10点減）':''}</span></p><ul class="mxw">${set.map(id=>`<li><b>${nm(id)}</b>　${F(cfg.pool.find(q=>q[0]==id)[2])}</li>`).join('')}</ul>${window.CHEMDEEP?CHEMDEEP(LAB,{key:LAB=='muki'?'muki-ion':'yuki-sep',title:'混合物の分析'}):''}<button class="go" id="nx">次へ</button></div>`;app.append(d);$('#nx').onclick=()=>{G.i++;ask()};$('#nx').focus({preventScroll:true})}}
function end(){const nb=G.score>o.best();if(nb)o.setBest(G.score);put(`<header class="res"><div class="w"><p>${cfg.title}</p><h2>${G.score}点</h2><p>5つ中${G.ok}つを正しく判定　${nb?'自己ベスト更新':'自己ベスト '+o.best()+'点'}</p></div></header><div class="w" style="max-width:680px;padding-top:20px"><div class="two"><button class="go" id="ag">次の5つを調べる</button><button class="sub" id="hm">棚に戻る</button></div></div>`);$('#ag').onclick=start;$('#hm').onclick=o.back}
const f=(a,k,opt)=>{app=a;cfg=CF[k];LAB=k;o=opt;start()};f.cf=CF;return f})();
