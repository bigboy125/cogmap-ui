#!/usr/bin/env node
/**
 * sync-intel — 把 cogmap INTEL 拷到 public/intel.json
 *
 * 优先用本地 sibling 路径 ../cogmap/INTEL.json (开发时).
 * 没本地副本时从 GitHub raw 下载 (CI 部署时).
 *
 * predev / prebuild hook 自动跑.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const LOCAL_SRC = path.resolve(root, '..', 'cogmap', 'INTEL.json')
const REMOTE_SRC = 'https://raw.githubusercontent.com/bigboy125/cogmap/main/INTEL.json'
const DST = path.resolve(root, 'public', 'intel.json')

fs.mkdirSync(path.dirname(DST), { recursive: true })

if (fs.existsSync(LOCAL_SRC)) {
  fs.copyFileSync(LOCAL_SRC, DST)
  const { size } = fs.statSync(DST)
  console.log(`✓ synced (local) ${LOCAL_SRC}`)
  console.log(`  → ${DST}  (${(size / 1024).toFixed(1)} kB)`)
} else {
  console.log(`local sibling ${LOCAL_SRC} not found, fetching from GitHub raw...`)
  const r = await fetch(REMOTE_SRC, { cache: 'no-store' })
  if (!r.ok) {
    console.error(`× fetch ${REMOTE_SRC} → ${r.status}`)
    process.exit(1)
  }
  const text = await r.text()
  fs.writeFileSync(DST, text, 'utf-8')
  console.log(`✓ synced (remote) ${REMOTE_SRC}`)
  console.log(`  → ${DST}  (${(text.length / 1024).toFixed(1)} kB)`)
}
