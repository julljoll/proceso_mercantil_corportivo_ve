export type SociedadType = 'SA' | 'SRL' | 'SCS' | 'CA' | 'SCA'

export type SociedadEstado = 'activa' | 'inactiva' | 'disuelta' | 'liquidacion' | 'suspension'

export type TipoAsamblea = 'ordinaria' | 'extraordinaria' | 'especial' | 'unanimidad'

export type TipoPlazo = 'continuos' | 'habiles'

export type EstadoPlazo = 'pendiente' | 'cumplido' | 'vencido' | 'proximo'

export type EstadoActa = 'borrador' | 'firmada' | 'registrada' | 'anulada'

export type TipoLibro = 'diario' | 'mayor' | 'inventario' | 'actas' | 'accionistas'

export type Role = 'admin' | 'abogado' | 'asistente' | 'cliente'

export interface Sociedad {
  id: string
  denominacion: string
  rif: string
  tipo: SociedadType
  estado: SociedadEstado
  capitalSuscrito: number
  capitalPagado: number
  fechaConstitucion: Date
  numeroRegistro: string
  tomoRegistro: string
  fechaRegistro: Date
  domicilio: string
  objetoSocial: string
  duracion: string
  representanteLegal: string
  created_at: Date
  updated_at: Date
}

export interface Accionista {
  id: string
  sociedadId: string
  nombre: string
  identificacion: string
  tipoPersona: 'natural' | 'juridica'
  numeroAcciones: number
  tipoAcciones: 'nominativas' | 'portador'
  porcentajeParticipacion: number
  fechaIngreso: Date
}

export interface Asamblea {
  id: string
  sociedadId: string
  numeroActa: number
  tipo: TipoAsamblea
  fechaConvocatoria: Date
  fechaCelebracion: Date
  capitalPresente: number
  quorumPorcentaje: number
  estado: EstadoActa
  created_at: Date
}

export interface Acta {
  id: string
  asambleaId: string
  sociedadId: string
  numeroActa: number
  tipo: TipoAsamblea
  fecha: Date
  contenido: string
  estado: EstadoActa
  libroFolio: string
  fechaRegistroMercantil?: Date
  created_at: Date
  updated_at: Date
}

export interface PlazoMercantil {
  id: string
  sociedadId: string
  concepto: string
  articulo: string
  fechaInicio: Date
  fechaVencimiento: Date
  tipo: TipoPlazo
  estado: EstadoPlazo
  diasRestantes: number
  notificaciones: number
  created_at: Date
}

export interface FeriadoJudicial {
  id: string
  fecha: Date
  descripcion: string
  tipo: 'nacional' | 'judicial' | 'mercantil'
  recurrente: boolean
}

export interface LibroComercio {
  id: string
  sociedadId: string
  tipo: TipoLibro
  numeroLibro: number
  fechaApertura: Date
  fechaCierre: Date
  folios: number
  estaAlDia: boolean
}
