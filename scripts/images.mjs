// Makes the small AVIF and WebP copies of the page pictures: photo.webp -> photo-480.avif, photo-480.webp ...
// Run `npm run images` after changing a picture (or `npm run images hero` for one folder), and commit the copies. `widths` in src/data lists the same sizes.
import { readdir, unlink } from 'node:fs/promises'
import sharp from 'sharp'

const root = new URL('../public/images/', import.meta.url).pathname
const sets = {
  hero: [480, 720, 1080, 1480],
  campaigns: [420, 640, 840],
  about: [480, 720, 1240],
  'last-call': [480, 800, 1200, 1500],
}
const skip = ['chalk.webp'] // a texture, used as it is

const only = process.argv[2]

for (const [folder, widths] of Object.entries(sets)) {
  if (only && only !== folder) continue
  const dir = root + folder
  const files = await readdir(dir)
  await Promise.all(files.filter((f) => /-\d+\.(avif|webp)$/.test(f)).map((f) => unlink(`${dir}/${f}`)))

  for (const file of files.filter((f) => /^[a-z-]+\.webp$/.test(f) && !skip.includes(f))) {
    const name = `${dir}/${file.replace('.webp', '')}`
    for (const width of widths) {
      const picture = sharp(`${dir}/${file}`).resize({ width, withoutEnlargement: true })
      await Promise.all([
        picture.clone().avif({ quality: 58, effort: 6 }).toFile(`${name}-${width}.avif`),
        picture.clone().webp({ quality: 80, alphaQuality: 85, effort: 6 }).toFile(`${name}-${width}.webp`),
      ])
    }
  }
}
