'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Card, CardContent } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { Badge } from '@/components/atoms/Badge'
import { DemandaForm } from '@/components/organisms/DemandaForm'
import { EtapasProcesalesTimeline } from '@/components/organisms/EtapasProcesalesTimeline'
import { PLAZOS_PROCESALES } from '@/lib/legal-rules/plazos-procesales-mercantiles'
import { TITULOS_EJECUTIVOS_MERCANTILES } from '@/lib/legal-rules/via-ejecutiva-mercantil'
import { Plus, Scale, BookOpen } from 'lucide-react'
import type { EstadDemanda } from '@/types'

export default function DemandasPage() {
  const [showForm, setShowForm] = useState(false)
  const [showPlazos, setShowPlazos] = useState(false)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-corporativo-800">
              Demandas Mercantiles
            </h1>
            <p className="text-corporativo-500 mt-1">
              Gestión de procesos judiciales mercantiles (CPC supletorio)
            </p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus size={16} className="mr-2" />
            Nueva Demanda
          </Button>
        </div>

        {showForm && (
          <Card>
            <CardContent>
              <DemandaForm
                onSubmit={(data) => {
                  console.log('Demanda registrada:', data)
                  setShowForm(false)
                }}
                onCancel={() => setShowForm(false)}
              />
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardContent>
                <p className="text-corporativo-400 text-sm text-center py-8">
                  No hay demandas registradas. Cree la primera demanda.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardContent>
                <div className="flex items-center gap-2 mb-3">
                  <Scale size={18} className="text-corporativo-500" />
                  <h3 className="font-semibold text-corporativo-700 text-sm">
                    Plazos Procesales (CPC)
                  </h3>
                </div>
                <div className="space-y-2">
                  {PLAZOS_PROCESALES.slice(0, 6).map((plazo) => (
                    <div key={plazo.etapa} className="text-xs flex justify-between">
                      <span className="text-corporativo-600">{plazo.etapa}</span>
                      <span className="text-corporativo-400">
                        {plazo.articulo} - {plazo.dias} días
                      </span>
                    </div>
                  ))}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-2"
                    onClick={() => setShowPlazos(!showPlazos)}
                  >
                    <BookOpen size={14} className="mr-1" />
                    {showPlazos ? 'Menos' : 'Todos los plazos'}
                  </Button>
                  {showPlazos && (
                    <div className="space-y-2 mt-2 pt-2 border-t border-corporativo-100">
                      {PLAZOS_PROCESALES.slice(6).map((plazo) => (
                        <div key={plazo.etapa} className="text-xs flex justify-between">
                          <span className="text-corporativo-600">{plazo.etapa}</span>
                          <span className="text-corporativo-400">
                            {plazo.articulo} - {plazo.dias} días
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <div className="flex items-center gap-2 mb-3">
                  <Scale size={18} className="text-dorado-500" />
                  <h3 className="font-semibold text-corporativo-700 text-sm">
                    Títulos Ejecutivos
                  </h3>
                </div>
                <ul className="space-y-1">
                  {TITULOS_EJECUTIVOS_MERCANTILES.map((t, i) => (
                    <li key={i} className="text-xs text-corporativo-600 flex items-start gap-2">
                      <span className="text-dorado-500 mt-0.5">•</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
