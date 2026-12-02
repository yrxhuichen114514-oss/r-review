/* ============================================================
   R 语言期末复习 · 公共脚本
   本地存储、统计、顶栏/底栏、倒计时、Toast
   ============================================================ */
(function () {
  'use strict';

  var EXAM_AT = new Date('2026-12-30T14:30:00+08:00');

  var CHAPTERS = [
    { id: 1, name: 'R 语言介绍', emoji: '🚀', short: '赋值 · 运算 · 路径 · 包', desc: 'R 是什么、怎么安装包、赋值与运算符、工作目录。开胃菜，先把“手感”建立起来。' },
    { id: 2, name: 'R 变量', emoji: '🧮', short: '向量 · 矩阵 · 数据框 · 列表 · 日期', desc: '全卷分值最高的一章。向量下标、矩阵按列填充、数据框访问、merge、列表、日期都在这里。' },
    { id: 3, name: '控制流框架', emoji: '🔁', short: '函数 · 分支 · 循环 · apply', desc: 'if / ifelse / switch、for / while / repeat、break 与 next、apply / lapply / sapply。' },
    { id: 4, name: '数据输入输出', emoji: '📂', short: 'read · write · sink · cat', desc: 'read.table / read.csv、write.table / write.csv、sink + cat 写日志，参数默认值最爱考。' },
    { id: 5, name: '数据预处理', emoji: '🧪', short: '重编码 · cut · 字符串 · 正则', desc: '逻辑重编码、cut 分组、subset / split、nchar / substr、strsplit、grep / gsub、regmatches 提取。' },
    { id: 0, name: '综合大题', emoji: '🎯', short: '简答 · 程序设计', desc: '跨章节综合题与 5 套卷的简答题、程序设计题，按“特征提取 → 子集提取 → 重编码”套路练。' }
  ];

  /* ---------------- 存储 ---------------- */
  var PREFIX = 'rr.';
  var store = {
    get: function (key, dflt) {
      try {
        var raw = localStorage.getItem(PREFIX + key);
        if (raw === null) return dflt;
        return JSON.parse(raw);
      } catch (e) { return dflt; }
    },
    set: function (key, val) {
      try { localStorage.setItem(PREFIX + key, JSON.stringify(val)); } catch (e) {}
    },
    del: function (key) {
      try { localStorage.removeItem(PREFIX + key); } catch (e) {}
    }
  };

  /* ---------------- 通用工具 ---------------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function parseDay(key) {
    var p = key.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function weekday(key) {
    return '日一二三四五六'[parseDay(key).getDay()];
  }
  function fmtDate(key, withWeek) {
    var d = parseDay(key);
    var s = (d.getMonth() + 1) + '月' + d.getDate() + '日';
    return withWeek ? s + ' 周' + weekday(key) : s;
  }
  function chapterById(id) {
    for (var i = 0; i < CHAPTERS.length; i++) if (CHAPTERS[i].id === +id) return CHAPTERS[i];
    return { id: id, name: '综合', emoji: '🎯', short: '' };
  }
  function typeName(t) {
    return { choice: '选择题', fill: '填空题', short: '简答题', code: '程序设计' }[t] || t;
  }
  function diffClass(d) {
    return d === '易' ? 'tag-ok' : d === '难' ? 'tag-bad' : 'tag-warn';
  }
  function allQuestions() {
    var a = window.__EXAM_QUESTIONS__ || [];
    var b = window.__CLASS_QUESTIONS__ || [];
    return a.concat(b);
  }
  function qById(id) {
    var list = allQuestions();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function quizUrl(obj) {
    obj = obj || {};
    var p = [];
    for (var k in obj) {
      if (!obj.hasOwnProperty(k)) continue;
      if (obj[k] === null || obj[k] === undefined || obj[k] === false) continue;
      p.push(encodeURIComponent(k) + '=' + encodeURIComponent(obj[k]));
    }
    return 'quiz.html' + (p.length ? '?' + p.join('&') : '');
  }

  /* ---------------- 统计 ---------------- */
  function stats() {
    var seen = store.get('seen', {});
    var wrong = store.get('wrong', {});
    var fav = store.get('fav', {});
    var list = allQuestions();
    var answered = 0, right = 0, attempts = 0;
    list.forEach(function (q) {
      var s = seen[q.id];
      if (s) {
        answered++;
        attempts += s.n || 0;
        right += s.right || 0;
      }
    });
    var byChapter = {};
    CHAPTERS.forEach(function (c) { byChapter[c.id] = { total: 0, answered: 0, right: 0, attempts: 0 }; });
    list.forEach(function (q) {
      var c = byChapter[q.chapter] || (byChapter[q.chapter] = { total: 0, answered: 0, right: 0, attempts: 0 });
      c.total++;
      var s = seen[q.id];
      if (s) {
        c.answered++;
        c.right += s.right || 0;
        c.attempts += s.n || 0;
      }
    });
    return {
      total: list.length,
      answered: answered,
      right: right,
      attempts: attempts,
      wrong: Object.keys(wrong).length,
      fav: Object.keys(fav).length,
      accuracy: attempts ? Math.round(right / attempts * 100) : 0,
      coverage: list.length ? Math.round(answered / list.length * 100) : 0,
      byChapter: byChapter
    };
  }

  function bumpActivity(n) {
    var key = todayKey();
    var act = store.get('activity', {});
    act[key] = (act[key] || 0) + (n || 1);
    store.set('activity', act);
  }
  function streak() {
    var act = store.get('activity', {});
    var n = 0, d = new Date();
    for (var i = 0; i < 400; i++) {
      var key = todayKey(d);
      if (act[key]) { n++; d.setDate(d.getDate() - 1); }
      else if (i === 0) { d.setDate(d.getDate() - 1); }
      else break;
    }
    return n;
  }

  function markResult(q, correct, opts) {
    opts = opts || {};
    var seen = store.get('seen', {});
    var s = seen[q.id] || { n: 0, right: 0 };
    s.n++;
    if (correct) s.right++;
    s.last = Date.now();
    s.lastOK = !!correct;
    seen[q.id] = s;
    store.set('seen', seen);
    var wrong = store.get('wrong', {});
    if (!correct && !opts.noWrong) {
      wrong[q.id] = { t: Date.now(), n: (wrong[q.id] && wrong[q.id].n || 0) + 1 };
      store.set('wrong', wrong);
    }
    if (correct) {
      if (wrong[q.id]) { delete wrong[q.id]; store.set('wrong', wrong); }
    }
    bumpActivity(1);
  }

  function toggleFav(id) {
    var fav = store.get('fav', {});
    if (fav[id]) delete fav[id]; else fav[id] = 1;
    store.set('fav', fav);
    return !!fav[id];
  }

  /* ---------------- 主题 ---------------- */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    store.set('theme', t);
    var btn = document.querySelector('[data-theme-toggle]');
    if (btn) btn.innerHTML = t === 'dark' ? '☀️' : '🌙';
  }
  function initTheme() {
    var t = store.get('theme', null);
    if (!t) {
      t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    applyTheme(t);
  }

  /* ---------------- 倒计时 ---------------- */
  function countdown() {
    var diff = EXAM_AT - new Date();
    if (diff < 0) return { d: 0, h: 0, m: 0, passed: true, text: '考试已结束' };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor(diff % 86400000 / 3600000),
      m: Math.floor(diff % 3600000 / 60000),
      passed: false
    };
  }

  /* ---------------- 顶栏 / 底栏 ---------------- */
  var NAV = [
    { href: 'index.html', label: '首页', ic: '🏠', page: 'home' },
    { href: 'knowledge.html', label: '知识库', ic: '📚', page: 'knowledge' },
    { href: 'quiz.html', label: '刷题', ic: '✍️', page: 'quiz' },
    { href: 'plan.html', label: '复习计划', ic: '🗓️', page: 'plan' },
    { href: 'quiz.html?mode=wrong', label: '错题本', ic: '🔖', page: 'wrong' }
  ];

  function activePage() {
    if (window.__ACTIVE_PAGE__) return window.__ACTIVE_PAGE__;
    var page = document.body.getAttribute('data-page') || '';
    if (page === 'quiz' && /[?&]mode=wrong/.test(location.search)) return 'wrong';
    return page;
  }
  function renderHeader() {
    var host = document.getElementById('app-header');
    if (!host) return;
    var page = activePage();
    var links = NAV.map(function (n) {
      return '<a href="' + n.href + '" class="' + (n.page === page ? 'active' : '') + '">' + n.label + '</a>';
    }).join('');
    var s = streak();
    host.className = 'site-header';
    host.innerHTML =
      '<div class="inner">' +
        '<a class="logo" href="index.html"><span class="mark">R</span><span>R 语言期末冲刺<span class="sub">2026-12-30 下午 · 1.5h</span></span></a>' +
        '<nav class="top-nav">' + links + '</nav>' +
        '<div class="header-actions">' +
          (s > 0 ? '<span class="streak-pill">🔥 连续 ' + s + ' 天</span>' : '') +
          '<button class="icon-btn" data-theme-toggle aria-label="切换深色模式" title="切换深色/浅色">🌙</button>' +
        '</div>' +
      '</div>';
    host.querySelector('[data-theme-toggle]').addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
  }
  function renderBottomNav() {
    var page = activePage();
    var host = document.getElementById('bottom-nav');
    if (!host) return;
    host.className = 'bottom-nav';
    host.innerHTML = NAV.map(function (n) {
      return '<a href="' + n.href + '" class="' + (n.page === page ? 'active' : '') + '"><span class="ic">' + n.ic + '</span>' + n.label + '</a>';
    }).join('');
  }
  function renderFooter() {
    var host = document.getElementById('site-footer');
    if (!host) return;
    host.className = 'site-footer';
    host.innerHTML =
      '<div><b>R 语言期末冲刺</b> · 为 2026-12-30 下午的考试而生</div>' +
      '<div>知识库整理自老师课件与复习讲义 · 题库含 5 套期末卷 + 课堂练习 · 不考数组、数据重塑、car::recode、eigen/svd、时间序列 ts</div>' +
      '<div class="small">建议用 Chrome / Edge / Safari 浏览器打开 · 进度保存在本机浏览器</div>';
  }

  /* ---------------- Toast ---------------- */
  function toast(msg, ms) {
    var host = document.querySelector('.toast-host');
    if (!host) {
      host = document.createElement('div');
      host.className = 'toast-host';
      document.body.appendChild(host);
    }
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { el.remove(); }, 280);
    }, ms || 2000);
  }

  /* ---------------- PWA ---------------- */
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    try {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    } catch (e) {}
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    initTheme();
    renderHeader();
    renderBottomNav();
    renderFooter();
    registerSW();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }

  window.RR = {
    CHAPTERS: CHAPTERS,
    EXAM_AT: EXAM_AT,
    store: store,
    esc: esc,
    pad: pad,
    todayKey: todayKey,
    parseDay: parseDay,
    weekday: weekday,
    fmtDate: fmtDate,
    chapterById: chapterById,
    typeName: typeName,
    diffClass: diffClass,
    allQuestions: allQuestions,
    qById: qById,
    quizUrl: quizUrl,
    stats: stats,
    streak: streak,
    markResult: markResult,
    toggleFav: toggleFav,
    toggleFavState: function (id) { return !!(store.get('fav', {})[id]); },
    countdown: countdown,
    toast: toast,
    applyTheme: applyTheme,
    renderHeader: renderHeader,
    renderBottomNav: renderBottomNav,
    renderFooter: renderFooter
  };
})();
