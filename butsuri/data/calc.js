(function () {
// ---- figures ----
const FIG_VT = '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M40 145V15M30 130H300" stroke="currentColor" fill="none" stroke-width="1.5"/>'
  + '<path d="M200 50V130M280 50V130M40 50H200" class="mu" stroke="currentColor" fill="none" stroke-dasharray="4 3"/>'
  + '<path d="M40 130L200 50H280" class="ac" stroke="currentColor" fill="none" stroke-width="2.5"/>'
  + '<text x="286" y="122" font-size="13" fill="currentColor">t [s]</text>'
  + '<text x="46" y="16" font-size="13" fill="currentColor">v [m/s]</text>'
  + '<text x="196" y="148" font-size="13" fill="currentColor">4</text>'
  + '<text x="276" y="148" font-size="13" fill="currentColor">6</text>'
  + '<text x="26" y="54" font-size="13" fill="currentColor">4</text>'
  + '<text x="28" y="148" font-size="13" fill="currentColor">0</text>'
  + '</svg>';

const FIG_XT = '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M40 145V15M30 130H300" stroke="currentColor" fill="none" stroke-width="1.5"/>'
  + '<path d="M40 130Q170 30 280 35" class="ac" stroke="currentColor" fill="none" stroke-width="2.5"/>'
  + '<text x="290" y="148" font-size="13" fill="currentColor">t</text>'
  + '<text x="48" y="18" font-size="13" fill="currentColor">x</text>'
  + '<text x="28" y="148" font-size="13" fill="currentColor">0</text>'
  + '</svg>';

const FIG_EXP = '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M40 145V15M30 130H300" stroke="currentColor" fill="none" stroke-width="1.5"/>'
  + '<path d="M40 40H290M120 40V130" class="mu" stroke="currentColor" fill="none" stroke-dasharray="4 3"/>'
  + '<path d="M40 130L120 40" class="mu" stroke="currentColor" fill="none" stroke-dasharray="6 3" stroke-width="1.5"/>'
  + '<path d="M40 130L60 110.1L80 94.6L100 82.5L120 73.1L160 60.1L200 52.2L240 47.4L280 44.5" class="ac" stroke="currentColor" fill="none" stroke-width="2.5"/>'
  + '<text x="290" y="148" font-size="13" fill="currentColor">t [s]</text>'
  + '<text x="46" y="16" font-size="13" fill="currentColor">v [m/s]</text>'
  + '<text x="116" y="148" font-size="13" fill="currentColor">2</text>'
  + '<text x="18" y="44" font-size="13" fill="currentColor">10</text>'
  + '<text x="28" y="148" font-size="13" fill="currentColor">0</text>'
  + '</svg>';

const FIG_FX = '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M40 130L120 40H240V130Z" class="acf" fill="currentColor" opacity="0.18"/>'
  + '<path d="M40 145V15M30 130H300" stroke="currentColor" fill="none" stroke-width="1.5"/>'
  + '<path d="M40 40H120M120 40V130M240 40V130" class="mu" stroke="currentColor" fill="none" stroke-dasharray="4 3"/>'
  + '<path d="M40 130L120 40H240" class="ac" stroke="currentColor" fill="none" stroke-width="2.5"/>'
  + '<text x="290" y="148" font-size="13" fill="currentColor">x [m]</text>'
  + '<text x="46" y="16" font-size="13" fill="currentColor">F [N]</text>'
  + '<text x="116" y="148" font-size="13" fill="currentColor">2</text>'
  + '<text x="236" y="148" font-size="13" fill="currentColor">5</text>'
  + '<text x="26" y="44" font-size="13" fill="currentColor">6</text>'
  + '<text x="28" y="148" font-size="13" fill="currentColor">0</text>'
  + '</svg>';

const FIG_U = '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M20 145V10M10 140H305" stroke="currentColor" fill="none" stroke-width="1.5"/>'
  + '<path d="M30 30C60 110 80 120 100 120C130 120 170 50 200 50C230 50 260 100 290 130" class="ac" stroke="currentColor" fill="none" stroke-width="2.5"/>'
  + '<circle cx="100" cy="120" r="4" fill="currentColor"/><circle cx="200" cy="50" r="4" fill="currentColor"/>'
  + '<circle cx="150" cy="85" r="4" fill="currentColor"/><circle cx="254" cy="89" r="4" fill="currentColor"/>'
  + '<text x="94" y="112" font-size="13" fill="currentColor">A</text>'
  + '<text x="194" y="40" font-size="13" fill="currentColor">B</text>'
  + '<text x="132" y="80" font-size="13" fill="currentColor">C</text>'
  + '<text x="262" y="86" font-size="13" fill="currentColor">D</text>'
  + '<text x="294" y="154" font-size="13" fill="currentColor">x</text>'
  + '<text x="26" y="16" font-size="13" fill="currentColor">U</text>'
  + '</svg>';

const FIG_VX = '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M40 145V15M30 130H300" stroke="currentColor" fill="none" stroke-width="1.5"/>'
  + '<path d="M240 40V130M40 40H70" class="mu" stroke="currentColor" fill="none" stroke-dasharray="4 3"/>'
  + '<path d="M40 40L240 130H290" class="ac" stroke="currentColor" fill="none" stroke-width="2.5"/>'
  + '<text x="276" y="148" font-size="13" fill="currentColor">x [cm]</text>'
  + '<text x="46" y="16" font-size="13" fill="currentColor">V [V]</text>'
  + '<text x="236" y="148" font-size="13" fill="currentColor">4</text>'
  + '<text x="18" y="44" font-size="13" fill="currentColor">12</text>'
  + '<text x="28" y="148" font-size="13" fill="currentColor">0</text>'
  + '</svg>';

const FIG_IT = '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M40 30L60 63L80 85.1L100 99.9L130 113.5L160 120.9L200 125.9L250 128.5L290 129.3L290 130L40 130Z" class="acf" fill="currentColor" opacity="0.22"/>'
  + '<path d="M40 145V15M30 130H300" stroke="currentColor" fill="none" stroke-width="1.5"/>'
  + '<path d="M40 30L60 63L80 85.1L100 99.9L130 113.5L160 120.9L200 125.9L250 128.5L290 129.3" class="ac" stroke="currentColor" fill="none" stroke-width="2.5"/>'
  + '<text x="292" y="148" font-size="13" fill="currentColor">t</text>'
  + '<text x="48" y="18" font-size="13" fill="currentColor">i</text>'
  + '<text x="28" y="148" font-size="13" fill="currentColor">0</text>'
  + '</svg>';

const FIG_PV = '<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M100 40L220 85V130H100Z" class="acf" fill="currentColor" opacity="0.18"/>'
  + '<path d="M40 145V12M30 130H300" stroke="currentColor" fill="none" stroke-width="1.5"/>'
  + '<path d="M40 40H100V130M40 85H220V130" class="mu" stroke="currentColor" fill="none" stroke-dasharray="4 3"/>'
  + '<path d="M100 40L220 85" class="ac" stroke="currentColor" fill="none" stroke-width="2.5"/>'
  + '<circle cx="100" cy="40" r="4" fill="currentColor"/><circle cx="220" cy="85" r="4" fill="currentColor"/>'
  + '<text x="104" y="34" font-size="13" fill="currentColor">A</text>'
  + '<text x="224" y="80" font-size="13" fill="currentColor">B</text>'
  + '<text x="90" y="146" font-size="12" fill="currentColor">1.0</text>'
  + '<text x="210" y="146" font-size="12" fill="currentColor">3.0</text>'
  + '<text x="10" y="44" font-size="12" fill="currentColor">2.0</text>'
  + '<text x="10" y="89" font-size="12" fill="currentColor">1.0</text>'
  + '<text x="190" y="164" font-size="12" fill="currentColor">V [×10⁻³ m³]</text>'
  + '<text x="46" y="14" font-size="12" fill="currentColor">P [×10⁵ Pa]</text>'
  + '</svg>';

const FIG_CYC = '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M80 40H240V110H80Z" class="acf" fill="currentColor" opacity="0.15"/>'
  + '<path d="M40 145V15M30 135H300" stroke="currentColor" fill="none" stroke-width="1.5"/>'
  + '<path d="M80 40H240V110H80Z" class="ac" stroke="currentColor" fill="none" stroke-width="2.5"/>'
  + '<polygon points="166,40 156,35 156,45" class="acf" fill="currentColor"/>'
  + '<polygon points="240,81 235,71 245,71" class="acf" fill="currentColor"/>'
  + '<polygon points="154,110 164,105 164,115" class="acf" fill="currentColor"/>'
  + '<polygon points="80,69 75,79 85,79" class="acf" fill="currentColor"/>'
  + '<text x="290" y="152" font-size="13" fill="currentColor">V</text>'
  + '<text x="48" y="18" font-size="13" fill="currentColor">P</text>'
  + '</svg>';

const FIG_RC = '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M60 80V30H135l5-8 10 16 10-16 10 16 10-16 10 16 5-8H260V72M260 84V130H200M168 130H60V90" stroke="currentColor" stroke-width="2" fill="none"/>'
  + '<path d="M44 80H76" stroke="currentColor" stroke-width="2" fill="none"/>'
  + '<path d="M52 90H68M240 72H280M240 84H280" stroke="currentColor" stroke-width="3.5" fill="none"/>'
  + '<path d="M200 130L172 116" class="ac" stroke="currentColor" stroke-width="2.5" fill="none"/>'
  + '<circle cx="200" cy="130" r="3" fill="currentColor"/><circle cx="168" cy="130" r="3" fill="currentColor"/>'
  + '<text x="160" y="16" font-size="13" fill="currentColor">R</text>'
  + '<text x="288" y="82" font-size="13" fill="currentColor">C</text>'
  + '<text x="20" y="90" font-size="13" fill="currentColor">V</text>'
  + '<text x="80" y="78" font-size="13" fill="currentColor">+</text>'
  + '<text x="178" y="152" font-size="13" fill="currentColor">S</text>'
  + '</svg>';

const FIG_SPR = '<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">'
  + '<path d="M30 30V130M290 30V130" stroke="currentColor" stroke-width="3" fill="none"/>'
  + '<path d="M30 40l-8 8M30 60l-8 8M30 80l-8 8M30 100l-8 8M30 120l-8 8M290 40l8 8M290 60l8 8M290 80l8 8M290 100l8 8M290 120l8 8" stroke="currentColor" fill="none"/>'
  + '<path d="M30 95H290" class="mu" stroke="currentColor" stroke-dasharray="4 3" fill="none"/>'
  + '<path d="M30 95L149 53M290 95L171 53" class="ac" stroke="currentColor" stroke-width="2.5" fill="none"/>'
  + '<circle cx="160" cy="48" r="12" class="acf" fill="currentColor"/>'
  + '<path d="M196 95V48M192 52L196 46L200 52" stroke="currentColor" fill="none"/>'
  + '<text x="203" y="76" font-size="13" fill="currentColor">y</text>'
  + '<text x="155" y="26" font-size="13" fill="currentColor">m</text>'
  + '<path d="M30 140H160M160 135V145" stroke="currentColor" fill="none"/>'
  + '<text x="90" y="134" font-size="13" fill="currentColor">L</text>'
  + '<text x="80" y="66" font-size="13" fill="currentColor">k</text>'
  + '<text x="232" y="66" font-size="13" fill="currentColor">k</text>'
  + '</svg>';

// ---- approximation variants for gen ----
const APX = [
  { n: 2, ns: '2', s: e => `(${(1 + e).toFixed(2)})^2` },
  { n: 3, ns: '3', s: e => `(${(1 + e).toFixed(2)})^3` },
  { n: -1, ns: '-1', s: e => `\\dfrac{1}{${(1 + e).toFixed(2)}}` },
  { n: -2, ns: '-2', s: e => `\\dfrac{1}{(${(1 + e).toFixed(2)})^2}` },
  { n: 0.5, ns: '\\dfrac12', s: e => `\\sqrt{${(1 + e).toFixed(2)}}` },
  { n: -0.5, ns: '-\\dfrac12', s: e => `\\dfrac{1}{\\sqrt{${(1 + e).toFixed(2)}}}` }
];

PHYS.field({
  id: 'calc', name: '微積物理', title: '微積物理ラボ',
  units: [
    { id: 'c-kin', name: 'x・v・a の微積' },
    { id: 'c-eom', name: '運動方程式を解く' },
    { id: 'c-work', name: '仕事・ポテンシャルと積分' },
    { id: 'c-approx', name: '近似とテイラー展開' },
    { id: 'c-field', name: '電場・電位と積分' },
    { id: 'c-trans', name: '過渡現象（RC・RL）' },
    { id: 'c-gas', name: '気体の仕事と積分' }
  ],
  special: { name: '微積変換', sub: 'x→v→a、F→U' },

  q: [
    // ---------- c-kin ----------
    { id: 'calc-001', u: 'c-kin', k: '暗記',
      q: '位置 $x(t)$ と速度 $v(t)$ の関係として正しいものは？',
      c: ['$v=\\dfrac{dx}{dt}$', '$v=\\displaystyle\\int x\\,dt$', '$v=\\dfrac{d^2x}{dt^2}$', '$v=\\dfrac{x}{t}$（常に成り立つ）'],
      e: '速度は位置の時間微分（x-t グラフの接線の傾き）。$x/t$ は原点からの平均の速度で、等速のときしか一致しない。' },
    { id: 'calc-002', u: 'c-kin', k: '暗算', t: ['sp'],
      q: '直線上を動く物体の位置が $x=3t^2-2t$（x [m]、t [s]）で表される。$t=2$ s の速度は？',
      c: ['$10$ m/s', '$8$ m/s', '$12$ m/s', '$6$ m/s'],
      e: '$v=\\dfrac{dx}{dt}=6t-2$ に $t=2$ を代入して $10$ m/s。$8$ は位置 [m]、$6$ は加速度 [m/s²] の値。',
      h: '$x$ を $t$ で微分する' },
    { id: 'calc-003', u: 'c-kin', k: '思考', t: ['sp'],
      q: '$x=A\\sin\\omega t$ で運動する物体の加速度 $a$ を $x$ で表すと？',
      c: ['$-\\omega^2x$', '$\\omega^2x$', '$-\\omega x$', '$-\\dfrac{x}{\\omega^2}$'],
      e: '$v=A\\omega\\cos\\omega t$、$a=-A\\omega^2\\sin\\omega t=-\\omega^2x$。逆に $a=-\\omega^2x$ の形が出たら単振動と即断できる（京大の誘導で頻出の判定）。' },
    { id: 'calc-004', u: 'c-kin', k: '暗算', t: ['sp'],
      q: '静止していた物体が時刻 $t=0$ から加速度 $a=6t$（a [m/s²]、t [s]）で直線上を動き出した。$t=0$ で $x=0$ とする。$t=2$ s での位置は？',
      c: ['$8$ m', '$12$ m', '$24$ m', '$4$ m'],
      e: '$v=\\displaystyle\\int_0^t 6t\\,dt=3t^2$、$x=\\displaystyle\\int_0^t 3t^2\\,dt=t^3$ より $8$ m。$12$ は $t=2$ での速度 [m/s] の値。',
      h: '2回積分する。積分定数は初期条件で決める' },
    { id: 'calc-005', u: 'c-kin', k: '暗算', fig: FIG_VT,
      q: '図は直線上を動く物体の v-t グラフ。$t=0$ から $6$ s までの変位は？',
      c: ['$16$ m', '$24$ m', '$12$ m', '$8$ m'],
      e: '変位は v-t グラフと t 軸で囲む面積：$\\dfrac12\\times4\\times4+4\\times2=16$ m。$24$ m は全体を長方形とみた誤り。',
      h: '$\\Delta x=\\displaystyle\\int v\\,dt$ はグラフの面積' },
    { id: 'calc-006', u: 'c-kin', k: '思考', fig: FIG_XT,
      q: '図は直線上を動く物体の x-t グラフ（上に凸の放物線）。この間の加速度について正しいものは？',
      c: ['一定で負', '一定で正', 'つねに $0$', '途中で正から負に変わる'],
      e: '接線の傾き（速度）が時間とともに一様に減っているので $a=\\dfrac{d^2x}{dt^2}<0$ で一定。グラフが上に凸 ⇔ 2階微分が負。' },
    { id: 'calc-007', u: 'c-kin', k: '思考', t: ['dim'],
      q: '時刻 $t=0$ に原点を速さ $v_0$ で通過し、速さに比例する抵抗だけを受けて減速する物体の位置 $x(t)$ として、次元と $t=0$・$t\\to\\infty$ のふるまいから妥当なものは？（$\\tau$ は時間の次元をもつ正の定数）',
      c: ['$v_0\\tau\\left(1-e^{-t/\\tau}\\right)$', '$v_0\\left(1-e^{-t/\\tau}\\right)$', '$v_0\\tau\\,e^{-t/\\tau}$', '$v_0t\\,e^{-t/\\tau}$'],
      e: '$v_0(1-e^{-t/\\tau})$ は速度の次元で不適。$v_0\\tau e^{-t/\\tau}$ は $x(0)\\neq0$。$v_0te^{-t/\\tau}$ は $t\\to\\infty$ で原点に戻ってしまう。正解は微分すると $v=v_0e^{-t/\\tau}$ で $v(0)=v_0$ も満たす。' },
    { id: 'calc-008', u: 'c-kin', k: '暗記',
      q: '加速度 $a(t)$ を時刻 $t_1$ から $t_2$ まで積分した量は？',
      c: ['速度の変化 $v(t_2)-v(t_1)$', 'その間の変位', 'その間の移動距離', '運動エネルギーの変化'],
      e: '$a=\\dfrac{dv}{dt}$ なので $\\displaystyle\\int_{t_1}^{t_2}a\\,dt=v(t_2)-v(t_1)$。a-t グラフの面積は速度の変化。' },
    { id: 'calc-009', u: 'c-kin', k: '思考', t: ['sp'],
      q: '速度が $v=v_0e^{-t/\\tau}$（$v_0>0$、$\\tau>0$）で表される物体が、$t=0$ から十分時間がたつまでに進む距離は？',
      c: ['$v_0\\tau$', '$\\dfrac{v_0}{\\tau}$', '$\\dfrac{v_0\\tau}{2}$', '無限大になる'],
      e: '$\\displaystyle\\int_0^\\infty v_0e^{-t/\\tau}dt=v_0\\tau$。速さが指数関数的に減るので有限の距離で止まる（「初速のまま時間 $\\tau$ 進む距離」と同じ）。' },

    // ---------- c-eom ----------
    { id: 'calc-010', u: 'c-eom', k: '暗記', t: ['dim'],
      q: '$m\\dfrac{d^2x}{dt^2}=-kx$ の一般解は？（$A,\\ \\phi$ は定数）',
      c: ['$A\\sin\\left(\\sqrt{\\dfrac{k}{m}}\\,t+\\phi\\right)$', '$A\\sin\\left(\\sqrt{\\dfrac{m}{k}}\\,t+\\phi\\right)$', '$A\\sin\\left(\\dfrac{k}{m}\\,t+\\phi\\right)$', '$Ae^{-\\sqrt{k/m}\\,t}$'],
      e: '$\\omega=\\sqrt{k/m}$ は [1/s] の次元なので $\\omega t$ が無次元になる。$\\sqrt{m/k}$ は [s]、$k/m$ は [1/s²] で次元が合わない。指数関数は右辺が $+kx$ のときの解。' },
    { id: 'calc-011', u: 'c-eom', k: '思考',
      q: '質量 $m$ の物体が重力と速さに比例する抵抗 $kv$ を受けて落下する。運動方程式 $m\\dfrac{dv}{dt}=mg-kv$ から終端速度は？',
      c: ['$\\dfrac{mg}{k}$', '$\\dfrac{k}{mg}$', '$\\sqrt{\\dfrac{mg}{k}}$', '$\\dfrac{g}{k}$'],
      e: '終端速度では $\\dfrac{dv}{dt}=0$ なので $mg=kv_f$。微分方程式を解かなくても「加速度 0」で出せる。' },
    { id: 'calc-012', u: 'c-eom', k: '思考', t: ['dim'],
      q: '質量 $m$ の物体が静止状態から、重力と速さに比例する抵抗 $kv$ を受けて落下する。速度 $v(t)$（下向き正）は？',
      c: ['$\\dfrac{mg}{k}\\left(1-e^{-kt/m}\\right)$', '$\\dfrac{mg}{k}e^{-kt/m}$', '$\\dfrac{mg}{k}\\left(1-e^{-mt/k}\\right)$', '$gt\\,e^{-kt/m}$'],
      e: '$k/m$ は [1/s] なので指数は $-kt/m$（$mt/k$ は [s²] で不適）。$t=0$ で $v=0$、$t\\to\\infty$ で $mg/k$ に近づくのは正解だけ。' },
    { id: 'calc-013', u: 'c-eom', k: '暗記',
      q: '$v=v_f\\left(1-e^{-t/\\tau}\\right)$ で、時刻 $t=\\tau$（時定数）での $v$ は $v_f$ の約何%？',
      c: ['約 63%', '約 37%', '50%', '約 90%'],
      e: '$1-e^{-1}\\approx1-0.37=0.63$。時間 $\\tau$ ごとに $v_f$ との差が $1/e$ 倍に縮む。' },
    { id: 'calc-014', u: 'c-eom', k: '思考',
      q: '速さの2乗に比例する抵抗 $kv^2$ を受けて落下する質量 $m$ の物体の終端速度は？',
      c: ['$\\sqrt{\\dfrac{mg}{k}}$', '$\\dfrac{mg}{k}$', '$\\dfrac{mg}{k^2}$', '$\\sqrt{\\dfrac{k}{mg}}$'],
      e: '$mg=kv_f^2$ より $v_f=\\sqrt{mg/k}$。このときの $k$ の単位は kg/m なので次元も合う。' },
    { id: 'calc-015', u: 'c-eom', k: '思考',
      q: 'ばね振り子（角振動数 $\\omega$）の物体が、$t=0$ に $x=0$ を正の向きに速さ $v_0$ で通過した。$x(t)$ は？',
      c: ['$\\dfrac{v_0}{\\omega}\\sin\\omega t$', '$v_0\\omega\\sin\\omega t$', '$\\dfrac{v_0}{\\omega}\\cos\\omega t$', '$v_0t\\sin\\omega t$'],
      e: '$x=A\\sin\\omega t$ とおくと $v(0)=A\\omega=v_0$ より $A=v_0/\\omega$。$\\cos$ では $x(0)\\neq0$、$v_0\\omega$ は加速度の次元。' },
    { id: 'calc-016', u: 'c-eom', k: '思考',
      q: 'なめらかな水平面上で、ばね定数 $k$ のばねにつながれた質量 $m$ の物体に、ばねが伸びる向きの一定の力 $F_0$ を加え続ける。$m\\ddot{x}=-kx+F_0$（$x$ は自然長からの伸び）で表される振動の中心は？',
      c: ['$x=\\dfrac{F_0}{k}$', '$x=0$', '$x=\\dfrac{2F_0}{k}$', '$x=\\dfrac{kF_0}{m}$'],
      e: '$X=x-\\dfrac{F_0}{k}$ とおくと $m\\ddot X=-kX$。一定の力は振動の中心をずらすだけで、周期 $2\\pi\\sqrt{m/k}$ は変わらない（鉛直ばね振り子と同じ考え方）。' },
    { id: 'calc-017', u: 'c-eom', k: '暗算', fig: FIG_EXP,
      q: '図は、一定の力と速さに比例する抵抗を受けて静止から動き出した物体の v-t グラフ。原点での接線（破線）は漸近線 $v=10$ m/s と $t=2$ s で交わる。動き始めの加速度は？',
      c: ['$5.0$ m/s²', '$10$ m/s²', '$2.0$ m/s²', '$20$ m/s²'],
      e: '原点での接線の傾き＝初めの加速度＝$\\dfrac{10}{2}=5.0$ m/s²。$v=v_f(1-e^{-t/\\tau})$ の原点での傾きは $v_f/\\tau$ なので、交点の時刻 $2$ s が時定数 $\\tau=m/k$。',
      h: '加速度は v-t グラフの傾き' },

    // ---------- c-work ----------
    { id: 'calc-018', u: 'c-work', k: '暗記', t: ['sp'],
      q: '位置エネルギー $U(x)$ と保存力 $F$ の関係は？',
      c: ['$F=-\\dfrac{dU}{dx}$', '$F=\\dfrac{dU}{dx}$', '$F=-\\displaystyle\\int U\\,dx$', '$F=\\dfrac{U}{x}$'],
      e: '$U(x)=-\\displaystyle\\int F\\,dx$ の逆。力は $U$ が下がる向き（U の坂を転がり落ちる向き）に働く。' },
    { id: 'calc-019', u: 'c-work', k: '思考', t: ['sp'],
      q: 'ばねの力 $F=-kx$ から、$x=0$ を基準とする弾性エネルギー $U(x)$ を求めると？',
      c: ['$\\dfrac12kx^2$', '$kx^2$', '$-\\dfrac12kx^2$', '$\\dfrac12kx$'],
      e: '$U=-\\displaystyle\\int_0^x(-kx)\\,dx=\\dfrac12kx^2$。F-x グラフの三角形の面積と一致する。' },
    { id: 'calc-020', u: 'c-work', k: '思考', t: ['sp'],
      q: '質量 $M$ の天体の中心から距離 $r$ にある質量 $m$ の物体に働く万有引力は $F=-\\dfrac{GMm}{r^2}$（中心から外向きを正）。無限遠を基準とする位置エネルギー $U(r)$ は？',
      c: ['$-\\dfrac{GMm}{r}$', '$\\dfrac{GMm}{r}$', '$-\\dfrac{GMm}{r^2}$', '$-\\dfrac{GMm}{2r}$'],
      e: '$U(r)=-\\displaystyle\\int_\\infty^r\\left(-\\dfrac{GMm}{r^2}\\right)dr=-\\dfrac{GMm}{r}$。$-\\dfrac{GMm}{2r}$ は半径 $r$ の円軌道の力学的エネルギー。' },
    { id: 'calc-021', u: 'c-work', k: '思考',
      q: '地表から物体を打ち上げて無限遠まで飛ばすのに必要な最小の速さ（第2宇宙速度）は？地球の半径を $R$、地表の重力加速度を $g$ とし、空気抵抗と自転は無視する。',
      c: ['$\\sqrt{2gR}$', '$\\sqrt{gR}$', '$2\\sqrt{gR}$', '$\\sqrt{\\dfrac{gR}{2}}$'],
      e: '$\\dfrac12mv^2-\\dfrac{GMm}{R}\\geq0$ と $GM=gR^2$ より $v\\geq\\sqrt{2gR}$。$\\sqrt{gR}$ は第1宇宙速度（地表すれすれの円軌道）。' },
    { id: 'calc-022', u: 'c-work', k: '暗算', fig: FIG_FX,
      q: '図のように位置 $x$ によって変わる力 $F$ が、物体を $x=0$ から $x=5$ m まで動かす間にする仕事は？（力の向きは移動の向き）',
      c: ['$24$ J', '$30$ J', '$18$ J', '$12$ J'],
      e: '仕事は F-x グラフの面積：$\\dfrac12\\times2\\times6+3\\times6=24$ J。$30$ J は $6\\times5$ と全体を長方形とみた誤り。',
      h: '$W=\\displaystyle\\int F\\,dx$ はグラフの面積' },
    { id: 'calc-023', u: 'c-work', k: '暗算', t: ['sp'],
      q: 'x 軸上の力 $F=3x^2$（F [N]、x [m]、x 軸正の向き）が、物体を $x=0$ から $x=2$ m まで動かす間にする仕事は？',
      c: ['$8$ J', '$12$ J', '$24$ J', '$4$ J'],
      e: '$W=\\displaystyle\\int_0^2 3x^2\\,dx=\\left[x^3\\right]_0^2=8$ J。$12$ は $x=2$ での力の値、$24$ は「力×距離」とした誤り。',
      h: '力が位置で変わるので積分' },
    { id: 'calc-024', u: 'c-work', k: '思考', fig: FIG_U,
      q: '図はある直線上を動く小物体の位置エネルギー $U(x)$。安定なつり合いの位置は？',
      c: ['点 A', '点 B', '点 C', '点 D'],
      e: 'つり合いは $F=-\\dfrac{dU}{dx}=0$ の点 A・B。A（極小）では少しずらすと戻る向きの力が働き安定、B（極大）は不安定。C・D は傾きがあるので力が働く。' },
    { id: 'calc-025', u: 'c-work', k: '暗記', t: ['sp'],
      q: '仕事率 $P(t)$ から、時刻 $0$〜$t$ の間にされた仕事 $W$ を求める式は？',
      c: ['$W=\\displaystyle\\int_0^tP\\,dt$', '$W=\\dfrac{dP}{dt}$', '$W=Pt^2$', '$W=\\displaystyle\\int P\\,dx$'],
      e: '$P=\\dfrac{dW}{dt}$ なので $W=\\displaystyle\\int P\\,dt$（P-t グラフの面積）。$P$ が一定なら $W=Pt$。' },

    // ---------- c-approx ----------
    { id: 'calc-026', u: 'c-approx', k: '暗記',
      q: '$|x|\\ll1$ のとき $(1+x)^n$ の近似式は？',
      c: ['$1+nx$', '$1+x^n$', '$1+\\dfrac{x}{n}$', '$nx$'],
      e: '2次以上の微小量を無視すると $(1+x)^n\\approx1+nx$。$n$ は負や分数でもよい（$\\dfrac{1}{1+x}\\approx1-x$、$\\sqrt{1+x}\\approx1+\\dfrac{x}{2}$）。京大物理の近似の基本。' },
    { id: 'calc-027', u: 'c-approx', k: '暗記',
      q: '$|x|\\ll1$ のとき $\\dfrac{1}{\\sqrt{1+x}}$ の近似式は？',
      c: ['$1-\\dfrac{x}{2}$', '$1+\\dfrac{x}{2}$', '$1-2x$', '$1-x$'],
      e: '$(1+x)^{-1/2}\\approx1-\\dfrac12x$。' },
    { id: 'calc-028', u: 'c-approx', k: '暗記',
      q: '$|\\theta|\\ll1$ のとき、$\\theta$ の2次まで考えた $\\cos\\theta$ の近似は？',
      c: ['$1-\\dfrac{\\theta^2}{2}$', '$1-\\theta$', '$1+\\dfrac{\\theta^2}{2}$', '$\\theta$'],
      e: '$\\cos\\theta\\approx1-\\dfrac{\\theta^2}{2}$（1次までなら $1$）。振り子のおもりの高さ $l(1-\\cos\\theta)\\approx\\dfrac{l\\theta^2}{2}$ に使う。' },
    { id: 'calc-029', u: 'c-approx', k: '暗算',
      q: '$\\sqrt{1.02}$ の近似値として最も適当なものは？',
      c: ['$1.01$', '$1.02$', '$1.04$', '$1.001$'],
      e: '$\\sqrt{1+0.02}\\approx1+\\dfrac{0.02}{2}=1.01$（真値は $1.00995\\cdots$）。',
      h: '$(1+x)^{1/2}\\approx1+\\dfrac{x}{2}$' },
    { id: 'calc-030', u: 'c-approx', k: '思考',
      q: '地表からの高さ $h$（$h\\ll R$、$R$ は地球の半径）での重力加速度は、地表の値 $g$ を使ってどう近似できる？',
      c: ['$g\\left(1-\\dfrac{2h}{R}\\right)$', '$g\\left(1-\\dfrac{h}{R}\\right)$', '$g\\left(1+\\dfrac{2h}{R}\\right)$', '$g\\left(1-\\dfrac{h^2}{R^2}\\right)$'],
      e: '$g\\left(\\dfrac{R}{R+h}\\right)^2=g\\left(1+\\dfrac{h}{R}\\right)^{-2}\\approx g\\left(1-\\dfrac{2h}{R}\\right)$。' },
    { id: 'calc-031', u: 'c-approx', k: '思考',
      q: 'ヤングの実験で、間隔 $d$ の2つのスリットからスクリーン上の点（中央から $x$）までの距離の差 $\\sqrt{L^2+\\left(x+\\frac{d}{2}\\right)^2}-\\sqrt{L^2+\\left(x-\\frac{d}{2}\\right)^2}$ を、$L\\gg x,\\ d$ として近似すると？',
      c: ['$\\dfrac{xd}{L}$', '$\\dfrac{xd}{2L}$', '$\\dfrac{2xd}{L}$', '$\\dfrac{x^2d}{L}$'],
      e: '$\\sqrt{L^2+a^2}\\approx L+\\dfrac{a^2}{2L}$ を使うと、差は $\\dfrac{(x+d/2)^2-(x-d/2)^2}{2L}=\\dfrac{2xd}{2L}=\\dfrac{xd}{L}$。' },
    { id: 'calc-032', u: 'c-approx', k: '思考', t: ['dim'],
      q: '長さ $l$ の糸に質量 $m$ のおもりをつけた単振り子を小さな振れ角で振らせる。$\\sin\\theta\\approx\\theta$ で得られる周期は？',
      c: ['$2\\pi\\sqrt{\\dfrac{l}{g}}$', '$2\\pi\\sqrt{\\dfrac{g}{l}}$', '$2\\pi\\sqrt{\\dfrac{ml}{g}}$', '$\\pi\\sqrt{\\dfrac{l}{g}}$'],
      e: '弧に沿った変位 $s=l\\theta$ で $m\\ddot s=-mg\\sin\\theta\\approx-\\dfrac{mg}{l}s$、よって $\\omega=\\sqrt{g/l}$。$\\sqrt{g/l}$ は [1/s]、$\\sqrt{ml/g}$ は質量が残るので次元で除外できる。$\\pi\\sqrt{l/g}$ は次元は合うが係数が違う。' },
    { id: 'calc-033', u: 'c-approx', k: '暗記',
      q: '$|x|\\ll1$ として $(1+x)^n\\approx1+nx$ を使うとき、無視しているのはどんな量か？',
      c: ['$x^2$ 以上の項（2次以上の微小量）', '$x$ の1次の項', '定数項 $1$', '$n$ が整数でないときの補正すべて'],
      e: '$(1+x)^n=1+nx+\\dfrac{n(n-1)}{2}x^2+\\cdots$ の2次以上を落としている。京大では「何次まで残すか」を問題文が指定することが多いので、その次数まで展開する。' },

    // ---------- c-field ----------
    { id: 'calc-034', u: 'c-field', k: '暗記', t: ['sp'],
      q: 'x 軸方向の電場 $E$ と電位 $V(x)$ の関係は？',
      c: ['$E=-\\dfrac{dV}{dx}$', '$E=\\dfrac{dV}{dx}$', '$E=-\\displaystyle\\int V\\,dx$', '$E=\\dfrac{V}{x}$'],
      e: '電場は電位の下り坂の向き。V-x グラフの傾きの符号を変えたものが電場（一様電場なら $V=Ed$）。' },
    { id: 'calc-035', u: 'c-field', k: '思考', t: ['sp'],
      q: '点電荷 $Q$ がつくる電場 $E=\\dfrac{kQ}{r^2}$ を積分して、無限遠を基準とした距離 $r$ の点の電位を求めると？',
      c: ['$\\dfrac{kQ}{r}$', '$-\\dfrac{kQ}{r}$', '$\\dfrac{kQ}{r^2}$', '$\\dfrac{kQ}{2r}$'],
      e: '$V(r)=-\\displaystyle\\int_\\infty^r\\dfrac{kQ}{r^2}\\,dr=\\dfrac{kQ}{r}$。万有引力の位置エネルギー $-\\dfrac{GMm}{r}$ と同じ計算。' },
    { id: 'calc-036', u: 'c-field', k: '暗算', t: ['sp'], fig: FIG_VX,
      q: '図は x 軸上の電位 $V$ のグラフ。$0<x<4$ cm での電場は？',
      c: ['$+x$ 向きに $300$ V/m', '$-x$ 向きに $300$ V/m', '$+x$ 向きに $3.0$ V/m', '$+x$ 向きに $0.48$ V/m'],
      e: '$E=-\\dfrac{dV}{dx}=-\\dfrac{0-12}{0.04}=+300$ V/m。電位が下がる向き（$+x$）が電場の向き。cm を m に直し忘れると $3.0$。',
      h: '$E=-\\dfrac{dV}{dx}$、cm は m に' },
    { id: 'calc-037', u: 'c-field', k: '暗記',
      q: 'ガウスの法則：正電荷 $Q$ を囲む閉曲面から出る電気力線の総本数は？（$k$ はクーロンの法則の比例定数）',
      c: ['$4\\pi kQ$', '$kQ$', '$\\dfrac{kQ}{4\\pi}$', '$\\dfrac{4\\pi Q}{k}$'],
      e: '電場の強さ $E$ の所で $1$ m² あたり $E$ 本とすると、半径 $r$ の球面で $\\dfrac{kQ}{r^2}\\times4\\pi r^2=4\\pi kQ$（$=Q/\\varepsilon_0$）。' },
    { id: 'calc-038', u: 'c-field', k: '思考',
      q: '面密度 $\\sigma$（$>0$）で一様に帯電した十分広い平面がつくる電場の強さは？',
      c: ['$2\\pi k\\sigma$', '$4\\pi k\\sigma$', '$\\pi k\\sigma$', '平面からの距離 $r$ に対し $\\dfrac{k\\sigma}{r^2}$'],
      e: '面積 $S$ の部分から出る $4\\pi k\\sigma S$ 本が両側に半分ずつ出るので $E=\\dfrac{4\\pi k\\sigma S}{2S}=2\\pi k\\sigma$（$=\\dfrac{\\sigma}{2\\varepsilon_0}$）。距離によらない。' },
    { id: 'calc-039', u: 'c-field', k: '思考',
      q: '極板の面積 $S$、間隔 $d$ の平行板コンデンサーに $\\pm Q$ の電荷を与えた。極板間の電位差は？',
      c: ['$\\dfrac{4\\pi kQd}{S}$', '$\\dfrac{2\\pi kQd}{S}$', '$\\dfrac{kQ}{d}$', '$\\dfrac{4\\pi kQS}{d}$'],
      e: '極板間では2枚の電場が重なり $E=2\\times2\\pi k\\dfrac{Q}{S}=\\dfrac{4\\pi kQ}{S}$、$V=Ed$。$C=\\dfrac{Q}{V}=\\dfrac{S}{4\\pi kd}=\\varepsilon_0\\dfrac{S}{d}$ となる。' },
    { id: 'calc-040', u: 'c-field', k: '思考',
      q: '総電荷 $Q$ が半径 $a$ の球の内部に一様に分布している。中心から距離 $r$（$r<a$）の点の電場の強さは？',
      c: ['$\\dfrac{kQr}{a^3}$', '$\\dfrac{kQ}{r^2}$', '$0$', '$\\dfrac{kQ}{a^2}$'],
      e: '半径 $r$ の球面の内側の電荷は $Q\\dfrac{r^3}{a^3}$。ガウスの法則 $E\\cdot4\\pi r^2=4\\pi kQ\\dfrac{r^3}{a^3}$ より $E=\\dfrac{kQr}{a^3}$（中心からの距離に比例）。$0$ になるのは導体の内部。' },
    { id: 'calc-041', u: 'c-field', k: '思考', t: ['sp'],
      q: '$+x$ 向きの一様な電場 $E_0$ がある。$x=0$ の電位を $0$ とすると $V(x)$ は？',
      c: ['$-E_0x$', '$E_0x$', '$-\\dfrac{E_0}{x}$', '$-\\dfrac12E_0x^2$'],
      e: '$V=-\\displaystyle\\int_0^xE_0\\,dx=-E_0x$。電場の向きに進むと電位は下がる。' },
    { id: 'calc-042', u: 'c-field', k: '暗算',
      q: '強さ $500$ V/m の一様な電場の中を、電場の向きに $0.20$ m 進んだ。電位はどう変わる？',
      c: ['$100$ V 下がる', '$100$ V 上がる', '$2500$ V 下がる', '$2.5$ V 下がる'],
      e: '$\\Delta V=-E\\,\\Delta x=-500\\times0.20=-100$ V。電場の向きに進むと電位は下がる。',
      h: '$\\Delta V=-E\\Delta x$' },

    // ---------- c-trans ----------
    { id: 'calc-043', u: 'c-trans', k: '暗記', t: ['dim'],
      q: '抵抗値 $R$ の抵抗と電気容量 $C$ のコンデンサーからなる RC 回路の時定数は？',
      c: ['$RC$', '$\\dfrac{R}{C}$', '$\\dfrac{C}{R}$', '$\\dfrac{1}{RC}$'],
      e: '$R$ [V/A]×$C$ [C/V] $=$ [C/A] $=$ [s]。時間の次元をもつ組み合わせは $RC$ だけ。' },
    { id: 'calc-044', u: 'c-trans', k: '暗記', t: ['dim'],
      q: '自己インダクタンス $L$ のコイルと抵抗値 $R$ の抵抗からなる RL 回路の時定数は？',
      c: ['$\\dfrac{L}{R}$', '$LR$', '$\\dfrac{R}{L}$', '$\\sqrt{LR}$'],
      e: '$L$ [V·s/A] を $R$ [V/A] で割ると [s]。$L\\dfrac{di}{dt}+Ri=V$ を解くと $i=\\dfrac{V}{R}\\left(1-e^{-Rt/L}\\right)$。' },
    { id: 'calc-045', u: 'c-trans', k: '思考', t: ['sp'],
      q: 'RC 回路の充電で、コンデンサーの電荷が $q=CV\\left(1-e^{-t/RC}\\right)$ と表される。回路の電流 $i=\\dfrac{dq}{dt}$ は？',
      c: ['$\\dfrac{V}{R}e^{-t/RC}$', '$\\dfrac{V}{R}\\left(1-e^{-t/RC}\\right)$', '$CVe^{-t/RC}$', '$\\dfrac{V}{RC}e^{-t/RC}$'],
      e: '$\\dfrac{dq}{dt}=CV\\cdot\\dfrac{1}{RC}e^{-t/RC}=\\dfrac{V}{R}e^{-t/RC}$。$t=0$ で $V/R$（コンデンサーは導線と同じ）、十分後に $0$。' },
    { id: 'calc-046', u: 'c-trans', k: '思考',
      q: '帯電していない電気容量 $C$ のコンデンサーと抵抗値 $R$ の抵抗を、起電力 $V$ の電池に直列につないでスイッチを入れた。その直後に流れる電流は？',
      c: ['$\\dfrac{V}{R}$', '$0$', '$\\dfrac{V}{2R}$', '$\\dfrac{CV}{R}$'],
      e: '直後は $q=0$ なのでコンデンサーの電圧は $0$。抵抗に $V$ 全部がかかり $i=V/R$。$CV/R$ は電流の次元ではない。' },
    { id: 'calc-047', u: 'c-trans', k: '思考',
      q: '抵抗値 $R$ の抵抗と自己インダクタンス $L$ のコイルを起電力 $V$ の電池に直列につなぎ、スイッチを入れた。直後と十分時間がたった後の電流は？',
      c: ['直後 $0$、十分後 $\\dfrac{V}{R}$', '直後 $\\dfrac{V}{R}$、十分後 $0$', 'どちらも $\\dfrac{V}{R}$', '直後 $0$、十分後 $\\dfrac{V}{2R}$'],
      e: 'コイルは電流の急変を妨げるので直後は $0$（電池の電圧はすべてコイルにかかる）。十分後は $\\dfrac{di}{dt}=0$ でコイルは導線と同じになり $V/R$。' },
    { id: 'calc-048', u: 'c-trans', k: '思考', t: ['sp'], fig: FIG_IT,
      q: '図はコンデンサーを抵抗に放電させたときの電流 $i$ と時間 $t$ のグラフ。塗った部分の面積が表すものは？',
      c: ['放電した電荷（初めの電荷）', '抵抗で発生したジュール熱', 'コンデンサーの初めの静電エネルギー', '回路の時定数'],
      e: '$i=\\dfrac{dq}{dt}$ より $\\displaystyle\\int i\\,dt$ は流れた電荷。十分時間がたつと初めの電荷 $Q_0$ がすべて流れる。ジュール熱は $\\displaystyle\\int Ri^2\\,dt$。' },
    { id: 'calc-049', u: 'c-trans', k: '暗算',
      q: '$R=2.0$ kΩ、$C=50$ μF の RC 回路の時定数は？',
      c: ['$0.10$ s', '$1.0$ s', '$0.010$ s', '$10$ s'],
      e: '$RC=2.0\\times10^3\\times50\\times10^{-6}=0.10$ s。',
      h: 'k は $10^3$、μ は $10^{-6}$' },
    { id: 'calc-050', u: 'c-trans', k: '思考', t: ['sp'], fixed: true, a: 2,
      q: 'RC 直列回路で、帯電していないコンデンサーを一定の起電力の電池で充電する。抵抗値 $R$ を大きくすると、充電が完了するまでに抵抗で発生するジュール熱の総量は？',
      c: ['大きくなる', '小さくなる', '変わらない'],
      e: '電池のした仕事 $CV^2$ のうち半分がコンデンサーに蓄えられ、残り $\\dfrac12CV^2$ が熱になる。$\\displaystyle\\int Ri^2dt$ を計算しても $R$ は消える。$R$ は充電にかかる時間 $RC$ を変えるだけ。' },
    { id: 'calc-051', u: 'c-trans', k: '思考', t: ['dim'],
      q: '自己インダクタンス $L$ のコイルと電気容量 $C$ のコンデンサーからなる電気振動回路（$L\\ddot q=-\\dfrac{q}{C}$）の周期は？',
      c: ['$2\\pi\\sqrt{LC}$', '$2\\pi\\sqrt{\\dfrac{L}{C}}$', '$2\\pi LC$', '$\\dfrac{2\\pi}{\\sqrt{LC}}$'],
      e: 'ばね振り子 $m\\ddot x=-kx$ と比べ $m\\to L$、$k\\to\\dfrac1C$ なので $T=2\\pi\\sqrt{LC}$。$L$ [Ω·s]×$C$ [s/Ω] $=$ [s²] より $\\sqrt{LC}$ が時間の次元。' },

    // ---------- c-gas ----------
    { id: 'calc-052', u: 'c-gas', k: '暗記', t: ['sp'],
      q: '気体が体積 $V_1$ から $V_2$ まで変化する間に外部にする仕事は？',
      c: ['$\\displaystyle\\int_{V_1}^{V_2}P\\,dV$', '$\\displaystyle\\int_{V_1}^{V_2}V\\,dP$', '$P(V_2-V_1)$（どんな変化でも）', '$\\displaystyle\\int nR\\,dT$'],
      e: '微小変化で $\\Delta W=P\\Delta V$、足し合わせて $\\displaystyle\\int P\\,dV$（P-V グラフの面積）。$P(V_2-V_1)$ は定圧のときだけ。' },
    { id: 'calc-053', u: 'c-gas', k: '思考', t: ['sp'],
      q: '$n$ mol の理想気体を温度 $T$ のまま体積 $V_1$ から $V_2$ に膨張させた。気体がした仕事は？',
      c: ['$nRT\\ln\\dfrac{V_2}{V_1}$', '$nRT\\ln\\dfrac{V_1}{V_2}$', '$nRT(V_2-V_1)$', '$\\dfrac{nRT}{V_2-V_1}$'],
      e: '$P=\\dfrac{nRT}{V}$ を代入して $\\displaystyle\\int_{V_1}^{V_2}\\dfrac{nRT}{V}dV=nRT\\ln\\dfrac{V_2}{V_1}$。膨張（$V_2>V_1$）なら正。' },
    { id: 'calc-054', u: 'c-gas', k: '思考',
      q: '$n$ mol の理想気体を温度 $T$ のまま、体積 $V$ から $V(1+\\varepsilon)$（$0<\\varepsilon\\ll1$）に膨張させた。気体がした仕事の近似は？',
      c: ['$nRT\\varepsilon$', '$nRT\\varepsilon^2$', '$\\dfrac{nRT}{\\varepsilon}$', '$nRT(1+\\varepsilon)$'],
      e: '$nRT\\ln(1+\\varepsilon)\\approx nRT\\varepsilon$。これは $P\\Delta V=\\dfrac{nRT}{V}\\cdot V\\varepsilon$ と一致する（微小変化なら圧力一定とみなせる）。' },
    { id: 'calc-055', u: 'c-gas', k: '暗算', fig: FIG_PV,
      q: '図のように理想気体の状態を A から B へ直線的に変化させた。この間に気体がした仕事は？',
      c: ['$300$ J', '$200$ J', '$400$ J', '$600$ J'],
      e: 'P-V グラフの台形の面積：$\\dfrac{(2.0+1.0)\\times10^5}{2}\\times(3.0-1.0)\\times10^{-3}=300$ J。$200$ J は低い方の圧力、$400$ J は高い方の圧力で計算した値。',
      h: '$W=\\displaystyle\\int P\\,dV$ は P-V グラフの面積' },
    { id: 'calc-056', u: 'c-gas', k: '思考', fig: FIG_CYC,
      q: '図の P-V グラフで、気体が矢印の向き（時計回り）に1サイクルする。1サイクルで気体が外部にした正味の仕事は？',
      c: ['囲まれた面積に等しい正の値', '囲まれた面積に等しい負の値', '$0$', '上側の線と V 軸で囲まれた面積'],
      e: '膨張でした仕事（上側の線の下の面積）から圧縮でされた仕事（下側の線の下の面積）を引くと、囲まれた面積。時計回りなら正（熱機関）、反時計回りなら負。' },
    { id: 'calc-057', u: 'c-gas', k: '思考',
      q: '断熱変化（$PV^\\gamma=$ 一定）で、理想気体が状態 $(P_1,V_1)$ から $(P_2,V_2)$ に変化した。気体がした仕事 $\\displaystyle\\int P\\,dV$ は？',
      c: ['$\\dfrac{P_1V_1-P_2V_2}{\\gamma-1}$', '$\\dfrac{P_2V_2-P_1V_1}{\\gamma-1}$', '$P_1V_1\\ln\\dfrac{V_2}{V_1}$', '$\\dfrac{P_1V_1-P_2V_2}{\\gamma}$'],
      e: '$P=P_1V_1^\\gamma V^{-\\gamma}$ を積分すると $\\dfrac{P_2V_2-P_1V_1}{1-\\gamma}=\\dfrac{P_1V_1-P_2V_2}{\\gamma-1}$。第一法則 $W=-\\Delta U$ と比べると $C_V=\\dfrac{R}{\\gamma-1}$ も出る。' },
    { id: 'calc-058', u: 'c-gas', k: '暗記',
      q: '単原子分子理想気体の内部エネルギー $U=\\dfrac32nRT$ を $T$ で微分し $n$ で割った量（定積モル比熱）は？',
      c: ['$\\dfrac32R$', '$\\dfrac52R$', '$R$', '$\\dfrac32nR$'],
      e: '$C_V=\\dfrac{1}{n}\\dfrac{dU}{dT}=\\dfrac32R$。定圧ではさらに外部への仕事の分 $R$ が加わり $C_P=\\dfrac52R$（マイヤーの関係）。' },
    { id: 'calc-059', u: 'c-gas', k: '思考',
      q: '断熱変化 $PV^\\gamma=$ 一定 で、体積がわずかに $dV$ 変化したときの圧力の変化 $dP$ の関係は？',
      c: ['$\\dfrac{dP}{P}=-\\gamma\\dfrac{dV}{V}$', '$\\dfrac{dP}{P}=\\gamma\\dfrac{dV}{V}$', '$\\dfrac{dP}{P}=-\\dfrac{1}{\\gamma}\\dfrac{dV}{V}$', '$dP=-\\gamma\\,dV$'],
      e: '対数をとって微分：$\\ln P+\\gamma\\ln V=$ 一定 → $\\dfrac{dP}{P}+\\gamma\\dfrac{dV}{V}=0$。等温（$\\dfrac{dP}{P}=-\\dfrac{dV}{V}$）より圧力の変化が大きい。ピストンの微小振動の問題で使う形。' },
    { id: 'calc-060', u: 'c-gas', k: '暗算',
      q: '圧力 $1.0\\times10^5$ Pa 一定のまま、気体の体積が $2.0$ L から $5.0$ L になった。気体がした仕事は？',
      c: ['$300$ J', '$3.0\\times10^5$ J', '$0.30$ J', '$500$ J'],
      e: '$W=P\\Delta V=1.0\\times10^5\\times3.0\\times10^{-3}=300$ J（$1$ L $=10^{-3}$ m³）。',
      h: 'L を m³ に直す' }
  ],

  gen: [
    { id: 'calc-g01', u: 'c-kin', f(R) {
      let p, q, t, v, x, w1, w2;
      do { p = R.int(1, 5); q = R.int(1, 6); t = R.int(2, 5); v = 2 * p * t + q; x = p * t * t + q * t; w1 = p * t + q; w2 = 2 * p; }
      while (new Set([v, x, w1, w2]).size < 4);
      const P = p === 1 ? '' : p, Q = q === 1 ? '' : q, D = 2 * p;
      return {
        q: `直線上を動く物体の位置が $x=${P}t^2+${Q}t$（x [m]、t [s]）で表される。時刻 $t=${t}$ s の速度は？`,
        c: [`$${v}$ m/s`, `$${x}$ m/s`, `$${w1}$ m/s`, `$${w2}$ m/s`],
        e: `$v=\\dfrac{dx}{dt}=${D}t+${q}$ に $t=${t}$ を代入して $${v}$ m/s。$${x}$ は位置 [m]、$${w2}$ は加速度 [m/s²] の値。`,
        h: '$t^n$ の微分は $nt^{n-1}$'
      };
    } },
    { id: 'calc-g02', u: 'c-kin', f(R) {
      let c, t, v, w1, w2, w3, s;
      do {
        c = R.pick([2, 4, 6]); t = R.pick([3, 4, 5, 10]);
        v = c * t * t / 2; w1 = c * t * t; w2 = c * t; w3 = c * t ** 3 / 6;
        s = [v, w1, w2, w3].map(x => R.sig(x, 2));
      } while (new Set(s).size < 4);
      const half = c / 2 === 1 ? '' : c / 2;
      return {
        q: `静止していた物体が時刻 $t=0$ から加速度 $a=${c}t$（a [m/s²]、t [s]）で直線上を動き出した。$t=${t}$ s の速さは？`,
        c: s.map(x => `$${x}$ m/s`),
        e: `$v=\\displaystyle\\int_0^t ${c}t\\,dt=${half}t^2$ より $${s[0]}$ m/s。a-t グラフの三角形の面積と同じ。$${s[3]}$ は位置 [m] の値。`,
        h: '加速度を時間で積分すると速度'
      };
    } },
    { id: 'calc-g03', u: 'c-eom', f(R) {
      let w, m, k, s;
      do {
        w = R.pick([2, 4, 5, 10]); m = R.pick([0.1, 0.2, 0.5, 1, 2]); k = m * w * w;
        s = [w, k / m, Math.sqrt(m / k), 2 * Math.PI * w].map(x => R.sig(x, 2));
      } while (new Set(s).size < 4 || Math.abs(Number(R.sig(k, 2)) - k) > 1e-9);
      return {
        q: `質量 $${R.sig(m, 2)}$ kg の物体をばね定数 $${R.sig(k, 2)}$ N/m のばねにつけ、なめらかな水平面上で単振動させる。角振動数 $\\omega$ は？`,
        c: s.map(x => `$${x}$ rad/s`),
        e: `$\\omega=\\sqrt{\\dfrac{k}{m}}=\\sqrt{\\dfrac{${R.sig(k, 2)}}{${R.sig(m, 2)}}}=${s[0]}$ rad/s。周期は $T=\\dfrac{2\\pi}{\\omega}$。`,
        h: '$m\\ddot x=-kx$ の解は $\\omega=\\sqrt{k/m}$'
      };
    } },
    { id: 'calc-g04', u: 'c-eom', f(R) {
      let m, k, s;
      do {
        m = R.pick([0.1, 0.2, 0.5]); k = R.pick([0.049, 0.098, 0.49, 0.98]);
        const vf = m * 9.8 / k;
        s = [vf, m / k, Math.sqrt(vf), k / (m * 9.8)].map(x => R.sig(x, 2));
      } while (new Set(s).size < 4);
      return {
        q: `質量 $${R.sig(m, 2)}$ kg の物体が、重力と速さに比例する抵抗 $kv$（$k=${R.sig(k, 2)}$ kg/s）を受けて落下する。終端速度は？（$g=9.8$ m/s²）`,
        c: s.map(x => `$${x}$ m/s`),
        e: `加速度 $0$ の条件 $mg=kv_f$ より $v_f=\\dfrac{mg}{k}=${s[0]}$ m/s。$${s[1]}$ は時定数 $m/k$ [s] の値。`,
        h: '終端速度では力がつり合う'
      };
    } },
    { id: 'calc-g05', u: 'c-work', f(R) {
      let a, n, L, W, c;
      do {
        a = R.pick([2, 3, 4, 6]); n = R.pick([1, 2, 3]); L = R.pick([1, 2, 3]);
        W = a * L ** (n + 1) / (n + 1);
        const ok = R.sig(W, 2);
        const cand = [a * L ** (n + 1), a * L ** n, a * n * L ** (n - 1), a * L ** (n + 1) / 2, 2 * W].map(x => R.sig(x, 2)).filter(x => x !== ok);
        c = [ok, ...[...new Set(cand)].slice(0, 3)];
      } while (c.length < 4);
      const F = n === 1 ? `${a}x` : `${a}x^{${n}}`;
      return {
        q: `x 軸上で、物体に x 軸正の向きの力 $F=${F}$（F [N]、x [m]）が働く。物体が $x=0$ から $x=${L}$ m まで動く間にこの力がする仕事は？`,
        c: c.map(x => `$${x}$ J`),
        e: `$W=\\displaystyle\\int_0^{${L}}${F}\\,dx=\\left[\\dfrac{${a}}{${n + 1}}x^{${n + 1}}\\right]_0^{${L}}=${c[0]}$ J。`,
        h: '力が位置で変わるときは $W=\\displaystyle\\int F\\,dx$'
      };
    } },
    { id: 'calc-g06', u: 'c-approx', f(R) {
      const v = R.pick(APX);
      const e = (v.n % 1) ? R.pick([0.02, 0.04, 0.06]) : R.pick([0.01, 0.02, 0.03]);
      const f3 = x => x.toFixed(3), ok = f3(1 + v.n * e);
      const cand = [1 + e, 1 - v.n * e, 1 + 2 * v.n * e, 1 + v.n * v.n * e, 1 + v.n * e / 2, 1 - e].map(f3).filter(x => x !== ok);
      const c = [ok, ...[...new Set(cand)].slice(0, 3)];
      return {
        q: `$${v.s(e)}$ の近似値として最も適当なものは？`,
        c: c.map(x => `$${x}$`),
        e: `$(1+x)^n\\approx1+nx$ で $x=${e}$、$n=${v.ns}$ として $${ok}$（真値は $${((1 + e) ** v.n).toFixed(4)}$）。`,
        h: '$|x|\\ll1$ で $(1+x)^n\\approx1+nx$'
      };
    } },
    { id: 'calc-g07', u: 'c-field', f(R) {
      let V1, V2;
      do { V1 = R.pick([10, 20, 30, 40, 60, 80]); V2 = R.pick([0, 10, 20, 30, 40, 60, 80]); } while (V1 === V2);
      const d = R.pick([2, 4, 5]);
      const E = Math.abs(V1 - V2) / (d / 100), s = x => R.sig(x, 2);
      const dir = V1 > V2 ? '+x' : '-x', opp = V1 > V2 ? '-x' : '+x';
      return {
        q: `x 軸上で電位が一様に変化し、$x=0$ で $${V1}$ V、$x=${d}$ cm で $${V2}$ V である。この区間の電場は？`,
        c: [`$${dir}$ 向きに $${s(E)}$ V/m`, `$${opp}$ 向きに $${s(E)}$ V/m`, `$${dir}$ 向きに $${s(E / 100)}$ V/m`, `$${opp}$ 向きに $${s(E / 100)}$ V/m`],
        e: `$E=-\\dfrac{\\Delta V}{\\Delta x}=-\\dfrac{${V2}-${V1}}{${d / 100}}=${V1 > V2 ? '' : '-'}${s(E)}$ V/m。電位が下がる向き（$${dir}$ 向き）が電場の向き。cm を m に直すこと。`,
        h: '$E=-\\dfrac{dV}{dx}$'
      };
    } },
    { id: 'calc-g08', u: 'c-trans', f(R) {
      const r = R.pick([1, 2, 5, 10]), C = R.pick([10, 20, 50, 100]);
      const tau = r * 1e3 * C * 1e-6;
      return {
        q: `抵抗値 $${r}$ kΩ の抵抗と電気容量 $${C}$ μF のコンデンサーからなる RC 回路の時定数は？`,
        c: [tau, tau * 1e3, tau * 1e-3, tau * 10].map(x => `$${R.sig(x, 2)}$ s`),
        e: `$\\tau=RC=${r}\\times10^3\\times${C}\\times10^{-6}=${R.sig(tau, 2)}$ s。この時間で充電は約 63% 進む。`,
        h: 'k は $10^3$、μ は $10^{-6}$'
      };
    } },
    { id: 'calc-g09', u: 'c-trans', f(R) {
      let V, C, c;
      const s = x => R.sig(x, 2);
      do {
        V = R.pick([2, 4, 5, 6, 10, 12]); C = R.pick([10, 20, 50, 100]);
        const Cf = C * 1e-6, ok = s(Cf * V * V / 2);
        const cand = [Cf * V * V, Cf * V, Cf * V * V / 4, Cf * V / 2].map(s).filter(x => x !== ok);
        c = [ok, ...[...new Set(cand)].slice(0, 3)];
      } while (c.length < 4);
      return {
        q: `電気容量 $${C}$ μF の帯電していないコンデンサーを、抵抗を通して起電力 $${V}$ V の電池で充電する。充電が完了するまでに抵抗で発生するジュール熱の総量は？`,
        c: c.map(x => `$${x}$ J`),
        e: `電池のした仕事 $CV^2$ のうち半分 $\\dfrac12CV^2=${c[0]}$ J がジュール熱になる（抵抗値によらない）。残り半分がコンデンサーの静電エネルギー。`,
        h: '電池の仕事 $CV^2$ とコンデンサーのエネルギーの差'
      };
    } },
    { id: 'calc-g10', u: 'c-gas', f(R) {
      const P = R.pick([1, 2, 3]), V1 = R.int(1, 4), dV = R.int(1, 4), V2 = V1 + dV;
      const W = P * 1e5 * dV * 1e-3, s = x => R.sig(x, 2);
      return {
        q: `圧力 $${P}.0\\times10^5$ Pa 一定のまま、気体の体積が $${V1}.0$ L から $${V2}.0$ L になった。気体がした仕事は？`,
        c: [s(W), s(P * 1e5 * dV), s(W / 2), s(P * 1e5 * dV * 1e-6)].map(x => `$${x}$ J`),
        e: `$W=P\\Delta V=${P}.0\\times10^5\\times${dV}.0\\times10^{-3}=${s(W)}$ J（$1$ L $=10^{-3}$ m³）。`,
        h: 'L を m³ に直す'
      };
    } },
    { id: 'calc-g11', u: 'c-gas', f(R) {
      const n = R.pick([1, 2]), T = R.pick([300, 400, 500, 600]);
      const nRT = n * 8.3 * T, s = x => R.sig(x, 2);
      const c = [s(nRT * 0.69), s(nRT), s(2 * nRT), s(nRT * 0.69 / 2)];
      return {
        q: `$${n}$ mol の理想気体を温度 $${T}$ K に保ったまま、体積を $2$ 倍にした。気体がした仕事は？（$R=8.3$ J/(mol·K)、$\\ln2=0.69$）`,
        c: c.map(x => `$${x}$ J`),
        e: `$W=nRT\\ln\\dfrac{V_2}{V_1}=${n}\\times8.3\\times${T}\\times0.69\\approx${c[0]}$ J。`,
        h: '$W=\\displaystyle\\int\\dfrac{nRT}{V}\\,dV$'
      };
    } }
  ],

  chains: [
    { id: 'calc-c1', u: 'c-eom', title: '空気抵抗を受ける落下と終端速度',
      intro: '質量 $m$ の小球を時刻 $t=0$ に静かに放す。小球は重力と、速さ $v$ に比例する空気抵抗 $kv$（$k$ は正の定数）を受けて鉛直に落下する。重力加速度の大きさを $g$ とし、鉛直下向きを正とする。',
      steps: [
        { q: '（ア）小球の運動方程式は？',
          c: ['$m\\dfrac{dv}{dt}=mg-kv$', '$m\\dfrac{dv}{dt}=mg+kv$', '$m\\dfrac{dv}{dt}=-mg-kv$', '$m\\dfrac{dv}{dt}=mg-kv^2$'],
          e: '抵抗は運動と逆向き（上向き）なので $-kv$。' },
        { q: '（イ）十分時間がたつと速さは一定値 $v_f$ に近づく。$v_f$ は？',
          c: ['$\\dfrac{mg}{k}$', '$\\dfrac{k}{mg}$', '$\\sqrt{\\dfrac{mg}{k}}$', '$\\dfrac{g}{k}$'],
          e: '（ア）で $\\dfrac{dv}{dt}=0$ とおいて $mg=kv_f$。' },
        { q: '（ウ）$u=v-v_f$ とおくと、（ア）は $u$ についてどんな式になる？',
          c: ['$\\dfrac{du}{dt}=-\\dfrac{k}{m}u$', '$\\dfrac{du}{dt}=\\dfrac{k}{m}u$', '$\\dfrac{du}{dt}=-\\dfrac{m}{k}u$', '$\\dfrac{du}{dt}=g-\\dfrac{k}{m}u$'],
          e: '$mg-kv=-k(v-v_f)=-ku$、$\\dfrac{du}{dt}=\\dfrac{dv}{dt}$ より $\\dfrac{du}{dt}=-\\dfrac{k}{m}u$。「微分すると自分の定数倍」なので解は指数関数。' },
        { q: '（エ）$t=0$ で $v=0$ として $v(t)$ を求めると？',
          c: ['$v_f\\left(1-e^{-kt/m}\\right)$', '$v_fe^{-kt/m}$', '$v_f\\left(1-e^{-mt/k}\\right)$', '$v_f\\left(1+e^{-kt/m}\\right)$'],
          e: '$u=u_0e^{-kt/m}$、$u_0=0-v_f=-v_f$ より $v=v_f\\left(1-e^{-kt/m}\\right)$。時定数は $\\tau=\\dfrac{m}{k}$。' },
        { q: '（オ）$t\\ll\\dfrac{m}{k}$ のとき、$e^{-x}\\approx1-x$ を使うと $v$ はどう近似できる？',
          c: ['$gt$', '$\\dfrac12gt^2$', '$v_f$', '$\\dfrac{kt}{m}$'],
          e: '$v\\approx v_f\\cdot\\dfrac{kt}{m}=\\dfrac{mg}{k}\\cdot\\dfrac{kt}{m}=gt$。落ち始めは抵抗が小さく自由落下と同じ。極限で既知の結果に戻るかを確かめるのは京大の検算の定番。' },
        { q: '（カ）十分時間がたった後、小球の力学的エネルギーは単位時間あたりどれだけ減る？',
          c: ['$\\dfrac{m^2g^2}{k}$', '$\\dfrac{m^2g^2}{2k}$', '$\\dfrac{mg^2}{k}$', '$0$'],
          e: '速さ $v_f$ 一定なので運動エネルギーは変わらず、位置エネルギーが毎秒 $mgv_f=\\dfrac{m^2g^2}{k}$ 減る。これは抵抗の仕事率 $kv_f\\cdot v_f$ と等しく、熱になる。$\\dfrac{mg^2}{k}$ は仕事率の次元でない。' }
      ] },
    { id: 'calc-c2', u: 'c-trans', title: 'RC 回路の充電とエネルギー収支', fig: FIG_RC,
      intro: '図のように、起電力 $V$ の電池（内部抵抗なし）、抵抗値 $R$ の抵抗、電気容量 $C$ のコンデンサー、スイッチ S を直列につなぐ。初めコンデンサーは帯電していない。時刻 $t=0$ に S を閉じ、時刻 $t$ でのコンデンサーの電荷を $q$、回路を流れる電流を $i=\\dfrac{dq}{dt}$ とする。',
      steps: [
        { q: '（ア）回路について成り立つ式は？',
          c: ['$V=Ri+\\dfrac{q}{C}$', '$V=Ri-\\dfrac{q}{C}$', '$V=Ri+Cq$', '$V=\\dfrac{q}{C}$'],
          e: 'キルヒホッフの第2法則：電池の起電力＝抵抗の電圧降下 $Ri$＋コンデンサーの電圧 $\\dfrac{q}{C}$。' },
        { q: '（イ）（ア）を解いて得られる $q(t)$ は？',
          c: ['$CV\\left(1-e^{-t/RC}\\right)$', '$CVe^{-t/RC}$', '$CV\\left(1-e^{-RCt}\\right)$', '$CV\\left(1-e^{-Rt/C}\\right)$'],
          e: '$q-CV$ が $\\dfrac{d}{dt}(q-CV)=-\\dfrac{1}{RC}(q-CV)$ を満たすので指数関数で減衰し、$q(0)=0$ より正解の形。指数の肩は無次元なので $t/RC$ 以外は不適。' },
        { q: '（ウ）電流 $i(t)$ は？',
          c: ['$\\dfrac{V}{R}e^{-t/RC}$', '$\\dfrac{V}{R}\\left(1-e^{-t/RC}\\right)$', '$\\dfrac{V}{R}$', '$CVe^{-t/RC}$'],
          e: '$i=\\dfrac{dq}{dt}=\\dfrac{V}{R}e^{-t/RC}$。直後は $V/R$、十分後は $0$。' },
        { q: '（エ）十分時間がたつまでに電池がした仕事は？',
          c: ['$CV^2$', '$\\dfrac12CV^2$', '$2CV^2$', '$\\dfrac{V^2}{R}$'],
          e: '電池を通過した電荷は全部で $CV$。電池は電荷を電位差 $V$ だけ持ち上げるので $W=V\\cdot CV=CV^2$。' },
        { q: '（オ）十分時間がたつまでに抵抗で発生したジュール熱 $\\displaystyle\\int_0^\\infty Ri^2\\,dt$ は？',
          c: ['$\\dfrac12CV^2$', '$CV^2$', '$\\dfrac14CV^2$', '$0$'],
          e: '$\\displaystyle\\int_0^\\infty R\\dfrac{V^2}{R^2}e^{-2t/RC}dt=\\dfrac{V^2}{R}\\cdot\\dfrac{RC}{2}=\\dfrac12CV^2$。電池の仕事 $CV^2$ ＝ コンデンサーのエネルギー $\\dfrac12CV^2$ ＋ ジュール熱 $\\dfrac12CV^2$ で収支が合う。' },
        { q: '（カ）抵抗値を $2R$ に変えて同じ実験をした。ジュール熱の総量と時定数 $\\tau$ はどうなる？',
          c: ['ジュール熱は変わらず、$\\tau$ は2倍', 'ジュール熱も $\\tau$ も2倍', 'ジュール熱は $\\dfrac12$ 倍、$\\tau$ は2倍', 'どちらも変わらない'],
          e: '（オ）の結果は $R$ を含まない。$R$ を大きくすると電流は小さく、流れる時間は長く（$\\tau=RC$ が2倍）なって効果が打ち消し合う。「$R$ によらない」は京大で問われやすい結論。' }
      ] },
    { id: 'calc-c3', u: 'c-approx', title: '2本のばねに挟まれた物体の横振動', fig: FIG_SPR,
      intro: 'なめらかな水平面上で、距離 $2L$ 離れた2つの壁の間に、ばね定数 $k$、自然長 $l_0$（$l_0\\leq L$）の同じばね2本で質量 $m$ の小物体をつなぐ。つり合いの位置は2つの壁の中点で、2本のばねは壁を結ぶ直線上にある。この直線に垂直な向き（水平面内）に小物体を $y$ だけずらす。ばねの質量は無視する。',
      steps: [
        { q: '（ア）小物体を $y$ だけずらしたとき、1本のばねの長さは？',
          c: ['$\\sqrt{L^2+y^2}$', '$L+y$', '$\\sqrt{L^2-y^2}$', '$L+\\dfrac{y^2}{L}$'],
          e: '壁から中点までの $L$ と横ずれ $y$ の三平方の定理。' },
        { q: '（イ）$|y|\\ll L$ として、（ア）を $y$ の2次まで近似すると？',
          c: ['$L+\\dfrac{y^2}{2L}$', '$L+\\dfrac{y^2}{L}$', '$L+\\dfrac{y}{2}$', '$L-\\dfrac{y^2}{2L}$'],
          e: '$L\\sqrt{1+\\dfrac{y^2}{L^2}}\\approx L\\left(1+\\dfrac{y^2}{2L^2}\\right)$。ばねの長さは $y$ の1次では変わらない。' },
        { q: '（ウ）小物体が2本のばねから受ける合力の $y$ 成分（ずらした向きを正）は？',
          c: ['$-2k\\left(1-\\dfrac{l_0}{\\sqrt{L^2+y^2}}\\right)y$', '$-2k\\left(\\sqrt{L^2+y^2}-l_0\\right)$', '$-k\\left(1-\\dfrac{l_0}{\\sqrt{L^2+y^2}}\\right)y$', '$-2k\\left(\\sqrt{L^2+y^2}-L\\right)$'],
          e: '1本の弾性力の大きさは $k\\left(\\sqrt{L^2+y^2}-l_0\\right)$、その $y$ 成分の割合は $\\dfrac{y}{\\sqrt{L^2+y^2}}$。2本分で2倍。' },
        { q: '（エ）$l_0<L$ のとき、（ウ）を $y$ の1次まで近似すると？',
          c: ['$-\\dfrac{2k(L-l_0)}{L}y$', '$-2ky$', '$-\\dfrac{2kl_0}{L}y$', '$-\\dfrac{k(L-l_0)}{L}y$'],
          e: '1次までなら $\\sqrt{L^2+y^2}\\approx L$。係数は「張力 $k(L-l_0)$ の2倍 ÷ $L$」で、張った弦の横振動と同じ構造。' },
        { q: '（オ）$l_0<L$ のとき、小物体の微小振動の周期は？',
          c: ['$2\\pi\\sqrt{\\dfrac{mL}{2k(L-l_0)}}$', '$2\\pi\\sqrt{\\dfrac{m}{2k}}$', '$2\\pi\\sqrt{\\dfrac{2k(L-l_0)}{mL}}$', '$2\\pi\\sqrt{\\dfrac{mL}{k(L-l_0)}}$'],
          e: '$m\\ddot y=-Ky$、$K=\\dfrac{2k(L-l_0)}{L}$ の単振動なので $T=2\\pi\\sqrt{\\dfrac{m}{K}}$。' },
        { q: '（カ）$l_0=L$（つり合いの位置でばねが自然長）のとき、合力の $y$ 成分の最低次の項とその運動は？',
          c: ['$-\\dfrac{k}{L^2}y^3$ となり単振動ではない', '$-\\dfrac{2k}{L}y$ となり単振動', '$0$ となり小物体は動かない', '$-\\dfrac{k}{2L^2}y^3$ となり単振動ではない'],
          e: '$1-\\dfrac{L}{\\sqrt{L^2+y^2}}\\approx\\dfrac{y^2}{2L^2}$ なので $F\\approx-2k\\cdot\\dfrac{y^2}{2L^2}\\cdot y=-\\dfrac{k}{L^2}y^3$。復元力が $y$ に比例しないので周期は振幅によって変わる。1次の項が消えたら次の次数まで展開するのが京大流。' }
      ] }
  ],

  notes: [
    { title: '微積で書く公式', cols: ['量', '式'], rows: [
      ['速度', '$v=\\dfrac{dx}{dt}$'],
      ['加速度', '$a=\\dfrac{dv}{dt}=\\dfrac{d^2x}{dt^2}$'],
      ['変位', '$\\Delta x=\\displaystyle\\int v\\,dt$'],
      ['仕事', '$W=\\displaystyle\\int F\\,dx$'],
      ['力と位置エネルギー', '$F=-\\dfrac{dU}{dx}$'],
      ['力積と運動量', '$\\displaystyle\\int F\\,dt=\\Delta p$'],
      ['電場と電位', '$E=-\\dfrac{dV}{dx}$'],
      ['電流と電荷', '$i=\\dfrac{dq}{dt}$'],
      ['気体のする仕事', '$W=\\displaystyle\\int P\\,dV$'],
      ['誘導起電力', '$V=-\\dfrac{d\\Phi}{dt}$']
    ] },
    { title: '近似公式（$|x|\\ll1$）', cols: ['式', '近似'], rows: [
      ['$(1+x)^n$', '$1+nx$'],
      ['$\\sqrt{1+x}$', '$1+\\dfrac{x}{2}$'],
      ['$\\dfrac{1}{1+x}$', '$1-x$'],
      ['$\\dfrac{1}{\\sqrt{1+x}}$', '$1-\\dfrac{x}{2}$'],
      ['$\\sin\\theta$', '$\\theta$'],
      ['$\\cos\\theta$（2次まで）', '$1-\\dfrac{\\theta^2}{2}$'],
      ['$\\tan\\theta$', '$\\theta$（$\\sin\\theta$ と同じ）'],
      ['$e^x$', '$1+x$'],
      ['$\\ln(1+x)$', '$x$']
    ] },
    { title: '微分方程式と解', cols: ['方程式・場面', '解・性質'], rows: [
      ['$\\dfrac{d^2x}{dt^2}=-\\omega^2x$', '$x=A\\sin(\\omega t+\\phi)$'],
      ['$\\dfrac{dx}{dt}=-\\dfrac{x}{\\tau}$', '$x=x_0e^{-t/\\tau}$'],
      ['$m\\dfrac{dv}{dt}=mg-kv$（$v(0)=0$）', '$v=\\dfrac{mg}{k}\\left(1-e^{-kt/m}\\right)$'],
      ['RC 充電の電荷 $q(t)$', '$q=CV\\left(1-e^{-t/RC}\\right)$'],
      ['RC 放電の電荷 $q(t)$', '$q=Q_0e^{-t/RC}$'],
      ['RL 回路の電流 $i(t)$（電源 $V$ 接続）', '$i=\\dfrac{V}{R}\\left(1-e^{-Rt/L}\\right)$'],
      ['LC 回路の角周波数', '$\\omega=\\dfrac{1}{\\sqrt{LC}}$'],
      ['時定数 $\\tau$ での到達率', '約 63%（$1-e^{-1}$）']
    ] }
  ]
});
})();
