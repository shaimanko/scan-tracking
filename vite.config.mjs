import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react({ jsxRuntime: 'classic' })],
  server: {
    port: 3000,
    strictPort: true,
    proxy: {
      '/api': 'http://localhost:9000',
    },
  },
  build: {
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    passWithNoTests: true,
  },
})
