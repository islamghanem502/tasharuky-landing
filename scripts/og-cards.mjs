// Share cards: one 1200x630 JPEG per campaign, story and news post, in public/og/ (written at build time, not committed).
// JPEG, because some apps that show link cards do not read WebP.
import { existsSync, statSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

// cards: [{ src: '/images/campaigns/x.webp', out: '/og/campaigns-1.jpg' }]
export async function makeCards(cards) {
  const path = (p) => new URL(`../public${p}`, import.meta.url).pathname
  await mkdir(path('/og/'), { recursive: true })
  for (const { src, out } of cards) {
    const [from, to] = [path(src), path(out)]
    if (existsSync(to) && statSync(to).mtimeMs > statSync(from).mtimeMs) continue // already up to date
    await sharp(from).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toFile(to)
  }
}
