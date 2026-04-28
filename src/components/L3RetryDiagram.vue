<script setup>
// L3 模式驱动 retry 流程图
// 老罗 2026-04-28 修正: 不是规则驱动 (统一阈值), 而是模式驱动 (查过去成功)
</script>

<template>
  <div class="diagram">
    <svg viewBox="0 0 800 480" class="w-full">
      <defs>
        <marker id="arr4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626" />
        </marker>
        <marker id="arr4g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#16a34a" />
        </marker>
      </defs>

      <!-- 起点: subagent 失败 -->
      <rect x="320" y="20" width="160" height="48" rx="8" class="box" />
      <text x="400" y="48" text-anchor="middle" class="label-emph" font-size="14">subagent 失败</text>
      <text x="400" y="64" text-anchor="middle" class="label-sm">npm test / build / lint…</text>

      <line x1="400" y1="68" x2="400" y2="98" class="arrow" marker-end="url(#arr4g)" stroke="#16a34a" />

      <!-- 步骤 1 提取签名 -->
      <rect x="320" y="100" width="160" height="56" rx="8" class="box" />
      <text x="400" y="124" text-anchor="middle" class="label-emph" font-size="13">① 提取失败签名</text>
      <text x="400" y="142" text-anchor="middle" class="label-sm">error_type + keywords</text>

      <line x1="400" y1="156" x2="400" y2="186" class="arrow" marker-end="url(#arr4g)" stroke="#16a34a" />

      <!-- 步骤 2 查 INTEL -->
      <rect x="320" y="188" width="160" height="56" rx="8" class="box" />
      <text x="400" y="212" text-anchor="middle" class="label-emph" font-size="13">② 查 INTEL</text>
      <text x="400" y="230" text-anchor="middle" class="label-sm">bugs / lessons / retry_log</text>

      <line x1="400" y1="244" x2="400" y2="270" class="arrow" marker-end="url(#arr4g)" stroke="#16a34a" />

      <!-- 决策菱形 -->
      <polygon points="400,272 470,310 400,348 330,310" fill="#fef3c7" stroke="#d97706" stroke-width="1.5" />
      <text x="400" y="306" text-anchor="middle" class="label-emph" font-size="12">命中先例?</text>
      <text x="400" y="322" text-anchor="middle" class="label-sm">阈值 0.15</text>

      <!-- 左路: 命中 → 套用 -->
      <line x1="330" y1="310" x2="220" y2="310" class="arrow" marker-end="url(#arr4g)" stroke="#16a34a" />
      <text x="275" y="302" text-anchor="middle" class="label-sm" fill="#16a34a">是</text>
      <rect x="60" y="280" width="160" height="56" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5" />
      <text x="140" y="304" text-anchor="middle" class="label-emph" font-size="13" fill="#166534">③a 套用 fix_pattern</text>
      <text x="140" y="322" text-anchor="middle" class="label-sm">≤3 次重试</text>

      <!-- 右路: 未命中 → 升级 -->
      <line x1="470" y1="310" x2="580" y2="310" class="arrow" marker-end="url(#arr4)" stroke="#dc2626" />
      <text x="525" y="302" text-anchor="middle" class="label-sm" fill="#dc2626">否</text>
      <rect x="580" y="280" width="160" height="56" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5" />
      <text x="660" y="304" text-anchor="middle" class="label-emph" font-size="13" fill="#991b1b">③b 升级用户</text>
      <text x="660" y="322" text-anchor="middle" class="label-sm">严禁凭空发明 (R14)</text>

      <!-- 终点: logRetry -->
      <line x1="140" y1="336" x2="350" y2="395" class="arrow" />
      <line x1="660" y1="336" x2="450" y2="395" class="arrow" />
      <rect x="320" y="400" width="160" height="56" rx="8" class="box" />
      <text x="400" y="424" text-anchor="middle" class="label-emph" font-size="13">④ logRetry 留痕</text>
      <text x="400" y="442" text-anchor="middle" class="label-sm">写 INTEL.retry_log</text>

      <!-- 底注 -->
      <text x="400" y="476" text-anchor="middle" class="label-sm" font-style="italic">R14 模式驱动: 基于过去成功的标准, 不是统一规则. 可视化 + 迭代 + 越用越准.</text>
    </svg>
  </div>
</template>
