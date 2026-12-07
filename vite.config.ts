import fs from 'node:fs/promises'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { ROUTE_META, SITE_NAME, SITE_URL, type RouteMeta } from './src/routeMeta.ts'

const META_START = '<!-- route-meta -->'
const META_END = '<!-- /route-meta -->'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Title, description, canonical, Open Graph and Twitter tags for one route. */
function metaTags(route: RouteMeta) {
  const url = `${SITE_URL}${route.path}`
  const image = `${SITE_URL}${route.image}`
  const [title, description, imageAlt] = [route.title, route.description, route.imageAlt].map(escapeHtml)
  return [
    META_START,
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    META_END,
  ].join('\n    ')
}

/**
 * The app is a client-rendered SPA, so link-preview crawlers (which don't run
 * JavaScript) only ever see index.html. This fills its metadata block with the
 * home route's tags, then after the build writes <route>/index.html for every
 * other route with its own tags; vercel.json serves each route its own file.
 */
function routeMeta(): Plugin {
  let outDir = 'dist'
  let isBuild = false

  return {
    name: 'route-meta',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
      isBuild = config.command === 'build'
    },
    transformIndexHtml(html) {
      return html.replace(META_START, metaTags(ROUTE_META[0]))
    },
    async closeBundle() {
      if (!isBuild) return
      const html = await fs.readFile(path.join(outDir, 'index.html'), 'utf8')
      const block = new RegExp(`${META_START}[\\s\\S]*?${META_END}`)
      for (const route of ROUTE_META.slice(1)) {
        const directory = path.join(outDir, route.path.slice(1))
        await fs.mkdir(directory, { recursive: true })
        await fs.writeFile(path.join(directory, 'index.html'), html.replace(block, metaTags(route)))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), routeMeta()],
})
