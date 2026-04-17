import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'focusArea',
  title: 'Focus Area',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'e.g., Physics-Informed AI'
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'Keep it to 2-3 sentences for better balance.'
    }),
    defineField({
      name: 'pinnedProjects',
      title: 'Featured Work',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'project' }] 
        }
      ],
      validation: (Rule) => Rule.max(3).error('Keep it curated—max 3 projects.')
    }),
  ],
})