import { type SchemaTypeDefinition } from 'sanity'
import project from './schemaTypes/project'
import focusArea from './schemaTypes/focusArea'
import hero from './schemaTypes/hero'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [project, focusArea, hero],
}