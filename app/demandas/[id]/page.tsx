'use client'

import { useParams } from 'next/navigation'
import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/atoms/Card'
import { Badge } from '@/components/atoms/Badge'
import { EtapasProcesalesTimeline } from '@/components/organisms/EtapasProcesalesTimeline'

export default function DemandaDetallePage() {
  const params = useParams()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-corporativo-800">
            Demanda N° {params.id}
          </h1>
          <p className="text-corporativo-500 mt-1">Detalle del proceso mercantil</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-corporativo-700">Información General</h2>
              </CardHeader>
              <CardContent>
                <p className="text-corporativo-400 text-sm">Seleccione una demanda para ver su detalle</p>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-corporativo-700">Etapas Procesales</h2>
              </CardHeader>
              <CardContent>
                <EtapasProcesalesTimeline
                  fechaCitacion={new Date()}
                  procedimiento="ordinario"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
