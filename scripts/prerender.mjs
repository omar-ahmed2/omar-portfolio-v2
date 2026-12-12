import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const root = new URL('../dist/', import.meta.url)
const server = await createServer({ server: { middlewareMode: true, watch: null, ws: false }, appType: 'custom' })
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
try {
  const { render, seo, origin, languagePath, structuredProfile } = await server.ssrLoadModule('/src/prerender.tsx')
  const template = await readFile(new URL('index.html', root), 'utf8')
  const links = Object.entries({ ...languagePath, 'x-default': languagePath.en })
    .map(([lang, path]) => `<link rel="alternate" hreflang="${lang}" href="${origin}${path}" />`)
  for (const lang of ['en', 'ar']) {
    const local = seo[lang]
    const title = escape(local.title)
    const description = escape(local.description)
    const url = `${origin}${languagePath[lang]}`
    const social = [
      ['og:type', 'profile'], ['og:site_name', local.name], ['og:title', local.title], ['og:description', local.description],
      ['og:url', url], ['og:image', `${origin}/og.png`], ['og:image:width', '1200'], ['og:image:height', '630'],
      ['og:image:alt', local.name], ['og:locale', local.locale], ['og:locale:alternate', seo[lang === 'ar' ? 'en' : 'ar'].locale],
    ].map(([key, value]) => `<meta property="${key}" content="${escape(value)}" />`)
    const twitter = [
      ['card', 'summary_large_image'], ['title', local.title], ['description', local.description],
      ['image', `${origin}/og.png`], ['image:alt', local.name],
    ].map(([key, value]) => `<meta name="twitter:${key}" content="${escape(value)}" />`)
    const tags = [
      `<meta name="description" content="${description}" />`,
      `<link rel="canonical" href="${url}" />`, ...links, ...social, ...twitter,
      `<script type="application/ld+json">${JSON.stringify(structuredProfile(lang)).replaceAll('<', '\\u003c')}</script>`,
    ]
    if (!template.includes('<!--portfolio-seo-->') || !template.includes('<div id="root"></div>')) throw new Error('Prerender insertion points missing')
    const page = template
      .replace('lang="en" dir="ltr"', `lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`)
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace('<!--portfolio-seo-->', () => tags.join('\n    '))
      .replace('<div id="root"></div>', () => `<div id="root">${render(lang)}</div>`)
    const dir = new URL(`.${languagePath[lang]}`, root)
    await mkdir(dir, { recursive: true })
    await writeFile(new URL('index.html', dir), page)
    console.log(`Prerendered ${languagePath[lang]}`)
  }
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(languagePath).map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}\n</urlset>\n`
  await writeFile(new URL('sitemap.xml', root), sitemap)
  await writeFile(new URL('robots.txt', root), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`)
} finally {
  await server.close()
}
