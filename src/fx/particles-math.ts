import { seededRandom } from 'pliego'

/** Cómo se mueven las partículas. */
export type ParticleMotion = 'fall' | 'rise' | 'drift' | 'swirl'

export interface ParticleField {
  count: number
  motion: ParticleMotion
  /** Caja donde viven, en coordenadas del spread: x (fondo), y (altura), z (a lo largo del lomo). */
  x: [number, number]
  y: [number, number]
  z: [number, number]
  /** Velocidad: unidades por segundo al caer o subir; vueltas por segundo al girar. */
  speed?: number
  seed?: number
}

export interface Particle {
  /** Posición de partida dentro de la caja (0–1 en cada eje). */
  u: number
  v: number
  w: number
  /** Desfase para que no vayan todas a la par. */
  phase: number
}

/** Partículas repartidas al azar (pero siempre igual para la misma semilla). */
export function seedParticles(field: Pick<ParticleField, 'count' | 'seed'>): Particle[] {
  const random = seededRandom(field.seed ?? 1)
  return Array.from({ length: field.count }, () => ({
    u: random(),
    v: random(),
    w: random(),
    phase: random(),
  }))
}

const lerp = (range: [number, number], t: number) => range[0] + (range[1] - range[0]) * t
const wrap = (t: number) => t - Math.floor(t)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))

/** Dónde está una partícula `t` segundos después de empezar. */
export function particleAt(p: Particle, field: ParticleField, t: number): [number, number, number] {
  const speed = field.speed ?? 0.05
  const height = Math.max(field.y[1] - field.y[0], 1e-6)
  const sway = Math.sin(t * 0.8 + p.phase * 6.28) * 0.02
  switch (field.motion) {
    case 'fall': {
      const k = wrap(p.v - (t * speed) / height)
      return [lerp(field.x, p.u) + sway, lerp(field.y, k), lerp(field.z, p.w) + sway]
    }
    case 'rise': {
      const k = wrap(p.v + (t * speed) / height)
      return [lerp(field.x, p.u) + sway * 0.5, lerp(field.y, k), lerp(field.z, p.w)]
    }
    case 'drift': {
      const k = clamp01(p.v + Math.sin(t * 0.6 + p.phase * 6.28) * 0.05)
      const along = wrap(p.w + t * speed * 0.2)
      return [lerp(field.x, p.u) + sway, lerp(field.y, k), lerp(field.z, along)]
    }
    case 'swirl': {
      // Anillos alrededor del centro de la caja, más rápidos cuanto más dentro.
      const cx = lerp(field.x, 0.5)
      const cz = lerp(field.z, 0.5)
      const size = Math.min(field.x[1] - field.x[0], field.z[1] - field.z[0]) / 2
      const radius = (0.2 + 0.8 * p.u) * size
      const angle = p.phase * 6.28 + (t * speed * 6.28) / (0.4 + p.u)
      return [cx + Math.cos(angle) * radius, lerp(field.y, p.v), cz + Math.sin(angle) * radius]
    }
  }
}
