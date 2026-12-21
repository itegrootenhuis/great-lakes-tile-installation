# Great Lakes Tile Installation

Marketing website for Great Lakes Tile Installation, a Michigan tile installer.

The repo root is a small monorepo with two independent apps:

| Folder    | What it is                                                                                      | Local URL             |
| --------- | ----------------------------------------------------------------------------------------------- | --------------------- |
| `web/`    | Next.js 16 (App Router, TypeScript, Tailwind CSS v4): the public website                       | http://localhost:3000 |
| `studio/` | Sanity Studio (standalone): where site content is edited. Project `hi2c2h3n`, dataset `production` | http://localhost:3333 |

Each app has its own `package.json` and `node_modules`. No workspace tooling is needed. Requires Node.js 22.12 or newer.

## Getting started

```bash
npm run install:all   # installs studio/ and web/
npm run dev:web       # Next.js on :3000
npm run dev:studio    # Sanity Studio on :3333 (in a second terminal)
```

Other root scripts: `npm run build` builds both apps, `npm run lint` lints both, and `npm run typegen` regenerates the Sanity types.

### One-time Sanity setup

The web app reads published content from the public `production` dataset without a token, so it runs as-is.
Editing content needs a Sanity login:

1. **Log in:** `cd studio && npx sanity login`. Use an account that is a member of the Great Lakes Tile Installation project (`hi2c2h3n`).
2. **Fill in the starter content** (recommended): `cd studio && npm run seed`.
   This copies the current site copy from `studio/seed/initial-content.ndjson` into the four singleton documents, so every field and card list in the Studio starts filled in.
   It is safe to re-run: it creates documents that don't exist and fills **only empty fields**. Anything already entered in the Studio is left unchanged.
   (`scripts/seed-defaults.ts`, run with `sanity exec --with-user-token`.)
3. **Enter the real email:** open the Studio, go to **Site Settings → Contact details**, and publish.
4. **Deploy the Studio** (optional): `cd studio && npx sanity deploy` hosts it at `<name>.sanity.studio`.
   If you host the Studio anywhere else, add that URL as a CORS origin with credentials: `npx sanity cors add https://your-studio-host --credentials`.
5. **Deploy the schema** (optional, for Sanity MCP/AI tools): `cd studio && npx sanity schemas deploy`.

`http://localhost:3333` is already an allowed CORS origin on the project. The web app only fetches from Sanity on the server, so it needs no CORS origin and no token.

## Content model (Sanity)

Four singleton documents, registered with `document.singletons` in `studio/sanity.config.ts`.
Each document ID matches its type name.

| Document        | Fields                                                                                                          | Used on                  |
| --------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `siteSettings`  | business name, service area, **email**, email subject line (default "Quote Request") and pre-filled email body (a short quote-request template), header button label, footer (heading, text, copyright line), phone (structured data only), city/state/ZIP, areas served, profile links, SEO defaults | Header, footer, all pages, structured data |
| `homePage`      | hero (eyebrow, heading, intro, button label, button goes to quote page or email), "What we install" and "Why Great Lakes" sections (eyebrow, heading, subheading, cards you can add, remove and drag to reorder), photo gallery (eyebrow, heading, subheading, photos with alt text and optional caption), quote section, SEO | `/`                      |
| `contactPage`   | eyebrow, heading, intro, email card (label, hint), closing note, SEO                                            | `/contact`               |
| `quotePage`     | eyebrow, heading, intro, message and button label shown while the quote widget is off, SEO                      | `/quote`, home `#quote`  |

Services and "why us" cards use a shared `feature` object (title + description). If a section has no complete cards in Sanity, the built-in cards are shown; once you add one card, the Sanity list replaces the built-in list (so run the seed first to start from the current cards).

**Photo gallery:** the home page shows a carousel of project photos between "What we install" and "Why Great Lakes" (`web/src/components/gallery-carousel.tsx`). In Studio, open **Home Page → Photo gallery** and add photos. Drag to reorder, fill in the alt text, and add a caption if you like. The section stays hidden until at least one photo is added.

- **Carousel:** the carousel runs edge to edge across the screen, while the section heading stays in the normal page width. The current photo sits large in the center (up to 900px wide), with the previous and next photos smaller and dimmed on each side. Click a side photo to move to it, or use swipe, the arrows, the dots or the keyboard (← → Home End). It loops: after the last photo comes the first, and the first photo shows the last one on its left. There's no autoplay.
- **One or two photos:** a single photo is shown on its own, with no arrows, dots or looping. Two photos still loop, so each one shows the other on both sides.
- **Photo shapes:** a photo whose shape is close to the 4:3 frame fills it, cropped around its hotspot. Other photos (tall phone shots, wide logos) are shown whole on a blurred copy of themselves.
- **Lightbox:** clicking the center photo opens the full, uncropped photo in a full-screen viewer (`gallery-lightbox.tsx`, a native modal `<dialog>`). It sits on a see-through dark, lightly blurred background, so the page shows through, and has a counter, the caption, arrows, swipe and ← → Home End. It wraps around too, from the last photo to the first. Esc, the close button or clicking the background closes it. Focus stays inside the viewer while it's open, the page doesn't scroll behind it, and focus returns to the carousel on close.
- **Images:** they load from the Sanity CDN at the size each screen needs, through a custom `next/image` loader (`sanity-image-loader.ts`).

