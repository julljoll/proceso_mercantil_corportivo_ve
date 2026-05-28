import {
  calcularFechaVencimiento,
  getEstadoPlazo,
  getDiasRestantes,
  PLAZOS_MERCANTILES,
  esFeriado,
} from '@/lib/legal-rules/plazos-mercantiles'

describe('Plazos Mercantiles', () => {
  describe('PLAZOS_MERCANTILES', () => {
    it('debe contener los plazos tipicos del Codigo de Comercio', () => {
      expect(PLAZOS_MERCANTILES.length).toBeGreaterThanOrEqual(8)
      expect(PLAZOS_MERCANTILES.map((p) => p.nombre)).toContain(
        'Registro de Sociedad',
      )
      expect(PLAZOS_MERCANTILES.map((p) => p.nombre)).toContain(
        'Convocatoria Asamblea',
      )
    })
  })

  describe('esFeriado', () => {
    it('debe identificar sabado como feriado', () => {
      const sabado = new Date('2026-01-03')
      expect(esFeriado(sabado)).toBe(true)
    })

    it('debe identificar domingo como feriado', () => {
      const domingo = new Date('2026-01-04')
      expect(esFeriado(domingo)).toBe(true)
    })

    it('debe identificar 1 de enero como feriado', () => {
      const anoNuevo = new Date('2026-01-01')
      expect(esFeriado(anoNuevo)).toBe(true)
    })
  })

  describe('calcularFechaVencimiento', () => {
    it('debe calcular fecha con dias continuos', () => {
      const inicio = new Date('2026-01-01')
      const config = { nombre: 'Test', articulo: 'Art. X', dias: 15, tipo: 'continuos' as const }
      const resultado = calcularFechaVencimiento(inicio, config)
      expect(resultado.getDate()).toBe(16)
    })

    it('debe calcular fecha con dias habiles excluyendo fines de semana', () => {
      const inicio = new Date('2026-01-05')
      const config = { nombre: 'Test', articulo: 'Art. X', dias: 5, tipo: 'habiles' as const }
      const resultado = calcularFechaVencimiento(inicio, config)
      expect(resultado.getDay()).not.toBe(0)
      expect(resultado.getDay()).not.toBe(6)
    })
  })

  describe('getEstadoPlazo', () => {
    it('debe retornar vencido para fecha pasada', () => {
      const ayer = new Date()
      ayer.setDate(ayer.getDate() - 1)
      expect(getEstadoPlazo(ayer)).toBe('vencido')
    })

    it('debe retornar proximo para fecha dentro de 5 dias', () => {
      const en3Dias = new Date()
      en3Dias.setDate(en3Dias.getDate() + 3)
      expect(getEstadoPlazo(en3Dias)).toBe('proximo')
    })

    it('debe retornar pendiente para fecha lejana', () => {
      const en30Dias = new Date()
      en30Dias.setDate(en30Dias.getDate() + 30)
      expect(getEstadoPlazo(en30Dias)).toBe('pendiente')
    })
  })

  describe('getDiasRestantes', () => {
    it('debe retornar 0 para fecha vencida', () => {
      const ayer = new Date()
      ayer.setDate(ayer.getDate() - 1)
      expect(getDiasRestantes(ayer)).toBe(0)
    })

    it('debe retornar numero positivo para fecha futura', () => {
      const en10Dias = new Date()
      en10Dias.setDate(en10Dias.getDate() + 10)
      expect(getDiasRestantes(en10Dias)).toBe(10)
    })
  })
})
