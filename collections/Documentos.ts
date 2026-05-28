import type { CollectionConfig } from 'payload/types'

export const Documentos: CollectionConfig = {
  slug: 'documentos',
  admin: {
    useAsTitle: 'nombre',
    group: 'Litigación',
    defaultColumns: ['nombre', 'tipo', 'demanda', 'fecha'],
  },
  fields: [
    { name: 'demanda', type: 'relationship', relationTo: 'demandas-mercantiles', required: true },
    { name: 'nombre', type: 'text', required: true },
    {
      name: 'tipo', type: 'select', required: true,
      options: [
        { label: 'Escrito', value: 'escrito' },
        { label: 'Prueba', value: 'prueba' },
        { label: 'Sentencia', value: 'sentencia' },
        { label: 'Notificación', value: 'notificacion' },
        { label: 'Poder', value: 'poder' },
        { label: 'Otro', value: 'otro' },
      ],
    },
    { name: 'fecha', type: 'date', required: true },
    { name: 'archivo', type: 'upload', relationTo: 'media' },
    { name: 'notas', type: 'textarea' },
  ],
}
