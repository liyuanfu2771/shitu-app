/* ===== 教学 SVG 图示库 ===== */
/* 每个图示均为矢量，离线可用，缩放不失真 */
const SVGS = {

  /* 三视图及其投影规律 */
  'three-views': `
  <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <g stroke="#1e293b" fill="none" stroke-width="2">
      <!-- 主视图 (左上): 阶梯块 -->
      <rect x="60" y="40" width="90" height="60"/>
      <rect x="150" y="70" width="90" height="30"/>
      <line x1="60" y1="100" x2="240" y2="100" stroke-dasharray="1 0"/>
    </g>
    <!-- 主视图高亮轮廓 -->
    <path d="M60 40 H150 V70 H240 V100 H60 Z" stroke="#2563eb" stroke-width="2.5" fill="rgba(37,99,235,.06)"/>
    <text x="150" y="30" text-anchor="middle" font-size="13" fill="#2563eb" font-weight="bold">主视图</text>

    <!-- 俯视图 (左下) -->
    <path d="M60 160 H240 V220 H60 Z" stroke="#2563eb" stroke-width="2.5" fill="rgba(37,99,235,.06)"/>
    <line x1="150" y1="160" x2="150" y2="220" stroke="#94a3b8" stroke-dasharray="4 3"/>
    <text x="150" y="245" text-anchor="middle" font-size="13" fill="#2563eb" font-weight="bold">俯视图</text>

    <!-- 左视图 (右上) -->
    <path d="M330 40 H390 V70 H420 V100 H330 Z" stroke="#2563eb" stroke-width="2.5" fill="rgba(37,99,235,.06)"/>
    <text x="375" y="30" text-anchor="middle" font-size="13" fill="#2563eb" font-weight="bold">左视图</text>

    <!-- 投影对应虚线 -->
    <g stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="5 4">
      <line x1="60" y1="100" x2="60" y2="160"/>
      <line x1="150" y1="100" x2="150" y2="160"/>
      <line x1="240" y1="100" x2="240" y2="160"/>
      <line x1="240" y1="70" x2="330" y2="70"/>
      <line x1="240" y1="100" x2="330" y2="100"/>
      <line x1="240" y1="40" x2="330" y2="40"/>
    </g>
    <!-- 规律标注 -->
    <text x="150" y="275" text-anchor="middle" font-size="12" fill="#b45309" font-weight="bold">长对正（主、俯视图长度相等且对齐）</text>
    <text x="450" y="70" font-size="11" fill="#b45309">高平齐</text>
    <text x="450" y="100" font-size="11" fill="#b45309">（主、左</text>
    <text x="450" y="115" font-size="11" fill="#b45309">视图高度相等）</text>
  </svg>`,

  /* 图线型式 */
  'line-types': `
  <svg viewBox="0 0 540 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <g font-size="12" fill="#1e293b">
      <!-- 粗实线 -->
      <text x="10" y="34">粗实线</text>
      <line x1="95" y1="30" x2="250" y2="30" stroke="#1e293b" stroke-width="3"/>
      <text x="265" y="34" fill="#64748b" font-size="11">可见轮廓线</text>
      <!-- 细实线 -->
      <text x="10" y="74">细实线</text>
      <line x1="95" y1="70" x2="250" y2="70" stroke="#1e293b" stroke-width="1"/>
      <text x="265" y="74" fill="#64748b" font-size="11">尺寸线、剖面线</text>
      <!-- 虚线 -->
      <text x="10" y="114">虚线</text>
      <line x1="95" y1="110" x2="250" y2="110" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="12 5 3 5"/>
      <text x="265" y="114" fill="#64748b" font-size="11">不可见轮廓线</text>
      <!-- 点划线 -->
      <text x="10" y="154">点划线</text>
      <line x1="95" y1="150" x2="250" y2="150" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="18 4 3 4"/>
      <text x="265" y="154" fill="#64748b" font-size="11">轴线、对称中心线</text>
      <!-- 双点划线 -->
      <text x="10" y="194">双点划线</text>
      <line x1="95" y1="190" x2="250" y2="190" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="16 4 4 4 3 4"/>
      <text x="265" y="194" fill="#64748b" font-size="11">极限位置轮廓</text>
      <!-- 波浪线 -->
      <text x="10" y="234">波浪线</text>
      <path d="M95 234 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#1e293b" stroke-width="1.2" fill="none"/>
      <text x="265" y="234" fill="#64748b" font-size="11">断裂边界线</text>
    </g>
  </svg>`,

  /* 剖视图原理 */
  'section-view': `
  <svg viewBox="0 0 520 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <g stroke="#1e293b" fill="none" stroke-width="2">
      <rect x="70" y="50" width="180" height="110"/>
      <circle cx="160" cy="105" r="28"/>
    </g>
    <text x="160" y="185" text-anchor="middle" font-size="12" fill="#64748b">剖切前（虚线表示内部孔）</text>
    <!-- 剖切平面 -->
    <line x1="160" y1="25" x2="160" y2="185" stroke="#dc2626" stroke-width="2" stroke-dasharray="8 3"/>
    <polygon points="160,20 152,34 168,34" fill="#dc2626"/>
    <polygon points="160,20 152,34 168,34" fill="#dc2626" transform="translate(0,160)"/>
    <text x="172" y="30" font-size="11" fill="#dc2626">剖切平面</text>
    <!-- 箭头 -->
    <path d="M300 105 h40" stroke="#dc2626" stroke-width="2"/>
    <polygon points="340,105 328,99 328,111" fill="#dc2626"/>
    <!-- 剖视结果 -->
    <rect x="370" y="50" width="110" height="110" fill="url(#hatch)" stroke="#1e293b" stroke-width="2"/>
    <rect x="405" y="85" width="40" height="40" fill="#fff" stroke="#1e293b" stroke-width="2"/>
    <defs>
      <pattern id="hatch" width="10" height="10" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="10" stroke="#64748b" stroke-width="1.2"/>
      </pattern>
    </defs>
    <text x="425" y="185" text-anchor="middle" font-size="12" fill="#64748b">剖视后（孔变可见轮廓）</text>
  </svg>`,

  /* 尺寸标注三要素 */
  'dim-elements': `
  <svg viewBox="0 0 520 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect x="120" y="50" width="220" height="80" fill="none" stroke="#1e293b" stroke-width="2"/>
    <!-- 尺寸界线 -->
    <line x1="120" y1="130" x2="120" y2="165" stroke="#2563eb" stroke-width="1.2"/>
    <line x1="340" y1="130" x2="340" y2="165" stroke="#2563eb" stroke-width="1.2"/>
    <!-- 尺寸线 -->
    <line x1="120" y1="150" x2="340" y2="150" stroke="#2563eb" stroke-width="1.2"/>
    <!-- 箭头 -->
    <polygon points="120,150 132,146 132,154" fill="#2563eb"/>
    <polygon points="340,150 328,146 328,154" fill="#2563eb"/>
    <!-- 尺寸数字 -->
    <rect x="215" y="138" width="34" height="22" fill="#fff"/>
    <text x="232" y="154" text-anchor="middle" font-size="16" fill="#1e293b" font-weight="bold">50</text>
    <text x="230" y="190" text-anchor="middle" font-size="11" fill="#2563eb" font-weight="bold">尺寸数字</text>
    <text x="105" y="145" text-anchor="end" font-size="11" fill="#2563eb">尺寸界线</text>
    <text x="230" y="133" text-anchor="middle" font-size="11" fill="#2563eb">尺寸线</text>
  </svg>`,

  /* 定形、定位、总体尺寸 */
  'dim-types': `
  <svg viewBox="0 0 540 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect x="150" y="40" width="240" height="150" fill="none" stroke="#1e293b" stroke-width="2"/>
    <circle cx="270" cy="115" r="30" fill="none" stroke="#1e293b" stroke-width="2"/>
    <line x1="270" y1="70" x2="270" y2="160" stroke="#94a3b8" stroke-dasharray="8 3"/>
    <line x1="210" y1="115" x2="330" y2="115" stroke="#94a3b8" stroke-dasharray="8 3"/>
    <!-- 定形: 孔径 -->
    <line x1="270" y1="115" x2="300" y2="115" stroke="#dc2626" stroke-width="1.5"/>
    <text x="306" y="119" font-size="12" fill="#dc2626" font-weight="bold">⌀30 定形</text>
    <!-- 定位: 孔中心位置 -->
    <line x1="150" y1="115" x2="270" y2="115" stroke="#2563eb" stroke-width="1.2"/>
    <polygon points="150,115 160,111 160,119" fill="#2563eb"/>
    <rect x="198" y="103" width="30" height="20" fill="#fff"/>
    <text x="213" y="118" text-anchor="middle" font-size="11" fill="#2563eb" font-weight="bold">60</text>
    <text x="175" y="100" font-size="11" fill="#2563eb">定位尺寸</text>
    <!-- 总体: 外形 -->
    <line x1="150" y1="30" x2="390" y2="30" stroke="#16a34a" stroke-width="1.2"/>
    <polygon points="150,30 160,26 160,34" fill="#16a34a"/>
    <polygon points="390,30 380,26 380,34" fill="#16a34a"/>
    <rect x="260" y="18" width="30" height="20" fill="#fff"/>
    <text x="275" y="33" text-anchor="middle" font-size="11" fill="#16a34a" font-weight="bold">120</text>
    <text x="400" y="34" font-size="11" fill="#16a34a">总体尺寸</text>
    <!-- 图例 -->
    <circle cx="80" cy="215" r="6" fill="#dc2626"/><text x="92" y="219" font-size="12">定形尺寸：决定形状大小</text>
    <circle cx="300" cy="215" r="6" fill="#2563eb"/><text x="312" y="219" font-size="12">定位尺寸：决定位置</text>
    <circle cx="80" cy="240" r="6" fill="#16a34a"/><text x="92" y="244" font-size="12">总体尺寸：整体长宽高</text>
  </svg>`,

  /* 公差带示意 */
  'tol-band': `
  <svg viewBox="0 0 520 240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <!-- 零线 -->
    <line x1="60" y1="120" x2="470" y2="120" stroke="#1e293b" stroke-width="1.5"/>
    <text x="470" y="115" text-anchor="end" font-size="11" fill="#1e293b">零线（公称尺寸）</text>
    <!-- 公差带矩形 -->
    <rect x="180" y="85" width="120" height="55" fill="rgba(37,99,235,.15)" stroke="#2563eb" stroke-width="2"/>
    <text x="240" y="118" text-anchor="middle" font-size="13" fill="#2563eb" font-weight="bold">公差带</text>
    <!-- 上偏差 -->
    <line x1="300" y1="85" x2="420" y2="85" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/>
    <text x="310" y="78" font-size="12" fill="#dc2626">上偏差 ES = +0.025</text>
    <!-- 下偏差 -->
    <line x1="300" y1="140" x2="420" y2="140" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="4 3"/>
    <text x="310" y="156" font-size="12" fill="#16a34a">下偏差 EI = +0.005</text>
    <!-- 公差值 -->
    <line x1="130" y1="85" x2="130" y2="140" stroke="#f59e0b" stroke-width="2"/>
    <polygon points="130,85 124,97 136,97" fill="#f59e0b"/>
    <polygon points="130,140 124,128 136,128" fill="#f59e0b"/>
    <text x="120" y="118" text-anchor="end" font-size="12" fill="#b45309" font-weight="bold">公差 T=0.020</text>
    <!-- 最大最小尺寸 -->
    <text x="60" y="200" font-size="12" fill="#475569">最大极限尺寸 = 公称尺寸 + 上偏差</text>
    <text x="60" y="222" font-size="12" fill="#475569">最小极限尺寸 = 公称尺寸 + 下偏差</text>
  </svg>`,

  /* 三种配合 */
  'fit-types': `
  <svg viewBox="0 0 540 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <g font-size="12">
      <!-- 间隙配合 -->
      <text x="90" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="#2563eb">间隙配合</text>
      <rect x="55" y="45" width="70" height="70" fill="none" stroke="#1e293b" stroke-width="2"/>
      <rect x="63" y="53" width="54" height="54" fill="rgba(37,99,235,.2)" stroke="#2563eb" stroke-width="2"/>
      <text x="90" y="140" text-anchor="middle" font-size="11" fill="#64748b">孔大轴小，有间隙</text>
      <!-- 过渡配合 -->
      <text x="270" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">过渡配合</text>
      <rect x="235" y="45" width="70" height="70" fill="none" stroke="#1e293b" stroke-width="2"/>
      <rect x="235" y="45" width="70" height="70" fill="rgba(245,158,11,.2)" stroke="#f59e0b" stroke-width="2"/>
      <text x="270" y="140" text-anchor="middle" font-size="11" fill="#64748b">可能间隙或过盈</text>
      <!-- 过盈配合 -->
      <text x="450" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">过盈配合</text>
      <rect x="415" y="45" width="70" height="70" fill="none" stroke="#1e293b" stroke-width="2"/>
      <rect x="407" y="37" width="86" height="86" fill="rgba(220,38,38,.18)" stroke="#dc2626" stroke-width="2"/>
      <text x="450" y="150" text-anchor="middle" font-size="11" fill="#64748b">轴大孔小，需压入</text>
    </g>
  </svg>`,

  /* 形位公差框格 */
  'gdt-frame': `
  <svg viewBox="0 0 540 150" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <!-- 框格 -->
    <rect x="120" y="40" width="56" height="52" fill="none" stroke="#1e293b" stroke-width="2"/>
    <rect x="176" y="40" width="90" height="52" fill="none" stroke="#1e293b" stroke-width="2"/>
    <rect x="266" y="40" width="56" height="52" fill="none" stroke="#1e293b" stroke-width="2"/>
    <rect x="322" y="40" width="56" height="52" fill="none" stroke="#1e293b" stroke-width="2"/>
    <!-- 符号: 垂直度 -->
    <text x="148" y="74" text-anchor="middle" font-size="30" fill="#dc2626" font-weight="bold">⊥</text>
    <!-- 公差值 -->
    <text x="221" y="68" text-anchor="middle" font-size="15" fill="#1e293b">0.05</text>
    <text x="221" y="84" text-anchor="middle" font-size="9" fill="#64748b">公差值(mm)</text>
    <!-- 基准A -->
    <text x="294" y="74" text-anchor="middle" font-size="18" fill="#2563eb" font-weight="bold">A</text>
    <!-- 基准B -->
    <text x="350" y="74" text-anchor="middle" font-size="18" fill="#2563eb" font-weight="bold">B</text>
    <!-- 说明 -->
    <text x="148" y="118" text-anchor="middle" font-size="11" fill="#dc2626">几何特征符号</text>
    <text x="240" y="118" text-anchor="middle" font-size="11" fill="#64748b">公差值及附加符号</text>
    <text x="322" y="118" text-anchor="middle" font-size="11" fill="#2563eb">基准字母</text>
  </svg>`,

  /* 粗糙度符号 */
  'roughness': `
  <svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <g stroke="#1e293b" fill="none" stroke-width="2">
      <!-- 基本符号 -->
      <path d="M60 140 L75 90 L90 140"/>
      <line x1="75" y1="90" x2="120" y2="90"/>
    </g>
    <text x="75" y="170" text-anchor="middle" font-size="11" fill="#64748b">基本符号</text>
    <!-- 加一横: 去除材料 -->
    <g stroke="#1e293b" fill="none" stroke-width="2">
      <path d="M180 140 L195 90 L210 140"/>
      <line x1="180" y1="112" x2="220" y2="112"/>
    </g>
    <text x="195" y="170" text-anchor="middle" font-size="11" fill="#64748b">去除材料（车铣磨）</text>
    <!-- 加圆圈: 不去除材料 -->
    <g stroke="#1e293b" fill="none" stroke-width="2">
      <path d="M300 140 L315 90 L330 140"/>
      <circle cx="315" cy="120" r="18"/>
    </g>
    <text x="315" y="170" text-anchor="middle" font-size="11" fill="#64748b">不去除材料（铸锻）</text>
    <!-- 完整标注 -->
    <g stroke="#2563eb" fill="none" stroke-width="2">
      <path d="M420 150 L435 95 L450 150"/>
      <line x1="420" y1="118" x2="465" y2="118"/>
    </g>
    <text x="435" y="82" text-anchor="middle" font-size="16" fill="#2563eb" font-weight="bold">3.2</text>
    <text x="435" y="180" text-anchor="middle" font-size="11" fill="#2563eb">Ra 3.2 完整标注</text>
  </svg>`,

  /* 二次元测量仪结构 */
  'vmm-structure': `
  <svg viewBox="0 0 540 280" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <!-- 底座 -->
    <rect x="70" y="200" width="300" height="40" rx="6" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
    <text x="220" y="225" text-anchor="middle" font-size="12" fill="#334155">底座 / 工作台</text>
    <!-- 立柱 -->
    <rect x="90" y="60" width="26" height="140" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
    <text x="72" y="130" font-size="11" fill="#475569">立柱</text>
    <!-- 横梁 -->
    <rect x="90" y="60" width="180" height="20" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
    <!-- 相机镜头 -->
    <rect x="210" y="80" width="40" height="55" rx="4" fill="#2563eb"/>
    <polygon points="230,135 216,165 244,165" fill="#1d4ed8"/>
    <text x="230" y="185" text-anchor="middle" font-size="11" fill="#2563eb" font-weight="bold">CCD相机+镜头</text>
    <!-- 工件 -->
    <rect x="200" y="185" width="60" height="15" rx="2" fill="#f59e0b"/>
    <text x="230" y="210" text-anchor="middle" font-size="10" fill="#b45309">工件</text>
    <!-- 光源 -->
    <rect x="180" y="240" width="100" height="8" fill="#fde68a" stroke="#f59e0b"/>
    <text x="230" y="262" text-anchor="middle" font-size="10" fill="#b45309">底部背光光源</text>
    <!-- 电脑 -->
    <rect x="400" y="90" width="110" height="75" rx="5" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <text x="455" y="135" text-anchor="middle" font-size="12" fill="#334155">测量软件</text>
    <line x1="455" y1="165" x2="455" y2="185" stroke="#475569" stroke-width="3"/>
    <rect x="425" y="185" width="60" height="6" fill="#475569"/>
    <!-- 连接 -->
    <path d="M250 90 Q330 50 400 100" stroke="#94a3b8" stroke-width="1.5" fill="none" stroke-dasharray="5 3"/>
  </svg>`,

  /* 测量流程 */
  'vmm-flow': `
  <svg viewBox="0 0 540 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <g font-size="11" text-anchor="middle">
      <!-- 6步流程 -->
      <g>
        <rect x="10" y="50" width="74" height="50" rx="10" fill="#2563eb"/>
        <text x="47" y="72" fill="#fff" font-weight="bold">放件</text>
        <text x="47" y="88" fill="#dbeafe">清洁固定</text>
      </g>
      <path d="M86 75 h18" stroke="#94a3b8" stroke-width="2"/><polygon points="104,75 98,71 98,79" fill="#94a3b8"/>
      <g>
        <rect x="106" y="50" width="74" height="50" rx="10" fill="#2563eb"/>
        <text x="143" y="72" fill="#fff" font-weight="bold">对焦</text>
        <text x="143" y="88" fill="#dbeafe">调清晰度</text>
      </g>
      <path d="M182 75 h18" stroke="#94a3b8" stroke-width="2"/><polygon points="200,75 194,71 194,79" fill="#94a3b8"/>
      <g>
        <rect x="202" y="50" width="74" height="50" rx="10" fill="#3b82f6"/>
        <text x="239" y="72" fill="#fff" font-weight="bold">建坐标</text>
        <text x="239" y="88" fill="#dbeafe">3-2-1法</text>
      </g>
      <path d="M278 75 h18" stroke="#94a3b8" stroke-width="2"/><polygon points="296,75 290,71 290,79" fill="#94a3b8"/>
      <g>
        <rect x="298" y="50" width="74" height="50" rx="10" fill="#3b82f6"/>
        <text x="335" y="72" fill="#fff" font-weight="bold">取点</text>
        <text x="335" y="88" fill="#dbeafe">采边缘</text>
      </g>
      <path d="M374 75 h18" stroke="#94a3b8" stroke-width="2"/><polygon points="392,75 386,71 386,79" fill="#94a3b8"/>
      <g>
        <rect x="394" y="50" width="60" height="50" rx="10" fill="#60a5fa"/>
        <text x="424" y="72" fill="#fff" font-weight="bold">构造</text>
        <text x="424" y="88" fill="#eff6ff">线/圆/弧</text>
      </g>
      <path d="M456 75 h16" stroke="#94a3b8" stroke-width="2"/><polygon points="472,75 466,71 466,79" fill="#94a3b8"/>
      <g>
        <rect x="474" y="50" width="56" height="50" rx="10" fill="#f59e0b"/>
        <text x="502" y="72" fill="#fff" font-weight="bold">测量</text>
        <text x="502" y="88" fill="#fffbeb">出报告</text>
      </g>
    </g>
  </svg>`,

  /* 3-2-1 建坐标 */
  'coord-321': `
  <svg viewBox="0 0 540 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <!-- 3点定面 -->
    <g>
      <rect x="40" y="50" width="130" height="100" rx="8" fill="rgba(37,99,235,.08)" stroke="#2563eb" stroke-width="2"/>
      <circle cx="65" cy="75" r="5" fill="#dc2626"/><circle cx="140" cy="70" r="5" fill="#dc2626"/><circle cx="100" cy="130" r="5" fill="#dc2626"/>
      <text x="105" y="168" text-anchor="middle" font-size="12" fill="#dc2626" font-weight="bold">3 点定平面（Z轴）</text>
    </g>
    <text x="185" y="110" text-anchor="middle" font-size="22" fill="#94a3b8">→</text>
    <!-- 2点定线 -->
    <g>
      <rect x="205" y="50" width="130" height="100" rx="8" fill="rgba(245,158,11,.08)" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="230" cy="100" r="5" fill="#dc2626"/><circle cx="310" cy="100" r="5" fill="#dc2626"/>
      <line x1="230" y1="100" x2="310" y2="100" stroke="#f59e0b" stroke-width="2"/>
      <text x="270" y="168" text-anchor="middle" font-size="12" fill="#b45309" font-weight="bold">2 点定直线（X轴）</text>
    </g>
    <text x="350" y="110" text-anchor="middle" font-size="22" fill="#94a3b8">→</text>
    <!-- 1点定原点 -->
    <g>
      <rect x="370" y="50" width="130" height="100" rx="8" fill="rgba(22,163,74,.08)" stroke="#16a34a" stroke-width="2"/>
      <circle cx="420" cy="100" r="6" fill="#dc2626"/>
      <line x1="420" y1="100" x2="480" y2="100" stroke="#16a34a" stroke-width="2"/>
      <line x1="420" y1="100" x2="420" y2="55" stroke="#16a34a" stroke-width="2"/>
      <text x="435" y="168" text-anchor="middle" font-size="12" fill="#16a34a" font-weight="bold">1 点定原点（Y轴）</text>
    </g>
    <text x="270" y="210" text-anchor="middle" font-size="12" fill="#475569">共约束 6 个自由度，建立稳定的工件坐标系</text>
  </svg>`,

  /* 识图六步法 */
  'read-flow': `
  <svg viewBox="0 0 540 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <g font-size="12" text-anchor="middle">
      <g><rect x="10" y="60" width="80" height="40" rx="8" fill="#2563eb"/><text x="50" y="85" fill="#fff" font-weight="bold">①看标题栏</text></g>
      <path d="M92 80 h14" stroke="#94a3b8" stroke-width="2"/><polygon points="106,80 100,76 100,84" fill="#94a3b8"/>
      <g><rect x="108" y="60" width="80" height="40" rx="8" fill="#2563eb"/><text x="148" y="85" fill="#fff" font-weight="bold">②看视图</text></g>
      <path d="M190 80 h14" stroke="#94a3b8" stroke-width="2"/><polygon points="204,80 198,76 198,84" fill="#94a3b8"/>
      <g><rect x="206" y="60" width="80" height="40" rx="8" fill="#3b82f6"/><text x="246" y="85" fill="#fff" font-weight="bold">③想形状</text></g>
      <path d="M288 80 h14" stroke="#94a3b8" stroke-width="2"/><polygon points="302,80 296,76 296,84" fill="#94a3b8"/>
      <g><rect x="304" y="60" width="80" height="40" rx="8" fill="#3b82f6"/><text x="344" y="85" fill="#fff" font-weight="bold">④看尺寸</text></g>
      <path d="M386 80 h14" stroke="#94a3b8" stroke-width="2"/><polygon points="400,80 394,76 394,84" fill="#94a3b8"/>
      <g><rect x="402" y="60" width="60" height="40" rx="8" fill="#60a5fa"/><text x="432" y="85" fill="#fff" font-weight="bold">⑤公差</text></g>
      <path d="M464 80 h12" stroke="#94a3b8" stroke-width="2"/><polygon points="476,80 470,76 470,84" fill="#94a3b8"/>
      <g><rect x="478" y="60" width="52" height="40" rx="8" fill="#f59e0b"/><text x="504" y="85" fill="#fff" font-weight="bold">⑥技术</text></g>
    </g>
    <text x="270" y="140" text-anchor="middle" font-size="12" fill="#64748b">标题栏 → 视图表达 → 形体分析 → 尺寸标注 → 公差要求 → 技术要求</text>
  </svg>`
};
