import type { CollectionConfig } from 'payload'

export const Dealers: CollectionConfig = {
  slug: 'dealers',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'city',
      type: 'text',
      required: true,
    },
    {
      name: 'district',
      type: 'text',
      required: false,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
    },
    {
      name: 'type',
      type: 'select',
      hasMany: true,
      options: [
        {
          label: 'Satış Bayisi',
          value: 'sales',
        },
        {
          label: 'Yetkili Servis',
          value: 'service',
        },
      ],
    },
    {
      name: 'mapLink',
      type: 'text',
      required: false,
    },
  ],
}
