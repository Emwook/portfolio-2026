import { type SchemaTypeDefinition } from 'sanity'
import project from './project'
import focusArea from './focusArea'
import hero from './hero'
import about from './about'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [project, focusArea, hero, about],
}