import {cacheLife, cacheTag} from 'next/cache'
import {fallbackContent, type SiteContent} from '@/content/fallback'
import {client} from './client'
import {SITE_CONTENT_QUERY} from './queries'
import {withFallback} from './with-fallback'

export async function getSiteContent(): Promise<SiteContent> {
  'use cache'
  cacheLife('minutes')
  cacheTag('sanity')

  try {
    const data = await client.fetch(SITE_CONTENT_QUERY)
    return withFallback(fallbackContent, data)
  } catch (error) {
    console.warn('Could not load content from Sanity, using fallback content.', error)
    return fallbackContent
  }
}
