/* 化学ラボ：答え合わせ画面・間違いリスト・暗記ノート・分析ゲームの「くわしい解説」ボタン
   中身は butsuri/deep.js の PDEEP と chem/deep_*.js。x.key があればその解説を直接開く */
(()=>{
const NOTE={/* 暗記ノートのページ名 → 解説 */
 riron:{'指示薬':'riron-u3','滴定の指示薬選び':'riron-u3','定数':'riron-u2','公式':'riron-u2','結晶格子':'riron-u5','結晶の種類':'riron-u5','溶液の性質':'riron-u8','コロイド':'riron-u8','薄めたときの pH':'riron-u13','酸化剤・還元剤':'riron-u4','電池と電気分解':'riron-u10'},
 muki:{'炎色反応':'muki-c','沈殿の色':'muki-c','イオンの色':'muki-c','錯イオン':'muki-k3','鉄イオンの見分け':'muki-k3','ケイ素の化合物の流れ':'muki-k4','気体の製法':'muki-k0','気体の集め方':'muki-k0','工業的製法':'muki-k1'},
 yuki:{'検出反応':'yuki-k0','色':'yuki-c','反応条件':'yuki-r2','名前と示性式':'yuki-n','異性体の数':'yuki-k2','石油の分留':'yuki-k8','重合の種類':'yuki-k9','高分子':'yuki-k9','糖類':'yuki-k6'}};
const ION='イオン化列と反応性';
/* 有機の知識4択（21分野）→ いちばん近いくわしい解説 */
const YK=['yuki-f0','yuki-k2','yuki-r0','yuki-r2','yuki-r3','yuki-r4','yuki-r5','yuki-f7','yuki-r6','yuki-r7','yuki-f10','yuki-r8','yuki-k0','yuki-k1','yuki-f14','yuki-f15','yuki-f16','yuki-f17','yuki-f18','yuki-f19','yuki-k8'];
function key(lab,x){if(x.key)return x.key;
 if(lab=='muki'&&x.t=='k'){if(x.ci==13)return'muki-ion-list';const k='muki-f'+x.ci;return window.PDEEP&&PDEEP.has(k)?k:(['muki-k2','muki-k2','muki-k2','muki-k2','muki-k3','muki-k3','muki-k3','muki-k4','muki-k4','muki-k4','muki-k4','muki-k0','muki-k1','','muki-ion'][x.ci]||'')}
 if(lab=='yuki'&&x.t=='k'){const k=YK[x.ci]||'';return window.PDEEP&&PDEEP.has(k)?k:k.replace(/^yuki-f(0|7|10|14|15|16|17|18|19)$/,(m,n)=>({0:'yuki-t',7:'yuki-k6',10:'yuki-k4',14:'yuki-k6',15:'yuki-k7',16:'yuki-k7',17:'yuki-k9',18:'yuki-k9',19:'yuki-k9'})[n])}
 if(lab=='riron'){if(x.u==null)return'';const k='riron-u'+x.u;return!window.PDEEP||PDEEP.has(k)?k:'riron-u'+({15:13,16:13,17:8,18:12,19:10,20:6,21:0,22:1}[x.u]??x.u)}
 if(lab=='muki'&&(x.t=='t'||x.t=='e'))return'muki-t';
 const m={k:'-k'+x.ci,r:'-r'+x.si,c:'-c',n:'-n'}[x.t];return m&&!/undefined/.test(m)?lab+m:''}
function ionBtn(sm){return`<button class="deepbtn${sm?' sm':''}" data-deeppage="${ION}">${sm?'なぜ？くわしい解説':'くわしい解説を見る（図つき）'}</button>`}
window.CHEMDEEP=(lab,x,F,sm)=>{if(!x)return'';F=F||(s=>s);
 if(lab=='muki'&&window.DEEP&&x.q&&DEEP.has(x.q))return sm?ionBtn(1):DEEP.btn(x.q);
 const k=key(lab,x);
 if(k=='muki-k5'||k=='muki-r5'||k=='muki-ion-list')return window.DEEP?ionBtn(sm):'';
 if(!k||!window.PDEEP||!PDEEP.has(k))return'';
 const q=x.q?F(x.q):x.n?F(x.n):x.title||'';return PDEEP.btn(k,q,x.m?F(x.m):'',sm)};
window.CHEMDEEP.note=(lab,title,q)=>{const k=(NOTE[lab]||{})[title];if(title==ION)return ionBtn();return k?window.CHEMDEEP(lab,{key:k,title:q||title}):''};
const st=document.createElement('style');st.textContent='.deepbtn.sm,.pdbtn.sm{display:inline-block;width:auto;min-height:34px;font-size:13px;margin:6px 0 0;padding:4px 10px}';document.head.append(st);
/* 化学ラボのトップ：「このラボの『なぜ？』をくわしく見る」 */
const RN=['原子の構造','化学結合','物質量と濃度','酸・塩基と滴定','酸化還元','結晶','気体の法則','蒸気圧と状態変化','希薄溶液の性質','熱化学','電池','反応速度','化学平衡と平衡移動','電離平衡と pH','実験・分析と＋α','緩衝液と塩の加水分解','溶解度積','コロイド','平衡定数の計算','電気分解','混合気体と分圧','周期表と周期律','分子の形と分子間力'];
const RO=[0,21,1,22,2,3,4,5,6,20,7,8,17,9,10,19,11,12,18,13,15,16,14];
const MK=['アルカリ金属','2族元素','アルミニウムと亜鉛','スズと鉛','鉄','銅と銀','クロム・マンガンと錯イオン','ハロゲン','酸素と硫黄','窒素とリン','炭素・ケイ素・貴ガス','気体の製法と性質','工業的製法','イオン化列と反応性','金属イオンの沈殿と分離'];
const MR=['中和','金属の酸化物','非金属の酸化物','弱酸の遊離','酸化剤と還元剤','金属と水・酸','ハロゲンと硫黄','銅・銀・塩素','製錬と還元','酸素との反応','自己酸化還元','揮発性酸と分解','沈殿','錯イオン','一覧にない＋α'];
const YN=['元素分析と構造決定','異性体','アルカン・アルケン・アルキン','アルコールとエーテル','アルデヒドとケトンの性質','カルボン酸と酸無水物','エステルとアミドの性質','油脂・脂肪酸・セッケン','芳香族炭化水素','フェノール類','芳香族カルボン酸','芳香族アミンとアゾ化合物','検出反応と分離','合成実験と器具','糖類','アミノ酸・タンパク質・酵素','核酸','合成繊維','合成樹脂','ゴムと機能性高分子','石油と有機化学工業'];
const ionOpen=()=>window.DEEP&&DEEP.list(ION);
const GROUPS={
 riron:()=>[['単元',RO.map(i=>['riron-u'+i,RN[i]])],['ゲーム',[['riron-unk','未知の水溶液']]]],
 muki:()=>[['知識の分野',MK.map((n,i)=>i==13?['',n,ionOpen]:['muki-f'+i,n])],['反応式',MR.map((n,i)=>i==5?['',n,ionOpen]:['muki-r'+i,n])],
  ['色・ゲーム・思考',[['muki-c','色（沈殿・溶液・炎色・錯イオン）'],['muki-ion','未知イオン・混合溶液の分析'],['muki-t','思考問題・論述']]]],
 yuki:()=>{const used=new Set(YK);const yr=['アルカンとアルケン','アルキン','アルコール','アルデヒドとケトン','カルボン酸','エステルとアミド','ベンゼンとトルエン','フェノール','アニリン','高分子','一覧にない＋α'];
  return[['知識の分野（21分野）',YN.map((n,i)=>[YK[i],n])],['反応式（上にないもの）',yr.map((n,i)=>['yuki-r'+i,n]).filter(e=>!used.has(e[0]))],
  ['色・名前・ゲーム・思考',[['yuki-c','色'],['yuki-n','名前と構造'],['yuki-org','未知の有機化合物'],['yuki-route','合成ルート'],['yuki-sep','混合物の分離'],['yuki-t','思考問題']]]]}};
const LN={riron:'理論化学',muki:'無機化学',yuki:'有機化学'};
window.CHEMDEEP.index=lab=>{if(!window.PDEEP)return;const g=GROUPS[lab]().map(([h,l])=>[h,l.filter(e=>e[2]||PDEEP.has(e[0]))]).filter(([,l])=>l.length);
 PDEEP.index(LN[lab]+'　なぜそうなるか','単元ごとに、結論や反応の<b>根拠</b>を、動く図と大学範囲の考え方まで使って説明します。答え合わせの画面からも開けます。',g)};
window.CHEMDEEP.indexBtn=lab=>window.PDEEP?`<button class="deepbtn chemidx" data-chemidx="${lab}">このラボの「なぜ？」をくわしく見る</button>`:'';
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-chemidx]');if(t){e.preventDefault();window.CHEMDEEP.index(t.dataset.chemidx)}});
st.textContent+='.deepbtn.chemidx{display:block;width:100%;margin:14px 0 4px;min-height:48px;border:2px solid #6a4cc2;background:color-mix(in srgb,#6a4cc2 10%,transparent);color:inherit;border-radius:12px;font:inherit;font-weight:800;font-size:15px}';
})();
