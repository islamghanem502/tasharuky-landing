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
  App.tsx            routes; the only file that imports data
  main.tsx           entry point
  types/content.ts   content shapes
  data/              mock content (site.ts, home.ts), replaced by the API later
  pages/<page>/      one folder per page; its sections in <page>/sections/
  components/        layout/ (navbar, footer), shared/ (used by several sections), ui/ (shadcn)
  lib/               cn(), formatting
  styles/globals.css design tokens (@theme) and shared utilities
public/images/       brand, field, projects, partners
```

## Rules

- Pages and sections get their data as props. No fetching inside pages.
- Styling is Tailwind only; tokens live in `@theme` in `src/styles/globals.css`.
- Motion is CSS first; `motion` only where CSS can't do it. Respect reduced motion.
- Comments in English, short.
