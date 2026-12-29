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
 if(lab=='yuki'&&x.t=='k'){const k=YK[x.ci]||'';return window.PDEEP&&PDEEP.has(k)?k:k.replace(/^yuki-f(0|7|10|14|15|16|17|18|19)$/,(m,n)=>({0:'yuki-t',7:'yuki-k6',10:'yuki-k4',14:'yuki-k6',15:'yuki-k7',16:'yuki-k7',17:'yuki-k9',18:'yuki-k9',19:'yuki-k9'})[n])}
 if(lab=='riron')return x.u!=null?'riron-u'+x.u:'';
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
})();
