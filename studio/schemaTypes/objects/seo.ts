import {defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  icon: SearchIcon,
  description: 'Optional. Leave fields empty to use the built-in defaults written for this page.',
  options: {collapsible: true, collapsed: false},
  fields: [
    defineField({
      name: 'title',
      title: 'Page title',
      type: 'string',
      description:
        'The full title shown in Google results and browser tabs, e.g. "Michigan Tile Installer | Great Lakes Tile Installation".',
      validation: (rule) => rule.max(65).warning('Google usually shows about 60 characters.'),
    }),
    defineField({
      name: 'description',
      title: 'Meta description',
      type: 'text',
      rows: 3,
      description: 'The summary shown under the title in search results.',
      validation: (rule) =>
        rule.max(160).warning('Search engines usually cut descriptions off around 155–160 characters.'),
    }),
    defineField({
      name: 'image',
      title: 'Social share image',
      type: 'image',
      description: 'Shown when the page is shared on Facebook, LinkedIn, texts, etc. 1200×630 works best.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
