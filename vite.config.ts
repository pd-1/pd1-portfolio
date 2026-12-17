import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pagesのユーザーサイト（pd-1.github.io）でも、
// 相対パスでアセットを解決できるようにしています。
export default defineConfig({
  base: './',
  plugins: [react()],
})
