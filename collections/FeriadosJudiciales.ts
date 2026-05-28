import type { CollectionConfig } from 'payload/types'

export const FeriadosJudiciales: CollectionConfig = {
  slug: 'feriados-judiciales',
  admin: {
    useAsTitle: 'descripcion',
    group: 'Configuración',
    defaultColumns: ['fecha', 'descripcion', 'tipo', 'recurrente'],
  },
  fields: [
    {
      name: 'fecha',
      type: 'date',
      required: true,
      unique: true,
    },
    {
      name: 'descripcion',
      type: 'text',
      required: true,
    },
    {
      name: 'tipo',
      type: 'select',
      required: true,
      options: [
        { label: 'Nacional', value: 'nacional' },
        { label: 'Judicial', value: 'judicial' },
        { label: 'Mercantil', value: 'mercantil' },
      ],
    },
    {
      name: 'recurrente',
      type: 'checkbox',
      defaultValue: true,
      label: '¿Se repite cada año?',
    },
  ],
}
