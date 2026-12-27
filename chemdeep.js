/* 化学ラボ：答え合わせ画面の「くわしい解説」ボタン（中身は butsuri/deep.js の PDEEP と chem/deep_*.js） */
window.CHEMDEEP=(lab,x,F)=>{if(!x)return'';
 if(lab=='muki'&&window.DEEP&&x.q&&DEEP.has(x.q))return DEEP.btn(x.q);
 const key=lab=='riron'?(x.u!=null?'riron-u'+x.u:''):({k:'-k'+x.ci,r:'-r'+x.si,c:'-c',n:'-n'})[x.t];
 const k=lab=='riron'?key:key&&!/undefined/.test(key)?lab+key:'';
 if(lab=='muki'&&(k=='muki-k5'||k=='muki-r5')&&window.DEEP)return`<button class="deepbtn" data-deeppage="イオン化列と反応性">くわしい解説を見る（図つき）</button>`;
 if(!k||!window.PDEEP||!PDEEP.has(k))return'';
 const q=x.q?F(x.q):x.n?F(x.n):'';return PDEEP.btn(k,q,x.m?F(x.m):'')};
