import { getPlazosPorProcedimiento, calcularEtapasProcesales, getEstadoProcesal, PLAZOS_PROCESALES } from '@/lib/legal-rules/plazos-procesales-mercantiles'

describe('Plazos Procesales Mercantiles', () => {
  describe('PLAZOS_PROCESALES', () => {
    it('debe contener los plazos procesales del CPC', () => {
      expect(PLAZOS_PROCESALES.length).toBeGreaterThanOrEqual(10)
      expect(PLAZOS_PROCESALES.map((p) => p.etapa)).toContain('Emplazamiento')
      expect(PLAZOS_PROCESALES.map((p) => p.etapa)).toContain('Contestación de demanda')
      expect(PLAZOS_PROCESALES.map((p) => p.etapa)).toContain('Sentencia definitiva')
    })
  })

  describe('getPlazosPorProcedimiento', () => {
    it('debe retornar plazos para procedimiento ordinario', () => {
      const plazos = getPlazosPorProcedimiento('ordinario')
      expect(plazos.length).toBe(6)
      expect(plazos[0].etapa).toBe('Emplazamiento')
    })

    it('debe retornar plazos para procedimiento breve', () => {
      const plazos = getPlazosPorProcedimiento('breve')
      expect(plazos.length).toBeGreaterThanOrEqual(3)
    })

    it('debe retornar plazos para ejecutivo', () => {
      const plazos = getPlazosPorProcedimiento('ejecutivo')
      expect(plazos.length).toBe(2)
    })
  })

  describe('calcularEtapasProcesales', () => {
    it('debe calcular etapas desde fecha de citación', () => {
      const fecha = new Date('2026-01-05')
      const etapas = calcularEtapasProcesales(fecha, 'ordinario')

      expect(etapas.length).toBe(6)
      expect(etapas[0].etapa).toBe('Emplazamiento')
      expect(etapas[0].dias).toBe(20)
    })

    it('debe calcular fechas secuenciales', () => {
      const fecha = new Date('2026-01-05')
      const etapas = calcularEtapasProcesales(fecha, 'ordinario')

      for (let i = 1; i < etapas.length; i++) {
        expect(etapas[i].fechaInicio.getTime()).toBe(etapas[i - 1].fechaFin.getTime())
      }
    })
  })

  describe('getEstadoProcesal', () => {
    it('debe retornar completado para etapa vencida', () => {
      const etapa = {
        etapa: 'Emplazamiento',
        articulo: 'Art. 344 CPC',
        fechaInicio: new Date('2025-01-01'),
        fechaFin: new Date('2025-01-20'),
        dias: 20,
        completado: true,
      }
      expect(getEstadoProcesal(etapa)).toBe('completado')
    })
  })
})
