import { describe, expect, it } from 'vitest'
import { HOME, tourPose } from './tour'

describe('recorrido final', () => {
  it('empieza y acaba donde está la cámara normalmente', () => {
    for (const t of [0, 1]) {
      const pose = tourPose(t)
      pose.position.forEach((v, i) => expect(v).toBeCloseTo(HOME.position[i]!))
      pose.target.forEach((v, i) => expect(v).toBeCloseTo(HOME.target[i]!))
    }
  })

  it('baja hasta el canto y luego sube por él', () => {
    const low = tourPose(0.25)
    const high = tourPose(0.65)
    expect(low.position[1]).toBeLessThan(0.2)
    expect(high.target[1]).toBeGreaterThan(low.target[1])
  })

  it('no da saltos', () => {
    let previous = tourPose(0)
    for (let t = 0.01; t <= 1; t += 0.01) {
      const pose = tourPose(t)
      const jump = Math.hypot(
        ...pose.position.map((v, i) => v - previous.position[i]!),
        ...pose.target.map((v, i) => v - previous.target[i]!),
      )
      expect(jump).toBeLessThan(0.2)
      previous = pose
    }
  })
})
