<script setup>
/**
 * Todo 页面 — WIP, 由新会话接续开发.
 *
 * 当前状态: 仅占位, 让 /todo 路由可访问.
 * 设计意图: 给老罗自己用的 todo 管理, 集成 INTEL 数据 (路线图 / lessons / bugs).
 *
 * 接手 AI 看: HANDOFF.md + SPEC.md (SKILL 五步流程) + 本文件 TODO 注释.
 */
import { ref, computed } from 'vue'
import { useIntelStore } from '../stores/intel.js'

const intel = useIntelStore()

const draft = ref('')
const todos = ref([])

function add() {
  const text = draft.value.trim()
  if (!text) return
  todos.value.unshift({
    id: Date.now(),
    text,
    done: false,
    createdAt: new Date().toISOString(),
    fromIntel: false
  })
  draft.value = ''
}

function toggle(t) { t.done = !t.done }
function remove(t) {
  todos.value = todos.value.filter((x) => x.id !== t.id)
}

const stats = computed(() => ({
  total: todos.value.length,
  done: todos.value.filter((t) => t.done).length,
  pending: todos.value.filter((t) => !t.done).length
}))

// 待办的扩展点 (注释给新会话 AI):
// - 持久化: localStorage / IndexedDB / PUT 回 INTEL.todos 字段 (要 schema 加 todos)
// - 从 INTEL.roadmap 自动导入 in_progress / proposed 项作为待办
// - 从 INTEL.bugs 未修复项自动转 todo
// - 标签 + 过滤 (仿 lessons 那套)
// - 拖拽排序
// - 完成时自动 PUT INTEL.timeline 加一笔
</script>

<template>
  <div class="space-y-6 max-w-3xl">
    <!-- WIP banner -->
    <div class="bg-amber-50 border border-amber-300 rounded-lg p-5">
      <div class="flex items-center gap-2 mb-2">
        <span class="text-2xl">🚧</span>
        <h2 class="font-semibold text-lg">Todo · WIP (开发中)</h2>
      </div>
      <p class="text-sm text-slate-700 leading-relaxed">
        本页面是<strong>隐藏路由</strong> (URL: <code class="font-mono bg-amber-100 px-1.5 py-0.5 rounded">/cogmap/#/todo</code>),
        左侧导航没有入口. 等新会话 AI 把功能开发完整再加进 NAV.
      </p>
      <p class="text-sm text-slate-600 mt-2">
        看 <code class="font-mono">src/views/Todo.vue</code> 顶部注释了解扩展方向.
      </p>
    </div>

    <!-- 简易功能占位 (能跑, 不持久) -->
    <div class="bg-white border rounded-lg p-5">
      <div class="flex gap-3 mb-4">
        <input
          v-model="draft"
          @keydown.enter="add"
          placeholder="加一个 todo, 回车确认..."
          class="flex-1 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
        />
        <button
          @click="add"
          class="px-4 py-2 bg-brand-600 text-white rounded text-sm hover:bg-brand-700 transition"
        >
          添加
        </button>
      </div>

      <div class="flex gap-4 text-xs text-slate-500 mb-4 px-1">
        <span>共 {{ stats.total }}</span>
        <span class="text-green-600">已完成 {{ stats.done }}</span>
        <span class="text-amber-600">待办 {{ stats.pending }}</span>
      </div>

      <ul class="divide-y">
        <li v-if="!todos.length" class="py-8 text-center text-slate-400 text-sm">
          还没有 todo. 上面输入框加一个试试.
        </li>
        <li
          v-for="t in todos"
          :key="t.id"
          class="flex items-center gap-3 py-2.5"
        >
          <input
            type="checkbox"
            :checked="t.done"
            @change="toggle(t)"
            class="w-4 h-4 rounded"
          />
          <div class="flex-1 text-sm" :class="t.done ? 'line-through text-slate-400' : 'text-slate-800'">
            {{ t.text }}
          </div>
          <button @click="remove(t)" class="text-xs text-slate-400 hover:text-red-600">删除</button>
        </li>
      </ul>
    </div>

    <!-- 接手 AI 的提示 -->
    <div class="bg-slate-50 border rounded-lg p-5 text-sm text-slate-600">
      <div class="font-semibold text-slate-800 mb-2">给接手 AI 的指引</div>
      <ul class="space-y-1.5 list-disc list-inside leading-relaxed">
        <li>读 <code class="font-mono">/HANDOFF.md</code> + <code class="font-mono">/SPEC.md</code> 了解 cogmap-UI 全貌</li>
        <li>本页面当前是 <strong>无持久化</strong> (刷新就没), 需要决定持久层 (localStorage / IndexedDB / INTEL.todos)</li>
        <li>跟 INTEL 联动是核心价值: 自动从 roadmap/bugs 导入待办 + 完成时回写 timeline (R20 闭环)</li>
        <li>开发完后, 把 <code class="font-mono">{{ '{ path: "/todo", name: "Todo", label: "Todo", icon: "✏", component: Todo }' }}</code> 加进 router.js 的 NAV 数组, 才会在左侧导航显示</li>
      </ul>
    </div>
  </div>
</template>
