import {defineArrayMember, defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons/Home'

const sectionHeadingFields = [
  defineField({name: 'eyebrow', type: 'string', description: 'Small label above the heading.'}),
  defineField({name: 'heading', type: 'string'}),
]

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'services', title: 'Services'},
    {name: 'whyUs', title: 'Why us'},
    {name: 'quote', title: 'Quote section'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'hero',
      type: 'object',
      group: 'hero',
      options: {collapsible: false},
      fields: [
        defineField({
          name: 'eyebrow',
          type: 'string',
          description: 'Small label above the heading. Leave empty to show "Serving <service area>".',
        }),
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'lead', title: 'Intro text', type: 'text', rows: 3}),
        defineField({name: 'primaryCtaLabel', title: 'Quote button label', type: 'string'}),
      ],
    }),
    defineField({
      name: 'services',
      type: 'object',
      group: 'services',
      options: {collapsible: false},
      fields: [
        ...sectionHeadingFields,
        defineField({name: 'intro', type: 'text', rows: 2}),
        defineField({
          name: 'items',
          title: 'Services',
          type: 'array',
          of: [defineArrayMember({type: 'feature'})],
        }),
      ],
    }),
    defineField({
      name: 'whyUs',
      title: 'Why us',
      type: 'object',
      group: 'whyUs',
      options: {collapsible: false},
      fields: [
        ...sectionHeadingFields,
        defineField({name: 'intro', type: 'text', rows: 3}),
        defineField({
          name: 'items',
          title: 'Reasons',
          type: 'array',
          of: [defineArrayMember({type: 'feature'})],
        }),
      ],
    }),
    defineField({
      name: 'quote',
      title: 'Quote section',
      type: 'object',
      group: 'quote',
      description: 'The section at the bottom of the home page that holds the quote widget.',
      options: {collapsible: false},
      fields: sectionHeadingFields,
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    prepare: () => ({title: 'Home Page'}),
  },
})
