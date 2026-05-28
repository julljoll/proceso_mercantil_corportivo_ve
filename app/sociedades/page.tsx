'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Card, CardContent } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { SociedadForm } from '@/components/organisms/SociedadForm'
import { CompanyCard } from '@/components/molecules/CompanyCard'
import { Plus, Search } from 'lucide-react'
import type { Sociedad } from '@/types'

export default function SociedadesPage() {
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const handleSubmit = (data: any) => {
    console.log('Registrar sociedad:', data)
    setShowForm(false)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-corporativo-800">
              Sociedades Mercantiles
            </h1>
            <p className="text-corporativo-500 mt-1">
              Gestión de sociedades y registro mercantil
            </p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus size={16} className="mr-2" />
            Nueva Sociedad
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1 max-w-md">
            <Input
              placeholder="Buscar por denominación o RIF..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="secondary" size="sm">
            <Search size={16} />
          </Button>
        </div>

        {showForm && (
          <Card>
            <CardContent>
              <SociedadForm
                onSubmit={handleSubmit}
                onCancel={() => setShowForm(false)}
              />
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card>
            <CardContent>
              <p className="text-corporativo-400 text-sm text-center py-8">
                No hay sociedades registradas. Cree la primera sociedad.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
