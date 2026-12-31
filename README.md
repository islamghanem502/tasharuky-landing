# Tasharuky For Eid

Landing page of Tasharuky's Eid al-Fitr campaign, in Arabic (RTL, `/`) and English (`/en`).

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4 · React Router

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build to dist/ and prerender every page in both languages
npm run lint
npm run images     # light copies of the pictures, after changing one
```

## Structure

```
src/
  main.tsx           entry point: picks the language from the address
  App.tsx            routes; passes the data down to the pages
  prerender.tsx      the pages as HTML, at build time
  components/        brand, layout, campaign, form and shared pieces
  data/{ar,en}/      content of the site, home, other pages and policies
  hooks/  lib/       small helpers
  i18n/              UI labels and current language
  pages/             one folder per page; home has its sections
  services/gifts.ts  starts the payment
  styles/globals.css design tokens and base styles
  types/             shapes of the content (content.ts) and of the API (api.ts)
```

## Pages

| Path                                 | Page                                          |
| ------------------------------------ | --------------------------------------------- |
| `/`                                  | Home                                          |
| `/p/:id`                             | A campaign, with its giving box at `#support` |
| `/thanks?campaign=ID&amount=AMOUNT`  | After the payment                             |
| `/about` `/contact`                  | About us, contact                             |
| `/privacy` `/terms` `/refund-policy` | Policies, the same text as tasharuky.org      |

English pages have the same paths after `/en`. `/projects` goes to the campaigns.

## Backend

Set `VITE_API_URL` to send gifts to the API: the request and its answers are in `types/api.ts`. Without it nothing is charged, but the giver still reaches the thanks page: do not open the site to the public before it is set.
To load content from the API, pass it to the pages in `App.tsx` in the shapes of `types/content.ts`. A photo with only `src` works too.

## Rules

- Sections get their data as props, in the shapes of `types/content.ts`. No fetching inside sections.
- Styling is Tailwind; tokens live in `@theme` in `src/styles/globals.css`.
- Few colours: white page and light gray sections, green for titles and the main button, yellow for small touches (never text), dark ink for text.
- No gradients. Shadows fall down and to the right; the wall of the last call has an even one under it.
- Fonts: Shamel Family Sans, Book and Bold (`public/fonts/`), for Arabic and digits. Alexandria for Latin letters and the English page.
- Motion is light: `transform` and `opacity`, it runs a few times then stops, and only while on screen. Respect reduced motion.
- Comments in English, short.

## Pictures

`npm run images` makes AVIF and WebP copies of each picture in the widths of `scripts/images.mjs`, and `Picture.tsx` lets the browser take the lightest one. Write the same widths in `src/data`. Browsers keep pictures for a week, so give a changed picture a new name.

| File                                       | Size        | Notes                                                                                                                                                         |
| ------------------------------------------ | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/images/hero/together.webp`         | 1350 x 1130 | Transparent, with its shadows and the logo on the envelope. The curve of `LightCable.tsx` is placed on its grid: a new picture needs the curve moved with it. |
| `public/images/campaigns/*.webp`           | 840 x 560   | One photo per campaign, temporary. Keep faces away from the lower corners: the progress heart sits on one of them.                                            |
| `public/images/last-call/broken-wall.webp` | 1500 x 1150 | Transparent, with its floor shadow. The drawing of `ChalkEid.tsx` is placed on its grid: a new picture needs the drawing moved with it.                       |
| `public/images/last-call/chalk.webp`       | 256 x 256   | Grain of the chalk, a tile that repeats.                                                                                                                      |
| `public/images/og/*.jpg`                   | 1200 x 630  | Share card of each campaign, named by its id.                                                                                                                 |

## Before launch

- Campaigns: real texts, sums and photos (`src/data`).
- First day of Eid (`lastCall.eid` in `src/data`): the expected date is 9 March 2027, to be confirmed.
- Payment: connect the API (see Backend).
- Ready amounts, what each one brings and the campaign stories are samples (`gifts`, `story` in `src/data`).
- Policies: confirm that they cover the domain of this site.
- Shamel came with the licence of another organization: confirm one that covers this site.
- Set the final domain in `src/lib/site.ts`, remove `noindex` from `index.html` and `en/index.html`, and open `public/robots.txt`.

## /old

`/old` shows the earlier Athar site, for comparison only. `public/old/` is its build, made from `archive/athar-final` with the base `/old/`. Do not edit it by hand, and leave it out when this code goes to another repository, with its rules in `vercel.json`.

Earlier designs are kept in branches: `archive/athar-final`, `archive/gayth-alkhayre`, `archive/creative-design` and others.
