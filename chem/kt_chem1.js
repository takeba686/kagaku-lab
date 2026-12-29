/* 共テラン（化学）第1問型：物質の状態（kc-s） */
KTCHEM.add([
{
"id": "kc-s-1",
"tag": "理論",
"key": "riron-u5",
"title": "金属結晶とイオン結晶の充填",
"time": 600,
"intro": "金属Xの結晶は面心立方格子で、単位格子の一辺の長さは 0.35 nm、結晶の密度は 9.1 g/cm^{3} である。Xのモル質量を 59 g/mol とする。\nまた、塩化ナトリウム型のイオン結晶では、各陽イオンが6個の陰イオンと接している。陽イオンを小さくしていくと、やがて陰イオンどうしも接するようになり、それより陽イオンが小さいと陽イオンと陰イオンが離れて結晶が不安定になる。このときの半径の比 r_{+}/r_{-} を限界半径比という。\n1 nm = 1×10^{-7} cm、(3.5)^{3} = 42.9、√2 = 1.41 とする。",
"qs": [
{
"q": "面心立方格子の単位格子に含まれる原子の数と、1個の原子に最も近い位置にある原子の数（配位数）の組合せとして正しいものを選べ。",
"c": [
"原子の数 2、配位数 8",
"原子の数 2、配位数 12",
"原子の数 4、配位数 8",
"原子の数 4、配位数 12",
"原子の数 6、配位数 12",
"原子の数 14、配位数 12"
],
"a": 3,
"pt": 3,
"e": "頂点の原子は 1/8 個×8 = 1 個、面の中心の原子は 1/2 個×6 = 3 個分なので、計 4 個。面の中心の原子は同じ面の4頂点、上下の面にある4個ずつの面心原子と接するので配位数は 12。原子の数2・配位数8は体心立方格子。"
},
{
"q": "Xの単位格子を、向かい合う2本の辺を含む平面（底面の対角線を含み底面に垂直な面）で切った断面として最も適当なものを、下のア〜エから選べ。円は原子の断面を表し、各図の縦の長さはすべて a である。",
"c": [
"ア",
"イ",
"ウ",
"エ"
],
"a": 1,
"pt": 4,
"e": "切断面上にあるのは、その2本の辺の両端の頂点原子4個と、上下の面の中心にある原子2個である。上下の面の中心は断面の長い辺（長さ √2a）の中点にあたるので、イ。面心立方格子では原子は面の対角線（長さ √2a = 4r）上で接するので、長い辺上で円が接して並ぶ。中心に原子がくるウは体心立方格子の断面。",
"fig": "<svg viewBox=\"0 0 320 110\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\"><defs><clipPath id=\"kcs1c0\"><rect x=\"15.0\" y=\"22\" width=\"50.0\" height=\"50\"/></clipPath><clipPath id=\"kcs1c1\"><rect x=\"84.6\" y=\"22\" width=\"70.7\" height=\"50\"/></clipPath><clipPath id=\"kcs1c2\"><rect x=\"164.6\" y=\"22\" width=\"70.7\" height=\"50\"/></clipPath><clipPath id=\"kcs1c3\"><rect x=\"244.6\" y=\"22\" width=\"70.7\" height=\"50\"/></clipPath></defs><g clip-path=\"url(#kcs1c0)\"><circle cx=\"15.0\" cy=\"22.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"65.0\" cy=\"22.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"15.0\" cy=\"72.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"65.0\" cy=\"72.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"40.0\" cy=\"47.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/></g><rect x=\"15.0\" y=\"22\" width=\"50.0\" height=\"50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><text x=\"40.0\" y=\"16.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">a</text><text x=\"40.0\" y=\"96.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">ア</text><g clip-path=\"url(#kcs1c1)\"><circle cx=\"84.6\" cy=\"22.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"155.4\" cy=\"22.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"84.6\" cy=\"72.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"155.4\" cy=\"72.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"120.0\" cy=\"22.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"120.0\" cy=\"72.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/></g><rect x=\"84.6\" y=\"22\" width=\"70.7\" height=\"50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><text x=\"120.0\" y=\"16.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">√2a</text><text x=\"120.0\" y=\"96.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">イ</text><g clip-path=\"url(#kcs1c2)\"><circle cx=\"164.6\" cy=\"22.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"235.4\" cy=\"22.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"164.6\" cy=\"72.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"235.4\" cy=\"72.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"200.0\" cy=\"47.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/></g><rect x=\"164.6\" y=\"22\" width=\"70.7\" height=\"50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><text x=\"200.0\" y=\"16.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">√2a</text><text x=\"200.0\" y=\"96.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">ウ</text><g clip-path=\"url(#kcs1c3)\"><circle cx=\"244.6\" cy=\"22.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"315.4\" cy=\"22.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"244.6\" cy=\"72.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"315.4\" cy=\"72.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"244.6\" cy=\"47.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"315.4\" cy=\"47.0\" r=\"17.7\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1\"/></g><rect x=\"244.6\" y=\"22\" width=\"70.7\" height=\"50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><text x=\"280.0\" y=\"16.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">√2a</text><text x=\"280.0\" y=\"96.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">エ</text></svg>"
},
{
"q": "結晶の密度からアボガドロ定数を求めると何 /mol か。最も近いものを選べ。",
"c": [
"1.5×10^{23}",
"3.0×10^{23}",
"6.0×10^{22}",
"6.0×10^{23}",
"6.0×10^{24}",
"1.2×10^{24}"
],
"a": 3,
"pt": 5,
"e": "a = 0.35 nm = 3.5×10^{-8} cm より a^{3} = 4.29×10^{-23} cm^{3}。単位格子の質量について 9.1×4.29×10^{-23} = 4×59/N_{A} から N_{A} = 236/(3.90×10^{-22}) = 6.0×10^{23} /mol。原子数を2にすると 3.0×10^{23}、nm を cm に直す桁を誤ると 6.0×10^{22} や 6.0×10^{24} になる。"
},
{
"q": "塩化ナトリウム型結晶の単位格子の一つの面を下図に示す。陰イオンどうしが面の対角線上でちょうど接するときの限界半径比 r_{+}/r_{-} として最も適当な数値を選べ。",
"c": [
"0.15",
"0.22",
"0.41",
"0.50",
"0.73",
"1.4"
],
"a": 2,
"pt": 5,
"e": "一辺 a 上では陽イオンと陰イオンが接するので a = 2(r_{+} + r_{-})。対角線上で陰イオンどうしが接するので √2a = 4r_{-}。2式から r_{+} + r_{-} = √2 r_{-}、r_{+}/r_{-} = √2 − 1 = 0.41。0.73 は塩化セシウム型（体対角線で考える）の限界半径比。",
"fig": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\"><defs><clipPath id=\"kcs1f\"><rect x=\"40\" y=\"20\" width=\"120\" height=\"120\"/></clipPath></defs><g clip-path=\"url(#kcs1f)\"><circle cx=\"40.0\" cy=\"20.0\" r=\"42.4\" fill=\"currentColor\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"160.0\" cy=\"20.0\" r=\"42.4\" fill=\"currentColor\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"40.0\" cy=\"140.0\" r=\"42.4\" fill=\"currentColor\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"160.0\" cy=\"140.0\" r=\"42.4\" fill=\"currentColor\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"100.0\" cy=\"80.0\" r=\"42.4\" fill=\"currentColor\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"100.0\" cy=\"20.0\" r=\"17.6\" fill=\"currentColor\" fill-opacity=\"0.45\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"40.0\" cy=\"80.0\" r=\"17.6\" fill=\"currentColor\" fill-opacity=\"0.45\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"160.0\" cy=\"80.0\" r=\"17.6\" fill=\"currentColor\" fill-opacity=\"0.45\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"100.0\" cy=\"140.0\" r=\"17.6\" fill=\"currentColor\" fill-opacity=\"0.45\" stroke=\"currentColor\" stroke-width=\"1\"/></g><rect x=\"40\" y=\"20\" width=\"120\" height=\"120\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><line x1=\"40.0\" y1=\"20.0\" x2=\"160.0\" y2=\"140.0\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"40.0\" y1=\"150.0\" x2=\"160.0\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40.0\" y1=\"146.0\" x2=\"40.0\" y2=\"154.0\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"160.0\" y1=\"146.0\" x2=\"160.0\" y2=\"154.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"100.0\" y=\"164.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\">a</text><text x=\"250.0\" y=\"50.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">大きい円：陰イオン</text><text x=\"250.0\" y=\"70.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">（半径 r−）</text><text x=\"250.0\" y=\"100.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">小さい円：陽イオン</text><text x=\"250.0\" y=\"120.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">（半径 r＋）</text><text x=\"250.0\" y=\"150.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">破線：面の対角線</text></svg>"
}
]
},
{
"id": "kc-s-2",
"tag": "理論",
"key": "riron-u7",
"title": "水とエタノールの蒸気圧",
"time": 660,
"intro": "図は水とエタノールの蒸気圧曲線である。容積を変えられる2つの真空容器を用意し、容器Ⅰには水 0.10 mol、容器Ⅱにはエタノール 0.10 mol を入れた。水とエタノールは別々の容器に入っていて混ざらない。気体は理想気体とし、液体の体積は無視する。\nR = 8.3×10^{3} Pa·L/(K·mol)、0℃ = 273 K とする。",
"fig": "<svg viewBox=\"0 0 320 215\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\"><line x1=\"45.0\" y1=\"18.0\" x2=\"45.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"70.5\" y1=\"18.0\" x2=\"70.5\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"96.0\" y1=\"18.0\" x2=\"96.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"121.5\" y1=\"18.0\" x2=\"121.5\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"147.0\" y1=\"18.0\" x2=\"147.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"172.5\" y1=\"18.0\" x2=\"172.5\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"198.0\" y1=\"18.0\" x2=\"198.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"223.5\" y1=\"18.0\" x2=\"223.5\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"249.0\" y1=\"18.0\" x2=\"249.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"274.5\" y1=\"18.0\" x2=\"274.5\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"300.0\" y1=\"18.0\" x2=\"300.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"178.0\" x2=\"300.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"163.5\" x2=\"300.0\" y2=\"163.5\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"148.9\" x2=\"300.0\" y2=\"148.9\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"134.4\" x2=\"300.0\" y2=\"134.4\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"119.8\" x2=\"300.0\" y2=\"119.8\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"105.3\" x2=\"300.0\" y2=\"105.3\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"90.7\" x2=\"300.0\" y2=\"90.7\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"76.2\" x2=\"300.0\" y2=\"76.2\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"61.6\" x2=\"300.0\" y2=\"61.6\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"47.1\" x2=\"300.0\" y2=\"47.1\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"32.5\" x2=\"300.0\" y2=\"32.5\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"18.0\" x2=\"300.0\" y2=\"18.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"45.0\" y1=\"178.0\" x2=\"300.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"45.0\" y1=\"18.0\" x2=\"45.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"45.0\" y1=\"178.0\" x2=\"45.0\" y2=\"181.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"45.0\" y=\"192.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">0</text><line x1=\"96.0\" y1=\"178.0\" x2=\"96.0\" y2=\"181.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"96.0\" y=\"192.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">20</text><line x1=\"147.0\" y1=\"178.0\" x2=\"147.0\" y2=\"181.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"147.0\" y=\"192.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">40</text><line x1=\"198.0\" y1=\"178.0\" x2=\"198.0\" y2=\"181.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"198.0\" y=\"192.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">60</text><line x1=\"249.0\" y1=\"178.0\" x2=\"249.0\" y2=\"181.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"249.0\" y=\"192.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">80</text><line x1=\"300.0\" y1=\"178.0\" x2=\"300.0\" y2=\"181.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"300.0\" y=\"192.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">100</text><line x1=\"42.0\" y1=\"178.0\" x2=\"45.0\" y2=\"178.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"40.0\" y=\"182.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"42.0\" y1=\"148.9\" x2=\"45.0\" y2=\"148.9\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"40.0\" y=\"152.9\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"42.0\" y1=\"119.8\" x2=\"45.0\" y2=\"119.8\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"40.0\" y=\"123.8\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">40</text><line x1=\"42.0\" y1=\"90.7\" x2=\"45.0\" y2=\"90.7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"40.0\" y=\"94.7\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">60</text><line x1=\"42.0\" y1=\"61.6\" x2=\"45.0\" y2=\"61.6\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"40.0\" y=\"65.6\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">80</text><line x1=\"42.0\" y1=\"32.5\" x2=\"45.0\" y2=\"32.5\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"40.0\" y=\"36.5\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">100</text><text x=\"300.0\" y=\"206.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">温度〔℃〕</text><text x=\"43.0\" y=\"12.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">蒸気圧〔kPa〕</text><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" points=\"45.0,177.1 50.1,177.0 55.2,176.8 60.3,176.6 65.4,176.4 70.5,176.2 75.6,176.0 80.7,175.7 85.8,175.4 90.9,175.0 96.0,174.6 101.1,174.2 106.2,173.7 111.3,173.1 116.4,172.5 121.5,171.8 126.6,171.1 131.7,170.3 136.8,169.4 141.9,168.4 147.0,167.3 152.1,166.1 157.2,164.8 162.3,163.4 167.4,161.8 172.5,160.1 177.6,158.2 182.7,156.2 187.8,154.0 192.9,151.7 198.0,149.1 203.1,146.3 208.2,143.3 213.3,140.1 218.4,136.6 223.5,132.8 228.6,128.7 233.7,124.4 238.8,119.7 243.9,114.6 249.0,109.2 254.1,103.5 259.2,97.3 264.3,90.7 269.4,83.7 274.5,76.1 279.6,68.1 284.7,59.6 289.8,50.5 294.9,40.9 300.0,30.6\"/><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" points=\"45.0,175.7 47.5,175.6 50.1,175.4 52.6,175.2 55.2,175.0 57.8,174.8 60.3,174.5 62.9,174.3 65.4,174.0 68.0,173.8 70.5,173.5 73.0,173.2 75.6,172.9 78.2,172.5 80.7,172.2 83.2,171.8 85.8,171.4 88.3,170.9 90.9,170.5 93.5,170.0 96.0,169.5 98.5,169.0 101.1,168.4 103.7,167.9 106.2,167.3 108.8,166.6 111.3,165.9 113.9,165.2 116.4,164.5 118.9,163.7 121.5,162.9 124.0,162.0 126.6,161.1 129.2,160.1 131.7,159.1 134.2,158.1 136.8,157.0 139.3,155.8 141.9,154.6 144.4,153.4 147.0,152.1 149.6,150.7 152.1,149.3 154.6,147.8 157.2,146.2 159.8,144.6 162.3,142.9 164.8,141.1 167.4,139.2 169.9,137.3 172.5,135.3 175.1,133.2 177.6,131.0 180.2,128.7 182.7,126.3 185.2,123.9 187.8,121.3 190.3,118.6 192.9,115.9 195.4,113.0 198.0,110.0 200.5,106.9 203.1,103.7 205.7,100.3 208.2,96.8 210.8,93.2 213.3,89.5 215.9,85.6 218.4,81.6 220.9,77.4 223.5,73.1 226.0,68.6 228.6,63.9 231.2,59.1 233.7,54.2 236.2,49.0 238.8,43.7 241.3,38.2 243.9,32.5 246.5,26.6 249.0,20.5\" stroke-dasharray=\"6 3\"/><text x=\"274.5\" y=\"102.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\">水</text><text x=\"187.8\" y=\"76.2\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\">エタノール</text></svg>",
"qs": [
{
"q": "外圧が 47 kPa のとき、水とエタノールの沸点はそれぞれ何℃か。組合せとして最も適当なものを選べ。",
"c": [
"水 100℃、エタノール 78℃",
"水 60℃、エタノール 80℃",
"水 80℃、エタノール 78℃",
"水 80℃、エタノール 60℃",
"水 90℃、エタノール 70℃",
"水 70℃、エタノール 50℃"
],
"a": 3,
"pt": 3,
"e": "沸点は蒸気圧が外圧と等しくなる温度である。図で蒸気圧 47 kPa の点を読むと、水は 80℃、エタノールは 60℃。100℃・78℃は外圧 1.0×10^{5} Pa のときの沸点。"
},
{
"q": "容器Ⅰ・Ⅱの体積をともに 8.3 L とし、60℃に保った。容器Ⅰ・Ⅱの内部の圧力の組合せとして最も適当なものを選べ。",
"c": [
"Ⅰ 20 kPa、Ⅱ 33 kPa",
"Ⅰ 20 kPa、Ⅱ 47 kPa",
"Ⅰ 33 kPa、Ⅱ 33 kPa",
"Ⅰ 33 kPa、Ⅱ 47 kPa",
"Ⅰ 20 kPa、Ⅱ 20 kPa"
],
"a": 0,
"pt": 4,
"e": "すべて気体と仮定すると p = nRT/V = 0.10×8.3×10^{3}×333/8.3 = 3.3×10^{4} Pa = 33 kPa。60℃の蒸気圧は水 20 kPa、エタノール 47 kPa。水は 33 > 20 なので一部が液体として残り、圧力は蒸気圧の 20 kPa。エタノールは 33 < 47 なのですべて気体で 33 kPa。"
},
{
"q": "問2の状態から、60℃のまま容器Ⅰの体積を3倍の 24.9 L にした。容器Ⅰ内の圧力は何 kPa か。最も適当なものを選べ。",
"c": [
"6.7",
"8.3",
"11",
"20",
"33"
],
"a": 2,
"pt": 4,
"e": "すべて気体と仮定すると p = 33 kPa×(8.3/24.9) = 11 kPa。これは 60℃の水の蒸気圧 20 kPa より小さいので、仮定どおり水はすべて蒸発しており、圧力は 11 kPa。「液体が残っているから 20 kPa のまま」とするのは、液体が残るかどうかを確かめていない誤り。"
},
{
"q": "容器Ⅱの体積を 8.3 L に保ったまま、温度を 80℃から20℃までゆっくり下げた。容器Ⅱ内の圧力 p と温度 T の関係を表すグラフとして最も適当なものを、下のア〜エから選べ。各グラフの横軸は温度 T〔℃〕、縦軸は圧力 p〔kPa〕である。",
"c": [
"ア",
"イ",
"ウ",
"エ"
],
"a": 1,
"pt": 5,
"e": "すべて気体のあいだは p = nRT/V = 0.10×8.3×10^{3}×(T + 273)/8.3 = 100(T + 273)〔Pa〕（T は℃）で、絶対温度に比例して直線的に下がる（80℃で 35 kPa、52℃付近で 32 kPa）。52℃付近でこの値が蒸気圧と等しくなると凝縮が始まり、それ以下では圧力は蒸気圧曲線に沿って下がるのでイ。圧力が一定になるエや、最初から蒸気圧曲線に沿うウは誤り。",
"fig": "<svg viewBox=\"0 0 320 232\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\"><line x1=\"38.0\" y1=\"84.0\" x2=\"148.0\" y2=\"84.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"38.0\" y1=\"14.0\" x2=\"38.0\" y2=\"84.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"38.0\" y1=\"84.0\" x2=\"38.0\" y2=\"87.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"38.0\" y=\"98.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">20</text><line x1=\"93.0\" y1=\"84.0\" x2=\"93.0\" y2=\"87.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"93.0\" y=\"98.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">50</text><line x1=\"148.0\" y1=\"84.0\" x2=\"148.0\" y2=\"87.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"148.0\" y=\"98.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">80</text><line x1=\"35.0\" y1=\"84.0\" x2=\"38.0\" y2=\"84.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"33.0\" y=\"88.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"35.0\" y1=\"49.0\" x2=\"38.0\" y2=\"49.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"33.0\" y=\"53.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"35.0\" y1=\"14.0\" x2=\"38.0\" y2=\"14.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"33.0\" y=\"18.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">40</text><text x=\"148.0\" y=\"112.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\"></text><text x=\"36.0\" y=\"8.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\"></text><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" points=\"38.0,32.7 148.0,22.2\"/><text x=\"93.0\" y=\"114.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">ア</text><line x1=\"198.0\" y1=\"84.0\" x2=\"308.0\" y2=\"84.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"198.0\" y1=\"14.0\" x2=\"198.0\" y2=\"84.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"198.0\" y1=\"84.0\" x2=\"198.0\" y2=\"87.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"198.0\" y=\"98.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">20</text><line x1=\"253.0\" y1=\"84.0\" x2=\"253.0\" y2=\"87.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"253.0\" y=\"98.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">50</text><line x1=\"308.0\" y1=\"84.0\" x2=\"308.0\" y2=\"87.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"308.0\" y=\"98.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">80</text><line x1=\"195.0\" y1=\"84.0\" x2=\"198.0\" y2=\"84.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"193.0\" y=\"88.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"195.0\" y1=\"49.0\" x2=\"198.0\" y2=\"49.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"193.0\" y=\"53.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"195.0\" y1=\"14.0\" x2=\"198.0\" y2=\"14.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"193.0\" y=\"18.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">40</text><text x=\"308.0\" y=\"112.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\"></text><text x=\"196.0\" y=\"8.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\"></text><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" points=\"308.0,22.2 256.9,27.1 256.7,27.4 255.8,28.8 254.8,30.1 253.9,31.4 253.0,32.6 252.1,33.8 251.2,35.0 250.2,36.2 249.3,37.4 248.4,38.5 247.5,39.6 246.6,40.7 245.7,41.7 244.8,42.8 243.8,43.8 242.9,44.8 242.0,45.7 241.1,46.7 240.2,47.6 239.2,48.5 238.3,49.4 237.4,50.3 236.5,51.2 235.6,52.0 234.7,52.8 233.8,53.6 232.8,54.4 231.9,55.1 231.0,55.9 230.1,56.6 229.2,57.3 228.2,58.0 227.3,58.7 226.4,59.4 225.5,60.0 224.6,60.7 223.7,61.3 222.8,61.9 221.8,62.5 220.9,63.1 220.0,63.6 219.1,64.2 218.2,64.7 217.2,65.3 216.3,65.8 215.4,66.3 214.5,66.8 213.6,67.3 212.7,67.7 211.8,68.2 210.8,68.6 209.9,69.1 209.0,69.5 208.1,69.9 207.2,70.3 206.2,70.7 205.3,71.1 204.4,71.4 203.5,71.8 202.6,72.2 201.7,72.5 200.8,72.8 199.8,73.2 198.9,73.5 198.0,73.8\"/><text x=\"253.0\" y=\"114.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">イ</text><line x1=\"38.0\" y1=\"194.0\" x2=\"148.0\" y2=\"194.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"38.0\" y1=\"124.0\" x2=\"38.0\" y2=\"194.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"38.0\" y1=\"194.0\" x2=\"38.0\" y2=\"197.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"38.0\" y=\"208.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">20</text><line x1=\"93.0\" y1=\"194.0\" x2=\"93.0\" y2=\"197.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"93.0\" y=\"208.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">50</text><line x1=\"148.0\" y1=\"194.0\" x2=\"148.0\" y2=\"197.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"148.0\" y=\"208.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">80</text><line x1=\"35.0\" y1=\"194.0\" x2=\"38.0\" y2=\"194.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"33.0\" y=\"198.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"35.0\" y1=\"159.0\" x2=\"38.0\" y2=\"159.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"33.0\" y=\"163.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"35.0\" y1=\"124.0\" x2=\"38.0\" y2=\"124.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"33.0\" y=\"128.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">40</text><text x=\"148.0\" y=\"222.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\"></text><text x=\"36.0\" y=\"118.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\"></text><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" points=\"38.0,183.8 38.9,183.5 39.8,183.2 40.8,182.8 41.7,182.5 42.6,182.2 43.5,181.8 44.4,181.4 45.3,181.1 46.2,180.7 47.2,180.3 48.1,179.9 49.0,179.5 49.9,179.1 50.8,178.6 51.8,178.2 52.7,177.7 53.6,177.3 54.5,176.8 55.4,176.3 56.3,175.8 57.2,175.3 58.2,174.7 59.1,174.2 60.0,173.6 60.9,173.1 61.8,172.5 62.8,171.9 63.7,171.3 64.6,170.7 65.5,170.0 66.4,169.4 67.3,168.7 68.2,168.0 69.2,167.3 70.1,166.6 71.0,165.9 71.9,165.1 72.8,164.4 73.8,163.6 74.7,162.8 75.6,162.0 76.5,161.2 77.4,160.3 78.3,159.4 79.2,158.5 80.2,157.6 81.1,156.7 82.0,155.7 82.9,154.8 83.8,153.8 84.8,152.8 85.7,151.7 86.6,150.7 87.5,149.6 88.4,148.5 89.3,147.4 90.2,146.2 91.2,145.0 92.1,143.8 93.0,142.6 93.9,141.4 94.8,140.1 95.8,138.8 96.7,137.4 97.6,136.1 98.5,134.7 99.4,133.3 100.3,131.9 101.2,130.4 102.2,128.9 103.1,127.4 104.0,125.8 104.9,124.2 105.8,124.0 106.8,124.0 107.7,124.0 108.6,124.0 109.5,124.0 110.4,124.0 111.3,124.0\"/><text x=\"93.0\" y=\"224.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">ウ</text><line x1=\"198.0\" y1=\"194.0\" x2=\"308.0\" y2=\"194.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"198.0\" y1=\"124.0\" x2=\"198.0\" y2=\"194.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"198.0\" y1=\"194.0\" x2=\"198.0\" y2=\"197.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"198.0\" y=\"208.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">20</text><line x1=\"253.0\" y1=\"194.0\" x2=\"253.0\" y2=\"197.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"253.0\" y=\"208.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">50</text><line x1=\"308.0\" y1=\"194.0\" x2=\"308.0\" y2=\"197.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"308.0\" y=\"208.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">80</text><line x1=\"195.0\" y1=\"194.0\" x2=\"198.0\" y2=\"194.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"193.0\" y=\"198.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"195.0\" y1=\"159.0\" x2=\"198.0\" y2=\"159.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"193.0\" y=\"163.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"195.0\" y1=\"124.0\" x2=\"198.0\" y2=\"124.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"193.0\" y=\"128.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">40</text><text x=\"308.0\" y=\"222.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\"></text><text x=\"196.0\" y=\"118.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\"></text><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" points=\"308.0,132.2 256.9,137.1 256.9,137.1 198.0,137.1\"/><text x=\"253.0\" y=\"224.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"currentColor\" font-weight=\"bold\">エ</text></svg>"
}
]
},
{
"id": "kc-s-3",
"tag": "理論",
"key": "riron-u8",
"title": "炭酸飲料の開栓と二酸化炭素",
"time": 720,
"intro": "CO2 は、分圧 1.0×10^{5} Pa のもとで水 1.0 L に、20℃で 0.039 mol、40℃で 0.024 mol 溶け、ヘンリーの法則が成り立つとする。\n図のように、容積が一定の容器に水 0.50 L を入れ、気体部分 0.10 L を CO2 だけで満たして密閉した。20℃で平衡に達したとき、CO2 の圧力は 4.0×10^{5} Pa であった。水の蒸気圧、空気の水への溶解、温度による水の体積変化は無視し、気体は理想気体とする。R = 8.3×10^{3} Pa·L/(K·mol)、0℃ = 273 K とする。",
"fig": "<svg viewBox=\"0 0 340 205\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\"><g transform=\"translate(-50 0)\"><path d=\"M120 40 L120 28 L135 28 L135 18 L185 18 L185 28 L200 28 L200 40 L210 60 L210 185 Q210 195 200 195 L120 195 Q110 195 110 185 L110 60 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"111\" y=\"80\" width=\"98\" height=\"114\" fill=\"currentColor\" fill-opacity=\"0.15\"/><line x1=\"110.0\" y1=\"80.0\" x2=\"210.0\" y2=\"80.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><circle cx=\"135\" cy=\"110\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"130\" cy=\"140\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"135\" cy=\"170\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"155\" cy=\"110\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"150\" cy=\"140\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"155\" cy=\"170\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"177\" cy=\"110\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"172\" cy=\"140\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"177\" cy=\"170\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"195\" cy=\"110\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"190\" cy=\"140\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"195\" cy=\"170\" r=\"3\" fill=\"none\" stroke=\"currentColor\"/><text x=\"160.0\" y=\"12.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">栓</text></g><line x1=\"162.0\" y1=\"55.0\" x2=\"190.0\" y2=\"55.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"194.0\" y=\"52.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">気体部分 0.10 L</text><text x=\"194.0\" y=\"67.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">（CO2）</text><line x1=\"162.0\" y1=\"140.0\" x2=\"190.0\" y2=\"140.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"194.0\" y=\"137.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">水 0.50 L</text><text x=\"194.0\" y=\"152.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">（CO2が溶けている）</text></svg>",
"qs": [
{
"q": "気体の溶解に関する次の記述a〜dのうち、正しいものの組合せを選べ。\na 温度一定のとき、一定量の水に溶ける気体の物質量は、その気体の分圧に比例する。\nb 温度一定のとき、一定量の水に溶ける気体の体積は、溶かしたときの圧力のもとで測ると、圧力によらず一定である。\nc 一般に、気体の水への溶解度は温度が高いほど大きい。\nd ヘンリーの法則は、アンモニアや塩化水素のように水に非常によく溶ける気体でよく成り立つ。",
"c": [
"aとb",
"aとc",
"aとd",
"bとc",
"bとd",
"cとd"
],
"a": 0,
"pt": 4,
"e": "aはヘンリーの法則そのもので正しい。bは、溶ける物質量が圧力に比例し、気体の体積は圧力に反比例するので、溶かした圧力のもとで測った体積は一定となり正しい。cは逆で、気体の溶解度は温度が高いほど小さい。dは、水と反応してよく溶ける気体には成り立たない。"
},
{
"q": "密閉した容器（20℃）で、水に溶けている CO2 の物質量は何 mol か。",
"c": [
"0.020",
"0.039",
"0.078",
"0.094",
"0.16"
],
"a": 2,
"pt": 4,
"e": "溶ける量は分圧と水の量に比例するので 0.039×(4.0×10^{5}/1.0×10^{5})×0.50 = 0.078 mol。水を 1.0 L のまま計算すると 0.16 mol になる。0.094 mol は気体部分の CO2 まで加えた値。"
},
{
"q": "20℃の容器の栓を開け、気体部分の CO2 がすべて空気と入れかわった直後に（水中の CO2 が出ていく前に）再び栓をした。その後20℃で平衡に達したときの CO2 の分圧は何 Pa か。最も近いものを選べ。",
"c": [
"2.0×10^{5}",
"2.7×10^{5}",
"3.3×10^{5}",
"3.9×10^{5}",
"4.0×10^{5}"
],
"a": 2,
"pt": 5,
"e": "水中の CO2 0.078 mol（問2）が、水と気体部分に分かれる。分圧を x×10^{5} Pa とすると、水中 0.039×0.50x = 0.0195x、気体部分 x×10^{5}×0.10/(8.3×10^{3}×293) = 0.00411x。0.0195x + 0.00411x = 0.078 より x = 3.3。気体部分に出ていく分を忘れると 4.0×10^{5} Pa になる。"
},
{
"q": "開栓する前の容器を、密閉したまま40℃に温めて平衡に達したとき、CO2 の分圧は何 Pa か。最も近いものを選べ。",
"c": [
"4.0×10^{5}",
"4.3×10^{5}",
"5.4×10^{5}",
"6.0×10^{5}",
"6.5×10^{5}"
],
"a": 3,
"pt": 5,
"e": "CO2 の総量は、水中 0.078 mol と気体部分 4.0×10^{5}×0.10/(8.3×10^{3}×293) = 0.0164 mol の和 0.0945 mol。40℃で分圧を x×10^{5} Pa とすると、0.024×0.50x + x×10^{5}×0.10/(8.3×10^{3}×313) = 0.0120x + 0.00385x = 0.0945 より x = 6.0。気体部分を無視すると 6.5、溶解度の変化を無視してシャルルの法則だけで考えると 4.3 になる。"
}
]
},
{
"id": "kc-s-4",
"tag": "理論",
"key": "riron-u8",
"title": "海水の淡水化（減圧蒸留と逆浸透）",
"time": 660,
"intro": "海水から淡水を得る方法には、海水を加熱して水蒸気を冷やす蒸留法と、半透膜を使う逆浸透法がある。\n蒸留法では装置内を減圧し、低い温度で海水を沸騰させる。溶液の沸点は、純水の蒸気圧が装置内の圧力と等しくなる温度より、沸点上昇度だけ高い。\n逆浸透法では、図のように海水側に浸透圧より大きな圧力をかけて、水を純水側へ押し出す。\n海水は 0.55 mol/L の塩化ナトリウム水溶液とみなす。水のモル沸点上昇 K_{b} = 0.52 K·kg/mol、R = 8.3×10^{3} Pa·L/(K·mol)、0℃ = 273 K とする。",
"fig": "<svg viewBox=\"0 0 320 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\"><rect x=\"30\" y=\"50\" width=\"260\" height=\"110\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"160.0\" y1=\"50.0\" x2=\"160.0\" y2=\"160.0\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><rect x=\"31\" y=\"90\" width=\"128\" height=\"69\" fill=\"currentColor\" fill-opacity=\"0.22\"/><rect x=\"161\" y=\"90\" width=\"128\" height=\"69\" fill=\"currentColor\" fill-opacity=\"0.08\"/><rect x=\"34\" y=\"80\" width=\"122\" height=\"10\" fill=\"currentColor\" fill-opacity=\"0.6\"/><line x1=\"95.0\" y1=\"80.0\" x2=\"95.0\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M88 70 L95 80 L102 70\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"108.0\" y=\"36.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">加える圧力 P</text><text x=\"95.0\" y=\"130.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\">海水</text><text x=\"225.0\" y=\"130.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"currentColor\">純水</text><text x=\"160.0\" y=\"178.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">半透膜（水だけを通す）</text><line x1=\"120.0\" y1=\"112.0\" x2=\"200.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1.4\"/><path d=\"M192 107 L201 112 L192 117\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><text x=\"160.0\" y=\"106.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">水</text></svg>",
"qs": [
{
"q": "蒸留装置内で濃縮された海水を、質量モル濃度 2.0 mol/kg の塩化ナトリウム水溶液とみなす。この濃縮海水を 52℃で沸騰させるには、装置内の圧力を何 kPa にすればよいか。下の純水の蒸気圧曲線を用いて、最も近いものを選べ。",
"c": [
"11",
"12",
"13",
"14",
"15"
],
"a": 1,
"pt": 4,
"e": "NaCl は Na^+ と Cl^- に電離するので、溶質粒子は 4.0 mol/kg。沸点上昇度は 0.52×4.0 = 2.1 K なので、純水が 52 − 2.1 ≒ 50℃で沸騰する圧力にすればよい。図から 50℃の純水の蒸気圧は約 12 kPa。電離を考えないと 51℃で 13 kPa、沸点上昇を考えないと 52℃で 14 kPa になる。",
"fig": "<svg viewBox=\"0 0 320 225\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\"><line x1=\"48.0\" y1=\"14.0\" x2=\"48.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"68.8\" y1=\"14.0\" x2=\"68.8\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"89.7\" y1=\"14.0\" x2=\"89.7\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"110.5\" y1=\"14.0\" x2=\"110.5\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"131.3\" y1=\"14.0\" x2=\"131.3\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"152.2\" y1=\"14.0\" x2=\"152.2\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"173.0\" y1=\"14.0\" x2=\"173.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"193.8\" y1=\"14.0\" x2=\"193.8\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"214.7\" y1=\"14.0\" x2=\"214.7\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"235.5\" y1=\"14.0\" x2=\"235.5\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"256.3\" y1=\"14.0\" x2=\"256.3\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"277.2\" y1=\"14.0\" x2=\"277.2\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"298.0\" y1=\"14.0\" x2=\"298.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"184.0\" x2=\"298.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"176.9\" x2=\"298.0\" y2=\"176.9\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"169.8\" x2=\"298.0\" y2=\"169.8\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"162.8\" x2=\"298.0\" y2=\"162.8\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"155.7\" x2=\"298.0\" y2=\"155.7\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"148.6\" x2=\"298.0\" y2=\"148.6\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"141.5\" x2=\"298.0\" y2=\"141.5\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"134.4\" x2=\"298.0\" y2=\"134.4\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"127.3\" x2=\"298.0\" y2=\"127.3\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"120.2\" x2=\"298.0\" y2=\"120.2\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"113.2\" x2=\"298.0\" y2=\"113.2\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"106.1\" x2=\"298.0\" y2=\"106.1\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"99.0\" x2=\"298.0\" y2=\"99.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"91.9\" x2=\"298.0\" y2=\"91.9\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"84.8\" x2=\"298.0\" y2=\"84.8\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"77.8\" x2=\"298.0\" y2=\"77.8\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"70.7\" x2=\"298.0\" y2=\"70.7\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"63.6\" x2=\"298.0\" y2=\"63.6\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"56.5\" x2=\"298.0\" y2=\"56.5\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"49.4\" x2=\"298.0\" y2=\"49.4\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"42.3\" x2=\"298.0\" y2=\"42.3\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"35.2\" x2=\"298.0\" y2=\"35.2\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"28.2\" x2=\"298.0\" y2=\"28.2\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"21.1\" x2=\"298.0\" y2=\"21.1\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"14.0\" x2=\"298.0\" y2=\"14.0\" stroke=\"currentColor\" stroke-width=\"0.4\" stroke-opacity=\"0.35\"/><line x1=\"48.0\" y1=\"184.0\" x2=\"298.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"48.0\" y1=\"14.0\" x2=\"48.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"48.0\" y1=\"184.0\" x2=\"48.0\" y2=\"187.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"48.0\" y=\"198.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">40</text><line x1=\"89.7\" y1=\"184.0\" x2=\"89.7\" y2=\"187.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"89.7\" y=\"198.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">44</text><line x1=\"131.3\" y1=\"184.0\" x2=\"131.3\" y2=\"187.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"131.3\" y=\"198.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">48</text><line x1=\"173.0\" y1=\"184.0\" x2=\"173.0\" y2=\"187.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"173.0\" y=\"198.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">52</text><line x1=\"214.7\" y1=\"184.0\" x2=\"214.7\" y2=\"187.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"214.7\" y=\"198.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">56</text><line x1=\"256.3\" y1=\"184.0\" x2=\"256.3\" y2=\"187.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"256.3\" y=\"198.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">60</text><line x1=\"298.0\" y1=\"184.0\" x2=\"298.0\" y2=\"187.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"298.0\" y=\"198.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">64</text><line x1=\"45.0\" y1=\"184.0\" x2=\"48.0\" y2=\"184.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"43.0\" y=\"188.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"45.0\" y1=\"155.7\" x2=\"48.0\" y2=\"155.7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"43.0\" y=\"159.7\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"45.0\" y1=\"127.3\" x2=\"48.0\" y2=\"127.3\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"43.0\" y=\"131.3\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"45.0\" y1=\"99.0\" x2=\"48.0\" y2=\"99.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"43.0\" y=\"103.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"45.0\" y1=\"70.7\" x2=\"48.0\" y2=\"70.7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"43.0\" y=\"74.7\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">16</text><line x1=\"45.0\" y1=\"42.3\" x2=\"48.0\" y2=\"42.3\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"43.0\" y=\"46.3\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"45.0\" y1=\"14.0\" x2=\"48.0\" y2=\"14.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"43.0\" y=\"18.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">24</text><text x=\"298.0\" y=\"212.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">温度〔℃〕</text><text x=\"46.0\" y=\"8.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">純水の蒸気圧〔kPa〕</text><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" points=\"48.0,131.9 50.6,131.2 53.2,130.5 55.8,129.8 58.4,129.0 61.0,128.3 63.6,127.6 66.2,126.8 68.8,126.1 71.4,125.3 74.0,124.5 76.6,123.7 79.2,122.9 81.9,122.1 84.5,121.3 87.1,120.5 89.7,119.7 92.3,118.9 94.9,118.0 97.5,117.2 100.1,116.3 102.7,115.4 105.3,114.5 107.9,113.6 110.5,112.7 113.1,111.8 115.7,110.9 118.3,110.0 120.9,109.0 123.5,108.1 126.1,107.1 128.7,106.1 131.3,105.1 133.9,104.1 136.5,103.1 139.1,102.1 141.8,101.1 144.4,100.0 147.0,99.0 149.6,97.9 152.2,96.8 154.8,95.7 157.4,94.7 160.0,93.5 162.6,92.4 165.2,91.3 167.8,90.1 170.4,89.0 173.0,87.8 175.6,86.6 178.2,85.4 180.8,84.2 183.4,83.0 186.0,81.8 188.6,80.5 191.2,79.3 193.8,78.0 196.4,76.7 199.0,75.4 201.6,74.1 204.2,72.8 206.9,71.4 209.5,70.1 212.1,68.7 214.7,67.3 217.3,65.9 219.9,64.5 222.5,63.1 225.1,61.7 227.7,60.2 230.3,58.8 232.9,57.3 235.5,55.8 238.1,54.3 240.7,52.7 243.3,51.2 245.9,49.6 248.5,48.1 251.1,46.5 253.7,44.9 256.3,43.3 258.9,41.6 261.5,40.0 264.1,38.3 266.8,36.6 269.4,34.9 272.0,33.2 274.6,31.5 277.2,29.7 279.8,27.9 282.4,26.1 285.0,24.3 287.6,22.5 290.2,20.7 292.8,18.8 295.4,16.9 298.0,15.0\"/></svg>"
},
{
"q": "27℃の海水から逆浸透法で水を取り出すとき、海水側に加える圧力は少なくとも何 Pa より大きくする必要があるか。最も近いものを選べ。ただし純水側の圧力は無視できるものとする。",
"c": [
"1.4×10^{3}",
"2.7×10^{3}",
"1.4×10^{6}",
"2.7×10^{6}",
"5.4×10^{6}"
],
"a": 3,
"pt": 5,
"e": "浸透圧 Π = cRT で、c は溶質粒子のモル濃度。NaCl は完全に電離して粒子は 2×0.55 = 1.1 mol/L なので Π = 1.1×8.3×10^{3}×300 = 2.74×10^{6} ≒ 2.7×10^{6} Pa。問題文に「電離」と書かれていなくても電解質では粒子数を考える。電離を無視すると 1.4×10^{6} Pa になる。"
},
{
"q": "問2の海水 1.0 L から、27℃で逆浸透法により水 0.40 L を取り出した。残った濃縮海水からさらに水を取り出すには、海水側に加える圧力を少なくとも何 Pa より大きくする必要があるか。最も近いものを選べ。ただし溶液の体積は水の体積に等しいとする。",
"c": [
"1.6×10^{6}",
"2.7×10^{6}",
"3.8×10^{6}",
"4.6×10^{6}",
"6.8×10^{6}"
],
"a": 3,
"pt": 4,
"e": "NaCl は膜を通らないので、残る 0.60 L の濃度は 0.55/0.60 = 0.917 mol/L。浸透圧は濃度に比例するので 2.74×10^{6}×(1.0/0.60) = 4.6×10^{6} Pa。取り出した水の割合 0.40 で割ると 6.8×10^{6} Pa、0.60 を掛けると 1.6×10^{6} Pa という誤りになる。"
},
{
"q": "半透膜・コロイド・海水の淡水化に関する記述として誤りを含むものを一つ選べ。",
"c": [
"セロハン膜は水分子や小さなイオンを通すが、コロイド粒子は通さない。",
"デンプンのコロイド溶液に含まれる塩化ナトリウムは、透析によって除くことができる。",
"ろ紙はコロイド粒子を通さないので、コロイド粒子はろ過によって溶液から分離できる。",
"減圧すると、大気圧のもとより低い温度で海水を沸騰させることができる。",
"逆浸透法では、水分子が海水側から純水側へ移動する。"
],
"a": 2,
"pt": 3,
"e": "ろ紙の目はコロイド粒子（直径 10^{-9}〜10^{-7} m 程度）より大きく、コロイド粒子はろ紙を通過するのでろ過では分離できない。セロハン膜はコロイド粒子を通さないので透析に使える。減圧すると蒸気圧が外圧に達する温度が下がる。"
}
]
},
{
"id": "kc-s-5",
"tag": "理論",
"key": "riron-u20",
"title": "アルコールロケットの燃焼と圧力",
"time": 660,
"intro": "「アルコールロケット」の実験を、密閉した容器で再現する。体積 8.3 L の頑丈な容器に、気体のエタノール 0.010 mol と酸素 0.050 mol を入れ、27℃に保った。エタノールはすべて気体として存在している。点火するとエタノールは完全燃焼して CO2 と H2O だけを生じた。\n27℃の水の蒸気圧は 3.6×10^{3} Pa とし、液体の水の体積と、CO2・O2 の水への溶解は無視する。気体は理想気体とし、R = 8.3×10^{3} Pa·L/(K·mol)、0℃ = 273 K とする。",
"qs": [
{
"q": "エタノールの完全燃焼の反応式 C2H5OH + x O2 → 2CO2 + 3H2O の係数 x を選べ。",
"c": [
"1",
"2",
"3",
"4",
"6"
],
"a": 2,
"pt": 3,
"e": "右辺の O 原子は 2×2 + 3 = 7 個。左辺はエタノールに O が1個あるので、O2 から 6 個、すなわち x = 3。"
},
{
"q": "燃焼直後（容器内が高温で水もすべて気体のとき）の気体の総物質量は何 mol か。",
"c": [
"0.040",
"0.050",
"0.060",
"0.070",
"0.090"
],
"a": 3,
"pt": 3,
"e": "エタノール 0.010 mol は O2 0.030 mol と反応し、CO2 0.020 mol と H2O 0.030 mol を生じる。O2 は 0.050 − 0.030 = 0.020 mol 残るので、合計 0.020 + 0.030 + 0.020 = 0.070 mol。残った O2 を数え忘れると 0.050 mol になる。"
},
{
"q": "燃焼後、容器を27℃に戻した。容器内の圧力は何 Pa か。最も近いものを選べ。",
"c": [
"3.6×10^{3}",
"1.2×10^{4}",
"1.6×10^{4}",
"1.8×10^{4}",
"2.1×10^{4}"
],
"a": 2,
"pt": 5,
"e": "27℃で RT/V = 8.3×10^{3}×300/8.3 = 3.0×10^{5} Pa/mol。水がすべて気体なら 0.030×3.0×10^{5} = 9.0×10^{3} Pa で、蒸気圧 3.6×10^{3} Pa を超えるので一部が凝縮し、水の分圧は 3.6×10^{3} Pa。CO2 と O2 は 0.040 mol で 1.2×10^{4} Pa。全圧は 1.2×10^{4} + 0.36×10^{4} = 1.6×10^{4} Pa。水を全部気体とすると 2.1×10^{4} Pa になる。"
},
{
"q": "問3のとき、液体として存在する水は何 mol か。",
"c": [
"0",
"0.012",
"0.018",
"0.024",
"0.030"
],
"a": 2,
"pt": 3,
"e": "気体として存在できる水は n = pV/(RT) = 3.6×10^{3}/(3.0×10^{5}) = 0.012 mol。生じた水 0.030 mol との差 0.030 − 0.012 = 0.018 mol が液体になる。"
},
{
"q": "次の図は、同じ温度で水素、メタン、二酸化炭素について、pV/(nRT) と圧力 p の関係を表したものである。A〜Cにあてはまる気体の組合せとして最も適当なものを選べ。",
"c": [
"A 水素、B メタン、C 二酸化炭素",
"A 水素、B 二酸化炭素、C メタン",
"A メタン、B 水素、C 二酸化炭素",
"A メタン、B 二酸化炭素、C 水素",
"A 二酸化炭素、B メタン、C 水素",
"A 二酸化炭素、B 水素、C メタン"
],
"a": 0,
"pt": 4,
"e": "分子間力が強いほど同じ体積あたりの圧力が下がり、pV/(nRT) は1から大きく下がる。分子間力は CO2 > CH4 > H2 なので、最も大きく下がるCが CO2、Bが CH4。分子間力がとても弱い H2 では分子自身の体積の影響が勝って最初から1を上回るのでA。",
"fig": "<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\"><line x1=\"48.0\" y1=\"164.0\" x2=\"298.0\" y2=\"164.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"48.0\" y1=\"14.0\" x2=\"48.0\" y2=\"164.0\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line x1=\"48.0\" y1=\"164.0\" x2=\"48.0\" y2=\"167.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"48.0\" y=\"178.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">0</text><line x1=\"131.3\" y1=\"164.0\" x2=\"131.3\" y2=\"167.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"131.3\" y=\"178.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">200</text><line x1=\"214.7\" y1=\"164.0\" x2=\"214.7\" y2=\"167.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"214.7\" y=\"178.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">400</text><line x1=\"298.0\" y1=\"164.0\" x2=\"298.0\" y2=\"167.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"298.0\" y=\"178.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">600</text><line x1=\"45.0\" y1=\"126.5\" x2=\"48.0\" y2=\"126.5\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"43.0\" y=\"130.5\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">0.5</text><line x1=\"45.0\" y1=\"89.0\" x2=\"48.0\" y2=\"89.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"43.0\" y=\"93.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">1.0</text><line x1=\"45.0\" y1=\"51.5\" x2=\"48.0\" y2=\"51.5\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"43.0\" y=\"55.5\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">1.5</text><line x1=\"45.0\" y1=\"14.0\" x2=\"48.0\" y2=\"14.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"43.0\" y=\"18.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">2.0</text><text x=\"298.0\" y=\"192.0\" font-size=\"11\" text-anchor=\"end\" fill=\"currentColor\">圧力 p〔×10⁵ Pa〕</text><text x=\"46.0\" y=\"8.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">pV/(nRT)</text><line x1=\"48.0\" y1=\"89.0\" x2=\"298.0\" y2=\"89.0\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"5 4\"/><text x=\"60.5\" y=\"25.2\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">破線：理想気体</text><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" points=\"48.0,89.0 56.3,87.8 64.7,86.6 73.0,85.4 81.3,84.2 89.7,83.0 98.0,81.8 106.3,80.6 114.7,79.4 123.0,78.2 131.3,77.0 139.7,75.8 148.0,74.6 156.3,73.4 164.7,72.2 173.0,71.0 181.3,69.8 189.7,68.6 198.0,67.4 206.3,66.2 214.7,65.0 223.0,63.8 231.3,62.6 239.7,61.4 248.0,60.2 256.3,59.0 264.7,57.8 273.0,56.6 281.3,55.4 289.7,54.2 298.0,53.0\"/><text x=\"300.0\" y=\"57.0\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">A</text><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" points=\"48.0,89.0 56.3,92.2 64.7,95.1 73.0,97.7 81.3,100.0 89.7,102.1 98.0,103.9 106.3,105.5 114.7,106.8 123.0,107.8 131.3,108.5 139.7,109.0 148.0,109.2 156.3,109.1 164.7,108.7 173.0,108.1 181.3,107.2 189.7,106.1 198.0,104.7 206.3,103.0 214.7,101.0 223.0,98.8 231.3,96.3 239.7,93.5 248.0,90.4 256.3,87.1 264.7,83.5 273.0,79.7 281.3,75.6 289.7,71.2 298.0,66.5\" stroke-dasharray=\"7 3\"/><text x=\"300.0\" y=\"70.5\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">B</text><polyline fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" points=\"48.0,89.0 52.2,93.4 56.3,97.6 60.5,101.7 64.7,105.5 68.8,109.2 73.0,112.6 77.2,115.9 81.3,119.0 85.5,121.9 89.7,124.6 93.8,127.2 98.0,129.5 102.2,131.7 106.3,133.6 110.5,135.4 114.7,137.0 118.8,138.4 123.0,139.6 127.2,140.7 131.3,141.5 135.5,142.2 139.7,142.6 143.8,142.9 148.0,143.0 152.2,141.8 156.3,140.6 160.5,139.4 164.7,138.2 168.8,137.0 173.0,135.8 177.2,134.6 181.3,133.4 185.5,132.2 189.7,131.0 193.8,129.8 198.0,128.6 202.2,127.4 206.3,126.2 210.5,125.0 214.7,123.8 218.8,122.6 223.0,121.4 227.2,120.2 231.3,119.0 235.5,117.8 239.7,116.6 243.8,115.4 248.0,114.2 252.2,113.0 256.3,111.8 260.5,110.6 264.7,109.4 268.8,108.2 273.0,107.0 277.2,105.8 281.3,104.6 285.5,103.4 289.7,102.2 293.8,101.0 298.0,99.8\" stroke-dasharray=\"2 3\"/><text x=\"300.0\" y=\"103.8\" font-size=\"12\" text-anchor=\"start\" fill=\"currentColor\" font-weight=\"bold\">C</text></svg>"
}
]
},
{
"id": "kc-s-6",
"tag": "理論",
"key": "riron-u17",
"title": "身のまわりのコロイド（凝析・保護コロイド・透析）",
"time": 540,
"intro": "沸騰している純水に塩化鉄(III)水溶液を少しずつ加えると、赤褐色の水酸化鉄(III)のコロイド溶液が得られる。この溶液を図のようにセロハン膜の袋に入れて純水に浸し、しばらく放置した（実験Ⅰ）。\nまた、あるコロイド溶液Xに、いろいろな電解質の水溶液を加え、凝析を起こすのに必要な電解質の最小濃度を調べると、表のようになった（実験Ⅱ）。",
"fig": "<svg viewBox=\"0 0 330 205\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\"><path d=\"M40 40 L40 185 Q40 195 50 195 L210 195 Q220 195 220 185 L220 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"41\" y=\"70\" width=\"178\" height=\"124\" fill=\"currentColor\" fill-opacity=\"0.06\"/><line x1=\"40.0\" y1=\"70.0\" x2=\"220.0\" y2=\"70.0\" stroke=\"currentColor\" stroke-width=\"1\"/><path d=\"M100 30 L100 50 Q85 60 85 90 L85 160 Q85 175 130 175 Q175 175 175 160 L175 90 Q175 60 160 50 L160 30\" fill=\"currentColor\" fill-opacity=\"0.28\" stroke=\"currentColor\" stroke-width=\"1.6\"/><line x1=\"96.0\" y1=\"34.0\" x2=\"164.0\" y2=\"34.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"130.0\" y=\"24.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">糸でしばる</text><text x=\"130.0\" y=\"120.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">赤褐色の</text><text x=\"130.0\" y=\"135.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"currentColor\">コロイド溶液</text><line x1=\"176.0\" y1=\"110.0\" x2=\"250.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"252.0\" y=\"107.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">セロハン膜</text><text x=\"252.0\" y=\"122.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">の袋</text><line x1=\"205.0\" y1=\"150.0\" x2=\"250.0\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"252.0\" y=\"154.0\" font-size=\"11\" text-anchor=\"start\" fill=\"currentColor\">純水（外液）</text></svg>",
"table": {
"cols": [
"加えた電解質",
"凝析に必要な最小濃度 (mmol/L)"
],
"rows": [
[
"NaCl",
"52"
],
[
"KNO3",
"50"
],
[
"MgCl2",
"48"
],
[
"Na2SO4",
"0.70"
],
[
"Na3PO4",
"0.09"
]
]
},
"qs": [
{
"q": "浄水場では、河川の濁り（粘土のコロイド）を沈殿させるために電解質を加える。正に帯電した水酸化鉄(III)のコロイドと、負に帯電した粘土のコロイドを、それぞれ最も少ない物質量で凝析させる電解質の組合せとして最も適当なものを選べ。",
"c": [
"水酸化鉄(III) NaCl、粘土 MgCl2",
"水酸化鉄(III) Na3PO4、粘土 AlCl3",
"水酸化鉄(III) AlCl3、粘土 Na3PO4",
"水酸化鉄(III) Na2SO4、粘土 NaCl",
"水酸化鉄(III) AlCl3、粘土 AlCl3",
"水酸化鉄(III) Na3PO4、粘土 Na3PO4"
],
"a": 1,
"pt": 4,
"e": "凝析を起こすのは、コロイド粒子と反対の電荷をもつイオンで、価数が大きいほど少量で凝析させる。正のコロイドには陰イオン PO4^3-、負のコロイドには陽イオン Al^3+ が最も有効。浄水でミョウバンやポリ塩化アルミニウムを使うのはこのため。"
},
{
"q": "身のまわりのコロイドに関する次の記述a〜dのうち、正しいものの組合せを選べ。\na 豆乳ににがり（MgCl2 などを含む）を加えると、親水コロイドであるタンパク質が多量の電解質によって沈殿し、豆腐ができる。\nb 墨汁に加えられたにかわは保護コロイドとしてはたらき、炭素のコロイド粒子を凝析しにくくしている。\nc 親水コロイドは、少量の電解質を加えただけで容易に沈殿する。\nd ゼラチン水溶液を冷やして流動性を失ったものはゾルである。",
"c": [
"aとb",
"aとc",
"aとd",
"bとc",
"bとd",
"cとd"
],
"a": 0,
"pt": 4,
"e": "a は塩析の例で正しい。b は正しく、疎水コロイドである炭素粒子のまわりをにかわ（親水コロイド）が取り囲んで凝析を防ぐ。c は誤りで、少量の電解質で沈殿するのは疎水コロイド（凝析）。親水コロイドを沈殿させるには多量の電解質が必要（塩析）。d は誤りで、流動性を失ったものはゲル。"
},
{
"q": "実験Ⅰの結果についての記述として誤りを含むものを一つ選べ。",
"c": [
"外液の一部をとり、硝酸銀水溶液を加えると白色沈殿が生じる。",
"外液の一部をとり、BTB溶液を加えると黄色になる。",
"外液に横から強い光を当てると、光の通路が明るく見える。",
"袋の中の液に横から強い光を当てると、光の通路が明るく見える。",
"透析を続けると、袋の中の液の pH は透析前より大きくなる。"
],
"a": 2,
"pt": 4,
"e": "FeCl3 + 3H2O → Fe(OH)3 + 3HCl により生じた H^+ と Cl^- はセロハン膜を通って外液に出るので、外液は Ag^+ で白色沈殿（AgCl）、BTBで黄色（酸性）。コロイド粒子は膜を通らず外液に出ないので、外液ではチンダル現象は見られない（③が誤り）。袋の中では HCl が減るので pH は大きくなる。"
},
{
"q": "実験Ⅱの結果から考えて、コロイドXの粒子の電荷と、Xの溶液に直流電圧をかけたときに粒子が移動する向きの組合せとして最も適当なものを選べ。",
"c": [
"正に帯電、陰極側へ移動",
"正に帯電、陽極側へ移動",
"負に帯電、陰極側へ移動",
"負に帯電、陽極側へ移動",
"帯電していないので移動しない"
],
"a": 0,
"pt": 4,
"e": "陽イオンが Na^+、K^+、Mg^2+ と変わっても必要量はほぼ同じだが、陰イオンが Cl^-・NO3^- → SO4^2- → PO4^3- と価数が大きくなると必要量が大きく減る。凝析に効いているのは陰イオンなので、Xは正に帯電しており、電気泳動では陰極側へ移動する。"
}
]
}
]);
