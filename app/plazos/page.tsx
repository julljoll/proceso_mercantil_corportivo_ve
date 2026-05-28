'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/atoms/Card'
import { Badge } from '@/components/atoms/Badge'
import { PLAZOS_PROCESALES } from '@/lib/legal-rules/plazos-procesales-mercantiles'

export default function PlazosPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-corporativo-800">
            Plazos Procesales Mercantiles
          </h1>
          <p className="text-corporativo-500 mt-1">
            Plazos del CPC aplicables supletoriamente al procedimiento mercantil (Art. 8 CCo)
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-corporativo-700">
                  Vencimientos por Caso
                </h2>
              </CardHeader>
              <CardContent>
                <p className="text-corporativo-400 text-sm text-center py-8">
                  No hay plazos activos. Registre una demanda para ver vencimientos calculados automáticamente.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-corporativo-700">
                  Tabla de Plazos (CPC)
                </h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {PLAZOS_PROCESALES.map((plazo) => (
                    <div
                      key={plazo.etapa}
                      className="p-2 rounded-lg bg-corporativo-50 border border-corporativo-100"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-medium text-corporativo-700">
                          {plazo.etapa}
                        </h4>
                        <Badge variant="pendiente">
                          {plazo.dias}d
                        </Badge>
                      </div>
                      <p className="text-xs text-corporativo-500 mt-0.5">
                        {plazo.articulo} · {plazo.dias} días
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
