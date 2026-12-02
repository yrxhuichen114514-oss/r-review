/* ============================================================
   知识库：目录、滚动定位、章节进度、已学标记、代码复制
   ============================================================ */
(function () {
  'use strict';
  var RR = window.RR;

  function secsState() { return RR.store.get('secs', {}); }
  function isSecDone(id) { return !!secsState()[id]; }
  function toggleSec(id) {
    var s = secsState();
    if (s[id]) delete s[id]; else s[id] = 1;
    RR.store.set('secs', s);
    return !!s[id];
  }
  function chapterNum(el) {
    var n = el.getAttribute('data-chapter');
    return n === null ? 0 : +n;
  }
  function chapterSections(el) {
    return Array.prototype.slice.call(el.querySelectorAll('.kb-section'));
  }
  function chapterDone(el) {
    var list = chapterSections(el);
    var done = list.filter(function (s) { return isSecDone(s.id); }).length;
    return { done: done, total: list.length, pct: list.length ? Math.round(done / list.length * 100) : 0 };
  }

  /* ---------------- 构建目录 ---------------- */
  function buildSidebar() {
    var side = document.getElementById('kb-side');
    var mob = document.getElementById('kb-mobile-toc-inner');
    var chapters = document.querySelectorAll('.chapter');
    var sideHtml = '<div class="side-title">目录</div>';
    var mobHtml = '';
    chapters.forEach(function (ch, ci) {
      var n = chapterNum(ch);
      var h2 = ch.querySelector('h2');
      var title = h2 ? h2.textContent.trim() : '第 ' + n + ' 章';
      sideHtml += '<a class="ch-link" href="#' + ch.id + '"><span class="n">' + (n ? '0' + n : '综') + '</span>' + RR.esc(title) + '</a>';
      var secs = chapterSections(ch);
      if (secs.length) {
        sideHtml += '<div class="secs">';
        secs.forEach(function (s) {
          var h3 = s.querySelector('h3');
          if (!h3) return;
          sideHtml += '<a href="#' + s.id + '">' + RR.esc(h3.textContent.replace(/已学/g, '').trim()) + '</a>';
        });
        sideHtml += '</div>';
      }
      mobHtml += '<a href="#' + ch.id + '">' + (n ? '第' + n + '章' : '综合') + '</a>';
    });
    side.innerHTML = sideHtml;
    if (mob) mob.innerHTML = mobHtml;
  }

  /* ---------------- 概览卡 ---------------- */
  function renderOverview() {
    var host = document.getElementById('kb-overview');
    if (!host) return;
    var chapters = document.querySelectorAll('.chapter');
    var rows = '';
    chapters.forEach(function (ch) {
      var n = chapterNum(ch);
      var h2 = ch.querySelector('h2');
      var title = h2 ? h2.textContent.trim() : '';
      var p = chapterDone(ch);
      rows += '<a class="kb-ov-row" href="#' + ch.id + '">' +
        '<span class="ov-ch">第 ' + n + ' 章</span>' +
        '<span class="ov-title">' + RR.esc(title) + '</span>' +
        '<div class="bar ov-bar"><i style="width:' + p.pct + '%"></i></div>' +
        '<span class="ov-secs">' + p.done + '/' + p.total + ' 节</span></a>';
    });
    host.innerHTML = rows;
  }

  /* ---------------- 标注章节 & 小节 ---------------- */
  function decorate() {
    document.querySelectorAll('.chapter').forEach(function (ch) {
      var n = chapterNum(ch);
      // 章头按钮
      var meta = ch.querySelector('.chapter-meta');
      if (meta && !meta.querySelector('.ch-actions')) {
        var box = document.createElement('div');
        box.className = 'ch-actions';
        box.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;align-items:center';
        box.innerHTML =
          '<a class="btn btn-sm btn-primary" href="' + RR.quizUrl({ mode: 'chapter', chapter: n, count: 10, start: 1 }) + '">✍️ 刷本章 10 题</a>' +
          '<a class="btn btn-sm" href="' + RR.quizUrl({ mode: 'chapter', chapter: n, count: 'all' }) + '">本章全部题目</a>' +
          '<span class="small muted ch-progress-label"></span>';
        meta.parentNode.insertBefore(box, meta.nextSibling);
      }
      updateChapterProgress(ch);
      // 小节「已学」按钮
      chapterSections(ch).forEach(function (s) {
        var h3 = s.querySelector('h3');
        if (!h3 || h3.querySelector('.sec-done')) return;
        var btn = document.createElement('button');
        var on = isSecDone(s.id);
        btn.className = 'sec-done' + (on ? ' on' : '');
        btn.innerHTML = on ? '✓ 已学' : '标记已学';
        btn.addEventListener('click', function () {
          var state = toggleSec(s.id);
          btn.className = 'sec-done' + (state ? ' on' : '');
          btn.innerHTML = state ? '✓ 已学' : '标记已学';
          if (state) RR.toast('已标记，继续保持 📚');
          updateChapterProgress(ch);
          renderOverview();
        });
        h3.appendChild(btn);
      });
    });
  }
  function updateChapterProgress(ch) {
    var p = chapterDone(ch);
    var label = ch.querySelector('.ch-progress-label');
    if (label) label.textContent = '本章已学 ' + p.done + '/' + p.total + ' 节（' + p.pct + '%）';
  }

  /* ---------------- 代码复制 ---------------- */
  function decorateCode() {
    document.querySelectorAll('pre.code').forEach(function (pre) {
      if (pre.parentNode.classList.contains('pre-wrap')) return;
      var wrap = document.createElement('div');
      wrap.className = 'pre-wrap';
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      var btn = document.createElement('button');
      btn.className = 'copy-btn';
      btn.textContent = '复制';
      btn.addEventListener('click', function () {
        var text = pre.textContent;
        function done() { btn.textContent = '已复制 ✓'; setTimeout(function () { btn.textContent = '复制'; }, 1500); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(fallback);
        } else fallback();
        function fallback() {
          try {
            var ta = document.createElement('textarea');
            ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            document.execCommand('copy'); ta.remove(); done();
          } catch (e) { RR.toast('复制失败，请手动选择代码'); }
        }
      });
      wrap.appendChild(btn);
    });
  }

  /* ---------------- 滚动高亮 ---------------- */
  function initScrollSpy() {
    var sections = Array.prototype.slice.call(document.querySelectorAll('.kb-section, .chapter'));
    if (!sections.length) return;
    var side = document.getElementById('kb-side');
    var mob = document.getElementById('kb-mobile-toc-inner');
    var offset = 90;
    function onScroll() {
      var cur = sections[0];
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top - offset <= 0) cur = sections[i];
        else break;
      }
      if (!cur) return;
      var id = cur.id;
      if (side) {
        side.querySelectorAll('a').forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
      if (mob) {
        var ch = cur.closest ? cur.closest('.chapter') : null;
        if (cur.classList.contains('chapter')) ch = cur;
        var cid = ch ? ch.id : '';
        mob.querySelectorAll('a').forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + cid);
        });
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function init() {
    if (!document.querySelector('.chapter')) {
      document.getElementById('kb-content').innerHTML =
        '<div class="card card-pad empty"><div class="e-ic">🚧</div><h3>知识库内容生成中</h3><p>请稍后刷新</p></div>';
      return;
    }
    buildSidebar();
    renderOverview();
    decorate();
    decorateCode();
    initScrollSpy();
    // 章内跳转按钮刷新进度
    window.addEventListener('focus', function () { renderOverview(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
