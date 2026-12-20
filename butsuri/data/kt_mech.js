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
    ] }
]);
