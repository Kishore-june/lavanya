import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
// Relative base works on any GitHub Pages path (user.github.io/<repo>/). No router is used, so no 404 issues.
export default defineConfig({ base: './', plugins: [react(), tailwind()] })
