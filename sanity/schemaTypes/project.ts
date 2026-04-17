import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'link',
      title: 'Project Link',
      type: 'url',
    }),
    defineField({
      name: 'pinned',
      title: 'Pin to Homepage',
      type: 'boolean',
      initialValue: false,
      description: 'Switch this on to show this project in the "Selected Works" section.',
    }),
    defineField({
      name: 'github',
      title: 'GitHub Link',
      type: 'url',
      description: 'The repository URL for the source code.',
    }),
    defineField({
        name: 'orderRank',
        title: 'Order Rank',
        type: 'number',
        description: 'Lower numbers appear first (e.g., 1, 2, 3)',
    }),
    defineField({
        name: 'accentColor',
        title: 'Accent Color',
        type: 'string',
        options: {
            list: [
            { title: 'Theme Default', value: 'default' },
            { title: 'Blue', value: 'blue' },
            { title: 'Red', value: 'red' },
            { title: 'Green', value: 'green' },
            ],
        },
        initialValue: 'default',
    }),
  ],
})