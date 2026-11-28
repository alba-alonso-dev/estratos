import { useMovable, useSpreadFrame } from 'pliego'
import { useEffect, useMemo, useRef } from 'react'
import {
  CanvasTexture,
  Color,
  RepeatWrapping,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  Vector2,
  type MeshStandardMaterial,
  type Texture,
} from 'three'
import { sheetOutline } from './sheet-outline'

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
  /** `soft`: bordes ondulados, como un mar recortado; `rect`: rectángulo (para franjas). */
  edge?: 'soft' | 'rect'
  /** Dibuja olas suaves encima (se tiñen con el color). */
  waves?: boolean
}

/** Trama de olas: líneas onduladas algo más oscuras sobre blanco. */
let wavesTexture: Texture | null = null
function waveTexture(): Texture | null {
  if (wavesTexture || typeof document === 'undefined') return wavesTexture
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, 256, 256)
  ctx.strokeStyle = 'rgba(0,0,0,0.16)'
  ctx.lineWidth = 3
  for (let row = 0; row < 8; row++) {
    ctx.beginPath()
    for (let x = 0; x <= 256; x += 4) {
      const y = row * 32 + 16 + Math.sin((x / 256) * Math.PI * 4 + row) * 5
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  wavesTexture = new CanvasTexture(canvas)
  wavesTexture.colorSpace = SRGBColorSpace
  wavesTexture.wrapS = wavesTexture.wrapT = RepeatWrapping
  wavesTexture.repeat.set(3, 3)
  return wavesTexture
}

/**
 * Una lámina de papel que cambia de color con el movible que la contiene
 * (el mar del Pérmico que se apaga, el del Arcaico que se oxida). Va dentro
 * de una `<PullTab>`, que ya la pega a su página.
 */
export function CambioDeColor({
  x,
  at,
  width,
  depth,
  from,
  to,
  lift = 0.001,
  edge = 'soft',
  waves = false,
}: CambioDeColorProps) {
  const progress = useMovable()
  const material = useRef<MeshStandardMaterial>(null)
  const [start, end] = useMemo(() => [new Color(from), new Color(to)], [from, to])
  const geometry = useMemo(() => {
    const points = sheetOutline(depth, width, edge === 'soft' ? 0.012 : 0)
    const built = new ShapeGeometry(new Shape(points.map(([px, py]) => new Vector2(px, py))))
    // UV de 0 a 1 en la caja, para la trama.
    const uv = built.attributes.uv!
    const pos = built.attributes.position!
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, pos.getX(i) / depth + 0.5, pos.getY(i) / width + 0.5)
    }
    return built
  }, [depth, width, edge])
  useEffect(() => () => geometry.dispose(), [geometry])

  useSpreadFrame(() => {
    if (material.current) material.current.color.lerpColors(start, end, progress())
  })

  return (
    <mesh
      geometry={geometry}
      position={[x, lift, at]}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <meshStandardMaterial
        ref={material}
        color={start}
        roughness={0.9}
        map={waves ? waveTexture() : null}
      />
    </mesh>
  )
}
