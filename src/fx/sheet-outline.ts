/**
 * Contorno de una lámina recortada a mano: un rectángulo de `w` × `h`
 * centrado en el origen, con las esquinas redondeadas y los bordes algo
 * ondulados (`wobble`, en unidades del mundo; 0 = rectángulo exacto).
 */
export function sheetOutline(w: number, h: number, wobble: number): [number, number][] {
  if (wobble <= 0) {
    return [
      [-w / 2, -h / 2],
      [w / 2, -h / 2],
      [w / 2, h / 2],
      [-w / 2, h / 2],
    ]
  }
  const r = Math.min(w, h) * 0.12
  const points: [number, number][] = []
  const edge = (x0: number, y0: number, x1: number, y1: number, phase: number) => {
    const len = Math.hypot(x1 - x0, y1 - y0)
    const steps = Math.max(4, Math.round(len / 0.03))
    // Normal hacia fuera del rectángulo (los lados van en sentido antihorario).
    const nx = (y1 - y0) / len
    const ny = -(x1 - x0) / len
    for (let i = 0; i < steps; i++) {
      const t = i / steps
      const off = Math.sin(t * Math.PI * 3 + phase) * wobble * Math.sin(t * Math.PI)
      points.push([x0 + (x1 - x0) * t + nx * off, y0 + (y1 - y0) * t + ny * off])
    }
  }
  const corner = (cx: number, cy: number, from: number) => {
    for (let i = 0; i <= 6; i++) {
      const a = from + (Math.PI / 2) * (i / 6)
      points.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r])
    }
  }
  const [hw, hh] = [w / 2, h / 2]
  edge(-hw + r, -hh, hw - r, -hh, 0)
  corner(hw - r, -hh + r, -Math.PI / 2)
  edge(hw, -hh + r, hw, hh - r, 1)
  corner(hw - r, hh - r, 0)
  edge(hw - r, hh, -hw + r, hh, 2)
  corner(-hw + r, hh - r, Math.PI / 2)
  edge(-hw, hh - r, -hw, -hh + r, 3)
  corner(-hw + r, -hh + r, Math.PI)
  return points
}
