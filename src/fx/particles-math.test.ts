import { describe, expect, it } from 'vitest'
import { particleAt, seedParticles, type ParticleField } from './particles-math'

const box = (motion: ParticleField['motion']): ParticleField => ({
  count: 40,
  motion,
  x: [0.1, 0.6],
  y: [0.02, 0.4],
  z: [-0.5, 0.5],
  speed: 0.08,
  seed: 7,
})

describe('partículas', () => {
  it('se reparten igual con la misma semilla', () => {
    expect(seedParticles(box('fall'))).toEqual(seedParticles(box('fall')))
    expect(seedParticles(box('fall'))).toHaveLength(40)
  })

  it('no se salen de su altura, se muevan como se muevan', () => {
    for (const motion of ['fall', 'rise', 'drift', 'swirl'] as const) {
      const field = box(motion)
      for (const p of seedParticles(field)) {
        for (const t of [0, 1.3, 7, 42]) {
          const [, y] = particleAt(p, field, t)
          expect(y).toBeGreaterThanOrEqual(field.y[0] - 1e-9)
          expect(y).toBeLessThanOrEqual(field.y[1] + 1e-9)
        }
      }
    }
  })

  it('la nieve baja y las burbujas suben', () => {
    const p = { u: 0.5, v: 0.6, w: 0.5, phase: 0 }
    expect(particleAt(p, box('fall'), 0.5)[1]).toBeLessThan(particleAt(p, box('fall'), 0)[1])
    expect(particleAt(p, box('rise'), 0.5)[1]).toBeGreaterThan(particleAt(p, box('rise'), 0)[1])
  })

  it('el polvo gira alrededor del centro sin alejarse', () => {
    const field = box('swirl')
    const p = { u: 0.5, v: 0.5, w: 0.5, phase: 0 }
    const [x0, , z0] = particleAt(p, field, 0)
    const [x1, , z1] = particleAt(p, field, 1)
    const r0 = Math.hypot(x0 - 0.35, z0)
    const r1 = Math.hypot(x1 - 0.35, z1)
    expect(r1).toBeCloseTo(r0)
    expect(Math.hypot(x1 - x0, z1 - z0)).toBeGreaterThan(0.01)
  })
})
