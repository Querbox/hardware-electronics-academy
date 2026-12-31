import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serves this project from /hardware-electronics-academy/.
  base: '/hardware-electronics-academy/',
  plugins: [react()],
  server: { host: '0.0.0.0' },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
