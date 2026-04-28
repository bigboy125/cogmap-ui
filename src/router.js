import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from './views/Dashboard.vue'
import Methodology from './views/Methodology.vue'
import Roadmap from './views/Roadmap.vue'
import Rules from './views/Rules.vue'
import Lessons from './views/Lessons.vue'
import Bugs from './views/Bugs.vue'
import Recipes from './views/Recipes.vue'
import Timeline from './views/Timeline.vue'
import RetryLog from './views/RetryLog.vue'
import Todo from './views/Todo.vue'

export const NAV = [
  { path: '/', name: 'Dashboard', label: '仪表盘', icon: '◆', component: Dashboard },
  { path: '/methodology', name: 'Methodology', label: '方法论', icon: '◇', component: Methodology },
  { path: '/roadmap', name: 'Roadmap', label: '路线图', icon: '☰', component: Roadmap },
  { path: '/rules', name: 'Rules', label: '规则', icon: '!', component: Rules },
  { path: '/lessons', name: 'Lessons', label: '教训', icon: '※', component: Lessons },
  { path: '/bugs', name: 'Bugs', label: 'Bug 历史', icon: '✕', component: Bugs },
  { path: '/recipes', name: 'Recipes', label: 'SKILL 配方', icon: '✓', component: Recipes },
  { path: '/timeline', name: 'Timeline', label: '时间线', icon: '~', component: Timeline },
  { path: '/retry-log', name: 'RetryLog', label: '重试日志', icon: '↻', component: RetryLog }
]

// 隐藏路由 (不进 NAV 不在侧栏显示) — 新会话 AI 接续开发
const HIDDEN_ROUTES = [
  { path: '/todo', name: 'Todo', component: Todo }
]

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    ...NAV.map(({ path, name, component }) => ({ path, name, component })),
    ...HIDDEN_ROUTES
  ]
})
