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
- Colours: night blue and warm white backgrounds, gold for the window and the main button, red for the envelopes.
- No gradients. Light in the pictures comes from the top left: shadows fall down and to the right.
- Fonts: Shamel Family Sans, Book and Bold (`public/fonts/`), for Arabic and digits. Alexandria for Latin letters and the English page.
- Respect reduced motion.
- Comments in English, short.

## Pictures

| File                                 | Size                 | Notes                                                                                                              |
| ------------------------------------ | -------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `public/images/hero/eidiya.webp`     | 1416 x 1821          | Transparent, with its shadows and the logo on the envelope. The wall has the colour `night`: change both together. |
| `public/images/hero/eidiya-720.webp` | 720 x 926            | Same picture, for phones.                                                                                          |
| `public/images/window/*.webp`        | 824 x 728, 248 x 649 | Frame and shutters of the campaign cards, cut from the hero picture.                                               |
| `public/images/campaigns/*.webp`     | 640 x 720            | One photo per campaign. The ones here are temporary.                                                               |

## Before launch

- Campaigns: real texts, sums and photos (`src/data`).
- Eidiya section: the real amounts and what each one brings (`src/data`), and the payment through its `onGive` prop.
- Menu items and buttons have no address yet: add `href` in `src/data`.
- Shamel came with the licence of another organization: confirm one that covers this site.
- Set the final domain in `index.html` and `en/index.html`, remove `noindex`, and open `public/robots.txt`.

## /old

`/old` shows the earlier Athar site, for comparison only. `public/old/` is its build, made from `archive/athar-final` with the base `/old/`. Do not edit it by hand, and leave it out when this code goes to another repository, with its rules in `vercel.json`.

Earlier designs are kept in branches: `archive/athar-final`, `archive/gayth-alkhayre`, `archive/creative-design` and others.
