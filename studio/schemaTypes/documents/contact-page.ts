import {defineField, defineType} from 'sanity'
import {EnvelopeIcon} from '@sanity/icons/Envelope'

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  icon: EnvelopeIcon,
  description: 'The phone number and email come from Site Settings.',
  fields: [
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'intro', type: 'text', rows: 3}),
    defineField({
      name: 'closingNote',
      type: 'string',
      description: 'Line under the contact cards. Leave empty to show "Proudly serving homeowners across <service area>."',
    }),
  ],
  preview: {
    prepare: () => ({title: 'Contact Page'}),
  },
})
