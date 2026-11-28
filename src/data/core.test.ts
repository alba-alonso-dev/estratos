import { describe, expect, it } from 'vitest'
import { coreSegments } from './core'
import { STRATA } from './strata'

/** Área con signo de un contorno (positiva si va en sentido antihorario). */
const area = (points: [number, number][]) =>
  points.reduce((sum, [x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length]!
    return sum + (x * ny - nx * y) / 2
  }, 0)

describe('coreSegments', () => {
  const segments = coreSegments(1, 0.16)

  it('tiene un trozo por capa y mide lo que se pide', () => {
    expect(segments).toHaveLength(STRATA.length)
    const total = segments.reduce((sum, s) => sum + s.length, 0)
    expect(total).toBeCloseTo(1)
  })

  it('los trozos van seguidos, sin huecos', () => {
    for (let i = 1; i < segments.length; i++) {
      const prev = segments[i - 1]!
      const next = segments[i]!
      expect(prev.center + prev.length / 2).toBeCloseTo(next.center - next.length / 2)
    }
  })

  it('todos los contornos van en sentido antihorario y tienen área', () => {
    for (const s of segments) expect(area(s.contour)).toBeGreaterThan(0)
  })

  it('los extremos están redondeados y no se salen del trozo', () => {
    for (const s of [segments[0]!, segments.at(-1)!]) {
      expect(s.contour.length).toBeGreaterThan(4)
      for (const [x] of s.contour) {
        expect(x).toBeGreaterThanOrEqual(s.center - s.length / 2 - 1e-9)
        expect(x).toBeLessThanOrEqual(s.center + s.length / 2 + 1e-9)
      }
    }
  })
})
