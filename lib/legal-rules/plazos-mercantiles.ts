import {
  addDays,
  addBusinessDays,
  isWeekend,
  isAfter,
  isBefore,
  differenceInBusinessDays,
  differenceInCalendarDays,
} from 'date-fns'
import { es } from 'date-fns/locale'

const FERIADOS_FIJOS: Array<{ mes: number; dia: number; desc: string }> = [
  { mes: 1, dia: 1, desc: 'Año Nuevo' },
  { mes: 4, dia: 19, desc: 'Declaración de la Independencia' },
  { mes: 5, dia: 1, desc: 'Día del Trabajador' },
  { mes: 6, dia: 24, desc: 'Batalla de Carabobo' },
  { mes: 7, dia: 5, desc: 'Día de la Independencia' },
  { mes: 7, dia: 24, desc: 'Natalicio de Simón Bolívar' },
  { mes: 10, dia: 12, desc: 'Día de la Resistencia Indígena' },
  { mes: 12, dia: 24, desc: 'Víspera de Navidad' },
  { mes: 12, dia: 25, desc: 'Navidad' },
  { mes: 12, dia: 31, desc: 'Víspera de Año Nuevo' },
]

const FERIADOS_MOVILES = ['jueves_santo', 'viernes_santo']

export interface PlazoConfig {
  nombre: string
  articulo: string
  dias: number
  tipo: 'continuos' | 'habiles'
}

export const PLAZOS_MERCANTILES: PlazoConfig[] = [
  { nombre: 'Registro de Sociedad', articulo: 'Art. 210 CCo', dias: 15, tipo: 'continuos' },
  { nombre: 'Publicación Registro', articulo: 'Art. 215 CCo', dias: 5, tipo: 'habiles' },
  { nombre: 'Convocatoria Asamblea', articulo: 'Art. 277 CCo', dias: 15, tipo: 'habiles' },
  { nombre: 'Depósito Estados Financieros', articulo: 'Art. 301 CCo', dias: 90, tipo: 'continuos' },
  { nombre: 'Libro Diario - Asiento', articulo: 'Art. 32 CCo', dias: 5, tipo: 'habiles' },
  { nombre: 'Presentación Cuentas Anuales', articulo: 'Art. 304 CCo', dias: 60, tipo: 'continuos' },
  { nombre: 'Suscripción Preferente', articulo: 'Art. 238 CCo', dias: 30, tipo: 'habiles' },
  { nombre: 'Impugnación Asamblea', articulo: 'Art. 290 CCo', dias: 15, tipo: 'habiles' },
  { nombre: 'Registro Aumento Capital', articulo: 'Art. 224 CCo', dias: 30, tipo: 'continuos' },
  { nombre: 'Oposición Fusión', articulo: 'Art. 340 CCo', dias: 30, tipo: 'habiles' },
]

export function getFeriadosFijos(year: number): Date[] {
  return FERIADOS_FIJOS.map((f) => new Date(year, f.mes - 1, f.dia))
}

export function calcularDiasHabiles(desde: Date, dias: number): Date {
  let resultado = desde
  let agregados = 0

  while (agregados < dias) {
    resultado = addDays(resultado, 1)
    if (!esFeriado(resultado)) {
      agregados++
    }
  }

  return resultado
}

export function esFeriado(fecha: Date): boolean {
  if (isWeekend(fecha)) return true

  const year = fecha.getFullYear()
  const feriados = getFeriadosFijos(year)
  const semanaSanta = getSemanaSanta(year)

  const todosFeriados = [...feriados, ...semanaSanta]

  return todosFeriados.some((feriado) => {
    return (
      feriado.getDate() === fecha.getDate() &&
      feriado.getMonth() === fecha.getMonth()
    )
  })
}

function getSemanaSanta(year: number): Date[] {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1
  const day = ((h + l - 7 * m + 114) % 31) + 1

  const pascua = new Date(year, month, day)
  const juevesSanto = addDays(pascua, -3)
  const viernesSanto = addDays(pascua, -2)

  return [juevesSanto, viernesSanto]
}

export function calcularFechaVencimiento(
  fechaInicio: Date,
  config: PlazoConfig,
): Date {
  if (config.tipo === 'habiles') {
    return calcularDiasHabiles(fechaInicio, config.dias)
  }
  return addDays(fechaInicio, config.dias)
}

export function getDiasRestantes(fechaVencimiento: Date): number {
  const hoy = new Date()
  if (isAfter(hoy, fechaVencimiento)) return 0
  return differenceInCalendarDays(fechaVencimiento, hoy)
}

export function getEstadoPlazo(fechaVencimiento: Date): 'pendiente' | 'vencido' | 'proximo' {
  const hoy = new Date()
  const dias = getDiasRestantes(fechaVencimiento)

  if (isBefore(fechaVencimiento, hoy)) return 'vencido'
  if (dias <= 5) return 'proximo'
  return 'pendiente'
}
