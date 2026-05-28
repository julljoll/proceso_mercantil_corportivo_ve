const RIF_PATTERN = /^[JGVEPj gvep]-\d{8}-\d$/

export interface RifInfo {
  original: string
  formateado: string
  tipo: 'J' | 'G' | 'V' | 'E' | 'P'
  numero: string
  digitoVerificador: string
  esValido: boolean
}

const TIPOS_RIF: Record<string, string> = {
  J: 'Persona Jurídica',
  G: 'Gobierno',
  V: 'Venezolano',
  E: 'Extranjero',
  P: 'Pasaporte',
}

export function parseRif(rif: string): RifInfo {
  const limpio = rif.replace(/\s/g, '').toUpperCase()
  const match = limpio.match(RIF_PATTERN)

  if (!match) {
    return {
      original: rif,
      formateado: '',
      tipo: 'V' as const,
      numero: '',
      digitoVerificador: '',
      esValido: false,
    }
  }

  const partes = limpio.split('-')

  return {
    original: rif,
    formateado: `${partes[0]}-${partes[1]}-${partes[2]}`,
    tipo: partes[0] as RifInfo['tipo'],
    numero: partes[1],
    digitoVerificador: partes[2],
    esValido: true,
  }
}

export function formatRif(rif: string): string {
  const info = parseRif(rif)
  if (!info.esValido) return rif
  return info.formateado
}

export function getTipoPersona(rif: string): string {
  const info = parseRif(rif)
  return TIPOS_RIF[info.tipo] || 'Desconocido'
}

export function esRifValido(rif: string): boolean {
  return RIF_PATTERN.test(rif.replace(/\s/g, '').toUpperCase())
}
