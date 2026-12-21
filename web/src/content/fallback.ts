import type {SanityImageSource} from '@sanity/image-url'

type Feature = {_key?: string; title: string; description: string}
type SeoImage = Extract<SanityImageSource, {asset: unknown}> | null
export type GalleryImage = Extract<SanityImageSource, {asset: unknown}> & {
  _key: string
  alt: string | null
  caption: string | null
  lqip: string | null
  aspectRatio: number | null
}

// PLACEHOLDER: kept out of structured data until a real address is entered in Sanity.
export const PLACEHOLDER_EMAIL = 'your-email@example.com'

const DEFAULT_EMAIL_BODY = `Hello Great Lakes Tile Installation,

I'm interested in receiving a free quote for an upcoming project.

Name:

Phone Number:

Project Location:

Project Description:

Thank you!`

const homeTitle = 'Michigan Tile Installer | Great Lakes Tile Installation'
const homeDescription =
  'Michigan tile installer for bathrooms, walk-in showers, kitchen backsplashes, tile floors and heated floors. Careful prep, clean job sites, free estimates.'

// Default copy used for any field that is empty in Sanity (or when Sanity can't be reached).
export const fallbackContent = {
  settings: {
    businessName: 'Great Lakes Tile Installation',
    serviceArea: 'Michigan',
    // Not shown on the site; only included in structured data when set.
    phone: '',
    email: PLACEHOLDER_EMAIL,
    emailSubject: 'Quote Request',
    emailBody: DEFAULT_EMAIL_BODY,
    headerCtaLabel: 'Email for Quote',
    footer: {
      heading: 'Great Lakes Tile Installation',
      text: 'Expert tile installation across Michigan',
      copyright: '© Great Lakes Tile Installation. All rights reserved.',
    },
    address: {city: '', region: 'MI', postalCode: ''},
    areaServed: [] as string[],
    socialLinks: [] as string[],
    defaultSeo: {title: homeTitle, description: homeDescription, image: null as SeoImage},
  },
  home: {
    _updatedAt: '',
    hero: {
      eyebrow: '',
      heading: 'Tile work built to last, installed with care.',
      lead: 'From bathroom remodels to kitchen backsplashes and full-home floors, Great Lakes Tile Installation delivers precise, durable tile work for Michigan homeowners.',
      primaryCtaLabel: 'Get a free quote',
      primaryCtaTarget: 'quote',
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
    // The section is hidden until photos are added in Sanity, so there are no default images.
    gallery: {
      eyebrow: 'Our work',
      heading: 'Recent projects',
      intro: 'A look at recent showers, floors and backsplashes from around Michigan.',
      images: [] as GalleryImage[],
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
    seo: {title: homeTitle, description: homeDescription, image: null as SeoImage, noIndex: false},
  },
  contact: {
    _updatedAt: '',
    eyebrow: 'Contact',
    heading: 'Let’s talk about your project',
    intro:
      'Email us to schedule a free estimate. Share a few details about the space, the tile you have in mind and your timeline, and we’ll get back to you promptly.',
    emailCard: {label: 'Email', hint: 'Tap to send us an email'},
    closingNote: '',
    seo: {
      title: 'Contact Us for a Free Tile Estimate | Great Lakes Tile',
      description:
        'Email Great Lakes Tile Installation to schedule a free estimate for shower, bathroom, backsplash or tile floor installation anywhere in Michigan.',
      image: null as SeoImage,
      noIndex: false,
    },
  },
  quote: {
    _updatedAt: '',
    eyebrow: 'Free estimates',
    heading: 'Get a quote',
    intro: 'Tell us about your tile project and we’ll put together a clear, up-front estimate.',
    fallback: {
      heading: 'Online instant quotes are coming soon.',
      text: 'In the meantime, email us about your project and we’ll get back to you with a free estimate.',
      buttonLabel: 'Email us for a quote',
    },
    seo: {
      title: 'Free Tile Installation Quote in Michigan | Great Lakes Tile',
      description:
        'Request a free, no-obligation quote for tile installation in Michigan: walk-in showers, bathroom and kitchen floors, backsplashes, fireplaces and repairs.',
      image: null as SeoImage,
      noIndex: false,
    },
  },
}

export type SiteContent = typeof fallbackContent
