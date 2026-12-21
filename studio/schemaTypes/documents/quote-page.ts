import {defineField, defineType} from 'sanity'
import {BillIcon} from '@sanity/icons/Bill'

export const quotePage = defineType({
  name: 'quotePage',
  title: 'Quote Page',
  type: 'document',
  icon: BillIcon,
  description: 'Copy for the Get a Quote page. The quote widget itself is configured in the web app code.',
  fields: [
    defineField({name: 'eyebrow', type: 'string', description: 'Small label above the heading.'}),
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'intro', type: 'text', rows: 2}),
    defineField({
      name: 'fallback',
      title: 'Quote box (shown until the quote widget is turned on)',
      type: 'object',
      description: 'Appears on the Get a Quote page and in the quote section at the bottom of the home page.',
      options: {collapsible: false},
      fields: [
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'text', type: 'text', rows: 2}),
        defineField({
          name: 'buttonLabel',
          type: 'string',
          description: 'Opens an email to the Site Settings address.',
        }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      options: {collapsible: true, collapsed: true},
    }),
  ],
  preview: {
    prepare: () => ({title: 'Quote Page'}),
  },
})
