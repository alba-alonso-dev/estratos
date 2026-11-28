import { describe, expect, it } from 'vitest'
import { flash, IMPACT_DURATION, shockwave } from './impact-curves'

describe('impacto', () => {
  it('no hay destello antes ni después', () => {
    expect(flash(-0.1)).toBe(0)
    expect(flash(IMPACT_DURATION + 0.1)).toBe(0)
  })

  it('el destello sube de golpe y se apaga poco a poco', () => {
    expect(flash(0.05)).toBeGreaterThan(0.9)
    expect(flash(0.5)).toBeLessThan(flash(0.1))
    expect(flash(1.2)).toBeLessThan(flash(0.5))
  })

  it('la onda crece hasta su alcance', () => {
    expect(shockwave(0.2)).toBeLessThan(shockwave(0.8))
    expect(shockwave(IMPACT_DURATION)).toBeCloseTo(0.6)
  })
})
