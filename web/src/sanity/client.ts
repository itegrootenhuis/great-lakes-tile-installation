import {createClient} from 'next-sanity'
import {apiVersion, dataset, projectId} from './env'

// Reads published content from the public dataset, so no token is needed.
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
})
