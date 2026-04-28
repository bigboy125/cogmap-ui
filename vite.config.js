import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 支持三种部署:
//   1. 本地 dev: base='/'
//   2. GitHub Pages: GITHUB_PAGES=1 → base='/cogmap-ui/'
//   3. rigzin 子路径: COGMAP_BASE='/cogmap/' (部署到 map.rigzin.top/cogmap/)
const base = process.env.COGMAP_BASE
  || (process.env.GITHUB_PAGES === '1' ? '/cogmap-ui/' : '/')

export default defineConfig({
  base,
  plugins: [vue()],
  server: { port: 5174, host: '127.0.0.1' }
})
