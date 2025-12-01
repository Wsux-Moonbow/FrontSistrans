import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/usuarios': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      '/conductores': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      '/servicios': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      '/vehiculos': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      '/revisiones': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
    }
  }
})
