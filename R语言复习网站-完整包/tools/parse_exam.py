# -*- coding: utf-8 -*-
"""Parse the 5 exam papers (HTML with answers) into data/questions-exam.js"""
import re, json, os
from lxml import html as LH

SRC = r"C:\Users\yangrongxin\Desktop\dsh建复习网站需要的参考资料\R语言期末复习题_在线浏览(含答案).html"
OUT = r"D:\dsh workplace\r-review-site\data\questions-exam.js"

doc = LH.parse(SRC)

def txt(el):
    s = el.text_content() if el is not None else ""
    s = s.replace("\u00a0", " ")
    return re.sub(r"[ \t]+", " ", s).strip()

def clean(s):
    return re.sub(r"\s+", " ", s).strip()

def chapter_diff(tags):
    ch, diff = 0, "中"
    for t in tags:
        m = re.search(r"第([一二三四五])章", t)
        if m:
            ch = "一二三四五".index(m.group(1)) + 1
        m2 = re.search(r"(易|中|难)", t)
        if m2:
            diff = m2.group(1)
    return ch, diff

def parse_q_div(el):
    stem_el = el.xpath('./div[contains(@class,"stem")]')
    if stem_el:
        stem = clean(txt(stem_el[0]))
    else:
        # 填空题没有 div.stem，题干就是 div.q 的直接文本
        stem = clean(txt(el))
    star = bool(el.xpath('.//span[contains(@class,"star")]'))
    stem = stem.replace("★", "").strip()
    stem = re.sub(r"^\d+\s*[\.、．]\s*", "", stem)
    opts = []
    opt_els = el.xpath('./div[contains(@class,"opts")]/div')
    for o in opt_els:
        t = clean(o.text_content())
        t = re.sub(r"^[A-Da-d][\.、．]\s*", "", t)
        opts.append(t)
    return {"stem": stem, "options": opts, "star": star}

def parse_answer_cell(td):
    main, tags, note, alts, extras = "", [], "", [], []
    last_tag = None
    for child in td.iterchildren():
        cls = child.get("class") or ""
        if child.tag == "strong":
            main = txt(child)
            last_tag = None
        elif child.tag == "span" and "tag" in cls:
            last_tag = txt(child)
            tags.append(last_tag)
        elif child.tag == "div" and "note" in cls:
            note = txt(child)
            last_tag = None
        elif child.tag == "br":
            continue
        if child.tail and child.tail.strip():
            tail = child.tail.strip()
            if last_tag == "等价写法":
                alts.append(tail)
            elif last_tag == "说明":
                note = (note + " " + tail).strip()
            else:
                extras.append(tail)
    if not main:
        main = clean(txt(td))
    return {"main": main, "tags": tags, "note": note, "alts": alts, "extras": extras}

papers = []
for sec in doc.xpath('//section'):
    h2 = sec.xpath('./h2')
    if not h2:
        continue
    source = clean(txt(h2[0]))
    if "卷" not in source:
        continue
    paper = {"source": source, "choice": [], "fill": [], "short": [], "code": []}
    mode = None
    last_h4 = ""
    children = list(sec.iterchildren())
    answers = {"choice": {}, "fill": {}, "short": [], "code": []}
    for el in children:
        cls = el.get("class") or ""
        if el.tag == "h3":
            t = txt(el)
            if "选择题" in t: mode = "choice"
            elif "填空题" in t: mode = "fill"
            elif "简答题" in t: mode = "short"
            elif "程序设计" in t: mode = "code"
        elif el.tag == "div" and "q" in cls.split():
            q = parse_q_div(el)
            if mode == "choice":
                paper["choice"].append(q)
            elif mode == "fill":
                paper["fill"].append(q)
        elif el.tag == "h4":
            last_h4 = txt(el)
        elif el.tag == "pre":
            t = el.text_content().replace("\u00a0", " ").strip("\n")
            if mode == "short":
                m = re.search(r"(\d+)\s*分", last_h4)
                pts = int(m.group(1)) if m else 5
                paper["short"].append({"stem": t, "points": pts})
            elif mode == "code":
                paper["code"].append({"stem": t, "points": 20})
        elif el.tag == "details":
            cur_ans = None
            for sub in el.iterchildren():
                if sub.tag == "h4":
                    t = txt(sub)
                    if "选择题答案" in t: cur_ans = "choice"
                    elif "填空题答案" in t: cur_ans = "fill"
                    elif "简答题" in t and "答案" in t: cur_ans = "short"
                    elif "程序设计" in t: cur_ans = "code"
                    else: cur_ans = None
                elif sub.tag == "table" and cur_ans in ("choice", "fill"):
                    for tr in sub.xpath('./tr'):
                        tds = tr.xpath('./td')
                        if len(tds) >= 2:
                            num = clean(txt(tds[0]))
                            answers[cur_ans][num] = parse_answer_cell(tds[1])
                elif sub.tag == "pre" and cur_ans in ("short", "code"):
                    answers[cur_ans].append(sub.text_content().replace("\u00a0", " ").strip("\n"))
                elif sub.tag == "p" and cur_ans == "short":
                    pass
    papers.append((paper, answers))

