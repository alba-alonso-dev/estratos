/** Cuánto se levanta cada franja al pasar la ola. */
export const WAVE_LIFT = 0.03
/** Retraso entre una franja y la siguiente, y lo que dura cada una (s). */
export const WAVE_STEP = 0.09
export const WAVE_PULSE = 0.45

/** Cuánto dura la ola entera sobre `count` franjas (s). */
export const waveDuration = (count: number): number => WAVE_STEP * count + WAVE_PULSE

/** Altura de la franja `i` cuando la ola lleva `t` segundos. */
export function waveLift(t: number, i: number): number {
  const local = (t - i * WAVE_STEP) / WAVE_PULSE
  if (local <= 0 || local >= 1) return 0
  return Math.sin(local * Math.PI) * WAVE_LIFT
}
