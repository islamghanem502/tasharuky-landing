// Share cards: one 1200x630 JPEG per campaign, story and news post, in public/og/ (written at build time, not committed).
// The photo sits whole on a blurred copy of itself, so posters with text are never cropped, and every card is the size
// WhatsApp, Facebook, X and Telegram show best. JPEG because some of them do not read WebP.
import { existsSync, statSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const W = 1200
const H = 630

// cards: [{ key: 'campaigns-8658', src: '/images/projects/x.webp' }]
export async function makeCards(cards) {
  await mkdir(new URL('../public/og/', import.meta.url), { recursive: true })
  let made = 0
  for (const { key, src } of cards) {
    const from = new URL(`../public${src}`, import.meta.url).pathname
    const to = new URL(`../public/og/${key}.jpg`, import.meta.url).pathname
    if (existsSync(to) && statSync(to).mtimeMs > statSync(from).mtimeMs) continue // already up to date
    const back = await sharp(from).resize(W, H, { fit: 'cover' }).blur(28).modulate({ brightness: 0.7 }).toBuffer()
    const front = await sharp(from).resize(W, H, { fit: 'inside' }).toBuffer()
    await sharp(back)
      .composite([{ input: front, gravity: 'centre' }])
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(to)
    made++
  }
  return made
}
