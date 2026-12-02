/* ============================================================
   刷题引擎：章节 / 随机 / 重点 / 套卷 / 错题 / 收藏 / 每日一练
   客观题自动判分，简答编程题对照参考答案自评
   ============================================================ */
(function () {
  'use strict';
  var RR = window.RR;
  var ALL = [];
  var S = null;          // 当前会话
  var cfg = { mode: 'chapter', chapter: 1, count: 10, set: 'A' };
  var params = new URLSearchParams(location.search);
  var MODES = [
    { id: 'chapter', name: '章节练习', ic: '📚', desc: '按章节逐个击破，适合平时学习' },
    { id: 'random', name: '随机练习', ic: '🎲', desc: '全题库随机抽题，检验综合水平' },
    { id: 'star', name: '重点题', ic: '⭐', desc: '老师标注 ★ 的高频易错题' },
    { id: 'paper', name: '全真模拟', ic: '📄', desc: '5 套期末卷，90 分钟限时' },
    { id: 'wrong', name: '错题本', ic: '🔖', desc: '重做做错的题，做对自动移出' },
    { id: 'fav', name: '收藏夹', ic: '❤️', desc: '你收藏的题目' },
    { id: 'daily', name: '每日一练', ic: '☀️', desc: '每天 10 道随机题，保持手感' }
  ];
  var COUNT_OPTS = [
    { v: 10, label: '10 题' },
    { v: 20, label: '20 题' },
    { v: 30, label: '30 题' },
    { v: 'all', label: '全部' }
  ];
  var SETS = ['A', 'B', 'C', 'D', 'E'];
  var TYPE_ORDER = { choice: 0, fill: 1, short: 2, code: 3 };
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  function $(id) { return document.getElementById(id); }
  function esc(s) { return RR.esc(s); }

  /* ---------------- 题目池 ---------------- */
  function qids(list) { return list.map(function (q) { return q.id; }); }
  function byIds(ids) {
    var map = {};
    ALL.forEach(function (q) { map[q.id] = q; });
    return ids.map(function (id) { return map[id]; }).filter(Boolean);
  }
  function poolSize(mode) {
    if (mode === 'chapter') return ALL.filter(function (q) { return q.chapter === cfg.chapter; }).length;
    if (mode === 'star') return ALL.filter(function (q) { return q.star; }).length;
    if (mode === 'paper') return ALL.filter(function (q) { return q.setLetter === cfg.set; }).length;
    if (mode === 'wrong') return Object.keys(RR.store.get('wrong', {})).length;
    if (mode === 'fav') return Object.keys(RR.store.get('fav', {})).length;
    if (mode === 'daily') return Math.min(10, ALL.length);
    return ALL.length;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function seededShuffle(a, seedStr) {
    var h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    var seed = h >>> 0;
    function rnd() {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    a = a.slice();
    for (var k = a.length - 1; k > 0; k--) {
      var j = Math.floor(rnd() * (k + 1));
      var tmp = a[k]; a[k] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function buildQuestions() {
    var list;
    if (cfg.mode === 'chapter') list = ALL.filter(function (q) { return q.chapter === +cfg.chapter; });
    else if (cfg.mode === 'star') list = ALL.filter(function (q) { return q.star; });
    else if (cfg.mode === 'paper') {
      list = ALL.filter(function (q) { return q.setLetter === cfg.set; });
      list.sort(function (a, b) { return (TYPE_ORDER[a.type] - TYPE_ORDER[b.type]) || a.id.localeCompare(b.id); });
      return list;
    }
    else if (cfg.mode === 'wrong') {
      var w = RR.store.get('wrong', {});
      list = byIds(Object.keys(w)).sort(function (a, b) { return (w[a.id].t || 0) - (w[b.id].t || 0); });
      return list;
    }
    else if (cfg.mode === 'fav') {
      list = byIds(Object.keys(RR.store.get('fav', {})));
      return shuffle(list);
    }
    else if (cfg.mode === 'daily') {
      list = seededShuffle(ALL, RR.todayKey()).slice(0, 10);
      return list;
    }
    else list = ALL.slice();
    if (cfg.mode === 'chapter' || cfg.mode === 'random') list = shuffle(list);
    else list = shuffle(list);
    if (cfg.count !== 'all' && list.length > cfg.count) list = list.slice(0, +cfg.count);
    return list;
  }

  /* ---------------- 设置页 ---------------- */
  function modeCount(m) {
    if (m.id === 'paper') return '5 套卷';
    if (m.id === 'daily') return '10 题 / 天';
    if (m.id === 'wrong') return (RR.stats().wrong) + ' 题';
    if (m.id === 'fav') return (RR.stats().fav) + ' 题';
    if (m.id === 'star') return ALL.filter(function (q) { return q.star; }).length + ' 题';
    return ALL.length + ' 题';
  }
  function renderSetup() {
    var st = RR.stats();
    $('quiz-stats').innerHTML = [
      { k: '题库总数', v: st.total, u: '题', cls: 'brand' },
      { k: '已练过', v: st.answered, u: '题', cls: 'ok' },
      { k: '正确率', v: st.accuracy, u: '%', cls: 'warn' },
      { k: '错题待清', v: st.wrong, u: '题', cls: 'bad' }
    ].map(function (it) {
      return '<div class="card stat-card ' + it.cls + '"><span class="k">' + it.k + '</span><span class="v">' + it.v + '<small>' + it.u + '</small></span></div>';
    }).join('');

    $('mode-grid').innerHTML = MODES.map(function (m) {
      return '<button class="mode-card' + (cfg.mode === m.id ? ' active' : '') + '" data-mode="' + m.id + '" style="' + (cfg.mode === m.id ? 'border-color:var(--brand);box-shadow:0 0 0 3px color-mix(in srgb,var(--brand) 14%,transparent)' : '') + '">' +
        '<span class="m-ic">' + m.ic + '</span><b>' + m.name + '</b><span>' + m.desc + '</span><span class="cnt">' + modeCount(m) + '</span></button>';
    }).join('');
    renderOptions();
    renderChapterAcc();
    bindSetupEvents();
  }
  function renderOptions() {
    var host = $('options-panel');
    var html = '';
    if (cfg.mode === 'chapter') {
      html += '<div class="small" style="font-weight:800;color:var(--ink-2);margin-bottom:9px">选择章节</div><div class="chip-row" id="chapter-chips">';
      RR.CHAPTERS.forEach(function (c) {
        html += '<button class="chip' + (+cfg.chapter === c.id ? ' active' : '') + '" data-chapter="' + c.id + '">' + (c.id === 0 ? '综合大题（简答/编程）' : '第 ' + c.id + ' 章 · ' + c.name) + '</button>';
      });
      html += '</div>';
      html += countChips();
    } else if (cfg.mode === 'random' || cfg.mode === 'star' || cfg.mode === 'daily') {
      html += '<div class="small" style="font-weight:800;color:var(--ink-2);margin-bottom:9px">题目数量</div>' + (cfg.mode === 'daily' ? '<div class="small muted">每日一练固定 10 题，同一天题目相同。</div>' : countChips());
    } else if (cfg.mode === 'paper') {
      html += '<div class="small" style="font-weight:800;color:var(--ink-2);margin-bottom:9px">选择试卷</div><div class="chip-row" id="set-chips">';
      SETS.forEach(function (L) {
        var n = ALL.filter(function (q) { return q.setLetter === L; }).length;
        html += '<button class="chip' + (cfg.set === L ? ' active' : '') + '" data-set="' + L + '">' + L + ' 卷 · ' + n + ' 题 / 100 分</button>';
      });
      html += '</div>';
      html += '<div class="tip" style="margin-top:14px"><b>模拟考试说明</b>限时 90 分钟；选择题、填空题交卷后自动判分；简答与编程题对照参考答案自评，满分 100。</div>';
    } else if (cfg.mode === 'wrong') {
      var n = RR.stats().wrong;
      html = n ?
        '<div class="small">共 <b>' + n + '</b> 道错题。做对后会自动移出错题本。</div>' +
        '<div class="tip" style="margin-top:12px"><b>提示</b>错题按加入时间从早到晚排列，建议先清最早的。</div>' :
        '<div class="empty" style="padding:20px"><div class="e-ic">🎉</div><h3>错题本是空的</h3><p>刷题时答错的题会自动进来</p></div>';
    } else if (cfg.mode === 'fav') {
      var f = RR.stats().fav;
      html = f ? '<div class="small">共 <b>' + f + '</b> 道收藏题。</div>' :
        '<div class="empty" style="padding:20px"><div class="e-ic">💛</div><h3>还没有收藏</h3><p>答题时点「收藏」按钮把好题存起来</p></div>';
    }
    host.innerHTML = html;
    var total = poolSize(cfg.mode);
    $('start-btn').disabled = total === 0;
    $('start-btn').textContent = cfg.mode === 'paper' ? '开始模拟考试' : '开始练习';
    $('start-hint').textContent = total ? '本次共 ' + (cfg.mode === 'paper' ? total + ' 题 · 满分 100 分 · 90 分钟' : Math.min(total, cfg.count === 'all' ? total : cfg.count) + ' 题') : '当前没有可练习的题目';
  }
  function countChips() {
    return '<div class="small" style="font-weight:800;color:var(--ink-2);margin:16px 0 9px">题目数量</div><div class="chip-row" id="count-chips">' +
      COUNT_OPTS.map(function (o) {
        return '<button class="chip' + (cfg.count === o.v ? ' active' : '') + '" data-count="' + o.v + '">' + o.label + '</button>';
      }).join('') + '</div>';
  }
  function renderChapterAcc() {
    var st = RR.stats();
    $('chapter-acc').innerHTML = RR.CHAPTERS.map(function (c) {
      var s = st.byChapter[c.id] || { attempts: 0, right: 0, answered: 0, total: 0 };
      var acc = s.attempts ? Math.round(s.right / s.attempts * 100) : 0;
      return '<div style="display:flex;align-items:center;gap:12px;padding:7px 0">' +
        '<span style="width:74px;font-size:13px;font-weight:700;flex:none">' + (c.id === 0 ? '综合' : '第' + c.id + '章') + '</span>' +
        '<div class="bar" style="flex:1"><i style="width:' + acc + '%;' + (acc < 60 ? 'background:linear-gradient(90deg,#f87171,#dc2626)' : '') + '"></i></div>' +
        '<span class="small muted" style="width:88px;text-align:right;flex:none">' + (s.attempts ? acc + '% · ' + s.answered + '/' + s.total + '题' : '未练习') + '</span></div>';
    }).join('');
  }
  function bindSetupEvents() {
    $('mode-grid').onclick = function (e) {
      var b = e.target.closest('[data-mode]'); if (!b) return;
      cfg.mode = b.getAttribute('data-mode');
      if (cfg.mode === 'daily') cfg.count = 10;
      renderSetup();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    $('options-panel').onclick = function (e) {
      var b = e.target.closest('[data-chapter],[data-count],[data-set]');
      if (!b) return;
      if (b.hasAttribute('data-chapter')) cfg.chapter = +b.getAttribute('data-chapter');
      if (b.hasAttribute('data-count')) { var v = b.getAttribute('data-count'); cfg.count = v === 'all' ? 'all' : +v; }
      if (b.hasAttribute('data-set')) cfg.set = b.getAttribute('data-set');
      renderSetup();
    };
    $('start-btn').onclick = startSession;
  }

  /* ---------------- 会话 ---------------- */
  function startSession() {
    var qs = buildQuestions();
    if (!qs.length) { RR.toast('没有可练习的题目'); return; }
    S = {
      questions: qs,
      idx: 0,
      answers: {},
      exam: cfg.mode === 'paper',
      mode: cfg.mode,
      title: modeTitle(),
      remaining: 90 * 60,
      deadline: 0,
      timer: null,
      finished: false
    };
    if (S.exam) {
      S.deadline = Date.now() + S.remaining * 1000;
      S.timer = setInterval(tickTimer, 1000);
      $('run-timer').classList.remove('hidden');
      updateTimer();
    } else {
      $('run-timer').classList.add('hidden');
    }
    $('view-setup').classList.add('hidden');
    $('view-result').classList.add('hidden');
    $('view-run').classList.remove('hidden');
    document.body.classList.add('quiz-running');
    renderQuestion();
    window.scrollTo(0, 0);
  }
  function modeTitle() {
    if (cfg.mode === 'paper') return cfg.set + ' 卷 · 全真模拟';
    if (cfg.mode === 'chapter') return '第 ' + (cfg.chapter === 0 ? '综合' : cfg.chapter) + ' 章 · 章节练习';
    var m = MODES.filter(function (x) { return x.id === cfg.mode; })[0];
    return m ? m.name : '练习';
  }
  function currentQ() { return S.questions[S.idx]; }
  function saved(q) { return S.answers[q.id] || (S.answers[q.id] = {}); }
  function answered(q) {
    var a = S.answers[q.id];
    if (!a) return false;
    if (S.exam) return !!(a.picked || (a.text && a.text.trim()) || (a.written && a.written.trim()));
    return !!a.submitted;
  }
  function answeredCount() {
    return S.questions.filter(answered).length;
  }
  function updateProgress() {
    var n = answeredCount(), total = S.questions.length;
    $('run-progress').style.width = (total ? n / total * 100 : 0) + '%';
    $('run-count').textContent = (S.idx + 1) + '/' + total;
    $('run-title').textContent = S.title;
  }
  function tickTimer() {
    if (!S || !S.exam) return;
    S.remaining = Math.max(0, Math.round((S.deadline - Date.now()) / 1000));
    updateTimer();
    if (S.remaining <= 0) {
      clearInterval(S.timer); S.timer = null;
      RR.toast('时间到，自动交卷', 3000);
      finishExam(true);
    }
  }
  function updateTimer() {
    var el = $('run-timer');
    var m = Math.floor(S.remaining / 60), s = S.remaining % 60;
    el.textContent = RR.pad(m) + ':' + RR.pad(s);
    el.classList.toggle('low', S.remaining <= 300);
  }

  /* ---------------- 渲染题目 ---------------- */
  function renderQuestion() {
    var q = currentQ();
    if (!q) return;
    var a = saved(q);
    var isExam = S.exam;
    var meta = '<span class="tag tag-blue">' + RR.typeName(q.type) + '</span>' +
      '<span class="tag">' + (q.chapter === 0 ? '综合' : '第 ' + q.chapter + ' 章') + '</span>' +
      '<span class="tag ' + RR.diffClass(q.diff) + '">' + (q.diff || '中') + '</span>' +
      (q.star ? '<span class="tag tag-star">★ 重点</span>' : '') +
      '<span class="tag">' + esc(q.source) + '</span>' +
      '<span class="tag">' + (q.points || 3) + ' 分</span>';

    var stem;
    if (q.type === 'short' || q.type === 'code') {
      stem = '<div class="q-stem-pre">' + esc(q.stem) + '</div>';
    } else {
      stem = '<div class="q-stem">' + esc(q.stem) + '</div>';
    }

    var body = '';
    if (q.type === 'choice') {
      body = '<div class="options">' + q.options.map(function (op, i) {
        var L = LETTERS[i];
        var cls = 'option';
        if (a.picked === L) cls += ' selected';
        if (a.submitted && !isExam) {
          if (L === q.answer) cls += ' correct';
          else if (L === a.picked) cls += ' wrong';
        }
        return '<button class="' + cls + '" data-opt="' + L + '"' + ((a.submitted && !isExam) ? ' disabled' : '') + '>' +
          '<span class="letter">' + L + '</span><span class="o-text">' + esc(op) + '</span></button>';
      }).join('') + '</div>';
    } else if (q.type === 'fill') {
      body = '<div class="fill-row"><input class="fill-input" id="fill-input" type="text" placeholder="输入答案，例如：which(x == max(x))" value="' + esc(a.text || '') + '"' + ((a.submitted && !isExam) ? ' disabled' : '') + ' autocomplete="off" spellcheck="false"></div>' +
        '<div class="small muted" style="margin-top:8px">判分时会忽略空格、大小写、中英文标点差异；函数名可以不写括号。</div>';
    } else {
      body = '<textarea class="textarea-input" id="write-input" placeholder="在这里先写你自己的答案（可选），写完再对照参考答案…" spellcheck="false">' + esc(a.written || '') + '</textarea>' +
        '<div class="small muted" style="margin-top:8px">' + (isExam ? '本题为简答/编程题，交卷后需要你对照参考答案自评得分。' : '先自己作答，再点「对照参考答案」并如实自评。') + '</div>';
    }

    var favOn = RR.toggleFavState(q.id);
    var actions = '';
    if (!isExam) {
      if (!a.submitted) {
        actions = '<div class="q-actions">' +
          '<button class="btn btn-sm fav-btn' + (favOn ? ' on' : '') + '" id="fav-btn">' + (favOn ? '❤️ 已收藏' : '🤍 收藏') + '</button>' +
          '<span class="spacer"></span>' +
          '<button class="btn btn-primary" id="submit-btn">' + (q.type === 'short' || q.type === 'code' ? '对照参考答案' : '提交答案') + '</button>' +
          '</div>';
      } else {
        actions = '<div class="q-actions">' +
          '<button class="btn btn-sm fav-btn' + (favOn ? ' on' : '') + '" id="fav-btn">' + (favOn ? '❤️ 已收藏' : '🤍 收藏') + '</button>' +
          '<span class="spacer"></span>' +
          (S.idx > 0 ? '<button class="btn btn-sm" id="prev-btn">上一题</button>' : '') +
          (S.idx < S.questions.length - 1 ? '<button class="btn btn-primary" id="next-btn">下一题 →</button>' : '<button class="btn btn-ok" id="finish-btn">完成练习 🎉</button>') +
          '</div>';
      }
    } else {
      actions = '<div class="q-actions">' +
        '<button class="btn btn-sm fav-btn' + (favOn ? ' on' : '') + '" id="fav-btn">' + (favOn ? '❤️ 已收藏' : '🤍 收藏') + '</button>' +
        '<span class="spacer"></span>' +
        (S.idx > 0 ? '<button class="btn btn-sm" id="prev-btn">上一题</button>' : '') +
        (S.idx < S.questions.length - 1 ? '<button class="btn btn-primary" id="next-btn">下一题 →</button>' : '<button class="btn btn-ok" id="finish-btn">交卷</button>') +
        '</div>';
    }

    var panel = '';
    if (!isExam && a.submitted) panel = renderAnswerPanel(q, a);

    $('q-card').innerHTML = '<div class="q-meta">' + meta + '</div>' + stem + body + actions + panel;
    bindQuestionEvents(q, a);
    updateProgress();
    renderNav();
    // 简答题自评后再刷新时，自动滚到答案
    if (!isExam && a.submitted) {
      var ap = document.querySelector('.answer-panel');
      if (ap) ap.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  function verdictHtml(ok) {
    if (ok === null) return '<div class="verdict skip">⏳ 对照参考答案后自评</div>';
    return ok ? '<div class="verdict ok">✅ 回答正确</div>' : '<div class="verdict bad">❌ 回答错误</div>';
  }
  function answerBody(q) {
    var s = '';
    if (q.type === 'choice') {
      var i = LETTERS.indexOf(q.answer);
      s += '<div class="ans-line">正确答案：' + q.answer + '. ' + esc(q.options[i] || '') + '</div>';
    } else if (q.type === 'fill') {
      s += '<div class="ans-line">参考答案：' + esc(q.answer) + '</div>';
      if (q.accept && q.accept.length) s += '<div class="small muted">也可写作：' + q.accept.map(esc).join('；') + '</div>';
    } else {
      s += '<div class="small" style="font-weight:800;color:var(--ink-2);margin-bottom:6px">参考答案</div><pre>' + esc(q.answer) + '</pre>';
    }
    if (q.explain) s += '<div class="exp"><b>解析：</b>' + esc(q.explain) + '</div>';
    return s;
  }
  function renderAnswerPanel(q, a) {
    var isSubj = (q.type === 'short' || q.type === 'code');
    var correct = a.correct;
    var html = '<div class="answer-panel"><h4>📖 参考答案</h4>' + verdictHtml(isSubj && !a.graded ? null : correct);
    if (q.type !== 'choice' && q.type !== 'fill' && a.picked) html += '';
    if (q.type === 'choice' && a.picked && !correct) {
      var pi = LETTERS.indexOf(a.picked);
      html += '<div class="small muted" style="margin-bottom:8px">你的答案：' + a.picked + '. ' + esc(q.options[pi] || '') + '</div>';
    }
    if (q.type === 'fill' && a.text) html += '<div class="small muted" style="margin-bottom:8px">你的答案：' + esc(a.text) + '</div>';
    html += '<div class="answer-box">' + answerBody(q) + '</div>';
    if (isSubj && !a.graded) {
      html += '<div class="self-grade">' +
        '<button class="btn btn-ok" data-self="1">✅ 掌握了（算对）</button>' +
        '<button class="btn btn-bad" data-self="0">❌ 没掌握（进错题本）</button></div>';
    } else if (isSubj && a.graded) {
      html += '<div class="small ' + (correct ? '' : 'muted') + '" style="margin-top:10px">已自评：' + (correct ? '掌握' : '未掌握，已加入错题本') + '</div>';
    } else if (q.type === 'fill' && !correct) {
      html += '<div style="margin-top:10px"><button class="btn btn-sm btn-soft" id="accept-btn">我的答案也算对 ✓</button></div>';
    }
    var ch = q.chapter || 5;
    html += '<div style="margin-top:12px"><a class="small" style="font-weight:700" href="knowledge.html#ch' + ch + '">📚 ' +
      (q.chapter === 0 ? '回看综合题模板（第 5 章）' : '回看第 ' + ch + ' 章知识点') + ' →</a></div>';
    html += '</div>';
    return html;
  }

  function bindQuestionEvents(q, a) {
    var card = $('q-card');
    var optWrap = card.querySelector('.options');
    if (optWrap) {
      optWrap.addEventListener('click', function (e) {
        var b = e.target.closest('[data-opt]'); if (!b || b.disabled) return;
        if (a.submitted && !S.exam) return;
        a.picked = b.getAttribute('data-opt');
        card.querySelectorAll('.option').forEach(function (o) { o.classList.toggle('selected', o === b); });
        var sb = $('submit-btn'); if (sb) sb.disabled = false;
      });
    }
    var fill = $('fill-input');
    if (fill) {
      fill.addEventListener('input', function () { a.text = fill.value; });
      fill.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); if (!S.exam) submitPractice(q); else nextQ(); }
      });
      fill.addEventListener('blur', function () { a.text = fill.value; });
    }
    var write = $('write-input');
    if (write) {
      write.addEventListener('input', function () { a.written = write.value; });
      write.addEventListener('blur', function () { a.written = write.value; });
    }
    var fav = $('fav-btn');
    if (fav) fav.addEventListener('click', function () {
      var on = RR.toggleFav(q.id);
      fav.classList.toggle('on', on);
      fav.textContent = on ? '❤️ 已收藏' : '🤍 收藏';
    });
    var submit = $('submit-btn');
    if (submit) submit.addEventListener('click', function () { submitPractice(q); });
    var prev = $('prev-btn');
    if (prev) prev.addEventListener('click', function () { saveInputs(); go(S.idx - 1); });
    var next = $('next-btn');
    if (next) next.addEventListener('click', function () { saveInputs(); go(S.idx + 1); });
    var fin = $('finish-btn');
    if (fin) fin.addEventListener('click', function () { saveInputs(); finishExam(false); });
    var selfBtns = card.querySelectorAll('[data-self]');
    selfBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var ok = b.getAttribute('data-self') === '1';
        var aa = saved(q);
        aa.correct = ok; aa.graded = true;
        RR.markResult(q, ok);
        if (ok) RR.toast('👍 已记录为掌握');
        else RR.toast('已加入错题本，之后要重做哦');
        renderQuestion();
      });
    });
    var accept = $('accept-btn');
    if (accept) accept.addEventListener('click', function () {
      var aa = saved(q);
      aa.correct = true;
      RR.markResult(q, true);
      var wrong = RR.store.get('wrong', {}); delete wrong[q.id]; RR.store.set('wrong', wrong);
      RR.toast('已按正确记录');
      renderQuestion();
    });
  }

  function saveInputs() {
    var q = currentQ(); if (!q) return;
    var a = saved(q);
    var fill = $('fill-input'); if (fill) a.text = fill.value;
    var write = $('write-input'); if (write) a.written = write.value;
  }
  function submitPractice(q) {
    var a = saved(q);
    if (q.type === 'choice') {
      if (!a.picked) { RR.toast('先选择一个选项'); return; }
      a.correct = a.picked === q.answer;
      a.submitted = true;
      RR.markResult(q, a.correct);
    } else if (q.type === 'fill') {
      if (!a.text || !a.text.trim()) { RR.toast('先输入你的答案'); return; }
      a.correct = checkFill(q, a.text);
      a.submitted = true;
      RR.markResult(q, a.correct);
    } else {
      a.submitted = true;
    }
    renderQuestion();
  }
  function go(i) {
    if (i < 0 || i >= S.questions.length) return;
    S.idx = i;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function renderNav() {
    var html = '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:9px"><b style="font-size:13px">题目导航</b><span class="small muted">' + answeredCount() + '/' + S.questions.length + ' 已答</span></div><div class="grid">';
    S.questions.forEach(function (q, i) {
      var a = S.answers[q.id];
      var cls = 'n';
      if (i === S.idx) cls += ' cur';
      if (answered(q)) cls += ' answered';
      if (!S.exam && a && a.submitted && a.correct === false) cls += ' wrongflag';
      html += '<button class="' + cls + '" data-jump="' + i + '">' + (i + 1) + '</button>';
    });
    html += '</div><div class="legend"><span><i style="background:var(--ok)"></i>已答</span><span><i style="background:var(--bad)"></i>答错</span><span><i style="background:var(--brand)"></i>当前</span></div>';
    $('q-nav').innerHTML = html;
    $('q-nav').querySelectorAll('[data-jump]').forEach(function (b) {
      b.addEventListener('click', function () { saveInputs(); go(+b.getAttribute('data-jump')); });
    });
  }

  /* ---------------- 判分 ---------------- */
  function normFill(s) {
    s = String(s == null ? '' : s).toLowerCase();
    var map = { '，': ',', '。': '.', '；': ';', '：': ':', '（': '(', '）': ')', '“': '"', '”': '"', '‘': "'", '’': "'", '　': ' ', '！': '!', '？': '?', '、': ',', '≤': '<=', '≥': '>=', '×': '*', '－': '-' };
    s = s.replace(/[，。；：（）“”‘’　！？、≤≥×－]/g, function (c) { return map[c] || c; });
    s = s.replace(/\s+/g, '').replace(/["']/g, '').replace(/。$/, '');
    return s;
  }
  function fillCandidates(q) {
    var raw = [q.answer].concat(q.accept || []);
    var extra = [];
    raw.forEach(function (x) {
      if (x == null) return;
      extra.push(x);
      extra.push(String(x).replace(/（[^）]*）/g, ''));
      extra.push(String(x).replace(/\([^)]*\)/g, ''));
      var m = String(x).match(/（([^）]+)）/); if (m) extra.push(m[1]);
      extra.push(String(x).replace(/["'“”]/g, ''));
      var t = String(x).replace(/\(\)$/, '');
      extra.push(t); extra.push(t + '()');
      extra.push(String(x).replace(/和/g, ' '));
      extra.push(String(x).replace(/和/g, ','));
    });
    var seen = {}, out = [];
    extra.forEach(function (x) {
      var n = normFill(x);
      if (n && !seen[n]) { seen[n] = 1; out.push(n); }
    });
    return out;
  }
  function checkFill(q, text) {
    var n = normFill(text);
    if (!n) return false;
    return fillCandidates(q).indexOf(n) >= 0;
  }

  /* ---------------- 交卷 / 结果 ---------------- */
  function finishExam(auto) {
    if (!S || S.finished) return;
    if (S.exam) {
      saveInputs();
      if (!auto) {
        var blank = S.questions.filter(function (q) { return !answered(q); }).length;
        if (blank > 0 && !window.confirm('还有 ' + blank + ' 题未作答，确定交卷吗？')) return;
      }
      S.finished = true;
      if (S.timer) { clearInterval(S.timer); S.timer = null; }
      // 客观题判分 + 记录
      S.questions.forEach(function (q) {
        var a = saved(q);
        if (q.type === 'choice') {
          a.correct = a.picked === q.answer;
        } else if (q.type === 'fill') {
          a.correct = checkFill(q, a.text || '');
        }
        if (q.type === 'choice' || q.type === 'fill') {
          if (!a.recorded) { RR.markResult(q, a.correct); a.recorded = true; }
        }
      });
    } else {
      S.finished = true;
    }
    renderResult();
  }

  function examScore() {
    var total = 0, got = 0, ungraded = 0;
    S.questions.forEach(function (q) {
      total += q.points || 0;
      var a = S.answers[q.id];
      if (q.type === 'short' || q.type === 'code') {
        if (a && a.ratio != null) got += (q.points || 0) * a.ratio;
        else ungraded++;
      } else if (a && a.correct) {
        got += q.points || 0;
      }
    });
    return { got: Math.round(got * 10) / 10, total: total || 100, ungraded: ungraded };
  }
  function gradeLabel(pct) {
    if (pct >= 90) return '优秀 · 稳了 🎉';
    if (pct >= 80) return '良好 · 再补补就稳';
    if (pct >= 70) return '中等 · 还有提升空间';
    if (pct >= 60) return '刚及格 · 危险边缘';
    return '危险 · 需要重点补漏';
  }
  function renderResult() {
    var host = $('view-result');
    var out = '';
    if (S.exam) {
      var sc = examScore();
      var pct = Math.round(sc.got / sc.total * 100);
      out += '<div class="card result-hero card-pad">' +
        '<div class="small muted">' + esc(S.title) + ' · 本次得分</div>' +
        '<div class="big" id="result-score">' + sc.got + '<small>/' + sc.total + '</small></div>' +
        '<div class="grade">' + gradeLabel(pct) + '</div>' +
        '<div class="result-stats">' +
          '<div class="rs"><b>' + pct + '%</b><span>得分率</span></div>' +
          '<div class="rs"><b>' + S.questions.length + '</b><span>总题数</span></div>' +
          '<div class="rs"><b id="ungraded-n">' + sc.ungraded + '</b><span>待自评（简答/编程）</span></div>' +
        '</div>' +
        (sc.ungraded ? '<div class="warn" id="ungraded-warn" style="text-align:left;margin-top:18px"><b>还差一步</b>简答题与程序设计题需要你往下滚动，对照参考答案自评得分，总分才会完整。</div>' : '') +
        '<div class="q-actions" style="justify-content:center;margin-top:20px">' +
          '<button class="btn btn-primary" id="retry-wrong">再练本次错题</button>' +
          '<button class="btn" id="again-btn">再做一次</button>' +
          '<button class="btn" id="back-setup">返回刷题首页</button>' +
        '</div></div>';
    } else {
      var total = S.questions.length, correct = 0, attempted = 0;
      S.questions.forEach(function (q) {
        var a = S.answers[q.id];
        if (a && a.submitted) attempted++;
        if (a && a.correct) correct++;
      });
      var acc = attempted ? Math.round(correct / attempted * 100) : 0;
      out += '<div class="card result-hero card-pad">' +
        '<div class="small muted">' + esc(S.title) + ' · 练习完成</div>' +
        '<div class="big">' + acc + '<small>%</small></div>' +
        '<div class="grade">' + gradeLabel(acc) + '</div>' +
        '<div class="result-stats">' +
          '<div class="rs"><b>' + correct + '</b><span>答对</span></div>' +
          '<div class="rs"><b>' + (attempted - correct) + '</b><span>答错</span></div>' +
          '<div class="rs"><b>' + (total - attempted) + '</b><span>未作答</span></div>' +
        '</div>' +
        '<div class="q-actions" style="justify-content:center;margin-top:20px">' +
          (attempted - correct > 0 ? '<button class="btn btn-primary" id="retry-wrong">再练错题</button>' : '') +
          '<button class="btn" id="again-btn">再来一组</button>' +
          '<button class="btn" id="back-setup">返回刷题首页</button>' +
        '</div></div>';
    }

    out += '<div class="section-block"><div class="section-title"><h2>📋 逐题回顾</h2><span class="sub">点「查看答案与解析」展开</span></div><div class="review-list" id="review-list"></div></div>';
    host.innerHTML = out;
    $('view-run').classList.add('hidden');
    $('view-setup').classList.add('hidden');
    host.classList.remove('hidden');
    document.body.classList.remove('quiz-running');
    renderReview();
    bindResultEvents();
    window.scrollTo(0, 0);
  }

  function statusOf(q) {
    var a = S.answers[q.id] || {};
    if (q.type === 'short' || q.type === 'code') {
      if (S.exam) {
        if (a.ratio == null) return { cls: 'tag-warn', text: '待自评' };
        return a.ratio === 1 ? { cls: 'tag-ok', text: '已自评 · 满分' } : a.ratio > 0 ? { cls: 'tag-warn', text: '已自评 · 部分分' } : { cls: 'tag-bad', text: '已自评 · 0 分' };
      }
      return a.correct ? { cls: 'tag-ok', text: '已掌握' } : { cls: 'tag-bad', text: '未掌握' };
    }
    if (!S.exam) {
      if (!a.submitted) return { cls: '', text: '未作答' };
      return a.correct ? { cls: 'tag-ok', text: '正确' } : { cls: 'tag-bad', text: '错误' };
    }
    return a.correct ? { cls: 'tag-ok', text: '正确' } : { cls: 'tag-bad', text: '错误' };
  }
  function renderReview() {
    var host = $('review-list');
    if (!host) return;
    host.innerHTML = S.questions.map(function (q, i) {
      var a = S.answers[q.id] || {};
      var st = statusOf(q);
      var userAns = '';
      if (q.type === 'choice' && a.picked) userAns = '你选：' + a.picked + '. ' + (q.options[LETTERS.indexOf(a.picked)] || '');
      else if (q.type === 'fill' && a.text) userAns = '你填：' + a.text;
      else if ((q.type === 'short' || q.type === 'code') && a.written) userAns = '你的作答：' + a.written.slice(0, 120) + (a.written.length > 120 ? '…' : '');
      var gradeBtns = '';
      if (S.exam && (q.type === 'short' || q.type === 'code')) {
        gradeBtns = '<div class="self-grade" style="margin-top:12px" data-gradepanel="' + q.id + '">' +
          '<button class="btn btn-sm' + (a.ratio === 1 ? ' btn-ok' : '') + '" data-grade="1" data-qid="' + q.id + '">满分</button>' +
          '<button class="btn btn-sm' + (a.ratio === 0.5 ? ' btn-primary' : '') + '" data-grade="0.5" data-qid="' + q.id + '">一半分</button>' +
          '<button class="btn btn-sm' + (a.ratio === 0 ? ' btn-bad' : '') + '" data-grade="0" data-qid="' + q.id + '">0 分</button>' +
          '</div>';
      }
      return '<div class="review-item" data-qid="' + q.id + '">' +
        '<div class="r-head"><span class="r-idx">' + RR.pad(i + 1) + '</span>' +
        '<span class="tag tag-blue">' + RR.typeName(q.type) + '</span>' +
        '<span class="tag">' + (q.chapter === 0 ? '综合' : '第' + q.chapter + '章') + '</span>' +
        '<span class="tag ' + st.cls + '" id="st-' + q.id + '">' + st.text + '</span>' +
        '<span class="r-stem">' + esc(q.stem).slice(0, 110) + (q.stem.length > 110 ? '…' : '') + '</span></div>' +
        (userAns ? '<div class="small muted" style="margin:2px 0 0 42px">' + esc(userAns) + '</div>' : '') +
        '<details style="margin-top:6px"><summary class="small" style="cursor:pointer;color:var(--brand);font-weight:700">查看答案与解析</summary>' +
        '<div class="answer-box" style="margin-top:8px">' + answerBody(q) + '</div>' +
        '<div style="margin-top:8px"><a class="small" style="font-weight:700" href="knowledge.html#ch' + (q.chapter || 5) + '">📚 回看第 ' + (q.chapter || 5) + ' 章知识点</a></div>' + gradeBtns + '</details></div>';
    }).join('');
    host.querySelectorAll('[data-grade]').forEach(function (b) {
      b.addEventListener('click', function () {
        var qid = b.getAttribute('data-qid');
        var q = S.questions.filter(function (x) { return x.id === qid; })[0];
        var ratio = parseFloat(b.getAttribute('data-grade'));
        var a = S.answers[qid] || (S.answers[qid] = {});
        a.ratio = ratio; a.correct = ratio === 1;
        if (!a.recorded) { RR.markResult(q, a.correct); a.recorded = true; }
        else if (a.correct) { var w = RR.store.get('wrong', {}); delete w[qid]; RR.store.set('wrong', w); }
        var st = statusOf(q);
        var stEl = document.getElementById('st-' + qid);
        if (stEl) { stEl.className = 'tag ' + st.cls; stEl.textContent = st.text; }
        var panel = b.parentElement;
        panel.querySelectorAll('[data-grade]').forEach(function (x) {
          x.className = 'btn btn-sm' + (parseFloat(x.getAttribute('data-grade')) === ratio ? (ratio === 1 ? ' btn-ok' : ratio === 0.5 ? ' btn-primary' : ' btn-bad') : '');
        });
        // 更新分数与待自评数量
        var sc = examScore();
        var scoreEl = $('result-score');
        if (scoreEl) scoreEl.innerHTML = sc.got + '<small>/' + sc.total + '</small>';
        var un = $('ungraded-n'); if (un) un.textContent = sc.ungraded;
        var warnEl = $('ungraded-warn');
        if (warnEl && sc.ungraded === 0) warnEl.style.display = 'none';
        var grade = document.querySelector('.result-hero .grade');
        if (grade) grade.textContent = gradeLabel(Math.round(sc.got / sc.total * 100));
      });
    });
  }
  function bindResultEvents() {
    var rw = $('retry-wrong');
    if (rw) rw.addEventListener('click', retryWrong);
    var ag = $('again-btn');
    if (ag) ag.addEventListener('click', function () { startSession(); });
    var bs = $('back-setup');
    if (bs) bs.addEventListener('click', backToSetup);
  }
  function retryWrong() {
    var wrongQs = S.questions.filter(function (q) {
      var a = S.answers[q.id];
      if (S.exam) return !a || a.correct === false || (a.ratio != null && a.ratio < 1);
      return a && a.submitted && !a.correct;
    });
    if (!wrongQs.length) { RR.toast('没有错题，太棒了！'); return; }
    S = { questions: wrongQs, idx: 0, answers: {}, exam: false, mode: 'wrong', title: '错题重练', remaining: 0, timer: null, finished: false };
    $('view-result').classList.add('hidden');
    $('view-run').classList.remove('hidden');
    document.body.classList.add('quiz-running');
    $('run-timer').classList.add('hidden');
    renderQuestion();
    window.scrollTo(0, 0);
  }
  function backToSetup() {
    S = null;
    document.body.classList.remove('quiz-running');
    $('view-result').classList.add('hidden');
    $('view-run').classList.add('hidden');
    $('view-setup').classList.remove('hidden');
    renderSetup();
    window.scrollTo(0, 0);
  }

  /* ---------------- 进度备份 ---------------- */
  var PROGRESS_KEYS = ['seen', 'wrong', 'fav', 'secs', 'days', 'activity'];
  function collectProgress() {
    var o = {};
    PROGRESS_KEYS.forEach(function (k) { o[k] = RR.store.get(k, null); });
    return o;
  }
  function exportProgress() {
    var data = { app: 'r-review', version: 1, exportedAt: new Date().toISOString(), data: collectProgress() };
    var text = JSON.stringify(data, null, 1);
    var blob = new Blob([text], { type: 'application/json;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'R复习进度-' + RR.todayKey() + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 600);
    RR.toast('已导出，保存好这个文件');
  }
  function importProgress(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var obj = JSON.parse(reader.result);
        var data = obj && obj.data ? obj.data : obj;
        if (!data || typeof data !== 'object') throw new Error('bad');
        PROGRESS_KEYS.forEach(function (k) {
          if (data[k] != null) RR.store.set(k, data[k]);
        });
        RR.toast('导入成功，正在刷新…', 1500);
        setTimeout(function () { location.reload(); }, 700);
      } catch (e) {
        RR.toast('文件格式不对，请选择本站导出的 json 文件');
      }
    };
    reader.readAsText(file);
  }
  function resetProgress() {
    if (!window.confirm('确定清空本机所有学习进度吗？此操作不可恢复。')) return;
    if (!window.confirm('再确认一次：错题本、收藏、打卡记录都会清空。')) return;
    try {
      Object.keys(localStorage).forEach(function (k) {
        if (k.indexOf('rr.') === 0 && k !== 'rr.theme') localStorage.removeItem(k);
      });
    } catch (e) {}
    RR.toast('已清空，正在刷新…');
    setTimeout(function () { location.reload(); }, 700);
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    ALL = RR.allQuestions();
    cfg.mode = params.get('mode') || 'chapter';
    if (params.get('chapter') != null) cfg.chapter = +params.get('chapter');
    if (params.get('set')) cfg.set = params.get('set');
    if (params.get('count') != null) cfg.count = params.get('count') === 'all' ? 'all' : +params.get('count');
    if (!MODES.some(function (m) { return m.id === cfg.mode; })) cfg.mode = 'chapter';
    renderSetup();

    /* 单文件 SPA 路由调用的接口 */
    window.RR_QUIZ = {
      configure: function (p) {
        p = p || {};
        if (p.mode && MODES.some(function (m) { return m.id === p.mode; })) cfg.mode = p.mode;
        if (p.chapter != null) cfg.chapter = +p.chapter;
        if (p.count != null) cfg.count = p.count === 'all' ? 'all' : +p.count;
        if (p.set) cfg.set = p.set;
        if (document.getElementById('view-run') && !document.getElementById('view-run').classList.contains('hidden')) return;
        if (document.getElementById('view-result') && !document.getElementById('view-result').classList.contains('hidden')) backToSetup();
        renderSetup();
      },
      start: function () { startSession(); },
      setup: function () { backToSetup(); },
      isRunning: function () {
        return !!(S && !S.finished && document.getElementById('view-run') && !document.getElementById('view-run').classList.contains('hidden'));
      }
    };

    var exp = $('export-btn');
    if (exp) exp.addEventListener('click', exportProgress);
    var imp = $('import-file');
    if (imp) imp.addEventListener('change', function () { importProgress(imp.files[0]); imp.value = ''; });
    var rst = $('reset-btn');
    if (rst) rst.addEventListener('click', resetProgress);

    $('quit-btn').addEventListener('click', function () {
      if (!S) return;
      if (!window.confirm('退出后本次作答不会保存，确定退出吗？')) return;
      if (S.timer) clearInterval(S.timer);
      S = null;
      backToSetup();
    });
    document.addEventListener('keydown', function (e) {
      if (!S || S.finished) return;
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (e.key === 'ArrowRight') { saveInputs(); if (S.idx < S.questions.length - 1) go(S.idx + 1); }
      else if (e.key === 'ArrowLeft') { saveInputs(); if (S.idx > 0) go(S.idx - 1); }
      else if (!S.exam && /^[a-dA-D]$/.test(e.key)) {
        var q = currentQ();
        if (q && q.type === 'choice') {
          var a = saved(q);
          if (a.submitted) return;
          var L = e.key.toUpperCase();
          if (LETTERS.indexOf(L) < q.options.length) {
            a.picked = L;
            document.querySelectorAll('.option').forEach(function (o) { o.classList.toggle('selected', o.getAttribute('data-opt') === L); });
          }
        }
      }
    });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && S && S.exam) tickTimer();
    });

    if (params.get('start') === '1') {
      var t = setTimeout(startSession, 60);
    }
    // 从首页/计划跳转后若指定了模式但没有 start，则只预选
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
