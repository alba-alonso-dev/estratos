import { describe, expect, it } from 'vitest'
import { sheetOutline } from './sheet-outline'

/** Área con signo (positiva en sentido antihorario). */
const area = (points: [number, number][]) =>
  points.reduce((sum, [x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length]!
    return sum + (x * ny - nx * y) / 2
  }, 0)

describe('sheetOutline', () => {
  it('sin ondulación es el rectángulo exacto', () => {
    expect(area(sheetOutline(0.5, 1.2, 0))).toBeCloseTo(0.6)
  })

  it('recortado a mano: casi la misma área, sentido antihorario y sin salirse mucho', () => {
    const points = sheetOutline(0.5, 1.2, 0.012)
    expect(area(points)).toBeGreaterThan(0.55)
    expect(area(points)).toBeLessThan(0.62)
    for (const [x, y] of points) {
      expect(Math.abs(x)).toBeLessThanOrEqual(0.25 + 0.013)
      expect(Math.abs(y)).toBeLessThanOrEqual(0.6 + 0.013)
    }
  })
})
