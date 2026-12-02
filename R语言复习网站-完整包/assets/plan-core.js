/* ============================================================
   复习计划：数据读取、打卡状态、任务渲染（首页与计划页共用）
   ============================================================ */
(function () {
  'use strict';
  var RR = window.RR;
  var PLAN = window.__PLAN__ || [];
  var PHASES = window.__PLAN_PHASES__ || [];

  function byDate(k) {
    for (var i = 0; i < PLAN.length; i++) if (PLAN[i].date === k) return PLAN[i];
    return null;
  }
  function phaseOf(id) {
    for (var i = 0; i < PHASES.length; i++) if (PHASES[i].id === id) return PHASES[i];
    return { id: id, name: '冲刺', color: 'phase-4' };
  }
  function daysState() { return RR.store.get('days', {}); }
  function isDone(k, i) {
    var d = daysState()[k];
    return !!(d && d.t && d.t[i]);
  }
  function toggle(k, i) {
    var all = daysState();
    var d = all[k] || { t: {} };
    d.t = d.t || {};
    if (d.t[i]) delete d.t[i]; else d.t[i] = 1;
    all[k] = d;
    RR.store.set('days', all);
    return !!d.t[i];
  }
  function progress(day) {
    var total = day.tasks.length, done = 0;
    day.tasks.forEach(function (t, i) { if (isDone(day.date, i)) done++; });
    return { done: done, total: total, pct: total ? Math.round(done / total * 100) : 0, complete: done === total };
  }
  function href(link) {
    if (!link) return null;
    if (link.page === 'knowledge') return 'knowledge.html' + (link.hash || '');
    if (link.page === 'plan') {
      var h = (link.hash === '#today' || !link.hash) ? '#plan-today' : link.hash;
      return 'plan.html' + h;
    }
    return RR.quizUrl({
      mode: link.mode || 'random', chapter: link.chapter, count: link.count,
      set: link.set, start: link.start
    });
  }
  function todayDay() {
    var k = RR.todayKey();
    if (byDate(k)) return byDate(k);
    // 今天不在计划里：取最近的下一天；都过了就取最后一天
    for (var i = 0; i < PLAN.length; i++) if (PLAN[i].date > k) return PLAN[i];
    return PLAN[PLAN.length - 1];
  }
  function isToday(day) { return day.date === RR.todayKey(); }

  function taskHtml(day, t, i, opts) {
    opts = opts || {};
    var done = isDone(day.date, i);
    var h = href(t.link);
    var linkHtml = h ? '<a class="t-link" href="' + h + '">' + RR.esc(t.linkText || '去学习') + ' →</a>' : '';
    return '<div class="task' + (done ? ' done' : '') + (opts.dayTask ? ' day-task' : '') + '" data-day="' + day.date + '" data-idx="' + i + '">' +
      '<button class="task-check" data-toggle-day="' + day.date + '" data-toggle-idx="' + i + '" aria-label="标记完成">' + (done ? '✓' : '') + '</button>' +
      '<div class="t-body"><div class="t-text">' + RR.esc(t.text) + '</div>' +
      '<div class="t-sub">' + (t.min ? '约 ' + t.min + ' 分钟' : '') + '</div></div>' +
      linkHtml + '</div>';
  }

  function bindToggle(host, after) {
    if (!host) return;
    host.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-toggle-day]');
      if (!btn) return;
      e.preventDefault();
      var on = toggle(btn.getAttribute('data-toggle-day'), +btn.getAttribute('data-toggle-idx'));
      var card = btn.closest('.task');
      if (card) card.classList.toggle('done', on);
      btn.textContent = on ? '✓' : '';
      if (on) RR.toast('打卡成功，继续保持 💪');
      if (after) after();
    });
  }

  function overall() {
    var total = 0, done = 0, daysDone = 0;
    PLAN.forEach(function (day) {
      var p = progress(day);
      total += p.total; done += p.done;
      if (p.complete) daysDone++;
    });
    return { total: total, done: done, pct: total ? Math.round(done / total * 100) : 0, daysDone: daysDone, days: PLAN.length };
  }

  window.PlanCore = {
    plan: PLAN,
    phases: PHASES,
    byDate: byDate,
    phaseOf: phaseOf,
    isDone: isDone,
    toggle: toggle,
    progress: progress,
    href: href,
    todayDay: todayDay,
    isToday: isToday,
    taskHtml: taskHtml,
    bindToggle: bindToggle,
    overall: overall
  };
})();
