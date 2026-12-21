import {defineArrayMember, defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons/Home'

const cardSectionFields = [
  defineField({name: 'eyebrow', type: 'string', description: 'Small label above the heading.'}),
  defineField({name: 'heading', type: 'string'}),
  defineField({name: 'intro', title: 'Subheading', type: 'text', rows: 3}),
  defineField({
    name: 'items',
    title: 'Cards',
    type: 'array',
    description: 'Add, remove or drag to reorder. Each card needs a title and a description to show.',
    of: [defineArrayMember({type: 'feature'})],
  }),
]

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero (top of the page)',
      type: 'object',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({
          name: 'eyebrow',
          type: 'string',
          description: 'Small label above the heading. Leave empty to show "Serving <service area>".',
        }),
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'lead', title: 'Intro text', type: 'text', rows: 3}),
        defineField({name: 'primaryCtaLabel', title: 'Button label', type: 'string'}),
        defineField({
          name: 'primaryCtaTarget',
          title: 'Button opens',
          type: 'string',
          options: {
            list: [
              {title: 'The Get a Quote page', value: 'quote'},
              {title: 'An email to the Site Settings address', value: 'email'},
            ],
            layout: 'radio',
          },
          initialValue: 'quote',
        }),
      ],
    }),
    defineField({
      name: 'services',
      title: 'Services section ("What we install")',
      type: 'object',
      options: {collapsible: true, collapsed: false},
      fields: cardSectionFields,
    }),
    defineField({
      name: 'gallery',
      title: 'Photo gallery (below "What we install")',
      type: 'object',
      description: 'A swipeable carousel of project photos. The section is hidden until at least one photo is added.',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'eyebrow', type: 'string', description: 'Small label above the heading.'}),
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'intro', title: 'Subheading', type: 'text', rows: 3}),
        defineField({
          name: 'images',
          title: 'Photos',
          type: 'array',
          description: 'Add, remove or drag to reorder. Landscape photos work best; set the hotspot to choose what stays in frame.',
          options: {layout: 'grid'},
          of: [
            defineArrayMember({
              type: 'image',
              options: {hotspot: true},
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt text',
                  type: 'string',
                  description: 'Describe the photo for people using screen readers, e.g. "Walk-in shower with white subway tile".',
                  validation: (rule) => rule.required().warning('Alt text helps accessibility and search.'),
                }),
                defineField({
                  name: 'caption',
                  type: 'string',
                  description: 'Optional. Shown under the photo.',
                }),
              ],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'whyUs',
      title: 'Why us section ("Why Great Lakes")',
      type: 'object',
      options: {collapsible: true, collapsed: false},
      fields: cardSectionFields,
    }),
    defineField({
      name: 'quote',
      title: 'Quote section (bottom of the page)',
      type: 'object',
      description: 'The message and button inside this section come from the Quote Page document.',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'eyebrow', type: 'string', description: 'Small label above the heading.'}),
        defineField({name: 'heading', type: 'string'}),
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
    prepare: () => ({title: 'Home Page'}),
  },
})
