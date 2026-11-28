import { relativeThickness, STRATA, type Stratum } from './strata'

/** Año en que se escribe el libro: «hoy». */
export const NOW_YEAR = 2026

// En español, 4.540 lleva punto aunque tenga cuatro cifras («always»).
const number = (value: number) =>
  new Intl.NumberFormat('es-ES', {
    maximumFractionDigits: value < 10 ? 2 : 0,
    useGrouping: 'always',
  }).format(value)

/** Una edad en Ma, dicha como se lee: «hoy», «1950», «hace 66 millones de años». */
export function formatAge(ma: number): string {
  if (ma <= 0) return 'hoy'
  if (ma < 0.01) return String(NOW_YEAR - Math.round(ma * 1e6))
  if (ma < 1) return `hace ${number(Math.round(ma * 1000))} mil años`
  return `hace ${number(ma)} millones de años`
}

/** El intervalo de una franja, de lo más antiguo a lo más reciente. */
export function formatRange(s: Stratum): string {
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
