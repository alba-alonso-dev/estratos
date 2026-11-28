import { PrintedLayer } from 'pliego'
import { useEffect, useState } from 'react'
import { seedNoise } from './printed-title-text'

export interface PrintedTitleProps {
  text: string
  /** Página del rótulo. */
  side: 'left' | 'right'
  /**
   * Borde de la página junto al que va el rótulo (en x; el lomo está en
   * x = 0): el rótulo se coloca pegado a él, hacia el lomo.
   */
  edge: number
  /** Centro a lo largo del lomo. */
  at?: number
  /** Ancho del rótulo tal como lo ve el lector. */
  width: number
  /** Color de la tinta (admite transparencia, como `#ffffffaa`). */
  color: string
  /** Orden de apilado entre las capas impresas de la página. */
  order?: number
}

const FONT = '"Fraunces Variable", Georgia, serif'
const W = 2048

/**
 * El nombre de la capa rotulado en grande e impreso en el papel, como en
 * un libro ilustrado: se dibuja en un canvas con la tipografía del libro,
 * con algo de grano de tinta, y se imprime en la página con
 * `<PrintedLayer>`, así que se curva con la hoja al pasarla.
 */
export function PrintedTitle({
  text,
  side,
  edge,
  at = 0,
  width,
  color,
  order = 1,
}: PrintedTitleProps) {
  const [printed, setPrinted] = useState<{ src: string; aspect: number } | null>(null)

  useEffect(() => {
    let cancelled = false
    const draw = () => {
      if (cancelled) return
      const canvas = document.createElement('canvas')
      canvas.width = W
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      // Una sola línea, con la letra tan grande como quepa (y no más).
      ctx.font = `italic 700 200px ${FONT}`
      const size = Math.min(440, (200 * W * 0.96) / ctx.measureText(text).width)
      canvas.height = Math.ceil(size * 1.3)
      ctx.font = `italic 700 ${size}px ${FONT}`
      ctx.fillStyle = color
      ctx.textAlign = 'center'
      ctx.textBaseline = 'alphabetic'
      ctx.fillText(text, W / 2, size * 0.98)
      // Grano de tinta: se borran puntitos al azar, como en una impresión.
      ctx.globalCompositeOperation = 'destination-out'
      for (const [px, py, r, a] of seedNoise(text, canvas.width, canvas.height, 2600)) {
        ctx.fillStyle = `rgba(0,0,0,${a})`
        ctx.beginPath()
        ctx.arc(px, py, r, 0, Math.PI * 2)
        ctx.fill()
      }
      setPrinted({ src: canvas.toDataURL('image/png'), aspect: canvas.height / canvas.width })
    }
    // Esperar a la tipografía: si no, el canvas dibuja con la de reserva.
    document.fonts.load(`italic 700 200px ${FONT}`).then(draw, draw)
    return () => {
      cancelled = true
    }
  }, [text, color])

  if (!printed) return null
  // Pegado al borde: su centro queda a media altura del rótulo, hacia el lomo.
  const height = width * printed.aspect
  const x = edge - Math.sign(edge) * (0.02 + height / 2)
  return <PrintedLayer src={printed.src} side={side} x={x} at={at} width={width} order={order} />
}
