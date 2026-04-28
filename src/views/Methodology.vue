<script setup>
import ThreeLayersDiagram from '../components/ThreeLayersDiagram.vue'
import SkillFlowDiagram from '../components/SkillFlowDiagram.vue'
import R20LoopDiagram from '../components/R20LoopDiagram.vue'
import L3RetryDiagram from '../components/L3RetryDiagram.vue'
</script>

<template>
  <div class="space-y-8 max-w-5xl">
    <!-- 引子 -->
    <section class="bg-gradient-to-br from-brand-50 to-slate-50 rounded-lg border p-6">
      <h2 class="text-2xl font-bold mb-2">CogMap 方法论</h2>
      <p class="text-slate-700 leading-relaxed">
        让 AI 协作本身工程化 — 跨对话 / 跨工具 / 跨项目的项目记忆协议 + 全链路 Agent 流程 + 跨项目复用套件.
      </p>
      <p class="text-slate-600 mt-2 text-sm">
        解决两个核心问题: <strong>AI 不记得</strong> (每次对话从零) + <strong>AI 不自主</strong> (要人当胶水).
      </p>
    </section>

    <!-- 三层架构 -->
    <section class="bg-white rounded-lg border p-6">
      <header class="mb-4">
        <h3 class="text-xl font-semibold">三层架构</h3>
        <p class="text-sm text-slate-500 mt-1">每层解决独立问题, 上下层之间通过 INTEL 协议解耦.</p>
      </header>
      <ThreeLayersDiagram />
    </section>

    <!-- SKILL 五步流程 -->
    <section class="bg-white rounded-lg border p-6">
      <header class="mb-4">
        <h3 class="text-xl font-semibold">SKILL.md 五步流程 (R12)</h3>
        <p class="text-sm text-slate-500 mt-1">命中关键词时强制走这五步, 不许跳步. 灵感来自 obra/superpowers (Jesse Vincent).</p>
      </header>
      <SkillFlowDiagram />
      <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <div class="bg-slate-50 rounded p-3">
          <div class="font-semibold mb-1">为什么这样设计</div>
          <p class="text-slate-600 text-xs leading-relaxed">
            AI 写代码常跳步: 看到需求直接动手, 没复述就理解错; 没 AC 不知道何时停; 没 TDD 改完才发现破坏旧功能.
            五步是工程师的最佳实践对 AI 的强制化.
          </p>
        </div>
        <div class="bg-slate-50 rounded p-3">
          <div class="font-semibold mb-1">配套规则</div>
          <ul class="text-slate-600 text-xs space-y-1 list-disc list-inside">
            <li>R10 主对话只调度, 不亲自写代码</li>
            <li>R11 subagent 写完必须再派 2 个独立 review</li>
            <li>R13 改 &gt;5 文件先 claude -w 切原生 worktree</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- R20 沉淀闭环 -->
    <section class="bg-white rounded-lg border p-6">
      <header class="mb-4">
        <h3 class="text-xl font-semibold">R20 沉淀闭环</h3>
        <p class="text-sm text-slate-500 mt-1">每个对话: 入 (fetch INTEL) → 干 → 沉淀 → 回灌. 让 AI 越用越准, 经验不流失.</p>
      </header>
      <R20LoopDiagram />
      <div class="mt-4 bg-green-50 border border-green-200 rounded p-3 text-sm">
        <strong>典型沉淀点:</strong> bugs[id].fix_pattern (可复用修法) · lessons.&lt;topic&gt; 加 tags · retry_log 留痕 · session_handoff 写当前状态.
      </div>
    </section>

    <!-- L3 模式驱动 retry -->
    <section class="bg-white rounded-lg border p-6">
      <header class="mb-4">
        <div class="flex items-center gap-2">
          <h3 class="text-xl font-semibold">L3 模式驱动 retry (R14)</h3>
          <span class="chip chip-warn">2026-04-28 老罗修正后</span>
        </div>
        <p class="text-sm text-slate-500 mt-1">
          失败处理不是规则驱动 ("失败重试 3 次"), 而是模式驱动 — 必须查过去成功的修复方式. 没命中 → 升级, 严禁凭空发明.
        </p>
      </header>
      <L3RetryDiagram />
      <div class="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
        <div class="bg-slate-50 rounded p-3">
          <div class="font-semibold text-brand-700 mb-1">① 可视化</div>
          <p class="text-slate-600 text-xs">retry_log 留痕, 用户能审 AI 这次为什么这么修.</p>
        </div>
        <div class="bg-slate-50 rounded p-3">
          <div class="font-semibold text-brand-700 mb-1">② 基于过去成功</div>
          <p class="text-slate-600 text-xs">查 INTEL.bugs/lessons/retry_log 命中先例才修, 不是按统一规则瞎试.</p>
        </div>
        <div class="bg-slate-50 rounded p-3">
          <div class="font-semibold text-brand-700 mb-1">③ 迭代</div>
          <p class="text-slate-600 text-xs">新成功的 fix 进 retry_log, 系统越用越准.</p>
        </div>
      </div>
    </section>

    <!-- AI agnostic -->
    <section class="bg-white rounded-lg border p-6">
      <header class="mb-3">
        <h3 class="text-xl font-semibold">AI agnostic — 跨工具同步</h3>
        <p class="text-sm text-slate-500 mt-1">同一份 INTEL 输出多种规则文件格式, 不锁定 Claude.</p>
      </header>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
        <div class="border rounded p-3">
          <div class="font-mono text-xs text-slate-500">CLAUDE.md</div>
          <div class="font-semibold mt-1">Claude Code</div>
          <div class="text-xs text-slate-500 mt-1">SessionStart hook 自动同步</div>
        </div>
        <div class="border rounded p-3">
          <div class="font-mono text-xs text-slate-500">.cursor/rules/cogmap.mdc</div>
          <div class="font-semibold mt-1">Cursor</div>
          <div class="text-xs text-slate-500 mt-1">alwaysApply: true frontmatter</div>
        </div>
        <div class="border rounded p-3">
          <div class="font-mono text-xs text-slate-500">AGENTS.md</div>
          <div class="font-semibold mt-1">Codex / Continue / Aider</div>
          <div class="text-xs text-slate-500 mt-1">通用标准</div>
        </div>
        <div class="border rounded p-3">
          <div class="font-mono text-xs text-slate-500">cogmap-mcp</div>
          <div class="font-semibold mt-1">任何 MCP 客户端</div>
          <div class="text-xs text-slate-500 mt-1">8 个 cogmap_* 工具</div>
        </div>
      </div>
    </section>

    <!-- 结尾 -->
    <section class="bg-slate-100 rounded-lg p-6 text-sm text-slate-600 leading-relaxed">
      <strong>设计哲学</strong> ·
      机器优先而非人类优先 (wiki 给人读, INTEL 给 AI 读) ·
      自我演进而非一次写死 · AI agnostic · 协议不是产品.
      <br><br>
      灵感来源: <a href="https://github.com/obra/superpowers" target="_blank" class="text-brand-600 underline">obra/superpowers</a> (Jesse Vincent 的 SKILL.md 强制方法论)
      + Addy Osmani spec-first + BDD/TDD 多年沉淀.
    </section>
  </div>
</template>
