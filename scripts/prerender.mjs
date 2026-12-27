// Runs after the build: puts the home page into its HTML files, so it shows before the script loads, and preloads the font
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const out = 'node_modules/.prerender'
await build({ logLevel: 'warn', build: { ssr: 'src/prerender.tsx', outDir: out, emptyOutDir: true, copyPublicDir: false } })
const { render } = await import(pathToFileURL(`${out}/prerender.js`).href)

const latin = readdirSync('dist/assets').find((f) => /^alexandria-latin-wght.*\.woff2$/.test(f))
if (!latin) throw new Error('prerender: Alexandria not found')

const pages = [
  { locale: 'ar', file: 'dist/index.html', fonts: ['/fonts/shamel-bold.ttf', '/fonts/shamel-book.ttf'] },
  { locale: 'en', file: 'dist/en/index.html', fonts: [`/assets/${latin}`] },
]
const preload = (f) => `\n    <link rel="preload" as="font" type="font/${f.split('.').pop()}" href="${f}" crossorigin />`
const swap = (html, from, to) => {
  if (html.split(from).length !== 2) throw new Error(`prerender: expected one ${from}`)
  return html.replace(from, () => to)
}

for (const { locale, file, fonts } of pages) {
  let html = readFileSync(file, 'utf8')
  html = swap(html, '<div id="root"></div>', `<div id="root">${render(locale)}</div>`)
  html = swap(html, '</title>', `</title>${fonts.map(preload).join('')}`)
  writeFileSync(file, html)
}
rmSync(out, { recursive: true })
console.log('prerendered', pages.map((p) => p.file).join(', '))
