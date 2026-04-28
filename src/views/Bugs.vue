<script setup>
import { computed } from 'vue'
import { useIntelStore } from '../stores/intel.js'

const intel = useIntelStore()

const bugList = computed(() =>
  Object.entries(intel.bugs).map(([id, bug]) => ({ id, ...bug }))
)
</script>

<template>
  <div class="space-y-3">
    <div class="bg-amber-50 border border-amber-200 rounded p-4 text-sm text-slate-700">
      Bug 历史 — 踩过的坑. <code class="font-mono text-xs">fix_pattern</code> 字段是 L3 模式驱动 retry 命中后会套用的修复模板.
    </div>
    <div v-if="!bugList.length" class="text-center text-slate-500 py-12">
      暂无 bug 历史 (干净的项目, 或还没沉淀).
    </div>
    <div v-for="bug in bugList" :key="bug.id" class="bg-white border rounded-lg overflow-hidden">
      <div class="px-5 py-3 bg-slate-50 border-b flex items-center justify-between">
        <code class="font-mono text-sm font-semibold">{{ bug.id }}</code>
        <span class="text-xs text-slate-500">出现 {{ bug.count }} 次</span>
      </div>
      <div class="px-5 py-4 space-y-3">
        <div v-if="bug.types?.length">
          <div class="text-xs text-slate-500 font-semibold mb-1">现象</div>
          <ul class="text-sm space-y-1">
            <li v-for="(t, i) in bug.types" :key="i" class="text-slate-700">· {{ t }}</li>
          </ul>
        </div>
        <div v-if="bug.fix_pattern" class="bg-green-50 border border-green-200 rounded p-3">
          <div class="text-xs font-semibold text-green-800 mb-1">fix_pattern (L3 retry 用)</div>
          <div class="text-sm text-slate-800">{{ bug.fix_pattern }}</div>
        </div>
        <div v-if="bug.lessons?.length">
          <div class="text-xs text-slate-500 font-semibold mb-1">教训</div>
          <ul class="text-sm space-y-1">
            <li v-for="(l, i) in bug.lessons" :key="i" class="text-slate-700">· {{ l }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
