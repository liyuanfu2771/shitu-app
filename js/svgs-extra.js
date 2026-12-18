/* ===== 教学 SVG 图示库 · 国标符号扩展包 =====
 * 补齐基础版缺失的形位公差全表、表面结构符号族、焊接符号、
 * 锥度斜度、螺纹族、公差配合带等直观图解。追加到 SVGS。
 */
Object.assign(SVGS, {

  /* 几何公差 14 符号总表（GB/T 1182-2018） */
  'gdt-all-symbols': `
  <svg viewBox="0 0 760 430" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <text x="380" y="24" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">几何公差符号总表（GB/T 1182-2018）</text>
    <g font-size="11" fill="#0e7490" font-weight="bold">
      <text x="20" y="52">形状公差 · 无基准</text>
      <text x="270" y="52">方向/位置公差 · 带基准</text>
      <text x="560" y="52">跳动/其他</text>
    </g>
    <!-- 形状公差 -->
    <g stroke="#2563eb" fill="none" stroke-width="2.4" stroke-linecap="round">
      <line x1="40" y1="90" x2="80" y2="90"/>
      <path d="M40 140 L80 140"/>
      <circle cx="60" cy="190" r="18"/>
      <path d="M40 250 L80 250 M44 244 L76 256 M44 256 L76 244"/>
      <path d="M45 300 L75 300 L60 320 Z"/>
    </g>
    <g font-size="10.5" fill="#334155">
      <text x="90" y="94">直线度</text><text x="90" y="144">平面度 ▱</text>
      <text x="90" y="194">圆度 ○</text><text x="90" y="254">圆柱度</text>
      <text x="90" y="324">线轮廓度 ⌒</text>
    </g>
    <!-- 方向/位置 -->
    <g stroke="#db2777" fill="none" stroke-width="2.4" stroke-linecap="round">
      <path d="M290 90 L330 90"/>
      <path d="M290 140 L330 140 M290 140 L290 160"/>
      <path d="M290 190 L330 170"/>
      <circle cx="310" cy="245" r="18"/><line x1="292" y1="245" x2="328" y2="245"/><line x1="310" y1="227" x2="310" y2="263"/>
      <circle cx="302" cy="305" r="15"/><circle cx="318" cy="305" r="15"/>
      <path d="M290 355 L330 355 M295 350 L325 350 M295 360 L325 360"/>
    </g>
    <g font-size="10.5" fill="#334155">
      <text x="340" y="94">平行度 ∥</text><text x="340" y="152">垂直度 ⊥</text>
      <text x="340" y="194">倾斜度 ∠</text><text x="340" y="249">位置度（圆加十字）</text>
      <text x="340" y="309">同轴度 ◎</text><text x="340" y="359">对称度 ≡</text>
    </g>
    <!-- 跳动/其他 -->
    <g stroke="#ea580c" fill="none" stroke-width="2.4" stroke-linecap="round">
      <path d="M580 100 L610 90"/>
      <path d="M580 150 L610 140 M580 165 L610 155"/>
      <path d="M585 210 L615 210 M600 195 L600 225"/>
      <circle cx="600" cy="270" r="17"/>
    </g>
    <g font-size="10.5" fill="#334155">
      <text x="625" y="104">圆跳动 ↗</text><text x="625" y="160">全跳动 ↗↗</text>
      <text x="625" y="214">面轮廓度</text><text x="625" y="274">全周符号</text>
    </g>
    <text x="380" y="405" text-anchor="middle" font-size="10.5" fill="#64748b">读法：⊥ 0.05 A = 该面对基准A的垂直度公差0.05mm；形状公差不写基准</text>
    <text x="380" y="422" text-anchor="middle" font-size="10.5" fill="#64748b">正式制图请在 CAD 调用形位公差符号库，不要手打字符</text>
  </svg>`,

  /* 表面结构符号族 */
  'surface-symbols': `
  <svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <text x="360" y="24" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">表面结构（粗糙度）符号族 · GB/T 131-2006</text>
    <!-- 基本符号 -->
    <g stroke="#1e293b" fill="none" stroke-width="2.2"><path d="M60 100 L80 55 L100 100"/></g>
    <text x="80" y="130" text-anchor="middle" font-size="11" fill="#334155">基本符号（未指定加工方法）</text>
    <!-- 去除材料 -->
    <g stroke="#2563eb" fill="none" stroke-width="2.2"><path d="M170 100 L190 55 L210 100"/><line x1="168" y1="78" x2="212" y2="78"/></g>
    <text x="190" y="130" text-anchor="middle" font-size="11" fill="#2563eb">加横线＝去除材料</text>
    <text x="190" y="146" text-anchor="middle" font-size="10" fill="#64748b">车/铣/磨</text>
    <!-- 不去除材料 -->
    <g stroke="#2563eb" fill="none" stroke-width="2.2"><path d="M280 100 L300 55 L320 100"/><circle cx="300" cy="80" r="13"/></g>
    <text x="300" y="130" text-anchor="middle" font-size="11" fill="#2563eb">加圆圈＝不去除材料</text>
    <text x="300" y="146" text-anchor="middle" font-size="10" fill="#64748b">铸/锻/注塑</text>
    <!-- 完整标注 -->
    <g stroke="#0e7490" fill="none" stroke-width="2.2"><path d="M420 110 L440 60 L460 110"/><line x1="418" y1="85" x2="480" y2="85"/></g>
    <text x="440" y="50" text-anchor="middle" font-size="15" fill="#0e7490" font-weight="bold">Ra 1.6</text>
    <text x="450" y="105" text-anchor="middle" font-size="10" fill="#0e7490">max</text>
    <text x="440" y="140" text-anchor="middle" font-size="11" fill="#0e7490">完整标注+限定值</text>
    <!-- 纹理方向 -->
    <g font-size="12" fill="#334155">
      <text x="530" y="70">纹理方向：</text>
      <text x="530" y="95">＝平行　⊥垂直　×交叉</text>
      <text x="530" y="118">M多方向　R放射　C同心</text>
    </g>
    <!-- 关键提示 -->
    <rect x="30" y="175" width="660" height="66" rx="8" fill="#f0f9ff" stroke="#0e7490"/>
    <text x="45" y="198" font-size="11" fill="#0e7490" font-weight="bold">读图要点</text>
    <text x="45" y="216" font-size="10.5" fill="#334155">Ra=轮廓算术平均偏差（最常用，越小越光）；Rz=轮廓最大高度，两者不能直接换算。</text>
    <text x="45" y="234" font-size="10.5" fill="#334155">右上角"其余 Ra3.2"是未注表面的统一要求；旧图纸 ▽7≈Ra1.6。二次元测不了粗糙度。</text>
  </svg>`,

  /* 焊接符号入门 */
  'weld-symbols': `
  <svg viewBox="0 0 720 280" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <text x="360" y="24" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">焊接符号入门 · GB/T 324-2008</text>
    <!-- 基准线与角焊缝 -->
    <line x1="40" y1="90" x2="240" y2="90" stroke="#1e293b" stroke-width="2"/>
    <line x1="40" y1="98" x2="240" y2="98" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="6 4"/>
    <path d="M90 90 L100 72 L110 90 Z" fill="none" stroke="#be123c" stroke-width="2.2"/>
    <text x="65" y="65" font-size="14" fill="#be123c" font-weight="bold">6</text>
    <line x1="240" y1="70" x2="180" y2="115" stroke="#1e293b" stroke-width="2"/>
    <text x="140" y="130" font-size="10.5" fill="#334155">△角焊缝，6=焊脚</text>
    <text x="140" y="148" font-size="10.5" fill="#64748b">符号在上=箭头侧，下=非箭头侧</text>
    <!-- 坡口型式 -->
    <g fill="none" stroke="#be123c" stroke-width="2.2">
      <path d="M300 75 L320 105 L340 75"/>
      <path d="M380 75 L395 105 L410 75 L395 105 L425 75"/>
      <path d="M465 78 Q480 108 495 78"/>
      <line x1="530" y1="78" x2="530" y2="105"/>
    </g>
    <g font-size="10.5" fill="#334155" text-anchor="middle">
      <text x="320" y="125">V形</text><text x="402" y="125">X形(双面V)</text>
      <text x="480" y="125">U形</text><text x="530" y="125">I形(不开坡口)</text>
    </g>
    <!-- 补充符号 -->
    <g font-size="11" fill="#334155">
      <text x="40" y="185" font-weight="bold" fill="#be123c">补充符号：</text>
      <text x="40" y="208">⌐旗＝现场焊　○＝周围焊(环缝)　＜＞尾部＝焊接方法代号</text>
      <text x="40" y="228">135=MAG气保焊　141=TIG氩弧焊　●点焊　◎缝焊　双实虚线=双面焊</text>
    </g>
    <rect x="30" y="245" width="660" height="26" rx="6" fill="#fff1f2" stroke="#be123c"/>
    <text x="42" y="263" font-size="10.5" fill="#9f1239">尺寸字母：a焊喉　z焊脚　s熔深　e宽度　l长度　n段数　c间隙；断续焊 5×50(30)=5段每段50间距30</text>
  </svg>`,

  /* 锥度与斜度对比 */
  'taper-slope': `
  <svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <text x="320" y="24" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">锥度与斜度（易混淆）</text>
    <!-- 锥度 -->
    <g stroke="#2563eb" fill="none" stroke-width="2.2">
      <path d="M60 70 L200 95 L200 135 L60 95 Z"/>
      <line x1="60" y1="70" x2="60" y2="95" stroke-dasharray="4 3"/>
    </g>
    <text x="130" y="60" text-anchor="middle" font-size="13" fill="#2563eb" font-weight="bold">▷ 1:10 锥度</text>
    <text x="130" y="160" text-anchor="middle" font-size="10.5" fill="#334155">锥度=(D−d)/L，直径差比长度</text>
    <text x="130" y="177" text-anchor="middle" font-size="10.5" fill="#334155">符号尖端指向小端，用于圆锥</text>
    <!-- 斜度 -->
    <g stroke="#ea580c" fill="none" stroke-width="2.2">
      <path d="M360 130 L520 95 L520 135 Z"/>
      <line x1="360" y1="135" x2="520" y2="135" stroke-dasharray="4 3"/>
    </g>
    <text x="440" y="80" text-anchor="middle" font-size="13" fill="#ea580c" font-weight="bold">∠ 1:10 斜度</text>
    <text x="440" y="160" text-anchor="middle" font-size="10.5" fill="#334155">斜度=高度差/水平长=tanα</text>
    <text x="440" y="177" text-anchor="middle" font-size="10.5" fill="#334155">符号斜线方向同斜面，用于平面</text>
    <rect x="30" y="198" width="580" height="38" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="45" y="216" font-size="10.5" fill="#334155">拔模角（脱模斜度）0.5°~3° 是塑胶/橡胶件沿脱模方向的斜度，无专用符号，写度数即可。</text>
    <text x="45" y="231" font-size="10.5" fill="#64748b">二次元测锥度：量两侧轮廓夹角，锥度=2·tan(半角)；测斜度：量斜面与基准夹角取tan。</text>
  </svg>`,

  /* 螺纹族 */
  'thread-family': `
  <svg viewBox="0 0 700 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <text x="350" y="24" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">常用螺纹族对照</text>
    <g font-size="12" fill="#334155">
      <text x="30" y="55" font-weight="bold" fill="#9a3412">代号</text>
      <text x="130" y="55" font-weight="bold" fill="#9a3412">名称</text>
      <text x="300" y="55" font-weight="bold" fill="#9a3412">牙型/特点</text>
      <text x="520" y="55" font-weight="bold" fill="#9a3412">示例</text>
      <line x1="25" y1="62" x2="675" y2="62" stroke="#cbd5e1"/>
      <text x="30" y="88" fill="#2563eb" font-weight="bold">M</text>
      <text x="130" y="88">公制普通螺纹</text><text x="300" y="88">60°，最常用，粗牙不写螺距</text><text x="520" y="88">M20×1.5-6g</text>
      <text x="30" y="118" fill="#2563eb" font-weight="bold">G</text>
      <text x="130" y="118">非密封圆柱管螺纹</text><text x="300" y="118">55°，内外圆柱，G1/2是通径代号</text><text x="520" y="118">G1/2</text>
      <text x="30" y="148" fill="#2563eb" font-weight="bold">R/Rc/Rp</text>
      <text x="130" y="148">密封管螺纹</text><text x="300" y="148">R外锥/Rc内锥/Rp内圆柱</text><text x="520" y="148">Rc1/2</text>
      <text x="30" y="178" fill="#2563eb" font-weight="bold">Tr</text>
      <text x="130" y="178">梯形螺纹</text><text x="300" y="178">30°，传动用（丝杠）</text><text x="520" y="178">Tr20×4</text>
      <text x="30" y="208" fill="#2563eb" font-weight="bold">LH</text>
      <text x="130" y="208">左旋标记</text><text x="300" y="208">右旋默认不标，左旋必写LH</text><text x="520" y="208">M20-LH</text>
    </g>
    <text x="350" y="222" text-anchor="middle" font-size="10" fill="#64748b">大写公差带=内螺纹(孔)，小写=外螺纹(轴)；螺纹合格判定主要靠螺纹量规(通端过/止端不过)</text>
  </svg>`,

  /* 公差配合带示意 */
  'fit-band': `
  <svg viewBox="0 0 700 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
    <text x="350" y="24" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">公差带与配合（H7/g6 示例）</text>
    <!-- 零线 -->
    <line x1="60" y1="120" x2="640" y2="120" stroke="#1e293b" stroke-width="1.5"/>
    <text x="64" y="116" font-size="10" fill="#64748b">零线 0</text>
    <!-- 孔公差带 H7 (在零线上方) -->
    <rect x="150" y="92" width="90" height="28" fill="rgba(37,99,235,.15)" stroke="#2563eb" stroke-width="2"/>
    <text x="195" y="84" text-anchor="middle" font-size="12" fill="#2563eb" font-weight="bold">孔 H7</text>
    <text x="195" y="112" text-anchor="middle" font-size="10" fill="#2563eb">下偏差=0</text>
    <!-- 轴公差带 g6 (在零线下方) -->
    <rect x="270" y="120" width="90" height="26" fill="rgba(219,39,119,.15)" stroke="#db2777" stroke-width="2"/>
    <text x="315" y="160" text-anchor="middle" font-size="12" fill="#db2777" font-weight="bold">轴 g6</text>
    <!-- 间隙标注 -->
    <line x1="240" y1="92" x2="270" y2="92" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="255" y="82" text-anchor="middle" font-size="10" fill="#16a34a">间隙</text>
    <text x="400" y="90" font-size="11" fill="#334155">孔尺寸 − 轴尺寸 ＞ 0 → 间隙配合</text>
    <text x="400" y="112" font-size="11" fill="#334155">H7/k6 → 过渡配合　H7/s6 → 过盈配合</text>
    <text x="400" y="134" font-size="11" fill="#334155">大写=孔，小写=轴；分子孔/分母轴</text>
    <!-- 修正符号 -->
    <rect x="60" y="185" width="580" height="58" rx="8" fill="#faf5ff" stroke="#7e22ce"/>
    <text x="75" y="205" font-size="11" fill="#7e22ce" font-weight="bold">形位公差后的修正符号</text>
    <text x="75" y="223" font-size="10.5" fill="#334155">⒨最大实体(补偿形位公差)　⒧最小实体(控薄壁)　Ⓟ延伸公差带(螺栓孔)</text>
    <text x="75" y="238" font-size="10.5" fill="#334155">Ⓕ自由状态(橡胶/薄壁件不夹紧验收)　Ⓔ包容要求　⒯相切平面</text>
  </svg>`

});
