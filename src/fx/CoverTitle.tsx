import { requestRender } from 'pliego'
import { useEffect, useMemo, useState } from 'react'
import {
  CanvasTexture,
  DoubleSide,
  MeshStandardMaterial,
  SRGBColorSpace,
  type Texture,
} from 'three'
import { seedNoise } from './printed-title-text'

const SERIF = '"Fraunces Variable", Georgia, serif'
const SANS = '"IBM Plex Sans", system-ui, sans-serif'
const W = 2048
const H = 900

/**
 * El título rotulado en la tapa, impreso con tinta sobre la cartulina: el
 * nombre del libro en grande y una línea pequeña debajo. Va dentro de
 * `<Book cover>` (en sus coordenadas: x desde el lomo, z a lo ancho).
 */
export function CoverTitle({
  title,
  subtitle,
  x,
  width,
  color,
}: {
  title: string
  subtitle: string
  /** Distancia al lomo del centro del rótulo. */
  x: number
  /** Ancho del rótulo tal como lo ve el lector. */
  width: number
  color: string
}) {
  const [texture, setTexture] = useState<Texture | null>(null)

  useEffect(() => {
    let cancelled = false
    let made: Texture | null = null
    const draw = () => {
      if (cancelled) return
      const canvas = document.createElement('canvas')
      canvas.width = W
      canvas.height = H
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.fillStyle = color
      ctx.textAlign = 'center'
      ctx.font = `italic 700 200px ${SERIF}`
      const size = Math.min(560, (200 * W * 0.9) / ctx.measureText(title).width)
      ctx.font = `italic 700 ${size}px ${SERIF}`
      ctx.fillText(title, W / 2, size * 0.95)
      ctx.font = `500 ${Math.round(size * 0.16)}px ${SANS}`
      ctx.letterSpacing = `${Math.round(size * 0.04)}px`
      ctx.fillText(subtitle.toUpperCase(), W / 2, size * 1.32)
      // Grano de tinta, como en los rótulos de las páginas.
      ctx.globalCompositeOperation = 'destination-out'
      for (const [px, py, r, a] of seedNoise(title, W, H, 3200)) {
        ctx.fillStyle = `rgba(0,0,0,${a})`
        ctx.beginPath()
        ctx.arc(px, py, r, 0, Math.PI * 2)
        ctx.fill()
      }
      made = new CanvasTexture(canvas)
      made.colorSpace = SRGBColorSpace
      made.anisotropy = 8
      setTexture(made)
      requestRender(0.3)
    }
    document.fonts.load(`italic 700 200px ${SERIF}`).then(draw, draw)
    return () => {
      cancelled = true
      made?.dispose()
    }
  }, [title, subtitle, color])

  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        transparent: true,
        depthWrite: false,
        roughness: 0.9,
        side: DoubleSide,
      }),
    [],
  )
  useEffect(() => () => material.dispose(), [material])
  useEffect(() => {
    material.map = texture
    material.visible = texture !== null
    material.needsUpdate = true
  }, [material, texture])

  const height = (width * H) / W
  return (
    // Tumbado sobre la tapa y de cara al lector: su «arriba» mira al lomo.
    <mesh position={[x, 0.0015, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} material={material}>
      <planeGeometry args={[width, height]} />
    </mesh>
  )
}
