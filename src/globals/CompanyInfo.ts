import type { GlobalConfig } from 'payload'

export const CompanyInfo: GlobalConfig = {
  slug: 'company-info',
  fields: [
    {
      name: 'timeline',
      type: 'array',
      fields: [
        {
          name: 'year',
          type: 'text',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'mission',
      type: 'textarea',
      required: true,
    },
    {
      name: 'vision',
      type: 'textarea',
      required: true,
    },
    {
      name: 'factoryDescription',
      type: 'textarea',
      required: true,
    },
    {
      name: 'factoryHighlights',
      type: 'array',
      fields: [
        {
          name: 'text',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'certifications',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'text',
          required: true,
        },
        {
          name: 'icon',
          type: 'text',
          required: true,
          admin: {
            description: 'lucide-react ikon adı, örn. "award" (bkz. lucide.dev/icons)',
          },
        },
      ],
    },
  ],
}
