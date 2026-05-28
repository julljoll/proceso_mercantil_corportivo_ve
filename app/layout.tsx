import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MercantilCorp VE - Gestión de Procesos Mercantiles Corporativos',
  description:
    'Plataforma de gestión de sociedades mercantiles, asambleas, actas, plazos legales y libros de comercio en Venezuela.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es-VE">
      <body>{children}</body>
    </html>
  )
}
