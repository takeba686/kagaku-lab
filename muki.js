// 無機化学ラボ。app はこのラボ専用の <main>。記録は users/<uid>/labs/muki
LABS.muki=app=>{
const scrollTo=(x,y)=>{if(!app.hidden)window.scrollTo(x,y)};
/* ---------- データ ---------- */
// 番号|操作|反応式|条件|メモ
const STAGES=[
['中和','#f06fa8',`
1|塩酸に水酸化ナトリウム水溶液を加える|HCl + NaOH > NaCl + H2O||中和の本体は H^+ + OH^- → H2O。
1b|硫酸に水酸化ナトリウム水溶液を加えて完全に中和する|H2SO4 + 2NaOH > Na2SO4 + 2H2O||硫酸は2価なので NaOH は2倍必要。
2|酢酸水溶液に水酸化ナトリウム水溶液を加える|CH3COOH + NaOH > CH3COONa + H2O||弱酸でも強塩基とは最後まで反応する。
3|水酸化アルミニウムに塩酸を加える|Al(OH)3 + 3HCl > AlCl3 + 3H2O||両性水酸化物なので、酸にも強塩基にも溶ける。
4|水酸化亜鉛に塩酸を加える|Zn(OH)2 + 2HCl > ZnCl2 + 2H2O||Zn(OH)2 も両性水酸化物。
5|シュウ酸に水酸化ナトリウム水溶液を加える|(COOH)2 + 2NaOH > Na2C2O4 + 2H2O||シュウ酸は2価の弱酸。滴定の標準溶液でおなじみ。
6|水酸化カルシウムに塩酸を加える|Ca(OH)2 + 2HCl > CaCl2 + 2H2O||Ca(OH)2 は2価の強塩基。
7|水酸化バリウム水溶液に希硫酸を加える|Ba(OH)2 + H2SO4 > BaSO4 + 2H2O||BaSO4 の白色沈殿ができ、溶液の電気伝導性は中和点で最小になる。
8|アンモニアと塩化水素を空気中で触れさせる|NH3 + HCl > NH4Cl||白煙は NH4Cl の微結晶。水はできない。`],
['金属の酸化物','#b5522b',`
9|酸化ナトリウムを水に加える|Na2O + H2O > 2NaOH||O^2- が水から H^+ を奪って OH^- になる。
10|生石灰（酸化カルシウム）を水に加える|CaO + H2O > Ca(OH)2||大きく発熱する。生成物は消石灰。
11|酸化アルミニウムに塩酸を加える|Al2O3 + 6HCl > 2AlCl3 + 3H2O||両性酸化物。
11b|酸化アルミニウムに希硫酸を加える|Al2O3 + 3H2SO4 > Al2(SO4)3 + 3H2O||Al^3+ と SO4^2- は 2:3 で組む。
12|酸化亜鉛に塩酸を加える|ZnO + 2HCl > ZnCl2 + H2O||両性酸化物。
13|酸化銅(II)に希硫酸を加える|CuO + H2SO4 > CuSO4 + H2O||黒色の固体が溶けて青色の溶液になる。
14|酸化鉄(III)に希塩酸を加える|Fe2O3 + 6HCl > 2FeCl3 + 3H2O||鉄の酸化数は +3 のまま。黄褐色の溶液になる。
15|酸化カルシウムに塩酸を加える|CaO + 2HCl > CaCl2 + H2O||塩基性酸化物と酸の反応。`],
['非金属の酸化物','#e9e4da',`
16|二酸化炭素を水に溶かす|CO2 + H2O = H2CO3||炭酸は2価の弱酸。
17|二酸化硫黄を水に溶かす|SO2 + H2O = H2SO3||できるのは亜硫酸（弱酸）。硫酸ではない。
18|三酸化硫黄を水と反応させる|SO3 + H2O > H2SO4||工業的には濃硫酸に吸収させて発煙硫酸にしてから薄める。
19|十酸化四リンに水を加えて加熱する|P4O10 + 6H2O > 4H3PO4|加熱|リン酸は3価で中程度の強さの酸。
20|二酸化窒素を温水に溶かす|3NO2 + H2O > 2HNO3 + NO||オストワルト法の最終段階。NO は回収して再利用する。
21|二酸化窒素を冷水に溶かす|2NO2 + H2O > HNO3 + HNO2||冷水では亜硝酸が残る。温水なら NO になる。
22|石灰水に二酸化炭素を通じて白濁させる|Ca(OH)2 + CO2 > CaCO3 + H2O||白濁は CaCO3。CO2 の検出に使う。
23|水酸化ナトリウム水溶液に少量の二酸化炭素を通じる|2NaOH + CO2 > Na2CO3 + H2O||NaOH を空気中に放置すると起こる。
24|水酸化カリウム水溶液に二酸化硫黄を通じる|2KOH + SO2 > K2SO3 + H2O||SO2 に対応する塩は亜硫酸塩。
25|水酸化バリウム水溶液に二酸化炭素を通じる|Ba(OH)2 + CO2 > BaCO3 + H2O||BaCO3 の白色沈殿。
26|二酸化ケイ素を水酸化ナトリウムとともに強熱する|2NaOH + SiO2 > Na2SiO3 + H2O|加熱|ケイ酸ナトリウムに水を加えて加熱すると水ガラスになる。
27|酸化カルシウムと二酸化ケイ素を混ぜて加熱する|CaO + SiO2 > CaSiO3|加熱|製鉄で出るスラグの正体。
28|酸化カリウムと三酸化硫黄を反応させる|K2O + SO3 > K2SO4||塩基性酸化物 + 酸性酸化物 → 塩。
29|酸化カルシウムと二酸化炭素を反応させる|CaO + CO2 > CaCO3||石灰石の熱分解の逆反応。`],
['弱酸の遊離','#cfe7f5',`
30|石灰石に塩酸を加える|CaCO3 + 2HCl > CaCl2 + H2O + CO2||炭酸はすぐ分解するので H2O + CO2 と書く。硫酸だと CaSO4 が表面を覆い止まってしまう。
31|硫化鉄(II)に希硫酸を加える|FeS + H2SO4 > FeSO4 + H2S||硫化水素の製法。酸化力のある硝酸は使えない。
32|亜硫酸ナトリウムに希硫酸を加える|Na2SO3 + H2SO4 > Na2SO4 + H2O + SO2||亜硫酸が遊離して分解する。
33|炭酸ナトリウムに十分な希塩酸を加える|Na2CO3 + 2HCl > 2NaCl + H2O + CO2||CO3^2- → HCO3^- → CO2 の二段階で進む。
34|ケイ酸ナトリウム水溶液に塩酸を加える|Na2SiO3 + 2HCl > 2NaCl + H2SiO3||ゲル状のケイ酸を適度に加熱して乾燥させるとシリカゲル。
35|炭酸カルシウムの沈殿に二酸化炭素を通じ続ける|CaCO3 + H2O + CO2 = Ca(HCO3)2||白濁が消える。鍾乳洞ができる反応でもある。
36|リン酸カルシウムに硫酸を作用させ、過リン酸石灰をつくる|Ca3(PO4)2 + 2H2SO4 > 2CaSO4 + Ca(H2PO4)2||水に溶けるリン酸二水素塩にして肥料にする。
36b|アンモニアと二酸化炭素から尿素をつくる|2NH3 + CO2 > (NH2)2CO + H2O|高温高圧|尿素は窒素肥料や樹脂の原料。
37|塩化アンモニウムと水酸化カルシウムを混ぜて加熱する|2NH4Cl + Ca(OH)2 > CaCl2 + 2NH3 + 2H2O|加熱|弱塩基の遊離。水が出るので試験管の口は少し下げる。`],
['酸化剤と還元剤','#8c1764',`
38|硫酸鉄(II)水溶液と硫酸酸性の過マンガン酸カリウム水溶液を混ぜる|2KMnO4 + 10FeSO4 + 8H2SO4 > 2MnSO4 + K2SO4 + 5Fe2(SO4)3 + 8H2O||MnO4^- は5電子、Fe^2+ は1電子。物質量比は 1:5。
39|ヨウ化カリウム水溶液にオゾンを通じる|O3 + 2KI + H2O > I2 + O2 + 2KOH||KOH ができて塩基性になる。
40|過酸化水素水と硫酸酸性の過マンガン酸カリウム水溶液を混ぜる|2KMnO4 + 3H2SO4 + 5H2O2 > 2MnSO4 + K2SO4 + 5O2 + 8H2O||このとき H2O2 は還元剤。比は 2:5。
41|シュウ酸と硫酸酸性の過マンガン酸カリウム水溶液を混ぜる|5(COOH)2 + 2KMnO4 + 3H2SO4 > 2MnSO4 + K2SO4 + 10CO2 + 8H2O||約70℃に温めて滴定する定番。
42|硫酸酸性の過マンガン酸カリウム水溶液に二酸化硫黄を通じる|2KMnO4 + 5SO2 + 2H2O > 2MnSO4 + 2H2SO4 + K2SO4||SO2 は還元剤としてはたらき SO4^2- になる。
43|硫酸酸性で過酸化水素水にヨウ化カリウム水溶液を加える|H2O2 + H2SO4 + 2KI > K2SO4 + I2 + 2H2O||このとき H2O2 は酸化剤。
44|ヨウ素溶液に二酸化硫黄を通じる|I2 + SO2 + 2H2O > H2SO4 + 2HI||ヨウ素の褐色が消える。
45|ヨウ素溶液に硫化水素を通じる|I2 + H2S > S + 2HI||H2S は還元剤。S が生じて濁る。
46|水素化ナトリウムを水に加える|NaH + H2O > NaOH + H2||H^- が H^+ を受け取り H2 になる。`],
['金属と水・酸','#d8dde0',`
47|ナトリウムを水に加える|2Na + 2H2O > 2NaOH + H2||アルカリ金属は常温の水と激しく反応。石油（灯油）中に保存。
48|カルシウムを水に加える|Ca + 2H2O > Ca(OH)2 + H2||Ca, Sr, Ba は常温の水と反応する。
49|マグネシウムを熱水に加える|Mg + 2H2O > Mg(OH)2 + H2|加熱|熱水なら水酸化物ができる。
50|アルミニウムを高温の水蒸気に触れさせる|2Al + 3H2O > Al2O3 + 3H2|加熱|高温なので水酸化物ではなく酸化物になる。
51|鉄を高温の水蒸気と反応させる|3Fe + 4H2O > Fe3O4 + 4H2|加熱|Fe2O3 ではなく Fe3O4（黒さび）。
52|亜鉛に希硫酸を加える|Zn + H2SO4 > ZnSO4 + H2||実験室での水素の製法。
53|アルミニウムに希塩酸を加える|2Al + 6HCl > 2AlCl3 + 3H2||濃硝酸だと不動態になり溶けない。
54|鉄に希塩酸を加える|Fe + 2HCl > FeCl2 + H2||Fe^3+ ではなく Fe^2+ で止まる。`],
['ハロゲンと硫黄','#b4c832',`
55|水素と塩素の混合気体に光を当てる|H2 + Cl2 > 2HCl|光|反応性は F2 > Cl2 > Br2 > I2。F2 は冷暗所でも爆発的。
56|フッ素を水に通じる|2F2 + 2H2O > 4HF + O2||水を酸化して O2 を出すハロゲンはフッ素だけ。
57|ナトリウムと塩素を反応させる|2Na + Cl2 > 2NaCl||激しく反応する。
58|窒素と水素からアンモニアをつくる（ハーバー・ボッシュ法）|N2 + 3H2 = 2NH3|Fe触媒|Fe3O4 を主成分とする触媒を使う。
59|ヨウ化カリウム水溶液に塩素を通じる|2KI + Cl2 > I2 + 2KCl||酸化力 Cl2 > I2。
60|ヨウ化カリウム水溶液に臭素を加える|2KI + Br2 > I2 + 2KBr||酸化力 Br2 > I2。
61|臭化カリウム水溶液に塩素を通じる|2KBr + Cl2 > Br2 + 2KCl||酸化力 Cl2 > Br2。
62|二酸化硫黄と過酸化水素を反応させる|SO2 + H2O2 > H2SO4||SO2 が還元剤、H2O2 が酸化剤。
63|二酸化硫黄と硫化水素を反応させる|SO2 + 2H2S > 3S + 2H2O||SO2 が酸化剤になる例外。火山の噴気孔で硫黄ができる。`],
['銅・銀・塩素','#1f86d6',`
64|銅に希硝酸を加える|3Cu + 8HNO3 > 3Cu(NO3)2 + 4H2O + 2NO||希硝酸 → NO（無色）。係数は 3・8・3・4・2。
65|銅に濃硝酸を加える|Cu + 4HNO3 > Cu(NO3)2 + 2H2O + 2NO2||濃硝酸 → NO2（赤褐色）。
66|銅に濃硫酸を加えて加熱する|Cu + 2H2SO4 > CuSO4 + 2H2O + SO2|加熱|熱濃硫酸は酸化力が強い。
67|銀に希硝酸を加える|3Ag + 4HNO3 > 3AgNO3 + 2H2O + NO||希硝酸なので NO。
68|銀に濃硝酸を加える|Ag + 2HNO3 > AgNO3 + H2O + NO2||濃硝酸なので NO2。
69|銀に濃硫酸を加えて加熱する|2Ag + 2H2SO4 > Ag2SO4 + 2H2O + SO2|加熱|熱濃硫酸 → SO2。
70|酸化マンガン(IV)に濃塩酸を加えて加熱する|MnO2 + 4HCl > MnCl2 + Cl2 + 2H2O|加熱|MnO2 は酸化剤。触媒ではない。
71|高度さらし粉に塩酸を加える|Ca(ClO)2·2H2O + 4HCl > CaCl2 + 2Cl2 + 4H2O||加熱なしで塩素が出る。
71b|さらし粉に塩酸を加える|CaCl(ClO)·H2O + 2HCl > CaCl2 + Cl2 + 2H2O||ClO^- が Cl^- を酸化する。`],
['製錬と還元','#c9642f',`
72|酸化鉄(III)とアルミニウムの粉末を混ぜて点火する|Fe2O3 + 2Al > 2Fe + Al2O3|点火|テルミット反応。融けた鉄が得られ、溶接に使う。
73|酸化鉄(III)を一酸化炭素で還元する|Fe2O3 + 3CO > 2Fe + 3CO2|加熱|溶鉱炉の主反応。
74|酸化銅(II)を水素で還元する|CuO + H2 > Cu + H2O|加熱|黒色から赤色の銅へ。
75|硫化銅(I)に酸素を吹きこみ加熱する|Cu2S + O2 > 2Cu + SO2|加熱|転炉で粗銅を得る。
76|リン酸カルシウム・ケイ砂・コークスを強熱する|Ca3(PO4)2 + 3SiO2 + 5C > 3CaSiO3 + 5CO + 2P|加熱|リンの製法。蒸気を水中に導くと黄リン。
77|二酸化ケイ素をコークスで還元する|SiO2 + 2C > Si + 2CO|加熱|CO2 ではなく CO ができる。
78|酸化亜鉛をコークスで還元する|ZnO + C > Zn + CO|加熱|高温なので CO が主生成物。`],
['酸素との反応','#f2d21b',`
79|ナトリウムを空気中の酸素と反応させ、酸化ナトリウムにする|4Na + O2 > 2Na2O||アルカリ金属は常温ですぐに酸化される。
80|マグネシウムを燃焼させる|2Mg + O2 > 2MgO||強い白色光を出す。
81|アルミニウムを酸素中で燃焼させる|4Al + 3O2 > 2Al2O3||常温では表面に酸化被膜ができる。
82|硫黄を燃焼させる|S + O2 > SO2|加熱|燃焼しても SO3 にはならない。
83|リンを燃焼させる|4P + 5O2 > P4O10||黄リンは自然発火するので水中に保存。
84|メタンを完全燃焼させる|CH4 + 2O2 > CO2 + 2H2O|加熱|アルカンの燃焼は CO2 が n、H2O が n+1。
85|二酸化硫黄を触媒で空気酸化する|2SO2 + O2 = 2SO3|V2O5触媒|接触法の第2段階。
86|硫化水素を完全燃焼させる|2H2S + 3O2 > 2SO2 + 2H2O|加熱|H は H2O、S は SO2 へ。
87|アンモニアを白金触媒で空気酸化する|4NH3 + 5O2 > 4NO + 6H2O|Pt触媒|オストワルト法の第1段階。
88|一酸化窒素を酸素と混ぜる|2NO + O2 > 2NO2||常温ですぐに赤褐色になる。
89|黄鉄鉱を燃焼させる|4FeS2 + 11O2 > 2Fe2O3 + 8SO2|加熱|接触法の原料 SO2 をつくる。
90|硫化亜鉛を燃焼させる|2ZnS + 3O2 > 2ZnO + 2SO2|加熱|亜鉛製錬の第一歩。`],
['自己酸化還元','#9bbf2a',`
91|塩素を水に通じる|Cl2 + H2O = HCl + HClO||HClO に殺菌・漂白作用がある。
92|塩素を水酸化カルシウムに吸収させる|Cl2 + Ca(OH)2 > CaCl(ClO)·H2O||さらし粉の製法。
93|塩素酸カリウムに酸化マンガン(IV)を加えて加熱する|2KClO3 > 2KCl + 3O2|加熱・MnO2|MnO2 は触媒。
94|過酸化水素水に酸化マンガン(IV)を加える|2H2O2 > 2H2O + O2|MnO2|MnO2 は触媒。
95|亜硝酸アンモニウム水溶液を加熱する|NH4NO2 > 2H2O + N2|加熱|実験室での窒素の製法。
96|臭化銀に光を当てる|2AgBr > 2Ag + Br2|光|感光性。写真フィルムに使われた。`],
['揮発性酸と分解','#f39a3d',`
97|塩化ナトリウムに濃硫酸を加えて加熱する|NaCl + H2SO4 > NaHSO4 + HCl|加熱|実験室の加熱では Na2SO4 でなく NaHSO4 で止まる。
98|硝酸ナトリウムに濃硫酸を加えて加熱する|NaNO3 + H2SO4 > NaHSO4 + HNO3|加熱|こちらも NaHSO4。
99|ホタル石に濃硫酸を加えて加熱する|CaF2 + H2SO4 > CaSO4 + 2HF|加熱|フッ化水素の製法。
100|炭酸カルシウムを強熱する|CaCO3 > CaO + CO2|加熱|アンモニアソーダ法の CO2 供給源。
101|炭酸ナトリウムと二酸化ケイ素を混ぜて強熱する|Na2CO3 + SiO2 > Na2SiO3 + CO2|加熱|ガラス製造の基本反応。
102|炭酸水素ナトリウムを加熱する|2NaHCO3 > Na2CO3 + H2O + CO2|加熱|ベーキングパウダーの原理。
103|炭酸水素カルシウム水溶液を加熱する|Ca(HCO3)2 > CaCO3 + H2O + CO2|加熱|鍾乳石や、やかんの湯あか。
104|水酸化アルミニウムを加熱する|2Al(OH)3 > Al2O3 + 3H2O|加熱|バイヤー法でアルミナを得る段階。
105|水酸化銅(II)を加熱する|Cu(OH)2 > CuO + H2O|加熱|青白色 → 黒色。`],
['沈殿','#f7f3ea',`
106|飽和食塩水にアンモニアと二酸化炭素を吹きこむ|NaCl + H2O + NH3 + CO2 > NaHCO3 + NH4Cl||比較的溶けにくい NaHCO3 が沈殿する。
107a|銀イオンを含む水溶液に塩基を加える|2Ag^+ + 2OH^- > Ag2O + H2O||AgOH はすぐ分解して褐色の Ag2O になる。
107b|アルミニウムイオンを含む水溶液に少量の塩基を加える|Al^3+ + 3OH^- > Al(OH)3||白色ゲル状沈殿。
107c|銅(II)イオンを含む水溶液に少量の塩基を加える|Cu^2+ + 2OH^- > Cu(OH)2||青白色沈殿。
108a|銀イオンを含む水溶液に硫化水素を通じる|2Ag^+ + H2S > Ag2S + 2H^+||黒色。酸性でも沈殿する。
108b|銅(II)イオンを含む水溶液に硫化水素を通じる|Cu^2+ + H2S > CuS + 2H^+||黒色。酸性でも沈殿する。
108c|塩基性で鉄(II)イオンを含む水溶液に硫化水素を通じ、硫化物を沈殿させる|Fe^2+ + H2S > FeS + 2H^+||黒色。強酸性では沈殿しない。
108d|塩基性で亜鉛イオンを含む水溶液に硫化水素を通じ、硫化物を沈殿させる|Zn^2+ + H2S > ZnS + 2H^+||白色。強酸性では沈殿しない。
109a|塩化物イオンを含む水溶液に硝酸銀水溶液を加える|Ag^+ + Cl^- > AgCl||白色沈殿。Cl^- の検出。
109c|クロム酸イオンを含む水溶液に硝酸銀水溶液を加える|2Ag^+ + CrO4^2- > Ag2CrO4||暗赤色沈殿。モール法の指示薬。
110b|バリウムイオンを含む水溶液に希硫酸を加える|Ba^2+ + SO4^2- > BaSO4||白色沈殿。酸にも溶けない。
111b|鉛(II)イオンを含む水溶液にクロム酸カリウム水溶液を加える|Pb^2+ + CrO4^2- > PbCrO4||黄色沈殿。
111c|鉛(II)イオンを含む水溶液に希塩酸を加える|Pb^2+ + 2Cl^- > PbCl2||白色沈殿。熱湯には溶ける。`],
['錯イオン','#2340b8',`
112|二酸化ケイ素をフッ化水素酸で溶かす|SiO2 + 6HF > H2SiF6 + 2H2O||フッ化水素酸はポリエチレン容器に保存。
113|亜鉛に水酸化ナトリウム水溶液を加える|Zn + 2NaOH + 2H2O > Na2[Zn(OH)4] + H2||両性金属は強塩基にも溶けて H2 を出す。
114|アルミニウムに水酸化ナトリウム水溶液を加える|2Al + 2NaOH + 6H2O > 2Na[Al(OH)4] + 3H2||Al は3電子、H2 は2電子なので 2:3。
115|酸化アルミニウムに水酸化ナトリウム水溶液を加える|Al2O3 + 2NaOH + 3H2O > 2Na[Al(OH)4]||ボーキサイトの精製（バイヤー法）。
116|酸化亜鉛に水酸化ナトリウム水溶液を加える|ZnO + 2NaOH + H2O > Na2[Zn(OH)4]||両性酸化物。
117|水酸化アルミニウムに水酸化ナトリウム水溶液を加える|Al(OH)3 + NaOH > Na[Al(OH)4]||アンモニア水には溶けない。
118|水酸化亜鉛に水酸化ナトリウム水溶液を加える|Zn(OH)2 + 2NaOH > Na2[Zn(OH)4]||アンモニア水にも溶ける点が Al と違う。
119a|水酸化銅(II)に過剰のアンモニア水を加える|Cu(OH)2 + 4NH3 > [Cu(NH3)4]^2+ + 2OH^-||深青色・正方形。
119b|水酸化亜鉛に過剰のアンモニア水を加える|Zn(OH)2 + 4NH3 > [Zn(NH3)4]^2+ + 2OH^-||無色・正四面体形。
119c|酸化銀に過剰のアンモニア水を加える|Ag2O + H2O + 4NH3 > 2[Ag(NH3)2]^+ + 2OH^-||無色・直線形。
119d|塩化銀に過剰のアンモニア水を加える|AgCl + 2NH3 > [Ag(NH3)2]^+ + Cl^-||AgI はアンモニア水に溶けない。
120|臭化銀にチオ硫酸ナトリウム水溶液を加える|AgBr + 2Na2S2O3 > Na3[Ag(S2O3)2] + NaBr||写真の定着に使われた反応。`],
['一覧にない＋α','#ffc60a',`
x1|塩素を冷たい水酸化ナトリウム水溶液に通じる|Cl2 + 2NaOH > NaCl + NaClO + H2O||次亜塩素酸ナトリウム（塩素系漂白剤）ができる。
x2|塩素系漂白剤と酸性洗剤（塩酸）が混ざる|NaClO + 2HCl > NaCl + H2O + Cl2||「まぜるな危険」の正体は有毒な Cl2。
x3|二酸化ケイ素に気体のフッ化水素を作用させる|SiO2 + 4HF > SiF4 + 2H2O||フッ化水素酸（水溶液）なら H2SiF6 になる。
x4|炭化カルシウムに水を加える|CaC2 + 2H2O > Ca(OH)2 + C2H2||アセチレンの製法。
x5|ヨウ素溶液をチオ硫酸ナトリウム水溶液で滴定する|I2 + 2Na2S2O3 > 2NaI + Na2S4O6||ヨウ素滴定。デンプンの青紫色が消えたら終点。
x6|過酸化水素水と硫酸酸性の二クロム酸カリウム水溶液を混ぜる|K2Cr2O7 + 4H2SO4 + 3H2O2 > K2SO4 + Cr2(SO4)3 + 3O2 + 7H2O||Cr2O7^2-（橙赤）→ Cr^3+（緑）。6電子。
x7|クロム酸カリウム水溶液に希硫酸を加えて酸性にする|2K2CrO4 + H2SO4 > K2Cr2O7 + K2SO4 + H2O||黄 → 橙赤。塩基性にすると戻る。
x8|二酸化窒素を冷やす|2NO2 = N2O4|冷却|赤褐色が薄くなる（N2O4 は無色）。平衡の定番。
x9|硫酸銅(II)水溶液に亜鉛板を入れる|Zn + CuSO4 > ZnSO4 + Cu||イオン化傾向 Zn > Cu。赤色の銅が析出する。
x10|塩化鉄(II)水溶液に塩素を通じる|2FeCl2 + Cl2 > 2FeCl3||淡緑 → 黄褐。
x11|赤熱したコークスに高温の水蒸気を当てる|C + H2O > CO + H2|加熱|生成した混合気体を水性ガスという。
x12|二酸化炭素中でマグネシウムを燃やす|2Mg + CO2 > 2MgO + C|加熱|Mg の火災に CO2 消火器は使えない。
x13|アンモニアを希硫酸に吸収させる|2NH3 + H2SO4 > (NH4)2SO4||硫安（窒素肥料）。逆滴定でも登場。
x14|ギ酸を濃硫酸とともに加熱する|HCOOH > H2O + CO|濃硫酸・加熱|濃硫酸は脱水剤。CO の製法。
x15|酸素中で無声放電を行う|3O2 > 2O3|放電|オゾンの製法。
x16|塩化ナトリウム水溶液を電気分解する|2NaCl + 2H2O > 2NaOH + Cl2 + H2|電気分解|イオン交換膜法。陰極側で NaOH ができる。
x17|水酸化鉄(II)を空気中に放置する|4Fe(OH)2 + O2 + 2H2O > 4Fe(OH)3||緑白 → 赤褐。水酸化鉄(III)は FeO(OH) などの混合物で、ここでは Fe(OH)3 と表す。
x18|塩化鉄(III)水溶液に硫化水素を通じる（酸性）|2FeCl3 + H2S > 2FeCl2 + S + 2HCl||Fe^3+ が還元される。だから系統分析では後で硝酸を加えて戻す。
x19|炭酸水素ナトリウムに塩酸を加える|NaHCO3 + HCl > NaCl + H2O + CO2||胃薬（重曹）のはたらき。`]
];
const HEX={白:'#fbfaf5',黒:'#1d1b1c',黄:'#f7d21e',淡黄:'#f4ecac',黄緑:'#b9d532',赤褐:'#9a3d1c',褐:'#7a4e2a',青白:'#a5d3ea',緑白:'#c3dcc0',暗赤:'#7d1620',深青:'#1b2fa0',青:'#2b8fe0',淡緑:'#b4dfb0',緑:'#2f9a56',黄褐:'#cf8f25',橙赤:'#f0622a',赤紫:'#a0238a',淡桃:'#f3c3c2',灰緑:'#8aa392',赤:'#dd2a2a',深赤:'#b3122c',青緑:'#1fb5a0',濃青:'#152a78',血赤:'#8e0a12',淡青:'#b9e2f7',黒紫:'#2e1636',無:'#e6f2f7',淡紫:'#b9a6df'};
// 物質|種類|色|メモ
const COL=`Fe^2+|s|淡緑|Fe^3+ は黄褐色。
Fe^3+|s|黄褐|Fe^2+ は淡緑色。
Cu^2+|s|青|アンモニア過剰で深青色。
Ni^2+|s|緑|
Cr^3+|s|緑|二クロム酸イオンが還元された後の色。
CrO4^2-|s|黄|酸性にすると橙赤色の Cr2O7^2- へ。
Cr2O7^2-|s|橙赤|塩基性にすると黄色の CrO4^2- へ。
MnO4^-|s|赤紫|還元されて Mn^2+ になるとほぼ無色。
[Cu(NH3)4]^2+|s|深青|正方形の錯イオン。
[Ni(NH3)6]^2+|s|淡紫|正八面体形。
AgCl|p|白|光で分解して黒ずむ。
AgBr|p|淡黄|
AgI|p|黄|アンモニア水には溶けない。
PbCl2|p|白|熱湯に溶ける。
BaSO4|p|白|
CaCO3|p|白|
Al(OH)3|p|白|
Zn(OH)2|p|白|
Fe(OH)2|p|緑白|空気中で赤褐色に変わる。
水酸化鉄(III)|p|赤褐|
Cu(OH)2|p|青白|加熱すると黒色の CuO。
Cr(OH)3|p|灰緑|
BaCrO4|p|黄|
PbCrO4|p|黄|
Ag2CrO4|p|暗赤|モール法の終点の色。
CuS|p|黒|
PbS|p|黒|H2S の検出に使う。
ZnS|p|白|硫化物で白はこれだけと覚える。
CdS|p|黄|
MnS|p|淡桃|
Ag2O|p|褐|
CuO|p|黒|
Cu2O|p|赤|フェーリング液の還元で沈殿する。
MnO2|p|黒|
Fe2O3|p|赤褐|赤さび。
Fe3O4|p|黒|黒さび。
ZnO|p|白|亜鉛華。
Li^+|f|赤|
Na^+|f|黄|
K^+|f|赤紫|
Ca^2+|f|橙赤|
Sr^2+|f|深赤|
Ba^2+|f|黄緑|
Cu^2+|f|青緑|
Cl2|g|黄緑|
NO2|g|赤褐|
O3|g|淡青|
F2|g|淡黄|
Fe^2+ に K3[Fe(CN)6] 水溶液|p|濃青|沈殿を生じる。Fe^3+ なら K4[Fe(CN)6] で濃青色。
Fe^3+ に KSCN 水溶液|s|血赤|沈殿ではなく溶液の色。`.split('\n').map(l=>{const[n,k,c,m]=l.split('|');return{t:'c',id:'c'+k+n,n,k,c,m}});
const KIND={s:'水溶液の色は？',p:'沈殿・固体の色は？',f:'炎色反応の色は？',g:'気体の色は？'};
// 問題|正解|誤|誤|誤|解説
const CH=[['気体',`
水上置換で集める気体の組は？|NO と CO|NO2 と O2|NH3 と H2|Cl2 と N2|水に溶けにくい H2, O2, N2, NO, CO などが水上置換。
上方置換で集める気体は？|NH3|HCl|SO2|NO2|水によく溶け、空気より軽いのはアンモニア。
腐卵臭のある気体は？|H2S|SO2|NH3|O3|SO2 と NH3 は刺激臭、O3 は特異臭。
湿ったヨウ化カリウムデンプン紙を青紫色に変える気体の組は？|Cl2 と O3|NO と CO|NH3 と HCl|H2 と N2|I^- を酸化して I2 にする気体。
塩素の製法で、発生した気体を最初に水に通すのはなぜ？|塩化水素を除くため|水蒸気を除くため|塩素を冷やすため|酸素を除くため|次に濃硫酸で水蒸気を除く。順番が逆だと水蒸気が残る。
塩素の製法で、2本目の洗気びんに入れるものは？|濃硫酸|水|石灰水|水酸化ナトリウム水溶液|乾燥が目的。塩基だと塩素が吸収されてしまう。
濃塩酸を近づけると白煙を生じる気体は？|NH3|H2S|NO|CO2|白煙は NH4Cl。
空気に触れるとすぐ赤褐色になる無色の気体は？|NO|N2|CO|SO2|NO2 になる。だから NO は水上置換で集める。
二酸化硫黄の水溶液に硫化水素を通じると？|硫黄が生じて白く濁る|黒色沈殿を生じる|赤褐色になる|変化しない|SO2 が酸化剤としてはたらく珍しい例。
石灰水に CO2 を通じ続けるとどうなる？|白濁したあと無色透明に戻る|白濁したまま変わらない|青色になる|黒色沈殿に変わる|CaCO3 が Ca(HCO3)2 になって溶ける。
ギ酸から CO をつくるとき、濃硫酸の役割は？|脱水剤|酸化剤|触媒としての塩基|還元剤|HCOOH から H2O を奪う。
過酸化水素から O2 をつくるとき、MnO2 の役割は？|触媒|酸化剤|還元剤|脱水剤|濃塩酸との反応では酸化剤。使い分けが頻出。
酢酸鉛(II)水溶液に通じると黒色沈殿を生じる気体は？|H2S|SO2|HCl|CO2|沈殿は PbS。
水溶液が塩基性を示す気体は？|NH3|NO2|H2S|HCl|高校で扱う塩基性の気体はほぼ NH3 だけ。
NO2 の捕集方法は？|下方置換|水上置換|上方置換|どの方法でもよい|水と反応し、空気より重い。`],
['工業的製法',`
アンモニアソーダ法で、直接の沈殿として得られるものは？|NaHCO3|Na2CO3|NH4Cl|CaCl2|溶解度が比較的小さい NaHCO3 が沈殿し、熱分解して Na2CO3 にする。
アンモニアソーダ法の最終生成物で、ガラスの原料になるものは？|Na2CO3|NaOH|NaHCO3|CaCO3|副生成物は CaCl2。
ハーバー・ボッシュ法を高圧で行う理由は？|平衡での NH3 の収率を上げるため|触媒を活性化するため|反応熱を大きくするため|逆反応を速くするため|気体分子が減る向き（4→2）へ平衡が移動する。
ハーバー・ボッシュ法を高温で行う理由は？|反応速度を大きくするため|収率を上げるため|NH3 を液化するため|触媒を融かすため|発熱反応なので収率だけなら低温が有利。
オストワルト法の触媒は？|白金|酸化バナジウム(V)|四酸化三鉄|酸化マンガン(IV)|NH3 → NO の段階で使う。
接触法の触媒は？|酸化バナジウム(V)|白金|鉄|ニッケル|SO2 → SO3 の段階。
接触法で SO3 を吸収させる液体は？|濃硫酸|水|希硫酸|水酸化ナトリウム水溶液|水に直接入れると発熱で霧状になり吸収しにくい。
オストワルト法の全体の反応で、NH3 1 mol から得られる HNO3 は？|1 mol|2 mol|2/3 mol|1/2 mol|副生する NO を再利用するので NH3 + 2O2 → HNO3 + H2O。
イオン交換膜法で陽イオン交換膜を通過するイオンは？|Na^+|Cl^-|OH^-|どのイオンも通る|陰極側に純度の高い NaOH がたまる。
イオン交換膜法で陰極から発生する気体は？|H2|Cl2|O2|HCl|陽極では Cl2。
アルミニウムの溶融塩電解で氷晶石を加える理由は？|アルミナを低い温度で融かすため|アルミニウムの純度を上げるため|陽極を保護するため|電圧を上げるため|Al2O3 の融点は約2000℃と高い。
Al を水溶液の電気分解で得られない理由は？|水が優先的に還元されるから|Al が水に溶けるから|Al2O3 が沈殿するから|陽極が溶けるから|イオン化傾向が大きい Li〜Al は溶融塩電解で得る。
アルミニウムの原料鉱石は？|ボーキサイト|赤鉄鉱|黄銅鉱|ホタル石|主成分は Al2O3·nH2O。
溶鉱炉で得られる、炭素を約4％含む鉄は？|銑鉄|鋼|ステンレス鋼|純鉄|転炉で炭素を減らすと鋼。
銅の電解精錬で陽極に使うのは？|粗銅|純銅|白金|炭素|陰極が純銅。
銅の電解精錬で、陽極泥に含まれる金属の組は？|Ag と Au|Zn と Fe|Fe と Ni|Zn と Ni|Cu よりイオン化傾向が小さい金属はイオンにならず沈む。Pb は PbSO4 として沈む。
粗銅のおもな原料鉱石は？|黄銅鉱|黄鉄鉱|磁鉄鉱|石灰石|主成分は CuFeS2。
硫黄のかわりに接触法の原料になる鉱石は？|黄鉄鉱 FeS2|赤鉄鉱 Fe2O3|黄銅鉱 CuFeS2|方解石 CaCO3|燃やして SO2 にする。`],
['典型金属',`
アルカリ金属の単体の保存方法は？|石油（灯油）中|水中|エタノール中|空気中の密閉びん|空気中の酸素や水と反応するため。水中に保存するのは黄リン。
アルカリ金属で、原子番号が大きいほど高くなる（大きくなる）のは？|反応性|融点|イオン化エネルギー|融点と反応性の両方|原子半径が大きくなり金属結合は弱くなる。
アルカリ金属の結晶の単位格子は？|体心立方格子|面心立方格子|六方最密構造|ダイヤモンド型|
空気中で水和水を失って粉末になる現象は？|風解|潮解|昇華|融解|Na2CO3·10H2O が代表例。
Mg が Ca や Ba と違う点は？|炎色反応を示さない|2価の陽イオンになる|単体が還元剤になる|炭酸塩が水に溶けにくい|ほかに常温の水と反応しにくい、Mg(OH)2 が難溶、MgSO4 が易溶。
水によく溶ける硫酸塩は？|MgSO4|CaSO4|SrSO4|BaSO4|Ca, Sr, Ba の硫酸塩は難溶。
セッコウ CaSO4·2H2O を約120〜140℃に加熱すると？|焼きセッコウになる|生石灰になる|消石灰になる|大理石になる|水を加えると固まりながら元のセッコウに戻る。
消石灰の化学式は？|Ca(OH)2|CaO|CaCO3|CaSO4|生石灰は CaO、石灰石は CaCO3。
両性金属の組は？|Al, Zn, Sn, Pb|Al, Fe, Cu, Ag|Zn, Mg, Ca, Ba|Sn, Ni, Cr, Fe|「あ（Al）あ（Zn）すん（Sn）なり（Pb）」。
アルミニウム表面に人工的に酸化被膜をつけた製品は？|アルマイト|ジュラルミン|トタン|ブリキ|ジュラルミンは Al に Cu や Mg を加えた合金。
過剰の NaOH 水溶液にも過剰の NH3 水にも溶ける水酸化物は？|Zn(OH)2|Al(OH)3|Cu(OH)2|Fe(OH)2|Al(OH)3 は NaOH だけ、Cu(OH)2 は NH3 だけに溶ける。
熱湯に溶ける沈殿は？|PbCl2|AgCl|PbSO4|BaSO4|AgCl との分離に使う。
鉛が希塩酸や希硫酸にほとんど溶けない理由は？|難溶性の塩が表面を覆うから|イオン化傾向が H2 より小さいから|不動態になるから|酸化力が強いから|PbCl2 や PbSO4 が覆う。不動態は Al, Fe, Ni と濃硝酸。
Sn^2+ の性質は？|還元剤としてはたらく|酸化剤としてはたらく|酸化も還元もされない|強い塩基になる|電子を放出して Sn^4+ になる。`],
['遷移金属',`
Fe^3+ と反応して血赤色の溶液になる試薬は？|KSCN|K3[Fe(CN)6]|K4[Fe(CN)6]|K2CrO4|K4[Fe(CN)6] なら濃青色沈殿。
Fe^2+ の検出に使い、濃青色沈殿を生じる試薬は？|K3[Fe(CN)6]|K4[Fe(CN)6]|KSCN|NH3水|2価の鉄には3価の鉄の錯塩、と交差で覚える。
濃硝酸で不動態になる金属の組は？|Al, Fe, Ni|Cu, Ag, Au|Zn, Sn, Pb|Al, Zn, Mg|緻密な酸化被膜ができる。
トタンは鋼板を何でめっきしたもの？|亜鉛|スズ|クロム|ニッケル|スズならブリキ。傷ついても鉄を守るのはトタン。
黄銅（真ちゅう）は銅と何の合金？|亜鉛|スズ|ニッケル|アルミニウム|青銅はスズ、白銅はニッケル。
青銅（ブロンズ）は銅と何の合金？|スズ|亜鉛|ニッケル|銀|
ステンレス鋼は鉄に何を加えた合金？|Cr と Ni|Cu と Mg|Zn と Sn|Pb と Sn|
銅が湿った空気中で生じる緑色のさびは？|緑青|黒さび|亜鉛華|アルマイト|
[Cu(NH3)4]^2+ の形は？|正方形|正四面体形|直線形|正八面体形|
[Zn(NH3)4]^2+ の形は？|正四面体形|正方形|直線形|正八面体形|同じ4配位でも Cu は正方形。
[Ag(NH3)2]^+ の形は？|直線形|正四面体形|正方形|折れ線形|
[Fe(CN)6]^3- の形は？|正八面体形|正四面体形|正方形|直線形|6配位は正八面体。
[Fe(CN)6]^4- の名称は？|ヘキサシアニド鉄(II)酸イオン|ヘキサシアニド鉄(III)酸イオン|テトラシアニド鉄(II)酸イオン|ヘキサシアニド鉄(II)イオン|陰イオンの錯イオンは「〜酸イオン」。
[Al(OH)4]^- の名称は？|テトラヒドロキシドアルミン酸イオン|テトラアンミンアルミニウムイオン|テトラアクアアルミニウムイオン|ヘキサヒドロキシドアルミン酸イオン|
アンモニア水にもチオ硫酸ナトリウム水溶液にも溶けるのは？|AgCl|AgI|PbCl2|BaSO4|AgI はチオ硫酸ナトリウムには溶けるがアンモニア水には溶けない。
赤鉄鉱の主成分は？|Fe2O3|Fe3O4|FeS2|FeO|磁鉄鉱が Fe3O4、黄鉄鉱が FeS2。
系統分析で、H2S を通じた後に煮沸して硝酸を加えるのはなぜ？|Fe^2+ を Fe^3+ に戻すため|Cu^2+ を沈殿させるため|Al^3+ を錯イオンにするため|溶液を塩基性にするため|煮沸は H2S を追い出すため。`],
['非金属',`
ハロゲンの単体で、常温で液体なのは？|Br2|Cl2|I2|F2|赤褐色の液体。
ハロゲンの酸化力が強い順は？|F2 > Cl2 > Br2 > I2|I2 > Br2 > Cl2 > F2|Cl2 > F2 > Br2 > I2|F2 > Br2 > Cl2 > I2|
ハロゲン化水素で沸点が最も高いのは？|HF|HCl|HBr|HI|分子間に水素結合がはたらくため。
ハロゲン化水素の水溶液で弱酸なのは？|HF|HCl|HBr|HI|HCl < HBr < HI の順に強くなる。
フッ化水素酸の保存容器は？|ポリエチレン容器|ガラスびん|鉄製容器|褐色ガラスびん|ガラスの主成分 SiO2 を溶かす。
水によく溶けるハロゲン化銀は？|AgF|AgCl|AgBr|AgI|
ヨウ素がヨウ化カリウム水溶液に溶けるのは何ができるから？|I3^-|IO3^-|HI|HIO|褐色の三ヨウ化物イオン。
室温で安定な硫黄の同素体は？|斜方硫黄|単斜硫黄|ゴム状硫黄|赤硫黄|塊状で分子式 S8。針状なのが単斜硫黄。
水中に保存するものは？|黄リン|赤リン|ナトリウム|硫黄|自然発火するため。有毒でもある。
マッチの側薬に使われるのは？|赤リン|黄リン|斜方硫黄|十酸化四リン|
過リン酸石灰の成分は？|Ca(H2PO4)2 と CaSO4|Ca3(PO4)2 と CaCO3|CaHPO4 と CaCl2|Ca(OH)2 と H3PO4|
ソーダ石灰ガラスの原料は、ケイ砂・Na2CO3 と何？|CaCO3|ホウ砂|PbO|Al2O3|ホウ砂を使うとホウケイ酸ガラス（耐熱）。
シリカゲルが乾燥剤になる理由は？|多孔質で表面に水を吸着するから|水と反応して酸になるから|水を電気分解するから|潮解するから|
酸化物が酸性酸化物ではない組は？|NO と CO|NO2 と CO2|SO2 と SO3|P4O10 と SiO2|非金属の酸化物でも NO と CO は例外。
強酸であるオキソ酸は？|HClO4|HClO|H2SO3|H3PO4|
同じ Cl のオキソ酸では、酸の強さはどうなる？|O の数が多いほど強い|O の数が少ないほど強い|すべて同じ|H の数で決まる|HClO < HClO2 < HClO3 < HClO4。`],
['冊子で手薄な知識',`
アンモニアの乾燥に使える乾燥剤は？|ソーダ石灰|濃硫酸|十酸化四リン|塩化カルシウム|酸性乾燥剤は中和してしまい、CaCl2 は CaCl2·8NH3 をつくる。
硫化水素の乾燥に濃硫酸が使えない理由は？|H2S が酸化されるから|H2S が溶けるから|H2S が塩基性だから|発熱しないから|濃硫酸の酸化力で S などになる。
濃硫酸を薄めるときの正しい操作は？|水に濃硫酸を少しずつ加える|濃硫酸に水を少しずつ加える|両者を一度に混ぜる|加熱しながら水を加える|溶解熱が大きく、逆にすると沸騰して飛び散る。
スクロースに濃硫酸を加えると黒くなるのは、何の作用？|脱水作用|酸化作用|不揮発性|強酸性|分子から H と O を 2:1 で奪い炭素が残る。
加熱なしで固体と液体を反応させ、気体の発生を止めたり再開したりできる装置は？|キップの装置|リービッヒ冷却器|ソックスレー抽出器|水上置換装置|FeS と希硫酸、石灰石と塩酸など。粉末や加熱が必要な反応には使えない。
貴ガスについて正しいものは？|単原子分子として存在する|二原子分子として存在する|価電子は8個である|空気中に最も多いのは He|価電子は0個とみなす。空気中に最も多い貴ガスは Ar（約0.9％）。
すべての物質の中で沸点が最も低いのは？|He|H2|N2|Ne|約 −269℃。超伝導磁石の冷却に使う。
炭素の同素体で電気をよく通すのは？|黒鉛|ダイヤモンド|フラーレン C60|どれも通さない|4個の価電子のうち3個で結合し、残り1個が層内を動く。
互いに同素体でない組は？|水と過酸化水素|酸素とオゾン|黄リンと赤リン|黒鉛とダイヤモンド|同素体は「同じ元素の単体」どうし。S, C, O, P で覚える。
ケイ素にリンなどを少量加えた半導体は？|n型半導体|p型半導体|真性半導体|超伝導体|15族は電子が余り n 型、13族は正孔ができ p 型。
空気中の水分を吸って自ら溶ける現象は？|潮解|風解|昇華|融解|NaOH や CaCl2 など。
常温で液体の金属は？|Hg|Sn|Na|Pb|多くの金属を溶かして合金（アマルガム）をつくる。
水銀と他の金属との合金は？|アマルガム|はんだ|ニクロム|ジュラルミン|鉄や白金とはつくりにくいので、水銀は鉄の容器に保存できる。
電気伝導性・熱伝導性が最大の金属は？|Ag|Cu|Au|Al|Ag > Cu > Au > Al。展性・延性が最大なのは Au。
電熱線に使うニクロムは何の合金？|Ni と Cr|Ni と Cu|Fe と Cr|Cu と Zn|電気抵抗が大きい。
水の検出に使う塩化コバルト紙の変化は？|青 → 淡赤|淡赤 → 青|白 → 青|黄 → 緑|無水物は青、水和すると淡赤。
白色の無水硫酸銅(II)に水を加えると？|青色になる|緑色になる|黒色になる|変化しない|CuSO4·5H2O に戻る。水の検出に使う。
ミョウバン AlK(SO4)2·12H2O のように、溶かすと成分イオンに分かれる塩は？|複塩|錯塩|塩基性塩|酸性塩|水溶液は Al^3+ の加水分解で弱酸性。
X線撮影の造影剤に使う物質は？|BaSO4|BaCl2|CaSO4|BaCO3|水にも酸にも溶けず、X線を通しにくい。Ba^2+ は有毒なので溶ける塩は使えない。
光触媒として使われる物質は？|TiO2|SiO2|ZnS|Fe3O4|光で有機物などを分解する。白色顔料にもなる。
中性・塩基性で MnO4^- が酸化剤としてはたらくと何になる？|MnO2|Mn^2+|Mn^3+|MnS|強い酸性条件でだけ Mn^2+ まで進む。
クロム酸イオンを酸性にすると？|橙赤色の Cr2O7^2- になる|緑色の Cr^3+ になる|黄色のまま|無色になる|酸化還元ではない（Cr は +6 のまま）。
肥料の三要素は？|N, P, K|N, S, K|C, H, O|Ca, Mg, P|
第3周期の元素の酸化物で、両性なのは？|Al2O3|Na2O|SiO2|MgO|左から塩基性 → 両性 → 酸性。周期表での傾向が問われる。
成層圏のオゾン層が吸収するのは？|紫外線|赤外線|可視光線|電波|温室効果（赤外線の吸収）と混同しない。
遷移元素の特徴として誤っているものは？|族ごとに価電子の数が大きく変わる|複数の酸化数をとる|有色のイオンが多い|触媒になるものが多い|最外殻電子は1個か2個でほぼ一定。だから周期表の横どうしも似る。
鉛蓄電池の正極に使う物質は？|PbO2|Pb|PbSO4|PbO|負極が Pb、電解液が希硫酸。PbO2 は褐色。
ファインセラミックスの説明は？|高純度の原料を精密に焼いた高性能な材料|粘土を低温で焼いた土器|金属どうしを融かし合わせた材料|植物繊維を固めた材料|人工骨、電子部品、刃物など。`]];

// 思考問題  題 / 状況 / ・データ / ? 問い|正解|誤|誤|誤|解説
const CASES=`
#4つの白い粉末
試料 A〜D は NaCl、Na2CO3、NaHCO3、CaCO3 のどれか。すべて白色の粉末で、見た目では区別できない。
・水によく溶けなかったのは C だけ
・塩酸を加えると A、B、C から同じ気体が発生した
・A を加熱すると石灰水を白濁させる気体が出て、残った固体は B と同じ物質だった
?C と D の組は？|C は CaCO3、D は NaCl|C は NaHCO3、D は NaCl|C は CaCO3、D は Na2CO3|C は NaCl、D は CaCO3|難溶なのは CaCO3。塩酸で発泡しない D は炭酸塩でも炭酸水素塩でもない NaCl。
?A は何か？|NaHCO3|Na2CO3|CaCO3|NaCl|熱分解して B（Na2CO3）に変わるのは NaHCO3。Na2CO3 は加熱しても分解しにくい。
?A を 8.4 g とり、完全に熱分解した。固体の質量は何 g 減るか？（H=1, C=12, O=16, Na=23）|3.1 g|2.2 g|4.4 g|6.2 g|NaHCO3 は 0.10 mol。2 mol から H2O と CO2 が1 mol ずつ出るので 0.050×(18+44)=3.1 g。水も逃げることを忘れると 2.2 g になる。
#正体不明の金属
金属 A〜D は Al、Fe、Cu、Zn、Ag のどれか。互いに異なる。
・希塩酸に溶けたのは B、C、D
・濃硝酸に溶けたのは A と D。A の溶液は青色になった
・水酸化ナトリウム水溶液に溶けたのは B と D
?B は何か？|Al|Zn|Fe|Ag|希塩酸にも NaOH にも溶ける両性金属は Al と Zn。濃硝酸に溶けないのは不動態になる Al。
?C は何か？|Fe|Al|Zn|Cu|希塩酸に溶け、濃硝酸では不動態、塩基には溶けない。
?A と B の混合粉末 10.0 g に十分な希塩酸を加えると、標準状態で 6.72 L の H2 が発生した。A の質量の割合は？（Al=27, Cu=64）|46％|54％|27％|73％|反応するのは Al だけ。H2 0.300 mol に対して Al は 0.200 mol で 5.4 g。残り 4.6 g が Cu。
#手順を飛ばした系統分析
Ag^+、Cu^2+、Fe^3+、Zn^2+ を含む水溶液を系統分析する。まず希塩酸を加えてろ過し、ろ液に H2S を通じて、もう一度ろ過した。このろ液を P とする。
?ろ液 P に残っている金属イオンは？|Fe^2+ と Zn^2+|Fe^3+ と Zn^2+|Cu^2+ と Zn^2+|Zn^2+ だけ|AgCl と CuS が除かれる。Fe^3+ は H2S に還元されて Fe^2+ になっている。
?P の煮沸を忘れ、そのまま過剰のアンモニア水を加えた。何が起こるか？|FeS と ZnS が一緒に沈殿する|水酸化鉄(III)だけが沈殿する|何も沈殿しない|CuS が沈殿する|残った H2S が塩基性で S^2- を増やし、本来は錯イオンとしてろ液に残す Zn^2+ まで沈殿してしまう。
?煮沸はしたが硝酸を加え忘れ、過剰のアンモニア水を加えた。沈殿の色は？|緑白色|赤褐色|黒色|深青色|Fe^2+ のままなので Fe(OH)2 ができる。硝酸は Fe^3+ に戻し、より溶けにくい水酸化鉄(III)として確実に分けるために使う。
#消える沈殿、変わる沈殿
白色沈殿 X、Y、Z は AgCl、Al(OH)3、Zn(OH)2 のどれか。
・過剰のアンモニア水に溶けたのは X と Y
・過剰の水酸化ナトリウム水溶液に溶けたのは Y と Z
?3つの正体は？|X は AgCl、Y は Zn(OH)2、Z は Al(OH)3|X は Zn(OH)2、Y は AgCl、Z は Al(OH)3|X は Al(OH)3、Y は Zn(OH)2、Z は AgCl|X は AgCl、Y は Al(OH)3、Z は Zn(OH)2|両方に溶けるのが Zn(OH)2、NaOH だけが Al(OH)3、アンモニアだけが AgCl。
?X をアンモニア水に溶かした無色の溶液に、十分な希硝酸を加えると？|再び白色沈殿が生じる|無色のまま変化しない|褐色沈殿が生じる|気体が激しく発生する|NH3 が NH4^+ になって配位できなくなり、錯イオンが壊れて Ag^+ と Cl^- が AgCl に戻る。
?Z が NaOH 水溶液に溶けた溶液に、CO2 を十分に通じると？|Al(OH)3 が沈殿する|Al2O3 が沈殿する|Al^3+ になり溶けたまま|変化しない|弱酸が OH^- を中和するので Al(OH)3 に戻る。CO2 は弱酸なので Al^3+ までは進まない。
#混合気体を分析する
H2、CO、N2 だけからなる混合気体を、加熱した十分量の CuO に通した。出てきた気体を、塩化カルシウム管、ソーダ石灰管の順に通した。
・塩化カルシウム管は 1.8 g 増えた
・ソーダ石灰管は 8.8 g 増えた
?加熱した CuO を通った直後の気体に含まれるのは？|H2O、CO2、N2|H2O、CO、N2|H2、CO2、N2|H2O、CO2、NO|H2 と CO は CuO に酸化される。N2 は変化しない。
?もとの気体の H2 と CO の物質量比は？（H=1, C=12, O=16）|1：2|2：1|1：1|9：44|H2O は 1.8/18=0.10 mol、CO2 は 8.8/44=0.20 mol。それぞれ H2、CO と同じ物質量。
?2本の管の順番を逆にしてはいけない理由は？|ソーダ石灰が水と CO2 を両方吸収するから|塩化カルシウムが CO2 と反応するから|ソーダ石灰が N2 を吸収するから|塩化カルシウムが先に融けるから|先にソーダ石灰に通すと、水と CO2 の質量を分けて求められない。
#色が動く平衡
クロム酸イオンと二クロム酸イオンは、水溶液中で次の平衡にある。
・2CrO4^2- + 2H^+ ⇄ Cr2O7^2- + H2O
・BaCrO4 は水に溶けにくいが、BaCr2O7 は溶けやすい
?二クロム酸カリウム水溶液に塩化バリウム水溶液を加えると？|黄色沈殿が生じる|橙赤色沈殿が生じる|白色沈殿が生じる|沈殿は生じない|わずかにある CrO4^2- が BaCrO4 として除かれ、平衡が左へ動き続ける。
?このとき水溶液の pH はどうなる？|小さくなる|大きくなる|変わらない|いったん上がり元に戻る|平衡が左へ動くと H^+ が生じる。まとめると Cr2O7^2- + 2Ba^2+ + H2O → 2BaCrO4 + 2H^+。
?BaCrO4 と BaSO4 の沈殿に、それぞれ十分な希塩酸を加えると？|BaCrO4 だけが溶ける|BaSO4 だけが溶ける|両方とも溶ける|両方とも溶けない|H^+ で CrO4^2- が Cr2O7^2- に変わって減るので BaCrO4 は溶ける。強酸由来の SO4^2- は H^+ でほとんど減らない。
#粗銅に隠れた銀
不純物として Ni と Ag だけを含む粗銅を陽極、純銅を陰極にして、硫酸銅(II)水溶液中で電解精錬した。Cu=64、Ni=59 とする。
・陰極は 64.0 g 増えた
・陽極は 64.5 g 減った（陽極泥は陽極から離れて沈む）
・水溶液中の Cu^2+ は 0.0200 mol 減った
?流れた電子は何 mol か？|2.00 mol|1.00 mol|1.98 mol|4.00 mol|陰極で Cu が 1.00 mol 析出した。1 mol あたり電子2 mol。
?陽極から溶け出した Ni は何 mol か？|0.0200 mol|0.0400 mol|0.0100 mol|0.980 mol|電子 2.00 mol 分は Cu と Ni が合計 1.00 mol 溶けてまかなう。Cu^2+ が減った分だけ、Cu のかわりに Ni が溶けている。
?陽極泥の質量は何 g か？|0.60 g|0.50 g|1.18 g|1.78 g|溶けたのは Cu 0.980 mol（62.72 g）と Ni 0.0200 mol（1.18 g）で計 63.90 g。64.5 − 63.9 = 0.60 g が Ag。
#青い結晶を加熱する
硫酸銅(II)五水和物 CuSO4·5H2O の結晶 2.50 g をゆっくり加熱し、質量の変化を調べた。式量は CuSO4=160、H2O=18、CuO=80。
・温度を上げると、2.14 g、1.78 g、1.60 g で順に一定になった
・さらに強熱すると 0.80 g の黒色固体になった
?1.78 g のときの固体は？|CuSO4·H2O|CuSO4·3H2O|CuSO4·2H2O|CuSO4|結晶は 0.0100 mol。減った 0.72 g は水 0.0400 mol なので、1つあたり4分子が抜けて1分子が残る。
?1.60 g の固体に水を1滴落とすと？|白色から青色に変わる|青色から白色に変わる|黒色から青色に変わる|変化しない|無水物 CuSO4 は白色。水和して青色に戻るので水の検出に使える。
?0.80 g の黒色固体になるとき、CuSO4 1 mol から失われる原子団は？|SO3 にあたる分|SO4 にあたる分|H2O にあたる分|O2 にあたる分|0.80 g は CuO 0.0100 mol。160 − 80 = 80 は SO3 の式量。高温では SO2 と O2 に分かれて出る割合が増える。
#ハロゲン A・B・C
A、B、C は Cl、Br、I のどれか。
・NaC 水溶液に単体 B2 を加えると、溶液が褐色になった
・NaA 水溶液に単体 B2 を加えても、反応は起こらなかった
?酸化力の強い順は？|A2 > B2 > C2|C2 > B2 > A2|B2 > A2 > C2|A2 > C2 > B2|B2 は C^- から電子を奪えるが、A^- からは奪えない。
?AgA、AgB、AgC のうち、アンモニア水に最も溶けにくいのは？|AgC|AgA|AgB|どれも同じ|A=Cl、B=Br、C=I。AgI は溶解度積がとても小さく、アンモニア水には溶けない。
?HA、HB、HC に HF を加えた4つを、沸点の高い順に並べると？|HF > HC > HB > HA|HC > HB > HA > HF|HF > HA > HB > HC|HA > HB > HC > HF|HF は水素結合で飛び抜けて高い。残りは分子量が大きいほどファンデルワールス力が強く、HI > HBr > HCl。
#第3周期の酸化物
第3周期の元素の酸化物 A〜D は Na2O、Al2O3、SiO2、SO3 のどれか。
・A と C は水と反応し、A の水溶液は強塩基性、C の水溶液は強酸性を示した
・B は水に溶けないが、塩酸にも NaOH 水溶液にも溶けた
・D は水にも塩酸にも溶けなかった
?B と D の組は？|B は Al2O3、D は SiO2|B は SiO2、D は Al2O3|B は Al2O3、D は SO3|B は Na2O、D は SiO2|B は両性酸化物。D は酸性酸化物だが、共有結合の結晶なので水に溶けない。
?A と C を直接反応させると何ができる？|Na2SO4|Na2SO3|NaHSO4|Na2S2O3|塩基性酸化物と酸性酸化物から塩ができる。SO3 に対応するのは硫酸。
?D を溶かす方法として正しいものは？|フッ化水素酸を加える|濃硝酸を加えて加熱する|王水を加える|アンモニア水を加える|H2SiF6 になって溶ける。NaOH や Na2CO3 と融解して塩にする方法もある。
#オストワルト法の収支
NH3 を原料にオストワルト法で硝酸をつくる。反応は完全に進むものとする。
・4NH3 + 5O2 → 4NO + 6H2O
・2NO + O2 → 2NO2
・3NO2 + H2O → 2HNO3 + NO
?生じる NO を再利用しないとき、NH3 1 mol から HNO3 は何 mol できる？|2/3 mol|1 mol|1/2 mol|1/3 mol|NH3 1 → NO 1 → NO2 1 → HNO3 2/3。残りの 1/3 は NO として出る。
?NO をすべて再利用する。NH3 3.4 kg から 63％ 硝酸は何 kg できる？（H=1, N=14, O=16）|20 kg|13 kg|12.6 kg|32 kg|NH3 は 0.20 kmol。HNO3 も 0.20 kmol で 12.6 kg。12.6 ÷ 0.63 = 20 kg。
?このとき必要な O2 は何 kmol か？|0.40 kmol|0.20 kmol|0.25 kmol|0.50 kmol|全体の式は NH3 + 2O2 → HNO3 + H2O。NH3 の2倍。
#鉄イオンの内訳
Fe^2+ と Fe^3+ を含む水溶液がある。0.0200 mol/L の KMnO4 水溶液で滴定した。
・試料 20.0 mL を硫酸酸性にして滴定すると、10.0 mL 必要だった
・別の試料 20.0 mL の Fe^3+ をすべて Fe^2+ に還元し、余った還元剤を除いて滴定すると、25.0 mL 必要だった
?硫酸のかわりに塩酸で酸性にすると、1回目の滴定値はどうなる？|大きくなる|小さくなる|変わらない|滴定できず 0 になる|Cl^- も MnO4^- に酸化されるため、KMnO4 が余分に必要になる。硝酸なら Fe^2+ を酸化するので小さくなる。
?試料 20.0 mL 中の Fe^2+ は何 mmol か？|1.00 mmol|0.200 mmol|0.0400 mmol|5.00 mmol|MnO4^- 0.200 mmol に対して Fe^2+ は5倍。
?Fe^3+ の濃度は何 mol/L か？|0.0750 mol/L|0.0500 mol/L|0.125 mol/L|0.150 mol/L|2回目から鉄の合計は 2.50 mmol。差の 1.50 mmol が 20.0 mL 中にある。
`.trim().split(/\n?^#/m).filter(Boolean).map(b=>{const[n,bg,...l]=b.split('\n');return{t:'t',id:'t'+n,n,bg,d:l.filter(x=>x[0]=='・').map(x=>x.slice(1)),s:l.filter(x=>x[0]=='?').map(x=>{const p=x.slice(1).split('|');return{q:p[0],o:p.slice(1,5),m:p[5]}})}});
// 論述  問い|解答例|採点ポイント…
const ESS=`石灰石から二酸化炭素を発生させるとき、希硫酸ではなく希塩酸を使うのはなぜか。|希硫酸では水に溶けにくい硫酸カルシウムが生じて石灰石の表面を覆い、反応が進みにくくなるから。|CaSO4 が生じる|それが水に難溶である|表面を覆って反応が止まる
塩素の精製で、気体を水、濃硫酸の順に通すのはなぜか。順番を逆にした場合にも触れよ。|水で塩化水素を除き、次に濃硫酸で水蒸気を除くため。逆にすると、最後に水を通ったとき再び水蒸気が混ざる。|水で HCl を除く|濃硫酸で水蒸気を除く|逆だと水蒸気が残る
アルミニウムの単体を、塩化アルミニウム水溶液の電気分解で得られないのはなぜか。|アルミニウムはイオン化傾向が大きく、陰極では Al^3+ より水が優先して還元され、水素が発生するから。|Al のイオン化傾向が大きい|陰極で水（H^+）が先に還元される|水素が発生する
アンモニアの合成は発熱反応である。それでも400〜500℃で行うのはなぜか。|低温ほど平衡での収率は高いが、反応速度が小さく平衡に達するまで時間がかかる。そこで触媒がよくはたらく適度な高温で行う。|低温の方が収率は高い|低温では反応速度が小さい|速度と収率の折り合いで決める
フッ化水素の沸点が、ほかのハロゲン化水素より著しく高いのはなぜか。|フッ素の電気陰性度が特に大きく、分子間に水素結合がはたらくから。水素結合はファンデルワールス力より強い。|F の電気陰性度が大きい|分子間に水素結合ができる|ファンデルワールス力より強い
傷がついて鉄が露出したとき、トタンの方がブリキより鉄がさびにくいのはなぜか。|イオン化傾向は Zn > Fe > Sn である。トタンでは亜鉛が先に酸化されて鉄を守るが、ブリキでは鉄が先に酸化される。|Zn > Fe > Sn の順を示す|トタンは Zn が先に酸化される|ブリキは Fe が先に酸化される
接触法で、三酸化硫黄を水ではなく濃硫酸に吸収させるのはなぜか。|水に吸収させると激しく発熱して水が蒸発し、硫酸が霧状になって吸収されにくいから。|激しく発熱する|硫酸が霧状になる|吸収の効率が下がる
食塩水の電気分解で、陽イオン交換膜を使う利点を説明せよ。|Na^+ だけを陰極側へ通し、Cl^- と OH^- の移動を防ぐ。そのため NaCl の混ざらない純度の高い NaOH が得られ、Cl2 と NaOH の反応も防げる。|Na^+ を選んで通す|Cl^- が陰極側へ入るのを防ぐ|OH^- が陽極側へ入り Cl2 と反応するのを防ぐ
硫酸アルミニウム水溶液が酸性を示すのはなぜか。|Al^3+ は水分子が配位した [Al(H2O)6]^3+ として存在し、その一部が H^+ を放出して加水分解するから。|アクア錯イオンになっている|配位した水から H^+ が出る|結果として H^+（H3O^+）が増える
濃硝酸を褐色のびんに保存するのはなぜか。|光によって分解し、二酸化窒素などを生じるので、光をさえぎるため。|光で分解する|NO2 が生じる|褐色びんが光をさえぎる
酸化マンガン(IV)は、過酸化水素水と濃塩酸のそれぞれに対してどうはたらくか。|過酸化水素水には触媒としてはたらき、自身は反応の前後で変化しない。濃塩酸とは加熱すると酸化剤としてはたらき、自身は Mn^2+ に還元される。|H2O2 には触媒|濃塩酸には酸化剤|自身が変化するかどうかの違い
ヨウ素は水に溶けにくいのに、ヨウ化カリウム水溶液にはよく溶けるのはなぜか。|無極性分子の I2 は水に溶けにくいが、I^- と反応して三ヨウ化物イオン I3^- になるとイオンとして水和され、溶けるから。|I2 は無極性分子|I^- と反応して I3^- になる|イオンになって水に溶ける`.split('\n').map(l=>{const[q,a,...p]=l.split('|');return{t:'e',id:'e'+q,q,a,p}});

/* ---------- 共通 ---------- */
const $=s=>app.querySelector(s),rnd=n=>Math.floor(Math.random()*n);
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const F=s=>esc(s).replace(/\^(\d*)([+-])/g,(m,n,q)=>'<sup>'+n+(q=='-'?'−':'+')+'</sup>').replace(/([A-Za-z)\]])(\d+)/g,'$1<sub>$2</sub>');
const ff=s=>'<span class="f">'+F(s)+'</span>';
const side=s=>s.split(' + ').map(t=>{const m=t.match(/^(\d*)(.+)$/);return{n:+m[1]||1,f:m[2]}});
const R=[];
STAGES.forEach(([name,c,txt],si)=>txt.trim().split('\n').forEach(l=>{const[no,q,e,cond,m]=l.split('|');const rev=e.includes(' = ');const[a,b]=e.split(rev?' = ':' > ').map(side);R.push({t:'r',id:'r'+no,no,q,a,b,rev,cond,m,si})}));
const K=[];CH.forEach(([n,t],ci)=>t.trim().split('\n').forEach(l=>{const p=l.split('|');K.push({t:'k',id:'k'+p[0],q:p[0],o:p.slice(1,5),m:p[5]||'',ci})}));
const BASE=[...R,...COL,...K],ALL=[...BASE,...CASES,...ESS],BY=Object.fromEntries(ALL.map(x=>[x.id,x]));
const count=f=>{const[b,q]=f.split('^');const o={};for(const part of b.split('·')){const[,k,r]=part.match(/^(\d*)(.*)$/);const st=[{}];for(const m of r.matchAll(/([A-Z][a-z]?)(\d*)|([(\[])|[)\]](\d*)/g)){if(m[1])st.at(-1)[m[1]]=(st.at(-1)[m[1]]||0)+(+m[2]||1);else if(m[3])st.push({});else{const t=st.pop();for(const e in t)st.at(-1)[e]=(st.at(-1)[e]||0)+t[e]*(+m[4]||1)}}for(const e in st[0])o[e]=(o[e]||0)+st[0][e]*(+k||1)}if(q)o['電荷']=(q.endsWith('-')?-1:1)*(parseInt(q)||1);return o};
const total=(ts,ns)=>{const o={};ts.forEach((t,i)=>{const c=count(t.f);for(const e in c)o[e]=(o[e]||0)+c[e]*(ns?ns[i]:t.n)});return o};
const unbalanced=(a,b)=>[...new Set([...Object.keys(a),...Object.keys(b)])].filter(e=>(a[e]||0)!=(b[e]||0));
const POOL=[...new Set([...R.flatMap(r=>r.b.map(x=>x.f)),'AgOH','N2O','SO3','Fe(OH)3','Na2O2','NaHSO3','KHSO4','Cu2O','FeO','CaHPO4','HClO3','NH4HSO4'])];
const els=f=>Object.keys(count(f));
const arrow=r=>`<span class="ar">${r.cond?'<small>'+F(r.cond)+'</small>':''}${r.rev?'⇄':'→'}</span>`;
const term=(t,n=t.n)=>`<span class="f">${n>1?n:''}${F(t.f)}</span>`;
const eqn=r=>r.a.map(t=>term(t)).join(' + ')+arrow(r)+r.b.map(t=>term(t)).join(' + ');

