# Tasharuky landing

One-page landing for Tasharuky, built with React + Vite. Arabic, right to left.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```

## Folders

```
src/
  App.jsx            the page: sections in order
  main.jsx           entry point
  styles/
    tokens.css       colours, font, spacing (start here to change the look)
    base.css         reset, .container, .section
  data/
    site.js          links, stats, steps, footer
    campaigns.js     the campaigns list
  components/        small parts used by more than one section
  sections/          one folder per section (Hero, Stats, Campaigns, HowItWorks, About, FinalCta)
  hooks/             useInView
  lib/               format (money, numbers), donate
public/              images (hero, campaigns, about, brand)
```

## Common edits

- **Text, links, numbers:** `src/data/`
- **Colours and spacing:** `src/styles/tokens.css`
- **Add a campaign:** add a line in `src/data/campaigns.js` and its photo in `public/campaigns/`
- **Connect donations:** `src/lib/donate.js` (every donate button calls it)
- **Add a section:** create `src/sections/Name/Name.jsx` + `Name.module.css`, then add it to `App.jsx`

Styles are CSS Modules: each component has its own `.module.css` next to it.
