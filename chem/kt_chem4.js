/* 共テラン（化学） */
/* 総合（第5問型：初見の題材を読んで考える） kc-x-1〜6 */
KTCHEM.add([
 {
  "id": "kc-x-1",
  "tag": "総合",
  "key": "riron-u4",
  "title": "光で進む酸化還元（シュウ酸鉄(III)錯イオンの光分解）",
  "time": 720,
  "intro": "トリスオキサラト鉄(III)酸イオン [Fe(C2O4)3]^3- の水溶液は、暗所では変化しないが、光を当てると次の反応が進む。この反応は、昔の青写真（設計図の複写）や、光の量をはかる「化学光量計」に利用されてきた。\n2[Fe(C2O4)3]^3- → 2Fe^2+ + 5C2O4^2- + 2CO2\n0.0500 mol/L の [Fe(C2O4)3]^3- 水溶液 100 mL に、一定の強さの光を当て続け、生じた Fe^2+ の物質量を測定したところ、下の表の結果を得た。光はすべて溶液に吸収され、溶液が吸収した光子の物質量は毎分 1.0×10^{-4} mol であった。\nここで、吸収した光子 1 mol あたりに生じた Fe^2+ の物質量を「量子収率 Φ」とよぶ。気体定数 R = 8.3×10^{3} Pa·L/(K·mol)。",
  "fig": "<svg viewBox=\"0 0 320 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" fill=\"none\" stroke=\"currentColor\"><rect x=\"20\" y=\"40\" width=\"110\" height=\"80\" rx=\"6\" stroke-width=\"1.5\"/><path d=\"M20 60 H130\" stroke-width=\"1\"/><text x=\"75\" y=\"95\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">[Fe(C₂O₄)₃]³⁻</text><text x=\"75\" y=\"112\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">水溶液 100 mL</text><text x=\"180\" y=\"22\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">光（一定の強さ）</text><path d=\"M60 4 L70 16 L62 16 L72 34\" stroke-width=\"1.5\"/><path d=\"M90 4 L100 16 L92 16 L102 34\" stroke-width=\"1.5\"/><path d=\"M140 80 H175\" stroke-width=\"2\"/><path d=\"M168 74 L176 80 L168 86\" stroke-width=\"2\"/><text x=\"250\" y=\"62\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">Fe²⁺ が生じる</text><text x=\"250\" y=\"84\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">C₂O₄²⁻ が遊離する</text><text x=\"250\" y=\"106\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">CO₂ が発生する</text><rect x=\"185\" y=\"44\" width=\"130\" height=\"74\" rx=\"6\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/></svg>",
  "table": {
   "cols": [
    "照射時間（分）",
    "0",
    "2",
    "4",
    "6",
    "8"
   ],
   "rows": [
    [
     "生じた Fe^2+（×10^{-4} mol）",
     "0",
     "2.4",
     "4.8",
     "7.2",
     "9.6"
    ]
   ]
  },
  "qs": [
   {
    "q": "この反応で酸化数が変化する原子について述べた文として最も適当なものを一つ選べ。",
    "c": [
     "Fe 原子は還元され、C 原子の一部は酸化される。",
     "Fe 原子は酸化され、C 原子の一部は還元される。",
     "Fe 原子は還元され、O 原子の一部は酸化される。",
     "光による分解なので、酸化数が変化する原子はない。"
    ],
    "a": 0,
    "pt": 3,
    "e": "Fe は +3 → +2 で還元される。シュウ酸イオン中の C は +3、CO2 中の C は +4 なので酸化される（C2O4^2- 1 個から CO2 2 個で電子 2 個を放出）。反応式では Fe^3+ 2 個が受け取る電子 2 個とつり合っている。O の酸化数は −2 のまま変わらない。"
   },
   {
    "q": "光を 6 分間当てたときに発生した CO2 の体積は、27 ℃、1.0×10^{5} Pa で何 mL か。最も適当な数値を一つ選べ。ただし、CO2 は水に溶けずにすべて気体として得られたものとする。",
    "c": [
     "9.0",
     "18",
     "36",
     "45",
     "72"
    ],
    "a": 1,
    "pt": 4,
    "e": "反応式より Fe^2+ : CO2 = 2 : 2 = 1 : 1。表より 6 分で Fe^2+ 7.2×10^{-4} mol なので CO2 も 7.2×10^{-4} mol。V = nRT/P = 7.2×10^{-4}×8.3×10^{3}×300 ÷ (1.0×10^{5}) = 1.79×10^{-2} L ≒ 18 mL。C2O4^2- の係数 5 と比べて 2.5 倍する（45 mL）のは誤り。"
   },
   {
    "q": "新たに同じ溶液を用意し、はじめの 4 分間は光を当て、次の 4 分間は暗所に置き、その後再び 4 分間光を当てた。生じた Fe^2+ の物質量の時間変化を表すグラフとして最も適当なものを一つ選べ。",
    "fig": "<svg viewBox=\"0 0 320 250\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" fill=\"none\" stroke=\"currentColor\"><path d=\"M36 18 V88 H146\" stroke-width=\"1.5\"/><text x=\"32\" y=\"14\" font-size=\"13\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-weight=\"bold\">①</text><polyline points=\"36.0,88.0 146.0,18.0\" stroke-width=\"2\"/><path d=\"M72.7 18 V88\" stroke-width=\"0.8\" stroke-dasharray=\"2 3\"/><path d=\"M109.3 18 V88\" stroke-width=\"0.8\" stroke-dasharray=\"2 3\"/><text x=\"54.33333333333333\" y=\"102\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">光</text><text x=\"91.0\" y=\"102\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">暗</text><text x=\"127.66666666666667\" y=\"102\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">光</text><path d=\"M196 18 V88 H306\" stroke-width=\"1.5\"/><text x=\"192\" y=\"14\" font-size=\"13\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-weight=\"bold\">②</text><polyline points=\"196.0,88.0 232.7,53.0 269.3,70.5 306.0,35.5\" stroke-width=\"2\"/><path d=\"M232.7 18 V88\" stroke-width=\"0.8\" stroke-dasharray=\"2 3\"/><path d=\"M269.3 18 V88\" stroke-width=\"0.8\" stroke-dasharray=\"2 3\"/><text x=\"214.33333333333334\" y=\"102\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">光</text><text x=\"251.0\" y=\"102\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">暗</text><text x=\"287.6666666666667\" y=\"102\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">光</text><path d=\"M36 128 V198 H146\" stroke-width=\"1.5\"/><text x=\"32\" y=\"124\" font-size=\"13\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-weight=\"bold\">③</text><polyline points=\"36.0,198.0 72.7,163.0 109.3,163.0 146.0,128.0\" stroke-width=\"2\"/><path d=\"M72.7 128 V198\" stroke-width=\"0.8\" stroke-dasharray=\"2 3\"/><path d=\"M109.3 128 V198\" stroke-width=\"0.8\" stroke-dasharray=\"2 3\"/><text x=\"54.33333333333333\" y=\"212\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">光</text><text x=\"91.0\" y=\"212\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">暗</text><text x=\"127.66666666666667\" y=\"212\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">光</text><path d=\"M196 128 V198 H306\" stroke-width=\"1.5\"/><text x=\"192\" y=\"124\" font-size=\"13\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-weight=\"bold\">④</text><polyline points=\"196.0,198.0 232.7,163.0 269.3,163.0 306.0,163.0\" stroke-width=\"2\"/><path d=\"M232.7 128 V198\" stroke-width=\"0.8\" stroke-dasharray=\"2 3\"/><path d=\"M269.3 128 V198\" stroke-width=\"0.8\" stroke-dasharray=\"2 3\"/><text x=\"214.33333333333334\" y=\"212\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">光</text><text x=\"251.0\" y=\"212\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">暗</text><text x=\"287.6666666666667\" y=\"212\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">光</text><text x=\"8\" y=\"232\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">横軸：時間（光＝光を当てる、暗＝暗所）</text><text x=\"8\" y=\"247\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">縦軸：生じた Fe²⁺ の物質量（各グラフ共通）</text></svg>",
    "c": [
     "①",
     "②",
     "③",
     "④"
    ],
    "a": 2,
    "pt": 3,
    "e": "この反応は光を吸収したときだけ進み、暗所では変化しない（設定文）。よって暗所の間は Fe^2+ の量は一定に保たれ、再び光を当てると同じ速さ（毎分 1.2×10^{-4} mol）で増加する。錯イオンは 5.00×10^{-3} mol あるので 12 分後（1.44×10^{-3} mol）でもまだ十分残っている。③が正しい。"
   },
   {
    "q": "この実験の量子収率 Φ として最も適当な数値を一つ選べ。",
    "c": [
     "0.60",
     "0.83",
     "1.2",
     "2.4",
     "3.0"
    ],
    "a": 2,
    "pt": 4,
    "e": "表より Fe^2+ は 2 分ごとに 2.4×10^{-4} mol、すなわち毎分 1.2×10^{-4} mol 生じる。吸収した光子は毎分 1.0×10^{-4} mol なので Φ = 1.2×10^{-4} ÷ (1.0×10^{-4}) = 1.2。逆に割ると 0.83 になる。"
   },
   {
    "q": "問4で求めた Φ の値から考えられることとして最も適当なものを一つ選べ。",
    "c": [
     "光子 1 個を吸収して生じた中間体が、さらに別の錯イオンを還元する段階を含んでいると考えられる。",
     "溶液に吸収されなかった光も反応に使われたため、Φ が大きくなったと考えられる。",
     "Φ が 1 より大きいので、この反応は光を当てなくても進むと考えられる。",
     "Φ が 1 を超えることはエネルギー保存の法則に反するので、測定の誤りである。"
    ],
    "a": 0,
    "pt": 3,
    "e": "Φ > 1 は、光子 1 個で Fe^3+ が 1 個より多く還元されたことを意味する。光で 1 個の錯イオンが分解して生じた中間体（ラジカル）がもう 1 個の錯イオンを還元する、といった光を必要としない後続段階があれば説明できる。光はすべて吸収されたとしており、暗所では進まない（問3）ので②③は誤り。"
   }
  ]
 },
 {
  "id": "kc-x-2",
  "tag": "総合",
  "key": "yuki-f14",
  "title": "グルコースの α型・β型の平衡（旋光度で追う）",
  "time": 720,
  "intro": "グルコースの結晶（α型）を水に溶かすと、環がいったん開いて鎖状構造を経由し、β型との間で次の平衡が成り立つ。鎖状構造の割合はごくわずかなので無視できる。\nα-グルコース ⇄ β-グルコース\nグルコースの水溶液は、偏光の振動面を回転させる性質（旋光性）をもち、その大きさ（旋光度）は、同じ濃度で比べると α型のみなら +112、β型のみなら +19 である。α型と β型の混合物の水溶液の旋光度は、それぞれの値にそれぞれの物質量の割合（モル分率）をかけて足し合わせたものに等しいとする。\n25 ℃ で α型を水に溶かして旋光度を測定し続けると、値はしだいに変化して +52.5 で一定になった。なお、α型・β型それぞれの旋光度の値は温度によらないものとする。",
  "fig": "<svg viewBox=\"0 0 320 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" fill=\"none\" stroke=\"currentColor\"><path d=\"M15,60 L35,42 L75,42 L95,60 L75,78 L35,78 Z\" stroke-width=\"1.5\"/><rect x=\"68\" y=\"34\" width=\"14\" height=\"14\" style=\"fill:var(--bg,#fff)\" stroke=\"none\"/><text x=\"75\" y=\"46\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">O</text><text x=\"103\" y=\"64\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">C1</text><path d=\"M95 60 V42\" stroke-width=\"1.2\"/><text x=\"95\" y=\"38\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">H</text><path d=\"M95 60 V82\" stroke-width=\"1.2\"/><text x=\"95\" y=\"94\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">OH</text><text x=\"70\" y=\"118\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">α型（+112）</text><path d=\"M185,60 L205,42 L245,42 L265,60 L245,78 L205,78 Z\" stroke-width=\"1.5\"/><rect x=\"238\" y=\"34\" width=\"14\" height=\"14\" style=\"fill:var(--bg,#fff)\" stroke=\"none\"/><text x=\"245\" y=\"46\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">O</text><text x=\"273\" y=\"64\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">C1</text><path d=\"M265 60 V38\" stroke-width=\"1.2\"/><text x=\"265\" y=\"34\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">OH</text><path d=\"M265 60 V78\" stroke-width=\"1.2\"/><text x=\"265\" y=\"90\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">H</text><text x=\"240\" y=\"118\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">β型（+19）</text><path d=\"M118 52 H162\" stroke-width=\"1.5\"/><path d=\"M156 47 L163 52\" stroke-width=\"1.5\"/><path d=\"M162 64 H118\" stroke-width=\"1.5\"/><path d=\"M124 69 L117 64\" stroke-width=\"1.5\"/><text x=\"140\" y=\"42\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">鎖状</text><text x=\"140\" y=\"84\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">構造を経由</text></svg>",
  "qs": [
   {
    "q": "グルコースの構造や性質に関する記述として正しいものを一つ選べ。",
    "c": [
     "α型と β型は、互いに鏡像異性体の関係にある。",
     "α型と β型は、1 位の炭素原子に結合した H 原子と OH 基の向きが異なる。",
     "鎖状構造はケトン基（カルボニル基）をもつので、還元性を示す。",
     "水溶液中では、鎖状構造が最も多く存在する。"
    ],
    "a": 1,
    "pt": 3,
    "e": "α型・β型は環の 1 位の C 原子（ヘミアセタール構造の C）での H と OH の向きだけが異なる立体異性体で、鏡像の関係ではない。鎖状構造はホルミル基（アルデヒド基）をもち、これが還元性の原因。鎖状構造の割合はごくわずかである（設定文）。"
   },
   {
    "q": "同じ濃度で、α型を溶かした場合（実線）と β型を溶かした場合（破線）について、溶かしてからの旋光度の時間変化を表すグラフとして最も適当なものを一つ選べ。",
    "fig": "<svg viewBox=\"0 0 320 268\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" fill=\"none\" stroke=\"currentColor\"><path d=\"M40 18 V93 H145\" stroke-width=\"1.5\"/><text x=\"36\" y=\"14\" font-size=\"13\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-weight=\"bold\">①</text><text x=\"145\" y=\"107\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">時間</text><path d=\"M37 23.0 H40\" stroke-width=\"1\"/><text x=\"35\" y=\"27.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">112</text><path d=\"M37 60.2 H40\" stroke-width=\"1\"/><text x=\"35\" y=\"64.1875\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">52.5</text><path d=\"M37 81.1 H40\" stroke-width=\"1\"/><text x=\"35\" y=\"85.125\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">19</text><polyline points=\"40.0,23.0 44.4,31.9 48.8,39.5 53.1,45.9 57.5,51.3 61.9,55.9 66.2,59.7 70.6,63.0 75.0,65.8 79.4,68.2 83.8,70.1 88.1,71.8 92.5,73.3 96.9,74.5 101.2,75.5 105.6,76.4 110.0,77.1 114.4,77.7 118.8,78.2 123.1,78.7 127.5,79.1 131.9,79.4 136.2,79.6 140.6,79.9 145.0,80.1\" stroke-width=\"2\"/><polyline points=\"40.0,81.1 44.4,72.2 48.8,64.6 53.1,58.3 57.5,52.8 61.9,48.3 66.2,44.4 70.6,41.1 75.0,38.3 79.4,36.0 83.8,34.0 88.1,32.3 92.5,30.9 96.9,29.7 101.2,28.6 105.6,27.8 110.0,27.0 114.4,26.4 118.8,25.9 123.1,25.4 127.5,25.1 131.9,24.8 136.2,24.5 140.6,24.3 145.0,24.1\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><path d=\"M200 18 V93 H305\" stroke-width=\"1.5\"/><text x=\"196\" y=\"14\" font-size=\"13\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-weight=\"bold\">②</text><text x=\"305\" y=\"107\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">時間</text><path d=\"M197 23.0 H200\" stroke-width=\"1\"/><text x=\"195\" y=\"27.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">112</text><path d=\"M197 60.2 H200\" stroke-width=\"1\"/><text x=\"195\" y=\"64.1875\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">52.5</text><path d=\"M197 81.1 H200\" stroke-width=\"1\"/><text x=\"195\" y=\"85.125\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">19</text><polyline points=\"200.0,23.0 204.4,28.7 208.8,33.5 213.1,37.6 217.5,41.1 221.9,44.0 226.2,46.5 230.6,48.6 235.0,50.4 239.4,51.9 243.8,53.2 248.1,54.2 252.5,55.2 256.9,55.9 261.2,56.6 265.6,57.1 270.0,57.6 274.4,58.0 278.8,58.3 283.1,58.6 287.5,58.9 291.9,59.1 296.2,59.2 300.6,59.4 305.0,59.5\" stroke-width=\"2\"/><polyline points=\"200.0,81.1 204.4,77.9 208.8,75.2 213.1,72.9 217.5,70.9 221.9,69.3 226.2,67.9 230.6,66.7 235.0,65.7 239.4,64.9 243.8,64.1 248.1,63.5 252.5,63.0 256.9,62.6 261.2,62.2 265.6,61.9 270.0,61.6 274.4,61.4 278.8,61.2 283.1,61.1 287.5,60.9 291.9,60.8 296.2,60.7 300.6,60.6 305.0,60.6\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><path d=\"M40 133 V208 H145\" stroke-width=\"1.5\"/><text x=\"36\" y=\"129\" font-size=\"13\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-weight=\"bold\">③</text><text x=\"145\" y=\"222\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">時間</text><path d=\"M37 138.0 H40\" stroke-width=\"1\"/><text x=\"35\" y=\"142.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">112</text><path d=\"M37 175.2 H40\" stroke-width=\"1\"/><text x=\"35\" y=\"179.1875\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">52.5</text><path d=\"M37 196.1 H40\" stroke-width=\"1\"/><text x=\"35\" y=\"200.125\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">19</text><polyline points=\"40.0,138.0 44.4,143.7 48.8,148.5 53.1,152.6 57.5,156.1 61.9,159.0 66.2,161.5 70.6,163.6 75.0,165.4 79.4,166.9 83.8,168.2 88.1,169.2 92.5,170.2 96.9,170.9 101.2,171.6 105.6,172.1 110.0,172.6 114.4,173.0 118.8,173.3 123.1,173.6 127.5,173.9 131.9,174.1 136.2,174.2 140.6,174.4 145.0,174.5\" stroke-width=\"2\"/><polyline points=\"40.0,196.1 44.4,196.1 48.8,196.1 53.1,196.1 57.5,196.1 61.9,196.1 66.2,196.1 70.6,196.1 75.0,196.1 79.4,196.1 83.8,196.1 88.1,196.1 92.5,196.1 96.9,196.1 101.2,196.1 105.6,196.1 110.0,196.1 114.4,196.1 118.8,196.1 123.1,196.1 127.5,196.1 131.9,196.1 136.2,196.1 140.6,196.1 145.0,196.1\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><path d=\"M200 133 V208 H305\" stroke-width=\"1.5\"/><text x=\"196\" y=\"129\" font-size=\"13\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-weight=\"bold\">④</text><text x=\"305\" y=\"222\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">時間</text><path d=\"M197 138.0 H200\" stroke-width=\"1\"/><text x=\"195\" y=\"142.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">112</text><path d=\"M197 175.2 H200\" stroke-width=\"1\"/><text x=\"195\" y=\"179.1875\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">52.5</text><path d=\"M197 196.1 H200\" stroke-width=\"1\"/><text x=\"195\" y=\"200.125\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">19</text><polyline points=\"200.0,138.0 204.4,142.4 208.8,146.1 213.1,149.3 217.5,152.0 221.9,154.3 226.2,156.2 230.6,157.8 235.0,159.2 239.4,160.3 243.8,161.3 248.1,162.2 252.5,162.9 256.9,163.5 261.2,164.0 265.6,164.4 270.0,164.8 274.4,165.1 278.8,165.3 283.1,165.5 287.5,165.7 291.9,165.9 296.2,166.0 300.6,166.1 305.0,166.2\" stroke-width=\"2\"/><polyline points=\"200.0,196.1 204.4,194.1 208.8,192.4 213.1,191.0 217.5,189.7 221.9,188.7 226.2,187.8 230.6,187.1 235.0,186.5 239.4,185.9 243.8,185.5 248.1,185.1 252.5,184.8 256.9,184.5 261.2,184.3 265.6,184.1 270.0,183.9 274.4,183.8 278.8,183.7 283.1,183.6 287.5,183.5 291.9,183.4 296.2,183.3 300.6,183.3 305.0,183.2\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"8\" y=\"252\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">縦軸：旋光度　実線：α型を溶かした場合</text><text x=\"8\" y=\"265\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">破線：β型を溶かした場合</text></svg>",
    "c": [
     "①",
     "②",
     "③",
     "④"
    ],
    "a": 1,
    "pt": 4,
    "e": "平衡状態はどちらから出発しても同じになる。α型から出発すると +112 から減少し、β型から出発すると +19 から増加して、どちらも同じ値 +52.5 に近づく②が正しい。①は完全に入れ替わる、③は β型が変化しない、④は到達値が異なる点が誤り。"
   },
   {
    "q": "25 ℃ の平衡状態における α型のモル分率として最も適当な数値を一つ選べ。",
    "c": [
     "0.28",
     "0.36",
     "0.47",
     "0.50",
     "0.64"
    ],
    "a": 1,
    "pt": 4,
    "e": "α型のモル分率を x とすると 112x + 19(1 − x) = 52.5。93x = 33.5 より x = 0.360 ≒ 0.36。0.64 は β型のモル分率、0.47 は 52.5 ÷ 112 として β型の寄与を無視した誤り。"
   },
   {
    "q": "25 ℃ における平衡定数 K = [β-グルコース]/[α-グルコース] として最も適当な数値を一つ選べ。",
    "c": [
     "0.36",
     "0.56",
     "1.0",
     "1.8",
     "2.8"
    ],
    "a": 3,
    "pt": 4,
    "e": "問3より平衡時の α型 0.360、β型 0.640（同じ溶液中なので濃度比 = モル分率の比）。K = 0.640 ÷ 0.360 = 1.78 ≒ 1.8。逆数をとると 0.56 になる。"
   },
   {
    "q": "同じ実験を 40 ℃ で行うと、平衡状態での旋光度は +54.4 となった。このことから考えられる、40 ℃ における平衡定数 K の変化と、α型 → β型 の反応エンタルピー ΔH の符号の組合せとして最も適当なものを一つ選べ。",
    "c": [
     "K は大きくなり、ΔH < 0",
     "K は大きくなり、ΔH > 0",
     "K は小さくなり、ΔH < 0",
     "K は小さくなり、ΔH > 0"
    ],
    "a": 2,
    "pt": 4,
    "e": "40 ℃ では 112x + 19(1 − x) = 54.4 より x = 0.381 で α型の割合が増え、K = 0.619 ÷ 0.381 = 1.62 と小さくなる。温度を上げると吸熱方向に平衡が移動するので、α型 → β型 は発熱反応、すなわち ΔH < 0 である。"
   }
  ]
 },
 {
  "id": "kc-x-3",
  "tag": "総合",
  "key": "riron-u14",
  "title": "吸光光度法で川の水の鉄を測る",
  "time": 720,
  "intro": "水溶液に光を通すと、溶質が光の一部を吸収するため、出てくる光の強さ I は入射光の強さ I_{0} より小さくなる。T = I/I_{0} を透過率、A = log_{10}(I_{0}/I) を吸光度という。溶液が十分に薄いとき、吸光度 A は溶質のモル濃度 c [mol/L] と光路長 l [cm] に比例し、A = εcl と表される（ε はモル吸光係数、物質と光の波長で決まる定数）。\nFe^2+ は 1,10-フェナントロリンと安定な錯イオンをつくり、溶液はだいだい赤色を示す。Fe^2+ をすべてこの錯イオンにした標準溶液を光路長 1.0 cm のセルに入れ、一定の波長の光で透過率を測定したところ、下の表の結果を得た。必要があれば log_{10}2 = 0.30、Fe = 56 を用いよ。",
  "fig": "<svg viewBox=\"0 0 320 110\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" fill=\"none\" stroke=\"currentColor\"><circle cx=\"28\" cy=\"55\" r=\"14\" stroke-width=\"1.5\"/><text x=\"28\" y=\"90\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">光源</text><rect x=\"60\" y=\"35\" width=\"14\" height=\"40\" stroke-width=\"1.5\"/><text x=\"67\" y=\"28\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">フィルター</text><path d=\"M44 55 H58 M76 55 H128\" stroke-width=\"2\"/><path d=\"M121 50 L128 55 L121 60\" stroke-width=\"2\"/><text x=\"102\" y=\"47\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">I₀</text><rect x=\"132\" y=\"28\" width=\"58\" height=\"54\" stroke-width=\"1.5\"/><path d=\"M134 40 H188\" stroke-width=\"0.8\"/><text x=\"161\" y=\"66\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">試料</text><path d=\"M132 98 H190\" stroke-width=\"1\"/><path d=\"M132 94 V102 M190 94 V102\" stroke-width=\"1\"/><text x=\"161\" y=\"109\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">光路長 l</text><path d=\"M194 55 H246\" stroke-width=\"2\"/><path d=\"M239 50 L246 55 L239 60\" stroke-width=\"2\"/><text x=\"220\" y=\"47\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">I</text><rect x=\"250\" y=\"35\" width=\"44\" height=\"40\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"272\" y=\"59\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">検出器</text></svg>",
  "table": {
   "cols": [
    "Fe^2+ の濃度（×10^{-5} mol/L）",
    "1.0",
    "2.0",
    "3.0",
    "4.0"
   ],
   "rows": [
    [
     "透過率 T",
     "0.79",
     "0.63",
     "0.50",
     "0.40"
    ]
   ]
  },
  "qs": [
   {
    "q": "この錯イオンの水溶液がだいだい赤色に見える理由として最も適当なものを一つ選べ。",
    "c": [
     "だいだい赤色の光を吸収するから。",
     "だいだい赤色の補色である青緑色の光を吸収するから。",
     "すべての色の光を同じ割合で吸収するから。",
     "光を吸収してだいだい赤色の光を発光するから。"
    ],
    "a": 1,
    "pt": 3,
    "e": "溶液の色は、吸収されずに透過した光の色である。白色光から青緑色の光が吸収されると、残りの光がその補色のだいだい赤色に見える。測定にも、よく吸収される青緑色付近の波長の光を用いる。"
   },
   {
    "q": "表の値を用いて、横軸に Fe^2+ の濃度をとってグラフをかいたとき、縦軸を次のどの量にすると原点を通る直線になるか。最も適当なものを一つ選べ。",
    "c": [
     "T",
     "1/T",
     "1 − T",
     "log_{10}T",
     "T^{2}"
    ],
    "a": 3,
    "pt": 4,
    "e": "log_{10}T = log_{10}(I/I_{0}) = −A = −εcl なので、log_{10}T は濃度に比例する（傾き負の直線）。実際 log_{10}0.79 ≒ −0.10、log_{10}0.63 ≒ −0.20、log_{10}0.50 = −0.30、log_{10}0.40 ≒ −0.40。1 − T は 0.21, 0.37, 0.50, 0.60 で比例しない。"
   },
   {
    "q": "この錯イオンのモル吸光係数 ε [L/(mol·cm)] として最も適当な数値を一つ選べ。",
    "c": [
     "1.0×10^{3}",
     "1.0×10^{4}",
     "2.3×10^{4}",
     "5.0×10^{4}",
     "1.0×10^{5}"
    ],
    "a": 1,
    "pt": 3,
    "e": "c = 3.0×10^{-5} mol/L のとき T = 0.50 より A = log_{10}2 = 0.30。ε = A/(cl) = 0.30 ÷ (3.0×10^{-5}×1.0) = 1.0×10^{4}。自然対数（ln 2 = 0.69）を使うと 2.3×10^{4} になる。"
   },
   {
    "q": "川の水 20.0 mL をとり、含まれる鉄をすべて Fe^2+ にしてから 1,10-フェナントロリンを十分に加え、水で全体を 100 mL とした。この溶液を光路長 2.0 cm のセルに入れて同じ波長で測定すると、透過率は 0.50 であった。同じ溶液を光路長 1.0 cm のセルで測定したときの透過率として最も適当な数値を一つ選べ。",
    "c": [
     "0.25",
     "0.50",
     "0.71",
     "0.75",
     "1.0"
    ],
    "a": 2,
    "pt": 3,
    "e": "光路長を半分にすると吸光度も半分。2.0 cm で A = 0.30 なので 1.0 cm では A = 0.15、T = 10^{-0.15} = (10^{-0.30})^{1/2} = √0.50 ≒ 0.71。透過率そのものは光路長に比例しないので 1.0 は誤り。0.25 は光路長を 2 倍にした場合。"
   },
   {
    "q": "問4の結果から、もとの川の水に含まれていた鉄の濃度は何 mg/L か。最も適当な数値を一つ選べ。",
    "c": [
     "0.84",
     "1.7",
     "2.1",
     "4.2",
     "8.4"
    ],
    "a": 3,
    "pt": 5,
    "e": "測定溶液：c = A/(εl) = 0.30 ÷ (1.0×10^{4}×2.0) = 1.5×10^{-5} mol/L。20.0 mL を 100 mL にうすめたので、もとの水は 5 倍の 7.5×10^{-5} mol/L。7.5×10^{-5}×56 = 4.2×10^{-3} g/L = 4.2 mg/L。光路長 2.0 cm を忘れると 8.4、希釈を忘れると 0.84、両方忘れると 1.7。"
   }
  ]
 },
 {
  "id": "kc-x-4",
  "tag": "総合",
  "key": "riron-u14",
  "title": "質量分析で分子を見分ける",
  "time": 660,
  "intro": "質量分析法では、気体にした分子に電子を衝突させて電子 1 個を失わせ、1 価の陽イオンにする。陽イオンは電場や磁場の中を飛ぶあいだに「質量 ÷ 電荷」（m/z）の値ごとに分けられ、m/z を横軸、イオンの数（相対強度）を縦軸にとった質量スペクトルが得られる。電荷は +1 なので、m/z の値はイオンの質量数の和に等しい。分子そのものが陽イオンになったもの（分子イオン）のほかに、分子の結合が切れて生じた断片の陽イオンも観測される。\n天然の塩素には ^{35}Cl と ^{37}Cl が 3 : 1、臭素には ^{79}Br と ^{81}Br が 1 : 1 の物質量比で含まれる。H、C、O はそれぞれ ^{1}H、^{12}C、^{16}O のみとし、同位体の組合せの割合は、各原子の同位体の存在比のみで決まるものとする。",
  "qs": [
   {
    "q": "塩素分子 Cl2 の質量スペクトルで、分子イオンによるピークの m/z と強度比の組合せとして正しいものを一つ選べ。",
    "c": [
     "70、72 が 3 : 1",
     "70、72、74 が 1 : 2 : 1",
     "70、72、74 が 9 : 3 : 1",
     "70、72、74 が 9 : 6 : 1",
     "70、72、74 が 3 : 2 : 1"
    ],
    "a": 3,
    "pt": 3,
    "e": "^{35}Cl–^{35}Cl（70）は (3/4)^{2} = 9/16、^{35}Cl–^{37}Cl（72）は 2×(3/4)×(1/4) = 6/16（どちらの原子が ^{37}Cl でもよいので 2 倍）、^{37}Cl–^{37}Cl（74）は (1/4)^{2} = 1/16。よって 9 : 6 : 1。2 倍を忘れると 9 : 3 : 1 になる。"
   },
   {
    "q": "炭素・水素・塩素からなる化合物 X の質量スペクトルを下に示す。m/z 84、86、88 のピークは分子イオン、m/z 49、51 のピークは断片イオンによるものである。X として最も適当なものを一つ選べ。",
    "fig": "<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" fill=\"none\" stroke=\"currentColor\"><path d=\"M40 20 V160 H300\" stroke-width=\"1.5\"/><path d=\"M40.0 160 V164\" stroke-width=\"1\"/><text x=\"40.0\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">40</text><path d=\"M87.3 160 V164\" stroke-width=\"1\"/><text x=\"87.27272727272728\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">50</text><path d=\"M134.5 160 V164\" stroke-width=\"1\"/><text x=\"134.54545454545456\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">60</text><path d=\"M181.8 160 V164\" stroke-width=\"1\"/><text x=\"181.8181818181818\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">70</text><path d=\"M229.1 160 V164\" stroke-width=\"1\"/><text x=\"229.0909090909091\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">80</text><path d=\"M276.4 160 V164\" stroke-width=\"1\"/><text x=\"276.3636363636364\" y=\"176\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">90</text><path d=\"M36 160.0 H40\" stroke-width=\"1\"/><text x=\"34\" y=\"164.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">0</text><path d=\"M36 90.0 H40\" stroke-width=\"1\"/><text x=\"34\" y=\"94.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">50</text><path d=\"M36 20.0 H40\" stroke-width=\"1\"/><text x=\"34\" y=\"24.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">100</text><path d=\"M82.5 160 V20.0\" stroke-width=\"3\"/><text x=\"82.54545454545455\" y=\"16.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">49</text><path d=\"M92.0 160 V113.8\" stroke-width=\"3\"/><text x=\"92.0\" y=\"109.8\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">51</text><path d=\"M248.0 160 V76.0\" stroke-width=\"3\"/><text x=\"248.0\" y=\"72.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">84</text><path d=\"M257.5 160 V104.0\" stroke-width=\"3\"/><text x=\"257.45454545454544\" y=\"100.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">86</text><path d=\"M266.9 160 V150.2\" stroke-width=\"3\"/><text x=\"266.9090909090909\" y=\"146.2\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">88</text><text x=\"300\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">m/z</text><text x=\"10\" y=\"14\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">相対強度</text></svg>",
    "c": [
     "CH3Cl",
     "CH2Cl2",
     "CHCl3",
     "C2H5Cl",
     "C2H4Cl2"
    ],
    "a": 1,
    "pt": 4,
    "e": "分子イオンが 84 : 86 : 88 ≒ 9 : 6 : 1 の 3 本なので Cl を 2 個含む（問1と同じ比）。最も軽い分子イオン 84 から Cl2 分（35×2 = 70）を引くと 14 = CH2 なので CH2Cl2。m/z 49、51（3 : 1）は Cl 1 個を失った CH2Cl^+ である。C2H4Cl2 なら 98 になる。"
   },
   {
    "q": "ブロモクロロメタン CH2BrCl の分子イオンは m/z 128、130、132 にピークを示す。これらの強度比として最も適当なものを一つ選べ。",
    "c": [
     "1 : 1 : 1",
     "1 : 2 : 1",
     "3 : 1 : 1",
     "3 : 4 : 1",
     "9 : 6 : 1"
    ],
    "a": 3,
    "pt": 4,
    "e": "128 は ^{79}Br・^{35}Cl：(1/2)(3/4) = 3/8。130 は ^{81}Br・^{35}Cl と ^{79}Br・^{37}Cl の 2 通り：(1/2)(3/4) + (1/2)(1/4) = 4/8。132 は ^{81}Br・^{37}Cl：(1/2)(1/4) = 1/8。よって 3 : 4 : 1。質量数の和が同じになる組合せを足し合わせるのがポイント。"
   },
   {
    "q": "アルコールでは、ヒドロキシ基が結合した炭素原子と、その隣の炭素原子との間の結合が切れやすく、ヒドロキシ基を含む側が陽イオンとして観測されやすい。分子式 C3H8O のアルコール A の質量スペクトルでは、m/z 60 に小さなピーク、m/z 45 に最も強いピークが現れ、m/z 31 のピークはほとんど見られなかった。A として最も適当なものを一つ選べ。",
    "c": [
     "1-プロパノール",
     "2-プロパノール",
     "エチルメチルエーテル",
     "エタノール"
    ],
    "a": 1,
    "pt": 4,
    "e": "分子イオン 60 は C3H8O（12×3 + 8 + 16 = 60）。2-プロパノール CH3CH(OH)CH3 は OH の付いた C と隣の C の結合が切れて CH3 (15) を失い、CH3CH(OH)^+（m/z 45）を生じる。1-プロパノールなら C2H5 を失った CH2OH^+（m/z 31）が強く出る。エーテルはアルコールではなく、エタノールは分子量 46。"
   },
   {
    "q": "A を硫酸酸性の二クロム酸カリウム水溶液で酸化して得られる有機化合物 B について、銀鏡反応とヨードホルム反応の結果の組合せとして正しいものを一つ選べ。",
    "c": [
     "銀鏡反応：示す　ヨードホルム反応：示す",
     "銀鏡反応：示す　ヨードホルム反応：示さない",
     "銀鏡反応：示さない　ヨードホルム反応：示す",
     "銀鏡反応：示さない　ヨードホルム反応：示さない"
    ],
    "a": 2,
    "pt": 3,
    "e": "第二級アルコールの 2-プロパノールを酸化するとケトンのアセトン CH3COCH3 になる。アセトンはホルミル基をもたないので銀鏡反応を示さず、CH3CO– 構造をもつのでヨードホルム反応を示す。"
   }
  ]
 },
 {
  "id": "kc-x-5",
  "tag": "総合",
  "key": "yuki-k8",
  "title": "原油からペットボトルへ",
  "time": 780,
  "intro": "原油は、加熱して分留塔（図）に送ると、沸点範囲の異なる留分に分けられる。ナフサ（粗製ガソリン）を熱分解するとエチレンやプロペンが得られ、エチレンを酸化して得られるエチレンオキシド C2H4O に水を付加させるとエチレングリコール HOCH2CH2OH ができる。エチレングリコールと、p-キシレンを酸化して得られるテレフタル酸から、ペットボトルの原料のポリエチレンテレフタラート（PET）がつくられる。\n25 ℃ における生成エンタルピー [kJ/mol]：C2H4（気）+52、C2H4O（気）−53、H2O（液）−286、HOCH2CH2OH（液）−460\n25 ℃ における蒸発エンタルピー [kJ/mol]：H2O 44、HOCH2CH2OH 65\n原子量：H 1.0、C 12、O 16",
  "fig": "<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" fill=\"none\" stroke=\"currentColor\"><rect x=\"120\" y=\"14\" width=\"56\" height=\"170\" rx=\"8\" stroke-width=\"1.5\"/><path d=\"M122 50 H174\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><path d=\"M122 82 H174\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><path d=\"M122 114 H174\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><path d=\"M122 146 H174\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><path d=\"M60 172 H118\" stroke-width=\"2\"/><path d=\"M111 167 L118 172 L111 177\" stroke-width=\"2\"/><text x=\"50\" y=\"166\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">加熱した</text><text x=\"50\" y=\"180\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">原油</text><path d=\"M176 24 H222\" stroke-width=\"2\"/><path d=\"M215 19 L222 24 L215 29\" stroke-width=\"2\"/><path d=\"M176 64 H222\" stroke-width=\"2\"/><path d=\"M215 59 L222 64 L215 69\" stroke-width=\"2\"/><path d=\"M176 98 H222\" stroke-width=\"2\"/><path d=\"M215 93 L222 98 L215 103\" stroke-width=\"2\"/><path d=\"M176 130 H222\" stroke-width=\"2\"/><path d=\"M215 125 L222 130 L215 135\" stroke-width=\"2\"/><path d=\"M148 184 V196\" stroke-width=\"2\"/><text x=\"228\" y=\"28\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">石油ガス</text><text x=\"228\" y=\"68\" font-size=\"13\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-weight=\"bold\">ア</text><text x=\"228\" y=\"102\" font-size=\"13\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-weight=\"bold\">イ</text><text x=\"228\" y=\"134\" font-size=\"13\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\" font-weight=\"bold\">ウ</text><text x=\"160\" y=\"198\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\" stroke=\"none\">エ（残油）</text><text x=\"100\" y=\"40\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">低温</text><text x=\"100\" y=\"140\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\">高温</text><path d=\"M88 50 V130\" stroke-width=\"1\"/><path d=\"M84 124 L88 132 L92 124\" stroke-width=\"1\"/></svg>",
  "qs": [
   {
    "q": "図の分留塔で得られる留分ア〜ウの名称の組合せとして最も適当なものを一つ選べ。",
    "c": [
     "ア 灯油　イ ナフサ　ウ 軽油",
     "ア ナフサ　イ 灯油　ウ 軽油",
     "ア ナフサ　イ 軽油　ウ 灯油",
     "ア 軽油　イ 灯油　ウ ナフサ",
     "ア 灯油　イ 軽油　ウ ナフサ"
    ],
    "a": 1,
    "pt": 3,
    "e": "分留塔は上ほど温度が低く、沸点の低い留分ほど上から取り出される。沸点範囲は 石油ガス ＜ ナフサ（約 30〜180 ℃）＜ 灯油（約 170〜250 ℃）＜ 軽油（約 240〜350 ℃）＜ 残油（重油・アスファルト）の順で、分子の炭素数が多いほど沸点が高い。"
   },
   {
    "q": "設定文の物質や高分子に関する記述として誤りを含むものを一つ選べ。",
    "c": [
     "ポリエチレンは、エチレンの付加重合で得られる。",
     "エチレングリコールは 2 価アルコールである。",
     "テレフタル酸は、p-キシレンのメチル基が酸化されて生じる 2 価カルボン酸である。",
     "PET は、テレフタル酸とエチレングリコールが付加重合して得られる。",
     "PET の分子中には、エステル結合がくり返し含まれる。"
    ],
    "a": 3,
    "pt": 3,
    "e": "PET はテレフタル酸のカルボキシ基とエチレングリコールのヒドロキシ基が、水を取り除きながらエステル結合をつくる縮合重合で得られるポリエステルである。付加重合は C=C などの二重結合が開いてつながる重合で、ポリエチレンがその例。"
   },
   {
    "q": "次の反応の反応エンタルピー ΔH_{1} [kJ] として最も適当な数値を一つ選べ。\nC2H4O（気）＋ H2O（液）→ HOCH2CH2OH（液）　ΔH_{1}",
    "c": [
     "−799",
     "−513",
     "−407",
     "−121",
     "+121"
    ],
    "a": 3,
    "pt": 4,
    "e": "ΔH =（生成物の生成エンタルピーの和）−（反応物の生成エンタルピーの和）= −460 − {(−53) + (−286)} = −460 + 339 = −121 kJ。符号を逆にすると +121、反応物を足してしまうと −799 になる。"
   },
   {
    "q": "次の反応の反応エンタルピー ΔH_{2} [kJ] として最も適当な数値を一つ選べ。\nC2H4O（気）＋ H2O（気）→ HOCH2CH2OH（気）　ΔH_{2}",
    "c": [
     "−186",
     "−142",
     "−121",
     "−100",
     "−56"
    ],
    "a": 3,
    "pt": 4,
    "e": "問3の反応と始めの状態も終わりの状態も異なるので、ΔH_{2} = ΔH_{1} とはならない。H2O（気）の生成エンタルピーは −286 + 44 = −242、HOCH2CH2OH（気）は −460 + 65 = −395。ΔH_{2} = −395 − {(−53) + (−242)} = −100 kJ。反応物の水が気体の分エネルギーが高く、生成物も気体で高いので、差し引き 21 kJ 小さい発熱になる。"
   },
   {
    "q": "24.0 g の PET のペットボトルを、化学的リサイクルとしてすべて加水分解し、テレフタル酸とエチレングリコールにもどした。得られるテレフタル酸は何 g か。ただし PET の分子は十分に長く、末端の影響は無視できるものとする。",
    "c": [
     "7.75",
     "17.5",
     "20.8",
     "24.0",
     "41.5"
    ],
    "a": 2,
    "pt": 4,
    "e": "PET のくり返し単位 –OC–C6H4–COO–CH2CH2–O– は C10H8O4 = 192。24.0 ÷ 192 = 0.125 mol の単位が、それぞれ H2O 2 分子を受け取ってテレフタル酸 C6H4(COOH)2（166）1 分子とエチレングリコール 1 分子になる。166×0.125 = 20.75 ≒ 20.8 g。7.75 g はエチレングリコールの質量。"
   }
  ]
 },
 {
  "id": "kc-x-6",
  "tag": "総合",
  "key": "riron-u4",
  "title": "川の水の汚れをはかる（COD）",
  "time": 660,
  "intro": "水中の有機物などの量の目安として、化学的酸素要求量（COD）が用いられる。COD は、試料水 1 L 中の物質を酸化するのに使われた酸化剤の量を、それと同じ数の電子を受け取る O2 の質量 [mg] に換算した値である。酸性水溶液中での O2 と MnO4^- のはたらきは次のとおり。\nO2 + 4H^+ + 4e^- → 2H2O\nMnO4^- + 8H^+ + 5e^- → Mn^2+ + 4H2O\nある川の水について図の操作を行ったところ、x = 4.20 mL であった。また、試料水の代わりに純水 100 mL を用いて同じ操作を行う実験（空試験）では、加熱中に KMnO4 がわずかに分解するため、x = 0.20 mL であった。O = 16。",
  "fig": "<svg viewBox=\"0 0 320 214\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" fill=\"none\" stroke=\"currentColor\"><rect x=\"6\" y=\"4\" width=\"308\" height=\"26\" rx=\"6\" stroke-width=\"1.3\"/><text x=\"160\" y=\"21\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">試料水 100 mL ＋ 希硫酸 ＋ 硫酸銀 Ag₂SO₄</text><path d=\"M160 30 V38\" stroke-width=\"1.5\"/><path d=\"M156 33 L160 39 L164 33\" stroke-width=\"1.5\"/><rect x=\"6\" y=\"40\" width=\"308\" height=\"26\" rx=\"6\" stroke-width=\"1.3\"/><text x=\"160\" y=\"57\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">5.00×10⁻³ mol/L KMnO₄ 水溶液 10.0 mL を加える</text><path d=\"M160 66 V74\" stroke-width=\"1.5\"/><path d=\"M156 69 L160 75 L164 69\" stroke-width=\"1.5\"/><rect x=\"6\" y=\"76\" width=\"308\" height=\"26\" rx=\"6\" stroke-width=\"1.3\"/><text x=\"160\" y=\"93\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">沸騰水浴で 30 分加熱（有機物が酸化される）</text><path d=\"M160 102 V110\" stroke-width=\"1.5\"/><path d=\"M156 105 L160 111 L164 105\" stroke-width=\"1.5\"/><rect x=\"6\" y=\"112\" width=\"308\" height=\"26\" rx=\"6\" stroke-width=\"1.3\"/><text x=\"160\" y=\"129\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">1.25×10⁻² mol/L Na₂C₂O₄ 水溶液 10.0 mL を加える</text><path d=\"M160 138 V146\" stroke-width=\"1.5\"/><path d=\"M156 141 L160 147 L164 141\" stroke-width=\"1.5\"/><rect x=\"6\" y=\"148\" width=\"308\" height=\"26\" rx=\"6\" stroke-width=\"1.3\"/><text x=\"160\" y=\"165\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">残った C₂O₄²⁻ を同じ KMnO₄ 水溶液で滴定</text><path d=\"M160 174 V182\" stroke-width=\"1.5\"/><path d=\"M156 177 L160 183 L164 177\" stroke-width=\"1.5\"/><rect x=\"6\" y=\"184\" width=\"308\" height=\"26\" rx=\"6\" stroke-width=\"1.3\"/><text x=\"160\" y=\"201\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">終点（うすい赤紫色が消えなくなる）まで x mL</text></svg>",
  "qs": [
   {
    "q": "硫酸酸性水溶液中で、KMnO4 1 mol と過不足なく反応するシュウ酸ナトリウム Na2C2O4 の物質量は何 mol か。",
    "c": [
     "0.40",
     "1.0",
     "2.0",
     "2.5",
     "5.0"
    ],
    "a": 3,
    "pt": 3,
    "e": "C2O4^2- → 2CO2 + 2e^- で C2O4^2- 1 mol は電子 2 mol を放出し、MnO4^- 1 mol は電子 5 mol を受け取る。よって KMnO4 1 mol には Na2C2O4 5/2 = 2.5 mol。逆比の 0.40 にしないこと。"
   },
   {
    "q": "酸化剤としてはたらく KMnO4 1 mol は、O2 何 mol に相当するか。",
    "c": [
     "0.80",
     "1.0",
     "1.25",
     "2.5",
     "5.0"
    ],
    "a": 2,
    "pt": 4,
    "e": "KMnO4 1 mol は電子 5 mol を受け取り、O2 1 mol は電子 4 mol を受け取る。同じ数の電子を受け取る O2 は 5/4 = 1.25 mol。"
   },
   {
    "q": "この川の水の COD [mg/L] として最も適当な数値を一つ選べ。",
    "c": [
     "0.80",
     "6.4",
     "8.0",
     "8.4",
     "28",
     "32"
    ],
    "a": 2,
    "pt": 5,
    "e": "加えたシュウ酸 1.25×10^{-2}×10.0/1000 = 1.25×10^{-4} mol は KMnO4 5.00×10^{-5} mol = 10.0 mL 分と反応する。加えた KMnO4 は合計 (10.0 + x) mL なので、有機物などに使われたのは x mL。空試験を引いて 4.20 − 0.20 = 4.00 mL、5.00×10^{-3}×4.00/1000 = 2.00×10^{-5} mol。O2 換算で ×1.25 = 2.50×10^{-5} mol = 0.800 mg（100 mL あたり）、1 L あたり 8.0 mg/L。空試験を忘れると 8.4、1.25 倍を忘れると 6.4。"
   },
   {
    "q": "試料水に塩化物イオン Cl^- が含まれている場合、硫酸銀を加えずに同じ操作を行うと、滴定量 x と求めた COD の値はそれぞれどうなるか。最も適当な組合せを一つ選べ。",
    "c": [
     "x：大きくなる　COD：大きくなる",
     "x：大きくなる　COD：小さくなる",
     "x：小さくなる　COD：大きくなる",
     "x：小さくなる　COD：小さくなる"
    ],
    "a": 0,
    "pt": 4,
    "e": "Cl^- は KMnO4 によって酸化される（2Cl^- → Cl2 + 2e^-）。Ag^+ を加えておくと AgCl として沈殿させて除けるが、加えないと有機物以外にも KMnO4 が消費され、残る KMnO4 が減る。そのぶんシュウ酸が多く残って滴定量 x が大きくなり、COD は実際より大きく求まる。"
   }
  ]
 }
]);
