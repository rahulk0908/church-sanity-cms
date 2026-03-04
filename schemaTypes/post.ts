export default {
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    {name: 'tag', type: 'string', title: 'Tag'},
    {name: 'headline', type: 'string', title: 'Headline'},
    {name: 'date', type: 'date', title: 'Date'},
    {name: 'description', type: 'text', title: 'Description'},
  ],
}
