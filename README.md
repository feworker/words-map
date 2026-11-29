# 单词小宇宙

基于 1235 个小学英语词条和关联图谱的独立学习页面。React + TypeScript + Vite、Tailwind 3、shadcn/ui 官方 new-york Button/Input/Dialog 源码、CVA、lucide-react。中文界面中的英文词是学习内容，不是界面翻译缺漏。

## 启动

```bash
npm install
npm run dev
# http://localhost:5178/words-map/
npm run build
npm test
node tests/extra.mjs
```

访问 Vite 服务而不是双击 index.html；发布 `dist/` 的静态目录即可。公网：https://feworker.github.io/words-map/ 。未改动 words-plan 已有网站。

## 学习交互

- 单词为中心，一次显示最多 6 个同组关联词；点击关联词继续探索，返回按钮和足迹可回看。
- 83 个主题入口，手机横向滚动；全部主题可展开。
- 可切换同主题、场景链、复合词、近反义、词族/词形与课本模块关联。场景节点带顺序号；词形关系提示保留方向和义项说明。课本同模块不是语义关联。
- 搜索英文、中文词义和教材别名；220ms 防抖。没有找到时显示空状态。
- 遮住中文；朗读中心词；加书签至复习篮。
- 一轮最多 8 个词，先回忆再翻释义，自评“记住了/还没记住”；后者自动加入复习篮。允许关闭中止，不自动判定全面掌握。
- 学习记录、书签、浅深主题保存在当前浏览器 localStorage，主题首屏恢复。暂不支持跨设备同步、备份、间隔复习算法或账号。
- 每日计数为北京时间当天有回忆记录的不同词数，重复回忆不重复计数；8 词为建议目标而非上限。
- 单词与例句朗读统一使用 tiny-voca-web-sdk v0.1.0、F2 美式音色、Web Audio；不使用系统语音或云语音回退。

## 数据

`public/graph.json` 是 `../english-word-association-graph/word-association-graph.json` 的副本。原词库没有改变。更新图谱后复制该文件再构建。所有原始词条可搜索，所有词已加入人工主题/场景/构词或二元关联；宽泛主题不等于每词都有专门的语义连线。

## 设计例外

本页面面向儿童学习，不是 B 端后台：44px 主要操作触点、12px 卡片圆角、更大的英文主词和留白有意覆盖紧凑 B 端密度。圆形轨道是数据图示，不是选中标记。选中均为勾选加浅底色，悬停与选中区别保留。

自检详情见 `SELF_CHECK.md`；浏览器报告、截图与打印 PDF 在 `tests/`。

## 覆盖扩充
全词库入口按60词逐步加载，可浏览全部1235词；增加12册词表入口，包含歌曲歌谣和专名。图谱每页6个关联词，有上一组/下一组及页数。新增覆盖回归测试 `node tests/coverage.mjs`。

## 用法与搭配

图谱下增加“放进句子里一起记”。匹配中心词与当前6个关联词，先显示中心词的用法，再显示共同句型与适用搭配。可展开全部匹配用法、点击词继续探索、朗读整句。遮住中文时译文同步隐藏，有单独看答案开关。区别“可替换句型”“常用搭配”“整块记表达”，附冠词/介词/词形/义项限制。

当前人工编写32组、188条用法项，覆盖176个源词条；没有覆盖的组合明确显示待补充，不自动套句型。例句非教材原文，需教学审核。数据源 `../english-word-association-graph/usage.curated.json`，构建后进入graph.json的usage_patterns。测试：`node tests/usage.mjs`。

## 节点与分页联动

同组点击关联词只改变中心词，不重置关联组、当前页或其他词的排序。原分页锚点保留，原中心词补到被点击位置，避免中心词在周围重复显示。分页仍浏览原组后续词。返回恢复中心词、关系、页码和锚点。主动换关系/主题或从搜索选择词才创建新浏览上下文。回归：`node tests/linkage.mjs`。

## 音标与加载性能

1235词均有英式音标，复用已整理的ipa-dict en_UK及编辑补充，不等同逐词人工审核；专名/短语部分是编辑转写。tiny-voca为美式音色，因此页面明确两种口音。原词库不改动。

`scripts/prepare-data.py`在prebuild生成紧凑运行图谱355463字节（原始2167904字节），移除页面不需要的重复来源与出现位置，保留原始完整图谱在兄弟目录。音标副表`public/ipa.json`可单独取用，但页面不重复请求。

SDK从src/vendor动态import，生产构建生成独立118KB JS chunk（gzip约44KB）；模型public/tts/tiny-voca.gguf约7.6MiB。初始页不请求SDK或模型；点朗读才加载。Cache Storage版本化缓存模型；不支持或配额不足时仍能下载播放，不强依赖缓存。实例复用，切换文本取消前一任务，停止中止下载/推理；pagehide释放资源。后台Worker推理不在UI线程逐词预合成，音频不存储为1235个文件。

资源取自本地feworker/tiny-voca-web-sdk v0.1.0发行产物；许可、NOTICE、UPSTREAM和第三方许可在public/tts。音标许可public/IPA-LICENSE。部署需HTTPS或localhost，并允许Blob Worker；首次下载仍需静态资源连接，缓存可被浏览器清理，不宣称整个网站已离线缓存。

验证：`node tests/tts.mjs`实际捕获24kHz非空PCM播放、模型仅请求一次、重播/停止后重播、刷新缓存、IPA全量；`node tests/tts-errors.mjs`验证下载失败重试/初始化中止。真实扬声器音质及实体Safari/iPad未验证。

## 公网部署
GitHub仓库 https://github.com/feworker/words-map ，main推送自动运行Pages workflow。构建只依赖仓库data/目录，不需要本机其他项目。所有资源以Vite BASE_URL访问/words-map/，模型首次点击下载并按origin/path缓存。

## iPad 主屏幕

Safari分享菜单“添加到主屏幕”使用专用AB书本/轨道图标，名称为单词小宇宙。apple-touch-icon提供180/167/152px；manifest另含192/512px，standalone启动范围为/words-map/。图标SVG是token化项目插图，导出PNG保持不透明背景，由系统裁圆角。不承诺离线网站或推送；已存在的快捷图标可能需要删除并重新添加。

手动收藏：中心词、关联词卡片、全词库/搜索结果均可直接点击书签收藏或取消；不改变当前词图。复习篮实时显示，状态保存本浏览器，刷新保留。收藏按钮用勾选和浅底色表示已收藏。
