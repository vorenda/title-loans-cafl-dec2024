import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'category', type: 'text' },
    { name: 'shortDescription', type: 'textarea' },
    { name: 'fullDescription', type: 'richText' },
    { name: 'benefits', type: 'array', fields: [{ name: 'benefit', type: 'text' }] },
    { name: 'requirements', type: 'array', fields: [{ name: 'requirement', type: 'text' }] },
    { name: 'process', type: 'array', fields: [
      { name: 'step', type: 'number' },
      { name: 'title', type: 'text' },
      { name: 'description', type: 'textarea' }
    ]},
    { name: 'faqs', type: 'array', fields: [
      { name: 'question', type: 'text' },
      { name: 'answer', type: 'textarea' }
    ]},
    { name: 'keywords', type: 'array', fields: [{ name: 'keyword', type: 'text' }] },
    { name: 'relatedServices', type: 'relationship', relationTo: 'services', hasMany: true },
    { name: 'metaTitle', type: 'text' },
    { name: 'metaDescription', type: 'textarea' },
  ],
}
