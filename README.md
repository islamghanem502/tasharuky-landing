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
  lib/               cn(), formatting, torn paper edges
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

Four colors by the golden ratio from the dark green `#013c2a` (tokens in `globals.css`):

| Role   | Token         | Value     | Rule                               |
| ------ | ------------- | --------- | ---------------------------------- |
| dark   | `forest`      | `#013c2a` | the chosen green: main × 0.382     |
| main   | `green`       | `#039d6e` | same hue, brightness 61.8%         |
| accent | `orange`      | `#f26404` | hue − 137.5°, brightness 95%       |
| light  | `green-light` | `#81cfb7` | saturation × 0.382, brightness 81% |

Orange is for calls to action. The footer uses `clay`, the accent at brightness × 0.618, so it stands apart from the pages.

Type: Readex Pro for everything, Amiri (`font-naskh`) for verses and hadith, and a handwritten line above the hero headline: Aref Ruqaa (`font-ruqaa`) in Arabic, Caveat (`font-hand`) in English.

Hero shapes (round photo frame, paper stand, dotted orbit) are inline SVG in `src/pages/home/sections/HeroPhotos.tsx`.

## Rules

- Pages and sections get their data as props. No fetching inside pages.
- Styling is Tailwind only; tokens live in `@theme` in `src/styles/globals.css`.
- Motion is CSS first. Respect reduced motion.
- Comments in English, short.
