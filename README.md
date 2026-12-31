# Tasharuky For Eid

Landing page of Tasharuky's Eid al-Fitr campaign, in Arabic (RTL, `/`) and English (`/en/`).

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build to dist/ and prerender both languages
npm run lint
```

## Structure

```
src/
  App.tsx            picks the content of the language and passes it down
  main.tsx           entry point
  prerender.tsx      the page as HTML, at build time
  components/        brand, layout and shared pieces
  data/{ar,en}/      page content
  i18n/              UI labels and current language
  pages/home/        the page and its sections
  styles/globals.css design tokens and base styles
  types/content.ts   shapes of the content
```

## Rules

- Sections get their data as props, in the shapes of `types/content.ts`. No fetching inside sections.
- Styling is Tailwind; tokens live in `@theme` in `src/styles/globals.css`.
- Four colours: cream page, green for titles and the main button, yellow for small touches (never text), dark ink for text.
- No gradients. Light in the pictures comes from the top left: shadows fall down and to the right.
- Fonts: Shamel Family Sans, Book and Bold (`public/fonts/`), for Arabic and digits. Alexandria for Latin letters and the English page.
- Respect reduced motion.
- Comments in English, short.

## Pictures

| File                                 | Size        | Notes                                                                                                                                   |
| ------------------------------------ | ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `public/images/hero/eidiya.webp`     | 1055 x 1367 | Transparent, with its shadows and the logo on the envelope. The broken wall has no paint around it, so it reads as part of the page.    |
| `public/images/hero/eidiya-720.webp` | 720 x 933   | Same picture, for phones.                                                                                                               |
| `public/images/campaigns/*.webp`     | 840 x 560   | One photo per campaign, temporary. Keep faces away from the lower corners: the progress heart sits on one of them.                      |
| `public/images/last-call/wall.webp`  | 1600 x 1120 | Transparent, with its floor shadow. The drawing of `ChalkEid.tsx` is placed on its grid: a new picture needs the drawing moved with it. |
| `public/images/last-call/chalk.webp` | 256 x 256   | Grain of the chalk, a tile that repeats.                                                                                                |

## Before launch

- Campaigns: real texts, sums and photos (`src/data`).
- First day of Eid (`lastCall.eid` in `src/data`): the expected date is 9 March 2027, to be confirmed.
- Payment: the giving buttons have no address yet.
- Menu items and buttons have no address yet: add `href` in `src/data`.
- Shamel came with the licence of another organization: confirm one that covers this site.
- Set the final domain in `index.html` and `en/index.html`, remove `noindex`, and open `public/robots.txt`.

## /old

`/old` shows the earlier Athar site, for comparison only. `public/old/` is its build, made from `archive/athar-final` with the base `/old/`. Do not edit it by hand, and leave it out when this code goes to another repository, with its rules in `vercel.json`.

Earlier designs are kept in branches: `archive/athar-final`, `archive/gayth-alkhayre`, `archive/creative-design` and others.
