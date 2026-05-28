import type { CollectionConfig } from 'payload/types'

export const Asambleas: CollectionConfig = {
  slug: 'asambleas',
  admin: {
    useAsTitle: 'numeroActa',
    group: 'Mercantil Corporativo',
    defaultColumns: ['numeroActa', 'tipo', 'sociedad', 'fechaCelebracion', 'estado'],
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data.capitalPresente && data.sociedad) {
          return data
        }
      },
    ],
  },
  fields: [
    {
      name: 'sociedad',
      type: 'relationship',
      relationTo: 'sociedades',
      required: true,
    },
    {
      name: 'numeroActa',
      type: 'number',
      required: true,
      label: 'N° de Acta',
    },
    {
      name: 'tipo',
      type: 'select',
      required: true,
      options: [
        { label: 'Asamblea Ordinaria', value: 'ordinaria' },
        { label: 'Asamblea Extraordinaria', value: 'extraordinaria' },
        { label: 'Asamblea Especial', value: 'especial' },
        { label: 'Asamblea por Unanimidad', value: 'unanimidad' },
      ],
    },
    {
      name: 'fechaConvocatoria',
      type: 'date',
      required: true,
      label: 'Fecha de Convocatoria',
    },
    {
      name: 'fechaCelebracion',
      type: 'date',
      required: true,
      label: 'Fecha de Celebración',
    },
    {
      name: 'capitalPresente',
      type: 'number',
      label: 'Capital Presente (Bs.)',
    },
    {
      name: 'quorumPorcentaje',
      type: 'number',
      label: 'Quórum (%)',
    },
    {
      name: 'estado',
      type: 'select',
      defaultValue: 'borrador',
      options: [
        { label: 'Borrador', value: 'borrador' },
        { label: 'Firmada', value: 'firmada' },
        { label: 'Registrada', value: 'registrada' },
        { label: 'Anulada', value: 'anulada' },
      ],
    },
  ],
}
