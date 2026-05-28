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

export const sociedadTipoEnum = pgEnum('sociedad_tipo', ['SA', 'SRL', 'SCS', 'CA', 'SCA'])
export const sociedadEstadoEnum = pgEnum('sociedad_estado', ['activa', 'inactiva', 'disuelta', 'liquidacion', 'suspension'])
export const tipoAsambleaEnum = pgEnum('tipo_asamblea', ['ordinaria', 'extraordinaria', 'especial', 'unanimidad'])
export const estadoActaEnum = pgEnum('estado_acta', ['borrador', 'firmada', 'registrada', 'anulada'])
export const tipoPlazoEnum = pgEnum('tipo_plazo', ['continuos', 'habiles'])
export const estadoPlazoEnum = pgEnum('estado_plazo', ['pendiente', 'cumplido', 'vencido', 'proximo'])
export const tipoLibroEnum = pgEnum('tipo_libro', ['diario', 'mayor', 'inventario', 'actas', 'accionistas'])
export const roleEnum = pgEnum('role', ['admin', 'abogado', 'asistente', 'cliente'])

export const sociedades = pgTable('sociedades', {
  id: serial('id').primaryKey(),
  denominacion: varchar('denominacion', { length: 300 }).notNull().unique(),
  rif: varchar('rif', { length: 12 }).notNull().unique(),
  tipo: sociedadTipoEnum('tipo').notNull(),
  estado: sociedadEstadoEnum('estado').notNull().default('activa'),
  capitalSuscrito: decimal('capital_suscrito', { precision: 18, scale: 2 }).notNull(),
  capitalPagado: decimal('capital_pagado', { precision: 18, scale: 2 }).notNull(),
  fechaConstitucion: date('fecha_constitucion').notNull(),
  numeroRegistro: varchar('numero_registro', { length: 50 }),
  tomoRegistro: varchar('tomo_registro', { length: 50 }),
  fechaRegistro: date('fecha_registro'),
  domicilio: text('domicilio').notNull(),
  objetoSocial: text('objeto_social').notNull(),
  duracion: varchar('duracion', { length: 100 }).default('indefinida'),
  representanteLegal: varchar('representante_legal', { length: 200 }),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
})

export const accionistas = pgTable('accionistas', {
  id: serial('id').primaryKey(),
  sociedadId: integer('sociedad_id').references(() => sociedades.id).notNull(),
  nombre: varchar('nombre', { length: 200 }).notNull(),
  identificacion: varchar('identificacion', { length: 20 }).notNull(),
  tipoPersona: varchar('tipo_persona', { length: 10 }).notNull().default('natural'),
  numeroAcciones: integer('numero_acciones').notNull().default(1),
  tipoAcciones: varchar('tipo_acciones', { length: 20 }).notNull().default('nominativas'),
  porcentajeParticipacion: decimal('porcentaje_participacion', { precision: 5, scale: 2 }),
  fechaIngreso: date('fecha_ingreso').notNull().defaultNow(),
})

export const asambleas = pgTable('asambleas', {
  id: serial('id').primaryKey(),
  sociedadId: integer('sociedad_id').references(() => sociedades.id).notNull(),
  numeroActa: integer('numero_acta').notNull(),
  tipo: tipoAsambleaEnum('tipo').notNull(),
  fechaConvocatoria: date('fecha_convocatoria').notNull(),
  fechaCelebracion: date('fecha_celebracion').notNull(),
  capitalPresente: decimal('capital_presente', { precision: 18, scale: 2 }),
  quorumPorcentaje: decimal('quorum_porcentaje', { precision: 5, scale: 2 }),
  estado: estadoActaEnum('estado').notNull().default('borrador'),
  created_at: timestamp('created_at').defaultNow().notNull(),
})

export const actas = pgTable('actas', {
  id: serial('id').primaryKey(),
  asambleaId: integer('asamblea_id').references(() => asambleas.id).notNull(),
  sociedadId: integer('sociedad_id').references(() => sociedades.id).notNull(),
  numeroActa: integer('numero_acta').notNull(),
  tipo: tipoAsambleaEnum('tipo').notNull(),
  fecha: date('fecha').notNull(),
  contenido: text('contenido').notNull(),
  estado: estadoActaEnum('estado').notNull().default('borrador'),
  libroFolio: varchar('libro_folio', { length: 50 }),
  fechaRegistroMercantil: date('fecha_registro_mercantil'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
})

export const plazosMercantiles = pgTable('plazos_mercantiles', {
  id: serial('id').primaryKey(),
  sociedadId: integer('sociedad_id').references(() => sociedades.id).notNull(),
  concepto: varchar('concepto', { length: 200 }).notNull(),
  articulo: varchar('articulo', { length: 50 }),
  fechaInicio: date('fecha_inicio').notNull(),
  fechaVencimiento: date('fecha_vencimiento').notNull(),
  tipo: tipoPlazoEnum('tipo').notNull(),
  estado: estadoPlazoEnum('estado').notNull().default('pendiente'),
  diasRestantes: integer('dias_restantes').default(0),
  notificaciones: integer('notificaciones').default(0),
  created_at: timestamp('created_at').defaultNow().notNull(),
})

export const feriadosJudiciales = pgTable('feriados_judiciales', {
  id: serial('id').primaryKey(),
  fecha: date('fecha').notNull().unique(),
  descripcion: varchar('descripcion', { length: 200 }).notNull(),
  tipo: varchar('tipo', { length: 20 }).notNull().default('judicial'),
  recurrente: boolean('recurrente').notNull().default(true),
})

export const librosComercio = pgTable('libros_comercio', {
  id: serial('id').primaryKey(),
  sociedadId: integer('sociedad_id').references(() => sociedades.id).notNull(),
  tipo: tipoLibroEnum('tipo').notNull(),
  numeroLibro: integer('numero_libro').notNull(),
  fechaApertura: date('fecha_apertura').notNull(),
  fechaCierre: date('fecha_cierre'),
  folios: integer('folios').default(0),
  estaAlDia: boolean('esta_al_dia').notNull().default(true),
})
