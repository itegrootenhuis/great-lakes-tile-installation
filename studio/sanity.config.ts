import {defineConfig, defineSingleton} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes, singletonTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Great Lakes Tile Installation',

  projectId: 'hi2c2h3n',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },

  document: {
    // Each singleton's document ID matches its type name; the web app queries by these IDs.
    singletons: singletonTypes.map((type) => defineSingleton({documentId: type, schemaType: type})),
  },
})
