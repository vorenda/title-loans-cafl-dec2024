import type { CollectionConfig } from 'payload'

export const StatePages: CollectionConfig = {
  slug: 'state-pages',
  admin: {
    useAsTitle: 'stateName',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'stateCode', type: 'text', required: true, unique: true },
    { name: 'stateName', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true },
    { name: 'isLegal', type: 'checkbox', defaultValue: true },
    { name: 'maxApr', type: 'text' },
    { name: 'maxLoanAmount', type: 'text' },
    { name: 'maxLoanTerm', type: 'text' },
    { name: 'minLoanAmount', type: 'text' },
    { name: 'licensingAuthority', type: 'text' },
    { name: 'licensingPhone', type: 'text' },
    { name: 'regulations', type: 'richText' },
    { name: 'consumerProtections', type: 'array', fields: [{ name: 'protection', type: 'text' }] },
    { name: 'disclaimer', type: 'textarea' },
    { name: 'heroHeadline', type: 'text' },
    { name: 'heroSubheadline', type: 'text' },
    { name: 'metaTitle', type: 'text' },
    { name: 'metaDescription', type: 'textarea' },
  ],
}
