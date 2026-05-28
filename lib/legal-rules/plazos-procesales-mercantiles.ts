import { addDays, isAfter, isBefore, differenceInCalendarDays } from 'date-fns'

export interface PlazoProcesalConfig {
  etapa: string
  articulo: string
  dias: number
  descripcion: string
}

export const PLAZOS_PROCESALES: PlazoProcesalConfig[] = [
  { etapa: 'Emplazamiento', articulo: 'Art. 344 CPC', dias: 20, descripcion: 'Término para comparecer del demandado desde la citación' },
  { etapa: 'Contestación de demanda', articulo: 'Art. 358 CPC', dias: 20, descripcion: 'Plazo para contestar la demanda desde la citación' },
  { etapa: 'Promoción de pruebas', articulo: 'Art. 396 CPC', dias: 15, descripcion: 'Promoción de pruebas en juicio ordinario' },
  { etapa: 'Evacuación de pruebas', articulo: 'Art. 396 CPC', dias: 30, descripcion: 'Evacuación de pruebas admitidas' },
  { etapa: 'Informes', articulo: 'Art. 511 CPC', dias: 10, descripcion: 'Presentación de informes escritos' },
  { etapa: 'Sentencia definitiva', articulo: 'Art. 515 CPC', dias: 60, descripcion: 'Plazo para dictar sentencia' },
  { etapa: 'Oposición vía ejecutiva', articulo: 'Art. 646 CPC', dias: 8, descripcion: 'Oposición a la ejecución' },
  { etapa: 'Pruebas vía ejecutiva', articulo: 'Art. 649 CPC', dias: 15, descripcion: 'Apertura a pruebas en vía ejecutiva' },
  { etapa: 'Pruebas procedimiento breve', articulo: 'Art. 889 CPC', dias: 10, descripcion: 'Promoción y evacuación de pruebas' },
  { etapa: 'Sentencia procedimiento breve', articulo: 'Art. 893 CPC', dias: 30, descripcion: 'Sentencia en procedimiento breve' },
  { etapa: 'Apelación', articulo: 'Art. 298 CPC', dias: 5, descripcion: 'Interposición del recurso de apelación' },
  { etapa: 'Casación', articulo: 'Art. 312 CPC', dias: 10, descripcion: 'Anuncio del recurso de casación' },
]

export type TipoProcedimiento = 'ordinario' | 'breve' | 'ejecutivo'

export function getPlazosPorProcedimiento(tipo: TipoProcedimiento): PlazoProcesalConfig[] {
  switch (tipo) {
    case 'ordinario':
      return PLAZOS_PROCESALES.filter((p) =>
        ['Emplazamiento', 'Contestación de demanda', 'Promoción de pruebas', 'Evacuación de pruebas', 'Informes', 'Sentencia definitiva'].includes(p.etapa),
      )
    case 'breve':
      return PLAZOS_PROCESALES.filter((p) =>
        ['Emplazamiento', 'Contestación de demanda', 'Pruebas procedimiento breve', 'Sentencia procedimiento breve'].includes(p.etapa),
      )
    case 'ejecutivo':
      return PLAZOS_PROCESALES.filter((p) =>
        ['Oposición vía ejecutiva', 'Pruebas vía ejecutiva'].includes(p.etapa),
      )
  }
}

export interface EtapaProcesal {
  etapa: string
  articulo: string
  fechaInicio: Date
  fechaFin: Date
  dias: number
  completado: boolean
}

export function calcularEtapasProcesales(
  fechaCitacion: Date,
  tipo: TipoProcedimiento,
): EtapaProcesal[] {
  const plazos = getPlazosPorProcedimiento(tipo)
  let fechaActual = new Date(fechaCitacion)
  const etapas: EtapaProcesal[] = []

  for (const plazo of plazos) {
    const fechaFin = addDays(fechaActual, plazo.dias)
    etapas.push({
      etapa: plazo.etapa,
      articulo: plazo.articulo,
      fechaInicio: new Date(fechaActual),
      fechaFin,
      dias: plazo.dias,
      completado: isAfter(new Date(), fechaFin),
    })
    fechaActual = fechaFin
  }

  return etapas
}

export function getEstadoProcesal(etapa: EtapaProcesal): 'pendiente' | 'activo' | 'completado' | 'vencido' {
  const hoy = new Date()

  if (etapa.completado) return 'completado'
  if (isBefore(hoy, etapa.fechaInicio)) return 'pendiente'
  if (isAfter(hoy, etapa.fechaFin)) return 'vencido'
  return 'activo'
}

export function getDiasTranscurridos(etapa: EtapaProcesal): number {
  const hoy = new Date()
  if (isBefore(hoy, etapa.fechaInicio)) return 0
  if (isAfter(hoy, etapa.fechaFin)) return etapa.dias
  return differenceInCalendarDays(hoy, etapa.fechaInicio)
}

export function getDiasRestantesProcesales(etapa: EtapaProcesal): number {
  const hoy = new Date()
  if (isAfter(hoy, etapa.fechaFin)) return 0
  return differenceInCalendarDays(etapa.fechaFin, hoy)
}
