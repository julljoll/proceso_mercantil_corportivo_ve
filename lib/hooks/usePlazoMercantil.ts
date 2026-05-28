'use client'

import { useState, useEffect } from 'react'
import { getEstadoPlazo, getDiasRestantes } from '@/lib/legal-rules/plazos-mercantiles'

interface PlazoMercantilState {
  estado: 'pendiente' | 'vencido' | 'proximo'
  diasRestantes: number
  color: 'green' | 'yellow' | 'red' | 'gray'
}

export function usePlazoMercantil(fechaVencimiento: Date): PlazoMercantilState {
  const [state, setState] = useState<PlazoMercantilState>(() => {
    const estado = getEstadoPlazo(fechaVencimiento)
    const diasRestantes = getDiasRestantes(fechaVencimiento)
    return {
      estado,
      diasRestantes,
      color: getColor(estado),
    }
  })

  useEffect(() => {
    const interval = setInterval(() => {
      const estado = getEstadoPlazo(fechaVencimiento)
      const diasRestantes = getDiasRestantes(fechaVencimiento)
      setState({ estado, diasRestantes, color: getColor(estado) })
    }, 60000)

    return () => clearInterval(interval)
  }, [fechaVencimiento])

  return state
}

function getColor(estado: 'pendiente' | 'vencido' | 'proximo'): PlazoMercantilState['color'] {
  switch (estado) {
    case 'pendiente':
      return 'green'
    case 'proximo':
      return 'yellow'
    case 'vencido':
      return 'red'
    default:
      return 'gray'
  }
}
