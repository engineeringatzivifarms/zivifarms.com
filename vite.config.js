import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  server: {
    allowedHosts: ['wick-poise-encrypt.ngrok-free.dev'],
  },
  plugins: [react()],
  build: {
    // Use a short path without spaces to avoid the rolldown Windows bug
    outDir: path.resolve(__dirname, 'dist'),
    rollupOptions: {
      output: {
        // Use short chunk filenames to avoid path issues
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
})
