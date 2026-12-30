// Runs after the build: puts the page into its HTML files, so it shows before the script loads, and preloads the title font
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const out = 'node_modules/.prerender'
await build({ logLevel: 'warn', build: { ssr: 'src/prerender.tsx', outDir: out, emptyOutDir: true, copyPublicDir: false } })
const { render } = await import(pathToFileURL(`${out}/prerender.js`).href)

const pages = [
  { locale: 'ar', file: 'dist/index.html', font: 'tajawal-arabic-900' },
  { locale: 'en', file: 'dist/en/index.html', font: 'tajawal-latin-900' },
]
const assets = readdirSync('dist/assets')
const swap = (html, from, to) => {
  if (html.split(from).length !== 2) throw new Error(`prerender: expected one ${from}`)
  return html.replace(from, () => to)
}

for (const { locale, file, font } of pages) {
  const woff2 = assets.find((f) => f.startsWith(font) && f.endsWith('.woff2'))
  if (!woff2) throw new Error(`prerender: ${font} not found`)
  let html = readFileSync(file, 'utf8')
  html = swap(html, '<div id="root"></div>', `<div id="root">${render(locale)}</div>`)
  html = swap(html, '</title>', `</title>\n    <link rel="preload" as="font" type="font/woff2" href="/assets/${woff2}" crossorigin />`)
  writeFileSync(file, html)
}
rmSync(out, { recursive: true })
console.log('prerendered', pages.map((p) => p.file).join(', '))
