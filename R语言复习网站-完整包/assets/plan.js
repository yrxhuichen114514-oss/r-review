/* ============================================================
   复习计划页：阶段、每日任务、打卡进度
   ============================================================ */
(function () {
  'use strict';
  var RR = window.RR, PC = window.PlanCore;
  var PLAN = PC.plan;

  function renderLegend() {
    document.getElementById('phase-legend').innerHTML = PC.phases.map(function (p) {
      return '<span class="phase-pill ' + p.color + '">' + p.name + ' · ' + p.range + '</span>';
    }).join('');
  }

  function renderOverview() {
    var host = document.getElementById('plan-overview');
    var o = PC.overall();
    var cd = RR.countdown();
    var today = PC.todayDay();
    var phase = PC.phaseOf(today ? today.phase : 1);
    host.innerHTML = [
      { k: '总任务完成度', v: o.pct + '<small>%</small>', b: o.done + ' / ' + o.total + ' 项任务' },
      { k: '完整打卡天数', v: o.daysDone + '<small>/ ' + o.days + ' 天</small>', b: '每天完成全部任务' },
      { k: '距离考试', v: (cd.passed ? '—' : cd.d) + '<small>天</small>', b: '12 月 30 日下午' },
      { k: '当前阶段', v: '<small style="font-size:17px">' + phase.name + '</small>', b: '按计划走，不慌' }
    ].map(function (it) {
      return '<div class="ov-card"><div class="k">' + it.k + '</div><div class="v">' + it.v + '</div><div class="small muted">' + it.b + '</div></div>';
    }).join('');
    var cdEl = document.getElementById('plan-countdown');
    if (cdEl) {
      cdEl.textContent = cd.passed ? '考试已结束' : '今天 ' + RR.fmtDate(RR.todayKey(), true) + ' · 距考试还有 ' + cd.d + ' 天 ' + cd.h + ' 小时';
    }
  }

  function dayCard(day) {
    var p = PC.progress(day);
    var ph = PC.phaseOf(day.phase);
    var today = PC.isToday(day);
    var past = day.date < RR.todayKey();
    var cls = 'day-card' + (today ? ' today' : '') + (past && !p.complete ? ' past' : '') + (day.phase === 5 ? ' exam' : '');
    var tasks = day.tasks.map(function (t, i) { return PC.taskHtml(day, t, i); }).join('');
    return '<div class="' + cls + '" data-day="' + day.date + '" id="' + (today ? 'plan-today' : 'day-' + day.date) + '">' +
      '<div class="day-head">' +
        '<span class="day-date">' + RR.fmtDate(day.date) + '</span>' +
        '<span class="day-week">周' + RR.weekday(day.date) + '</span>' +
        '<span class="phase-pill ' + ph.color + '">' + ph.name + '</span>' +
        (today ? '<span class="tag tag-blue">今天</span>' : '') +
        (day.phase === 5 ? '<span class="tag tag-star">考试日</span>' : '') +
        '<span class="day-done-badge"' + (p.complete ? '' : ' style="display:none"') + '>已打卡 🎉</span>' +
      '</div>' +
      '<div class="day-title">' + RR.esc(day.title) + '</div>' +
      '<div class="day-tasks">' + tasks + '</div>' +
      '<div class="day-progress"><div class="bar"><i style="width:' + p.pct + '%"></i></div><span class="prog-text">' + p.done + '/' + p.total + '</span></div>' +
      '</div>';
  }

  function renderTimeline() {
    var host = document.getElementById('timeline');
    host.innerHTML = PLAN.map(dayCard).join('');

    host.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-toggle-day]');
      if (btn) {
        var day = PC.byDate(btn.getAttribute('data-toggle-day'));
        var idx = +btn.getAttribute('data-toggle-idx');
        var on = PC.isDone(day.date, idx);
        // PlanCore.bindToggle 已处理状态切换；这里只更新卡片进度
        updateCard(day);
        renderOverview();
      }
    });
  }

  function updateCard(day) {
    var card = document.querySelector('.day-card[data-day="' + day.date + '"]');
    if (!card) return;
    var p = PC.progress(day);
    var bar = card.querySelector('.day-progress .bar > i');
    if (bar) bar.style.width = p.pct + '%';
    var pt = card.querySelector('.prog-text');
    if (pt) pt.textContent = p.done + '/' + p.total;
    var badge = card.querySelector('.day-done-badge');
    if (badge) badge.style.display = p.complete ? '' : 'none';
  }

  function scrollToday() {
    var el = document.querySelector('.day-card.today');
    if (!el) el = document.querySelector('.day-card');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  renderLegend();
  renderOverview();
  renderTimeline();
  PC.bindToggle(document.getElementById('timeline'), function () { /* 状态由 tap 处理 */ });

  document.getElementById('jump-today').addEventListener('click', scrollToday);

  // 首次进入自动定位今天（单文件 SPA 模式下由路由控制，避免在别的页面乱滚）
  setTimeout(function () {
    if (window.__SPA__) return;
    if (PC.isToday(PC.todayDay())) scrollToday();
  }, 350);

  setInterval(renderOverview, 60000);
})();
