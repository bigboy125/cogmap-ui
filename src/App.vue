<script setup>
import { onMounted, computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { useIntelStore } from './stores/intel.js'
import { NAV } from './router.js'

const intel = useIntelStore()
const route = useRoute()

const currentTitle = computed(() => {
  const item = NAV.find((n) => n.path === route.path)
  return item?.label || 'CogMap'
})

const intelUrl = `${import.meta.env.BASE_URL}intel.json`

onMounted(() => intel.load())
</script>

<template>
  <div class="flex h-screen">
    <!-- 侧栏 -->
    <aside class="w-56 bg-slate-900 text-slate-200 flex flex-col">
      <div class="px-5 py-5 border-b border-slate-700">
        <div class="text-xl font-bold tracking-wide">CogMap</div>
        <div class="text-xs text-slate-400 mt-0.5">方法论可视化 v0.1.0</div>
      </div>
      <nav class="flex-1 overflow-y-auto py-2">
        <RouterLink
          v-for="item in NAV"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-3 px-5 py-2.5 text-sm hover:bg-slate-800 transition"
          :class="$route.path === item.path ? 'bg-brand-700 text-white border-l-2 border-brand-200' : 'border-l-2 border-transparent'"
        >
          <span class="font-mono text-base w-4 text-center">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>
      <div class="px-5 py-3 border-t border-slate-700 text-xs text-slate-500 leading-relaxed">
        <div v-if="intel.app_meta">
          <div class="font-semibold text-slate-300">{{ intel.app_meta.name }}</div>
          <div>{{ intel.app_meta.tagline }}</div>
        </div>
        <div v-else>加载中…</div>
      </div>
    </aside>

    <!-- 主区 -->
    <main class="flex-1 flex flex-col overflow-hidden">
      <header class="bg-white border-b px-8 py-4 flex items-center justify-between">
        <h1 class="text-lg font-semibold">{{ currentTitle }}</h1>
        <div class="text-xs text-slate-500 flex items-center gap-2" v-if="intel.data">
          <span>数据源:</span>
          <code class="font-mono bg-slate-100 px-2 py-0.5 rounded">{{ intelUrl }}</code>
          <span v-if="intel.app_meta">·</span>
          <span v-if="intel.app_meta" class="font-semibold text-slate-700">{{ intel.app_meta.name }}</span>
        </div>
      </header>

      <div class="flex-1 overflow-y-auto px-8 py-6">
        <div v-if="intel.loading" class="text-slate-400">加载 INTEL 中…</div>
        <div v-else-if="intel.error" class="bg-red-50 border border-red-200 rounded p-4 text-sm text-red-700">
          <div class="font-semibold mb-1">加载失败</div>
          <div>{{ intel.error }}</div>
          <div class="mt-2 text-xs">提示: 跑 <code class="font-mono">npm run sync-intel</code> 把 cogmap INTEL 拷过来.</div>
        </div>
        <RouterView v-else />
      </div>
    </main>
  </div>
</template>
