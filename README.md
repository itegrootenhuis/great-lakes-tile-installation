# Great Lakes Tile Installation

Marketing website for Great Lakes Tile Installation, a Michigan tile installer.

Built with [Astro](https://astro.build): plain HTML/CSS output, no client-side framework, and
third-party `<script>` embeds drop straight into a component.

## Getting started

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the built site
```

`dist/` is fully static and can be hosted anywhere (Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3).

## Pages

| Route      | File                     | Contents                                         |
| ---------- | ------------------------ | ------------------------------------------------ |
| `/`        | `src/pages/index.astro`  | Hero, services, why us, quote section (`#quote`) |
| `/contact` | `src/pages/contact.astro`| Phone and email                                  |
| `/quote`   | `src/pages/quote.astro`  | Dedicated quote page                             |

## Business details

Phone, email and other business details live in one place: `src/config/site.ts`.
**The phone number and email are placeholders**: replace `phone` and `email` there and every page updates.

## Quote widget integration point

The site is set up to embed a third-party tile-quote widget. Everything goes through a single component:

- **Component:** `src/components/QuoteWidget.astro`, the only place the embed code lives.
- **Config:** `quoteWidget` in `src/config/site.ts`.
- **Where it renders:** the `/quote` page and the `#quote` section at the bottom of the home page.
  The "Get a free quote" buttons and the "Get a Quote" nav link point there.

Until `quoteWidget.scriptSrc` is set, the component shows a "call or email us for a quote" fallback.

To turn the widget on, fill in the config with the vendor's values:

```ts
export const quoteWidget = {
  scriptSrc: 'https://widget.vendor.example/embed.js',
  containerId: 'tile-quote-widget',
  attributes: { 'data-account-id': 'YOUR_ACCOUNT_ID' },
};
```

This renders:

```html
<div id="tile-quote-widget" data-account-id="YOUR_ACCOUNT_ID"></div>
<script async src="https://widget.vendor.example/embed.js"></script>
```

If the vendor's snippet looks different (an inline init call, an iframe, a custom element), edit the
`enabled` branch of `QuoteWidget.astro` only. Keep scripts as `is:inline` so Astro leaves them
untouched. If the widget should appear somewhere new, render `<QuoteWidget />` there instead of
copying the snippet.
