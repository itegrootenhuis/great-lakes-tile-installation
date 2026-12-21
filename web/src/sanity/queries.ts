import {defineQuery} from 'next-sanity'

export const SITE_CONTENT_QUERY = defineQuery(`{
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    businessName, serviceArea, phone, email, emailSubject, emailBody, headerCtaLabel,
    footer{heading, text, copyright},
    address{city, region, postalCode},
    areaServed,
    socialLinks,
    defaultSeo{title, description, image}
  },
  "home": *[_type == "homePage" && _id == "homePage"][0]{
    _updatedAt,
    hero{eyebrow, heading, lead, primaryCtaLabel, primaryCtaTarget},
    services{eyebrow, heading, intro, items[]{_key, title, description}},
    gallery{
      eyebrow, heading, intro,
      images[defined(asset)]{_key, asset, hotspot, crop, alt, caption,
        "lqip": asset->metadata.lqip,
        "aspectRatio": asset->metadata.dimensions.aspectRatio
      }
    },
    whyUs{eyebrow, heading, intro, items[]{_key, title, description}},
    quote{eyebrow, heading},
    seo{title, description, image, noIndex}
  },
  "contact": *[_type == "contactPage" && _id == "contactPage"][0]{
    _updatedAt, eyebrow, heading, intro, emailCard{label, hint}, closingNote,
    seo{title, description, image, noIndex}
  },
  "quote": *[_type == "quotePage" && _id == "quotePage"][0]{
    _updatedAt, eyebrow, heading, intro, fallback{heading, text, buttonLabel},
    seo{title, description, image, noIndex}
  }
}`)
