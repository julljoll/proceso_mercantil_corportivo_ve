'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { Plus, Bell, AlertTriangle, CheckCircle } from 'lucide-react'

const alertas = [
  { tipo: 'info', mensaje: 'No hay alertas pendientes', icon: <CheckCircle size={16} className="text-green-500" /> },
]

export default function UsuariosPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-corporativo-800">Alertas</h1>
            <p className="text-corporativo-500 mt-1">
              Alertas de vencimientos, audiencias y notificaciones
            </p>
          </div>
          <Button variant="ghost" size="sm">
            <Bell size={16} className="mr-2" />
            Marcar todo leído
          </Button>
        </div>

        <Card>
          <CardHeader>
            <h2 className="font-semibold text-corporativo-700">
              Centro de Alertas
            </h2>
          </CardHeader>
          <CardContent>
            {alertas.length === 0 ? (
              <p className="text-corporativo-400 text-sm text-center py-8">
                No hay alertas registradas
              </p>
            ) : (
              <div className="space-y-2">
                {alertas.map((a, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-corporativo-50">
                    {a.icon}
                    <span className="text-sm text-corporativo-600">{a.mensaje}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
