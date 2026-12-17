# Tasharuky landing

Landing page, projects page and login / sign-up for Tasharuky. Arabic, right to left.

**Stack:** React 19 · Vite · Tailwind CSS 4 · GSAP · React Router

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run lint
```

## Pages

| Route       | File                     |
| ----------- | ------------------------ |
| `/`         | `src/pages/Home.jsx`     |
| `/projects` | `src/pages/Projects.jsx` |
| `/login`, `/register` | `src/pages/Auth/` |
| `/old`      | first design, static build in `public/old/` |

## Structure

```
src/
  App.jsx          routes
  main.jsx         entry point
  styles/app.css   design tokens (colours, fonts, breakpoints) and shared utilities
  data/
    site.js        nav, stats, steps, footer links
    projects.js    projects list, landing row (featured) and sectors
  lib/             gsap setup, formatting, donate, auth
  hooks/           useRail (card row), useActiveSection (navbar)
  components/      shared UI: Button, Navbar, Footer, ProjectCard, Dropdown…
  sections/        landing sections, one folder each, with their own helpers
  pages/           one file or folder per page
public/            images (brand, hero, projects) and the old design
```

## Common edits

- **Text, links, numbers:** `src/data/site.js`
- **Projects:** `src/data/projects.js` (covers in `public/projects/all/`)
- **Colours, fonts, breakpoints:** the `@theme` block in `src/styles/app.css`
- **Donations:** `src/lib/donate.js` (every donate button calls it)
- **Login / sign up:** `src/lib/auth.js`
- **New section:** add `src/sections/Name/Name.jsx`, then place it in `src/pages/Home.jsx`
- **New page:** add it to `src/pages/`, then its route in `src/App.jsx`

## Notes

- Styling is Tailwind classes only. Shared utilities: `wrap`, `wrap-wide`, `section-y`, `sheet`, `tatreez`, `no-scrollbar`.
- Animations use GSAP through `src/lib/gsap.js` and respect reduced motion.
- `vercel.json` sends every route to `index.html`, and `/old` to the old design.
