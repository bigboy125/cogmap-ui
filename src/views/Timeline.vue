<script setup>
import { computed } from 'vue'
import { useIntelStore } from '../stores/intel.js'

const intel = useIntelStore()

const ordered = computed(() => [...intel.timeline].reverse())

function kindColor(kind) {
  const map = {
    release: 'bg-green-500',
    feature: 'bg-blue-500',
    docs: 'bg-purple-500',
    ci: 'bg-amber-500',
    lessons: 'bg-pink-500',
    milestone: 'bg-indigo-500',
    bug: 'bg-red-500'
  }
  return map[kind] || 'bg-slate-500'
}
</script>

<template>
  <div class="bg-white border rounded-lg p-6">
    <ul class="space-y-4">
      <li v-for="(t, i) in ordered" :key="i" class="flex gap-4">
        <div class="relative flex flex-col items-center flex-shrink-0">
          <span class="w-3 h-3 rounded-full mt-1.5" :class="kindColor(t.kind)"></span>
          <span v-if="i < ordered.length - 1" class="w-0.5 flex-1 bg-slate-200 mt-1"></span>
        </div>
        <div class="flex-1 pb-4">
          <div class="flex items-center gap-2 mb-1">
            <span class="chip chip-muted">{{ t.kind }}</span>
            <span class="text-xs text-slate-500">{{ t.ts }}</span>
          </div>
          <div class="text-sm text-slate-700 leading-relaxed">{{ t.summary }}</div>
        </div>
      </li>
    </ul>
  </div>
</template>
