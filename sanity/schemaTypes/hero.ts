// sanity/schemaTypes/hero.ts
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'hero',
  title: 'Hero Section',
  type: 'document',
  fields: [
    defineField({
      name: 'heading',
      title: 'Main Heading',
      type: 'string',
      description: 'Use <span> tags for italics if needed, or just plain text.',
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
    }),
    defineField({
      name: 'ctaButtons',
      title: 'CTA Buttons',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', type: 'string', title: 'Button Label' },
            { name: 'link', type: 'string', title: 'URL/Anchor Link' },
            { 
              name: 'style', 
              type: 'string', 
              title: 'Style',
              options: { list: ['Primary (Black)', 'Secondary (White)'] }
            }
          ]
        }
      ]
    }),
  ],
})