'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/atoms/Card'
import { Badge } from '@/components/atoms/Badge'
import Calendar from 'react-calendar'
import { FERIADOS_JUDICIALES_VE } from '@/lib/calendar'
import { esDiaHabilVE } from '@/lib/calendar'

export default function CalendarioPage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const feriadosDelDia = selectedDate
    ? FERIADOS_JUDICIALES_VE.filter((f) => {
        const mes = String(selectedDate.getMonth() + 1).padStart(2, '0')
        const dia = String(selectedDate.getDate()).padStart(2, '0')
        return f.fecha === `${mes}-${dia}`
      })
    : []

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-corporativo-800">
            Calendario de Audiencias
          </h1>
          <p className="text-corporativo-500 mt-1">
            Audiencias programadas y feriados judiciales
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardContent>
                <Calendar
                  onChange={(value) => {
                    if (value instanceof Date) setSelectedDate(value)
                  }}
                  value={selectedDate}
                  tileClassName={({ date }) => {
                    const isHabil = esDiaHabilVE(date)
                    return !isHabil ? 'text-red-400 opacity-60' : ''
                  }}
                  locale="es-VE"
                />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-corporativo-700">
                  {selectedDate
                    ? selectedDate.toLocaleDateString('es-VE', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })
                    : 'Seleccione una fecha'}
                </h2>
              </CardHeader>
              <CardContent>
                {feriadosDelDia.length > 0 ? (
                  <div className="space-y-2">
                    {feriadosDelDia.map((f) => (
                      <div
                        key={f.fecha + f.descripcion}
                        className="p-3 rounded-xl bg-red-50 border border-red-100"
                      >
                        <p className="text-sm font-medium text-red-700">
                          {f.descripcion}
                        </p>
                        <p className="text-xs text-red-500">
                          {f.tipo === 'nacional'
                            ? 'Feriado Nacional'
                            : 'Feriado Judicial'}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : selectedDate ? (
                  <div className="p-3 rounded-xl bg-green-50 border border-green-100">
                    <p className="text-sm font-medium text-green-700">
                      Día hábil mercantil
                    </p>
                    <p className="text-xs text-green-500 mt-1">
                      No hay feriados registrados
                    </p>
                  </div>
                ) : (
                  <p className="text-corporativo-400 text-sm">
                    Seleccione una fecha para ver detalles
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="font-semibold text-corporativo-700">
                  Audiencias Programadas
                </h2>
              </CardHeader>
              <CardContent>
                <p className="text-corporativo-400 text-sm text-center py-4">
                  No hay audiencias programadas
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
