'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/atoms/Card'
import { Building2, FileText, Clock, AlertTriangle } from 'lucide-react'

const stats = [
  {
    label: 'Sociedades Activas',
    value: '0',
    icon: <Building2 size={24} className="text-corporativo-500" />,
    color: 'bg-corporativo-50',
  },
  {
    label: 'Actas Pendientes',
    value: '0',
    icon: <FileText size={24} className="text-dorado-500" />,
    color: 'bg-dorado-50',
  },
  {
    label: 'Plazos por Vencer',
    value: '0',
    icon: <Clock size={24} className="text-orange-500" />,
    color: 'bg-orange-50',
  },
  {
    label: 'Plazos Vencidos',
    value: '0',
    icon: <AlertTriangle size={24} className="text-red-500" />,
    color: 'bg-red-50',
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
            Resumen de procesos mercantiles corporativos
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
                Próximos Plazos
              </h2>
            </CardHeader>
            <CardContent>
              <p className="text-corporativo-400 text-sm text-center py-8">
                No hay plazos próximos registrados
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="font-semibold text-corporativo-700">
                Últimas Actas
              </h2>
            </CardHeader>
            <CardContent>
              <p className="text-corporativo-400 text-sm text-center py-8">
                No hay actas registradas
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
