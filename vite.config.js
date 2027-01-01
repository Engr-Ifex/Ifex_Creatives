import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { pages, siteUrl } from './src/data/pages.js'

const addMeta = (html, { path, title, description, image, imageAlt }) =>
  html.replace(
    '<!--page-meta-->',
    `<title>${title}</title>
    <meta name="description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Ifex Creatives" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${siteUrl}${path}" />
    <meta property="og:image" content="${siteUrl}${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${imageAlt}" />
    <meta name="twitter:card" content="summary_large_image" />`,
  )

/** Gives each page its own HTML file (index.html, design/index.html, web/index.html). */
const pageMeta = () => ({
  name: 'page-meta',
  enforce: 'post',

  // npm run dev
  transformIndexHtml(html, { server, originalUrl = '/' }) {
    if (!server) return html
    const path = originalUrl.split(/[?#]/)[0].replace(/(.)\/$/, '$1')
    return addMeta(html, Object.values(pages).find((page) => page.path === path) ?? pages.home)
  },

  // npm run build
  generateBundle(_, bundle) {
    const template = bundle['index.html'].source

    for (const page of Object.values(pages)) {
      const html = addMeta(template, page)
      if (page.path === '/') bundle['index.html'].source = html
      else this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}/index.html`, source: html })
    }
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    pageMeta(),
  ],
})
