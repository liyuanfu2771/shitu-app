/* ===== 图纸识图宝典 · 应用主逻辑 ===== */
const $ = (id) => document.getElementById(id);

/* ---------- 本地存储 ---------- */
const STORE_KEY = 'shitu_bao_dian_v1';
function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return Object.assign({ read: {}, scores: {}, wrongs: [] }, JSON.parse(raw));
  } catch (e) { /* ignore */ }
  return { read: {}, scores: {}, wrongs: [] };
}
function saveStore() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(STORE)); } catch (e) { /* ignore */ }
}
let STORE = loadStore();
let quizState = null;
let deferredPrompt = null;

const TOTAL_LESSONS = COURSE.modules.reduce((s, m) => s + m.lessons.length, 0);
function readCount() { return Object.keys(STORE.read).filter(k => STORE.read[k]).length; }
function scoreList() { return Object.values(STORE.scores); }
function avgScore() {
  const list = scoreList();
  if (!list.length) return 0;
  return Math.round(list.reduce((s, r) => s + r.pct, 0) / list.length);
}
function moduleReadCount(m) { return m.lessons.filter(l => STORE.read[l.id]).length; }

/* ---------- 工具 ---------- */
function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function highlight(text, kw) {
  if (!kw) return esc(text);
  const safe = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return esc(text).replace(new RegExp('(' + safe + ')', 'gi'), '<mark class="hit-mark">$1</mark>');
}
function go(hash) { location.hash = hash; }
function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

