import cron from 'node-cron'

type NotificacionCallback = (plazosProximos: any[]) => void

let callback: NotificacionCallback | null = null

export function setNotificacionHandler(handler: NotificacionCallback): void {
  callback = handler
}

export function iniciarCronNotificaciones(): void {
  cron.schedule('0 8 * * 1-5', () => {
    ejecutarVerificacionPlazos()
  })

  cron.schedule('0 8 */1 * *', () => {
    ejecutarVerificacionPlazos()
  })
}

async function ejecutarVerificacionPlazos(): Promise<void> {
  try {
    const response = await fetch(
      `${process.env.PAYLOAD_PUBLIC_SERVER_URL}/api/plazos-mercantiles?where[estado][equals]=pendiente&limit=100`,
    )

    if (!response.ok) return

    const data = await response.json()
    const plazos = data.docs || []

    const hoy = new Date()
    const plazosProximos = plazos.filter((plazo: any) => {
      const vencimiento = new Date(plazo.fechaVencimiento)
      const diff = Math.ceil(
        (vencimiento.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24),
      )
      return diff <= 5 && diff >= 0 && (plazo.notificaciones || 0) < 3
    })

    if (plazosProximos.length > 0 && callback) {
      callback(plazosProximos)
    }
  } catch {
    console.error('Error verificando plazos')
  }
}
