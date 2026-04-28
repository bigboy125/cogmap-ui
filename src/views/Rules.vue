<script setup>
import { useIntelStore } from '../stores/intel.js'
const intel = useIntelStore()
</script>

<template>
  <div class="space-y-3">
    <div class="bg-blue-50 border border-blue-200 rounded p-4 text-sm text-slate-700">
      硬规则 — 写代码 / AI 协作 必须遵守的强约束. critical=true 的规则违反 = 阻断式.
    </div>
    <div v-for="(r, i) in intel.rules" :key="i"
         class="bg-white border rounded-lg p-4"
         :class="r.critical ? 'border-l-4 border-l-red-500' : ''">
      <div class="flex items-start justify-between gap-3 mb-1">
        <div class="text-sm leading-relaxed text-slate-800">{{ r.text }}</div>
        <div class="flex gap-1.5 flex-shrink-0">
          <span v-if="r.critical" class="chip chip-danger">critical</span>
          <span v-else class="chip chip-muted">soft</span>
        </div>
      </div>
      <div v-if="r.applies_to && r.applies_to.length" class="mt-2 flex flex-wrap gap-1.5">
        <span v-for="t in r.applies_to" :key="t" class="chip">{{ t }}</span>
      </div>
    </div>
  </div>
</template>
