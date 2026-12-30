/* 数字が毎回変わる計算問題（85点への道から引き継ぎ＋追加） */
const rI=(a,b)=>a+(Math.random()*(b-a+1)|0),pickOf=a=>a[Math.random()*a.length|0],fmt=(n,d=1)=>String(+(+n).toFixed(d));
const man=n=>n>=10000&&n%10000===0?(n/10000)+'億円':Math.round(n).toLocaleString()+'万円';
function mkq(field,q,ans,wr,e){const w=[];for(const x of wr)if(x!==ans&&!w.includes(x))w.push(x);if(w.length<3)return null;return {t:'m',gen:1,f:field,src:'計算',name:'計算ドリル（数字が毎回変わる）',q,a:ans,w:w.slice(0,3),e}}
const GENS={
 公共:[
  ()=>{ // 相対的貧困率(中央値の半分)
    const n=9,v=Array.from({length:n},()=>rI(10,60)*10);const s=[...v].sort((a,b)=>a-b),med=s[4],line=med/2,mean=v.reduce((a,b)=>a+b)/n;
    const c1=v.filter(x=>x<line).length,c2=v.filter(x=>x<mean/2).length,c3=v.filter(x=>x<med).length;
    const f=c=>fmt(c/n*100)+'%';
    return mkq('公共',`等価可処分所得(万円)が ${v.join('・')} の9人がいる。相対的貧困率は?`,f(c1),[f(c2),f(c3),f(c1+1),f(c1>0?c1-1:c1+2),f(n-c1)],`中央値=${med}万円。貧困線はその半分の${line}万円。未満は${c1}人。${c1}÷9=${f(c1)}。`);
  },
  ()=>{ // 国民負担率
    const t=rI(6,10)*10,sc=rI(3,6)*10,inc=rI(30,50)*10;
    return mkq('公共',`租税負担${t}兆円、社会保障負担${sc}兆円、国民所得${inc}兆円。国民負担率は?`,fmt((t+sc)/inc*100)+'%',[fmt(t/inc*100)+'%',fmt(sc/inc*100)+'%',fmt((t+sc)/(inc+t+sc)*100)+'%',fmt((t+sc)/(inc-t)*100)+'%'],`国民負担率=(租税+社会保障)÷国民所得=(${t}+${sc})÷${inc}。`);
  }],
 政治:[
  ()=>{ // ドント式
    const n=rI(4,7);let v,q;
    for(let k=0;k<50;k++){v=[rI(4,14)*100,rI(3,10)*100,rI(1,6)*100];q=[];v.forEach((x,i)=>{for(let d=1;d<=n+1;d++)q.push([x/d,i])});q.sort((a,b)=>b[0]-a[0]);if(q[n-1][0]!==q[n][0]&&new Set(v).size===3)break;v=null}
    if(!v)return null;
    const seats=[0,0,0];q.slice(0,n).forEach(([,i])=>seats[i]++);
    const tot=v[0]+v[1]+v[2],prop=Math.round(n*v[0]/tot);const a=seats[0];
    return mkq('政治',`比例代表の定数が${n}。A党${v[0]}票、B党${v[1]}票、C党${v[2]}票。ドント式でA党の議席は?`,a+'議席',[prop+'議席',(a+1)+'議席',Math.max(0,a-1)+'議席',(a+2)+'議席'],`各党の票を1・2・3…で割り、商の大きい順に${n}つ。A党は${a}議席(B=${seats[1]}、C=${seats[2]})。`);
  },
  ()=>{ // 一票の格差
    const d=[[rI(20,80)*3,3],[rI(10,60)*2,2],[rI(5,30),1]].map(([x,s])=>({x,s,p:x/s}));
    const ps=d.map(z=>z.p);if(new Set(ps).size<3)return null;
    const mx=Math.max(...ps),mn=Math.min(...ps);
    const xs=d.map(z=>z.x);
    return mkq('政治',`3つの選挙区の有権者数と定数は、甲:${d[0].x}万人・定数3、乙:${d[1].x}万人・定数2、丙:${d[2].x}万人・定数1。一票の格差(最大÷最小)は?`,'約'+fmt(mx/mn,2)+'倍',['約'+fmt(Math.max(...xs)/Math.min(...xs),2)+'倍','約'+fmt(mn/mx,2)+'倍','約'+fmt(mx-mn,2)+'倍','約3.00倍','約'+fmt(mx/mn+1,2)+'倍'],`議員1人あたりの有権者数で比べる:甲${fmt(d[0].p,1)}万・乙${fmt(d[1].p,1)}万・丙${fmt(d[2].p,1)}万。最大÷最小=${fmt(mx/mn,2)}。`);
  },
  ()=>{ // 直接請求(議会の解散)
    const N=pickOf([20,30,40,60,80,100,120,160]);
    const need=N<=40?N/3:N<=80?40/3+(N-40)/6:40/3+40/6+(N-80)/8;
    const f=x=>'約'+fmt(x,1)+'万人';
    return mkq('政治',`有権者が${N}万人の市で、議会の解散請求に必要な署名は最低何人?`,f(need),[f(N/3),f(N/50),f(N/6),f(N/8),f(need+N/50)],`40万人以下は3分の1、40万人超80万人以下の部分は6分の1、80万人超の部分は8分の1。合計${fmt(need,1)}万人。条例の制定なら50分の1(${fmt(N/50,1)}万人)。`);
  },
  ()=>{ // 解散→総選挙の期限/特別会
    const d0=new Date(2027,rI(3,8),rI(1,28));const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
    const f=d=>(d.getMonth()+1)+'月'+d.getDate()+'日';
    if(Math.random()<.5)return mkq('政治',`衆議院が${f(d0)}に解散された。総選挙は遅くとも何月何日までに行われる?`,f(add(d0,40)),[f(add(d0,30)),f(add(d0,10)),f(add(d0,60)),f(add(d0,20))],`解散の日から40日以内。${f(d0)}+40日=${f(add(d0,40))}。`);
    return mkq('政治',`衆議院の総選挙が${f(d0)}に行われた。特別会(特別国会)は遅くとも何月何日までに召集される?`,f(add(d0,30)),[f(add(d0,40)),f(add(d0,10)),f(add(d0,60)),f(add(d0,20))],`総選挙の日から30日以内に特別会を召集する。`);
  }],
 経済:[
  ()=>{ // 債券利回り
    const c=rI(1,4),p=rI(90,99),y=(100+c-p)/p*100;
    return mkq('経済',`額面100万円・利率${c}%・1年満期の債券を${p}万円で買った。利回りは約?`,'約'+fmt(y)+'%',['約'+fmt((100+c-p)/100*100)+'%','約'+c+'.0%','約'+fmt((100-p)/p*100)+'%','約'+fmt((100+c)/p*100)+'%'],`(額面+利子−買値)÷買値=(100+${c}−${p})÷${p}≒${fmt(y)}%。分母は買った値段。`);
  },
  ()=>{ // 信用創造
    const rr=pickOf([5,10,20,25]),D=pickOf([500,1000,2000]);const tot=D*100/rr;
    return mkq('経済',`預金準備率${rr}%。最初の預金${man(D)}から、信用創造で生まれる預金の総額は最大いくら?`,man(tot),[man(tot-D),man(D*rr/100),man(Math.round(D*100/(100-rr))),man(tot+D)],`預金総額=最初の預金÷預金準備率=${D}÷${rr/100}=${tot}万円。貸出の総額は${man(tot-D)}。`);
  },
  ()=>{ // 乗数効果
    const c=pickOf([0.5,0.6,0.75,0.8,0.9]),dI=pickOf([4,10,20]);const m=1/(1-c),y=dI*m;
    return mkq('経済',`限界消費性向が${c}のとき、投資が${dI}兆円増えると、乗数効果でGDPは何兆円増える?`,fmt(y)+'兆円',[fmt(dI*c)+'兆円',fmt(dI/c)+'兆円',fmt(dI*(1-c))+'兆円',fmt(dI*(1+c))+'兆円'],`乗数=1÷(1−${c})=${fmt(m)}倍。${dI}×${fmt(m)}=${fmt(y)}兆円。`);
  },
  ()=>{ // 超過累進課税
    const [a,b]=pickOf([[200,500],[300,700],[400,800]]),[r1,r2,r3]=pickOf([[5,10,20],[10,20,30],[10,20,40]]);
    const y=b+pickOf([100,200,300]);const tax=a*r1/100+(b-a)*r2/100+(y-b)*r3/100;
    return mkq('経済',`課税所得${a}万円まで${r1}%、${a}万円超${b}万円まで${r2}%、${b}万円超${r3}%(超過累進課税)。課税所得${y}万円の税額は?`,fmt(tax,1)+'万円',[fmt(y*r3/100,1)+'万円',fmt(y*r2/100,1)+'万円',fmt(a*r1/100+(y-a)*r2/100,1)+'万円',fmt(tax+(b-a)*(r3-r2)/100,1)+'万円'],`${a}×${r1}%+${b-a}×${r2}%+${y-b}×${r3}%=${fmt(tax,1)}万円。全体に最高税率をかけない。`);
  },
  ()=>{ // 実質成長率の近似
    const n=rI(2,6),p=rI(0,4);
    return mkq('経済',`名目GDP成長率が${n}%、物価上昇率が${p}%のとき、実質経済成長率は約?`,'約'+(n-p)+'%',['約'+(n+p)+'%','約'+(p-n)+'%','約'+n*p+'%','約'+(n-p+1)+'%','約'+(n+p+2)+'%'],`実質成長率≒名目成長率−物価上昇率=${n}−${p}=${n-p}。`);
  },
  ()=>{ // エンゲル係数
    const c=rI(20,40)*10,fd=rI(4,10)*5;
    return mkq('経済',`消費支出が月${c/10}万円、うち食料費が${fd/10}万円。エンゲル係数は?`,fmt(fd/c*100)+'%',[fmt(fd/(c-fd)*100)+'%',fmt(fd/10)+'%',fmt((c-fd)/c*100)+'%',fmt(fd/(c+fd)*100)+'%'],`エンゲル係数=食料費÷消費支出=${fd/10}÷${c/10}。`);
  },
  ()=>{ // 基礎的財政収支
    const g=rI(9,12)*10,d=rI(1,3)*10,t=rI(6,9)*10;const pb=t-(g-d);
    const s=x=>(x>0?'+':x<0?'−':'')+Math.abs(x)+'兆円';
    return mkq('経済',`歳出が${g}兆円(国債費${d}兆円を含む)、税収等が${t}兆円。基礎的財政収支(プライマリーバランス)は?`,s(pb),[s(t-g),s(t-d),s(t+d-g),s(t-g-d)],`税収等−(歳出−国債費)=${t}−(${g}−${d})=${pb}。国債費は除いて考える。`);
  }],
 国際:[
  ()=>{ // 為替と輸出品のドル価格
    const e0=pickOf([100,110,120]),e1=pickOf([80,90,125,150]);const b=pickOf([100,200]);const P=b*e0;const af=P/e1;
    const dir=e1<e0?'円高':'円安',od=e1<e0?'円安':'円高',B=fmt(b,0),A=fmt(af,1);
    const ans=`${dir}になり、ドル価格は${B}ドルから${A}ドルになる`;
    return mkq('国際',`1ドル=${e0}円が1ドル=${e1}円になった。日本で${P.toLocaleString()}円の製品をアメリカで売るとき(他は不変)、正しいのは?`,ans,[`${od}になり、ドル価格は${B}ドルから${A}ドルになる`,`${dir}になり、ドル価格は${A}ドルから${B}ドルになる`,`${od}になり、ドル価格は${A}ドルから${B}ドルになる`],`1ドルが${e0}円→${e1}円:${dir}。ドル価格=円価格÷為替=${P}÷${e0}=${B}ドル→${P}÷${e1}=${A}ドル。`);
  },
  ()=>{ // 経常収支
    const a=rI(-6,12),b=rI(-6,6),c=rI(0,15),d=rI(-5,1);const s=a+b+c+d;
    const f=x=>(x>0?'+':x<0?'−':'±')+Math.abs(x)+'兆円';
    return mkq('国際',`貿易収支${f(a)}、サービス収支${f(b)}、第一次所得収支${f(c)}、第二次所得収支${f(d)}。経常収支は?`,f(s),[f(a+b+c),f(a+c+d),f(a+b+d),f(a+c),f(s+c)],`4つを符号つきで足す:${a}+${b}+${c}+${d}=${s}。`);
  },
  ()=>{ // 比較生産費
    const a1=rI(1,6),a2=rI(1,6),b1=rI(1,6),b2=rI(1,6);
    if(a1*b2===a2*b1)return null;
    const aWheat=a1/a2<b1/b2;
    const ans=aWheat?'A国は小麦、B国は布':'A国は布、B国は小麦';
    return mkq('国際',`A国は小麦1単位に${a1}人、布1単位に${a2}人の労働が必要。B国は小麦に${b1}人、布に${b2}人。比較生産費説で最も得な特化は?`,ans,[aWheat?'A国は布、B国は小麦':'A国は小麦、B国は布','A国が両方、B国は何も作らない','B国が両方、A国は何も作らない'],`小麦を1単位作るのに手放す布の量(機会費用):A国${fmt(a1/a2,2)}、B国${fmt(b1/b2,2)}。小さい国がその財に比較優位。`);
  }],
 融合:[
  ()=>{ // 従属人口指数
    const y=rI(10,20)*100,w=rI(60,80)*100,o=rI(25,40)*100;
    const dep=(y+o)/w*100;
    return mkq('融合',`年少人口${y}万人、生産年齢人口${w}万人、老年人口${o}万人。従属人口指数は?`,fmt(dep)+'%',[fmt(o/w*100)+'%',fmt(o/(y+w+o)*100)+'%',fmt(y/w*100)+'%',fmt((y+o)/(y+w+o)*100)+'%'],`従属人口指数=(年少+老年)÷生産年齢×100=(${y}+${o})÷${w}。老年だけなら老年人口指数。`);
  }]
};
GENS.経済.push(
()=>{const n=rI(50,65)*10,d=pickOf([80,90,110,120,125]),r=n/d*100;return mkq('経済',`名目GDPが${n}兆円、GDPデフレーター（基準年＝100）が${d}。実質GDPは?`,fmt(r)+'兆円',[fmt(n*d/100)+'兆円',n+'兆円',fmt(n-d)+'兆円',fmt(n+d)+'兆円'],`実質＝名目÷デフレーター×100＝${n}÷${d}×100＝${fmt(r)}。`)},
()=>{const p=rI(10,20)*10,dp=pickOf([5,10,20]),e=pickOf([0.5,1.5,2,3]),q=rI(2,8)*100,nq=q*(1-dp*e/100);return mkq('経済',`${p}円の商品を${dp}%値上げしたら、需要量が${q}個から${fmt(nq)}個に減った。需要の価格弾力性は?`,fmt(e),[fmt(1/e,2),fmt(e*2),fmt(dp*e),fmt(e+1)],`需要量の変化率${fmt(dp*e)}%÷価格の変化率${dp}%＝${e}。1より${e>1?'大きいので弾力的（値上げで売上は減る）':'小さいので非弾力的（値上げで売上は増える）'}。`)},
()=>{const a=rI(5,12)*1000,d=pickOf([1000,2000,3000]),l=rI(2,4)*1000,k=pickOf([0,1,2]);const t=['銀行から'+d+'万円を借りて、設備を買った','株式を発行して'+d+'万円を集め、預金した','預金'+d+'万円で、借入金を返した'][k];const na=[a+d,a+d,a-d][k],nl=[l+d,l,l-d][k];const f=(x,y)=>`資産${x}万円・負債${y}万円・純資産${x-y}万円`;return mkq('経済',`資産${a}万円、負債${l}万円の企業が、${t}。貸借対照表は?`,f(na,nl),[f(na,l),f(a,l+d),f(a+d,l+d),f(a+d,l),f(a-d,l),f(a,l)],`もとの純資産は${a-l}万円。${['資産と負債が同じ額だけ増え、純資産は変わらない。','返済のいらない資金なので、資産と純資産が増える。','資産と負債が同じ額だけ減り、純資産は変わらない。'][k]}`)},
()=>{const w=rI(60,70)*100,u=rI(12,40)*10,n=rI(38,45)*100;return mkq('経済',`15歳以上の就業者${w}万人、完全失業者${u}万人、非労働力人口${n}万人。完全失業率は?`,fmt(u/(w+u)*100,2)+'%',[fmt(u/w*100,2)+'%',fmt(u/(w+u+n)*100,2)+'%',fmt((u+n)/(w+u+n)*100,2)+'%',fmt(u/n*100,2)+'%'],`分母は労働力人口（就業者＋完全失業者）＝${w+u}万人。非労働力人口は入れない。`)},
()=>{const s=rI(10,40),i=rI(5,30),g=rI(-5,25);const x=s-i-g,f=v=>v>0?v+'兆円の黒字':v<0?-v+'兆円の赤字':'つり合っている';return mkq('経済',`民間の貯蓄が${s+100}兆円、投資が${i+100}兆円、財政が${g>=0?g+'兆円の赤字':-g+'兆円の黒字'}。経常収支は（ほかの項目は考えない）?`,f(x),[f(-x),f(s-i+g),f(s-i),f(g)],`（貯蓄−投資）＝財政赤字＋経常黒字。${s-i}＝${g}＋経常黒字 なので、${x}兆円。`)}
);
GENS.国際.push(
()=>{const y=rI(9,16)*10,d=rI(3,8),jp=pickOf([80,90,100,110,120])*d,ppp=jp/d;if(ppp===y)return null;const lo=y>ppp;return mkq('国際',`同じ商品が、日本で${jp}円、アメリカで${d}ドル。実際のレートは1ドル＝${y}円。購買力平価と、円の評価は?`,`1ドル＝${ppp}円で、円は${lo?'過小':'過大'}評価`,[`1ドル＝${ppp}円で、円は${lo?'過大':'過小'}評価`,`1ドル＝${fmt(y*ppp/100)}円で、円は${lo?'過小':'過大'}評価`,`1ドル＝${fmt(d*y/10)}円で、円は${lo?'過大':'過小'}評価`],`購買力平価＝${jp}÷${d}＝${ppp}円。実際の${y}円は、それより${lo?'円安なので、円は実力より安い（過小評価）':'円高なので、円は実力より高い（過大評価）'}。`)},
()=>{const p=rI(8,15)*10,t=pickOf([10,20,30]),D0=rI(7,10)*100,S0=rI(1,3)*100,k=pickOf([5,10]);const D1=D0-t*k,S1=S0+t*k;if(D1-S1<=0)return null;return mkq('国際',`国際価格${p}円で自由に輸入すると、国内の需要は${D0}個、国内の供給は${S0}個。1個${t}円の関税をかけると、需要は${D1}個、供給は${S1}個になった。関税収入は?`,((D1-S1)*t).toLocaleString()+'円',[((D0-S0)*t).toLocaleString()+'円',(D1*t).toLocaleString()+'円',(S1*t).toLocaleString()+'円',((D1-S1)*(p+t)).toLocaleString()+'円'],`関税をかけた後の輸入量＝${D1}−${S1}＝${D1-S1}個。${D1-S1}×${t}円。関税の前の輸入量を使わない。`)}
);
GENS.公共.push(()=>{const y=rI(20,60)*20,n=pickOf([1,4,9]),r=Math.sqrt(n);if(n===1)return null;return mkq('公共',`可処分所得が${y}万円の${n}人世帯の、等価可処分所得は?`,fmt(y/r)+'万円',[fmt(y/n)+'万円',y+'万円',fmt(y/(n-1))+'万円',fmt(y*r/n/2)+'万円'],`世帯人数の平方根で割る。${y}÷√${n}＝${y}÷${r}＝${fmt(y/r)}。`)});
GENS.政治.push(
()=>{const [n,h]=pickOf([[465,'衆議院'],[248,'参議院']]),ab=rI(0,12),p=n-ab;const need=Math.ceil(p*2/3),all=Math.ceil(n*2/3);const k=h==='衆議院'&&Math.random()<.5;return k?mkq('政治',`衆議院（定数465、欠員なし）で${ab}人が欠席した。参議院が否決した法律案の再可決に必要な、最も少ない人数は?`,need+'人',[all+'人',Math.floor(p/2)+1+'人',Math.floor(n/2)+1+'人',Math.ceil(p*3/4)+'人'],`出席議員${p}人の3分の2以上。${p}×2÷3＝${fmt(p*2/3,2)} なので${need}人。`):mkq('政治',`${h}（定数${n}、欠員なし）で${ab}人が欠席した。憲法改正の発議に必要な、この議院での賛成の最少人数は?`,all+'人',[need+'人',Math.floor(p/2)+1+'人',Math.floor(n/2)+1+'人',Math.ceil(n*3/4)+'人'],`憲法改正は「総議員」の3分の2以上なので、欠席者も母数に入る。${n}×2÷3＝${fmt(n*2/3,2)}→${all}人。`)},
()=>{const w=rI(70,120)*1000,l=Math.round(w*rI(60,97)/100/1000)*1000,o=rI(10,40)*1000;return mkq('政治',`小選挙区で、当選者が${w.toLocaleString()}票、落選したX候補が${l.toLocaleString()}票、ほかの候補が合計${o.toLocaleString()}票。Xの惜敗率は約?`,fmt(l/w*100)+'%',[fmt(l/(w+l+o)*100)+'%',fmt((w-l)/w*100)+'%',fmt(l/(w+l)*100)+'%',fmt(w/(w+l+o)*100)+'%'],`惜敗率＝自分の得票÷当選者の得票＝${l}÷${w}。`)}
);
GENS.融合.push(
()=>{const a=rI(20,90)*10,b=pickOf([-30,-25,-20,-15,10,20,25]),c=Math.round(a*(1+b/100)),d=rI(20,90)*10,e2=pickOf([-35,-28,-22,-12,5,15,30]),f=Math.round(d*(1+e2/100));const x=(c-a)/a*100,y=(f-d)/d*100;if(Math.abs(x-y)<3)return null;const s=v=>(v>0?'+':'−')+fmt(Math.abs(v))+'%';const hi=x>y?'A':'B';return mkq('融合',`A県の職員は${a}人から${c}人、B県は${d}人から${f}人になった。変化率の組合せは?`,`A ${s(x)}、B ${s(y)}`,[`A ${s((c-a)/c*100)}、B ${s((f-d)/f*100)}`,`A ${s(y)}、B ${s(x)}`,`A ${s(-x)}、B ${s(-y)}`],`変化率＝（新−旧）÷旧。分母は「もとの値」。`)},
()=>{const g=rI(50,60)*10,i=rI(5,12)*10,r=pickOf([5,10,20,-10]);const k=i*r/100/g*100;return mkq('融合',`GDPが${g}兆円、うち設備投資が${i}兆円。設備投資だけが${r}%変化した。GDPへの寄与度は約?`,fmt(k,2)+'ポイント',[r+'ポイント',fmt(i/g*100,2)+'ポイント',fmt(k*10,2)+'ポイント',fmt(-k,2)+'ポイント'],`項目の増減${fmt(i*r/100)}兆円÷前年の全体${g}兆円。`)}
);
function genCalc(f,n=1){const out=[],used=new Set();let g=0;while(out.length<n&&g++<300){const k=rI(0,GENS[f].length-1);if(used.has(k)&&used.size<GENS[f].length)continue;const q=GENS[f][k]();if(q){used.add(k);out.push(q)}}return out}
function genMix(n){const w=['経済','経済','経済','国際','国際','政治','融合','公共'],out=[];while(out.length<n)out.push(...genCalc(pickOf(w),1));return out}
