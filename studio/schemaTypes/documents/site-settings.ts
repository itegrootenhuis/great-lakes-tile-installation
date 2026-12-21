import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

const DEFAULT_EMAIL_BODY = `Hello Great Lakes Tile Installation,

I'm interested in receiving a free quote for an upcoming project.

Name:

Phone Number:

Project Location:

Project Description:

Thank you!`

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'business', title: 'Business', default: true},
    {name: 'contact', title: 'Contact details'},
    {name: 'headerFooter', title: 'Header & footer'},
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
      name: 'serviceArea',
      type: 'string',
      group: 'business',
      description: 'For example "Michigan" or "West Michigan". Used in the home page hero label and contact page.',
    }),
    defineField({
      name: 'phone',
      type: 'string',
      group: 'contact',
      description:
        'Not shown on the website. If filled in, it is included in the business details Google reads (structured data).',
    }),
    defineField({
      name: 'email',
      type: 'string',
      group: 'contact',
      description: 'Used by every "Email" button on the site and shown in the footer and on the contact page.',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'emailSubject',
      title: 'Email subject',
      type: 'string',
      group: 'contact',
      description: 'Pre-filled subject line when a visitor clicks any email link or button on the site.',
      initialValue: 'Quote Request',
    }),
    defineField({
      name: 'emailBody',
      title: 'Email body',
      type: 'text',
      rows: 14,
      group: 'contact',
      description: 'Pre-filled message when a visitor clicks any email link or button on the site. Line breaks are kept.',
      initialValue: DEFAULT_EMAIL_BODY,
    }),
    defineField({
      name: 'headerCtaLabel',
      title: 'Header button label',
      type: 'string',
      group: 'headerFooter',
      description: 'The button in the top right of the site. It opens an email to the address above.',
    }),
    defineField({
      name: 'footer',
      type: 'object',
      group: 'headerFooter',
      options: {collapsible: false},
      fields: [
        defineField({name: 'heading', type: 'string', description: 'Large text at the top left of the footer.'}),
        defineField({name: 'text', type: 'string', description: 'Line under the footer heading.'}),
        defineField({
          name: 'copyright',
          title: 'Copyright line',
          type: 'string',
          description: 'Bottom line of the footer, e.g. "© Great Lakes Tile Installation. All rights reserved."',
        }),
      ],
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
