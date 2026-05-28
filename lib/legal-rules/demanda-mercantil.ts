import type { TipoProcedimiento } from './plazos-procesales-mercantiles'

export type TipoAccionMercantil =
  | 'cobro_pesos'
  | 'cobro_dolares'
  | 'cumplimiento_contrato'
  | 'resolucion_contrato'
  | 'nulidad_acto'
  | 'impugnacion_asamblea'
  | 'indemnizacion_daños'
  | 'rendicion_cuentas'
  | 'disolucion_sociedad'
  | 'exclusion_socio'
  | 'entrega_bienes'
  | 'usucapion_mercantil'
  | 'via_ejecutiva'

export type MedidaCautelar = 'embargo' | 'secuestro' | 'prohibicion_enajenar' | 'nombramiento_admin'

export interface DemandaMercantilData {
  actor: ParteProcesal
  demandado: ParteProcesal
  tipoAccion: TipoAccionMercantil
  procedimiento: TipoProcedimiento
  hechos: string[]
  fundamentosDerecho: string[]
  pretensiones: string[]
  cuantia: number
  documentosFundantes: string[]
  medidasCautelares: MedidaCautelar[]
  tribunalCompetente: string
}

export interface ParteProcesal {
  nombre: string
  tipoPersona: 'natural' | 'juridica'
  identificacion: string
  domicilio: string
  representanteLegal?: string
}

export interface TituloEjecutivo {
  tipo: 'instrumento_publico' | 'instrumento_privado' | 'letra_cambio' | 'pagare' | 'cheque' | 'factura_aceptada' | 'sentencia'
  descripcion: string
  fechaEmision: Date
  fechaVencimiento?: Date
  monto: number
  estaFirme: boolean
}

export function validarDemanda(data: DemandaMercantilData): string[] {
  const errores: string[] = []

  if (!data.actor.nombre) errores.push('El actor es obligatorio (Art. 340.2 CPC)')
  if (!data.demandado.nombre) errores.push('El demandado es obligatorio (Art. 340.4 CPC)')
  if (!data.demandado.domicilio) errores.push('El domicilio del demandado es obligatorio (Art. 340.9 CPC)')
  if (data.hechos.length === 0) errores.push('Debe exponer los hechos (Art. 340.6 CPC)')
  if (data.pretensiones.length === 0) errores.push('Debe indicar el objeto de la demanda (Art. 340.5 CPC)')
  if (data.cuantia <= 0) errores.push('Debe estimar la cuantía de la demanda')

  if (data.tipoAccion === 'via_ejecutiva' && data.documentosFundantes.length === 0) {
    errores.push('La vía ejecutiva requiere título ejecutivo (Art. 630 CPC)')
  }

  return errores
}

export function determinarProcedimiento(
  cuantia: number,
  tipoAccion: TipoAccionMercantil,
): TipoProcedimiento {
  if (tipoAccion === 'via_ejecutiva') return 'ejecutivo'
  return 'ordinario'
}

export function calcularCostasProcesales(cuantia: number): number {
  return cuantia * 0.2
}

export function generarTextoDemanda(data: DemandaMercantilData): string {
  const partes = [
    `DEMANDA POR ${data.tipoAccion.replace(/_/g, ' ').toUpperCase()}`,
    '',
    `Yo, ${data.actor.nombre}, ${data.actor.tipoPersona === 'juridica' ? 'con RIF' : 'con cédula'} ${data.actor.identificacion},`,
    `domiciliado en ${data.actor.domicilio}, ante su competente autoridad ocurro para exponer:`,
    '',
    `Demando a ${data.demandado.nombre}, ${data.demandado.tipoPersona === 'juridica' ? 'con RIF' : 'con cédula'} ${data.demandado.identificacion},`,
    `domiciliado en ${data.demandado.domicilio}, para que comparezca dentro del término legal.`,
    '',
    'HECHOS:',
    ...data.hechos.map((h, i) => `${i + 1}. ${h}`),
    '',
    'FUNDAMENTOS DE DERECHO:',
    ...data.fundamentosDerecho.map((f, i) => `${i + 1}. ${f}`),
    '',
    'PRETENSIONES:',
    ...data.pretensiones.map((p, i) => `${i + 1}. ${p}`),
    '',
    `Cuantía: Bs. ${data.cuantia.toLocaleString()}`,
    '',
    'Documentos que se acompañan:',
    ...data.documentosFundantes.map((d, i) => `${i + 1}. ${d}`),
  ]

  return partes.join('\n')
}
