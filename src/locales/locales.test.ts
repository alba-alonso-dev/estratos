import type { Dictionary } from 'pliego'
import { describe, expect, it } from 'vitest'
import { STRATA } from '../data/strata'
import { es } from './es'

const dictionaries: Record<string, Dictionary> = { es }

const words = (text: string) => text.trim().split(/\s+/).length

describe.each(Object.entries(dictionaries))('textos (%s)', (_, dictionary) => {
  it('cada capa tiene nombre, título y texto', () => {
    for (const stratum of STRATA) {
      const entry = dictionary[stratum.id]
      expect(entry, stratum.id).toBeDefined()
      expect(entry!.name, stratum.id).toBeTruthy()
      expect(entry!.title, stratum.id).toBeTruthy()
      expect(entry!.text, stratum.id).toBeTruthy()
    }
  })

  it('ningún texto pasa de 60 palabras', () => {
    for (const stratum of STRATA) {
      const text = dictionary[stratum.id]!.text
      const all = Array.isArray(text) ? text.join(' ') : String(text)
      expect(words(all), stratum.id).toBeLessThanOrEqual(60)
    }
  })

  it('tiene los textos comunes de la interfaz', () => {
    for (const key of [
      'title',
      'text',
      'canvas',
      'prev',
      'next',
      'gauge',
      'endingTitle',
      'climb',
    ]) {
      expect(dictionary._?.[key], key).toBeTruthy()
    }
  })
})
