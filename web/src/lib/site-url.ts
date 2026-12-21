function resolveSiteUrl() {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    'http://localhost:3000'
  return url.replace(/\/+$/, '')
}

/** Public origin used for canonical URLs, Open Graph URLs, the sitemap and structured data. */
export const siteUrl = resolveSiteUrl()

export const absoluteUrl = (path: string) => new URL(path, `${siteUrl}/`).toString()

/** Search engines are only allowed to index production deployments. */
export const allowIndexing = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === 'production' : true
