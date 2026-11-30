# Tasharuky landing

Landing page and login / sign up for Tasharuky, built with React + Vite. Arabic, right to left.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```

## Folders

```
src/
  App.jsx            pages and their addresses (/, /login, /register)
  main.jsx           entry point
  pages/
    Home.jsx         the landing: sections in order
    Auth/            login and sign up (one page, two tabs)
  styles/
    tokens.css       colours, font, spacing (start here to change the look)
    base.css         reset, .container, .section
  data/
    site.js          links, stats, steps, footer
    campaigns.js     the campaigns list
  components/        small parts used by more than one section
  sections/          one folder per section (Hero, Stats, Campaigns, HowItWorks, About, FinalCta)
  hooks/             useInView, useRail (the campaigns row), useActiveSection (navbar)
  lib/               format (money, numbers), donate, auth
public/              images (hero, campaigns, about, brand)
```

## Common edits

- **Text, links, numbers:** `src/data/`
- **Colours and spacing:** `src/styles/tokens.css`
- **Countries on the map:** `countries` in `src/data/site.js` (the map grid is in `src/sections/About/worldMap.js`)
- **Add a campaign:** add a line in `src/data/campaigns.js` and its photo in `public/campaigns/`
- **Connect donations:** `src/lib/donate.js` (every donate button calls it)
- **Connect login / sign up:** `src/lib/auth.js`
- **Add a section:** create `src/sections/Name/Name.jsx` + `Name.module.css`, then add it to `src/pages/Home.jsx`
- **Add a page:** create it in `src/pages/`, then add its address in `App.jsx`

`vercel.json` sends every address to `index.html`, so `/login` also works on refresh.

Styles are CSS Modules: each component has its own `.module.css` next to it.

Shared classes in `src/styles/base.css`:

- `.container` page width; `.container.wide` for rows of cards
- `.section` the same space above and below every section
- `.sheet` a section that rises over the one before it with rounded top corners (give it a background)
