import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    rollupOptions: {
      input: resolve(__dirname, 'index-react.html'),
    },
  },
  // Assets are in the root assets/ folder, accessible via /assets/
})
