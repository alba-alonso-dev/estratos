/** Posición y punto al que mira la cámara. */
export interface CameraPose {
  position: [number, number, number]
  target: [number, number, number]
}

/** Dónde mira la cámara normalmente: cerca y bastante desde arriba, pero viendo el canto. */
export const HOME: CameraPose = { position: [0, 2.35, 2.05], target: [0, 0, 0.12] }

/** El canto de delante del libro cerrado, con la bisagra arriba. */
const EDGE_Z = 0.45

/**
 * El recorrido final: con el libro cerrándose, la cámara baja hasta mirar
 * el canto de frente, en la franja más honda (el origen), sube franja a
 * franja hasta la superficie y vuelve a su sitio.
 */
const KEYS: { at: number; pose: CameraPose }[] = [
  { at: 0, pose: HOME },
  { at: 0.18, pose: { position: [0, 0.08, 2.3], target: [0, 0.04, EDGE_Z] } },
  { at: 0.3, pose: { position: [0, 0.08, 2.3], target: [0, 0.04, EDGE_Z] } },
  { at: 0.7, pose: { position: [0, 0.42, 2.3], target: [0, 0.3, EDGE_Z] } },
  { at: 1, pose: HOME },
]

/** Lo que dura el recorrido entero (s). */
export const TOUR_DURATION = 7

const smooth = (t: number) => t * t * (3 - 2 * t)
const mix = (a: number[], b: number[], t: number) =>
  a.map((v, i) => v + (b[i]! - v) * t) as [number, number, number]

/** La pose de la cámara en el punto `t` (0–1) del recorrido. */
export function tourPose(t: number): CameraPose {
  const clamped = Math.min(1, Math.max(0, t))
  let i = 0
  while (i < KEYS.length - 2 && clamped > KEYS[i + 1]!.at) i++
  const a = KEYS[i]!
  const b = KEYS[i + 1]!
  const k = smooth((clamped - a.at) / (b.at - a.at))
  return {
    position: mix(a.pose.position, b.pose.position, k),
    target: mix(a.pose.target, b.pose.target, k),
  }
}
