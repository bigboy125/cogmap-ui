<script setup>
// 三层架构: 项目记忆 + 全链路 Agent + 跨项目复用
</script>

<template>
  <div class="diagram">
    <svg viewBox="0 0 720 360" class="w-full">
      <defs>
        <marker id="arr1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
        </marker>
      </defs>

      <!-- 第一层: 项目记忆 -->
      <g>
        <rect x="40" y="30" width="640" height="80" rx="8" class="box" />
        <text x="60" y="60" class="label-emph" font-size="16">第一层 · 项目记忆 (Memory Layer)</text>
        <text x="60" y="82" class="label-sm">INTEL JSON Schema · HTTPS API / file:// · 跨 AI 工具共享 (rules/lessons/bugs/recipes/roadmap/timeline/retry_log)</text>
        <text x="60" y="100" class="label-sm">解决: AI 不记得 — 每次对话从零开始, 知识散在 README/Slack/个人记忆</text>
      </g>

      <line x1="360" y1="115" x2="360" y2="135" class="arrow" marker-end="url(#arr1)" />

      <!-- 第二层: 全链路 Agent -->
      <g>
        <rect x="40" y="140" width="640" height="80" rx="8" class="box" />
        <text x="60" y="170" class="label-emph" font-size="16">第二层 · 全链路 Agent (Agentic Layer)</text>
        <text x="60" y="192" class="label-sm">SKILL.md 五步流程 + 主对话调度 (R10) + subagent 双重 review (R11) + worktree 并行 (R13) + L3 模式驱动 retry (R14)</text>
        <text x="60" y="210" class="label-sm">解决: AI 不自主 — 即便 AI 记得, 仍要人当"胶水", AI 写一段你测一下</text>
      </g>

      <line x1="360" y1="225" x2="360" y2="245" class="arrow" marker-end="url(#arr1)" />

      <!-- 第三层: 跨项目复用 -->
      <g>
        <rect x="40" y="250" width="640" height="80" rx="8" class="box" />
        <text x="60" y="280" class="label-emph" font-size="16">第三层 · 跨项目复用 (Distribution Layer)</text>
        <text x="60" y="302" class="label-sm">npm 包 (cogmap-core / create-cogmap / cogmap-mcp) + create-cogmap CLI 一行部署 + AI agnostic 跨工具同步</text>
        <text x="60" y="320" class="label-sm">解决: 经验不可移植 — 这个项目调好的方法论, 别的项目用不了</text>
      </g>
    </svg>
  </div>
</template>
