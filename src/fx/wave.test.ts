import { describe, expect, it } from 'vitest'
import { WAVE_LIFT, WAVE_STEP, waveDuration, waveLift } from './wave'

describe('waveLift', () => {
  it('una franja está quieta antes y después de que pase la ola', () => {
    expect(waveLift(0, 3)).toBe(0)
    expect(waveLift(waveDuration(12), 11)).toBe(0)
  })

  it('cada franja sube un poco después de la anterior', () => {
    const t = WAVE_STEP * 2
    expect(waveLift(t, 0)).toBeGreaterThan(waveLift(t, 1))
    expect(waveLift(t, 1)).toBeGreaterThan(0)
    expect(waveLift(t, 3)).toBe(0)
  })

  it('no sube más de lo previsto', () => {
    for (let t = 0; t < 2; t += 0.01) expect(waveLift(t, 0)).toBeLessThanOrEqual(WAVE_LIFT)
  })
})
