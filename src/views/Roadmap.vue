<script setup>
import { computed } from 'vue'
import { useIntelStore } from '../stores/intel.js'

const intel = useIntelStore()

const COLUMNS = [
  { status: 'proposed', label: '待办', color: 'bg-slate-50 border-slate-200', dot: 'bg-slate-400' },
  { status: 'in_progress', label: '进行中', color: 'bg-amber-50 border-amber-200', dot: 'bg-amber-500' },
  { status: 'blocked', label: '阻塞', color: 'bg-red-50 border-red-200', dot: 'bg-red-500' },
  { status: 'done', label: '已完成', color: 'bg-green-50 border-green-200', dot: 'bg-green-500' }
]

const grouped = computed(() => {
  const map = {}
  for (const c of COLUMNS) map[c.status] = []
  for (const item of intel.roadmap) {
    if (map[item.status]) map[item.status].push(item)
  }
  return map
})

function priorityColor(p) {
  return { p0: 'chip-danger', p1: 'chip-warn', p2: 'chip-muted' }[p] || 'chip-muted'
}
</script>

<template>
  <div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="col in COLUMNS" :key="col.status"
           class="rounded-lg border p-3" :class="col.color">
        <div class="flex items-center justify-between mb-3 px-1">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full" :class="col.dot"></span>
            <span class="font-semibold text-sm">{{ col.label }}</span>
          </div>
          <span class="text-xs text-slate-500">{{ grouped[col.status].length }}</span>
        </div>
        <ul class="space-y-2">
          <li v-for="item in grouped[col.status]" :key="item.id"
              class="bg-white rounded border p-3 shadow-sm hover:shadow transition">
            <div class="flex items-start justify-between gap-2 mb-1">
              <code class="font-mono text-xs font-semibold text-slate-600">{{ item.id }}</code>
              <div class="flex gap-1">
                <span class="chip" :class="priorityColor(item.priority)">{{ item.priority }}</span>
                <span class="chip chip-muted">{{ item.category }}</span>
              </div>
            </div>
            <div class="text-sm text-slate-800 leading-snug mt-1">{{ item.title }}</div>
            <div v-if="item.notes" class="text-xs text-slate-500 mt-2 leading-relaxed">{{ item.notes }}</div>
            <div v-if="item.completed_at" class="text-xs text-green-700 mt-1.5">完成于 {{ item.completed_at }}</div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
