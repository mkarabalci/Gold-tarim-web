import type { CollectionConfig } from 'payload'

import { formatSlug } from './hooks/formatSlug'

export const Products: CollectionConfig = {
  slug: 'products',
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
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        readOnly: true,
      },
      hooks: {
        beforeValidate: [formatSlug('name')],
      },
    },
    {
      name: 'series',
      type: 'relationship',
      relationTo: 'series',
      hasMany: false,
      required: true,
    },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'brochure',
      type: 'upload',
      relationTo: 'media',
      hasMany: false,
      required: false,
    },
    {
      name: 'specs',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'value',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'tags',
      type: 'select',
      hasMany: true,
      options: [
        {
          label: 'Çok Satan',
          value: 'best-seller',
        },
        {
          label: 'Yeni',
          value: 'new',
        },
        {
          label: 'Öne Çıkan',
          value: 'featured',
        },
      ],
    },
  ],
}
