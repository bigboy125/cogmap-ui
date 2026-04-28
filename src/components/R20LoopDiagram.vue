<script setup>
// R20 沉淀闭环: 入 → 干 → 沉淀 → 回灌
</script>

<template>
  <div class="diagram">
    <svg viewBox="0 0 600 360" class="w-full">
      <defs>
        <marker id="arr3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#16a34a" />
        </marker>
      </defs>

      <!-- 上 入 -->
      <g>
        <rect x="220" y="20" width="160" height="60" rx="8" class="box" />
        <text x="300" y="46" text-anchor="middle" class="label-emph" font-size="14">① 入</text>
        <text x="300" y="66" text-anchor="middle" class="label-sm">SessionStart fetch INTEL</text>
      </g>

      <!-- 右 干 -->
      <g>
        <rect x="420" y="150" width="160" height="60" rx="8" class="box" />
        <text x="500" y="176" text-anchor="middle" class="label-emph" font-size="14">② 干</text>
        <text x="500" y="196" text-anchor="middle" class="label-sm">按 SKILL 五步流程</text>
      </g>

      <!-- 下 沉淀 -->
      <g>
        <rect x="220" y="280" width="160" height="60" rx="8" class="box" />
        <text x="300" y="306" text-anchor="middle" class="label-emph" font-size="14">③ 沉淀</text>
        <text x="300" y="326" text-anchor="middle" class="label-sm">写新 lesson / fix_pattern</text>
      </g>

      <!-- 左 回灌 -->
      <g>
        <rect x="20" y="150" width="160" height="60" rx="8" class="box" />
        <text x="100" y="176" text-anchor="middle" class="label-emph" font-size="14">④ 回灌</text>
        <text x="100" y="196" text-anchor="middle" class="label-sm">PUT INTEL → 下次可查</text>
      </g>

      <!-- 中心标 R20 -->
      <circle cx="300" cy="180" r="40" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5" />
      <text x="300" y="178" text-anchor="middle" class="label-emph" font-size="16">R20</text>
      <text x="300" y="195" text-anchor="middle" class="label-sm">沉淀闭环</text>

      <!-- 弧形箭头连接 4 个节点 -->
      <path d="M 380 60 Q 480 100 480 145" class="arrow" marker-end="url(#arr3)" />
      <path d="M 480 215 Q 480 260 380 305" class="arrow" marker-end="url(#arr3)" />
      <path d="M 220 305 Q 130 270 125 215" class="arrow" marker-end="url(#arr3)" />
      <path d="M 130 145 Q 130 100 220 75" class="arrow" marker-end="url(#arr3)" />
    </svg>
  </div>
</template>
