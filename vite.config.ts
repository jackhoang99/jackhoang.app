import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// JS, CSS and fonts are inlined into index.html; artwork stays in /art.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
})
