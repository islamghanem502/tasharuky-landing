// Makes the small copy of each large picture: photo.webp -> photo-800.webp, for phones and small screens.
// Run `npm run images` after changing a picture, and commit the copy. A picture that has one is marked `small` in src/data.
import { readdir } from 'node:fs/promises'
import sharp from 'sharp'

const root = new URL('../public/images/', import.meta.url).pathname
const folders = ['hero', 'last-call']
const skip = ['chalk.webp'] // a texture, used as it is

for (const folder of folders) {
  const files = await readdir(root + folder)

  for (const file of files.filter((f) => /^[a-z-]+\.webp$/.test(f) && !skip.includes(f))) {
    const path = `${root}${folder}/${file}`
    await sharp(path)
      .resize({ width: 800 })
      .sharpen({ sigma: 0.5, m1: 1.5, m2: 1.5 }) // a picture gets softer as it gets smaller
      .webp({ quality: 82, alphaQuality: 90, effort: 6, smartSubsample: true })
      .toFile(path.replace('.webp', '-800.webp'))
  }
}
