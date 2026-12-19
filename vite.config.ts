import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/tests/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    clearMocks: true,
    pool: 'threads',
    maxWorkers: 1,
    fileParallelism: false,
  },
  build: { rollupOptions: { output: { manualChunks: { charts: ['recharts'] } } } },
})
