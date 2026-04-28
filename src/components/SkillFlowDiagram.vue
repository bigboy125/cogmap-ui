<script setup>
// SKILL.md 五步流程: 复述 → AC → 计划 → TDD → 实现
</script>

<template>
  <div class="diagram">
    <svg viewBox="0 0 900 220" class="w-full">
      <defs>
        <marker id="arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb" />
        </marker>
      </defs>

      <g v-for="(s, i) in steps" :key="s.title">
        <rect :x="i * 175 + 20" y="50" width="140" height="120" rx="8" class="box" />
        <text :x="i * 175 + 90" y="78" text-anchor="middle" class="label-emph" font-size="14">第 {{ i + 1 }} 步</text>
        <text :x="i * 175 + 90" y="100" text-anchor="middle" class="label" font-size="14" font-weight="600">{{ s.title }}</text>
        <text :x="i * 175 + 90" y="125" text-anchor="middle" class="label-sm">{{ s.desc1 }}</text>
        <text :x="i * 175 + 90" y="142" text-anchor="middle" class="label-sm">{{ s.desc2 }}</text>
        <text :x="i * 175 + 90" y="159" text-anchor="middle" class="label-sm">{{ s.desc3 }}</text>

        <line v-if="i < steps.length - 1"
              :x1="i * 175 + 162" y1="110"
              :x2="(i + 1) * 175 + 18" y2="110"
              class="arrow" marker-end="url(#arr2)" />
      </g>

      <text x="450" y="200" text-anchor="middle" class="label-sm" font-style="italic">R12: SKILL 优先 — 命中关键词时, 必须按本流程做, 不许跳步</text>
    </svg>
  </div>
</template>

<script>
export default {
  data() {
    return {
      steps: [
        { title: '复述', desc1: '把需求', desc2: '用自己话', desc3: '说一遍' },
        { title: '验收规则', desc1: '什么算', desc2: '完成?', desc3: '可勾选清单' },
        { title: '极具体计划', desc1: '文件 / 顺序', desc2: '工作量估', desc3: '风险标识' },
        { title: 'TDD', desc1: '先写测试', desc2: '再写实现', desc3: '红 → 绿 → 重构' },
        { title: '实现', desc1: '实施修改', desc2: '通过验收', desc3: '回填 SPEC' }
      ]
    }
  }
}
</script>
