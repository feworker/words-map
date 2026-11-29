# genius-design 自检

真实 URL：http://localhost:5178/。单一入口：index.html → main.tsx → App.tsx → HomePage.tsx。

1. 密度/圆角 — 有意覆盖：儿童学习页采用44px主要操作、12px卡片圆角、大英文词和留白。手机节点96×64px，extra-report.json。轨道圆形不是选中标记；选中为勾选和浅底。
2. Tokens — 通过，修复过：浅深成对CSS变量，颜色/圆角/阴影/180ms motion由tokens控制。Tailwind添加alpha-value修复overlay透明度。组件无hex；favicon有自己的primary token。
3. 主题 — 通过已测项：实际切换、刷新、同origin新标签恢复；非法值和存储不可用安全回退。index首屏脚本恢复dark，没有mount默认覆盖。没有system模式。dark截图在transition完成后查看。
4. 组件 — 通过：官方shadcn new-york Button/Input/Dialog按需复制，CVA/cn保留。可复用WordNode在components/ui，forwardRef/className/variants保留。搜索Input自己持有边界和焦点。
5. 响应式/滚动 — 已测通过，物理设备部分未验证：1440/1280/1024/768/390/360无外层横溢；右栏先下移，主题再转横向。根overscroll none；横向主题scrollLeft=200有效；computed scrollbar透明。真实触控板弹性、始终显示滚动条及原生拖动各态未实测。
6. 图标/标签页 — 通过：单独lucide导入，图标按钮中文aria-label；Orbit SVG favicon用currentColor/primary，中文title和lang，无框架logo。
7. 状态 — 通过已测项：hover/focus/active/disabled定义；少量关联时换组disabled，无历史返回disabled；加载骨架、失败重试、空搜索/复习篮有路径。截图覆盖默认、焦点、禁用、弹窗。
8. i18n — 通过单语言范围：中文chrome经lib/i18n.ts；Intl数值/北京时间日期/插值；英文词、教材释义和联想提示是学习数据。课本模块标题转中文。普通方向用logical CSS，图坐标允许物理left/top。无多语言UI切换。
9. 键盘 — 通过已测项：帮助/回忆Dialog Escape关闭且返回启动按钮，Radix提供trap；核心按钮可Tab且焦点可见。复习篮练习也记录真实启动控件以恢复焦点。
10. 对比度 — 自动化通过，视觉另行查看：light/dark、帮助、翻卡overlay axe WCAG AA无违例。报告见browser-report.json和extra-report.json；不把axe=0等同全部可能状态绝对无障碍。
11. 模式 — 通过：官方Input/Dialog/Button，220ms搜索防抖；空、错误、加载明确，持久问题inline alert；无破坏性操作。
12. 动态 — 通过：共享180ms token；reduced-motion取消所有非必要transition/animation，实际probe WordNode transitionDuration=0s，无pulse。
13. Emoji — 通过：UI与翻译源码扫描无emoji命中，图标只用lucide。
14. Typecheck/build — 通过：npm run build包含tsc --noEmit，exit0；Vite production build成功；npm audit 0 vulnerabilities。
15. 入口 — 通过：最小SPA真实/验证后原位替换HomePage，无并行验收路由。public/graph.json是真实图谱副本；现有words-plan未改动。
16. 视觉 — 已独立查看：真实页面desktop/mobile/dark/long-word/quiz/focus截图。修复手机连线、课本混语、默认主题入口、overlay alpha；深色最终截图需等待token过渡完成。未拿构建或尺寸测量替代视觉。

证据：tests/browser.mjs、extra.mjs、browser-report.json、extra-report.json、delivery.png、delivery-dark.png、mobile-default-light.png、mobile-quiz.png、focused.png、help-final.png、print.pdf。

类型检查/构建、核心流程、6宽度、主题恢复、非法/不可用存储、空/错误、reduced-motion自动检查通过。默认/手机/深色/焦点/弹窗已视觉查看。
接受覆盖：儿童学习密度/圆角、图形轨道及图坐标。未验证：真实设备弹性/滚动条拖动、系统语音实际质量、实体打印。浏览器打印PDF已生成；新增语义关系仍待教学审核。自评不代表掌握；记录仅本浏览器，无账号/同步/间隔复习算法。

## 词汇覆盖扩充自检

1. 密度与触点：保持儿童布局，新增按钮44px；手机扩充截图已查看。
2. Tokens：新增CSS只消费现有变量，无新增硬编码颜色。
3. 浅深主题：coverage测试light/dark，原持久化回归通过。
4. 组件边界：全词库、分册和分页沿用Button，无新headless或并行库。
5. 响应式：1280/1024/768/390/360测量无横溢；原6宽度回归保留。主题与分册可横滚；物理设备项仍未实测。
6. 图标和标签页：沿用lucide与原主题title/favicon。
7. 状态：上一组第一页禁用，下一组末页禁用；加载60词按钮全量后禁用；真实页已看禁用态。
8. i18n：新增全词库、分册、计数与分页经i18n；源课本label为中文学习数据。
9. 键盘：原Dialog焦点/Escape回归通过；新增按钮为原Button，语义与焦点保持。
10. 对比度：扩充页面light/dark axe AA零违例。
11. 模式：词表分批加载、有总数与继续按钮；原搜索220ms不变。
12. 动态：沿用原reduced-motion，回归0s。
13. Emoji：新增UI没有emoji。
14. 类型/构建：npm run build exit0；图谱6项unittest通过；npm test与coverage.mjs通过。
15. 入口：同一HomePage和localhost:5178，graph.json已同步生成图谱。
16. 视觉：expanded-390.png / expanded-1280.png / expanded-dark.png独立查看；分册与分页无覆盖，保留原结构。

