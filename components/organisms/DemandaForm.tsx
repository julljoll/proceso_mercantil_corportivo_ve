'use client'

import { useState } from 'react'
import { Button } from '@/components/atoms/Button'
import { Input } from '@/components/atoms/Input'
import { DateField } from '@/components/molecules/DateField'
import { validarDemanda, determinarProcedimiento } from '@/lib/legal-rules/demanda-mercantil'
import type { TipoAccionMercantil, TipoProcedimiento } from '@/types'

interface DemandaFormData {
  numeroExpediente: string
  actorNombre: string
  actorId: string
  demandadoNombre: string
  demandadoId: string
  tipoAccion: TipoAccionMercantil
  hechos: string
  fundamentos: string
  pretensiones: string
  cuantia: number
  tribunal: string
}

interface DemandaFormProps {
  onSubmit: (data: DemandaFormData) => void
  onCancel?: () => void
}

const ACCIONES_MERCANTILES: { value: TipoAccionMercantil; label: string }[] = [
  { value: 'cobro_pesos', label: 'Cobro de Bolívares' },
  { value: 'cobro_dolares', label: 'Cobro de Moneda Extranjera' },
  { value: 'cumplimiento_contrato', label: 'Cumplimiento de Contrato' },
  { value: 'resolucion_contrato', label: 'Resolución de Contrato' },
  { value: 'nulidad_acto', label: 'Nulidad de Acto' },
  { value: 'impugnacion_asamblea', label: 'Impugnación de Asamblea' },
  { value: 'indemnizacion_daños', label: 'Indemnización de Daños' },
  { value: 'rendicion_cuentas', label: 'Rendición de Cuentas' },
  { value: 'disolucion_sociedad', label: 'Disolución de Sociedad' },
  { value: 'exclusion_socio', label: 'Exclusión de Socio' },
  { value: 'via_ejecutiva', label: 'Vía Ejecutiva' },
]

function DemandaForm({ onSubmit, onCancel }: DemandaFormProps) {
  const [form, setForm] = useState<DemandaFormData>({
    numeroExpediente: '',
    actorNombre: '',
    actorId: '',
    demandadoNombre: '',
    demandadoId: '',
    tipoAccion: 'cobro_pesos',
    hechos: '',
    fundamentos: '',
    pretensiones: '',
    cuantia: 0,
    tribunal: '',
  })

  const [errores, setErrores] = useState<string[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const validation = validarDemanda({
      actor: { nombre: form.actorNombre, tipoPersona: 'natural', identificacion: form.actorId, domicilio: '' },
      demandado: { nombre: form.demandadoNombre, tipoPersona: 'natural', identificacion: form.demandadoId, domicilio: '' },
      tipoAccion: form.tipoAccion,
      procedimiento: determinarProcedimiento(form.cuantia, form.tipoAccion),
      hechos: form.hechos.split('\n').filter(Boolean),
      fundamentosDerecho: form.fundamentos.split('\n').filter(Boolean),
      pretensiones: form.pretensiones.split('\n').filter(Boolean),
      cuantia: form.cuantia,
      documentosFundantes: [],
      medidasCautelares: [],
      tribunalCompetente: form.tribunal,
    })

    if (validation.length > 0) {
      setErrores(validation)
      return
    }

    setErrores([])
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="N° de Expediente"
          value={form.numeroExpediente}
          onChange={(e) => setForm({ ...form, numeroExpediente: e.target.value })}
          placeholder="Ej: 12345-26"
          required
        />

        <div className="space-y-1">
          <label className="block text-sm font-medium text-corporativo-700">
            Tipo de Acción <span className="text-red-500">*</span>
          </label>
          <select
            value={form.tipoAccion}
            onChange={(e) => setForm({ ...form, tipoAccion: e.target.value as TipoAccionMercantil })}
            className="flex h-10 w-full rounded-xl border border-corporativo-200 bg-white/80 px-3 py-2 text-sm backdrop-blur-sm"
          >
            {ACCIONES_MERCANTILES.map((a) => (
              <option key={a.value} value={a.value}>{a.label}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-sm font-semibold text-corporativo-700 mb-2">Actor (Demandante)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Nombre o Razón Social"
              value={form.actorNombre}
              onChange={(e) => setForm({ ...form, actorNombre: e.target.value })}
              required
            />
            <Input
              label="Cédula / RIF"
              value={form.actorId}
              onChange={(e) => setForm({ ...form, actorId: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-sm font-semibold text-corporativo-700 mb-2">Demandado</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Nombre o Razón Social"
              value={form.demandadoNombre}
              onChange={(e) => setForm({ ...form, demandadoNombre: e.target.value })}
              required
            />
            <Input
              label="Cédula / RIF"
              value={form.demandadoId}
              onChange={(e) => setForm({ ...form, demandadoId: e.target.value })}
              required
            />
          </div>
        </div>

        <Input
          label="Cuantía (Bs.)"
          type="number"
          value={form.cuantia || ''}
          onChange={(e) => setForm({ ...form, cuantia: Number(e.target.value) })}
          required
        />

        <Input
          label="Tribunal Competente"
          value={form.tribunal}
          onChange={(e) => setForm({ ...form, tribunal: e.target.value })}
          placeholder="Ej: Juzgado Primero de Primera Instancia Mercantil"
          required
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-corporativo-700">
          Hechos <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.hechos}
          onChange={(e) => setForm({ ...form, hechos: e.target.value })}
          rows={6}
          className="flex w-full rounded-xl border border-corporativo-200 bg-white/80 px-3 py-2 text-sm backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-corporativo-500"
          placeholder="Exposición detallada de los hechos..."
          required
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-corporativo-700">
          Fundamentos de Derecho <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.fundamentos}
          onChange={(e) => setForm({ ...form, fundamentos: e.target.value })}
          rows={4}
          className="flex w-full rounded-xl border border-corporativo-200 bg-white/80 px-3 py-2 text-sm backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-corporativo-500"
          placeholder="Artículos del Código de Comercio y CPC..."
          required
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-corporativo-700">
          Pretensiones <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.pretensiones}
          onChange={(e) => setForm({ ...form, pretensiones: e.target.value })}
          rows={4}
          className="flex w-full rounded-xl border border-corporativo-200 bg-white/80 px-3 py-2 text-sm backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-corporativo-500"
          placeholder="Lo que se solicita al tribunal..."
          required
        />
      </div>

      {errores.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <h4 className="text-sm font-medium text-red-700 mb-2">Errores de validación:</h4>
          <ul className="list-disc list-inside text-xs text-red-600 space-y-1">
            {errores.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex justify-end gap-3">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" variant="primary">
          Registrar Demanda
        </Button>
      </div>
    </form>
  )
}

export { DemandaForm }
