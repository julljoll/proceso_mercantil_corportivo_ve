import { format, formatDistanceToNow, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

export function formatFecha(fecha: Date | string, formato = 'dd/MM/yyyy'): string {
  const date = typeof fecha === 'string' ? parseISO(fecha) : fecha
  return format(date, formato, { locale: es })
}

export function formatFechaRelativa(fecha: Date | string): string {
  const date = typeof fecha === 'string' ? parseISO(fecha) : fecha
  return formatDistanceToNow(date, { addSuffix: true, locale: es })
}

export function formatMoneda(cantidad: number): string {
  return new Intl.NumberFormat('es-VE', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(cantidad)
}

export function formatRIF(rif: string): string {
  const limpio = rif.replace(/\s/g, '').toUpperCase()
  const match = limpio.match(/^([JGVEP])(\d{8})(\d)$/)
  if (!match) return rif
  return `${match[1]}-${match[2]}-${match[3]}`
}

export function formatPorcentaje(valor: number): string {
  return `${valor.toFixed(2)}%`
}
