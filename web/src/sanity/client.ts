import {createClient} from 'next-sanity'
import {apiVersion, dataset, projectId} from './env'

// Reads published content from the public dataset, so no token is needed.
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Skip the CDN in development so edits published in Studio show up right away.
  useCdn: process.env.NODE_ENV === 'production',
  perspective: 'published',
})
