'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { ActaForm } from '@/components/organisms/ActaForm'
import { AsambleaTimeline } from '@/components/organisms/AsambleaTimeline'
import { Plus } from 'lucide-react'

export default function ActasPage() {
  const [showForm, setShowForm] = useState(false)

  const handleSubmit = (data: any) => {
    console.log('Guardar acta:', data)
    setShowForm(false)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-corporativo-800">
              Libro de Actas
            </h1>
            <p className="text-corporativo-500 mt-1">
              Gestión de actas de asambleas y juntas (Art. 44 CCo)
            </p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus size={16} className="mr-2" />
            Nueva Acta
          </Button>
        </div>

        {showForm && (
          <Card>
            <CardContent>
              <ActaForm
                ultimoNumero={0}
                sociedadId={0}
                onSubmit={handleSubmit}
                onCancel={() => setShowForm(false)}
              />
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <h2 className="font-semibold text-corporativo-700">
              Línea de Tiempo de Asambleas
            </h2>
          </CardHeader>
          <CardContent>
            <p className="text-corporativo-400 text-sm text-center py-8">
              No hay asambleas registradas
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
