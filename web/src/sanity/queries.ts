import {defineQuery} from 'next-sanity'

export const SITE_CONTENT_QUERY = defineQuery(`{
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    businessName, tagline, serviceArea, phone, email, seoDescription
  },
  "home": *[_type == "homePage" && _id == "homePage"][0]{
    hero{eyebrow, heading, lead, primaryCtaLabel},
    services{eyebrow, heading, intro, items[]{_key, title, description}},
    whyUs{eyebrow, heading, intro, items[]{_key, title, description}},
    quote{eyebrow, heading}
  },
  "contact": *[_type == "contactPage" && _id == "contactPage"][0]{eyebrow, heading, intro, closingNote},
  "quote": *[_type == "quotePage" && _id == "quotePage"][0]{eyebrow, heading, intro, fallback{heading, text}}
}`)
