/** Lo que dura el destello y la onda del impacto (s). */
export const IMPACT_DURATION = 1.4
/** A partir de qué punto de la lengüeta el asteroide toca el suelo. */
export const IMPACT_AT = 0.97

/** Fuerza del destello (0–1) `t` segundos después del impacto. */
export function flash(t: number): number {
  if (t < 0 || t > IMPACT_DURATION) return 0
  // Sube de golpe y se apaga despacio.
  return Math.min(1, t / 0.05) * Math.pow(1 - t / IMPACT_DURATION, 2)
}

/** Radio de la onda (en unidades del mundo) `t` segundos después del impacto. */
export function shockwave(t: number, reach = 0.6): number {
  if (t < 0 || t > IMPACT_DURATION) return 0
  return reach * (1 - Math.pow(1 - t / IMPACT_DURATION, 3))
}
