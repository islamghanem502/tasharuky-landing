// Runs after the build: writes every page as an HTML file, so it shows before the script loads, and preloads its files
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { text } from 'node:stream/consumers'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const out = 'node_modules/.prerender'
await build({ logLevel: 'warn', build: { ssr: 'src/prerender.tsx', outDir: out, emptyOutDir: true, copyPublicDir: false } })
const { listPages, render } = await import(pathToFileURL(`${out}/prerender.js`).href)

const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'))
const latin = readdirSync('dist/assets').find((f) => /^alexandria-latin-wght.*\.woff2$/.test(f))
if (!latin) throw new Error('prerender: Alexandria not found')
const fonts = { ar: ['/fonts/shamel-bold.ttf', '/fonts/shamel-book.ttf'], en: [`/assets/${latin}`] }

const empty = ['/thanks', '/404'] // they depend on the address, so the browser fills them, with their title
const tags = /^(?:<title>.*?<\/title>|<(?:meta|link)[^>]*>)+/s // React puts the head tags first
const font = (f) => `<link rel="preload" as="font" type="font/${f.split('.').pop()}" href="${f}" crossorigin />`
const script = (source) => `<link rel="modulepreload" crossorigin href="/${manifest[source].file}" />`
const swap = (html, from, to) => {
  if (html.split(from).length !== 2) throw new Error(`prerender: expected one ${from}`)
  return html.replace(from, () => to)
}

let count = 0
for (const locale of ['ar', 'en']) {
  const dir = locale === 'ar' ? 'dist' : 'dist/en'
  const shell = readFileSync(`${dir}/index.html`, 'utf8')

  for (const { path, file } of await listPages(locale)) {
    if (path === '/404' && locale === 'en') continue // the host has one 404 page for both
    const html = await text(await render(locale, path))
    const [head = ''] = html.match(tags) ?? []
    const preloads = [...fonts[locale].map(font), script(`src/data/${locale}/index.ts`), file && script(`src/pages/${file}.tsx`)]
    let page = swap(shell, '</head>', `${preloads.filter(Boolean).join('')}</head>`)
    if (!empty.includes(path)) {
      page = swap(page, '</head>', `${head}</head>`)
      page = swap(page, '<div id="root"></div>', `<div id="root">${html.slice(head.length)}</div>`)
    }

    const target = path === '/404' ? `${dir}/404.html` : `${dir}${path === '/' ? '' : path}/index.html`
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, page)
    count++
  }
}
rmSync(out, { recursive: true })
rmSync('dist/.vite', { recursive: true })
console.log(`prerendered ${count} pages`)
