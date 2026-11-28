import { relativeThickness, STRATA, type Stratum } from './strata'

/** Año en que se escribe el libro: «hoy». */
export const NOW_YEAR = 2026

/** Idiomas en que se dicen las edades. */
export type Lang = 'es' | 'en'

// En español, 4.540 lleva punto aunque tenga cuatro cifras («always»).
const number = (value: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'en' ? 'en-GB' : 'es-ES', {
    maximumFractionDigits: value < 10 ? 2 : 0,
    useGrouping: 'always',
  }).format(value)

/**
 * Una edad en Ma, dicha como se lee: «hoy», «1950», «hace 66 millones de
 * años» (o «66 million years ago»).
 */
export function formatAge(ma: number, lang: Lang = 'es'): string {
  if (ma <= 0) return lang === 'en' ? 'today' : 'hoy'
  if (ma < 0.01) return String(NOW_YEAR - Math.round(ma * 1e6))
  const thousands = number(Math.round(ma * 1000), lang)
  if (lang === 'en') {
    return ma < 1 ? `${thousands} thousand years ago` : `${number(ma, lang)} million years ago`
  }
  return ma < 1 ? `hace ${thousands} mil años` : `hace ${number(ma, lang)} millones de años`
}

/** El intervalo de una franja, de lo más antiguo a lo más reciente. */
export function formatRange(s: Stratum, lang: Lang = 'es'): string {
  if (lang === 'en') {
    if (s.base <= 0) return 'today'
    if (s.top <= 0) return `since ${formatAge(s.base, lang)}`
    return `from ${formatAge(s.base, lang)} to ${formatAge(s.top, lang)}`
  }
  if (s.base <= 0) return 'hoy'
  if (s.top <= 0) return `desde ${formatAge(s.base)}`
  return `de ${formatAge(s.base)} a ${formatAge(s.top).replace(/^hace /, '')}`
}

/**
 * Dónde va la aguja del indicador (0 = arriba, 1 = abajo del todo) para una
 * posición del libro: en el centro de la franja del spread abierto, y entre
 * dos franjas mientras se pasa la hoja. Las franjas miden lo mismo que en el
 * canto.
 */
export function gaugeOffset(position: number): number {
  const sizes = STRATA.map(relativeThickness)
  const total = sizes.reduce((sum, s) => sum + s, 0)
  const centers: number[] = []
  let top = 0
  for (const size of sizes) {
    centers.push((top + size / 2) / total)
    top += size
  }
  // Cerrado (posición 0) la aguja está arriba del todo, en la superficie.
  const stops = [0, ...centers]
  const clamped = Math.min(Math.max(position, 0), STRATA.length)
  const i = Math.min(Math.floor(clamped), stops.length - 2)
  const f = clamped - i
  return stops[i]! + (stops[i + 1]! - stops[i]!) * f
}