# Assemble questions
out = []
for pi, (paper, answers) in enumerate(papers):
    letter = "ABCDE"[pi]
    # choice
    for i, q in enumerate(paper["choice"], 1):
        a = answers["choice"].get(str(i), {})
        ch, diff = chapter_diff(a.get("tags", []))
        out.append({
            "id": f"{letter}-c{i}", "type": "choice", "source": paper["source"],
            "sourceType": "exam", "setLetter": letter, "chapter": ch, "diff": diff,
            "star": q["star"] or bool(a.get("note", "").startswith("★")),
            "stem": q["stem"], "options": q["options"], "answer": a.get("main", ""),
            "explain": clean((a.get("note") or "") + " " + " ".join(a.get("extras", []))),
            "points": 3,
        })
    # fill
    for i, q in enumerate(paper["fill"], 1):
        a = answers["fill"].get(str(i), {})
        ch, diff = chapter_diff(a.get("tags", []))
        accept = [x for x in a.get("alts", []) if x]
        out.append({
            "id": f"{letter}-f{i}", "type": "fill", "source": paper["source"],
            "sourceType": "exam", "setLetter": letter, "chapter": ch, "diff": diff,
            "star": q["star"],
            "stem": q["stem"], "answer": a.get("main", ""), "accept": accept,
            "explain": clean(a.get("note", "")), "points": 3,
        })
    # short  (chapter: primary knowledge point; 0 = 综合)
    short_ch = {"A": [3, 5], "B": [3, 5], "C": [5, 0], "D": [3, 0], "E": [4, 5]}[letter]
    short_diff = {"A": ["易", "中"], "B": ["中", "难"], "C": ["中", "中"],
                  "D": ["中", "中"], "E": ["中", "难"]}[letter]
    for i, q in enumerate(paper["short"], 1):
        ans = answers["short"][i-1] if i-1 < len(answers["short"]) else ""
        out.append({
            "id": f"{letter}-s{i}", "type": "short", "source": paper["source"],
            "sourceType": "exam", "setLetter": letter,
            "chapter": short_ch[i-1], "diff": short_diff[i-1], "star": False,
            "stem": q["stem"], "answer": ans, "explain": "", "points": q["points"],
        })
    # code
    for i, q in enumerate(paper["code"], 1):
        ans = answers["code"][0] if answers["code"] else ""
        out.append({
            "id": f"{letter}-p{i}", "type": "code", "source": paper["source"],
            "sourceType": "exam", "setLetter": letter,
            "chapter": 0, "diff": "难", "star": True,
            "stem": q["stem"], "answer": ans, "explain": "", "points": 20,
        })

with open(OUT, "w", encoding="utf-8") as f:
    f.write("/* 期末 5 套卷题库：由 tools/parse_exam.py 从老师 HTML 自动生成 */\n")
    f.write("window.__EXAM_QUESTIONS__ = ")
    f.write(json.dumps(out, ensure_ascii=False, indent=1))
    f.write(";\n")

# Report
from collections import Counter
c = Counter(q["type"] for q in out)
print("total", len(out), dict(c))
print("empty answers:", [q["id"] for q in out if not q["answer"]])
for q in out:
    if q["type"] in ("short", "code"):
        print(q["id"], q["points"], "stem", len(q["stem"]), "ans", len(q["answer"]), q["stem"][:40].replace("\n", " "))
