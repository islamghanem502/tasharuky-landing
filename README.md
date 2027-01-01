# Tasharuky For Eid

Landing page of Tasharuky's Eid al-Fitr campaign, in Arabic (RTL, `/`) and English (`/en`).

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4 · React Router

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build to dist/ and prerender every page in both languages
npm run lint
npm run test
npm run images     # small copies of the large pictures, after changing one
```

## Structure

```
src/
  main.tsx           entry point: picks the language from the address
  App.tsx            routes; passes the data down to the pages
  prerender.tsx      the pages as HTML, at build time
  components/        brand, layout, giving, form and shared pieces
  data/campaign.ts   figures of the campaign: first day of Eid, currency, sum and goal
  data/{ar,en}/      content of the site, home, other pages and policies
  hooks/  lib/       small helpers
  i18n/              UI labels and current language
  pages/             one folder per page; home has its sections
  services/          backend calls: sendGift
  styles/globals.css design tokens and base styles
  types/             shapes of the content (content.ts) and of the API (api.ts)
```

## Pages

| Path                                        | Page                                     |
| ------------------------------------------- | ---------------------------------------- |
| `/`                                         | Home                                     |
| `/thanks?amount=AMOUNT&reference=REFERENCE` | After the payment                        |
| `/about` `/contact`                         | About us, contact                        |
| `/privacy` `/terms` `/refund-policy`        | Policies, the same text as tasharuky.org |
| anything else                               | 404                                      |

English pages have the same paths after `/en`. `/projects` and the earlier `/p/:id` go to the gifts.

All the giving is in one section of the home page, `#gifts`: four main gifts, any amount, small extras, and the envelope that collects them (`hooks/useGiving.ts`). No account and no other step.

## Backend

Set `VITE_API_URL` to send gifts to the API: the request and its answers are in `types/api.ts`. Without it nothing is charged, but the giver still reaches the thanks page: do not open the site to the public before it is set.
To load content from the API, pass it to the pages in `App.tsx` in the shapes of `types/content.ts`:

| Data                                     | Type           | Sample in `src/data` |
| ---------------------------------------- | -------------- | -------------------- |
| Sum, goal, currency and first day of Eid | `Campaign`     | `campaign.ts`        |
| Gifts and extras, with prices and sums   | `GiftsContent` | `{ar,en}/home.ts`    |

## Rules

- Sections get their data as props, in the shapes of `types/content.ts`. No fetching inside sections.
- Styling is Tailwind; tokens live in `@theme` in `src/styles/globals.css`.
- Few colours: a deep green wall for the hero, then white and light gray sections, green for titles and the main button, yellow for small touches (never text), red for the Eid envelope, one word of the hero, one badge, paper flags and errors, dark ink for text.
- No gradients. Shadows fall down and to the right; the wall of the last call has an even one under it.
- Fonts: Shamel Family Sans, Book and Bold (`public/fonts/`), for Arabic and digits. Alexandria for Latin letters and the English page.
- Motion is light: `transform` and `opacity`, it runs a few times then stops, and only while on screen. Respect reduced motion.
- Comments in English, short.

## Pictures

All pictures are WebP and shown as they are. The largest ones (hero, last call) also have an 800 px copy for small screens: `npm run images` makes it, and `small: true` in `src/data` turns it on. Browsers keep pictures for a week, so give a changed picture a new name.

| File                                      | Size        | Notes                                                                                                                                                    |
| ----------------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/images/hero/eid-wall.webp`        | 1560 x 976  | Transparent, with its shadows and the logo on the envelope.                                                                                              |
| `public/images/gifts/*.webp`              | 840 x 560   | One photo per main gift, temporary. Phones show its middle, as a square. Keep faces away from the lower corners: the progress heart sits on one of them. |
| `public/images/last-call/child-wall.webp` | 1500 x 1150 | Transparent, with its floor shadow. The drawing of `ChalkEid.tsx` is placed on its grid: a new picture needs the drawing moved with it.                  |
| `public/images/last-call/chalk.webp`      | 256 x 256   | Grain of the chalk, a tile that repeats.                                                                                                                 |

## Before launch

- Gifts and extras: real prices, texts, sums and photos (`gifts` in `src/data/{ar,en}/home.ts`). The current ones are samples.
- Campaign (`src/data/campaign.ts`): the real sum and goal, and the first day of Eid. 9 March 2027 is expected, to be confirmed.
- Payment: connect the API (see Backend).
- Policies: confirm that they cover the domain of this site.
- Shamel came with the licence of another organization: confirm one that covers this site.
- Set the final domain in `src/lib/site.ts`, remove `noindex` from `index.html` and `en/index.html`, and open `public/robots.txt`.
