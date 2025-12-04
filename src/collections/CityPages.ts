import type { CollectionConfig } from 'payload'

export const CityPages: CollectionConfig = {
  slug: 'city-pages',
  admin: {
    useAsTitle: 'cityName',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'cityName', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'location', type: 'relationship', relationTo: 'locations' },
    { name: 'statePage', type: 'relationship', relationTo: 'state-pages' },
    { name: 'heroHeadline', type: 'text' },
    { name: 'heroSubheadline', type: 'text' },
    { name: 'localProofSection', type: 'richText' },
    { name: 'landmarksContent', type: 'textarea' },
    { name: 'highwaysContent', type: 'textarea' },
    { name: 'localPhone', type: 'text' },
    { name: 'servicesIntro', type: 'textarea' },
    { name: 'whyChooseUs', type: 'array', fields: [
      { name: 'title', type: 'text' },
      { name: 'description', type: 'textarea' }
    ]},
    { name: 'complianceSection', type: 'richText' },
    { name: 'nearbyLocations', type: 'relationship', relationTo: 'locations', hasMany: true },
    { name: 'metaTitle', type: 'text' },
    { name: 'metaDescription', type: 'textarea' },
    { name: 'schemaMarkup', type: 'json' },
  ],
}
