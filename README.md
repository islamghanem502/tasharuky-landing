# Athar UI

Front end of the Humanitarian Impact Organization (منظمة أثر الإنسانية) website, in Arabic (right to left) and English.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, then build to dist/
npm run lint
npm run test       # Vitest: both languages match, links, page titles
```

This repo is for previews on Vercel. The previous project (Gayth Alkhayre) is on `archive/gayth-alkhayre`.

## Structure

```
src/
  App.tsx            routes; passes data to pages
  main.tsx           entry point; reads the language from <html lang>
  types/content.ts   content types
  data/              content per language: ar/, en/ (site, home), and page titles (meta.ts)
  i18n/              UI labels per language, useLocale()
  pages/<page>/      one folder per page, sections in <page>/sections/
  components/        layout/, brand/, shared/
  hooks/             paths, page meta, in-view, active section
  lib/               cn()
  styles/globals.css design tokens and utilities
public/images/brand/ icons and the share card
```

## Languages

`/` is `index.html` with `data/ar/`, `/en/` is `en/index.html` with `data/en/`. Keep ids, order and links the same in both (tested). Use logical classes (`ms-`, `ps-`, `start-`, `end-`); where they can't flip the layout, add an `ltr:` class.

## Identity

From the brand guide. The symbol is a fingerprint (human dignity) inside the letter O of Organization.

| Token       | Value     | Meaning                        | Use                            |
| ----------- | --------- | ------------------------------ | ------------------------------ |
| `crimson`   | `#ac1f47` | development and sustainability | hero, accents in headings      |
| `blue`      | `#024d81` | responsibility and integration | headings, values, footer       |
| `charcoal`  | `#414042` | balance and neutrality         | body text                      |
| `gold`      | `#f3b120` | hope and optimism              | active state; never light text |
| `turquoise` | `#009bdf` | vitality and renewal           | small touches (not used yet)   |
| `ivory`     | `#faf6ee` | warmth and simplicity          | quiet sections, print on dark  |
| `page`      | `#fcfcf8` | clarity and transparency       | page background                |

- **Logo** (`components/brand/Logo`): the official lockup, traced from the guide. Never mirrored or recoloured: crimson and blue on light, one ivory on dark.
- **Large print** (`LargePrint`): always bleeds off a bottom corner, as in the guide.
- **Pills and dots** (`PillPattern`): the guide's pattern. The site's shapes follow it: buttons, name pills, journey steps.
- **Font:** the guide asks for Shamel Family Sans, which needs its licensed files. Until then Alexandria stands in. To switch: add the files to `public/fonts/` and their `@font-face` rules (`font-family: 'Shamel Family Sans'`) to `globals.css`; it is already first in `--font-sans`.

## Home page

- **Hero** (`Hero`, `Imprint`, `PrintPhoto`): people seen through the ridges of the print. Photos change ridge by ridge, from the centre out. Press and hold: the ridges grow until the photo is whole while a gold line runs around it; let go early and they draw back. A key press opens it without holding.
  - Photos are square (1000 px or more) and listed in `hero.photos`. The top corner towards the text is cut away; keep faces off the gaps between the ridges by moving the crop.
  - `public/images/trial/` holds trial photos from another charity's site: replace them before launch.
- **Name**: the three words of the name in pills, one open at a time.
- **Values**: seven values, one per ridge of the logo's print. The list order is the ridge order, from the outer one in.
- **Journey**: four steps that grow, from kindness to people.

## Before launch

- Confirm the texts, the English slogan ("from kindness to humankind") and which HEX values are final.
- Contact details, social links, projects and field photos: not received yet, so the site shows none.
- Set the final domain in both HTML files, drop `noindex` there and open `public/robots.txt`.

## Rules

- Pages and sections get their data as props. No fetching inside pages.
- Styling is Tailwind only; tokens live in `@theme` in `src/styles/globals.css`.
- Motion is CSS first. Respect reduced motion.
- Comments in English, short.
