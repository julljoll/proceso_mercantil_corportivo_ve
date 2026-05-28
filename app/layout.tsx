import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MercantilLitigio VE - Seguimiento de Procesos Mercantiles',
  description:
    'Plataforma de seguimiento de demandas, procesos judiciales y conflictos mercantiles en Venezuela.',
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
