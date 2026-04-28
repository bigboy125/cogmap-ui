import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages 部署到 /cogmap-ui/ 子路径, 本地 dev 用根路径
const base = process.env.GITHUB_PAGES === '1' ? '/cogmap-ui/' : '/'

export default defineConfig({
  base,
  plugins: [vue()],
  server: { port: 5174, host: '127.0.0.1' }
})
