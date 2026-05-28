'use client'

import { cn } from '@/lib/utils/cn'
import { Badge } from '@/components/atoms/Badge'
import { formatFecha } from '@/lib/utils/format'
import type { Asamblea, Acta } from '@/types'

interface AsambleaTimelineProps {
  asambleas: Array<Asamblea & { acta?: Acta }>
}

function AsambleaTimeline({ asambleas }: AsambleaTimelineProps) {
  const sorted = [...asambleas].sort(
    (a, b) => new Date(b.fechaCelebracion).getTime() - new Date(a.fechaCelebracion).getTime(),
  )

  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-corporativo-200" />
      <div className="space-y-6">
        {sorted.map((asamblea, idx) => (
          <div key={asamblea.id} className="relative pl-10">
            <div
              className={cn(
                'absolute left-2.5 w-3 h-3 rounded-full border-2 border-white',
                asamblea.estado === 'registrada'
                  ? 'bg-green-500'
                  : asamblea.estado === 'firmada'
                    ? 'bg-blue-500'
                    : asamblea.estado === 'anulada'
                      ? 'bg-red-500'
                      : 'bg-yellow-500',
              )}
            />
            <div className="bg-white/70 backdrop-blur-sm rounded-xl border border-corporativo-100 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-corporativo-800">
                  Acta N° {asamblea.numeroActa}
                </h4>
                <Badge variant={asamblea.estado}>{asamblea.estado}</Badge>
              </div>
              <div className="text-sm text-corporativo-600 space-y-1">
                <p>
                  <span className="text-corporativo-400">Tipo:</span>{' '}
                  {asamblea.tipo === 'ordinaria'
                    ? 'Asamblea Ordinaria'
                    : asamblea.tipo === 'extraordinaria'
                      ? 'Asamblea Extraordinaria'
                      : asamblea.tipo === 'especial'
                        ? 'Asamblea Especial'
                        : 'Asamblea por Unanimidad'}
                </p>
                <p>
                  <span className="text-corporativo-400">Convocatoria:</span>{' '}
                  {formatFecha(asamblea.fechaConvocatoria)}
                </p>
                <p>
                  <span className="text-corporativo-400">Celebración:</span>{' '}
                  {formatFecha(asamblea.fechaCelebracion)}
                </p>
                {asamblea.quorumPorcentaje && (
                  <p>
                    <span className="text-corporativo-400">Quórum:</span>{' '}
                    {asamblea.quorumPorcentaje.toString()}%
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export { AsambleaTimeline }
