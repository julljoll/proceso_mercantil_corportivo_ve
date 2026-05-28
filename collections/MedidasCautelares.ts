import type { CollectionConfig } from 'payload/types'

export const MedidasCautelares: CollectionConfig = {
  slug: 'medidas-cautelares',
  admin: {
    useAsTitle: 'id',
    group: 'Mercantil Corporativo',
    defaultColumns: ['demanda', 'tipo', 'bienes', 'decretada', 'fechaSolicitud'],
  },
  fields: [
    {
      name: 'demanda',
      type: 'relationship',
      relationTo: 'demandas-mercantiles',
      required: true,
    },
    {
      name: 'tipo',
      type: 'select',
      required: true,
      options: [
        { label: 'Embargo', value: 'embargo' },
        { label: 'Secuestro', value: 'secuestro' },
        { label: 'Prohibición de Enajenar y Gravar', value: 'prohibicion_enajenar' },
        { label: 'Nombramiento de Administrador', value: 'nombramiento_admin' },
      ],
    },
    {
      name: 'bienes',
      type: 'textarea',
      required: true,
      label: 'Bienes Objeto de la Medida',
    },
    {
      name: 'monto',
      type: 'number',
      label: 'Monto (Bs.)',
    },
    {
      name: 'decretada',
      type: 'checkbox',
      defaultValue: false,
      label: '¿Fue decretada?',
    },
    {
      name: 'fechaSolicitud',
      type: 'date',
      required: true,
      label: 'Fecha de Solicitud',
    },
    {
      name: 'fechaDecreto',
      type: 'date',
      label: 'Fecha del Decreto',
    },
  ],
}
