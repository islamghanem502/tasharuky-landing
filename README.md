# Athar UI

Front end of the Humanitarian Impact Organization (منظمة أثر الإنسانية) website, in Arabic (right to left) and English.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build to dist/, then write the home page into its HTML (scripts/prerender.mjs)
npm run lint
npm run test       # Vitest: both languages match, links, page titles
```

This repo is for previews on Vercel. The previous project (Gayth Alkhayre) is on `archive/gayth-alkhayre`.

## Structure

```
src/
  App.tsx            routes; passes data to pages
  main.tsx           entry point; reads the language from <html lang>
  prerender.tsx      the home page as HTML, at build time: same tree as main.tsx, so nothing may read window while rendering
  types/content.ts   content types
  data/              content per language: ar/, en/ (site, home), and page titles (meta.ts)
  i18n/              UI labels per language, useLocale()
  pages/<page>/      one folder per page, sections in <page>/sections/
  components/        layout/, brand/, campaign/, shared/
  hooks/             paths, page meta, in-view, active section
  lib/               cn(), campaign sums, WebGL helpers
  styles/globals.css design tokens and utilities
public/images/brand/ icons and the share card
```

## Languages

`/` is `index.html` with `data/ar/`, `/en/` is `en/index.html` with `data/en/`. Keep ids, order and links the same in both (tested). The header's button to give is `site.give`: it leads to the campaigns until there is a donation link. Use logical classes (`ms-`, `ps-`, `start-`, `end-`); where they can't flip the layout, add an `ltr:` class. The hero has two variants of its own in `globals.css`: `side:` (room for words and picture side by side) and `tight:` (two buttons in a narrow column).

## Identity

From the brand guide. The symbol is a fingerprint (human dignity) inside the letter O of Organization.

| Token       | Value     | Meaning                        | Use                            |
| ----------- | --------- | ------------------------------ | ------------------------------ |
| `crimson`   | `#ac1f47` | development and sustainability | hero, accents in headings      |
| `blue`      | `#024d81` | responsibility and integration | headings, values, footer       |
| `charcoal`  | `#414042` | balance and neutrality         | body text                      |
| `gold`      | `#f3b120` | hope and optimism              | active state; never light text |
| `turquoise` | `#009bdf` | vitality and renewal           | small touches (not used yet)   |
| `ivory`     | `#faf6ee` | warmth and simplicity          | quiet sections, print on dark  |
| `page`      | `#fcfcf8` | clarity and transparency       | page background                |

- **Logo** (`components/brand/Logo`): the official lockup, traced from the guide. Never mirrored or recoloured: crimson and blue on light, one ivory on dark.
- **Large print** (`LargePrint`): always bleeds off a bottom corner, as in the guide.
- **Pills and dots** (`PillPattern`): the guide's pattern. The site's shapes follow it: buttons, name pills, journey steps.
- **Corners** (`o-corners-26`, `o-corners-full`): the curve of the O the logo is built on, measured on the pattern's dots, a little fuller than a circle's. Drawn with CSS `corner-shape`; browsers without it get plain round corners. With the pattern's thin gold line it makes the edge of the campaign card.
- **Font:** the guide asks for Shamel Family Sans, which needs its licensed files. Until then Alexandria stands in. To switch: add the files to `public/fonts/` and their `@font-face` rules (`font-family: 'Shamel Family Sans'`) to `globals.css`; it is already first in `--font-sans`.

## Sizes

Set once in `globals.css` (`--nav-h`, `--section-y`) and `SectionHeading`, for every section. The aim: on a common laptop window (1536 x 730) a section's title and content show together.

|                               | Phone | Computer |
| ----------------------------- | ----- | -------- |
| Bar                           | 64    | 72       |
| Space above and below section | 56    | 80       |
| Section title                 | 28    | 44       |
| Heading to content            | 32    | 32       |
| Campaign card, width          | 82%   | 336      |

## Home page

- **Hero** (`Hero`, with `art/TouchPrint` and its shader in `touch.glsl`): plain crimson, and everything runs by itself: nothing to press. With reduced motion it is a still picture.
  - A whole fingerprint is pressed on the page. The ink spreads from its ridges until they meet and the photo is whole; then it draws back, and a new touch brings the next photo.
  - `public/images/hero/print.webp` stores, for each point, the distance to the nearest ridge (middle grey is the edge, lighter is outside), so it must stay lossless. The print was generated for the site and is not a drawing from the guide: to approve with the organization.
  - Photos (`hero.photos`, files in `public/images/hero/`) are square. They are generated pictures, not the organization's work.
- **Campaigns** (`Campaigns`): one `components/campaign/CampaignCard` each, in a row that scrolls sideways (`components/shared/Rail`: swipe, arrows or the marks under it). The card says little: photo, print, category, donors, title, one line of sums and two buttons; the description waits for the details page. `PrintGauge` is the progress, set into a corner cut out of the photo (`CutPhoto`), in one colour on every card, less than a quarter of its width: the logo's seven ridges, one lit for every seventh of the goal, from the core out; the ridge whose turn it is beats softly.
  - Trial data: campaigns, sums and photos of the earlier project (`archive/gayth-alkhayre`), to test the cards (`campaigns.note` says so on the page). Replace the list and `public/images/campaigns/` and drop `note` when the organization sends its own.
  - Photos are 3:2, at least 840 px wide; the card shows them at 5:3, so nothing important should touch the top or bottom edge. The trial ones are small parts of posters, cut free of the other organization's logo, so they are a little soft.
  - The buttons lead to the section itself until campaign pages or a donation link exist.
- **About** (`About`, drawn by `art/PrintWave`): who they are, at a glance: a title, one sentence and the way to give, all still. The words are the guide's page on the name, made short.
  - The picture is the way from hardship to ease: a grey tangle of lines comes loose and becomes the logo's print, the shapes behind it go from tilted squares to the O, and colour returns to the people as they near the print. Pointing at the button colours it all.
  - The wave is in `public/images/about/wave*.svg`: as it is, in full colour, and for phones. It is drawn by a script from the logo's own lines, with the shapes of `art/journey.ts`. In English it is mirrored, print included: to approve with the organization.
  - Photos (`about.art.photos`, from the print outwards) are cut-outs in colour; the page makes them grey. Whole figures, no text, about 500 px wide. Their places are in `PrintWave`. They were generated for the site: replace them with the organization's own when they come.
  - Where they work, since when and whom they serve are not received yet, so the section does not say.
- **Values**: seven values, one per ridge of the logo's print. The list order is the ridge order, from the outer one in.
- **Journey**: four steps that grow, from kindness to people.

## Before launch

- Confirm the texts, the English slogan ("from kindness to humankind") and which HEX values are final.
- Contact details, social links, projects and field photos: not received yet, so the site shows none.
- Set the final domain in both HTML files, drop `noindex` there and open `public/robots.txt`.

## Rules

- Pages and sections get their data as props. No fetching inside pages.
- Styling is Tailwind only; tokens live in `@theme` in `src/styles/globals.css`.
- Under the hero, everything reads at a glance: no words wait for an animation, a pointer or a tap. Giving comes first.
- Motion is CSS first. Respect reduced motion.
- Comments in English, short.
