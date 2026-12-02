# R 语言期末冲刺 · 复习 + 刷题网站

为 **2026 年 12 月 30 日（周三）下午**的《R 程序设计语言》期末考试准备。
知识库整理自老师 5 个 PPT + 《课堂练习讲义》，题库含 **老师给的 5 套期末卷（115 题）+ 课堂练习（39 题）**，共 154 题。

> 考试范围：第 1–5 章。**不考**：数组（array）、数据重塑（reshape / melt / dcast / tidyr）、`car::recode()`、eigen/svd、时间序列 ts、爬虫与管道。
> 注意「重编码」本身是重点（逻辑值累加、`ifelse`、`cut`、`%in%` 都考），不要和 `car::recode()` 混淆。

---

## 一、网站有什么

| 页面 | 内容 |
| --- | --- |
| **首页** | 考试倒计时、刷题数据、今日复习任务、章节进度、5 套卷入口 |
| **知识库** | 第 1–5 章考点讲解 + 代码示例 + 输出 + 易错点 + 速查表 + 自测清单；每节可标记「已学」 |
| **刷题** | 章节练习 / 随机练习 / 重点题 / 5 套全真模拟（90 分钟限时）/ 错题本 / 收藏夹 / 每日一练；选择填空自动判分，简答编程对照参考答案自评 |
| **复习计划** | 12/2 → 12/30 共 29 天（含考试日）零基础计划，每天约 1.5 小时，逐项打卡 |
| **手机适配** | 手机 / 平板 / 电脑自适应；可添加到手机主屏幕（PWA），第二次打开可离线使用 |

学习进度（已练题目、错题本、收藏、打卡）保存在**当前浏览器本地**，不上传任何服务器。
换设备不自动同步，可用刷题页底部的「导出进度 / 导入进度」备份迁移。

---

## 二、马上在电脑上打开（离线也能用）

直接双击 **`index.html`** 即可。推荐 Chrome / Edge / Safari。

- 双击后地址栏是 `file:///...`，功能全部可用（导出、刷题、计划），只是不能「添加到主屏幕」和离线缓存。
- 手机/平板要访问，继续看下面两种方案。

---

## 三、让手机、平板、电脑都能访问（选一个）

### 方案 0（上传老失败就选它）：只上传 1 个文件

我已经把整站打包成**单文件版**：`R语言期末冲刺-单文件版.html`（另外 `single/index.html` 是同一个文件，名字已改成 index.html）。
所有页面、题库、知识库都在一个 HTML 里，功能和多文件版完全一样。

**GitHub 极简步骤（只要 3 分钟）**
1. 按方案 A 的第 1、2 步新建一个 **Public** 仓库
2. 点 **Add file → Upload files**，**只选 `single/index.html` 这一个文件**（或者把 `R语言期末冲刺-单文件版.html` 改名成 `index.html` 再传）
3. 点 **Commit changes**
4. **Settings → Pages → Source: Deploy from a branch → Branch: main，文件夹 /(root) → Save**
5. 等 1–2 分钟，打开 `https://你的用户名.github.io/仓库名/`

**不用 GitHub 时**
- 电脑：双击这个 HTML 就能用
- 手机/平板：把文件用微信/QQ 发给自己，Android 用浏览器打开；iPhone 打开本地 HTML 不方便，建议走 GitHub 或局域网方案
- 或者直接用下面的方案 B

> 单文件版唯一的区别：不能「添加到主屏幕后断网缓存」（PWA 离线），其它功能一样。

---

### 方案 A（最推荐）：GitHub Pages 免费托管，任何网络都能打开

优点：不用开电脑、不用同一 WiFi、有 HTTPS，可以「添加到主屏幕」当 App 用，第二次打开可离线。
缺点：需要注册一个 GitHub 账号（免费），国内访问偶尔慢。

**第 1 步：注册 / 登录**
打开 <https://github.com>，注册账号（邮箱验证一下）。

**第 2 步：新建仓库**
1. 登录后点右上角 `+` → **New repository**
2. Repository name 填 `r-review`（英文，随意）
3. 选 **Public**（公开；免费账号的 Pages 只支持公开仓库）
4. 下面的 Add a README 等选项**都不勾**，点 **Create repository**

