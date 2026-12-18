/* ===== 标注截图识别引擎（纯前端 · 离线可用） =====
 * 策略：优先级互斥判断 —— 先识别"形位公差框格"这种结构特征，再是括号、直径符号，最后文本类公差。
 * 每类给出大类判断 + 有区分度的候选排序。属于辅助识别，返回候选供用户确认。
 */

const RECOGNIZER = (() => {
  function preprocess(img) {
    const max = 260;
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently:true });
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    const d = ctx.getImageData(0, 0, w, h).data;
    const gray = new Uint8Array(w * h);
    let sum = 0;
    for (let i = 0; i < w * h; i++) {
      gray[i] = d[i*4]*0.299 + d[i*4+1]*0.587 + d[i*4+2]*0.114;
      sum += gray[i];
    }
    const avg = sum / (w * h);
    const thr = Math.max(70, Math.min(210, avg * 0.9));
    const bin = new Uint8Array(w * h);
    let dark = 0;
    for (let i = 0; i < w * h; i++) { bin[i] = gray[i] < thr ? 1 : 0; if (bin[i]) dark++; }
    return { w, h, bin, gray, darkRatio: dark / (w*h) };
  }

  // 检测规整的形位公差框格：上下两条长横线 + 中间贯穿的竖线
  function detectFrame({ w, h, bin }) {
    const rows = [];
    for (let y = 0; y < h; y++) {
      let maxRun = 0, cur = 0;
      for (let x = 0; x < w; x++) {
        if (bin[y*w+x]) { cur++; if (cur > maxRun) maxRun = cur; }
        else cur = 0;
      }
      rows.push(maxRun);
    }
    const need = Math.max(45, w * 0.4);
    const longRows = rows.map((r,y) => ({ y, r })).filter(o => o.r >= need);
    for (let i = 0; i < longRows.length; i++) {
      for (let j = i + 1; j < longRows.length; j++) {
        const gap = longRows[j].y - longRows[i].y;
        if (gap < 14 || gap > 100) continue;
        const top = longRows[i].y, bot = longRows[j].y;
        let vlines = 0;
        for (let x = 0; x < w; x++) {
          let dark = 0;
          for (let y = top; y <= bot; y++) if (bin[y*w+x]) dark++;
          if (dark >= gap * 0.82) vlines++;
        }
        if (vlines >= 2) return { cells: vlines - 1, height: gap };
      }
    }
    return null;
  }

  // 检测左右成对的括号弧（参考尺寸）
  function detectBracket({ w, h, bin }) {
    const leftZone = w * 0.3, rightZone = w * 0.7;
    let leftArc = 0, rightArc = 0;
    for (let y = Math.round(h*0.15); y < Math.round(h*0.85); y++) {
      for (let x = 0; x < w; x++) {
        if (!bin[y*w+x]) continue;
        if (x < leftZone) leftArc++;
        if (x > rightZone) rightArc++;
      }
    }
    // 中间区域有内容（数字），两侧有弧
    let mid = 0;
    for (let y = 0; y < h; y++) for (let x = Math.round(w*0.3); x < Math.round(w*0.7); x++) if (bin[y*w+x]) mid++;
    return leftArc > 12 && rightArc > 12 && mid > 20;
  }

  // 检测接近正圆的环形（⌀符号 / 圆）
  function detectCircle({ w, h, bin }) {
    // 计算所有黑点到图像中心的分布，判断是否存在大环形
    const cx = w/2, cy = h/2;
    let onRing = 0, ringTotal = 0;
    const R = Math.min(w, h) * 0.32;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dist = Math.hypot(x-cx, y-cy);
      if (Math.abs(dist - R) < R*0.28) { ringTotal++; if (bin[y*w+x]) onRing++; }
    }
    const ringRatio = ringTotal ? onRing / ringTotal : 0;
    // 中心应相对空（环形）
    let centerDark = 0, centerTotal = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (Math.hypot(x-cx, y-cy) < R*0.5) { centerTotal++; if (bin[y*w+x]) centerDark++; }
    }
    const centerRatio = centerTotal ? centerDark / centerTotal : 1;
    return ringRatio > 0.32 && centerRatio < 0.5 && R > 14;
  }

  function recognize(img) {
    const proc = preprocess(img);
    const frame = detectFrame(proc);
    const bracket = detectBracket(proc);
    const circle = detectCircle(proc);
    const { w, h, bin } = proc;

    // 十字/± 检测（严格：中心竖线 + 左右对称横线）
    let pmScore = 0;
    for (let y = 3; y < h-3; y++) for (let x = 3; x < w-3; x++) {
      if (!bin[y*w+x]) continue;
      if (bin[(y-2)*w+x] && bin[(y+2)*w+x] && bin[y*w+x-2] && bin[y*w+x+2]) pmScore++;
    }
    const hasPm = pmScore >= 2;

    // 判定大类（互斥，按优先级）
    let primary, label, detail;
    if (frame) {
      primary = 'gdt'; label = '形位公差框格';
      detail = `检测到 ${frame.cells} 格公差框格（上下长横线+竖分隔线）`;
    } else if (bracket) {
      primary = 'ref'; label = '括号参考尺寸';
      detail = '检测到左右括号弧，中间包裹数字';
    } else if (circle && hasPm) {
      primary = 'pos'; label = '位置度/直径符号';
      detail = '检测到圆形符号（⌀/位置度特征）';
    } else if (circle) {
      primary = 'circle'; label = '圆/直径类';
      detail = '检测到接近正圆的环形轮廓';
    } else if (hasPm) {
      primary = 'tolerance'; label = '对称公差 ±';
      detail = '检测到 ± 符号（十字结构）';
    } else {
      primary = 'text'; label = '尺寸/公差文本';
      detail = '检测到尺寸数字文本';
    }

    // 按大类给候选打分（有区分度）
    const scored = KB.map(k => {
      let score = 0, reason = '';
      if (primary === 'gdt') {
        if (k.cat === 'gdt') { score = 88; reason = '形位公差类'; }
        else score = 22;
      } else if (primary === 'ref') {
        if (k.id === 'tol_ref') { score = 96; reason = '括号=参考尺寸'; }
        else score = 20;
      } else if (primary === 'pos') {
        if (k.id === 'gdt_position') { score = 92; reason = '位置度符号⌀'; }
        else if (['sym_diameter','gdt_concentric','gdt_roundness'].includes(k.id)) { score = 70; }
        else score = 20;
      } else if (primary === 'circle') {
        if (k.id === 'sym_diameter') { score = 88; reason = '直径符号'; }
        else if (['tol_unequal','gdt_roundness','gdt_concentric','sym_radius'].includes(k.id)) { score = 60; }
        else score = 18;
      } else if (primary === 'tolerance') {
        if (k.id === 'tol_pm') { score = 92; reason = '±符号'; }
        else if (['tol_unequal','tol_limit','sym_chamfer'].includes(k.id)) { score = 58; }
        else if (k.cat === 'tolerance') { score = 45; }
        else score = 15;
      } else { // text —— 文本/符号类：按类别区分，兼顾新增国标符号
        if (k.cat === 'tolerance' || k.cat === 'fit') { score = 68; reason = '尺寸公差/配合写法'; }
        else if (k.cat === 'thread') { score = 62; reason = '螺纹与结构标注'; }
        else if (k.cat === 'gdt') { score = 58; reason = '形位公差符号'; }
        else if (k.cat === 'surface') { score = 55; reason = '表面结构符号'; }
        else if (k.cat === 'sym') { score = 52; reason = '尺寸符号'; }
        else if (k.cat === 'weld') { score = 50; reason = '焊接符号'; }
        else if (k.cat === 'industry') { score = 46; reason = '行业写法'; }
        else if (k.cat === 'drawing') { score = 44; reason = '图纸要素'; }
        else score = 18;
      }
      return { kb:k, score, reason };
    });
    scored.sort((a,b) => b.score - a.score);
    const candidates = scored.slice(0, 6);
    return { candidates, label, detail, primary };
  }

  return { recognize };
})();
