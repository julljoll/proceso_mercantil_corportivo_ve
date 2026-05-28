import type { CollectionConfig } from 'payload/types'

export const Usuarios: CollectionConfig = {
  slug: 'usuarios',
  auth: true,
  admin: {
    useAsTitle: 'nombre',
    group: 'Administración',
  },
  fields: [
    {
      name: 'nombre',
      type: 'text',
      required: true,
    },
    {
      name: 'apellido',
      type: 'text',
      required: true,
    },
    {
      name: 'rol',
      type: 'select',
      required: true,
      defaultValue: 'abogado',
      options: [
        { label: 'Administrador', value: 'admin' },
        { label: 'Abogado', value: 'abogado' },
        { label: 'Asistente', value: 'asistente' },
        { label: 'Cliente', value: 'cliente' },
      ],
    },
    {
      name: 'telefono',
      type: 'text',
    },
  ],
}
