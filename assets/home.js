/* ============================================================
   首页：倒计时、数据概览、今日任务、章节进度、模拟卷入口
   ============================================================ */
(function () {
  'use strict';
  var RR = window.RR, PC = window.PlanCore;

  /* ---------- 倒计时 ---------- */
  function tickCountdown() {
    var c = RR.countdown();
    var d = document.getElementById('cd-d'), h = document.getElementById('cd-h'), m = document.getElementById('cd-m');
    if (!d) return;
    d.textContent = c.passed ? 0 : c.d;
    h.textContent = c.passed ? 0 : c.h;
    m.textContent = c.passed ? 0 : c.m;
    if (c.passed) {
      var box = document.getElementById('countdown');
      if (box) box.innerHTML = '<div class="cd-box"><b>已考完</b><span>祝你好运</span></div>';
    }
  }

  /* ---------- 数据概览 ---------- */
  function renderStats() {
    var host = document.getElementById('stats');
    if (!host) return;
    var s = RR.stats();
    var items = [
      { k: '已练题目', v: s.answered, unit: '/ ' + s.total, b: '题库覆盖率 ' + s.coverage + '%', cls: 'brand', ic: '📖' },
      { k: '整体正确率', v: s.accuracy, unit: '%', b: '累计作答 ' + s.attempts + ' 次', cls: 'ok', ic: '🎯' },
      { k: '错题待清', v: s.wrong, unit: '题', b: s.wrong ? '去错题本消灭它们' : '暂无错题，很棒', cls: 'bad', ic: '🔖' },
      { k: '连续打卡', v: RR.streak(), unit: '天', b: '每天一点点，考场不慌', cls: 'warn', ic: '🔥' }
    ];
    host.innerHTML = items.map(function (it) {
      return '<div class="card stat-card ' + it.cls + '">' +
        '<span class="corner-icon">' + it.ic + '</span>' +
        '<span class="k">' + it.k + '</span>' +
        '<span class="v">' + it.v + '<small>' + it.unit + '</small></span>' +
        '<span class="b">' + it.b + '</span></div>';
    }).join('');
  }

  /* ---------- 今日任务 ---------- */
  function renderToday() {
    var host = document.getElementById('today-card');
    if (!host) return;
    var day = PC.todayDay();
    if (!day) { host.innerHTML = '<div class="empty"><div class="e-ic">🎉</div><h3>计划已完成</h3><p>去刷题保持手感吧</p></div>'; return; }
    if (RR.todayKey() > '2026-12-30') {
      host.innerHTML = '<div class="empty"><div class="e-ic">🎉</div><h3>考试已经结束啦</h3><p>这段时间辛苦了，好好休息！</p></div>';
      return;
    }
    var p = PC.progress(day);
    var ph = PC.phaseOf(day.phase);
    var isT = PC.isToday(day);
    var title = isT ? '今天是 ' + RR.fmtDate(day.date, true) : '距离你最近的一天：' + RR.fmtDate(day.date, true);
    host.innerHTML =
      '<div class="today-head">' +
        '<div><div class="small muted" style="margin-bottom:3px">' + title + ' · <span class="phase-pill ' + ph.color + '">' + ph.name + '</span></div>' +
        '<h3 style="font-size:17px">' + RR.esc(day.title) + '</h3></div>' +
        '<div style="display:flex;align-items:center;gap:10px">' +
          '<span class="small muted">' + p.done + '/' + p.total + ' 已完成</span>' +
          (p.complete ? '<span class="day-done-badge">今日打卡完成 🎉</span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="today-list" id="today-list"></div>';
    var list = document.getElementById('today-list');
    list.innerHTML = day.tasks.map(function (t, i) { return PC.taskHtml(day, t, i); }).join('');
    PC.bindToggle(list, function () { renderToday(); renderStats(); });
  }

  /* ---------- 章节进度 ---------- */
  function renderChapters() {
    var host = document.getElementById('chapter-grid');
    if (!host) return;
    var s = RR.stats();
    host.innerHTML = RR.CHAPTERS.map(function (c) {
      var st = s.byChapter[c.id] || { total: 0, answered: 0 };
      var pct = st.total ? Math.round(st.answered / st.total * 100) : 0;
      var href = c.id === 0 ? RR.quizUrl({ mode: 'chapter', chapter: 0, start: 1 }) : 'knowledge.html#ch' + c.id;
      return '<a class="chapter-card" href="' + href + '">' +
        '<div class="top"><span class="num">第 ' + (c.id === 0 ? '综合' : c.id) + ' 章</span><span class="emoji">' + c.emoji + '</span></div>' +
        '<h3>' + RR.esc(c.name) + '</h3>' +
        '<div class="desc">' + RR.esc(c.short) + '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="meta"><span>已练 ' + st.answered + '/' + st.total + '</span><span>' + pct + '%</span></div>' +
        '</a>';
    }).join('');
  }

  /* ---------- 模拟卷 ---------- */
  function renderPapers() {
    var host = document.getElementById('paper-grid');
    if (!host) return;
    var letters = ['A', 'B', 'C', 'D', 'E'];
    host.innerHTML = letters.map(function (L) {
      var qs = RR.allQuestions().filter(function (q) { return q.setLetter === L; });
      var pts = qs.reduce(function (a, q) { return a + (q.points || 0); }, 0);
      return '<a class="card card-pad" style="display:block;text-decoration:none;color:inherit" href="' + RR.quizUrl({ mode: 'paper', set: L, start: 1 }) + '">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">' +
          '<span class="tag tag-blue">全真模拟</span><span class="small muted">90 分钟</span></div>' +
        '<h3 style="font-size:17px;margin-bottom:4px">' + L + ' 卷</h3>' +
        '<div class="small muted">' + qs.length + ' 题 · 满分 ' + (pts || 100) + ' 分</div>' +
        '<div class="bar" style="margin-top:12px"><i style="width:' + (qs.length ? 100 : 0) + '%"></i></div>' +
        '<div style="margin-top:10px;font-size:13px;font-weight:800;color:var(--brand)">开始作答 →</div>' +
        '</a>';
    }).join('');
  }

  function renderAll() {
    renderStats();
    renderToday();
    renderChapters();
    renderPapers();
  }

  tickCountdown();
  setInterval(tickCountdown, 30000);
  renderAll();

  // 从其他页面返回时刷新数据
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) renderAll();
  });
})();
