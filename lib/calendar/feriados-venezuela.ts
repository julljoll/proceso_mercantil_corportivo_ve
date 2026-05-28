export interface FeriadoVE {
  fecha: string
  descripcion: string
  tipo: 'nacional' | 'judicial' | 'mercantil'
  recurrente: boolean
}

export const FERIADOS_NACIONALES: FeriadoVE[] = [
  { fecha: '01-01', descripcion: 'Año Nuevo', tipo: 'nacional', recurrente: true },
  { fecha: '19-04', descripcion: 'Declaración de la Independencia', tipo: 'nacional', recurrente: true },
  { fecha: '01-05', descripcion: 'Día del Trabajador', tipo: 'nacional', recurrente: true },
  { fecha: '24-06', descripcion: 'Batalla de Carabobo', tipo: 'nacional', recurrente: true },
  { fecha: '05-07', descripcion: 'Día de la Independencia', tipo: 'nacional', recurrente: true },
  { fecha: '24-07', descripcion: 'Natalicio de Simón Bolívar', tipo: 'nacional', recurrente: true },
  { fecha: '12-10', descripcion: 'Día de la Resistencia Indígena', tipo: 'nacional', recurrente: true },
  { fecha: '24-12', descripcion: 'Víspera de Navidad', tipo: 'nacional', recurrente: true },
  { fecha: '25-12', descripcion: 'Navidad', tipo: 'nacional', recurrente: true },
  { fecha: '31-12', descripcion: 'Víspera de Año Nuevo', tipo: 'nacional', recurrente: true },
]

export const FERIADOS_JUDICIALES_VE: FeriadoVE[] = [
  ...FERIADOS_NACIONALES,
  { fecha: '06-01', descripcion: 'Día de Reyes (Feriado Judicial)', tipo: 'judicial', recurrente: true },
  { fecha: '15-01', descripcion: 'Día del Abogado (TSJ)', tipo: 'judicial', recurrente: false },
  { fecha: '11-06', descripcion: 'Corpus Christi (Feriado Judicial)', tipo: 'judicial', recurrente: true },
  { fecha: '08-12', descripcion: 'Día de la Inmaculada Concepción', tipo: 'judicial', recurrente: true },
]

export function getFeriadosRecurrentes(): FeriadoVE[] {
  return FERIADOS_JUDICIALES_VE.filter((f) => f.recurrente)
}

export function getFeriadosPorAnio(year: number): FeriadoVE[] {
  const feriados = FERIADOS_JUDICIALES_VE.filter((f) => f.recurrente)

  const noRecurrentes = FERIADOS_JUDICIALES_VE.filter((f) => !f.recurrente)
  for (const f of noRecurrentes) {
    const anioFeriado = parseInt(f.fecha.split('-')[2])
    if (anioFeriado === year) {
      feriados.push(f)
    }
  }

  const semanaSanta = getSemanaSantaDates(year)
  feriados.push(...semanaSanta)

  return feriados
}

export function esDiaHabilVE(fecha: Date): boolean {
  const dia = fecha.getDay()
  if (dia === 0 || dia === 6) return false

  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const diaStr = String(fecha.getDate()).padStart(2, '0')
  const key = `${mes}-${diaStr}`

  const feriados = getFeriadosPorAnio(fecha.getFullYear())
  return !feriados.some((f) => f.fecha === key)
}

export function sumarDiasHabilesVE(desde: Date, dias: number): Date {
  let resultado = new Date(desde)
  let contados = 0

  while (contados < dias) {
    resultado.setDate(resultado.getDate() + 1)
    if (esDiaHabilVE(resultado)) {
      contados++
    }
  }

  return resultado
}

function getSemanaSantaDates(year: number): FeriadoVE[] {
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
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1

  const pascua = new Date(year, month - 1, day)
  const jueves = new Date(pascua)
  jueves.setDate(pascua.getDate() - 3)
  const viernes = new Date(pascua)
  viernes.setDate(pascua.getDate() - 2)

  return [
    {
      fecha: `${String(jueves.getMonth() + 1).padStart(2, '0')}-${String(jueves.getDate()).padStart(2, '0')}`,
      descripcion: 'Jueves Santo',
      tipo: 'judicial',
      recurrente: true,
    },
    {
      fecha: `${String(viernes.getMonth() + 1).padStart(2, '0')}-${String(viernes.getDate()).padStart(2, '0')}`,
      descripcion: 'Viernes Santo',
      tipo: 'judicial',
      recurrente: true,
    },
  ]
}
