<script setup>
import { ref, computed } from 'vue'
import { useIntelStore } from '../stores/intel.js'

const intel = useIntelStore()

const selected = ref([])
const requireAll = ref(false)

function toggleTag(tag) {
  const i = selected.value.indexOf(tag)
  if (i >= 0) selected.value.splice(i, 1)
  else selected.value.push(tag)
}

function clearTags() {
  selected.value = []
}

const filtered = computed(() => {
  if (selected.value.length === 0) return intel.lessonsFlat
  return intel.searchLessonsByTags(selected.value, { requireAll: requireAll.value })
})

const grouped = computed(() => {
  const map = new Map()
  for (const l of filtered.value) {
    if (!map.has(l.topic)) map.set(l.topic, [])
    map.get(l.topic).push(l)
  }
  return [...map.entries()]
})
</script>

<template>
  <div class="space-y-5">
    <!-- 顶部说明 -->
    <div class="bg-blue-50 border border-blue-200 rounded p-4 text-sm text-slate-700">
      <strong>Q4 双形态格式</strong> — 每条 lesson 既可以是 string (旧形态) 也可以是 <code class="font-mono text-xs">{ text, tags }</code> (新形态).
      tag 用来跨 topic 维度检索, 比关键词搜更精准.
    </div>

    <!-- Tag 过滤栏 -->
    <div class="bg-white border rounded-lg p-4">
      <div class="flex items-center justify-between mb-3">
        <h3 class="font-semibold">按 Tag 过滤 ({{ filtered.length }} / {{ intel.lessonsFlat.length }} 条)</h3>
        <div class="flex items-center gap-3 text-sm">
          <label class="flex items-center gap-1.5">
            <input type="checkbox" v-model="requireAll" class="rounded" />
            <span class="text-slate-600">必须包含全部 tag (AND)</span>
          </label>
          <button v-if="selected.length"
                  @click="clearTags"
                  class="text-xs text-brand-600 hover:underline">清空</button>
        </div>
      </div>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="t in intel.allTags"
          :key="t.tag"
          @click="toggleTag(t.tag)"
          class="chip transition"
          :class="selected.includes(t.tag) ? 'bg-brand-600 text-white border-brand-700' : 'hover:bg-brand-100'"
        >
          {{ t.tag }} <span class="opacity-60 text-xs">({{ t.count }})</span>
        </button>
      </div>
    </div>

    <!-- 教训按 topic 分组列表 -->
    <div v-for="[topic, items] in grouped" :key="topic" class="bg-white border rounded-lg overflow-hidden">
      <div class="bg-slate-50 px-5 py-3 border-b flex items-center justify-between">
        <div class="font-semibold font-mono text-sm">{{ topic }}</div>
        <div class="text-xs text-slate-500">{{ items.length }} 条</div>
      </div>
      <ul class="divide-y">
        <li v-for="(l, i) in items" :key="i" class="px-5 py-3">
          <div class="text-sm text-slate-800 leading-relaxed">{{ l.text }}</div>
          <div v-if="l.tags.length" class="mt-2 flex flex-wrap gap-1.5">
            <span v-for="t in l.tags" :key="t" class="chip chip-muted">{{ t }}</span>
          </div>
        </li>
      </ul>
    </div>

    <div v-if="!grouped.length" class="text-center text-slate-500 py-12">
      没有命中的 lesson. 试试少选几个 tag, 或关掉 AND 模式.
    </div>
  </div>
</template>
