# Athar UI

> **Branch `hero`: the hero ideas, kept for later.** The site itself goes on in the other branches. All of them run at `/ideas` (`/en/ideas` in English), files in `src/pages/home/sections/art/`:
>
> | Address        | File                            | What it is                                                               |
> | -------------- | ------------------------------- | ------------------------------------------------------------------------ |
> | `/ideas/pills` | `PillWindows`                   | the guide's pills open onto one photo, then close to dots                |
> | `/ideas/print` | `PrintSlides`, `PrintPhoto`     | the guide's large print, bleeding off the corner                         |
> | `/ideas/touch` | `TouchPrint`, on `PressedPrint` | the whole print beside the words: the one chosen for the site            |
> | `/ideas/stamp` | `StampPrint`, on `PressedPrint` | a thumb pressed on the corner of the hero, with the shadow of the finger |
>
> Two earlier ideas, the line portrait and the arch, are in this branch's history at commit `684786f`.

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
  lib/               cn(), WebGL helpers
  styles/globals.css design tokens and utilities
public/images/brand/ icons and the share card
```

## Languages

`/` is `index.html` with `data/ar/`, `/en/` is `en/index.html` with `data/en/`. Keep ids, order and links the same in both (tested). Use logical classes (`ms-`, `ps-`, `start-`, `end-`); where they can't flip the layout, add an `ltr:` class. The hero has two variants of its own in `globals.css`: `side:` (room for words and picture side by side) and `tight:` (two buttons in a narrow column).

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

- **Hero** (`Hero` with one of `sections/art/`): plain crimson, and everything runs by itself: nothing to press. With reduced motion it is a still picture.
  - `PressedPrint` (shader in `pressed.glsl`): a whole fingerprint pressed on the page. The ink spreads from its ridges until they meet and the photo is whole; then it draws back, and a new touch brings the next photo. Each version below gives it a `look`: timing, lean and place.
    - `TouchPrint` (on the home page now): the whole print, beside the words.
    - `StampPrint`: large, in the bottom corner, cut by the edges of the hero, as if someone pressed a thumb on it. A finger's shadow comes with every touch.
    - `public/images/hero/print.webp` stores, for each point, the distance to the nearest ridge (middle grey is the edge, lighter is outside), so it must stay lossless. The print was generated for the site and is not a drawing from the guide: to approve with the organization.
  - `PrintSlides` (drawn by `PrintPhoto`): the guide's large print, bleeding off the corner, with the same rhythm.
  - `PillWindows`: the guide's pattern of pills and dots; the pills open onto one photo.
  - Photos (`hero.photos`, files in `public/images/hero/`) are square. They are generated pictures, not the organization's work.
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
