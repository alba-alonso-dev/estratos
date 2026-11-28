import { describe, expect, it } from 'vitest'
import { formatAge, formatRange, gaugeOffset } from './ages'
import { STRATA } from './strata'

const byId = (id: string) => STRATA.find((s) => s.id === id)!

describe('formatAge', () => {
  it('dice las edades como se leen', () => {
    expect(formatAge(0)).toBe('hoy')
    expect(formatAge((2026 - 1950) / 1e6)).toBe('1950')
    expect(formatAge(0.3)).toBe('hace 300 mil años')
    expect(formatAge(2.58)).toBe('hace 2,58 millones de años')
    expect(formatAge(66)).toBe('hace 66 millones de años')
    expect(formatAge(4540)).toBe('hace 4.540 millones de años')
  })
})

describe('formatRange', () => {
  it('va de lo más antiguo a lo más reciente', () => {
    expect(formatRange(byId('superficie'))).toBe('hoy')
    expect(formatRange(byId('antropoceno'))).toBe('desde 1950')
    expect(formatRange(byId('k-pg'))).toBe('de hace 143 millones de años a 66 millones de años')
  })
})

describe('en inglés', () => {
  it('dice las edades como se leen', () => {
    expect(formatAge(0, 'en')).toBe('today')
    expect(formatAge(0.3, 'en')).toBe('300 thousand years ago')
    expect(formatAge(2.58, 'en')).toBe('2.58 million years ago')
    expect(formatAge(4540, 'en')).toBe('4,540 million years ago')
  })

  it('y los intervalos', () => {
    expect(formatRange(byId('antropoceno'), 'en')).toBe('since 1950')
    expect(formatRange(byId('k-pg'), 'en')).toBe(
      'from 143 million years ago to 66 million years ago',
    )
  })
})

describe('gaugeOffset', () => {
  it('cerrado, la aguja está en la superficie', () => {
    expect(gaugeOffset(0)).toBe(0)
  })

  it('baja siempre al pasar hojas y no se sale', () => {
    let previous = -1
    for (let p = 0; p <= STRATA.length; p += 0.25) {
      const offset = gaugeOffset(p)
      expect(offset).toBeGreaterThan(previous)
      expect(offset).toBeLessThan(1)
      previous = offset
    }
  })

  it('con un spread abierto, apunta al centro de su franja', () => {
    expect(gaugeOffset(STRATA.length)).toBeGreaterThan(0.85)
  })
})
