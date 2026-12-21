// Settings for the third-party tile-quote widget, rendered by src/components/quote-widget.tsx.
// Leave `scriptSrc` empty to show the "contact us for a quote" fallback instead.
// Kept in code rather than Sanity so editors can't inject arbitrary scripts into the site.
export const quoteWidget = {
  scriptSrc: '',
  containerId: 'tile-quote-widget',
  // Extra attributes the vendor's snippet expects on the container,
  // e.g. { 'data-account-id': 'abc123' }.
  attributes: {} as Record<string, string>,
}
