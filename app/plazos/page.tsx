'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/atoms/Card'
import { PlazoMercantilCalendar } from '@/components/organisms/PlazoMercantilCalendar'
import { Badge } from '@/components/atoms/Badge'
import { PLAZOS_MERCANTILES } from '@/lib/legal-rules/plazos-mercantiles'

export default function PlazosPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-corporativo-800">
            Plazos Mercantiles
          </h1>
          <p className="text-corporativo-500 mt-1">
            Cálculo y seguimiento de plazos del Código de Comercio de Venezuela
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-corporativo-700">
                  Calendario de Plazos
                </h2>
              </CardHeader>
              <CardContent>
                <PlazoMercantilCalendar plazos={[]} />
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-corporativo-700">
                  Plazos del Código de Comercio
                </h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {PLAZOS_MERCANTILES.map((plazo) => (
                    <div
                      key={plazo.nombre}
                      className="p-3 rounded-xl bg-corporativo-50 border border-corporativo-100"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-corporativo-700">
                          {plazo.nombre}
                        </h4>
                        <Badge
                          variant={
                            plazo.tipo === 'habiles'
                              ? 'pendiente'
                              : 'completado'
                          }
                        >
                          {plazo.tipo === 'habiles' ? 'Hábiles' : 'Continuos'}
                        </Badge>
                      </div>
                      <p className="text-xs text-corporativo-500 mt-1">
                        {plazo.articulo} - {plazo.dias} días{' '}
                        {plazo.tipo === 'habiles' ? 'hábiles' : 'continuos'}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
