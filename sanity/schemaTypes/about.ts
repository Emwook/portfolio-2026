import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'about',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Main Title', type: 'string' }),
    defineField({ name: 'philosophy', title: 'Philosophy Statement', type: 'text' }),
    defineField({ name: 'bio', title: 'Brief Bio', type: 'text' }),
    defineField({ 
      name: 'principles', 
      title: 'Core Principles', 
      type: 'array', 
      of: [{ type: 'string' }],
      description: 'e.g., Physics-first, Technical Leadership, Chaos Theory'
    }),
    defineField({ 
      name: 'currentInterests', 
      title: 'Current Interests', 
      type: 'array', 
      of: [{ type: 'string' }] 
    }),
    defineField({ name: 'ctaText', title: 'Call to Action Text', type: 'string' }),
    defineField({ name: 'email', title: 'Contact Email', type: 'string' }),
    defineField({ name: 'github', title: 'GitHub link', type: 'string' }),
    defineField({ name: 'linkedin', title: 'Linkedin link', type: 'string' }),
  ],
})