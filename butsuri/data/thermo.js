PHYS.field((function () {
  // ---------- 図 ----------
  const FIG_HEAT = '<svg viewBox="0 0 320 175" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="40" y1="155" x2="305" y2="155" stroke="currentColor"/>' +
    '<line x1="40" y1="155" x2="40" y2="22" stroke="currentColor"/>' +
    '<line x1="40" y1="120" x2="115" y2="120" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
    '<line x1="40" y1="50" x2="220" y2="50" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
    '<polyline points="40,140 55,120 115,120 220,50 290,50" fill="none" stroke="currentColor" class="ac" stroke-width="2.5"/>' +
    '<text x="10" y="124" font-size="12" fill="currentColor">0℃</text>' +
    '<text x="2" y="54" font-size="12" fill="currentColor">100℃</text>' +
    '<text x="46" y="18" font-size="12" fill="currentColor">温度</text>' +
    '<text x="276" y="171" font-size="12" fill="currentColor">時間</text>' +
    '<text x="47" y="149" font-size="13" fill="currentColor">A</text>' +
    '<text x="51" y="112" font-size="13" fill="currentColor">B</text>' +
    '<text x="108" y="112" font-size="13" fill="currentColor">C</text>' +
    '<text x="212" y="42" font-size="13" fill="currentColor">D</text>' +
    '<text x="284" y="42" font-size="13" fill="currentColor">E</text>' +
    '</svg>';

  const FIG_PT = '<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="40" y1="150" x2="305" y2="150" stroke="currentColor"/>' +
    '<line x1="40" y1="150" x2="40" y2="15" stroke="currentColor"/>' +
    '<line x1="40" y1="150" x2="190" y2="30" stroke="currentColor" class="ac" stroke-width="2"/>' +
    '<line x1="40" y1="150" x2="290" y2="75" stroke="currentColor" class="ac" stroke-width="2"/>' +
    '<text x="195" y="33" font-size="14" fill="currentColor">a</text>' +
    '<text x="294" y="78" font-size="14" fill="currentColor">b</text>' +
    '<text x="27" y="165" font-size="13" fill="currentColor">O</text>' +
    '<text x="24" y="22" font-size="13" fill="currentColor">P</text>' +
    '<text x="300" y="166" font-size="13" fill="currentColor">T</text>' +
    '</svg>';

  const FIG_MAXW = '<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="40" y1="150" x2="310" y2="150" stroke="currentColor"/>' +
    '<line x1="40" y1="150" x2="40" y2="20" stroke="currentColor"/>' +
    '<path d="M40,150 C80,150 90,40 120,40 C155,40 170,140 270,148" fill="none" stroke="currentColor" class="ac" stroke-width="2"/>' +
    '<path d="M40,150 C100,150 130,85 170,85 C215,85 240,140 305,147" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>' +
    '<text x="114" y="33" font-size="14" fill="currentColor">A</text>' +
    '<text x="166" y="78" font-size="14" fill="currentColor">B</text>' +
    '<text x="46" y="16" font-size="12" fill="currentColor">分子の数の割合</text>' +
    '<text x="276" y="166" font-size="12" fill="currentColor">速さ</text>' +
    '</svg>';

  const FIG_PVLINE = '<svg viewBox="0 0 320 172" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="40" y1="150" x2="305" y2="150" stroke="currentColor"/>' +
    '<line x1="40" y1="150" x2="40" y2="15" stroke="currentColor"/>' +
    '<line x1="90" y1="70" x2="90" y2="150" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
    '<line x1="40" y1="70" x2="90" y2="70" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
    '<line x1="250" y1="110" x2="250" y2="150" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
    '<line x1="40" y1="110" x2="250" y2="110" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
    '<line x1="90" y1="70" x2="250" y2="110" stroke="currentColor" class="ac" stroke-width="2.5"/>' +
    '<circle cx="90" cy="70" r="3.5" fill="currentColor" class="acf"/>' +
    '<circle cx="250" cy="110" r="3.5" fill="currentColor" class="acf"/>' +
    '<text x="86" y="62" font-size="13" fill="currentColor">A</text>' +
    '<text x="254" y="104" font-size="13" fill="currentColor">B</text>' +
    '<text x="82" y="166" font-size="12" fill="currentColor">V₀</text>' +
    '<text x="238" y="166" font-size="12" fill="currentColor">3V₀</text>' +
    '<text x="16" y="114" font-size="12" fill="currentColor">P₀</text>' +
    '<text x="8" y="74" font-size="12" fill="currentColor">2P₀</text>' +
    '<text x="26" y="20" font-size="13" fill="currentColor">P</text>' +
    '<text x="300" y="166" font-size="13" fill="currentColor">V</text>' +
    '</svg>';

  const FIG_ISO = '<svg viewBox="0 0 320 172" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="40" y1="155" x2="305" y2="155" stroke="currentColor"/>' +
    '<line x1="40" y1="155" x2="40" y2="15" stroke="currentColor"/>' +
    '<path d="M80,40 C120,95 190,112 290,120" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>' +
    '<path d="M80,40 C108,108 175,136 290,145" fill="none" stroke="currentColor" class="ac" stroke-width="2"/>' +
    '<circle cx="80" cy="40" r="3.5" fill="currentColor"/>' +
    '<text x="66" y="36" font-size="13" fill="currentColor">A</text>' +
    '<text x="294" y="122" font-size="14" fill="currentColor">a</text>' +
    '<text x="294" y="148" font-size="14" fill="currentColor">b</text>' +
    '<text x="26" y="20" font-size="13" fill="currentColor">P</text>' +
    '<text x="300" y="170" font-size="13" fill="currentColor">V</text>' +
    '</svg>';

  const FIG_RECT = '<svg viewBox="0 0 320 175" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="40" y1="150" x2="305" y2="150" stroke="currentColor"/>' +
    '<line x1="40" y1="150" x2="40" y2="15" stroke="currentColor"/>' +
    '<line x1="100" y1="110" x2="100" y2="150" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
    '<line x1="220" y1="110" x2="220" y2="150" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
    '<line x1="40" y1="110" x2="100" y2="110" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
    '<line x1="40" y1="50" x2="100" y2="50" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
    '<polygon points="100,110 100,50 220,50 220,110" fill="none" stroke="currentColor" class="ac" stroke-width="2"/>' +
    '<polygon points="100,74 95,86 105,86" fill="currentColor" class="acf"/>' +
    '<polygon points="166,50 154,45 154,55" fill="currentColor" class="acf"/>' +
    '<polygon points="220,86 215,74 225,74" fill="currentColor" class="acf"/>' +
    '<polygon points="154,110 166,105 166,115" fill="currentColor" class="acf"/>' +
    '<text x="86" y="126" font-size="13" fill="currentColor">A</text>' +
    '<text x="86" y="44" font-size="13" fill="currentColor">B</text>' +
    '<text x="224" y="44" font-size="13" fill="currentColor">C</text>' +
    '<text x="224" y="126" font-size="13" fill="currentColor">D</text>' +
    '<text x="92" y="166" font-size="12" fill="currentColor">V₀</text>' +
    '<text x="207" y="166" font-size="12" fill="currentColor">2V₀</text>' +
    '<text x="16" y="114" font-size="12" fill="currentColor">P₀</text>' +
    '<text x="8" y="54" font-size="12" fill="currentColor">2P₀</text>' +
    '<text x="26" y="20" font-size="13" fill="currentColor">P</text>' +
    '<text x="300" y="166" font-size="13" fill="currentColor">V</text>' +
    '</svg>';

  const FIG_VT = '<svg viewBox="0 0 320 172" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="40" y1="150" x2="305" y2="150" stroke="currentColor"/>' +
    '<line x1="40" y1="150" x2="40" y2="15" stroke="currentColor"/>' +
    '<line x1="40" y1="150" x2="100" y2="120" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
    '<polygon points="100,120 220,60 220,120" fill="none" stroke="currentColor" class="ac" stroke-width="2"/>' +
    '<polygon points="165,87 157,97 152,88" fill="currentColor" class="acf"/>' +
    '<polygon points="220,96 215,84 225,84" fill="currentColor" class="acf"/>' +
    '<polygon points="154,120 166,115 166,125" fill="currentColor" class="acf"/>' +
    '<text x="88" y="137" font-size="13" fill="currentColor">A</text>' +
    '<text x="224" y="56" font-size="13" fill="currentColor">B</text>' +
    '<text x="226" y="136" font-size="13" fill="currentColor">C</text>' +
    '<text x="27" y="165" font-size="13" fill="currentColor">O</text>' +
    '<text x="24" y="22" font-size="13" fill="currentColor">V</text>' +
    '<text x="300" y="166" font-size="13" fill="currentColor">T</text>' +
    '</svg>';

  const FIG_BOX = '<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="90" y="20" width="130" height="130" fill="none" stroke="currentColor"/>' +
    '<line x1="220" y1="20" x2="220" y2="150" stroke="currentColor" class="ac" stroke-width="4"/>' +
    '<circle cx="140" cy="85" r="6" fill="currentColor"/>' +
    '<line x1="146" y1="85" x2="190" y2="85" stroke="currentColor" class="ac" stroke-width="2"/>' +
    '<polygon points="198,85 188,80 188,90" fill="currentColor" class="acf"/>' +
    '<text x="160" y="77" font-size="13" fill="currentColor">vₓ</text>' +
    '<text x="228" y="90" font-size="13" fill="currentColor">壁S</text>' +
    '<text x="151" y="166" font-size="13" fill="currentColor">L</text>' +
    '<text x="98" y="38" font-size="12" fill="currentColor">m, N個</text>' +
    '</svg>';

  const FIG_SPRING = '<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="30" y1="30" x2="300" y2="30" stroke="currentColor" stroke-width="2"/>' +
    '<line x1="30" y1="110" x2="300" y2="110" stroke="currentColor" stroke-width="2"/>' +
    '<line x1="30" y1="30" x2="30" y2="110" stroke="currentColor" stroke-width="2"/>' +
    '<line x1="300" y1="30" x2="300" y2="110" stroke="currentColor" stroke-width="2"/>' +
    '<rect x="140" y="30" width="12" height="80" fill="currentColor" class="acf"/>' +
    '<polyline points="152,70 170,70 178,56 192,84 206,56 220,84 234,56 248,84 262,56 270,70 300,70" fill="none" stroke="currentColor" class="ac" stroke-width="2"/>' +
    '<text x="62" y="66" font-size="13" fill="currentColor">気体</text>' +
    '<text x="58" y="84" font-size="12" fill="currentColor">n mol</text>' +
    '<text x="214" y="49" font-size="13" fill="currentColor">k</text>' +
    '<text x="254" y="102" font-size="12" fill="currentColor">真空</text>' +
    '<line x1="30" y1="124" x2="140" y2="124" stroke="currentColor" class="mu"/>' +
    '<line x1="30" y1="118" x2="30" y2="130" stroke="currentColor" class="mu"/>' +
    '<line x1="140" y1="118" x2="140" y2="130" stroke="currentColor" class="mu"/>' +
    '<text x="81" y="143" font-size="13" fill="currentColor">ℓ</text>' +
    '<text x="160" y="22" font-size="12" fill="currentColor">断面積 S</text>' +
    '</svg>';

  const SG = ['正', '負', '0'];

  return {
    id: 'thermo', name: '熱力学', title: '熱力学ラボ',
    units: [
      { id: 't-heat', name: '熱量と比熱' },
      { id: 't-gas', name: '気体の状態方程式' },
      { id: 't-kin', name: '気体分子運動論' },
      { id: 't-first', name: '熱力学第一法則' },
      { id: 't-proc', name: '定積・定圧・等温・断熱' },
      { id: 't-cycle', name: '熱サイクルと熱効率' }
    ],
    special: { name: '符号ジャッジ', sub: 'Q・W・ΔU の正負' },

    q: [
      // ===== t-heat 熱量と比熱 =====
      { id: 'thermo-001', u: 't-heat', k: '暗記',
        q: '比熱 $c$ [J/(g·K)] の物体 $m$ [g] の温度を $\\Delta T$ [K] 上げるのに必要な熱量 $Q$ は？',
        c: ['$mc\\Delta T$', '$\\dfrac{c\\Delta T}{m}$', '$\\dfrac{m\\Delta T}{c}$', '$\\dfrac{mc}{\\Delta T}$'],
        e: '比熱は「1 g を 1 K 上げるのに必要な熱量」。$Q=mc\\Delta T$。' },
      { id: 'thermo-002', u: 't-heat', k: '暗記',
        q: '比熱 $c$ の物質でできた質量 $m$ の物体の熱容量 $C$ は？',
        c: ['$mc$', '$\\dfrac{c}{m}$', '$\\dfrac{m}{c}$', '$m+c$'],
        e: '熱容量は「物体全体を 1 K 上げるのに必要な熱量」なので $C=mc$（単位 J/K）。' },
      { id: 'thermo-003', u: 't-heat', k: '暗算',
        q: '水 $200$ g を $20$ ℃ から $70$ ℃ まで温めるのに必要な熱量は？（水の比熱 $4.2$ J/(g·K)）',
        c: ['$4.2\\times10^{4}$ J', '$5.9\\times10^{4}$ J', '$1.7\\times10^{4}$ J', '$4.2\\times10^{3}$ J'],
        e: '$Q=mc\\Delta T=200\\times4.2\\times50=4.2\\times10^4$ J。温度は「差」を使う。',
        h: '温度変化は $50$ K' },
      { id: 'thermo-004', u: 't-heat', k: '思考', t: ['dim'],
        q: '質量 $m_1$・比熱 $c_1$・温度 $T_1$ の物体と、質量 $m_2$・比熱 $c_2$・温度 $T_2$ の液体を断熱容器内で接触させた。熱平衡後の温度として正しいのは？',
        c: ['$\\dfrac{m_1c_1T_1+m_2c_2T_2}{m_1c_1+m_2c_2}$', '$\\dfrac{m_1T_1+m_2T_2}{m_1+m_2}$', '$\\dfrac{c_1T_1+c_2T_2}{c_1+c_2}$', '$\\dfrac{m_1c_1T_2+m_2c_2T_1}{m_1c_1+m_2c_2}$'],
        e: '極限で検算：$m_2\\to0$ でも $c_2\\to0$ でも（液体が熱を蓄えない）温度は $T_1$ になるはず。これを満たすのは熱容量 $mc$ で重み付けした平均だけ。4番目は $m_2\\to0$ で $T_2$ になり誤り。',
        h: '$m_2\\to0$ や $c_2\\to0$ のとき答えはどうなるべき？' },
      { id: 'thermo-005', u: 't-heat', k: '暗記',
        q: '1 g の固体を、同じ温度の液体に変えるのに必要な熱量を何というか？',
        c: ['融解熱', '蒸発熱', '比熱', '熱容量'],
        e: '状態変化に使われる熱（潜熱）のうち、固体→液体が融解熱、液体→気体が蒸発熱。' },
      { id: 'thermo-006', u: 't-heat', k: '思考', fig: FIG_HEAT,
        q: '一定の割合で熱を加え続けた氷（はじめ $-20$ ℃）の温度と時間の関係が図のようになった。区間 BC で温度が変わらないのはなぜか？',
        c: ['加えた熱が融解（状態変化）に使われるから', 'その区間では比熱が 0 になるから', '加えた熱がすべて外へ逃げるから', '分子の運動エネルギーが急に増えるから'],
        e: 'BC は 0 ℃ での融解、DE は 100 ℃ での沸騰。加えた熱は分子間の結びつきを切るのに使われ（潜熱）、温度は上がらない。' },
      { id: 'thermo-007', u: 't-heat', k: '思考', fig: FIG_HEAT,
        q: '図の加熱曲線で、区間 AB（氷）の傾きは区間 CD（水）の傾きの約2倍である。氷と水の質量は等しい。氷の比熱は水の比熱の何倍か？',
        c: ['$\\dfrac12$ 倍', '$2$ 倍', '$\\dfrac14$ 倍', '$1$ 倍'],
        e: '加熱の割合（仕事率）を $P$ とすると $\\dfrac{\\Delta T}{\\Delta t}=\\dfrac{P}{mc}$。傾きが2倍なら比熱は $\\dfrac12$ 倍（実際、氷は約 $2.1$、水は $4.2$ J/(g·K)）。',
        h: '同じ時間に同じ熱量が入る。$Q=mc\\Delta T$ で $Q$ が同じなら？' },
      { id: 'thermo-008', u: 't-heat', k: '暗算',
        q: '比熱 $0.42$ J/(g·K) の金属 $200$ g（$80$ ℃）を、$20$ ℃ の水 $100$ g（比熱 $4.2$ J/(g·K)）に入れた。熱は外に逃げないとする。熱平衡後の温度は？',
        c: ['$30$ ℃', '$50$ ℃', '$60$ ℃', '$70$ ℃'],
        e: '熱容量は金属 $84$ J/K、水 $420$ J/K（$1:5$）。$84(80-T)=420(T-20)$ より $T=30$ ℃。',
        h: '熱容量 $mc$ の比を先に出す' },
      { id: 'thermo-009', u: 't-heat', k: '思考',
        q: '断熱容器内で、熱容量 $C$・温度 $2T_0$ の物体 A と、熱容量 $2C$・温度 $T_0$ の物体 B を接触させた。熱平衡後の温度は？',
        c: ['$\\dfrac43T_0$', '$\\dfrac32T_0$', '$\\dfrac53T_0$', '$T_0$'],
        e: 'A が失った熱＝B が得た熱：$C(2T_0-T)=2C(T-T_0)$ より $T=\\dfrac43T_0$。熱容量の大きい B の温度に近づく。' },

      // ===== t-gas 気体の状態方程式 =====
      { id: 'thermo-010', u: 't-gas', k: '暗記',
        q: '物質量 $n$、圧力 $P$、体積 $V$、絶対温度 $T$ の理想気体の状態方程式は？（$R$：気体定数）',
        c: ['$PV=nRT$', '$P=nRTV$', '$PV=\\dfrac{RT}{n}$', '$PT=nRV$'],
        e: '$PV=nRT$。$R=8.3$ J/(mol·K)。' },
      { id: 'thermo-011', u: 't-gas', k: '暗記',
        q: '一定量の理想気体で、状態が変わっても常に一定に保たれる量は？',
        c: ['$\\dfrac{PV}{T}$', '$PVT$', '$\\dfrac{PT}{V}$', '$\\dfrac{VT}{P}$'],
        e: 'ボイル・シャルルの法則。$PV=nRT$ で $n$ 一定なら $\\dfrac{PV}{T}=nR$ が一定。' },
      { id: 'thermo-012', u: 't-gas', k: '暗算',
        q: '圧力 $1.0\\times10^5$ Pa、温度 $27$ ℃ の気体を、体積を一定に保って $127$ ℃ にした。圧力は？',
        c: ['$1.3\\times10^{5}$ Pa', '$4.7\\times10^{5}$ Pa', '$7.5\\times10^{4}$ Pa', '$2.0\\times10^{5}$ Pa'],
        e: '定積では $P\\propto T$（絶対温度）。$300$ K → $400$ K なので $\\dfrac43$ 倍で $1.3\\times10^5$ Pa。℃ のまま比をとると誤り。',
        h: '℃ を K に直す' },
      { id: 'thermo-013', u: 't-gas', k: '思考',
        q: '体積 $V$・圧力 $P$ の気体が入った容器 A と、体積 $2V$・圧力 $2P$ の同種の気体が入った容器 B を細管でつないだ。温度は両方とも等しく一定に保つ。全体の圧力は？',
        c: ['$\\dfrac53P$', '$\\dfrac32P$', '$3P$', '$P$'],
        e: '温度一定なら $PV$ の和（物質量に比例）が保存：$PV+2P\\cdot2V=P_1\\cdot3V$ より $P_1=\\dfrac53P$。' },
      { id: 'thermo-014', u: 't-gas', k: '思考',
        q: 'なめらかに動くピストンで仕切られた容器の左室に $n$ mol、右室に $2n$ mol の理想気体が入っている。両室の温度は等しい。ピストンが静止したとき、左室の体積は全体積 $V_0$ の何倍か？',
        c: ['$\\dfrac13$ 倍', '$\\dfrac12$ 倍', '$\\dfrac23$ 倍', '$\\dfrac14$ 倍'],
        e: '静止 → 両室の圧力が等しい。$P$・$T$ が同じなら $V\\propto n$ なので $V_{\\text{左}}:V_{\\text{右}}=1:2$。' },
      { id: 'thermo-015', u: 't-gas', k: '思考', fig: FIG_PT,
        q: '同じ物質量の理想気体を、それぞれ体積一定で変化させたときの $P$-$T$ グラフが直線 a、b になった（a の方が傾きが大きい）。体積が大きいのはどちらか？',
        c: ['b', 'a', 'どちらも同じ', 'このグラフからは決まらない'],
        e: '$P=\\dfrac{nR}{V}T$ より傾きは $\\dfrac{nR}{V}$。傾きが小さい b の方が体積が大きい。' },
      { id: 'thermo-016', u: 't-gas', k: '暗算',
        q: '$1.0$ mol の理想気体が $27$ ℃、$1.0\\times10^5$ Pa のとき、体積は？（$R=8.3$ J/(mol·K)）',
        c: ['$2.5\\times10^{-2}$ m³', '$2.5\\times10^{-5}$ m³', '$2.2\\times10^{-3}$ m³', '$25$ m³'],
        e: '$V=\\dfrac{nRT}{P}=\\dfrac{1.0\\times8.3\\times300}{1.0\\times10^5}\\approx2.5\\times10^{-2}$ m³（約 25 L）。',
        h: '$T=300$ K' },
      { id: 'thermo-017', u: 't-gas', k: '思考', t: ['dim'],
        q: 'モル質量 $M$ [kg/mol] の理想気体が圧力 $P$、絶対温度 $T$ のとき、密度 $\\rho$ として正しいのは？',
        c: ['$\\dfrac{PM}{RT}$', '$\\dfrac{RT}{PM}$', '$\\dfrac{PRT}{M}$', '$\\dfrac{M}{PRT}$'],
        e: '次元で検算：$\\dfrac{P}{RT}=\\dfrac{n}{V}$ は mol/m³、これに kg/mol を掛けると kg/m³。また $P$ を大きくすると圧縮されて密度は増えるはず。' },
      { id: 'thermo-018', u: 't-gas', k: '暗記',
        q: 'セルシウス温度 $t$ [℃] と絶対温度 $T$ [K] の関係は？',
        c: ['$T=t+273$', '$T=t-273$', '$T=273t$', '$T=\\dfrac{t}{273}$'],
        e: '$0$ ℃ $=273$ K。状態方程式やボイル・シャルルの法則では必ず絶対温度を使う。' },
      { id: 'thermo-019', u: 't-gas', k: '思考',
        q: '体積がともに $V$ の容器 A、B を細管でつなぎ、全体に $n$ mol の理想気体を入れた。A を温度 $T$、B を温度 $2T$ に保つと、A にある気体の物質量は？',
        c: ['$\\dfrac23n$', '$\\dfrac13n$', '$\\dfrac12n$', '$\\dfrac34n$'],
        e: 'つながっているので圧力は等しい。$\\dfrac{n_ART}{V}=\\dfrac{n_B\\cdot R\\cdot2T}{V}$ より $n_A=2n_B$、よって $n_A=\\dfrac23n$。冷たい側に多く集まる。' },

      // ===== t-kin 気体分子運動論 =====
      { id: 'thermo-020', u: 't-kin', k: '暗記',
        q: '$n$ mol の単原子分子理想気体の内部エネルギー $U$ は？（$T$：絶対温度）',
        c: ['$\\dfrac32nRT$', '$\\dfrac12nRT$', '$\\dfrac52nRT$', '$3nRT$'],
        e: '分子1個の平均運動エネルギー $\\dfrac32kT$ に分子数 $nN_A$ を掛けて $U=\\dfrac32nRT$。' },
      { id: 'thermo-021', u: 't-kin', k: '暗記',
        q: '温度 $T$ の理想気体で、分子1個の並進運動エネルギーの平均は？（$k$：ボルツマン定数）',
        c: ['$\\dfrac32kT$', '$\\dfrac12kT$', '$kT$', '$3kT$'],
        e: '$\\dfrac12m\\overline{v^2}=\\dfrac32kT$。$x$, $y$, $z$ の各方向に $\\dfrac12kT$ ずつ。' },
      { id: 'thermo-022', u: 't-kin', k: '思考', t: ['dim'],
        q: 'モル質量 $M$ [kg/mol]、絶対温度 $T$ の理想気体の二乗平均速度 $\\sqrt{\\overline{v^2}}$ として正しいのは？',
        c: ['$\\sqrt{\\dfrac{3RT}{M}}$', '$\\sqrt{\\dfrac{3M}{RT}}$', '$\\dfrac{3RT}{M}$', '$\\sqrt{\\dfrac{3MT}{R}}$'],
        e: '次元で検算：$RT$ は J/mol、$M$ は kg/mol なので $\\dfrac{RT}{M}$ は J/kg $=$ (m/s)²。平方根をとって m/s。$T$ が上がると速くなる向きも確認。' },
      { id: 'thermo-023', u: 't-kin', k: '暗算',
        q: '温度 $300$ K のヘリウム（モル質量 $4.0$ g/mol）の二乗平均速度はおよそ？（$R=8.3$ J/(mol·K)）',
        c: ['$1.4\\times10^{3}$ m/s', '$43$ m/s', '$7.9\\times10^{2}$ m/s', '$1.9\\times10^{6}$ m/s'],
        e: '$\\sqrt{\\dfrac{3\\times8.3\\times300}{4.0\\times10^{-3}}}=\\sqrt{1.87\\times10^6}\\approx1.4\\times10^3$ m/s。g/mol を kg/mol に直すのを忘れない。',
        h: '$M=4.0\\times10^{-3}$ kg/mol' },
      { id: 'thermo-024', u: 't-kin', k: '思考',
        q: '理想気体の絶対温度を2倍にすると、分子の二乗平均速度は何倍になるか？',
        c: ['$\\sqrt2$ 倍', '$2$ 倍', '$4$ 倍', '変わらない'],
        e: '$\\overline{v^2}\\propto T$ なので $\\sqrt{\\overline{v^2}}\\propto\\sqrt T$。' },
      { id: 'thermo-025', u: 't-kin', k: '思考',
        q: '同じ温度のヘリウム（分子量 4）と酸素（分子量 32）。二乗平均速度の比（He / O₂）は？',
        c: ['$2\\sqrt2$', '$8$', '$\\dfrac{1}{2\\sqrt2}$', '$1$'],
        e: '同温度なら分子1個の平均運動エネルギーが等しいので $\\overline{v^2}\\propto\\dfrac1M$。$\\sqrt{\\dfrac{32}{4}}=2\\sqrt2$。' },
      { id: 'thermo-026', u: 't-kin', k: '思考',
        q: '質量 $m$ の分子が、$x$ 軸に垂直な壁に速度の $x$ 成分 $v_x$ で当たり、弾性衝突した。1回の衝突で壁が受ける力積の大きさは？',
        c: ['$2mv_x$', '$mv_x$', '$\\dfrac12mv_x$', '$0$'],
        e: '分子の運動量は $mv_x\\to-mv_x$ と変化し、その大きさは $2mv_x$。作用・反作用で壁は同じ大きさの力積を受ける。' },
      { id: 'thermo-027', u: 't-kin', k: '思考', fig: FIG_MAXW,
        q: 'ある気体の分子の速さの分布を、温度 $T_A$ と $T_B$ で測ったら図の曲線 A（実線）、B（破線）になった。温度が高いのは？',
        c: ['$T_B$', '$T_A$', '同じ', '図からは決まらない'],
        e: '温度が高いほど速い分子が増え、分布の山は速い側へ移って低く広がる（曲線の下の面積＝全体の割合は同じ）。' },
      { id: 'thermo-028', u: 't-kin', k: '思考', t: ['dim'],
        q: '体積 $V$ の容器に質量 $m$ の分子が $N$ 個ある。気体の圧力 $P$ として正しいのは？',
        c: ['$\\dfrac{Nm\\overline{v^2}}{3V}$', '$\\dfrac{Nm\\overline{v^2}}{3V^2}$', '$\\dfrac{Nm\\sqrt{\\overline{v^2}}}{3V}$', '$3Nm\\overline{v^2}V$'],
        e: '次元で検算：$m\\overline{v^2}$ はエネルギー（J）、圧力は N/m² $=$ J/m³。よって「エネルギー÷体積」の形。係数 $\\dfrac13$ は3方向に均等に分かれることから。' },
      { id: 'thermo-029', u: 't-kin', k: '暗記',
        q: 'ボルツマン定数 $k$ を気体定数 $R$ とアボガドロ定数 $N_A$ で表すと？',
        c: ['$k=\\dfrac{R}{N_A}$', '$k=RN_A$', '$k=\\dfrac{N_A}{R}$', '$k=R+N_A$'],
        e: '$k$ は「分子1個あたりの気体定数」。$k=\\dfrac{R}{N_A}\\approx1.38\\times10^{-23}$ J/K。' },

      // ===== t-first 熱力学第一法則 =====
      { id: 'thermo-030', u: 't-first', k: '暗記',
        q: '気体が吸収した熱量を $Q$、気体が外部にした仕事を $W$ とする。内部エネルギーの変化 $\\Delta U$ は？',
        c: ['$\\Delta U=Q-W$', '$\\Delta U=Q+W$', '$\\Delta U=W-Q$', '$\\Delta U=-Q-W$'],
        e: '熱力学第一法則。外部から「された」仕事 $w$ を使う流儀なら $\\Delta U=Q+w$。問題ごとにどちらの定義かを必ず確認する。' },
      { id: 'thermo-031', u: 't-first', k: '暗記',
        q: '圧力 $P$ を一定に保ったまま、気体の体積が $\\Delta V$ だけ増えた。気体が外部にした仕事は？',
        c: ['$P\\Delta V$', '$\\dfrac{\\Delta V}{P}$', '$-P\\Delta V$', '$0$'],
        e: '仕事＝力×距離 $=PS\\times\\Delta x=P\\Delta V$。P-V 図ではグラフの下の面積。' },
      { id: 'thermo-032', u: 't-first', k: '暗算',
        q: '気体が $500$ J の熱を吸収し、外部に $200$ J の仕事をした。内部エネルギーの変化は？',
        c: ['$+300$ J', '$+700$ J', '$-300$ J', '$-700$ J'],
        e: '$\\Delta U=Q-W=500-200=+300$ J。' },
      { id: 'thermo-033', u: 't-first', k: '思考',
        q: '断熱容器の片側に理想気体、もう片側を真空にし、仕切りを外して気体を真空中に広がらせた（断熱自由膨張）。気体の温度はどうなるか？',
        c: ['変わらない', '下がる', '上がる', '膨張の速さによる'],
        e: '真空中への膨張なので押す相手がなく $W=0$、断熱で $Q=0$。よって $\\Delta U=0$ で、理想気体の温度は変わらない。' },
      { id: 'thermo-034', u: 't-first', k: '暗算',
        q: '気体が外部から $300$ J の仕事をされ、同時に $100$ J の熱を放出した。内部エネルギーの変化は？',
        c: ['$+200$ J', '$-200$ J', '$+400$ J', '$-400$ J'],
        e: '気体が吸収した熱 $Q=-100$ J、気体が外部にした仕事 $W=-300$ J。$\\Delta U=Q-W=-100+300=+200$ J。' },
      { id: 'thermo-035', u: 't-first', k: '思考', fig: FIG_PVLINE,
        q: '理想気体を図の直線に沿って状態 A（体積 $V_0$、圧力 $2P_0$）から状態 B（体積 $3V_0$、圧力 $P_0$）へ変化させた。気体が外部にした仕事は？',
        c: ['$3P_0V_0$', '$2P_0V_0$', '$4P_0V_0$', '$6P_0V_0$'],
        e: '仕事は P-V 図でグラフと $V$ 軸の間の面積。台形 $\\dfrac{(2P_0+P_0)\\times2V_0}{2}=3P_0V_0$。' },
      { id: 'thermo-036', u: 't-first', k: '暗記',
        q: '次のうち、始めの状態と終わりの状態だけで決まり、途中の経路によらないものは？',
        c: ['内部エネルギーの変化 $\\Delta U$', '気体が吸収した熱量 $Q$', '気体が外部にした仕事 $W$', '$Q$ と $W$ の和'],
        e: '内部エネルギーは状態量（理想気体なら $T$ だけで決まる）。$Q$ と $W$ は経路で変わるが、その差 $Q-W$ は経路によらない。' },
      { id: 'thermo-037', u: 't-first', k: '思考', t: ['dim'],
        q: '大気圧 $P_0$ の中で、断面積 $S$ のなめらかなピストンが、縮み $x$ のばね（ばね定数 $k$）に気体側へ押されて静止している。気体の圧力として正しいのは？（ピストンの質量は無視）',
        c: ['$P_0+\\dfrac{kx}{S}$', '$P_0+kxS$', '$P_0+kx$', '$P_0-\\dfrac{kx}{S}$'],
        e: '次元で検算：$P_0$ に足せるのは圧力（N/m²）だけなので $\\dfrac{kx}{S}$。ばねは気体を押す向きなので気体の圧力は大気圧より大きい：$PS=P_0S+kx$。' },
      { id: 'thermo-038', u: 't-first', k: '思考', t: ['sp'], fixed: true, a: 2,
        q: '理想気体の断熱自由膨張（真空中への膨張）で、気体の内部エネルギーの変化 $\\Delta U$ の符号は？',
        c: SG,
        e: '$Q=0$（断熱）、$W=0$（真空を押さない）なので $\\Delta U=Q-W=0$。' },
      { id: 'thermo-039', u: 't-first', k: '思考', t: ['sp'], fixed: true, a: 0,
        q: 'ばねでつながれたピストンを持つシリンダー内の気体をゆっくり加熱したら、ばねを縮めながら体積も圧力も増加した。気体が吸収した熱量 $Q$ の符号は？（$\\Delta U=Q-W$、$W$ は気体が外部にした仕事）',
        c: SG,
        e: '$P$ も $V$ も増えたので $T\\propto PV$ が上がり $\\Delta U>0$。膨張したので $W>0$。$Q=\\Delta U+W>0$。' },
      { id: 'thermo-040', u: 't-first', k: '思考', t: ['sp'], fixed: true, a: 0,
        q: '理想気体を断熱的にゆっくり圧縮した。気体の内部エネルギーの変化 $\\Delta U$ の符号は？',
        c: SG,
        e: '$Q=0$、圧縮なので気体が外部にした仕事 $W<0$。$\\Delta U=Q-W=-W>0$ で温度が上がる。' },

      // ===== t-proc 定積・定圧・等温・断熱 =====
      { id: 'thermo-041', u: 't-proc', k: '暗記',
        q: '単原子分子理想気体の定積モル比熱 $C_V$ は？',
        c: ['$\\dfrac32R$', '$\\dfrac52R$', '$R$', '$3R$'],
        e: '定積では $Q=\\Delta U=\\dfrac32nR\\Delta T$ なので $C_V=\\dfrac32R$。' },
      { id: 'thermo-042', u: 't-proc', k: '暗記',
        q: '理想気体の定圧モル比熱 $C_P$ と定積モル比熱 $C_V$ の関係（マイヤーの関係）は？',
        c: ['$C_P=C_V+R$', '$C_P=C_V-R$', '$C_P=RC_V$', '$C_P=\\dfrac{C_V}{R}$'],
        e: '定圧では膨張で外部に $nR\\Delta T$ の仕事をする分、余分に熱が要る。' },
      { id: 'thermo-043', u: 't-proc', k: '暗記',
        q: '単原子分子理想気体の比熱比 $\\gamma=\\dfrac{C_P}{C_V}$ は？',
        c: ['$\\dfrac53$', '$\\dfrac35$', '$\\dfrac75$', '$\\dfrac32$'],
        e: '$C_V=\\dfrac32R$、$C_P=\\dfrac52R$ より $\\gamma=\\dfrac53$（二原子分子なら $\\dfrac75$）。' },
      { id: 'thermo-044', u: 't-proc', k: '思考',
        q: '単原子分子理想気体を圧力一定で加熱した。吸収した熱量のうち、外部への仕事になった割合は？',
        c: ['$\\dfrac25$', '$\\dfrac35$', '$\\dfrac23$', '$1$'],
        e: '$W=nR\\Delta T$、$Q=\\dfrac52nR\\Delta T$ より $\\dfrac{W}{Q}=\\dfrac25$。残り $\\dfrac35$ は内部エネルギーの増加に。' },
      { id: 'thermo-045', u: 't-proc', k: '暗算',
        q: '単原子分子理想気体 $2.0$ mol を体積一定で加熱し、温度を $10$ K 上げた。吸収した熱量は？（$R=8.3$ J/(mol·K)）',
        c: ['$2.5\\times10^{2}$ J', '$4.2\\times10^{2}$ J', '$1.7\\times10^{2}$ J', '$0$ J'],
        e: '定積なので $Q=nC_V\\Delta T=2.0\\times\\dfrac32\\times8.3\\times10\\approx2.5\\times10^2$ J。',
        h: '定積モル比熱は $\\dfrac32R$' },
      { id: 'thermo-046', u: 't-proc', k: '思考', fig: FIG_ISO,
        q: '同じ状態 A から理想気体を膨張させた。一方は等温変化、他方は断熱変化で、図の曲線 a、b になった。断熱変化を表すのはどちらか？',
        c: ['b', 'a', 'どちらでもありうる', '図からは決まらない'],
        e: '断熱膨張では外部に仕事をした分だけ温度が下がるので、同じ体積でも等温より圧力が低い。断熱線（$PV^\\gamma$ 一定）は等温線（$PV$ 一定）より傾きが急。' },
      { id: 'thermo-047', u: 't-proc', k: '思考', t: ['dim'],
        q: '比熱比 $\\gamma$ の理想気体を断熱的にゆっくり変化させ、体積を $V_1$ から $V_2$ にした。はじめの温度を $T_1$ とすると、後の温度 $T_2$ として正しいのは？',
        c: ['$T_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma-1}$', '$T_1\\left(\\dfrac{V_2}{V_1}\\right)^{\\gamma-1}$', '$T_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma}$', '$T_1\\dfrac{V_1}{V_2}$'],
        e: '極限で検算：① 膨張（$V_2>V_1$）で温度は下がるはず → 2番目は誤り。② $\\gamma\\to1$（$C_V$ が非常に大きい気体）では仕事をしても温度はほぼ変わらない → 3・4番目は誤り。$TV^{\\gamma-1}=$ 一定。',
        h: '$\\gamma\\to1$ のとき $T_2$ はどうなるべき？' },
      { id: 'thermo-048', u: 't-proc', k: '思考', t: ['dim'],
        q: '$n$ mol の理想気体を温度 $T$ に保って、体積を $V_1$ から $V_2$ まで変化させた。気体が外部にした仕事として正しいのは？（$\\log$ は自然対数）',
        c: ['$nRT\\log\\dfrac{V_2}{V_1}$', '$nRT\\log\\dfrac{V_1}{V_2}$', '$nRT(V_2-V_1)$', '$nR\\log\\dfrac{V_2}{V_1}$'],
        e: '次元：$nRT$ がエネルギーなので、残りは無次元でなければならない（3・4番目は誤り）。符号：膨張（$V_2>V_1$）で $W>0$ になるのは1番目。$W=\\displaystyle\\int P\\,dV=nRT\\log\\dfrac{V_2}{V_1}$。' },
      { id: 'thermo-049', u: 't-proc', k: '思考',
        q: '理想気体を断熱的に圧縮すると温度が上がる。その理由として正しいのは？',
        c: ['外部からされた仕事の分だけ内部エネルギーが増えるから', '外部から熱が流れ込むから', '分子の数が増えるから', '圧力が下がるから'],
        e: '断熱なので $Q=0$、$\\Delta U=-W>0$。ミクロには、近づいてくるピストンに当たった分子が速くなって跳ね返る。' },
      { id: 'thermo-050', u: 't-proc', k: '思考',
        q: '理想気体の定圧モル比熱が定積モル比熱より大きい理由は？',
        c: ['定圧では膨張して外部に仕事をする分、余分に熱が必要だから', '定圧では分子の運動エネルギーが余分に増えるから', '定積では熱が外へ逃げるから', '定圧では分子数が増えるから'],
        e: '同じ $\\Delta T$ なら $\\Delta U$ は同じ。定圧ではさらに $W=nR\\Delta T$ の仕事をするので $C_P=C_V+R$。' },
      { id: 'thermo-051', u: 't-proc', k: '思考', t: ['sp'], fixed: true, a: 0,
        q: '理想気体を等温で膨張させた。気体が吸収した熱量 $Q$ の符号は？（$\\Delta U=Q-W$、$W$ は気体が外部にした仕事）',
        c: SG,
        e: '等温なので $\\Delta U=0$。膨張で $W>0$ なので $Q=W>0$。' },
      { id: 'thermo-052', u: 't-proc', k: '暗記', t: ['sp'], fixed: true, a: 2,
        q: '理想気体を等温で膨張させた。内部エネルギーの変化 $\\Delta U$ の符号は？',
        c: SG,
        e: '理想気体の内部エネルギーは温度だけで決まる。等温なら $\\Delta U=0$。' },
      { id: 'thermo-053', u: 't-proc', k: '暗記', t: ['sp'], fixed: true, a: 1,
        q: '理想気体を断熱的に圧縮した。気体が外部にした仕事 $W$ の符号は？',
        c: SG,
        e: '体積が減る（圧縮）とき、気体が外部にした仕事は負（外部から正の仕事をされる）。' },
      { id: 'thermo-054', u: 't-proc', k: '思考', t: ['sp'], fixed: true, a: 1,
        q: '理想気体を断熱的に膨張させた。内部エネルギーの変化 $\\Delta U$ の符号は？',
        c: SG,
        e: '$Q=0$、膨張で $W>0$。$\\Delta U=-W<0$ で温度が下がる。' },
      { id: 'thermo-055', u: 't-proc', k: '暗記', t: ['sp'], fixed: true, a: 2,
        q: '理想気体を体積一定のまま冷却した。気体が外部にした仕事 $W$ の符号は？',
        c: SG,
        e: '体積が変わらなければ $W=0$。放出した熱はすべて内部エネルギーの減少分。' },
      { id: 'thermo-056', u: 't-proc', k: '思考', t: ['sp'], fixed: true, a: 1,
        q: '理想気体を圧力一定のまま冷却したところ、体積が減少した。気体が吸収した熱量 $Q$ の符号は？（$\\Delta U=Q-W$、$W$ は気体が外部にした仕事）',
        c: SG,
        e: '温度が下がるので $\\Delta U<0$、圧縮なので $W<0$。$Q=\\Delta U+W<0$（$Q=nC_P\\Delta T<0$ でも確認できる）。' },
      { id: 'thermo-057', u: 't-proc', k: '思考', t: ['sp'], fixed: true, a: 0,
        q: '理想気体を圧力一定のまま膨張させた。内部エネルギーの変化 $\\Delta U$ の符号は？',
        c: SG,
        e: '$P$ 一定で $V$ 増加 → $T\\propto PV$ が上昇するので $\\Delta U>0$。' },
      { id: 'thermo-058', u: 't-proc', k: '思考', t: ['sp'], fixed: true, a: 1,
        q: '理想気体を等温で圧縮した。気体が吸収した熱量 $Q$ の符号は？（$\\Delta U=Q-W$、$W$ は気体が外部にした仕事）',
        c: SG,
        e: '$\\Delta U=0$、$W<0$ なので $Q=W<0$。圧縮でされた仕事と同じだけ熱を放出する。' },

      // ===== t-cycle 熱サイクルと熱効率 =====
      { id: 'thermo-059', u: 't-cycle', k: '暗記',
        q: '熱機関が1サイクルで高温熱源から熱 $Q_{\\text{in}}$ を吸収し、外部に正味の仕事 $W$ をした。熱効率 $e$ は？',
        c: ['$\\dfrac{W}{Q_{\\text{in}}}$', '$\\dfrac{Q_{\\text{in}}}{W}$', '$\\dfrac{W}{Q_{\\text{in}}+W}$', '$1-\\dfrac{W}{Q_{\\text{in}}}$'],
        e: '$e=\\dfrac{W}{Q_{\\text{in}}}=1-\\dfrac{Q_{\\text{out}}}{Q_{\\text{in}}}$。吸収した熱（入れた分）を分母にする。' },
      { id: 'thermo-060', u: 't-cycle', k: '暗算',
        q: '熱機関が1サイクルで $1000$ J の熱を吸収し、$700$ J の熱を放出した。熱効率は？',
        c: ['$0.30$', '$0.70$', '$0.43$', '$1.4$'],
        e: '$W=1000-700=300$ J、$e=\\dfrac{300}{1000}=0.30$。' },
      { id: 'thermo-061', u: 't-cycle', k: '思考', fig: FIG_RECT,
        q: '理想気体に図の A→B→C→D→A のサイクルを行わせた（A：体積 $V_0$・圧力 $P_0$、C：体積 $2V_0$・圧力 $2P_0$）。1サイクルで気体が外部にした正味の仕事は？',
        c: ['$P_0V_0$', '$2P_0V_0$', '$3P_0V_0$', '$0$'],
        e: '正味の仕事＝サイクルが囲む面積 $=(2P_0-P_0)(2V_0-V_0)=P_0V_0$。右回りなので正。' },
      { id: 'thermo-062', u: 't-cycle', k: '暗算', fig: FIG_RECT,
        q: '図のサイクル（A：体積 $V_0$・圧力 $P_0$、C：体積 $2V_0$・圧力 $2P_0$）を単原子分子理想気体で行う。熱効率は？',
        c: ['$\\dfrac{2}{13}$', '$\\dfrac15$', '$\\dfrac29$', '$\\dfrac12$'],
        e: '吸熱は A→B（定積）$\\dfrac32V_0(2P_0-P_0)=\\dfrac32P_0V_0$ と B→C（定圧）$\\dfrac52\\cdot2P_0\\cdot V_0=5P_0V_0$。$Q_{\\text{in}}=\\dfrac{13}{2}P_0V_0$、$W=P_0V_0$ より $e=\\dfrac{2}{13}$。',
        h: '熱を吸収するのは温度が上がる区間。定積 $Q=\\dfrac32V\\Delta P$、定圧 $Q=\\dfrac52P\\Delta V$' },
      { id: 'thermo-063', u: 't-cycle', k: '暗記',
        q: '「熱をすべて仕事に変える（熱効率 1 の）熱機関はつくれない」ことを表す法則は？',
        c: ['熱力学第二法則', '熱力学第一法則', 'エネルギー保存則', 'ボイル・シャルルの法則'],
        e: '熱力学第二法則。「熱は低温から高温へ自然には移らない」とも表せる。第一法則（エネルギー保存）だけでは禁止されない。' },
      { id: 'thermo-064', u: 't-cycle', k: '思考',
        q: '熱機関が1サイクルで熱 $Q_{\\text{in}}$ を吸収し、熱 $Q_{\\text{out}}$ を放出した（どちらも正の量）。気体が外部にした正味の仕事は？',
        c: ['$Q_{\\text{in}}-Q_{\\text{out}}$', '$Q_{\\text{in}}+Q_{\\text{out}}$', '$Q_{\\text{in}}$', '$Q_{\\text{out}}-Q_{\\text{in}}$'],
        e: '1サイクルで元の状態に戻るので $\\Delta U=0$。第一法則から $W=Q_{\\text{in}}-Q_{\\text{out}}$。' },
      { id: 'thermo-065', u: 't-cycle', k: '思考', fig: FIG_VT,
        q: '図は一定量の理想気体の体積 $V$ と絶対温度 $T$ の関係で、A→B→C→A と変化させた（A→B の延長は原点 O を通る）。A→B はどの変化か？',
        c: ['定圧膨張', '等温膨張', '定積加熱', '断熱膨張'],
        e: '$V=\\dfrac{nR}{P}T$ なので、原点を通る直線上では $P$ が一定。$V$ も $T$ も増えているので定圧膨張。' },
      { id: 'thermo-066', u: 't-cycle', k: '暗記',
        q: 'P-V 図で、1サイクルの経路が囲む面積は何を表すか？',
        c: ['1サイクルで気体が外部にした正味の仕事', '1サイクルで高温熱源から吸収した熱量','内部エネルギーの変化', '気体の温度変化'],
        e: '膨張時にした仕事（下の面積）から、圧縮時にされた仕事を引いた残りが囲む面積。右回りなら正。' },
      { id: 'thermo-067', u: 't-cycle', k: '思考', t: ['sp'], fixed: true, a: 0,
        q: 'P-V 図（横軸 $V$、縦軸 $P$）上で時計回りに一周するサイクル。1サイクルで気体が外部にした正味の仕事 $W$ の符号は？',
        c: SG,
        e: '時計回りでは圧力の高い上側の経路で膨張し、低い下側で圧縮するので、した仕事＞された仕事。囲む面積分だけ $W>0$（熱機関）。' },
      { id: 'thermo-068', u: 't-cycle', k: '暗記', t: ['sp'], fixed: true, a: 2,
        q: '理想気体が1サイクルして元の状態に戻った。この間の内部エネルギーの変化 $\\Delta U$ の符号は？',
        c: SG,
        e: '内部エネルギーは状態量。元の状態に戻れば $\\Delta U=0$。' },
      { id: 'thermo-069', u: 't-cycle', k: '思考', t: ['sp'], fixed: true, a: 1,
        q: 'P-V 図（横軸 $V$、縦軸 $P$）上で反時計回りに一周するサイクル。1サイクルで気体が外部にした正味の仕事 $W$ の符号は？',
        c: SG,
        e: '低い圧力で膨張し高い圧力で圧縮するので、された仕事の方が大きい。$W<0$（冷凍機・ヒートポンプ）。' },
      { id: 'thermo-070', u: 't-cycle', k: '思考', t: ['sp'], fixed: true, a: 1, fig: FIG_RECT,
        q: '図のサイクルの D→A（圧力 $P_0$ のまま体積が $2V_0$ から $V_0$ へ）で、気体が吸収した熱量 $Q$ の符号は？（$\\Delta U=Q-W$、$W$ は気体が外部にした仕事）',
        c: SG,
        e: '定圧圧縮で温度が下がる：$\\Delta U<0$、$W<0$ なので $Q=\\Delta U+W<0$（熱を放出）。' },
      { id: 'thermo-071', u: 't-cycle', k: '思考', t: ['sp'], fixed: true, a: 2, fig: FIG_RECT,
        q: '図のサイクルの C→D（体積 $2V_0$ のまま圧力が $2P_0$ から $P_0$ へ）で、気体が外部にした仕事 $W$ の符号は？',
        c: SG,
        e: '体積が変わらないので $W=0$。この区間は温度が下がり、熱を放出する。' },
      { id: 'thermo-072', u: 't-cycle', k: '思考', fig: FIG_VT,
        q: '図の V-T グラフで、B→C（温度一定のまま体積が減少）はどの変化か。また、この間に気体は熱を吸収するか放出するか？',
        c: ['等温圧縮で、熱を放出する', '等温圧縮で、熱を吸収する', '定圧圧縮で、熱を放出する', '断熱圧縮で、熱の出入りはない'],
        e: '$T$ 一定なので等温変化で $\\Delta U=0$。圧縮で $W<0$ なので $Q=W<0$、熱を放出する。' },
      { id: 'thermo-073', u: 't-first', k: '思考',
        q: '理想気体を状態 C から状態 A へ、P-V 図で上側を通る過程Ⅱと下側を通る過程Ⅰの2通りで変化させた（どちらも体積は増える）。内部エネルギーの変化 $\\Delta U$、した仕事 $W$、吸収した熱量 $Q$ の比較は？',
        c: ['$\\Delta U$ は等しく、$W$ と $Q$ は過程Ⅱが大きい', '$\\Delta U$、$W$、$Q$ のすべてで過程Ⅱが大きい', '$\\Delta U$ と $Q$ は等しく、$W$ は過程Ⅱが大きい', 'すべて等しい'],
        e: '$\\Delta U$ は始めと終わりの温度だけで決まるので、経路によらない。$W$ は P-V 図の下の面積なので上側の過程Ⅱが大きく、$Q=\\Delta U+W$ も大きい。',
        h: '$\\Delta U$ → $W$ → $Q$ の順に比べる' },
      { id: 'thermo-074', u: 't-proc', k: '暗記',
        q: '理想気体の定圧変化を、横軸 $V$、縦軸 $T$ のグラフにかくと？',
        c: ['原点を通る直線（の一部）', '$V$ 軸に平行な直線（の一部）', '双曲線（の一部）', '放物線（の一部）'],
        e: '$T=\\dfrac{P}{nR}V$ で、$P$ が一定なら $T$ は $V$ に比例する。',
        h: '$PV=nRT$ を $T=$ の形にする' }
    ],

    gen: [
      { id: 'thermo-g01', u: 't-heat', f(R) {
        const m = R.int(2, 10) * 50, T1 = R.pick([15, 25]), dT = R.int(1, 6) * 10, T2 = T1 + dT;
        const Q = 4.2 * m * dT;
        return {
          q: `比熱 $4.2$ J/(g·K) の水 $${m}$ g を $${T1}$ ℃ から $${T2}$ ℃ まで温めるのに必要な熱量は？`,
          c: [`$${R.sig(Q, 2)}$ J`, `$${R.sig(4.2 * m * T2, 2)}$ J`, `$${R.sig(m * dT, 2)}$ J`, `$${R.sig(4.2 * m * T1, 2)}$ J`],
          e: `$Q=mc\\Delta T=${m}\\times4.2\\times${dT}\\approx${R.sig(Q, 2)}$ J。温度は変化量（差）を使う。`,
          h: `温度変化は $${dT}$ K`
        };
      } },
      { id: 'thermo-g02', u: 't-heat', f(R) {
        const C1 = R.pick([100, 200, 300]), C2 = R.pick([400, 600, 900]), T1 = R.int(6, 10) * 10, T2 = R.int(1, 2) * 10;
        const T = (C1 * T1 + C2 * T2) / (C1 + C2);
        const mean = (T1 + T2) / 2, sw = (C2 * T1 + C1 * T2) / (C1 + C2), rise = C1 * (T1 - T2) / (C1 + C2);
        return {
          q: `熱容量 $${C1}$ J/K、温度 $${T1}$ ℃ の金属球を、熱容量 $${C2}$ J/K、温度 $${T2}$ ℃ の水（容器を含む）に入れた。熱は外に逃げないとする。熱平衡後の温度は？`,
          c: [`$${R.sig(T, 2)}$ ℃`, `$${R.sig(mean, 2)}$ ℃`, `$${R.sig(sw, 2)}$ ℃`, `$${R.sig(rise, 2)}$ ℃`],
          e: `失った熱＝得た熱：$T=\\dfrac{C_1T_1+C_2T_2}{C_1+C_2}=\\dfrac{${C1}\\times${T1}+${C2}\\times${T2}}{${C1 + C2}}\\approx${R.sig(T, 2)}$ ℃`,
          h: '熱容量の大きい方の温度に近づく'
        };
      } },
      { id: 'thermo-g03', u: 't-gas', f(R) {
        const Ts = [300, 400, 500, 600];
        const i = R.int(0, 2), j = R.int(i + 1, 3), T1 = Ts[i], T2 = Ts[j];
        const r = R.pick([2, 3]), P1 = R.pick([1, 2, 3]);
        const P2 = P1 * T2 / (T1 * r);
        const f = x => `$${R.sig(x * 1e5, 2)}$ Pa`;
        return {
          q: `圧力 $${P1}.0\\times10^5$ Pa、温度 $${T1 - 273}$ ℃ の理想気体を、体積を $${r}$ 倍、温度を $${T2 - 273}$ ℃ にした。圧力は？`,
          c: [f(P2), f(P1 * r * T2 / T1), f(P1 * T1 / (T2 * r)), f(P1 * (T2 - 273) / ((T1 - 273) * r))],
          e: `ボイル・シャルル：$\\dfrac{P_1V_1}{T_1}=\\dfrac{P_2V_2}{T_2}$ より $P_2=P_1\\cdot\\dfrac{V_1}{V_2}\\cdot\\dfrac{T_2}{T_1}=${P1}.0\\times10^5\\times\\dfrac{1}{${r}}\\times\\dfrac{${T2}}{${T1}}$。温度は絶対温度（$${T1}$ K → $${T2}$ K）で。`,
          h: '℃ を K に直してから比をとる'
        };
      } },
      { id: 'thermo-g04', u: 't-gas', f(R) {
        const n = R.pick([0.5, 1, 2, 3, 4]), T = R.pick([300, 400, 500, 600]), p = R.pick([1, 2, 4]);
        const P = p * 1e5, V = n * 8.3 * T / P;
        const f = x => `$${R.sig(x, 2)}$ m³`;
        return {
          q: `$${n}$ mol の理想気体が温度 $${T - 273}$ ℃、圧力 $${p}.0\\times10^5$ Pa のとき、体積は？（$R=8.3$ J/(mol·K)）`,
          c: [f(V), f(n * 8.3 * (T - 273) / P), f(V * 1000), f(n * T / P)],
          e: `$V=\\dfrac{nRT}{P}=\\dfrac{${n}\\times8.3\\times${T}}{${p}.0\\times10^5}\\approx${R.sig(V, 2)}$ m³。温度は $${T}$ K に直す。`,
          h: '$V=\\dfrac{nRT}{P}$'
        };
      } },
      { id: 'thermo-g05', u: 't-kin', f(R) {
        const [name, M] = R.pick([['He', 4], ['Ne', 20], ['N_2', 28], ['O_2', 32], ['H_2', 2]]);
        const T = R.pick([300, 400, 600, 1200]);
        const v = Math.sqrt(3 * 8.3 * T / (M * 1e-3));
        const f = x => `$${R.sig(x, 2)}$ m/s`;
        return {
          q: `温度 $${T}$ K の $\\mathrm{${name}}$（モル質量 $${M}$ g/mol）の二乗平均速度 $\\sqrt{\\overline{v^2}}$ は？（$R=8.3$ J/(mol·K)）`,
          c: [f(v), f(Math.sqrt(3 * 8.3 * T / M)), f(3 * 8.3 * T / (M * 1e-3)), f(Math.sqrt(8.3 * T / (M * 1e-3)))],
          e: `$\\sqrt{\\overline{v^2}}=\\sqrt{\\dfrac{3RT}{M}}$ で $M=${M}\\times10^{-3}$ kg/mol を使う：$\\sqrt{\\dfrac{3\\times8.3\\times${T}}{${M}\\times10^{-3}}}\\approx${R.sig(v, 2)}$ m/s`,
          h: 'g/mol を kg/mol に直す'
        };
      } },
      { id: 'thermo-g06', u: 't-first', f(R) {
        const qa = R.int(1, 9) * 100, wa = R.pick([50, 150, 250, 350, 450]);
        const q = R.chance(0.7) ? qa : -qa, w = R.chance(0.6) ? wa : -wa;
        const dU = q - w;
        const fm = x => `$${x > 0 ? '+' : ''}${x}$ J`;
        const qt = q > 0 ? `熱を $${qa}$ J 吸収し` : `熱を $${qa}$ J 放出し`;
        const wt = w > 0 ? `外部に $${wa}$ J の仕事をした` : `外部から $${wa}$ J の仕事をされた`;
        return {
          q: `ある気体が${qt}、${wt}。内部エネルギーの変化 $\\Delta U$ は？`,
          c: [fm(dU), fm(q + w), fm(w - q), fm(-q - w)],
          e: `第一法則 $\\Delta U=Q-W$（$Q$：気体が吸収した熱、$W$：気体が外部にした仕事）。$Q=${q}$ J、$W=${w}$ J なので $\\Delta U=${dU}$ J。`,
          h: '放出なら $Q<0$、された仕事なら $W<0$'
        };
      } },
      { id: 'thermo-g07', u: 't-proc', f(R) {
        const n = R.int(1, 4), dT = R.int(1, 10) * 10;
        const ask = R.pick(['Q', 'W', 'U']);
        const coef = { Q: 2.5, W: 1, U: 1.5 }[ask];
        const label = { Q: '気体が吸収した熱量 $Q$', W: '気体が外部にした仕事 $W$', U: '内部エネルギーの変化 $\\Delta U$' }[ask];
        const ks = [coef].concat([1, 1.5, 2.5, 3.5].filter(x => x !== coef));
        return {
          q: `単原子分子理想気体 $${n}$ mol を圧力一定のまま加熱し、温度を $${dT}$ K 上げた。${label}は？（$R=8.3$ J/(mol·K)）`,
          c: ks.map(k => `$${R.sig(k * n * 8.3 * dT, 2)}$ J`),
          e: `定圧変化：$W=nR\\Delta T$、$\\Delta U=\\dfrac32nR\\Delta T$、$Q=\\Delta U+W=\\dfrac52nR\\Delta T$。ここでは $${coef === 1 ? '' : (coef === 1.5 ? '\\dfrac32\\times' : '\\dfrac52\\times')}${n}\\times8.3\\times${dT}\\approx${R.sig(coef * n * 8.3 * dT, 2)}$ J。`,
          h: '定圧では $W=P\\Delta V=nR\\Delta T$'
        };
      } },
      { id: 'thermo-g08', u: 't-cycle', f(R) {
        const e0 = R.pick([0.1, 0.2, 0.25, 0.3, 0.4]);
        const Qin = R.int(4, 20) * 100, W = Math.round(Qin * e0), Qout = Qin - W;
        const f = x => `$${R.sig(x, 2)}$`;
        return {
          q: `ある熱機関が1サイクルで高温熱源から $${Qin}$ J の熱を吸収し、低温熱源に $${Qout}$ J の熱を放出した。熱効率は？`,
          c: [f(e0), f(W / Qout), f(Qout / Qin), f(W / (Qin + Qout))],
          e: `$W=Q_{\\text{in}}-Q_{\\text{out}}=${W}$ J、$e=\\dfrac{W}{Q_{\\text{in}}}=\\dfrac{${W}}{${Qin}}=${R.sig(e0, 2)}$`,
          h: '分母は吸収した熱'
        };
      } },
      { id: 'thermo-g09', u: 't-proc', f(R) {
        const T1 = R.pick([200, 300, 400]), r = R.pick([8, 27]), cr = Math.round(Math.cbrt(r));
        const comp = R.chance(0.5);
        const f = x => `$${R.sig(x, 2)}$ K`;
        const c = comp
          ? [f(T1 * cr * cr), f(T1 * r), f(T1 * cr), f(T1 * cr ** 5)]
          : [f(T1 / (cr * cr)), f(T1 / r), f(T1 / cr), f(T1 / cr ** 5)];
        const how = comp ? `圧縮して体積を $\\dfrac{1}{${r}}$ 倍` : `膨張させて体積を $${r}$ 倍`;
        const ex = comp
          ? `$T_2=T_1\\left(\\dfrac{V_1}{V_2}\\right)^{2/3}=${T1}\\times${r}^{2/3}=${T1}\\times${cr * cr}=${R.sig(T1 * cr * cr, 2)}$ K`
          : `$T_2=T_1\\left(\\dfrac{V_1}{V_2}\\right)^{2/3}=\\dfrac{${T1}}{${r}^{2/3}}=\\dfrac{${T1}}{${cr * cr}}\\approx${R.sig(T1 / (cr * cr), 2)}$ K`;
        return {
          q: `単原子分子理想気体（$\\gamma=\\dfrac53$）を温度 $${T1}$ K の状態から断熱的にゆっくり${how}にした。温度は？`,
          c,
          e: `断熱変化では $TV^{\\gamma-1}=$ 一定、$\\gamma-1=\\dfrac23$。${ex}`,
          h: `$${r}^{1/3}=${cr}$`
        };
      } },
      { id: 'thermo-g10', u: 't-kin', f(R) {
        const T = R.pick([300, 600, 900, 1200]), k = 1.38e-23;
        const E = 1.5 * k * T;
        const f = x => `$${R.sig(x, 2)}$ J`;
        return {
          q: `温度 $${T}$ K の単原子分子理想気体で、分子1個あたりの平均運動エネルギーは？（ボルツマン定数 $k=1.38\\times10^{-23}$ J/K）`,
          c: [f(E), f(k * T), f(3 * k * T), f(1.5 * 8.3 * T)],
          e: `$\\dfrac12m\\overline{v^2}=\\dfrac32kT=\\dfrac32\\times1.38\\times10^{-23}\\times${T}\\approx${R.sig(E, 2)}$ J`,
          h: '1分子あたりなので $R$ ではなく $k$'
        };
      } }
    ],

    chains: [
      { id: 'thermo-c1', u: 't-kin', title: '気体分子運動論：壁が受ける力から温度へ',
        intro: '一辺 $L$ の立方体容器に、質量 $m$ の分子 $N$ 個からなる単原子分子理想気体が入っている。分子は壁と弾性衝突し、分子どうしの衝突は無視する。ある1個の分子の速度の $x$ 成分を $v_x$ とし、$x$ 軸に垂直な壁 S に注目する。気体定数を $R$、アボガドロ定数を $N_A$ とする。',
        fig: FIG_BOX,
        steps: [
          { q: '（ア）この分子が壁 S に1回衝突するとき、壁 S が受ける力積の大きさは？',
            c: ['$2mv_x$', '$mv_x$', '$4mv_x$', '$0$'],
            e: '分子の運動量の $x$ 成分は $mv_x\\to-mv_x$。変化の大きさ $2mv_x$ が壁への力積。' },
          { q: '（イ）この分子が壁 S に衝突してから、次に壁 S に衝突するまでの時間は？',
            c: ['$\\dfrac{2L}{v_x}$', '$\\dfrac{L}{v_x}$', '$\\dfrac{L}{2v_x}$', '$\\dfrac{2v_x}{L}$'],
            e: '反対側の壁まで往復 $2L$ を、$x$ 方向の速さ $v_x$ で進む（ほかの壁との衝突は $v_x$ を変えない）。' },
          { q: '（ウ）（ア）（イ）より、この分子1個が壁 S に及ぼす平均の力の大きさは？',
            c: ['$\\dfrac{mv_x^2}{L}$', '$\\dfrac{2mv_x^2}{L}$', '$\\dfrac{mv_x^2}{2L}$', '$\\dfrac{mv_x}{L}$'],
            e: '平均の力＝力積÷時間 $=2mv_x\\div\\dfrac{2L}{v_x}=\\dfrac{mv_x^2}{L}$。' },
          { q: '（エ）全分子について和をとる。$\\overline{v_x^2}=\\dfrac13\\overline{v^2}$ を用いると、気体の圧力 $P$ は？（$V=L^3$）',
            c: ['$\\dfrac{Nm\\overline{v^2}}{3V}$', '$\\dfrac{Nm\\overline{v^2}}{V}$', '$\\dfrac{Nm\\overline{v^2}}{3L^2}$', '$\\dfrac{Nm\\overline{v^2}}{2V}$'],
            e: '力の合計 $\\dfrac{Nm\\overline{v_x^2}}{L}$ を壁の面積 $L^2$ で割る。方向に偏りがないので $\\overline{v_x^2}=\\overline{v_y^2}=\\overline{v_z^2}=\\dfrac13\\overline{v^2}$。' },
          { q: '（オ）状態方程式 $PV=nRT$（$n=\\dfrac{N}{N_A}$）と比べると、分子1個の平均運動エネルギー $\\dfrac12m\\overline{v^2}$ は？',
            c: ['$\\dfrac{3RT}{2N_A}$', '$\\dfrac{RT}{2N_A}$', '$\\dfrac32RT$', '$\\dfrac{3N_ART}{2}$'],
            e: '$\\dfrac{Nm\\overline{v^2}}{3}=\\dfrac{N}{N_A}RT$ より $\\dfrac12m\\overline{v^2}=\\dfrac32\\cdot\\dfrac{R}{N_A}T=\\dfrac32kT$。温度は分子の運動エネルギーの目安。' },
          { q: '（カ）気体全体の内部エネルギー $U$ は？',
            c: ['$\\dfrac32nRT$', '$\\dfrac12nRT$', '$\\dfrac52nRT$', '$3nRT$'],
            e: '単原子分子は並進運動のみ。$U=N\\times\\dfrac{3RT}{2N_A}=\\dfrac32nRT$。' },
          { q: '（キ）温度を一定に保ったまま、容器の一辺を $2L$ にした。（ウ）（エ）の考え方から、圧力は何倍になるか？',
            c: ['$\\dfrac18$ 倍', '$\\dfrac12$ 倍', '$\\dfrac14$ 倍', '変わらない'],
            e: '温度一定で $v_x$ は不変。1回の力積は同じだが衝突間隔が2倍で1分子の力は $\\dfrac12$、壁の面積は4倍なので圧力は $\\dfrac18$ 倍。体積8倍でボイルの法則とも一致する。' }
        ] },
      { id: 'thermo-c2', u: 't-first', title: 'ばね付きピストンの加熱（$P$ が $V$ に比例する過程）',
        intro: '断面積 $S$ のシリンダーに、なめらかに動くピストンで $n$ mol の単原子分子理想気体を閉じ込める。ピストンの右側は真空で、ピストンとシリンダー右端の壁はばね定数 $k$ のばねでつながれている。ばねは、気体部分の長さが $0$ のとき自然長になるように取り付けてあり、気体部分の長さが $\\ell$ のときばねは $\\ell$ だけ縮んでいる。はじめ気体の体積は $V_1$、圧力は $P_1$ で、ここからゆっくり加熱する。気体定数を $R$ とする。',
        fig: FIG_SPRING,
        steps: [
          { q: '（ア）気体の体積が $V$ のとき、ピストンのつり合いから気体の圧力 $P$ は？',
            c: ['$\\dfrac{kV}{S^2}$', '$\\dfrac{kV}{S}$', '$\\dfrac{kV^2}{S^2}$', '$\\dfrac{kS^2}{V}$'],
            e: '$PS=k\\ell$、$\\ell=\\dfrac{V}{S}$ より $P=\\dfrac{kV}{S^2}$。P-V 図では原点を通る直線になる。' },
          { q: '（イ）体積を $V_1$ から $2V_1$ まで加熱した。気体が外部にした仕事 $W$ を $P_1$、$V_1$ で表すと？',
            c: ['$\\dfrac32P_1V_1$', '$P_1V_1$', '$2P_1V_1$', '$3P_1V_1$'],
            e: '$P\\propto V$ なので体積 $2V_1$ で圧力 $2P_1$。仕事は台形の面積 $\\dfrac{(P_1+2P_1)V_1}{2}=\\dfrac32P_1V_1$（ばねの弾性エネルギーの増加に等しい）。' },
          { q: '（ウ）このとき気体の絶対温度ははじめの何倍か？',
            c: ['$4$ 倍', '$2$ 倍', '$8$ 倍', '$\\sqrt2$ 倍'],
            e: '$T\\propto PV$。$P$ も $V$ も2倍なので4倍。' },
          { q: '（エ）気体の内部エネルギーの変化 $\\Delta U$ は？',
            c: ['$\\dfrac92P_1V_1$', '$\\dfrac32P_1V_1$', '$3P_1V_1$', '$6P_1V_1$'],
            e: '$\\Delta U=\\dfrac32nR\\Delta T=\\dfrac32(P_2V_2-P_1V_1)=\\dfrac32(4-1)P_1V_1=\\dfrac92P_1V_1$。' },
          { q: '（オ）気体が吸収した熱量 $Q$ は？',
            c: ['$6P_1V_1$', '$\\dfrac92P_1V_1$', '$3P_1V_1$', '$\\dfrac{15}{2}P_1V_1$'],
            e: '$Q=\\Delta U+W=\\dfrac92P_1V_1+\\dfrac32P_1V_1=6P_1V_1$。' },
          { q: '（カ）この過程を $Q=nC\\Delta T$ と表すときのモル比熱 $C$ は？',
            c: ['$2R$', '$\\dfrac32R$', '$\\dfrac52R$', '$3R$'],
            e: '$n\\Delta T=\\dfrac{3P_1V_1}{R}$ なので $C=\\dfrac{6P_1V_1}{3P_1V_1/R}=2R$。一般に $P\\propto V$ の過程では $W=\\dfrac12nR\\Delta T$ で $C=C_V+\\dfrac12R$。定積 $\\dfrac32R$ と定圧 $\\dfrac52R$ の間に入ることも検算になる。' }
        ] },
      { id: 'thermo-c3', u: 't-proc', title: '断熱変化を微小変化で解く（$PV^{\\gamma}$ 一定の導出）',
        intro: '$n$ mol の理想気体（定積モル比熱 $C_V$、定圧モル比熱 $C_P=C_V+R$、比熱比 $\\gamma=\\dfrac{C_P}{C_V}$）を、断熱的にゆっくり変化させる。圧力 $P$、体積 $V$、絶対温度 $T$ の状態から、体積が微小量 $dV$、温度が微小量 $dT$ だけ変化したとする。',
        steps: [
          { q: '（ア）熱力学第一法則から成り立つ関係は？',
            c: ['$nC_V\\,dT=-P\\,dV$', '$nC_V\\,dT=P\\,dV$', '$nC_P\\,dT=-P\\,dV$', '$nC_V\\,dT=-V\\,dP$'],
            e: '断熱で $Q=0$。内部エネルギーの変化 $nC_V\\,dT$（定積に限らず常にこう書ける）、気体がした仕事 $P\\,dV$ より $nC_V\\,dT=0-P\\,dV$。' },
          { q: '（イ）状態方程式 $P=\\dfrac{nRT}{V}$ を代入すると？',
            c: ['$\\dfrac{dT}{T}=-\\dfrac{R}{C_V}\\dfrac{dV}{V}$', '$\\dfrac{dT}{T}=\\dfrac{R}{C_V}\\dfrac{dV}{V}$', '$\\dfrac{dT}{T}=-\\dfrac{C_V}{R}\\dfrac{dV}{V}$', '$\\dfrac{dT}{T}=-\\dfrac{R}{C_P}\\dfrac{dV}{V}$'],
            e: '$nC_V\\,dT=-\\dfrac{nRT}{V}dV$ の両辺を $nC_VT$ で割る。膨張（$dV>0$）で $dT<0$ となる符号も確認。' },
          { q: '（ウ）$\\dfrac{R}{C_V}$ を $\\gamma$ で表すと？',
            c: ['$\\gamma-1$', '$\\gamma$', '$\\dfrac1\\gamma$', '$\\gamma+1$'],
            e: '$R=C_P-C_V$ なので $\\dfrac{R}{C_V}=\\dfrac{C_P}{C_V}-1=\\gamma-1$。' },
          { q: '（エ）（イ）を積分すると、断熱変化で一定に保たれる量は？',
            c: ['$TV^{\\gamma-1}$', '$TV^{\\gamma}$', '$TV^{1-\\gamma}$', '$T^{\\gamma}V$'],
            e: '$\\log T=-(\\gamma-1)\\log V+\\text{定数}$ より $TV^{\\gamma-1}=$ 一定。' },
          { q: '（オ）$T=\\dfrac{PV}{nR}$ を用いて $P$ と $V$ だけで表すと、一定に保たれる量は？',
            c: ['$PV^{\\gamma}$', '$PV^{\\gamma-1}$', '$P^{\\gamma}V$', '$PV$'],
            e: '$\\dfrac{PV}{nR}\\cdot V^{\\gamma-1}=$ 一定 → $PV^{\\gamma}=$ 一定（ポアソンの法則）。' },
          { q: '（カ）単原子分子（$\\gamma=\\dfrac53$）の気体を断熱圧縮して体積を $\\dfrac18$ にした。絶対温度は何倍になるか？',
            c: ['$4$ 倍', '$8$ 倍', '$2$ 倍', '$32$ 倍'],
            e: '$T\\propto V^{-(\\gamma-1)}=V^{-2/3}$ より $8^{2/3}=4$ 倍。（圧力は $8^{5/3}=32$ 倍）' },
          { q: '（キ）P-V 図上で、同じ点を通る断熱線の傾き $\\dfrac{dP}{dV}$ は、等温線の傾きの何倍か？',
            c: ['$\\gamma$ 倍', '$\\dfrac1\\gamma$ 倍', '$\\gamma-1$ 倍', '$1$ 倍'],
            e: '断熱：$PV^\\gamma=$ 一定 → $\\dfrac{dP}{dV}=-\\gamma\\dfrac{P}{V}$。等温：$PV=$ 一定 → $-\\dfrac{P}{V}$。$\\gamma>1$ なので断熱線の方が急。' }
        ] }
    ],

    notes: [
      { title: '公式', cols: ['量', '式'], rows: [
        ['熱量', '$Q=mc\\Delta T$'],
        ['状態方程式', '$PV=nRT$'],
        ['単原子の内部エネルギー', '$U=\\dfrac32nRT$'],
        ['第一法則（$W$：気体がした仕事）', '$\\Delta U=Q-W$'],
        ['定圧で気体がした仕事', '$W=P\\Delta V$'],
        ['等温で気体がした仕事', '$W=nRT\\log\\dfrac{V_2}{V_1}$'],
        ['マイヤーの関係', '$C_P=C_V+R$'],
        ['断熱変化', '$PV^{\\gamma}=\\text{一定}$、$TV^{\\gamma-1}=\\text{一定}$'],
        ['分子運動論の圧力', '$P=\\dfrac{Nm\\overline{v^2}}{3V}$'],
        ['二乗平均速度', '$\\sqrt{\\overline{v^2}}=\\sqrt{\\dfrac{3RT}{M}}$'],
        ['熱効率', '$e=\\dfrac{W}{Q_{\\text{in}}}=1-\\dfrac{Q_{\\text{out}}}{Q_{\\text{in}}}$']
      ] },
      { title: '定数・単位・用語', cols: ['項目', '値・意味'], rows: [
        ['気体定数 $R$', '$8.3$ J/(mol·K)'],
        ['アボガドロ定数 $N_A$', '$6.0\\times10^{23}$ /mol'],
        ['ボルツマン定数 $k$', '$1.38\\times10^{-23}$ J/K（$=R/N_A$）'],
        ['$0$ ℃', '$273$ K'],
        ['水の比熱', '$4.2$ J/(g·K)'],
        ['比熱の単位', 'J/(g·K)（1 g を 1 K 上げる熱量）'],
        ['熱容量の単位', 'J/K（物体全体を 1 K 上げる熱量）'],
        ['単原子分子の $C_V$', '$\\dfrac32R$'],
        ['単原子分子の $C_P$', '$\\dfrac52R$'],
        ['単原子分子の $\\gamma$', '$\\dfrac53$']
      ] },
      { title: '変化ごとの要点', cols: ['変化', '要点'], rows: [
        ['定積変化', '$W=0$、$Q=\\Delta U=nC_V\\Delta T$'],
        ['定圧変化', '$W=nR\\Delta T$、$Q=nC_P\\Delta T$'],
        ['等温変化', '$\\Delta U=0$、$Q=W$'],
        ['断熱変化', '$Q=0$、$\\Delta U=-W$'],
        ['断熱自由膨張', '$Q=0$、$W=0$、温度は不変'],
        ['1サイクル', '$\\Delta U=0$、正味の仕事＝囲む面積'],
        ['P-V 図の右回り', '熱機関（正味の仕事が正）'],
        ['P-V 図の左回り', '冷凍機・ヒートポンプ（正味の仕事が負）']
      ] }
    ]
  };
})());
