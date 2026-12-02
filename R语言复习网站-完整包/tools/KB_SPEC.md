# 知识库章节 HTML 片段规范（给内容作者）

## 目标
为《R 程序设计语言》期末复习网站写 5 章知识库。读者是**零基础**大学生，目标是 12 月 30 日下午的期末考试（选择 10×3 + 填空 10×3 + 简答 5+15 + 程序设计 20，1.5 小时）。

## 输出文件
每章一个 **纯 HTML 片段**（不要 `<html>`/`<head>`/`<body>`，不要 `<script>`、`<style>`），保存到：
- `D:\dsh workplace\r-review-site\data\kb\ch1.html`
- `...ch2.html` … `ch5.html`

## 章节结构（必须严格遵守）
```html
<section class="chapter" id="ch1" data-chapter="1">
  <header class="chapter-head">
    <div class="chapter-kicker">第 1 章 · 基础</div>
    <h2>R 语言介绍</h2>
    <p class="chapter-lead">一句话说明本章学什么、考试怎么考。</p>
    <div class="chapter-meta">
      <span class="meta-pill">预计 120 分钟</span>
      <span class="meta-pill">考点：赋值、运算、路径、包</span>
    </div>
  </header>

  <div class="kb-section" id="ch1-1" data-sec="ch1-1">
    <h3>1.1 赋值与基本运算</h3>
    <p>正文，可用 <code>行内代码</code>。</p>
    <ul><li>要点一</li><li>要点二</li></ul>
    <pre class="code"><code>x &lt;- 3; y &lt;- 2.5</code></pre>
    <div class="out">输出：x 为 3，y 为 2.5</div>
    <div class="tip"><b>记忆口诀</b> 文字。</div>
    <div class="warn"><b>易错点</b> 文字。</div>
    <table class="kb-table"><thead><tr><th>表达式</th><th>结果</th></tr></thead>
      <tbody><tr><td><code>10 %/% 3</code></td><td>3</td></tr></tbody></table>
  </div>
  ...
  <div class="kb-section" id="ch1-9" data-sec="ch1-9">
    <h3>本章速查表</h3>
    <table class="kb-table">...</table>
  </div>
  <div class="kb-section" id="ch1-10" data-sec="ch1-10">
    <h3>自测清单</h3>
    <ul><li>我能……</li></ul>
  </div>
</section>
```

可用元素仅限：`section/header/div/h2/h3/h4/p/ul/ol/li/table/thead/tbody/tr/th/td/pre/code/b/strong/em/span/br`。
- 代码块：`<pre class="code"><code>...</code></pre>`，代码内 `<` `>` `&` 必须转义为 `&lt;` `&gt;` `&amp;`。
- 代码块后的输出放在紧跟的 `<div class="out">输出：...</div>`。
- 提示用 `<div class="tip">`，警告/易错用 `<div class="warn">`，不要用其它 class。
- 每节 `id` 用 `ch{章}-{序号}`，`data-sec` 同 id。
- 全章 8–12 个 `kb-section`，最后两节分别是「本章速查表」和「自测清单」。

## 内容要求
1. **考试导向、零基础友好**：先讲人话，再给规则，再给例子和结果。每个知识点说明“考试怎么考”。
2. **准确性第一**：只写课件/讲义里出现的内容，可补充必要解释，但不要编造函数、参数、输出。所有 R 代码必须是能跑的合法 R；输出必须正确。
3. **范围限制（重要）**：不考 **数组（array）**、**数据重塑（reshape/reshape2/tidyr/melt/cast）**、**car::recode()**。这些内容不要写。注意：第 5 章的 **重编码（逻辑值累加、ifelse、cut、%in% 重分类）是考试重点**，必须写。
4. 覆盖讲义「知识点速览」「高频易错点」，并把 PPT 里老师强调的细节补进来（PPT 文本见下）。
5. 每节至少 1 个代码示例；全章至少 4 个 `warn`（易错点）和 2 个 `tip`（口诀/技巧）。
6. 每章开头 `chapter-lead` 要写清本章在考试中的分值与题型分布（按试卷：选择/填空/简答/编程）。
7. 中文表述；术语首次出现给英文/函数名；不要出现 Markdown 语法（`**`、`##`、```）。
8. 长度：ch1 约 6–8 屏，ch2 约 10–14 屏，ch3 约 8–10 屏，ch4 约 6–8 屏，ch5 约 12–16 屏。宁可精炼准确，不要注水。

## 资料来源（必读）
- `D:\dsh workplace\_extract\docx.txt` —— 老师《课堂练习讲义》，含每章「知识点速览 + 高频易错点 + 课堂练习 + 解析」，**这是本章骨架的第一来源**。
- PPT 提取文本（UTF-8）：
  - `D:\dsh workplace\_extract\1 R语言介绍.txt`
  - `D:\dsh workplace\_extract\2 R变量.txt`
  - `D:\dsh workplace\_extract\3 控制流框架.txt`
  - `D:\dsh workplace\_extract\4 数据输入输出.txt`
  - `D:\dsh workplace\_extract\5 数据预处理.txt`
- `D:\dsh workplace\_extract\html_structure.txt` —— 5 套期末卷的题目，可参考出题角度与难度。

## 写完后自检（必须做）
用编辑器检查 HTML 片段是否标签闭合；可运行：
```
C:\Users\yangrongxin\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe -c "from lxml import html; import io; s=open(r'D:\dsh workplace\r-review-site\data\kb\ch1.html',encoding='utf-8').read(); html.fromstring('<div>'+s+'</div>'); print('OK',len(s))"
```
输出 OK 才算完成。若报错就修复。