数据证据：1235词、83主题、225组、12册；未关联词0。人工主题覆盖不表示已审核语义，新增关联仍需教学审核；没有增加虚假的二元词源或近义关系。报告 tests/coverage-report.json。

## 关联用法自检

1. 密度/触点：沿用儿童页44px Button；usage-390.png已查看，短语、例句、译文分层，无文字覆盖。
2. Tokens：usage CSS只用现有CSS变量；未新增硬编码颜色/radius/shadow。
3. 主题：usage-dark.png已独立视觉查看；实际浅深 axe AA无违例，原主题持久化回归通过。
4. 组件边界：UsagePanel是feature数据组合，仅组合Button与语义article，无外部focus-within或primitive默认边界消除。
5. 响应式：1280/1024/768/390/360 scrollWidth均等于视口；原滚动/overscroll/透明scrollbar检查仍通过。物理设备限制延续。
6. 图标/标签页：BookOpen/Volume2来自lucide；例句朗读按钮有完整中文aria-label，favicon/title不变。
7. 状态：展开/收起有aria-expanded，答案开关勾选加浅底，未覆盖用法有明确空态；原loading/error/disabled回归通过。
8. i18n：UI标签经lib/i18n.ts；英语短语/句子为学习数据，例句lang=en；中文译文是数据，不是界面语言混用。
9. 键盘：Button可以Tab，实际测量focus ring；原Dialog Escape/焦点恢复回归通过。无新增overlay。
10. 对比度：usage-report.json light/dark axe AA零违例；浅深视觉单独查看。
11. 通用模式：用法分批展开，先中心词、后关联词；没有把所有同组词套同一模板。
12. 动态：无新增动画，原reduced-motion回归0s。
13. Emoji：新源码无emoji，仅lucide图标。
14. 类型/构建：npm run build通过；图谱8项unittest通过；npm test、usage.mjs通过。
15. 入口：同一HomePage/localhost:5178，从graph.usage_patterns读取生成数据；原词库未修改。
16. 视觉：usage-390.png、usage-dark.png、usage-desktop.png独立查看；修复了默认折叠中中心词例句被隐藏，改为中心词优先排序。

打印：beforeprint展开用法和中文，afterprint恢复；生成usage-print.pdf。真实系统朗读质量、物理设备/实体打印仍未验证。
新增内容范围：32组、188条用法项、176个源词条。数据标记editorial_learning_content/needs_educator_review，非教材原句。没有用统一句型硬套其余1059词。

## 节点与分页联动修复

1–2. 保留原密度、按钮触点和tokens，无新增样式。
3. 原浅深持久化回归通过，axe两主题无违例。
4. 沿用WordNode/Button，未新增primitive或重写视觉契约。
5. 原6宽度回归通过；390手机联动截图无横溢，滚动/物理设备限制不变。
6–8. lucide/title、按钮状态与i18n均未变，无新增产品文案。
9. 原Dialog Escape/焦点恢复回归通过，节点与分页仍是键盘可达按钮。
10–13. 原浅深axe、加载/空状态、reduced-motion与无emoji规则无回归。
14. npm run build、npm test、node tests/linkage.mjs通过。
15. 同一HomePage/真实localhost:5178；修改浏览状态，不改图谱数据。
16. linkage-desktop.png、linkage-mobile.png已独立查看：mine第3/4组点击us，中心变us，页码保持3/4；原mine占据被点词位置，其他节点顺序稳定。

状态结构：history保存wordId/groupId/page/anchor。节点和用法里的词在当前组内切换时保留组、页码及分页锚点；主动换主题、关系或搜索选词重新定位。返回上一个词恢复旧上下文，不再仅恢复词头。联动回归还验证点击后下一组、返回后分页顺序、搜索新上下文。没有改变原全词库覆盖。

## 音标与 tiny-voca 接入自检

