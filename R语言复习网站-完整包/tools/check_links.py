# -*- coding: utf-8 -*-
"""检查站内链接与资源引用是否存在（含锚点）。"""
import os, re, sys
from urllib.parse import unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HTMLS = [f for f in os.listdir(ROOT) if f.endswith('.html')]

def ids_of(path):
    s = open(path, encoding='utf-8').read()
    return set(re.findall(r'\bid="([^"]+)"', s))

errs = []
checked = 0
for h in HTMLS:
    p = os.path.join(ROOT, h)
    s = open(p, encoding='utf-8').read()
    refs = re.findall(r'(?:href|src)="([^"]+)"', s)
    for ref in refs:
        if ref.startswith(('http://', 'https://', 'mailto:', 'data:', 'javascript:', '#')):
            continue
        ref = unquote(ref)
        target, _, frag = ref.partition('#')
        if not target:
            continue
        tp = os.path.join(ROOT, target.split('?')[0])
        checked += 1
        if not os.path.exists(tp):
            errs.append('%s -> 缺少文件 %s' % (h, ref))
            continue
        if frag and tp.endswith('.html'):
            if frag not in ids_of(tp):
                errs.append('%s -> 锚点不存在 %s' % (h, ref))
    # JS 里生成的 knowledge.html#chN / quiz.html?... 抽查常见锚点
    for frag in re.findall(r'knowledge\.html#ch(\d)', s):
        if 'ch' + frag not in ids_of(os.path.join(ROOT, 'knowledge.html')):
            errs.append('%s -> knowledge.html 缺少 #ch%s' % (h, frag))

print('检查 HTML 文件 %d 个，站内引用 %d 处' % (len(HTMLS), checked))
if errs:
    print('发现问题 %d 个：' % len(errs))
    for e in errs:
        print(' -', e)
    sys.exit(1)
print('链接检查通过 ✓')
