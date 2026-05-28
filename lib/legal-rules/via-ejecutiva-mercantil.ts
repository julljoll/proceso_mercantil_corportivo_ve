export type TituloEjecutivoMercantil = {
  tipo: 'pagare' | 'letra_cambio' | 'cheque' | 'factura_aceptada' | 'instrumento_publico' | 'instrumento_privado_reconocido' | 'sentencia'
  descripcion: string
  fechaEmision: Date
  fechaVencimiento: Date
  monto: number
  deudor: string
  acreedor: string
  estaProtestado?: boolean
  moneda: 'bolivares' | 'dolares' | 'euros'
}

export const TITULOS_EJECUTIVOS_MERCANTILES: string[] = [
  'Instrumentos públicos (Art. 631.1 CPC)',
  'Instrumentos privados reconocidos (Art. 631.2 CPC)',
  'Letras de cambio (Art. 631.5 CPC)',
  'Pagarés (Art. 631.5 CPC)',
  'Cheques (Art. 631.5 CPC)',
  'Facturas aceptadas (Art. 124 CCo)',
  'Sentencias firmes (Art. 631.1 CPC)',
]

export function esTituloEjecutivo(titulo: TituloEjecutivoMercantil): { esValido: boolean; razones: string[] } {
  const razones: string[] = []

  if (!titulo.monto || titulo.monto <= 0) {
    razones.push('El título debe contener una obligación líquida y exigible')
  }

  if (!titulo.fechaVencimiento) {
    razones.push('El título debe tener fecha de vencimiento')
  }

  if (titulo.fechaVencimiento && new Date(titulo.fechaVencimiento) > new Date()) {
    razones.push('La obligación no está vencida')
  }

  if (!titulo.deudor || !titulo.acreedor) {
    razones.push('El título debe identificar al deudor y al acreedor')
  }

  if (titulo.tipo === 'letra_cambio' || titulo.tipo === 'pagare' || titulo.tipo === 'cheque') {
    if (!titulo.estaProtestado) {
      razones.push('Los títulos valores deben estar protestados por falta de pago')
    }
  }

  return {
    esValido: razones.length === 0,
    razones,
  }
}

export function calcularMontoEjecutivo(
  capital: number,
  intereses: number,
  costas: number,
): number {
  return capital + intereses + costas
}

export function getEmbargable(
  tipoBien: 'dinero' | 'inmueble' | 'vehiculo' | 'acciones' | 'cuentas' | 'creditos',
  valor: number,
): { embargable: boolean; limite?: number } {
  switch (tipoBien) {
    case 'dinero':
      return { embargable: true }
    case 'inmueble':
      return { embargable: true }
    case 'vehiculo':
      return { embargable: true }
    case 'acciones':
      return { embargable: true }
    case 'cuentas':
      return { embargable: true, limite: valor * 0.5 }
    case 'creditos':
      return { embargable: true }
    default:
      return { embargable: false }
  }
}

export function generarDemandaEjecutiva(titulo: TituloEjecutivoMercantil): string[] {
  const partes = [
    `DEMANDA EJECUTIVA MERCANTIL`,
    ``,
    `Título: ${titulo.descripcion}`,
    `Tipo: ${titulo.tipo}`,
    `Acreedor: ${titulo.acreedor}`,
    `Deudor: ${titulo.deudor}`,
    `Monto: ${titulo.moneda === 'bolivares' ? 'Bs.' : titulo.moneda === 'dolares' ? '$' : '€'} ${titulo.monto.toLocaleString()}`,
    `Vencimiento: ${titulo.fechaVencimiento.toLocaleDateString('es-VE')}`,
    ``,
    `SOLICITUD:`,
    `1. Se decrete EMBARGO EJECUTIVO sobre bienes suficientes del deudor.`,
    `2. Se ordene el pago de la cantidad adeudada más intereses moratorios.`,
    `3. Se condene en costas al demandado.`,
    ``,
    `FUNDAMENTO: Art. 630 y siguientes del Código de Procedimiento Civil.`,
  ]

  return partes
}
