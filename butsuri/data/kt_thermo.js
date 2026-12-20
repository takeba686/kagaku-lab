PHYS.kyotei('thermo', [
  { id:'kt-thermo-1', u:'t-gas', title:'注射器に閉じ込めた気体の圧力と体積', time:900,
    intro:'注射器にヘリウムを閉じ込め、先端を細い管で圧力センサーにつないだ。ヘリウムは単原子分子理想気体とみなせ、管の内部の体積や気体の漏れは無視できる。ピストンはなめらかに動く。<br>実験1：注射器を $27$ ℃（$300$ K）の水そうに入れ、ピストンをゆっくり押し引きして、温度を一定に保ちながら体積 $V$ と圧力 $P$ を測定した。結果を表に示す。<br>気体定数を $R=8.3$ J/(mol·K)、大気圧を $1.00\\times10^5$ Pa $=100$ kPa とし、$1$ mL $=1.0\\times10^{-6}$ m³ である。',
    fig:'<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="20" y="20" width="280" height="90" rx="6" fill="none" stroke="currentColor" class="mu"/>' +
      '<text x="26" y="104" font-size="12" fill="currentColor">水そう（一定温度）</text>' +
      '<rect x="80" y="45" width="140" height="34" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<rect x="82" y="47" width="88" height="30" fill="currentColor" class="acf" opacity="0.35"/>' +
      '<line x1="170" y1="45" x2="170" y2="79" stroke="currentColor" stroke-width="4"/>' +
      '<line x1="170" y1="62" x2="250" y2="62" stroke="currentColor" stroke-width="3"/>' +
      '<line x1="250" y1="50" x2="250" y2="74" stroke="currentColor" stroke-width="3"/>' +
      '<text x="108" y="66" font-size="12" fill="currentColor">He</text>' +
      '<text x="176" y="40" font-size="12" fill="currentColor">ピストン</text>' +
      '<path d="M80,62 L60,62 L60,12" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<rect x="40" y="2" width="70" height="14" fill="none" stroke="currentColor"/>' +
      '<text x="114" y="13" font-size="12" fill="currentColor">圧力センサー</text>' +
      '</svg>',
    table:{ cols:['体積 $V$ (mL)','圧力 $P$ (kPa)'], rows:[['20','100'],['25','80'],['40','50'],['50','40']] },
    qs:[
      { q:'問1 実験1の結果から、温度一定のとき $P$ と $V$ の関係を確かめたい。次の文中の空欄 ア・イ に入る語句の組合せとして最も適当なものを選べ。<br>「縦軸に $P$、横軸に ( ア ) をとってグラフを描き、それが ( イ ) になることを確かめればよい。」',
        c:['ア：$V$　イ：原点を通る直線','ア：$V$　イ：右下がりの直線','ア：$\\dfrac{1}{V}$　イ：右下がりの直線','ア：$\\dfrac{1}{V}$　イ：原点を通る直線','ア：$V^2$　イ：原点を通る直線','ア：$V^2$　イ：右下がりの直線'],
        a:3, e:'表では $PV$ がどれも $2000$ kPa·mL で一定（ボイルの法則）なので $P=\\dfrac{2000}{V}$。$P$ と $\\dfrac1V$ は比例し、原点を通る直線になる。$P$–$V$ グラフは双曲線で直線にはならない。', pt:5 },
      { q:'問2 注射器内のヘリウムの物質量として最も適当なものを選べ。',
        c:['$8.0\\times10^{-4}$ mol','$8.0\\times10^{-3}$ mol','$8.0\\times10^{-2}$ mol','$0.80$ mol'],
        a:0, e:'$PV=1.00\\times10^5\\times20\\times10^{-6}=2.0$ J。$n=\\dfrac{PV}{RT}=\\dfrac{2.0}{8.3\\times300}\\fallingdotseq8.0\\times10^{-4}$ mol。mL を L として換算すると $0.80$ mol になってしまう。', pt:5 },
      { q:'問3 実験2：体積 $20$ mL・圧力 $100$ kPa・$27$ ℃ の状態からピストンを固定し、注射器を $87$ ℃ の湯に入れて十分に時間がたつのを待った。このときの圧力として最も適当なものを選べ。',
        c:['$83$ kPa','$100$ kPa','$120$ kPa','$3.2\\times10^2$ kPa'],
        a:2, e:'体積一定なので $\\dfrac{P}{T}$ が一定。$P=100\\times\\dfrac{360}{300}=120$ kPa。セルシウス温度の比 $\\dfrac{87}{27}$ を使うと $3.2\\times10^2$ kPa という誤りになる。', pt:5 },
      { q:'問4 実験3：体積 $20$ mL・圧力 $100$ kPa・$27$ ℃ の状態からピストンを自由に動けるようにし（外側は大気圧）、気体をゆっくり $87$ ℃ まで温めた。図の A→B はこの変化を表し、曲線は実験1の測定点を結んだものである。次の文中の空欄 ア・イ に入る数値の組合せとして最も適当なものを選べ。<br>「A→B で気体が外部にした仕事は ( ア ) であり、気体が吸収した熱量は ( イ ) である。」',
        fig:'<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="40" y1="170" x2="310" y2="170" stroke="currentColor"/>' +
          '<line x1="40" y1="170" x2="40" y2="12" stroke="currentColor"/>' +
          '<rect x="140" y="40" width="20" height="130" fill="currentColor" class="acf" opacity="0.3"/>' +
          '<polyline points="130,25.6 145,46.2 160,61.7 175,73.7 190,83.3 205,91.2 220,97.8 235,103.3 250,108.1 265,112.2 280,115.8 295,119.0 310,121.9" fill="none" stroke="currentColor" class="mu" stroke-width="1.5"/>' +
          '<circle cx="140" cy="40" r="3" fill="currentColor"/>' +
          '<circle cx="165" cy="66" r="3" fill="currentColor"/>' +
          '<circle cx="240" cy="105" r="3" fill="currentColor"/>' +
          '<circle cx="290" cy="118" r="3" fill="currentColor"/>' +
          '<line x1="140" y1="40" x2="160" y2="40" stroke="currentColor" class="ac" stroke-width="2.5"/>' +
          '<polygon points="160,40 152,36 152,44" fill="currentColor"/>' +
          '<text x="128" y="34" font-size="13" fill="currentColor">A</text>' +
          '<text x="160" y="34" font-size="13" fill="currentColor">B</text>' +
          '<line x1="40" y1="40" x2="140" y2="40" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
          '<text x="10" y="44" font-size="12" fill="currentColor">100</text>' +
          '<text x="130" y="184" font-size="11" fill="currentColor">20</text>' +
          '<text x="156" y="184" font-size="11" fill="currentColor">24</text>' +
          '<text x="234" y="184" font-size="11" fill="currentColor">40</text>' +
          '<text x="284" y="184" font-size="11" fill="currentColor">50</text>' +
          '<text x="46" y="14" font-size="12" fill="currentColor">P (kPa)</text>' +
          '<text x="262" y="160" font-size="12" fill="currentColor">V (mL)</text>' +
          '</svg>',
        c:['ア：$0.40$ J　イ：$0.60$ J','ア：$0.40$ J　イ：$1.0$ J','ア：$0.40$ J　イ：$1.4$ J','ア：$0.60$ J　イ：$0.60$ J','ア：$0.60$ J　イ：$1.0$ J','ア：$0.60$ J　イ：$1.4$ J'],
        a:1, e:'定圧なので $V$ は $20\\times\\dfrac{360}{300}=24$ mL。$W=P\\Delta V=1.00\\times10^5\\times4.0\\times10^{-6}=0.40$ J（図の網かけ部分の面積）。$\\Delta U=\\dfrac32nR\\Delta T=\\dfrac32P\\Delta V=0.60$ J なので $Q=\\Delta U+W=1.0$ J。', pt:5 },
      { q:'問5 次の会話文中の空欄に入る説明として最も適当なものを選べ。<br>生徒X「実験1でピストンを素早く押し込んで、すぐに圧力を読んだら、$PV$ の値が $2000$ kPa·mL より大きくなったよ。」<br>生徒Y「それは、(　　　　) からだと考えられるね。ゆっくり押せば $2000$ kPa·mL に近づくはずだよ。」',
        c:['気体の物質量が増えた','気体が外部に熱を放出して温度が下がった','ボイルの法則は圧縮の速さによらず成り立つので、単なる読み取りの誤り','気体が外部から仕事をされ、周囲へ熱が逃げる前に内部エネルギーが増えて温度が上がった'],
        a:3, e:'素早い圧縮はほぼ断熱変化で、$Q\\fallingdotseq0$ だから $\\Delta U=W_{\\text{された}}>0$、温度が上がる。$PV=nRT$ より $T$ が上がれば $PV$ は大きくなる。ゆっくり押すと熱が水へ逃げて等温に近づく。', pt:5 }
    ] },

  { id:'kt-thermo-2', u:'t-heat', title:'熱量計で金属の比熱を測る', time:900,
    intro:'断熱材で囲んだアルミニウム製の容器（かくはん棒・温度計を含む）を熱量計として用い、金属球の比熱を測定する。水の比熱を $4.2$ J/(g·K) とする。<br>実験1（容器の熱容量の測定）：容器に $20.0$ ℃ の水 $100$ g を入れ、全体が $20.0$ ℃ になってから $60.0$ ℃ の湯 $50$ g を加えてよくかき混ぜると、全体の温度は $32.0$ ℃ になった。この実験では周囲への熱の出入りは無視できるものとする。<br>実験2（比熱の測定）：容器の水を入れ替え、$20.0$ ℃ の水 $150$ g を入れた。沸騰水中で $100.0$ ℃ にした質量 $250$ g の金属球を、時刻 $t=2$ min に容器に入れてかき混ぜた。温度と時刻の関係は図のようになり、最高温度は $29.8$ ℃ で、その後は一定の割合でゆっくり下がった。この直線部分を $t=2$ min まで延長（破線）すると $30.0$ ℃ になった。数値は表にまとめてある。',
    fig:'<svg viewBox="0 0 320 185" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="40" y1="165" x2="305" y2="165" stroke="currentColor"/>' +
      '<line x1="40" y1="165" x2="40" y2="15" stroke="currentColor"/>' +
      '<line x1="40" y1="50" x2="90" y2="50" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
      '<line x1="40" y1="150" x2="90" y2="150" stroke="currentColor" class="mu" stroke-dasharray="3 3"/>' +
      '<line x1="90" y1="165" x2="90" y2="50" stroke="currentColor" class="mu" stroke-dasharray="2 3"/>' +
      '<path d="M40,150 L90,150 C94,110 98,70 105,62 C112,55 120,53 140,52 L290,58" fill="none" stroke="currentColor" class="ac" stroke-width="2.5"/>' +
      '<line x1="140" y1="52" x2="90" y2="50" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>' +
      '<text x="4" y="54" font-size="12" fill="currentColor">30.0</text>' +
      '<text x="4" y="154" font-size="12" fill="currentColor">20.0</text>' +
      '<text x="84" y="179" font-size="12" fill="currentColor">2</text>' +
      '<line x1="290" y1="165" x2="290" y2="169" stroke="currentColor"/>' +
      '<text x="282" y="179" font-size="12" fill="currentColor">10</text>' +
      '<text x="30" y="179" font-size="12" fill="currentColor">0</text>' +
      '<text x="46" y="14" font-size="12" fill="currentColor">温度 (℃)</text>' +
      '<text x="240" y="150" font-size="12" fill="currentColor">時刻 t (min)</text>' +
      '<text x="150" y="44" font-size="12" fill="currentColor">最高 29.8</text>' +
      '<text x="96" y="110" font-size="12" fill="currentColor">金属球を入れる</text>' +
      '</svg>',
    table:{ cols:['実験','測定量','値'], rows:[['1','容器内の水','20.0 ℃, 100 g'],['1','加えた湯','60.0 ℃, 50 g'],['1','混合後の温度','32.0 ℃'],['2','容器内の水','20.0 ℃, 150 g'],['2','金属球','100.0 ℃, 250 g'],['2','最高温度／延長した値','29.8 ℃／30.0 ℃']] },
    qs:[
      { q:'問1 実験1の結果から、容器の熱容量として最も適当なものを選べ。',
        c:['$35$ J/K','$70$ J/K','$1.4\\times10^2$ J/K','$4.9\\times10^2$ J/K'],
        a:1, e:'湯が放出した熱 $50\\times4.2\\times28=5880$ J $=(100\\times4.2+C)\\times12$ より $420+C=490$、$C=70$ J/K。$490$ J/K は水の分を引き忘れた値。', pt:5 },
      { q:'問2 実験2で、比熱の計算に用いる「混合後の温度」について述べた次の文中の空欄 ア・イ に入る語句の組合せとして最も適当なものを選べ。<br>「混合後の温度としては ( ア ) を用いるのがよい。これは ( イ ) ためである。」',
        c:['ア：$t=10$ min の温度　イ：容器から周囲へ熱が逃げる影響を補正する','ア：$t=10$ min の温度　イ：金属の比熱が温度によって変わる影響を補正する','ア：最高温度 $29.8$ ℃　イ：容器から周囲へ熱が逃げる影響を補正する','ア：最高温度 $29.8$ ℃　イ：金属の比熱が温度によって変わる影響を補正する','ア：直線部分を延長した $30.0$ ℃　イ：容器から周囲へ熱が逃げる影響を補正する','ア：直線部分を延長した $30.0$ ℃　イ：金属の比熱が温度によって変わる影響を補正する'],
        a:4, e:'温度がゆっくり下がるのは周囲へ熱が逃げているため。最高温度に達するまでの間にも熱は逃げているので、直線を投入時刻まで延長した $30.0$ ℃ が「熱が逃げなかった場合」の温度の推定値になる。', pt:5 },
      { q:'問3 問1・問2の結果を用いると、金属球の比熱はいくらか。最も適当なものを選べ。',
        c:['$0.28$ J/(g·K)','$0.36$ J/(g·K)','$0.40$ J/(g·K)','$0.56$ J/(g·K)'],
        a:2, e:'水と容器の熱容量は $150\\times4.2+70=700$ J/K。$700\\times(30.0-20.0)=250\\times c\\times(100.0-30.0)$ より $c=\\dfrac{7000}{17500}=0.40$ J/(g·K)。容器を無視すると $0.36$ J/(g·K) になる。', pt:5 },
      { q:'問4 実験2の誤差についての次の会話文中の空欄 ア・イ に入る語句の組合せとして最も適当なものを選べ。ただし、金属球の質量は乾いた状態で測ったものとし、計算は問3と同じく金属球の初めの温度を $100.0$ ℃ として行う。<br>生徒X「金属球を沸騰水から取り出して容器に入れるまでに、空気中で金属球の温度が少し下がっていたとすると、求めた比熱は真の値と比べて ( ア ) ね。」<br>生徒Y「金属球の表面に沸騰水が少し付いたまま容器に入れてしまった場合は、求めた比熱は真の値と比べて ( イ ) はずだよ。」',
        c:['ア：大きくなる　イ：大きくなる','ア：大きくなる　イ：小さくなる','ア：大きくなる　イ：変わらない','ア：小さくなる　イ：大きくなる','ア：小さくなる　イ：小さくなる','ア：小さくなる　イ：変わらない'],
        a:3, e:'ア：実際の初温 $T_0<100$ ℃ だと、金属が出した熱 $=mc(T_0-30)$ を $m\\times70$ で割ることになり、求めた $c$ は真の値より小さい。イ：付いた熱湯が余分な熱を水に与えるので、水が得た熱が金属の分より大きく見積もられ、$c$ は大きく求まる。', pt:5 },
      { q:'問5 次の会話文中の空欄に入る数値として最も適当なものを選べ。<br>生徒X「同じ質量 $250$ g のアルミニウム球（比熱 $0.90$ J/(g·K)）で実験2と同じことをしたら、比熱が2倍以上だから、水の温度上昇も2倍以上の $22.5$ K くらいになるのかな。」<br>先生「金属球の温度も下がり方が変わるから、単純な比例にはならないよ。熱の出入りが無視できるとして計算してごらん。」<br>生徒Y「計算すると、混合後の温度は約 (　　) ℃ になります。」',
        c:['$30$','$39$','$43$','$60$'],
        a:1, e:'$250\\times0.90\\times(100-T)=700\\times(T-20)$ より $225(100-T)=700(T-20)$、$T=\\dfrac{36500}{925}\\fallingdotseq39$ ℃。$43$ ℃ は温度上昇を比熱に比例させた誤り（金属球の温度差が小さくなることを無視）。', pt:5 }
    ] }
]);