**第 3 步：上传网站文件（建议分 3 批传，成功率更高）**
1. 在新仓库页面点 **Add file → Upload files**（或页面中间的 “uploading an existing file”）
2. 分批拖进去（每批传完点一次 Commit）：
   - 第 1 批：`index.html`、`knowledge.html`、`quiz.html`、`plan.html`、`manifest.json`、`sw.js`
   - 第 2 批：`assets` 文件夹
   - 第 3 批：`data` 文件夹
   - （`deploy`、`tools`、`docs`、`single` 文件夹不用传）
3. 等文件列表出现后，页面底部点绿色 **Commit changes**

> 注意：要拖文件夹里面的内容，保持 `assets/...`、`data/...` 的目录结构。GitHub 网页版支持直接拖文件夹。

**如果上传一直卡住 / 失败**（国内常见）：
- **改用方案 0 单文件版，只传 1 个文件**，这是最省事的解法
- 不要一次拖 20 多个文件，按上面的 3 批分开传
- 换网络（手机热点）或关掉代理/加速器再试；GitHub 网页上传在国内容易超时
- 用 **GitHub Desktop** 客户端：安装后把整个 `r-review-site` 文件夹拖进去，Commit → Push，比网页稳
- 实在不行先用方案 B 局域网，不影响复习

**第 4 步：开启 Pages**
1. 仓库顶部 **Settings**（设置）
2. 左侧菜单 **Pages**
3. Build and deployment → Source 选 **Deploy from a branch**
4. Branch 选 **main**，文件夹选 **/ (root)**，点 **Save**
5. 等 1–3 分钟，刷新这个页面，顶部会出现：
   `Your site is live at https://你的用户名.github.io/r-review/`

**第 5 步：三台设备打开**
- 电脑浏览器：`https://你的用户名.github.io/r-review/`
- 手机/平板浏览器：同一个网址
- iPhone：Safari 打开 → 分享按钮 → **添加到主屏幕**
- Android：Chrome 打开 → 右上角菜单 → **安装应用 / 添加到主屏幕**
- 添加到主屏幕后，第二次打开会缓存整站，断网也能刷题（进度仍保存在各自设备上）
- 上传单文件版的话，地址同样是 `https://你的用户名.github.io/仓库名/`（Pages 会自动打开 index.html）

**以后更新网站内容**：仓库 → Add file → Upload files → 拖入修改后的文件覆盖 → Commit。
如果手机上还是旧版，关闭页面重新打开；必要时把 `sw.js` 里的 `r-review-v1` 改成 `r-review-v2` 再提交（清除旧缓存）。

**如果 GitHub Pages 打不开**：
- 换手机流量 / 换网络再试；国内访问 GitHub Pages 有时不稳定。
- 临时替代：浏览器打开
  `https://cdn.jsdelivr.net/gh/你的用户名/r-review@main/index.html`
  （这是 CDN 镜像，能看能刷；但「添加到主屏幕 / 离线」功能不可用）
- 或者用下面的方案 B。

---

### 方案 B：局域网访问（不注册任何账号，但电脑要开着）

适合：手机、平板、电脑都在家里同一个 Wi-Fi 下。

1. 确保三台设备连的是**同一个 Wi-Fi**（不是手机流量）。
2. 在电脑上双击 **`deploy/启动局域网访问.cmd`**。
3. 会弹出一个黑色窗口，显示类似：
   ```
   电脑访问：http://127.0.0.1:8080/
   手机/平板访问：http://192.168.1.23:8080/
   ```
4. 手机/平板浏览器输入窗口里「手机/平板访问」那个地址（`http://192.168.x.x:8080/`）。
5. 如果 Windows 弹出防火墙提示，勾选「专用网络」并点**允许访问**。
6. 关掉黑窗口 = 停止服务；电脑睡眠/关机后手机也打不开。

打不开时检查：
- 三台设备是否真的在同一个 Wi-Fi（访客网络可能隔离设备）。
- 用 `ipconfig` 看电脑的 IPv4 地址，确认和窗口里显示的一致。
- Windows 防火墙是否拦截：以管理员身份打开 PowerShell，运行
  `netsh advfirewall firewall add rule name="R复习网站" dir=in action=allow protocol=TCP localport=8080`
- 8080 被占用时，可改用 8081：`powershell -ExecutionPolicy Bypass -File deploy/start-server.ps1 -Port 8081`

