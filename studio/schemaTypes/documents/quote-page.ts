import {defineField, defineType} from 'sanity'
import {BillIcon} from '@sanity/icons/Bill'

export const quotePage = defineType({
  name: 'quotePage',
  title: 'Quote Page',
  type: 'document',
  icon: BillIcon,
  description:
    'Copy for the /quote page. The quote widget itself is configured in the web app code, not here.',
  fields: [
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'intro', type: 'text', rows: 2}),
    defineField({
      name: 'fallback',
      title: 'Message while the quote widget is off',
      type: 'object',
      description: 'Shown on /quote and the home page quote section until the widget is enabled.',
      options: {collapsible: false},
      fields: [
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'text', type: 'text', rows: 2}),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Quote Page'}),
  },
})
