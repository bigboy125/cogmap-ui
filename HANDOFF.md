# 接手 cogmap-UI

> 给陌生贡献者 / 下一个 AI / 未来的自己。

## 这是什么

**cogmap-UI** 是 [cogmap](https://github.com/bigboy125/cogmap) 项目的可视化界面 — Vue 3 SPA, 把 INTEL 数据 + 方法论本体 + 路线图 + 教训 + Bug + 重试日志 全部渲染成可视化页面.

**核心创新**: Methodology 页用 4 张内联 SVG 把 cogmap 方法论可视化:
1. 三层架构 (项目记忆 + 全链路 Agent + 跨项目复用)
2. SKILL.md 五步流程 (复述 → AC → 计划 → TDD → 实现)
3. R20 沉淀闭环 (入 → 干 → 沉淀 → 回灌)
4. L3 模式驱动 retry (失败 → 查 INTEL → 命中? → 套用/升级 → 留痕)

## 当前部署

| URL | 状态 | 备注 |
|---|---|---|
| **https://map.rigzin.top/cogmap/** | ✅ 主入口 | 用户最终选定地址, baked 进 map-site/public/cogmap/ |
| https://bigboy125.github.io/cogmap-ui/ | ✅ 备用 | GH Action 自动跟 main 分支 |

## 5 分钟跑起来

```bash
cd /Users/laoluo/老罗的项目/cogmap-UI
npm install
npm run dev    # http://127.0.0.1:5174
```

`predev` hook 会自动 `sync-intel.mjs` 把 `../cogmap/INTEL.json` 拷到 `public/intel.json`.

## 关键路径

| 资源 | 位置 |
|---|---|
| 本地代码 | `/Users/laoluo/老罗的项目/cogmap-UI/` |
| 父项目 | `/Users/laoluo/老罗的项目/cogmap/` (sibling) |
| 数据源 | `../cogmap/INTEL.json` (本地) / GitHub raw (CI fallback) |
| GitHub repo | https://github.com/bigboy125/cogmap-ui |
| 部署目标 1 | rigzin map-site `/public/cogmap/` (主) — 见 `/Users/laoluo/老罗的项目/仁珍千宝学习战/map-site/` |
| 部署目标 2 | GitHub Pages (备) — `.github/workflows/deploy.yml` |
| Vercel CLI | 已 link `freestar8088-2811s-projects/rigzin-map`, `vercel deploy --prod --yes` 直推 |
| SKILL 流程 | `SPEC.md` (本仓库) |

## 9 个页面

| 路由 | 内容 |
|---|---|
| `/` 仪表盘 | 6 stat 卡 + 路线图进度 + 交接信息 + 三层架构 + 最近活动 |
| `/methodology` | **4 张方法论 SVG 图** ⭐ |
| `/roadmap` | Kanban (proposed/in_progress/blocked/done) |
| `/rules` | 规则列表, critical 红边 |
| `/lessons` | tag 过滤 (Q4 dogfood), topic 分组 |
| `/bugs` | bug + fix_pattern 绿框 |
| `/recipes` | SKILL 配方 |
| `/timeline` | 时间轴 |
| `/retry-log` | (Q2) L3 retry 留痕 |

## 接手 AI 的 cold-start

新对话开第一句:

```
延续 cogmap-UI 项目. 读两份资料:
1. 本仓库 HANDOFF.md (你现在看的)
2. SPEC.md (SKILL.md 五步流程的具体落地)
3. INTEL.json (本项目自身记忆: 4 条 UI-R 规则 + 19 条 lesson + 8 项 roadmap + timeline)

工作原则 (沿用 cogmap 主项目的 R 规则):
- R12 SKILL 优先 — 改大改动前先看本 SPEC, 严格五步流程
- R20 沉淀闭环 — 每会话结束写新 lesson 进本 INTEL
- AI 自查找问题 — deploy 完必须用 screenshot/MCP 真看效果

第一动作: cd cogmap-UI && npm install && npm run dev. 浏览器开 127.0.0.1:5174 看 dashboard.
```

## 部署流程

### 走 Vercel (主, 部署到 map.rigzin.top/cogmap)

```bash
cd /Users/laoluo/老罗的项目/cogmap-UI
COGMAP_BASE=/cogmap/ npm run build
# 拷到 map-site
rm -rf /Users/laoluo/老罗的项目/仁珍千宝学习战/map-site/public/cogmap
mkdir -p /Users/laoluo/老罗的项目/仁珍千宝学习战/map-site/public/cogmap
cp -r dist/. /Users/laoluo/老罗的项目/仁珍千宝学习战/map-site/public/cogmap/
# 部署 (Vercel CLI fallback, GitHub webhook 不一定触发)
cd /Users/laoluo/老罗的项目/仁珍千宝学习战/map-site && vercel deploy --prod --yes
```

### 走 GH Pages (备, 自动)

```bash
git push origin main   # CI 自动跑 .github/workflows/deploy.yml, 推 GitHub Pages
```

## 路线图 (本项目自身)

见 `INTEL.json` 顶层 `roadmap` 字段 (8 项 U1-U8). 已完成 U1/U2/U3, U4-U8 待办或 blocked.

## License

MIT — 跟 cogmap 主项目一致.
