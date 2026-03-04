import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'bibleVerse',
  title: 'Bible Verse',
  type: 'document',
  fields: [
    defineField({
      name: 'book',
      title: 'Book',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'verse',
      title: 'Verse',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
  ],
})
