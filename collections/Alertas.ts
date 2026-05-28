import type { CollectionConfig } from 'payload/types'

export const Alertas: CollectionConfig = {
  slug: 'alertas',
  admin: {
    useAsTitle: 'mensaje',
    group: 'Litigación',
    defaultColumns: ['demanda', 'tipo', 'fechaAlerta', 'leida'],
  },
  fields: [
    { name: 'demanda', type: 'relationship', relationTo: 'demandas-mercantiles', required: true },
    {
      name: 'tipo', type: 'select', required: true,
      options: [
        { label: 'Vencimiento', value: 'vencimiento' },
        { label: 'Audiencia', value: 'audiencia' },
        { label: 'Notificación', value: 'notificacion' },
        { label: 'Recordatorio', value: 'recordatorio' },
      ],
    },
    { name: 'mensaje', type: 'textarea', required: true },
    { name: 'fechaAlerta', type: 'date', required: true },
    { name: 'leida', type: 'checkbox', defaultValue: false },
    { name: 'enviada', type: 'checkbox', defaultValue: false },
  ],
}
