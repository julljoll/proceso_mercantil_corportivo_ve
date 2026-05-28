import { buildConfig } from 'payload/config'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'

import { Sociedades } from './collections/Sociedades'
import { Actas } from './collections/Actas'
import { Asambleas } from './collections/Asambleas'
import { Accionistas } from './collections/Accionistas'
import { PlazosMercantiles } from './collections/PlazosMercantiles'
import { FeriadosJudiciales } from './collections/FeriadosJudiciales'
import { Usuarios } from './collections/Usuarios'
import { DemandasMercantiles } from './collections/DemandasMercantiles'
import { MedidasCautelares } from './collections/MedidasCautelares'

export default buildConfig({
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000',
  admin: {
    user: Usuarios.slug,
    meta: {
      titleSuffix: ' - MercantilCorp VE',
      favicon: '/favicon.ico',
    },
  },
  editor: lexicalEditor({}),
  collections: [
    Usuarios,
    Sociedades,
    Accionistas,
    Asambleas,
    Actas,
    PlazosMercantiles,
    FeriadosJudiciales,
    DemandasMercantiles,
    MedidasCautelares,
  ],
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  graphQL: {
    disable: true,
  },
})
