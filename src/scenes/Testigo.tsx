import { useFrame } from '@react-three/fiber'
import { Paper, prefersReducedMotion, requestRender } from 'pliego'
import { useEffect, useMemo, useRef } from 'react'
import type { Group } from 'three'
import { coreSegments } from '../data/core'
import { STRATA } from '../data/strata'
import { waveDuration, waveLift } from '../fx/wave'

const LENGTH = 1.05
const DIAMETER = 0.16

/**
 * El testigo de roca de la tapa: un cilindro de perforación visto de lado,
 * de cartulina, con una franja por capa. Al pasar el ratón (o un rato
 * después de cargar) una ola recorre las franjas de arriba abajo.
 */
export function Testigo() {
  const segments = useMemo(() => coreSegments(LENGTH, DIAMETER), [])
  const outlines = useMemo(
    () => segments.map((s) => [{ contour: s.contour, holes: [] }]),
    [segments],
  )
  const pieces = useRef<(Group | null)[]>([])
  // Con el lienzo en reposo no hay fotogramas: el tiempo se mide con el reloj real.
  const started = useRef<number | null>(null)

  const play = () => {
    if (prefersReducedMotion()) return
    started.current = performance.now()
    requestRender(waveDuration(STRATA.length) + 0.1)
  }

  // Una vez al cargar, para que se vea también sin ratón (en el móvil).
  useEffect(() => {
    const timer = window.setTimeout(play, 900)
    return () => window.clearTimeout(timer)
  }, [])

  useFrame(() => {
    if (started.current === null) return
    const t = (performance.now() - started.current) / 1000
    pieces.current.forEach((piece, i) => {
      if (piece) piece.position.z = waveLift(t, i)
    })
    if (t > waveDuration(STRATA.length)) started.current = null
  })

  return (
    // Tumbado sobre la tapa: el testigo va de lado a lado y su «arriba» mira al lomo.
    <group
      position={[0.58, 0.002, 0]}
      rotation={[-Math.PI / 2, 0, Math.PI / 2]}
      onPointerEnter={play}
    >
      {segments.map((segment, i) => (
        <group key={STRATA[i]!.id} ref={(g) => void (pieces.current[i] = g)}>
          <Paper
            outlines={outlines[i]}
            width={segment.length}
            anchor="center"
            color={STRATA[i]!.color}
            depth={0.004}
            roughEdges={0.002}
            position={[segment.center, 0, 0]}
          />
        </group>
      ))}
    </group>
  )
}
