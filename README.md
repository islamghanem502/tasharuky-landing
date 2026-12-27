# Athar UI

Front end of the Humanitarian Impact Organization (منظمة أثر الإنسانية) website, in Arabic (right to left) and English.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # write the page shells, type-check, build to dist/, then write the home page into its HTML
npm run pages      # only the page shells, sitemap, vercel.json and share cards (scripts/pages.mjs)
npm run lint
npm run test       # Vitest: both languages match, links, photos, page titles, sums, checkout, services
```

This repo is for previews on Vercel. The previous project (Gayth Alkhayre) is on `archive/gayth-alkhayre`.

The site also serves the earlier landing (Gayth Alkhayre) at `/old`, to compare the two: `public/old` is its built home page, from `archive/gayth-alkhayre` with `/old/` as the base. Search engines are told to skip it.

## Structure

```
src/
  App.tsx            routes; passes data to pages
  main.tsx           entry point; reads the language from <html lang>
  prerender.tsx      the home page as HTML, at build time: same tree as main.tsx, so nothing may read window while rendering
  types/             content.ts (content), api.ts (what the backend sends and receives)
  data/              content per language, one file per page: ar/, en/; page titles in meta.ts
  services/          calls to the backend: createDonation, sendContact
  i18n/              UI labels per language, useLocale()
  pages/<page>/      one folder per page, sections in <page>/sections/
  components/        layout/, brand/, campaign/, form/, shared/
  hooks/             paths, page meta, in-view, active section
  lib/               cn(), formats, campaign sums, amounts, checkout form, WebGL helpers
  styles/globals.css design tokens and utilities
scripts/             pages.mjs (one HTML file per page), og-cards.mjs (share cards), prerender.mjs (home page)
public/images/       brand/ (icons, share card), hero/, about/, campaigns/, stories/, news/, videos/
```

## Pages

| Address                     | Page                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------ |
| `/`                         | home                                                                                 |
| `/campaigns`                | all campaigns: filter by field (`?field=`), search (`?q=`), sort                     |
| `/campaigns/:id`            | one campaign: story, what a gift does, video, and the box where the amount is picked |
| `/campaigns/:id/contribute` | checkout (`?amount=`, `?frequency=`); not in search or the sitemap                   |
| `/stories`, `/stories/:id`  | completed campaigns: a heart and "thank you" in place of the print, on a light page  |
| `/sectors`                  | fields of work                                                                       |
| `/how-it-works`             | steps, commitments, questions                                                        |
| `/news`, `/news/:id`        | news                                                                                 |
| `/videos`                   | videos; YouTube loads only after a press                                             |
| `/join`                     | volunteer, spread the word, partner; leads to the contact form with a topic          |
| `/contact`                  | contact form (`?topic=`)                                                             |
| `/policies/:slug`           | refund, privacy, terms, aml                                                          |

- "About us" is a section of the home page (`/#about`).
- Each page has its own HTML with its title, description and share card. `scripts/pages.mjs` writes them from `data/` before every build and is the one source of `vercel.json` and `sitemap.xml`; commit both when they change. The folders it writes at the root (`campaigns/`, `news/`, `en/...`) and `public/og/` are not committed.
- A new campaign, story or news item is one entry in `data/ar` and `data/en`, with the same id, and its photo in `public/images/`.
- Every page but the home page loads on its own, and is fetched ahead once the browser is idle.
- **Trial content:** the campaigns, stories, news, videos and policies come from the earlier project and only test the design. The end dates are made up, the photos are parts of its photos, and the YouTube videos are its own.

## Backend

Nothing is sent anywhere yet: without `VITE_API_URL`, `services/` answers by itself, so the checkout shows its thanks with an invented reference and the contact form its reply, and **no payment is taken**. With `VITE_API_URL` set, the same functions post to `/donations` and `/contact` (types in `types/api.ts`). A donation may answer with `redirectUrl`, the payment page.

## Languages

`/` is `index.html` with `data/ar/`, `/en/` is `en/index.html` with `data/en/`. Keep ids, order and links the same in both (tested). The header's button to give is `site.give`; `short` is its label on phones. Use logical classes (`ms-`, `ps-`, `start-`, `end-`); where they can't flip the layout, add an `ltr:` class. The hero has two variants of its own in `globals.css`: `side:` (room for words and picture side by side) and `tight:` (two buttons in a narrow column).

## Identity

From the brand guide. The symbol is a fingerprint (human dignity) inside the letter O of Organization.

| Token       | Value     | Meaning                        | Use                            |
| ----------- | --------- | ------------------------------ | ------------------------------ |
| `crimson`   | `#ac1f47` | development and sustainability | hero, headings, what is chosen |
| `blue`      | `#024d81` | responsibility and integration | the logo only                  |
| `charcoal`  | `#414042` | balance and neutrality         | body text                      |
| `gold`      | `#f3b120` | hope and optimism              | main button; never light text  |
| `turquoise` | `#009bdf` | vitality and renewal           | small touches (not used yet)   |
| `ivory`     | `#faf6ee` | warmth and simplicity          | quiet sections, print on dark  |
| `page`      | `#fcfcf8` | clarity and transparency       | page background                |

