import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Untuk deploy ke Vercel/GitHub Pages di subpath, atur base sesuai repo.
  // Contoh: base: '/nama-repo/',
  // base: '/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
})
