import { useMovable, useSpreadFrame } from 'pliego'
import { useMemo, useRef } from 'react'
import { Color, type MeshStandardMaterial } from 'three'

/**
 * El mar del Pérmico: una lámina de papel azul que, al tirar de la
 * lengüeta del tiempo, se va apagando hasta un pardo sin vida. Va dentro
 * de una `<PullTab>`, que ya la pega a su página.
 */
export function MarQueSeApaga({
  x,
  at,
  width,
  depth,
}: {
  x: number
  at: number
  width: number
  depth: number
}) {
  const progress = useMovable()
  const material = useRef<MeshStandardMaterial>(null)
  const [alive, dead] = useMemo(() => [new Color('#3f8f9a'), new Color('#5b4a3a')], [])

  useSpreadFrame(() => {
    if (material.current) material.current.color.lerpColors(alive, dead, progress())
  })

  return (
    <mesh position={[x, 0.001, at]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[depth, width]} />
      <meshStandardMaterial ref={material} color={alive} roughness={0.9} />
    </mesh>
  )
}
