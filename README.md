# Athar UI

Front end of the Humanitarian Impact Organization (منظمة أثر الإنسانية) website, in Arabic (RTL) and English.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check and build to dist/
npm run lint
npm run test       # Vitest
```

## Structure

```
src/
  App.tsx            routes; passes data to the pages
  main.tsx           entry point
  prerender.tsx      home page as HTML, at build time
  types/             content.ts (page content), api.ts (backend contract)
  data/              content per language: ar/, en/; page titles in meta.ts
  services/          backend calls: createDonation, sendContact
  i18n/              UI labels per language, useLocale()
  pages/<page>/      one folder per page; the home sections are in home/sections/
  components/        layout/, brand/, campaign/, form/, shared/
  hooks/             usePaths, usePageMeta, useInView, ...
  lib/               helpers without UI: campaign sums, checkout, formats, cn()
  styles/globals.css design tokens and utilities
scripts/             pages.mjs (HTML of each page), og-cards.mjs (share cards), prerender.mjs (home page)
public/images/       photos, one folder per section
```

## Pages

| Address                     | Page                                       |
| --------------------------- | ------------------------------------------ |
| `/`                         | home                                       |
| `/campaigns`                | all campaigns (`?field=`, `?q=`, `?sort=`) |
| `/campaigns/:id`            | one campaign                               |
| `/campaigns/:id/contribute` | checkout (`?amount=`, `?frequency=`)       |
| `/stories`, `/stories/:id`  | completed campaigns                        |
| `/sectors`                  | fields of work                             |
| `/how-it-works`             | steps, commitments, questions              |
| `/news`, `/news/:id`        | news                                       |
| `/videos`                   | videos                                     |
| `/join`                     | volunteer, share, partner                  |
| `/contact`                  | contact form (`?topic=`)                   |
| `/policies/:slug`           | refund, privacy, terms, aml                |
| anything else               | 404                                        |

English pages have the same addresses under `/en`.

- Every page has its own HTML file, so shared links show its title, text and photo. `scripts/pages.mjs` writes these files from `data/` before `dev` and `build`; git ignores them.
- The same script updates `vercel.json` and `public/sitemap.xml`. Commit both when they change.
- A new campaign, story or news post is one entry in `data/ar` and one in `data/en`, with the same `id`, and its photo in `public/images/`.
- A campaign that moves to `stories.ts` keeps its `id`: its old link leads to the story.

## Backend

Pages never fetch. They get data and actions as props from `App.tsx`:

| Prop                                 | Shape                                            | Today                                |
| ------------------------------------ | ------------------------------------------------ | ------------------------------------ |
| `site`, `page`, `content`, `list`... | `types/content.ts`                               | static files in `data/`              |
| `onDonate`                           | `DonationRequest` -> `DonationResult` (`api.ts`) | `services/donations.ts`, mock result |
| `onSend`                             | `ContactRequest` -> `ContactResult` (`api.ts`)   | `services/contact.ts`, mock result   |

- **Forms:** set `VITE_API_URL` and they post to `/donations` and `/contact`. Until then nothing is sent and **no payment is taken**.
- **Payment:** the backend answers `paid`, `redirect` (with the URL of the payment page) or `failed`.
- **Content:** return the shapes of `types/content.ts` from the API and pass them in `App.tsx` in place of `content[locale]`. No page or component changes.
- `scripts/pages.mjs` reads the same content at build time, for the HTML files and the sitemap.

## Languages

`/` uses `index.html` and `data/ar/`; `/en/` uses `en/index.html` and `data/en/`. Keep ids, order and links the same in both. Use logical classes (`ms-`, `ps-`, `start-`, `end-`), and `ltr:` or `rtl:` only where they are not enough.

## Identity

From the brand guide. Tokens are in `src/styles/globals.css`.

| Token      | Value     | Use                                            |
| ---------- | --------- | ---------------------------------------------- |
| `crimson`  | `#ac1f47` | main colour, and what is selected              |
| `blue`     | `#024d81` | logo; first part of the titles; campaign names |
| `gold`     | `#f3b120` | main buttons; never text on light              |
| `ivory`    | `#faf6ee` | quiet sections, text on dark                   |
| `page`     | `#fcfcf8` | page background                                |
| `charcoal` | `#414042` | body text                                      |

- **Logo** (`components/brand/Logo`): never mirrored or recoloured.
- **Corners** (`o-corners-26`, `o-corners-full`): the curve of the O in the logo.
- **Progress** (`PrintGauge`): the seven ridges of the logo, one for every seventh of the goal.
- **Fonts:** Shamel Family Sans, Book and Bold (`public/fonts/`), for Arabic and digits. Alexandria for Latin letters and the English pages. Shamel is licensed to the organization: do not reuse the files elsewhere.

## Photos

All in `public/images/`. To replace one, add the new file and change its path in `data/ar/` and `data/en/`. Use a new name: browsers keep images for a week.

| Folder                   | Size                                                                                                                                               |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `hero/`                  | square, at least 1000 px. The first one is also preloaded in `index.html` and `en/index.html`. `print.webp` drives the animation: keep it lossless |
| `about/`                 | on plain white, 1240 x 980                                                                                                                         |
| `promise/`               | first one square, second one 4:5 with an empty top left corner                                                                                     |
| `campaigns/`, `stories/` | 3:2, at least 840 px wide; cards crop them to 5:3                                                                                                  |
| `news/`                  | 3:2, 1200 px wide                                                                                                                                  |
| `videos/`                | 16:9, 960 px wide                                                                                                                                  |
| `brand/`                 | icons, and `og.jpg` (1200 x 630) for shared links                                                                                                  |

## Before launch

- Replace the sample campaigns, stories, news and videos, and the AI pictures of the home page.
- Replace the placeholders in `data/*/site.ts` (contact details, registration number, social links).
- Have the texts and policies confirmed by the organization.
- Set `VITE_API_URL` and test a real payment.
- Set the final domain in `index.html`, `en/index.html` and `ORIGIN` in `scripts/pages.mjs`, remove `noindex` in all three, and open `public/robots.txt`.

## Rules

- Pages and sections get their data as props. No fetching inside pages.
- Styling is Tailwind only; tokens live in `@theme` in `src/styles/globals.css`.
- Motion is CSS first. Respect reduced motion.
- Wording: `ساهم` / `اترك أثرك` (contribute, leave your mark), never `تبرع` or "donate".
- Comments in English, short.
