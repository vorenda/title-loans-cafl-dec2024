import type { GlobalConfig } from 'payload'

export const Settings: GlobalConfig = {
  slug: 'settings',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'siteName', type: 'text', defaultValue: 'Title Loans Pro' },
    { name: 'tagline', type: 'text' },
    { name: 'primaryPhone', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'address', type: 'textarea' },
    { name: 'businessHours', type: 'text' },
    { name: 'globalDisclaimer', type: 'textarea' },
    { name: 'footerText', type: 'textarea' },
    { name: 'socialLinks', type: 'array', fields: [
      { name: 'platform', type: 'text' },
      { name: 'url', type: 'text' }
    ]},
    { name: 'trustBadges', type: 'array', fields: [
      { name: 'name', type: 'text' },
      { name: 'image', type: 'upload', relationTo: 'media' }
    ]},
  ],
}
