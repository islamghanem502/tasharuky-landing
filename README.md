# Gayth Alkhayre UI

Front end of the Gayth Alkhayre (غيث الخير) website. Arabic, right to left.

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
  main.tsx           entry point
  types/content.ts   content types
  data/              mock content (site.ts, home.ts)
  pages/<page>/      one folder per page, sections in <page>/sections/
  components/        layout/, brand/, shared/
  hooks/             in-view, count-up, active section, reduced motion
  lib/               cn(), formatting, torn paper edges
  styles/globals.css design tokens and utilities
public/images/       brand, about, field, projects, partners, textures
```

## Rules

- Pages and sections get their data as props. No fetching inside pages.
- Styling is Tailwind only; tokens live in `@theme` in `src/styles/globals.css`.
- Motion is CSS first. Respect reduced motion.
- Comments in English, short.
