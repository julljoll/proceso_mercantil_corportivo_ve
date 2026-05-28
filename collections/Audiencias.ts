import type { CollectionConfig } from 'payload/types'

export const Audiencias: CollectionConfig = {
  slug: 'audiencias',
  admin: {
    useAsTitle: 'id',
    group: 'Litigación',
    defaultColumns: ['demanda', 'tipo', 'fecha', 'hora', 'realizada'],
  },
  fields: [
    { name: 'demanda', type: 'relationship', relationTo: 'demandas-mercantiles', required: true },
    {
      name: 'tipo', type: 'select', required: true,
      options: [
        { label: 'Preliminar', value: 'preliminar' },
        { label: 'Conciliación', value: 'conciliacion' },
        { label: 'Pruebas', value: 'pruebas' },
        { label: 'Informes', value: 'informes' },
        { label: 'Sentencia', value: 'sentencia' },
        { label: 'Otra', value: 'otra' },
      ],
    },
    { name: 'fecha', type: 'date', required: true },
    { name: 'hora', type: 'text' },
    { name: 'lugar', type: 'text' },
    { name: 'notas', type: 'textarea' },
    { name: 'realizada', type: 'checkbox', defaultValue: false },
    { name: 'resultado', type: 'textarea' },
  ],
}
