/* ============================================================
   29 天零基础复习计划（2026-12-02 → 2026-12-30 考试）
   任务字段：text 做什么 / min 预计分钟 / link 跳转
   link: { page:'knowledge'|'quiz'|'plan', hash, mode, chapter, count, set, start }
   ============================================================ */
window.__PLAN_PHASES__ = [
  { id: 1, name: '基础打底', range: '12/02 – 12/10', color: 'phase-1' },
  { id: 2, name: '核心攻坚', range: '12/11 – 12/19', color: 'phase-2' },
  { id: 3, name: '刷题强化', range: '12/20 – 12/26', color: 'phase-3' },
  { id: 4, name: '冲刺保温', range: '12/27 – 12/29', color: 'phase-4' },
  { id: 5, name: '考试日', range: '12/30', color: 'phase-4' }
];

window.__PLAN__ = [
  {
    date: '2026-12-02', phase: 1, title: '开局：认识考试 + 第 1 章前半',
    tasks: [
      { text: '花 10 分钟把本站逛一遍：知识库、刷题、计划三处各点一下', min: 10, link: { page: 'plan', hash: '#today' }, linkText: '看计划' },
      { text: '读第 1 章：R 是什么、安装/加载包、赋值号与算术运算', min: 35, link: { page: 'knowledge', hash: '#ch1' }, linkText: '打开第1章' },
      { text: '刷第 1 章练习 10 题，不会就点“看答案”，把错题留进错题本', min: 20, link: { page: 'quiz', mode: 'chapter', chapter: 1, count: 10, start: 1 }, linkText: '开始刷题' }
    ]
  },
  {
    date: '2026-12-03', phase: 1, title: '第 1 章收尾：运算、路径、包',
    tasks: [
      { text: '读第 1 章后半：整除/取余、比较与逻辑、路径写法、getwd/setwd', min: 30, link: { page: 'knowledge', hash: '#ch1' }, linkText: '打开第1章' },
      { text: '背下第 1 章速查表（10 分钟），再刷 10 题第 1 章', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 1, count: 10, start: 1 }, linkText: '刷第1章' },
      { text: '复习今天错题，口头解释为什么错', min: 10, link: { page: 'quiz', mode: 'wrong', start: 1 }, linkText: '错题本' }
    ]
  },
  {
    date: '2026-12-04', phase: 1, title: '第 2 章开局：向量创建与访问',
    tasks: [
      { text: '读第 2 章：c() / 冒号 / seq() / rep()，下标从 1 开始、负下标、逻辑下标', min: 40, link: { page: 'knowledge', hash: '#ch2' }, linkText: '打开第2章' },
      { text: '刷「向量」相关 12 题，重点体会循环补齐', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 2, count: 12, start: 1 }, linkText: '刷第2章' }
    ]
  },
  {
    date: '2026-12-05', phase: 1, title: '第 2 章：运算、因子、排序与 which',
    tasks: [
      { text: '读：循环补齐、因子 factor/ordered、sort / order / rank / which 家族', min: 40, link: { page: 'knowledge', hash: '#ch2' }, linkText: '打开第2章' },
      { text: '刷 12 题，把 sort / order / rank 的区别写到纸上', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 2, count: 12, start: 1 }, linkText: '刷第2章' },
      { text: '复习错题 5 分钟', min: 5, link: { page: 'quiz', mode: 'wrong', start: 1 }, linkText: '错题本' }
    ]
  },
  {
    date: '2026-12-06', phase: 1, title: '第 2 章：矩阵（重点）',
    tasks: [
      { text: '读矩阵：matrix 按列填充、byrow、dim/dimnames、A[i,j]、cbind/rbind', min: 40, link: { page: 'knowledge', hash: '#ch2' }, linkText: '打开第2章' },
      { text: '读矩阵运算：* 逐元素、%*% 矩阵乘、which(arr.ind=TRUE)', min: 20, link: { page: 'knowledge', hash: '#ch2' }, linkText: '矩阵运算' },
      { text: '刷 12 题，矩阵题每题都手算一遍', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 2, count: 12, start: 1 }, linkText: '刷第2章' }
    ]
  },
  {
    date: '2026-12-07', phase: 1, title: '第 2 章：数据框与 merge',
    tasks: [
      { text: '读数据框：data.frame 等长、df$ / df[[""]] / df[1] 三法区别', min: 35, link: { page: 'knowledge', hash: '#ch2' }, linkText: '打开第2章' },
      { text: '读 merge 三种连接：all.x / all.y / all，各写一个例子', min: 20, link: { page: 'knowledge', hash: '#ch2' }, linkText: 'merge' },
      { text: '刷 12 题', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 2, count: 12, start: 1 }, linkText: '刷第2章' }
    ]
  },
  {
    date: '2026-12-08', phase: 1, title: '第 2 章：列表与日期',
    tasks: [
      { text: '读列表 L[[1]] 与 L[1] 的区别、数据框本质', min: 25, link: { page: 'knowledge', hash: '#ch2' }, linkText: '打开第2章' },
      { text: '读日期：as.Date、format 的 %Y/%m/%d/%B、seq(by="day"/"month"/2)', min: 30, link: { page: 'knowledge', hash: '#ch2' }, linkText: '日期' },
      { text: '刷 12 题', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 2, count: 12, start: 1 }, linkText: '刷第2章' }
    ]
  },
  {
    date: '2026-12-09', phase: 1, title: '第 2 章自测 + 错题清理',
    tasks: [
      { text: '合上知识库，用第 2 章速查表自测：每个函数说出作用', min: 20, link: { page: 'knowledge', hash: '#ch2' }, linkText: '速查表' },
      { text: '刷第 2 章 20 题（限时 30 分钟）', min: 30, link: { page: 'quiz', mode: 'chapter', chapter: 2, count: 20, start: 1 }, linkText: '限时自测' },
      { text: '把错题本里第 2 章的题全部重做一遍', min: 20, link: { page: 'quiz', mode: 'wrong', start: 1 }, linkText: '错题本' }
    ]
  },
  {
    date: '2026-12-10', phase: 1, title: '阶段检测：第 1–2 章',
    tasks: [
      { text: '随机 20 题（第 1、2 章范围）限时 25 分钟', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 2, count: 20, start: 1 }, linkText: '开始检测' },
      { text: '对照错题回知识库补漏，把薄弱点写成 3 条便签', min: 25, link: { page: 'knowledge', hash: '#ch2' }, linkText: '回看知识库' },
      { text: '给下周的自己定一个小目标（正确率 ≥ 75%）', min: 5 }
    ]
  },
  {
    date: '2026-12-11', phase: 2, title: '第 3 章：函数与分支',
    tasks: [
      { text: '读函数：定义、默认参数、return 与隐式返回（末行是赋值会看不到）', min: 35, link: { page: 'knowledge', hash: '#ch3' }, linkText: '打开第3章' },
      { text: '读 if / ifelse / switch，区分向量化与标量条件', min: 25, link: { page: 'knowledge', hash: '#ch3' }, linkText: '分支' },
      { text: '刷 10 题', min: 20, link: { page: 'quiz', mode: 'chapter', chapter: 3, count: 10, start: 1 }, linkText: '刷第3章' }
    ]
  },
  {
    date: '2026-12-12', phase: 2, title: '第 3 章：三类循环与 break / next',
    tasks: [
      { text: '读 for / while / repeat，手写每个循环的执行过程表', min: 35, link: { page: 'knowledge', hash: '#ch3' }, linkText: '打开第3章' },
      { text: '读 break 与 next 的区别，逐个跑一遍讲义里的例子', min: 20, link: { page: 'knowledge', hash: '#ch3' }, linkText: '循环细节' },
      { text: '刷 12 题循环题（重点看输出推演）', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 3, count: 12, start: 1 }, linkText: '刷循环题' }
    ]
  },
  {
    date: '2026-12-13', phase: 2, title: '第 3 章：apply / lapply / sapply',
    tasks: [
      { text: '读 apply：MARGIN=1 行、2 列，... 参数传给 FUN', min: 30, link: { page: 'knowledge', hash: '#ch3' }, linkText: '打开第3章' },
      { text: '读 lapply 恒返回 list、sapply 尽量简化', min: 20, link: { page: 'knowledge', hash: '#ch3' }, linkText: 'apply 家族' },
      { text: '刷 12 题 + 错题复习', min: 30, link: { page: 'quiz', mode: 'chapter', chapter: 3, count: 12, start: 1 }, linkText: '刷第3章' }
    ]
  },
  {
    date: '2026-12-14', phase: 2, title: '第 3 章自测 + 第 4 章开局',
    tasks: [
      { text: '第 3 章随机 15 题限时自测', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 3, count: 15, start: 1 }, linkText: '自测' },
      { text: '读第 4 章 read.table：header 默认 FALSE、sep、col.names、na.strings', min: 30, link: { page: 'knowledge', hash: '#ch4' }, linkText: '打开第4章' },
      { text: '刷 8 题第 4 章', min: 15, link: { page: 'quiz', mode: 'chapter', chapter: 4, count: 8, start: 1 }, linkText: '刷第4章' }
    ]
  },
  {
    date: '2026-12-15', phase: 2, title: '第 4 章：写出与 sink / cat',
    tasks: [
      { text: '读 write.table / write.csv 区别（默认行名、append 固定 FALSE）', min: 25, link: { page: 'knowledge', hash: '#ch4' }, linkText: '打开第4章' },
      { text: '读 sink + cat：成对关闭、append、split、cat 不自动换行', min: 25, link: { page: 'knowledge', hash: '#ch4' }, linkText: 'sink' },
      { text: '刷第 4 章 10 题 + 错题', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 4, count: 10, start: 1 }, linkText: '刷第4章' }
    ]
  },
  {
    date: '2026-12-16', phase: 2, title: '第 5 章：逻辑重编码',
    tasks: [
      { text: '读逻辑重编码：TRUE=1/FALSE=0、条件累加分段、标签映射', min: 35, link: { page: 'knowledge', hash: '#ch5' }, linkText: '打开第5章' },
      { text: '读 ifelse 与 %in% 重分类，自己各写一例', min: 20, link: { page: 'knowledge', hash: '#ch5' }, linkText: '重编码' },
      { text: '刷 12 题', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 5, count: 12, start: 1 }, linkText: '刷第5章' }
    ]
  },
  {
    date: '2026-12-17', phase: 2, title: '第 5 章：cut 分组（高频）',
    tasks: [
      { text: '读 cut：默认 (a,b]、include.lowest、right=FALSE、labels=FALSE、Inf', min: 35, link: { page: 'knowledge', hash: '#ch5' }, linkText: 'cut' },
      { text: '把「≤80 / 80~90 / >90」三种写法各写一遍（cut 与逻辑累加）', min: 20, link: { page: 'knowledge', hash: '#ch5' }, linkText: '对照写法' },
      { text: '刷 12 题 cut 与重编码', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 5, count: 12, start: 1 }, linkText: '刷第5章' }
    ]
  },
  {
    date: '2026-12-18', phase: 2, title: '第 5 章：subset 与 split',
    tasks: [
      { text: '读 subset 筛行筛列（条件里列名不加引号）', min: 25, link: { page: 'knowledge', hash: '#ch5' }, linkText: 'subset' },
      { text: '读 split + sapply 分组统计，对比 df[条件, ] 写法', min: 25, link: { page: 'knowledge', hash: '#ch5' }, linkText: 'split' },
      { text: '刷 12 题', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 5, count: 12, start: 1 }, linkText: '刷第5章' }
    ]
  },
  {
    date: '2026-12-19', phase: 2, title: '第 5 章：字符串基础',
    tasks: [
      { text: '读 nchar 与 length 的区别、中文字节数', min: 20, link: { page: 'knowledge', hash: '#ch5' }, linkText: 'nchar' },
      { text: '读 substr 与 substring 的向量化规则、strsplit 返回 list', min: 30, link: { page: 'knowledge', hash: '#ch5' }, linkText: '字符串' },
      { text: '刷 12 题字符串题', min: 25, link: { page: 'quiz', mode: 'chapter', chapter: 5, count: 12, start: 1 }, linkText: '刷字符串' }
    ]
  },
  {
    date: '2026-12-20', phase: 3, title: '第 5 章：grep / gsub / 正则提取',
    tasks: [
      { text: '读 grep / gsub：默认返回下标、value=TRUE、锚点 ^ $', min: 30, link: { page: 'knowledge', hash: '#ch5' }, linkText: '打开第5章' },
      { text: '读正则与 regmatches + gregexpr 提取，背 4 个常用 pattern', min: 30, link: { page: 'knowledge', hash: '#ch5' }, linkText: '正则提取' },
      { text: '刷 15 题（正则题必做）', min: 30, link: { page: 'quiz', mode: 'chapter', chapter: 5, count: 15, start: 1 }, linkText: '刷第5章' }
    ]
  },
  {
    date: '2026-12-21', phase: 3, title: '第 5 章综合 + 简答模板',
    tasks: [
      { text: '读「特征提取 → 子集提取 → 重编码」简答模板，背下来', min: 25, link: { page: 'knowledge', hash: '#ch5' }, linkText: '简答模板' },
      { text: '手写 2 道讲义简答题（不查答案），再对照参考答案', min: 35, link: { page: 'quiz', mode: 'chapter', chapter: 5, count: 10, start: 1 }, linkText: '刷第5章' },
      { text: '刷 10 题综合选择/填空', min: 20, link: { page: 'quiz', mode: 'chapter', chapter: 0, count: 10, start: 1 }, linkText: '刷综合题' }
    ]
  },
  {
    date: '2026-12-22', phase: 3, title: '全真模拟：A 卷',
    tasks: [
      { text: '按考试节奏做 A 卷（90 分钟，不查资料）', min: 90, link: { page: 'quiz', mode: 'paper', set: 'A', start: 1 }, linkText: '开始 A 卷' },
      { text: '对答案：选择填空必须搞懂每个错项，简答编程按评分点自评', min: 25, link: { page: 'quiz', mode: 'wrong', start: 1 }, linkText: '看错题' }
    ]
  },
  {
    date: '2026-12-23', phase: 3, title: '全真模拟：B 卷',
    tasks: [
      { text: '限时 90 分钟做 B 卷', min: 90, link: { page: 'quiz', mode: 'paper', set: 'B', start: 1 }, linkText: '开始 B 卷' },
      { text: '对答案 + 错题进错题本；把 B 卷编程题代码手打一遍', min: 35, link: { page: 'quiz', mode: 'wrong', start: 1 }, linkText: '看错题' }
    ]
  },
  {
    date: '2026-12-24', phase: 3, title: '全真模拟：C 卷',
    tasks: [
      { text: '限时 90 分钟做 C 卷', min: 90, link: { page: 'quiz', mode: 'paper', set: 'C', start: 1 }, linkText: '开始 C 卷' },
      { text: '对答案；C 卷字符串/日期题回第 5 章补', min: 30, link: { page: 'knowledge', hash: '#ch5' }, linkText: '回看第5章' }
    ]
  },
  {
    date: '2026-12-25', phase: 3, title: '全真模拟：D 卷',
    tasks: [
      { text: '限时 90 分钟做 D 卷', min: 90, link: { page: 'quiz', mode: 'paper', set: 'D', start: 1 }, linkText: '开始 D 卷' },
      { text: '对答案；apply / 数据框题回第 2、3 章补', min: 30, link: { page: 'knowledge', hash: '#ch3' }, linkText: '回看第3章' }
    ]
  },
  {
    date: '2026-12-26', phase: 3, title: '全真模拟：E 卷',
    tasks: [
      { text: '限时 90 分钟做 E 卷（最后一套全真）', min: 90, link: { page: 'quiz', mode: 'paper', set: 'E', start: 1 }, linkText: '开始 E 卷' },
      { text: '统计 5 套卷得分，找出最弱的 2 个章节', min: 20, link: { page: 'quiz', mode: 'wrong', start: 1 }, linkText: '看错题' }
    ]
  },
  {
    date: '2026-12-27', phase: 4, title: '错题清零 + 速查表',
    tasks: [
      { text: '错题本所有题重做一遍，做对即出本', min: 45, link: { page: 'quiz', mode: 'wrong', start: 1 }, linkText: '清错题' },
      { text: '5 张速查表逐条自问“这个函数干什么”', min: 30, link: { page: 'knowledge', hash: '#ch1' }, linkText: '知识库' },
      { text: '重点标记题（★）刷 10 题', min: 20, link: { page: 'quiz', mode: 'star', start: 1 }, linkText: '刷重点题' }
    ]
  },
  {
    date: '2026-12-28', phase: 4, title: '强弱项补漏 + 简答编程模板',
    tasks: [
      { text: '按 12/26 找出的 2 个弱项章节各刷 10 题', min: 35, link: { page: 'quiz', mode: 'chapter', chapter: 5, count: 10, start: 1 }, linkText: '刷弱项' },
      { text: '背简答题模板：next/break、apply 三兄弟、cut、read/write', min: 30, link: { page: 'knowledge', hash: '#ch3' }, linkText: '模板' },
      { text: '手写一道程序设计题完整代码（读文件→清洗→写出）', min: 25, link: { page: 'quiz', mode: 'star', start: 1 }, linkText: '看重点题' }
    ]
  },
  {
    date: '2026-12-29', phase: 4, title: '考前最后一天：保温 + 早睡',
    tasks: [
      { text: '错题本只重做仍然做错的题（控制在 30 分钟内）', min: 30, link: { page: 'quiz', mode: 'wrong', start: 1 }, linkText: '错题本' },
      { text: '全站速查表 + 易错点通读一遍，不学新东西', min: 30, link: { page: 'knowledge', hash: '#ch1' }, linkText: '速查表' },
      { text: '准备好学生证/文具，23:00 前睡觉', min: 5 }
    ]
  },
  {
    date: '2026-12-30', phase: 5, title: '考试日：稳住，先拿选择填空',
    tasks: [
      { text: '上午只看速查表与错题，做 10 道简单题找手感', min: 30, link: { page: 'quiz', mode: 'random', count: 10, start: 1 }, linkText: '热身' },
      { text: '下午考试：先选择填空（30 分钟）→ 简答（25 分钟）→ 编程（25 分钟）→ 检查', min: 90, link: { page: 'plan', hash: '#today' }, linkText: '看考场策略' }
    ]
  }
];
