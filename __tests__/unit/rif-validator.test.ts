import { parseRif, formatRIF, esRifValido, getTipoPersona } from '@/lib/legal-rules/rif-validator'

describe('RIF Validator', () => {
  describe('parseRif', () => {
    it('debe parsear un RIF J-XXXXXXXX-X valido', () => {
      const result = parseRif('J-12345678-9')
      expect(result.esValido).toBe(true)
      expect(result.tipo).toBe('J')
      expect(result.numero).toBe('12345678')
      expect(result.digitoVerificador).toBe('9')
    })

    it('debe parsear RIF en minusculas', () => {
      const result = parseRif('j-12345678-9')
      expect(result.esValido).toBe(true)
      expect(result.tipo).toBe('J')
    })

    it('debe rechazar RIF con formato invalido', () => {
      const result = parseRif('12345')
      expect(result.esValido).toBe(false)
    })
  })

  describe('esRifValido', () => {
    it('debe validar RIF juridico', () => {
      expect(esRifValido('J-98765432-1')).toBe(true)
    })

    it('debe validar RIF venezolano', () => {
      expect(esRifValido('V-12345678-0')).toBe(true)
    })

    it('debe validar RIF gobierno', () => {
      expect(esRifValido('G-20011223-4')).toBe(true)
    })

    it('debe rechazar formato invalido', () => {
      expect(esRifValido('ABC-123')).toBe(false)
    })
  })

  describe('getTipoPersona', () => {
    it('debe retornar Persona Juridica para RIF J', () => {
      expect(getTipoPersona('J-12345678-9')).toBe('Persona Jurídica')
    })

    it('debe retornar Venezolano para RIF V', () => {
      expect(getTipoPersona('V-12345678-9')).toBe('Venezolano')
    })
  })
})
