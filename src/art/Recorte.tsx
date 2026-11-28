import type { ThreeElements } from '@react-three/fiber'
import { bounds, outlinesFromSvg, Paper } from 'pliego'
import { useMemo } from 'react'

/** Una lámina de un recorte: su forma (dibujada en el mismo lienzo que las demás) y su color. */
export interface Lamina {
  src: string
  color: string
}

/**
 * Un recorte de varias láminas pegadas una encima de otra, como en un
 * libro de cartulina de verdad: tronco y copa, sombra y luz. Las láminas
 * se dibujan en el mismo lienzo SVG y aquí se colocan respetando dónde
 * está cada una; cada lámina va un poco por delante de la anterior. La
 * pieza queda de pie en su plano XY, con la base en y = 0.
 */
export function Recorte({
  laminas,
  height,
  width,
  depth = 0.0025,
  ...group
}: {
  laminas: Lamina[]
  /** Alto de la pieza entera (o `width`, el ancho). */
  height?: number
  width?: number
  depth?: number
} & ThreeElements['group']) {
  const key = laminas.map((l) => l.src).join('|')
  const placed = useMemo(() => {
    const parsed = laminas.map((l) => outlinesFromSvg(l.src))
    const all = bounds(parsed.flat())
    const scale = width !== undefined ? width / all.width : (height ?? 0.2) / all.height
    const center = (all.minX + all.maxX) / 2
    return parsed.map((outlines) => {
      const b = bounds(outlines)
      // Las coordenadas del SVG van con la y hacia abajo.
      return {
        height: b.height * scale,
        x: ((b.minX + b.maxX) / 2 - center) * scale,
        y: (all.maxY - b.maxY) * scale,
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, height, width])

  return (
    <group {...group}>
      {laminas.map((l, i) => (
        <Paper
          key={i}
          src={l.src}
          color={l.color}
          height={placed[i]!.height}
          depth={depth}
          position={[placed[i]!.x, placed[i]!.y, i * depth * 1.2]}
        />
      ))}
    </group>
  )
}
