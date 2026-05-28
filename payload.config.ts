import { buildConfig } from 'payload/config'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'

import { Usuarios } from './collections/Usuarios'
import { FeriadosJudiciales } from './collections/FeriadosJudiciales'
import { DemandasMercantiles } from './collections/DemandasMercantiles'
import { Audiencias } from './collections/Audiencias'
import { Documentos } from './collections/Documentos'
import { Alertas } from './collections/Alertas'

export default buildConfig({
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',
  admin: {
    user: Usuarios.slug,
    meta: {
      titleSuffix: ' - MercantilLitigio VE',
      favicon: '/favicon.ico',
    },
  },
  editor: lexicalEditor({}),
  collections: [
    Usuarios,
    FeriadosJudiciales,
    DemandasMercantiles,
    Audiencias,
    Documentos,
    Alertas,
  ],
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  graphQL: {
    disable: true,
  },
})
