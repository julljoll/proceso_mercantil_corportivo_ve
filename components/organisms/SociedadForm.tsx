'use client'

import { useState } from 'react'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { RifInput } from '@/components/atoms/RifInput'
import { DateField } from '@/components/molecules/DateField'
import type { SociedadType, SociedadEstado } from '@/types'

interface SociedadFormData {
  denominacion: string
  rif: string
  tipo: SociedadType
  capitalSuscrito: number
  capitalPagado: number
  fechaConstitucion: string
  domicilio: string
  objetoSocial: string
  duracion: string
  representanteLegal: string
}

interface SociedadFormProps {
  initialData?: Partial<SociedadFormData>
  onSubmit: (data: SociedadFormData) => void
  onCancel?: () => void
}

const TIPOS_SOCIEDAD: { value: SociedadType; label: string }[] = [
  { value: 'SA', label: 'Sociedad Anónima (SA)' },
  { value: 'SRL', label: 'Responsabilidad Limitada (SRL)' },
  { value: 'SCS', label: 'Sociedad en Comandita Simple (SCS)' },
  { value: 'CA', label: 'Comandita por Acciones (CA)' },
  { value: 'SCA', label: 'Sociedad en Comandita por Acciones (SCA)' },
]

function SociedadForm({ initialData, onSubmit, onCancel }: SociedadFormProps) {
  const [form, setForm] = useState<SociedadFormData>({
    denominacion: initialData?.denominacion || '',
    rif: initialData?.rif || '',
    tipo: initialData?.tipo || 'SA',
    capitalSuscrito: initialData?.capitalSuscrito || 0,
    capitalPagado: initialData?.capitalPagado || 0,
    fechaConstitucion: initialData?.fechaConstitucion || '',
    domicilio: initialData?.domicilio || '',
    objetoSocial: initialData?.objetoSocial || '',
    duracion: initialData?.duracion || 'indefinida',
    representanteLegal: initialData?.representanteLegal || '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Input
            label="Denominación Social"
            value={form.denominacion}
            onChange={(e) => setForm({ ...form, denominacion: e.target.value })}
            placeholder="Ej: Corporación Mercantil, S.A."
            required
          />
        </div>

        <RifInput
          value={form.rif}
          onChange={(value) => setForm({ ...form, rif: value })}
          error={form.rif && !form.rif.includes('-') ? 'Formato inválido (Ej: J-XXXXXXXX-X)' : undefined}
        />

        <div className="space-y-1">
          <label className="block text-sm font-medium text-corporativo-700">
            Tipo de Sociedad <span className="text-red-500">*</span>
          </label>
          <select
            value={form.tipo}
            onChange={(e) => setForm({ ...form, tipo: e.target.value as SociedadType })}
            className="flex h-10 w-full rounded-xl border border-corporativo-200 bg-white/80 px-3 py-2 text-sm backdrop-blur-sm"
          >
            {TIPOS_SOCIEDAD.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Capital Suscrito (Bs.)"
          type="number"
          value={form.capitalSuscrito}
          onChange={(e) => setForm({ ...form, capitalSuscrito: Number(e.target.value) })}
          required
        />

        <Input
          label="Capital Pagado (Bs.)"
          type="number"
          value={form.capitalPagado}
          onChange={(e) => setForm({ ...form, capitalPagado: Number(e.target.value) })}
          required
        />

        <DateField
          label="Fecha de Constitución"
          value={form.fechaConstitucion}
          onChange={(v) => setForm({ ...form, fechaConstitucion: v })}
          required
        />

        <Input
          label="Domicilio"
          value={form.domicilio}
          onChange={(e) => setForm({ ...form, domicilio: e.target.value })}
          placeholder="Ciudad, Estado"
          required
        />

        <Input
          label="Representante Legal"
          value={form.representanteLegal}
          onChange={(e) => setForm({ ...form, representanteLegal: e.target.value })}
        />

        <Input
          label="Duración"
          value={form.duracion}
          onChange={(e) => setForm({ ...form, duracion: e.target.value })}
          placeholder="indefinida"
        />

        <div className="md:col-span-2">
          <Input
            label="Objeto Social"
            value={form.objetoSocial}
            onChange={(e) => setForm({ ...form, objetoSocial: e.target.value })}
            placeholder="Descripción del objeto social de la empresa"
            required
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" variant="primary">
          Registrar Sociedad
        </Button>
      </div>
    </form>
  )
}

export { SociedadForm }
