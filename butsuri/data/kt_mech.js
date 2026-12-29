PHYS.kyotei('mech', [
  { id:'kt-mech-1', u:'m-mom', title:'ばねで打ち出す力学台車と衝突の実験', time:900,
    intro:'水平でなめらかなレールの左端にばねを固定し、質量 $0.50$ kg の力学台車 A をばねに押し当てて、ばねを自然の長さから $x$ だけ縮めて静かに放す。A はばねから離れたあと等速で右向きに進む。レールの右端には速度センサーがあり、A の速度を記録する。摩擦や空気抵抗、ばねの質量は無視できる。<br>ばねの縮み $x$ を変えて、ばねから離れたあとの A の速さ $v$ を測ると表のようになった。<br>続いて、レールの途中に静止させた台車 B（質量は未知）に A を衝突させる実験を行った。以下、右向きを正とする。',
    fig:'<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="10" y1="95" x2="310" y2="95" stroke="currentColor" stroke-width="2"/>' +
      '<line x1="14" y1="40" x2="14" y2="95" stroke="currentColor" stroke-width="3"/>' +
      '<polyline points="14,70 20,70 24,62 32,78 40,62 48,78 56,62 60,70 66,70" fill="none" stroke="currentColor" class="ac" stroke-width="2"/>' +
      '<rect x="66" y="55" width="50" height="30" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="78" cy="89" r="5" fill="none" stroke="currentColor"/>' +
      '<circle cx="104" cy="89" r="5" fill="none" stroke="currentColor"/>' +
      '<text x="85" y="76" font-size="14" fill="currentColor">A</text>' +
      '<rect x="190" y="55" width="44" height="30" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="201" cy="89" r="5" fill="none" stroke="currentColor"/>' +
      '<circle cx="223" cy="89" r="5" fill="none" stroke="currentColor"/>' +
      '<text x="206" y="76" font-size="14" fill="currentColor">B</text>' +
      '<rect x="284" y="55" width="24" height="34" fill="currentColor" class="acf"/>' +
      '<text x="250" y="45" font-size="12" fill="currentColor">速度センサー</text>' +
      '<line x1="122" y1="45" x2="160" y2="45" stroke="currentColor"/>' +
      '<polygon points="160,45 152,41 152,49" fill="currentColor"/>' +
      '<text x="128" y="38" font-size="12" fill="currentColor">右向き正</text>' +
      '<text x="22" y="113" font-size="12" fill="currentColor">ばね</text>' +
      '</svg>',
    table:{ cols:['ばねの縮み $x$ (cm)','A の速さ $v$ (m/s)'], rows:[['1.0','0.20'],['2.0','0.40'],['3.0','0.60'],['4.0','0.80']] },
    qs:[
      { q:'問1 表から読み取れることについて述べた次の文中の空欄 ア・イ に入る語句の組合せとして最も適当なものを選べ。<br>「A の速さ $v$ は ( ア )。したがって、ばねから離れたあとの A の運動エネルギーは ( イ )。」',
        c:['ア：$x$ に比例する　イ：$x$ に比例する','ア：$x$ に比例する　イ：$x^2$ に比例する','ア：$x^2$ に比例する　イ：$x$ に比例する','ア：$x^2$ に比例する　イ：$x^2$ に比例する','ア：$\\sqrt{x}$ に比例する　イ：$x$ に比例する','ア：$\\sqrt{x}$ に比例する　イ：$x^2$ に比例する'],
        a:1, e:'$v/x$ はどの行も $20$ /s で一定なので $v\\propto x$。運動エネルギー $\\dfrac12mv^2$ は $v^2$ に比例するので $x^2$ に比例し、ばねの弾性エネルギー $\\dfrac12kx^2$ と整合する。', pt:5 },
      { q:'問2 表のデータから、ばねのばね定数 $k$ として最も適当なものを選べ。',
        c:['$20$ N/m','$1.0\\times10^2$ N/m','$2.0\\times10^2$ N/m','$4.0\\times10^2$ N/m'],
        a:2, e:'$\\dfrac12kx^2=\\dfrac12mv^2$ より $k=m\\left(\\dfrac{v}{x}\\right)^2=0.50\\times\\left(\\dfrac{0.80}{0.040}\\right)^2=0.50\\times400=2.0\\times10^2$ N/m。$400$ は $m$ の掛け忘れ。', pt:5 },
      { q:'問3 ばねを $4.0$ cm 縮めて A を打ち出し、静止している B に衝突させた。B の A 側の面には面ファスナーが付いていて、衝突後 A と B は一体となって進んだ。速度センサーで記録した A の速度 $v$ と時刻 $t$ の関係は図のようになった。B の質量として最も適当なものを選べ。',
        fig:'<svg viewBox="0 0 320 175" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="45" y1="150" x2="305" y2="150" stroke="currentColor"/>' +
          '<line x1="45" y1="150" x2="45" y2="15" stroke="currentColor"/>' +
          '<line x1="45" y1="50" x2="300" y2="50" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
          '<line x1="45" y1="87.5" x2="300" y2="87.5" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
          '<polyline points="45,50 145,50 155,87.5 295,87.5" fill="none" stroke="currentColor" class="ac" stroke-width="2.5"/>' +
          '<text x="8" y="54" font-size="12" fill="currentColor">0.80</text>' +
          '<text x="8" y="92" font-size="12" fill="currentColor">0.50</text>' +
          '<text x="33" y="165" font-size="12" fill="currentColor">0</text>' +
          '<line x1="145" y1="150" x2="145" y2="154" stroke="currentColor"/>' +
          '<text x="135" y="166" font-size="12" fill="currentColor">0.40</text>' +
          '<line x1="245" y1="150" x2="245" y2="154" stroke="currentColor"/>' +
          '<text x="235" y="166" font-size="12" fill="currentColor">0.80</text>' +
          '<text x="50" y="14" font-size="12" fill="currentColor">v (m/s)</text>' +
          '<text x="282" y="140" font-size="12" fill="currentColor">t (s)</text>' +
          '</svg>',
        c:['$0.30$ kg','$0.50$ kg','$0.80$ kg','$1.3$ kg'],
        a:0, e:'衝突前後で A と B の運動量の和が保存：$0.50\\times0.80=(0.50+m_B)\\times0.50$ より $m_B=0.30$ kg。', pt:5 },
      { q:'問4 問3の衝突で失われた力学的エネルギー（運動エネルギーの減少量）として最も適当なものを選べ。',
        c:['$0.030$ J','$0.060$ J','$0.10$ J','$0.16$ J'],
        a:1, e:'衝突前 $\\dfrac12\\times0.50\\times0.80^2=0.16$ J、衝突後 $\\dfrac12\\times0.80\\times0.50^2=0.10$ J。減少量は $0.060$ J（熱や音などになる）。', pt:5 },
      { q:'問5 次の会話文中の空欄 ア・イ に入る語句・数値の組合せとして最も適当なものを選べ。<br>生徒X「面ファスナーを外して、ばね付きのバンパーに付け替えたら、衝突は弾性衝突とみなせるそうだよ。」<br>生徒Y「ばねを $4.0$ cm 縮めて打ち出した A を、静止している B（問3と同じ質量）に弾性衝突させると、衝突直後の A は ( ア ) で動き、B は右向きに ( イ ) で動くはずだね。」<br>先生「運動量保存と、運動エネルギーが保存されることの両方を確かめてごらん。」',
        c:['ア：右向きに $0.50$ m/s　イ：$0.50$ m/s','ア：右向きに $0.20$ m/s　イ：$0.60$ m/s','ア：左向きに $0.20$ m/s　イ：$1.0$ m/s','ア：静止した状態　イ：$1.3$ m/s','ア：右向きに $0.20$ m/s　イ：$1.0$ m/s','ア：左向きに $0.20$ m/s　イ：$1.7$ m/s'],
        a:4, e:'運動量 $0.40=0.50v_A+0.30v_B$ と反発係数1の式 $v_B-v_A=0.80$ を解くと $v_A=0.20$ m/s（右向き）、$v_B=1.0$ m/s。このとき運動エネルギーは $0.010+0.15=0.16$ J で保存される。静止や左向き $0.20$ m/s・$1.7$ m/s の組は運動量は保存するが運動エネルギーが増えてしまう。', pt:5 }
    ] },

  { id:'kt-mech-2', u:'m-shm', title:'単振り子で重力加速度を測る', time:900,
    intro:'生徒たちは単振り子を用いて重力加速度の大きさ $g$ を測定することにした。軽い糸の一端を天井の支点に固定し、他端に小さな金属球をつるす。支点から球の中心までの長さを $L$ とする。球を鉛直から小さな角度だけ傾けて静かに放し、ストップウォッチで 10 往復の時間を測って周期 $T$ を求めた。振れ幅は十分小さく、周期は $T=2\\pi\\sqrt{\\dfrac{L}{g}}$ に従うものとする。<br>$L$ を変えて測定した結果を表に示す。',
    fig:'<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="90" y1="15" x2="230" y2="15" stroke="currentColor" stroke-width="3"/>' +
      '<line x1="160" y1="15" x2="160" y2="150" stroke="currentColor" class="mu" stroke-dasharray="4 3"/>' +
      '<line x1="160" y1="15" x2="210" y2="135" stroke="currentColor" stroke-width="1.5"/>' +
      '<circle cx="214.6" cy="146" r="11" fill="currentColor" class="acf"/>' +
      '<circle cx="160" cy="157" r="11" fill="none" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
      '<path d="M160,55 A40,40 0 0 0 175.4,52" fill="none" stroke="currentColor"/>' +
      '<text x="164" y="72" font-size="13" fill="currentColor">θ</text>' +
      '<line x1="135" y1="15" x2="135" y2="157" stroke="currentColor"/>' +
      '<polygon points="135,15 131,24 139,24" fill="currentColor"/>' +
      '<polygon points="135,157 131,148 139,148" fill="currentColor"/>' +
      '<text x="116" y="92" font-size="14" fill="currentColor">L</text>' +
      '<text x="234" y="152" font-size="12" fill="currentColor">金属球</text>' +
      '<text x="240" y="30" font-size="12" fill="currentColor">支点</text>' +
      '<text x="40" y="168" font-size="12" fill="currentColor">L は球の中心まで</text>' +
      '</svg>',
    table:{ cols:['$L$ (m)','10 往復の時間 (s)','周期 $T$ (s)'], rows:[['0.25','10.0','1.00'],['0.50','14.2','1.42'],['1.00','20.1','2.01'],['2.00','28.4','2.84']] },
    qs:[
      { q:'問1 測定方法についての次の会話文中の空欄 ア・イ に入る語句の組合せとして最も適当なものを選べ。<br>生徒X「ストップウォッチは、球が ( ア ) を通過する瞬間に押すといいんだって。」<br>先生「そうだね。では、1往復ではなく10往復の時間を測って10で割るのはなぜだろう。」<br>生徒Y「ボタンを押すタイミングのずれは1回の測定でほぼ同じだから、10往復分を測ると ( イ ) からです。」',
        c:['ア：最下点　イ：そのずれが周期の値に与える影響が $\\dfrac{1}{10}$ になる','ア：最下点　イ：空気抵抗の影響が打ち消される','ア：最下点　イ：振れ幅が小さくなるのを防げる','ア：折り返し点　イ：そのずれが周期の値に与える影響が $\\dfrac{1}{10}$ になる','ア：折り返し点　イ：空気抵抗の影響が打ち消される','ア：折り返し点　イ：振れ幅が小さくなるのを防げる'],
        a:0, e:'最下点では球が最も速く通過するので通過の瞬間を判断しやすい（折り返し点では球がほぼ止まって見え、瞬間を決めにくい）。押すずれ $\\Delta t$ は10往復でも同程度なので、10で割ると周期の誤差は $\\dfrac{\\Delta t}{10}$ になる。', pt:5 },
      { q:'問2 表のデータを用いて、横軸に $L$ をとったときに原点を通る直線のグラフになるのは、縦軸に何をとった場合か。最も適当なものを選べ。',
        c:['$T$','$T^2$','$\\sqrt{T}$','$\\dfrac{1}{T}$'],
        a:1, e:'$T=2\\pi\\sqrt{L/g}$ より $T^2=\\dfrac{4\\pi^2}{g}L$。表でも $T^2/L$ は $1.00^2/0.25=4.0$、$2.01^2/1.00\\fallingdotseq4.04$ などほぼ一定。$T$ は $L$ が4倍で2倍にしかならないので比例しない。', pt:5 },
      { q:'問3 問2で選んだグラフの傾きを読み取ると $4.04$（単位は省略）であった。$\\pi^2=9.87$ として、$g$ の値として最も適当なものを選べ。',
        c:['$2.4$ m/s²','$4.9$ m/s²','$9.8$ m/s²','$20$ m/s²'],
        a:2, e:'傾き $=\\dfrac{4\\pi^2}{g}$ より $g=\\dfrac{4\\times9.87}{4.04}\\fallingdotseq9.8$ m/s²。$2.4$ m/s² は $4$ を掛け忘れた値。', pt:5 },
      { q:'問4 条件を変えたときの周期について述べた次の文中の空欄 ア・イ に入る語句の組合せとして最も適当なものを選べ。ただし振れ幅は十分小さいままとする。<br>「$L$ を変えずに球の質量だけを2倍にすると、周期は ( ア )。また、同じ振り子を重力加速度の大きさが地球の $\\dfrac16$ の月面で振らせると、周期は地球上の ( イ ) になる。」',
        c:['ア：変わらない　イ：約0.41倍','ア：$\\sqrt{2}$ 倍になる　イ：約2.4倍','ア：2倍になる　イ：約2.4倍','ア：変わらない　イ：約2.4倍','ア：$\\sqrt{2}$ 倍になる　イ：約0.41倍','ア：2倍になる　イ：約0.41倍'],
        a:3, e:'$T=2\\pi\\sqrt{L/g}$ は質量を含まないので周期は変わらない。$g$ が $\\dfrac16$ になると $T$ は $\\sqrt6\\fallingdotseq2.4$ 倍。', pt:5 },
      { q:'問5 別の班は、$L$ として支点から球の上端（糸の結び目）までの長さ、つまり球の半径 $r$ だけ短い値を記録してしまった。この班が縦軸に問2の量、横軸に記録した長さをとってグラフを描いたとき、その形と $g$ の求まり方について述べた文として最も適当なものを選べ。',
        c:['原点を通り、傾きが正しい場合より大きい直線になるので、$g$ は小さく求まる','原点を通り、傾きが正しい場合より小さい直線になるので、$g$ は大きく求まる','傾きは正しい場合と同じで、縦軸の正の部分と交わる直線になるので、傾きから $g$ を正しく求められる','傾きは正しい場合と同じで、縦軸の負の部分と交わる直線になるので、傾きから $g$ を正しく求められない'],
        a:2, e:'記録した長さを $\\ell$ とすると真の長さは $\\ell+r$ なので $T^2=\\dfrac{4\\pi^2}{g}(\\ell+r)$。傾き $\\dfrac{4\\pi^2}{g}$ は変わらず、$\\ell=0$ で $T^2=\\dfrac{4\\pi^2r}{g}>0$ となる。傾きを使えば一定の測り損ないの影響を受けない。', pt:5 }
    ] },

  { id:'kt-mech-3', u:'m-rigid', title:'壁に立てかけた板と人：モーメントと3力の作用線', time:780,
    intro:'なめらかな鉛直の壁と、あらい水平な床がある。長さ $4.0$ m、重さ $200$ N の一様な板 AB を、下端 A を床に、上端 B を壁に当てて立てかけた。A は壁の下端 O から $2.4$ m、B は床から $3.2$ m の高さにある（板と床のなす角を $\\theta$ とすると $\\cos\\theta=0.60$、$\\sin\\theta=0.80$）。G は板の中点、P は G を通る鉛直線と B を通る水平線との交点である。<br>壁は板に垂直抗力だけを及ぼし、床は板に垂直抗力と静止摩擦力を及ぼす。重さ $600$ N の人が板の上にのる場合は、人を板上の1点とみなす。',
    fig:'<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="60" y1="12" x2="60" y2="160" stroke="currentColor" stroke-width="2.5"/>' +
      '<line x1="40" y1="160" x2="300" y2="160" stroke="currentColor" stroke-width="2.5"/>' +
      '<path d="M60,30 l-8,8 M60,60 l-8,8 M60,90 l-8,8 M60,120 l-8,8 M100,160 l-8,8 M150,160 l-8,8 M200,160 l-8,8 M250,160 l-8,8" stroke="currentColor" class="mu"/>' +
      '<line x1="156" y1="160" x2="60" y2="32" stroke="currentColor" class="ac" stroke-width="5"/>' +
      '<line x1="108" y1="32" x2="108" y2="160" stroke="currentColor" class="mu" stroke-dasharray="4 3"/>' +
      '<line x1="60" y1="32" x2="150" y2="32" stroke="currentColor" class="mu" stroke-dasharray="4 3"/>' +
      '<circle cx="108" cy="96" r="3.5" fill="currentColor"/>' +
      '<circle cx="108" cy="32" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
      '<text x="160" y="152" font-size="13" fill="currentColor">A</text>' +
      '<text x="66" y="26" font-size="13" fill="currentColor">B</text>' +
      '<text x="114" y="100" font-size="13" fill="currentColor">G</text>' +
      '<text x="112" y="26" font-size="13" fill="currentColor">P</text>' +
      '<text x="46" y="176" font-size="13" fill="currentColor">O</text>' +
      '<path d="M136,160 A20,20 0 0 1 144,144" fill="none" stroke="currentColor"/>' +
      '<text x="124" y="152" font-size="12" fill="currentColor">θ</text>' +
      '<text x="190" y="60" font-size="12" fill="currentColor">AB＝4.0 m</text>' +
      '<text x="190" y="78" font-size="12" fill="currentColor">OA＝2.4 m</text>' +
      '<text x="190" y="96" font-size="12" fill="currentColor">OB＝3.2 m</text>' +
      '<text x="220" y="150" font-size="12" fill="currentColor">あらい床</text>' +
      '</svg>',
    qs:[
      { q:'問1 人が A から板に沿って $2.0$ m の位置（G の位置）に静止している。壁が板に及ぼす垂直抗力の大きさとして最も適当なものを選べ。',
        c:['$75$ N','$150$ N','$300$ N','$400$ N','$533$ N','$800$ N'],
        a:2, e:'A のまわりのモーメントのつり合い：$R\\times3.2=200\\times1.2+600\\times1.2$（腕の長さは水平距離 $2.0\\times0.60=1.2$ m）より $R=\\dfrac{960}{3.2}=300$ N。$75$ N は人を忘れた値、$533$ N は sin と cos を取り違えた値。', pt:5 },
      { q:'問2 人がのっていないとき、床が板に及ぼす力（垂直抗力と静止摩擦力の合力）について、その作用線が通る点と大きさの組合せとして最も適当なものを選べ。',
        c:['点 G を通る（板に沿う）・$200$ N','点 G を通る（板に沿う）・約 $214$ N','点 B を通る・約 $214$ N','点 P を通る・$200$ N','点 P を通る・約 $214$ N','A から鉛直上向き・$200$ N'],
        a:4, e:'板には重力・壁からの力・床からの力の3力だけがはたらくので、3力の作用線は1点で交わる。重力の作用線（G を通る鉛直線）と壁からの力（B を通る水平線）の交点は P なので、床からの力は A から P へ向かう。壁の力は $R\\times3.2=200\\times1.2$ より $75$ N、合力は $\\sqrt{200^2+75^2}\\fallingdotseq214$ N。板に沿う向きとするのは典型的な誤り。', pt:5 },
      { q:'問3 人が板の上をゆっくり上っていく（板は滑らない）。このとき、床が板に及ぼす垂直抗力の大きさ $N$ と静止摩擦力の大きさ $F$ の変化の組合せとして最も適当なものを選べ。',
        c:['$N$：大きくなる　$F$：大きくなる','$N$：変わらない　$F$：大きくなる','$N$：変わらない　$F$：変わらない','$N$：大きくなる　$F$：変わらない','$N$：小さくなる　$F$：大きくなる','$N$：変わらない　$F$：小さくなる'],
        a:1, e:'鉛直方向のつり合いから $N=200+600=800$ N で人の位置によらない。水平方向は $F=R$ で、A のまわりのモーメントから人の水平距離が増えるほど $R$ が大きくなるので $F$ も大きくなる。', pt:5 },
      { q:'問4 床と板の間の静止摩擦係数は $0.50$ である。人が A から板に沿って上るとき、板が滑り出さずにいられる、A から人までの距離の最大値として最も適当なものを選べ。',
        c:['$1.3$ m','$2.0$ m','$2.9$ m','$3.6$ m','板の上端まで上っても滑らない'],
        a:2, e:'滑り出す直前 $F=0.50\\times800=400$ N $=R$。$400\\times3.2=200\\times1.2+600\\times0.60x$ より $x=\\dfrac{1280-240}{360}\\fallingdotseq2.9$ m。$N$ を人の重さ $600$ N だけとすると $2.0$ m、sin と cos を取り違えると $1.3$ m になる。', pt:5 }
    ] },

  { id:'kt-mech-4', u:'m-mom', title:'ばねでつながれた2物体の衝突と重心運動', time:900,
    intro:'なめらかな水平面上で、質量 $m$ の物体 B と質量 $m$ の物体 C が、ばね定数 $k$ の軽いばねでつながれ、ばねが自然の長さの状態で静止している。左から質量 $m$ の物体 A が速さ $v_0$ で B に衝突した。A と B の間の反発係数（はね返り係数）を $e$ とし、衝突は瞬間的に起こり、その間ばねは縮まないものとする。右向きを正とする。<br>この系は、分子（B と C）が外から衝突されて内部に振動が生じる「熱振動」のモデルとして考えることができる。',
    fig:'<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="10" y1="90" x2="310" y2="90" stroke="currentColor" stroke-width="2"/>' +
      '<rect x="30" y="56" width="40" height="34" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<text x="44" y="78" font-size="14" fill="currentColor">A</text>' +
      '<line x1="40" y1="42" x2="80" y2="42" stroke="currentColor"/><polygon points="80,42 72,38 72,46" fill="currentColor"/>' +
      '<text x="50" y="35" font-size="12" fill="currentColor">v₀</text>' +
      '<rect x="120" y="56" width="40" height="34" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<text x="134" y="78" font-size="14" fill="currentColor">B</text>' +
      '<polyline points="160,73 172,73 178,63 190,83 202,63 214,83 220,73 232,73" fill="none" stroke="currentColor" class="ac" stroke-width="2"/>' +
      '<rect x="232" y="56" width="40" height="34" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<text x="246" y="78" font-size="14" fill="currentColor">C</text>' +
      '<text x="186" y="104" font-size="12" fill="currentColor">k</text>' +
      '<text x="38" y="110" font-size="12" fill="currentColor">m</text><text x="128" y="110" font-size="12" fill="currentColor">m</text><text x="240" y="110" font-size="12" fill="currentColor">m</text>' +
      '</svg>',
    qs:[
      { q:'問1 衝突直後の B の速度として最も適当なものを選べ。',
        c:['$ev_0$','$v_0$','$\\dfrac{(1+e)v_0}{2}$','$\\dfrac{(1-e)v_0}{2}$','$(1+e)v_0$','$\\dfrac{ev_0}{2}$'],
        a:2, e:'運動量保存 $mv_0=mv_A+mv_B$ と反発係数の式 $v_B-v_A=ev_0$ から $v_B=\\dfrac{(1+e)v_0}{2}$、$v_A=\\dfrac{(1-e)v_0}{2}$。$\\dfrac{(1-e)v_0}{2}$ は A の速度。', pt:5 },
      { q:'問2 衝突後の B と C の重心の速度 $V$ と、その後の $V$ の変化について述べた文の組合せとして最も適当なものを選べ。以下、衝突直後の B の速度を $v_B$ と書く。',
        c:['$V=v_B$・ばねの力で周期的に変化する','$V=v_B$・一定のまま変わらない','$V=\\dfrac{v_B}{2}$・ばねの力で周期的に変化する','$V=\\dfrac{v_B}{2}$・一定のまま変わらない','$V=\\dfrac{v_B}{\\sqrt2}$・一定のまま変わらない','$V=2v_B$・一定のまま変わらない'],
        a:3, e:'衝突直後 C は静止しているので $V=\\dfrac{mv_B+m\\times0}{2m}=\\dfrac{v_B}{2}$。衝突後、B・C にはたらく水平方向の力はばねの力（内力）だけなので、B と C の運動量の和は保存され、重心の速度は一定。', pt:5 },
      { q:'問3 衝突後、ばねの縮みの最大値として最も適当なものを選べ。',
        c:['$v_B\\sqrt{\\dfrac{m}{k}}$','$v_B\\sqrt{\\dfrac{m}{2k}}$','$v_B\\sqrt{\\dfrac{2m}{k}}$','$\\dfrac{v_B}{2}\\sqrt{\\dfrac{m}{k}}$','$2v_B\\sqrt{\\dfrac{m}{k}}$'],
        a:1, e:'縮みが最大のとき B と C の速度は等しく $V=\\dfrac{v_B}{2}$。エネルギー保存 $\\dfrac12mv_B^2=\\dfrac12(2m)V^2+\\dfrac12kd^2$ より $\\dfrac12kd^2=\\dfrac14mv_B^2$、$d=v_B\\sqrt{\\dfrac{m}{2k}}$。全運動エネルギーがばねに移るとした $v_B\\sqrt{m/k}$ は、重心運動のエネルギーが残ることを見落としている。', pt:5 },
      { q:'問4 衝突後の B・C の運動エネルギーとばねの弾性エネルギーの和から、重心の運動エネルギー $\\dfrac12(2m)V^2$ を除いたものを「振動のエネルギー」と呼ぶ。衝突前の A の運動エネルギーに対する振動のエネルギーの割合として最も適当なものを選べ。',
        c:['$\\dfrac{(1+e)^2}{16}$','$\\dfrac{(1+e)^2}{8}$','$\\dfrac{(1+e)^2}{4}$','$\\dfrac{1-e^2}{2}$','$\\dfrac12$'],
        a:1, e:'振動のエネルギーは $\\dfrac12mv_B^2-\\dfrac12(2m)\\left(\\dfrac{v_B}{2}\\right)^2=\\dfrac14mv_B^2=\\dfrac{(1+e)^2}{16}mv_0^2$。$\\dfrac12mv_0^2$ で割ると $\\dfrac{(1+e)^2}{8}$（$e=1$ のとき $\\dfrac12$）。$\\dfrac12$ は $e=1$ の場合だけの値、$\\dfrac{1-e^2}{2}$ は A・B の衝突で失われる割合。', pt:5 },
      { q:'問5 $e=1$ とする。B と C をまとめて1つの「分子」とみなし、内部の振動は外から見えないとする。この立場で A と「分子」の衝突を見たときの説明として最も適当なものを選べ。',
        c:['運動量も運動エネルギーも保存する弾性衝突に見える','運動量は保存するが、運動エネルギーの一部が失われる非弾性衝突に見え、失われた分は分子内部の振動のエネルギー（熱に相当）になっている','運動量も運動エネルギーも保存しない衝突に見える','運動エネルギーは保存するが、運動量は保存しない衝突に見える'],
        a:1, e:'$e=1$ では A は静止し、分子の重心は $\\dfrac{v_0}{2}$ で進む。運動量 $mv_0=2m\\times\\dfrac{v_0}{2}$ は保存するが、並進の運動エネルギーは $\\dfrac14mv_0^2$ で半分しかない。残り半分は内部の振動のエネルギーで、外から見ると「熱」になったように見える。', pt:5 }
    ] },

  { id:'kt-mech-5', u:'m-kin', title:'コーヒーフィルターの落下：空気抵抗の仮説を検証する', time:840,
    intro:'生徒たちは、同じ形のコーヒーフィルター（1枚の質量 $1.0$ g）を $n$ 枚重ねて静かに落とし、上方に置いた速度センサーで速さ $v$ を記録した。フィルターは向きを変えずに鉛直に落ち、しばらくすると一定の速さ（終端速度）$v_\\mathrm{t}$ になった。重ねても形はほとんど変わらないので、空気抵抗の大きさは $n$ によらず速さだけで決まるとしてよい。重力加速度の大きさを $9.8$ m/s² とする。<br>生徒たちは、空気抵抗の大きさ $f$ について、次の2つの仮説を立てた。<br>仮説Ⅰ：$f=k_1v$　　仮説Ⅱ：$f=k_2v^2$（$k_1$、$k_2$ は正の定数）<br>$n$ を変えて測った $v_\\mathrm{t}$ を表に示す。',
    table:{ cols:['枚数 $n$','終端速度 $v_\\mathrm{t}$ (m/s)'], rows:[['1','1.00'],['2','1.42'],['4','1.98'],['8','2.84']] },
    qs:[
      { q:'問1 仮説Ⅰが正しいとき、1枚のフィルターを静かに放してからの速さ $v$ と時刻 $t$ の関係を表すグラフとして最も適当なものを、図のア〜エから選べ。破線は終端速度を表す。',
        fig:'<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="40" y1="150" x2="305" y2="150" stroke="currentColor"/>' +
          '<line x1="40" y1="150" x2="40" y2="12" stroke="currentColor"/>' +
          '<line x1="40" y1="70" x2="300" y2="70" stroke="currentColor" class="mu" stroke-dasharray="4 3"/>' +
          '<text x="24" y="74" font-size="12" fill="currentColor">vt</text>' +
          '<text x="28" y="166" font-size="12" fill="currentColor">0</text>' +
          '<text x="46" y="14" font-size="12" fill="currentColor">v</text>' +
          '<text x="292" y="166" font-size="12" fill="currentColor">t</text>' +
          '<polyline points="40,150 113,20" fill="none" stroke="currentColor" stroke-width="2"/>' +
          '<polyline points="40,150 50,134 60,121 70,111 80,103 90,96 100,91 110,87 120,84 130,81 140,79 150,77 160,76 180,74 200,72 230,71 260,71 290,70" fill="none" stroke="currentColor" class="ac" stroke-width="2"/>' +
          '<polyline points="40,150 50,150 60,148 70,146 80,143 90,140 100,135 110,130 120,124 130,117 140,109 150,101 160,91 170,81 180,70 290,70" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 3"/>' +
          '<polyline points="40,150 60,110 80,80 100,58 120,50 140,54 160,62 190,68 230,70 290,70" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
          '<text x="94" y="30" font-size="13" fill="currentColor">ア</text>' +
          '<text x="104" y="108" font-size="13" fill="currentColor">イ</text>' +
          '<text x="142" y="128" font-size="13" fill="currentColor">ウ</text>' +
          '<text x="128" y="44" font-size="13" fill="currentColor">エ</text>' +
          '</svg>',
        c:['ア','イ','ウ','エ'],
        a:1, e:'運動方程式 $ma=mg-k_1v$ より、加速度は最初 $g$ で、速さが増すほど小さくなり、$v_\\mathrm{t}=\\dfrac{mg}{k_1}$ に近づく。よって傾きがしだいに小さくなって破線に近づくイ。アは抵抗のない自由落下。また、$v$ が $v_\\mathrm{t}$ に近づくほど加速度は $0$ に近づくので、エのように終端速度を超えることはない。ウは最初の加速度が $0$ になっていて誤り。', pt:5 },
      { q:'問2 次の文中の空欄 ア・イ に入る数値・語句の組合せとして最も適当なものを選べ。<br>「仮説Ⅰが正しいとすると、終端速度では $mg=k_1v_\\mathrm{t}$ なので、$n=4$ の $v_\\mathrm{t}$ はおよそ ( ア ) m/s になるはずである。表の値と比べると、仮説Ⅰは ( イ )。」',
        c:['ア：$2.0$　イ：支持される','ア：$2.0$　イ：否定される','ア：$4.0$　イ：支持される','ア：$4.0$　イ：否定される','ア：$16$　イ：否定される','ア：$1.0$　イ：判断できない'],
        a:3, e:'仮説Ⅰでは $v_\\mathrm{t}=\\dfrac{mg}{k_1}\\propto n$ なので、$n=4$ では $4\\times1.00=4.0$ m/s のはず。測定値 $1.98$ m/s は大きく異なり、仮説Ⅰは否定される。', pt:5 },
      { q:'問3 表のデータからわかる $v_\\mathrm{t}$ と $n$ の関係と、それが支持する仮説の組合せとして最も適当なものを選べ。',
        c:['$v_\\mathrm{t}$ は $n$ に比例・仮説Ⅰ','$v_\\mathrm{t}$ は $n^2$ に比例・仮説Ⅱ','$v_\\mathrm{t}$ は $\\sqrt{n}$ に比例・仮説Ⅰ','$v_\\mathrm{t}$ は $\\sqrt{n}$ に比例・仮説Ⅱ','$v_\\mathrm{t}$ は $n^2$ に比例・仮説Ⅰ','$v_\\mathrm{t}$ は $\\dfrac1n$ に比例・仮説Ⅱ'],
        a:3, e:'$n$ が2倍・4倍・8倍で $v_\\mathrm{t}$ は約 $1.41$・$2$・$2.83$ 倍、つまり $v_\\mathrm{t}\\propto\\sqrt{n}$。仮説Ⅱでは $nm_0g=k_2v_\\mathrm{t}^2$ より $v_\\mathrm{t}=\\sqrt{\\dfrac{nm_0g}{k_2}}\\propto\\sqrt n$ となり、データと合う。', pt:5 },
      { q:'問4 仮説Ⅱが正しいとする。1枚のフィルターが落下中、速さが $0.50$ m/s になった瞬間の加速度の大きさとして最も適当なものを選べ。',
        c:['$2.5$ m/s²','$4.9$ m/s²','$7.4$ m/s²','$9.8$ m/s²','$12$ m/s²'],
        a:2, e:'$v_\\mathrm{t}=1.00$ m/s なので $k_2v_\\mathrm{t}^2=mg$。$ma=mg-k_2v^2=mg\\left(1-\\dfrac{v^2}{v_\\mathrm{t}^2}\\right)$ より $a=9.8\\times\\left(1-0.25\\right)\\fallingdotseq7.4$ m/s²。仮説Ⅰの式で計算すると $4.9$ m/s² になる。', pt:5 }
    ] },

  { id:'kt-mech-6', u:'m-force', title:'加速する電車と回転台：慣性力と遠心力', time:720,
    intro:'観測者が加速度運動をする乗り物の中にいると、物体には見かけの力（慣性力）がはたらいているように見える。図のように、まっすぐな水平の線路を右向きに加速度の大きさ $a$ で加速している電車の天井から、糸でおもりをつるした。また、ヘリウムを入れた風船を糸で床に結びつけた。電車の窓は閉まっていて、車内の空気は電車とともに運動している。重力加速度の大きさを $g=9.8$ m/s² とする。',
    fig:'<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="40" y="20" width="220" height="110" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/>' +
      '<circle cx="80" cy="140" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="220" cy="140" r="9" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<line x1="10" y1="150" x2="310" y2="150" stroke="currentColor"/>' +
      '<line x1="100" y1="20" x2="100" y2="80" stroke="currentColor" class="mu" stroke-dasharray="4 3"/>' +
      '<circle cx="100" cy="86" r="7" fill="currentColor" class="acf"/>' +
      '<text x="70" y="110" font-size="12" fill="currentColor">おもり</text>' +
      '<line x1="200" y1="130" x2="200" y2="68" stroke="currentColor" class="mu" stroke-dasharray="4 3"/>' +
      '<ellipse cx="200" cy="52" rx="13" ry="16" fill="none" stroke="currentColor" class="ac" stroke-width="2"/>' +
      '<text x="218" y="40" font-size="12" fill="currentColor">風船</text>' +
      '<line x1="268" y1="70" x2="308" y2="70" stroke="currentColor" stroke-width="2"/><polygon points="308,70 299,65 299,75" fill="currentColor"/>' +
      '<text x="276" y="60" font-size="13" fill="currentColor">a</text>' +
      '<text x="110" y="122" font-size="11" fill="currentColor">（破線は静止時）</text>' +
      '</svg>',
    qs:[
      { q:'問1 $a=4.9$ m/s² のとき、電車内で静止して見えるおもりの糸の傾きについて、傾く向きと、糸と鉛直線のなす角 $\\theta$ の $\\tan\\theta$ の組合せとして最も適当なものを選べ。',
        c:['後方（左）に傾く・$\\tan\\theta=0.50$','後方（左）に傾く・$\\tan\\theta=2.0$','前方（右）に傾く・$\\tan\\theta=0.50$','前方（右）に傾く・$\\tan\\theta=2.0$','鉛直のまま・$\\tan\\theta=0$','後方（左）に傾く・$\\tan\\theta=0.45$'],
        a:0, e:'電車内では、おもりに後ろ向きの慣性力 $ma$ がはたらき、重力 $mg$ との合力の向きに糸が張る。糸は後方に傾き、$\\tan\\theta=\\dfrac{ma}{mg}=\\dfrac{4.9}{9.8}=0.50$。$2.0$ は比を逆にした値、$0.45$ は $\\sin\\theta$ に相当する値。', pt:5 },
      { q:'問2 このとき、床に結んだ風船の糸の向きとその理由の組合せとして最も適当なものを選べ。',
        c:['後方に傾く・風船にも後ろ向きの慣性力がはたらくから','前方に傾く・車内の空気が後方に偏り、圧力が後方ほど高くなって、浮力が前方上向きになるから','前方に傾く・風船は空気に押されて電車より速く進むから','鉛直のまま・浮力は常に鉛直上向きだから','後方に傾く・浮力は常に鉛直上向きで、慣性力だけが後ろ向きにはたらくから'],
        a:1, e:'車内の見かけの重力は「後方下向き」なので、空気の圧力は後方・下方ほど高くなり、浮力は見かけの重力と逆の「前方上向き」になる。風船は周りの空気より軽いので、浮力が慣性力と重力の和にまさり、前方に傾く（おもりと逆向き）。', pt:5 },
      { q:'問3 地球の自転による遠心力を考える。地球を半径 $6.4\\times10^6$ m の一様な球、自転周期を $8.6\\times10^4$ s とする。質量 $50$ kg の人がばね式の体重計にのるとき、赤道上で体重計が示す力は、北極点で示す力より約何 N 小さいか。最も適当なものを選べ。',
        c:['$0$ N（変わらない）','$0.034$ N','$0.17$ N','$1.7$ N','$17$ N'],
        a:3, e:'赤道上では遠心力 $mR\\omega^2=mR\\left(\\dfrac{2\\pi}{T}\\right)^2=50\\times6.4\\times10^6\\times\\dfrac{4\\times9.87}{(8.6\\times10^4)^2}\\fallingdotseq1.7$ N が鉛直上向きにはたらき、その分だけ小さく示す（北極点では回転半径が0）。$0.034$ N は質量を掛け忘れた加速度の値。', pt:5 },
      { q:'問4 水平な回転台の上、回転軸から $0.20$ m の位置に小物体を置き、回転台の角速度をゆっくり大きくしていく。小物体と台の間の静止摩擦係数を $0.40$ とすると、小物体が滑り出す角速度として最も適当なものを選べ。',
        c:['$0.89$ rad/s','$2.0$ rad/s','$4.4$ rad/s','$7.0$ rad/s','$20$ rad/s'],
        a:2, e:'台とともに回る立場では、遠心力 $mr\\omega^2$ と中心向きの静止摩擦力がつり合う。滑り出す直前 $mr\\omega^2=\\mu mg$ より $\\omega=\\sqrt{\\dfrac{\\mu g}{r}}=\\sqrt{\\dfrac{0.40\\times9.8}{0.20}}\\fallingdotseq4.4$ rad/s。$7.0$ は $\\mu$ を忘れた値、$20$ は平方根を取り忘れた値。', pt:5 }
    ] },

  { id:'kt-mech-7', u:'m-energy', title:'水を噴き出す台車：変化する質量と力積', time:900,
    intro:'ペットボトルロケットのしくみを調べるため、水と圧縮空気を入れたペットボトルを台車に固定し、なめらかな水平のレールに置いた。ボトルの口から後ろ向き（左向き）に水を噴き出すと、台車は前向き（右向き）に動きだす。台車・ボトル・中の水と空気を合わせた全体を「本体」とよび、噴き出した水は本体から離れるものとする。空気抵抗やレールの摩擦は無視できる。右向きを正とする。',
    fig:'<svg viewBox="0 0 320 130" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="10" y1="110" x2="310" y2="110" stroke="currentColor" stroke-width="2"/>' +
      '<rect x="130" y="80" width="110" height="18" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="150" cy="104" r="6" fill="none" stroke="currentColor"/><circle cx="220" cy="104" r="6" fill="none" stroke="currentColor"/>' +
      '<path d="M140,52 h80 a14,14 0 0 1 0,28 h-80 l-12,-8 h-8 v-12 h8 z" fill="none" stroke="currentColor" class="ac" stroke-width="2"/>' +
      '<path d="M150,66 h70 a10,10 0 0 1 0,12 h-70 z" fill="currentColor" class="acf" opacity=".35"/>' +
      '<path d="M118,66 l-30,-6 M118,66 l-34,0 M118,66 l-30,6" stroke="currentColor" class="ac" stroke-width="1.5"/>' +
      '<text x="40" y="58" font-size="12" fill="currentColor">噴き出す水</text>' +
      '<line x1="250" y1="40" x2="300" y2="40" stroke="currentColor" stroke-width="2"/><polygon points="300,40 291,35 291,45" fill="currentColor"/>' +
      '<text x="260" y="30" font-size="12" fill="currentColor">前（正）</text>' +
      '<text x="160" y="46" font-size="12" fill="currentColor">圧縮空気＋水</text>' +
      '</svg>',
    qs:[
      { q:'問1 静止していた本体（質量 $M$）から、短い時間に質量 $\\Delta m$（$\\Delta m\\ll M$）の水が、本体に対して後ろ向きの速さ $u$ で噴き出した。このときの本体の速度の変化 $\\Delta v$ として最も適当なものを選べ（$\\Delta m$ どうしの積などの小さい量は無視する）。',
        c:['$0$','$\\dfrac{\\Delta m}{M}u$','$\\dfrac{\\Delta m}{2M}u$','$\\dfrac{M}{\\Delta m}u$','$u$','$-\\dfrac{\\Delta m}{M}u$'],
        a:1, e:'外力の水平成分がないので運動量の和は $0$ のまま。$(M-\\Delta m)\\Delta v+\\Delta m(\\Delta v-u)=0$ より $\\Delta v=\\dfrac{\\Delta m}{M}u$（前向き）。水は後ろへ運動量 $-\\Delta m\\,u$ を持ち去り、本体はその反作用で同じ大きさの運動量を得る。', pt:5 },
      { q:'問2 水が毎秒 $0.50$ kg の割合で、本体に対して $10$ m/s の速さで噴き出し続けている。本体が水から受ける前向きの力（推力）の大きさとして最も適当なものを選べ。',
        c:['$0.50$ N','$2.5$ N','$5.0$ N','$20$ N','$50$ N'],
        a:2, e:'時間 $\\Delta t$ に噴き出す水 $\\Delta m=0.50\\Delta t$ の運動量変化は $\\Delta m\\,u$。本体はこれと同じ大きさの力積 $F\\Delta t$ を受けるので $F=\\dfrac{\\Delta m}{\\Delta t}u=0.50\\times10=5.0$ N。$2.5$ N は $\\dfrac12mv^2$ の形で計算した誤り。', pt:5 },
      { q:'問3 別の実験で、静止していた本体から、質量 $0.10$ kg の水がほぼ一度に噴き出した。噴き出した直後、水は地面に対して後ろ向きに $8.0$ m/s、残りの本体（質量 $0.40$ kg）は前向きに速さ $v$ で動いた。$v$ と、この間に圧縮空気がした仕事 $W$ の組合せとして最も適当なものを選べ（摩擦などによるエネルギーの損失は無視する）。',
        c:['$v=2.0$ m/s・$W=0.80$ J','$v=2.0$ m/s・$W=3.2$ J','$v=2.0$ m/s・$W=4.0$ J','$v=2.0$ m/s・$W=0$ J','$v=8.0$ m/s・$W=16$ J','$v=1.6$ m/s・$W=3.8$ J'],
        a:2, e:'運動量保存 $0.40v=0.10\\times8.0$ より $v=2.0$ m/s。運動エネルギーは水 $\\dfrac12\\times0.10\\times8.0^2=3.2$ J、本体 $\\dfrac12\\times0.40\\times2.0^2=0.80$ J。合計 $4.0$ J が圧縮空気のした仕事。運動量は保存しても運動エネルギーは $0$ から増えている（内力の仕事）ので $W=0$ は誤り。', pt:5 },
      { q:'問4 水を本体に対して一定の速さ $u$ で噴き出し続けると、本体の質量 $M$ はしだいに減り、速さ $v$ は増していく。横軸に $M$（右端が最初の質量、左へ行くほど軽い）、縦軸に $v$ をとったグラフとして最も適当なものを、図のア〜エから選べ。',
        fig:'<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="40" y1="150" x2="305" y2="150" stroke="currentColor"/>' +
          '<line x1="40" y1="150" x2="40" y2="12" stroke="currentColor"/>' +
          '<text x="46" y="14" font-size="12" fill="currentColor">v</text>' +
          '<text x="296" y="168" font-size="12" fill="currentColor">M</text>' +
          '<line x1="290" y1="150" x2="290" y2="154" stroke="currentColor"/><text x="274" y="168" font-size="12" fill="currentColor">M₀</text>' +
          '<line x1="290" y1="150" x2="60" y2="60" stroke="currentColor" stroke-width="2"/>' +
          '<polyline points="290,150 257,139 224,128 191,114 159,99 126,81 93,58 60,30" fill="none" stroke="currentColor" class="ac" stroke-width="2"/>' +
          '<polyline points="290,150 257,128 224,113 191,102 159,95 126,91 93,89 60,88" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="7 3"/>' +
          '<polyline points="290,150 240,118 190,102 140,98 100,108 60,126" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
          '<text x="46" y="64" font-size="13" fill="currentColor">ア</text>' +
          '<text x="46" y="32" font-size="13" fill="currentColor">イ</text>' +
          '<text x="64" y="84" font-size="13" fill="currentColor">ウ</text>' +
          '<text x="64" y="140" font-size="13" fill="currentColor">エ</text>' +
          '</svg>',
        c:['ア','イ','ウ','エ'],
        a:1, e:'問1より、同じ量 $\\Delta m$ を噴き出すごとに $\\Delta v=\\dfrac{\\Delta m}{M}u$ だけ速くなる。$M$ が小さくなるほど $\\Delta v$ は大きいので、左へ行くほど傾きが急になるイ。アは $\\Delta v$ を一定とした誤り、ウは逆、推力は常に前向きなので $v$ が減るエはありえない。', pt:5 }
    ] },

  { id:'kt-mech-8', u:'m-grav', title:'人工衛星と万有引力：円軌道・静止衛星・ケプラーの法則', time:780,
    intro:'地球を半径 $R=6.4\\times10^6$ m、質量 $M$ の一様な球とし、地表での重力加速度の大きさを $g=9.8$ m/s²、万有引力定数を $G=6.67\\times10^{-11}$ N·m²/kg² とする。地球の自転と空気抵抗は考えない。人工衛星は地球の中心を中心とする円軌道を回るものとする。',
    fig:'<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="120" cy="85" r="40" fill="currentColor" class="acf" opacity=".3"/>' +
      '<circle cx="120" cy="85" r="40" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="120" cy="85" r="70" fill="none" stroke="currentColor" class="mu" stroke-dasharray="4 3"/>' +
      '<circle cx="190" cy="85" r="5" fill="currentColor"/>' +
      '<line x1="120" y1="85" x2="185" y2="85" stroke="currentColor"/>' +
      '<line x1="190" y1="85" x2="190" y2="45" stroke="currentColor" stroke-width="2"/><polygon points="190,45 186,54 194,54" fill="currentColor"/>' +
      '<text x="196" y="56" font-size="13" fill="currentColor">v</text>' +
      '<text x="148" y="100" font-size="13" fill="currentColor">r</text>' +
      '<text x="104" y="80" font-size="12" fill="currentColor">地球</text>' +
      '<line x1="120" y1="85" x2="92" y2="113" stroke="currentColor"/><text x="92" y="103" font-size="12" fill="currentColor">R</text>' +
      '<text x="200" y="100" font-size="12" fill="currentColor">衛星（質量 m）</text>' +
      '</svg>',
    qs:[
      { q:'問1 地表の物体にはたらく重力が万有引力に等しいとして、地球の質量 $M$ を求めた値として最も適当なものを選べ。',
        c:['$2.8\\times10^{2}$ kg','$9.4\\times10^{17}$ kg','$6.0\\times10^{24}$ kg','$3.8\\times10^{31}$ kg'],
        a:2, e:'$mg=\\dfrac{GMm}{R^2}$ より $M=\\dfrac{gR^2}{G}=\\dfrac{9.8\\times(6.4\\times10^6)^2}{6.67\\times10^{-11}}\\fallingdotseq6.0\\times10^{24}$ kg。$9.4\\times10^{17}$ kg は $R$ を2乗し忘れた値。', pt:4 },
      { q:'問2 地表すれすれ（軌道半径 $r\\fallingdotseq R$）の円軌道を回る衛星の速さ $v$ と周期 $T_1$ の組合せとして最も適当なものを選べ。',
        c:['$v\\fallingdotseq7.9\\times10^3$ m/s・$T_1\\fallingdotseq5.1\\times10^3$ s','$v\\fallingdotseq7.9\\times10^3$ m/s・$T_1\\fallingdotseq8.1\\times10^2$ s','$v\\fallingdotseq1.1\\times10^4$ m/s・$T_1\\fallingdotseq3.6\\times10^3$ s','$v\\fallingdotseq5.6\\times10^3$ m/s・$T_1\\fallingdotseq7.2\\times10^3$ s','$v\\fallingdotseq2.5\\times10^2$ m/s・$T_1\\fallingdotseq1.6\\times10^5$ s'],
        a:0, e:'向心力が重力：$m\\dfrac{v^2}{R}=mg$ より $v=\\sqrt{gR}=\\sqrt{9.8\\times6.4\\times10^6}\\fallingdotseq7.9\\times10^3$ m/s。$T_1=\\dfrac{2\\pi R}{v}\\fallingdotseq5.1\\times10^3$ s（約85分）。$8.1\\times10^2$ s は $2\\pi$ を忘れた値、$1.1\\times10^4$ m/s は脱出速度 $\\sqrt{2gR}$。', pt:4 },
      { q:'問3 静止衛星の周期は地球の自転周期 $8.6\\times10^4$ s に等しく、問2の周期のおよそ $17$ 倍である。静止衛星の軌道半径はおよそ $R$ の何倍か。最も適当なものを選べ。',
        c:['$4.1$ 倍','$6.6$ 倍','$17$ 倍','$70$ 倍','$290$ 倍'],
        a:1, e:'ケプラーの第三法則 $T^2\\propto r^3$ より $r\\propto T^{2/3}$。$17^{2/3}=\\sqrt[3]{289}\\fallingdotseq6.6$ 倍。$4.1$ 倍は $\\sqrt{17}$、$70$ 倍は $17^{3/2}$（指数を逆にした誤り）。', pt:4 },
      { q:'問4 質量 $m$ の衛星を、半径 $R$ の円軌道から半径 $2R$ の円軌道に移すのに必要な仕事（力学的エネルギーの増加分）として最も適当なものを選べ。ただし、万有引力による位置エネルギーは無限遠を基準として $-\\dfrac{GMm}{r}$ とする。',
        c:['$\\dfrac{mgR}{4}$','$\\dfrac{mgR}{2}$','$\\dfrac{3mgR}{4}$','$mgR$','$2mgR$'],
        a:0, e:'円軌道では $\\dfrac12mv^2=\\dfrac{GMm}{2r}$ なので力学的エネルギーは $E=-\\dfrac{GMm}{2r}$。$E(2R)-E(R)=\\dfrac{GMm}{4R}=\\dfrac{mgR}{4}$（$GM=gR^2$）。位置エネルギーの差だけなら $\\dfrac{mgR}{2}$ だが、運動エネルギーが $\\dfrac{mgR}{4}$ 減るのを見落としている。', pt:4 },
      { q:'問5 太陽のまわりを回る惑星について、横軸に軌道半径（長半径）$r$ の常用対数 $\\log_{10}r$、縦軸に公転周期 $T$ の常用対数 $\\log_{10}T$ をとってグラフを描くと、点はほぼ一直線上に並んだ。この直線の傾きとして最も適当なものを選べ。',
        c:['$\\dfrac12$','$\\dfrac23$','$1$','$\\dfrac32$','$2$','$3$'],
        a:3, e:'$T^2=Cr^3$ の対数をとると $2\\log T=3\\log r+\\log C$、すなわち $\\log T=\\dfrac32\\log r+\\dfrac12\\log C$。傾きは $\\dfrac32$。縦軸と横軸を入れ替えると $\\dfrac23$ になる。', pt:4 }
    ] },

  { id:'kt-mech-9', u:'m-rigid', title:'小問集合A（新課程型）：剛体・気体・屈折・荷電粒子・原子核', time:720,
    intro:'5分野から1問ずつの小問集合（第1問型）。1問2〜3分を目安に解こう。',
    qs:[
      { q:'問1 図のように、長さ $L$、重さ $W$ の一様な棒 AB の端 A を鉛直な壁にちょうつがいで取り付け、端 B と壁の点 C を軽い糸で結んだところ、棒は水平に静止した。糸と棒のなす角は $30^\\circ$ である。ちょうつがいが棒に及ぼす力の大きさと向きの組合せとして最も適当なものを選べ。',
        fig:'<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="50" y1="10" x2="50" y2="145" stroke="currentColor" stroke-width="2.5"/>' +
          '<path d="M50,25 l-8,8 M50,55 l-8,8 M50,85 l-8,8 M50,115 l-8,8" stroke="currentColor" class="mu"/>' +
          '<line x1="54" y1="120" x2="234" y2="120" stroke="currentColor" class="ac" stroke-width="6"/>' +
          '<circle cx="54" cy="120" r="4" fill="none" stroke="currentColor" stroke-width="2"/>' +
          '<line x1="234" y1="120" x2="50" y2="16" stroke="currentColor" stroke-width="1.5"/>' +
          '<path d="M204,120 A30,30 0 0 0 208,105" fill="none" stroke="currentColor"/>' +
          '<text x="180" y="114" font-size="12" fill="currentColor">30°</text>' +
          '<text x="58" y="140" font-size="13" fill="currentColor">A</text>' +
          '<text x="238" y="125" font-size="13" fill="currentColor">B</text>' +
          '<text x="56" y="20" font-size="13" fill="currentColor">C</text>' +
          '<text x="130" y="142" font-size="12" fill="currentColor">L, W</text>' +
          '</svg>',
        c:['$W$・水平から $30^\\circ$ 上向き（壁から離れる側）','$W$・鉛直上向き','$\\dfrac{W}{2}$・鉛直上向き','$\\dfrac{\\sqrt3}{2}W$・水平に壁から離れる向き（棒に沿う）','$W$・水平から $60^\\circ$ 上向き（壁から離れる側）','$\\dfrac{W}{2}$・水平から $30^\\circ$ 上向き（壁から離れる側）'],
        a:0, e:'A のまわりのモーメント $T\\sin30^\\circ\\times L=W\\times\\dfrac L2$ より張力 $T=W$。ちょうつがいの力は水平成分 $T\\cos30^\\circ=\\dfrac{\\sqrt3}{2}W$（壁から離れる向き）、鉛直成分 $W-T\\sin30^\\circ=\\dfrac W2$（上向き）。合力は大きさ $W$、水平から $30^\\circ$ 上向き。3力の作用線は棒の中点の真上の点で交わる。', pt:5 },
      { q:'問2 なめらかに動くピストンのついた容器に、温度 $300$ K、圧力 $1.0\\times10^5$ Pa、体積 $2.0$ L の理想気体を入れた。まず圧力を一定に保って体積を $3.0$ L にし、次に体積を一定に保って圧力を $2.0\\times10^5$ Pa にした。最後の気体の温度として最も適当なものを選べ。',
        c:['$200$ K','$450$ K','$600$ K','$900$ K','$1200$ K'],
        a:3, e:'$\\dfrac{pV}{T}$ が一定。$T=300\\times\\dfrac{2.0\\times10^5\\times3.0}{1.0\\times10^5\\times2.0}=900$ K。定圧変化だけなら $450$ K、定積変化だけなら $600$ K。', pt:5 },
      { q:'問3 屈折率 $1.5$ のガラスと屈折率 $1.33$ の水の中から、それぞれ空気との平らな境界面に入射角 $45^\\circ$ で光を当てた（空気の屈折率は $1.0$）。光が空気中に出ていくかどうかの組合せとして最も適当なものを選べ。$\\sin45^\\circ\\fallingdotseq0.71$ とする。',
        c:['ガラス：全反射する　水：全反射する','ガラス：全反射する　水：空気中に出ていく','ガラス：空気中に出ていく　水：全反射する','ガラス：空気中に出ていく　水：空気中に出ていく'],
        a:1, e:'臨界角 $\\theta_\\mathrm{c}$ は $\\sin\\theta_\\mathrm{c}=\\dfrac1n$。ガラスでは $\\dfrac{1}{1.5}\\fallingdotseq0.67<0.71$ なので $45^\\circ$ は臨界角より大きく全反射。水では $\\dfrac{1}{1.33}\\fallingdotseq0.75>0.71$ なので屈折して空気中に出ていく。屈折率が大きいほど臨界角は小さい。', pt:5 },
      { q:'問4 静止していた陽子（電荷 $e=1.6\\times10^{-19}$ C）を電位差 $100$ V で加速し、その後、一様な磁場に垂直に入射させたところ、陽子は半円を描いて磁場から出た。電場で加速される間に陽子が得た運動エネルギー（ア）と、磁場中で半円を描く間の運動エネルギーの変化（イ）の組合せとして最も適当なものを選べ。',
        c:['ア：$1.6\\times10^{-21}$ J　イ：$0$','ア：$1.6\\times10^{-17}$ J　イ：$1.6\\times10^{-17}$ J 増加','ア：$1.6\\times10^{-17}$ J　イ：$1.6\\times10^{-17}$ J 減少','ア：$1.6\\times10^{-17}$ J　イ：$0$','ア：$6.3\\times10^{20}$ J　イ：$0$'],
        a:3, e:'電場がする仕事は $qV=1.6\\times10^{-19}\\times100=1.6\\times10^{-17}$ J。ローレンツ力は常に速度に垂直なので仕事をせず、磁場中で運動エネルギー（速さ）は変わらない。', pt:5 },
      { q:'問5 半減期が $5.3$ 年の放射性原子核について、$15.9$ 年後に崩壊せずに残る割合（ア）と、ある核反応で反応前後の質量の和が $1.0\\times10^{-29}$ kg 減少したときに放出されるエネルギー（イ）の組合せとして最も適当なものを選べ。光速を $3.0\\times10^8$ m/s とする。',
        c:['ア：$\\dfrac18$　イ：$9.0\\times10^{-13}$ J','ア：$\\dfrac18$　イ：$3.0\\times10^{-21}$ J','ア：$\\dfrac13$　イ：$9.0\\times10^{-13}$ J','ア：$\\dfrac16$　イ：$9.0\\times10^{-13}$ J','ア：$\\dfrac19$　イ：$3.0\\times10^{-21}$ J'],
        a:0, e:'$15.9$ 年は半減期の3倍なので $\\left(\\dfrac12\\right)^3=\\dfrac18$。質量欠損のエネルギーは $E=\\Delta mc^2=1.0\\times10^{-29}\\times(3.0\\times10^8)^2=9.0\\times10^{-13}$ J。$3.0\\times10^{-21}$ J は $c$ を2乗し忘れた値。', pt:5 }
    ] },

  { id:'kt-mech-10', u:'m-force', title:'小問集合B（2026難化型）：慣性力・ドップラー・交流・分子運動・光電効果', time:720,
    intro:'5分野から1問ずつの小問集合（第1問型、やや難）。見かけの力、到達時刻、粒子の平均など、正答率の低かったポイントを集めた。1問2〜3分を目安に解こう。',
    qs:[
      { q:'問1 窓を閉めて直線道路を走っていた自動車が、ブレーキをかけて一定の割合で減速している。車内の天井から糸でつるしたおもりと、床に糸で結んだヘリウム風船は、それぞれどちらに傾くか。組合せとして最も適当なものを選べ。',
        c:['おもり：前方　風船：前方','おもり：前方　風船：後方','おもり：後方　風船：前方','おもり：後方　風船：後方','おもり：前方　風船：鉛直のまま'],
        a:1, e:'減速中は車内で前向きの慣性力がはたらき、見かけの重力は「前方下向き」。おもりは前方に傾く。車内の空気は前方ほど圧力が高くなり、浮力は見かけの重力と逆の「後方上向き」になるので、風船は後方に傾く。', pt:5 },
      { q:'問2 振動数 $680$ Hz の音を出す音源が、静止した観測者に向かって一直線上を速さ $20$ m/s で近づいている。音源が観測者から $680$ m の位置にきた時刻 $t=0$ から $1.0$ s 間だけ音を出した。音速を $340$ m/s、風はないとする。観測者がこの音を聞く時間の長さと、聞こえる音の振動数の組合せとして最も適当なものを選べ。',
        c:['$1.0$ s・約 $720$ Hz','$0.94$ s・約 $720$ Hz','$0.94$ s・約 $640$ Hz','$1.06$ s・約 $640$ Hz','$1.0$ s・$680$ Hz','$1.06$ s・約 $720$ Hz'],
        a:1, e:'最初の音は $t=\\dfrac{680}{340}=2.0$ s に、最後の音（$t=1.0$ s に $660$ m の位置で出た音）は $t=1.0+\\dfrac{660}{340}\\fallingdotseq2.94$ s に届くので、聞く時間は約 $0.94$ s。出した波の数 $680$ 個を $0.94$ s で受けるので $f=680\\times\\dfrac{340}{320}\\fallingdotseq7.2\\times10^2$ Hz。到達時刻の遅れを考えず $1.0$ s とするのが典型的な誤り。', pt:5 },
      { q:'問3 同じ実効値の交流電源にランプをつなぎ、ランプと直列に (a) コイル、(b) コンデンサーのどちらかを入れた。電源の実効値を変えずに周波数を大きくしていくと、(a)・(b) それぞれのランプの明るさはどうなるか。組合せとして最も適当なものを選べ。',
        c:['(a)：明るくなる　(b)：明るくなる','(a)：明るくなる　(b)：暗くなる','(a)：暗くなる　(b)：明るくなる','(a)：暗くなる　(b)：暗くなる','(a)：変わらない　(b)：変わらない'],
        a:2, e:'コイルのリアクタンス $\\omega L$ は周波数とともに大きくなり電流が減るので (a) は暗くなる。コンデンサーのリアクタンス $\\dfrac{1}{\\omega C}$ は小さくなり電流が増えるので (b) は明るくなる（直流ではコンデンサーに電流は流れ続けない）。', pt:5 },
      { q:'問4 同じ温度の単原子分子理想気体として、ヘリウム（モル質量 $4.0$ g/mol）$1$ mol とアルゴン（モル質量 $40$ g/mol）$2$ mol を考える。次の文 ア〜ウ のうち正しいものをすべて選んだ組合せとして最も適当なものを選べ。<br>ア：分子1個あたりの平均運動エネルギーは等しい。<br>イ：気体全体の内部エネルギーは等しい。<br>ウ：分子の二乗平均速度 $\\sqrt{\\overline{v^2}}$ は、ヘリウムがアルゴンの約 $3.2$ 倍である。',
        c:['アのみ','イのみ','ウのみ','アとイ','アとウ','イとウ','アとイとウ'],
        a:4, e:'平均運動エネルギー $\\dfrac32kT$ は温度だけで決まり等しい（ア正）。内部エネルギー $\\dfrac32nRT$ は物質量に比例するのでアルゴンが2倍（イ誤）。$\\dfrac12m\\overline{v^2}$ が等しいので $\\sqrt{\\overline{v^2}}\\propto\\dfrac{1}{\\sqrt m}$、$\\sqrt{10}\\fallingdotseq3.2$ 倍（ウ正）。', pt:5 },
      { q:'問5 仕事関数 $2.0$ eV の金属に、光子のエネルギーが $3.0$ eV の光を当てた。阻止電圧（光電流が0になる逆電圧の最小値）と、光の強さだけを2倍にしたときの光電子の最大運動エネルギーの組合せとして最も適当なものを選べ。',
        c:['$1.0$ V・$2.0$ eV になる','$3.0$ V・$3.0$ eV のまま','$1.0$ V・$1.0$ eV のまま','$5.0$ V・$5.0$ eV のまま','$1.0$ V・$4.0$ eV になる'],
        a:2, e:'最大運動エネルギーは $3.0-2.0=1.0$ eV なので阻止電圧は $1.0$ V。光の強さを2倍にすると光子の数（光電子の数・光電流）は増えるが、光子1個のエネルギーは変わらないので最大運動エネルギーは $1.0$ eV のまま。', pt:5 }
    ] }
]);
