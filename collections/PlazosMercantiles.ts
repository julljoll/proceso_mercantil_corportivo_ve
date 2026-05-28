import type { CollectionConfig } from 'payload/types'

export const PlazosMercantiles: CollectionConfig = {
  slug: 'plazos-mercantiles',
  admin: {
    useAsTitle: 'concepto',
    group: 'Mercantil Corporativo',
    defaultColumns: ['concepto', 'sociedad', 'fechaVencimiento', 'estado', 'diasRestantes'],
  },
  fields: [
    {
      name: 'sociedad',
      type: 'relationship',
      relationTo: 'sociedades',
      required: true,
    },
    {
      name: 'concepto',
      type: 'text',
      required: true,
      label: 'Concepto',
    },
    {
      name: 'articulo',
      type: 'text',
      label: 'Artículo',
    },
    {
      name: 'fechaInicio',
      type: 'date',
      required: true,
      label: 'Fecha de Inicio',
    },
    {
      name: 'fechaVencimiento',
      type: 'date',
      required: true,
      label: 'Fecha de Vencimiento',
    },
    {
      name: 'tipo',
      type: 'select',
      required: true,
      options: [
        { label: 'Días Continuos', value: 'continuos' },
        { label: 'Días Hábiles', value: 'habiles' },
      ],
    },
    {
      name: 'estado',
      type: 'select',
      defaultValue: 'pendiente',
      options: [
        { label: 'Pendiente', value: 'pendiente' },
        { label: 'Cumplido', value: 'cumplido' },
        { label: 'Vencido', value: 'vencido' },
        { label: 'Próximo', value: 'proximo' },
      ],
    },
    {
      name: 'diasRestantes',
      type: 'number',
      label: 'Días Restantes',
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'notificaciones',
      type: 'number',
      defaultValue: 0,
      label: 'Notificaciones Enviadas',
    },
  ],
}
