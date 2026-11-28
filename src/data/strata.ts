/**
 * Las franjas del canto: una por hoja, de arriba (hoy) abajo (el origen).
 * De esta tabla salen el canto del libro, el indicador de profundidad y el
 * mini-corte. Fechas: carta cronoestratigráfica ICS 2024/12.
 *
 * Las edades van en millones de años antes de hoy (Ma). Cada franja empieza
 * donde acaba la anterior: el corte no puede tener huecos.
 */
export interface Stratum {
  /** Identificador; también es el `#hash` de su página. */
  id: string
  name: string
  /** Edad del techo de la franja (la parte más joven), en Ma. */
  top: number
  /** Edad de la base de la franja (la parte más antigua), en Ma. */
  base: number
  /** Color del papel y de la franja en el canto. */
  color: string
}

/** 1950, el inicio propuesto del Antropoceno, en Ma antes de 2026. */
const ANTHROPOCENE = (2026 - 1950) / 1e6

export const STRATA: readonly Stratum[] = [
  { id: 'superficie', name: 'Suelo actual', top: 0, base: 0, color: '#6f8f3a' },
  { id: 'antropoceno', name: 'Antropoceno', top: 0, base: ANTHROPOCENE, color: '#8a8580' },
  { id: 'cuaternario', name: 'Cuaternario', top: ANTHROPOCENE, base: 2.58, color: '#d9c8a0' },
  { id: 'paleogeno', name: 'Paleógeno–Neógeno', top: 2.58, base: 66, color: '#c99a5b' },
  { id: 'k-pg', name: 'Cretácico', top: 66, base: 143.1, color: '#e8e1cf' },
  { id: 'jurasico', name: 'Triásico–Jurásico', top: 143.1, base: 251.9, color: '#a8503a' },
  { id: 'permico', name: 'Pérmico', top: 251.9, base: 298.9, color: '#7a3b2e' },
  { id: 'carbonifero', name: 'Carbonífero', top: 298.9, base: 358.9, color: '#2b2826' },
  { id: 'devonico', name: 'Ordovícico–Devónico', top: 358.9, base: 486.9, color: '#5d6670' },
  { id: 'cambrico', name: 'Cámbrico', top: 486.9, base: 538.8, color: '#7b8569' },
  { id: 'arcaico', name: 'Arcaico–Proterozoico', top: 538.8, base: 4031, color: '#8c3f35' },
  { id: 'hadeico', name: 'Hadeico', top: 4031, base: 4540, color: '#3a1f1a' },
]

/** Lo que dura una franja, en Ma. */
export const duration = (s: Stratum): number => s.base - s.top

/**
 * Grosor relativo de una franja en el canto: `1 + log10(1 + Ma)`. A escala
 * de verdad el Precámbrico sería casi todo el libro y el Antropoceno no se
 * vería; con el logaritmo todas se ven y el orden se respeta.
 */
export const relativeThickness = (s: Stratum): number => 1 + Math.log10(1 + duration(s))

/** Grosor de hoja (unidades de escena) que corresponde a un grosor relativo de 1. */
export const THICKNESS_UNIT = 0.008

/** Grosor de la hoja de una franja, en unidades de escena. */
export const leafThickness = (s: Stratum): number => relativeThickness(s) * THICKNESS_UNIT
