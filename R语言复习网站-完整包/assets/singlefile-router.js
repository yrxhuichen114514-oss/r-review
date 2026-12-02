/* ============================================================
   单文件版路由：把首页/知识库/刷题/计划装进一个 HTML
   页面通过 #/home、#/knowledge/锚点、#/quiz?mode=... 切换
   ============================================================ */
(function () {
  'use strict';
  window.__SPA__ = true;

  var RR = window.RR;
  var Q = null;                       // 等 quiz.js 初始化后再赋值
  var CURRENT = '';
  var SCROLL = {};

  var TITLES = {
    home: 'R 语言期末冲刺 · 复习与刷题',
    knowledge: '知识库 · R 语言期末冲刺',
    quiz: '刷题 · R 语言期末冲刺',
    plan: '复习计划 · R 语言期末冲刺'
  };

  function allPages() { return document.querySelectorAll('.page'); }

  function parseRoute() {
    var h = location.hash.replace(/^#\/?/, '');
    if (!h) return { name: 'home' };
    var q = '';
    var qi = h.indexOf('?');
    if (qi >= 0) { q = h.slice(qi + 1); h = h.slice(0, qi); }
    var parts = h.split('/');
    var name = parts[0] || 'home';
    var anchor = parts[1] || '';
    if (name === 'wrong') return { name: 'quiz', query: 'mode=wrong', anchor: anchor };
    if (['home', 'knowledge', 'quiz', 'plan'].indexOf(name) < 0) name = 'home';
    return { name: name, anchor: anchor, query: q };
  }

  function qs(q) {
    var o = {};
    if (!q) return o;
    q.split('&').forEach(function (kv) {
      if (!kv) return;
      var i = kv.indexOf('=');
      var k = decodeURIComponent(i < 0 ? kv : kv.slice(0, i));
      var v = i < 0 ? '' : decodeURIComponent(kv.slice(i + 1));
      o[k] = v;
    });
    return o;
  }

  function routeHash(name, anchor, query) {
    var h = '#/' + name + (anchor ? '/' + anchor : '') + (query ? '?' + query : '');
    try { history.replaceState(null, '', h); } catch (e) { location.hash = h; }
  }

  function show(name, anchor, query, opts) {
    opts = opts || {};
    if (CURRENT && CURRENT !== name) SCROLL[CURRENT] = window.scrollY;
    CURRENT = name;

    allPages().forEach(function (p) {
      p.classList.toggle('active', p.id === 'page-' + name);
    });

    var isWrong = name === 'quiz' && /(^|&)mode=wrong(&|$)/.test(query || '');
    window.__ACTIVE_PAGE__ = isWrong ? 'wrong' : name;
    document.body.setAttribute('data-page', name);
    document.body.classList.toggle('page-quiz', name === 'quiz');
    if (name !== 'quiz') document.body.classList.remove('quiz-running');

    RR.renderHeader();
    RR.renderBottomNav();
    document.title = TITLES[name] || document.title;

    if (name === 'quiz' && Q) {
      if (query) {
        var p = qs(query);
        Q.configure(p);
        if (p.start === '1') setTimeout(function () { Q.start(); }, 100);
      } else if (!Q.isRunning()) {
        Q.setup();
      }
    }

    if (!opts.updateHash) {
      var frag = anchor;
      if (name === 'plan' && (!frag || frag === 'today')) frag = '';
      routeHash(name, frag, query);
    }

    if (anchor) {
      setTimeout(function () {
        var el = document.getElementById(anchor) || (name === 'plan' ? document.querySelector('.day-card.today') : null);
        if (el) el.scrollIntoView({ block: 'start' });
      }, 90);
    } else {
      window.scrollTo(0, opts.noRestore ? 0 : (SCROLL[name] || 0));
    }
    if (name === 'knowledge') {
      setTimeout(function () { window.dispatchEvent(new Event('scroll')); }, 140);
    }
  }

  function routeFromHref(href) {
    if (!href) return null;
    var url = href, frag = '', query = '';
    var hi = url.indexOf('#');
    if (hi >= 0) { frag = url.slice(hi + 1); url = url.slice(0, hi); }
    var qi = url.indexOf('?');
    if (qi >= 0) { query = url.slice(qi + 1); url = url.slice(0, qi); }
    var file = url.split('/').pop();
    if (file === 'knowledge.html') return { name: 'knowledge', anchor: frag, query: query };
    if (file === 'quiz.html') return { name: 'quiz', anchor: frag, query: query };
    if (file === 'plan.html') return { name: 'plan', anchor: (frag === 'today' ? 'plan-today' : frag), query: query };
    if (file === 'index.html' || file === '') return { name: 'home', anchor: frag, query: query };
    return null;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href) return;

    if (href.charAt(0) === '#') {
      // 同页锚点
      var el = document.getElementById(href.slice(1));
      if (el) { e.preventDefault(); el.scrollIntoView({ block: 'start' }); }
      return;
    }
    if (/^(https?:|mailto:|tel:)/.test(href)) return;

    var r = routeFromHref(href);
    if (!r) return;
    e.preventDefault();

    if (Q && Q.isRunning()) {
      if (r.name === 'quiz' && !r.query) { e.preventDefault(); return; } // 已在做题，点「刷题」不打断
      if (!window.confirm('正在做题，离开后本次作答不会保存，确定离开吗？')) { e.preventDefault(); return; }
      Q.setup();
    }
    if (r.name === 'quiz' && !r.query && Q && Q.isRunning()) Q.setup();
    show(r.name, r.anchor, r.query);
  }, true);

  function init() {
    if (window.__SPA_INIT__) return;
    window.__SPA_INIT__ = true;
    Q = window.RR_QUIZ || null;
    var r = parseRoute();
    show(r.name, r.anchor, r.query, { noSave: true, noRestore: true, updateHash: true });
    // 为「返回上一页」保留基本的浏览器历史
    window.addEventListener('hashchange', function () {
      var rr = parseRoute();
      if (rr.name !== CURRENT) show(rr.name, rr.anchor, rr.query, { noRestore: true, updateHash: true });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
