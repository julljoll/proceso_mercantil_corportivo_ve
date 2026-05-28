import type { CollectionConfig } from 'payload/types'

export const Accionistas: CollectionConfig = {
  slug: 'accionistas',
  admin: {
    useAsTitle: 'nombre',
    group: 'Mercantil Corporativo',
  },
  fields: [
    {
      name: 'sociedad',
      type: 'relationship',
      relationTo: 'sociedades',
      required: true,
    },
    {
      name: 'nombre',
      type: 'text',
      required: true,
    },
    {
      name: 'identificacion',
      type: 'text',
      required: true,
      label: 'Cédula / RIF',
    },
    {
      name: 'tipoPersona',
      type: 'select',
      required: true,
      options: [
        { label: 'Persona Natural', value: 'natural' },
        { label: 'Persona Jurídica', value: 'juridica' },
      ],
    },
    {
      name: 'numeroAcciones',
      type: 'number',
      required: true,
      defaultValue: 1,
      label: 'N° de Acciones',
    },
    {
      name: 'tipoAcciones',
      type: 'select',
      defaultValue: 'nominativas',
      options: [
        { label: 'Nominativas', value: 'nominativas' },
        { label: 'Al Portador', value: 'portador' },
      ],
    },
    {
      name: 'porcentajeParticipacion',
      type: 'number',
      label: '% Participación',
      admin: {
        placeholder: 'Calculado automáticamente',
      },
    },
  ],
}
