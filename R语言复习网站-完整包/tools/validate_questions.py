# -*- coding: utf-8 -*-
"""题库数据体检：结构、答案、套卷分值。
用法：python tools/validate_questions.py
"""
import json, re, sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def load(path, var):
    s = open(path, encoding='utf-8').read()
    m = re.search(var + r'\s*=\s*(\[.*\])\s*;', s, re.S)
    if not m:
        raise SystemExit('无法解析 ' + path)
    return json.loads(m.group(1))


def main():
    exam = load(os.path.join(ROOT, 'data', 'questions-exam.js'), '__EXAM_QUESTIONS__')
    extra = load(os.path.join(ROOT, 'data', 'questions-extra.js'), '__CLASS_QUESTIONS__')
    errs = []
    ids = {}
    for q in exam + extra:
        qid = q.get('id')
        if not qid:
            errs.append('缺少 id: %r' % (q,))
            continue
        if qid in ids:
            errs.append('重复 id: ' + qid)
        ids[qid] = q
        t = q.get('type')
        if t not in ('choice', 'fill', 'short', 'code'):
            errs.append('%s 类型错误 %r' % (qid, t))
        if not str(q.get('stem', '')).strip():
            errs.append(qid + ' 题干为空')
        if q.get('chapter') not in (0, 1, 2, 3, 4, 5):
            errs.append(qid + ' 章节错误 ' + str(q.get('chapter')))
        ans = str(q.get('answer', '')).strip()
        if not ans:
            errs.append(qid + ' 答案为空')
        if t == 'choice':
            if len(q.get('options') or []) != 4:
                errs.append(qid + ' 选项数不是 4')
            if ans not in ('A', 'B', 'C', 'D'):
                errs.append(qid + ' 选择答案不是 A-D: ' + ans)
        if q.get('points') is None:
            errs.append(qid + ' 缺少 points')
    # 套卷结构
    for L in 'ABCDE':
        qs = [q for q in exam if q.get('setLetter') == L]
        cnt = {t: len([q for q in qs if q['type'] == t]) for t in ('choice', 'fill', 'short', 'code')}
        pts = sum(q.get('points', 0) for q in qs)
        if cnt != {'choice': 10, 'fill': 10, 'short': 2, 'code': 1}:
            errs.append('%s 卷题型数量异常 %r' % (L, cnt))
        if pts != 100:
            errs.append('%s 卷总分不是 100: %d' % (L, pts))
    # 统计
    from collections import Counter
    c = Counter(q['type'] for q in exam + extra)
    print('题库总数 %d = 期末卷 %d + 课堂练习 %d' % (len(exam + extra), len(exam), len(extra)))
    print('题型:', dict(c))
    print('章节:', dict(Counter(q['chapter'] for q in exam + extra)))
    if errs:
        print('\n发现 %d 个问题：' % len(errs))
        for e in errs:
            print(' -', e)
        return 1
    print('\n全部检查通过 ✓')
    return 0


if __name__ == '__main__':
    sys.exit(main())
