import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: ['babel-plugin-react-compiler'],
      },
    }),
  ],

  server: {
    host: true,       // same as '0.0.0.0'
    port: 5172,       // optional (default 5173)
    strictPort: true, // fail if port is busy
  },
})
