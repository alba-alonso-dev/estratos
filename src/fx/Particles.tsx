import { prefersReducedMotion, requestRender, useSpread, useSpreadFrame } from 'pliego'
import { useEffect, useMemo, useRef } from 'react'
import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  type PointsMaterial,
  type Texture,
} from 'three'
import { particleAt, seedParticles, type ParticleField } from './particles-math'

/** Un disco suave, para que las partículas sean redondas y no cuadradas. */
let disc: Texture | null = null
function discTexture(): Texture | null {
  if (disc || typeof document === 'undefined') return disc
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, '#ffffff')
  gradient.addColorStop(0.6, '#ffffffcc')
  gradient.addColorStop(1, '#ffffff00')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 64, 64)
  disc = new CanvasTexture(canvas)
  return disc
}

export interface ParticlesProps extends ParticleField {
  /** Un color o varios (cada partícula coge uno). */
  color: string | string[]
  /** Tamaño de cada partícula, en unidades del mundo. */
  size?: number
  opacity?: number
}

/**
 * Partículas en el aire de un spread: microplástico, nieve, ceniza,
 * burbujas o polvo. Solo se animan mientras el spread se ve, se desvanecen
 * al cerrarse y se quedan quietas si se prefiere menos movimiento.
 */
export function Particles({ color, size = 0.03, opacity = 0.9, ...field }: ParticlesProps) {
  const { count, seed } = field
  const particles = useMemo(() => seedParticles({ count, seed }), [count, seed])
  const palette = Array.isArray(color) ? color.join(',') : color
  const geometry = useMemo(() => {
    const built = new BufferGeometry()
    built.setAttribute('position', new BufferAttribute(new Float32Array(particles.length * 3), 3))
    const colors = new Float32Array(particles.length * 3)
    const tones = palette.split(',').map((c) => new Color(c))
    particles.forEach((_, i) => tones[i % tones.length]!.toArray(colors, i * 3))
    built.setAttribute('color', new BufferAttribute(colors, 3))
    return built
  }, [particles, palette])
  useEffect(() => () => geometry.dispose(), [geometry])

  const material = useRef<PointsMaterial>(null)
  const { theta } = useSpread()
  const start = useRef<number | null>(null)

  useSpreadFrame(() => {
    const reduced = prefersReducedMotion()
    start.current ??= performance.now()
    const t = reduced ? 0 : (performance.now() - start.current) / 1000
    const attribute = geometry.attributes.position as BufferAttribute
    particles.forEach((p, i) => attribute.setXYZ(i, ...particleAt(p, field, t)))
    attribute.needsUpdate = true
    // Se desvanecen con el spread cerrándose.
    if (material.current) material.current.opacity = opacity * Math.min(1, theta() / 150)
    if (!reduced) requestRender(0.1)
  })

  return (
    <points geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        ref={material}
        size={size}
        map={discTexture()}
        alphaTest={0.05}
        vertexColors
        transparent
        opacity={opacity}
        depthWrite={false}
      />
    </points>
  )
}
