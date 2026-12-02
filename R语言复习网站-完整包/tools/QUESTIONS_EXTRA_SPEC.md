# 课堂练习题库 JSON 规范（给题目作者）

## 目标
把老师的《课堂练习讲义》里的课堂练习题，转成网站刷题引擎可用的 JS 数据文件。共约 39 题。

## 输出文件
`D:\dsh workplace\r-review-site\data\questions-extra.js`

文件内容格式（必须是合法 JS，结尾带分号）：
```js
window.__CLASS_QUESTIONS__ = [
  { ... },
  { ... }
];
```

## 题目对象字段
公共字段：
- `id`：字符串。规则：`K{章号}-c{序号}` 选择、`K{章号}-f{序号}` 填空、`K{章号}-s{序号}` 简答、`K{章号}-p{序号}` 编程。例：`K1-c1`、`K2-f3`。
- `type`：`"choice"` / `"fill"` / `"short"` / `"code"`
- `chapter`：1–5 数字
- `diff`：`"易"` / `"中"` / `"难"`（按你的判断）
- `star`：布尔，老师标了“★/重点/易错”的写 true，否则 false
- `source`：固定字符串，如 `"课堂练习 · 第1章"`
- `sourceType`：固定字符串 `"class"`
- `stem`：题干纯文本（字符串，不要 HTML）；题干中的代码用反引号包裹，如 `` 执行 `c(1,2)+1` 的结果是 ``。
- `explain`：解析纯文本（来自讲义“解析”，可整理得更顺口，但事实不能改）

按类型追加：
- choice：
  - `options`：4 个选项字符串，**不带** "A. " 前缀
  - `answer`：正确选项字母，如 `"B"`
- fill：
  - `answer`：参考答案（字符串）
  - `accept`：可接受答案数组（规范化比较用，见下）。至少包含 `answer` 的不同写法，如 `["getwd()", "getwd"]`。
  - 若一句话里有多个空，`stem` 保留原题，`answer` 用 `"3；1"` 这种分号分隔，`accept` 放完整答案字符串列表。
- short：
  - `points`：5 或 15
  - `code`：题干中需要展示的 R 代码（无代码则空字符串 `""`），保留换行
  - `answer`：参考答案纯文本（保留换行与分点）
- code：
  - `points`：20
  - `stem` 写清要求
  - `answer`：完整参考代码纯文本（保留换行）

## 答案规范化规则（fill 的 accept）
程序会把用户输入和 accept 里的每一项都做规范化后比较：去空白、转小写、全角标点转半角、去掉成对引号差异。因此 accept 里放**语义正确**的变体即可，例如：
- `["2 4 1 3 5", "c(2,4,1,3,5)", "c(2, 4, 1, 3, 5)"]`
- `["which(x == min(x))", "which(x==min(x))"]`
- `[";", "；", "分号"]`
不要放入错误答案。

## 覆盖范围（必须逐条对照 docx.txt）
`D:\dsh workplace\_extract\docx.txt` 中「三、课堂练习（题目）」与「四、参考答案与解析」：
- 第 1 章：2 选择 + 3 填空
- 第 2 章：5 选择 + 5 填空
- 第 3 章：4 选择 + 3 填空 + 1 简答
- 第 4 章：2 选择 + 3 填空
- 第 5 章：5 选择 + 4 填空 + 1 简答 + 1 编程
（以讲义实际内容为准，逐题核对，不要漏题或多造题。）

注意：
- 讲义里第 2 章填空第 6 题有手写痕迹（`_2 4 3 1_____`），正确答案是 `2 4 3 1`，请按解析整理干净。
- 简答题和编程题的参考答案就在讲义「四、参考答案与解析」里，完整收录；编程题答案较长，可整理格式但不要删减关键代码。
- 讲义里出现的“知识点速览”不是题目，不要收进题库。

## 质量要求
1. 题干、选项、答案、解析必须与讲义一致，不得杜撰。
2. 所有字符串用双引号，内部双引号写成 `\"`，换行写成 `\n`。中文标点正常写。
3. 代码里的反斜杠按 JS 字符串规则双写，如 `\d` 写成 `\\d`。
4. 写完后必须校验 JS 语法：
```
C:\Users\yangrongxin\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe --check "D:\dsh workplace\r-review-site\data\questions-extra.js"
```
并再跑一次统计校验（应输出题目数与各类型数量）：
```
C:\Users\yangrongxin\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe -e "global.window={};require('D:/dsh workplace/r-review-site/data/questions-extra.js');const q=window.__CLASS_QUESTIONS__;console.log(q.length,q.reduce((a,x)=>(a[x.type]=(a[x.type]||0)+1,a),{}));if(q.some(x=>!x.id||!x.stem||!x.answer))throw new Error('missing field')"
```
（如果 require 路径斜杠有问题，可改用绝对路径/正斜杠。）
5. 完成后回报：题目总数、各类型数量、文件路径。