> 局域网是 http 而不是 https，所以「添加到主屏幕 / 离线缓存」不可用；但知识库、刷题、进度保存都正常。

---

### 方案 C：只在一台设备上用（最省事）

把整个 `r-review-site` 文件夹用 U 盘 / 微信文件传输 / 网盘拷到目标设备，双击 `index.html` 即可。
手机上用文件管理器找到 `index.html`，选择「用浏览器打开」（Android 可以；iPhone 对本地 HTML 支持较差，建议用方案 A）。

---

## 四、文件结构

```
r-review-site/
├── index.html                  # 首页（倒计时 / 今日任务 / 数据概览）
├── knowledge.html              # 知识库（由 tools/build.py 组装生成）
├── quiz.html                   # 刷题
├── plan.html                   # 29 天复习计划
├── manifest.json        # PWA 配置（添加到主屏幕）
├── sw.js                       # 离线缓存
├── R语言期末冲刺-单文件版.html  # 单文件版（发手机 / 上传 GitHub 用）
├── single/index.html           # 单文件版副本，名字已改成 index.html
├── assets/                     # 样式、脚本、图标
│   ├── style.css
│   ├── common.js               # 公共：存储、统计、导航、倒计时
│   ├── home.js
│   ├── knowledge.js
│   ├── quiz.js                 # 刷题引擎
│   ├── plan.js / plan-core.js / plan-data.js
│   └── icon-*.png
├── data/
│   ├── questions-exam.js       # 5 套期末卷 115 题（由 tools/parse_exam.py 生成）
│   ├── questions-extra.js      # 课堂练习 39 题
│   └── kb/ch1.html … ch5.html  # 各章知识库内容
├── deploy/
│   ├── 启动局域网访问.cmd
│   └── start-server.ps1
├── docs/screenshots/           # 预览图
└── tools/                      # 维护脚本（构建 / 解析，不影响使用）
```

改进度、改题库：直接编辑 `data/questions-exam.js`、`data/questions-extra.js`（每题格式见文件内注释/`tools/QUESTIONS_EXTRA_SPEC.md`）。
改知识库：编辑 `data/kb/chN.html`，然后运行 `python tools/build.py` 重新生成 `knowledge.html`（需要 Python + lxml；不改知识库就不用管）。
改完多文件版后，运行 `python tools/build_singlefile.py` 重新生成单文件版（`R语言期末冲刺-单文件版.html` 和 `single/index.html`）。

---

## 五、常见问题

**Q：GitHub 上传一直卡住 / 失败怎么办？**
见上面「方案 0」：改用单文件版，只上传 1 个 `index.html` 就行。其它办法：分 3 批上传（先 html，再 assets，最后 data）；换手机热点；用 GitHub Desktop 客户端推送；或先用局域网方案。

**Q：手机上做的题，电脑上能看到吗？**
不能自动同步。进度存在各自浏览器里。用刷题页最下方的「导出进度 / 导入进度」迁移。

**Q：为什么有些简答题/编程题不自动判分？**
简答和程序设计题没有唯一答案，网站给出参考答案和评分点，由你自己点「满分 / 一半 / 0 分」自评，更接近真实考试。

**Q：清空浏览器缓存后进度没了？**
是。重要节点建议导出一次进度备份。

**Q：GitHub Pages 更新后页面没变？**
等 1–2 分钟；手机端可能被离线缓存命中，关闭页面重开，或把 `sw.js` 的缓存版本号 +1。

**Q：题库答案好像有争议？**
课堂练习第 5 章有两题，讲义答案与题干/选项有笔误，网站按 R 实际运行结果修正：
`grep(..., value = TRUE)` 返回的是值（B），`cut(1:6, c(0,3,6))` 中 3 落在 `(0,3]`（A）。其余答案忠于老师给的答案。

---

## 六、最后 29 天怎么用

1. 每天打开首页，看「今日复习任务」，照着点链接做。
2. 先看知识库对应小节（看懂例子和输出），再刷 10–20 题。
3. 做错的题自动进错题本；第二天先清错题，再学新的。
4. 12/22–12/26 每天一套全真卷，严格 90 分钟。
5. 考前两天只看速查表 + 错题，不学新东西，23:00 前睡。

祝你 12 月 30 日下午顺利拿分 🎉
