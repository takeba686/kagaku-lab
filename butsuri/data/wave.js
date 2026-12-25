(function () {
  // ---- 図のための小さな道具（このファイル内だけで使う） ----
  const UD = ['大きくなる', '小さくなる', '変わらない'];
  const svg = (h, body) => `<svg viewBox="0 0 320 ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const ln = (x1, y1, x2, y2, c = '', ex = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor"${c ? ` class="${c}"` : ''}${ex}/>`;
  const tx = (x, y, s) => `<text x="${x}" y="${y}" font-size="13" fill="currentColor">${s}</text>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" class="acf" fill="currentColor"/>`;
  const dash = ' stroke-dasharray="4 4"';
  function arr(x1, y1, x2, y2, c = '') {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const hx = x2 - ux * 8, hy = y2 - uy * 8;
    const p = `${x2},${y2} ${(hx - uy * 4).toFixed(1)},${(hy + ux * 4).toFixed(1)} ${(hx + uy * 4).toFixed(1)},${(hy - ux * 4).toFixed(1)}`;
    return ln(x1, y1, hx.toFixed(1), hy.toFixed(1), c) + `<polygon points="${p}" fill="currentColor"${c ? ` class="${c === 'ac' ? 'acf' : c}"` : ''}/>`;
  }
  function sine(x0, x1, yc, A, lam, ph = 0, c = 'ac', dashed = false) {
    const pts = [];
    for (let x = x0; x <= x1 + 0.01; x += 4) pts.push(x.toFixed(1) + ',' + (yc - A * Math.sin(2 * Math.PI * (x - x0) / lam + ph)).toFixed(1));
    return `<polyline points="${pts.join(' ')}" fill="none" stroke="currentColor" stroke-width="2" class="${c}"${dashed ? dash : ''}/>`;
  }
  const fm = x => String(Math.round(x * 10) / 10);

  // y-x グラフ（+x 向きに進む正弦波）
  const waveBase = arr(10, 75, 312, 75, 'mu') + tx(302, 92, 'x') + arr(20, 140, 20, 10, 'mu') + tx(26, 18, 'y') + sine(20, 300, 75, 40, 160)
    + arr(225, 12, 300, 12, 'ac') + tx(160, 17, '進行方向');
  const FIG_PQRS = svg(150, waveBase + dot(20, 75) + dot(60, 35) + dot(100, 75) + dot(140, 115)
    + tx(26, 92, 'P') + tx(56, 26, 'Q') + tx(104, 68, 'R') + tx(144, 134, 'S'));
  const FIG_O = svg(150, waveBase + dot(20, 75) + tx(6, 92, 'O'));
  const FIG_LONG = svg(160, arr(10, 75, 312, 75, 'mu') + tx(302, 92, 'x') + sine(20, 300, 75, 40, 160)
    + dot(20, 75) + dot(60, 35) + dot(100, 75) + dot(140, 115)
    + tx(26, 92, 'A') + tx(56, 26, 'B') + tx(104, 68, 'C') + tx(144, 134, 'D')
    + tx(80, 155, '※ x 軸正の向きの変位を上向きに表示'));
  const FIG_STRING = svg(160, ln(30, 35, 30, 115, '', ' stroke-width="3"') + ln(290, 35, 290, 115, '', ' stroke-width="3"')
    + sine(30, 290, 75, 30, 520 / 3) + sine(30, 290, 75, 30, 520 / 3, Math.PI, 'ac', true)
    + ln(30, 132, 290, 132, 'mu') + ln(30, 126, 30, 138, 'mu') + ln(290, 126, 290, 138, 'mu') + tx(155, 150, 'L'));
  const FIG_OBLIQUE = svg(150, ln(15, 120, 305, 120, 'mu') + arr(90, 120, 155, 120, 'ac') + tx(150, 138, 'u')
    + ln(90, 120, 230, 40, '', dash) + `<path d="M 115 120 A 25 25 0 0 0 111.7 107.6" fill="none" stroke="currentColor"/>`
    + tx(120, 113, 'θ') + dot(90, 120) + tx(72, 140, 'S（音源）') + dot(230, 40) + tx(238, 44, 'P（観測者）'));
  const FIG_REFR = svg(160, `<rect x="20" y="80" width="280" height="75" class="acf" fill="currentColor" opacity="0.12"/>`
    + ln(20, 80, 300, 80) + ln(160, 10, 160, 155, 'mu', dash)
    + arr(91, 40, 160, 80, 'ac') + arr(160, 80, 200, 149, 'ac')
    + tx(26, 30, '空気') + tx(26, 145, 'ガラス') + tx(126, 50, '60°') + tx(168, 132, '30°'));
  const FIG_WEDGE = svg(165, `<rect x="20" y="130" width="280" height="14" fill="none" stroke="currentColor"/>`
    + ln(20, 130, 292, 95) + ln(20, 122, 292, 87)
    + `<rect x="292" y="95" width="8" height="35" class="acf" fill="currentColor"/>` + tx(305, 117, 'D')
    + arr(90, 8, 90, 52, 'ac') + arr(150, 8, 150, 52, 'ac') + arr(210, 8, 210, 52, 'ac') + tx(222, 28, '単色光')
    + tx(6, 136, 'O') + ln(20, 156, 296, 156, 'mu') + ln(20, 150, 20, 162, 'mu') + ln(296, 150, 296, 162, 'mu') + tx(152, 152, 'L'));
  const FIG_YOUNG = svg(170, ln(40, 15, 40, 55) + ln(40, 65, 40, 95) + ln(40, 105, 40, 145)
    + tx(14, 64, 'S₁') + tx(14, 104, 'S₂') + ln(290, 15, 290, 145)
    + ln(40, 80, 290, 80, 'mu', dash) + ln(40, 60, 290, 40, 'ac') + ln(40, 100, 290, 40, 'ac')
    + dot(290, 40) + tx(296, 44, 'P') + tx(296, 85, 'O') + tx(298, 65, 'x') + tx(48, 85, 'd')
    + ln(40, 160, 290, 160, 'mu') + ln(40, 154, 40, 166, 'mu') + ln(290, 154, 290, 166, 'mu') + tx(160, 155, 'L'));
  const FIG_CHAIN_DOP = svg(140, ln(15, 100, 305, 100, 'mu') + dot(70, 100) + arr(70, 82, 130, 82, 'ac') + tx(96, 76, 'u') + tx(48, 122, '音源 S')
    + ln(250, 55, 250, 125, 'ac', ' stroke-width="4"') + arr(240, 45, 185, 45, 'ac') + tx(208, 38, 'w') + tx(228, 140, '反射板 R')
    + arr(270, 100, 310, 100, 'mu') + tx(296, 118, 'x'));
  const FIG_NEWTON = svg(170, `<rect x="30" y="120" width="260" height="20" fill="none" stroke="currentColor"/>`
    + `<path d="M 60 60 L 260 60 L 260 88 Q 160 152 60 88 Z" fill="currentColor" class="acf" opacity="0.15" stroke="currentColor"/>`
    + ln(215, 110, 215, 120, 'ac', ' stroke-width="2"') + tx(220, 117, 'd') + tx(154, 116, 'O')
    + ln(160, 152, 215, 152, 'mu') + ln(160, 146, 160, 158, 'mu') + ln(215, 146, 215, 158, 'mu') + tx(183, 168, 'r')
    + arr(110, 6, 110, 50, 'ac') + arr(210, 6, 210, 50, 'ac') + tx(222, 28, '波長 λ') + tx(28, 54, '曲率半径 R'));

  PHYS.field({
    id: 'wave', name: '波動', title: '波動ラボ',
    units: [
      { id: 'w-basic', name: '波の基本・波の式' },
      { id: 'w-super', name: '重ね合わせ・定常波' },
      { id: 'w-sound', name: '音波・弦と気柱' },
      { id: 'w-doppler', name: 'ドップラー効果' },
      { id: 'w-refr', name: '反射・屈折・レンズ' },
      { id: 'w-interf', name: '光の干渉・回折' }
    ],
    special: { name: '増減ジャッジ', sub: '大きく？小さく？' },

    q: [
      // ===== 波の基本・波の式 =====
      { id: 'wave-001', u: 'w-basic', k: '暗記', q: '波の速さ $v$、振動数 $f$、波長 $\\lambda$ の関係は？',
        c: ['$v=f\\lambda$', '$v=\\dfrac{f}{\\lambda}$', '$v=\\dfrac{\\lambda}{f}$', '$v=f^2\\lambda$'],
        e: '1周期 $T=\\dfrac1f$ の間に波は1波長進むので $v=\\dfrac{\\lambda}{T}=f\\lambda$。' },
      { id: 'wave-002', u: 'w-basic', k: '暗記', q: '縦波はどれ？',
        c: ['空気中を伝わる音波', '弦を伝わる波', '真空中を伝わる光', 'ぴんと張ったロープを伝わる波'],
        e: '媒質の振動方向が進行方向と同じなのが縦波（疎密波）。空気中の音波は縦波。弦・ロープの波と光は横波。' },
      { id: 'wave-003', u: 'w-basic', k: '思考', q: '原点 O の媒質が $y=A\\sin\\dfrac{2\\pi t}{T}$ で振動し、この振動が x 軸正の向きに速さ $v$ で伝わる。位置 $x\\,(>0)$ の媒質の変位は？',
        c: ['$y=A\\sin\\dfrac{2\\pi}{T}\\left(t-\\dfrac{x}{v}\\right)$', '$y=A\\sin\\dfrac{2\\pi}{T}\\left(t+\\dfrac{x}{v}\\right)$', '$y=A\\sin\\dfrac{2\\pi}{T}\\left(\\dfrac{x}{v}-t\\right)$', '$y=A\\sin\\dfrac{2\\pi}{T}\\left(t-\\dfrac{v}{x}\\right)$'],
        e: '位置 $x$ の媒質は原点の振動を $\\dfrac{x}{v}$ だけ遅れて繰り返す。$t$ を $t-\\dfrac{x}{v}$ に置き換えればよい（$vT=\\lambda$ で $A\\sin2\\pi\\left(\\dfrac tT-\\dfrac x\\lambda\\right)$）。',
        h: '原点の振動が位置 x に届くまでの時間は？' },
      { id: 'wave-004', u: 'w-basic', k: '思考', fig: FIG_PQRS, q: 'x 軸正の向きに進む横波の、ある瞬間の波形（図）。点 R の媒質の速度の向きは？',
        c: ['y 軸正の向き', 'y 軸負の向き', '速度は 0', 'x 軸正の向き'],
        e: '波形を少し右にずらすと、R には左隣の山 Q 側の高い部分がやってくるので R は上がる。式では $v_y=-v\\dfrac{\\partial y}{\\partial x}$ で、R は傾きが負なので $v_y>0$。',
        h: '少し後の波形を描いてみる' },
      { id: 'wave-005', u: 'w-basic', k: '思考', fig: FIG_O, q: '図は x 軸正の向きに進む横波の時刻 $t=0$ の波形。周期を $T$、振幅を $A$ とするとき、原点 O の媒質の変位 $y$ を表す式は？',
        c: ['$y=-A\\sin\\dfrac{2\\pi t}{T}$', '$y=A\\sin\\dfrac{2\\pi t}{T}$', '$y=A\\cos\\dfrac{2\\pi t}{T}$', '$y=-A\\cos\\dfrac{2\\pi t}{T}$'],
        e: '$t=0$ で O は $y=0$。波形を右にずらすと O には左側（谷側）がやってくるので、O はまず負の向きに動く。よって $-A\\sin\\dfrac{2\\pi t}{T}$。',
        h: 't=0 の直後に O は上がる？下がる？' },
      { id: 'wave-006', u: 'w-basic', k: '暗算', q: '振動数 $500$ Hz、波長 $0.68$ m の音波の速さは？',
        c: ['$340$ m/s', '$170$ m/s', '$680$ m/s', '$735$ m/s'],
        e: '$v=f\\lambda=500\\times0.68=340$ m/s。' },
      { id: 'wave-007', u: 'w-basic', k: '暗算', q: '$y=0.20\\sin\\pi(4t-2x)$（単位は m, s）で表される波の速さと向きは？',
        c: ['x 軸正の向きに $2.0$ m/s', 'x 軸負の向きに $2.0$ m/s', 'x 軸正の向きに $0.50$ m/s', 'x 軸正の向きに $8.0$ m/s'],
        e: '$\\pi(4t-2x)=2\\pi\\left(\\dfrac{t}{0.5}-\\dfrac{x}{1}\\right)$ より $T=0.5$ s、$\\lambda=1$ m、$v=\\dfrac{\\lambda}{T}=2.0$ m/s。$t$ と $x$ の符号が逆なので正の向きに進む。',
        h: '2π(t/T − x/λ) の形に直す' },
      { id: 'wave-008', u: 'w-basic', k: '思考', t: ['dim'], q: '浅い水面を伝わる波の速さ $v$ は、重力加速度 $g$ と水深 $h$ だけで決まるとする。次元から考えて正しい形は？（数係数は1とする）',
        c: ['$\\sqrt{gh}$', '$gh$', '$\\sqrt{\\dfrac{g}{h}}$', '$\\sqrt{\\dfrac{h}{g}}$'],
        e: '$[g]=$ m/s²、$[h]=$ m。$gh$ は m²/s² なので $\\sqrt{gh}$ が m/s。$\\sqrt{g/h}$ は 1/s、$\\sqrt{h/g}$ は s で速さにならない。',
        h: '単位をそろえてみる' },
      { id: 'wave-009', u: 'w-basic', k: '暗記', q: '同じ正弦波の上で、振動の位相が $\\pi$ ずれている最も近い2点間の距離は？',
        c: ['$\\dfrac{\\lambda}{2}$', '$\\lambda$', '$\\dfrac{\\lambda}{4}$', '$2\\lambda$'],
        e: '1波長で位相は $2\\pi$ 変わる。位相差 $\\pi$ は $\\dfrac{\\lambda}{2}$。' },
      { id: 'wave-010', u: 'w-basic', k: '思考', fig: FIG_LONG, q: '縦波の変位を横波のように表した図（x 軸正の向きの変位を上向きに表示）。媒質が最も密なのはどの点？',
        c: ['C', 'A', 'B', 'D'],
        e: 'C の左側の媒質は右（+x）へ、右側の媒質は左へずれているので C に集まり密。A はその逆で疎。山 B・谷 D は変位最大で、密でも疎でもない。',
        h: '各点の両隣の媒質がどちらにずれているか' },
      { id: 'wave-011', u: 'w-basic', k: '暗記', t: ['sp'], fixed: true, a: 2, c: UD.slice(),
        q: '同じ媒質（同じ張力の同じ弦）を伝わる波の振動数を大きくすると、波の速さは？',
        e: '波の速さは媒質で決まる（弦なら $\\sqrt{S/\\rho}$）。振動数を上げると波長が短くなるだけ。' },
      { id: 'wave-012', u: 'w-basic', k: '思考', t: ['sp'], fixed: true, a: 1, c: UD.slice(),
        q: '一定の速さで伝わる波で、波源の振動数を2倍にした。波長は？',
        e: '$\\lambda=\\dfrac{v}{f}$。$v$ は媒質で決まり一定なので、$f$ を2倍にすると波長は $\\dfrac12$ 倍。' },

      // ===== 重ね合わせ・定常波 =====
      { id: 'wave-013', u: 'w-super', k: '暗記', q: '定常波で、隣り合う節と節の間隔は？',
        c: ['$\\dfrac{\\lambda}{2}$', '$\\lambda$', '$\\dfrac{\\lambda}{4}$', '$2\\lambda$'],
        e: '節は $\\dfrac{\\lambda}{2}$ ごと。節と隣の腹の間隔は $\\dfrac{\\lambda}{4}$。' },
      { id: 'wave-014', u: 'w-super', k: '暗記', q: '固定端で波が反射するとき、反射波の位相は入射波に対してどうなる？',
        c: ['$\\pi$ ずれる（変位が反転する）', '変わらない', '$\\dfrac{\\pi}{2}$ ずれる', '振幅が 0 になる'],
        e: '固定端では合成変位が常に 0 になるよう、反射波は逆位相（山が谷として返る）。自由端では位相は変わらない。' },
      { id: 'wave-015', u: 'w-super', k: '思考', q: '$y_1=A\\sin(\\omega t-kx)$ と $y_2=A\\sin(\\omega t+kx)$ を重ね合わせた定常波（$k=\\dfrac{2\\pi}{\\lambda}$）。節の位置は？（$n=0,1,2,\\dots$）',
        c: ['$x=\\dfrac{\\lambda}{4}(2n+1)$', '$x=\\dfrac{\\lambda}{2}n$', '$x=\\lambda n$', '$x=\\dfrac{\\lambda}{4}n$'],
        e: '和は $y=2A\\sin\\omega t\\cos kx$。節は $\\cos kx=0$、つまり $kx=\\dfrac{\\pi}{2}+n\\pi$ より $x=\\dfrac{\\lambda}{4}(2n+1)$。$x=0$ は腹。',
        h: 'sin(a−b)+sin(a+b)=2 sin a cos b' },
      { id: 'wave-016', u: 'w-super', k: '思考', q: '同じ形の山のパルスと谷のパルス（山を上下反転した形）が逆向きに進み、ちょうど完全に重なった瞬間の様子は？',
        c: ['どの点でも変位は 0（ただし媒質は動いている）', '変位は山の2倍になる', '山のパルスだけが見える', '媒質がすべて静止して波が消滅する'],
        e: '重ね合わせで変位は打ち消すが、各点の速度は打ち消さない（足し合わさる）。その後2つのパルスはそのまま通り抜ける（波の独立性）。' },
      { id: 'wave-017', u: 'w-super', k: '暗記', q: '振幅 $A$ の同じ波が逆向きに進んでできる定常波の、腹の振幅は？',
        c: ['$2A$', '$A$', '$\\sqrt{2}A$', '$4A$'],
        e: '$y=2A\\sin\\omega t\\cos kx$ より腹の振幅は $2A$。' },
      { id: 'wave-018', u: 'w-super', k: '思考', t: ['sp'], fixed: true, a: 1, c: UD.slice(),
        q: '一定の速さで逆向きに進む2つの波で定常波を作る。振動数を大きくすると、隣り合う節の間隔は？',
        e: '節の間隔は $\\dfrac{\\lambda}{2}=\\dfrac{v}{2f}$。$f$ を大きくすると小さくなる。' },
      { id: 'wave-019', u: 'w-super', k: '暗記', q: '反射でできる定常波で、固定端と自由端はそれぞれ何になる？',
        c: ['固定端は節、自由端は腹', '固定端は腹、自由端は節', 'どちらも節', 'どちらも腹'],
        e: '固定端は動けないので節。自由端は入射波と反射波が同位相で重なり腹。' },
      { id: 'wave-020', u: 'w-super', k: '暗算', q: '波長 $0.40$ m の定常波で、節から隣の腹までの距離は？',
        c: ['$0.10$ m', '$0.20$ m', '$0.40$ m', '$0.050$ m'],
        e: '節と腹の間隔は $\\dfrac{\\lambda}{4}=0.10$ m。' },
      { id: 'wave-021', u: 'w-super', k: '思考', q: '定常波で、1つの節をはさんで隣り合う2つの腹の振動の位相関係は？',
        c: ['逆位相', '同位相', '$\\dfrac{\\pi}{2}$ ずれている', '決まった関係はない'],
        e: '$y=2A\\sin\\omega t\\cos kx$ で、節をまたぐと $\\cos kx$ の符号が変わるので逆位相。節と節の間（1つのループ内）はすべて同位相。' },

      // ===== 音波・弦と気柱 =====
      { id: 'wave-022', u: 'w-sound', k: '暗記', q: '長さ $L$ の閉管（開口端補正は無視）の基本振動の波長は？',
        c: ['$4L$', '$2L$', '$L$', '$\\dfrac{L}{2}$'],
        e: '閉口端が節、開口端が腹。基本振動は管内に $\\dfrac{\\lambda}{4}$ が入るので $\\lambda=4L$。' },
      { id: 'wave-023', u: 'w-sound', k: '暗記', q: '長さ $L$ の開管（開口端補正は無視）の基本振動の波長は？',
        c: ['$2L$', '$4L$', '$L$', '$\\dfrac{L}{2}$'],
        e: '両端が腹。基本振動は管内に $\\dfrac{\\lambda}{2}$ が入るので $\\lambda=2L$。' },
      { id: 'wave-024', u: 'w-sound', k: '思考', q: '閉管で生じる固有振動の振動数の比は？',
        c: ['$1:3:5:\\cdots$', '$1:2:3:\\cdots$', '$1:2:4:\\cdots$', '$1:4:9:\\cdots$'],
        e: '閉管は $L=\\dfrac{\\lambda}{4}(2m-1)$ なので $f=\\dfrac{(2m-1)V}{4L}$。奇数倍の振動だけが現れる。開管と弦は $1:2:3$。' },
      { id: 'wave-025', u: 'w-sound', k: '思考', q: '気柱共鳴の実験で、管口から水面までの長さを伸ばしていくと $L_1$、$L_2$ で続けて共鳴した。開口端補正 $\\Delta$ は？',
        c: ['$\\dfrac{L_2-3L_1}{2}$', '$\\dfrac{L_2-L_1}{2}$', '$L_2-2L_1$', '$\\dfrac{3L_1-L_2}{2}$'],
        e: '$L_1+\\Delta=\\dfrac{\\lambda}{4}$、$L_2+\\Delta=\\dfrac{3\\lambda}{4}$。差から $\\lambda=2(L_2-L_1)$、よって $\\Delta=\\dfrac{\\lambda}{4}-L_1=\\dfrac{L_2-3L_1}{2}$。',
        h: 'まず λ を L₁, L₂ で表す' },
      { id: 'wave-026', u: 'w-sound', k: '暗算', q: '振動数 $500$ Hz の音叉で気柱共鳴の実験をした。第1共鳴が $16.0$ cm、第2共鳴が $50.0$ cm。音速は？',
        c: ['$340$ m/s', '$250$ m/s', '$320$ m/s', '$170$ m/s'],
        e: '隣り合う共鳴位置の差が $\\dfrac{\\lambda}{2}$：$\\lambda=2\\times0.34=0.68$ m。$V=f\\lambda=340$ m/s（開口端補正に左右されない）。',
        h: '共鳴位置の差は半波長' },
      { id: 'wave-027', u: 'w-sound', k: '思考', t: ['dim'], q: '張力 $S$、線密度 $\\rho$（単位長さあたりの質量）の弦を伝わる横波の速さとして、次元が正しいものは？',
        c: ['$\\sqrt{\\dfrac{S}{\\rho}}$', '$\\sqrt{\\dfrac{\\rho}{S}}$', '$\\dfrac{S}{\\rho}$', '$\\sqrt{S\\rho}$'],
        e: '$[S]=$ kg·m/s²、$[\\rho]=$ kg/m。$\\dfrac{S}{\\rho}$ が m²/s² なので √ を取ると m/s。張力を強くすると速くなるのも直観に合う。' },
      { id: 'wave-028', u: 'w-sound', k: '思考', fig: FIG_STRING, q: '長さ $L$ の弦の両端を固定し、図のような定常波（腹が3つ）ができた。波長は？',
        c: ['$\\dfrac{2L}{3}$', '$\\dfrac{3L}{2}$', '$\\dfrac{L}{3}$', '$3L$'],
        e: '1つのループは $\\dfrac{\\lambda}{2}$。3ループで $L=\\dfrac{3\\lambda}{2}$、よって $\\lambda=\\dfrac{2L}{3}$（3倍振動）。' },
      { id: 'wave-029', u: 'w-sound', k: '思考', t: ['sp'], fixed: true, a: 0, c: UD.slice(),
        q: '両端を固定した弦で、長さはそのまま張力を大きくした。同じ倍振動（同じ腹の数）の振動数は？',
        e: '波長は $\\dfrac{2L}{n}$ で不変。速さ $\\sqrt{S/\\rho}$ が増えるので $f=\\dfrac{v}{\\lambda}$ は大きくなる。' },
      { id: 'wave-030', u: 'w-sound', k: '思考', t: ['sp'], fixed: true, a: 0, c: UD.slice(),
        q: '気温が上がった。同じ閉管の基本振動数は？',
        e: '波長は管の長さで決まり（$\\approx4L$）不変。音速 $V=331.5+0.6t$ が増えるので $f=\\dfrac{V}{\\lambda}$ は大きくなる。' },
      { id: 'wave-031', u: 'w-sound', k: '思考', t: ['sp'], fixed: true, a: 2, c: UD.slice(),
        q: '閉管の長さはそのまま、管内の空気をヘリウムに入れ替えた。基本振動の（管内での）波長は？',
        e: '固有振動の波長は管の長さ（と開口端補正）で決まるので変わらない。ヘリウム中は音速が大きいので振動数が大きくなる（声が高くなる理由）。' },
      { id: 'wave-032', u: 'w-sound', k: '思考', t: ['sp'], fixed: true, a: 1, c: UD.slice(),
        q: '開管を長いものに取り替えた（音速は一定）。基本振動数は？',
        e: '$f=\\dfrac{V}{2L}$。$L$ が大きくなると小さくなる。' },
      { id: 'wave-033', u: 'w-sound', k: '暗記', q: '気温 $t$ [℃] の空気中の音速 $V$ [m/s] の近似式は？',
        c: ['$V=331.5+0.6t$', '$V=331.5-0.6t$', '$V=331.5+6t$', '$V=340+0.6t$'],
        e: '1℃上がるごとに約 $0.6$ m/s 速くなる。$t=14$ ℃で約 $340$ m/s。' },
      { id: 'wave-034', u: 'w-sound', k: '暗算', q: '$440$ Hz と $443$ Hz の音叉を同時に鳴らした。1秒間に聞こえるうなりの回数は？',
        c: ['$3$ 回', '$6$ 回', '$1.5$ 回', '$883$ 回'],
        e: 'うなりの回数は $|f_1-f_2|=3$ 回/s。' },
      { id: 'wave-035', u: 'w-sound', k: '思考', q: '弦の基本振動によって空気中に出た音について、正しいのは？',
        c: ['振動数は弦の振動数と同じで、波長は弦を伝わる波の波長と異なる', '波長は弦を伝わる波の波長と同じ', '振動数も波長も弦の波と同じ', '振動数は弦の振動数の2倍になる'],
        e: '空気は弦と同じ振動数でゆすられる。波の速さが弦と空気で違うので、波長は $\\dfrac{V}{f}$ と弦の波長とで異なる。' },
      { id: 'wave-036', u: 'w-sound', k: '思考', t: ['dim'], q: '長さ $L$、張力 $S$、線密度 $\\rho$ の両端固定の弦の基本振動数として、次元が正しいものは？',
        c: ['$\\dfrac{1}{2L}\\sqrt{\\dfrac{S}{\\rho}}$', '$2L\\sqrt{\\dfrac{S}{\\rho}}$', '$\\dfrac{1}{2L}\\sqrt{\\dfrac{\\rho}{S}}$', '$\\dfrac12\\sqrt{\\dfrac{S}{\\rho L}}$'],
        e: '$\\sqrt{S/\\rho}$ は m/s なので、$\\dfrac{1}{2L}\\sqrt{\\dfrac S\\rho}$ は 1/s。他は m²/s、s/m²、√m/s で振動数にならない。' },

      // ===== ドップラー効果 =====
      { id: 'wave-037', u: 'w-doppler', k: '暗記', q: '一直線上で、音源から観測者へ向かう向きを正とする。音源の速度 $v_s$、観測者の速度 $v_o$、音速 $V$、音源の振動数 $f$ のとき観測される振動数は？',
        c: ['$\\dfrac{V-v_o}{V-v_s}f$', '$\\dfrac{V+v_o}{V-v_s}f$', '$\\dfrac{V-v_s}{V-v_o}f$', '$\\dfrac{V+v_o}{V+v_s}f$'],
        e: '音源が正の向きに動くと前方の波長が $\\dfrac{V-v_s}{f}$ に縮み、観測者が正の向きに動くと相対的な音速が $V-v_o$ になる。割り算して $\\dfrac{V-v_o}{V-v_s}f$。' },
      { id: 'wave-038', u: 'w-doppler', k: '暗記', q: '音源が静止した観測者に近づくとき、音源の前方の空気中で変化しているのは？',
        c: ['波長（短くなる）', '音速（速くなる）', '音源の振動数', '何も変わらない'],
        e: '音速は空気で決まる。音源が動くと波面の間隔、つまり波長が変わる。' },
      { id: 'wave-039', u: 'w-doppler', k: '思考', t: ['sp'], fixed: true, a: 2, c: UD.slice(),
        q: '観測者が静止した音源に近づく（風はない）。観測者のまわりの空気中を伝わる音の波長は？',
        e: '波長は音源と空気で決まる（$\\dfrac{V}{f}$）。観測者が動いても空気中の波長は不変で、単位時間に出会う波面の数が増えるだけ。' },
      { id: 'wave-040', u: 'w-doppler', k: '暗記', t: ['sp'], fixed: true, a: 1, c: UD.slice(),
        q: '音源が静止した観測者に向かって近づく。音源と観測者の間の空気中の音の波長は？',
        e: '前方では波面が詰まるので $\\lambda=\\dfrac{V-v_s}{f}$ と短くなる。' },
      { id: 'wave-041', u: 'w-doppler', k: '思考', t: ['sp'], fixed: true, a: 2, c: UD.slice(),
        q: '音源も観測者も静止している。音源から観測者に向かって一定の風が吹き始めると、観測される振動数は？',
        e: '音速が $V+w$ になり波長も $\\dfrac{V+w}{f}$ に伸びるので、振動数は $\\dfrac{V+w}{(V+w)/f}=f$ のまま。音源と観測者が空気に対して同じ速度で動くのと同じ。' },
      { id: 'wave-042', u: 'w-doppler', k: '思考', t: ['sp'], fixed: true, a: 0, c: UD.slice(),
        q: '音源も観測者も静止している。音源から観測者に向かって一定の風（速さ $w$）が吹くと、音源と観測者の間の音の波長は？',
        e: '地面から見た音速は $V+w$、振動数は $f$ のままなので、波長は $\\dfrac{V+w}{f}$ に伸びる。' },
      { id: 'wave-043', u: 'w-doppler', k: '暗算', q: '振動数 $640$ Hz の音源が、静止した観測者に速さ $20$ m/s で近づく。観測者が聞く振動数は？（音速 $340$ m/s）',
        c: ['$680$ Hz', '$604$ Hz', '$678$ Hz', '$602$ Hz'],
        e: '$f_1=\\dfrac{V}{V-v_s}f=\\dfrac{340}{320}\\times640=680$ Hz。$678$ Hz は観測者が動く式 $\\dfrac{V+v}{V}f$ と取り違えた値。',
        h: '動いているのは音源' },
      { id: 'wave-044', u: 'w-doppler', k: '思考', fig: FIG_OBLIQUE, q: '音源が直線上を速さ $u$ で動く。音源が点 S にいたときに出した音を、直線から離れた観測者 P が受け取る。音源の速度と S→P の向きのなす角が $\\theta$ のとき、P が聞く振動数は？（音速 $V$、音源の振動数 $f$）',
        c: ['$\\dfrac{V}{V-u\\cos\\theta}f$', '$\\dfrac{V}{V-u\\sin\\theta}f$', '$\\dfrac{V-u\\cos\\theta}{V}f$', '$\\dfrac{V}{V-u}f$'],
        e: 'ドップラー効果に効くのは音源速度の「P へ向かう成分」$u\\cos\\theta$。これを直線上の式の $v_s$ に入れる。$\\theta=90^\\circ$ のときは $f$ のまま。',
        h: '速度を S→P 方向とそれに垂直な方向に分解' },
      { id: 'wave-045', u: 'w-doppler', k: '思考', q: '静止した音源（振動数 $f$）に向かって、反射板が速さ $u$ で近づく。音源の位置で聞く反射音の振動数は？（音速 $V$）',
        c: ['$\\dfrac{V+u}{V-u}f$', '$\\dfrac{V}{V-u}f$', '$\\dfrac{V+u}{V}f$', '$\\dfrac{V-u}{V+u}f$'],
        e: '反射板は「近づく観測者」として $\\dfrac{V+u}{V}f$ を受け、「近づく音源」としてその音を返す：$\\dfrac{V}{V-u}\\cdot\\dfrac{V+u}{V}f=\\dfrac{V+u}{V-u}f$。',
        h: '反射板は観測者として受け、音源として返す' },
      { id: 'wave-046', u: 'w-doppler', k: '思考', t: ['dim'], q: '静止した音源（振動数 $f$）に反射板が速さ $u$ で近づく。音源の位置での直接音と反射音のうなりの回数は、$u\\ll V$ のとき近似的に？',
        c: ['$\\dfrac{2uf}{V}$', '$\\dfrac{uf}{V}$', '$\\dfrac{2Vf}{u}$', '$\\dfrac{u^2f}{V^2}$'],
        e: '$\\dfrac{V+u}{V-u}f-f=\\dfrac{2u}{V-u}f\\approx\\dfrac{2uf}{V}$。$u\\to0$ で 0 になり、$u$ の1次で効く（スピードガンの原理）。$\\dfrac{2Vf}{u}$ は $u\\to0$ で発散して不適。',
        h: '1/(1−x) ≈ 1+x を使う' },
      { id: 'wave-047', u: 'w-doppler', k: '思考', t: ['dim'], q: '静止した音源（振動数 $f$）から、観測者が速さ $v$ で遠ざかる。極限 $v\\to V$ の様子も考えて、正しい式は？（音速 $V$）',
        c: ['$\\dfrac{V-v}{V}f$', '$\\dfrac{V}{V-v}f$', '$\\dfrac{V}{V+v}f$', '$\\dfrac{V+v}{V}f$'],
        e: '$v\\to V$ では観測者が音と同じ速さで逃げるので音は追いつけず、振動数は 0 になるはず。これを満たすのは $\\dfrac{V-v}{V}f$ だけ。$\\dfrac{V}{V+v}f$ は音源が遠ざかる場合の式。' },

      // ===== 反射・屈折・レンズ =====
      { id: 'wave-048', u: 'w-refr', k: '暗記', q: '屈折率 $n_1$ の媒質から屈折率 $n_2$ の媒質へ光が進む。入射角 $\\theta_1$、屈折角 $\\theta_2$ の関係は？',
        c: ['$n_1\\sin\\theta_1=n_2\\sin\\theta_2$', '$n_1\\sin\\theta_2=n_2\\sin\\theta_1$', '$n_1\\cos\\theta_1=n_2\\cos\\theta_2$', '$n_1\\theta_2=n_2\\theta_1$'],
        e: '屈折の法則（スネルの法則）。屈折率の大きい側ほど角度が小さい。' },
      { id: 'wave-049', u: 'w-refr', k: '暗記', q: '媒質1に対する媒質2の屈折率 $n_{12}=\\dfrac{\\sin\\theta_1}{\\sin\\theta_2}$ と等しいのは？（$v$：速さ、$\\lambda$：波長、$f$：振動数）',
        c: ['$\\dfrac{v_1}{v_2}$', '$\\dfrac{v_2}{v_1}$', '$\\dfrac{f_1}{f_2}$', '$\\dfrac{\\lambda_2}{\\lambda_1}$'],
        e: '$n_{12}=\\dfrac{\\sin\\theta_1}{\\sin\\theta_2}=\\dfrac{v_1}{v_2}=\\dfrac{\\lambda_1}{\\lambda_2}$。振動数は屈折で変わらない。' },
      { id: 'wave-050', u: 'w-refr', k: '暗記', t: ['sp'], fixed: true, a: 2, c: UD.slice(),
        q: '光が空気から水に入る。光の振動数は？',
        e: '境界で波の山の数は失われないので、振動数は変わらない。変わるのは速さと波長。' },
      { id: 'wave-051', u: 'w-refr', k: '暗記', t: ['sp'], fixed: true, a: 1, c: UD.slice(),
        q: '光が空気から水に入る。光の波長は？',
        e: '水中では速さが $\\dfrac{c}{n}$ になり、振動数は同じなので波長も $\\dfrac{\\lambda}{n}$ に短くなる。' },
      { id: 'wave-052', u: 'w-refr', k: '思考', t: ['sp'], fixed: true, a: 1, c: UD.slice(),
        q: '光が水から、それより屈折率の大きいガラスへ斜めに入射する。屈折角は入射角と比べて？',
        e: '$n_1\\sin\\theta_1=n_2\\sin\\theta_2$ で $n_2>n_1$ なので $\\sin\\theta_2<\\sin\\theta_1$。屈折角は入射角より小さい。' },
      { id: 'wave-053', u: 'w-refr', k: '暗記', q: '屈折率 $n$ の物質から空気（屈折率1）へ光が出るときの臨界角 $\\theta_c$ は？',
        c: ['$\\sin\\theta_c=\\dfrac{1}{n}$', '$\\sin\\theta_c=n$', '$\\cos\\theta_c=\\dfrac{1}{n}$', '$\\tan\\theta_c=\\dfrac{1}{n}$'],
        e: '屈折角が $90^\\circ$ になる入射角：$n\\sin\\theta_c=1\\cdot\\sin90^\\circ$。' },
      { id: 'wave-054', u: 'w-refr', k: '思考', q: '屈折率 $n$、深さ $h$ の水の底にある小石を、ほぼ真上から見る。見かけの深さは？',
        c: ['$\\dfrac{h}{n}$', '$nh$', '$\\dfrac{h}{n^2}$', '$h$'],
        e: '真上付近では $\\sin\\theta\\approx\\tan\\theta$。屈折の法則から $h\\tan\\theta_水=h\\,\'\\tan\\theta_空$ と $n\\sin\\theta_水=\\sin\\theta_空$ を組み合わせて $h\\,\'=\\dfrac{h}{n}$。浅く見える。',
        h: '小角では sin ≈ tan' },
      { id: 'wave-055', u: 'w-refr', k: '暗記', q: '凸レンズで、物体からレンズまで $a$、レンズから実像まで $b$、焦点距離 $f$ のときの関係は？',
        c: ['$\\dfrac1a+\\dfrac1b=\\dfrac1f$', '$\\dfrac1a-\\dfrac1b=\\dfrac1f$', '$a+b=f$', '$ab=f^2$'],
        e: 'レンズの式。倍率は $\\dfrac{b}{a}$。虚像のときは $b<0$ として同じ式が使える。' },
      { id: 'wave-056', u: 'w-refr', k: '暗算', q: '焦点距離 $10$ cm の凸レンズの前方 $15$ cm に物体を置いた。像は？',
        c: ['レンズの後方 $30$ cm に倒立実像', 'レンズの後方 $6$ cm に倒立実像', 'レンズの前方 $30$ cm に正立虚像', 'レンズの後方 $15$ cm に倒立実像'],
        e: '$\\dfrac1b=\\dfrac1{10}-\\dfrac1{15}=\\dfrac1{30}$ より $b=30$ cm（倍率2倍の倒立実像）。',
        h: '1/a + 1/b = 1/f' },
      { id: 'wave-057', u: 'w-refr', k: '思考', q: '凸レンズの焦点より内側（レンズに近い側）に物体を置くと、像は？',
        c: ['物体と同じ側に、正立で拡大された虚像', 'レンズの後方に倒立の実像', 'レンズの後方に正立の実像', '像はできない'],
        e: '$a<f$ だと $\\dfrac1b=\\dfrac1f-\\dfrac1a<0$ で $b<0$：物体側に正立の虚像（虫めがね）。倍率 $\\dfrac{|b|}{a}>1$。' },
      { id: 'wave-058', u: 'w-refr', k: '思考', t: ['sp'], fixed: true, a: 2, c: UD.slice(),
        q: 'スクリーンに実像ができている。凸レンズの下半分を黒い紙で覆うと、像の大きさは？',
        e: '像は物体の各点から出た光がレンズの上半分だけを通っても同じ点に集まるので、像の形・大きさは変わらず暗くなるだけ。' },
      { id: 'wave-059', u: 'w-refr', k: '暗算', fig: FIG_REFR, q: '空気からガラスへ光が進み、図のように入射角 $60^\\circ$、屈折角 $30^\\circ$ になった。空気に対するガラスの屈折率は？',
        c: ['$\\sqrt{3}$', '$\\dfrac{1}{\\sqrt3}$', '$2$', '$\\dfrac{\\sqrt3}{2}$'],
        e: '$n=\\dfrac{\\sin60^\\circ}{\\sin30^\\circ}=\\dfrac{\\sqrt3/2}{1/2}=\\sqrt3$。角度は法線から測る。' },
      { id: 'wave-060', u: 'w-refr', k: '思考', q: '全反射が起こる条件は？',
        c: ['屈折率の大きい媒質から小さい媒質へ、臨界角より大きい入射角で入射', '屈折率の小さい媒質から大きい媒質へ、臨界角より大きい入射角で入射', '屈折率の大きい媒質から小さい媒質へ、臨界角より小さい入射角で入射', 'どちらの向きでも、入射角が $90^\\circ$ のときだけ'],
        e: '屈折角が入射角より大きくなる「大→小」の向きでだけ、屈折角が $90^\\circ$ を超える入射角（$\\sin\\theta>\\dfrac{n_2}{n_1}$）が存在する。光ファイバーの原理。' },

      // ===== 光の干渉・回折 =====
      { id: 'wave-061', u: 'w-interf', k: '暗記', q: 'ヤングの実験（スリット間隔 $d$、スクリーンまでの距離 $L$、波長 $\\lambda$）での明線の間隔は？',
        c: ['$\\dfrac{L\\lambda}{d}$', '$\\dfrac{d\\lambda}{L}$', '$\\dfrac{Ld}{\\lambda}$', '$\\dfrac{L\\lambda}{2d}$'],
        e: '経路差 $\\dfrac{dx}{L}=m\\lambda$ が明線条件なので $x_m=\\dfrac{mL\\lambda}{d}$、間隔は $\\dfrac{L\\lambda}{d}$。' },
      { id: 'wave-062', u: 'w-interf', k: '思考', t: ['dim'], q: 'ヤングの実験の明線間隔 $\\Delta x$ として、次元が正しく、しかも「スクリーンを遠ざけると縞が広がる」「波長の長い赤い光ほど縞の間隔が広い」ことと矛盾しない式は？',
        c: ['$\\dfrac{L\\lambda}{d}$', '$\\dfrac{d\\lambda}{L}$', '$\\dfrac{Ld}{\\lambda}$', '$\\dfrac{\\lambda}{Ld}$'],
        e: '$\\dfrac{\\lambda}{Ld}$ は 1/m で次元が違う。$\\dfrac{d\\lambda}{L}$ は $L$ を大きくすると縮む。$\\dfrac{Ld}{\\lambda}$ は波長が短いほど広がり、色による縞の違いと逆。残るのは $\\dfrac{L\\lambda}{d}$。' },
      { id: 'wave-063', u: 'w-interf', k: '暗記', t: ['sp'], fixed: true, a: 0, c: UD.slice(),
        q: 'ヤングの実験で、光の波長を長くすると明線の間隔は？',
        e: '$\\Delta x=\\dfrac{L\\lambda}{d}$ は $\\lambda$ に比例。赤い光の縞は青い光より広い。' },
      { id: 'wave-064', u: 'w-interf', k: '思考', t: ['sp'], fixed: true, a: 1, c: UD.slice(),
        q: 'ヤングの実験の装置全体を、屈折率 $n\\,(>1)$ の液体中に沈めた。明線の間隔は？',
        e: '液体中では波長が $\\dfrac{\\lambda}{n}$ になるので $\\Delta x=\\dfrac{L\\lambda}{nd}$ と小さくなる（光路差 $n\\dfrac{dx}{L}=m\\lambda$ と考えても同じ）。' },
      { id: 'wave-065', u: 'w-interf', k: '暗記', t: ['sp'], fixed: true, a: 1, c: UD.slice(),
        q: 'ヤングの実験で、スリットの間隔 $d$ を大きくすると明線の間隔は？',
        e: '$\\Delta x=\\dfrac{L\\lambda}{d}$ は $d$ に反比例。' },
      { id: 'wave-066', u: 'w-interf', k: '暗記', q: '格子定数 $d$ の回折格子に波長 $\\lambda$ の光を垂直に当てる。$m$ 次の明線の方向 $\\theta$ の条件は？',
        c: ['$d\\sin\\theta=m\\lambda$', '$d\\cos\\theta=m\\lambda$', '$d\\sin\\theta=\\left(m+\\dfrac12\\right)\\lambda$', '$\\lambda\\sin\\theta=md$'],
        e: '隣り合うスリットからの経路差 $d\\sin\\theta$ が波長の整数倍で強め合う。' },
      { id: 'wave-067', u: 'w-interf', k: '暗算', q: '1 mm あたり 500 本の溝がある回折格子に、波長 $6.0\\times10^{-7}$ m の光を垂直に当てた。1次の明線の方向 $\\theta$ の $\\sin\\theta$ は？',
        c: ['$0.30$', '$0.15$', '$0.60$', '$3.3$'],
        e: '格子定数 $d=\\dfrac{1}{500}$ mm $=2.0\\times10^{-6}$ m。$\\sin\\theta=\\dfrac{\\lambda}{d}=0.30$。',
        h: 'まず格子定数を m で' },
      { id: 'wave-068', u: 'w-interf', k: '思考', q: '空気中にある屈折率 $n\\,(>1)$、厚さ $d$ のうすい膜に、波長 $\\lambda$ の光を垂直に当てる。反射光が強め合う条件は？（$m=0,1,2,\\dots$）',
        c: ['$2nd=\\left(m+\\dfrac12\\right)\\lambda$', '$2nd=m\\lambda$', '$2d=\\left(m+\\dfrac12\\right)\\lambda$', '$nd=m\\lambda$'],
        e: '光路差は $2nd$。膜の上面（空気→膜）の反射だけ位相が $\\pi$ ずれ、下面（膜→空気）ではずれない。差し引き半波長ずれるので、強め合いは $2nd=\\left(m+\\dfrac12\\right)\\lambda$。',
        h: '位相が π ずれる反射は何回？' },
      { id: 'wave-069', u: 'w-interf', k: '思考', q: 'ガラス（屈折率 1.5）の表面に屈折率 $n=1.38$、厚さ $d$ の膜をつけた。垂直入射した波長 $\\lambda$ の光の反射光が弱め合う条件は？（$m=0,1,2,\\dots$）',
        c: ['$2nd=\\left(m+\\dfrac12\\right)\\lambda$', '$2nd=m\\lambda$', '$nd=\\left(m+\\dfrac12\\right)\\lambda$', '$2d=m\\lambda$'],
        e: '空気→膜、膜→ガラスのどちらの反射も「屈折率の小さい側から大きい側へ」なので両方 $\\pi$ ずれ、打ち消し合う。よって光路差 $2nd$ が半波長の奇数倍で弱め合う（反射防止膜。最小の厚さは $\\dfrac{\\lambda}{4n}$）。',
        h: '2つの反射それぞれで位相がずれるか確認' },
      { id: 'wave-070', u: 'w-interf', k: '思考', fig: FIG_WEDGE, q: '2枚の平面ガラスの一端 O を接触させ、O から距離 $L$ の位置に厚さ $D$ の薄い紙をはさんだ。真上から波長 $\\lambda$ の光を当てて反射光を見るとき、暗線の間隔は？',
        c: ['$\\dfrac{L\\lambda}{2D}$', '$\\dfrac{L\\lambda}{D}$', '$\\dfrac{2L\\lambda}{D}$', '$\\dfrac{D\\lambda}{2L}$'],
        e: 'O から $x$ での空気層の厚さは $\\dfrac{D}{L}x$。往復で光路差 $\\dfrac{2D}{L}x$ が $\\lambda$ 増えるごとに次の暗線なので、間隔は $\\dfrac{L\\lambda}{2D}$。',
        h: '空気層の厚さが λ/2 増えるごとに次の暗線' },
      { id: 'wave-071', u: 'w-interf', k: '思考', t: ['sp'], fixed: true, a: 1, c: UD.slice(),
        q: 'くさび形空気層の干渉で、すき間を屈折率 $n$（ガラスより小さい）の液体で満たした。干渉縞の間隔は？',
        e: '光路差が $2nd$ になるので、間隔は $\\dfrac{L\\lambda}{2nD}$ と $\\dfrac1n$ 倍に狭くなる。' },
      { id: 'wave-072', u: 'w-interf', k: '思考', q: 'ニュートンリングを真上から反射光で見る。中心（レンズと平面ガラスの接点）はどう見える？',
        c: ['暗い（平面ガラス上面での反射で位相が $\\pi$ ずれるため）', '明るい（経路差が 0 のため）', '色付いて見える', 'レンズの影で何も見えない'],
        e: '接点では空気層の厚さ 0 で経路差 0。ただし平面ガラス上面（空気→ガラス）での反射だけ位相が $\\pi$ ずれるので、打ち消し合って暗い。' },
      { id: 'wave-073', u: 'w-interf', k: '思考', fig: FIG_YOUNG, q: 'スリット間隔 $d$、スクリーンまでの距離 $L$。中心 O から $x$ の点 P までの経路差 $|S_2P-S_1P|$ は、$L\\gg d,\\,x$ のとき近似的に？',
        c: ['$\\dfrac{dx}{L}$', '$\\dfrac{dL}{x}$', '$\\dfrac{x^2}{2L}$', '$\\dfrac{d^2}{2L}$'],
        e: '$\\sqrt{L^2+y^2}\\approx L+\\dfrac{y^2}{2L}$ を使うと $S_2P-S_1P\\approx\\dfrac{(x+d/2)^2-(x-d/2)^2}{2L}=\\dfrac{dx}{L}$。',
        h: '√(L²+y²) ≈ L + y²/2L' },
      { id: 'wave-074', u: 'w-interf', k: '暗記', q: '屈折率 $n$ の媒質中を距離 $l$ 進む光の光路長は？',
        c: ['$nl$', '$\\dfrac{l}{n}$', '$l$', '$n^2l$'],
        e: '媒質中では波長が $\\dfrac1n$ になるので、距離 $l$ は真空中の $nl$ に相当する。干渉は光路差で考える。' },
      { id: 'wave-075', u: 'w-interf', k: '思考', t: ['sp'], fixed: true, a: 1, c: UD.slice(),
        q: '単スリットによる回折で、スリットの幅を広くした。スクリーン上の中央の明るい部分の広がりは？',
        e: '回折の広がりは $\\dfrac{\\lambda}{\\text{幅}}$ 程度の角度。幅を広げると回折が目立たなくなり、中央の明部は狭くなる。' },
      { id: 'wave-076', u: 'w-interf', k: '思考', t: ['dim'], q: '曲率半径 $R$ のレンズによるニュートンリング（波長 $\\lambda$、反射光）。$m$ 番目の暗環の半径として次元が正しいものは？',
        c: ['$\\sqrt{mR\\lambda}$', '$mR\\lambda$', '$\\sqrt{\\dfrac{mR}{\\lambda}}$', '$\\dfrac{mR}{\\lambda}$'],
        e: '$\\sqrt{R\\lambda}$ は $\\sqrt{\\text{m}\\cdot\\text{m}}=$ m で長さ。$mR\\lambda$ は m²、他は無次元。導出は $2\\cdot\\dfrac{r^2}{2R}=m\\lambda$ より $r=\\sqrt{mR\\lambda}$。' },
      { id: 'wave-077', u: 'w-super', k: '暗記',
        q: '同位相で振動する2つの波源から、点 P に波が届くまでの時間の差を $\\Delta t$、振動数を $f$ とする。P で最も強め合う条件は？（$m=0,1,2,\\dots$）',
        c: ['$f\\Delta t=m$', '$f\\Delta t=m+\\dfrac12$', '$\\dfrac{f}{\\Delta t}=m$', '$\\dfrac{\\Delta t}{f}=m$'],
        e: '時間差が周期 $T=\\dfrac1f$ の整数倍なら、山と山が重なる。' },
      { id: 'wave-078', u: 'w-super', k: '暗記',
        q: '同位相で振動する2つの波源から点 P までの距離の差が $\\Delta l$、波長が $\\lambda$ のとき、P で最も弱め合う条件は？（$m=0,1,2,\\dots$）',
        c: ['$\\Delta l=\\left(m+\\dfrac12\\right)\\lambda$', '$\\Delta l=m\\lambda$', '$\\Delta l=(2m+1)\\lambda$', '$\\Delta l=\\left(m+\\dfrac14\\right)\\lambda$'],
        e: '半波長ずれると山と谷が重なる。$m\\lambda$ なら強め合う。' },
      { id: 'wave-079', u: 'w-super', k: '暗算',
        q: '同位相の2つの波源が振動数 $8.0$ Hz で振動し、波の速さは $4.0$ m/s。点 P で最も強め合うのは、P までの距離の差がどのとき？',
        c: ['$2.0$ m', '$1.75$ m', '$2.25$ m', '$0.80$ m'],
        e: '$\\lambda=\\dfrac{4.0}{8.0}=0.50$ m。$2.0\\div0.50=4$ で整数。$1.75$ m と $2.25$ m は半整数なので弱め合う。',
        h: 'まず波長を求め、距離の差を $\\lambda$ で割る' },
      { id: 'wave-080', u: 'w-super', k: '思考',
        q: '2つの波源を逆位相で振動させた。点 P までの距離の差が波長のちょうど整数倍のとき、P の振動は？',
        c: ['弱め合う', '強め合う', 'どちらの波源だけのときとも同じ', '振動数が2倍になる'],
        e: '波源が逆位相だと、強め合う条件と弱め合う条件が入れかわる。' },
      { id: 'wave-081', u: 'w-super', k: '思考',
        q: '点 P に波源 A だけの波が来ると振幅 $2.0$ cm、同位相で振動する A と B の両方の波が来ると、A だけのときと同じ位相で振幅 $0.5$ cm になった。B だけのときの P の振動は、A だけのときと比べて？',
        c: ['逆位相で、振幅 $1.5$ cm', '同位相で、振幅 $1.5$ cm', '逆位相で、振幅 $2.5$ cm', '同位相で、振幅 $2.5$ cm'],
        e: '変位は足し算なので $y_{\\rm B}=y-y_{\\rm A}$。$0.5-2.0=-1.5$ cm で、負号は逆位相を表す。',
        h: '$y_{\\rm B}=y-y_{\\rm A}$' }
    ],

    gen: [
      { id: 'wave-g01', u: 'w-basic', f(R) {
        const lam = R.pick([0.6, 0.8, 1.2, 1.6, 2.4]), T = R.pick([0.1, 0.2, 0.4, 0.5]);
        const v = lam / T;
        return {
          q: `$y=0.10\\sin 2\\pi\\left(\\dfrac{t}{${T}}-\\dfrac{x}{${lam}}\\right)$（単位は m, s）で表される波の速さは？`,
          c: [`$${R.sig(v, 2)}$ m/s`, `$${R.sig(T / lam, 2)}$ m/s`, `$${R.sig(lam * T, 2)}$ m/s`, `$${R.sig(2 * lam / T, 2)}$ m/s`],
          e: `周期 $T=${T}$ s、波長 $\\lambda=${lam}$ m なので $v=\\dfrac{\\lambda}{T}=${R.sig(v, 2)}$ m/s。`,
          h: '式から T と λ を読み取る'
        };
      } },
      { id: 'wave-g02', u: 'w-sound', f(R) {
        const L = R.pick([0.17, 0.25, 0.34, 0.425, 0.5, 0.85]), f = 340 / (4 * L);
        return {
          q: `長さ $${L}$ m の閉管の基本振動数は？（音速 $340$ m/s、開口端補正は無視）`,
          c: [`$${R.sig(f, 3)}$ Hz`, `$${R.sig(2 * f, 3)}$ Hz`, `$${R.sig(3 * f, 3)}$ Hz`, `$${R.sig(f / 2, 3)}$ Hz`],
          e: `閉管の基本振動は $\\lambda=4L$。$f=\\dfrac{V}{4L}=${R.sig(f, 3)}$ Hz。$\\dfrac{V}{2L}$ は開管の基本振動数。`,
          h: '閉管は閉じた端が節、開いた端が腹'
        };
      } },
      { id: 'wave-g03', u: 'w-sound', f(R) {
        const v = R.pick([100, 120, 150, 200, 300]), rho = R.pick([1e-3, 2e-3, 4e-3, 5e-3]), L = R.pick([0.4, 0.6, 0.8, 1.2]);
        const S = rho * v * v, f = v / (2 * L);
        return {
          q: `長さ $${L}$ m、線密度 $${R.sig(rho, 2)}$ kg/m の弦を張力 $${R.sig(S, 3)}$ N で張り、両端を固定した。基本振動数は？`,
          c: [`$${R.sig(f, 3)}$ Hz`, `$${R.sig(2 * f, 3)}$ Hz`, `$${R.sig(f / 2, 3)}$ Hz`, `$${R.sig(v, 3)}$ Hz`],
          e: `$v=\\sqrt{\\dfrac{S}{\\rho}}=${v}$ m/s。基本振動は $\\lambda=2L$ なので $f=\\dfrac{v}{2L}=${R.sig(f, 3)}$ Hz。`,
          h: 'まず弦を伝わる波の速さ'
        };
      } },
      { id: 'wave-g04', u: 'w-doppler', f(R) {
        const V = 340, vs = R.pick([20, 34, 40, 68]), f = R.pick([400, 500, 600, 680, 800]), ap = R.chance(0.5);
        const ans = ap ? V * f / (V - vs) : V * f / (V + vs);
        const w1 = ap ? (V + vs) * f / V : (V - vs) * f / V;
        const w2 = ap ? V * f / (V + vs) : V * f / (V - vs);
        return {
          q: `振動数 $${f}$ Hz の音源が、静止した観測者に速さ $${vs}$ m/s で${ap ? '近づいて' : '遠ざかって'}いる。観測者が聞く振動数は？（音速 $340$ m/s）`,
          c: [`$${R.sig(ans, 3)}$ Hz`, `$${R.sig(w1, 3)}$ Hz`, `$${R.sig(w2, 3)}$ Hz`, `$${f}$ Hz`],
          e: `動くのは音源なので波長が $\\dfrac{V${ap ? '-' : '+'}v_s}{f}$ に変わる。$f_1=\\dfrac{V}{V${ap ? '-' : '+'}v_s}f=${R.sig(ans, 3)}$ Hz。`,
          h: '音源が動くと変わるのは波長'
        };
      } },
      { id: 'wave-g05', u: 'w-doppler', f(R) {
        const V = 340, vo = R.pick([17, 34, 68]), f = R.pick([400, 500, 600, 800]), ap = R.chance(0.5);
        const ans = ap ? (V + vo) * f / V : (V - vo) * f / V;
        const w1 = ap ? V * f / (V - vo) : V * f / (V + vo);
        const w2 = ap ? (V - vo) * f / V : (V + vo) * f / V;
        return {
          q: `静止した振動数 $${f}$ Hz の音源に、観測者が速さ $${vo}$ m/s で${ap ? '近づく' : '遠ざかる'}。観測者が聞く振動数は？（音速 $340$ m/s）`,
          c: [`$${R.sig(ans, 3)}$ Hz`, `$${R.sig(w1, 3)}$ Hz`, `$${R.sig(w2, 3)}$ Hz`, `$${f}$ Hz`],
          e: `観測者が動いても波長 $\\dfrac{V}{f}$ は変わらず、観測者から見た音の速さが $V${ap ? '+' : '-'}v_o$ になる。$f_1=\\dfrac{V${ap ? '+' : '-'}v_o}{V}f=${R.sig(ans, 3)}$ Hz。`,
          h: '観測者が動くと変わるのは相対的な音速'
        };
      } },
      { id: 'wave-g06', u: 'w-doppler', f(R) {
        const V = 340;
        const [u, f] = R.pick([[20, 400], [20, 480], [20, 640], [20, 800], [40, 300], [40, 450], [40, 600], [40, 750]]);
        const N = 2 * u * f / (V - u);
        return {
          q: `静止した音源（振動数 $${f}$ Hz）に向かって、反射板が速さ $${u}$ m/s で近づく。音源の位置で、直接音と反射音のうなりは毎秒何回？（音速 $340$ m/s）`,
          c: [`$${R.sig(N, 3)}$ 回`, `$${R.sig(2 * u * f / V, 3)}$ 回`, `$${R.sig(u * f / (V - u), 3)}$ 回`, `$${R.sig(2 * u * f / (V + u), 3)}$ 回`],
          e: `反射板が受ける振動数は $\\dfrac{V+u}{V}f$、返す音は $\\dfrac{V+u}{V-u}f$。差は $\\dfrac{2u}{V-u}f=${R.sig(N, 3)}$ 回/s（近似式 $\\dfrac{2uf}{V}$ とは少しずれる）。`,
          h: '反射板は「観測者として受け、音源として返す」'
        };
      } },
      { id: 'wave-g07', u: 'w-interf', f(R) {
        const lam = R.pick([4, 5, 6, 7]), d = R.pick([0.2, 0.25, 0.4, 0.5]), L = R.pick([1.0, 1.2, 1.5, 2.0]);
        const dx = L * lam * 1e-7 / (d * 1e-3) * 1e3; // mm
        return {
          q: `ヤングの実験で、波長 $${lam}.0\\times10^{-7}$ m の光、スリット間隔 $${d}$ mm、スクリーンまでの距離 $${L.toFixed(1)}$ m。明線の間隔は？`,
          c: [`$${R.sig(dx, 2)}$ mm`, `$${R.sig(dx / 2, 2)}$ mm`, `$${R.sig(2 * dx, 2)}$ mm`, `$${R.sig(dx * 10, 2)}$ mm`],
          e: `$\\Delta x=\\dfrac{L\\lambda}{d}=\\dfrac{${L.toFixed(1)}\\times${lam}.0\\times10^{-7}}{${d}\\times10^{-3}}$ m $=${R.sig(dx, 2)}$ mm。`,
          h: 'mm を m に直してから計算'
        };
      } },
      { id: 'wave-g12', u: 'w-super', f(R) {
        const f = R.pick([2, 4, 5, 8, 10]), v = R.pick([1, 2, 3, 4]), m = R.int(2, 5), st = R.chance(0.5);
        const lam = v / f, F = x => String(Math.round(x * 1000) / 1000);
        const a = (st ? m : m + 0.5) * lam, w = [st ? m + 0.5 : m, st ? m - 0.5 : m + 1, st ? m + 0.25 : m + 0.25].map(k => k * lam);
        return {
          q: `同位相の2つの波源が振動数 $${f}$ Hz で振動し、波の速さは $${v}$ m/s。点 P で最も${st ? '強め合う' : '弱め合う'}のは、P までの距離の差がどのとき？`,
          c: [a, ...w].map(x => `$${F(x)}$ m`),
          e: `$\\lambda=\\dfrac vf=${F(lam)}$ m。$${F(a)}\\div${F(lam)}=${F(st ? m : m + 0.5)}$ で、${st ? '整数なので強め合う' : '半整数なので弱め合う'}。`,
          h: '波長を求めて、距離の差を割る'
        };
      } },
      { id: 'wave-g08', u: 'w-interf', f(R) {
        const lam = R.pick([480, 500, 600, 640]), n = R.pick([1.2, 1.25, 1.5, 1.6]);
        const d = lam / (4 * n);
        return {
          q: `空気中にある屈折率 $${n}$ の薄膜に、波長 $${lam}$ nm の光を垂直に当てる。反射光が強め合う最小の膜の厚さは？`,
          c: [`$${R.sig(d, 3)}$ nm`, `$${R.sig(2 * d, 3)}$ nm`, `$${R.sig(lam / 4, 3)}$ nm`, `$${R.sig(4 * d, 3)}$ nm`],
          e: `上面（空気→膜）の反射だけ位相が $\\pi$ ずれるので、強め合いは $2nd=\\left(m+\\dfrac12\\right)\\lambda$。最小は $m=0$：$d=\\dfrac{\\lambda}{4n}=${R.sig(d, 3)}$ nm。`,
          h: '膜中の波長は λ/n'
        };
      } },
      { id: 'wave-g09', u: 'w-refr', f(R) {
        const [a, f] = R.pick([[15, 10], [20, 10], [30, 20], [12, 8], [30, 10], [24, 8], [60, 20], [40, 30], [36, 12]]);
        const b = a * f / (a - f);
        return {
          q: `焦点距離 $${f}$ cm の凸レンズの前方 $${a}$ cm に物体を置いた。実像ができる位置は？`,
          c: [`レンズの後方 $${fm(b)}$ cm`, `レンズの後方 $${fm(a * f / (a + f))}$ cm`, `レンズの後方 $${a + f}$ cm`, `レンズの後方 $${fm(2 * b)}$ cm`],
          e: `$\\dfrac1b=\\dfrac1{${f}}-\\dfrac1{${a}}$ より $b=${fm(b)}$ cm。倍率は $\\dfrac ba=${fm(b / a)}$ 倍。`,
          h: '1/a + 1/b = 1/f'
        };
      } },
      { id: 'wave-g10', u: 'w-refr', f(R) {
        const lam = R.pick([450, 480, 600, 640]), n = R.pick([1.2, 1.5, 1.6]);
        return {
          q: `真空中で波長 $${lam}$ nm の光が、屈折率 $${n}$ のガラスに入った。ガラス中での波長は？`,
          c: [`$${R.sig(lam / n, 3)}$ nm`, `$${R.sig(lam * n, 3)}$ nm`, `$${lam}$ nm`, `$${R.sig(lam / (n * n), 3)}$ nm`],
          e: `振動数は変わらず速さが $\\dfrac{c}{n}$ になるので、波長は $\\dfrac{\\lambda}{n}=${R.sig(lam / n, 3)}$ nm。`,
          h: '屈折で変わらないのは振動数'
        };
      } },
      { id: 'wave-g11', u: 'w-super', f(R) {
        const v = R.pick([20, 30, 40, 60]), f = R.pick([10, 20, 25, 40, 50]);
        const s = v / (2 * f);
        return {
          q: `速さ $${v}$ m/s、振動数 $${f}$ Hz の2つの波が逆向きに進み、定常波ができた。隣り合う節の間隔は？`,
          c: [`$${R.sig(s, 2)}$ m`, `$${R.sig(2 * s, 2)}$ m`, `$${R.sig(s / 2, 2)}$ m`, `$${R.sig(4 * s, 2)}$ m`],
          e: `波長 $\\lambda=\\dfrac{v}{f}=${R.sig(2 * s, 2)}$ m。節の間隔は $\\dfrac{\\lambda}{2}=${R.sig(s, 2)}$ m。`,
          h: '節と節の間は半波長'
        };
      } }
    ],

    chains: [
      { id: 'wave-c1', u: 'w-doppler', title: '動く音源と動く反射板',
        intro: 'x 軸上を音源 S が速さ $u$ で x 軸正の向きに動きながら、振動数 $f_0$ の音を出している。S の前方には反射板 R があり、速さ $w$ で x 軸負の向き（S に近づく向き）に動いている。音速を $V$（$u,\\,w<V$）とし、風はない。',
        fig: FIG_CHAIN_DOP,
        steps: [
          { q: '（ア）S と R の間を正の向きに進む音の波長 $\\lambda_1$ は？',
            c: ['$\\dfrac{V-u}{f_0}$', '$\\dfrac{V+u}{f_0}$', '$\\dfrac{V}{f_0}$', '$\\dfrac{f_0}{V-u}$'],
            e: '1周期 $\\dfrac{1}{f_0}$ の間に音は $V/f_0$ 進むが、音源も $u/f_0$ 前進するので波面の間隔は $\\dfrac{V-u}{f_0}$。' },
          { q: '（イ）R が受け取る音の振動数 $f_1$ は？',
            c: ['$\\dfrac{V+w}{V-u}f_0$', '$\\dfrac{V-w}{V-u}f_0$', '$\\dfrac{V+w}{V+u}f_0$', '$\\dfrac{V}{V-u}f_0$'],
            e: 'R は波に向かって進むので、R から見た音の速さは $V+w$。$f_1=\\dfrac{V+w}{\\lambda_1}=\\dfrac{V+w}{V-u}f_0$。' },
          { q: '（ウ）R は振動数 $f_1$ の音源として反射音を負の向きに送り出す。R と S の間を進む反射音の波長 $\\lambda_2$ は？',
            c: ['$\\dfrac{V-w}{f_1}$', '$\\dfrac{V+w}{f_1}$', '$\\dfrac{V}{f_1}$', '$\\dfrac{V-u}{f_1}$'],
            e: 'R は反射音の進む向き（負の向き）に速さ $w$ で動く「近づく音源」なので、前方の波長は $\\dfrac{V-w}{f_1}$ に縮む。' },
          { q: '（エ）S が受け取る反射音の振動数 $f_2$ は？',
            c: ['$\\dfrac{(V+u)(V+w)}{(V-u)(V-w)}f_0$', '$\\dfrac{(V+u)(V-w)}{(V-u)(V+w)}f_0$', '$\\dfrac{(V+w)^2}{(V-u)^2}f_0$', '$\\dfrac{V+w}{V-w}f_0$'],
            e: 'S は反射音に向かって進むので $f_2=\\dfrac{V+u}{\\lambda_2}=\\dfrac{V+u}{V-w}f_1$。(イ) を代入する。' },
          { q: '（オ）S と一緒に動く観測者は、S から直接届く音（振動数 $f_0$）と反射音のうなりを聞く。$u,\\,w\\ll V$ のとき、毎秒のうなりの回数は近似的に？',
            c: ['$\\dfrac{2(u+w)}{V}f_0$', '$\\dfrac{u+w}{V}f_0$', '$\\dfrac{2(w-u)}{V}f_0$', '$\\dfrac{2uw}{V^2}f_0$'],
            e: '$\\dfrac{V+u}{V-u}\\approx1+\\dfrac{2u}{V}$、$\\dfrac{V+w}{V-w}\\approx1+\\dfrac{2w}{V}$。積は1次までで $1+\\dfrac{2(u+w)}{V}$。S と同じ速度の観測者には直接音は $f_0$ のまま聞こえる。' },
          { q: '（カ）うなりが毎秒 $N$ 回だった。S と R が近づく速さ $u+w$ は？',
            c: ['$\\dfrac{NV}{2f_0}$', '$\\dfrac{NV}{f_0}$', '$\\dfrac{2NV}{f_0}$', '$\\dfrac{Nf_0}{2V}$'],
            e: '$N=\\dfrac{2(u+w)}{V}f_0$ を解いて $u+w=\\dfrac{NV}{2f_0}$。1次近似ではうなりは「近づく相対速度」だけで決まる（スピードガンの原理）。' }
        ] },
      { id: 'wave-c2', u: 'w-interf', title: 'ヤングの実験と薄膜による縞のずれ',
        intro: '波長 $\\lambda$ の単色光を、間隔 $d$ の2つのスリット $S_1$、$S_2$ に垂直に当てる。スリットから距離 $L$ 離れたスクリーン上で、$S_1S_2$ の垂直二等分線との交点を O とし、O から $S_1$ 側へ向かう向きを正として座標 $x$ をとる（$S_1$ は座標 $+\\dfrac d2$、$S_2$ は $-\\dfrac d2$ の高さ）。$L\\gg d,\\,|x|$ とする。',
        fig: FIG_YOUNG,
        steps: [
          { q: '（ア）スクリーン上の点 P（座標 $x$）と $S_1$ の距離 $S_1P$ は？',
            c: ['$\\sqrt{L^2+\\left(x-\\dfrac d2\\right)^2}$', '$\\sqrt{L^2+\\left(x+\\dfrac d2\\right)^2}$', '$\\sqrt{L^2-\\left(x-\\dfrac d2\\right)^2}$', '$L+\\left(x-\\dfrac d2\\right)$'],
            e: '$S_1$ と P の高さの差は $x-\\dfrac d2$、奥行きは $L$。三平方の定理。' },
          { q: '（イ）$|\\varepsilon|\\ll1$ で $\\sqrt{1+\\varepsilon}\\approx1+\\dfrac{\\varepsilon}{2}$ を使うと、$S_1P$ は近似的に？',
            c: ['$L+\\dfrac{(x-d/2)^2}{2L}$', '$L+\\dfrac{(x-d/2)^2}{L}$', '$L\\left(1+\\dfrac{(x-d/2)^2}{2}\\right)$', '$L-\\dfrac{(x-d/2)^2}{2L}$'],
            e: '$S_1P=L\\sqrt{1+\\dfrac{(x-d/2)^2}{L^2}}\\approx L\\left(1+\\dfrac{(x-d/2)^2}{2L^2}\\right)$。京大頻出の近似。' },
          { q: '（ウ）経路差 $S_2P-S_1P$ は近似的に？',
            c: ['$\\dfrac{dx}{L}$', '$\\dfrac{2dx}{L}$', '$\\dfrac{dx}{2L}$', '$\\dfrac{x^2}{2L}$'],
            e: '$\\dfrac{(x+d/2)^2-(x-d/2)^2}{2L}=\\dfrac{2dx}{2L}=\\dfrac{dx}{L}$。' },
          { q: '（エ）スクリーン上の明線の間隔は？',
            c: ['$\\dfrac{L\\lambda}{d}$', '$\\dfrac{L\\lambda}{2d}$', '$\\dfrac{d\\lambda}{L}$', '$\\dfrac{2L\\lambda}{d}$'],
            e: '明線条件 $\\dfrac{dx}{L}=m\\lambda$ より $x_m=\\dfrac{mL\\lambda}{d}$。隣との差が $\\dfrac{L\\lambda}{d}$。' },
          { q: '（オ）$S_1$ の直後に屈折率 $n$、厚さ $D$ の薄い透明板を置いた（光は板を垂直に通る）。中央の明線（光路差 0 の位置）はどちらへどれだけ移る？',
            c: ['$S_1$ 側（正の向き）へ $\\dfrac{(n-1)DL}{d}$', '$S_2$ 側（負の向き）へ $\\dfrac{(n-1)DL}{d}$', '$S_1$ 側（正の向き）へ $\\dfrac{nDL}{d}$', '$S_2$ 側（負の向き）へ $\\dfrac{nDL}{d}$'],
            e: '$S_1$ 経由の光路長が $(n-1)D$ 増える。光路差 0 には $S_2P-S_1P=(n-1)D$、つまり $\\dfrac{dx}{L}=(n-1)D$ で $x=\\dfrac{(n-1)DL}{d}>0$。縞は板を入れた側へずれる。',
            h: '板の中では光路長が n 倍' },
          { q: '（カ）板を入れた後の明線の間隔は？',
            c: ['$\\dfrac{L\\lambda}{d}$ のまま変わらない', '$\\dfrac{L\\lambda}{nd}$ になる', '$\\dfrac{nL\\lambda}{d}$ になる', '$\\dfrac{(n-1)L\\lambda}{d}$ になる'],
            e: '光路差は $\\dfrac{dx}{L}-(n-1)D$ と一定値ずれるだけで、$x$ に対する変化の割合は同じ。縞は形を保ったまま平行移動する。' },
          { q: '（キ）板を入れると縞全体がちょうど明線 $N$ 本分ずれた。板の厚さ $D$ は？',
            c: ['$\\dfrac{N\\lambda}{n-1}$', '$\\dfrac{N\\lambda}{n}$', '$\\dfrac{(n-1)\\lambda}{N}$', '$\\dfrac{N\\lambda}{2(n-1)}$'],
            e: '$\\dfrac{(n-1)DL}{d}=N\\cdot\\dfrac{L\\lambda}{d}$ より $D=\\dfrac{N\\lambda}{n-1}$。$L$ と $d$ が消えるのは、光路差 $(n-1)D$ が $N\\lambda$ に等しいことの言い換えだから。' }
        ] },
      { id: 'wave-c3', u: 'w-interf', title: 'ニュートンリング',
        intro: '曲率半径 $R$ の平凸レンズの凸面を下にして平面ガラスの上に置き、真上から波長 $\\lambda$ の単色光を当てて、真上から反射光を見る。接点 O から距離 $r$ の位置での空気層の厚さを $d$ とする（$r\\ll R$）。',
        fig: FIG_NEWTON,
        steps: [
          { q: '（ア）$d$ を $R$ と $r$ で表すと近似的に？',
            c: ['$\\dfrac{r^2}{2R}$', '$\\dfrac{r^2}{R}$', '$\\dfrac{r}{2R}$', '$\\dfrac{R^2}{2r}$'],
            e: '$R^2=r^2+(R-d)^2$ より $2Rd-d^2=r^2$。$d\\ll R$ で $d^2$ を無視して $d\\approx\\dfrac{r^2}{2R}$。' },
          { q: '（イ）干渉する2つの反射光（レンズ下面での反射と、平面ガラス上面での反射）のうち、反射で位相が $\\pi$ ずれるのは？',
            c: ['平面ガラス上面での反射だけ', 'レンズ下面での反射だけ', '両方', 'どちらもずれない'],
            e: '屈折率の小さい側から大きい側への反射で位相が $\\pi$ ずれる。平面ガラス上面は空気→ガラス、レンズ下面はガラス→空気。' },
          { q: '（ウ）反射光が暗くなる条件は？（$m=0,1,2,\\dots$）',
            c: ['$2d=m\\lambda$', '$2d=\\left(m+\\dfrac12\\right)\\lambda$', '$d=m\\lambda$', '$d=\\left(m+\\dfrac12\\right)\\lambda$'],
            e: '経路差 $2d$ に反射1回分の半波長のずれが加わるので、$2d$ が波長の整数倍のとき打ち消し合う。$m=0$ が中心の暗点。' },
          { q: '（エ）$m$ 番目の暗環の半径 $r_m$ は？',
            c: ['$\\sqrt{mR\\lambda}$', '$\\sqrt{2mR\\lambda}$', '$\\sqrt{\\dfrac{mR\\lambda}{2}}$', '$mR\\lambda$'],
            e: '$2\\cdot\\dfrac{r^2}{2R}=m\\lambda$ より $r_m=\\sqrt{mR\\lambda}$。' },
          { q: '（オ）隣り合う暗環の間隔は、外側へいくほど？',
            c: ['狭くなる', '広くなる', '一定', '中心付近だけ 0 になる'],
            e: '$r_{m+1}-r_m=\\sqrt{R\\lambda}\\left(\\sqrt{m+1}-\\sqrt m\\right)$ は $m$ とともに小さくなる。空気層が外側ほど急に厚くなるため。' },
          { q: '（カ）すき間を屈折率 $n$（$1<n<$ ガラスの屈折率）の液体で満たした。暗環の半径は何倍になる？',
            c: ['$\\dfrac{1}{\\sqrt n}$ 倍', '$\\dfrac1n$ 倍', '$\\sqrt n$ 倍', '変わらない'],
            e: '位相の反転は液体→ガラスの反射だけで、条件は $2nd=m\\lambda$。$r=\\sqrt{\\dfrac{mR\\lambda}{n}}$ となり $\\dfrac{1}{\\sqrt n}$ 倍。' },
          { q: '（キ）（液体なしに戻して）真下から透過光を見ると、中心はどう見える？',
            c: ['明るい', '暗い', '色付いて見える', '反射光と同じ明るさ'],
            e: '透過光で干渉するのは「そのまま通る光」と「空気層で2回反射した光」。2回とも空気→ガラスの反射で $\\pi$ ずつ、計 $2\\pi$ で打ち消すので中心は明るい。反射光と明暗が逆になる。' }
        ] }
    ],

    notes: [
      { title: '公式', cols: ['項目', '式'], rows: [
        ['波の基本式', '$v=f\\lambda=\\dfrac{\\lambda}{T}$'],
        ['x 軸正の向きに進む正弦波', '$y=A\\sin2\\pi\\left(\\dfrac tT-\\dfrac x\\lambda\\right)$'],
        ['弦を伝わる波の速さ', '$v=\\sqrt{\\dfrac{S}{\\rho}}$'],
        ['両端固定の弦の固有振動数', '$f_n=\\dfrac{n}{2L}\\sqrt{\\dfrac S\\rho}$'],
        ['開管の固有振動数', '$f_n=\\dfrac{nV}{2L}$'],
        ['閉管の固有振動数', '$f=\\dfrac{(2m-1)V}{4L}$'],
        ['ドップラー効果（音源→観測者が正）', '$f_1=\\dfrac{V-v_o}{V-v_s}f$'],
        ['屈折の法則', '$n_1\\sin\\theta_1=n_2\\sin\\theta_2$'],
        ['臨界角', '$\\sin\\theta_c=\\dfrac1n$'],
        ['レンズの式', '$\\dfrac1a+\\dfrac1b=\\dfrac1f$'],
        ['ヤングの明線間隔', '$\\Delta x=\\dfrac{L\\lambda}{d}$'],
        ['回折格子の明線', '$d\\sin\\theta=m\\lambda$']
      ] },
      { title: '定数・用語', cols: ['項目', '内容'], rows: [
        ['音速（気温 $t$ ℃）', '$V=331.5+0.6t$ m/s'],
        ['真空中の光速', '$c=3.0\\times10^8$ m/s'],
        ['可視光の波長', '約 $3.8\\times10^{-7}$〜$7.7\\times10^{-7}$ m'],
        ['人の可聴域', '約 20 Hz〜20000 Hz'],
        ['光路長', '屈折率 × 距離（$nl$）'],
        ['うなりの回数', '$|f_1-f_2|$ 回/s'],
        ['固定端反射', '位相が $\\pi$ ずれる（変位反転）'],
        ['自由端反射', '位相は変わらない']
      ] },
      { title: '2つの波源の干渉', cols: ['条件（$m$ は 0 以上の整数）', 'P での振動'], rows: [
        ['同位相の波源・距離の差 $m\\lambda$', '強め合う'],
        ['同位相の波源・距離の差 $\\left(m+\\dfrac12\\right)\\lambda$', '弱め合う'],
        ['同位相の波源・時間の差 $mT$', '強め合う'],
        ['逆位相の波源・距離の差 $m\\lambda$', '弱め合う'],
        ['逆位相の波源・距離の差 $\\left(m+\\dfrac12\\right)\\lambda$', '強め合う']
      ] },
      { title: '京大で効く近似と位相', cols: ['場面', '要点'], rows: [
        ['遠方の距離', '$\\sqrt{L^2+x^2}\\approx L+\\dfrac{x^2}{2L}$'],
        ['ヤングの経路差', '$\\dfrac{dx}{L}$'],
        ['ニュートンリングの空気層', '$d\\approx\\dfrac{r^2}{2R}$'],
        ['くさびの縞間隔', '$\\dfrac{L\\lambda}{2D}$'],
        ['光の反射で位相が $\\pi$ ずれる', '屈折率の小さい側から大きい側への反射'],
        ['空気中の薄膜・反射が強め合う', '$2nd=\\left(m+\\dfrac12\\right)\\lambda$'],
        ['反射板のドップラー', '観測者として受け、音源として返す'],
        ['斜めのドップラー', '視線方向の速度成分 $v\\cos\\theta$ を使う']
      ] }
    ]
  });
})();
