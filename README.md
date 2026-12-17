# Gayth Alkhayre UI

Front end of the Gayth Alkhayre (غيث الخير) website, in Arabic (right to left) and English.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, then build to dist/
npm run lint
```

## Structure

```
src/
  App.tsx            routes; passes data to pages
  main.tsx           entry point; reads the language from <html lang>
  types/content.ts   content types
  data/              mock content per language: ar/, en/ (site.ts, home.ts)
  i18n/              UI labels per language, useLocale()
  pages/<page>/      one folder per page, sections in <page>/sections/
  components/        layout/, brand/, shared/
  hooks/             in-view, count-up, active section, reduced motion
  lib/               cn(), formatting
  styles/globals.css design tokens and utilities
public/images/       brand, about, field, projects, partners, goal
```

## Languages

Each language is its own HTML page, so search engines and link previews get the right language:

| URL    | Page            | Content    |
| ------ | --------------- | ---------- |
| `/`    | `index.html`    | `data/ar/` |
| `/en/` | `en/index.html` | `data/en/` |

- Page text lives in `src/data/<lang>/`; keep numbers, images and links the same in both.
- Short UI labels (buttons, aria labels) live in `src/i18n/strings.ts`.
- Use logical classes (`ms-`, `ps-`, `start-`, `end-`) so the layout flips by itself. Where it can't, add an `ltr:` class.
- `en:` styles the English page only (line height, a few type sizes).

## Colors and type

Two greens from the dark green `#013c2a`, a gold touch, on a soft warm white (tokens in `globals.css`):

| Role  | Token         | Value     | Use                                         |
| ----- | ------------- | --------- | ------------------------------------------- |
| dark  | `forest`      | `#013c2a` | headings, footer                            |
| main  | `green`       | `#039d6e` | buttons, icons, the About box               |
| light | `green-light` | `#81cfb7` | marker and underlines                       |
| touch | `gold`        | `#e0a13a` | small bars, the sun, one heart. Never text. |
| page  | `page`        | `#f8f7f3` | page background; cards stay white on it     |

Type: Cairo everywhere. Section headings use the `eyebrow`, `section-title` and `section-text` utilities, so every section looks the same.

Hero: field photos orbit a pale green disc (`src/pages/home/sections/Orbit.tsx`); the middle one turns from grey to colour. A hand-drawn arrow points from the contributors count to the photos.

Header: floating bar; a pale green pill slides under the hovered or active link.

Drawings: `src/components/brand/Illustrations.tsx`: rain drops with hearts on strings, and rain on the Ghaith hand (traced from the logo) with a sapling in its palm. Faint, colour from `text-*`.

Campaign cards: the liquid and the progress bar change colour with the level (`levelColor` in `src/lib/campaign.ts`), from red-orange to amber to green. Card text is neutral (`charcoal`, `gray`), not green. With a mouse, the row of cards can be dragged sideways.

## Rules

- Pages and sections get their data as props. No fetching inside pages.
- Styling is Tailwind only; tokens live in `@theme` in `src/styles/globals.css`.
- Motion is CSS first. Respect reduced motion.
- Comments in English, short.
