<script setup>
import { useIntelStore } from '../stores/intel.js'
const intel = useIntelStore()
</script>

<template>
  <div class="space-y-3">
    <div class="bg-purple-50 border border-purple-200 rounded p-4 text-sm text-slate-700">
      SKILL 配方 — 命中关键词时按 <code class="font-mono text-xs">.claude/skills/&lt;id&gt;/SKILL.md</code> 五步流程做 (R12).
    </div>
    <div v-if="!intel.recipes.length" class="text-center text-slate-500 py-12">
      暂无 recipe (cogmap 自身没特定 SKILL recipe, 模板 templates/INTEL.json 里有 retry-on-failure).
    </div>
    <div v-for="r in intel.recipes" :key="r.id" class="bg-white border rounded-lg p-5">
      <div class="flex items-start justify-between mb-2">
        <code class="font-mono text-sm font-semibold">{{ r.id }}</code>
        <div class="flex gap-1.5">
          <span v-if="r.confidence" class="chip">{{ r.confidence }}</span>
          <span v-if="r.estimatedTime" class="chip chip-muted">{{ r.estimatedTime }}</span>
        </div>
      </div>
      <div v-if="r.scenario" class="text-sm text-slate-800 mb-3">{{ r.scenario }}</div>
      <div v-if="r.triggers?.length" class="mb-2">
        <div class="text-xs text-slate-500 font-semibold mb-1">触发关键词</div>
        <div class="flex flex-wrap gap-1.5">
          <span v-for="t in r.triggers" :key="t" class="chip">{{ t }}</span>
        </div>
      </div>
      <div v-if="r.skill_path" class="text-xs text-slate-500">
        SKILL 文件: <code class="font-mono">{{ r.skill_path }}</code>
      </div>
    </div>
  </div>
</template>
