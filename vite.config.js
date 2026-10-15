import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  server: {
    // Bind every interface. Without this Vite listens on IPv6 [::1] only, and
    // Windows browsers that resolve "localhost" to 127.0.0.1 first simply fail
    // to connect. This also exposes the dev server on the LAN IP, which is how
    // you open the site on a phone for real mobile testing.
    host: true,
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
