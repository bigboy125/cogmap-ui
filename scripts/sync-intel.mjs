#!/usr/bin/env node
/**
 * sync-intel — 把 ../cogmap/INTEL.json 拷到 public/intel.json
 *
 * Vite dev server 通过 /intel.json 把它 serve 给前端.
 * predev / prebuild hook 自动跑.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const SRC = path.resolve(root, '..', 'cogmap', 'INTEL.json')
const DST = path.resolve(root, 'public', 'intel.json')

if (!fs.existsSync(SRC)) {
  console.error(`× cogmap INTEL not found at ${SRC}`)
  console.error(`  确认 cogmap-UI 是 cogmap 的 sibling 目录 (../cogmap/INTEL.json)`)
  process.exit(1)
}

fs.mkdirSync(path.dirname(DST), { recursive: true })
fs.copyFileSync(SRC, DST)

const stats = fs.statSync(DST)
console.log(`✓ synced ${SRC}`)
console.log(`  → ${DST}`)
console.log(`  (${(stats.size / 1024).toFixed(1)} kB)`)