/* 保存 */
const KEY='muki-lab-1'+(window.LABUSER||'');const FRESH=()=>({box:{},t:{},xp:0,best:0,coef:true,ion:0,mx:0,rs:0});let S=FRESH();
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
// アカウントに保存できたと確かめられるまでは端末にも残す（リンクから開いた人は端末だけが頼り）。保存できたら端末側は消す
const forget=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
let kept=true;const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));kept=true}catch(e){kept=false}};
const save=()=>{if(cloud!='ok')local();dirty=true;clearTimeout(wait);wait=setTimeout(push,300)};
const put=(x,v)=>{S.box[x.id]=v;S.t[x.id]=Date.now()};
/* アカウント側の保存。読めるまでは書かない */
let dirty=false,wait=0,doc=null,ready=false,busy=false,cloud='wait',onHome=false;
const hash=s=>{let h=5381,g=52711;for(const c of s){const n=c.codePointAt(0);h=(h*33^n)>>>0;g=(g*31^n)>>>0}return h.toString(36)+g.toString(36).slice(-3)};
const HID=Object.fromEntries(ALL.map(x=>[hash(x.id),x.id]));
const pack=()=>{const b={};for(const id in S.box)b[hash(id)]=[S.box[id],S.t[id]||0];return{json:JSON.stringify({b,xp:S.xp,best:S.best,ion:S.ion,mx:S.mx,coef:S.coef,rs:S.rs})}};
// 問題ごとに新しい方を採用。戻り値：手元にだけ新しい記録があるか
function merge(raw){let o;try{o=JSON.parse(raw)}catch(e){return true}if(!o||typeof o!='object'||!o.b)return true;const ors=+o.rs||0;
if(ors>S.rs)S={...FRESH(),rs:ors,coef:S.coef};else if(ors<S.rs)return true;
let more=false;const seen=new Set();for(const h in o.b){const id=HID[h];if(!id||!Array.isArray(o.b[h]))continue;seen.add(id);const v=Math.max(0,Math.min(3,+o.b[h][0]||0)),t=+o.b[h][1]||0,mt=S.t[id]||0;if(S.box[id]===undefined||t>mt){S.box[id]=v;S.t[id]=t}else if(mt>t)more=true}
for(const id in S.box)if(!seen.has(id))more=true;
for(const k of['xp','best','ion','mx']){const v=+o[k]||0;if(S[k]>v)more=true;else S[k]=v}return more}
const note=()=>{const e=$('#sv');if(e)e.textContent={wait:'記録を読み込んでいます。',ok:'記録はアカウントに保存しています。',new:'解いた記録は自動で保存します。',off:kept?'記録はこの端末だけに保存しています。「順位」からログインすると、ほかの端末でも続きから使えます。':'この開き方では記録を保存できません。',err:'まだアカウントに保存できていません。閉じずにお待ちください。自動で送り直します。',slow:'記録の読み込みに時間がかかっています。通信を確認してください。'}[cloud]};
async function push(){clearTimeout(wait);if(!doc||!ready||busy||!dirty)return;busy=true;dirty=false;try{await doc.set(pack());cloud='ok';forget()}catch(e){dirty=true;local();cloud=['invalid_argument','revoked','not_granted','capability_disabled','capability_removed','quota_exceeded'].includes(e?.code)?'off':'err';if(cloud=='off')doc=null}busy=false;note();if(dirty&&cloud!='off')wait=setTimeout(push,cloud=='ok'?300:5000)}
async function connect(){try{const c=window.claude;if(!c?.use){cloud='off';return note()}const[db,user]=await Promise.all([c.use('db'),c.use('user')]);const id=db&&user&&await user.id();if(!id){cloud='off';return note()}
doc=db.doc('data/users/'+id+'/muki');setTimeout(()=>{if(!ready&&cloud=='wait'){cloud='slow';note()}},10000);doc.onSnapshot(sn=>{if(sn.metadata?.fromCache)return;const before=JSON.stringify(S),first=!ready;const more=sn.exists?merge(sn.data().json):Object.keys(S.box).length>0||S.xp>0;ready=true;if(cloud!='err'&&cloud!='off')cloud=sn.exists?'ok':'new';if((first&&more)||dirty){dirty=true;push()}else if(first&&sn.exists)forget();if(onHome&&JSON.stringify(S)!=before)home();else note()},()=>{doc=null;cloud='off';local();note()})}catch(e){cloud='off';note()}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden')push()});addEventListener('pagehide',()=>push());
const box=x=>S.box[x.id];const got=l=>l.filter(x=>box(x)>=1).length;const weak=()=>ALL.filter(x=>box(x)===0);
const RANK=[[0,'実験見習い'],[300,'実験助手'],[1000,'研究員'],[2500,'主任研究員'],[5000,'准教授'],[9000,'無機の教授']];

/* 絵 */
let uid=0;
const tube=(c,k='p',cls='')=>{const h=HEX[c]||c,i='muki'+uid++;const g='light-dark(#7f5f72,#e3c5d5)';
if(k=='f')return`<svg viewBox="0 0 50 110" aria-hidden="true"><path d="M25 4C38 26 44 42 40 58 37 70 13 70 10 58 6 42 16 32 25 4Z" fill="${h}"/><path d="M25 36C31 46 33 54 31 60 29 65 21 65 19 60 17 54 20 48 25 36Z" fill="#fff" opacity=".65"/><rect x="19" y="70" width="12" height="28" fill="#8b8f94"/><rect x="26" y="70" width="5" height="28" fill="#666b70"/><rect x="8" y="98" width="34" height="8" rx="3" fill="#555a5f"/></svg>`;
return`<svg viewBox="0 0 50 110" aria-hidden="true"><clipPath id="${i}"><path d="M11 6H39V88A14 14 0 0 1 11 88Z"/></clipPath><g clip-path="url(#${i})"><rect width="50" height="110" fill="#ffffff30"/>${k=='g'?`<rect width="50" height="110" fill="${h}" opacity=".75"/><circle cx="20" cy="34" r="12" fill="#fff" opacity=".18"/><circle cx="31" cy="64" r="15" fill="#fff" opacity=".14"/>`:k=='s'?`<rect y="30" width="50" height="80" fill="${h}"/><rect y="30" width="50" height="5" fill="#fff" opacity=".35"/>`:`<rect y="30" width="50" height="80" fill="#cfe3ec"/><g class="${cls}"><path d="M0 76Q14 68 25 73T50 70V110H0Z" fill="${h}"/><circle cx="18" cy="62" r="2.5" fill="${h}"/><circle cx="31" cy="57" r="2" fill="${h}"/><circle cx="27" cy="66" r="2" fill="${h}"/></g>`}<rect x="32" width="7" height="110" fill="#000" opacity=".08"/><rect x="15" y="12" width="3" height="74" rx="1.5" fill="#fff" opacity=".6"/></g><path d="M8 6H42M11 6V88A14 14 0 0 0 39 88V6" fill="none" stroke="${g}" stroke-width="2.5" stroke-linecap="round"/></svg>`};
const flask=(c,p)=>{const i='muki'+uid++,y=78-58*Math.max(.1,p);return`<svg viewBox="0 0 74 82" aria-hidden="true"><clipPath id="${i}"><path d="M29 4V30L7 70Q4 78 12 79H62Q70 78 67 70L45 30V4Z"/></clipPath><g clip-path="url(#${i})"><rect width="74" height="82" fill="light-dark(#eaf3f7,#4a3342)"/><rect y="${y}" width="74" height="82" fill="${c}"/><rect y="${y}" width="74" height="3" fill="#fff" opacity=".5"/><path d="M45 30 67 70V82H54L40 30Z" fill="#000" opacity=".1"/>${p>0?`<circle cx="27" cy="70" r="3" fill="#fff" opacity=".5"/><circle cx="38" cy="64" r="2" fill="#fff" opacity=".5"/>`:''}</g><path d="M25 4H49M29 4V30L7 70Q4 78 12 79H62Q70 78 67 70L45 30V4" fill="none" stroke="light-dark(#7f5f72,#e3c5d5)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${p>=1?'<path d="M26 58 34 66 50 48" fill="none" stroke="#2a0a1d" stroke-width="5" stroke-linecap="round"/>':''}</svg>`};

/* ---------- ホーム ---------- */
let timer=0,G=null;
const show=h=>{onHome=false;app.innerHTML=h;scrollTo(0,0)};
const on=(s,f)=>app.querySelectorAll(s).forEach(b=>b.addEventListener('click',()=>f(b)));
function home(){clearInterval(timer);G=null;const ri=RANK.findLastIndex(r=>S.xp>=r[0]),nx=RANK[ri+1],w=weak().length;
show(`<header class="top"><div class="w"><nav class="labs" aria-label="ラボの切り替え"><a href="#riron">理論</a><a href="#muki" aria-current="page">無機</a><a href="#yuki">有機</a><a href="#rank">順位</a></nav><h1>無機化学ラボ</h1><div class="rank"><b>${RANK[ri][1]}</b><span>正解済み ${got(ALL)} / ${ALL.length}問</span></div><div class="bar"><i style="width:${nx?(S.xp-RANK[ri][0])/(nx[0]-RANK[ri][0])*100:100}%"></i></div><button class="go" id="auto">おまかせ10問を始める</button></div></header>
<div class="w"><div class="modes"><button class="big" id="m-th">${tube("黄","s")}<span><b>思考問題</b><small>実験データから推理 ${CASES.length}題・論述 ${ESS.length}題</small></span></button><button id="m-ion">${tube('青白')}<span><b>未知イオン</b><small>試薬を加えて正体を推理</small></span></button><button id="m-col">${tube('赤紫','f')}<span><b>色あて</b><small>沈殿・溶液・炎色・気体</small></span></button><button id="m-kno">${tube('黄緑','g')}<span><b>知識4択</b><small>6分野 ${K.length}問</small></span></button><button id="m-time">${tube('橙赤','s')}<span><b>60秒アタック</b><small>最高 ${S.best}問</small></span></button><button id="m-nt">${NOTE.icon}<span><b>暗記ノート</b><small>赤シートで覚える</small></span></button><button id="m-mx">${tube('赤褐')}<span><b>混合溶液の分析</b><small>系統分析で全部当てる</small></span></button></div>
<div class="hd"><h2>反応式の棚</h2><div class="seg" role="group" aria-label="難しさ"><button id="lv0" aria-pressed="${!S.coef}">生成物だけ</button><button id="lv1" aria-pressed="${S.coef}">係数まで</button></div></div>
<div class="shelf">${STAGES.map(([n,c],i)=>{const l=R.filter(r=>r.si==i),g=got(l);return`<button data-s="${i}">${flask(c,g/l.length)}<span class="bd">${n}<small>${g} / ${l.length}</small></span></button>`}).join('')}</div>
<div style="padding-top:24px"><button class="sub" style="width:100%" id="weak" ${w?'':'disabled'}>${w?`間違えた${w}問を復習する`:'間違えた問題はまだありません'}</button></div>
<div class="foot"><span id="sv"></span><button id="rs">記録を消す</button></div></div>`);
onHome=true;note();$('#auto').onclick=()=>start('おまかせ',pick(BASE,10),()=>pick(BASE,10));$('#m-ion').onclick=()=>ionStart();$('#m-col').onclick=()=>start('色あて',pick(COL,10),()=>pick(COL,10));$('#m-kno').onclick=chapters;$('#m-th').onclick=think;$('#m-time').onclick=timeStart;$('#m-nt').onclick=()=>{onHome=false;NOTE(app,'muki',home)};$('#m-mx').onclick=()=>{onHome=false;MIXG(app,'muki',{back:home,xp:p=>{S.xp+=p;save()},best:()=>S.mx||0,setBest:v=>{S.mx=v;save()}})};
$('#weak').onclick=()=>start('苦手の復習',mix(weak()).slice(0,10),()=>mix(weak()).slice(0,10));
[0,1].forEach(v=>$('#lv'+v).onclick=()=>{S.coef=!!v;save();$('#lv0').setAttribute('aria-pressed',!v);$('#lv1').setAttribute('aria-pressed',!!v)});
on('[data-s]',b=>{const l=R.filter(r=>r.si==b.dataset.s),n=STAGES[b.dataset.s][0];start(n,pick(l,10),()=>pick(l,10))});
let arm=0;$('#rs').onclick=e=>{if(!arm){arm=1;e.target.textContent='もう一度押すと全部消えます';return}S={...FRESH(),rs:Date.now()};save();home()}}
const pick=(l,n)=>mix(l).sort((a,b)=>(box(a)??.5)-(box(b)??.5)).slice(0,n);
function chapters(){show(`<header class="hud"><div class="w"><button id="bk">← 戻る</button></div></header><div class="w play" style="padding-bottom:40px"><h2 style="font-size:28px;margin-bottom:16px">知識4択</h2><div class="opts">${CH.map(([n],i)=>{const l=K.filter(k=>k.ci==i);return`<button data-c="${i}">${n}<span style="float:right;font-weight:400">${got(l)} / ${l.length}</span></button>`}).join('')}<button data-c="-1">全分野からランダム</button></div></div>`);
$('#bk').onclick=home;on('[data-c]',b=>{const i=+b.dataset.c,l=i<0?K:K.filter(k=>k.ci==i);start(i<0?'知識4択':CH[i][0],pick(l,10),()=>pick(l,10))})}

const st=x=>box(x)===0?'復習':box(x)?'クリア':'未挑戦';
function think(){const row=(l,f)=>`<div class="opts" style="margin:12px 0 32px">${l.map(x=>`<button data-x="${ALL.indexOf(x)}">${F(f(x))}<small style="display:block;font-size:13px;font-weight:400;color:var(--mute)">${st(x)}</small></button>`).join('')}</div>`;
show(`<header class="hud"><div class="w"><button id="bk">← 戻る</button></div></header><div class="w play" style="padding-bottom:40px"><h2 style="font-size:26px">データから推理</h2><p class="tag" style="margin-top:6px">1題3問。3問とも正解でクリア。計算用の紙を用意しよう。</p>${row(CASES,x=>x.n)}<h2 style="font-size:26px">論述</h2><p class="tag" style="margin-top:6px">書いてから解答例と見比べ、ポイントごとに自分で採点する。</p>${row(ESS,x=>x.q)}</div>`);
$('#bk').onclick=home;on('[data-x]',b=>{const x=ALL[b.dataset.x];start(x.t=='t'?'データから推理':'論述',[x],()=>0)})}
function askT(x){let k=0,good=0;const step=()=>{const s=x.s[k],o=mix(s.o);frame(`<p class="tag">思考問題　${k+1} / ${x.s.length}</p><h2 style="font-size:24px;margin:4px 0 12px">${x.n}</h2><div class="case"><p>${F(x.bg)}</p>${x.d.length?`<ul>${x.d.map(d=>`<li>${F(d)}</li>`).join('')}</ul>`:''}</div>${k?`<p class="tag">ここまでの答え：${x.s.slice(0,k).map(p=>F(p.o[0])).join(' ／ ')}</p>`:''}<p class="q" id="qq">${F(s.q)}</p><div class="opts">${o.map((t,i)=>`<button data-o="${i}">${F(t)}</button>`).join('')}</div>`);
if(k)$('#qq').scrollIntoView({block:'center'});
on('[data-o]',b=>{const ok=o[b.dataset.o]==s.o[0];mark(o,s.o[0],b);if(ok)good++;const last=++k==x.s.length;if(last){const g=G.score;record(x,good==x.s.length);if(good==x.s.length){G.score=g+50}$('#sc').textContent=G.score+'点'}
sheet(ok,ok?'正解'+(last&&good==x.s.length?`　クリア +${G.pt}pt`:''):'不正解',ok?'':`正解は「${F(s.o[0])}」`,s.m,()=>{if(last){G.i++;next()}else step()})})};step()}
function askE(x){frame(`<p class="tag">論述</p><p class="q">${F(x.q)}</p><textarea id="es" aria-label="自分の解答" placeholder="ここに書く（紙に書いてもOK）"></textarea><button class="go" id="ok">解答例を見る</button><div id="an"></div>`);
$('#ok').onclick=()=>{$('#ok').remove();$('#an').innerHTML=`<div class="case"><b>解答例</b><p>${F(x.a)}</p></div><p><b>自分の解答に入っていたポイント</b></p><div class="pt">${x.p.map((p,i)=>`<label><input type="checkbox" id="p${i}"><span>${F(p)}</span></label>`).join('')}</div><button class="go" id="gr">採点する</button>`;$('#an').scrollIntoView({block:'start'});
$('#gr').onclick=()=>{const c=x.p.filter((p,i)=>$('#p'+i).checked).length,ok=c==x.p.length;$('#gr').disabled=true;judge(x,ok,`${x.p.length}点中 ${c}点`,ok?'必要な要素がそろっています。':'抜けたポイントを入れて、もう一度書いてみよう。')}}}

/* ---------- 出題 ---------- */
function start(name,list,again){if(!list.length)return home();G={name,list,again,i:0,score:0,combo:0,ok:0,miss:[]};next()}
const hud=(p,r)=>`<header class="hud"><div class="w"><button id="bk" aria-label="やめて戻る">やめる</button><div class="bar"><i style="width:${p}%"></i></div><b id="sc">${r}</b></div></header>`;
function frame(body){show(hud(G.i/G.list.length*100,G.score+'点')+`<div class="w play">${body}</div>`);$('#bk').onclick=home}
function next(){if(G.i>=G.list.length)return result();const x=G.list[G.i];({r:askR,c:askC,k:askK,t:askT,e:askE})[x.t](x)}
function record(x,ok){const was=box(x);put(x,ok?Math.min(3,(box(x)||0)+1):0);if(ok){G.combo++;G.ok++;const p=10+Math.min(G.combo-1,5)*2;G.score+=p;S.xp+=G.pt=LABPT(was,{combo:G.combo,mul:{t:5,e:2}[x.t]||1})}else{G.combo=0;G.miss.push(x)}save()}
function judge(x,ok,ans,note){record(x,ok);$('#sc').textContent=G.score+'点';sheet(ok,ok?(G.combo>1?`正解　${G.combo}連続`:'正解')+`　+${G.pt}pt`:'不正解',ans,note,()=>{G.i++;next()})}
function sheet(ok,h,ans,note,f){const d=document.createElement('section');d.className='sheet'+(ok?'':' bad');d.setAttribute('role','status');d.innerHTML=`<div class="w"><h3>${h}</h3><p class="a">${ans}</p><p>${F(note||'')}</p><button class="go" id="nx">次へ</button></div>`;app.append(d);$('#nx').onclick=f;$('#nx').focus({preventScroll:true})}
function askK(x){const o=mix(x.o);frame(`<p class="tag">${G.i+1}問目　${CH[x.ci][0]}</p><p class="q">${F(x.q)}</p><div class="opts">${o.map((t,i)=>`<button data-o="${i}">${F(t)}</button>`).join('')}</div>`);
on('[data-o]',b=>{const ok=o[b.dataset.o]==x.o[0];mark(o,x.o[0],b);judge(x,ok,ok?'':`正解は「${F(x.o[0])}」`,x.m)})}
function mark(o,a,b){app.querySelectorAll('[data-o]').forEach((e,i)=>{e.disabled=true;e.style.opacity=1;if(o[i]==a)e.classList.add('y')});if(o[b.dataset.o]!=a)b.classList.add('n')}
function colOpts(x){const ban={深青:['濃青'],濃青:['深青','青'],血赤:['暗赤','深赤','赤'],深赤:['暗赤','血赤','赤'],赤:['深赤','血赤'],暗赤:['血赤','深赤'],淡青:['青白'],黄褐:['褐'],褐:['黄褐']}[x.c]||[];return mix([x.c,...mix([...new Set(COL.filter(c=>c.k==x.k||x.k=='g').map(c=>c.c))].filter(c=>c!=x.c&&!ban.includes(c))).slice(0,3)])}
function askC(x){const o=colOpts(x);frame(`<p class="tag">${G.i+1}問目　色あて</p><p class="q"><span style="font-size:26px">${F(x.n)}</span><br>${KIND[x.k]}</p><div class="sw">${o.map((c,i)=>`<button data-o="${i}">${tube(c,x.k)}${c}色</button>`).join('')}</div>`);
on('[data-o]',b=>{const ok=o[b.dataset.o]==x.c;mark(o,x.c,b);judge(x,ok,`${F(x.n)} は <b>${x.c}色</b>`,x.m)})}
function askR(x){const right=x.b.map(t=>t.f),left=x.a.map(t=>t.f),E=new Set(left.flatMap(els)),ion=x.a.some(t=>t.f.includes('^'))||right.some(f=>f.includes('^'));
const c=mix(POOL.filter(f=>!right.includes(f)&&!left.includes(f)&&(ion||!f.includes('^')))).map(f=>{const e=els(f).filter(q=>q!='電荷');return[f,e.filter(q=>E.has(q)).length/e.length+(e.length>1?.1:0)]}).sort((a,b)=>b[1]-a[1]).slice(0,Math.max(6,right.length+3)-right.length+((right.length>3&&right.length%2==0)?1:0)).map(a=>a[0]);
const o=mix([...right,...c]),sel=new Set();
const tag=/^x/.test(x.no)?'一覧にない反応':'冊子の No.'+x.no.replace(/\D/g,'');
frame(`<p class="tag">${G.i+1}問目　${STAGES[x.si][0]}（${tag}）</p><p class="q">${F(x.q)}</p><div class="eq">${x.a.map(t=>term(t,1)).join(' + ')}${arrow(x)}<span id="sl"></span></div><p class="tag" style="margin-bottom:6px">生成物を${right.length}つ選ぶ</p><div class="tiles">${o.map((f,i)=>`<button data-o="${i}" aria-pressed="false">${ff(f)}</button>`).join('')}</div><button class="go" id="ok" disabled>決定</button>`);
const draw=()=>{const a=[...sel].map(f=>ff(f));while(a.length<right.length)a.push('<span class="slot">&nbsp;</span>');$('#sl').innerHTML=a.join(' + ');$('#ok').disabled=sel.size!=right.length};draw();
on('[data-o]',b=>{const f=o[b.dataset.o];if(sel.has(f))sel.delete(f);else{if(sel.size>=right.length){if(right.length>1)return;sel.clear();app.querySelectorAll('[data-o]').forEach(e=>e.setAttribute('aria-pressed',false))}sel.add(f)}b.setAttribute('aria-pressed',sel.has(f));draw()});
$('#ok').onclick=()=>{$('#ok').disabled=true;if(!right.every(f=>sel.has(f)))return judge(x,false,eqn(x),x.m);if(S.coef&&[...x.a,...x.b].some(t=>t.n>1))askN(x,tag);else judge(x,true,eqn(x),x.m)}}
function askN(x,tag){const T=[...x.a,...x.b],n=T.map(()=>1);let tries=0;
frame(`<p class="tag">${G.i+1}問目　${STAGES[x.si][0]}（${tag}）</p><p class="q">生成物は正解。次は係数を合わせる</p><div class="eq" id="pv"></div><div id="ht"></div><div class="co">${T.map((t,i)=>(i==0?'<p>反応物</p>':i==x.a.length?'<p>生成物</p>':'')+`<div><button data-d="${i},-1" aria-label="${t.f}の係数を減らす">−</button><output id="n${i}">1</output><button data-d="${i},1" aria-label="${t.f}の係数を増やす">＋</button>${ff(t.f)}</div>`).join('')}</div><button class="go" id="ok">決定</button>`);
const pv=()=>{const k=x.a.length;$('#pv').innerHTML=x.a.map((t,i)=>term(t,n[i])).join(' + ')+arrow(x)+x.b.map((t,i)=>term(t,n[k+i])).join(' + ')};pv();
on('[data-d]',b=>{const[i,d]=b.dataset.d.split(',').map(Number);n[i]=Math.max(1,Math.min(20,n[i]+d));$('#n'+i).textContent=n[i];pv()});
$('#ok').onclick=()=>{const k=x.a.length;if(T.every((t,i)=>t.n==n[i])){$('#ok').disabled=true;return judge(x,true,eqn(x),x.m)}
const a=total(x.a,n.slice(0,k)),b=total(x.b,n.slice(k)),u=unbalanced(a,b);if(!u.length&&T.every((t,i)=>n[i]/t.n==n[0]/T[0].n)){$('#ht').innerHTML='<p class="hint">つり合っています。最も簡単な整数の比に直してください。</p>';return}
if(tries++||!u.length){$('#ok').disabled=true;return judge(x,false,eqn(x),x.m)}
$('#ht').innerHTML=`<p class="hint">あと1回。合っていないもの：${u.map(e=>`<b>${e}</b>（左${a[e]||0}・右${b[e]||0}）`).join('、')}</p>`;$('#ht').scrollIntoView({block:'center'})}}
function result(){const n=G.list.length,g=G;show(`<header class="res"><div class="w"><p>${g.name}</p><h2>${g.ok} / ${n}</h2><p>${g.score}点　${g.ok==n?'全問正解。この範囲は固まっています。':g.ok>=n*.7?'あと少し。下の問題だけ見直そう。':'間違えた分は復習リストに入れました。'}</p></div></header><div class="w" style="max-width:680px;padding-top:20px">${g.miss.length?`<h2 style="font-size:22px">間違えた問題</h2><ul class="miss">${g.miss.map(x=>`<li>${x.t=='r'?`${x.q}<b>${eqn(x)}</b>`:x.t=='c'?`${F(x.n)}（${KIND[x.k].slice(0,-2)}）<b>${x.c}色</b>`:x.t=='t'?`思考問題<b>${x.n}</b>`:x.t=='e'?`${F(x.q)}<b>${F(x.a)}</b>`:`${F(x.q)}<b>${F(x.o[0])}</b>`}</li>`).join('')}</ul>`:''}<div class="two">${g.miss.length?'<button class="go" id="rt">間違えた問題だけもう一度</button>':''}<button class="${g.miss.length?'sub':'go'}" id="ag">${/推理|論述/.test(g.name)?'次の1題へ':'次の10問へ'}</button><button class="sub" id="hm">棚に戻る</button></div></div>`);
if($('#rt'))$('#rt').onclick=()=>start(g.name,mix(g.miss),g.again);$('#ag').onclick=()=>{if(!/推理|論述/.test(g.name))return start(g.name,g.again(),g.again);const l=g.name=='論述'?ESS:CASES,f=x=>start(g.name,[x],()=>0);f(l[(l.indexOf(g.list[0])+1)%l.length])};$('#hm').onclick=home}

/* ---------- 60秒 ---------- */
function timeStart(){const q=mix([...COL,...K]);let i=0,ok=0,end=Date.now()+60000,lock=0;G={miss:[]};
show(hud(100,'60秒')+'<div class="w play" id="tq"></div>');$('#bk').onclick=home;
const ask=()=>{lock=0;const x=q[i++%q.length],o=x.t=='c'?colOpts(x):mix(x.o),a=x.t=='c'?x.c:x.o[0];$('#tq').innerHTML=`<p class="tag">${ok}問正解</p><p class="q">${x.t=='c'?F(x.n)+'　'+KIND[x.k]:F(x.q)}</p><div class="${x.t=='c'?'sw':'opts'}">${o.map((t,j)=>`<button data-o="${j}">${x.t=='c'?tube(t,x.k)+t+'色':F(t)}</button>`).join('')}</div>`;
on('[data-o]',b=>{if(lock)return;lock=1;const y=o[b.dataset.o]==a;mark(o,a,b);if(y){ok++;S.xp+=[5,3,2,1][box(x)||0];put(x,Math.min(3,(box(x)||0)+1))}else{put(x,0);G.miss.push(x)}save();setTimeout(()=>{if($('#tq')&&Date.now()<end)ask()},y?250:1100)})};ask();
clearInterval(timer);timer=setInterval(()=>{const l=Math.max(0,end-Date.now());$('#sc').textContent=Math.ceil(l/1000)+'秒';$('.hud i').style.width=l/600+'%';if(!l){clearInterval(timer);const nb=ok>S.best;if(nb){S.best=ok;save()}const ms=G.miss;
show(`<header class="res"><div class="w"><p>60秒アタック</p><h2>${ok}問</h2><p>${nb?'自己ベスト更新':'自己ベスト '+S.best+'問'}</p></div></header><div class="w" style="max-width:680px;padding-top:20px"><div class="two"><button class="go" id="ag">もう一度挑戦</button>${ms.length?`<button class="sub" id="rt">間違えた${ms.length}問を解き直す</button>`:''}<button class="sub" id="hm">棚に戻る</button></div></div>`);$('#ag').onclick=timeStart;$('#hm').onclick=home;if(ms.length)$('#rt').onclick=()=>start('解き直し',ms,()=>pick([...COL,...K],10))}},200)}

/* ---------- 未知イオン ---------- */
const RG=[['hcl','希塩酸'],['h2so4','希硫酸'],['sa','H2S（酸性で）'],['sb','H2S（塩基性で）'],['na1','NaOH水溶液 少量'],['na2','NaOH水溶液 過剰'],['am1','アンモニア水 少量'],['am2','アンモニア水 過剰'],['cr','K2CrO4水溶液'],['scn','KSCN水溶液'],['k4','K4[Fe(CN)6]水溶液'],['k3','K3[Fe(CN)6]水溶液'],['fl','炎色反応（2回分）']];
// p=沈殿 s=溶液の色 f=炎
const W=f=>['p','白',f],Z=f=>['s','無',f+' となって溶ける'];
const ION={'Ag^+':['無',{hcl:W('AgCl'),sa:['p','黒','Ag2S'],sb:['p','黒','Ag2S'],na1:['p','褐','Ag2O'],na2:['p','褐','Ag2O'],am1:['p','褐','Ag2O'],am2:Z('[Ag(NH3)2]^+'),cr:['p','暗赤','Ag2CrO4']},'塩酸で白、アンモニア過剰で溶けるのが決め手。'],
'Pb^2+':['無',{hcl:W('PbCl2'),h2so4:W('PbSO4'),sa:['p','黒','PbS'],sb:['p','黒','PbS'],na1:W('Pb(OH)2'),na2:Z('[Pb(OH)4]^2-'),am1:W('Pb(OH)2'),am2:W('Pb(OH)2'),cr:['p','黄','PbCrO4']},'塩酸でも硫酸でも白色沈殿になるのは Pb^2+。'],
'Cu^2+':['青',{k4:['p','赤褐','Cu2[Fe(CN)6]'],sa:['p','黒','CuS'],sb:['p','黒','CuS'],na1:['p','青白','Cu(OH)2'],na2:['p','青白','Cu(OH)2'],am1:['p','青白','Cu(OH)2'],am2:['s','深青','[Cu(NH3)4]^2+ となって溶ける'],fl:['f','青緑','']},'青い水溶液、アンモニア過剰で深青色。'],
'Fe^2+':['淡緑',{k3:['p','濃青','ターンブルブルー'],k4:['p','青白','空気中で青くなる沈殿'],sb:['p','黒','FeS'],na1:['p','緑白','Fe(OH)2'],na2:['p','緑白','Fe(OH)2'],am1:['p','緑白','Fe(OH)2'],am2:['p','緑白','Fe(OH)2']},'緑白色沈殿は過剰の塩基にも溶けない。K3[Fe(CN)6] で濃青色の沈殿。'],
'Fe^3+':['黄褐',{scn:['c','血赤','[Fe(SCN)]^2+ などの錯イオン'],k4:['p','濃青','ベルリンブルー'],k3:['c','褐','褐色の溶液'],sa:['p','白','S（Fe^3+ は還元されて淡緑色の Fe^2+ に）'],sb:['p','黒','硫化鉄'],na1:['p','赤褐','水酸化鉄(III)'],na2:['p','赤褐','水酸化鉄(III)'],am1:['p','赤褐','水酸化鉄(III)'],am2:['p','赤褐','水酸化鉄(III)']},'赤褐色沈殿は過剰の塩基にも溶けない。KSCN で血赤色、K4[Fe(CN)6] で濃青色の沈殿。'],
'Al^3+':['無',{sb:W('Al(OH)3'),na1:W('Al(OH)3'),na2:Z('[Al(OH)4]^-'),am1:W('Al(OH)3'),am2:W('Al(OH)3')},'NaOH 過剰には溶け、アンモニア過剰には溶けない。'],
'Zn^2+':['無',{sb:W('ZnS'),na1:W('Zn(OH)2'),na2:Z('[Zn(OH)4]^2-'),am1:W('Zn(OH)2'),am2:Z('[Zn(NH3)4]^2+')},'NaOH 過剰にもアンモニア過剰にも溶ける。'],
'Ca^2+':['無',{h2so4:W('CaSO4'),fl:['f','橙赤','']},'硫酸で白、クロム酸では沈殿せず、炎は橙赤。'],
'Ba^2+':['無',{h2so4:W('BaSO4'),cr:['p','黄','BaCrO4'],fl:['f','黄緑','']},'硫酸で白、クロム酸で黄、炎は黄緑。'],
'Na^+':['無',{fl:['f','黄','']},'ほとんど沈殿をつくらない。炎色反応で見分ける。'],
'K^+':['無',{fl:['f','赤紫','']},'ほとんど沈殿をつくらない。炎色反応で見分ける。'],
'Li^+':['無',{fl:['f','赤','']},'ほとんど沈殿をつくらない。炎色は赤（Sr の深赤と見分ける）。'],
'Mg^2+':['無',{na1:W('Mg(OH)2'),na2:W('Mg(OH)2'),am1:W('Mg(OH)2'),am2:W('Mg(OH)2')},'NaOH でもアンモニア水でも白色沈殿で、過剰にしても溶けない。炎色反応はない。'],
'Sr^2+':['無',{h2so4:W('SrSO4'),fl:['f','深赤','']},'硫酸で白色沈殿、炎色は深赤（紅色）。'],
'Ni^2+':['緑',{sb:['p','黒','NiS'],na1:['p','緑','Ni(OH)2'],na2:['p','緑','Ni(OH)2'],am1:['p','緑','Ni(OH)2'],am2:['s','淡紫','[Ni(NH3)6]^2+ となって溶ける']},'緑色の水溶液。アンモニア水を過剰に加えると青紫色の錯イオンになって溶ける。'],
'Mn^2+':['淡桃',{sb:['p','淡桃','MnS'],na1:W('Mn(OH)2'),na2:W('Mn(OH)2'),am1:W('Mn(OH)2'),am2:W('Mn(OH)2')},'ほぼ無色（淡桃色）。塩基性で H2S を通すと淡桃色の MnS が沈殿する。']};
function ionStart(){G={ions:mix(Object.keys(ION)).slice(0,5),i:0,score:0,ok:0};ionAsk()}
function ionAsk(){if(G.i>=5){const nb=G.score>S.ion;if(nb){S.ion=G.score;save()}const g=G;show(`<header class="res"><div class="w"><p>未知イオン</p><h2>${g.score}点</h2><p>5本中${g.ok}本を判定　${nb?'自己ベスト更新':'自己ベスト '+S.ion+'点'}</p></div></header><div class="w" style="max-width:680px;padding-top:20px"><div class="two"><button class="go" id="ag">次の5本を調べる</button><button class="sub" id="hm">棚に戻る</button></div></div>`);$('#ag').onclick=ionStart;$('#hm').onclick=home;return}
const id=G.ions[G.i],[base,rx,why]=ION[id],C8=mix([id,...mix(Object.keys(ION).filter(k=>k!=id)).slice(0,7)]);let left=5,sel=null;
show(hud(G.i/5*100,G.score+'点')+`<div class="w play"><p class="tag">試料 ${G.i+1} / 5</p><p class="q">金属イオンが1種類だけ入っている。正体は？</p><div class="bench"><div id="tb">${tube(base,'s')}</div><ul class="log" id="lg"><li><b>最初の水溶液</b>${base=='無'?'無色':base+'色'}</li></ul></div><p><b>試薬を加える</b>　<span class="tag" id="lf"></span></p><div class="rg">${RG.map(([k,n])=>`<button data-r="${k}">${F(n)}</button>`).join('')}</div><p><b>判定する</b>（候補は毎回変わる）</p><div class="ions">${C8.map(k=>`<button data-i="${k}" aria-pressed="false">${F(k)}</button>`).join('')}</div><button class="go" id="ok" disabled>このイオンで判定</button></div>`);
$('#bk').onclick=home;const lf=()=>{$('#lf').textContent=`残り${left}回（少ないほど高得点・毎回新しい試料に加える）`;app.querySelectorAll('[data-r]').forEach(b=>{if(left<(b.dataset.r=='fl'?2:1))b.disabled=true})};lf();
on('[data-r]',b=>{const k=b.dataset.r;b.disabled=true;left-=k=='fl'?2:1;lf();const r=rx[k];let t,svg;if(!r){t=k=='fl'?'特徴的な炎色は見られない':['scn','k3','k4'].includes(k)?'変化は見られない':'入試で問われる沈殿は生じない';svg=tube(k=='fl'?'淡青':k=='cr'?'黄':base,k=='fl'?'f':'s')}else{const c=r[1]=='無'?'無色':r[1]+'色';t=r[0]=='f'?`${c}の炎`:r[0]=='p'?`${c}の${k=='sa'&&id=='Fe^3+'?'濁り':'沈殿'}`:r[0]=='c'?`${c}の溶液になる`:`いったん沈殿し、${c}の溶液になる`;svg=tube(r[1],r[0]=='c'?'s':r[0],'drop')}
$('#tb').innerHTML=svg;$('#lg').insertAdjacentHTML('beforeend',`<li><b>${F(RG.find(q=>q[0]==k)[1])}</b>${t}</li>`);$('#lg').scrollTop=9999;$('.bench').scrollIntoView({block:'nearest'})});
on('[data-i]',b=>{sel=b.dataset.i;app.querySelectorAll('[data-i]').forEach(e=>e.setAttribute('aria-pressed',e==b));$('#ok').disabled=false});
$('#ok').onclick=()=>{const ok=sel==id,p=ok?20+left*16:0;app.querySelectorAll('.play button').forEach(b=>b.disabled=true);G.score+=p;if(ok){G.ok++;S.xp+=p>>2;save()}$('#sc').textContent=G.score+'点';
const used=Object.entries(rx).filter(([k,r])=>r[2]&&k!='am1'&&k!='sb').map(([k,r])=>RG.find(q=>q[0]==k)[1]+'：'+r[2].replace(' となって溶ける','')).join('　');
sheet(ok,ok?`正解　+${p}点`:'不正解',`正体は <b>${F(id)}</b>`,why+(used?'　'+used:''),()=>{G.i++;ionAsk()})}}
home();connect();
};
