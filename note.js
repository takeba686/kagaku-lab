/* 暗記ノート：各ラボの「暗記ノート」から開く。表を赤シートで隠して覚え、表から作る4択で確かめる。
   記録や経験値は残さない（何度でも気軽に回すため）。行は「左|右」で、右が隠れる側・答えになる側 */
window.NOTE=(()=>{let LAB='';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const F=s=>esc(s).replace(/\^\{([^}]*)\}/g,(m,x)=>'<sup>'+x.replace(/-/g,'−')+'</sup>').replace(/_\{([^}]*)\}/g,'<sub>$1</sub>').replace(/\^(\d*)([+-])/g,(m,n,q)=>'<sup>'+n+(q=='-'?'−':'+')+'</sup>').replace(/([A-Za-z)\]])(\d+)/g,'$1<sub>$2</sub>');
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const D={
riron:[
['指示薬','指示薬','変色域と色',`
メチルオレンジ|pH 3.1〜4.4（赤 → 黄）
メチルレッド|pH 4.2〜6.2（赤 → 黄）
ブロモチモールブルー（BTB）|pH 6.0〜7.6（黄 → 青）
フェノールフタレイン|pH 8.0〜9.8（無色 → 赤）
リトマス|pH 4.5〜8.3（赤 → 青）`],
['滴定の指示薬選び','滴定','使う指示薬',`
強酸 × 強塩基|どちらでもよい
酢酸 × NaOH（弱酸 × 強塩基）|フェノールフタレイン
塩酸 × NH3（強酸 × 弱塩基）|メチルオレンジ
Na2CO3 を塩酸で滴定（第1中和点）|フェノールフタレイン
Na2CO3 を塩酸で滴定（第2中和点）|メチルオレンジ
弱酸 × 弱塩基|どちらも使えない（pH の変化がゆるやか）`],
['定数','定数','値',`
アボガドロ定数 N_{A}|6.02×10^{23} /mol
気体定数 R|8.31×10^{3} Pa·L/(mol·K)
ファラデー定数 F|9.65×10^{4} C/mol
水のイオン積 K_{w}（25℃）|1.0×10^{-14} (mol/L)^{2}
標準状態の気体 1 mol の体積|22.4 L
1 atm|1.013×10^{5} Pa
0℃の絶対温度|273 K
水のモル凝固点降下 K_{f}|1.85 K·kg/mol
水のモル沸点上昇 K_{b}|0.515 K·kg/mol`],
['公式','求めるもの','式',`
質量パーセント濃度 w〔%〕からモル濃度|c = 10dw/M（d は g/cm^{3}）
気体の状態方程式|PV = nRT
沸点上昇・凝固点降下|Δt = K·m（m は全粒子の質量モル濃度）
浸透圧|Π = cRT
弱酸の [H^+]|√(cK_{a})
弱酸の電離度|α = √(K_{a}/c)
緩衝液の [H^+]|(c_{酸}/c_{塩})K_{a}
ギブズエネルギー変化|ΔG = ΔH − TΔS
一次反応の半減期|(log_{e} 2)/k
流れた電気量|Q = It`],
['結晶格子','格子','配位数・単位格子内の数・充填率',`
体心立方格子|配位数8・2個・68％
面心立方格子|配位数12・4個・74％
六方最密構造|配位数12・2個（六角柱の1/3）・74％
NaCl 型|配位数6・各イオン4個
CsCl 型|配位数8・各イオン1個
ダイヤモンド|配位数4・8個・34％`],
['結晶の種類','物質','結晶',`
NaCl、MgO（金属 + 非金属）|イオン結晶
NH4Cl（非金属だけの例外）|イオン結晶
ダイヤモンド、Si、SiO2、SiC|共有結合の結晶
I2、ドライアイス、ナフタレン、p-ジクロロベンゼン|分子結晶
Al、Fe、Cu|金属結晶`],
['溶液の性質','場面','考え方',`
ふたを開けて CO2 が出た。はじめの量は？|出た量 + まだ溶けている量
ヘンリーの法則で圧力に比例するもの|溶ける気体の物質量
水溶液の沸点から蒸気圧曲線を読む|沸点上昇度を引いた温度で読む
浸透の向き|純溶媒（うすい側）から溶液（濃い側）へ
浸透圧|浸透を止めるため溶液側に余分に加える圧力
逆浸透|浸透圧より大きい圧力で押し、水だけを出す
NaCl の粒子の数（完全電離）|2倍
CaCl2、Na2SO4 の粒子の数（完全電離）|3倍`],
['コロイド','はたらき・特徴','用語',`
光の通路が明るく見える（光の散乱）|チンダル現象
溶媒分子の衝突で不規則に動く|ブラウン運動
直流電圧をかけると電極へ動く|電気泳動
半透膜でイオンなどを除いて精製する|透析
疎水コロイドが少量の電解質で沈殿する|凝析
親水コロイドが多量の電解質で沈殿する|塩析
疎水コロイドを凝析しにくくする親水コロイド|保護コロイド
液体に固体の粒が散らばる|懸濁液（サスペンション）
液体に液体の粒が散らばる|乳濁液（エマルション）`],
['薄めたときの pH','水溶液と薄め方','pH の変化',`
強酸を10倍に薄める|約1大きくなる
弱酸を10倍に薄める|約0.5大きくなる
強塩基を10倍に薄める|約1小さくなる
弱塩基を10倍に薄める|約0.5小さくなる
緩衝液を薄める|ほとんど変わらない`],
['酸化剤・還元剤','物質（条件）','半反応式',`
MnO4^-（酸性）|MnO4^- + 8H^+ + 5e^- → Mn^2+ + 4H2O
MnO4^-（中性・塩基性）|MnO4^- + 2H2O + 3e^- → MnO2 + 4OH^-
Cr2O7^2-（酸性）|Cr2O7^2- + 14H^+ + 6e^- → 2Cr^3+ + 7H2O
H2O2（酸化剤）|H2O2 + 2H^+ + 2e^- → 2H2O
H2O2（還元剤）|H2O2 → O2 + 2H^+ + 2e^-
(COOH)2|(COOH)2 → 2CO2 + 2H^+ + 2e^-
SO2（還元剤）|SO2 + 2H2O → SO4^2- + 4H^+ + 2e^-
熱濃硫酸|H2SO4 + 2H^+ + 2e^- → SO2 + 2H2O
希硝酸|HNO3 + 3H^+ + 3e^- → NO + 2H2O
濃硝酸|HNO3 + H^+ + e^- → NO2 + H2O
ヨウ化物イオン|2I^- → I2 + 2e^-
鉄(II)イオン|Fe^2+ → Fe^3+ + e^-`],
['電池と電気分解','場所','反応',`
ダニエル電池の負極|Zn → Zn^2+ + 2e^-
ダニエル電池の正極|Cu^2+ + 2e^- → Cu
鉛蓄電池の負極（放電）|Pb + SO4^2- → PbSO4 + 2e^-
鉛蓄電池の正極（放電）|PbO2 + 4H^+ + SO4^2- + 2e^- → PbSO4 + 2H2O
燃料電池（リン酸形）の負極|H2 → 2H^+ + 2e^-
燃料電池（リン酸形）の正極|O2 + 4H^+ + 4e^- → 2H2O
NaCl 水溶液の電気分解・陽極（炭素）|2Cl^- → Cl2 + 2e^-
NaCl 水溶液の電気分解・陰極|2H2O + 2e^- → H2 + 2OH^-
希硫酸の電気分解・陽極（白金）|2H2O → O2 + 4H^+ + 4e^-
CuSO4 水溶液・陽極が銅|Cu → Cu^2+ + 2e^-`]],
muki:[
['炎色反応','元素','炎の色',`
Li|赤
Na|黄
K|赤紫
Ca|橙赤
Sr|深赤（紅）
Ba|黄緑
Cu|青緑`],
['沈殿の色','沈殿','色',`
AgCl|白
AgBr|淡黄
AgI|黄
Ag2O|褐
Ag2CrO4|赤褐（暗赤）
PbCrO4|黄
BaCrO4|黄
BaSO4|白
PbSO4|白
CaCO3|白
Cu(OH)2|青白
Fe(OH)2|緑白
水酸化鉄(III)|赤褐
CuS|黒
ZnS|白
CdS|黄
MnS|淡赤（淡桃）`],
['イオンの色','イオン','水溶液の色',`
Cu^2+|青
Fe^2+|淡緑
Fe^3+|黄褐
Ni^2+|緑
Mn^2+|淡桃（ほぼ無色）
Cr^3+|緑（暗緑）
CrO4^2-|黄
Cr2O7^2-|橙赤
MnO4^-|赤紫
[Cu(NH3)4]^2+|深青
[Ni(NH3)6]^2+|青紫
Fe^3+ に KSCN を加える|血赤`],
['イオン化列と反応性','性質','金属',`
イオン化傾向の大きい順|Li K Ca Na Mg Al Zn Fe Ni Sn Pb (H2) Cu Hg Ag Pt Au
冷水と反応する|Li, K, Ca, Na
熱水と反応する（冷水とはほぼ反応しない）|Mg
高温の水蒸気と反応する|Al, Zn, Fe
水と反応しない|Ni〜Au
希酸と反応して H2 を出す|Li〜Pb（Pb は被膜で止まる）
酸化力のある酸（希硝酸・濃硝酸・熱濃硫酸）にだけ溶ける|Cu, Hg, Ag
王水にだけ溶ける|Pt, Au
濃硝酸で不動態になる|Fe, Ni, Al（Cr, Co も）
常温の空気で内部まで速やかに酸化|Li〜Na
常温では内部まで進まず、加熱で酸化|Mg, Al
強熱で酸化|Zn〜Hg
強熱しても酸化されない|Ag, Pt, Au
自然界に化合物だけで存在|Li〜Pb
自然界に化合物でも単体でも存在|Cu, Hg, Ag
自然界に単体で存在|Pt, Au
溶融塩電解でつくる|Li〜Al
C や CO で還元してつくる|Zn〜Pb
加熱で還元してつくる|Cu, Hg, Ag`],
['錯イオン','錯イオン','形と色',`
[Ag(NH3)2]^+|直線形・無色
[Ag(S2O3)2]^3-|直線形・無色
[Cu(NH3)4]^2+|正方形・深青
[Zn(NH3)4]^2+|正四面体形・無色
[Zn(OH)4]^2-|正四面体形・無色
[Al(OH)4]^-|正四面体形・無色
[Fe(CN)6]^4-|正八面体形・淡黄
[Fe(CN)6]^3-|正八面体形・黄
[Ni(NH3)6]^2+|正八面体形・青紫`],
['鉄イオンの見分け','加えるもの','起こること',`
Fe^2+ に K3[Fe(CN)6]|濃青色沈殿
Fe^2+ に K4[Fe(CN)6]|青白色沈殿
Fe^2+ に KSCN|変化しない
Fe^3+ に K4[Fe(CN)6]|濃青色沈殿
Fe^3+ に K3[Fe(CN)6]|褐色の溶液（沈殿しない）
Fe^3+ に KSCN|血赤色の溶液`],
['ケイ素の化合物の流れ','操作','できるもの',`
SiO2 を NaOH や Na2CO3 と融解|ケイ酸ナトリウム Na2SiO3
Na2SiO3 に水を加えて加熱|水ガラス
水ガラスに塩酸を加える|ケイ酸
ケイ酸を加熱して乾燥|シリカゲル
SiO2 をフッ化水素酸に溶かす|ヘキサフルオロケイ酸 H2SiF6`],
['気体の製法','気体','つくり方',`
H2|亜鉛 ＋ 希硫酸
O2|過酸化水素水 ＋ MnO2（触媒）
Cl2|MnO2 ＋ 濃塩酸（加熱）
HCl|NaCl ＋ 濃硫酸（加熱）
NH3|NH4Cl ＋ Ca(OH)2（加熱）
CO2|CaCO3 ＋ 希塩酸
SO2|Cu ＋ 熱濃硫酸
H2S|FeS ＋ 希硫酸
NO|Cu ＋ 希硝酸
NO2|Cu ＋ 濃硝酸
CO|ギ酸 ＋ 濃硫酸（加熱）
N2|NH4NO2 の加熱`],
['気体の集め方','気体','捕集法',`
H2|水上置換
O2|水上置換
N2|水上置換
NO|水上置換
CO|水上置換
NH3|上方置換
Cl2|下方置換
HCl|下方置換
SO2|下方置換
H2S|下方置換
NO2|下方置換
CO2|下方置換（水上置換も可）`],
['工業的製法','つくるもの','製法と触媒',`
NH3|ハーバー・ボッシュ法（Fe3O4 が主成分の触媒）
HNO3|オストワルト法（Pt 触媒）
H2SO4|接触法（V2O5 触媒）
Na2CO3|アンモニアソーダ法（ソルベー法）
NaOH|イオン交換膜法（食塩水の電気分解）
Al|融解塩電解（Al2O3 ＋ 氷晶石）
Al2O3（ボーキサイトから）|バイヤー法
Cu（粗銅から純銅）|電解精錬
Fe|溶鉱炉で Fe2O3 を CO で還元`]],
yuki:[
['検出反応','反応','わかること',`
銀鏡反応|ホルミル基（-CHO）
フェーリング液の還元|ホルミル基（赤色の Cu2O）
ヨードホルム反応|CH3CO- または CH3CH(OH)-
FeCl3 で呈色|フェノール性の -OH
さらし粉水溶液で赤紫|アニリン
臭素水の脱色|C=C や C≡C
NaHCO3 で CO2 が出る|カルボン酸（炭酸より強い酸）
Na で H2 が出る|-OH や -COOH
アンモニア性 AgNO3 で白色沈殿|末端の C≡C-H
ビウレット反応|ペプチド結合2つ以上
キサントプロテイン反応|ベンゼン環
ニンヒドリン反応|アミノ基
ヨウ素デンプン反応|デンプン（らせん構造）`],
['色','もの','色',`
フェーリング液を還元してできる沈殿|赤（Cu2O）
ヨードホルム|黄
フェノール ＋ FeCl3|紫
サリチル酸 ＋ FeCl3|赤紫
アニリン ＋ さらし粉|赤紫
アニリンブラック|黒
p-ヒドロキシアゾベンゼン|橙赤
ニトロベンゼン|淡黄
ビウレット反応|赤紫
キサントプロテイン反応|黄（塩基性で橙黄）
ニンヒドリン反応|赤紫〜青紫
アミロース ＋ ヨウ素|濃青
アミロペクチン ＋ ヨウ素|赤紫`],
['反応条件','反応','条件',`
エタノールの分子間脱水|濃硫酸・130〜140℃
エタノールの分子内脱水|濃硫酸・160〜170℃
ベンゼンのニトロ化|濃硝酸 ＋ 濃硫酸・約60℃
ベンゼンのスルホン化|濃硫酸・加熱
ベンゼンの塩素置換|Fe（FeCl3）触媒
ベンゼンへの塩素付加|紫外線（光）
メタンの塩素置換|光
ジアゾ化|NaNO2 ＋ 塩酸・氷冷（5℃以下）
ニトロベンゼンの還元|Sn ＋ 濃塩酸
コルベ・シュミット反応|高温・高圧の CO2
エステル化|濃硫酸（触媒）・加熱
アセチレンへの水付加|HgSO4 触媒`],
['名前と示性式','名前','示性式',`
アセトアルデヒド|CH3CHO
ギ酸|HCOOH
アセトン|CH3COCH3
ジエチルエーテル|C2H5OC2H5
酢酸エチル|CH3COOC2H5
エチレングリコール|HOCH2CH2OH
グリセリン|C3H5(OH)3
乳酸|CH3CH(OH)COOH
シュウ酸|(COOH)2
アジピン酸|HOOC(CH2)4COOH
塩化ビニル|CH2=CHCl
アクリロニトリル|CH2=CHCN
酢酸ビニル|CH2=CHOCOCH3
スチレン|C6H5CH=CH2
安息香酸|C6H5COOH
サリチル酸|C6H4(OH)COOH`],
['異性体の数','分子式（条件）','異性体の数',`
C4H10|2
C5H12|3
C6H14|5
C4H8（環状を含む、シス・トランスを区別）|6
C3H8O|3
C4H10O|7
C4H10O のうちアルコール|4
C4H8O2 のうちエステル|4
C8H10 の芳香族化合物|4
C7H8O の芳香族化合物|5`],
['石油の分留','留出する温度','成分と使いみち',`
30℃以下|石油ガス（LPガス）
30〜180℃|ナフサ（ガソリン、化学工業の原料）
180〜250℃|灯油（暖房、ジェット燃料）
250〜350℃|軽油（ディーゼルエンジンの燃料）
350℃以上で残る|重油（船の燃料、潤滑油、アスファルト）`],
['重合の種類','特徴','重合の名前',`
C=C が開いてつながる|付加重合
水などの小さな分子がとれてつながる|縮合重合
環が開いてつながる|開環重合
2種類以上の単量体を混ぜて重合する|共重合`],
['高分子','高分子','原料（単量体）',`
ナイロン66|アジピン酸 ＋ ヘキサメチレンジアミン
ナイロン6|ε-カプロラクタム
ポリエチレンテレフタラート|テレフタル酸 ＋ エチレングリコール
ビニロン|ポリビニルアルコール ＋ ホルムアルデヒド
アクリル繊維|アクリロニトリル
アラミド繊維|p-フェニレンジアミン ＋ テレフタル酸ジクロリド
フェノール樹脂|フェノール ＋ ホルムアルデヒド
尿素樹脂|尿素 ＋ ホルムアルデヒド
天然ゴム|イソプレン
ブタジエンゴム|1,3-ブタジエン
スチレンブタジエンゴム|スチレン ＋ 1,3-ブタジエン
ポリスチレン|スチレン`],
['糖類','糖','構成と還元性',`
グルコース|単糖・還元性あり
フルクトース|単糖・還元性あり
マルトース|グルコース2つ（α-1,4）・還元性あり
セロビオース|グルコース2つ（β-1,4）・還元性あり
スクロース|グルコース ＋ フルクトース・還元性なし
ラクトース|グルコース ＋ ガラクトース・還元性あり
デンプン|α-グルコースが多数・還元性ほぼなし
セルロース|β-グルコースが多数・還元性なし`]]};
const ICON='<svg viewBox="0 0 40 52" aria-hidden="true"><rect x="6" y="6" width="28" height="40" rx="3" fill="var(--cu)"/><rect x="9" y="6" width="3" height="40" fill="#000" opacity=".22"/><rect x="16" y="15" width="13" height="4" rx="1" fill="#fff"/><rect x="16" y="23" width="13" height="5" rx="1" fill="#d9342b"/><rect x="16" y="32" width="9" height="4" rx="1" fill="#fff"/></svg>';
let app,back,S,hide=true;
const $=q=>app.querySelector(q),on=(q,f)=>app.querySelectorAll(q).forEach(b=>b.addEventListener('click',()=>f(b)));
const hud=(t,r='')=>`<header class="hud"><div class="w"><button id="nb">戻る</button><b style="flex:1;min-width:0">${t}</b><b>${r}</b></div></header>`;
const put=h=>{app.innerHTML=h;scrollTo(0,0)};
function menu(){put(hud('暗記ノート')+`<div class="w play nt"><p class="tag" style="margin-bottom:12px">表を見て覚え、赤シートで隠して言えるか確かめる。仕上げに確認テスト。ここでは点も記録もつかない。</p><div class="opts">${S.map((s,i)=>`<button data-s="${i}">${s.t}<small>${s.rows.length}項目</small></button>`).join('')}</div><button class="go" id="all" style="margin-top:16px">全部からテスト（10問）</button></div>`);
$('#nb').onclick=back;on('[data-s]',b=>page(+b.dataset.s));$('#all').onclick=()=>quiz(-1)}
function page(i){const s=S[i];put(hud(s.t)+`<div class="w play nt"><div class="ntc"><button class="sub" id="hd">${hide?'赤シートを外す':'赤シートをかける'}</button><button class="go" id="qz">このページでテスト</button></div>${window.DEEP&&DEEP.hasPage(s.t)?`<button class="deepbtn" data-deeppage="${s.t}">この表の「なぜ？」をくわしく見る（図つき）</button>`:''}<table class="ntb"><thead><tr><th>${F(s.a)}</th><th>${F(s.b)}</th></tr></thead><tbody>${s.rows.map(([a,b])=>`<tr><td>${F(a)}</td><td><button class="ans${hide?' hid':''}">${F(b)}</button></td></tr>`).join('')}</tbody></table><p class="tag">${hide?'赤い部分を押すと、1つずつ答えが見える。':'答えを押すと、そこだけ隠せる。'}</p></div>`);
$('#nb').onclick=menu;$('#hd').onclick=()=>{hide=!hide;page(i)};$('#qz').onclick=()=>quiz(i);on('.ans',b=>b.classList.toggle('hid'))}
function quiz(i){const L=mix((i<0?S.map((_,k)=>k):[i]).flatMap(k=>S[k].rows.map(r=>[k,r]))).slice(0,10);let n=0,ok=0;const miss=[],up=()=>i<0?menu():page(i);
const ask=()=>{if(n>=L.length)return done();const[k,[a,b]]=L[n],s=S[k],o=mix([b,...mix([...new Set(s.rows.map(r=>r[1]))].filter(x=>x!=b)).slice(0,3)]);
 put(hud('確認テスト',`${n+1} / ${L.length}`)+`<div class="w play"><p class="tag">${s.t}</p><p class="q">${F(a)}<br><span style="font-size:16px;font-weight:600">${F(s.b)}は？</span></p><div class="opts">${o.map((t,j)=>`<button data-o="${j}">${F(t)}</button>`).join('')}</div></div>`);$('#nb').onclick=up;
 on('[data-o]',e=>{const y=o[e.dataset.o]==b;app.querySelectorAll('[data-o]').forEach((x,j)=>{x.disabled=true;x.style.opacity=1;if(o[j]==b)x.classList.add('y')});if(y)ok++;else{e.classList.add('n');miss.push([a,b,s.b])}
  const d=document.createElement('section');d.className='sheet'+(y?'':' bad');d.setAttribute('role','status');d.innerHTML=`<div class="w"><h3>${y?'正解':'不正解'}</h3><p class="a">${F(a)}<br><b>${F(b)}</b></p>${window.CHEMDEEP?CHEMDEEP.note(LAB,s.t,F(a)+' → '+F(b)):''}<button class="go" id="nx">${n+1<L.length?'次へ':'結果を見る'}</button></div>`;app.append(d);$('#nx').onclick=()=>{n++;ask()};$('#nx').focus({preventScroll:true})})};
const done=()=>{put(hud('確認テスト')+`<header class="res"><div class="w"><p>${i<0?'暗記ノート全部':S[i].t}</p><h2>${ok} / ${L.length}</h2><p>${ok==L.length?'全問正解。':'間違えたところを、表でもう一度見よう。'}</p></div></header><div class="w" style="max-width:680px;padding-top:20px">${miss.length?`<ul class="miss">${miss.map(([a,b,c])=>`<li>${F(a)}（${F(c)}）<b>${F(b)}</b></li>`).join('')}</ul>`:''}<div class="two"><button class="go" id="ag">もう一度（ほかの問題も出る）</button><button class="sub" id="b2">${i<0?'ノートに戻る':'表に戻る'}</button></div></div>`);
 $('#nb').onclick=menu;$('#ag').onclick=()=>quiz(i);$('#b2').onclick=up};ask()}
const f=(a,k,b)=>{app=a;back=b;LAB=k;S=D[k].map(([t,a,b,r])=>({t,a,b,rows:r.trim().split('\n').map(l=>l.split('|'))}));menu()};
f.icon=ICON;f.data=D;return f})();
