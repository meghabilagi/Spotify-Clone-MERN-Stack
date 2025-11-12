import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ✅ Vite setup for API calls to backend (localhost:3000)
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