/* ---------- 路由 ---------- */
function parseHash() {
  const h = decodeURIComponent(location.hash.replace(/^#/, '')) || 'home';
  const parts = h.split('/');
  let page = parts[0];
  if (page === 'lesson') page = 'article'; // 兼容链接中的 #lesson 写法
  return { page, arg: parts[1], arg2: parts[2] };
}

function route() {
  const { page, arg, arg2 } = parseHash();
  const valid = ['home','course','chapters','article','quiz','result','me','quizhub','recognize'];
  const target = valid.includes(page) ? page : 'home';

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  $('page-' + target).classList.add('active');

  // 顶部栏 & 导航状态
  const barTitle = $('barTitle'), barSub = $('barSub'), backBtn = $('backBtn'), barLogo = $('barLogo');
  const showBack = !['home','course','me','quizhub','recognize'].includes(target);
  backBtn.style.display = showBack ? 'block' : 'none';
  barLogo.style.display = showBack ? 'none' : 'grid';

  const tabMap = { home:'home', course:'course', chapters:'course', article:'course', quiz:'quiz', result:'quiz', quizhub:'quiz', me:'me', recognize:'recognize' };
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tabMap[target]));

  switch (target) {
    case 'home':
      barTitle.textContent = '图纸识图宝典'; barSub.textContent = '从零看懂制造业零件图纸';
      renderHome(); break;
    case 'course':
      barTitle.textContent = '全部课程'; barSub.textContent = `${COURSE.modules.length} 大模块 · ${TOTAL_LESSONS} 节课`;
      renderCourse(); break;
    case 'chapters':
      barTitle.textContent = MODULE_MAP[arg]?.title || '课程'; barSub.textContent = MODULE_MAP[arg]?.desc || '';
      renderChapters(arg); break;
    case 'article':
      barTitle.textContent = MODULE_MAP[arg]?.lessons?.find(l => l.id === arg2)?.title || '课程内容';
      barSub.textContent = MODULE_MAP[arg]?.title || '';
      renderArticle(arg, arg2); break;
    case 'quizhub':
      barTitle.textContent = '测验中心'; barSub.textContent = '检验学习成果';
      renderQuizHub(); break;
    case 'quiz':
      barTitle.textContent = '随堂测验'; barSub.textContent = '仔细阅读题目再作答';
      if (!quizState || quizState.moduleId !== arg) initQuiz(arg);
      renderQuestion(); break;
    case 'result':
      barTitle.textContent = '测验结果'; barSub.textContent = '看看掌握了多少';
      renderResult(arg); break;
    case 'me':
      barTitle.textContent = '我的学习'; barSub.textContent = '学习进度与成绩记录';
      renderMe(); break;
    case 'recognize':
      barTitle.textContent = '标注识别器'; barSub.textContent = '截图识别 · 测量方法 · 二次元测法';
      renderRecBrowse(); break;
  }
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

/* ---------- 首页 ---------- */
function renderHome() {
  $('statLessons').textContent = readCount();
  $('statQuizzes').textContent = scoreList().length;
  $('statAvg').textContent = avgScore() || '0';

  $('homeModules').innerHTML = COURSE.modules.map(m => {
    const done = moduleReadCount(m);
    const pct = Math.round(done / m.lessons.length * 100);
    return `<div class="card card-tappable module-card" onclick="go('#chapters/${m.id}')">
      <div class="module-ico" style="background:linear-gradient(135deg,${m.color},${m.color}bb)">${m.icon}</div>
      <div class="module-meta">
        <h3>${m.title}</h3>
        <p>${m.desc}</p>
        <div style="display:flex;align-items:center">
          <div class="progress-track" style="flex:1;margin-top:8px"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span class="pct">${done}/${m.lessons.length}</span>
        </div>
      </div>
      <span style="color:var(--ink-3)">›</span>
    </div>`;
  }).join('');

  // iOS 安装提示
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  if (!isStandalone()) {
    if (isIOS) {
      $('installTip').classList.add('show');
      $('installTip').querySelector('p').textContent = '点击底部「分享」按钮 → 选择「添加到主屏幕」，即可全屏使用并离线学习。';
      $('installBtn').style.display = 'none';
    } else if (deferredPrompt) {
      $('installTip').classList.add('show');
    }
  }
}

/* ---------- 课程页（含搜索） ---------- */
function renderCourse() {
  const kw = ($('searchInput')?.value || '').trim();
  let html = '';
  let hits = 0;
  COURSE.modules.forEach(m => {
    const modMatch = !kw || (m.title + m.desc).toLowerCase().includes(kw.toLowerCase());
    const lessons = kw ? m.lessons.filter(l => (l.title + l.desc).toLowerCase().includes(kw.toLowerCase()) || modMatch) : m.lessons;
    if (!lessons.length) return;
    hits += lessons.length;
    const done = moduleReadCount(m);
    html += `<div class="card" style="margin-bottom:14px">
      <div class="module-card" onclick="go('#chapters/${m.id}')" style="cursor:pointer">
        <div class="module-ico" style="background:linear-gradient(135deg,${m.color},${m.color}bb)">${m.icon}</div>
        <div class="module-meta">
          <h3>${highlight(m.title, kw)}</h3>
          <p>${highlight(m.desc, kw)}</p>
          <div style="font-size:.74rem;color:var(--ink-3);margin-top:6px">已学 ${done}/${m.lessons.length} 节</div>
        </div>
        <span style="color:var(--ink-3)">›</span>
      </div>
      <div style="border-top:1px solid var(--line);margin-top:12px;padding-top:4px">
        ${lessons.map((l,i) => `<div class="chapter-item" onclick="go('#lesson/${m.id}/${l.id}')" style="padding:10px 2px">
          <div class="chap-num ${STORE.read[l.id] ? 'done' : ''}">${STORE.read[l.id] ? '✓' : i+1}</div>
          <div class="chapter-info"><h4>${highlight(l.title, kw)}</h4><p>${highlight(l.desc, kw)}</p></div>
          <span class="chapter-arrow">›</span>
        </div>`).join('')}
      </div>
    </div>`;
  });
  if (!hits) html = `<div class="empty"><div class="ic">🔍</div><p>没有找到"${esc(kw)}"相关内容<br>换个关键词试试，如"公差"、"卡尺"、"建坐标"</p></div>`;
  $('courseList').innerHTML = html;
}

/* ---------- 章节列表页 ---------- */
function renderChapters(moduleId) {
  const m = MODULE_MAP[moduleId];
  if (!m) { go('#home'); return; }
  const done = moduleReadCount(m);
  $('chapterModuleInfo').innerHTML = `
    <div style="display:flex;gap:14px;align-items:center">
      <div class="module-ico" style="background:linear-gradient(135deg,${m.color},${m.color}bb)">${m.icon}</div>
      <div style="flex:1"><h3 style="font-size:1rem">${m.title}</h3><p style="font-size:.8rem;color:var(--ink-3)">${m.desc}</p>
      <div style="display:flex;align-items:center;margin-top:8px"><div class="progress-track" style="flex:1"><div class="progress-fill" style="width:${Math.round(done/m.lessons.length*100)}%"></div></div><span class="pct">${done}/${m.lessons.length}</span></div></div>
    </div>`;
  $('chapterList').innerHTML = `<div class="card">${m.lessons.map((l,i) => `
    <div class="chapter-item" onclick="go('#lesson/${m.id}/${l.id}')">
      <div class="chap-num ${STORE.read[l.id] ? 'done' : ''}">${STORE.read[l.id] ? '✓' : i+1}</div>
      <div class="chapter-info"><h4>${l.title}</h4><p>${l.desc}</p></div>
      <span class="chapter-arrow">›</span>
    </div>`).join('')}</div>`;
  const rec = STORE.scores[moduleId];
  $('chapterQuizDesc').textContent = rec ? `最佳成绩 ${rec.score}/${rec.total}（${rec.pct}分）· 点击重测` : '学完后来测一测掌握程度';
  $('chapterQuizCta').onclick = () => { quizState = null; go('#quiz/' + moduleId); };
}

/* ---------- 知识文章页 ---------- */
function renderBlock(b) {
  switch (b.t) {
    case 'p': return `<p>${b.text}</p>`;
    case 'h': return `<h3>${b.text}</h3>`;
    case 'ul': return `<ul>${b.items.map(i => `<li>${i}</li>`).join('')}</ul>`;
    case 'ol': return `<ol>${b.items.map(i => `<li>${i}</li>`).join('')}</ol>`;
    case 'note': {
      const icons = { tip:'💡', warn:'⚠️', key:'🔑' };
      return `<div class="note ${b.kind}"><span class="ic">${icons[b.kind] || '💡'}</span><div>${b.text}</div></div>`;
    }
    case 'svg': return `<figure class="figure${b.wide ? ' wide' : ''}">${SVGS[b.name] || ''}<figcaption>${b.caption || ''}</figcaption></figure>`;
    case 'table': return `<div class="table-wrap"><table><thead><tr>${b.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'symbols': return `<div class="sym-grid">${b.items.map(s => `<div class="sym-cell"><div class="glyph">${s.glyph}</div><div class="name">${s.name}</div><div class="desc">${s.desc}</div></div>`).join('')}</div>`;
    case 'symgroup': return `<div class="sym-group-title">${b.title}</div><div class="sym-grid">${b.items.map(s => `<div class="sym-cell"><div class="glyph">${s.glyph}</div><div class="name">${s.name}</div><div class="desc">${s.desc}</div></div>`).join('')}</div>`;
    case 'card': return `<div class="note-card"><span class="code">${b.code}</span><div class="read">读作：${b.read}</div>${b.text ? `<div style="margin-top:6px">${b.text}</div>` : ''}</div>`;
    case 'steps': return `<div class="steps">${b.items.map((s, i) => `<div class="step"><div class="n">${i+1}</div><div class="body"><b>${s.title}</b><p>${s.text}</p></div></div>`).join('')}</div>`;
    default: return '';
  }
}

function renderArticle(moduleId, lessonId) {
  const m = MODULE_MAP[moduleId];
  const lesson = m?.lessons.find(l => l.id === lessonId);
  if (!lesson) { go('#home'); return; }
  $('articleBody').innerHTML = `<h2>${lesson.title}</h2><div class="lead">${m.title} · ${lesson.desc}</div>` + lesson.blocks.map(renderBlock).join('');

  // 标记已读
  if (!STORE.read[lessonId]) { STORE.read[lessonId] = true; saveStore(); }

  const idx = m.lessons.findIndex(l => l.id === lessonId);
  const next = m.lessons[idx + 1];
  const btn = $('nextLessonBtn');
  if (next) {
    btn.style.display = 'block';
    btn.textContent = `下一课：${next.title} →`;
    btn.onclick = () => go(`#lesson/${moduleId}/${next.id}`);
  } else {
    btn.style.display = 'block';
    btn.textContent = '🎯 完成本章，去测验 →';
    btn.onclick = () => { quizState = null; go('#quiz/' + moduleId); };
  }
}
function goNextLesson() { /* onclick 动态绑定 */ }

/* ---------- 测验中心 ---------- */
function renderQuizHub() {
  let html = `<div class="card" style="background:linear-gradient(135deg,#fef3c7,#fff7ed);border:1px solid #fde68a">
    <h3 style="font-size:1rem;color:#92400e">📝 章节测验</h3>
    <p style="font-size:.82rem;color:#92400e;margin-top:4px">每章 5~8 道题，答完立即看解析。成绩自动记录，错题归入错题本。</p>
  </div>`;
  COURSE.modules.forEach(m => {
    const rec = STORE.scores[m.id];
    html += `<div class="card card-tappable" style="display:flex;align-items:center;gap:12px" onclick="quizState=null;go('#quiz/${m.id}')">
      <div class="module-ico" style="width:44px;height:44px;font-size:1.2rem;background:${m.color}">${m.icon}</div>
      <div style="flex:1"><h4 style="font-size:.94rem">${m.title} · 测验</h4><p style="font-size:.76rem;color:var(--ink-3)">${QUIZZES[m.id]?.length || 0} 道题${rec ? ` · 最佳 ${rec.pct}分` : ' · 未测试'}</p></div>
      ${rec ? `<span class="tag ${rec.pct>=80?'green':rec.pct>=60?'blue':'orange'}">${rec.pct}分</span>` : '<span style="color:var(--ink-3)">›</span>'}
    </div>`;
  });
  const fr = STORE.scores.final;
  html += `<div class="card card-tappable" style="display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#ede9fe,#f5f3ff);border:1px solid #ddd6fe" onclick="quizState=null;go('#quiz/final')">
    <div class="module-ico" style="width:44px;height:44px;font-size:1.2rem;background:#7c3aed">🏆</div>
    <div style="flex:1"><h4 style="font-size:.94rem">综合测验</h4><p style="font-size:.76rem;color:var(--ink-3)">${FINAL_QUIZ.length} 道题 · 覆盖全部知识点${fr ? ` · 最佳 ${fr.pct}分` : ''}</p></div>
    <span style="color:var(--ink-3)">›</span>
  </div>`;
  $('quizhubList').innerHTML = html;
}

/* ---------- 测验流程 ---------- */
function initQuiz(moduleId) {
  const isFinal = moduleId === 'final';
  const questions = isFinal ? FINAL_QUIZ : QUIZZES[moduleId];
  if (!questions) { go('#quizhub'); return; }
  quizState = {
    moduleId,
    title: isFinal ? '综合测验' : (MODULE_MAP[moduleId]?.title || '章节测验') + ' · 测验',
    questions, idx: 0, answered: false, correct: 0, wrong: []
  };
}
function renderQuestion() {
  if (!quizState) { go('#quizhub'); return; }
  const st = quizState, q = st.questions[st.idx];
  $('qCounter').textContent = `第 ${st.idx + 1} / ${st.questions.length} 题`;
  $('qModuleName').textContent = st.title;
  $('qProgress').style.width = (st.idx / st.questions.length * 100) + '%';
  const judge = q.type === 'judge';
  $('qCard').innerHTML = `
    <div class="q-type"><span class="tag ${judge ? 'orange' : 'blue'}">${judge ? '判断题' : '单选题'}</span></div>
    <div class="q-text">${q.q}</div>
    <div class="q-options">
      ${q.opts.map((o, i) => `<div class="opt" data-i="${i}" onclick="pickOption(${i})">
        <span class="key">${judge ? (i === 0 ? '✓' : '✗') : 'ABCD'[i]}</span><span>${o}</span></div>`).join('')}
    </div>
    <div class="explain" id="explainBox"></div>
    <button class="btn-next" id="nextQBtn" onclick="nextQuestion()">${st.idx === st.questions.length - 1 ? '查看结果 →' : '下一题 →'}</button>`;
}
function pickOption(i) {
  const st = quizState;
  if (!st || st.answered) return;
  st.answered = true;
  const q = st.questions[st.idx];
  const correct = i === q.a;
  if (correct) st.correct++; else st.wrong.push(Object.assign({}, q, { module: st.moduleId, picked: i }));

  document.querySelectorAll('.opt').forEach((el, idx) => {
    el.classList.add('disabled');
    if (idx === q.a) el.classList.add('correct');
    else if (idx === i) el.classList.add('wrong');
  });
  const box = $('explainBox');
  box.className = 'explain show ' + (correct ? 'right' : 'miss');
  box.innerHTML = `<b>${correct ? '✅ 回答正确' : '❌ 回答错误'}</b><br>正确答案：${'ABCD'[q.a]}. ${q.opts[q.a]}<br><br><b>解析：</b>${q.ex}`;
  $('nextQBtn').classList.add('show');
}
function nextQuestion() {
  const st = quizState;
  if (!st) return;
  if (st.idx < st.questions.length - 1) {
    st.idx++; st.answered = false; renderQuestion(); window.scrollTo(0, 0);
  } else finishQuiz();
}
function finishQuiz() {
  const st = quizState;
  const pct = Math.round(st.correct / st.questions.length * 100);
  STORE.scores[st.moduleId] = { score: st.correct, total: st.questions.length, pct, date: Date.now() };
  // 本轮答对的题移出错题本
  st.questions.forEach(q => {
    if (!st.wrong.some(w => w.q === q.q)) STORE.wrongs = STORE.wrongs.filter(x => x.q !== q.q);
  });
  st.wrong.forEach(w => { if (!STORE.wrongs.some(x => x.q === w.q)) STORE.wrongs.push(w); });
  saveStore();
  go('#result/' + st.moduleId);
}

/* ---------- 结果页 ---------- */
function renderResult(moduleId) {
  const rec = STORE.scores[moduleId];
  if (!rec) { go('#quizhub'); return; }
  const title = moduleId === 'final' ? '综合测验' : (MODULE_MAP[moduleId]?.title || '') + ' · 章节测验';
  $('resultCard').innerHTML = `
    <div class="score-ring" style="--p:${rec.pct}"><div class="val">${rec.pct}<small>%</small></div></div>
    <h2>${rec.pct >= 80 ? '🎉 表现优秀！' : rec.pct >= 60 ? '👍 继续加油' : '💪 需要多复习'}</h2>
    <p>${title} · 答对 ${rec.score} / ${rec.total} 题<br>${new Date(rec.date).toLocaleString('zh-CN')}</p>`;

  const wrongs = (quizState && quizState.moduleId === moduleId) ? quizState.wrong : STORE.wrongs.filter(w => w.module === moduleId);
  $('wrongList').innerHTML = wrongs.length
    ? `<div class="sec-title">本次错题解析</div>` + wrongs.map(w => `<div class="card" style="border-left:4px solid var(--err)">
        <div style="font-size:.88rem;font-weight:600">${w.q}</div>
        <div style="font-size:.82rem;color:var(--ok);margin-top:6px">✅ 正确答案：${'ABCD'[w.a]}. ${w.opts[w.a]}</div>
        <div style="font-size:.82rem;color:var(--err);margin-top:3px">❌ 你的选择：${'ABCD'[w.picked]}. ${w.opts[w.picked]}</div>
        <div style="font-size:.8rem;color:var(--ink-3);margin-top:8px;background:var(--bg);padding:10px;border-radius:8px">${w.ex}</div>
      </div>`).join('')
    : `<div class="card" style="text-align:center;color:var(--ok);font-size:.9rem">🎉 全部答对，没有错题！</div>`;

  $('retryBtn').onclick = () => { quizState = null; go('#quiz/' + moduleId); };
}

/* ---------- 标注识别器 ---------- */
function onRecFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      $('recImg').src = img.src;
      $('recPreview').style.display = 'block';
      $('recUpload').style.display = 'none';
      $('recResult').innerHTML = '<div class="rec-loading">🔍 正在分析图形特征…</div>';
      // 让浏览器先渲染 loading
      setTimeout(() => {
        try {
          const res = RECOGNIZER.recognize(img);
          renderRecResult(res);
        } catch (err) {
          $('recResult').innerHTML = '<div class="empty"><div class="ic">😕</div><p>这张图没识别出来，试试按名称查找，或截得更清晰一些。</p></div>';
        }
      }, 60);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function renderRecResult(res) {
  const { candidates, label, detail } = res;
  if (!candidates.length) {
    $('recResult').innerHTML = `<div class="rec-noresult">
      <b>没匹配到明显特征</b>
      <p>建议：把标注部分截得更大更清晰，或直接用下方"按名称查找"。</p>
    </div>`;
    return;
  }
  let html = `<div class="rec-detected"><span class="ic">🧠</span><div><b>判断为：${esc(label)}</b><p>${esc(detail)}</p></div></div>`;
  html += '<div class="rec-hint">这是智能初筛，请点选与截图最相符的一条，查看完整测量方法 ↓</div>';
  candidates.forEach((c, i) => {
    const pct = Math.round(c.score);
    const cat = KB_CATEGORIES.find(x => x.id === c.kb.cat);
    html += `<div class="rec-candidate" onclick="showKbDetail('${c.kb.id}')">
      <div class="rec-cand-top">
        <span class="rec-rank">${i+1}</span>
        <div style="flex:1">
          <div class="rec-cand-name">${c.kb.glyph} ${c.kb.name}</div>
          <div class="rec-cand-code">${esc(c.kb.code)}</div>
        </div>
        <span class="rec-match" style="background:${cat?.color||'#64748b'}">${pct}%</span>
      </div>
      <div class="rec-cand-read">${esc(c.kb.meaning.slice(0, 46))}…</div>
    </div>`;
  });
  $('recResult').innerHTML = html;
}

function kbDetailHtml(k) {
  const cat = KB_CATEGORIES.find(x => x.id === k.cat);
  return `<div class="kb-detail">
    <div class="kb-detail-head" style="border-left:4px solid ${cat?.color||'#64748b'}">
      <div class="kb-glyph" style="color:${cat?.color||'#64748b'}">${k.glyph}</div>
      <div><h3>${k.name}</h3><div class="kb-code">${esc(k.code)}</div></div>
    </div>
    <div class="kb-section"><div class="kb-label">📖 含义</div><div class="kb-text">${k.meaning}</div></div>
    <div class="kb-section"><div class="kb-label">🗣️ 怎么读</div><div class="kb-text">${k.read}</div></div>
    <div class="kb-section"><div class="kb-label">📏 通用测量方法</div><div class="kb-text">${k.measure}</div></div>
    <div class="kb-section vmm"><div class="kb-label">🔬 二次元怎么测</div><div class="kb-text">${k.vmm}</div></div>
    <button class="btn btn-ghost kb-back" onclick="backToRecResult()">‹ 返回识别结果</button>
  </div>`;
}

function showKbDetail(id) {
  const k = kbById(id);
  if (!k) return;
  $('recResult').innerHTML = kbDetailHtml(k);
  $('recResult').scrollIntoView({ behavior:'smooth', block:'start' });
}
function backToRecResult() { location.hash = ''; location.hash = '#recognize'; }

function renderRecBrowse() {
  const kw = ($('recSearch')?.value || '').trim().toLowerCase();
  let list = KB;
  if (kw) {
    list = KB.filter(k => (k.name + k.code + k.meaning + k.glyph + (k.detect||[]).join('')).toLowerCase().includes(kw));
  }
  let html = '';
  if (!kw) {
    // 无关键词时按分类分组展示全部
    KB_CATEGORIES.forEach(cat => {
      const items = KB.filter(k => k.cat === cat.id);
      html += `<div class="rec-cat-title" style="color:${cat.color}">${cat.name} <span>${cat.desc}</span></div>`;
      html += '<div class="rec-browse-grid">' + items.map(k =>
        `<div class="rec-browse-item" onclick="showKbFromBrowse('${k.id}')">
          <div class="rbi-glyph" style="background:${cat.color}1a;color:${cat.color}">${k.glyph}</div>
          <div class="rbi-name">${k.name}</div>
          <div class="rbi-code">${esc(k.code)}</div>
        </div>`).join('') + '</div>';
    });
  } else {
    if (!list.length) {
      html = `<div class="empty"><div class="ic">🔍</div><p>没找到"${esc(kw)}"相关标注<br>试试"位置度""公差""沉孔""Ra""基准"</p></div>`;
    } else {
      html = `<div class="rec-hint">找到 ${list.length} 条标注</div><div class="rec-browse-grid">` + list.map(k => {
        const cat = KB_CATEGORIES.find(x => x.id === k.cat);
        return `<div class="rec-browse-item" onclick="showKbFromBrowse('${k.id}')">
          <div class="rbi-glyph" style="background:${cat?.color}1a;color:${cat?.color}">${k.glyph}</div>
          <div class="rbi-name">${k.name}</div>
          <div class="rbi-code">${esc(k.code)}</div>
        </div>`;
      }).join('') + '</div>';
    }
  }
  $('recBrowse').innerHTML = html;
}

function showKbFromBrowse(id) {
  const k = kbById(id);
  if (!k) return;
  $('recResult').innerHTML = kbDetailHtml(k);
  $('recResult').scrollIntoView({ behavior:'smooth', block:'start' });
}

/* ---------- 我的 ---------- */
function renderMe() {
  $('meStats').innerHTML = `
    <div class="stat-box"><b>${readCount()}</b><span>已学课程</span></div>
    <div class="stat-box"><b>${scoreList().length}</b><span>完成测验</span></div>
    <div class="stat-box"><b>${avgScore() || 0}</b><span>平均成绩</span></div>`;

  $('meModules').innerHTML = `<div class="card">${COURSE.modules.map(m => {
    const done = moduleReadCount(m);
    const pct = Math.round(done / m.lessons.length * 100);
    const rec = STORE.scores[m.id];
    return `<div class="chapter-item" onclick="go('#chapters/${m.id}')">
      <div class="module-ico" style="width:34px;height:34px;font-size:1rem;border-radius:10px;background:${m.color}">${m.icon}</div>
      <div class="chapter-info"><h4>${m.title}</h4><div class="progress-track" style="margin-top:6px"><div class="progress-fill" style="width:${pct}%"></div></div></div>
      <span style="font-size:.78rem;color:${rec ? 'var(--primary)' : 'var(--ink-3)'};font-weight:700">${rec ? rec.pct + '分' : done + '/' + m.lessons.length}</span>
    </div>`;
  }).join('')}</div>`;

  $('meWrongs').innerHTML = STORE.wrongs.length
    ? STORE.wrongs.slice().reverse().map(w => `<div class="card" style="border-left:4px solid var(--accent)">
        <div style="display:flex;justify-content:space-between;gap:8px"><span class="tag gray">${MODULE_MAP[w.module]?.title || (w.module==='final'?'综合':'')}</span></div>
        <div style="font-size:.88rem;font-weight:600;margin-top:8px">${w.q}</div>
        <div style="font-size:.82rem;color:var(--ok);margin-top:6px">✅ 正确答案：${'ABCD'[w.a]}. ${w.opts[w.a]}</div>
        <div style="font-size:.8rem;color:var(--ink-3);margin-top:8px;background:var(--bg);padding:10px;border-radius:8px">${w.ex}</div>
      </div>`).join('')
    : `<div class="empty"><div class="ic">✨</div><p>错题本还是空的<br>完成测验后，答错的题会自动收进这里</p></div>`;
}

/* ---------- 初始化 ---------- */
function init() {
  route();
  // 安装提示按钮
  $('installBtn').addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') $('installTip').classList.remove('show');
    deferredPrompt = null;
  });
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); deferredPrompt = e;
    if (!isStandalone() && parseHash().page === 'home') $('installTip').classList.add('show');
  });
  // 导出学习记录
  $('exportBtn').addEventListener('click', () => {
    const lines = ['图纸识图宝典 · 学习记录', '导出时间：' + new Date().toLocaleString('zh-CN'), ''];
    lines.push(`已学课程：${readCount()} / ${TOTAL_LESSONS}`);
    lines.push(`完成测验：${scoreList().length}`);
    lines.push(`平均成绩：${avgScore() || 0} 分`, '');
    lines.push('【各模块成绩】');
    COURSE.modules.forEach(m => {
      const r = STORE.scores[m.id];
      lines.push(`${m.title}：${r ? `${r.score}/${r.total}（${r.pct}分）` : '未测试'}`);
    });
    const fr = STORE.scores.final;
    lines.push(`综合测验：${fr ? `${fr.score}/${fr.total}（${fr.pct}分）` : '未测试'}`, '');
    lines.push('【错题本】');
    if (STORE.wrongs.length) STORE.wrongs.forEach((w,i) => {
      lines.push(`${i+1}. ${w.q}`, `   正确答案：${w.opts[w.a]}`, `   解析：${w.ex}`);
    }); else lines.push('暂无错题');
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = '识图学习记录.txt'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  // 清空记录
  $('resetBtn').addEventListener('click', () => {
    if (confirm('确定要清空所有学习进度和成绩吗？此操作不可恢复。')) {
      STORE = { read: {}, scores: {}, wrongs: [] }; saveStore(); quizState = null; renderMe();
    }
  });
  // 注册 Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}
document.addEventListener('DOMContentLoaded', init);
