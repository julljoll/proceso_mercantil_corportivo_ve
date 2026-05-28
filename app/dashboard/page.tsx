'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/atoms/Card'
import { Gavel, Scale, Calendar, Bell } from 'lucide-react'

const stats = [
  {
    label: 'Casos Activos',
    value: '0',
    icon: <Scale size={24} className="text-corporativo-500" />,
    color: 'bg-corporativo-50',
  },
  {
    label: 'Próximas Audiencias',
    value: '0',
    icon: <Calendar size={24} className="text-dorado-500" />,
    color: 'bg-dorado-50',
  },
  {
    label: 'Plazos por Vencer',
    value: '0',
    icon: <Bell size={24} className="text-orange-500" />,
    color: 'bg-orange-50',
  },
  {
    label: 'Casos Sentenciados',
    value: '0',
    icon: <Gavel size={24} className="text-green-500" />,
    color: 'bg-green-50',
  },
]

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-corporativo-800">
            Panel de Control
          </h1>
          <p className="text-corporativo-500 mt-1">
            Seguimiento de procesos mercantiles en curso
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-corporativo-800">
                      {stat.value}
                    </p>
                    <p className="text-sm text-corporativo-500">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-corporativo-700">
                Próximos Vencimientos
              </h2>
            </CardHeader>
            <CardContent>
              <p className="text-corporativo-400 text-sm text-center py-8">
                No hay vencimientos próximos registrados
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="font-semibold text-corporativo-700">
                Últimas Actualizaciones
              </h2>
            </CardHeader>
            <CardContent>
              <p className="text-corporativo-400 text-sm text-center py-8">
                No hay actividad reciente
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
