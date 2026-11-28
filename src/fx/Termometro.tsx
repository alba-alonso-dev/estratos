import { sectorOutline, shapeFromOutline, Volvelle } from 'pliego'
import { useEffect, useMemo } from 'react'
import { DoubleSide, ShapeGeometry } from 'three'

/** De frío a calor: lo que se ve por la ventana al girar la rueda. */
const GRADIENT = ['#6aa0c8', '#9cc3a0', '#e8d27a', '#f2a65a', '#e0663e', '#b8352a', '#8f2420']
/**
 * La rueda lleva el degradado dos veces, de ida y de vuelta, así que media
 * vuelta va del frío al calor gire hacia donde gire.
 */
const WEDGES = 12
const colorOf = (k: number) => GRADIENT[Math.min(k, WEDGES - k)]!
/** La ventana de la tapa queda en este ángulo del disco (abajo, en su plano). */
const WINDOW = (3 * Math.PI) / 2

/**
 * Rueda termómetro: al girarla, por la ventana de la tapa pasan colores
 * cada vez más cálidos, de una Tierra fría a una de 5–8 °C más.
 */
export function Termometro({
  x,
  at,
  radius,
  label,
}: {
  x: number
  at: number
  radius: number
  /** Texto accesible: qué pasa al girarla. */
  label: string
}) {
  const wedges = useMemo(() => {
    const step = (2 * Math.PI) / WEDGES
    return Array.from({ length: WEDGES }, (_, k) => {
      // El trozo 0 (el más frío) empieza centrado bajo la ventana.
      const from = WINDOW + (k - 0.5) * step
      const contour = sectorOutline(radius * 0.3, radius * 0.95, from, from + step)
      return {
        key: k,
        color: colorOf(k),
        geometry: new ShapeGeometry(shapeFromOutline({ contour, holes: [] })),
      }
    })
  }, [radius])
  useEffect(() => () => wedges.forEach((w) => w.geometry.dispose()), [wedges])

  return (
    <Volvelle side="right" x={x} at={at} radius={radius} label={label} cover="#e2cf96" turns={0.5}>
      {wedges.map((w) => (
        <mesh key={w.key} geometry={w.geometry} rotation={[-Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color={w.color} roughness={0.9} side={DoubleSide} />
        </mesh>
      ))}
    </Volvelle>
  )
}
