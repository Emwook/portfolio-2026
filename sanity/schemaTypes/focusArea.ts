import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'focusArea',
  title: 'Focus Area',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'pinnedProjects',
      title: 'Pinned Projects',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'project' }] }], 
      validation: (rule) => rule.max(3).warning('You should probably keep this to 3 or fewer projects for layout purposes.'),
    }),
  ],
})