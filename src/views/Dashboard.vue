<script setup>
import { computed, reactive } from 'vue'
import { useIntelStore } from '../stores/intel.js'

const intel = useIntelStore()

const recentTimeline = computed(() => {
  return [...intel.timeline].reverse().slice(0, 6)
})

const expanded = reactive({})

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

const statCards = computed(() => {
  const s = intel.stats
  if (!s) return []
  // 用 hex 颜色, 避免 Tailwind CDN JIT 漏扫 Vue 运行时动态 class
  return [
    { label: '规则', icon: '!', primary: s.rules, color: '#dc2626', to: '/rules' },
    { label: '教训 / 主题', icon: '※', primary: s.lessons, secondary: s.lessonTopics, color: '#db2777', to: '/lessons' },
    { label: 'Bug 节点', icon: '✕', primary: s.bugs, color: '#ea580c', to: '/bugs' },
    { label: 'SKILL 配方', icon: '✓', primary: s.recipes, color: '#9333ea', to: '/recipes' },
    { label: '路线图', icon: '☰', primary: s.roadmapDone, secondary: s.roadmapTotal, color: '#16a34a', to: '/roadmap' },
    { label: 'Retry 日志', icon: '↻', primary: s.retryLog, color: '#2563eb', to: '/retry-log' }
  ]
})

function formatTs(ts) {
  if (!ts) return ''
  // ISO → "MM-DD HH:mm" 简化
  const m = ts.match(/(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/)
  if (m) return `${m[2]}-${m[3]} ${m[4]}:${m[5]}`
  return ts
}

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
    <!-- 顶部数字 — 加图标 + 颜色重点 (用 inline style 避免 Tailwind CDN JIT 漏扫动态 class) -->
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      <div v-for="card in statCards" :key="card.label"
           class="bg-white rounded-lg border p-4 hover:shadow-md transition cursor-pointer relative overflow-hidden"
           :style="{ borderTop: `3px solid ${card.color}` }"
           @click="card.to && $router.push(card.to)">
        <div class="absolute top-2 right-3 text-3xl font-mono select-none" :style="{ color: card.color, opacity: 0.35 }">{{ card.icon }}</div>
        <div class="text-xs text-slate-500 mb-1">{{ card.label }}</div>
        <div class="text-2xl font-bold" :style="{ color: card.color }">
          {{ card.primary }}<span v-if="card.secondary != null" class="text-sm text-slate-400 font-normal"> / {{ card.secondary }}</span>
        </div>
      </div>
    </div>

    <!-- 双列: 左 = 路线图 + session_handoff, 右 = 最近活动 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- 左列 -->
      <div class="space-y-6">
        <!-- 路线图进度 -->
        <div class="bg-white rounded-lg border p-5">
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-semibold">路线图进度</h3>
            <span class="text-2xl font-bold text-brand-600">{{ progressPct }}%</span>
          </div>
          <div class="h-3 rounded-full bg-slate-100 overflow-hidden">
            <div class="h-full bg-gradient-to-r from-brand-500 to-green-500 transition-all" :style="{ width: progressPct + '%' }"></div>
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

        <!-- session_handoff (移到这, 不再压在最底) -->
        <div v-if="intel.session_handoff" class="bg-amber-50 border border-amber-200 rounded-lg p-5">
          <div class="flex items-center gap-2 mb-3">
            <span class="font-semibold">交接信息</span>
            <span class="chip chip-warn">接手 AI 必读</span>
          </div>
          <div v-if="intel.session_handoff.current_state" class="text-sm text-slate-700 mb-3 leading-relaxed">
            <div class="text-xs text-amber-800 font-semibold mb-1">当前状态</div>
            {{ intel.session_handoff.current_state }}
          </div>
          <div v-if="intel.session_handoff.next_session_first_action" class="text-sm text-slate-700">
            <div class="text-xs text-amber-800 font-semibold mb-1">下次第一动作</div>
            <code class="font-mono text-xs bg-white border border-amber-200 px-2 py-1 rounded block whitespace-pre-wrap leading-relaxed">{{ intel.session_handoff.next_session_first_action }}</code>
          </div>
        </div>

        <!-- 三层架构精简卡 (visual hint, 链到方法论页) -->
        <div @click="$router.push('/methodology')"
             class="bg-gradient-to-br from-brand-50 to-slate-100 border rounded-lg p-5 cursor-pointer hover:border-brand-400 transition">
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-semibold">CogMap 三层架构</h3>
            <span class="text-xs text-brand-600">→ 方法论</span>
          </div>
          <div class="space-y-2 text-sm">
            <div class="bg-white border rounded px-3 py-2"><strong class="text-brand-700">第一层</strong> · 项目记忆 (INTEL JSON Schema)</div>
            <div class="bg-white border rounded px-3 py-2"><strong class="text-brand-700">第二层</strong> · 全链路 Agent (SKILL.md + L3)</div>
            <div class="bg-white border rounded px-3 py-2"><strong class="text-brand-700">第三层</strong> · 跨项目复用 (npm 包)</div>
          </div>
        </div>
      </div>

      <!-- 右列: 最近活动 -->
      <div class="bg-white rounded-lg border p-5 self-start">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-semibold">最近活动</h3>
          <button @click="$router.push('/timeline')" class="text-xs text-brand-600 hover:underline">查看全部 →</button>
        </div>
        <ul class="space-y-3">
          <li v-for="(t, i) in recentTimeline" :key="i" class="flex gap-3 items-start">
            <span class="chip flex-shrink-0" :class="timeKindColor(t.kind)">{{ t.kind }}</span>
            <div class="flex-1 text-sm min-w-0">
              <div class="text-slate-700 leading-snug" :class="expanded[i] ? '' : 'line-clamp-3'">{{ t.summary }}</div>
              <div class="flex items-center gap-2 mt-1">
                <span class="text-xs text-slate-400">{{ formatTs(t.ts) }}</span>
                <button v-if="t.summary.length > 80"
                        @click="expanded[i] = !expanded[i]"
                        class="text-xs text-brand-600 hover:underline">
                  {{ expanded[i] ? '收起' : '展开' }}
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
