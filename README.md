# Gayth Alkhayre UI

Front end of the Gayth Alkhayre (غيث الخير) website, in Arabic (right to left) and English.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, then build to dist/
npm run lint
npm run test       # Vitest: amounts, checkout form, content in both languages
npm run seo        # regenerate page shells, sitemap, rewrites, manifest (the build does it too)
```

## Structure

```
src/
  App.tsx            routes; passes data (and the donation function) to pages
  main.tsx           entry point; reads the language from <html lang>
  types/             content.ts (page content) and api.ts (backend contract)
  data/              mock content per language: ar/, en/ (site, home, campaigns, sectors, how-it-works, policies)
  i18n/              UI labels per language, useLocale()
  services/          backend calls: donations.ts, http.ts (mock until VITE_API_URL is set)
  pages/<page>/      one folder per page, sections in <page>/sections/
  components/        layout/, brand/, campaign/, form/, shared/
  hooks/             paths, page meta, in-view, count-up, active section, reduced motion
  lib/               cn(), formatting, campaign maths, donation rules, countries
  styles/globals.css design tokens and utilities
public/images/       brand, about, field, projects (cover of each campaign)
```

## Pages

| Route (`/en/` for English)  | Page                | Data                                 |
| --------------------------- | ------------------- | ------------------------------------ |
| `/`                         | Home                | `home`, `campaigns`                  |
| `/campaigns`                | All campaigns       | `campaignsPage`, `campaigns`         |
| `/campaigns/:id`            | Campaign            | `campaigns`, `campaignDetails[id]`   |
| `/campaigns/:id/contribute` | Checkout and thanks | `campaigns`, `createDonation` (prop) |
| `/sectors`                  | Sectors             | `sectors`                            |
| `/how-it-works`             | How it works        | `howItWorks`                         |
| `/stories`, `/stories/:id`  | Success stories     | `storiesPage`, `stories`             |
| `/news`, `/news/:id`        | News, one story     | `newsPage`, `news`                   |
| `/videos`                   | Field videos        | `videos`                             |
| `/join`                     | Ways to take part   | `join`, `contact.topics`             |
| `/contact`                  | Contact form        | `contact`, `sendContact` (prop)      |
| `/policies/:slug`           | Policy              | `policies`                           |

- Pages with their own HTML (own title, share card, breadcrumb data) are listed in `scripts/pages.mjs`; the rest (campaign, story, news and policy pages) share `index.html` and set their title with `usePageMeta`. **A new page with its own HTML:** add it to `pages` in `scripts/pages.mjs` (titles and descriptions in both languages) and to `pages` in `vite.config.ts`, then run `npm run seo`. The script writes both HTML shells (and one per campaign, story, news post and policy, from the data, with that page's own title and a 1200x630 share card in `public/og/`; these are not committed), `public/sitemap.xml` (static pages plus every campaign, story, news and policy page), the rewrites and headers in `vercel.json`, and `public/manifest.webmanifest`. Set the final domain in `ORIGIN` there at launch.
- SEO beyond that: JSON-LD for the association (home HTML), breadcrumbs (every shell), `NewsArticle` (news pages), `VideoObject` (videos) and `FAQPage` (how it works); `robots.txt` keeps the checkout out of search and the checkout sets `noindex`; every page has a skip link and a `<main id="main">`.
- Add a policy: one entry in `data/ar/policies.ts` and `data/en/policies.ts`, one link in `policies` of `site.ts`.
- **Navigation does not reload the site.** Links to our own pages use `components/shared/Link` (a router link; other addresses stay plain links), `Button` with `href` does too. The page files are fetched once the browser is idle (`pages/loaders.ts`), `ScrollManager` scrolls to the top, to a `#section`, or back to the old spot on Back. Every page sets its title, description and canonical address with `usePageMeta` / `useStaticMeta` (titles in `data/meta.ts`), since the HTML only carries them for the page it was opened on.
- **Phone menu** (`components/layout/MobileMenu.tsx`): groups with `lead: true` in the nav data ("Our work") are listed first as plain links, so Campaigns is one tap away; other groups fold open. The page behind is dimmed and does not scroll, a tap outside or Escape closes it, and it closes when the window grows to desktop width.
- Nav entries in `site.ts` are a link, or a group with `children`. `href` is `#section` (home) or a page path without the language (`/sectors`).

## Backend

The checkout calls `createDonation` (`src/services/donations.ts`) and the contact form `sendContact` (`src/services/contact.ts`), both passed down as props. Shapes are in `src/types/api.ts`.

