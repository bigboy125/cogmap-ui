# cogmap-UI · SPEC (应用 CogMap SKILL.md 五步流程)

> 这份文档是给"用 CogMap 方法论建 cogmap-UI"做的元 dogfood — 即 R12 强制 SKILL 流程的具体落地.

---

## 第 1 步: 复述 (Rephrase)

**老罗的需求 (2026-04-28)**:
> 我需要一个 cogmap 的可视化界面, 否则我都摸不清这是怎么回事. 把全部的方法论、执行步骤、架构都尽可能的设计进去. 用 cogmap 的方法论做这个 ui.

**我的理解**:
- 建一个 Vue 3 SPA, 读 cogmap 项目的 INTEL.json, 把 cogmap **方法论本体** + 数据状态 全部可视化
- 双重目的: (a) 内容上展示 cogmap 方法论 (b) 工程上 dogfood cogmap 方法论 (本 SPEC + 自身 INTEL.json + 五步流程)
- 多项目架构暂缓, 先单项目读 cogmap 本身 INTEL

---

## 第 2 步: 验收规则 (Acceptance Criteria)

### 启动可见 (R8 验证终点用户可见)
- [ ] `npm install && npm run dev` 能起服务, 浏览器打开能看到 dashboard
- [ ] `npm run build` 产出静态站, 能 deploy 到 Vercel

### 数据真渲染 (不只跑通)
- [ ] Dashboard 显示真实 INTEL 数字: rules=9 / lessons=31 / bugs=4 / roadmap 11/11 / retry_log=0
- [ ] 点 lessons 能看到 9 个 topic 全部, 31 条 lesson 全部
- [ ] tag 过滤能用 (Q4 dogfood)

### 方法论页可视化 4 张图
- [ ] 三层架构图 (项目记忆 + 全链路 Agent + 跨项目复用)
- [ ] SKILL 五步流程图 (复述 → 验收规则 → 极具体计划 → TDD → 实现)
- [ ] R20 沉淀闭环图 (入 → 干 → 沉淀 → 回灌)
- [ ] L3 模式驱动 retry 流程图 (失败 → 查 INTEL → 命中? → 套用 / 升级 → 留痕)

### 9 条 R 规则 + 14 个 lesson topic 显式呈现
- [ ] Rules 页列出 R1-R14 全部, 含 critical / applies_to tag 标记
- [ ] Lessons 页 9 topic 分组 + 跨 topic 按 tag 过滤

### 9 个路由
1. /  (Dashboard)
2. /methodology
3. /roadmap
4. /rules
5. /lessons
6. /bugs
7. /recipes
8. /timeline
9. /retry-log

### dogfood (R20 沉淀闭环)
- [ ] cogmap-UI 项目自己有 INTEL.json + .cogmap.json
- [ ] cogmap-UI 自己的 INTEL 用 Q4 {text, tags} 格式
- [ ] 本 SPEC.md 即应用 SKILL.md 五步流程的产物

---

## 第 3 步: 极具体计划 (Concrete Plan)

### 技术栈
- Vue 3 (Composition API) + Vite + Vue Router + Pinia
- Tailwind CSS (CDN, 不引 PostCSS, MVP 阶段简化)
- 内联 SVG 画方法论 4 张图 (不引 Mermaid / D3)
- 数据源: `public/intel.json` (由 `npm run sync-intel` 从 `../cogmap/INTEL.json` 拷贝过来)

### 文件清单 (~22 个)

**配置 (7)**:
- package.json, vite.config.js, index.html, .gitignore, .cogmap.json
- INTEL.json (UI 自己的项目记忆), README.md (用户入口)

**入口 (4)**:
- src/main.js, src/App.vue (Sidebar 内联), src/router.js, src/style.css

**State (1)**:
- src/stores/intel.js (Pinia, fetch /intel.json + 暴露 computed getter)

**视图 (9)**:
- Dashboard.vue / Methodology.vue (重头) / Roadmap.vue / Rules.vue
- Lessons.vue (含 tag 过滤) / Bugs.vue / Recipes.vue / Timeline.vue / RetryLog.vue

**组件 (4)**:
- ThreeLayersDiagram.vue / SkillFlowDiagram.vue / R20LoopDiagram.vue / L3RetryDiagram.vue

**脚本 (1)**:
- scripts/sync-intel.mjs (从 ../cogmap/INTEL.json 拷到 public/intel.json)

### 顺序
1. 配置 + 入口 (能 npm install 跑起来)
2. intel store + sync 脚本 (能拿到数据)
3. Sidebar + Dashboard (UI 骨架 + 主入口)
4. Methodology + 4 张图 (核心 deliverable)
5. Lessons (含 Q4 tag 过滤, 体现 cogmap 自身能力)
6. Roadmap (Kanban) + Rules (列表)
7. Bugs / Recipes / Timeline / RetryLog (基础列表)

---

## 第 4 步: TDD (轻量验证)

UI 代码 unit test 投入产出比低, 本 MVP 的"测试" = **真启动 + 真渲染 + 数字对得上**:

| 验证 | 方法 |
|---|---|
| 数据加载 | 浏览器 DevTools 看 fetch /intel.json 200 + intel store 有值 |
| 数字正确 | Dashboard 显示 rules=9 / lessons=31 / bugs=4 — 跟 jq 命令对照 |
| 路由通 | 9 个 nav 点击都能切 |
| tag 过滤 | Lessons 页选 "security" tag, 应只显示 3 条 (token-security topic) |
| 图能看见 | Methodology 页 4 张 SVG 都渲染, 不空白 |

---

## 第 5 步: 实现

执行中... (本 SESSION 的代码即此步产物)

完成后回填:
- [ ] commit hash
- [ ] dev server 启动截图
- [ ] 4 张图渲染验证
- [ ] CHANGELOG / README 收尾
