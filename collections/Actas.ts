import type { CollectionConfig } from 'payload/types'

export const Actas: CollectionConfig = {
  slug: 'actas',
  admin: {
    useAsTitle: 'numeroActa',
    group: 'Mercantil Corporativo',
    defaultColumns: ['numeroActa', 'tipo', 'sociedad', 'fecha', 'estado'],
  },
  fields: [
    {
      name: 'asamblea',
      type: 'relationship',
      relationTo: 'asambleas',
      required: true,
    },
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
      name: 'fecha',
      type: 'date',
      required: true,
    },
    {
      name: 'contenido',
      type: 'textarea',
      required: true,
      label: 'Contenido del Acta',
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
    {
      name: 'libroFolio',
      type: 'text',
      label: 'Libro / Folio',
    },
    {
      name: 'fechaRegistroMercantil',
      type: 'date',
      label: 'Fecha Registro Mercantil',
    },
  ],
}
