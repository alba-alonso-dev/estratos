import { describe, expect, it } from 'vitest'
import { duration, leafThickness, relativeThickness, STRATA } from './strata'

describe('STRATA', () => {
  it('tiene las 12 franjas del plan, de hoy al origen de la Tierra', () => {
    expect(STRATA).toHaveLength(12)
    expect(STRATA[0]!.top).toBe(0)
    expect(STRATA.at(-1)!.base).toBe(4540)
  })

  it('no deja huecos: cada franja empieza donde acaba la anterior', () => {
    for (let i = 1; i < STRATA.length; i++) {
      expect(STRATA[i]!.top).toBe(STRATA[i - 1]!.base)
    }
  })

  it('va siempre hacia atrás en el tiempo', () => {
    for (const s of STRATA) expect(duration(s)).toBeGreaterThanOrEqual(0)
  })

  it('tiene ids únicos (son los #hash de las páginas)', () => {
    expect(new Set(STRATA.map((s) => s.id)).size).toBe(STRATA.length)
  })

  it('usa colores hexadecimales', () => {
    for (const s of STRATA) expect(s.color).toMatch(/^#[0-9a-f]{6}$/)
  })
})

describe('grosor del canto', () => {
  const byId = (id: string) => STRATA.find((s) => s.id === id)!

  it('las franjas sin apenas duración tienen el grosor mínimo', () => {
    expect(relativeThickness(byId('superficie'))).toBe(1)
    expect(relativeThickness(byId('antropoceno'))).toBeCloseTo(1, 3)
  })

  it('crece con la duración, pero sin que una franja se coma el libro', () => {
    const all = STRATA.map(relativeThickness)
    expect(Math.max(...all) / Math.min(...all)).toBeLessThan(5)
    expect(relativeThickness(byId('arcaico'))).toBeGreaterThan(relativeThickness(byId('cambrico')))
  })

  it('pasa a unidades de escena', () => {
    expect(leafThickness(byId('superficie'))).toBeCloseTo(0.008)
  })
})
