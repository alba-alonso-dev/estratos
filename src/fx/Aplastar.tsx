import { elevation, Paper, pivotRotationX, useMovable, useSpread, useSpreadFrame } from 'pliego'
import { useRef } from 'react'
import type { Group, Mesh } from 'three'

/** Con la bisagra arriba, las piezas giran un cuarto de vuelta para mirar al lector. */
const READER_TURN = Math.PI / 2

export interface Arbol {
  x: number
  at: number
  height: number
  color: string
}

/**
 * Un bosque que se aplasta: cada árbol se levanta como una pieza pop-up al
 * abrir el spread y, al tirar de la lengüeta, se va tumbando mientras crece
 * debajo una franja negra de carbón. Va dentro de una `<PullTab>`, que ya
 * lo pega a su página.
 */
export function Aplastar({
  src,
  arboles,
  coal,
}: {
  src: string
  arboles: Arbol[]
  /** La franja de carbón: centro en x, ancho a lo largo del lomo y fondo. */
  coal: { x: number; width: number; depth: number }
}) {
  const progress = useMovable()
  const { theta } = useSpread()
  const pivots = useRef<(Group | null)[]>([])
  const band = useRef<Mesh>(null)

  useSpreadFrame(() => {
    const p = progress()
    // De pie (90°) sin tirar; tumbado del todo al final. Y, como un pop-up,
    // plegado mientras el spread se cierra.
    const phi = elevation(theta(), 90 * (1 - p), 0)
    for (const pivot of pivots.current) if (pivot) pivot.rotation.x = pivotRotationX(phi)
    if (band.current) {
      band.current.visible = p > 0.02
      band.current.scale.y = Math.max(p, 0.001)
    }
  })

  return (
    <>
      {/* La lengüeta ya pega lo de dentro a su página. */}
      {arboles.map((arbol, i) => (
        <group
          key={`${arbol.x}:${arbol.at}`}
          position={[arbol.x, 0, arbol.at]}
          rotation={[0, READER_TURN, 0]}
        >
          <group ref={(g) => void (pivots.current[i] = g)}>
            <Paper src={src} height={arbol.height} color={arbol.color} />
          </group>
        </group>
      ))}
      {/* La franja de carbón crece desde el papel. */}
      <mesh ref={band} position={[coal.x, 0.006, 0]} visible={false}>
        <boxGeometry args={[coal.depth, 0.012, coal.width]} />
        <meshStandardMaterial color="#1f1d1b" roughness={0.6} />
      </mesh>
    </>
  )
}
