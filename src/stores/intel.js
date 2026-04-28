/**
 * INTEL store — 一次 fetch intel.json, 暴露 reactive state + getter.
 *
 * Q4 双形态兼容: 读 lesson 用 getLessonText/getLessonTags, 写 prefer object form.
 *
 * fetch URL 用 import.meta.env.BASE_URL 拼接, 兼容所有 base 路径:
 * - dev (base='/'):              fetch '/intel.json'
 * - GH Pages (base='/cogmap-ui/'): fetch '/cogmap-ui/intel.json'
 * - Vercel /cogmap (base='/cogmap/'): fetch '/cogmap/intel.json'
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const DEFAULT_INTEL_URL = `${import.meta.env.BASE_URL}intel.json`

export const useIntelStore = defineStore('intel', () => {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function load(url = DEFAULT_INTEL_URL) {
    loading.value = true
    error.value = null
    try {
      const r = await fetch(url, { cache: 'no-store' })
      if (!r.ok) throw new Error(`fetch ${url} → ${r.status}`)
      data.value = await r.json()
    } catch (e) {
      error.value = e.message
      console.error('[intel store] load failed:', e)
    } finally {
      loading.value = false
    }
  }

  // ===== getter / 计算属性 =====

  const rules = computed(() => data.value?.rules || [])
  const lessons = computed(() => data.value?.lessons || {})
  const bugs = computed(() => data.value?.bugs || {})
  const recipes = computed(() => data.value?.recipes || [])
  const roadmap = computed(() => data.value?.roadmap || [])
  const timeline = computed(() => data.value?.timeline || [])
  const retry_log = computed(() => data.value?.retry_log || [])
  const session_handoff = computed(() => data.value?.session_handoff || null)
  const app_meta = computed(() => data.value?.app_meta || null)

  // 总数
  const stats = computed(() => {
    if (!data.value) return null
    const lessonsCount = Object.values(lessons.value).reduce(
      (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
      0
    )
    const bugsCount = Object.keys(bugs.value).length
    const roadmapDone = roadmap.value.filter((r) => r.status === 'done').length
    const roadmapTotal = roadmap.value.length
    return {
      rules: rules.value.length,
      lessons: lessonsCount,
      lessonTopics: Object.keys(lessons.value).length,
      bugs: bugsCount,
      recipes: recipes.value.length,
      roadmapDone,
      roadmapTotal,
      timeline: timeline.value.length,
      retryLog: retry_log.value.length
    }
  })

  // ===== Q4 lesson 双形态兼容 helper =====

  function getLessonText(item) {
    if (item == null) return ''
    if (typeof item === 'string') return item
    if (typeof item === 'object' && typeof item.text === 'string') return item.text
    return String(item)
  }

  function getLessonTags(item) {
    if (item && typeof item === 'object' && Array.isArray(item.tags)) {
      return [...new Set(item.tags.map((t) => String(t).toLowerCase()))]
    }
    return []
  }

  // 跨 topic flatten 全部 lesson 为统一对象数组 (含 topic / text / tags)
  const lessonsFlat = computed(() => {
    const out = []
    for (const [topic, items] of Object.entries(lessons.value)) {
      if (!Array.isArray(items)) continue
      for (const item of items) {
        out.push({ topic, text: getLessonText(item), tags: getLessonTags(item) })
      }
    }
    return out
  })

  // 全部 tag (排重 + 频次)
  const allTags = computed(() => {
    const map = new Map()
    for (const l of lessonsFlat.value) {
      for (const t of l.tags) map.set(t, (map.get(t) || 0) + 1)
    }
    return [...map.entries()]
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count)
  })

  // 跨 topic 按 tag 检索 (复刻 cogmap-core/searchLessonsByTags)
  function searchLessonsByTags(tags, opts = {}) {
    const { requireAll = false } = opts
    const wanted = new Set(tags.map((t) => String(t).toLowerCase()))
    if (wanted.size === 0) return []
    return lessonsFlat.value.filter((l) => {
      if (l.tags.length === 0) return false
      if (requireAll) return [...wanted].every((t) => l.tags.includes(t))
      return l.tags.some((t) => wanted.has(t))
    })
  }

  return {
    data, loading, error, load,
    rules, lessons, bugs, recipes, roadmap, timeline, retry_log,
    session_handoff, app_meta, stats,
    lessonsFlat, allTags,
    getLessonText, getLessonTags, searchLessonsByTags
  }
})
