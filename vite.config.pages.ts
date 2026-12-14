// Cấu hình build tĩnh để đưa lên GitHub Pages.
// Không dùng plugin Cloudflare ở đây vì GitHub Pages chỉ nhận file tĩnh.
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

declare const process: { env: Record<string, string | undefined> }

export default defineConfig({
  base: process.env.BASE_PATH ?? '/halo-toys/',
  plugins: [react(), tailwindcss()],
  build: { outDir: 'dist-pages' },
})