1. 词节点增高100px、手机94px，朗读32px桌面/44px触摸，音标与释义分层；audio-1280、audio-390截图独立查看。
2. 新CSS消费现有tokens，无颜色/圆角硬编码。
3. audio-dark截图和浅深axe通过，原主题恢复回归保留。
4. WordNode里的导航和朗读是兄弟button，无嵌套button；CVA/ref/cn保留，音标/音频属于节点primitive契约。
5. 1280/1024/768/390/360无横溢，原6宽度滚动/overscroll检查通过。修复移动端包装节点nth-of-type导致左右翻转，改为显式位置。物理设备滚动项仍未实测。
6. Volume2图标及中文aria-label；全词库/复习/中心/关联/回忆卡加IPA；favicon/title不变。
7. 音频idle/loading百分比/speaking/ready/error状态，停止和重试明确。测试首次加载、重复播放、停止后重播、下载失败重试、加载中止。
8. 新UI copy进i18n；英式IPA与美式朗读标识明确，词条是学习内容。
9. 原Dialog Escape/焦点恢复通过，朗读按钮语义可Tab；先导航后朗读，不使朗读误触换中心。
10. audio浅深axe AA零违例；修复移动端隐藏中文开关文字导致按钮无名称，增加aria-label。
11. 加载与错误采用inline status/alert，不用隐藏toast；初始化失败仍允许重新点朗读。
12. 无新动画，原reduced-motion0s回归。
13. 无emoji，lucide图标。
14. npm run build成功：主JS339.87KB、gzip108.92KB；SDK独立118.09KB/gzip44.48KB。tts/browser/linkage/usage回归通过。
15. 同一HomePage和localhost:5178；原图谱不变，prebuild生成运行视图并加IPA。修复public SDK动态import在Vite开发模式500，改用本地vendor动态chunk。
16. 桌面/手机/深色实际页已视觉查看；真实24kHz PCM AudioBufferSource.start被测试捕获，首次23040采样点。首屏SDK/模型请求0，首次模型请求1，重复及刷新Cache Storage不再下载。

资源性能测量与结构证据见tests/tts-report.json、tts-errors-report.json。不是设备音质或性能基准：未实测实体扬声器、弱网手机耗时/峰值内存。新增IPA非全量人工审核；沿用已有来源和许可。浏览器缓存清理/配额失败能退回请求，不宣称完整离线网站。

## 顶部压缩与介绍区删除

1. 顶栏桌面56px、手机52px；桌面菜单36px、触摸仍44px。compact-report.json记录高度，compact-1280.png已视觉查看。
2–4. 只用现有token与Button，不新增组件/颜色，主题及层次不变。
5. 1280/1024/768/390顶栏与workspace位置测量通过，正文顶部76/64px，原6宽度滚动回归通过。
6–8. lucide、title、i18n不变；仅删除intro文案和目标块，选中勾选保留。
9–13. 原键盘、浅深axe AA、空/加载/错误、reduced-motion回归通过，无新增emoji。
14. npm run build与npm test通过。
15. 同一HomePage和localhost:5178，无新页面。
16. compact-1280.png真实页查看，菜单紧凑、介绍区消失，主图直接接在下方；已有功能未改变。

## 主屏幕图标

1–4. 不更改页面布局/密度/组件；专用图标SVG只从内部token消费颜色，源SVG保留。
5. 主屏幕资源采用/words-map/基路径，不更改页面响应式/scrollbar。
6. apple-touch-icon 152/167/180 PNG；manifest 192/512，start_url/scope一致。项目AB书本+轨道插图，非emoji，favicon仍为原lucide意象。
7–13. 不新增交互、动画或翻译范围；中文主屏幕名称。图标180px已独立视觉查看，主体留安全边距，背景不透明。
14. npm run build通过，PNG通过本地Playwright渲染真实SVG导出。
15–16. 首页head加标记，独立manifest；部署后核对公开HTML、manifest及全部PNG。实体iPad“添加到主屏幕”的系统界面未实测，不将资源验证当作实体安装验证。

## 手动收藏扩充

1–4. 关联节点增加兄弟收藏按钮，不嵌套导航按钮；桌面32px/手机44px，CVA/ref/cn保留，颜色只用tokens。手机bookmarks-mobile.png已视觉查看。
5–8. 390px无横溢；Bookmark/Check来自lucide，选中勾选+浅底，aria-pressed与中文名称随状态变化。title/favicon不变。
9–13. 按钮可键盘访问；浅深axe AA零违例，不新增overlay/动画/emoji；原焦点与滚动规则保留。
14–16. build成功；bookmarks.mjs验证节点收藏不切中心词、刷新保留、全词库收藏/取消、复习篮联动。真实手机尺寸截图已查看，同一HomePage。
收藏仍仅本浏览器localStorage；没有账号同步，实体iPad未实测。

## 收藏保存与备份

1–4. 复习篮backup feature组合现有Button与原生文件输入；没有新primitive视觉边界，44px触点、token颜色/radius不变。
5. backup-mobile.png真实390px页已查看，无横溢，工具按钮可换行。
6–8. Save/Download/Upload/Check为lucide，中文标签由i18n，成功/失败分别status/alert，title/favicon不变。
9. 操作按钮可Tab，文件选择走系统界面，不自建overlay。
10–13. backup浅深axe AA零违例；存储失败、文件非法均可恢复，不新增动画/emoji。实际系统iPad文件选择未实测。
14. build与backup.mjs/bookmarks.mjs通过：刷新恢复、下载真实文件、跨browser context导入合并、非法文件不改变状态、不可写存储提示。
15–16. 同一HomePage/words-map基路径，旧存储key兼容。已查看错误态及收藏列表；不声称浏览器清理后还能自动找回，导出才是独立备份。
