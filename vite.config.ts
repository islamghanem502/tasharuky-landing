import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path('./src') },
  },
  build: {
    // one HTML file per language
    rolldownOptions: { input: { ar: path('index.html'), en: path('en/index.html') } },
  },
})
