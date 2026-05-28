import type { CollectionConfig } from 'payload/types'

export const Sociedades: CollectionConfig = {
  slug: 'sociedades',
  admin: {
    useAsTitle: 'denominacion',
    group: 'Mercantil Corporativo',
    defaultColumns: ['denominacion', 'rif', 'tipo', 'estado', 'fechaConstitucion'],
  },
  fields: [
    {
      name: 'denominacion',
      type: 'text',
      required: true,
      unique: true,
      label: 'Denominación Social',
    },
    {
      name: 'rif',
      type: 'text',
      required: true,
      unique: true,
      label: 'RIF',
    },
    {
      name: 'tipo',
      type: 'select',
      required: true,
      options: [
        { label: 'Sociedad Anónima (SA)', value: 'SA' },
        { label: 'Responsabilidad Limitada (SRL)', value: 'SRL' },
        { label: 'Comandita Simple (SCS)', value: 'SCS' },
        { label: 'Comandita por Acciones (CA)', value: 'CA' },
        { label: 'Comandita por Acciones (SCA)', value: 'SCA' },
      ],
    },
    {
      name: 'estado',
      type: 'select',
      defaultValue: 'activa',
      options: [
        { label: 'Activa', value: 'activa' },
        { label: 'Inactiva', value: 'inactiva' },
        { label: 'Disuelta', value: 'disuelta' },
        { label: 'Liquidación', value: 'liquidacion' },
        { label: 'Suspensión', value: 'suspension' },
      ],
    },
    {
      name: 'capitalSuscrito',
      type: 'number',
      required: true,
      label: 'Capital Suscrito (Bs.)',
    },
    {
      name: 'capitalPagado',
      type: 'number',
      required: true,
      label: 'Capital Pagado (Bs.)',
    },
    {
      name: 'fechaConstitucion',
      type: 'date',
      required: true,
      label: 'Fecha de Constitución',
    },
    {
      name: 'numeroRegistro',
      type: 'text',
      label: 'N° Registro Mercantil',
    },
    {
      name: 'tomoRegistro',
      type: 'text',
      label: 'Tomo',
    },
    {
      name: 'fechaRegistro',
      type: 'date',
      label: 'Fecha de Registro',
    },
    {
      name: 'domicilio',
      type: 'text',
      required: true,
      label: 'Domicilio',
    },
    {
      name: 'objetoSocial',
      type: 'textarea',
      required: true,
      label: 'Objeto Social',
    },
    {
      name: 'duracion',
      type: 'text',
      defaultValue: 'indefinida',
      label: 'Duración',
    },
    {
      name: 'representanteLegal',
      type: 'text',
      label: 'Representante Legal',
    },
  ],
}
