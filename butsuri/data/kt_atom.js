(function () {
  // ---------- 図：光電効果 V0-ν グラフ ----------
  const FIG_PHOTO = '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">' +
    // 格子
    '<line x1="92" y1="20" x2="92" y2="190" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="144" y1="20" x2="144" y2="190" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="196" y1="20" x2="196" y2="190" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="248" y1="20" x2="248" y2="190" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="300" y1="20" x2="300" y2="190" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="40" y1="38" x2="304" y2="38" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="40" y1="74" x2="304" y2="74" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="40" y1="146" x2="304" y2="146" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="40" y1="182" x2="304" y2="182" class="mu" stroke-dasharray="2 3"/>' +
    // 軸
    '<line x1="40" y1="110" x2="306" y2="110" stroke="currentColor"/><polygon points="314,110 306,106 306,114" fill="currentColor"/>' +
    '<line x1="40" y1="195" x2="40" y2="16" stroke="currentColor"/><polygon points="40,8 36,16 44,16" fill="currentColor"/>' +
    '<text x="48" y="16" font-size="12" fill="currentColor">V₀ (V)</text>' +
    '<text x="222" y="104" font-size="11" fill="currentColor">ν (×10¹⁴ Hz)</text>' +
    '<text x="28" y="124" font-size="12" fill="currentColor">0</text>' +
    '<text x="88" y="124" font-size="12" fill="currentColor">2</text>' +
    '<text x="140" y="124" font-size="12" fill="currentColor">4</text>' +
    '<text x="192" y="124" font-size="12" fill="currentColor">6</text>' +
    '<text x="244" y="124" font-size="12" fill="currentColor">8</text>' +
    '<text x="293" y="124" font-size="12" fill="currentColor">10</text>' +
    '<text x="26" y="42" font-size="12" fill="currentColor">2</text>' +
    '<text x="26" y="78" font-size="12" fill="currentColor">1</text>' +
    '<text x="18" y="150" font-size="12" fill="currentColor">−1</text>' +
    '<text x="18" y="186" font-size="12" fill="currentColor">−2</text>' +
    // 直線と測定点
    '<line x1="157" y1="115.2" x2="307.8" y2="29.0" class="ac" stroke-width="2"/>' +
    '<circle cx="196" cy="92.9" r="3.5" class="acf"/>' +
    '<circle cx="222" cy="78.1" r="3.5" class="acf"/>' +
    '<circle cx="248" cy="63.2" r="3.5" class="acf"/>' +
    '<circle cx="274" cy="48.4" r="3.5" class="acf"/>' +
    '<circle cx="300" cy="33.5" r="3.5" class="acf"/>' +
    '</svg>';

  // ---------- 図：計数率の時間変化 ----------
  const FIG_DECAY = '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="85" y1="24" x2="85" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="125" y1="24" x2="125" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="165" y1="24" x2="165" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="205" y1="24" x2="205" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="245" y1="24" x2="245" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="285" y1="24" x2="285" y2="170" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="150" x2="292" y2="150" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="130" x2="292" y2="130" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="110" x2="292" y2="110" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="90" x2="292" y2="90" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="70" x2="292" y2="70" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="50" x2="292" y2="50" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="30" x2="292" y2="30" class="mu" stroke-dasharray="2 3"/>' +
    '<line x1="45" y1="170" x2="300" y2="170" stroke="currentColor"/><polygon points="308,170 300,166 300,174" fill="currentColor"/>' +
    '<line x1="45" y1="170" x2="45" y2="16" stroke="currentColor"/><polygon points="45,8 41,16 49,16" fill="currentColor"/>' +
    '<text x="52" y="16" font-size="12" fill="currentColor">計数率 (/分)</text>' +
    '<text x="252" y="194" font-size="12" fill="currentColor">t (分)</text>' +
    '<text x="36" y="184" font-size="12" fill="currentColor">0</text>' +
    '<text x="78" y="184" font-size="12" fill="currentColor">10</text>' +
    '<text x="118" y="184" font-size="12" fill="currentColor">20</text>' +
    '<text x="158" y="184" font-size="12" fill="currentColor">30</text>' +
    '<text x="198" y="184" font-size="12" fill="currentColor">40</text>' +
    '<text x="238" y="184" font-size="12" fill="currentColor">50</text>' +
    '<text x="278" y="184" font-size="12" fill="currentColor">60</text>' +
    '<text x="17" y="134" font-size="12" fill="currentColor">200</text>' +
    '<text x="17" y="94" font-size="12" fill="currentColor">400</text>' +
    '<text x="17" y="54" font-size="12" fill="currentColor">600</text>' +
    '<polyline points="45,34.0 53,50.6 61,65.0 69,77.6 77,88.5 85,98.0 93,106.3 101,113.5 109,119.8 117,125.2 125,130.0 133,134.1 141,137.7 149,140.9 157,143.6 165,146.0 173,148.1 181,149.9 189,151.4 197,152.8 205,154.0 213,155.0 221,155.9 229,156.7 237,157.4 245,158.0" fill="none" class="ac" stroke-width="2"/>' +
    '<circle cx="45" cy="34" r="3.5" class="acf"/>' +
    '<circle cx="85" cy="98" r="3.5" class="acf"/>' +
    '<circle cx="125" cy="130" r="3.5" class="acf"/>' +
    '<circle cx="165" cy="146" r="3.5" class="acf"/>' +
    '<circle cx="205" cy="154" r="3.5" class="acf"/>' +
    '<circle cx="245" cy="158" r="3.5" class="acf"/>' +
    '</svg>';

  PHYS.kyotei('atom', [
    { id: 'kt-atom-1', u: 'a-photo', title: '光電管で h と仕事関数を測る', time: 900,
      intro: '物理部の生徒が光電管を用いて光電効果の実験を行った。光電管の陰極 K に単色光を当て、陽極 P の電位を K より低くしていくと、ある電圧で電流計の値が 0 になった。このときの P と K の電位差の大きさを<b>阻止電圧</b> $V_0$ とよぶ。飛び出す光電子の運動エネルギーの最大値を $K_0$、電子の電荷の大きさを $e$ とすると $eV_0=K_0$ である。<br>' +
        'フィルターを替えて光の振動数 $\\nu$ を変え、$V_0$ を測定したところ、下の表の結果を得た。表の値をグラフにすると、測定点はほぼ一直線上に並んだ。<br>' +
        'ただし、$e=1.6\\times10^{-19}$ C、$c=3.0\\times10^{8}$ m/s とし、$1$ eV $=1.6\\times10^{-19}$ J とする。',
      fig: FIG_PHOTO,
      table: { cols: ['振動数 $\\nu$（$\\times10^{14}$ Hz）', '阻止電圧 $V_0$（V）'],
        rows: [['6.0', '0.48'], ['7.0', '0.89'], ['8.0', '1.30'], ['9.0', '1.71'], ['10.0', '2.13']] },
      qs: [
        { q: '問1 振動数 $\\nu$ を変えずに、当てる光の強さだけを 2 倍にした。このとき、阻止電圧 $V_0$ は（ア）、陽極 P の電位を K より十分高くしたときの電流（飽和電流）は（イ）。空欄 ア・イ に入る語句の組合せとして最も適当なものを選べ。',
          c: ['ア：大きくなる　イ：大きくなる', 'ア：大きくなる　イ：変わらない', 'ア：変わらない　イ：大きくなる', 'ア：変わらない　イ：変わらない', 'ア：小さくなる　イ：大きくなる', 'ア：小さくなる　イ：変わらない'],
          a: 2, pt: 5,
          e: '光子1個のエネルギー $h\\nu$ は強さによらないので $K_0$ すなわち $V_0$ は変わらない。強さを上げると単位時間に当たる光子数が増え、飛び出す光電子の数が増えるので飽和電流は大きくなる。' },
        { q: '問2 $eV_0=h\\nu-W$（$W$ は陰極の仕事関数）が成り立つとして、表の測定値から求めたプランク定数 $h$ の値として最も適当なものを選べ。',
          c: ['$6.6\\times10^{-35}$ J·s', '$6.6\\times10^{-34}$ J·s', '$6.6\\times10^{-33}$ J·s', '$4.1\\times10^{-15}$ J·s'],
          a: 1, pt: 5,
          e: '傾き $\\dfrac{V_0}{\\nu}=\\dfrac{2.13-0.48}{(10.0-6.0)\\times10^{14}}\\fallingdotseq4.1\\times10^{-15}$ V·s。$h=e\\times(\\text{傾き})=1.6\\times10^{-19}\\times4.1\\times10^{-15}\\fallingdotseq6.6\\times10^{-34}$ J·s。$4.1\\times10^{-15}$ は $e$ を掛け忘れた値。' },
        { q: '問3 グラフの直線を $\\nu=0$ まで延長して考える。陰極 K の仕事関数 $W$ は何 eV か。最も適当なものを選べ。',
          c: ['$0.48$ eV', '$1.3$ eV', '$2.0$ eV', '$4.8$ eV'],
          a: 2, pt: 5,
          e: '$V_0=\\dfrac{h}{e}\\nu-\\dfrac{W}{e}$ の縦軸切片が $-\\dfrac{W}{e}$。$\\nu=6.0\\times10^{14}$ Hz で $0.48$ V、傾き $0.41$ V/($10^{14}$ Hz) より切片は $0.48-6.0\\times0.41\\fallingdotseq-2.0$ V なので $W=2.0$ eV。$4.8$ は限界振動数（$\\times10^{14}$ Hz）の数値。' },
        { q: '問4 次の会話文を読み、生徒Bの予想として正しいものを選べ。<br>生徒A「陰極を仕事関数がもっと大きい金属に替えたら、グラフはどうなるかな。」<br>生徒B「$eV_0=h\\nu-W$ で考えると、直線は（　　）はずだよ。」',
          c: ['傾きが大きくなり、横軸との交点は変わらない', '傾きが小さくなり、横軸との交点は右へずれる', '傾きも横軸との交点も変わらず、直線全体が上へずれる', '傾きは変わらず、下へ平行移動して、横軸との交点は右へずれる'],
          a: 3, pt: 5,
          e: '傾き $\\dfrac{h}{e}$ は金属によらない定数。$W$ が大きいと縦軸切片 $-\\dfrac{W}{e}$ が下がり、限界振動数 $\\nu_0=\\dfrac{W}{h}$ は大きくなる（横軸との交点が右へ）。' },
        { q: '問5 同じ光電管に波長 $4.0\\times10^{-7}$ m の光を当てた。飛び出す光電子の運動エネルギーの最大値 $K_0$ は何 eV か。グラフを用いて最も適当なものを選べ。',
          c: ['$0.89$ eV', '$1.1$ eV', '$2.0$ eV', '$3.1$ eV'],
          a: 1, pt: 5,
          e: '$\\nu=\\dfrac{c}{\\lambda}=\\dfrac{3.0\\times10^{8}}{4.0\\times10^{-7}}=7.5\\times10^{14}$ Hz。グラフからこのとき $V_0\\fallingdotseq0.41\\times7.5-2.0\\fallingdotseq1.1$ V なので $K_0=1.1$ eV。$3.1$ eV は光子のエネルギー $h\\nu$ そのもの（$W$ を引き忘れ）。' }
      ] },

    { id: 'kt-atom-2', u: 'a-nuc', title: 'GM計数管で半減期を測る', time: 900,
      intro: 'β⁻崩壊する放射性同位体を含む線源を GM 計数管の前に置き、1 分間あたりの計数（計数率）を 10 分ごとに測定した。測定はいずれも十分な回数をくり返した平均値で、結果は下の表とグラフのようになった。<br>' +
        '生徒A「計数率は 680 から 360 へ、10 分でほぼ半分になったね。でも 20 分から 30 分では 200 から 120 で、半分になっていないよ。」<br>' +
        '生徒B「半減期は一定のはずなのに、おかしいね。」<br>' +
        '先生「実験の最後に線源を遠ざけて測ると、計数率は毎分 40 だったよ。これは自然放射線（バックグラウンド）によるもので、時間によらず一定と考えてよい。」',
      fig: FIG_DECAY,
      table: { cols: ['時刻 $t$（分）', '計数率（/分）'],
        rows: [['0', '680'], ['10', '360'], ['20', '200'], ['30', '120'], ['40', '80'], ['50', '60']] },
      qs: [
        { q: '問1 β⁻崩壊によって、原子核の質量数は（ア）、原子番号は（イ）。空欄 ア・イ に入る語句の組合せとして最も適当なものを選べ。',
          c: ['ア：4 減る　イ：1 増える', 'ア：4 減る　イ：1 減る', 'ア：1 増える　イ：1 増える', 'ア：1 増える　イ：1 減る', 'ア：変わらない　イ：1 増える', 'ア：変わらない　イ：1 減る'],
          a: 4, pt: 5,
          e: 'β⁻崩壊では核内の中性子1個が陽子に変わり電子を放出する。核子数は変わらないので質量数は不変、陽子が1個増えるので原子番号は1増える。' },
        { q: '問2 先生の話をふまえると、この放射性同位体の半減期は何分か。最も適当なものを選べ。',
          c: ['$10$ 分', '$11$ 分', '$13$ 分', '$20$ 分'],
          a: 0, pt: 5,
          e: '線源による計数率は測定値から 40 を引いた 640, 320, 160, 80, 40, 20 で、10 分ごとに正確に半分になる。$11$ 分は測定値 680 の半分 340 になる時刻を表から読んだ誤り。' },
        { q: '問3 測定を続けたとき、$t=60$ 分での計数率（測定値）として予想される値はいくらか。最も適当なものを選べ。',
          c: ['$10$ /分', '$30$ /分', '$50$ /分', '$60$ /分'],
          a: 2, pt: 5,
          e: '線源による分は $640\\times\\left(\\dfrac12\\right)^{6}=10$ /分。これにバックグラウンド $40$ /分が加わり $50$ /分。$10$ は加え忘れ、$30$ は測定値 60 をそのまま半分にした誤り。' },
        { q: '問4 放射性崩壊は確率的に起こるため、同じ条件で測っても計数は測定ごとにばらつく。各時刻の計数率をより精度よく求める方法として最も適当なものを選べ。',
          c: ['測定のたびに線源と計数管の距離を変え、その平均をとる', '各時刻での計数時間を（半減期より十分短い範囲で）長くし、総計数を多くする', 'バックグラウンドの測定を省き、そのぶん線源の測定回数を増やす', '計数管を線源から遠ざけ、計数率を小さくする'],
          a: 1, pt: 5,
          e: '計数 $N$ のばらつきはおよそ $\\sqrt{N}$ で、相対的なばらつき $\\dfrac{1}{\\sqrt{N}}$ は総計数を増やすほど小さい。ただし計数時間が半減期に比べ長いと、その間に計数率自体が変わってしまう。距離を変える・遠ざけるのは条件を乱すか計数を減らす。' },
        { q: '問5 この計数管は、線源で起こる崩壊のうち $10$ % だけを検出する。$t=0$ における線源中の放射性原子核の数 $N_0$ はおよそいくらか。ただし、半減期を $T$ とすると単位時間あたりの崩壊数は $\\dfrac{0.69}{T}N$（$N$ はその時刻の原子核数）で表される。最も適当なものを選べ。',
          c: ['$9.3\\times10^{3}$', '$4.4\\times10^{4}$', '$6.4\\times10^{4}$', '$9.3\\times10^{4}$'],
          a: 3, pt: 5,
          e: '$t=0$ で線源による計数率は $640$ /分、検出率 10 % より崩壊数は $6400$ /分。$N_0=\\dfrac{6400\\times10}{0.69}\\fallingdotseq9.3\\times10^{4}$。$9.3\\times10^{3}$ は検出率の補正忘れ、$4.4\\times10^{4}$ は $0.69$ を掛けた誤り。' }
      ] }
  ]);
})();
