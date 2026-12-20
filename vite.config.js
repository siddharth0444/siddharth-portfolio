import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Keep font files out of the stylesheet, so browsers only download the ones the page uses
  build: { assetsInlineLimit: 0 },
})
