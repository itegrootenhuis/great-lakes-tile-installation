import {defineField, defineType} from 'sanity'
import {EnvelopeIcon} from '@sanity/icons/Envelope'

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  icon: EnvelopeIcon,
  description: 'The email address itself comes from Site Settings.',
  fields: [
    defineField({name: 'eyebrow', type: 'string', description: 'Small label above the heading.'}),
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'intro', type: 'text', rows: 3}),
    defineField({
      name: 'emailCard',
      title: 'Email card',
      type: 'object',
      options: {collapsible: false},
      fields: [
        defineField({name: 'label', type: 'string', description: 'Small label above the email address.'}),
        defineField({name: 'hint', type: 'string', description: 'Line under the email address.'}),
      ],
    }),
    defineField({
      name: 'closingNote',
      type: 'string',
      description:
        'Line under the email card. Leave empty to show "Proudly serving homeowners across <service area>."',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      options: {collapsible: true, collapsed: true},
    }),
  ],
  preview: {
    prepare: () => ({title: 'Contact Page'}),
  },
})
