'use client'

import { Badge } from '@/components/atoms/Badge'
import { StatusDot } from '@/components/atoms/StatusDot'
import type { SociedadEstado } from '@/types'

interface SociedadStatusBadgeProps {
  estado: SociedadEstado
  showDot?: boolean
}

const ETIQUETAS: Record<SociedadEstado, string> = {
  activa: 'Activa',
  inactiva: 'Inactiva',
  disuelta: 'Disuelta',
  liquidacion: 'Liquidación',
  suspension: 'Suspensión',
}

function SociedadStatusBadge({ estado, showDot = true }: SociedadStatusBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {showDot && <StatusDot status={estado} size="sm" />}
      <Badge variant={estado}>{ETIQUETAS[estado]}</Badge>
    </span>
  )
}

export { SociedadStatusBadge }
