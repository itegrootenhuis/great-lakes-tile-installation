import {defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'business', title: 'Business', default: true},
    {name: 'contact', title: 'Contact details'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'businessName',
      type: 'string',
      group: 'business',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      group: 'business',
      description: 'Short line used in the footer and the default page title.',
    }),
    defineField({
      name: 'serviceArea',
      type: 'string',
      group: 'business',
      description: 'For example "Michigan" or "West Michigan".',
    }),
    defineField({
      name: 'phone',
      type: 'string',
      group: 'contact',
      description: 'Shown as written, e.g. (616) 555-0123.',
    }),
    defineField({
      name: 'email',
      type: 'string',
      group: 'contact',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Default meta description',
      type: 'text',
      rows: 2,
      group: 'seo',
      validation: (rule) => rule.max(160).warning('Search engines truncate after ~160 characters.'),
    }),
  ],
  preview: {
    prepare: () => ({title: 'Site Settings'}),
  },
})
