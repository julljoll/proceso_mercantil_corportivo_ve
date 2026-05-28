'use client'

import { useState, useEffect } from 'react'
import { differenceInCalendarDays } from 'date-fns'

interface PlazoMercantilState {
  estado: 'pendiente' | 'vencido' | 'proximo'
  diasRestantes: number
  color: 'green' | 'yellow' | 'red' | 'gray'
}

export function usePlazoProcesal(fechaVencimiento: Date): PlazoMercantilState {
  const [state, setState] = useState<PlazoMercantilState>(() => {
    const diasRestantes = differenceInCalendarDays(fechaVencimiento, new Date())
    const estado = diasRestantes < 0 ? 'vencido' : diasRestantes <= 5 ? 'proximo' : 'pendiente'
    return { estado, diasRestantes: Math.max(0, diasRestantes), color: getColor(estado) }
  })

  useEffect(() => {
    const interval = setInterval(() => {
      const diasRestantes = differenceInCalendarDays(fechaVencimiento, new Date())
      const estado = diasRestantes < 0 ? 'vencido' : diasRestantes <= 5 ? 'proximo' : 'pendiente'
      setState({ estado, diasRestantes: Math.max(0, diasRestantes), color: getColor(estado) })
    }, 60000)

    return () => clearInterval(interval)
  }, [fechaVencimiento])

  return state
}

function getColor(estado: 'pendiente' | 'vencido' | 'proximo'): PlazoMercantilState['color'] {
  switch (estado) {
    case 'pendiente': return 'green'
    case 'proximo': return 'yellow'
    case 'vencido': return 'red'
    default: return 'gray'
  }
}