- **Logo** (`components/brand/Logo`): the official lockup, traced from the guide. Never mirrored or recoloured: crimson and blue on light, one ivory on dark.
- **Large print** (`LargePrint`): always bleeds off a bottom corner, as in the guide.
- **Heart** (`Heart`): thanks, for completed campaigns only. Two of the pattern's pills that meet; drawn for the site, not from the guide.
- **Pills and dots** (`PillPattern`): the guide's pattern. The site's shapes follow it: buttons, name pills.
- **Corners** (`o-corners-26`, `o-corners-full`): the curve of the O the logo is built on, measured on the pattern's dots, a little fuller than a circle's. Drawn with CSS `corner-shape`; browsers without it get plain round corners. With the pattern's thin gold line it makes the edge of the campaign card.
- **Font:** the guide asks for Shamel Family Sans, a paid font by Fahd Al Fraikh (all rights reserved; sold on his store, fahdalfraikh.sellfy.store, as "Shamel Sans"), so only the organization's own licensed files may go in: Light, Book, Medium and Bold. Until then Alexandria stands in. To switch: add the files to `public/fonts/` and their `@font-face` rules (`font-family: 'Shamel Family Sans'`) to `globals.css`; it is already first in `--font-sans`.

## Sizes

Set once in `globals.css` (`--nav-h`, `--section-y`) and `SectionHeading`, for every section. The aim: on a common laptop window (1536 x 730) a section's title and content show together.

|                               | Phone | Computer |
| ----------------------------- | ----- | -------- |
| Bar                           | 64    | 72       |
| Space above and below section | 40    | 56       |
| Section title                 | 25    | 36       |
| Heading to content            | 32    | 32       |
| Campaign card, width          | 82%   | 336      |

## Home page

- **Hero** (`Hero`, with `art/TouchPrint` and its shader in `touch.glsl`): plain crimson, and everything runs by itself: nothing to press. With reduced motion, or on a device too slow to keep it moving, it is a still picture.
  - A whole fingerprint is pressed on the page. The ink spreads from its ridges until they meet and the photo is whole; then it draws back, and a new touch brings the next photo.
  - `public/images/hero/print.webp` stores, for each point, the distance to the nearest ridge (middle grey is the edge, lighter is outside), so it must stay lossless. The print was generated for the site and is not a drawing from the guide: to approve with the organization.
  - Photos (`hero.photos`, files in `public/images/hero/`) are square. They are generated pictures, not the organization's work.
- **Campaigns** (`Campaigns`): one `components/campaign/CampaignCard` each, in a row that scrolls sideways (`components/shared/Rail`: swipe, arrows or the marks under it), and a button to the page of all campaigns. The card says little: photo, print, category, donors, title, one line of sums and two buttons; the description waits for the campaign's page. `PrintGauge` is the progress, stamped into a corner cut out of the photo (`CampaignPhoto`), in one colour on every card, less than a quarter of its width: the logo's seven ridges, one lit for every seventh of the goal, from the core out; the ridge whose turn it is beats softly. Pointing at a card brings its photo a touch closer, sends one soft wave of light over it from the print (`touch-light`), and lights that ridge.
  - Trial data: campaigns, sums and photos of the earlier project (`archive/gayth-alkhayre`), to test the cards. Replace the list in `data/*/campaigns.ts` and `public/images/campaigns/` when the organization sends its own.
  - Photos are 3:2, at least 840 px wide; the card shows them at 5:3, so nothing important should touch the top or bottom edge. The trial ones are small parts of posters, cut free of the other organization's logo, so they are a little soft.
- **About**: who they are, in two halves: the words, vision, mission and a way to how they work, beside the logo's print as a crimson land with small people on it.
  - `public/images/about/print-land.webp` is generated, on plain white, and is not a photo of their work. It multiplies onto the section, so it has no frame and was not cut out.
  - The words are to confirm with the organization. Where they work and since when are not received yet, so the section does not say.
- **Fields**: what they do, in words only: four fields with an icon each, leading to their campaigns. Rows on phones, columns on computers. To confirm with the organization.
- **Our promise** (`OurPromise`, `#promise`): three commitments beside two photos (`art/PhotoPair`: one over the other, with two dots of the name behind them), in place of numbers and stories that a new organization does not have yet. When it has them, they go here. The guide itself calls the name a promise; the three are to confirm with the organization, above all "we tell you about it".
  - Photos (`promise.photos`, files in `public/images/promise/`): the front one is square, the one behind is 4:5 and loses its top left corner. They are generated pictures, not the organization's work.
- **Last call** (`LastCall`): one small crimson card, so the page ends in the colour it opens with. The drawing is the word "أثر" with one dot of its ث missing (`art/MissingDot`); it fills in when the button is pointed at (on touch screens, once the card is seen). The word is the organization's name, so the English page keeps it.
- **Footer** (`components/layout/SiteFooter`, `#contact`): the darkest ground (`coal`, `#2e2d2f`: the guide's charcoal, a shade deeper). It is neutral, so it closes the page without a fourth colour. Everything in `site.ts` below `give` is a stand-in: zeros, an example address, and links that stay on the footer.

## Before launch

- Remove `/old`: the folder `public/old`, its four lines in `scripts/pages.mjs`, and its ignores in `globals.css`, `.oxlintrc.json` and `.prettierignore`.
- Confirm the texts, the English slogan ("from kindness to humankind") and which HEX values are final.
- Replace the footer's stand-ins (`site.ts`: tagline, policies, contact, registration number, socials) with the organization's own. Links to other sites, `tel:` and `mailto:` go in as they are.
- Replace the trial content (campaigns, stories, news, videos, policies) and its photos, and have the policies reviewed.
- Set `VITE_API_URL` and test a real payment.
- Set the final domain in both home HTML files and `ORIGIN` in `scripts/pages.mjs`, drop `noindex` in all three and open `public/robots.txt`.

## Rules

- Pages and sections get their data as props. No fetching inside pages.
- Styling is Tailwind only; tokens live in `@theme` in `src/styles/globals.css`.
- Motion is CSS first. Respect reduced motion.
- The site asks people to leave an impact, never to donate: the word is not used in either language (tested). "اترك أثرك" (menu, last card, footer) always opens the campaigns page; a button that leads to the payment says "ساهم الآن".
- Comments in English, short.
