import { useMovable, useSpreadFrame } from 'pliego'
import { useMemo, useRef } from 'react'
import { Color, type MeshStandardMaterial } from 'three'

export interface CambioDeColorProps {
  /** Centro de la lámina en el spread y su tamaño (fondo en x, ancho a lo largo del lomo). */
  x: number
  at: number
  width: number
  depth: number
  from: string
  to: string
  /** Altura sobre el papel, para apilar varias láminas. */
  lift?: number
}

/**
 * Una lámina de papel que cambia de color con el movible que la contiene
 * (el mar del Pérmico que se apaga, el del Arcaico que se oxida). Va dentro
 * de una `<PullTab>`, que ya la pega a su página.
 */
export function CambioDeColor({ x, at, width, depth, from, to, lift = 0.001 }: CambioDeColorProps) {
  const progress = useMovable()
  const material = useRef<MeshStandardMaterial>(null)
  const [start, end] = useMemo(() => [new Color(from), new Color(to)], [from, to])

  useSpreadFrame(() => {
    if (material.current) material.current.color.lerpColors(start, end, progress())
  })

  return (
    <mesh position={[x, lift, at]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[depth, width]} />
      <meshStandardMaterial ref={material} color={start} roughness={0.9} />
    </mesh>
  )
}
