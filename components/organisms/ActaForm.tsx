'use client'

import { useState } from 'react'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { DateField } from '@/components/molecules/DateField'
import type { TipoAsamblea, EstadoActa } from '@/types'

interface ActaFormData {
  numeroActa: number
  tipo: TipoAsamblea
  fecha: string
  contenido: string
  estado: EstadoActa
  libroFolio: string
}

interface ActaFormProps {
  ultimoNumero: number
  sociedadId: number
  onSubmit: (data: ActaFormData) => void
  onCancel?: () => void
}

const TIPOS_ASAMBLEA: { value: TipoAsamblea; label: string }[] = [
  { value: 'ordinaria', label: 'Asamblea Ordinaria' },
  { value: 'extraordinaria', label: 'Asamblea Extraordinaria' },
  { value: 'especial', label: 'Asamblea Especial' },
  { value: 'unanimidad', label: 'Asamblea por Unanimidad' },
]

function ActaForm({ ultimoNumero, onSubmit, onCancel }: ActaFormProps) {
  const [form, setForm] = useState<ActaFormData>({
    numeroActa: ultimoNumero + 1,
    tipo: 'ordinaria',
    fecha: '',
    contenido: '',
    estado: 'borrador',
    libroFolio: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Input
            label="Número de Acta"
            type="number"
            value={form.numeroActa}
            onChange={(e) => setForm({ ...form, numeroActa: Number(e.target.value) })}
            required
          />
          <p className="text-xs text-corporativo-400 mt-1">
            Siguiente número correlativo (Art. 44 CCo)
          </p>
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-corporativo-700">
            Tipo de Asamblea <span className="text-red-500">*</span>
          </label>
          <select
            value={form.tipo}
            onChange={(e) => setForm({ ...form, tipo: e.target.value as TipoAsamblea })}
            className="flex h-10 w-full rounded-xl border border-corporativo-200 bg-white/80 px-3 py-2 text-sm backdrop-blur-sm"
          >
            {TIPOS_ASAMBLEA.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <DateField
          label="Fecha de Celebración"
          value={form.fecha}
          onChange={(v) => setForm({ ...form, fecha: v })}
          required
        />

        <Input
          label="Libro / Folio"
          value={form.libroFolio}
          onChange={(e) => setForm({ ...form, libroFolio: e.target.value })}
          placeholder="Ej: L1-F45"
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-corporativo-700">
          Contenido del Acta <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.contenido}
          onChange={(e) => setForm({ ...form, contenido: e.target.value })}
          rows={12}
          className="flex w-full rounded-xl border border-corporativo-200 bg-white/80 px-3 py-2 text-sm backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-corporativo-500"
          placeholder="Redacte el contenido completo del acta..."
          required
        />
      </div>

      <div className="flex justify-end gap-3">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" variant="primary">
          Guardar Acta
        </Button>
      </div>
    </form>
  )
}

export { ActaForm }
