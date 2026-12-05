import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  base: '/store/',
  server: {
    port: 3000
  },
  build: {
    cssMinify: true
  },
  esbuild: {
    exclude: ['*.css']
  }
})