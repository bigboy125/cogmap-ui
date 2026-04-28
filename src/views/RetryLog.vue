<script setup>
import { useIntelStore } from '../stores/intel.js'
const intel = useIntelStore()

function outcomeColor(o) {
  return { success: 'chip-success', failure: 'chip-danger', escalated: 'chip-warn' }[o] || 'chip-muted'
}
</script>

<template>
  <div class="space-y-4">
    <div class="bg-blue-50 border border-blue-200 rounded p-4 text-sm text-slate-700">
      <strong>L3 模式驱动 retry 留痕</strong> — 每次 subagent 失败 → 查 INTEL → 套用 / 升级 → 都记录在这.
      为空说明本 INTEL 还没真实 retry 累积. 当 AI 在你项目里跑 retry-on-failure SKILL 时这里会有数据.
    </div>

    <div v-if="!intel.retry_log.length"
         class="bg-white border rounded-lg p-12 text-center text-slate-400">
      <div class="text-4xl mb-2 font-mono">↻</div>
      <div class="text-sm">retry_log 为空</div>
      <div class="text-xs mt-1">L3 retry agent 在 INTEL 里有先例时就会记录</div>
    </div>

    <div v-for="(entry, i) in intel.retry_log" :key="i" class="bg-white border rounded-lg p-4">
      <div class="flex items-center justify-between mb-2">
        <div class="flex items-center gap-2">
          <span class="chip" :class="outcomeColor(entry.outcome)">{{ entry.outcome }}</span>
          <span class="chip chip-muted">第 {{ entry.attempt_n }} 次</span>
        </div>
        <span class="text-xs text-slate-500">{{ entry.ts }}</span>
      </div>
      <div v-if="entry.failure_signature" class="bg-slate-50 rounded p-3 mb-2 text-xs">
        <div class="font-semibold text-slate-700 mb-1">{{ entry.failure_signature.error_type }}</div>
        <div class="flex flex-wrap gap-1">
          <span v-for="k in entry.failure_signature.keywords" :key="k" class="chip chip-muted">{{ k }}</span>
        </div>
      </div>
      <div v-if="entry.matched_precedent" class="text-sm text-slate-700 mb-1">
        <strong>命中先例:</strong> {{ entry.matched_precedent.kind }} / {{ entry.matched_precedent.id }}
        <span class="text-slate-500 text-xs">(score {{ entry.matched_precedent.score?.toFixed(2) }})</span>
      </div>
      <div v-if="entry.fix_applied" class="text-sm text-slate-700">
        <strong>修复:</strong> {{ entry.fix_applied }}
      </div>
    </div>
  </div>
</template>
