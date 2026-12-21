import type {Metadata} from 'next'
import type {SiteContent} from '@/content/fallback'
import {urlFor} from '@/sanity/image'
import {allowIndexing} from './site-url'

type Settings = SiteContent['settings']
type PageSeo = {
  title: string
  description: string
  image: Settings['defaultSeo']['image']
  noIndex?: boolean
}

const DEFAULT_OG_IMAGE = {url: '/og-image.png', width: 1200, height: 630}

function shareImage(image: PageSeo['image'], settings: Settings, alt: string) {
  const source = image ?? settings.defaultSeo.image
  if (!source) return {...DEFAULT_OG_IMAGE, alt}
  return {
    url: urlFor(source).width(1200).height(630).fit('crop').auto('format').url(),
    width: 1200,
    height: 630,
    alt,
  }
}

/**
 * Full metadata for a page: title, description, canonical URL, robots, Open Graph and Twitter.
 * Without a `path` it returns site-wide defaults with no canonical URL.
 */
export function buildMetadata(seo: PageSeo, settings: Settings, path?: string): Metadata {
  const image = shareImage(seo.image, settings, settings.businessName)
  const index = allowIndexing && !seo.noIndex

  return {
    title: {absolute: seo.title},
    description: seo.description,
    ...(path && {alternates: {canonical: path}}),
    robots: index ? {index: true, follow: true} : {index: false, follow: true},
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: settings.businessName,
      ...(path && {url: path}),
      title: seo.title,
      description: seo.description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [image],
    },
  }
}
