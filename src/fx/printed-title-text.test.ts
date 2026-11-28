import { describe, expect, it } from 'vitest'
import { seedNoise } from './printed-title-text'

describe('seedNoise', () => {
  it('el grano es siempre el mismo para el mismo texto y cae dentro', () => {
    const a = seedNoise('Hadeico', 100, 50, 20)
    expect(a).toEqual(seedNoise('Hadeico', 100, 50, 20))
    for (const [x, y] of a) {
      expect(x).toBeLessThanOrEqual(100)
      expect(y).toBeLessThanOrEqual(50)
    }
  })
})
