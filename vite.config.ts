import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// BASE_PATH dùng khi trang chạy trong thư mục con, ví dụ "/halo-toys/" trên GitHub Pages.
declare const process: { env: Record<string, string | undefined> }

export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), cloudflare()],
  server: { port: 5173, strictPort: false },
})
