import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    // Railway serves the site on its own domain; allow it through `vite preview`.
    allowedHosts: [process.env.RAILWAY_PUBLIC_DOMAIN].filter(Boolean),
  },
})
