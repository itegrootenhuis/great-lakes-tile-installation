import type {MetadataRoute} from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Great Lakes Tile Installation',
    short_name: 'Great Lakes Tile',
    description: 'Tile installation across Michigan.',
    start_url: '/',
    display: 'browser',
    background_color: '#f5f4f0',
    theme_color: '#1e3a56',
    icons: [
      {src: '/icon-192.png', sizes: '192x192', type: 'image/png'},
      {src: '/icon-512.png', sizes: '512x512', type: 'image/png'},
    ],
  }
}
