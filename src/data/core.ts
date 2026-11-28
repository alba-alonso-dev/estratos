import { relativeThickness, STRATA } from './strata'

/** Un punto 2D como par [x, y] (el mismo formato que los contornos de pliego). */
export type Point = [number, number]

export interface CoreSegment {
  /** Centro del trozo a lo largo del testigo. */
  center: number
  length: number
  /** Contorno del trozo en sentido antihorario, con y de 0 a `diameter`. */
  contour: Point[]
}

const ARC_STEPS = 10

/**
 * Medio óvalo de un extremo del testigo: de `from` a `from + π` alrededor
 * de (cx, r), con radio horizontal `rx`.
 */
function arc(cx: number, rx: number, r: number, from: number): Point[] {
  const points: Point[] = []
  for (let k = 0; k <= ARC_STEPS; k++) {
    const a = from + (Math.PI * k) / ARC_STEPS
    points.push([cx + Math.cos(a) * rx, r + Math.sin(a) * r])
  }
  return points
}

/**
 * Los trozos del testigo de roca de la tapa: un cilindro de perforación
 * visto de lado, con una franja por capa (las mismas proporciones que el
 * canto) y los dos extremos redondeados.
 */
export function coreSegments(length: number, diameter: number): CoreSegment[] {
  const sizes = STRATA.map(relativeThickness)
  const total = sizes.reduce((sum, s) => sum + s, 0)
  const r = diameter / 2
  let start = -length / 2
  return sizes.map((size, i) => {
    const len = (size / total) * length
    const end = start + len
    // El redondeo no puede ser más largo que el propio trozo.
    const rx = Math.min(r, len * 0.9)
    const left: Point[] =
      i === 0
        ? arc(start + rx, rx, r, Math.PI / 2)
        : [
            [start, diameter],
            [start, 0],
          ]
    const right: Point[] =
      i === sizes.length - 1
        ? arc(end - rx, rx, r, -Math.PI / 2)
        : [
            [end, 0],
            [end, diameter],
          ]
    const segment = { center: (start + end) / 2, length: len, contour: [...left, ...right] }
    start = end
    return segment
  })
}