The site has no phone call-to-action anywhere: the header button, hero button and quote fallback all email the Site Settings address. The phone field is only used in the business structured data for search engines. Each page has a shared `seo` object (title, meta description, share image, hide from search engines). Schemas live in `studio/schemaTypes/`.

## How the web app gets content

- `web/src/sanity/queries.ts`: one GROQ query (`SITE_CONTENT_QUERY`) that loads all four singletons.
- `web/src/sanity/content.ts`: `getSiteContent()` runs the query inside `'use cache'` with a 60-second revalidate, so pages are static and refresh about a minute after edits are published (immediately in `npm run dev`, which also skips the Sanity CDN).
- **Fallbacks:** `web/src/content/fallback.ts` holds default copy for every field. Any empty field, empty list, or missing document (or Sanity being unreachable) falls back to it, so the site renders fully against an empty dataset.
  The email `your-email@example.com` there is a placeholder.
- **Types:** `web/sanity.types.ts` is generated by Sanity TypeGen (configured in `studio/sanity.cli.ts`). Run `npm run typegen` after changing schemas or queries.

To make edits show up instantly instead of within a minute, add a Sanity webhook that calls a `revalidateTag('sanity')` route. Not needed yet.

## SEO

Everything is generated with Next.js metadata APIs; there are no hand-written `<meta>` tags.

| What | Where |
| --- | --- |
| Title, meta description, canonical URL, robots, Open Graph and Twitter tags | `web/src/lib/seo.ts` (`buildMetadata`), called from each page's `generateMetadata` |
| Default share image (1200×630 logo card) | `web/public/og-image.png` |
| Business structured data (`HomeAndConstructionBusiness` + `WebSite` JSON-LD) on the home page | `web/src/components/local-business-json-ld.tsx` |
| Sitemap / robots.txt / web manifest | `web/src/app/sitemap.ts`, `robots.ts`, `manifest.ts` |
| Favicons and app icons from the Michigan logo mark | `web/src/app/favicon.ico`, `icon.png`, `apple-icon.png`, `web/public/icon-{192,512}.png` |

**Where each value comes from:**

- **Title and description:** the **SEO** section at the bottom of each page in Studio. If that's empty, the page's built-in copy in `web/src/content/fallback.ts` is used. The **SEO defaults** in Site Settings apply to pages with no copy of their own, such as the 404 page.
- **Share image:** the page's SEO image, then the default image in Site Settings, then `og-image.png`. Sanity images are cropped to 1200×630 around their hotspot.
- **Structured data:** business name, phone, email, city/state/ZIP, areas served and profile links come from Site Settings. The services list comes from the home page. Phone is included only if one is entered; the placeholder email is left out.
- **Hide from search engines** on a page adds `noindex` and drops it from the sitemap.

**Site URL:** set `NEXT_PUBLIC_SITE_URL` (for example `https://www.example.com`, no trailing slash) in production. Canonical URLs, `og:url`, the sitemap and structured data use it. On Vercel it falls back to the production domain automatically. Locally it is `http://localhost:3000`.
On Vercel preview deployments, `robots.txt` disallows everything and pages are `noindex`, so previews never get indexed.

After launch: submit `https://<your-domain>/sitemap.xml` in Google Search Console, and test the home page with Google's [Rich Results Test](https://search.google.com/test/rich-results).

## Quote widget integration point

The site is set up to embed a third-party tile-quote widget. Everything goes through a single component:

- **Component:** `web/src/components/quote-widget.tsx`, the only place the embed code lives.
- **Config:** `web/src/config/quote-widget.ts`. This is kept in code, not Sanity, so CMS editors can't inject scripts into the site.
- **Where it renders:** the `/quote` page and the `#quote` section at the bottom of the home page.
  The "Get a free quote" button and the "Get a Quote" nav link point there.

Until `scriptSrc` is set, the component shows the "call or email us for a quote" message from the `quotePage` document.
To turn the widget on, fill in the vendor's values:

```ts
export const quoteWidget = {
  scriptSrc: 'https://widget.vendor.example/embed.js',
  containerId: 'tile-quote-widget',
  attributes: {'data-account-id': 'YOUR_ACCOUNT_ID'},
}
```

This renders `<div id="tile-quote-widget" data-account-id="…">` and loads the script with `next/script` (`strategy="afterInteractive"`).
If the vendor's snippet looks different (an inline init call, an iframe, a custom element), edit only the enabled branch of `quote-widget.tsx`.
If the site later adds a Content-Security-Policy, allow the vendor's script and frame origins there.
To show the widget somewhere new, render `<QuoteWidget />` there instead of copying the snippet.

## Deploying the website

`web/` is a standard Next.js app (for example Vercel with the root directory set to `web`). Set `NEXT_PUBLIC_SITE_URL` to the public domain (see SEO above); nothing else is required.
`NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` are optional overrides (see `web/.env.example`).
