window.__CLASS_QUESTIONS__ = [
  {
    "id": "K1-c1",
    "type": "choice",
    "chapter": 1,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第1章",
    "sourceType": "class",
    "stem": "某个包还没有安装，直接执行 `library(\"pkg\")` 会报错。正确的做法是",
    "options": [
      "install.package(\"pkg\")",
      "install.packages(\"pkg\")",
      "load(\"pkg\")",
      "source(\"pkg\")"
    ],
    "answer": "B",
    "explain": "install.packages() 有 s，负责把包装到本机；装好后仍需 library() 载入会话。",
    "points": 3
  },
  {
    "id": "K1-c2",
    "type": "choice",
    "chapter": 1,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第1章",
    "sourceType": "class",
    "stem": "表达式 `(8 %% 3 == 2) & !(6 > 9)` 的结果是",
    "options": [
      "TRUE",
      "FALSE",
      "NA",
      "2"
    ],
    "answer": "A",
    "explain": "8 %% 3 = 2 使前半为 TRUE；6 > 9 为 FALSE，取反为 TRUE；TRUE & TRUE = TRUE。",
    "points": 3
  },
  {
    "id": "K1-f1",
    "type": "fill",
    "chapter": 1,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第1章",
    "sourceType": "class",
    "stem": "查看当前工作目录的函数名是 ______。",
    "answer": "getwd()",
    "accept": [
      "getwd()",
      "getwd",
      "getwd（）"
    ],
    "explain": "getwd() 返回当前工作目录；setwd() 是设置，二者成对记忆。",
    "points": 3
  },
  {
    "id": "K1-f2",
    "type": "fill",
    "chapter": 1,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第1章",
    "sourceType": "class",
    "stem": "把工作目录设为 D 盘 rcode 文件夹，若用反斜杠应写成 `setwd(______)`。",
    "answer": "\"D:\\\\rcode\"",
    "accept": [
      "\"D:\\\\rcode\"",
      "\"D:/rcode\"",
      "D:\\\\rcode",
      "D:/rcode"
    ],
    "explain": "R 字符串中反斜杠要写两次：\"D:/rcode\" 或 \"D:\\\\rcode\"，单个 \\r 会被当回车符。",
    "points": 3
  },
  {
    "id": "K1-f3",
    "type": "fill",
    "chapter": 1,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第1章",
    "sourceType": "class",
    "stem": "`10 %/% 3` 的结果是 ______，`10 %% 3` 的结果是 ______。",
    "answer": "3；1",
    "accept": [
      "3；1",
      "3;1",
      "3; 1",
      "3 1",
      "3、1",
      "3,1"
    ],
    "explain": "%/% 取整除商、%% 取余数；10 / 3 才是 3.333…。",
    "points": 3
  },
  {
    "id": "K2-c1",
    "type": "choice",
    "chapter": 2,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第2章",
    "sourceType": "class",
    "stem": "`rep(c(\"A\", \"B\"), times = 3)` 的结果是",
    "options": [
      "A A A B B B",
      "A B A B A B",
      "A A B B",
      "A B"
    ],
    "answer": "B",
    "explain": "times 是「整轮」重复；若写 each = 2 才是 A A B B。",
    "points": 3
  },
  {
    "id": "K2-c2",
    "type": "choice",
    "chapter": 2,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第2章",
    "sourceType": "class",
    "stem": "`which(c(2, 7, 1, 7, 4) == 7)` 的结果是",
    "options": [
      "2",
      "2 4",
      "4",
      "1 3 5"
    ],
    "answer": "B",
    "explain": "which 返回「全部」满足条件的位置；第 2、4 个元素都是 7。",
    "points": 3
  },
  {
    "id": "K2-c3",
    "type": "choice",
    "chapter": 2,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第2章",
    "sourceType": "class",
    "stem": "`M <- matrix(1:6, nrow = 2)`，`M %*% c(1, 0, 1)` 的结果是",
    "options": [
      "c(6, 8)",
      "一个 2×3 的矩阵",
      "报错：维数不匹配",
      "c(1, 3, 5)"
    ],
    "answer": "A",
    "explain": "M 按列填充为 2×3：(1,2)(3,4)(5,6)；%*% 乘长度 3 向量得 (1+5, 2+6) = (6, 8)。",
    "points": 3
  },
  {
    "id": "K2-c4",
    "type": "choice",
    "chapter": 2,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第2章",
    "sourceType": "class",
    "stem": "要返回矩阵中最大值所在的「行、列」位置，应使用",
    "options": [
      "which.max(M)",
      "which(M == max(M), arr.ind = TRUE)",
      "which(M == max(M))",
      "order(M)"
    ],
    "answer": "B",
    "explain": "arr.ind = TRUE 才返回二维行列下标；which.max 只给第一个极值的线性下标。",
    "points": 3
  },
  {
    "id": "K2-c5",
    "type": "choice",
    "chapter": 2,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第2章",
    "sourceType": "class",
    "stem": "关于数据框与列表的访问，下列说法正确的是",
    "options": [
      "df[1] 返回第一列的内容向量",
      "L[[1]] 返回一个子列表",
      "df$score 与 df[[\"score\"]] 都返回该列内容",
      "数据框各列长度可以不同"
    ],
    "answer": "C",
    "explain": "df[1] 是子数据框、L[1] 是子列表；[[ ]] 与 $ 才取内容；数据框各列必须等长。",
    "points": 3
  },
  {
    "id": "K2-f1",
    "type": "fill",
    "chapter": 2,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第2章",
    "sourceType": "class",
    "stem": "`order(c(9, 3, 7, 3))` 的结果是 ______。",
    "answer": "2 4 3 1",
    "accept": [
      "2 4 3 1",
      "c(2, 4, 3, 1)",
      "c(2,4,3,1)",
      "2, 4, 3, 1",
      "2,4,3,1"
    ],
    "explain": "order 返回「原下标」：最小是第 2、4 个 3，然后第 3 个 7、第 1 个 9。",
    "points": 3
  },
  {
    "id": "K2-f2",
    "type": "fill",
    "chapter": 2,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第2章",
    "sourceType": "class",
    "stem": "`matrix(1:6, nrow = 2, byrow = TRUE)` 的第一行是 ______。",
    "answer": "1 2 3",
    "accept": [
      "1 2 3",
      "c(1, 2, 3)",
      "c(1,2,3)",
      "1, 2, 3",
      "1,2,3"
    ],
    "explain": "byrow = TRUE 才按行填充；默认 byrow = FALSE 时第一行是 1 3 5。",
    "points": 3
  },
  {
    "id": "K2-f3",
    "type": "fill",
    "chapter": 2,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第2章",
    "sourceType": "class",
    "stem": "`x <- c(4, 1, 1, 6)`，要返回「全部」最小值的位置，应写 ______。",
    "answer": "which(x == min(x))",
    "accept": [
      "which(x == min(x))",
      "which(x==min(x))"
    ],
    "explain": "结果为 2 3；which.min() 只返回第一个最小值位置。",
    "points": 3
  },
  {
    "id": "K2-f4",
    "type": "fill",
    "chapter": 2,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第2章",
    "sourceType": "class",
    "stem": "`seq(as.Date(\"2026-01-01\"), as.Date(\"2026-01-10\"), by = 2)` 共生成 ______ 个日期。",
    "answer": "5",
    "accept": [
      "5",
      "5 个",
      "5个",
      "5个日期"
    ],
    "explain": "01-01、01-03、01-05、01-07、01-09；再加 2 天会超过终止日，故不再生成。",
    "points": 3
  },
  {
    "id": "K2-f5",
    "type": "fill",
    "chapter": 2,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第2章",
    "sourceType": "class",
    "stem": "`merge(df1, df2, by = \"id\", ______ = TRUE)` 会保留左表全部记录。",
    "answer": "all.x",
    "accept": [
      "all.x",
      "all.x = TRUE",
      "all.x=TRUE"
    ],
    "explain": "all.x 左连接、all.y 右连接、all 全连接；默认是内连接只留共同键。",
    "points": 3
  },
  {
    "id": "K3-c1",
    "type": "choice",
    "chapter": 3,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第3章",
    "sourceType": "class",
    "stem": "关于 break 与 next，下列说法正确的是",
    "options": [
      "break 跳过本次循环，next 结束整个循环",
      "next 跳过本次剩余语句并进入下一轮，break 跳出整个循环",
      "两者都只能用于 for 循环",
      "next 必须与 repeat 搭配使用"
    ],
    "answer": "B",
    "explain": "next = 跳过当前这一轮；break = 直接结束整个循环，不再继续迭代。",
    "points": 3
  },
  {
    "id": "K3-c2",
    "type": "choice",
    "chapter": 3,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第3章",
    "sourceType": "class",
    "stem": "`apply(matrix(1:8, nrow = 2), 1, max)` 的结果是",
    "options": [
      "7 8",
      "2 4 6 8",
      "3 7 11 15",
      "36"
    ],
    "answer": "A",
    "explain": "矩阵按列填充成 2 行 4 列；第 1 行 1 3 5 7、第 2 行 2 4 6 8，按行取最大值 → 7 8。",
    "points": 3
  },
  {
    "id": "K3-c3",
    "type": "choice",
    "chapter": 3,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第3章",
    "sourceType": "class",
    "stem": "关于 sapply 与 lapply，下列说法正确的是",
    "options": [
      "两者都恒返回 list",
      "sapply 尽量简化为向量/矩阵，lapply 恒返回 list",
      "lapply 会自动简化结果",
      "两者只能作用于数据框"
    ],
    "answer": "B",
    "explain": "sapply 默认 simplify = TRUE；lapply 无论输入是什么，返回值一定是一个 list。",
    "points": 3
  },
  {
    "id": "K3-c4",
    "type": "choice",
    "chapter": 3,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第3章",
    "sourceType": "class",
    "stem": "`f <- function(a, b = 10) { a + b; a * b }`，则 `f(2)` 返回",
    "options": [
      "12",
      "20",
      "2",
      "NULL"
    ],
    "answer": "B",
    "explain": "省略 return 时返回最后一个表达式 a * b = 2 × 10 = 20；b 取默认值 10。",
    "points": 3
  },
  {
    "id": "K3-f1",
    "type": "fill",
    "chapter": 3,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第3章",
    "sourceType": "class",
    "stem": "`i <- 5; while (i > 2) { i <- i - 1 }` 中，循环体共执行 ______ 次。",
    "answer": "3",
    "accept": [
      "3",
      "3 次",
      "3次"
    ],
    "explain": "i = 5、4、3 时各执行一次，之后 i = 2 条件为假退出。",
    "points": 3
  },
  {
    "id": "K3-f2",
    "type": "fill",
    "chapter": 3,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第3章",
    "sourceType": "class",
    "stem": "repeat 循环至少执行 ______ 次，且必须在循环体内配合 ______ 才能退出。",
    "answer": "1；break",
    "accept": [
      "1；break",
      "1;break",
      "1; break",
      "1； break",
      "1 次；break",
      "1；break语句"
    ],
    "explain": "repeat 先执行后判断，不写 break 就是死循环；while 则可能一次都不执行。",
    "points": 3
  },
  {
    "id": "K3-f3",
    "type": "fill",
    "chapter": 3,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第3章",
    "sourceType": "class",
    "stem": "`apply(X, 1, max, na.rm = TRUE)` 中 `na.rm` 实际是由 ______ 接收的参数。",
    "answer": "max",
    "accept": [
      "max",
      "max()"
    ],
    "explain": "apply 的 ... 把额外参数原样交给 FUN（这里是 max），并非 apply 自己的参数。",
    "points": 3
  },
  {
    "id": "K3-s1",
    "type": "short",
    "chapter": 3,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第3章",
    "sourceType": "class",
    "stem": "阅读下面的程序，回答问题。\n(1) 写出程序的输出结果；\n(2) 若删去 `if (n == 4) next` 这一行，输出结果又是什么？\n(3) 简述 break 与 next 的区别。",
    "code": "n <- 0\nrepeat {\n  n <- n + 2\n  if (n > 7) break\n  if (n == 4) next\n  cat(n, \" \")\n}",
    "answer": "(1) 输出 2 6（cat 以空格分隔，末尾还有一个空格）。n 依次取 2、4、6、8；n = 4 被 next 跳过打印，n = 8 时 break。\n(2) 输出 2 4 6：n = 4 不再被跳过，也被 cat 打印出来。\n(3) break 立即跳出整个循环，循环不再继续；next 只跳过本轮剩余语句，直接进入下一轮迭代。",
    "explain": "",
    "points": 5
  },
  {
    "id": "K4-c1",
    "type": "choice",
    "chapter": 4,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第4章",
    "sourceType": "class",
    "stem": "关于 `write.csv()`，下列说法正确的是",
    "options": [
      "默认 sep = \";\"",
      "默认写出行名列，会多出一列行号",
      "append 可以设为 TRUE 实现追加",
      "只能写数据框，不能写矩阵"
    ],
    "answer": "B",
    "explain": "write.csv 默认 row.names = TRUE；append 固定为 FALSE，追加须改用 write.table。",
    "points": 3
  },
  {
    "id": "K4-c2",
    "type": "choice",
    "chapter": 4,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第4章",
    "sourceType": "class",
    "stem": "`read.csv()` 默认的 header 与 sep 参数组合是",
    "options": [
      "header = TRUE, sep = \",\"",
      "header = FALSE, sep = \",\"",
      "header = TRUE, sep = \" \"",
      "header = FALSE, sep = \"\\t\""
    ],
    "answer": "A",
    "explain": "read.csv 默认首行作列名、逗号分隔；它等价于 read.table(..., header = TRUE, sep = \",\")，而 read.table 自身默认 header = FALSE、sep 为空白。",
    "points": 3
  },
  {
    "id": "K4-f1",
    "type": "fill",
    "chapter": 4,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第4章",
    "sourceType": "class",
    "stem": "要结束 `sink()` 的输出重定向、把输出恢复到控制台，应写 ______。",
    "answer": "sink()",
    "accept": [
      "sink()",
      "sink"
    ],
    "explain": "sink() 必须成对关闭，否则后续所有输出仍被写进文件。",
    "points": 3
  },
  {
    "id": "K4-f2",
    "type": "fill",
    "chapter": 4,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第4章",
    "sourceType": "class",
    "stem": "`cat(\"a\", \"b\")` 默认用 ______ 分隔各参数；要换行必须显式写 ______。",
    "answer": "空格；\"\\n\"",
    "accept": [
      "空格；\"\\n\"",
      "空格;\"\\n\"",
      "空格；\\n",
      "空格;\\n",
      "空格 \"\\n\"",
      "空格; \"\\n\""
    ],
    "explain": "cat 不像 print 那样自动换行，换行符要自己写成 \"\\n\"。",
    "points": 3
  },
  {
    "id": "K4-f3",
    "type": "fill",
    "chapter": 4,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第4章",
    "sourceType": "class",
    "stem": "用 `write.table()` 追加到已有文件尾部且不重复写表头，应设 `append = ______`、`col.names = ______`。",
    "answer": "TRUE；FALSE",
    "accept": [
      "TRUE；FALSE",
      "TRUE;FALSE",
      "TRUE; FALSE",
      "TRUE； FALSE",
      "TRUE,FALSE",
      "T；F",
      "T,F"
    ],
    "explain": "append = TRUE 续写；追加时须关掉 col.names，否则每追加一次就多一行列名。",
    "points": 3
  },
  {
    "id": "K5-c1",
    "type": "choice",
    "chapter": 5,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第5章",
    "sourceType": "class",
    "stem": "`grep(\"s$\", c(\"cats\", \"dog\", \"bus\", \"car\"), value =TRUE)` 的结果是",
    "options": [
      "1 3",
      "\"cats\" \"bus\"",
      "1 2 3 4",
      "TRUE FALSE TRUE FALSE"
    ],
    "answer": "B",
    "explain": "$ 是行尾锚点，只匹配以 s 结尾的元素；grep 默认返回下标，value = TRUE 才返回值，故本题返回 \"cats\" \"bus\"。",
    "points": 3
  },
  {
    "id": "K5-c2",
    "type": "choice",
    "chapter": 5,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第5章",
    "sourceType": "class",
    "stem": "关于 `cut()`，下列说法正确的是",
    "options": [
      "默认区间是 [a, b)",
      "labels = FALSE 时返回整数向量",
      "include.lowest 默认是 TRUE",
      "breaks 只能给一个数字"
    ],
    "answer": "B",
    "explain": "默认 right = TRUE → (a, b] 左开右闭；labels = FALSE 返回组号整数而不是因子。",
    "points": 3
  },
  {
    "id": "K5-c3",
    "type": "choice",
    "chapter": 5,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第5章",
    "sourceType": "class",
    "stem": "`strsplit(\"2026-11-29\", \"-\")` 返回值的类型是",
    "options": [
      "字符向量",
      "list",
      "矩阵",
      "因子"
    ],
    "answer": "B",
    "explain": "strsplit 恒返回 list，每个成分是一个字符向量；取第 k 段用 sapply(z, \"[\", k)。",
    "points": 3
  },
  {
    "id": "K5-c4",
    "type": "choice",
    "chapter": 5,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第5章",
    "sourceType": "class",
    "stem": "`gsub(\"\\\\d\", \"#\", \"x7y8z9\")` 的结果是",
    "options": [
      "\"x#y#z#\"",
      "\"x#y8z9\"",
      "\"#7y8z9\"",
      "\"x7y8#\""
    ],
    "answer": "A",
    "explain": "\\d 匹配单个数字，gsub 替换全部匹配：7、8、9 各换成一个 #，结果为 \"x#y#z#\"。",
    "points": 3
  },
  {
    "id": "K5-c5",
    "type": "choice",
    "chapter": 5,
    "diff": "中",
    "star": false,
    "source": "课堂练习 · 第5章",
    "sourceType": "class",
    "stem": "`cut(1:6, breaks = c(0, 3, 6))` 中，数字 3 落在的区间是",
    "options": [
      "(0, 3]",
      "[3, 6)",
      "(3, 6]",
      "[0, 3)"
    ],
    "answer": "A",
    "explain": "cut 默认 right = TRUE，区间为 (a, b] 左开右闭；breaks = c(0, 3, 6) 分成 (0, 3] 与 (3, 6] 两组，数字 3 落在 (0, 3]（选项 A）。",
    "points": 3
  },
  {
    "id": "K5-f1",
    "type": "fill",
    "chapter": 5,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第5章",
    "sourceType": "class",
    "stem": "`length(\"R is fun!\")` 的结果是 ______。",
    "answer": "1",
    "accept": [
      "1",
      "1 个",
      "1个"
    ],
    "explain": "length 数「元素个数」，这里只有一个字符串；数字符数要用 nchar() = 9。",
    "points": 3
  },
  {
    "id": "K5-f2",
    "type": "fill",
    "chapter": 5,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第5章",
    "sourceType": "class",
    "stem": "`substring(\"abcdef\", 3)` 的结果是 ______。",
    "answer": "\"cdef\"",
    "accept": [
      "\"cdef\"",
      "cdef"
    ],
    "explain": "substring 的 last 可省略，默认截到末尾；substr 则必须同时给 start 和 stop。",
    "points": 3
  },
  {
    "id": "K5-f3",
    "type": "fill",
    "chapter": 5,
    "diff": "难",
    "star": false,
    "source": "课堂练习 · 第5章",
    "sourceType": "class",
    "stem": "`text <- \"日期 2026-11-29\"`，用 `regmatches(text, gregexpr(pattern, text))` 提取日期，pattern 应写为（R 字符串形式）______。",
    "answer": "\"\\\\d{4}-\\\\d{2}-\\\\d{2}\"",
    "accept": [
      "\"\\\\d{4}-\\\\d{2}-\\\\d{2}\"",
      "\\\\d{4}-\\\\d{2}-\\\\d{2}"
    ],
    "explain": "R 字符串里反斜杠必须写两次；{n} 恰好 n 次。提取结果是 list：[[1]] \"2026-11-29\"。",
    "points": 3
  },
  {
    "id": "K5-f4",
    "type": "fill",
    "chapter": 5,
    "diff": "易",
    "star": false,
    "source": "课堂练习 · 第5章",
    "sourceType": "class",
    "stem": "`grep(\"^A\", c(\"Apple\", \"banana\", \"Orange\"))` 的结果是 ______。",
    "answer": "1",
    "accept": [
      "1",
      "1 个",
      "1个"
    ],
    "explain": "^ 是行首锚点，只有 Apple 以大写 A 开头。",
    "points": 3
  },
  {
    "id": "K5-s1",
    "type": "short",
    "chapter": 5,
    "diff": "难",
    "star": false,
    "source": "课堂练习 · 第5章",
    "sourceType": "class",
    "stem": "已知员工绩效数据框（见下方代码），完成三个小问：\n(1)【特征提取】提取「工号」「绩效」两列，并计算绩效平均分。\n(2)【子集提取】提取「工龄 ≥ 5 且部门为技术」的全部记录。\n(3)【重编码】把绩效按 ≤75、75~90、>90 划分为「待提升」「达标」「优秀」，写出结果。",
    "code": "emp <- data.frame(\n  工号 = c(\"E01\", \"E02\", \"E03\", \"E04\", \"E05\", \"E06\"),\n  部门 = c(\"销售\", \"技术\", \"销售\", \"技术\", \"销售\", \"技术\"),\n  工龄 = c(3, 7, 2, 9, 5, 1),\n  绩效 = c(78, 92, 65, 88, 95, 71)\n)",
    "answer": "(1) emp[, c(\"工号\", \"绩效\")]（或 subset(emp, select = c(工号, 绩效))）；mean(emp$绩效) = 81.5（489 / 6）。\n(2) subset(emp, 工龄 >= 5 & 部门 == \"技术\")，或 emp[emp$工龄 >= 5 & emp$部门 == \"技术\", ]；结果 2 行：E02(7, 92)、E04(9, 88)。\n(3) cut(emp$绩效, breaks = c(0, 75, 90, Inf), labels = c(\"待提升\", \"达标\", \"优秀\"))；结果：达标 优秀 待提升 达标 优秀 待提升，Levels: 待提升 达标 优秀。也可用逻辑累加式 1 + (绩效 > 75) + (绩效 > 90) 再映射标签。",
    "explain": "",
    "points": 15
  },
  {
    "id": "K5-p1",
    "type": "code",
    "chapter": 5,
    "diff": "难",
    "star": false,
    "source": "课堂练习 · 第5章",
    "sourceType": "class",
    "stem": "同一目录下有三个城市气温文件 `bj.csv`、`sh.csv`、`gz.csv`，每个文件第一行为列名，含 `date`、`temp` 两列（逗号分隔）。请编写函数 `temp_report(files, out = \"report.csv\")`：\n· 逐个读入这些文件，计算每个文件 `temp` 列的最高温度与平均温度；\n· 汇总为一个数据框（列：城市、最高温、平均温），用 `write.csv()` 写出（不含行名）；\n· 同时用 `sink()` + `cat()` 把\"已处理 n 个文件\"写入日志 `log.txt`；\n· 返回汇总数据框。\n(1)（5 分）写出伪代码 / 代码框架。\n(2)（5 分）说明哪些功能可分装为函数，写清参数与返回值。\n(3)（10 分）给出完整、可直接运行的 R 代码。",
    "answer": "（1）框架（5 分）：\n1. 定义 temp_report(files, out = \"report.csv\")\n2. 遍历 files，逐个 read.csv 并算 max / mean\n3. 组装汇总数据框\n4. write.csv(..., row.names = FALSE)\n5. sink() + cat() 写日志并关闭 → return(汇总数据框)\n\n（2）可分装（5 分）：\n① read_one(f)：参数文件名，返回该文件的 c(最高温, 平均温)；\n② write_log(n, file = \"log.txt\")：参数文件个数，无返回值（副作用：写日志）；\n③ temp_report(files, out)：主函数，负责调度、写出并返回汇总数据框。\n\n（3）完整参考代码（10 分）：\nread_one <- function(f) {\n  d <- read.csv(f)\n  c(最高温 = max(d$temp), 平均温 = mean(d$temp))\n}\nwrite_log <- function(n, file = \"log.txt\") {\n  sink(file, append = TRUE)\n  cat(\"已处理\", n, \"个文件\\n\")\n  sink()                              # 必须成对关闭\n}\ntemp_report <- function(files, out = \"report.csv\") {\n  st <- t(sapply(files, read_one))   # 每行对应一个文件\n  res <- data.frame(城市 = files,\n                    最高温 = st[, \"最高温\"],\n                    平均温 = st[, \"平均温\"])\n  write.csv(res, out, row.names = FALSE)\n  write_log(length(files))\n  return(res)\n}\ntemp_report(c(\"bj.csv\", \"sh.csv\", \"gz.csv\"))",
    "explain": "",
    "points": 20
  }
];
