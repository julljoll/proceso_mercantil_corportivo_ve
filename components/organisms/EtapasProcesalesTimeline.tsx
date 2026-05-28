'use client'

import { cn } from '@/lib/utils/cn'
import { formatFecha } from '@/lib/utils/format'
import { calcularEtapasProcesales, getEstadoProcesal } from '@/lib/legal-rules/plazos-procesales-mercantiles'
import { Badge } from '@/components/atoms/Badge'
import type { TipoProcedimiento } from '@/types'

interface EtapasProcesalesTimelineProps {
  fechaCitacion: Date
  procedimiento: TipoProcedimiento
}

function EtapasProcesalesTimeline({ fechaCitacion, procedimiento }: EtapasProcesalesTimelineProps) {
  const etapas = calcularEtapasProcesales(fechaCitacion, procedimiento)

  const badgeVariant = (estado: string) => {
    switch (estado) {
      case 'completado': return 'completado' as const
      case 'activo': return 'pendiente' as const
      case 'vencido': return 'vencido' as const
      default: return 'borrador' as const
    }
  }

  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-corporativo-200" />
      <div className="space-y-4">
        {etapas.map((etapa, idx) => {
          const estado = getEstadoProcesal(etapa)
          return (
            <div key={idx} className="relative pl-10">
              <div
                className={cn(
                  'absolute left-2.5 w-3 h-3 rounded-full border-2 border-white',
                  estado === 'completado' ? 'bg-green-500' :
                  estado === 'activo' ? 'bg-blue-500' :
                  estado === 'vencido' ? 'bg-red-500' : 'bg-gray-300',
                )}
              />
              <div className="bg-white/70 backdrop-blur-sm rounded-xl border border-corporativo-100 p-3 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-corporativo-800 text-sm">
                    {etapa.etapa}
                  </h4>
                  <Badge variant={badgeVariant(estado)}>{estado}</Badge>
                </div>
                <div className="text-xs text-corporativo-500 space-y-0.5">
                  <p>{etapa.articulo}</p>
                  <p>{formatFecha(etapa.fechaInicio)} → {formatFecha(etapa.fechaFin)}</p>
                  <p>{etapa.dias} días</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { EtapasProcesalesTimeline }
