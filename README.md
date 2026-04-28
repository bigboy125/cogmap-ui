# cogmap-UI

> CogMap 方法论可视化 — 把规则 / 教训 / Bug / 路线图 / 重试日志 / **方法论本体** 全部可视化, 让你"看清楚"而不是只读 JSON.

## 5 分钟跑起来

```bash
cd /Users/laoluo/老罗的项目/cogmap-UI
npm install
npm run dev
```

浏览器打开 http://127.0.0.1:5174 即可.

## 数据来源

读 `../cogmap/INTEL.json` (sibling 路径). predev / prebuild hook 会自动跑 `scripts/sync-intel.mjs` 把它拷到 `public/intel.json`.

## 9 个页面

| 路由 | 内容 |
|---|---|
| `/` | **仪表盘** — 总览数字 + 路线图进度 + 最近活动 + 交接信息 |
| `/methodology` | **方法论** ← 核心. 4 张图: 三层架构 / SKILL 五步 / R20 沉淀闭环 / L3 模式驱动 retry |
| `/roadmap` | **路线图 Kanban** — 待办 / 进行中 / 阻塞 / 已完成 4 列 |
| `/rules` | 9 条 R 规则 + critical / applies_to 标记 |
| `/lessons` | 31 条教训按 topic 分组, 跨 topic 按 tag 过滤 (Q4 dogfood) |
| `/bugs` | bug 节点 + fix_pattern (L3 retry 用) |
| `/recipes` | SKILL 配方 |
| `/timeline` | 13 笔时间轴事件 |
| `/retry-log` | (Q2) L3 模式驱动 retry 留痕 |

## 技术栈

- Vue 3 (Composition API + `<script setup>`)
- Vite + Pinia + Vue Router (hash 模式, 静态部署友好)
- Tailwind CSS (CDN, MVP 阶段简化)
- 内联 SVG 画 4 张方法论图 (不引 Mermaid)

## 应用 CogMap 方法论 (元 dogfood)

本项目自身按 SKILL.md 五步流程建:

1. **复述** — 见 `SPEC.md` 第 1 步
2. **验收规则** — 见 `SPEC.md` 第 2 步
3. **极具体计划** — 见 `SPEC.md` 第 3 步
4. **TDD** — 见 `SPEC.md` 第 4 步 (UI 项目轻量验证)
5. **实现** — 即本仓库代码

且自身有 `INTEL.json` (4 条 UI-R 规则 + 4 个 lesson topic + 8 项 roadmap), 任何接手 AI 都能立即读到.

## 部署

```bash
npm run build
# 产出 dist/ 静态站, 可丢 Vercel / Netlify / Cloudflare Pages
```

注意: 部署前 `intel.json` 要么和 `dist/` 一起 commit (静态), 要么由 CDN 动态拉 cogmap 后端. 当前 MVP 是静态.

## 路线图 (本项目自己的, 见 `INTEL.json`)

- [x] U1 脚手架 + 9 路由 + dashboard 显示真实数字
- [x] U2 Methodology 4 张图
- [x] U3 Lessons tag 过滤
- [ ] U4 Roadmap Kanban (DONE 阶段更精细)
- [ ] U5 Vercel 部署
- [ ] U6 切 HTTPS API 模式 (等 cogmap 后端多项目化)
- [ ] U7 编辑能力 (PUT 回 INTEL)
- [ ] U8 retry_log 实时监控 (SSE)

## License

MIT