- No API yet: it answers with a mock `paid` result.
- With the API: set `VITE_API_URL` and it posts `DonationRequest` to `POST {VITE_API_URL}/donations`, expecting a `DonationResult` (`paid`, `redirect` to the gateway, or `failed`). The contact form posts `ContactRequest` to `POST {VITE_API_URL}/contact`.
- Campaigns, details, sectors and policies are still files in `src/data/`. Moving them to the API means filling the same types in `App.tsx`; no page changes.
- Rules for amounts (`MIN_DONATION`, presets) are in `src/lib/donation.ts`.

## Languages

Each language is its own HTML page, so search engines and link previews get the right language:

| URL    | Page            | Content    |
| ------ | --------------- | ---------- |
| `/`    | `index.html`    | `data/ar/` |
| `/en/` | `en/index.html` | `data/en/` |

- Page text lives in `src/data/<lang>/`; keep numbers, images and links the same in both.
- Short UI labels (buttons, aria labels) live in `src/i18n/strings.ts`.
- Use logical classes (`ms-`, `ps-`, `start-`, `end-`) so the layout flips by itself. Where it can't, add an `ltr:` class.
- `en:` styles the English page only (line height, a few type sizes).

## Colors and type

Two greens from the dark green `#013c2a`, a gold touch, on a soft warm white (tokens in `globals.css`):

| Role    | Token         | Value     | Use                                       |
| ------- | ------------- | --------- | ----------------------------------------- |
| text    | `ink`         | `#1d1f22` | all text (black, not green)               |
| dark    | `forest`      | `#013c2a` | hero, About band, footer                  |
| deep    | `deep`        | `#0d5a47` | `panel-deep`: featured card               |
| main    | `green`       | `#039d6e` | buttons, icons                            |
| light   | `green-light` | `#81cfb7` | marker and underlines                     |
| touch   | `gold`        | `#e0a13a` | small bars, blobs, one heart. Never text. |
| figures | `gold-ink`    | `#a8650f` | numbers inside text (4.6:1 on white)      |
| page    | `page`        | `#fdfcfb` | page background; cards stay white on it   |

Type: Cairo everywhere. Section headings use the `eyebrow`, `section-title` and `section-text` utilities, so every section looks the same.

Hero: dark green, over a grey field photo (`hero.backdrop`, `public/images/field/aid-ruins-backdrop.webp`) shaded by `bg-forest/90`. Beside the words, one rounded photo with a thin gold frame set off behind it (`src/pages/home/sections/Slider.tsx`). Photos crossfade every 5.5 seconds, with no pause button: under the photo sit the caption and short story bars, one per photo, and the current bar fills in gold while it waits. It holds on hover, focus or off screen. Buttons use the `gold` and `ghost` variants of `Button`.

About: a dark green band (`bg-forest`) laid straight over the section before it (`band` in `globals.css`: no rounded top, no shadow). The house stands in a light card with fine green rain and two pale hills, only the tree above it, its shadow on the card. Once in view, the house and its shadow rise gently into place.

Impact: light, like the rest: a white card with one sentence and the figures inside it, beside the olive sapling.

Vision: a collage of field photos (`public/images/field/field-collage.webp`), generated from the site's photos, with the logo on the vests. Its background was shifted to the section's stone colour, so it needs no frame.

Sections: after the hero, each one is laid over the one before like a sheet (`sheet` in `globals.css`): rounded top, soft shadow cast up. About and Vision, around the dark band, use `band` instead, with a straight edge. Backgrounds alternate `page` and `stone`. `section-y` already adds the room the next section covers.

Gradients: only the footer has one; green panels are nearly flat (`panel-deep`).

Header: floating bar; a pale green pill slides under the hovered or active link.

Drawings: `src/components/brand/Illustrations.tsx`: rain drops with hearts on strings, and rain on the Ghaith hand (traced from the logo) with a sapling in its palm. Faint, colour from `text-*`. Use them only behind something (a card, a panel), never on their own.

Campaign cards: the liquid and the progress bar change colour with the level (`levelColor` in `src/lib/campaign.ts`), from red-orange to amber to green. Card text is neutral (`charcoal`, `gray`), not green. The row scrolls with arrows on its edges and dots below.

## Rules

- Pages and sections get their data as props. No fetching inside pages.
- Styling is Tailwind only; tokens live in `@theme` in `src/styles/globals.css`.
- Motion is CSS first. Respect reduced motion.
- Comments in English, short.
- Wording: contributions are `ساهم` / `ادعم` (contribute, support), never `تبرع`.
- Campaign figures (raised, target, dates) are a snapshot of the giving platform; update them by hand until the API feeds them.
