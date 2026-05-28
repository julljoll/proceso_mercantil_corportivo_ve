import { validarDemanda, determinarProcedimiento } from '@/lib/legal-rules/demanda-mercantil'

describe('Demanda Mercantil', () => {
  describe('validarDemanda', () => {
    it('debe rechazar demanda sin actor', () => {
      const errores = validarDemanda({
        actor: { nombre: '', tipoPersona: 'natural', identificacion: '', domicilio: '' },
        demandado: { nombre: 'Demandado SA', tipoPersona: 'juridica', identificacion: 'J-12345678-9', domicilio: 'Caracas' },
        tipoAccion: 'cobro_pesos',
        procedimiento: 'ordinario',
        hechos: ['Hecho 1'],
        fundamentosDerecho: ['Art. 1'],
        pretensiones: ['Pago'],
        cuantia: 1000,
        documentosFundantes: [],
        medidasCautelares: [],
        tribunalCompetente: 'Juzgado Mercantil',
      })
      expect(errores).toContain('El actor es obligatorio (Art. 340.2 CPC)')
    })

    it('debe rechazar demanda sin demandado', () => {
      const errores = validarDemanda({
        actor: { nombre: 'Actor', tipoPersona: 'natural', identificacion: 'V-12345678', domicilio: 'Caracas' },
        demandado: { nombre: '', tipoPersona: 'natural', identificacion: '', domicilio: '' },
        tipoAccion: 'cobro_pesos',
        procedimiento: 'ordinario',
        hechos: ['Hecho 1'],
        fundamentosDerecho: ['Art. 1'],
        pretensiones: ['Pago'],
        cuantia: 1000,
        documentosFundantes: [],
        medidasCautelares: [],
        tribunalCompetente: 'Juzgado Mercantil',
      })
      expect(errores).toContain('El demandado es obligatorio (Art. 340.4 CPC)')
    })

    it('debe rechazar vía ejecutiva sin título ejecutivo', () => {
      const errores = validarDemanda({
        actor: { nombre: 'Actor', tipoPersona: 'natural', identificacion: 'V-1', domicilio: 'Caracas' },
        demandado: { nombre: 'Demandado', tipoPersona: 'natural', identificacion: 'V-2', domicilio: 'Maracaibo' },
        tipoAccion: 'via_ejecutiva',
        procedimiento: 'ejecutivo',
        hechos: ['Hecho 1'],
        fundamentosDerecho: ['Art. 630 CPC'],
        pretensiones: ['Pago'],
        cuantia: 5000,
        documentosFundantes: [],
        medidasCautelares: [],
        tribunalCompetente: 'Juzgado Mercantil',
      })
      expect(errores).toContain('La vía ejecutiva requiere título ejecutivo (Art. 630 CPC)')
    })

    it('debe aprobar demanda con datos mínimos', () => {
      const errores = validarDemanda({
        actor: { nombre: 'Juan Pérez', tipoPersona: 'natural', identificacion: 'V-12345678', domicilio: 'Caracas' },
        demandado: { nombre: 'Empresa SA', tipoPersona: 'juridica', identificacion: 'J-12345678-9', domicilio: 'Caracas' },
        tipoAccion: 'cobro_pesos',
        procedimiento: 'ordinario',
        hechos: ['Incumplió contrato de suministro'],
        fundamentosDerecho: ['Art. 1.264 CC', 'Art. 646 CCo'],
        pretensiones: ['Pague Bs. 10.000'],
        cuantia: 10000,
        documentosFundantes: ['Contrato privado'],
        medidasCautelares: [],
        tribunalCompetente: 'Juzgado Mercantil Caracas',
      })
      expect(errores).toHaveLength(0)
    })
  })

  describe('determinarProcedimiento', () => {
    it('debe retornar ejecutivo para via_ejecutiva', () => {
      expect(determinarProcedimiento(1000, 'via_ejecutiva')).toBe('ejecutivo')
    })

    it('debe retornar ordinario para otras acciones', () => {
      expect(determinarProcedimiento(50000, 'cobro_pesos')).toBe('ordinario')
    })
  })
})
