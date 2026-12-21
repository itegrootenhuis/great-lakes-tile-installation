import type {HomeAndConstructionBusiness, WebSite, WithContext} from 'schema-dts'
import {PLACEHOLDER_EMAIL, PLACEHOLDER_PHONE, type SiteContent} from '@/content/fallback'
import {absoluteUrl, siteUrl} from '@/lib/site-url'

type Props = {
  settings: SiteContent['settings']
  services: SiteContent['home']['services']['items']
}

function JsonLd({data}: {data: object}) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, '\\u003c')}}
    />
  )
}

/** HomeAndConstructionBusiness (a LocalBusiness subtype) + WebSite structured data, built from Site Settings. */
export function LocalBusinessJsonLd({settings, services}: Props) {
  const businessId = `${siteUrl}/#business`
  const {city, region, postalCode} = settings.address
  const areas = settings.areaServed.length ? settings.areaServed : [settings.serviceArea]

  const business: WithContext<HomeAndConstructionBusiness> = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': businessId,
    name: settings.businessName,
    description: settings.defaultSeo.description,
    slogan: settings.tagline,
    url: absoluteUrl('/'),
    logo: absoluteUrl('/logo.png'),
    image: absoluteUrl('/og-image.png'),
    ...(settings.phone !== PLACEHOLDER_PHONE && {telephone: settings.phone}),
    ...(settings.email !== PLACEHOLDER_EMAIL && {email: settings.email}),
    address: {
      '@type': 'PostalAddress',
      ...(city && {addressLocality: city}),
      addressRegion: region,
      ...(postalCode && {postalCode}),
      addressCountry: 'US',
    },
    areaServed: areas.map((name) => ({'@type': 'Place', name})),
    knowsAbout: services.map((service) => service.title),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tile installation services',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {'@type': 'Service', name: service.title, description: service.description},
      })),
    },
    ...(settings.socialLinks.length && {sameAs: settings.socialLinks}),
  }

  const website: WithContext<WebSite> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: settings.businessName,
    url: absoluteUrl('/'),
    publisher: {'@id': businessId},
  }

  return (
    <>
      <JsonLd data={business} />
      <JsonLd data={website} />
    </>
  )
}
