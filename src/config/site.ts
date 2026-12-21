// Business details shown across the site. Replace the placeholder values below.
export const site = {
  name: 'Great Lakes Tile Installation',
  tagline: 'Expert tile installation across Michigan',
  serviceArea: 'Michigan',

  // PLACEHOLDER: replace with the real phone number and email address.
  phone: '(555) 555-0123',
  email: 'your-email@example.com',
};

export const telHref = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
export const mailHref = `mailto:${site.email}`;

// Settings for the third-party tile-quote widget, rendered by
// src/components/QuoteWidget.astro. Leave `scriptSrc` empty to show the
// "contact us for a quote" fallback instead.
export const quoteWidget = {
  scriptSrc: '',
  containerId: 'tile-quote-widget',
  // Extra attributes the vendor's snippet expects on the container,
  // e.g. { 'data-account-id': 'abc123' }.
  attributes: {} as Record<string, string>,
};
