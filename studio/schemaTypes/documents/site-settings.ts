import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'business', title: 'Business', default: true},
    {name: 'contact', title: 'Contact details'},
    {name: 'local', title: 'Local SEO'},
    {name: 'seo', title: 'SEO defaults'},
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
      description: 'Short line used in the footer.',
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
      name: 'address',
      title: 'Business location',
      type: 'object',
      group: 'local',
      description:
        'Used in the structured data Google reads for local results. Only the city and state are shown, never a street address.',
      options: {collapsible: false},
      fields: [
        defineField({name: 'city', type: 'string'}),
        defineField({
          name: 'region',
          title: 'State',
          type: 'string',
          description: 'Two-letter code, e.g. MI.',
          validation: (rule) => rule.length(2).uppercase(),
        }),
        defineField({name: 'postalCode', title: 'ZIP code', type: 'string'}),
      ],
    }),
    defineField({
      name: 'areaServed',
      title: 'Areas served',
      type: 'array',
      group: 'local',
      description: 'Cities, counties or regions you work in, e.g. "Grand Rapids" or "Kent County".',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'socialLinks',
      title: 'Profile links',
      type: 'array',
      group: 'local',
      description: 'Google Business Profile, Facebook, Instagram, Houzz, etc.',
      of: [defineArrayMember({type: 'url'})],
    }),
    defineField({
      name: 'defaultSeo',
      title: 'SEO defaults',
      type: 'object',
      group: 'seo',
      description:
        'The share image is used on every page without its own. The title and description are used on pages with no SEO copy of their own, such as the 404 page.',
      options: {collapsible: false},
      fields: [
        defineField({
          name: 'title',
          title: 'Default page title',
          type: 'string',
          validation: (rule) => rule.max(65).warning('Google usually shows about 60 characters.'),
        }),
        defineField({
          name: 'description',
          title: 'Default meta description',
          type: 'text',
          rows: 3,
          validation: (rule) =>
            rule.max(160).warning('Search engines usually cut descriptions off around 155–160 characters.'),
        }),
        defineField({
          name: 'image',
          title: 'Default social share image',
          type: 'image',
          description: '1200×630 works best. Leave empty to use the logo card.',
          options: {hotspot: true},
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Site Settings'}),
  },
})
