// After the build: writes the home page's HTML into each language's page, so the words show before the script loads,
// and search engines can read them. Also asks for that language's font at once.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const out = 'node_modules/.prerender'
await build({ logLevel: 'warn', build: { ssr: 'src/prerender.tsx', outDir: out, emptyOutDir: true, copyPublicDir: false } })
const { render } = await import(pathToFileURL(`${out}/prerender.js`).href)

const pages = [
  { locale: 'ar', file: 'dist/index.html', font: /^alexandria-arabic-.*\.woff2$/ },
  { locale: 'en', file: 'dist/en/index.html', font: /^alexandria-latin-wght.*\.woff2$/ },
]
const swap = (html, from, to) => {
  if (html.split(from).length !== 2) throw new Error(`prerender: expected one ${from}`)
  return html.replace(from, () => to)
}

for (const { locale, file, font } of pages) {
  const name = readdirSync('dist/assets').find((f) => font.test(f))
  if (!name) throw new Error(`prerender: no font for ${locale}`)
  let html = readFileSync(file, 'utf8')
  html = swap(html, '<div id="root"></div>', `<div id="root">${render(locale)}</div>`)
  html = swap(html, '</title>', `</title>\n    <link rel="preload" as="font" type="font/woff2" href="/assets/${name}" crossorigin />`)
  writeFileSync(file, html)
}
rmSync(out, { recursive: true })
console.log('prerendered', pages.map((p) => p.file).join(', '))
