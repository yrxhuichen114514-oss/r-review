# -*- coding: utf-8 -*-
"""把多页站点打包成一个单 HTML 文件（首页/知识库/刷题/计划都在里面）。
用法：python tools/build_singlefile.py
输出：R语言期末冲刺-单文件版.html
"""
import os, re, sys
from lxml import html as LH

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'R语言期末冲刺-单文件版.html')


def read(rel):
    return open(os.path.join(ROOT, rel), encoding='utf-8').read()


def page_fragment(name):
    doc = LH.parse(os.path.join(ROOT, name + '.html')).getroot()
    body = doc.body
    parts = []
    for el in body:
        if el.tag == 'script':
            continue
        if (el.get('id') or '') in ('app-header', 'site-footer', 'bottom-nav'):
            continue
        parts.append(LH.tostring(el, encoding='unicode'))
    return '\n'.join(parts)


def main():
    css = read('assets/style.css')
    css += '\n/* ===== 单文件版 SPA ===== */\n.page{display:none}\n.page.active{display:block}\n'
    js_files = [
        'data/questions-exam.js',
        'data/questions-extra.js',
        'assets/common.js',
        'assets/plan-data.js',
        'assets/plan-core.js',
        'assets/home.js',
        'assets/knowledge.js',
        'assets/plan.js',
        'assets/quiz.js',
        'assets/singlefile-router.js',
    ]
    scripts = []
    for f in js_files:
        t = read(f)
        if '</script' in t.lower():
            raise SystemExit('文件里有 </script，不能内联: ' + f)
        scripts.append(t)

    frags = {n: page_fragment(n) for n in ['index', 'knowledge', 'quiz', 'plan']}

    # 检查重复 id
    seen, dups = {}, []
    for n, f in frags.items():
        for i in re.findall(r'\bid="([^"]+)"', f):
            if i in seen:
                dups.append(i + ' (' + seen[i] + ', ' + n + ')')
            seen[i] = n
    if dups:
        print('警告：重复 id', dups)

    theme_script = """try {
  var _t = JSON.parse(localStorage.getItem('rr.theme'));
  if (!_t) _t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', _t);
} catch (e) {}"""

    html = """<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#1e3a8a">
<meta name="description" content="R 语言期末复习与刷题网站单文件版：知识库、5 套期末卷、课堂练习、错题本、29 天复习计划">
<title>R 语言期末冲刺 · 复习与刷题</title>
<style>
%s
</style>
<script>
%s
</script>
</head>
<body data-page="home">
<div id="app-header"></div>

<div class="page active" id="page-home">
%s
</div>

<div class="page" id="page-knowledge">
%s
</div>

<div class="page" id="page-quiz">
%s
</div>

<div class="page" id="page-plan">
%s
</div>

<footer id="site-footer"></footer>
<div id="bottom-nav"></div>

<script>
%s
</script>
</body>
</html>
""" % (css, theme_script, frags['index'], frags['knowledge'], frags['quiz'], frags['plan'],
       '\n</script>\n<script>\n'.join(scripts))

    open(OUT, 'w', encoding='utf-8').write(html)
    # 再放一份命名为 index.html，方便直接上传到 GitHub Pages
    single_dir = os.path.join(ROOT, 'single')
    os.makedirs(single_dir, exist_ok=True)
    open(os.path.join(single_dir, 'index.html'), 'w', encoding='utf-8').write(html)
    size = os.path.getsize(OUT)
    print('单文件版生成完成：%s（%.0f KB）' % (os.path.basename(OUT), size / 1024))
    print('另存一份：single/index.html（可直接上传 GitHub，或改名后使用）')


if __name__ == '__main__':
    main()
