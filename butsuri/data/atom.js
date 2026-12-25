(function () {
  // ---------- 図 ----------
  const FIG_DEFL = '<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="80" y1="30" x2="240" y2="30" stroke="currentColor" stroke-width="3"/>' +
    '<line x1="80" y1="120" x2="240" y2="120" stroke="currentColor" stroke-width="3"/>' +
    '<text x="248" y="35" font-size="13" fill="currentColor">＋</text>' +
    '<text x="248" y="125" font-size="13" fill="currentColor">−</text>' +
    '<line x1="100" y1="40" x2="100" y2="56" stroke="currentColor"/><polygon points="100,64 96,55 104,55" fill="currentColor"/>' +
    '<text x="106" y="56" font-size="13" fill="currentColor">E</text>' +
    '<line x1="80" y1="75" x2="244" y2="75" class="mu" stroke-dasharray="3 3"/>' +
    '<path d="M24 75 L80 75 Q160 75 240 50" fill="none" class="ac" stroke-width="2"/>' +
    '<line x1="240" y1="50" x2="296" y2="32.5" class="ac" stroke-dasharray="4 3"/>' +
    '<line x1="250" y1="75" x2="250" y2="50" class="mu"/>' +
    '<text x="256" y="68" font-size="13" fill="currentColor">y</text>' +
    '<circle cx="24" cy="75" r="4" class="acf"/>' +
    '<text x="14" y="66" font-size="13" fill="currentColor">e⁻</text>' +
    '<text x="46" y="92" font-size="13" fill="currentColor">v</text>' +
    '<line x1="80" y1="138" x2="240" y2="138" class="mu"/>' +
    '<line x1="80" y1="132" x2="80" y2="144" class="mu"/><line x1="240" y1="132" x2="240" y2="144" class="mu"/>' +
    '<text x="156" y="134" font-size="13" fill="currentColor">L</text>' +
    '</svg>';

  const FIG_KNU = '<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="40" y1="100" x2="298" y2="100" stroke="currentColor"/><polygon points="306,100 298,96 298,104" fill="currentColor"/>' +
    '<line x1="60" y1="160" x2="60" y2="16" stroke="currentColor"/><polygon points="60,8 56,16 64,16" fill="currentColor"/>' +
    '<text x="290" y="118" font-size="13" fill="currentColor">ν</text>' +
    '<text x="68" y="20" font-size="13" fill="currentColor">K</text>' +
    '<text x="44" y="114" font-size="13" fill="currentColor">O</text>' +
    '<line x1="130" y1="100" x2="280" y2="30" class="ac" stroke-width="2.5"/>' +
    '<line x1="60" y1="132.7" x2="130" y2="100" class="ac" stroke-dasharray="5 4"/>' +
    '<circle cx="60" cy="132.7" r="3.5" class="acf"/>' +
    '<text x="38" y="137" font-size="13" fill="currentColor">P</text>' +
    '<text x="124" y="118" font-size="13" fill="currentColor">ν₀</text>' +
    '</svg>';

  const FIG_IV = '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="20" y1="130" x2="298" y2="130" stroke="currentColor"/><polygon points="306,130 298,126 298,134" fill="currentColor"/>' +
    '<line x1="170" y1="150" x2="170" y2="16" stroke="currentColor"/><polygon points="170,8 166,16 174,16" fill="currentColor"/>' +
    '<text x="290" y="148" font-size="13" fill="currentColor">V</text>' +
    '<text x="178" y="20" font-size="13" fill="currentColor">I</text>' +
    '<text x="174" y="146" font-size="13" fill="currentColor">O</text>' +
    '<path d="M60 130 C110 128 140 45 200 40 L288 40" fill="none" class="ac" stroke-width="2.5"/>' +
    '<path d="M60 130 C110 129 140 85 200 80 L288 80" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<text x="294" y="44" font-size="13" fill="currentColor">A</text>' +
    '<text x="294" y="84" font-size="13" fill="currentColor">B</text>' +
    '<text x="42" y="148" font-size="13" fill="currentColor">−V₀</text>' +
    '</svg>';

  const atoms = [40, 80, 120, 160, 200, 240, 280].map(x =>
    '<circle cx="' + x + '" cy="70" r="3" fill="currentColor"/><circle cx="' + x + '" cy="120" r="3" fill="currentColor"/>').join('');
  const FIG_BRAGG = '<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="20" y1="70" x2="290" y2="70" class="mu"/>' +
    '<line x1="20" y1="120" x2="290" y2="120" class="mu"/>' + atoms +
    '<polyline points="60,20 160,70 260,20" fill="none" class="ac" stroke-width="2"/>' +
    '<polyline points="40,60 160,120 280,60" fill="none" class="ac" stroke-width="2"/>' +
    '<path d="M130 70 A30 30 0 0 1 133.2 56.6" fill="none" stroke="currentColor"/>' +
    '<text x="110" y="62" font-size="13" fill="currentColor">θ</text>' +
    '<line x1="300" y1="70" x2="300" y2="120" stroke="currentColor"/>' +
    '<line x1="295" y1="70" x2="305" y2="70" stroke="currentColor"/><line x1="295" y1="120" x2="305" y2="120" stroke="currentColor"/>' +
    '<text x="306" y="100" font-size="13" fill="currentColor">d</text>' +
    '</svg>';

  const arrowDown = (x, y1, y2) => '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + (y2 - 7) + '" class="ac" stroke-width="2"/>' +
    '<polygon points="' + x + ',' + y2 + ' ' + (x - 4) + ',' + (y2 - 8) + ' ' + (x + 4) + ',' + (y2 - 8) + '" class="acf"/>';
  const FIG_LEVEL = '<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="110" y1="18" x2="300" y2="18" class="mu" stroke-dasharray="4 3"/>' +
    '<line x1="110" y1="33" x2="300" y2="33" stroke="currentColor"/>' +
    '<line x1="110" y1="50" x2="300" y2="50" stroke="currentColor"/>' +
    '<line x1="110" y1="80" x2="300" y2="80" stroke="currentColor"/>' +
    '<line x1="110" y1="150" x2="300" y2="150" stroke="currentColor"/>' +
    '<text x="8" y="22" font-size="12" fill="currentColor">n=∞  0 eV</text>' +
    '<text x="8" y="37" font-size="12" fill="currentColor">n=4  −0.85 eV</text>' +
    '<text x="8" y="54" font-size="12" fill="currentColor">n=3  −1.51 eV</text>' +
    '<text x="8" y="84" font-size="12" fill="currentColor">n=2  −3.40 eV</text>' +
    '<text x="8" y="154" font-size="12" fill="currentColor">n=1  −13.6 eV</text>' +
    arrowDown(140, 80, 150) + arrowDown(185, 50, 80) + arrowDown(230, 33, 80) + arrowDown(275, 33, 50) +
    '<text x="146" y="120" font-size="13" fill="currentColor">A</text>' +
    '<text x="191" y="70" font-size="13" fill="currentColor">B</text>' +
    '<text x="236" y="64" font-size="13" fill="currentColor">C</text>' +
    '<text x="281" y="46" font-size="13" fill="currentColor">D</text>' +
    '</svg>';

  const FIG_DECAY = '<svg viewBox="0 0 320 165" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="50" y1="140" x2="298" y2="140" stroke="currentColor"/><polygon points="306,140 298,136 298,144" fill="currentColor"/>' +
    '<line x1="50" y1="150" x2="50" y2="18" stroke="currentColor"/><polygon points="50,10 46,18 54,18" fill="currentColor"/>' +
    '<polyline points="50,30 65,47.5 80,62.2 95,74.6 110,85 125,93.8 140,101.1 155,107.3 170,112.5 185,116.9 200,120.6 215,123.6 230,126.3 245,128.4 260,130.3 275,131.8 290,133.1" fill="none" class="ac" stroke-width="2.5"/>' +
    '<line x1="50" y1="85" x2="110" y2="85" class="mu" stroke-dasharray="4 3"/>' +
    '<line x1="110" y1="85" x2="110" y2="140" class="mu" stroke-dasharray="4 3"/>' +
    '<line x1="50" y1="30" x2="56" y2="30" stroke="currentColor"/>' +
    '<text x="22" y="34" font-size="13" fill="currentColor">N₀</text>' +
    '<text x="10" y="89" font-size="13" fill="currentColor">N₀/2</text>' +
    '<text x="58" y="22" font-size="13" fill="currentColor">N</text>' +
    '<text x="106" y="156" font-size="12" fill="currentColor">4</text>' +
    '<text x="166" y="156" font-size="12" fill="currentColor">8</text>' +
    '<text x="223" y="156" font-size="12" fill="currentColor">12</text>' +
    '<line x1="170" y1="140" x2="170" y2="144" stroke="currentColor"/><line x1="230" y1="140" x2="230" y2="144" stroke="currentColor"/>' +
    '<text x="258" y="156" font-size="12" fill="currentColor">t〔日〕</text>' +
    '</svg>';

  const FIG_BIND = '<svg viewBox="0 0 320 168" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="40" y1="150" x2="300" y2="150" stroke="currentColor"/><polygon points="308,150 300,146 300,154" fill="currentColor"/>' +
    '<line x1="40" y1="156" x2="40" y2="22" stroke="currentColor"/><polygon points="40,14 36,22 44,22" fill="currentColor"/>' +
    '<polyline points="42.2,134 44.3,48 53,39 57.3,34.8 72.5,27.3 100.7,23 148,25.8 202.5,30 256.7,35.9 297.8,40.7" fill="none" class="ac" stroke-width="2.5"/>' +
    '<text x="48" y="12" font-size="12" fill="currentColor">1核子あたりの結合エネルギー</text>' +
    '<line x1="36" y1="34.4" x2="44" y2="34.4" stroke="currentColor"/>' +
    '<text x="6" y="39" font-size="12" fill="currentColor">8MeV</text>' +
    '<text x="52" y="62" font-size="12" fill="currentColor">He</text>' +
    '<text x="94" y="42" font-size="12" fill="currentColor">Fe</text>' +
    '<text x="284" y="58" font-size="12" fill="currentColor">U</text>' +
    '<line x1="100.7" y1="150" x2="100.7" y2="155" stroke="currentColor"/>' +
    '<text x="93" y="166" font-size="12" fill="currentColor">56</text>' +
    '<text x="214" y="166" font-size="12" fill="currentColor">質量数 A</text>' +
    '</svg>';

  const FIG_ATOM = '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">' +
    '<circle cx="150" cy="80" r="60" fill="none" class="mu" stroke-dasharray="5 4"/>' +
    '<circle cx="150" cy="80" r="8" class="acf"/>' +
    '<text x="132" y="104" font-size="13" fill="currentColor">+e</text>' +
    '<line x1="158" y1="80" x2="205" y2="80" class="mu"/>' +
    '<text x="178" y="96" font-size="13" fill="currentColor">r</text>' +
    '<circle cx="210" cy="80" r="5" class="acf"/>' +
    '<text x="218" y="100" font-size="13" fill="currentColor">−e, m</text>' +
    '<line x1="210" y1="74" x2="210" y2="36" class="ac" stroke-width="2"/>' +
    '<polygon points="210,26 206,36 214,36" class="acf"/>' +
    '<text x="217" y="40" font-size="13" fill="currentColor">v</text>' +
    '</svg>';

  const FIG_COMP = '<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M20 85 q5 -8 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 L132 85" fill="none" class="ac" stroke-width="2"/>' +
    '<polygon points="142,85 132,81 132,89" class="acf"/>' +
    '<text x="66" y="70" font-size="13" fill="currentColor">λ</text>' +
    '<line x1="150" y1="85" x2="295" y2="85" class="mu" stroke-dasharray="4 3"/>' +
    '<circle cx="150" cy="85" r="5" fill="currentColor"/>' +
    '<text x="136" y="108" font-size="13" fill="currentColor">e⁻</text>' +
    '<line x1="155" y1="82" x2="256.4" y2="20.1" class="ac" stroke-width="2"/>' +
    '<polygon points="265,15 258.4,23.5 254.4,16.7" class="acf"/>' +
    '<text x="240" y="40" font-size="13" fill="currentColor">λ′</text>' +
    '<line x1="155" y1="88" x2="251.3" y2="145" stroke="currentColor" stroke-width="2"/>' +
    '<polygon points="260,150 249.3,148.5 253.3,141.5" fill="currentColor"/>' +
    '<text x="236" y="128" font-size="13" fill="currentColor">v</text>' +
    '<path d="M200 85 A50 50 0 0 0 193 59.5" fill="none" stroke="currentColor"/>' +
    '<text x="206" y="74" font-size="13" fill="currentColor">φ</text>' +
    '<path d="M190 85 A40 40 0 0 1 184.7 104.8" fill="none" stroke="currentColor"/>' +
    '<text x="196" y="104" font-size="13" fill="currentColor">α</text>' +
    '</svg>';

  const C_PHOTO = '（$h=6.6\\times10^{-34}$ J·s、$c=3.0\\times10^{8}$ m/s、$1$ eV $=1.6\\times10^{-19}$ J）';

  PHYS.field({
    id: 'atom', name: '原子', title: '原子ラボ',
    units: [
      { id: 'a-electron', name: '電子と比電荷' },
      { id: 'a-photo', name: '光電効果・光子' },
      { id: 'a-xray', name: 'X線・コンプトン効果' },
      { id: 'a-bohr', name: '物質波・ボーア模型' },
      { id: 'a-nuc', name: '原子核・放射線・半減期' },
      { id: 'a-energy', name: '核反応と質量欠損' }
    ],
    special: { name: '核反応パズル', sub: '質量数と原子番号' },

    q: [
      // ===== 電子と比電荷 =====
      { id: 'atom-001', u: 'a-electron', k: '暗記',
        q: '陰極線を電場や磁場で曲げる実験で、トムソンが求めた量は？',
        c: ['電子の比電荷 $\\dfrac{e}{m}$', '電気素量 $e$', '電子の質量 $m$', 'プランク定数 $h$'],
        e: '電場と磁場による曲がり方から $\\dfrac{e}{m}$ がわかる。$e$ はミリカンが別に測り、両者から $m$ が決まった。' },
      { id: 'atom-002', u: 'a-electron', k: '暗記',
        q: 'ミリカンの油滴実験で求めた量は？',
        c: ['電気素量 $e$', '電子の比電荷 $\\dfrac{e}{m}$', '電子の質量 $m$', 'アボガドロ定数 $N_A$'],
        e: '油滴の電荷がいつもある値の整数倍になることから、電荷の最小単位 $e$ を求めた。' },
      { id: 'atom-003', u: 'a-electron', k: '暗記',
        q: '陰極線の正体は？',
        c: ['高速の電子の流れ', '電磁波', '陽イオンの流れ', 'ヘリウム原子核の流れ'],
        e: '電場・磁場で負電荷として曲がり、比電荷が陰極の金属によらないことから、電子の流れとわかった。' },
      { id: 'atom-004', u: 'a-electron', k: '暗記',
        q: '電子の比電荷 $\\dfrac{e}{m}$ の値はおよそ？',
        c: ['$1.8\\times10^{11}$ C/kg', '$1.8\\times10^{-11}$ C/kg', '$1.6\\times10^{-19}$ C/kg', '$9.1\\times10^{-31}$ C/kg'],
        e: '$\\dfrac{e}{m}=\\dfrac{1.6\\times10^{-19}}{9.1\\times10^{-31}}\\fallingdotseq1.76\\times10^{11}$ C/kg。' },
      { id: 'atom-005', u: 'a-electron', k: '思考', t: ['dim'],
        q: '電場 $E$ と磁束密度 $B$ を互いに直交させた領域に電子を入射させたところ、電子は直進した。電子の速さ $v$ として、次元から正しいと判断できるものは？',
        c: ['$\\dfrac{E}{B}$', '$\\dfrac{B}{E}$', '$EB$', '$\\dfrac{E}{B^2}$'],
        e: '$eE=evB$ より $v=\\dfrac{E}{B}$。$F=qE$ から $E$ は N/C、$F=qvB$ から $B$ は N/(C·m/s) なので、比は m/s で速さの次元。比電荷実験の速度選別の原理。',
        h: '電気力と磁気力のつり合い' },
      { id: 'atom-006', u: 'a-electron', k: '思考', t: ['dim'],
        q: '一様な磁場（磁束密度 $B$）に垂直に速さ $v$ で入射した電子（質量 $m$、電荷 $-e$）は等速円運動をする。その半径 $r$ として、次元から正しいと判断できるものは？',
        c: ['$\\dfrac{mv}{eB}$', '$\\dfrac{eB}{mv}$', '$\\dfrac{mv^2}{eB}$', '$\\dfrac{eBv}{m}$'],
        e: '$m\\dfrac{v^2}{r}=evB$ より $r=\\dfrac{mv}{eB}$。$evB$ が力なので $\\dfrac{mv^2}{evB}$ が長さ。$\\dfrac{mv^2}{eB}$ は（長さ）×（速さ）になってしまう。' },
      { id: 'atom-007', u: 'a-electron', k: '暗算',
        q: 'ミリカンの実験で油滴の電荷を測ると、$3.2$、$4.8$、$8.0$、$11.2$（単位 $\\times10^{-19}$ C）だった。電気素量として考えられる最大の値は？',
        c: ['$1.6\\times10^{-19}$ C', '$3.2\\times10^{-19}$ C', '$0.8\\times10^{-19}$ C', '$4.8\\times10^{-19}$ C'],
        e: 'それぞれ $1.6\\times10^{-19}$ の $2,3,5,7$ 倍。すべてを整数倍で表せる最大の値を選ぶ。',
        h: '全部を割り切れる最大の数' },
      { id: 'atom-008', u: 'a-electron', k: '思考', fig: FIG_DEFL,
        q: '図のように、長さ $L$ の平行板の間（一様な電場 $E$）に、電子（質量 $m$、電荷 $-e$）が速さ $v$ で極板に平行に入射した。極板間を出るまでに、入射方向と垂直な向きにずれる距離 $y$ は？（重力は無視）',
        c: ['$\\dfrac{eEL^2}{2mv^2}$', '$\\dfrac{eEL^2}{mv^2}$', '$\\dfrac{eEL}{2mv}$', '$\\dfrac{2mv^2}{eEL^2}$'],
        e: '加速度 $a=\\dfrac{eE}{m}$、通過時間 $t=\\dfrac{L}{v}$ より $y=\\dfrac12at^2=\\dfrac{eEL^2}{2mv^2}$。水平投射と同じ形。',
        h: '極板に平行な向きは等速、垂直な向きは等加速度' },
      { id: 'atom-009', u: 'a-electron', k: '思考',
        q: '静止していた電子を電圧 $V$ で加速する。$V$ を $4$ 倍にすると、加速後の電子の速さは何倍？（相対論的効果は無視）',
        c: ['$2$ 倍', '$4$ 倍', '$16$ 倍', '$\\sqrt{2}$ 倍'],
        e: '$\\dfrac12mv^2=eV$ より $v=\\sqrt{\\dfrac{2eV}{m}}\\propto\\sqrt{V}$。' },

      // ===== 光電効果・光子 =====
      { id: 'atom-010', u: 'a-photo', k: '暗記',
        q: '振動数 $\\nu$ の光の光子1個のエネルギーは？（$h$：プランク定数）',
        c: ['$h\\nu$', '$\\dfrac{h}{\\nu}$', '$h\\nu^2$', '$\\dfrac{\\nu}{h}$'],
        e: '$E=h\\nu=\\dfrac{hc}{\\lambda}$。光の強さを変えても1個あたりのエネルギーは変わらない。' },
      { id: 'atom-011', u: 'a-photo', k: '暗記',
        q: '波長 $\\lambda$ の光子の運動量の大きさは？',
        c: ['$\\dfrac{h}{\\lambda}$', '$h\\lambda$', '$\\dfrac{hc}{\\lambda}$', '$\\dfrac{\\lambda}{h}$'],
        e: '$p=\\dfrac{h}{\\lambda}=\\dfrac{E}{c}$。コンプトン効果では光子の運動量を保存則に入れる。' },
      { id: 'atom-012', u: 'a-photo', k: '暗記',
        q: '金属の仕事関数 $W$ と限界振動数 $\\nu_0$ の関係は？',
        c: ['$W=h\\nu_0$', '$W=\\dfrac{h}{\\nu_0}$', '$W=\\dfrac12h\\nu_0$', '$W=h\\nu_0^2$'],
        e: '限界振動数では、光子のエネルギーがちょうど電子を取り出すのに必要な最小のエネルギー（仕事関数）に等しい。' },
      { id: 'atom-013', u: 'a-photo', k: '思考',
        q: '光電効果で、光の振動数を変えずに光の強さだけを $2$ 倍にした。飛び出す光電子の運動エネルギーの最大値は？',
        c: ['変わらない', '$2$ 倍になる', '$\\dfrac12$ 倍になる', '$\\sqrt2$ 倍になる'],
        e: '$K_{\\max}=h\\nu-W$ は振動数だけで決まる。強さを上げると光子の数が増えるだけ。' },
      { id: 'atom-014', u: 'a-photo', k: '思考',
        q: '光電効果で、光の振動数を変えずに光の強さだけを $2$ 倍にした。光電流の最大値（飽和電流）は？',
        c: ['$2$ 倍になる', '変わらない', '$4$ 倍になる', '$\\dfrac12$ 倍になる'],
        e: '光子の数が $2$ 倍になり、飛び出す光電子の数も $2$ 倍になる。' },
      { id: 'atom-015', u: 'a-photo', k: '思考', fig: FIG_KNU,
        q: 'ある金属に振動数 $\\nu$ の光を当て、光電子の運動エネルギーの最大値 $K$ を測ると図の直線になった。直線の傾きが表すものは？',
        c: ['プランク定数 $h$', '仕事関数 $W$', '限界振動数 $\\nu_0$', '電気素量 $e$'],
        e: '$K=h\\nu-W$ なので、$K$-$\\nu$ グラフの傾きは $h$。金属を変えても傾きは同じ（実験から $h$ を求める方法として京大でも頻出）。' },
      { id: 'atom-016', u: 'a-photo', k: '思考', fig: FIG_KNU,
        q: 'ある金属の光電子の運動エネルギーの最大値 $K$ と光の振動数 $\\nu$ の関係が図の直線になった。直線を延長して縦軸と交わる点 P の $K$ の値は？（$W$：仕事関数）',
        c: ['$-W$', '$W$', '$-\\dfrac{W}{h}$', '$-\\nu_0$'],
        e: '$K=h\\nu-W$ に $\\nu=0$ を代入すると $-W$。横軸との交点が限界振動数 $\\nu_0=\\dfrac{W}{h}$。' },
      { id: 'atom-017', u: 'a-photo', k: '思考', fig: FIG_IV,
        q: '同じ金属に光 A、B を当て、陽極の電位 $V$ と光電流 $I$ の関係を調べると図のようになった。正しいのは？',
        c: ['振動数は同じで、強さは A の方が大きい', '振動数は A の方が大きく、強さは同じ', '振動数は B の方が大きく、強さは A の方が大きい', '振動数も強さも同じ'],
        e: '阻止電圧 $V_0$ が同じ ⇒ $K_{\\max}$ が同じ ⇒ 振動数が同じ。飽和電流が大きい A は光子の数が多い（強い）。',
        h: '電流が $0$ になる電圧は何で決まる？' },
      { id: 'atom-018', u: 'a-photo', k: '思考',
        q: '光電子の運動エネルギーの最大値 $K$ と光の振動数 $\\nu$ のグラフ（$K$-$\\nu$ グラフ）について、金属を仕事関数の大きいものに変えると直線はどうなる？',
        c: ['傾きは同じで、右へ平行移動する', '傾きは同じで、左へ平行移動する', '傾きが大きくなる', '傾きが小さくなる'],
        e: '傾き $h$ は金属によらない定数。$\\nu_0=\\dfrac{W}{h}$ が大きくなるので横軸との交点が右へずれる。' },
      { id: 'atom-019', u: 'a-photo', k: '思考', t: ['dim'],
        q: '振動数 $\\nu$ の光を仕事関数 $W$ の金属に当てたときの阻止電圧 $V_0$ として、次元から正しいと判断できるものは？（$e$：電気素量）',
        c: ['$\\dfrac{h\\nu-W}{e}$', '$e(h\\nu-W)$', '$\\dfrac{h\\nu-W}{h}$', '$h\\nu-\\dfrac{W}{e}$'],
        e: 'エネルギー÷電荷＝電圧。$e(h\\nu-W)$ は J·C、$\\dfrac{h\\nu-W}{h}$ は振動数、最後はエネルギーと電圧の差で次元がそろわない。' },
      { id: 'atom-020', u: 'a-photo', k: '暗算',
        q: '光電効果の実験で阻止電圧が $2.0$ V だった。光電子の運動エネルギーの最大値は何 J？（$e=1.6\\times10^{-19}$ C）',
        c: ['$3.2\\times10^{-19}$ J', '$1.6\\times10^{-19}$ J', '$6.4\\times10^{-19}$ J', '$8.0\\times10^{-20}$ J'],
        e: '$K_{\\max}=eV_0=1.6\\times10^{-19}\\times2.0=3.2\\times10^{-19}$ J（$=2.0$ eV）。' },
      { id: 'atom-021', u: 'a-photo', k: '暗記',
        q: '光電効果が直接示している光の性質は？',
        c: ['粒子性', '波動性', '偏光性', '直進性'],
        e: '1個の光子のエネルギー $h\\nu$ が1個の電子に渡ると考えると説明できる（アインシュタインの光量子仮説）。干渉・回折は波動性を示す。' },

      // ===== X線・コンプトン効果 =====
      { id: 'atom-022', u: 'a-xray', k: '暗記',
        q: 'X線管から出るX線のうち、陽極（ターゲット）の金属の種類で決まる特定の波長に鋭いピークをもつものは？',
        c: ['特性X線（固有X線）', '連続X線', 'γ線', '紫外線'],
        e: '陽極原子の内側の電子殻の空席に外側の電子が落ちるときに出る。波長は原子のエネルギー準位の差で決まる。' },
      { id: 'atom-023', u: 'a-xray', k: '思考',
        q: 'X線管の加速電圧を大きくすると、連続X線の最短波長は？',
        c: ['短くなる', '長くなる', '変わらない'],
        e: '$\\lambda_{\\min}=\\dfrac{hc}{eV}$ なので $V$ に反比例して短くなる。' },
      { id: 'atom-024', u: 'a-xray', k: '思考', t: ['dim'],
        q: '加速電圧 $V$ のX線管から出る連続X線の最短波長として、次元から正しいと判断できるものは？',
        c: ['$\\dfrac{hc}{eV}$', '$\\dfrac{eV}{hc}$', '$\\dfrac{h}{eV}$', '$\\dfrac{hc}{eV^2}$'],
        e: '$eV$ はエネルギー、$hc$ は（エネルギー）×（長さ）なので $\\dfrac{hc}{eV}$ が長さ。$\\dfrac{h}{eV}$ は時間になる。' },
      { id: 'atom-025', u: 'a-xray', k: '暗算',
        q: '加速電圧 $2.0\\times10^{4}$ V のX線管から出る連続X線の最短波長は？（$h=6.6\\times10^{-34}$ J·s、$c=3.0\\times10^8$ m/s、$e=1.6\\times10^{-19}$ C）',
        c: ['$6.2\\times10^{-11}$ m', '$3.1\\times10^{-11}$ m', '$1.2\\times10^{-10}$ m', '$6.2\\times10^{-8}$ m'],
        e: '$\\lambda_{\\min}=\\dfrac{hc}{eV}=\\dfrac{1.98\\times10^{-25}}{3.2\\times10^{-15}}\\fallingdotseq6.2\\times10^{-11}$ m。',
        h: '$hc\\fallingdotseq2.0\\times10^{-25}$ J·m' },
      { id: 'atom-026', u: 'a-xray', k: '思考',
        q: '特性X線が出ている状態から、X線管の加速電圧をさらに大きくした。特性X線の波長は？',
        c: ['変わらない', '短くなる', '長くなる'],
        e: '特性X線の波長は陽極原子のエネルギー準位の差で決まり、加速電圧によらない（強さは変わりうる）。' },
      { id: 'atom-027', u: 'a-xray', k: '暗記',
        q: '格子面の間隔 $d$ の結晶でX線が強く反射される条件（ブラッグの条件）は？（$\\theta$：X線と格子面のなす角、$n=1,2,\\ldots$）',
        c: ['$2d\\sin\\theta=n\\lambda$', '$d\\sin\\theta=n\\lambda$', '$2d\\cos\\theta=n\\lambda$', '$d\\cos\\theta=n\\lambda$'],
        e: '隣の格子面で反射したX線との経路差 $2d\\sin\\theta$ が波長の整数倍のとき強め合う。' },
      { id: 'atom-028', u: 'a-xray', k: '思考', fig: FIG_BRAGG,
        q: '図のように、間隔 $d$ の格子面に、格子面となす角 $\\theta$ でX線が入射して反射する。隣り合う格子面で反射したX線の経路差は？',
        c: ['$2d\\sin\\theta$', '$2d\\cos\\theta$', '$d\\sin\\theta$', '$\\dfrac{d}{\\sin\\theta}$'],
        e: '下の面で反射する波は、行きと帰りでそれぞれ $d\\sin\\theta$ ずつ余分に進む。θ が「面となす角」か「法線となす角」かで sin と cos が入れ替わるので注意。',
        h: '行きと帰りで1回ずつ' },
      { id: 'atom-029', u: 'a-xray', k: '思考',
        q: 'X線を物質に当てると、散乱X線の中に入射X線と波長の異なるものが含まれる（コンプトン効果）。その波長は入射X線に比べて？',
        c: ['長い', '短い', '同じ'],
        e: "光子が電子にエネルギーを与えるので、散乱光子のエネルギー $\\dfrac{hc}{\\lambda'}$ が減り、波長は長くなる。" },
      { id: 'atom-030', u: 'a-xray', k: '思考', t: ['dim'],
        q: 'コンプトン効果で、散乱角 $\\phi$ の方向に散乱されたX線の波長の変化 $\\Delta\\lambda$ として、次元と極限（$\\phi\\to0$）から正しいと判断できるものは？（$m$：電子の質量）',
        c: ['$\\dfrac{h}{mc}(1-\\cos\\phi)$', '$\\dfrac{h}{mc^2}(1-\\cos\\phi)$', '$\\dfrac{mc}{h}(1-\\cos\\phi)$', '$\\dfrac{h}{mc}(1+\\cos\\phi)$'],
        e: '$\\dfrac{h}{mc}$ は (J·s)/(kg·m/s)＝m で長さ。$\\phi\\to0$（ほぼ散乱されない）で変化が $0$ になるのは $1-\\cos\\phi$。' },
      { id: 'atom-031', u: 'a-xray', k: '暗算',
        q: '電子によるコンプトン散乱で、散乱角 $90^\\circ$ の方向に散乱されたX線の波長の増加は？（$h=6.6\\times10^{-34}$ J·s、電子の質量 $9.1\\times10^{-31}$ kg、$c=3.0\\times10^8$ m/s）',
        c: ['$2.4\\times10^{-12}$ m', '$4.8\\times10^{-12}$ m', '$1.2\\times10^{-12}$ m', '$0$ m'],
        e: '$\\Delta\\lambda=\\dfrac{h}{mc}(1-\\cos90^\\circ)=\\dfrac{6.6\\times10^{-34}}{9.1\\times10^{-31}\\times3.0\\times10^8}\\fallingdotseq2.4\\times10^{-12}$ m。',
        h: '$\\cos90^\\circ=0$' },

      // ===== 物質波・ボーア模型 =====
      { id: 'atom-032', u: 'a-bohr', k: '暗記',
        q: '質量 $m$、速さ $v$ の粒子のド・ブロイ波長は？',
        c: ['$\\dfrac{h}{mv}$', '$\\dfrac{mv}{h}$', '$hmv$', '$\\dfrac{h}{mv^2}$'],
        e: '$\\lambda=\\dfrac{h}{p}$。光子の $p=\\dfrac{h}{\\lambda}$ を物質粒子にも当てはめた。' },
      { id: 'atom-033', u: 'a-bohr', k: '暗記',
        q: '半径 $r$ の円軌道を速さ $v$ で回る電子（質量 $m$）についてのボーアの量子条件は？（$n=1,2,3,\\ldots$）',
        c: ['$2\\pi r=n\\dfrac{h}{mv}$', '$\\pi r=n\\dfrac{h}{mv}$', '$2\\pi r=\\dfrac{h}{nmv}$', '$r=n\\dfrac{h}{mv}$'],
        e: '円周が電子波の波長の整数倍（定常波）。$mvr=n\\dfrac{h}{2\\pi}$ と同じ。' },
      { id: 'atom-034', u: 'a-bohr', k: '思考', t: ['dim'],
        q: '静止した電子（質量 $m$、電荷 $-e$）を電圧 $V$ で加速したときのド・ブロイ波長として、次元から正しいと判断できるものは？',
        c: ['$\\dfrac{h}{\\sqrt{2meV}}$', '$h\\sqrt{2meV}$', '$\\dfrac{\\sqrt{2meV}}{h}$', '$\\dfrac{h}{2meV}$'],
        e: '$\\sqrt{2meV}=\\sqrt{2m\\times(\\text{エネルギー})}$ は運動量の次元。$\\dfrac{h}{p}$ が長さになる。' },
      { id: 'atom-035', u: 'a-bohr', k: '思考',
        q: '電子の加速電圧を $4$ 倍にすると、ド・ブロイ波長は何倍？（相対論的効果は無視）',
        c: ['$\\dfrac12$ 倍', '$\\dfrac14$ 倍', '$2$ 倍', '$\\dfrac{1}{\\sqrt2}$ 倍'],
        e: '$\\lambda=\\dfrac{h}{\\sqrt{2meV}}\\propto\\dfrac{1}{\\sqrt{V}}$。' },
      { id: 'atom-036', u: 'a-bohr', k: '思考',
        q: 'ボーア模型で、水素原子の量子数 $n$ の軌道半径は $n$ の何乗に比例する？',
        c: ['$n^2$', '$n$', '$\\dfrac1n$', '$\\dfrac{1}{n^2}$'],
        e: '$r_n=\\dfrac{n^2h^2}{4\\pi^2kme^2}$。エネルギーは $E_n\\propto-\\dfrac{1}{n^2}$。' },
      { id: 'atom-037', u: 'a-bohr', k: '暗記',
        q: '水素原子のエネルギー準位（$n=1,2,\\ldots$）は？',
        c: ['$E_n=-\\dfrac{13.6}{n^2}$ eV', '$E_n=-\\dfrac{13.6}{n}$ eV', '$E_n=-13.6n^2$ eV', '$E_n=\\dfrac{13.6}{n^2}$ eV'],
        e: '基底状態は $-13.6$ eV。水素原子の電離エネルギーは $13.6$ eV。' },
      { id: 'atom-038', u: 'a-bohr', k: '暗算',
        q: '水素原子の電子が $n=3$ から $n=2$ の状態に移るとき放出される光子のエネルギーは？（$E_n=-\\dfrac{13.6}{n^2}$ eV）',
        c: ['$1.9$ eV', '$3.4$ eV', '$1.5$ eV', '$12$ eV'],
        e: '$13.6\\left(\\dfrac14-\\dfrac19\\right)=13.6\\times\\dfrac{5}{36}\\fallingdotseq1.9$ eV。波長は約 $656$ nm（赤い光）。' },
      { id: 'atom-039', u: 'a-bohr', k: '思考', fig: FIG_LEVEL,
        q: '図は水素原子のエネルギー準位と遷移 A〜D を表す（間隔は正確ではない）。放出される光の波長が最も短いのは？',
        c: ['A（$n=2\\to1$）', 'B（$n=3\\to2$）', 'C（$n=4\\to2$）', 'D（$n=4\\to3$）'],
        e: '$\\lambda=\\dfrac{hc}{\\Delta E}$ なのでエネルギー差が大きいほど短い。A は $10.2$ eV で最大（紫外線、ライマン系列）。' },
      { id: 'atom-040', u: 'a-bohr', k: '暗記',
        q: '水素原子のスペクトルで、可視光の線を含むバルマー系列は、電子がどの状態へ移るときに出る光？',
        c: ['$n=2$', '$n=1$', '$n=3$', '$n=4$'],
        e: '$n=1$ へがライマン系列（紫外）、$n=2$ へがバルマー系列（可視）、$n=3$ へがパッシェン系列（赤外）。' },
      { id: 'atom-041', u: 'a-bohr', k: '思考',
        q: '電子線を結晶に当てると、X線と同じような回折像が得られた。これが示すのは？',
        c: ['電子の波動性', '電子の粒子性', 'X線の粒子性', '電子の比電荷が一定であること'],
        e: 'デビソンとジャーマーの実験。ド・ブロイ波長 $\\dfrac{h}{mv}$ が原子間隔と同程度だと回折が起こる。' },
      { id: 'atom-042', u: 'a-bohr', k: '思考', t: ['dim'],
        q: 'ボーア模型で水素原子の量子数 $n$ の軌道半径を表す式として、次元から正しいと判断できるものは？（$k$：クーロンの法則の比例定数、$m$, $e$：電子の質量と電気素量）',
        c: ['$\\dfrac{n^2h^2}{4\\pi^2kme^2}$', '$\\dfrac{n^2h}{4\\pi^2kme^2}$', '$\\dfrac{n^2h^2}{4\\pi^2kme}$', '$\\dfrac{4\\pi^2kme^2n^2}{h^2}$'],
        e: '$ke^2$ は（エネルギー）×（長さ）、$\\dfrac{h^2}{m}$ は（エネルギー）×（長さ）$^2$。比をとると長さが残る。' },

      // ===== 原子核・放射線・半減期 =====
      { id: 'atom-043', u: 'a-nuc', k: '暗記',
        q: 'α線の正体は？',
        c: ['ヘリウム原子核', '高速の電子', '電磁波', '陽子'],
        e: '${}^{4}_{2}\\mathrm{He}$ の原子核で電荷 $+2e$。電離作用が強く、透過力は小さい。' },
      { id: 'atom-044', u: 'a-nuc', k: '暗記',
        q: 'α線・β線・γ線のうち、物質を透過する力が最も大きいのは？',
        c: ['γ線', 'β線', 'α線'],
        e: '電離作用の強さは α＞β＞γ、透過力はその逆。γ線を止めるには厚い鉛などが必要。' },
      { id: 'atom-045', u: 'a-nuc', k: '暗記',
        q: 'β⁻崩壊のとき、原子核の中で起こることは？',
        c: ['中性子が陽子に変わり、電子と反ニュートリノを放出する', '陽子が中性子に変わり、電子を放出する', '原子核からヘリウム原子核が飛び出す', '原子核が高いエネルギー状態から低い状態に移り、電磁波を出す'],
        e: '質量数は変わらず、原子番号が $1$ 増える。最後の選択肢は γ崩壊。' },
      { id: 'atom-046', u: 'a-nuc', k: '思考', t: ['sp'],
        q: '${}^{238}_{\\ 92}\\mathrm{U}$ が α崩壊と β⁻崩壊をくり返して ${}^{206}_{\\ 82}\\mathrm{Pb}$ になった。α崩壊・β⁻崩壊の回数は？',
        c: ['α崩壊 $8$ 回、β⁻崩壊 $6$ 回', 'α崩壊 $6$ 回、β⁻崩壊 $8$ 回', 'α崩壊 $8$ 回、β⁻崩壊 $10$ 回', 'α崩壊 $4$ 回、β⁻崩壊 $6$ 回'],
        e: '質量数を変えるのは α崩壊だけ：$(238-206)\\div4=8$ 回。原子番号は $92-2\\times8=76$ になるので、$82$ にするには β⁻崩壊 $6$ 回。',
        h: 'まず質量数だけを見る' },
      { id: 'atom-047', u: 'a-nuc', k: '思考', t: ['sp'],
        q: '${}^{232}_{\\ 90}\\mathrm{Th}$ が α崩壊と β⁻崩壊をくり返して ${}^{208}_{\\ 82}\\mathrm{Pb}$ になった。α崩壊・β⁻崩壊の回数は？',
        c: ['α崩壊 $6$ 回、β⁻崩壊 $4$ 回', 'α崩壊 $4$ 回、β⁻崩壊 $6$ 回', 'α崩壊 $6$ 回、β⁻崩壊 $8$ 回', 'α崩壊 $6$ 回、β⁻崩壊 $2$ 回'],
        e: '$(232-208)\\div4=6$ 回。原子番号は $90-12=78$ になるので、$82$ へは β⁻崩壊 $4$ 回。',
        h: 'まず質量数だけを見る' },
      { id: 'atom-048', u: 'a-nuc', k: '暗算', t: ['sp'],
        q: '${}^{226}_{\\ 88}\\mathrm{Ra}$ が α崩壊してできる原子核は？',
        c: ['${}^{222}_{\\ 86}\\mathrm{Rn}$', '${}^{222}_{\\ 88}\\mathrm{Ra}$', '${}^{226}_{\\ 86}\\mathrm{Rn}$', '${}^{224}_{\\ 87}\\mathrm{Fr}$'],
        e: 'α崩壊で質量数 $-4$、原子番号 $-2$：$226-4=222$、$88-2=86$（ラドン）。' },
      { id: 'atom-049', u: 'a-nuc', k: '暗算', t: ['sp'],
        q: '${}^{14}_{\\ 6}\\mathrm{C}$ が β⁻崩壊してできる原子核は？',
        c: ['${}^{14}_{\\ 7}\\mathrm{N}$', '${}^{14}_{\\ 5}\\mathrm{B}$', '${}^{13}_{\\ 6}\\mathrm{C}$', '${}^{10}_{\\ 4}\\mathrm{Be}$'],
        e: 'β⁻崩壊は質量数そのまま、原子番号 $+1$。年代測定に使われる。' },
      { id: 'atom-050', u: 'a-nuc', k: '暗算', t: ['sp'],
        q: '${}^{60}_{27}\\mathrm{Co}$ が β⁻崩壊してできる原子核は？',
        c: ['${}^{60}_{28}\\mathrm{Ni}$', '${}^{60}_{26}\\mathrm{Fe}$', '${}^{56}_{25}\\mathrm{Mn}$', '${}^{59}_{27}\\mathrm{Co}$'],
        e: '原子番号が $27\\to28$（ニッケル）。質量数は $60$ のまま。' },
      { id: 'atom-051', u: 'a-nuc', k: '暗算', t: ['sp'],
        q: '${}^{210}_{\\ 84}\\mathrm{Po}$ が α崩壊してできる原子核は？',
        c: ['${}^{206}_{\\ 82}\\mathrm{Pb}$', '${}^{206}_{\\ 86}\\mathrm{Rn}$', '${}^{210}_{\\ 85}\\mathrm{At}$', '${}^{208}_{\\ 83}\\mathrm{Bi}$'],
        e: '$210-4=206$、$84-2=82$（鉛）。原子番号を $+2$ にしてしまうミスに注意。' },
      { id: 'atom-052', u: 'a-nuc', k: '思考', fig: FIG_DECAY,
        q: '図は放射性原子核の数 $N$ の時間変化を表す。$12$ 日後に崩壊せずに残っている割合は？',
        c: ['$\\dfrac18$', '$\\dfrac14$', '$\\dfrac{1}{12}$', '$\\dfrac{1}{16}$'],
        e: 'グラフから半減期は $4$ 日。$12$ 日は半減期 $3$ 回分なので $\\left(\\dfrac12\\right)^3=\\dfrac18$。',
        h: '$N_0/2$ になる時刻を読む' },
      { id: 'atom-053', u: 'a-nuc', k: '思考',
        q: '放射性原子核を含む試料の温度を上げたり圧力を変えたりすると、半減期は？',
        c: ['変わらない', '短くなる', '長くなる'],
        e: '崩壊は原子核内部の現象で、温度・圧力・化学結合などの外部条件の影響をほとんど受けない。' },
      { id: 'atom-054', u: 'a-nuc', k: '思考', t: ['dim'],
        q: '放射性原子核の数が $N=N_0e^{-\\lambda t}$ と減少するとき、崩壊定数 $\\lambda$ と半減期 $T$ の関係として、次元から正しいと判断できるものは？',
        c: ['$\\lambda=\\dfrac{\\log_e2}{T}$', '$\\lambda=\\dfrac{T}{\\log_e2}$', '$\\lambda=T\\log_e2$', '$\\lambda=\\dfrac{\\log_e2}{T^2}$'],
        e: '指数 $\\lambda t$ は無次元なので $\\lambda$ は［1/時間］。$e^{-\\lambda T}=\\dfrac12$ より $\\lambda T=\\log_e2$。' },
      { id: 'atom-055', u: 'a-nuc', k: '暗算',
        q: '${}^{14}\\mathrm{C}$ の半減期を $5.7\\times10^{3}$ 年とする。ある木片中の ${}^{14}\\mathrm{C}$ の割合が生きている木の $\\dfrac14$ だった。木が切られてからおよそ何年？',
        c: ['$1.1\\times10^{4}$ 年', '$5.7\\times10^{3}$ 年', '$1.7\\times10^{4}$ 年', '$2.3\\times10^{4}$ 年'],
        e: '$\\dfrac14=\\left(\\dfrac12\\right)^2$ で半減期 $2$ 回分：$2\\times5.7\\times10^3\\fallingdotseq1.1\\times10^4$ 年。' },

      // ===== 核反応と質量欠損 =====
      { id: 'atom-056', u: 'a-energy', k: '暗記',
        q: '質量 $m$ に相当するエネルギーは？（$c$：光速）',
        c: ['$mc^2$', '$mc$', '$\\dfrac12mc^2$', '$\\dfrac{m}{c^2}$'],
        e: 'アインシュタインの関係 $E=mc^2$。核反応のエネルギーは質量の減少分から求める。' },
      { id: 'atom-057', u: 'a-energy', k: '暗記',
        q: '原子核の結合エネルギーとは？',
        c: ['原子核をばらばらの陽子と中性子に分けるのに必要なエネルギー', '原子から電子をすべて取り去るのに必要なエネルギー', '原子核の静止エネルギー', '原子核が崩壊するときに出すエネルギー'],
        e: '核子がばらばらのときの質量の和から原子核の質量を引いた質量欠損 $\\Delta m$ を用いて $\\Delta mc^2$。' },
      { id: 'atom-058', u: 'a-energy', k: '暗記',
        q: '原子質量単位 $1$ u の質量に相当するエネルギーはおよそ？',
        c: ['$931$ MeV', '$0.511$ MeV', '$13.6$ eV', '$9.0\\times10^{16}$ MeV'],
        e: '$1.66\\times10^{-27}\\times(3.0\\times10^8)^2$ J を MeV に直すと約 $931$ MeV。$0.511$ MeV は電子の静止エネルギー。' },
      { id: 'atom-059', u: 'a-energy', k: '思考', fig: FIG_BIND,
        q: '図は1核子あたりの結合エネルギーと質量数 $A$ の関係を表す。ウランなど重い原子核の核分裂でエネルギーが放出される理由は？',
        c: ['分裂後の原子核の方が、1核子あたりの結合エネルギーが大きいから', '分裂後の原子核の方が、1核子あたりの結合エネルギーが小さいから', '分裂で核子の数が増えるから', '分裂で質量の和が増えるから'],
        e: 'U 付近（約 $7.6$ MeV）より中くらいの原子核（約 $8.5$ MeV）の方が強く結合している。その差の分だけ質量が減り、エネルギーが出る。軽い原子核どうしの核融合も同じ理由。' },
      { id: 'atom-060', u: 'a-energy', k: '暗算',
        q: '陽子の質量 $1.0073$ u、中性子の質量 $1.0087$ u、${}^{4}_{2}\\mathrm{He}$ 原子核の質量 $4.0015$ u とする。${}^{4}_{2}\\mathrm{He}$ の結合エネルギーはおよそ？（$1$ u は $931$ MeV に相当）',
        c: ['$28$ MeV', '$7.1$ MeV', '$3.7\\times10^{3}$ MeV', '$0.031$ MeV'],
        e: '$\\Delta m=2\\times1.0073+2\\times1.0087-4.0015=0.0305$ u。$0.0305\\times931\\fallingdotseq28$ MeV（1核子あたり約 $7.1$ MeV）。',
        h: 'まず質量欠損 $\\Delta m$ を u で求める' },
      { id: 'atom-061', u: 'a-energy', k: '思考',
        q: '核分裂や核融合でエネルギーが放出されるとき、反応後の粒子の静止質量の和は反応前に比べて？',
        c: ['小さくなる', '大きくなる', '変わらない'],
        e: '放出エネルギー $Q=(\\text{反応前の質量}-\\text{反応後の質量})c^2>0$。' },
      { id: 'atom-062', u: 'a-energy', k: '思考', t: ['dim'],
        q: '静止した質量 $m_A$ の原子核が、質量 $m_B$ と $m_C$ の原子核に分裂した。解放されるエネルギーとして、次元と符号から正しいと判断できるものは？',
        c: ['$(m_A-m_B-m_C)c^2$', '$(m_A-m_B-m_C)c$', '$(m_B+m_C-m_A)c^2$', '$\\dfrac{m_A-m_B-m_C}{c^2}$'],
        e: '（質量）×（速さ）$^2$ がエネルギー。エネルギーが出る反応では反応前の方が重いので $m_A-m_B-m_C>0$。' },
      { id: 'atom-063', u: 'a-energy', k: '思考',
        q: '静止していた原子核が、質量 $m_1$, $m_2$ の2つの粒子に分裂した。粒子1と粒子2の運動エネルギーの比 $K_1:K_2$ は？（非相対論的に考える）',
        c: ['$m_2:m_1$', '$m_1:m_2$', '$m_2^{\\,2}:m_1^{\\,2}$', '$1:1$'],
        e: '運動量保存より運動量の大きさ $p$ が等しく、$K=\\dfrac{p^2}{2m}$ なので運動エネルギーは質量に反比例。' },
      { id: 'atom-064', u: 'a-energy', k: '暗算', t: ['sp'],
        q: '${}^{14}_{\\ 7}\\mathrm{N}+{}^{4}_{2}\\mathrm{He}\\to{}^{17}_{\\ 8}\\mathrm{O}+\\mathrm{X}$ の X は？',
        c: ['${}^{1}_{1}\\mathrm{H}$（陽子）', '${}^{1}_{0}\\mathrm{n}$（中性子）', '${}^{2}_{1}\\mathrm{H}$（重陽子）', '${}^{\\ \\,0}_{-1}e$（電子）'],
        e: '質量数 $14+4-17=1$、原子番号 $7+2-8=1$ で陽子。ラザフォードによる最初の人工核変換。' },
      { id: 'atom-065', u: 'a-energy', k: '暗算', t: ['sp'],
        q: '${}^{9}_{4}\\mathrm{Be}+{}^{4}_{2}\\mathrm{He}\\to{}^{12}_{\\ 6}\\mathrm{C}+\\mathrm{X}$ の X は？',
        c: ['${}^{1}_{0}\\mathrm{n}$（中性子）', '${}^{1}_{1}\\mathrm{H}$（陽子）', '${}^{2}_{1}\\mathrm{H}$（重陽子）', '${}^{4}_{2}\\mathrm{He}$（α粒子）'],
        e: '質量数 $9+4-12=1$、原子番号 $4+2-6=0$。チャドウィックが中性子を発見した反応。' },
      { id: 'atom-066', u: 'a-energy', k: '暗算', t: ['sp'],
        q: '${}^{235}_{\\ 92}\\mathrm{U}+{}^{1}_{0}\\mathrm{n}\\to{}^{141}_{\\ 56}\\mathrm{Ba}+{}^{92}_{36}\\mathrm{Kr}+x\\,{}^{1}_{0}\\mathrm{n}$ の $x$ は？',
        c: ['$3$', '$2$', '$1$', '$4$'],
        e: '質量数：$235+1=141+92+x$ より $x=3$（原子番号 $92=56+36$ も確認）。出た中性子が次の核分裂を起こすと連鎖反応になる。' },
      { id: 'atom-067', u: 'a-energy', k: '暗算', t: ['sp'],
        q: '${}^{2}_{1}\\mathrm{H}+{}^{3}_{1}\\mathrm{H}\\to{}^{4}_{2}\\mathrm{He}+\\mathrm{X}$ の X は？',
        c: ['${}^{1}_{0}\\mathrm{n}$（中性子）', '${}^{1}_{1}\\mathrm{H}$（陽子）', '${}^{\\ \\,0}_{-1}e$（電子）', '${}^{2}_{1}\\mathrm{H}$（重陽子）'],
        e: '質量数 $2+3-4=1$、原子番号 $1+1-2=0$。重水素と三重水素の核融合（約 $17.6$ MeV を放出）。' },
      { id: 'atom-068', u: 'a-energy', k: '暗算', t: ['sp'],
        q: '${}^{7}_{3}\\mathrm{Li}+{}^{1}_{1}\\mathrm{H}\\to2\\,\\mathrm{X}$ の X は？',
        c: ['${}^{4}_{2}\\mathrm{He}$', '${}^{8}_{4}\\mathrm{Be}$', '${}^{3}_{2}\\mathrm{He}$', '${}^{2}_{1}\\mathrm{H}$'],
        e: 'X 2個で質量数 $8$、原子番号 $4$ なので、1個は質量数 $4$、原子番号 $2$。コッククロフトとウォルトンが加速器で起こした反応。' },
      { id: 'atom-069', u: 'a-energy', k: '暗記',
        q: '原子番号 $Z$、質量数 $A$ の原子核に含まれる中性子の数は？',
        c: ['$A-Z$', '$A+Z$', '$Z$', '$A$'],
        e: '質量数＝陽子数＋中性子数、原子番号＝陽子数。' },
      { id: 'atom-070', u: 'a-xray', k: '思考',
        q: '結晶に当てた波長 $\\lambda$ のX線が、ブラッグの条件を満たして強く反射した。反射したX線の波長と、強め合う理由として正しいものは？',
        c: ['波長は $\\lambda$ のまま。格子面ごとの道のりの差が $\\lambda$ の整数倍だから', '波長が長くなる。格子面ごとにエネルギーを失うから', '波長が短くなる。格子面で加速されるから', '波長は $\\lambda$ のまま。どの角度でも道のりの差が 0 だから'],
        e: 'ずれるのは波長ではなく道のり（差は $2d\\sin\\theta$）。波長が本当に長くなるのはコンプトン効果。' },
      { id: 'atom-071', u: 'a-bohr', k: '思考',
        q: '速さ $v$ の電子（質量 $m$）を結晶に当て、格子面となす角 $\\theta$ を 0 から大きくすると、$\\theta_0$ で初めて強く反射した。格子面の間隔 $d$ は？',
        c: ['$\\dfrac{h}{2mv\\sin\\theta_0}$', '$\\dfrac{h}{mv\\sin\\theta_0}$', '$\\dfrac{mv}{2h\\sin\\theta_0}$', '$\\dfrac{2h\\sin\\theta_0}{mv}$'],
        e: '物質波の波長 $\\lambda=\\dfrac{h}{mv}$ を、$n=1$ のブラッグの条件 $2d\\sin\\theta_0=\\lambda$ に入れる。',
        h: '物質波の波長とブラッグの条件を組み合わせる' }
    ],

    gen: [
      { id: 'atom-g01', u: 'a-photo', f(R) {
        const lam = R.pick([248, 310, 400, 413, 496, 620, 825]);
        const E = 6.6e-34 * 3.0e8 / (lam * 1e-9) / 1.6e-19;
        return {
          q: `波長 $${lam}$ nm の光の光子1個のエネルギーは何 eV？` + C_PHOTO,
          c: [`$${R.sig(E)}$ eV`, `$${R.sig(2 * E)}$ eV`, `$${R.sig(E / 2)}$ eV`, `$${R.sig(10 * E)}$ eV`],
          e: `$E=\\dfrac{hc}{\\lambda}=\\dfrac{6.6\\times10^{-34}\\times3.0\\times10^{8}}{${lam}\\times10^{-9}}$ J を $1.6\\times10^{-19}$ で割って $${R.sig(E)}$ eV。目安：$E[\\text{eV}]\\fallingdotseq\\dfrac{1240}{\\lambda[\\text{nm}]}$`,
          h: 'J で求めてから eV に直す'
        };
      } },
      { id: 'atom-g02', u: 'a-photo', f(R) {
        let W, E;
        do {
          W = R.pick([1.8, 2.0, 2.2, 2.3, 2.5, 2.8, 3.0, 3.5, 4.0, 4.5]);
          E = R.int(Math.ceil((W + 0.6) * 10), 62) / 10;
        } while (Math.abs(E - 2 * W) < 0.05);
        const V = E - W, f = x => x.toFixed(1);
        return {
          q: `仕事関数 $${f(W)}$ eV の金属に、光子のエネルギーが $${f(E)}$ eV の光を当てた。阻止電圧は何 V？`,
          c: [`$${f(V)}$ V`, `$${f(E + W)}$ V`, `$${f(E)}$ V`, `$${f(W)}$ V`],
          e: `$K_{\\max}=h\\nu-W=${f(E)}-${f(W)}=${f(V)}$ eV。$eV_0=K_{\\max}$ より $V_0=${f(V)}$ V（eV で考えれば数値がそのまま電圧になる）。`,
          h: 'eV で考えると割り算はいらない'
        };
      } },
      { id: 'atom-g03', u: 'a-photo', f(R) {
        const W = R.pick([2.0, 2.2, 2.4, 2.5, 3.0, 3.3, 4.0, 4.5]);
        const nu = W * 1.6e-19 / 6.6e-34;
        return {
          q: `仕事関数 $${W.toFixed(1)}$ eV の金属の限界振動数は？（$h=6.6\\times10^{-34}$ J·s、$1$ eV $=1.6\\times10^{-19}$ J）`,
          c: [`$${R.sig(nu)}$ Hz`, `$${R.sig(2 * nu)}$ Hz`, `$${R.sig(nu / 2)}$ Hz`, `$${R.sig(W / 6.6e-34)}$ Hz`],
          e: `$W=h\\nu_0$ より $\\nu_0=\\dfrac{W}{h}=\\dfrac{${W.toFixed(1)}\\times1.6\\times10^{-19}}{6.6\\times10^{-34}}\\fallingdotseq${R.sig(nu)}$ Hz。eV を J に直し忘れると桁が大きくずれる。`,
          h: '$W=h\\nu_0$'
        };
      } },
      { id: 'atom-g04', u: 'a-xray', f(R) {
        const kV = R.pick([10, 15, 20, 25, 30, 40, 50, 60]);
        const lam = 6.6e-34 * 3.0e8 / (1.6e-19 * kV * 1e3);
        return {
          q: `X線管の加速電圧が $${kV}$ kV のとき、発生する連続X線の最短波長は？（$h=6.6\\times10^{-34}$ J·s、$c=3.0\\times10^8$ m/s、$e=1.6\\times10^{-19}$ C）`,
          c: [`$${R.sig(lam)}$ m`, `$${R.sig(2 * lam)}$ m`, `$${R.sig(lam / 2)}$ m`, `$${R.sig(lam * 1000)}$ m`],
          e: `電子の運動エネルギー $eV$ がすべて1個の光子になるとき最短：$\\lambda_{\\min}=\\dfrac{hc}{eV}=\\dfrac{1.98\\times10^{-25}}{1.6\\times10^{-19}\\times${kV}\\times10^{3}}\\fallingdotseq${R.sig(lam)}$ m`,
          h: '$eV=\\dfrac{hc}{\\lambda_{\\min}}$（kV を V に直す）'
        };
      } },
      { id: 'atom-g05', u: 'a-bohr', f(R) {
        const V = R.pick([50, 100, 150, 200, 300, 400, 600, 900]);
        const p = Math.sqrt(2 * 9.1e-31 * 1.6e-19 * V);
        const lam = 6.6e-34 / p;
        return {
          q: `静止していた電子を $${V}$ V の電圧で加速した。電子のド・ブロイ波長は？（$m=9.1\\times10^{-31}$ kg、$e=1.6\\times10^{-19}$ C、$h=6.6\\times10^{-34}$ J·s）`,
          c: [`$${R.sig(lam)}$ m`, `$${R.sig(lam * Math.SQRT2)}$ m`, `$${R.sig(lam / Math.SQRT2)}$ m`, `$${R.sig(2 * lam)}$ m`],
          e: `$\\dfrac{p^2}{2m}=eV$ より $p=\\sqrt{2meV}$、$\\lambda=\\dfrac{h}{\\sqrt{2meV}}\\fallingdotseq${R.sig(lam)}$ m。原子間隔（$10^{-10}$ m）程度なので結晶で回折する。`,
          h: '$\\lambda=\\dfrac{h}{p}$、$p=\\sqrt{2meV}$'
        };
      } },
      { id: 'atom-g06', u: 'a-bohr', f(R) {
        const nl = R.pick([1, 2, 3]);
        const nu = nl + R.int(1, 3);
        const E = 13.6 * (1 / nl ** 2 - 1 / nu ** 2);
        return {
          q: `水素原子の電子が $n=${nu}$ から $n=${nl}$ の状態に移るとき、放出される光子のエネルギーは？（$E_n=-\\dfrac{13.6}{n^2}$ eV）`,
          c: [`$${R.sig(E, 3)}$ eV`, `$${R.sig(13.6 / nu ** 2, 3)}$ eV`, `$${R.sig(13.6 / nl ** 2, 3)}$ eV`, `$${R.sig(13.6 * (1 / nl ** 2 + 1 / nu ** 2), 3)}$ eV`],
          e: `$h\\nu=E_{${nu}}-E_{${nl}}=13.6\\left(\\dfrac{1}{${nl * nl}}-\\dfrac{1}{${nu * nu}}\\right)\\fallingdotseq${R.sig(E, 3)}$ eV`,
          h: 'エネルギー準位の差'
        };
      } },
      { id: 'atom-g07', u: 'a-nuc', f(R) {
        const T = R.pick([2, 3, 4, 5, 6, 8, 10]);
        const n = R.int(2, 5);
        const fr = k => `$\\dfrac{1}{${2 ** k}}$`;
        if (R.chance(0.5)) {
          return {
            q: `半減期 $${T}$ 日の放射性原子核がある。$${n * T}$ 日後に崩壊せずに残っている割合は？`,
            c: [fr(n), fr(n - 1), fr(n + 1), fr(n + 2)],
            e: `$${n * T}\\div${T}=${n}$ 回半減するので $\\left(\\dfrac12\\right)^{${n}}=\\dfrac{1}{${2 ** n}}$`,
            h: '何回「半分」になったか'
          };
        }
        const g = x => String(R.round(x, 2));
        return {
          q: `ある放射性原子核の数が、$${n * T}$ 日で初めの $\\dfrac{1}{${2 ** n}}$ になった。半減期は何日？`,
          c: [`$${g(T)}$ 日`, `$${g(n * T)}$ 日`, `$${g(T / 2)}$ 日`, `$${g(n * T / (n + 1))}$ 日`],
          e: `$\\dfrac{1}{${2 ** n}}=\\left(\\dfrac12\\right)^{${n}}$ なので、$${n * T}$ 日が半減期 $${n}$ 回分：$T=${n * T}\\div${n}=${T}$ 日`,
          h: `$\\dfrac{1}{${2 ** n}}$ は $\\dfrac12$ の何乗？`
        };
      } },
      { id: 'atom-g08', u: 'a-energy', f(R) {
        const dm = R.int(4, 40) / 1000;
        if (R.chance(0.5)) {
          const E = dm * 931;
          return {
            q: `ある核反応で、反応前後の質量の和が $${dm.toFixed(3)}$ u だけ減少した。放出されるエネルギーは何 MeV？（$1$ u は $931$ MeV に相当）`,
            c: [`$${R.sig(E)}$ MeV`, `$${R.sig(2 * E)}$ MeV`, `$${R.sig(E / 2)}$ MeV`, `$${R.sig(10 * E)}$ MeV`],
            e: `$${dm.toFixed(3)}\\times931\\fallingdotseq${R.sig(E)}$ MeV`,
            h: '1 u あたり 931 MeV'
          };
        }
        const m = dm * 1.66e-27, Q = m * 9.0e16;
        return {
          q: `ある核反応で、反応前後の質量の和が $${dm.toFixed(3)}$ u だけ減少した。放出されるエネルギーは何 J？（$1$ u $=1.66\\times10^{-27}$ kg、$c=3.0\\times10^8$ m/s）`,
          c: [`$${R.sig(Q)}$ J`, `$${R.sig(m * 3.0e8)}$ J`, `$${R.sig(2 * Q)}$ J`, `$${R.sig(Q / 2)}$ J`],
          e: `$E=\\Delta mc^2=${dm.toFixed(3)}\\times1.66\\times10^{-27}\\times(3.0\\times10^8)^2\\fallingdotseq${R.sig(Q)}$ J`,
          h: '$E=\\Delta mc^2$（$c$ は2乗）'
        };
      } },
      { id: 'atom-g09', u: 'a-electron', f(R) {
        const V = R.pick([100, 400, 900, 1600, 2500, 3600]);
        const em = 1.6e-19 / 9.1e-31;
        const v = Math.sqrt(2 * em * V);
        return {
          q: `静止していた電子を $${V}$ V の電圧で加速した。電子の速さは？（$e=1.6\\times10^{-19}$ C、$m=9.1\\times10^{-31}$ kg、相対論的効果は無視）`,
          c: [`$${R.sig(v)}$ m/s`, `$${R.sig(Math.sqrt(em * V))}$ m/s`, `$${R.sig(Math.sqrt(4 * em * V))}$ m/s`, `$${R.sig(2 * em * V)}$ m/s`],
          e: `$\\dfrac12mv^2=eV$ より $v=\\sqrt{\\dfrac{2eV}{m}}=\\sqrt{2\\times1.76\\times10^{11}\\times${V}}\\fallingdotseq${R.sig(v)}$ m/s`,
          h: '$\\dfrac12mv^2=eV$'
        };
      } },
      { id: 'atom-g10', u: 'a-xray', f(R) {
        const d = R.pick([0.20, 0.24, 0.28, 0.30, 0.36, 0.40]);
        const n = R.pick([1, 2]);
        const lam = d / n;
        return {
          q: `格子面の間隔 $d=${d.toFixed(2)}$ nm の結晶にX線を当てると、格子面となす角が $30^\\circ$ のときに $${n}$ 次の強い反射が起きた。X線の波長は？`,
          c: [`$${R.sig(lam)}$ nm`, `$${R.sig(2 * lam)}$ nm`, `$${R.sig(lam / 2)}$ nm`, `$${R.sig(Math.sqrt(3) * lam)}$ nm`],
          e: `$2d\\sin\\theta=n\\lambda$ より $\\lambda=\\dfrac{2\\times${d.toFixed(2)}\\times\\frac12}{${n}}=${R.sig(lam)}$ nm。θ は「面となす角」なので sin を使う（cos にすると $\\sqrt3$ 倍の誤答）。`,
          h: 'ブラッグの条件 $2d\\sin\\theta=n\\lambda$'
        };
      } },
      { id: 'atom-g11', u: 'a-energy', f(R) {
        const Q = R.int(40, 60) / 10;
        const A = R.pick([210, 212, 222, 226, 238, 240]);
        const Ka = Q * (A - 4) / A, KY = Q * 4 / A;
        return {
          q: `静止していた質量数 $${A}$ の原子核が α崩壊し、$Q=${Q.toFixed(1)}$ MeV のエネルギーが解放された。α粒子の運動エネルギーは？（質量の比は質量数の比とし、$Q$ はすべて運動エネルギーになるとする）`,
          c: [`$${R.sig(Ka, 3)}$ MeV`, `$${R.sig(KY, 3)}$ MeV`, `$${R.sig(Q, 3)}$ MeV`, `$${R.sig(Q / 2, 3)}$ MeV`],
          e: `運動量の大きさが等しいので運動エネルギーは質量に反比例：$K_\\alpha=Q\\times\\dfrac{${A - 4}}{${A}}\\fallingdotseq${R.sig(Ka, 3)}$ MeV（娘核は $${R.sig(KY, 3)}$ MeV）`,
          h: '運動量保存 → 運動エネルギーは質量の逆比'
        };
      } }
    ],

    chains: [
      { id: 'atom-c1', u: 'a-bohr', title: 'ボーアの水素原子模型',
        intro: '水素原子の電子（質量 $m$、電荷 $-e$）が、陽子（電荷 $+e$）を中心とする半径 $r$ の等速円運動（速さ $v$）をしていると考える。クーロンの法則の比例定数を $k$、プランク定数を $h$、光速を $c$ とし、陽子は静止しているものとする。',
        fig: FIG_ATOM,
        steps: [
          { q: '（ア）電子の円運動の運動方程式（中心方向）は？',
            c: ['$m\\dfrac{v^2}{r}=k\\dfrac{e^2}{r^2}$', '$m\\dfrac{v^2}{r}=k\\dfrac{e^2}{r}$', '$mv^2r=k\\dfrac{e^2}{r^2}$', '$m\\dfrac{v}{r}=k\\dfrac{e^2}{r^2}$'],
            e: 'クーロン力 $k\\dfrac{e^2}{r^2}$ が向心力になる。' },
          { q: '（イ）電子を波長 $\\lambda=\\dfrac{h}{mv}$ の物質波と考え、円周がその整数倍になる（定常波になる）という量子条件は？（$n=1,2,3,\\ldots$）',
            c: ['$2\\pi r=n\\dfrac{h}{mv}$', '$\\pi r=n\\dfrac{h}{mv}$', '$2\\pi r=\\dfrac{h}{nmv}$', '$r=n\\dfrac{h}{mv}$'],
            e: '円周 $2\\pi r$ に波がちょうど $n$ 個入ると、一周して位相がそろい定常波になる。$mvr=n\\dfrac{h}{2\\pi}$ と同じ。' },
          { q: '（ウ）（ア）（イ）から $v$ を消去すると、量子数 $n$ の軌道半径 $r_n$ は？',
            c: ['$\\dfrac{n^2h^2}{4\\pi^2kme^2}$', '$\\dfrac{nh^2}{4\\pi^2kme^2}$', '$\\dfrac{n^2h^2}{2\\pi^2kme^2}$', '$\\dfrac{n^2h}{4\\pi^2kme^2}$'],
            e: '（イ）より $v=\\dfrac{nh}{2\\pi mr}$。（ア）を $mv^2r=ke^2$ と変形して代入すると $\\dfrac{n^2h^2}{4\\pi^2mr}=ke^2$。半径は $n^2$ に比例する。' },
          { q: '（エ）電子の力学的エネルギー $E=\\dfrac12mv^2-k\\dfrac{e^2}{r}$ を $r$ で表すと？',
            c: ['$-\\dfrac{ke^2}{2r}$', '$-\\dfrac{ke^2}{r}$', '$\\dfrac{ke^2}{2r}$', '$-\\dfrac{2ke^2}{r}$'],
            e: '（ア）より $\\dfrac12mv^2=\\dfrac{ke^2}{2r}$。運動エネルギーは位置エネルギーの大きさのちょうど半分になる。' },
          { q: '（オ）（ウ）（エ）より、エネルギー準位 $E_n$ は？',
            c: ['$-\\dfrac{2\\pi^2k^2me^4}{n^2h^2}$', '$-\\dfrac{\\pi^2k^2me^4}{n^2h^2}$', '$-\\dfrac{2\\pi^2k^2me^4}{nh^2}$', '$-\\dfrac{2\\pi^2kme^2}{n^2h^2}$'],
            e: '$E_n=-\\dfrac{ke^2}{2r_n}=-\\dfrac{ke^2}{2}\\cdot\\dfrac{4\\pi^2kme^2}{n^2h^2}$。$n=1$ が $-13.6$ eV に当たる。' },
          { q: '（カ）$E_1=-13.6$ eV とする。$n=3$ から $n=2$ へ移るとき放出される光の波長に最も近いのは？' + C_PHOTO,
            c: ['$6.6\\times10^{-7}$ m', '$1.2\\times10^{-7}$ m', '$4.9\\times10^{-7}$ m', '$1.9\\times10^{-6}$ m'],
            e: '$\\Delta E=13.6\\left(\\dfrac14-\\dfrac19\\right)\\fallingdotseq1.9$ eV $\\fallingdotseq3.0\\times10^{-19}$ J。$\\lambda=\\dfrac{hc}{\\Delta E}\\fallingdotseq6.6\\times10^{-7}$ m（バルマー系列の赤い線）。' },
          { q: '（キ）$n_2\\to n_1$ の遷移で出る光について $\\dfrac{1}{\\lambda}=R\\left(\\dfrac{1}{n_1^{\\,2}}-\\dfrac{1}{n_2^{\\,2}}\\right)$ と書くとき、リュードベリ定数 $R$ は？',
            c: ['$\\dfrac{2\\pi^2k^2me^4}{ch^3}$', '$\\dfrac{2\\pi^2k^2me^4}{ch^2}$', '$\\dfrac{2\\pi^2k^2me^4c}{h^3}$', '$\\dfrac{2\\pi^2k^2me^4}{c^2h^3}$'],
            e: '$\\dfrac{hc}{\\lambda}=E_{n_2}-E_{n_1}$ に（オ）を代入して $R=\\dfrac{2\\pi^2k^2me^4}{ch^3}$。（オ）の係数はエネルギーなので、それを $hc$（エネルギー×長さ）で割れば［1/長さ］になり次元も合う。' }
        ] },
      { id: 'atom-c2', u: 'a-xray', title: 'コンプトン散乱の波長のずれ',
        intro: '波長 $\\lambda$ のX線光子が、静止している電子（質量 $m$）に衝突した。X線は入射方向から角 $\\phi$ の向きに波長 $\\lambda\'$ で散乱され、電子は入射方向に対してX線と反対側に角 $\\alpha$ の向きに速さ $v$ ではね飛ばされた。プランク定数を $h$、光速を $c$ とし、電子の速さは $c$ より十分小さく運動エネルギーは $\\dfrac12mv^2$ で表せるとする。',
        fig: FIG_COMP,
        steps: [
          { q: '（ア）入射X線の光子の運動量の大きさは？',
            c: ['$\\dfrac{h}{\\lambda}$', '$\\dfrac{hc}{\\lambda}$', '$h\\lambda$', '$\\dfrac{h\\lambda}{c}$'],
            e: '光子の運動量 $p=\\dfrac{h}{\\lambda}=\\dfrac{E}{c}$。' },
          { q: '（イ）エネルギー保存則は？',
            c: ["$\\dfrac{hc}{\\lambda}=\\dfrac{hc}{\\lambda'}+\\dfrac12mv^2$", "$\\dfrac{hc}{\\lambda'}=\\dfrac{hc}{\\lambda}+\\dfrac12mv^2$", "$\\dfrac{hc}{\\lambda}=\\dfrac{hc}{\\lambda'}-\\dfrac12mv^2$", "$\\dfrac{h}{\\lambda}=\\dfrac{h}{\\lambda'}+\\dfrac12mv^2$"],
            e: '入射光子のエネルギーが、散乱光子のエネルギーと電子の運動エネルギーに分かれる。' },
          { q: '（ウ）入射方向の運動量保存則は？',
            c: ["$\\dfrac{h}{\\lambda}=\\dfrac{h}{\\lambda'}\\cos\\phi+mv\\cos\\alpha$", "$\\dfrac{h}{\\lambda}=\\dfrac{h}{\\lambda'}\\sin\\phi+mv\\sin\\alpha$", "$\\dfrac{h}{\\lambda}=\\dfrac{h}{\\lambda'}\\cos\\phi-mv\\cos\\alpha$", "$\\dfrac{h}{\\lambda}+\\dfrac{h}{\\lambda'}\\cos\\phi=mv\\cos\\alpha$"],
            e: '散乱X線も電子も入射方向の成分は正の向き。' },
          { q: '（エ）入射方向に垂直な向きの運動量保存則は？',
            c: ["$0=\\dfrac{h}{\\lambda'}\\sin\\phi-mv\\sin\\alpha$", "$0=\\dfrac{h}{\\lambda'}\\cos\\phi-mv\\cos\\alpha$", "$\\dfrac{h}{\\lambda}=\\dfrac{h}{\\lambda'}\\sin\\phi+mv\\sin\\alpha$", "$0=\\dfrac{h}{\\lambda'}\\sin\\phi+mv\\sin\\alpha$"],
            e: '初めは垂直成分 $0$。X線と電子は反対側に飛ぶので、垂直成分は打ち消し合う。' },
          { q: '（オ）（ウ）（エ）から $\\alpha$ を消去すると $(mv)^2$ は？',
            c: ["$\\dfrac{h^2}{\\lambda^2}+\\dfrac{h^2}{\\lambda'^2}-\\dfrac{2h^2}{\\lambda\\lambda'}\\cos\\phi$", "$\\dfrac{h^2}{\\lambda^2}+\\dfrac{h^2}{\\lambda'^2}+\\dfrac{2h^2}{\\lambda\\lambda'}\\cos\\phi$", "$\\dfrac{h^2}{\\lambda^2}-\\dfrac{h^2}{\\lambda'^2}$", "$\\dfrac{h^2}{\\lambda^2}+\\dfrac{h^2}{\\lambda'^2}$"],
            e: "$mv\\cos\\alpha=\\dfrac{h}{\\lambda}-\\dfrac{h}{\\lambda'}\\cos\\phi$、$mv\\sin\\alpha=\\dfrac{h}{\\lambda'}\\sin\\phi$ を2乗して足す（$\\sin^2+\\cos^2=1$ で $\\alpha$ が消える）。余弦定理と同じ形。" },
          { q: "（カ）（イ）と（オ）から $v$ を消去し、$\\lambda'\\fallingdotseq\\lambda$ より $\\dfrac{\\lambda}{\\lambda'}+\\dfrac{\\lambda'}{\\lambda}\\fallingdotseq2$ と近似すると、$\\Delta\\lambda=\\lambda'-\\lambda$ は？",
            c: ['$\\dfrac{h}{mc}(1-\\cos\\phi)$', '$\\dfrac{h}{2mc}(1-\\cos\\phi)$', '$\\dfrac{2h}{mc}(1-\\cos\\phi)$', '$\\dfrac{h}{mc}(1+\\cos\\phi)$'],
            e: "（イ）より $(mv)^2=2mhc\\dfrac{\\lambda'-\\lambda}{\\lambda\\lambda'}$。（オ）と等しいとおき、両辺に $\\dfrac{\\lambda\\lambda'}{h^2}$ をかけると $\\dfrac{2mc}{h}(\\lambda'-\\lambda)=\\dfrac{\\lambda'}{\\lambda}+\\dfrac{\\lambda}{\\lambda'}-2\\cos\\phi\\fallingdotseq2(1-\\cos\\phi)$。京大らしい「近似で式を閉じる」一歩。" },
          { q: '（キ）$\\Delta\\lambda$ が最大になる散乱の向きとその値は？',
            c: ['$\\phi=180^\\circ$（真後ろ）で $\\dfrac{2h}{mc}$', '$\\phi=90^\\circ$ で $\\dfrac{h}{mc}$', '$\\phi=180^\\circ$（真後ろ）で $\\dfrac{h}{mc}$', '$\\phi=0^\\circ$（そのまま前）で $\\dfrac{2h}{mc}$'],
            e: '$1-\\cos\\phi$ は $\\phi=180^\\circ$ で最大値 $2$。正面衝突ではね返るとき電子が最も多くエネルギーを受け取る。$\\phi=0$ では変化なし（極限の確認）。' }
        ] },
      { id: 'atom-c3', u: 'a-energy', title: 'α崩壊のエネルギー分配',
        intro: '静止している原子核 X（質量 $M_0$）が α崩壊し、原子核 Y（質量 $M$）と α粒子（質量 $m$）に分かれた。崩壊で解放されるエネルギー $Q$ はすべて Y と α粒子の運動エネルギーになり、速さは光速 $c$ より十分小さいとする。α粒子の速さを $v$、Y の速さを $V$ とする。',
        steps: [
          { q: '（ア）$Q$ を質量で表すと？',
            c: ['$(M_0-M-m)c^2$', '$(M+m-M_0)c^2$', '$(M_0-M-m)c$', '$\\dfrac{M_0-M-m}{c^2}$'],
            e: '減った質量 $\\Delta m=M_0-M-m$（質量欠損）が $\\Delta mc^2$ のエネルギーとして解放される。' },
          { q: '（イ）運動量保存則から成り立つ関係は？',
            c: ['$mv=MV$', '$mV=Mv$', '$mv^2=MV^2$', '$mv+MV=M_0c$'],
            e: '初めの運動量は $0$。α粒子と Y は逆向きに、同じ大きさの運動量をもつ。' },
          { q: '（ウ）α粒子と Y の運動エネルギーの比 $K_\\alpha:K_Y$ は？',
            c: ['$M:m$', '$m:M$', '$M^2:m^2$', '$1:1$'],
            e: '$K=\\dfrac{p^2}{2\\times(\\text{質量})}$ で $p$ が共通なので、運動エネルギーは質量に反比例する。' },
          { q: '（エ）α粒子の運動エネルギー $K_\\alpha$ は？',
            c: ['$\\dfrac{M}{M+m}Q$', '$\\dfrac{m}{M+m}Q$', '$\\dfrac{Q}{2}$', '$Q$'],
            e: '$K_\\alpha+K_Y=Q$ を（ウ）の比で分ける。軽い α粒子がほとんどのエネルギーを持ち去る。' },
          { q: '（オ）${}^{226}_{\\ 88}\\mathrm{Ra}$ の α崩壊（$Q=4.87$ MeV）で、質量の比を質量数の比で近似すると $K_\\alpha$ は？',
            c: ['$4.78$ MeV', '$0.086$ MeV', '$4.87$ MeV', '$2.44$ MeV'],
            e: '$K_\\alpha=4.87\\times\\dfrac{222}{226}\\fallingdotseq4.78$ MeV。娘核 Rn の反跳エネルギーは $4.87\\times\\dfrac{4}{226}\\fallingdotseq0.086$ MeV。' },
          { q: '（カ）α崩壊では α粒子の運動エネルギーが一つの値に決まる。一方、β⁻崩壊で放出される電子の運動エネルギーは連続的に分布する。その理由は？',
            c: ['反ニュートリノも放出され、3つの粒子でエネルギーと運動量を分け合うから', '電子は軽いので、原子核の中で減速される量がばらつくから', 'β崩壊ではエネルギー保存則が成り立たないから', '娘核のエネルギー準位が連続的だから'],
            e: '2体に分かれるときは運動量保存とエネルギー保存で $K$ が一つに決まる（（エ））。β⁻崩壊は反ニュートリノを含む3体なので配分が決まらず、連続分布になる。パウリはこの理由からニュートリノの存在を予言した。' }
        ] }
    ],

    notes: [
      { title: '公式', cols: ['量', '式'], rows: [
        ['光子のエネルギー', '$E=h\\nu=\\dfrac{hc}{\\lambda}$'],
        ['光子の運動量', '$p=\\dfrac{h}{\\lambda}=\\dfrac{h\\nu}{c}$'],
        ['光電効果（アインシュタインの式）', '$K_{\\max}=h\\nu-W$'],
        ['阻止電圧', '$eV_0=K_{\\max}$'],
        ['限界振動数', '$h\\nu_0=W$'],
        ['X線の最短波長', '$\\lambda_{\\min}=\\dfrac{hc}{eV}$'],
        ['ブラッグの条件', '$2d\\sin\\theta=n\\lambda$'],
        ['コンプトン効果', "$\\lambda'-\\lambda=\\dfrac{h}{mc}(1-\\cos\\phi)$"],
        ['ド・ブロイ波長', '$\\lambda=\\dfrac{h}{mv}=\\dfrac{h}{p}$'],
        ['ボーアの量子条件', '$2\\pi r=n\\dfrac{h}{mv}$'],
        ['振動数条件', "$h\\nu=E_{n}-E_{n'}$"],
        ['放射性崩壊', '$N=N_0\\left(\\dfrac12\\right)^{t/T}$']
      ] },
      { title: '定数・単位', cols: ['定数・単位', '値'], rows: [
        ['電気素量 $e$', '$1.6\\times10^{-19}$ C'],
        ['電子の質量 $m$', '$9.1\\times10^{-31}$ kg'],
        ['電子の比電荷 $e/m$', '$1.76\\times10^{11}$ C/kg'],
        ['プランク定数 $h$', '$6.6\\times10^{-34}$ J·s'],
        ['光速 $c$', '$3.0\\times10^{8}$ m/s'],
        ['$1$ eV', '$1.6\\times10^{-19}$ J'],
        ['原子質量単位 $1$ u', '$1.66\\times10^{-27}$ kg'],
        ['$1$ u に相当するエネルギー', '約 $931$ MeV'],
        ['水素原子の基底状態のエネルギー', '$-13.6$ eV'],
        ['電子のコンプトン波長 $h/mc$', '$2.4\\times10^{-12}$ m']
      ] },
      { title: '放射線と原子物理の歴史', cols: ['項目', '内容'], rows: [
        ['α線', 'ヘリウム原子核。電離作用が大きく透過力は小さい'],
        ['β⁻線', '高速の電子。中性子 → 陽子＋電子＋反ニュートリノ'],
        ['γ線', '波長の短い電磁波。透過力が最大'],
        ['α崩壊すると', '質量数 $-4$、原子番号 $-2$'],
        ['β⁻崩壊すると', '質量数そのまま、原子番号 $+1$'],
        ['トムソン', '電子の比電荷を測定'],
        ['ミリカン', '油滴実験で電気素量を測定'],
        ['ラザフォード', 'α線の散乱実験で原子核を発見'],
        ['デビソンとジャーマー', '電子線回折で電子の波動性を確認'],
        ['チャドウィック', '中性子を発見']
      ] }
    ]
  });
})();
