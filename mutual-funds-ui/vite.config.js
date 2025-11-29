import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost', // listen on localhost
    port: 5174,        // fixed port
    strictPort: true   // don't auto-switch to another port
  }
})
