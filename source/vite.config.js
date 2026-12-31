import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { profile } from './src/content.js'

const safe = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;')

// Puts the main text in the page itself, so it can be read even if the script never loads.
// React replaces it as soon as it starts.
const plainText = {
  name: 'plain-text',
  transformIndexHtml: (html) =>
    html.replace(
      '<div id="root"></div>',
      `<div id="root"><main class="page"><h1>${safe(profile.name)}</h1><small>${safe(profile.location)}</small><p class="intro">${safe(profile.intro)}</p><p class="intro">${safe(profile.about)}</p></main></div>`,
    ),
}

// The finished site goes in /docs, which GitHub Pages can serve directly.
export default defineConfig({
  base: './',
  plugins: [react(), plainText],
  build: { outDir: 'docs', chunkSizeWarningLimit: 700 },
})
