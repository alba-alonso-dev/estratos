import { prefersReducedMotion, requestRender, useMovable, useSpreadFrame } from 'pliego'
import { useRef } from 'react'
import type { Mesh, MeshBasicMaterial, PointLight } from 'three'
import { flash, IMPACT_AT, IMPACT_DURATION, shockwave } from './impact-curves'
import { sacudida } from './sacudida'

/**
 * Impacto del asteroide al tocar el suelo: destello, bola de fuego, dos
 * ondas y un temblor de todo el lienzo. Va dentro de la lengüeta que lo
 * deja caer y se dispara cuando llega al final. Con movimiento reducido no
 * hay destello, ni fuego ni temblor: solo la onda, más suave.
 */
export function Impact({ position }: { position: [number, number, number] }) {
  const progress = useMovable()
  const light = useRef<PointLight>(null)
  const ring = useRef<Mesh>(null)
  const echo = useRef<Mesh>(null)
  const fireball = useRef<Mesh>(null)
  const hit = useRef<number | null>(null)

  useSpreadFrame(() => {
    const p = progress()
    if (p >= IMPACT_AT && hit.current === null) {
      hit.current = performance.now()
      requestRender(IMPACT_DURATION + 0.1)
      sacudida()
    }
    if (p < IMPACT_AT - 0.1) hit.current = null
    const t = hit.current === null ? -1 : (performance.now() - hit.current) / 1000
    const reduced = prefersReducedMotion()
    const glow = reduced ? 0 : flash(t)
    if (light.current) light.current.intensity = glow * 25
    if (fireball.current) {
      fireball.current.visible = glow > 0.01
      fireball.current.scale.setScalar(0.02 + glow * 0.09)
      ;(fireball.current.material as MeshBasicMaterial).opacity = glow
    }
    // Dos ondas: la segunda sale un poco después.
    const waves: [Mesh | null, number][] = [
      [ring.current, t],
      [echo.current, t - 0.25],
    ]
    for (const [mesh, time] of waves) {
      if (!mesh) continue
      const r = shockwave(time)
      mesh.visible = r > 0
      mesh.scale.setScalar(Math.max(r, 0.001))
      const material = mesh.material as MeshBasicMaterial
      material.opacity = (reduced ? 0.4 : 0.9) * (1 - time / IMPACT_DURATION)
    }
  })

  return (
    <group position={position}>
      <pointLight ref={light} color="#ffc070" intensity={0} distance={3} decay={1.2} />
      <mesh ref={fireball} position={[0, 0.03, 0]} visible={false}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshBasicMaterial color="#ffb347" transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]} visible={false}>
        <ringGeometry args={[0.82, 1, 48]} />
        <meshBasicMaterial color="#fff3d6" transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={echo} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]} visible={false}>
        <ringGeometry args={[0.9, 1, 48]} />
        <meshBasicMaterial color="#f2b45a" transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}
