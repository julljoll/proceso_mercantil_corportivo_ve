export type TipoProcedimiento = 'ordinario' | 'breve' | 'ejecutivo'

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
  | 'via_ejecutiva'

export type EstadDemanda = 'borrador' | 'presentada' | 'admitida' | 'en_curso' | 'sentenciada' | 'apelada' | 'firme'

export type TipoMedidaCautelar = 'embargo' | 'secuestro' | 'prohibicion_enajenar' | 'nombramiento_admin'

export type Role = 'admin' | 'abogado' | 'asistente' | 'cliente'

export interface DemandaMercantil {
  id: string
  numeroExpediente: string
  actorNombre: string
  actorId: string
  actorRepresentante?: string
  demandadoNombre: string
  demandadoId: string
  demandadoRepresentante?: string
  tipoAccion: TipoAccionMercantil
  procedimiento: TipoProcedimiento
  hechos: string[]
  fundamentos: string[]
  pretensiones: string[]
  cuantia: number
  tribunal: string
  juez?: string
  estado: EstadDemanda
  fechaPresentacion?: Date
  fechaCitacion?: Date
  fechaContestacion?: Date
  fechaSentencia?: Date
  notas?: string
  created_at: Date
  updated_at: Date
}

export interface EtapaDemanda {
  id: string
  demandaId: string
  etapa: string
  articulo: string
  fechaInicio: Date
  fechaFin: Date
  dias: number
  completado: boolean
  estado: 'pendiente' | 'activo' | 'completado' | 'vencido'
}

export interface MedidaCautelarType {
  id: string
  demandaId: string
  tipo: TipoMedidaCautelar
  bienes: string
  monto?: number
  decretada: boolean
  fechaSolicitud: Date
  fechaDecreto?: Date
}

export interface Audiencia {
  id: string
  demandaId: string
  tipo: 'preliminar' | 'conciliacion' | 'pruebas' | 'informes' | 'sentencia' | 'otra'
  fecha: Date
  hora: string
  lugar: string
  notas?: string
  realizada: boolean
  resultado?: string
}

export interface Documento {
  id: string
  demandaId: string
  nombre: string
  tipo: 'escrito' | 'prueba' | 'sentencia' | 'notificacion' | 'poder' | 'otro'
  fecha: Date
  archivo?: string
  notas?: string
}

export interface Alerta {
  id: string
  demandaId: string
  tipo: 'vencimiento' | 'audiencia' | 'notificacion' | 'recordatorio'
  mensaje: string
  fechaAlerta: Date
  leida: boolean
  enviada: boolean
}
