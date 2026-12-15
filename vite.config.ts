import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Code and fonts are built into hashed files in /assets, so browsers keep them for good
// and only fetch the font subsets a page uses. Artwork stays in /art.
export default defineConfig({
  base: './',
  plugins: [react()],
})
