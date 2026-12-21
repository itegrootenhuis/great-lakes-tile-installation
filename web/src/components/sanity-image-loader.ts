import type {ImageLoader} from 'next/image'

/**
 * Resizes a Sanity CDN URL (or a local file) to the width next/image asks for.
 * If the URL has a fixed `w`/`h` crop, the same aspect ratio is kept so the hotspot crop doesn't change.
 */
export const sanityImageLoader: ImageLoader = ({src, width, quality}) => {
  const url = new URL(src, 'http://localhost')
  const w = Number(url.searchParams.get('w'))
  const h = Number(url.searchParams.get('h'))
  url.searchParams.set('w', String(width))
  if (w && h) url.searchParams.set('h', String(Math.round((width * h) / w)))
  url.searchParams.set('q', String(quality ?? 75))
  url.searchParams.set('auto', 'format')
  return src.startsWith('/') ? `${url.pathname}${url.search}` : url.toString()
}
