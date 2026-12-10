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
  </svg>`,

  /* 螺纹标注分解 */
  'thread-notation': `
  <svg viewBox="0 0 660 330" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="660" height="330" fill="#fff"/>
    <!-- 主标注 -->
    <text x="48" y="78" font-size="30" font-weight="700" fill="#2563eb" font-family="Times New Roman,serif">M10</text>
    <text x="116" y="78" font-size="26" fill="#475569">×</text>
    <text x="140" y="78" font-size="30" font-weight="700" fill="#7c3aed" font-family="Times New Roman,serif">1.5</text>
    <text x="188" y="78" font-size="26" fill="#475569">-</text>
    <text x="210" y="78" font-size="30" font-weight="700" fill="#0f766e" font-family="Times New Roman,serif">6g</text>
    <text x="256" y="78" font-size="26" fill="#475569">-</text>
    <text x="278" y="78" font-size="30" font-weight="700" fill="#dc2626" font-family="Times New Roman,serif">LH</text>

    <!-- 卡片 1 -->
    <rect x="40" y="110" width="280" height="86" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
    <rect x="40" y="110" width="5" height="86" rx="2.5" fill="#2563eb"/>
    <text x="58" y="134" font-size="12" font-weight="700" fill="#2563eb">① 螺纹种类 + 公称直径</text>
    <text x="58" y="158" font-size="11" fill="#475569">M = 公制普通三角螺纹</text>
    <text x="58" y="178" font-size="11" fill="#475569">10 = 名义直径 10mm</text>

    <!-- 卡片 2 -->
    <rect x="340" y="110" width="280" height="86" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
    <rect x="340" y="110" width="5" height="86" rx="2.5" fill="#7c3aed"/>
    <text x="358" y="134" font-size="12" font-weight="700" fill="#7c3aed">② 螺距 1.5mm（细牙）</text>
    <text x="358" y="158" font-size="11" fill="#475569">写螺距即为细牙螺纹</text>
    <text x="358" y="178" font-size="11" fill="#475569">不写螺距则为粗牙</text>

    <!-- 卡片 3 -->
    <rect x="40" y="212" width="280" height="86" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
    <rect x="40" y="212" width="5" height="86" rx="2.5" fill="#0f766e"/>
    <text x="58" y="236" font-size="12" font-weight="700" fill="#0f766e">③ 公差带代号 6g</text>
    <text x="58" y="260" font-size="11" fill="#475569">小写 = 外螺纹（6g）</text>
    <text x="58" y="280" font-size="11" fill="#475569">大写 = 内螺纹（6H）</text>

    <!-- 卡片 4 -->
    <rect x="340" y="212" width="280" height="86" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
    <rect x="340" y="212" width="5" height="86" rx="2.5" fill="#dc2626"/>
    <text x="358" y="236" font-size="12" font-weight="700" fill="#dc2626">④ 旋向 LH（左旋）</text>
    <text x="358" y="260" font-size="11" fill="#475569">不标注默认为右旋</text>
    <text x="358" y="280" font-size="11" fill="#475569">LH = Left Hand</text>
  </svg>`,

  /* 孔标注图解 */
  'hole-notation': `
  <svg viewBox="0 0 660 270" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="660" height="270" fill="#fff"/>
    <defs>
      <pattern id="hatch2" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" stroke-width="1"/>
      </pattern>
    </defs>

    <!-- ① 通孔 -->
    <g>
      <rect x="30" y="50" width="110" height="60" fill="url(#hatch2)" stroke="#1e293b" stroke-width="2"/>
      <rect x="72" y="50" width="26" height="60" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <line x1="30" y1="50" x2="140" y2="50" stroke="#1e293b" stroke-width="2"/>
      <line x1="30" y1="110" x2="140" y2="110" stroke="#1e293b" stroke-width="2"/>
      <text x="85" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">⌀8</text>
      <text x="85" y="155" text-anchor="middle" font-size="11" fill="#475569">通孔（贯穿）</text>
      <text x="85" y="172" text-anchor="middle" font-size="10" fill="#94a3b8">不标深度即通孔</text>
    </g>

    <!-- ② 盲孔 -->
    <g>
      <rect x="180" y="50" width="110" height="60" fill="url(#hatch2)" stroke="#1e293b" stroke-width="2"/>
      <path d="M222 50 V86 L235 98 L248 86 V50 Z" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <line x1="180" y1="50" x2="290" y2="50" stroke="#1e293b" stroke-width="2"/>
      <text x="235" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">⌀8 深12</text>
      <text x="235" y="155" text-anchor="middle" font-size="11" fill="#475569">盲孔</text>
      <text x="235" y="172" text-anchor="middle" font-size="10" fill="#94a3b8">深度不含钻尖</text>
    </g>

    <!-- ③ 柱形沉孔 -->
    <g>
      <rect x="330" y="50" width="110" height="60" fill="url(#hatch2)" stroke="#1e293b" stroke-width="2"/>
      <path d="M352 50 H398 V72 H388 V50 H362 V72 H352 Z" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <rect x="372" y="72" width="16" height="38" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <text x="385" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">⌴⌀14深6</text>
      <text x="385" y="155" text-anchor="middle" font-size="11" fill="#475569">柱形沉孔</text>
      <text x="385" y="172" text-anchor="middle" font-size="10" fill="#94a3b8">配内六角/沉头螺钉</text>
    </g>

    <!-- ④ 锥形沉孔 -->
    <g>
      <rect x="480" y="50" width="110" height="60" fill="url(#hatch2)" stroke="#1e293b" stroke-width="2"/>
      <path d="M502 50 H568 L556 70 H514 Z" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <rect x="542" y="70" width="16" height="40" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <text x="535" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">⌵⌀16 90°</text>
      <text x="535" y="155" text-anchor="middle" font-size="11" fill="#475569">锥形沉孔</text>
      <text x="535" y="172" text-anchor="middle" font-size="10" fill="#94a3b8">配沉头（埋头）螺钉</text>
    </g>

    <!-- 底部组合示例 -->
    <rect x="30" y="198" width="600" height="52" rx="8" fill="#eff6ff" stroke="#bfdbfe"/>
    <text x="46" y="220" font-size="11" fill="#1e40af" font-weight="700">组合标注实例</text>
    <text x="46" y="240" font-size="14" fill="#1d4ed8" font-family="Times New Roman,serif" font-weight="700">4-⌀9 沉孔⌀15深6.5 EQS</text>
    <text x="270" y="240" font-size="11" fill="#475569">＝ 4个⌀9通孔，每个带⌀15深6.5柱形沉孔，沿圆周均布</text>
  </svg>`,

  /* 工艺结构 */
  'process-structures': `
  <svg viewBox="0 0 660 300" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="660" height="300" fill="#fff"/>

    <!-- 倒角 -->
    <g>
      <path d="M40 70 H160 L180 90 V110 H40 Z" fill="#e0e7ff" stroke="#1e293b" stroke-width="2"/>
      <line x1="160" y1="70" x2="180" y2="90" stroke="#dc2626" stroke-width="2"/>
      <text x="190" y="76" font-size="12" fill="#dc2626" font-weight="700">C1</text>
      <text x="110" y="140" text-anchor="middle" font-size="12" font-weight="700">倒角</text>
      <text x="110" y="157" text-anchor="middle" font-size="10" fill="#64748b">去锐边、便于装配</text>
    </g>

    <!-- 退刀槽 -->
    <g>
      <path d="M250 70 H330 V88 H318 V92 H330 V110 H250 Z" fill="#e0e7ff" stroke="#1e293b" stroke-width="2"/>
      <line x1="318" y1="88" x2="330" y2="88" stroke="#dc2626" stroke-width="2"/>
      <text x="336" y="92" font-size="11" fill="#dc2626" font-weight="700">2×1</text>
      <text x="290" y="140" text-anchor="middle" font-size="12" font-weight="700">退刀槽</text>
      <text x="290" y="157" text-anchor="middle" font-size="10" fill="#64748b">让刀具退出到位</text>
    </g>

    <!-- 圆角 -->
    <g>
      <path d="M420 110 V88 Q420 70 438 70 H540 V110 Z" fill="#e0e7ff" stroke="#1e293b" stroke-width="2"/>
      <path d="M420 88 Q420 70 438 70" stroke="#dc2626" stroke-width="2" fill="none"/>
      <text x="446" y="62" font-size="12" fill="#dc2626" font-weight="700">R5</text>
      <text x="480" y="140" text-anchor="middle" font-size="12" font-weight="700">圆角</text>
      <text x="480" y="157" text-anchor="middle" font-size="10" fill="#64748b">减应力集中</text>
    </g>

    <!-- 中心孔 -->
    <g>
      <path d="M60 200 H150" stroke="#1e293b" stroke-width="2"/>
      <path d="M60 200 L84 200 L84 232 M60 236 L84 236 L84 200 M60 200 L60 236" fill="none" stroke="#1e293b" stroke-width="2"/>
      <path d="M150 200 L126 200 L126 232" fill="none" stroke="#1e293b" stroke-width="2"/>
      <path d="M126 200 L118 218 L134 218 Z" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
      <text x="90" y="256" text-anchor="middle" font-size="11" fill="#dc2626" font-weight="700">中心孔 B2.5/8</text>
      <text x="105" y="285" text-anchor="middle" font-size="12" font-weight="700">中心孔</text>
    </g>

    <!-- 键槽 -->
    <g>
      <rect x="230" y="196" width="130" height="44" rx="4" fill="#e0e7ff" stroke="#1e293b" stroke-width="2"/>
      <rect x="252" y="206" width="86" height="24" rx="12" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <line x1="252" y1="218" x2="338" y2="218" stroke="#94a3b8" stroke-dasharray="6 3"/>
      <text x="295" y="256" text-anchor="middle" font-size="11" fill="#dc2626" font-weight="700">键槽 8N9 深4</text>
      <text x="295" y="285" text-anchor="middle" font-size="12" font-weight="700">键槽（俯视）</text>
    </g>

    <!-- 越程槽 -->
    <g>
      <path d="M420 200 H500 V208 H510 V212 H500 V240 H420" fill="#e0e7ff" stroke="#1e293b" stroke-width="2"/>
      <circle cx="505" cy="210" r="7" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <text x="520" y="214" font-size="10" fill="#dc2626" font-weight="700">越程槽</text>
      <text x="475" y="270" text-anchor="middle" font-size="12" font-weight="700">越程槽</text>
      <text x="475" y="287" text-anchor="middle" font-size="10" fill="#64748b">磨削时砂轮越过</text>
    </g>
  </svg>`,

  /* 均布孔节圆 */
  'bolt-circle': `
  <svg viewBox="0 0 440 360" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="440" height="360" fill="#fff"/>
    <g transform="translate(220,180)">
      <!-- 外圆 -->
      <circle r="130" fill="none" stroke="#1e293b" stroke-width="2.5"/>
      <!-- 节圆（点划线） -->
      <circle r="100" fill="none" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="14 4 3 4"/>
      <!-- 中心孔 -->
      <circle r="52" fill="none" stroke="#1e293b" stroke-width="2"/>
      <!-- 6个均布孔 -->
      <g fill="#dbeafe" stroke="#2563eb" stroke-width="2">
        <circle cx="0" cy="-100" r="12"/>
        <circle cx="86.6" cy="-50" r="12"/>
        <circle cx="86.6" cy="50" r="12"/>
        <circle cx="0" cy="100" r="12"/>
        <circle cx="-86.6" cy="50" r="12"/>
        <circle cx="-86.6" cy="-50" r="12"/>
      </g>
      <!-- 中心线 -->
      <line x1="-145" y1="0" x2="145" y2="0" stroke="#94a3b8" stroke-width="1" stroke-dasharray="12 3 2 3"/>
      <line x1="0" y1="-145" x2="0" y2="145" stroke="#94a3b8" stroke-width="1" stroke-dasharray="12 3 2 3"/>
      <!-- 60° 角 -->
      <path d="M0 -62 A62 62 0 0 1 53.7 -31" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <text x="34" y="-46" font-size="12" fill="#dc2626" font-weight="700">60°</text>
    </g>
    <!-- 标注 -->
    <text x="220" y="24" text-anchor="middle" font-size="13" fill="#b45309" font-weight="700">节圆 ⌀100</text>
    <line x1="220" y1="30" x2="220" y2="72" stroke="#b45309" stroke-width="1"/>
    <text x="220" y="336" text-anchor="middle" font-size="13" fill="#2563eb" font-weight="700">6-⌀11 EQS</text>
    <text x="220" y="354" text-anchor="middle" font-size="11" fill="#64748b">6孔均布，相邻夹角 = 360°÷6 = 60°</text>
  </svg>`,

  /* ===== 完整零件图：台阶轴 ===== */
  'shaft-drawing': `
  <svg viewBox="0 0 800 660" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="800" height="660" fill="#fff"/>
    <defs>
      <marker id="ar" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
        <path d="M0,0 L10,4 L0,8 Z" fill="#1e293b"/>
      </marker>
      <marker id="arS" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill="#1e293b"/>
      </marker>
    </defs>

    <!-- ===== 主视图轮廓 ===== -->
    <path d="M110 164 H206 V152 H254 V170 H362 V176 H398 V224 H362 V230 H254 V248 H206 V236 H110 Z"
          fill="#f1f5f9" stroke="#1e293b" stroke-width="2.6"/>
    <!-- 中心线 -->
    <line x1="92" y1="200" x2="418" y2="200" stroke="#dc2626" stroke-width="1" stroke-dasharray="16 4 3 4"/>

    <!-- 键槽在主视图的虚线投影 -->
    <g stroke="#1e293b" stroke-width="1.2" stroke-dasharray="7 4" fill="none">
      <line x1="272" y1="170" x2="272" y2="180"/>
      <line x1="344" y1="170" x2="344" y2="180"/>
      <line x1="272" y1="180" x2="344" y2="180"/>
    </g>

    <!-- ===== 直径标注（上方） ===== -->
    <g stroke="#1e293b" stroke-width="1" fill="none">
      <line x1="110" y1="164" x2="110" y2="120"/>
      <line x1="206" y1="164" x2="206" y2="120"/>
      <line x1="110" y1="120" x2="206" y2="120" marker-start="url(#arS)" marker-end="url(#arS)"/>
    </g>
    <text x="158" y="112" text-anchor="middle" font-size="14" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">⌀30</text>

    <g stroke="#1e293b" stroke-width="1" fill="none">
      <line x1="206" y1="152" x2="206" y2="96"/>
      <line x1="254" y1="152" x2="254" y2="96"/>
      <line x1="206" y1="96" x2="254" y2="96" marker-start="url(#arS)" marker-end="url(#arS)"/>
    </g>
    <text x="230" y="88" text-anchor="middle" font-size="14" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">⌀40</text>

    <g stroke="#1e293b" stroke-width="1" fill="none">
      <line x1="254" y1="170" x2="254" y2="132"/>
      <line x1="362" y1="170" x2="362" y2="132"/>
      <line x1="254" y1="132" x2="362" y2="132" marker-start="url(#arS)" marker-end="url(#arS)"/>
    </g>
    <text x="308" y="124" text-anchor="middle" font-size="14" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">⌀25</text>

    <g stroke="#1e293b" stroke-width="1" fill="none">
      <line x1="362" y1="176" x2="362" y2="148"/>
      <line x1="398" y1="176" x2="398" y2="148"/>
      <line x1="362" y1="148" x2="398" y2="148" marker-start="url(#arS)" marker-end="url(#arS)"/>
    </g>
    <text x="380" y="140" text-anchor="middle" font-size="12" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">⌀20</text>

    <!-- ===== 长度标注（下方） ===== -->
    <g stroke="#1e293b" stroke-width="0.9" fill="none">
      <line x1="110" y1="236" x2="110" y2="276"/>
      <line x1="206" y1="236" x2="206" y2="276"/>
      <line x1="254" y1="248" x2="254" y2="276"/>
      <line x1="362" y1="230" x2="362" y2="276"/>
      <line x1="398" y1="224" x2="398" y2="276"/>
      <line x1="110" y1="268" x2="206" y2="268" marker-start="url(#arS)" marker-end="url(#arS)"/>
      <line x1="206" y1="268" x2="254" y2="268" marker-start="url(#arS)" marker-end="url(#arS)"/>
      <line x1="254" y1="268" x2="362" y2="268" marker-start="url(#arS)" marker-end="url(#arS)"/>
      <line x1="362" y1="268" x2="398" y2="268" marker-start="url(#arS)" marker-end="url(#arS)"/>
    </g>
    <text x="158" y="262" text-anchor="middle" font-size="12" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">40</text>
    <text x="230" y="262" text-anchor="middle" font-size="12" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">20</text>
    <text x="308" y="262" text-anchor="middle" font-size="12" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">45</text>
    <text x="380" y="262" text-anchor="middle" font-size="11" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">15</text>

    <!-- 总长 -->
    <g stroke="#0f766e" stroke-width="0.9" fill="none">
      <line x1="110" y1="292" x2="110" y2="304"/>
      <line x1="398" y1="292" x2="398" y2="304"/>
      <line x1="110" y1="300" x2="398" y2="300" marker-start="url(#arS)" marker-end="url(#arS)"/>
    </g>
    <text x="254" y="322" text-anchor="middle" font-size="13" fill="#0f766e" font-family="Times New Roman,serif" font-weight="700">120</text>

    <!-- ===== 键槽俯视图 ===== -->
    <rect x="110" y="352" width="288" height="96" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.4"/>
    <rect x="272" y="390" width="72" height="20" rx="10" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="96" y1="400" x2="412" y2="400" stroke="#dc2626" stroke-width="1" stroke-dasharray="16 4 3 4"/>
    <!-- 键槽尺寸 -->
    <g stroke="#1e293b" stroke-width="0.9" fill="none">
      <line x1="272" y1="392" x2="272" y2="372"/>
      <line x1="344" y1="392" x2="344" y2="372"/>
      <line x1="272" y1="378" x2="344" y2="378" marker-start="url(#arS)" marker-end="url(#arS)"/>
    </g>
    <text x="308" y="370" text-anchor="middle" font-size="11" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">30</text>
    <text x="308" y="464" text-anchor="middle" font-size="10.5" fill="#dc2626" font-weight="700">键槽 8N9 深4</text>
    <text x="254" y="486" text-anchor="middle" font-size="10" fill="#94a3b8">俯视图（显示键槽形状）</text>

    <!-- ===== 形位公差框格 ===== -->
    <!-- 径向圆跳动 -->
    <g>
      <rect x="452" y="60" width="26" height="24" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="478" y="60" width="52" height="24" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="530" y="60" width="26" height="24" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <text x="465" y="78" text-anchor="middle" font-size="15" fill="#dc2626" font-weight="700">↗</text>
      <text x="504" y="77" text-anchor="middle" font-size="12" fill="#1e293b">0.02</text>
      <text x="543" y="77" text-anchor="middle" font-size="13" fill="#2563eb" font-weight="700">A</text>
      <path d="M452 72 H420 V120 H240 V148" fill="none" stroke="#1e293b" stroke-width="1"/>
      <polygon points="240,152 234,140 246,140" fill="#1e293b"/>
    </g>
    <!-- 同轴度 -->
    <g>
      <rect x="452" y="104" width="26" height="24" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="478" y="104" width="52" height="24" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="530" y="104" width="26" height="24" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <text x="465" y="122" text-anchor="middle" font-size="14" fill="#dc2626" font-weight="700">◎</text>
      <text x="504" y="121" text-anchor="middle" font-size="12" fill="#1e293b">⌀0.02</text>
      <text x="543" y="121" text-anchor="middle" font-size="13" fill="#2563eb" font-weight="700">A</text>
      <path d="M452 116 H436 V162 H330 V166" fill="none" stroke="#1e293b" stroke-width="1"/>
      <polygon points="330,170 324,158 336,158" fill="#1e293b"/>
    </g>

    <!-- 基准 A -->
    <g>
      <rect x="128" y="128" width="20" height="18" fill="#fff" stroke="#1e293b" stroke-width="1.2"/>
      <text x="138" y="142" text-anchor="middle" font-size="12" fill="#2563eb" font-weight="700">A</text>
      <line x1="138" y1="146" x2="138" y2="120" stroke="#1e293b" stroke-width="1"/>
      <polygon points="138,120 133,130 143,130" fill="none" stroke="#1e293b" stroke-width="1"/>
    </g>

    <!-- 粗糙度（尖端指向表面，符号位于轮廓外侧） -->
    <g>
      <path d="M293 156 l7 14 l7 -14" fill="none" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="300" y1="156" x2="318" y2="156" stroke="#1e293b" stroke-width="1.3"/>
      <text x="309" y="152" text-anchor="middle" font-size="10" fill="#1e293b">1.6</text>
      <path d="M372 162 l7 14 l7 -14" fill="none" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="379" y1="162" x2="396" y2="162" stroke="#1e293b" stroke-width="1.2"/>
      <text x="388" y="158" text-anchor="middle" font-size="9" fill="#1e293b">3.2</text>
      <path d="M170 150 l7 14 l7 -14" fill="none" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="177" y1="150" x2="195" y2="150" stroke="#1e293b" stroke-width="1.2"/>
      <text x="186" y="146" text-anchor="middle" font-size="9" fill="#1e293b">1.6</text>
    </g>

    <!-- ===== 技术要求 ===== -->
    <text x="40" y="530" font-size="11" font-weight="700" fill="#1e293b">技术要求</text>
    <text x="40" y="548" font-size="9.5" fill="#475569">1. 调质处理 HB220~250；</text>
    <text x="40" y="563" font-size="9.5" fill="#475569">2. 未注倒角 C1；</text>
    <text x="40" y="578" font-size="9.5" fill="#475569">3. 未注公差按 GB/T 1804-m；</text>
    <text x="40" y="593" font-size="9.5" fill="#475569">4. 去除毛刺、锐边倒钝。</text>

    <!-- ===== 标题栏 ===== -->
    <g stroke="#1e293b" stroke-width="1.1" fill="none">
      <rect x="440" y="500" width="336" height="120"/>
      <line x1="440" y1="530" x2="776" y2="530"/>
      <line x1="440" y1="560" x2="776" y2="560"/>
      <line x1="440" y1="590" x2="776" y2="590"/>
      <line x1="640" y1="500" x2="640" y2="620"/>
      <line x1="716" y1="500" x2="716" y2="620"/>
    </g>
    <text x="450" y="521" font-size="13" font-weight="700" fill="#1e293b">传动轴</text>
    <text x="450" y="551" font-size="10" fill="#475569">图号 SC-2024-001</text>
    <text x="450" y="581" font-size="10" fill="#475569">材料 45钢</text>
    <text x="450" y="611" font-size="10" fill="#475569">热处理 调质 HB220~250</text>
    <text x="650" y="521" font-size="10" fill="#475569">比例 1:1</text>
    <text x="650" y="551" font-size="10" fill="#475569">数量 1件</text>
    <text x="650" y="581" font-size="10" fill="#475569">单位 mm</text>
    <text x="650" y="611" font-size="10" fill="#475569">版本 A</text>
    <text x="724" y="521" font-size="9" fill="#475569">设计</text>
    <text x="724" y="551" font-size="9" fill="#475569">审核</text>
    <text x="724" y="581" font-size="9" fill="#475569">日期</text>
    <text x="724" y="611" font-size="9" fill="#475569">页次</text>
  </svg>`,

  /* ===== 完整零件图：法兰盘 ===== */
  'flange-drawing': `
  <svg viewBox="0 0 800 640" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="800" height="640" fill="#fff"/>
    <defs>
      <pattern id="hatch3" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="9" stroke="#94a3b8" stroke-width="1"/>
      </pattern>
      <marker id="arF" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
        <path d="M0,0 L10,4 L0,8 Z" fill="#1e293b"/>
      </marker>
      <marker id="arFS" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill="#1e293b"/>
      </marker>
    </defs>

    <!-- ===== 主视图（正面）===== -->
    <g transform="translate(230,210)">
      <circle r="102" fill="#f8fafc" stroke="#1e293b" stroke-width="2.6"/>
      <circle r="76" fill="none" stroke="#1e293b" stroke-width="1.2"/>
      <circle r="51" fill="#fff" stroke="#1e293b" stroke-width="2.6"/>
      <circle r="85" fill="none" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="12 4 3 4"/>
      <!-- 6个均布孔 -->
      <g fill="#fff" stroke="#1e293b" stroke-width="1.8">
        <circle cx="0" cy="-85" r="9"/>
        <circle cx="73.6" cy="-42.5" r="9"/>
        <circle cx="73.6" cy="42.5" r="9"/>
        <circle cx="0" cy="85" r="9"/>
        <circle cx="-73.6" cy="42.5" r="9"/>
        <circle cx="-73.6" cy="-42.5" r="9"/>
      </g>
      <line x1="-118" y1="0" x2="118" y2="0" stroke="#dc2626" stroke-width="1" stroke-dasharray="14 4 3 4"/>
      <line x1="0" y1="-118" x2="0" y2="118" stroke="#dc2626" stroke-width="1" stroke-dasharray="14 4 3 4"/>
    </g>

    <!-- 主视图标注 -->
    <g stroke="#1e293b" stroke-width="0.9" fill="none">
      <line x1="128" y1="108" x2="128" y2="86"/>
      <line x1="332" y1="108" x2="332" y2="86"/>
      <line x1="128" y1="92" x2="332" y2="92" marker-start="url(#arFS)" marker-end="url(#arFS)"/>
    </g>
    <text x="230" y="84" text-anchor="middle" font-size="14" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">⌀120</text>

    <text x="230" y="330" text-anchor="middle" font-size="12" fill="#b45309" font-family="Times New Roman,serif" font-weight="700">节圆 ⌀100</text>
    <text x="230" y="348" text-anchor="middle" font-size="11" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">⌀90 密封面</text>
    <text x="230" y="366" text-anchor="middle" font-size="13" fill="#2563eb" font-family="Times New Roman,serif" font-weight="700">⌀60H8</text>
    <text x="230" y="384" text-anchor="middle" font-size="11" fill="#64748b">主视图（正面）</text>

    <!-- 均布孔引线 -->
    <line x1="304" y1="168" x2="352" y2="140" stroke="#1e293b" stroke-width="0.9"/>
    <polygon points="304,168 314,164 314,172" fill="#1e293b"/>
    <text x="356" y="138" font-size="11" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">6-⌀11 EQS</text>
    <text x="356" y="153" font-size="9" fill="#64748b">6孔均布</text>

    <!-- ===== 剖视图 ===== -->
    <g transform="translate(500,0)">
      <!-- 实体（上下两块） -->
      <rect x="20" y="108" width="26" height="46" fill="url(#hatch3)" stroke="#1e293b" stroke-width="2.2"/>
      <rect x="20" y="266" width="26" height="46" fill="url(#hatch3)" stroke="#1e293b" stroke-width="2.2"/>
      <!-- 密封面凸台 -->
      <rect x="14" y="134" width="6" height="152" fill="url(#hatch3)" stroke="#1e293b" stroke-width="1.6"/>
      <!-- 螺栓孔（剖到的两个孔，位于节圆⌀100上） -->
      <rect x="20" y="116" width="26" height="18" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="20" y="286" width="26" height="18" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <!-- 中心线 -->
      <line x1="6" y1="210" x2="56" y2="210" stroke="#dc2626" stroke-width="1" stroke-dasharray="12 4 3 4"/>
      <!-- 厚度标注 -->
      <g stroke="#1e293b" stroke-width="0.9" fill="none">
        <line x1="14" y1="106" x2="14" y2="88"/>
        <line x1="46" y1="106" x2="46" y2="88"/>
        <line x1="14" y1="94" x2="46" y2="94" marker-start="url(#arFS)" marker-end="url(#arFS)"/>
      </g>
      <text x="30" y="84" text-anchor="middle" font-size="11" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">t=12</text>
    </g>
    <text x="530" y="384" text-anchor="middle" font-size="11" fill="#64748b">A—A 剖视</text>

    <!-- 剖视图尺寸 -->
    <text x="580" y="212" font-size="11" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">⌀60（通孔）</text>
    <text x="580" y="230" font-size="9" fill="#64748b">与轴/管配合</text>

    <!-- 端面圆跳动框格 -->
    <g>
      <rect x="596" y="120" width="26" height="24" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="622" y="120" width="52" height="24" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <rect x="674" y="120" width="26" height="24" fill="#fff" stroke="#1e293b" stroke-width="1.4"/>
      <text x="609" y="138" text-anchor="middle" font-size="15" fill="#dc2626" font-weight="700">↗</text>
      <text x="648" y="137" text-anchor="middle" font-size="11" fill="#1e293b">0.05</text>
      <text x="687" y="137" text-anchor="middle" font-size="13" fill="#2563eb" font-weight="700">A</text>
      <path d="M596 132 H530" fill="none" stroke="#1e293b" stroke-width="1"/>
      <polygon points="522,132 532,128 532,136" fill="#1e293b"/>
    </g>

    <!-- 基准 A -->
    <g>
      <rect x="556" y="240" width="20" height="18" fill="#fff" stroke="#1e293b" stroke-width="1.2"/>
      <text x="566" y="254" text-anchor="middle" font-size="12" fill="#2563eb" font-weight="700">A</text>
      <line x1="556" y1="249" x2="540" y2="249" stroke="#1e293b" stroke-width="1"/>
      <polygon points="540,249 548,244 548,254" fill="none" stroke="#1e293b" stroke-width="1"/>
    </g>

    <!-- 粗糙度 -->
    <g>
      <path d="M498 130 l5 -15 l5 15" fill="none" stroke="#1e293b" stroke-width="1.3"/>
      <line x1="503" y1="115" x2="521" y2="115" stroke="#1e293b" stroke-width="1.3"/>
      <text x="512" y="111" text-anchor="middle" font-size="9" fill="#1e293b">1.6</text>
    </g>

    <!-- 技术要求 -->
    <text x="40" y="440" font-size="11" font-weight="700" fill="#1e293b">技术要求</text>
    <text x="40" y="458" font-size="9.5" fill="#475569">1. 未注倒角 C1，锐边倒钝；</text>
    <text x="40" y="473" font-size="9.5" fill="#475569">2. 密封面 Ra1.6，不得有划伤；</text>
    <text x="40" y="488" font-size="9.5" fill="#475569">3. 螺栓孔位置度 ⌀0.3；</text>
    <text x="40" y="503" font-size="9.5" fill="#475569">4. 未注公差按 GB/T 1804-m。</text>

    <!-- 标题栏 -->
    <g stroke="#1e293b" stroke-width="1.1" fill="none">
      <rect x="440" y="490" width="336" height="120"/>
      <line x1="440" y1="520" x2="776" y2="520"/>
      <line x1="440" y1="550" x2="776" y2="550"/>
      <line x1="440" y1="580" x2="776" y2="580"/>
      <line x1="640" y1="490" x2="640" y2="610"/>
      <line x1="716" y1="490" x2="716" y2="610"/>
    </g>
    <text x="450" y="511" font-size="13" font-weight="700" fill="#1e293b">法兰盘</text>
    <text x="450" y="541" font-size="10" fill="#475569">图号 FL-2024-007</text>
    <text x="450" y="571" font-size="10" fill="#475569">材料 45钢</text>
    <text x="450" y="601" font-size="10" fill="#475569">表面处理 发黑</text>
    <text x="650" y="511" font-size="10" fill="#475569">比例 1:1</text>
    <text x="650" y="541" font-size="10" fill="#475569">数量 2件</text>
    <text x="650" y="571" font-size="10" fill="#475569">单位 mm</text>
    <text x="650" y="601" font-size="10" fill="#475569">版本 A</text>
    <text x="724" y="511" font-size="9" fill="#475569">设计</text>
    <text x="724" y="541" font-size="9" fill="#475569">审核</text>
    <text x="724" y="571" font-size="9" fill="#475569">日期</text>
    <text x="724" y="601" font-size="9" fill="#475569">页次</text>
  </svg>`,

  /* ===== 完整零件图：支架板 ===== */
  'plate-drawing': `
  <svg viewBox="0 0 800 660" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="800" height="660" fill="#fff"/>
    <defs>
      <marker id="arP" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
        <path d="M0,0 L10,4 L0,8 Z" fill="#1e293b"/>
      </marker>
      <marker id="arPS" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill="#1e293b"/>
      </marker>
    </defs>

    <!-- 板轮廓 -->
    <rect x="140" y="180" width="416" height="260" rx="13" fill="#f8fafc" stroke="#1e293b" stroke-width="2.6"/>
    <line x1="126" y1="310" x2="570" y2="310" stroke="#dc2626" stroke-width="1" stroke-dasharray="14 4 3 4"/>

    <!-- 4个角孔 ⌀9 -->
    <g fill="#fff" stroke="#1e293b" stroke-width="1.8">
      <circle cx="192" cy="388" r="12"/>
      <circle cx="504" cy="388" r="12"/>
      <circle cx="192" cy="232" r="12"/>
      <circle cx="504" cy="232" r="12"/>
    </g>
    <!-- 2个沉孔 ⌀11 / ⌀18 -->
    <g>
      <circle cx="296" cy="258" r="23" fill="#e0e7ff" stroke="#2563eb" stroke-width="1.4"/>
      <circle cx="296" cy="258" r="14" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="400" cy="258" r="23" fill="#e0e7ff" stroke="#2563eb" stroke-width="1.4"/>
      <circle cx="400" cy="258" r="14" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
    </g>
    <!-- 腰形槽 -->
    <rect x="309" y="299.5" width="78" height="21" rx="10.5" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="309" y1="310" x2="387" y2="310" stroke="#94a3b8" stroke-dasharray="6 3"/>

    <!-- 总长 160 -->
    <g stroke="#1e293b" stroke-width="0.9" fill="none">
      <line x1="140" y1="180" x2="140" y2="148"/>
      <line x1="556" y1="180" x2="556" y2="148"/>
      <line x1="140" y1="156" x2="556" y2="156" marker-start="url(#arPS)" marker-end="url(#arPS)"/>
    </g>
    <text x="348" y="148" text-anchor="middle" font-size="14" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">160</text>

    <!-- 总宽 100 -->
    <g stroke="#1e293b" stroke-width="0.9" fill="none">
      <line x1="140" y1="180" x2="108" y2="180"/>
      <line x1="140" y1="440" x2="108" y2="440"/>
      <line x1="116" y1="180" x2="116" y2="440" marker-start="url(#arPS)" marker-end="url(#arPS)"/>
    </g>
    <text x="96" y="316" text-anchor="middle" font-size="14" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700" transform="rotate(-90 96 316)">100</text>

    <!-- X 方向尺寸链 -->
    <g stroke="#1e293b" stroke-width="0.8" fill="none">
      <line x1="140" y1="440" x2="140" y2="474"/>
      <line x1="192" y1="400" x2="192" y2="474"/>
      <line x1="296" y1="400" x2="296" y2="474"/>
      <line x1="400" y1="400" x2="400" y2="474"/>
      <line x1="504" y1="400" x2="504" y2="474"/>
      <line x1="556" y1="440" x2="556" y2="474"/>
      <line x1="140" y1="466" x2="192" y2="466" marker-start="url(#arPS)" marker-end="url(#arPS)"/>
      <line x1="192" y1="466" x2="296" y2="466" marker-start="url(#arPS)" marker-end="url(#arPS)"/>
      <line x1="296" y1="466" x2="400" y2="466" marker-start="url(#arPS)" marker-end="url(#arPS)"/>
      <line x1="400" y1="466" x2="504" y2="466" marker-start="url(#arPS)" marker-end="url(#arPS)"/>
      <line x1="504" y1="466" x2="556" y2="466" marker-start="url(#arPS)" marker-end="url(#arPS)"/>
    </g>
    <text x="166" y="460" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">20</text>
    <text x="244" y="460" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">40</text>
    <text x="348" y="460" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">40</text>
    <text x="452" y="460" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">40</text>
    <text x="530" y="460" text-anchor="middle" font-size="10.5" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">20</text>

    <!-- Y 方向尺寸链 -->
    <g stroke="#1e293b" stroke-width="0.8" fill="none">
      <line x1="556" y1="440" x2="596" y2="440"/>
      <line x1="504" y1="388" x2="596" y2="388"/>
      <line x1="387" y1="310" x2="596" y2="310"/>
      <line x1="400" y1="258" x2="596" y2="258"/>
      <line x1="504" y1="232" x2="596" y2="232"/>
      <line x1="588" y1="440" x2="588" y2="388" marker-start="url(#arPS)" marker-end="url(#arPS)"/>
      <line x1="588" y1="388" x2="588" y2="310" marker-start="url(#arPS)" marker-end="url(#arPS)"/>
      <line x1="588" y1="310" x2="588" y2="258" marker-start="url(#arPS)" marker-end="url(#arPS)"/>
      <line x1="588" y1="258" x2="588" y2="232" marker-start="url(#arPS)" marker-end="url(#arPS)"/>
    </g>
    <text x="600" y="418" font-size="10" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">20</text>
    <text x="600" y="353" font-size="10" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">30</text>
    <text x="600" y="288" font-size="10" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">20</text>
    <text x="600" y="249" font-size="10" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">10</text>

    <!-- 孔标注 -->
    <line x1="192" y1="232" x2="180" y2="190" stroke="#1e293b" stroke-width="0.9"/>
    <text x="150" y="172" font-size="10.5" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">4-⌀9 通</text>

    <line x1="296" y1="258" x2="318" y2="208" stroke="#1e293b" stroke-width="0.9"/>
    <text x="232" y="202" font-size="10" fill="#2563eb" font-family="Times New Roman,serif" font-weight="700">2-⌀11 沉孔⌀18深6</text>

    <line x1="387" y1="310" x2="438" y2="292" stroke="#1e293b" stroke-width="0.9"/>
    <rect x="440" y="280" width="92" height="14" fill="#f8fafc" opacity="0.9"/>
    <text x="442" y="291" font-size="10" fill="#1e293b" font-family="Times New Roman,serif" font-weight="700">腰形槽 30×8</text>

    <!-- 基准符号 B（左边） -->
    <g>
      <rect x="86" y="448" width="20" height="18" fill="#fff" stroke="#1e293b" stroke-width="1.2"/>
      <text x="96" y="462" text-anchor="middle" font-size="12" fill="#2563eb" font-weight="700">B</text>
      <line x1="106" y1="457" x2="130" y2="457" stroke="#1e293b" stroke-width="1"/>
      <polygon points="136,457 126,452 126,462" fill="none" stroke="#1e293b" stroke-width="1"/>
    </g>
    <!-- 基准符号 C（下边） -->
    <g>
      <rect x="318" y="486" width="20" height="18" fill="#fff" stroke="#1e293b" stroke-width="1.2"/>
      <text x="328" y="500" text-anchor="middle" font-size="12" fill="#2563eb" font-weight="700">C</text>
      <line x1="328" y1="486" x2="328" y2="450" stroke="#1e293b" stroke-width="1"/>
      <polygon points="328,440 323,452 333,452" fill="none" stroke="#1e293b" stroke-width="1"/>
    </g>

    <text x="330" y="524" text-anchor="middle" font-size="10" fill="#64748b">俯视图（板厚 t=10，四角 R5，四周 C1）</text>

    <!-- 技术要求 -->
    <text x="40" y="560" font-size="11" font-weight="700" fill="#1e293b">技术要求</text>
    <text x="40" y="578" font-size="9.5" fill="#475569">1. 板厚 t=10，材料 Q235；</text>
    <text x="40" y="593" font-size="9.5" fill="#475569">2. 四角圆角 R5，四周倒角 C1；</text>
    <text x="40" y="608" font-size="9.5" fill="#475569">3. 沉孔配 M8 内六角螺钉；</text>
    <text x="40" y="623" font-size="9.5" fill="#475569">4. 未注公差按 GB/T 1804-m。</text>

    <!-- 标题栏 -->
    <g stroke="#1e293b" stroke-width="1.1" fill="none">
      <rect x="440" y="500" width="336" height="120"/>
      <line x1="440" y1="530" x2="776" y2="530"/>
      <line x1="440" y1="560" x2="776" y2="560"/>
      <line x1="440" y1="590" x2="776" y2="590"/>
      <line x1="640" y1="500" x2="640" y2="620"/>
      <line x1="716" y1="500" x2="716" y2="620"/>
    </g>
    <text x="450" y="521" font-size="13" font-weight="700" fill="#1e293b">支架板</text>
    <text x="450" y="551" font-size="10" fill="#475569">图号 PL-2024-012</text>
    <text x="450" y="581" font-size="10" fill="#475569">材料 Q235</text>
    <text x="450" y="611" font-size="10" fill="#475569">表面处理 镀锌</text>
    <text x="650" y="521" font-size="10" fill="#475569">比例 1:1</text>
    <text x="650" y="551" font-size="10" fill="#475569">数量 4件</text>
    <text x="650" y="581" font-size="10" fill="#475569">单位 mm</text>
    <text x="650" y="611" font-size="10" fill="#475569">版本 A</text>
    <text x="724" y="521" font-size="9" fill="#475569">设计</text>
    <text x="724" y="551" font-size="9" fill="#475569">审核</text>
    <text x="724" y="581" font-size="9" fill="#475569">日期</text>
    <text x="724" y="611" font-size="9" fill="#475569">页次</text>
  </svg>`,

  /* ===== 尺寸公差三种形式对比 ===== */
  'tolerance-types': `
  <svg viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="720" height="420" fill="#fff"/>
    <text x="360" y="32" text-anchor="middle" font-size="18" font-weight="700" fill="#1e293b">图纸上三种公差写法（尺寸公差）</text>

    <!-- 卡片1 对称公差 -->
    <g>
      <rect x="24" y="54" width="212" height="160" rx="12" fill="#f5f3ff" stroke="#ddd6fe" stroke-width="1.5"/>
      <text x="130" y="82" text-anchor="middle" font-size="14" font-weight="700" fill="#7c3aed">① 对称公差 ±</text>
      <text x="130" y="124" text-anchor="middle" font-size="22" font-weight="700" fill="#1e293b" font-family="Times New Roman,serif">0.81±0.08</text>
      <line x1="60" y1="146" x2="200" y2="146" stroke="#c4b5fd"/>
      <text x="130" y="170" text-anchor="middle" font-size="12" fill="#475569">上偏差 +0.08　下偏差 −0.08</text>
      <text x="130" y="192" text-anchor="middle" font-size="12" fill="#475569">范围 0.73 ~ 0.89</text>
    </g>
    <!-- 卡片2 不对称公差 -->
    <g>
      <rect x="254" y="54" width="212" height="160" rx="12" fill="#fef2f2" stroke="#fecaca" stroke-width="1.5"/>
      <text x="360" y="82" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">② 不对称公差 +/−</text>
      <text x="360" y="120" text-anchor="middle" font-size="19" font-weight="700" fill="#1e293b" font-family="Times New Roman,serif">⌀22.45</text>
      <text x="360" y="142" text-anchor="middle" font-size="14" fill="#1e293b" font-family="Times New Roman,serif">+0.25 / −0.15</text>
      <line x1="290" y1="156" x2="430" y2="156" stroke="#fca5a5"/>
      <text x="360" y="178" text-anchor="middle" font-size="12" fill="#475569">范围 22.30 ~ 22.70</text>
      <text x="360" y="198" text-anchor="middle" font-size="11" fill="#dc2626">上下偏差符号别看反！</text>
    </g>
    <!-- 卡片3 参考尺寸 -->
    <g>
      <rect x="484" y="54" width="212" height="160" rx="12" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.5"/>
      <text x="590" y="82" text-anchor="middle" font-size="14" font-weight="700" fill="#0f766e">③ 参考尺寸 ( )</text>
      <text x="590" y="124" text-anchor="middle" font-size="22" font-weight="700" fill="#1e293b" font-family="Times New Roman,serif">(74.32)</text>
      <line x1="520" y1="146" x2="660" y2="146" stroke="#5eead4"/>
      <text x="590" y="170" text-anchor="middle" font-size="12" fill="#475569">仅供参考，不作判定</text>
      <text x="590" y="192" text-anchor="middle" font-size="12" fill="#475569">见括号 = 不用检验</text>
    </g>

    <!-- 通用公差表 -->
    <text x="24" y="252" font-size="14" font-weight="700" fill="#1e293b">④ 通用公差表（标题栏内，未单独标公差的尺寸按此判定）</text>
    <g font-family="Times New Roman,serif">
      <rect x="24" y="268" width="672" height="76" fill="#f8fafc" stroke="#cbd5e1"/>
      <line x1="24" y1="300" x2="696" y2="300" stroke="#cbd5e1"/>
      <line x1="248" y1="268" x2="248" y2="344" stroke="#cbd5e1"/>
      <line x1="472" y1="268" x2="472" y2="344" stroke="#cbd5e1"/>
      <text x="136" y="288" text-anchor="middle" font-size="12" fill="#64748b">尺寸位数</text>
      <text x="360" y="288" text-anchor="middle" font-size="12" fill="#64748b">X （一位小数）</text>
      <text x="584" y="288" text-anchor="middle" font-size="12" fill="#64748b">.XX（两位小数）</text>
      <text x="136" y="324" text-anchor="middle" font-size="13" fill="#1e293b">公差</text>
      <text x="360" y="324" text-anchor="middle" font-size="15" fill="#2563eb" font-weight="700">±0.1</text>
      <text x="584" y="324" text-anchor="middle" font-size="15" fill="#2563eb" font-weight="700">±0.05</text>
    </g>
    <text x="24" y="370" font-size="12" fill="#475569">例：13.74 是两位小数 → 按 ±0.05 判定；若写成 13.7 → 按 ±0.1。角度通常 ±0.5°。</text>
    <text x="24" y="396" font-size="12" font-weight="700" fill="#dc2626">记忆：位数越多，要求越严。看图纸先看标题栏的公差表！</text>
  </svg>`,

  /* ===== 形位公差框格图解 ===== */
  'gdt-frame': `
  <svg viewBox="0 0 720 400" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="720" height="400" fill="#fff"/>
    <text x="360" y="30" text-anchor="middle" font-size="18" font-weight="700" fill="#1e293b">形位公差框格怎么读</text>

    <!-- 框格结构 -->
    <g>
      <rect x="60" y="60" width="120" height="52" fill="none" stroke="#1e293b" stroke-width="2"/>
      <rect x="180" y="60" width="120" height="52" fill="none" stroke="#1e293b" stroke-width="2"/>
      <rect x="300" y="60" width="80" height="52" fill="none" stroke="#1e293b" stroke-width="2"/>
      <rect x="380" y="60" width="80" height="52" fill="none" stroke="#1e293b" stroke-width="2"/>
      <rect x="460" y="60" width="80" height="52" fill="none" stroke="#1e293b" stroke-width="2"/>
      <text x="120" y="94" text-anchor="middle" font-size="26" fill="#db2777">⌒</text>
      <text x="240" y="94" text-anchor="middle" font-size="20" font-weight="700" fill="#1e293b" font-family="Times New Roman,serif">0.32</text>
      <text x="340" y="94" text-anchor="middle" font-size="20" font-weight="700" fill="#2563eb">A</text>
      <text x="420" y="94" text-anchor="middle" font-size="20" font-weight="700" fill="#2563eb">B</text>
      <text x="500" y="94" text-anchor="middle" font-size="16" fill="#94a3b8">…</text>
      <!-- 标注说明 -->
      <text x="120" y="136" text-anchor="middle" font-size="11" fill="#db2777">① 特征符号</text>
      <text x="240" y="136" text-anchor="middle" font-size="11" fill="#475569">② 公差值(带⌀=圆柱带)</text>
      <text x="380" y="136" text-anchor="middle" font-size="11" fill="#2563eb">③④ 基准</text>
    </g>

    <!-- 常见符号表 -->
    <text x="60" y="176" font-size="14" font-weight="700" fill="#1e293b">常见形位公差符号</text>
    <g font-size="13">
      <rect x="60" y="190" width="600" height="150" fill="#f8fafc" stroke="#cbd5e1"/>
      <!-- 行1 -->
      <text x="80" y="215" font-size="18" fill="#db2777">▱</text><text x="108" y="215" fill="#1e293b">平面度</text><text x="200" y="215" font-size="11" fill="#94a3b8">形状·无基准</text>
      <text x="290" y="215" font-size="18" fill="#db2777">○</text><text x="318" y="215" fill="#1e293b">圆度</text><text x="390" y="215" font-size="18" fill="#db2777">⌭</text><text x="418" y="215" fill="#1e293b">圆柱度</text>
      <text x="510" y="215" font-size="18" fill="#db2777">—</text><text x="538" y="215" fill="#1e293b">直线度</text>
      <!-- 行2 -->
      <text x="80" y="252" font-size="18" fill="#2563eb">∥</text><text x="108" y="252" fill="#1e293b">平行度</text>
      <text x="290" y="252" font-size="18" fill="#2563eb">⊥</text><text x="318" y="252" fill="#1e293b">垂直度</text><text x="390" y="252" font-size="11" fill="#94a3b8">方向·需基准</text>
      <text x="510" y="252" font-size="18" fill="#2563eb">∠</text><text x="538" y="252" fill="#1e293b">倾斜度</text>
      <!-- 行3 -->
      <text x="80" y="289" font-size="18" fill="#059669">⌖</text><text x="108" y="289" fill="#1e293b">位置度</text>
      <text x="290" y="289" font-size="18" fill="#059669">◎</text><text x="318" y="289" fill="#1e293b">同轴度</text><text x="390" y="289" font-size="11" fill="#94a3b8">位置·需基准</text>
      <text x="510" y="289" font-size="18" fill="#059669">⌗</text><text x="538" y="289" fill="#1e293b">对称度</text>
      <!-- 行4 -->
      <text x="80" y="326" font-size="18" fill="#ea580c">↗</text><text x="108" y="326" fill="#1e293b">圆跳动</text>
      <text x="290" y="326" font-size="18" fill="#ea580c">⌰</text><text x="318" y="326" fill="#1e293b">全跳动</text><text x="390" y="326" font-size="11" fill="#94a3b8">跳动·需基准</text>
      <text x="510" y="326" font-size="18" fill="#7c3aed">⌒</text><text x="538" y="326" fill="#1e293b">轮廓度</text>
    </g>
    <text x="60" y="364" font-size="12" fill="#475569">公差值前带 ⌀ → 圆柱形公差带；不带 → 两平行面之间的区域。</text>
    <text x="60" y="386" font-size="12" font-weight="700" fill="#dc2626">有没有基准是关键：形状公差不要基准，方向/位置/跳动公差都要基准。</text>
  </svg>`,

  /* ===== 二次元软件界面：主界面与采点 ===== */
  'vmm-software-main': `
  <svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="900" height="560" fill="#eef2f7"/>
    <!-- 标题栏 -->
    <rect x="0" y="0" width="900" height="34" fill="#1e293b"/>
    <text x="16" y="23" font-size="13" fill="#fff" font-weight="700">VMM Measure Pro 2.0</text>
    <text x="760" y="23" font-size="11" fill="#94a3b8">文件　编辑　测量　视图　设置</text>
    <!-- 工具栏 -->
    <rect x="0" y="34" width="900" height="46" fill="#f8fafc" stroke="#cbd5e1"/>
    <g font-size="10" fill="#475569" text-anchor="middle">
      <rect x="12" y="42" width="58" height="30" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="41" y="62">↖ 选点</text>
      <rect x="78" y="42" width="58" height="30" rx="5" fill="#dbeafe" stroke="#93c5fd"/><text x="107" y="62">◯ 采圆</text>
      <rect x="144" y="42" width="58" height="30" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="173" y="62">／ 采线</text>
      <rect x="210" y="42" width="58" height="30" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="239" y="62">⌒ 采弧</text>
      <rect x="276" y="42" width="58" height="30" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="305" y="62">⇔ 距离</text>
      <rect x="342" y="42" width="58" height="30" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="371" y="62">∠ 角度</text>
      <rect x="408" y="42" width="58" height="30" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="437" y="62">⊕ 坐标</text>
      <rect x="474" y="42" width="70" height="30" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="509" y="62">3-2-1建系</text>
      <rect x="552" y="42" width="58" height="30" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="581" y="62">⊞ 阵列</text>
      <rect x="618" y="42" width="58" height="30" rx="5" fill="#fff" stroke="#cbd5e1"/><text x="647" y="62">⊕ 位置度</text>
    </g>
    <!-- 左侧视频窗口 -->
    <rect x="12" y="92" width="560" height="420" fill="#000" stroke="#334155" stroke-width="2"/>
    <!-- 工件影像（放大图：一个法兰零件） -->
    <g transform="translate(292,300)">
      <circle r="150" fill="#3a4a5a" stroke="#7b8fa3" stroke-width="3"/>
      <circle r="52" fill="#1a2530" stroke="#8fa3b7" stroke-width="3"/>
      <circle r="112" fill="none" stroke="#5c7085" stroke-width="2" stroke-dasharray="8 6"/>
      <!-- 6个均布孔 -->
      <g fill="#0f1720" stroke="#a0b4c8" stroke-width="2">
        <circle cx="112" cy="0" r="14"/><circle cx="56" cy="97" r="14"/>
        <circle cx="-56" cy="97" r="14"/><circle cx="-112" cy="0" r="14"/>
        <circle cx="-56" cy="-97" r="14"/><circle cx="56" cy="-97" r="14"/>
      </g>
      <!-- 采圆点（绿色十字） -->
      <g stroke="#22c55e" stroke-width="2">
        <path d="M126 0 h-28 M112 -14 v28"/>
        <path d="M70 97 h-28 M56 83 v28"/>
        <path d="M-42 97 h-28 M-56 83 v28"/>
        <path d="M-98 0 h-28 M-112 -14 v28"/>
      </g>
    </g>
    <!-- 十字线 -->
    <g stroke="#ef4444" stroke-width="1" opacity="0.8">
      <line x1="292" y1="100" x2="292" y2="504"/>
      <line x1="20" y1="300" x2="564" y2="300"/>
    </g>
    <circle cx="292" cy="300" r="8" fill="none" stroke="#ef4444" stroke-width="1.5"/>
    <text x="24" y="112" font-size="11" fill="#22c55e">● 采圆中… 已取 8 点</text>
    <text x="24" y="500" font-size="11" fill="#94a3b8">倍率 2.0×　光源：透射+表面　对焦：自动</text>
    <!-- 右侧数据面板 -->
    <rect x="586" y="92" width="302" height="420" fill="#fff" stroke="#cbd5e1"/>
    <rect x="586" y="92" width="302" height="30" fill="#e2e8f0"/>
    <text x="600" y="112" font-size="12" font-weight="700" fill="#334155">测量元素与结果</text>
    <g font-size="11" fill="#334155">
      <rect x="586" y="122" width="302" height="24" fill="#dbeafe"/>
      <text x="596" y="138">◯ 圆1　直径　⌀22.45　✓合格</text>
      <text x="596" y="166">◯ 圆2　直径　⌀22.30　✓合格</text>
      <text x="596" y="190">◯ 圆3　直径　⌀22.51　✓合格</text>
      <text x="596" y="214">◯ 圆4　直径　⌀22.68　✓合格</text>
      <text x="596" y="238">⇔ 距离1　42.10　✓合格</text>
      <text x="596" y="262">⌖ 位置度　⌀0.18　✓合格</text>
      <text x="596" y="286">∠ 夹角　60.02°　✓合格</text>
      <text x="596" y="318" fill="#64748b" font-size="10">统计：MAX 22.68 / MIN 22.30</text>
      <text x="596" y="338" fill="#64748b" font-size="10">AVG 22.46 / 数量 6</text>
    </g>
    <!-- 公差判定色块 -->
    <rect x="596" y="360" width="278" height="60" rx="6" fill="#dcfce7" stroke="#86efac"/>
    <text x="610" y="382" font-size="12" font-weight="700" fill="#166534">✓ 本件判定：合格 PASS</text>
    <text x="610" y="404" font-size="11" fill="#166534">全部 7 项测量在公差范围内</text>
    <!-- 底部状态栏 -->
    <rect x="0" y="538" width="900" height="22" fill="#1e293b"/>
    <text x="12" y="553" font-size="10" fill="#94a3b8">工件：KRAKEN SEAL HOLDER　程序：P01BR01452　操作员：—　2026-12-11</text>
  </svg>`,

  /* ===== 二次元软件界面：3-2-1 建坐标 ===== */
  'vmm-software-datum': `
  <svg viewBox="0 0 900 520" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="900" height="520" fill="#eef2f7"/>
    <rect x="0" y="0" width="900" height="34" fill="#1e293b"/>
    <text x="16" y="23" font-size="13" fill="#fff" font-weight="700">3-2-1 建立工件坐标系</text>
    <text x="360" y="23" font-size="12" fill="#94a3b8">面定轴 → 线定向 → 点定原点</text>

    <!-- 三步 -->
    <g>
      <!-- 步骤1 -->
      <rect x="24" y="60" width="270" height="220" rx="10" fill="#fff" stroke="#cbd5e1"/>
      <rect x="24" y="60" width="270" height="36" rx="10" fill="#2563eb"/>
      <text x="40" y="84" font-size="13" fill="#fff" font-weight="700">① 采 3 点定平面（Z轴）</text>
      <g transform="translate(160,200)">
        <path d="M-90 30 L90 30 L60 -20 L-60 -20 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <circle cx="-60" cy="0" r="5" fill="#22c55e"/><circle cx="0" cy="0" r="5" fill="#22c55e"/><circle cx="60" cy="0" r="5" fill="#22c55e"/>
        <text x="0" y="60" text-anchor="middle" font-size="11" fill="#475569">在基准大平面上取3点</text>
      </g>
      <text x="40" y="262" font-size="11" fill="#475569">确定工件上表面，锁定 Z 方向</text>
      <!-- 步骤2 -->
      <rect x="315" y="60" width="270" height="220" rx="10" fill="#fff" stroke="#cbd5e1"/>
      <rect x="315" y="60" width="270" height="36" rx="10" fill="#7c3aed"/>
      <text x="331" y="84" font-size="13" fill="#fff" font-weight="700">② 采 2 点定直线（X轴）</text>
      <g transform="translate(450,200)">
        <rect x="-90" y="-10" width="180" height="40" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
        <circle cx="-70" cy="10" r="5" fill="#22c55e"/><circle cx="70" cy="10" r="5" fill="#22c55e"/>
        <line x1="-100" y1="10" x2="100" y2="10" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 3"/>
        <text x="0" y="60" text-anchor="middle" font-size="11" fill="#475569">在长边上取2点定方向</text>
      </g>
      <text x="331" y="262" font-size="11" fill="#475569">确定 X 轴方向（基准B边）</text>
      <!-- 步骤3 -->
      <rect x="606" y="60" width="270" height="220" rx="10" fill="#fff" stroke="#cbd5e1"/>
      <rect x="606" y="60" width="270" height="36" rx="10" fill="#0891b2"/>
      <text x="622" y="84" font-size="13" fill="#fff" font-weight="700">③ 采 1 点定原点（0,0）</text>
      <g transform="translate(741,200)">
        <rect x="-80" y="-40" width="160" height="80" fill="#cffafe" stroke="#0891b2" stroke-width="2"/>
        <circle cx="-80" cy="40" r="6" fill="#dc2626"/>
        <text x="-40" y="65" text-anchor="middle" font-size="11" fill="#dc2626">原点(0,0)</text>
        <path d="M-80 40 L40 40 M-80 40 L-80 -20" stroke="#dc2626" stroke-width="1.5" marker-end="url(#arrowD)"/>
        <text x="741" y="112" text-anchor="middle" font-size="10" fill="#475569">在角点取1点作原点</text>
      </g>
      <text x="622" y="262" font-size="11" fill="#475569">确定坐标零点（基准C角）</text>
    </g>

    <!-- 关键提示 -->
    <rect x="24" y="304" width="852" height="90" rx="10" fill="#fff" stroke="#cbd5e1"/>
    <text x="40" y="330" font-size="14" font-weight="700" fill="#1e293b">为什么图纸基准 A / B / C 对应 3-2-1？</text>
    <text x="40" y="356" font-size="12" fill="#475569">基准A（大平面）→ 采3点锁Z轴；基准B（长边）→ 采2点定方向；基准C（短边/角点）→ 采1点定原点。</text>
    <text x="40" y="380" font-size="12" fill="#475569">坐标方向必须与图纸一致，否则孔位 X/Y 会读反。建好坐标后，再测各尺寸，结果与图纸直接对照。</text>
    <rect x="24" y="410" width="852" height="90" rx="10" fill="#fef2f2" stroke="#fecaca"/>
    <text x="40" y="436" font-size="13" font-weight="700" fill="#dc2626">⚠️ 常见错误</text>
    <text x="40" y="460" font-size="12" fill="#7f1d1d">① 取点太集中 → 方向算不准　② 基准面有毛刺没擦净 → 平面歪　③ 建系后工件被碰动 → 全部尺寸作废</text>
    <text x="40" y="484" font-size="12" fill="#7f1d1d">④ 采点力度压变形软胶件（本图纸的 LSR 40A）→ 用低倍、轻触、透射光</text>
    <defs>
      <marker id="arrowD" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#dc2626"/></marker>
    </defs>
  </svg>`,

  /* ===== 二次元软件界面：测量报告 ===== */
  'vmm-software-report': `
  <svg viewBox="0 0 900 520" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="900" height="520" fill="#fff"/>
    <text x="450" y="36" text-anchor="middle" font-size="18" font-weight="700" fill="#1e293b">测量数据报告（含公差判定）</text>
    <text x="40" y="62" font-size="12" fill="#64748b">工件：KRAKEN SEAL HOLDER　图号：P01BR01452　程序：自动测量　日期：2026-12-11</text>
    <g font-size="12">
      <rect x="40" y="80" width="820" height="34" fill="#1e293b"/>
      <g fill="#fff" font-weight="700">
        <text x="56" y="102">序号</text><text x="130" y="102">测量元素</text><text x="290" y="102">图纸要求</text>
        <text x="470" y="102">实测值</text><text x="620" y="102">偏差</text><text x="740" y="102">判定</text>
      </g>
      <!-- 数据行 -->
      <g fill="#1e293b">
        <rect x="40" y="114" width="820" height="32" fill="#f8fafc"/>
        <text x="56" y="135">1</text><text x="130" y="135">⌀孔直径</text><text x="290" y="135">⌀22.45 +0.25/−0.15</text><text x="470" y="135">22.51</text><text x="620" y="135">+0.06</text>
        <rect x="720" y="120" width="60" height="20" rx="10" fill="#dcfce7"/><text x="736" y="135" fill="#166534" font-weight="700">合格</text>

        <rect x="40" y="146" width="820" height="32" fill="#fff"/>
        <text x="56" y="167">2</text><text x="130" y="167">总宽</text><text x="290" y="167">74.32（参考）</text><text x="470" y="167">74.30</text><text x="620" y="167">—</text>
        <rect x="720" y="152" width="60" height="20" rx="10" fill="#e2e8f0"/><text x="736" y="167" fill="#475569">参考</text>

        <rect x="40" y="178" width="820" height="32" fill="#f8fafc"/>
        <text x="56" y="199">3</text><text x="130" y="199">孔位置度</text><text x="290" y="199">⌀0.25 A B</text><text x="470" y="199">⌀0.18</text><text x="620" y="199">−0.07</text>
        <rect x="720" y="184" width="60" height="20" rx="10" fill="#dcfce7"/><text x="736" y="199" fill="#166534" font-weight="700">合格</text>

        <rect x="40" y="210" width="820" height="32" fill="#fff"/>
        <text x="56" y="231">4</text><text x="130" y="231">孔径</text><text x="290" y="231">4X ⌀2.80 +0.05/−0.10</text><text x="470" y="231">2.69</text><text x="620" y="231">−0.11</text>
        <rect x="720" y="216" width="60" height="20" rx="10" fill="#fee2e2"/><text x="736" y="231" fill="#dc2626" font-weight="700">超差</text>

        <rect x="40" y="242" width="820" height="32" fill="#f8fafc"/>
        <text x="56" y="263">5</text><text x="130" y="263">平面度</text><text x="290" y="263">0.3</text><text x="470" y="263">0.12</text><text x="620" y="263">−0.18</text>
        <rect x="720" y="248" width="60" height="20" rx="10" fill="#dcfce7"/><text x="736" y="263" fill="#166534" font-weight="700">合格</text>
      </g>
    </g>
    <!-- 汇总 -->
    <rect x="40" y="296" width="820" height="80" rx="8" fill="#fef2f2" stroke="#fecaca"/>
    <text x="56" y="322" font-size="14" font-weight="700" fill="#dc2626">⚠ 判定结果：不合格（1 项超差）</text>
    <text x="56" y="346" font-size="12" fill="#7f1d1d">第4项 4X ⌀2.80 实测 2.69，低于下限 2.70（−0.10），超差 0.01mm。</text>
    <text x="56" y="366" font-size="12" fill="#7f1d1d">处置：通知操作员调整注塑/模具参数，复测合格后方可放行。二次元报告可直接导出留给品质追溯。</text>
    <text x="40" y="410" font-size="13" font-weight="700" fill="#1e293b">报告要点</text>
    <text x="40" y="434" font-size="12" fill="#475569">① 每一项都要写"图纸要求 / 实测值 / 偏差 / 判定"，一目了然。</text>
    <text x="40" y="456" font-size="12" fill="#475569">② 参考尺寸不判定；对称/单边公差要按各自上下限判；超差项标红并给出处置意见。</text>
    <text x="40" y="480" font-size="12" fill="#0891b2">③ 这就是你用二次元做首件检验、巡检时要交的东西——把测量和图纸要求一一对应。</text>
  </svg>`,

  /* ===== 真实图纸识读案例：KRAKEN SEAL HOLDER ===== */
  'real-drawing-kraken': `
  <svg viewBox="0 0 900 620" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <rect width="900" height="620" fill="#fff"/>
    <text x="450" y="30" text-anchor="middle" font-size="17" font-weight="700" fill="#1e293b">真实生产图纸识读示例 · KRAKEN SEAL HOLDER（P01BR01452）</text>
    <text x="450" y="50" text-anchor="middle" font-size="11" fill="#94a3b8">A3图幅 · 第三角投影 · 单位mm · 3D模型为主 · 双材料注塑件（PBT GF15 + LSR 40A油浸硅胶）</text>

    <!-- 主视图：长条形密封支架 -->
    <g transform="translate(60,90)">
      <rect x="0" y="40" width="400" height="70" rx="6" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="0" y1="75" x2="400" y2="75" stroke="#94a3b8" stroke-dasharray="10 4 3 4"/>
      <rect x="30" y="30" width="340" height="14" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5"/>
      <!-- 总长16.20 -->
      <g stroke="#dc2626" stroke-width="0.9" fill="none">
        <line x1="0" y1="40" x2="0" y2="24"/>
        <line x1="400" y1="40" x2="400" y2="24"/>
        <line x1="0" y1="28" x2="400" y2="28" marker-start="url(#arK)" marker-end="url(#arK)"/>
      </g>
      <text x="200" y="20" text-anchor="middle" font-size="12" fill="#dc2626" font-family="Times New Roman,serif" font-weight="700">16.20 ±0.11</text>
      <!-- 厚2.00 测5点 -->
      <g stroke="#dc2626" stroke-width="0.9" fill="none">
        <line x1="400" y1="40" x2="430" y2="40"/>
        <line x1="400" y1="110" x2="430" y2="110"/>
        <line x1="422" y1="40" x2="422" y2="110" marker-start="url(#arK)" marker-end="url(#arK)"/>
      </g>
      <text x="426" y="78" font-size="11" fill="#dc2626" font-family="Times New Roman,serif" font-weight="700" transform="rotate(-90 426 78)">2.00 ±0.08</text>
      <text x="440" y="130" font-size="9" fill="#dc2626">测≥5点</text>
      <!-- 面轮廓度 0.32 A B -->
      <rect x="60" y="130" width="150" height="26" fill="none" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="115" y1="130" x2="115" y2="156" stroke="#2563eb"/>
      <text x="88" y="148" text-anchor="middle" font-size="16" fill="#2563eb">⌒</text>
      <text x="137" y="148" text-anchor="middle" font-size="12" fill="#1e293b" font-family="Times New Roman">0.32</text>
      <text x="173" y="148" text-anchor="middle" font-size="12" fill="#2563eb" font-weight="700">A</text>
      <text x="196" y="148" text-anchor="middle" font-size="12" fill="#2563eb" font-weight="700">B</text>
      <path d="M150 130 L150 90 L120 56" fill="none" stroke="#2563eb" stroke-width="1"/>
      <circle cx="120" cy="56" r="3" fill="#2563eb"/>
      <!-- 平面度 0.3 -->
      <rect x="230" y="130" width="90" height="26" fill="none" stroke="#7c3aed" stroke-width="1.4"/>
      <line x1="280" y1="130" x2="280" y2="156" stroke="#7c3aed"/>
      <text x="255" y="148" text-anchor="middle" font-size="15" fill="#7c3aed">▱</text>
      <text x="305" y="148" text-anchor="middle" font-size="12" fill="#1e293b" font-family="Times New Roman">0.3</text>
    </g>

    <!-- 端视图：带孔的安装面 -->
    <g transform="translate(540,90)">
      <rect x="0" y="20" width="150" height="130" rx="8" fill="#eef2f7" stroke="#1e293b" stroke-width="2.2"/>
      <!-- 2个大孔 -->
      <circle cx="45" cy="60" r="22" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="45" cy="60" r="15" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
      <circle cx="105" cy="60" r="22" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="105" cy="60" r="15" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
      <!-- 4个小孔 -->
      <g fill="#fff" stroke="#1e293b" stroke-width="1.5">
        <circle cx="40" cy="115" r="8"/><circle cx="75" cy="115" r="8"/><circle cx="110" cy="115" r="8"/>
      </g>
      <!-- 2X ⌀22.45 单边公差 引线 -->
      <path d="M45 38 L20 10" fill="none" stroke="#dc2626" stroke-width="1"/>
      <text x="-30" y="6" font-size="11" fill="#dc2626" font-family="Times New Roman" font-weight="700">2X ⌀22.45</text>
      <text x="-30" y="-8" font-size="10" fill="#dc2626" font-family="Times New Roman">+0.25/−0.15</text>
      <!-- 4X ⌀2.80 -->
      <path d="M75 123 L75 170" fill="none" stroke="#059669" stroke-width="1"/>
      <text x="75" y="185" text-anchor="middle" font-size="10" fill="#059669" font-family="Times New Roman" font-weight="700">4X ⌀2.80 +0.05/−0.10</text>
    </g>

    <!-- 下部：关键标注清单 -->
    <text x="40" y="360" font-size="14" font-weight="700" fill="#1e293b">这张图纸用到的标注种类（全部可在识别器里查到测量方法）</text>
    <g font-size="11" fill="#334155">
      <rect x="40" y="374" width="820" height="210" fill="#f8fafc" stroke="#cbd5e1"/>
      <!-- 两列 -->
      <text x="56" y="398" font-family="Times New Roman" font-weight="700" fill="#2563eb">尺寸公差</text>
      <text x="56" y="420">0.81 ±0.08　0.90 ±0.08　16.20 ±0.11　13.74 ±0.20　— 对称公差</text>
      <text x="56" y="440">⌀22.45 +0.25/−0.15　4X ⌀2.80 +0.05/−0.10　— 不对称公差</text>
      <text x="56" y="460">(74.32)　— 参考尺寸（不判定）</text>
      <text x="56" y="480">标题栏：X ±0.1 / .XX ±0.05 / 角度 ±0.5°　— 通用公差</text>

      <text x="480" y="398" font-family="Times New Roman" font-weight="700" fill="#db2777">形位公差与要素</text>
      <text x="480" y="420">⌒0.32 A B 面轮廓度　▱0.3 平面度</text>
      <text x="480" y="440">⌀0.25 A B 位置度　⊥0.25 A 垂直度</text>
      <text x="480" y="460">基准A/B　DETAIL A 3:1 局部放大　A-A剖视</text>
      <text x="480" y="480">气泡标号1~10　粗糙度　第三角投影</text>

      <text x="56" y="512" font-weight="700" fill="#ea580c">检测说明</text>
      <text x="56" y="532">「MEASURE ACROSS AT LEAST 5 POINTS」— 至少测5点，二次元沿要素采8点自动出MAX/MIN/AVG</text>
      <text x="56" y="560" font-size="10" fill="#64748b">软胶件 LSR 40A 取点要轻：低倍率、透射光、避免压变形。硬塑件 PBT GF15 可正常取点。</text>
    </g>
    <defs>
      <marker id="arK" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#dc2626"/></marker>
    </defs>
  </svg>`
};
