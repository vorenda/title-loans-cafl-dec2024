import type { CollectionConfig } from 'payload'

export const Locations: CollectionConfig = {
  slug: 'locations',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'stateCode', type: 'text', required: true },
    { name: 'stateName', type: 'text' },
    { name: 'county', type: 'text' },
    { name: 'population', type: 'number' },
    { name: 'areaCode', type: 'text' },
    { name: 'localPhone', type: 'text' },
    { name: 'landmarks', type: 'array', fields: [{ name: 'landmark', type: 'text' }] },
    { name: 'highways', type: 'array', fields: [{ name: 'highway', type: 'text' }] },
    { name: 'exits', type: 'array', fields: [{ name: 'exit', type: 'text' }] },
    { name: 'neighboringCities', type: 'relationship', relationTo: 'locations', hasMany: true },
    { name: 'latitude', type: 'number' },
    { name: 'longitude', type: 'number' },
  ],
}
