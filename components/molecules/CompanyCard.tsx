'use client'

import { Card, CardContent, CardHeader } from '@/components/atoms/Card'
import { SociedadStatusBadge } from './SociedadStatusBadge'
import { formatRIF } from '@/lib/utils/format'
import type { Sociedad } from '@/types'

interface CompanyCardProps {
  sociedad: Sociedad
  onClick?: () => void
}

function CompanyCard({ sociedad, onClick }: CompanyCardProps) {
  return (
    <Card
      className="cursor-pointer hover:shadow-lg transition-shadow duration-200"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-corporativo-800">
            {sociedad.denominacion}
          </h3>
          <SociedadStatusBadge estado={sociedad.estado} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 text-sm text-corporativo-600">
          <div>
            <span className="text-corporativo-400">RIF</span>
            <p className="font-mono">{formatRIF(sociedad.rif)}</p>
          </div>
          <div>
            <span className="text-corporativo-400">Tipo</span>
            <p>{sociedad.tipo}</p>
          </div>
          <div>
            <span className="text-corporativo-400">Capital Suscrito</span>
            <p>Bs. {sociedad.capitalSuscrito.toLocaleString()}</p>
          </div>
          <div>
            <span className="text-corporativo-400">Registro</span>
            <p className="font-mono text-xs">{sociedad.numeroRegistro || 'Pendiente'}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export { CompanyCard }
