import type { CollectionConfig } from 'payload'

export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    useAsTitle: 'email',
  },
  access: {
    read: () => true,
    create: () => true,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', required: true },
    { name: 'city', type: 'text' },
    { name: 'state', type: 'text' },
    { name: 'service', type: 'text' },
    { name: 'vehicleYear', type: 'text' },
    { name: 'vehicleMake', type: 'text' },
    { name: 'vehicleModel', type: 'text' },
    { name: 'loanAmount', type: 'text' },
    { name: 'message', type: 'textarea' },
    { name: 'source', type: 'text' },
    { name: 'status', type: 'select', options: ['new', 'contacted', 'qualified', 'converted', 'closed'], defaultValue: 'new' },
  ],
}
