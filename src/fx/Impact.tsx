import { prefersReducedMotion, requestRender, useMovable, useSpreadFrame } from 'pliego'
import { useRef } from 'react'
import type { Mesh, MeshBasicMaterial, PointLight } from 'three'
import { flash, IMPACT_AT, IMPACT_DURATION, shockwave } from './impact-curves'

/**
 * Destello y onda del asteroide al tocar el suelo. Va dentro de la
 * lengüeta que lo deja caer: se dispara cuando llega al final. Con
 * movimiento reducido no hay destello, solo la onda, más suave.
 */
export function Impact({ position }: { position: [number, number, number] }) {
  const progress = useMovable()
  const light = useRef<PointLight>(null)
  const ring = useRef<Mesh>(null)
  const hit = useRef<number | null>(null)

  useSpreadFrame(() => {
    const p = progress()
    if (p >= IMPACT_AT && hit.current === null) {
      hit.current = performance.now()
      requestRender(IMPACT_DURATION + 0.1)
    }
    if (p < IMPACT_AT - 0.1) hit.current = null
    const t = hit.current === null ? -1 : (performance.now() - hit.current) / 1000
    const reduced = prefersReducedMotion()
    if (light.current) light.current.intensity = reduced ? 0 : flash(t) * 8
    if (ring.current) {
      const r = shockwave(t)
      ring.current.visible = r > 0
      ring.current.scale.setScalar(Math.max(r, 0.001))
      const material = ring.current.material as MeshBasicMaterial
      material.opacity = (reduced ? 0.4 : 0.8) * (1 - t / IMPACT_DURATION)
    }
  })

  return (
    <group position={position}>
      <pointLight ref={light} color="#ffd9a0" intensity={0} distance={2} decay={1.5} />
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]} visible={false}>
        <ringGeometry args={[0.9, 1, 48]} />
        <meshBasicMaterial color="#fff3d6" transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}
