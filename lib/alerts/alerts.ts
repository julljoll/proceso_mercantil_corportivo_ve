import { addDays, differenceInCalendarDays, isBefore, startOfDay, isSameDay } from 'date-fns'
import { esDiaHabilVE } from '@/lib/calendar'

export interface AlertConfig {
  demandaId: number
  tipo: 'vencimiento' | 'audiencia' | 'notificacion' | 'recordatorio'
  mensaje: string
  fechaAlerta: Date
}

export interface Vencimiento {
  tipoProceso: string
  fechaVencimiento: Date
  articulo: string
}

const FECHAS_ALERTA = [5, 3, 1] as const

export function calcularAlertasVencimiento(
  demandaId: number,
  vencimiento: Vencimiento,
): AlertConfig[] {
  const hoy = startOfDay(new Date())
  const vence = startOfDay(vencimiento.fechaVencimiento)

  if (isBefore(vence, hoy)) return []

  const diasRestantes = differenceInCalendarDays(vence, hoy)
  const alertas: AlertConfig[] = []

  for (const dias of FECHAS_ALERTA) {
    const fechaAlerta = addDays(vence, -dias)
    if (diasRestantes >= dias && !isBefore(fechaAlerta, hoy)) {
      alertas.push({
        demandaId,
        tipo: 'vencimiento',
        mensaje: `[${dias} días] Vence ${vencimiento.tipoProceso} (${vencimiento.articulo}) el ${vence.toLocaleDateString('es-VE')}`,
        fechaAlerta,
      })
    }
  }

  return alertas
}

export function calcularAlertasAudiencia(
  demandaId: number,
  fechaAudiencia: Date,
  tipo: string,
): AlertConfig[] {
  const hoy = startOfDay(new Date())
  const audiencia = startOfDay(fechaAudiencia)

  if (isBefore(audiencia, hoy)) return []

  const diasRestantes = differenceInCalendarDays(audiencia, hoy)
  const alertas: AlertConfig[] = []

  for (const dias of FECHAS_ALERTA) {
    const fechaAlerta = addDays(audiencia, -dias)
    if (diasRestantes >= dias && !isBefore(fechaAlerta, hoy)) {
      alertas.push({
        demandaId,
        tipo: 'audiencia',
        mensaje: `[${dias} días] Audiencia de ${tipo} el ${audiencia.toLocaleDateString('es-VE')}`,
        fechaAlerta,
      })
    }
  }

  return alertas
}

export function obtenerAlertasPendientes(
  alertas: AlertConfig[],
): AlertConfig[] {
  const hoy = startOfDay(new Date())
  return alertas.filter((a) => isSameDay(a.fechaAlerta, hoy) || isBefore(a.fechaAlerta, hoy))
}
