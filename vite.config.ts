import fs from 'node:fs/promises'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { STORE_NAME } from './src/emporium/app/config.ts'
import { collections, grandHall } from './src/emporium/catalog/collections.ts'
import { products } from './src/emporium/catalog/products.ts'
import { JOB_TITLE, LINKEDIN_URL, ROUTE_META, SITE_NAME, SITE_URL, type RouteMeta } from './src/routeMeta.ts'

type PageMeta = Omit<RouteMeta, 'path'> & {
  path: string
  preload?: { href: string; srcSet: string; sizes: string }
}

const collectionHeroSizes = '(min-width: 56.25em) 36vw, 100vw'

const emporiumPages: readonly PageMeta[] = [
  {
    path: '/emporium/collections/all',
    title: `All artefacts · ${STORE_NAME}`,
    description: 'Every artefact currently held by the house, from every room.',
    image: '/og/emporium.jpg',
    imageAlt: 'EMPORIUM: the Grand Hall, lined with gilded vitrines.',
    preload: { href: grandHall.image.src, srcSet: grandHall.image.srcSet, sizes: collectionHeroSizes },
  },
  ...collections.map((collection) => ({
    path: `/emporium/collections/${collection.slug}`,
    title: `${collection.name} · ${STORE_NAME}`,
    description: `${collection.summary} Kept in ${collection.room.name}, ${collection.room.wing.toLowerCase()}.`,
    image: `/og/emporium/${collection.slug}.jpg`,
    imageAlt: `${collection.room.name}, the room of the ${collection.name} collection at EMPORIUM.`,
    preload: { href: collection.room.image.src, srcSet: collection.room.image.srcSet, sizes: collectionHeroSizes },
  })),
  ...products.map((product) => ({
    path: `/emporium/products/${product.slug}`,
    title: `${product.name} · ${STORE_NAME}`,
    description: `Lot ${product.lot}. ${product.summary} ${product.provenance}`,
    image: `/og/emporium/${product.slug}.jpg`,
    imageAlt: product.images[0].alt,
    preload: { href: product.images[0].src, srcSet: product.images[0].srcSet, sizes: '(min-width: 56.25em) 50vw, 100vw' },
  })),
]

const META_START = '<!-- route-meta -->'
const META_END = '<!-- /route-meta -->'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const structuredData = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      jobTitle: JOB_TITLE,
      url: `${SITE_URL}/`,
      sameAs: [LINKEDIN_URL],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      author: { '@id': `${SITE_URL}/#person` },
    },
  ],
}).replace(/</g, '\\u003c')

function sitemap() {
  const urls = [...ROUTE_META, ...emporiumPages].map(({ path }) => `  <url><loc>${SITE_URL}${path}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

function metaTags(route: PageMeta) {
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
    ...(route.preload
      ? [
          `<link rel="preload" as="image" href="${route.preload.href}" imagesrcset="${route.preload.srcSet}" imagesizes="${route.preload.sizes}" fetchpriority="high" />`,
        ]
      : []),
    ...(route.path === '/' ? [`<script type="application/ld+json">${structuredData}</script>`] : []),
    META_END,
  ].join('\n    ')
}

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
      await fs.writeFile(path.join(outDir, 'sitemap.xml'), sitemap())
      const html = await fs.readFile(path.join(outDir, 'index.html'), 'utf8')
      const block = new RegExp(`${META_START}[\\s\\S]*?${META_END}`)
      const vercel = JSON.parse(await fs.readFile(path.resolve(outDir, '..', 'vercel.json'), 'utf8')) as {
        rewrites: { source: string; destination: string }[]
      }
      const missing = emporiumPages.filter(
        (page) => !vercel.rewrites.some((rule) => rule.source === page.path && rule.destination === `${page.path}/index.html`),
      )
      if (missing.length > 0) {
        throw new Error(`vercel.json needs a rewrite for: ${missing.map((page) => page.path).join(', ')}`)
      }
      for (const route of [...ROUTE_META.slice(1), ...emporiumPages]) {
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
