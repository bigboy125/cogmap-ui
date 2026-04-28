<script setup>
import { computed } from 'vue'
import { useIntelStore } from '../stores/intel.js'

const intel = useIntelStore()

const recentTimeline = computed(() => {
  return [...intel.timeline].reverse().slice(0, 6)
})

const roadmapByStatus = computed(() => {
  const map = { proposed: 0, in_progress: 0, blocked: 0, done: 0 }
  for (const r of intel.roadmap) {
    if (map[r.status] !== undefined) map[r.status]++
  }
  return map
})

const progressPct = computed(() => {
  const s = intel.stats
  if (!s || s.roadmapTotal === 0) return 0
  return Math.round((s.roadmapDone / s.roadmapTotal) * 100)
})

function timeKindColor(kind) {
  const map = {
    release: 'bg-green-100 text-green-800',
    feature: 'bg-blue-100 text-blue-800',
    docs: 'bg-purple-100 text-purple-800',
    ci: 'bg-amber-100 text-amber-800',
    lessons: 'bg-pink-100 text-pink-800',
    milestone: 'bg-indigo-100 text-indigo-800'
  }
  return map[kind] || 'bg-slate-100 text-slate-700'
}
</script>

<template>
  <div v-if="intel.stats" class="space-y-6">
    <!-- 顶部数字 -->
    <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      <div class="bg-white rounded-lg border p-4">
        <div class="text-xs text-slate-500 mb-1">规则</div>
        <div class="text-2xl font-bold">{{ intel.stats.rules }}</div>
      </div>
      <div class="bg-white rounded-lg border p-4">
        <div class="text-xs text-slate-500 mb-1">教训 / 主题</div>
        <div class="text-2xl font-bold">
          {{ intel.stats.lessons }}<span class="text-sm text-slate-400 font-normal"> / {{ intel.stats.lessonTopics }}</span>
        </div>
      </div>
      <div class="bg-white rounded-lg border p-4">
        <div class="text-xs text-slate-500 mb-1">Bug 节点</div>
        <div class="text-2xl font-bold">{{ intel.stats.bugs }}</div>
      </div>
      <div class="bg-white rounded-lg border p-4">
        <div class="text-xs text-slate-500 mb-1">SKILL 配方</div>
        <div class="text-2xl font-bold">{{ intel.stats.recipes }}</div>
      </div>
      <div class="bg-white rounded-lg border p-4">
        <div class="text-xs text-slate-500 mb-1">路线图</div>
        <div class="text-2xl font-bold">
          {{ intel.stats.roadmapDone }}<span class="text-sm text-slate-400 font-normal"> / {{ intel.stats.roadmapTotal }}</span>
        </div>
      </div>
      <div class="bg-white rounded-lg border p-4">
        <div class="text-xs text-slate-500 mb-1">Retry 日志</div>
        <div class="text-2xl font-bold">{{ intel.stats.retryLog }}</div>
      </div>
    </div>

    <!-- 路线图进度 + 状态分布 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white rounded-lg border p-5">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-semibold">路线图进度</h3>
          <span class="text-2xl font-bold text-brand-600">{{ progressPct }}%</span>
        </div>
        <div class="h-3 rounded-full bg-slate-100 overflow-hidden">
          <div class="h-full bg-brand-500 transition-all" :style="{ width: progressPct + '%' }"></div>
        </div>
        <div class="grid grid-cols-4 gap-3 mt-4 text-center">
          <div>
            <div class="text-xs text-slate-500">已完成</div>
            <div class="text-lg font-semibold text-green-600">{{ roadmapByStatus.done }}</div>
          </div>
          <div>
            <div class="text-xs text-slate-500">进行中</div>
            <div class="text-lg font-semibold text-amber-600">{{ roadmapByStatus.in_progress }}</div>
          </div>
          <div>
            <div class="text-xs text-slate-500">阻塞</div>
            <div class="text-lg font-semibold text-red-600">{{ roadmapByStatus.blocked }}</div>
          </div>
          <div>
            <div class="text-xs text-slate-500">待办</div>
            <div class="text-lg font-semibold text-slate-500">{{ roadmapByStatus.proposed }}</div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg border p-5">
        <h3 class="font-semibold mb-3">最近活动</h3>
        <ul class="space-y-2.5">
          <li v-for="(t, i) in recentTimeline" :key="i" class="flex gap-3 items-start">
            <span class="chip" :class="timeKindColor(t.kind)">{{ t.kind }}</span>
            <div class="flex-1 text-sm">
              <div class="text-slate-700 leading-snug">{{ t.summary }}</div>
              <div class="text-xs text-slate-400 mt-0.5">{{ t.ts }}</div>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- session_handoff -->
    <div v-if="intel.session_handoff" class="bg-amber-50 border border-amber-200 rounded-lg p-5">
      <div class="flex items-center gap-2 mb-2">
        <span class="font-semibold">交接信息 (session_handoff)</span>
        <span class="chip chip-warn">接手 AI 必读</span>
      </div>
      <div v-if="intel.session_handoff.current_state" class="text-sm text-slate-700 mb-2">
        <span class="font-semibold">当前状态:</span> {{ intel.session_handoff.current_state }}
      </div>
      <div v-if="intel.session_handoff.next_session_first_action" class="text-sm text-slate-700">
        <span class="font-semibold">下次第一动作:</span>
        <code class="font-mono text-xs bg-amber-100 px-2 py-0.5 rounded">{{ intel.session_handoff.next_session_first_action }}</code>
      </div>
    </div>
  </div>
</template>
