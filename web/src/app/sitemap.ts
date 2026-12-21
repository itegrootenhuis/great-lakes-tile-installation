import type {MetadataRoute} from 'next'
import {absoluteUrl} from '@/lib/site-url'
import {getSiteContent} from '@/sanity/content'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const {home, contact, quote} = await getSiteContent()

  const pages = [
    {path: '/', page: home, priority: 1},
    {path: '/quote', page: quote, priority: 0.8},
    {path: '/contact', page: contact, priority: 0.8},
  ]

  return pages
    .filter(({page}) => !page.seo.noIndex)
    .map(({path, page, priority}) => ({
      url: absoluteUrl(path),
      ...(page._updatedAt && {lastModified: new Date(page._updatedAt)}),
      changeFrequency: 'monthly',
      priority,
    }))
}
