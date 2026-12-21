type Feature = {_key?: string; title: string; description: string}

// Default copy used for any field that is empty in Sanity (or when Sanity can't be reached).
export const fallbackContent = {
  settings: {
    businessName: 'Great Lakes Tile Installation',
    tagline: 'Expert tile installation across Michigan',
    serviceArea: 'Michigan',
    // PLACEHOLDER: real values should be entered in Sanity under Site Settings.
    phone: '(555) 555-0123',
    email: 'your-email@example.com',
    seoDescription:
      'Great Lakes Tile Installation: bathrooms, showers, backsplashes and tile floors installed with care across Michigan.',
  },
  home: {
    hero: {
      eyebrow: '',
      heading: 'Tile work built to last, installed with care.',
      lead: 'From bathroom remodels to kitchen backsplashes and full-home floors, Great Lakes Tile Installation delivers precise, durable tile work for Michigan homeowners.',
      primaryCtaLabel: 'Get a free quote',
    },
    services: {
      eyebrow: 'Services',
      heading: 'What we install',
      intro: 'Residential and light commercial tile, start to finish: demo, prep, install and grout.',
      items: [
        {
          title: 'Bathrooms & Showers',
          description:
            'Walk-in showers, tub surrounds, niches and benches, waterproofed properly from the start.',
        },
        {
          title: 'Kitchen Backsplashes',
          description:
            'Subway, mosaic, natural stone or large-format: clean lines and tight, even grout joints.',
        },
        {
          title: 'Tile Floors',
          description:
            'Porcelain, ceramic, stone and wood-look plank tile, installed flat on a well-prepared base.',
        },
        {
          title: 'Fireplaces & Feature Walls',
          description: 'Statement surrounds and accent walls that turn a room into the room.',
        },
        {
          title: 'Heated Floors',
          description:
            'Electric radiant floor heating installed under tile for warm floors through Michigan winters.',
        },
        {
          title: 'Repairs & Regrouting',
          description: 'Cracked tiles replaced, tired grout refreshed and leaky showers resealed.',
        },
      ] as Feature[],
    },
    whyUs: {
      eyebrow: 'Why Great Lakes',
      heading: 'Craftsmanship you can stand on',
      intro:
        'Tile is only as good as the installation underneath it. We take the time to do every step the right way, so your floors and walls look great for decades.',
      items: [
        {
          title: 'Michigan owned & operated',
          description:
            'A local installer who knows Michigan homes, and the freeze-thaw cycles they go through.',
        },
        {
          title: 'Prep done right',
          description:
            'Level substrates, proper membranes and the right setting materials. The work you don’t see is what makes tile last.',
        },
        {
          title: 'Clean, respectful job sites',
          description: 'We protect your home, clean up every day, and leave the space ready to enjoy.',
        },
        {
          title: 'Clear, honest quotes',
          description: 'Straightforward pricing up front, with no surprises once the job starts.',
        },
      ] as Feature[],
    },
    quote: {
      eyebrow: 'Free estimates',
      heading: 'Get a quote for your project',
    },
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Let’s talk about your project',
    intro:
      'Call or email to schedule a free estimate. Share a few details about the space, the tile you have in mind and your timeline, and we’ll get back to you promptly.',
    closingNote: '',
  },
  quote: {
    eyebrow: 'Free estimates',
    heading: 'Get a quote',
    intro: 'Tell us about your tile project and we’ll put together a clear, up-front estimate.',
    fallback: {
      heading: 'Online instant quotes are coming soon.',
      text: 'In the meantime, tell us about your project and we’ll get back to you with a free estimate.',
    },
  },
}

export type SiteContent = typeof fallbackContent
