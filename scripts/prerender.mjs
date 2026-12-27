// After the build: writes the home page's HTML into each language's page, so the words show before the script loads,
// and search engines can read them. Also asks for that language's fonts at once.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const out = 'node_modules/.prerender'
await build({ logLevel: 'warn', build: { ssr: 'src/prerender.tsx', outDir: out, emptyOutDir: true, copyPublicDir: false } })
const { render } = await import(pathToFileURL(`${out}/prerender.js`).href)

const latin = readdirSync('dist/assets').find((f) => /^alexandria-latin-wght.*\.woff2$/.test(f))
if (!latin) throw new Error('prerender: no font for en')

const pages = [
  { locale: 'ar', file: 'dist/index.html', fonts: ['/fonts/shamel-bold.ttf', '/fonts/shamel-book.ttf'] },
  { locale: 'en', file: 'dist/en/index.html', fonts: [`/assets/${latin}`] },
]
const swap = (html, from, to) => {
  if (html.split(from).length !== 2) throw new Error(`prerender: expected one ${from}`)
  return html.replace(from, () => to)
}

const preload = (f) => `\n    <link rel="preload" as="font" type="font/${f.split('.').pop()}" href="${f}" crossorigin />`

for (const { locale, file, fonts } of pages) {
  let html = readFileSync(file, 'utf8')
  html = swap(html, '<div id="root"></div>', `<div id="root">${render(locale)}</div>`)
  html = swap(html, '</title>', `</title>${fonts.map(preload).join('')}`)
  writeFileSync(file, html)
}
rmSync(out, { recursive: true })
console.log('prerendered', pages.map((p) => p.file).join(', '))
