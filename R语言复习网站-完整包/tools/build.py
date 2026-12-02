# -*- coding: utf-8 -*-
"""组装知识库页面 + 校验数据文件 + 生成可上传的站点清单
用法：python tools/build.py
"""
import os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, 'tools')
KB = os.path.join(ROOT, 'data', 'kb')
NODE = r"C:\Users\yangrongxin\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"

PLACEHOLDER = """    <section class="chapter" id="ch{n}">
      <header class="chapter-head">
        <div class="chapter-kicker">第 {n} 章</div>
        <h2>待补充</h2>
        <p class="chapter-lead">该章内容正在生成中，请稍后刷新。</p>
      </header>
    </section>"""

def validate_fragment(path):
    try:
        from lxml import html as LH
    except ImportError:
        print('  ! lxml 不可用，跳过 HTML 校验')
        return True
    s = open(path, encoding='utf-8').read()
    try:
        LH.fromstring('<div>' + s + '</div>')
        return True
    except Exception as e:
        print('  ! HTML 片段不合法:', path, e)
        return False

def build_knowledge():
    frags = []
    ok = True
    for i in range(1, 6):
        p = os.path.join(KB, 'ch%d.html' % i)
        if os.path.exists(p):
            if not validate_fragment(p):
                ok = False
            frags.append(open(p, encoding='utf-8').read())
            n_sec = len(re.findall(r'class="kb-section"', frags[-1]))
            print('  ch%d: %6d 字符, %d 节' % (i, len(frags[-1]), n_sec))
        else:
            print('  ch%d: 缺失，使用占位内容' % i)
            frags.append(PLACEHOLDER.format(n=i))
    tpl = open(os.path.join(TOOLS, 'knowledge.template.html'), encoding='utf-8').read()
    out = tpl.replace('<!-- KB_CONTENT -->', '\n'.join(frags))
    open(os.path.join(ROOT, 'knowledge.html'), 'w', encoding='utf-8').write(out)
    print('  -> knowledge.html 生成完成 (%d KB)' % (len(out.encode('utf-8')) // 1024))
    return ok

def node_check(path):
    if not os.path.exists(NODE):
        print('  ~ 未找到 node，跳过 JS 校验:', path)
        return True
    r = subprocess.run([NODE, '--check', path], capture_output=True, text=True)
    if r.returncode != 0:
        print('  ! JS 语法错误:', path)
        print(r.stderr[:1200])
        return False
    print('  ok', os.path.relpath(path, ROOT))
    return True

def check_js():
    ok = True
    for rel in ['data/questions-exam.js', 'data/questions-extra.js',
                'assets/common.js', 'assets/home.js', 'assets/knowledge.js',
                'assets/quiz.js', 'assets/plan.js', 'assets/plan-core.js',
                'assets/plan-data.js', 'sw.js']:
        p = os.path.join(ROOT, rel)
        if os.path.exists(p):
            if not node_check(p):
                ok = False
    return ok

def inventory():
    files = []
    skip_dirs = {'tools', 'data/kb', 'deploy', 'dist', '.git'}
    for base, dirs, fs in os.walk(ROOT):
        relbase = os.path.relpath(base, ROOT).replace('\\', '/')
        if relbase in skip_dirs:
            dirs[:] = []
            continue
        for f in fs:
            rel = os.path.relpath(os.path.join(base, f), ROOT).replace('\\', '/')
            if rel.startswith(('tools/', 'data/kb/', 'deploy/')):
                continue
            files.append(rel)
    files.sort()
    total = sum(os.path.getsize(os.path.join(ROOT, f)) for f in files)
    print('站点文件 %d 个，合计 %.1f MB' % (len(files), total / 1024 / 1024))
    for f in files:
        print('   ', f)
    return files

if __name__ == '__main__':
    print('== 校验 JS ==')
    js_ok = check_js()
    print('== 校验题库 ==')
    v = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'validate_questions.py')])
    q_ok = v.returncode == 0
    print('== 组装知识库 ==')
    kb_ok = build_knowledge()
    print('== 站点清单 ==')
    inventory()
    sys.exit(0 if js_ok and kb_ok and q_ok else 1)
