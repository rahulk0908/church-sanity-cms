import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'timeline',
  title: 'Timeline',
  type: 'document',
  fields: [
    defineField({name: 'year', type: 'string', title: 'Year'}),
    defineField({name: 'headline', type: 'string', title: 'Headline'}),
    defineField({name: 'description', type: 'text', title: 'Description'}),
  ],
})
