export function generarNumeroActa(
  sociedadId: number,
  ultimoNumero: number,
  tipo: 'ordinaria' | 'extraordinaria' | 'especial' | 'unanimidad',
): string {
  const nuevoNumero = ultimoNumero + 1
  const prefijos: Record<string, string> = {
    ordinaria: 'AO',
    extraordinaria: 'AE',
    especial: 'ASP',
    unanimidad: 'AU',
  }
  const prefijo = prefijos[tipo] || 'AO'
  return `${prefijo}-${sociedadId}-${String(nuevoNumero).padStart(4, '0')}`
}

export function validarSecuenciaActas(
  numerosExistentes: number[],
  nuevoNumero: number,
): boolean {
  return !numerosExistentes.includes(nuevoNumero)
}

export function obtenerSiguienteNumeroActa(numerosExistentes: number[]): number {
  if (numerosExistentes.length === 0) return 1
  return Math.max(...numerosExistentes) + 1
}
