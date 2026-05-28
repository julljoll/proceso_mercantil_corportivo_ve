'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Card, CardContent, CardHeader } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { Plus, Search } from 'lucide-react'

export default function UsuariosPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-corporativo-800">Usuarios</h1>
            <p className="text-corporativo-500 mt-1">
              Gestión de usuarios y roles del sistema
            </p>
          </div>
          <Button>
            <Plus size={16} className="mr-2" />
            Nuevo Usuario
          </Button>
        </div>

        <div className="max-w-md">
          <Input
            placeholder="Buscar usuario..."
          />
        </div>

        <Card>
          <CardHeader>
            <h2 className="font-semibold text-corporativo-700">
              Lista de Usuarios
            </h2>
          </CardHeader>
          <CardContent>
            <p className="text-corporativo-400 text-sm text-center py-8">
              No hay usuarios registrados
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
