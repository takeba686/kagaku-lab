(function () {
  // ---------- 図：台車の v-t グラフ ----------
  const FIG_VT = '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="72" y1="40" x2="72" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="104" y1="40" x2="104" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="136" y1="40" x2="136" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="168" y1="40" x2="168" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="200" y1="40" x2="200" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="232" y1="40" x2="232" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="264" y1="40" x2="264" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="296" y1="40" x2="296" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="40" y1="130" x2="300" y2="130" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="40" y1="90" x2="300" y2="90" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="40" y1="50" x2="300" y2="50" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="40" y1="170" x2="304" y2="170" stroke="currentColor"/><polygon points="312,170 304,166 304,174" fill="currentColor"/>' +
    '<line x1="40" y1="170" x2="40" y2="16" stroke="currentColor"/><polygon points="40,8 36,16 44,16" fill="currentColor"/>' +
    '<text x="48" y="16" font-size="12" fill="currentColor">v (m/s)</text>' +
    '<text x="270" y="196" font-size="12" fill="currentColor">t (s)</text>' +
    '<text x="30" y="184" font-size="12" fill="currentColor">0</text>' +
    '<text x="68" y="184" font-size="12" fill="currentColor">1</text>' +
    '<text x="100" y="184" font-size="12" fill="currentColor">2</text>' +
    '<text x="132" y="184" font-size="12" fill="currentColor">3</text>' +
    '<text x="164" y="184" font-size="12" fill="currentColor">4</text>' +
    '<text x="196" y="184" font-size="12" fill="currentColor">5</text>' +
    '<text x="228" y="184" font-size="12" fill="currentColor">6</text>' +
    '<text x="260" y="184" font-size="12" fill="currentColor">7</text>' +
    '<text x="292" y="184" font-size="12" fill="currentColor">8</text>' +
    '<text x="14" y="134" font-size="12" fill="currentColor">0.4</text>' +
    '<text x="14" y="94" font-size="12" fill="currentColor">0.8</text>' +
    '<text x="14" y="54" font-size="12" fill="currentColor">1.2</text>' +
    '<polyline points="40,170 136,50 200,50 264,170 296,170" fill="none" class="ac" stroke-width="2.5"/>' +
    '</svg>';

  // ---------- 図：RC 充電の I-t グラフ ----------
  const FIG_IT = '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="75" y1="28" x2="75" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="105" y1="28" x2="105" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="135" y1="28" x2="135" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="165" y1="28" x2="165" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="195" y1="28" x2="195" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="225" y1="28" x2="225" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="255" y1="28" x2="255" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="285" y1="28" x2="285" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="147" x2="292" y2="147" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="124" x2="292" y2="124" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="101" x2="292" y2="101" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="78" x2="292" y2="78" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="55" x2="292" y2="55" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="32" x2="292" y2="32" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="170" x2="300" y2="170" stroke="currentColor"/><polygon points="308,170 300,166 300,174" fill="currentColor"/>' +
    '<line x1="45" y1="170" x2="45" y2="16" stroke="currentColor"/><polygon points="45,8 41,16 49,16" fill="currentColor"/>' +
    '<text x="52" y="16" font-size="12" fill="currentColor">I (mA)</text>' +
    '<text x="262" y="196" font-size="12" fill="currentColor">t (s)</text>' +
    '<text x="36" y="184" font-size="12" fill="currentColor">0</text>' +
    '<text x="99" y="184" font-size="12" fill="currentColor">10</text>' +
    '<text x="159" y="184" font-size="12" fill="currentColor">20</text>' +
    '<text x="219" y="184" font-size="12" fill="currentColor">30</text>' +
    '<text x="279" y="184" font-size="12" fill="currentColor">40</text>' +
    '<text x="20" y="128" font-size="12" fill="currentColor">0.2</text>' +
    '<text x="20" y="82" font-size="12" fill="currentColor">0.4</text>' +
    '<text x="20" y="36" font-size="12" fill="currentColor">0.6</text>' +
    '<polyline points="45.0,32.0 51.0,45.1 57.0,57.0 63.0,67.8 69.0,77.5 75.0,86.3 81.0,94.3 87.0,101.5 93.0,108.0 99.0,113.9 105.0,119.2 111.0,124.1 117.0,128.4 123.0,132.4 129.0,136.0 135.0,139.2 141.0,142.1 147.0,144.8 153.0,147.2 159.0,149.4 165.0,151.3 171.0,153.1 177.0,154.7 183.0,156.2 189.0,157.5 195.0,158.7 201.0,159.8 207.0,160.7 213.0,161.6 219.0,162.4 225.0,163.1 231.0,163.8 237.0,164.4 243.0,164.9 249.0,165.4 255.0,165.8 261.0,166.2 267.0,166.6 273.0,166.9 279.0,167.2 285.0,167.5" fill="none" class="ac" stroke-width="2"/>' +
    '<circle cx="45" cy="32" r="3.5" class="acf"/>' +
    '<circle cx="75" cy="86.3" r="3.5" class="acf"/>' +
    '<circle cx="105" cy="119.2" r="3.5" class="acf"/>' +
    '<circle cx="135" cy="139.2" r="3.5" class="acf"/>' +
    '<circle cx="165" cy="151.3" r="3.5" class="acf"/>' +
    '<circle cx="225" cy="163.1" r="3.5" class="acf"/>' +
    '</svg>';

  // ---------- 図：RC 回路 ----------
  const FIG_RC = '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="40" y1="30" x2="40" y2="62" stroke="currentColor"/>' +
    '<line x1="26" y1="62" x2="54" y2="62" stroke="currentColor" stroke-width="2"/>' +
    '<line x1="33" y1="70" x2="47" y2="70" stroke="currentColor" stroke-width="4"/>' +
    '<line x1="40" y1="70" x2="40" y2="110" stroke="currentColor"/>' +
    '<text x="6" y="72" font-size="13" fill="currentColor">E</text>' +
    '<line x1="40" y1="30" x2="80" y2="30" stroke="currentColor"/>' +
    '<circle cx="82" cy="30" r="2.5" fill="none" stroke="currentColor"/>' +
    '<line x1="84" y1="29" x2="112" y2="16" stroke="currentColor"/>' +
    '<circle cx="116" cy="30" r="2.5" fill="none" stroke="currentColor"/>' +
    '<text x="92" y="48" font-size="13" fill="currentColor">S</text>' +
    '<line x1="118" y1="30" x2="150" y2="30" stroke="currentColor"/>' +
    '<polyline points="150,30 155,22 165,38 175,22 185,38 195,22 205,38 210,30" fill="none" class="ac" stroke-width="2"/>' +
    '<text x="174" y="56" font-size="13" fill="currentColor">R</text>' +
    '<line x1="210" y1="30" x2="280" y2="30" stroke="currentColor"/>' +
    '<line x1="280" y1="30" x2="280" y2="64" stroke="currentColor"/>' +
    '<line x1="264" y1="64" x2="296" y2="64" class="ac" stroke-width="3"/>' +
    '<line x1="264" y1="74" x2="296" y2="74" class="ac" stroke-width="3"/>' +
    '<text x="302" y="74" font-size="13" fill="currentColor">C</text>' +
    '<line x1="280" y1="74" x2="280" y2="110" stroke="currentColor"/>' +
    '<line x1="280" y1="110" x2="172" y2="110" stroke="currentColor"/>' +
    '<circle cx="160" cy="110" r="12" fill="none" stroke="currentColor"/>' +
    '<text x="155" y="115" font-size="13" fill="currentColor">A</text>' +
    '<line x1="148" y1="110" x2="40" y2="110" stroke="currentColor"/>' +
    '<text x="120" y="134" font-size="12" fill="currentColor">電流センサー</text>' +
    '</svg>';

  PHYS.kyotei('calc', [
    { id: 'kt-calc-1', u: 'c-kin', title: '速度センサーで台車の運動を調べる', time: 900,
      intro: '水平な直線レール上で、質量 $0.50$ kg の台車を静止状態から動かし、速度センサーで速度 $v$ を記録した。台車は一方向（この向きを正とする）にだけ動き、時刻 $t=7$ s で静止して、その後は静止したままだった。測定結果を表とグラフに示す。グラフは表の点を結ぶと折れ線になった。<br>' +
        '先生「$v$-$t$ グラフの<b>傾き</b>は加速度 $a=\\dfrac{dv}{dt}$、グラフと $t$ 軸で囲まれた<b>面積</b>は変位 $x=\\displaystyle\\int v\\,dt$ を表します。」<br>' +
        'なお、台車にはたらく力の合力を、単に「合力」とよぶ。',
      fig: FIG_VT,
      table: { cols: ['$t$（s）', '0', '1', '2', '3', '4', '5', '6', '7'],
        rows: [['$v$（m/s）', '0', '0.40', '0.80', '1.20', '1.20', '1.20', '0.60', '0']] },
      qs: [
        { q: '問1 $t=0$〜$3$ s の間の台車の加速度の大きさは（ア）m/s²、この間の台車の変位は（イ）m である。空欄 ア・イ に入る数値の組合せとして最も適当なものを選べ。',
          c: ['ア：$0.40$　イ：$1.2$', 'ア：$0.40$　イ：$1.8$', 'ア：$0.40$　イ：$3.6$', 'ア：$2.5$　イ：$1.2$', 'ア：$2.5$　イ：$1.8$', 'ア：$2.5$　イ：$3.6$'],
          a: 1, pt: 5,
          e: '傾き $a=\\dfrac{1.20}{3}=0.40$ m/s²。面積（三角形）$x=\\dfrac12\\times3\\times1.20=1.8$ m。$3.6$ は $\\dfrac12$ の付け忘れ、$2.5$ は $\\dfrac{t}{v}$ と逆にした値。' },
        { q: '問2 $t=0$ から台車が静止するまでの変位は何 m か。最も適当なものを選べ。',
          c: ['$4.2$ m', '$4.8$ m', '$5.4$ m', '$8.4$ m'],
          a: 2, pt: 5,
          e: '台形の面積：$\\dfrac12\\times3\\times1.20+2\\times1.20+\\dfrac12\\times2\\times1.20=1.8+2.4+1.2=5.4$ m。$8.4$ は $1.20\\times7$ と一定速度とみなした誤り。' },
        { q: '問3 $t=5$〜$7$ s の間に台車にはたらく合力として最も適当なものを選べ。',
          c: ['運動の向きに $0.30$ N', '運動の向きと逆向きに $0.20$ N', '運動の向きと逆向きに $0.60$ N', '運動の向きと逆向きに $0.30$ N'],
          a: 3, pt: 5,
          e: '傾き $a=\\dfrac{0-1.20}{2}=-0.60$ m/s²（逆向き）。合力 $F=ma=0.50\\times(-0.60)=-0.30$ N。$0.60$ N は質量を掛け忘れ、$0.20$ N は $t=0$〜$3$ s の合力。' },
        { q: '問4 次の会話文の空欄に入る数値として最も適当なものを選べ。<br>生徒A「$t=0$〜$3$ s で合力がした仕事を、(合力)×(変位) で計算してみたよ。」<br>生徒B「運動エネルギーの変化 $\\dfrac12mv^2$ と比べると、どちらも（　　）J で一致したね。」',
          c: ['$0.18$', '$0.24$', '$0.36$', '$0.72$'],
          a: 2, pt: 5,
          e: '合力 $0.50\\times0.40=0.20$ N、変位 $1.8$ m より仕事 $0.20\\times1.8=0.36$ J。$\\dfrac12\\times0.50\\times1.20^2=0.36$ J で一致（仕事と運動エネルギーの関係）。$0.72$ は $\\dfrac12$ の付け忘れ。' },
        { q: '問5 この台車の位置 $x$（$t=0$ で $x=0$）と時刻 $t$ の関係を表す $x$-$t$ グラフの形の説明として最も適当なものを選べ。',
          c: ['0〜3 s は下に凸の曲線、3〜5 s は右上がりの直線、5〜7 s は上に凸の曲線で、7 s 以降は水平になる', '0〜3 s は右上がりの直線、3〜5 s は水平、5〜7 s は右下がりの直線になる', '0〜3 s は上に凸の曲線、3〜5 s は右上がりの直線、5〜7 s は下に凸の曲線で、7 s 以降は水平になる', '0〜3 s は下に凸の曲線、3〜5 s は水平、5〜7 s は上に凸の曲線で、7 s で $x=0$ に戻る'],
          a: 0, pt: 5,
          e: '$x$-$t$ グラフの傾きが $v$。$v$ が増える区間は傾きが増す（下に凸）、一定なら直線、減る区間は上に凸、$v=0$ で水平。$v>0$ のままなので $x$ は減らない。②は $v$-$t$ グラフと取り違えた形。' }
      ] },

    { id: 'kt-calc-2', u: 'c-trans', title: '電流センサーで見るコンデンサーの充電', time: 900,
      intro: '問1の図のように、内部抵抗の無視できる起電力 $E=6.0$ V の電池、抵抗値 $R$ の抵抗、電気容量 $C$ のコンデンサー、スイッチ S、電流センサーをつないだ。はじめコンデンサーに電荷はなく、時刻 $t=0$ に S を閉じて流れる電流 $I$ を記録したところ、表とグラフの結果を得た。<br>' +
        '先生「$I$ は $I=I_0e^{-t/\\tau}$ のように指数関数的に減少します。$\\tau$ を<b>時定数</b>といい、$\\tau=RC$ です。$t=\\tau$ で $I$ は $I_0$ の $e^{-1}\\fallingdotseq0.37$ 倍になります。また、$I=\\dfrac{dQ}{dt}$ なので、$I$-$t$ グラフと $t$ 軸で囲まれた面積はコンデンサーに流れこんだ電気量です。」',
      fig: FIG_IT,
      table: { cols: ['$t$（s）', '0', '5', '10', '15', '20', '30'],
        rows: [['$I$（mA）', '0.60', '0.36', '0.22', '0.13', '0.081', '0.030']] },
      qs: [
        { q: '問1 S を閉じた直後、コンデンサーの両端の電圧は（ア）であり、表の値から抵抗値は $R=$（イ）と求められる。空欄 ア・イ に入るものの組合せとして最も適当なものを選べ。',
          fig: FIG_RC,
          c: ['ア：$6.0$ V　イ：$1.0$ kΩ', 'ア：$6.0$ V　イ：$10$ kΩ', 'ア：$6.0$ V　イ：$100$ kΩ', 'ア：$0$ V　イ：$1.0$ kΩ', 'ア：$0$ V　イ：$10$ kΩ', 'ア：$0$ V　イ：$100$ kΩ'],
          a: 4, pt: 5,
          e: '電荷 0 のコンデンサーの電圧は $\\dfrac{Q}{C}=0$ なので、直後は $E$ がすべて抵抗にかかる。$R=\\dfrac{E}{I_0}=\\dfrac{6.0}{0.60\\times10^{-3}}=1.0\\times10^{4}$ Ω $=10$ kΩ。' },
        { q: '問2 表とグラフから時定数 $\\tau$ を読み取り、電気容量 $C$ を求めよ。最も適当なものを選べ。',
          c: ['$10$ μF', '$1.0\\times10^{2}$ μF', '$1.0\\times10^{3}$ μF', '$1.0\\times10^{4}$ μF'],
          a: 2, pt: 5,
          e: '$I=0.37\\times0.60\\fallingdotseq0.22$ mA となるのは $t=10$ s なので $\\tau=10$ s。$C=\\dfrac{\\tau}{R}=\\dfrac{10}{1.0\\times10^{4}}=1.0\\times10^{-3}$ F $=1.0\\times10^{3}$ μF。' },
        { q: '問3 $t=0$ から十分に時間がたつまでの $I$-$t$ グラフと $t$ 軸で囲まれた面積は何 C か。最も適当なものを選べ。',
          c: ['$3.0\\times10^{-3}$ C', '$6.0\\times10^{-3}$ C', '$3.6\\times10^{-2}$ C', '$6.0\\times10^{-2}$ C'],
          a: 1, pt: 5,
          e: '$\\displaystyle\\int_0^{\\infty}I_0e^{-t/\\tau}dt=I_0\\tau=0.60\\times10^{-3}\\times10=6.0\\times10^{-3}$ C。最終的な電気量 $CE=1.0\\times10^{-3}\\times6.0$ と一致する。$3.6\\times10^{-2}$ は電池がした仕事 $QE$（J）の数値。' },
        { q: '問4 次の会話文を読み、先生の説明として最も適当なものを選べ。<br>生徒A「表の隣りあう点を直線で結んで台形の面積を足すと、0〜30 s の分は $5.8\\times10^{-3}$ C になったよ。」<br>生徒B「積分で計算した 0〜30 s の値 $Q(1-e^{-3})\\fallingdotseq5.7\\times10^{-3}$ C とずれているね。読み取りの誤差かな。」<br>先生「読み取りだけでなく、台形で近似したこと自体による系統的なずれもあります。（　　）」',
          c: ['グラフは下に凸なので、台形の面積の和は真の面積より大きくなります', 'グラフは下に凸なので、台形の面積の和は真の面積より小さくなります', 'グラフは上に凸なので、台形の面積の和は真の面積より大きくなります', '台形の面積の和は、グラフの形によらず真の面積に等しくなります'],
          a: 0, pt: 5,
          e: '$I$-$t$ グラフは下に凸（$\\dfrac{d^2I}{dt^2}>0$）なので、2点を結ぶ弦は曲線より上にあり、台形の和は真の面積より大きくなる。測定間隔を短くするほどこのずれは小さくなる。' },
        { q: '問5 抵抗だけを $20$ kΩ のものに替え、同じ実験を行った（$E$、$C$ は同じ）。得られる $I$-$t$ グラフについての記述として最も適当なものを選べ。',
          c: ['初めの電流は $0.30$ mA、時定数は $5.0$ s で、グラフと $t$ 軸で囲まれた面積は半分になる', '初めの電流は $0.60$ mA、時定数は $20$ s で、面積は 2 倍になる', '初めの電流は $1.2$ mA、時定数は $5.0$ s で、面積は変わらない', '初めの電流は $0.30$ mA、時定数は $20$ s で、面積は変わらない'],
          a: 3, pt: 5,
          e: '$I_0=\\dfrac{E}{R}=\\dfrac{6.0}{2.0\\times10^{4}}=0.30$ mA、$\\tau=RC=2.0\\times10^{4}\\times1.0\\times10^{-3}=20$ s。面積 $I_0\\tau=CE$ は $R$ によらず $6.0\\times10^{-3}$ C のまま。' }
      ] }
  ]);
})();
