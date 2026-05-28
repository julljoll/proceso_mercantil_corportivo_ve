import {
  pgTable,
  serial,
  varchar,
  text,
  integer,
  decimal,
  date,
  timestamp,
  boolean,
  pgEnum,
} from 'drizzle-orm/pg-core'

export const tipoProcedimientoEnum = pgEnum('tipo_procedimiento', ['ordinario', 'breve', 'ejecutivo'])
export const tipoAccionEnum = pgEnum('tipo_accion', [
  'cobro_pesos', 'cobro_dolares', 'cumplimiento_contrato', 'resolucion_contrato',
  'nulidad_acto', 'impugnacion_asamblea', 'indemnizacion_daños', 'rendicion_cuentas',
  'disolucion_sociedad', 'exclusion_socio', 'via_ejecutiva',
])
export const estadoDemandaEnum = pgEnum('estado_demanda', ['borrador', 'presentada', 'admitida', 'en_curso', 'sentenciada', 'apelada', 'firme'])
export const tipoMedidaCautelarEnum = pgEnum('tipo_medida_cautelar', ['embargo', 'secuestro', 'prohibicion_enajenar', 'nombramiento_admin'])
export const roleEnum = pgEnum('role', ['admin', 'abogado', 'asistente', 'cliente'])
export const tipoAudienciaEnum = pgEnum('tipo_audiencia', ['preliminar', 'conciliacion', 'pruebas', 'informes', 'sentencia', 'otra'])
export const tipoDocumentoEnum = pgEnum('tipo_documento', ['escrito', 'prueba', 'sentencia', 'notificacion', 'poder', 'otro'])
export const tipoAlertaEnum = pgEnum('tipo_alerta', ['vencimiento', 'audiencia', 'notificacion', 'recordatorio'])

export const demandasMercantiles = pgTable('demandas_mercantiles', {
  id: serial('id').primaryKey(),
  numeroExpediente: varchar('numero_expediente', { length: 50 }).notNull().unique(),
  actorNombre: varchar('actor_nombre', { length: 200 }).notNull(),
  actorId: varchar('actor_id', { length: 20 }).notNull(),
  actorRepresentante: varchar('actor_representante', { length: 200 }),
  demandadoNombre: varchar('demandado_nombre', { length: 200 }).notNull(),
  demandadoId: varchar('demandado_id', { length: 20 }).notNull(),
  demandadoRepresentante: varchar('demandado_representante', { length: 200 }),
  tipoAccion: tipoAccionEnum('tipo_accion').notNull(),
  procedimiento: tipoProcedimientoEnum('procedimiento').notNull(),
  hechos: text('hechos').notNull(),
  fundamentos: text('fundamentos').notNull(),
  pretensiones: text('pretensiones').notNull(),
  cuantia: decimal('cuantia', { precision: 18, scale: 2 }).notNull(),
  tribunal: varchar('tribunal', { length: 200 }).notNull(),
  juez: varchar('juez', { length: 200 }),
  estado: estadoDemandaEnum('estado').notNull().default('borrador'),
  fechaPresentacion: date('fecha_presentacion'),
  fechaCitacion: date('fecha_citacion'),
  fechaContestacion: date('fecha_contestacion'),
  fechaSentencia: date('fecha_sentencia'),
  notas: text('notas'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
})

export const etapasDemanda = pgTable('etapas_demanda', {
  id: serial('id').primaryKey(),
  demandaId: integer('demanda_id').references(() => demandasMercantiles.id).notNull(),
  etapa: varchar('etapa', { length: 100 }).notNull(),
  articulo: varchar('articulo', { length: 50 }),
  fechaInicio: date('fecha_inicio').notNull(),
  fechaFin: date('fecha_fin').notNull(),
  dias: integer('dias').notNull(),
  completado: boolean('completado').notNull().default(false),
  estado: varchar('estado', { length: 20 }).notNull().default('pendiente'),
})

export const medidasCautelares = pgTable('medidas_cautelares', {
  id: serial('id').primaryKey(),
  demandaId: integer('demanda_id').references(() => demandasMercantiles.id).notNull(),
  tipo: tipoMedidaCautelarEnum('tipo').notNull(),
  bienes: text('bienes').notNull(),
  monto: decimal('monto', { precision: 18, scale: 2 }),
  decretada: boolean('decretada').notNull().default(false),
  fechaSolicitud: date('fecha_solicitud').notNull().defaultNow(),
  fechaDecreto: date('fecha_decreto'),
})

export const audiencias = pgTable('audiencias', {
  id: serial('id').primaryKey(),
  demandaId: integer('demanda_id').references(() => demandasMercantiles.id).notNull(),
  tipo: tipoAudienciaEnum('tipo').notNull(),
  fecha: date('fecha').notNull(),
  hora: varchar('hora', { length: 10 }),
  lugar: varchar('lugar', { length: 200 }),
  notas: text('notas'),
  realizada: boolean('realizada').notNull().default(false),
  resultado: text('resultado'),
})

export const documentos = pgTable('documentos', {
  id: serial('id').primaryKey(),
  demandaId: integer('demanda_id').references(() => demandasMercantiles.id).notNull(),
  nombre: varchar('nombre', { length: 200 }).notNull(),
  tipo: tipoDocumentoEnum('tipo').notNull(),
  fecha: date('fecha').notNull().defaultNow(),
  archivo: varchar('archivo', { length: 500 }),
  notas: text('notas'),
})

export const alertas = pgTable('alertas', {
  id: serial('id').primaryKey(),
  demandaId: integer('demanda_id').references(() => demandasMercantiles.id).notNull(),
  tipo: tipoAlertaEnum('tipo').notNull(),
  mensaje: text('mensaje').notNull(),
  fechaAlerta: date('fecha_alerta').notNull(),
  leida: boolean('leida').notNull().default(false),
  enviada: boolean('enviada').notNull().default(false),
})

export const feriadosJudiciales = pgTable('feriados_judiciales', {
  id: serial('id').primaryKey(),
  fecha: date('fecha').notNull().unique(),
  descripcion: varchar('descripcion', { length: 200 }).notNull(),
  tipo: varchar('tipo', { length: 20 }).notNull().default('judicial'),
  recurrente: boolean('recurrente').notNull().default(true),
})

export const usuarios = pgTable('usuarios', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 100 }).notNull(),
  email: varchar('email', { length: 200 }).notNull().unique(),
  rol: roleEnum('rol').notNull().default('abogado'),
  activo: boolean('activo').notNull().default(true),
})
