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
- Three colours: blue background, white text, gold for the main button and small touches.
- No gradients. Light in the pictures comes from the top left: shadows fall down and to the right.
- Fonts: Shamel Family Sans, Book and Bold (`public/fonts/`), for Arabic and digits. Alexandria for Latin letters and the English page.
- Respect reduced motion.
- Comments in English, short.

## Pictures

| File                                | Size        | Notes                                                    |
| ----------------------------------- | ----------- | -------------------------------------------------------- |
| `public/images/hero/gift.webp`      | 2202 x 1542 | Transparent, with its shadows, and the logo on the card. |
| `public/images/hero/gift-1000.webp` | 1000 x 700  | Same picture, for phones.                                |

## Before launch

- Menu items and buttons have no address yet: add `href` in `src/data`.
- Shamel came with the licence of another organization: confirm one that covers this site.
- Set the final domain in `index.html` and `en/index.html`, remove `noindex`, and open `public/robots.txt`.

## /old

`/old` shows the earlier Athar site, for comparison only. `public/old/` is its build, made from `archive/athar-final` with the base `/old/`. Do not edit it by hand, and leave it out when this code goes to another repository, with its rules in `vercel.json`.

Earlier designs are kept in branches: `archive/athar-final`, `archive/gayth-alkhayre`, `archive/creative-design` and others.
