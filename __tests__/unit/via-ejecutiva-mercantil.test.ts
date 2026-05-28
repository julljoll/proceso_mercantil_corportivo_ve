import { esTituloEjecutivo, TITULOS_EJECUTIVOS_MERCANTILES, calcularMontoEjecutivo, getEmbargable } from '@/lib/legal-rules/via-ejecutiva-mercantil'

describe('Vía Ejecutiva Mercantil', () => {
  describe('TITULOS_EJECUTIVOS_MERCANTILES', () => {
    it('debe contener los títulos ejecutivos principales', () => {
      expect(TITULOS_EJECUTIVOS_MERCANTILES.length).toBeGreaterThanOrEqual(6)
      expect(TITULOS_EJECUTIVOS_MERCANTILES.some((t) => t.includes('Pagarés'))).toBe(true)
      expect(TITULOS_EJECUTIVOS_MERCANTILES.some((t) => t.includes('Letras'))).toBe(true)
    })
  })

  describe('esTituloEjecutivo', () => {
    it('debe validar un pagaré válido', () => {
      const result = esTituloEjecutivo({
        tipo: 'pagare',
        descripcion: 'Pagaré N° 123',
        fechaEmision: new Date('2025-01-01'),
        fechaVencimiento: new Date('2025-06-01'),
        monto: 10000,
        deudor: 'Deudor SA',
        acreedor: 'Acreedor CA',
        estaProtestado: true,
        moneda: 'bolivares',
      })
      expect(result.esValido).toBe(true)
    })

    it('debe rechazar título sin monto', () => {
      const result = esTituloEjecutivo({
        tipo: 'pagare',
        descripcion: 'Test',
        fechaEmision: new Date(),
        fechaVencimiento: new Date('2025-06-01'),
        monto: 0,
        deudor: 'Deudor',
        acreedor: 'Acreedor',
        estaProtestado: true,
        moneda: 'bolivares',
      })
      expect(result.esValido).toBe(false)
    })

    it('debe rechazar título no vencido', () => {
      const futuro = new Date()
      futuro.setFullYear(futuro.getFullYear() + 1)
      const result = esTituloEjecutivo({
        tipo: 'pagare',
        descripcion: 'Test',
        fechaEmision: new Date(),
        fechaVencimiento: futuro,
        monto: 5000,
        deudor: 'Deudor',
        acreedor: 'Acreedor',
        estaProtestado: true,
        moneda: 'bolivares',
      })
      expect(result.esValido).toBe(false)
    })
  })

  describe('calcularMontoEjecutivo', () => {
    it('debe sumar capital, intereses y costas', () => {
      expect(calcularMontoEjecutivo(10000, 2000, 500)).toBe(12500)
    })
  })

  describe('getEmbargable', () => {
    it('los inmuebles son embargables', () => {
      const result = getEmbargable('inmueble', 100000)
      expect(result.embargable).toBe(true)
    })

    it('las cuentas tienen límite del 50%', () => {
      const result = getEmbargable('cuentas', 10000)
      expect(result.embargable).toBe(true)
      expect(result.limite).toBe(5000)
    })
  })
})
