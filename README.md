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

| Role    | Token         | Value     | Use                                       |
| ------- | ------------- | --------- | ----------------------------------------- |
| text    | `ink`         | `#1d1f22` | all text (black, not green)               |
| dark    | `forest`      | `#013c2a` | hero, About band, footer                  |
| deep    | `deep`        | `#0d5a47` | `panel-deep`: featured card               |
| main    | `green`       | `#039d6e` | buttons, icons                            |
| light   | `green-light` | `#81cfb7` | marker and underlines                     |
| touch   | `gold`        | `#e0a13a` | small bars, blobs, one heart. Never text. |
| figures | `gold-ink`    | `#a8650f` | numbers inside text (4.6:1 on white)      |
| page    | `page`        | `#f8f7f3` | page background; cards stay white on it   |

Type: Cairo everywhere. Section headings use the `eyebrow`, `section-title` and `section-text` utilities, so every section looks the same.

Hero: dark green, over a grey field photo (`hero.backdrop`, `public/images/field/aid-ruins-backdrop.webp`) shaded by `bg-forest/90`. Beside the words, one rounded photo with a thin gold frame set off behind it (`src/pages/home/sections/Slider.tsx`). Photos crossfade every 5.5 seconds, with no pause button: under the photo sit the caption and short story bars, one per photo, and the current bar fills in gold while it waits. It holds on hover, focus or off screen. Buttons use the `gold` and `ghost` variants of `Button`.

About: a dark green band (`bg-forest`) laid straight over the section before it (`band` in `globals.css`: no rounded top, no shadow). The house stands in a light card with fine green rain and two pale hills, only the tree above it, its shadow on the card. Once in view, the house and its shadow rise gently into place.

Impact: light, like the rest: a white card with one sentence and the figures inside it, beside the olive sapling.

Vision: a collage of field photos (`public/images/field/field-collage.webp`), generated from the site's photos, with the logo on the vests. Its background was shifted to the section's stone colour, so it needs no frame.

Sections: after the hero, each one is laid over the one before like a sheet (`sheet` in `globals.css`): rounded top, soft shadow cast up. About and Vision, around the dark band, use `band` instead, with a straight edge. Backgrounds alternate `page` and `stone`. `section-y` already adds the room the next section covers.

Gradients: only the footer has one; green panels are nearly flat (`panel-deep`).

Header: floating bar; a pale green pill slides under the hovered or active link.

Drawings: `src/components/brand/Illustrations.tsx`: rain drops with hearts on strings, and rain on the Ghaith hand (traced from the logo) with a sapling in its palm. Faint, colour from `text-*`. Use them only behind something (a card, a panel), never on their own.

Campaign cards: the liquid and the progress bar change colour with the level (`levelColor` in `src/lib/campaign.ts`), from red-orange to amber to green. Card text is neutral (`charcoal`, `gray`), not green. The row scrolls with arrows on its edges and dots below.

## Rules

- Pages and sections get their data as props. No fetching inside pages.
- Styling is Tailwind only; tokens live in `@theme` in `src/styles/globals.css`.
- Motion is CSS first. Respect reduced motion.
- Comments in English, short.
